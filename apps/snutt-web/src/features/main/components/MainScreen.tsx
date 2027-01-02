'use client';

import { clsx } from 'clsx';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getFailureMessage } from '@/api/errors';
import { type ReactNode, type Ref, useMemo, useRef, useState } from 'react';
import type { ColorPair } from '@/domain/color';
import type { GridRange } from '@/domain/grid-layout';
import type { Lecture, TimetableLecture } from '@/domain/lecture';
import { toSemesterKey } from '@/domain/semester';
import { getNewTimetableTitle, type Timetable, type TimetableId } from '@/domain/timetable';
import { getTimetableRange, type LectureBlockDisplay } from '@/domain/timetable-settings';
import type { MorePage } from '@/shared/lib/more-page';
import { useTimetableSettings } from '@/shared/lib/timetable-settings';
import { LectureLayer } from '@/shared/timetable-grid/LectureLayer';
import { PreviewLayer } from '@/shared/timetable-grid/PreviewLayer';
import { TimetableGrid } from '@/shared/timetable-grid/TimetableGrid';
import { Button } from '@/shared/ui/Button';
import { NoticeDialog } from '@/shared/ui/Dialog';
import { IconCompare, IconEdit } from '@/shared/ui/icons';
import { DEFAULT_PANEL, type LectureDetail, type MainView, toSearchParams } from '@/features/main/main-view';
import { usePreviewLecture } from '@/features/main/preview-store';
import { useMainView } from '@/features/main/use-main-view';
import { useTimetableDetail, useTimetables } from '@/features/main/use-timetables';
import { CustomLectureForm } from './CustomLectureForm';
import { BookmarkPanel } from './BookmarkPanel';
import { CoursebookDetailPanel, LectureDetailPanel } from './LectureDetailPanel';
import { LectureListPanel } from './LectureListPanel';
import { MainPanel } from './MainPanel';
import { SearchPanel } from './SearchPanel';
import { AddTimetableButton, TimetableExportButtons, TimetableMenu } from './TimetableActions';
import { TimetableTabs } from './TimetableTabs';

/** 더보기 패널을 그리는 데 필요한 것. 더보기는 다른 feature 라 app 의 page 가 넘겨준다 */
export type MorePanelSlotProps = {
  page: MorePage;
  onNavigate: (page: MorePage) => void;
  /** `×` 와 패널 접기 */
  onCollapse: () => void;
};

type MainScreenProps = {
  /**
   * 있으면 목록 패널 대신 이 패널을 그린다 (강의평 탭 `/reviews`). 패널을 접으면(onCollapse) 시간표만 남는다.
   * 이때 시간표의 강의를 누르거나 직접 추가를 누르면 메인 화면(`/`)으로 가서 연다
   */
  aside?: (props: { onCollapse: () => void }) => ReactNode;
  /** 좌측 바 `더보기` 의 패널 (features/more). 없으면 더보기 패널 자리를 비운다 */
  renderMore?: (props: MorePanelSlotProps) => ReactNode;
};

/** 메인 화면: 패널(목록 · 상세 · 직접 추가 · 더보기)과 시간표. 무엇을 보여 줄지는 URL 의 MainView 로 정한다. */
export function MainScreen({ aside, renderMore }: MainScreenProps = {}) {
  const { view, setView, updateView } = useMainView();
  const router = useRouter();
  // 더보기 → 시간표 설정 (자동 맞춤, 블록에 쓸 것)
  const settings = useTimetableSettings();
  /** 패널을 바꾼다. 강의평 탭에서는 패널 자리가 강의평이라 메인 화면으로 가서 바꾼다 */
  const setPanelView = (next: MainView) => {
    if (!aside) return setView(next);
    const query = toSearchParams(next).toString();
    router.push(query ? `/?${query}` : '/');
  };
  const timetables = useTimetables();
  const { selected, selectedSummary } = timetables;
  const palette = timetables.paletteOf(selected);
  // 공유 · 다운로드로 이미지를 만들 고른 시간표의 그리드
  const gridRef = useRef<HTMLDivElement>(null);

  // 비교할 시간표는 왼쪽에서 고른 것을 뺀 같은 학기의 시간표다. URL 의 시간표가 없으면(삭제, 학기 변경) 첫 시간표를 보여 준다
  const others = timetables.timetables.filter((timetable) => timetable.id !== selectedSummary?.id);
  const compareRight = view.compare && (others.find(({ id }) => id === view.compare?.right) ?? others[0] ?? null);
  const compareTimetable = useTimetableDetail(compareRight ?? null);

  /*
   * 강의 상세. 고른 시간표의 강의면 시간표 강의의 상세(색상 · 편집 · 삭제), 아니면 수강편람 강의의 상세(담기)를 연다.
   * 수강편람 강의를 담으면 시간표에 생기므로 시간표 강의의 상세로 바뀐다. 열 강의를 찾지 못하면(삭제, 새로 고침) 열지 않는다
   */
  const listPanel = view.panel?.type === 'list' ? view.panel : null;
  const detail = listPanel?.detail ?? null;
  const detailLecture =
    (detail &&
      selected?.lectures.find((lecture) =>
        detail.source === 'timetable' ? lecture.id === detail.lectureId : lecture.lectureId === detail.lectureId,
      )) ??
    null;
  // 검색 결과에서 누른 수강편람 강의. 단건 조회 API 가 없어 누를 때 받아 둔다
  const [openedCourse, setOpenedCourse] = useState<Lecture | null>(null);
  const detailCourse =
    detail?.source === 'coursebook' && !detailLecture && openedCourse?.id === detail.lectureId ? openedCourse : null;
  // 강의 상세가 열리면 그리드가 좁아져 헤더 버튼을 아이콘만 남긴다
  const compactHeader = !aside && (detailLecture !== null || detailCourse !== null);
  const setDetail = (next: LectureDetail | null) =>
    listPanel && setView({ ...view, panel: { ...listPanel, detail: next } });
  const openDetail = (lecture: TimetableLecture) =>
    setPanelView({
      ...view,
      panel: {
        type: 'list',
        tab: listPanel?.tab ?? 'search',
        detail: { source: 'timetable', lectureId: lecture.id, view: 'info', editing: false },
      },
    });
  /** 검색 결과의 셀. 시간표에 담긴 강의면 시간표 강의의 상세를 연다 */
  const openCourse = (lecture: Lecture) => {
    const added = selected?.lectures.find(({ lectureId }) => lectureId === lecture.id);
    if (added) return openDetail(added);
    setOpenedCourse(lecture);
    setDetail({ source: 'coursebook', lectureId: lecture.id, view: 'info' });
  };

  // 비교할 때는 두 시간표의 줄이 맞도록 두 시간표의 강의를 합친 범위를 같이 쓴다
  const range = useMemo(
    () =>
      getTimetableRange(
        [selected, compareTimetable].flatMap((timetable) =>
          (timetable?.lectures ?? []).flatMap(({ classTimes }) => classTimes),
        ),
        settings,
      ),
    [selected, compareTimetable, settings],
  );

  if (timetables.status === 'loading') return <MainMessage>불러오는 중</MainMessage>;
  if (timetables.status === 'unauthorized')
    return (
      <MainMessage>
        로그인이 필요합니다
        {/* 보통은 토큰이 지워지면서 RequireSignIn 이 먼저 로그인 화면으로 보낸다 */}
        <Link href="/login" className="text-snutt-mint underline">
          로그인하기
        </Link>
      </MainMessage>
    );
  if (timetables.status === 'error' || !timetables.semester)
    return (
      <MainMessage>
        시간표를 불러오지 못했습니다
        {timetables.error && <span className="text-13-regular">{getFailureMessage(timetables.error)}</span>}
      </MainMessage>
    );

  // 검색 결과 · 관심강좌의 셀이 하는 일 (담기 · 빼기 · 상세 열기)
  const lectureCells = {
    semester: timetables.semester,
    timetable: selected,
    // 비교 중에는 담을 때 왼쪽 · 오른쪽 시간표 중 하나를 고른다
    compareTimetable,
    onAdd: (to: TimetableId, lecture: Lecture, options: { force?: boolean; onOverlap: (message: string) => void }) =>
      timetables.addLecture(to, lecture.id, options),
    onRemove: (lecture: TimetableLecture) => selected && timetables.removeLecture(selected.id, lecture.id),
    onOpen: openCourse,
    onFailure: timetables.notifyFailure,
  };

  return (
    <div className="flex min-w-0 flex-1">
      <NoticeDialog
        open={timetables.failure !== null}
        onOpenChange={(open) => !open && timetables.dismissFailure()}
        message={timetables.failure}
      />
      {aside ? (
        view.panel && aside({ onCollapse: () => setView({ ...view, panel: null }) })
      ) : view.panel?.type === 'more' ? (
        renderMore?.({
          page: view.panel.page,
          onNavigate: (page) => setView({ ...view, panel: { type: 'more', page } }),
          onCollapse: () => setView({ ...view, panel: null }),
        })
      ) : view.panel?.type === 'custom-form' ? (
        <CustomLectureForm
          // 다른 시간표로 바꾸면 입력을 처음부터 다시 받는다
          key={selected?.id}
          timetable={selected}
          palette={palette}
          onSubmit={(input) => {
            if (!selected) return;
            // 실패하면 입력을 그대로 두고 알림을 띄운다
            timetables.addCustomLecture(selected.id, input, () => setView({ ...view, panel: DEFAULT_PANEL }));
          }}
          onBack={() => setView({ ...view, panel: DEFAULT_PANEL })}
          onClose={() => setView({ ...view, panel: null })}
        />
      ) : (
        listPanel && (
          <>
            <MainPanel
              panel={listPanel}
              onChange={(panel) => setView({ ...view, panel })}
              semesters={timetables.semesters}
              semester={timetables.semester}
              onSemesterChange={timetables.selectSemester}
              // 다시 펼치는 버튼은 따로 없고 좌측 바의 `검색` 을 누르면 처음 패널로 열린다 (디자인 문의 4-5)
              onCollapse={() => setView({ ...view, panel: null })}
              search={
                <SearchPanel
                  // 학기를 바꾸면 검색어를 지운다
                  key={toSemesterKey(timetables.semester)}
                  {...lectureCells}
                  onGoToBookmarks={() => setView({ ...view, panel: { type: 'list', tab: 'bookmark', detail: null } })}
                />
              }
              lectures={
                <LectureListPanel
                  semester={timetables.semester}
                  timetable={selected}
                  onRemove={lectureCells.onRemove}
                  onOpen={openDetail}
                  onFailure={timetables.notifyFailure}
                />
              }
              bookmark={<BookmarkPanel {...lectureCells} />}
            />
            {selected && detail && detailLecture && (
              <LectureDetailPanel
                // 다른 강의를 열면 삭제 확인 같은 상태를 처음부터 다시 둔다
                key={detailLecture.id}
                detail={
                  detail.source === 'timetable'
                    ? detail
                    : // 상세를 연 뒤 담은 수강편람 강의
                      { source: 'timetable', lectureId: detailLecture.id, view: detail.view, editing: false }
                }
                lecture={detailLecture}
                semester={selected.semester}
                palette={palette}
                onChange={setDetail}
                // X 는 상세만 닫고 목록 패널은 남긴다
                onClose={() => setDetail(null)}
                onColorChange={(color) => timetables.updateLecture(selected.id, detailLecture.id, { color })}
                onSave={(change, options) => timetables.updateLecture(selected.id, detailLecture.id, change, options)}
                onReset={(options) => timetables.resetLecture(selected.id, detailLecture.id, options)}
                onRemove={() => timetables.removeLecture(selected.id, detailLecture.id, () => setDetail(null))}
              />
            )}
            {detail && detailCourse && (
              <CoursebookDetailPanel
                key={detailCourse.id}
                view={detail.view}
                lecture={detailCourse}
                canAdd={selected !== null}
                onViewChange={(next) => setDetail({ ...detail, view: next })}
                onBack={() => setDetail(null)}
                onClose={() => setDetail(null)}
                onAdd={(options) => selected && timetables.addLecture(selected.id, detailCourse.id, options)}
              />
            )}
          </>
        )
      )}

      <section className="relative flex min-w-0 flex-1">
        <TimetableColumn
          timetable={selected}
          palette={palette}
          range={range}
          display={settings.display}
          onLectureClick={openDetail}
          gridRef={gridRef}
          // 검색 결과는 왼쪽(고른) 시간표에 담기므로 미리보기도 왼쪽에만
          overlay={<SearchPreview />}
          header={
            <>
              {/* Figma: 탭과 + 사이 10px */}
              <div className="flex min-w-0 items-center gap-2.5">
                {selectedSummary && (
                  <TimetableTabs
                    label="시간표"
                    timetables={timetables.timetables}
                    selectedId={selectedSummary.id}
                    onSelect={timetables.select}
                  />
                )}
                <AddTimetableButton
                  defaultTitle={getNewTimetableTitle(timetables.timetables.map(({ title }) => title))}
                  onCreate={timetables.create}
                />
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                {/* 비교 중에는 Figma `메인 시간표` 변형처럼 ··· 만 둔다 */}
                {selectedSummary && !view.compare && (
                  <TimetableExportButtons title={selectedSummary.title} getTarget={() => gridRef.current} />
                )}
                {selectedSummary && (
                  <TimetableMenu
                    timetable={selectedSummary}
                    onRename={(title) => timetables.rename(selectedSummary.id, title)}
                    onCopy={() => timetables.copy(selectedSummary.id, timetables.select)}
                    onSetPrimary={(isPrimary) => timetables.setPrimary(selectedSummary.id, isPrimary)}
                    onRemove={() => timetables.remove(selectedSummary.id)}
                  />
                )}
                {/*
                  비교 중에는 Figma `top` 의 `메인 시간표` 변형처럼 탭 · + · ··· 만 둔다.
                  강의 상세가 열려 그리드가 좁을 때는 Figma `강의평` · `강의상세` 처럼 아이콘만 남긴다
                */}
                {!view.compare && (
                  <>
                    <Button
                      size="sm"
                      variant="outline"
                      aria-label={compactHeader ? '직접 추가' : undefined}
                      className={compactHeader ? 'w-6 px-0' : undefined}
                      onClick={() => setPanelView({ ...view, panel: { type: 'custom-form' } })}
                    >
                      <IconEdit />
                      {!compactHeader && '직접 추가'}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      aria-label={compactHeader ? '시간표 비교' : undefined}
                      className={compactHeader ? 'w-6 px-0' : undefined}
                      // 같은 학기에 다른 시간표가 있어야 비교할 수 있다
                      disabled={others.length === 0}
                      onClick={() => setView({ ...view, compare: { right: others[0].id } })}
                    >
                      <IconCompare />
                      {!compactHeader && '시간표 비교'}
                    </Button>
                  </>
                )}
              </div>
            </>
          }
        />

        {view.compare && (
          <TimetableColumn
            className="border-l border-line-light"
            timetable={compareTimetable}
            palette={timetables.paletteOf(compareTimetable)}
            range={range}
            display={settings.display}
            header={
              <>
                {compareRight ? (
                  <TimetableTabs
                    label="비교할 시간표"
                    timetables={others}
                    selectedId={compareRight.id}
                    onSelect={(id) => setView({ ...view, compare: { right: id } })}
                  />
                ) : (
                  <p className="text-14-regular text-assistive">비교할 시간표가 없습니다</p>
                )}
                {/* Figma `top` 의 `복수 시간표`: 탭 · ··· · 비교 종료 */}
                <div className="flex shrink-0 items-center gap-2.5">
                  {compareRight && (
                    <TimetableMenu
                      label="비교할 시간표 메뉴"
                      timetable={compareRight}
                      onRename={(title) => timetables.rename(compareRight.id, title)}
                      // 왼쪽은 두고 비교하는 쪽을 복사본으로 바꾼다. 응답을 기다리는 동안 비교를 끝냈으면 다시 열지 않는다
                      onCopy={() =>
                        timetables.copy(compareRight.id, (right) =>
                          updateView((current) => (current.compare ? { ...current, compare: { right } } : current)),
                        )
                      }
                      onSetPrimary={(isPrimary) => timetables.setPrimary(compareRight.id, isPrimary)}
                      // 지우면 남은 다른 시간표를 비교한다
                      onRemove={() => timetables.remove(compareRight.id)}
                    />
                  )}
                  <Button size="sm" variant="outline" onClick={() => setView({ ...view, compare: null })}>
                    <IconCompare />
                    비교 종료
                  </Button>
                </div>
              </>
            }
          />
        )}
      </section>
    </div>
  );
}

type TimetableColumnProps = {
  /** null 이면 빈 그리드 (학기에 시간표가 없을 때, 받는 중일 때) */
  timetable: Timetable | null;
  /** 시간표 테마의 색 */
  palette: readonly ColorPair[];
  range: GridRange;
  /** 강의 블록에 쓸 것 (시간표 설정) */
  display: LectureBlockDisplay;
  header: ReactNode;
  /** 없으면 강의 블록을 누를 수 없다 (비교의 오른쪽) */
  onLectureClick?: (lecture: TimetableLecture) => void;
  /** 강의 블록 위에 겹쳐 그릴 레이어 (검색 미리보기) */
  overlay?: ReactNode;
  /** 그리드를 감싼 요소 (이미지 내보내기) */
  gridRef?: Ref<HTMLDivElement>;
  className?: string;
};

function TimetableColumn({
  timetable,
  palette,
  range,
  display,
  header,
  onLectureClick,
  overlay,
  gridRef,
  className,
}: TimetableColumnProps) {
  return (
    <div className={clsx('flex min-w-0 flex-1 flex-col', className)}>
      {/* Figma `top`: 높이 56, 여백 13 · 20 */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-2.5 px-5">{header}</header>
      {/* 그리드는 남은 높이에 맞춰 칸을 나눈다. 스크롤하지 않는다 */}
      <div ref={gridRef} className="min-h-0 flex-1">
        <TimetableGrid range={range} className="h-full">
          {timetable && (
            <LectureLayer
              lectures={timetable.lectures}
              palette={palette}
              display={display}
              onLectureClick={onLectureClick}
            />
          )}
          {overlay}
        </TimetableGrid>
      </div>
    </div>
  );
}

/** 검색 결과에서 커서를 올린 강의의 자리 (5-2). 미리보기 상태는 여기서만 읽어 이 레이어만 다시 그린다 */
function SearchPreview() {
  return <PreviewLayer lecture={usePreviewLecture()} />;
}

/** 시간표 자리 대신 보여 주는 안내 (불러오는 중, 로그인 필요, 실패) */
function MainMessage({ children }: { children: ReactNode }) {
  return (
    <section className="flex min-w-0 flex-1 flex-col items-center justify-center gap-2 text-14-regular text-alternative">
      {children}
    </section>
  );
}
