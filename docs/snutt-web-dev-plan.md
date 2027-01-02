# snutt-web 개발 플랜

> 기준 문서: [기획 스펙](./snutt-web-planning.md), [디자인 스펙](./snutt-web-design.md)
> 작성일: 2026-09-23
> 디자인 반영: 2026-09-26, Figma "웹 업데이트" 페이지의 **완료** 영역 기준. 디자인 스펙과 다른 부분은 [디자인 변경](#디자인-변경-figma-완료-영역) 을 따른다.
> 컴포넌트 반영: 2026-10-04, 완료 영역의 `Web 컴포넌트` 섹션과 텍스트 스타일. 2026-10-09 에 10-07 수정분(`드롭다운`, `top` 등)을, 2026-10-17 에 10-12 ~ 10-14 수정분(패널 토글, 시간대 검색, 미리보기 글자색 등)을, 2026-10-24 에 10-17 수정분(관심강좌 토스트, 강의 삭제 확인)을, 2026-11-08 에 11-04 수정분(시간표 블록 `course/timetable`, `Add Icon`, `notice / trash`)을, 2026-11-14 에 11-09 수정분(아이콘 컴포넌트와 받은 SVG, Variables 변경, `관심강좌 버튼` · `Add button`, 테마 버튼)을, 2026-11-22 에 11-14 ~ 11-18 수정분(패널 `<` · `×` 24px, 강의 상세 구분선 `Line/light`, `Icon/duplicate`)을, 2026-11-26 에 11-24 수정분(`14/Regular` 자간, `button` · `switch`, 강의 편집 프레임)을 다시 반영. 같은 날 사용자 결정으로 **작업 중** 영역의 `강의평` · `친구시간표` · `더보기` 섹션(11-25)도 완료로 보고 반영했다(8-1 ~ 8-3, 8-6, 9-3, 9-4, 9-6). 2026-12-19 에 새 파일 `SNUTT Web`(12-02 에 옮김)에서 11-28 ~ 12-17 수정분(에셋 정리: 색을 Variables 로 다시 연결, 컴포넌트 영어 이름, 화면이 컴포넌트 인스턴스를 씀)과 `다크모드` 섹션을 확인했다. 바뀐 색은 앱이 이미 같은 값이라 코드는 바꾸지 않았다(디자인 문의 4-35). [Figma 컴포넌트](#figma-컴포넌트-web-컴포넌트-섹션) 참고.
> 디자이너 문의 사항: [snutt-web-design-questions.md](./snutt-web-design-questions.md)

---

## 디자인 변경 (Figma 완료 영역)

Figma 의 완료 영역(`home` 섹션: 메인, 비교, 필터, 강의 상세, 강의평, 강의 편집, 관심강좌, 직접 추가)을 디자인 스펙과 비교한 결과다.
완료 영역에 없는 화면(로그인)은 아직 작업 중이라 디자인 스펙을 그대로 따른다(12-16 에 작업 중 영역에 `로그인/회원가입` 섹션이 생겼다. 디자인 문의 4-12). 친구 화면은 작업 중 영역의 `친구시간표` 섹션(11-25)을 완료로 보고 따랐다(8-1 · 8-2 · 8-3, 디자인 문의 4-31). 마이페이지 · 알림은 작업 중 영역의 `더보기` 섹션을 완료로 보고 9-3 · 9-4 · 9-6 에서 따랐다.

| 항목 | 디자인 스펙 | Figma 완료 영역 | 플랜 영향 |
|---|---|---|---|
| 최소 너비 | 1280px | 프레임 이름 `home(1200 ~)`, `home(1920)` | 최소 1200px 로 변경 |
| 좌측 바 | 검색 · 관심강좌 · 친구 · 더보기 | 검색 · **강의평** · **친구 시간표** · 더보기, 하단에 **테마(라이트/다크) 전환** | 2-1 에 다크 테마 추가. 강의평 아이콘은 강의평 탭(`/reviews`, 8-6) |
| 학기 선택 | (헤더) | **패널 상단** `2026년 2학기 ▾` 드롭다운 (여름·겨울학기 포함) | 4-3 |
| 패널 탭 | 검색 · 관심 목록 · 관심강좌 | 검색 · **강의 목록** · 관심강좌 | "관심 목록(빈자리 알림)" 이 빠짐. 7-2 를 강의 목록 탭으로 교체 |
| 패널 접기 | 없음 | 학기 오른쪽의 `dock_to_right` 아이콘으로 접는다(10-12). 접힌 뒤 펼치는 버튼은 Figma 에 없어 좌측 바의 `검색` 을 누르면 펼친다 | `MainView` 에 접힘 상태 추가. 목록 패널은 오른쪽 경계를 끌어 폭을 바꿀 수 있다(Figma 에 없음, 320 ~ 640px) |
| 헤더 | 탭 · + · 내보내기 · 공유 · ··· · 직접 추가 · 기본 | 탭(기본 시간표는 체크 아이콘, `(15학점)`) · + · 공유 · 다운로드 · ··· · 직접 추가 · **시간표 비교** | "기본 지정" 버튼은 ··· 메뉴로 간 것으로 보임 |
| 검색 결과 항목 | 강의명, 교수, 평점, 시간/장소, + 담기 | 강의명, 교수/학점, `★ 4.0 (1)`, 학과·학년, 시간, 장소, 비고, **강의계획서 링크**, **관심강좌 토글**, 담기(+)/빼기(−) 토글 | 5-1 |
| 적용 필터 | 필터 칩 | 검색창 아래 칩, 각각 `×` 로 해제 | 5-3 (필터를 고를 수 있어야 칩이 생긴다) |
| 필터 카테고리 | 선택기, 논문, 학과, 외선, 학위, 기간, 교양영역, 교과과정력, 시간, 기타 | **정렬기준**(평점 높은 순 / 강의평 많은 순), 분류, 학과, 학년, 학점, 구분, 교양영역, (구)교양영역, 시간, 기타. 하단 선택 칩 · 필터 적용(10-14 에 초기화가 빠짐). 왼쪽 목록은 `필터 LNB`, 고르는 칸은 `체크박스 버튼` · `즐겨찾기 버튼` | 5-3. 학과는 검색 + 즐겨찾기(★) + 전체 |
| 강의 상세 | 인라인 중앙 패널, 컬러 팔레트, 강의평 요약 | 인라인 패널(목록 옆) + **`강의 상세` / `강의평` 전환**. 색상은 `색상1~9` 드롭다운. **지도에서 보기**(접고 펼침), 강의계획서 · 강의편집 · 삭제. 맨 위 `<` · `×` 는 24px 아이콘으로 위 24 · 좌우 27.5 에 한 줄(11-18), 구분선은 `Line/light`(11-18) | 6-1, 6-3(지도) 신설 |
| 강의 편집 | (상세 패널에서) | 상세 패널 안에서 **인라인 편집** (필드가 입력칸으로 바뀜). 11-24 에 편집 상태 프레임 `강의상세 패널_수정시` 가 생겼다: 강의명만 입력칸, 맨 아래 강의계획서 · 강의편집 · 삭제를 그대로 두고 그 아래 20px 에 오른쪽 정렬 `취소` · `저장`(`button`) | 6-2. 고칠 수 있는 칸과 아래 링크는 디자인 문의 4-29 |
| 강의평 | 강의 상세에 요약만 | **전체 강의평 UI**: 평균 점수, 항목별 점수(성적·강의력·유익함·널널함), 태그 탭(성적·과제·수강신청·팀플) 통계, 강의평 작성, 리뷰 목록(추천순/최신순, 좋아요, ⋮ 메뉴) | 8-4 를 강의평 조회 / 상호작용 두 단위로 확대 |
| 직접 추가 | 강좌번호, 강사, 색상, 비고, 시간(요일·시작·종료)+장소 | **강의명**, 교수, **학점**, 색상(드롭다운), 비고, 시간(요일 · `오전 9:00` · `오전 10:00`)+장소 여러 개(− 로 삭제), 취소 · 추가. 검색 패널 자리를 대체. 맨 위 `<` · `×` 는 강의 상세와 같은 줄(11-18) | 6-4. 강좌번호 입력 없음 |
| 비교 | 두 그리드만 나란히 | **검색 패널을 연 채로** 두 그리드 표시. 오른쪽 그리드에 자체 탭(왼쪽에서 고른 시간표 제외) · ··· · **비교 종료**. 비교 중 담기(+)는 `기본 시간표에 추가` / `보조 시간표에 추가` 선택 | 9-2. 비교를 패널과 독립된 상태로 |
| hover 미리보기 | 해당 시간대 미리보기 | 그리드에 `Background/deem` 블록, 강의명 + 장소는 흰 글자. 관심강좌 탭에서도 같다 | 5-2, 7-1 |
| 팝업 | - | 관심강좌 담은 뒤 토스트 `관심강좌에 추가되었습니다.` · `보기` (10-17 에 확인 팝업에서 바뀜). 강의 삭제는 확인 팝업 `강의를 삭제하시겠습니까?` (취소 / 확인, 10-17) | 6-1, 7-1 |
| 그리드 | 7일, 09~22시 | 기본 월~금, 09~22시. 블록에 강의명 + 장소 | 변화 없음 (`getGridRange` 기본값) |
| 다크 모드 | - | 완료 영역 `다크모드` 섹션: `home` · `강의평` · `친구시간표` · `더보기` 프레임을 Semantic 모드 Dark 로 둔 것. 로고는 라이트와 같은 색 | 2-1 의 Variables Dark 값 그대로 (12-19 메인 화면 비교, 디자인 문의 4-1) |

### Figma 컴포넌트 (`Web 컴포넌트` 섹션)

2026-10-01 쯤 완료 영역에 `Web 컴포넌트` 섹션이 생겼다. 위 표의 화면 요소를 컴포넌트로 묶은 것이라 새 화면이나 기능은 없고, 크기와 텍스트 스타일이 정해졌다.
옆의 `모바일 컴포넌트` 섹션은 앱 컴포넌트(iPhone 프레임, alert, 모바일 시간표)를 옮겨 둔 참고용이다.
12-02 이후 컴포넌트가 영어 이름으로 바뀌었고 완료 영역의 화면이 이 컴포넌트의 인스턴스를 쓴다. 아래 표는 예전 이름이다. 지금 이름: `LNB` → `Navigation/LNB`, `연도 선택` → `Header/SemesterSelector`, `상단 탭` → `Navigation/TopTab`, `검색창` → `Input/SearchBar`, `검색 필터칩` → `Filter/Chip`, `cell` → `List/CourseItem`, `course` → `Timetable/Grid`, 강의 블록 → `Timetable/CourseBlock`, `course/timetable` → `Timetable/GridFilled`, `top` → `Header/Timetable`, `드롭다운` → `Input/Dropdown`, `관심강좌 버튼` → `Button/Bookmark`, `토글 버튼` → `Button/PanelToggle`, `alert` → `Modal/Alert`, `체크박스 버튼` → `Input/Checkbox`, `즐겨찾기 버튼` → `Button/Favorite`, `Add button` → `Button/Add`, `탭 버튼` → `Navigation/TabButton`, `switch` → `Input/Switch`, `검색 목록 영역` → `List/SearchResults`, `강의평 바로가기 버튼` → `Button/ReviewLink`, `Logo` → `Brand/Logo`. 이름으로 추정한 것: `Toggle Button` → `Button/Sidebar`, `필터 LNB` → `Filter/Panel`, `button` → `Button/Primary` · `Button/Filled`. 새로 보이는 것: `Button/Like`, `List/MoreGroup`(더보기 목록), `Icon/TabBar` · `Icon/Tab/*`(좌측 바 아이콘), `Icon/Person` · `Icon/KakaoTalk` 등.

| Figma 컴포넌트 | 내용 | 코드 | 단위 |
|---|---|---|---|
| `LNB` | 폭 80px, 배경 `Background/lightField`, 오른쪽 선 `Line/light`. 로고, 검색 · 강의평 · 친구 시간표 · 더보기(아이콘 30px, 라벨 `14/SemiBold`, 간격 30px), 하단 테마 버튼(40px, 둥글기 10, 테두리 `Line/border`, 배경 `Line/lightField`, 아이콘 24px `Icon/nomal`. 11-09). 로고 24px. 선택된 항목마다 변형 4개 | `features/app-shell` Lnb | 4-1 |
| `연도 선택` | `2026년 2학기 ⌄`, `22/Bold`, 화살표와 간격 10px | 학기 드롭다운 | 4-3 |
| `상단 탭` | 검색 · 강의 목록 · 관심강좌, 선택 `17/Bold` · 나머지 `17/SemiBold`, 간격 15px, 아래 선 1px | `shared/ui/Tabs` (underline) | 2-2 ✅ |
| `검색창` | 390 × 42, 왼쪽 검색 아이콘, 오른쪽 필터 아이콘, 글자 `14/Regular`. 11-24 에 `14/Regular` 텍스트 스타일의 자간이 −2% → −3% 로 바뀜 | `shared/ui/SearchField`, `globals.css` 의 `text-14-regular` | 2-2 ✅ |
| `검색 필터칩` | `12/Medium`, `×` 아이콘. 색 8가지: 회색(`Text/Assistive`) + red · orange · lime · mint · blue · navy · purple | `shared/ui/Chip` | 2-2 ✅ |
| `cell` | 강의 한 줄. 강의명 `15/Bold`, 교수 / 학점 · 학과 · 시간 · 장소 `13/Regular`, 강의계획서 `13/Medium`, 오른쪽 관심강좌 · 담기 버튼. 변형 `기본`(흰 배경) / `호버`(`Background/lightField`, 10-13 에 이름이 정해짐) | `LectureCell` (검색 결과, 강의 목록, 관심강좌가 함께 씀) | 5-1, 7-1, 7-2 |
| `course` | 시간표 그리드. 최소 375px(컴포넌트 폭은 10-07 에 1015 → 656px 로 바뀌었지만 그리드는 화면 폭을 채운다), 월~금, 9~24시. 선 색: 맨 위 `Background/lightField`, 시각 · 요일 선 `Line/light`, 30분 선 `Background/light` (11-09 에 모두 토큰이 됨) | `TimetableGrid` | 4-2 |
| `timetable`, `course`(변형 `1h` 등) | 강의 블록. 좌우 여백 12px, 강의명 `12px Regular` · 장소 `12px Bold`, 사이 1px. 10-07 추가 | `LectureLayer` | 4-2 |
| `course/timetable` | 강의 블록 예시(`course/cell` 6개)를 묶은 것. 블록 값은 위와 같고 글꼴이 Pretendard 로 바뀌었다(줄 높이 140%, 자간 −2%). 11-04 추가 | `LectureLayer`, `PreviewLayer` (`text-12-regular` · `text-12-bold`) | 4-2 ✅ |
| `top` | 시간표 헤더. 높이 56(여백 13 · 20). 변형 3개: `기본`(탭 · + · ··· · 직접 추가 · 시간표 비교), 비교 중 왼쪽 `메인 시간표`(탭 · + · ···), 비교 중 오른쪽 `복수 시간표`(탭 · ··· · 비교 종료). 10-07 추가. 11-09 에 탭 스크롤 화살표가 `Icon/arrow/left` · `right` 로, 비선택 탭 글자가 `Text/Assistive`, 고른 탭 배경이 `Background/lightField` 로 바뀜 | `MainScreen` 의 헤더 | 4-3, 9-2 |
| `드롭다운` | 펼친 목록(학기 목록). 테두리 1px `Line/border`, 둥글기 8, 그림자 `0 0 10px #000 · 10%`. 한 줄 42px(여백 12 · 16), 글자 `15/title/regular`, 줄 사이 선 없음, 고를 줄 배경 `Background/lightField`. 10-07 추가 | `shared/ui/popup.ts` (`Select`, `Menu`) | 2-3, 4-3 |
| `관심강좌 버튼` | 30px 원, 테두리 `Line/light`, 아이콘 `Icon/bookmark` 16px. 변형 `기본`(배경 `Background/Normal`, 아이콘 `Icon/nomal`) · `선택`(배경 `Background/deem2`, 아이콘 `Icon/onItem`). 10-07 추가, 11-09 에 `호버` 가 빠짐 (디자인 문의 4-26) | `IconButton` (`circle`) | 5-1 ✅ |
| `Toggle Button` | 패널 접기 버튼 27 × 57 (4-1 에서 화면으로 잰 값과 같다). 10-07 추가. 화면에서는 10-12 에 `토글 버튼` 으로 바뀌어 접힌 뒤 펼칠 때만 쓴다 | `MainScreen` | 4-1 ✅ |
| `토글 버튼` | 학기 오른쪽의 패널 접기. `Icon/sidebar` 16px(그림 14 × 12), 여백 10, `Text/med`. 10-13 추가 | `MainPanel` | 4-1 |
| `alert` | 확인 팝업. 라이트 · 다크 변형. 10-13 추가 | `ConfirmDialog` | 2-3 ✅ |
| `필터 LNB`, `체크박스 버튼`, `즐겨찾기 버튼` | 필터 모달의 왼쪽 목록(카테고리마다 선택 변형)과 고르는 칸. 10-13 추가 | `SearchFilterDialog`, `shared/ui/Checkbox` | 5-3 |
| `Add button` | 담기 버튼. 11-09 에 `Add Icon` 을 대신함. `관심강좌 버튼` 과 같은 값에 아이콘 `Icon/add` 16px | `IconButton` (`circle`) | 5-1 ✅ |
| `Icon/*` 아이콘 | 11-09 에 아이콘이 컴포넌트가 됐고 SVG 를 받았다(`apps/snutt-web/design-icons/`). 16px: add · bookmark · clock · edit · map · more · sidebar · switch · tag · trash, 24px: arrow left · right · close · theme light · dark · kakaotalk · person, 30px: `Icon/Tab/*`(search · review · friend · more, light · dark 같은 모양), `Logo` 24px. `notice / trash` 는 `Icon/trash` 로 바뀜. trash · kakaotalk · person 은 아직 쓰는 화면이 없다 (디자인 문의 4-24). 11-18 에 `Icon/duplicate`(24px 줄)가 추가됐다. SVG 를 아직 받지 못했고 완료 영역에 쓰는 화면이 없다 | `yarn generate:icons` → `shared/ui/icons` | - |
| `탭 버튼` | 강의 상세 / 강의평 전환. 고른 칸 흰 배경 · 글자 `#808080`, 나머지 `#B8B8B8`, `14/SemiBold`, 여백 2 · 10, 둥글기 4. 두 변형 모두 `강의 상세 \| 강의평` 순서. 11-09 추가 | `shared/ui/Tabs` (segmented) | 8-4 ✅ |
| `button` | 글자 버튼. 116 × 38(여백 8 · 45), 둥글기 6, 글자 15px Medium(줄 높이 22, 자간 −0.408px, 텍스트 스타일 없음). 변형 `disabled`(배경 `#F7F7F7` = `Background/light` 값, 글자 `Text/med`, 예시 `취소`) · `enabled`(배경 `SNUTT/mint`, 글자 `Text/onBG`, 예시 `추가`). 직접 추가 · 강의 편집의 버튼이 이 인스턴스로 바뀜. 11-24 추가 | `shared/ui/Button` (`secondary` · `primary`) | 6-2 ✅, 6-4 ✅ |
| `switch` | iOS 모양 토글 44.42 × 27. 변형 `status=on`(바탕 `SNUTT/mint`) · `status=off`(바탕 `Fill/Light/Secondary`, Semantic 밖), 손잡이 흰색 23.5px + 그림자 두 겹. `더보기_시간표 설정` 에서 쓴다. 꺼진 바탕은 `Line/light` 로 읽는다(디자인 문의 4-29). 11-24 추가 | `shared/ui/Switch` | 9-6 |
| `검색 목록 영역`, `강의평 바로가기 버튼` | 목록 패널 전체, 평점(`★ 4.0 (1)`)을 눌러 강의평으로 가는 버튼으로 추정. 10-13 추가 | `MainPanel`, `LectureCell` | 5-1, 8-4 |

**텍스트 스타일**: Figma 에 `크기/굵기` 이름의 텍스트 스타일이 생겼다(메인 화면과 위 컴포넌트에만 적용, 강의 상세 · 강의평 등 다른 화면은 아직 값이 직접 들어가 있다). 코드에서는 `text-14-semibold` 처럼 같은 이름으로 쓴다(#247).
`22/Bold`, `17/Bold`, `17/SemiBold`, `15/Bold`, `14/SemiBold`, `14/Medium`, `14/Regular`, `13/Medium`, `13/Regular`, `12/Medium` 10개다.
10-07 에 펼친 목록용 `15/title/regular` (15px Regular, 줄 높이 100%) 가 생겼다. 이름 방식이 달라서 코드에서는 `text-15-regular` 로 쓴다.

**오버레이** (2-3 에서 화면에서 쟀다. 펼친 목록은 10-07 에 생긴 `드롭다운` 컴포넌트로 바꿨다):

| Figma | 내용 | 코드 |
|---|---|---|
| `팝업 예시` 의 `alert` | 폭 264, 둥글기 10, 안쪽 여백 위 36 · 나머지 12. 질문(14px, 가운데) 아래 24px 에 취소(`Background/light`) · 확인(`SNUTT/mint`) 버튼 116 × 38. 딤 `#000000 · 20%` | `ConfirmDialog` |
| `필터` 모달 | 695 × 648, 둥글기 15, 흰 배경, 그림자 `0 0 50px 10px #041E1D · 10%`, 닫기 아이콘 30px | `Dialog` (내용은 5-3) |
| `시간대 검색` 모달 (10-14, `필터 기타` 옆 `home(1200 ~)`) | 695 × 838, 제목 `20px SemiBold`. 위 가운데 안내 상자(336 × 41, 검정 50% · 흐림 4, 둥글기 10, `확인` 은 `SNUTT/milkMint`). 그리드에 시간표 강의는 회색(`#787880 · 20%`), 고른 칸은 `SNUTT/mint · 50%`. 아래 줄 `빈 시간대만 검색`(`체크박스 버튼` 15px) · `초기화`(`ic/reset`) · `완료`(80 × 32) | `TimeSearchDialog` + 그리드 `OccupiedLayer` · `SelectableLayer` (5-4, 디자인 문의 4-18) |
| 강의 상세의 색상 드롭다운 | 폭 159, 둥글기 8, 그림자 `0 0 10px #000 · 10%`. 한 줄 49px(여백 16), 글자 13px, 오른쪽에 글자색 · 배경색 견본 20px 두 칸, 줄 사이 선. 색이 이전 hex(`GRAY2` 등) | 펼친 목록은 위 `드롭다운` 모양으로 통일 (디자인 문의 4-6) |

학기 드롭다운, 헤더 `···` 메뉴, 직접 추가의 요일 · 시간 선택, 색상 선택 모두 `드롭다운` 모양을 쓴다. 강의 상세의 색상 드롭다운만 이전 모양(줄 사이 선, 49px)이라 맞출지 문의했다. (디자인 문의 4-6)

**시간표 헤더** (4-3 에서 화면에서 쟀다. 10-07 에 `top` 컴포넌트가 됐다): 탭은 여백 4 · 8, 둥글기 5, 탭 사이 6px, 탭 묶음과 `+` 사이 10px. 이름 `14/SemiBold` (고른 탭 `#000000`, 나머지 `#B8B8B8`), 고른 탭에만 학점 `14/Regular` · `Text/med` 와 배경 `#F2F4F6`(hex, `Background/lightField` 로 대신). 기본 시간표는 이름 앞에 15px 민트 체크.
헤더 오른쪽은 `···` · 직접 추가 · 시간표 비교이고, 위 디자인 변경 표의 공유 · 다운로드 아이콘은 지금 Figma 에 없다. (디자인 문의 4-7) 9-1 에서 예전 시안의 자리(`···` 왼쪽)에 아이콘 버튼으로 두었다. (디자인 문의 4-20)

---

## 0. 전제 및 리스크

### API: v2 기준으로 개발

dev 서버 OpenAPI 명세(`https://snutt-api-dev.wafflestudio.com/v3/api-docs`)는 현재 **OpenAPI 3.1 + `/v2/...` 경로만** 노출한다.
기획 스펙의 API 목록은 v1 기준이라 실제와 다르므로 참고용으로만 본다.

`@sf/snutt-api` 현재 상태:

| 파일 | 내용 | 관리 방식 |
|---|---|---|
| `specs/v1.json`, `specs/v2.json` | 받아온 v1(v1compat) / v2 명세 원본. 재생성 시 diff 로 API 변경 확인 | `yarn generate:snutt-timetable` |
| `src/apis/snutt-timetable/v1/schemas.ts` | 명세에서 생성한 v1 타입 (**아직 사용 안 함**. 명세 버그가 고쳐져서 `legacySchemas.ts` 대신 쓸 수 있다) | 자동 생성 |
| `src/apis/snutt-timetable/v1/legacySchemas.ts` | v1 타입. v1 엔드포인트와 snutt-webclient 가 사용 | 수동 관리 |
| `src/apis/snutt-timetable/v1/index.ts` | v1 엔드포인트 정의 | 수동 |
| `src/apis/snutt-timetable/v2/schemas.ts` | 명세에서 생성한 v2 타입 | 자동 생성 |
| `src/apis/snutt-timetable/v2/index.ts` | v2 엔드포인트 정의 | 수동. `yarn check:snutt-timetable` 이 명세와 대조 |

- snutt-web 은 **v2 엔드포인트만** 사용한다. 필요한 엔드포인트를 `@sf/snutt-api`에 v2 스키마 기반으로 추가해 나간다.
- v1 은 snutt-webclient 교체 시점에 `legacySchemas.ts`와 함께 제거한다.
- v1 은 새 백엔드(snutt-v2)의 호환 계층(`v1compat`)으로 동작 중이다. (2026-09 dev 서버에서 확인)
- **v1 / v2 인증 헤더가 다르다.** (백엔드 소스 `PlatformKeyInterceptor`, `UserAuthInterceptor` 확인)

  | | v1 | v2 |
  |---|---|---|
  | 앱 식별 | `x-access-apikey` | `x-os-type: web` + `x-client-key: <web 용 key>` (key 는 2026-10 백엔드에서 받음. `apps/snutt-web/.env.local`) |
  | 사용자 토큰 | `x-access-token` | `Authorization: Bearer <accessToken>` |

  v2 의 `userId` 는 서버가 토큰에서 채운다. 클라이언트가 보내지 않는다.
- 예전 백엔드 명세 버그 2가지는 고쳐졌다. (2026-10-15 확인)
  1. 그룹 명세(`/v3/api-docs/v1compat`, `/v3/api-docs/v2`)에 `components.schemas` 가 없던 것. 이제 생성 스크립트는 그룹 명세만 받는다.
  2. `is` 로 시작하는 boolean 필드가 `is` 없이 기록되던 것. 이제 `isPrimary`, `isAdmin`, `isForced` 처럼 실제 이름으로 나온다.
- 명세 거의 전부에 `required` 가 있다. (v2 스키마 108개 중 104개) 없는 스키마는 생성 스크립트가 "응답 스키마의 null 불가 필드는 항상 온다"로 본다.
- 2026-11-28 명세부터 `$ref` 필드의 nullable 표기(`oneOf: [$ref, null]`)가 빠졌다 (`customColor`, `evaluationSummary`, `location`, `nextLecture`, `SemesterStatusResponse.current` 등). 생성 타입은 `?: T` 가 되어 `null` 을 받지 않는다. 서버는 여전히 null 을 보낼 수 있다고 보고 응답은 `?.` · `??` 로 읽고, 요청에서는 `null` 대신 필드를 뺀다 (`toColorRequest`). 미결 사항 "명세 `$ref` nullable 누락"
- 명세와 동기화하는 순서는 프로젝트 스킬 `/sync-snutt-api` 에 있다. (`.claude/skills/sync-snutt-api/SKILL.md`)

기획 스펙 대비 v2 매핑 (전체):

| 기능 | v2 엔드포인트 | 비고 |
|---|---|---|
| 시간표 목록/생성 | `GET, POST /v2/timetables` | |
| 최근 시간표 | `GET /v2/timetables/recent` | |
| 시간표 상세/수정/삭제 | `GET, PATCH, DELETE /v2/timetables/{timetableId}` | |
| 학기별 시간표 목록 | `GET /v2/timetables/{year}/{semester}` | |
| 기본 시간표 지정/해제 | `PUT, DELETE /v2/timetables/{timetableId}/primary` | |
| 시간표 복사 | `POST /v2/timetables/{timetableId}/copy` | 본문 없음. 응답은 새 전체 목록이라 만든 시간표는 이전 목록에 없던 것으로 찾는다. 이름은 서버가 정한다 (4-3) |
| 시간표 테마 변경 | `PUT /v2/timetables/{timetableId}/theme` | |
| 강의 추가 | `POST /v2/timetables/{timetableId}/lectures` | 시간이 겹치면 409 `lecture-time-overlap`(`'…' 강의와 시간이 겹칩니다. 강의를 덮어씌우겠습니까?`). `isForced: true` 로 다시 보내면 겹치는 강의를 **빼고** 넣는다. 같은 강의는 409 `duplicate-lecture`, 다른 학기 강의는 403 `lecture-semester-mismatch` (dev 서버 확인) |
| 직접 추가 | `POST /v2/timetables/{timetableId}/lectures/custom` | |
| 강의 수정/삭제 (색상 포함) | `PATCH, DELETE /v2/timetables/{timetableId}/lectures/{timetableLectureId}` | v2 는 `paletteIndex` + `customColor` (hex) |
| 강의 원래대로 (reset) | `POST .../lectures/{timetableLectureId}/reset` | 고친 수강편람 강의를 수강편람 값으로 되돌린다. 본문 `{ isForced }`, 응답은 바뀐 시간표. **겹칠 때의 응답은 dev 서버에서 확인하지 않았다.** 본문에 `isForced` 가 있어 다른 강의 요청과 같다고 봤다: 409 `lecture-time-overlap` 이면 묻고 `isForced: true` 로 다시 보낸다 (6-2) |
| 강의 검색 | `POST /v2/lectures/search` | cursor 기반 페이지네이션(`last` 로 끝을 알림, 전체 개수 `totalCount` 는 오지 않음), `evaluationSummary` 포함. 토큰 없이 되고, 검색어가 비면 학기의 모든 강의 (dev 서버 확인). 시간 조건: `times` 는 수업 시간마다 그것을 통째로 품는 구간이 하나 있어야 하고(이어진 두 구간에 걸치면 빠짐), `timesToExclude` 는 겹치는 수업 시간이 없어야 한다(끝과 시작이 맞닿는 것은 겹치지 않음). 둘을 함께 보내면 둘 다 만족하는 강의, 어느 조건이든 있으면 수업 시간이 없는 강의는 빠진다 (2026-10-17 dev 확인). `limit` 은 100 은 되고 200 은 400 `invalid-parameter` |
| 검색 필터 태그 | `GET /v2/tags/{year}/{semester}` | 학과·분류·학년·학점·교양영역·(구)교양영역·강사·정렬 기준. 로그인해야 받는다. 교양영역은 묶음 없이 이름만 온다. 기타(`etcTags`)의 값 `E` · `MO` 는 오지 않아 앱에 둔다 (dev 서버 확인, 10-22) |
| 코스 태그 | `GET /v2/tags/courses` | |
| 관심강좌 | `GET /v2/bookmarks`, `POST, DELETE /v2/bookmarks/lectures/{lectureId}` | 추가 · 삭제는 본문 없이 200. 이미 있는 것을 추가하거나 없는 것을 지워도 200 (dev 서버 확인) |
| 관심강좌 담기 여부 | `GET /v2/bookmarks/lectures/{lectureId}/state` | |
| 빈자리 알림 | `GET /v2/vacancy-notifications/lectures`, `POST, DELETE .../{lectureId}` | 현재 디자인에서 쓰지 않음 (관심 목록 탭이 빠짐) |
| 빈자리 알림 등록 여부 | `GET /v2/vacancy-notifications/lectures/{lectureId}/state` | |
| 로그인/회원가입 | `POST /v2/auth/login`, `/v2/auth/login/{provider}`, `/v2/auth/register` | 가입 시 `email` 필수 (2026-11-28 명세부터. 그 전에는 선택). 로그인 실패는 403 `password-mismatch` · `unregistered-local-id`, 가입 실패는 400 `invalid-password`(영문 · 숫자를 포함한 6~20자) · 409 `duplicate-local-id`. 서버 문구를 그대로 보여 준다 (dev 서버 확인) |
| 토큰 갱신 · 로그아웃 | `POST /v2/auth/refresh`, `POST /v2/auth/logout` | access token 은 2시간 JWT. refresh token 은 갱신할 때마다 새것으로 바뀌고 쓴 것은 401 `invalid-refresh-token`. 로그아웃은 refresh token 만 폐기하고 access token 은 만료까지 남는다 (dev 서버 확인) |
| 비밀번호 재설정 | `POST /v2/auth/password/reset/request`, `/v2/auth/password/reset/verify`, `/v2/auth/password/reset/confirm` | request: 아이디 → 가린 이메일 반환 + 코드 전송. verify: 코드 → resetToken. confirm: resetToken + 새 비밀번호 → 완료. v1 과 달리 request 한 번에 이메일 확인 + 코드 전송이 같이 된다 (3-3) |
| 아이디 찾기 | `POST /v2/auth/id/find` | 이메일 → 아이디 전송. 가입되지 않은 이메일도 같은 응답을 보낼 수 있다 (3-3) |
| 내 정보 | `GET, PATCH, DELETE /v2/users/me` | 응답에 아이디 `localId` 가 있다 (2026-12-18 명세부터. 그 전에는 없어서 9-3 에서 아이디 줄을 뺐다가 2027-01-02 에 넣었다). 명세상 null 일 수 있다. PATCH 는 닉네임만 바꾸고 서버가 태그를 다시 붙인다 |
| 소셜 연동/해제 | `POST, DELETE /v2/users/me/social/{provider}` | 응답에 연결된 로그인 방법과 새 토큰(이전 토큰은 버려짐) |
| 비밀번호 | `POST, PATCH /v2/users/me/password` | POST 는 아이디 · 비밀번호 등록(소셜로만 가입한 사용자. 본문 `{ localId, password }`, 응답은 로그인 방법과 새 토큰), PATCH 는 변경(새 토큰). 둘 다 받은 토큰을 저장한다 (9-3) |
| 알림 | `GET /v2/notifications`, `GET /v2/notifications/count` | cursor 기반. `type` 은 0 ~ 7 숫자(snutt-webclient v1 매핑을 따르고 7 은 일반으로 읽음) |
| 피드백 | `POST /v2/feedback` | 더보기의 개발자 괴롭히기. 본문 `{ email?, message }`. 9-6 에서 `@sf/snutt-api` 에 추가 |
| 학기 상태 (현재/다음) | `GET /v2/semesters/status` | 현재 수강신청 학기 판단에 사용 |
| 수강편람 (학기 목록) | `GET /v2/coursebooks`, `GET /v2/coursebooks/recent` | |
| 테마 (강의 색상 팔레트) | `GET, POST /v2/themes`, `GET, PATCH, DELETE /v2/themes/{themeId}` | |
| 테마 복사/기본 지정 | `POST /v2/themes/{themeId}/copy`, `POST, DELETE /v2/themes/{themeId}/default` | |
| 건물 정보 | `GET /v2/buildings` | 강의 상세의 "지도에서 보기" (6-3) |
| 강의평 통계 | `GET /v2/courses/{courseId}/evaluation-summary` | 강의평 수, 평균 점수, 항목별 평균(성적 `avgGradeSatisfaction` · 강의력 `avgTeachingSkill` · 유익함 `avgGains` · 널널함 `avgLifeBalance`). 강의평은 강의가 아니라 강좌(`courseId`, 강의 응답에 있음) 단위다. **강의평 API 는 모두 이메일 인증을 한 사용자만** 쓸 수 있고, 아니면 403 `email-not-verified` (`이메일 인증이 완료된 후 강의평을 확인할 수 있습니다`). 토큰이 없으면 401 (dev 서버 확인, 2026-10-17) |
| 강의평 목록 | `GET /v2/courses/{courseId}/evaluations` | `sort=RECOMMENDED \| LATEST`(기본 최신순), cursor 기반. 쪽 크기는 서버가 정한다(`limit` 없음). `year`, `semester` 로 학기를 거를 수 있다 |
| 이 강좌의 내 강의평 | `GET /v2/courses/{courseId}/evaluations/me` | 배열 |
| 강의평 작성 | `POST /v2/lectures/{lectureId}/evaluations` | 강좌가 아니라 수강한 학기의 강의에 쓴다. 본문은 내용, 평점, 항목별 점수 4개 (모두 필수) |
| 강의평을 쓸 강의 | `GET /v2/courses/{courseId}` | 강좌와 학기별 강의(`lectures`). 강의마다 내 강의평이 있는지(`myEvaluationExists`)가 온다. 작성 모달의 수강 학기 목록 (8-5) |
| 강의평 수정/삭제 | `PATCH, DELETE /v2/evaluations/{evaluationId}` | ⋮ 메뉴. 고칠 수 있는지는 응답의 `isMine` (2026-11-28 명세에서 `isModifiable` 이 바뀜). 수정은 바뀐 필드만 |
| 강의평 좋아요 | `POST, DELETE /v2/evaluations/{evaluationId}/like` | 바뀐 강의평(좋아요 수 포함)을 돌려준다 |
| 강의평 신고 | `POST /v2/evaluations/{evaluationId}/report` | ⋮ 메뉴. 본문 `{ content }` |
| 이메일 인증 | `POST, DELETE /v2/users/me/email/verification`, `POST .../verification/code` | 강의평을 보려면 필요. 메일을 보내고(`{ email }`) 받은 번호를 확인한다(`{ code }` → `isEmailVerified`). `api/email-verification.ts` (8-6, `DELETE` 는 아직 안 씀) |
| 강의평 탭 | `GET /v2/evaluations/tags`, `GET /v2/evaluations/tags/{tag}`, `GET /v2/evaluations/me`, `GET /v2/courses`, `GET /v2/users/me/lectures/latest` | 둘러보기 태그(`RECENT` · `RECOMMENDED` · `WELL_TAUGHT` 등, 제목은 서버가 줌)와 태그별 강의평, 내 강의평, 강좌 검색(`query`), 최근 수강한 강의(`excludeEvaluated`). 수강한 강의에는 `courseId` 가 없다 (8-6). 2026-11-28 명세부터 수강한 강의에 `avgRating` · `evalCount` · `myEvaluationExists` · `recentEvaluations`(최근 강의평 최대 2개)가 온다. 아직 화면에 쓰지 않는다 |
| 친구 목록/요청 | `GET, POST /v2/friends`, `DELETE /v2/friends/{friendId}` | 8-1 에서 아래 친구 엔드포인트를 모두 `@sf/snutt-api` 에 추가. 목록은 `state`(`ACTIVE` · `REQUESTED` · `REQUESTING`)가 필수이고 쪽을 나누지 않는다. 다른 값은 400 `invalid-parameter`. 이름을 붙이지 않은 친구는 `displayName` 이 빠진다 (dev 서버 확인) |
| 친구 수락/거절 | `POST /v2/friends/{friendId}/accept`, `.../decline` | 수락은 친구를 돌려주고, 거절은 본문이 없다 (명세) |
| 친구 닉네임 | `PATCH /v2/friends/{friendId}/display-name` | 8-2 의 `친구 이름 설정`. 응답은 바뀐 친구 |
| 카카오 링크 친구 추가 | `GET /v2/friends/generate-link`, `POST /v2/friends/accept-link/{requestToken}` | 8-2. 링크는 `/friends/invite?token=<requestToken>`, 보내기는 카카오 JavaScript SDK 2.8.5 (`NEXT_PUBLIC_KAKAO_JS_KEY`, secret `SNUTT_WEB_KAKAO_JS_KEY`. 없으면 링크 복사만). **배포 전 할 일**: GitHub 의 dev · prod environment 에 secret `SNUTT_WEB_KAKAO_JS_KEY` 등록 필요(아직 없음. 비어 있으면 카카오 버튼만 숨는다). 남은 것: 카카오 콘솔에서 [플랫폼 키] > [JavaScript 키] > [JavaScript SDK 도메인] 과 [제품 링크 관리] > [웹 도메인] 에 배포 도메인 등록(기본 웹 도메인은 바꾸지 않는다). 2026-12-27 로컬에서 dev 서버로 링크 복사 · 수락과 카카오톡 보내기를 확인(사용자). 메시지의 `초대 확인하기` 는 등록되지 않은 도메인이면 기본 웹 도메인(`snutt.wafflestudio.com`)으로 열리고, `localhost` 는 웹 도메인으로 등록할 수 없어(`시스템에 예약된 URL 호스트입니다.`) 배포한 뒤 확인한다 (디자인 문의 4-31) |
| 친구 시간표 / 학기 | `GET /v2/friends/{friendId}/primary-table`, `.../coursebooks` | 8-3 에서 사용. 학기 목록은 친구가 기본 시간표를 가진 학기만 최근 학기부터 온다. 그 학기에 기본 시간표가 없으면 404 `primary-timetable-not-found`(앱에서는 "시간표 없음"), 친구가 아니면 404 `friend-not-found`. 강의의 `color` 에 친구 테마로 정한 색이 와서, 친구 테마가 내 테마 목록에 없어도 그 색으로 그린다 (dev 서버 확인, 2026-11-14) |

> 친구 API 가 core(snutt-api) v2 명세에 모두 들어 있다. 기획 스펙은 별도 friends-api 서버를 가정했으므로, 별도 서버가 여전히 필요한지 백엔드에 확인한다. 필요 없다면 Phase 1-3 의 friends-api 클라이언트는 `@sf/snutt-api` v2 엔드포인트 추가로 대체된다.

**v2 에 없는 기능 (여전히 v1 전용 또는 서버 미지원)**:

| 기능 | 상태 |
|---|---|
| 시간표 이미지 내보내기 / 링크 공유 | 클라이언트 렌더링(이미지) + 서버 미지원(링크). v2 명세에 없음 |
| 공식 수강편람 강의 조회 | `GET /v2/coursebooks/official` 존재하나 웹 클라이언트 직접 사용 불필요 (검색 API가 대체) |

→ **기획 스펙의 모든 핵심 기능이 v2에 존재한다.** 강의 색상 모델만 v1(colorIndex 0–9) → v2(paletteIndex + customColor hex)로 변경됐으므로 entities 설계 시 주의.

### 기술 리스크

- **React 19 hoisting**: ✅ 0-1 에서 확인. snutt-web 만 React 19 가 nested 로 설치되고 나머지 앱은 React 18 그대로다. 대신 Yarn 1 이 peer 의존성을 설치하지 않아 vitest 가 루트의 vite 5 를 잡는 문제가 있어 `vite` 를 직접 명시했다.
- **React 19 패키지 설치 위치**: Yarn 1 은 다른 앱에 없는 패키지를 루트로 올려 설치해서 루트의 React 18 을 잡는다. React 에 의존하는 새 패키지(Base UI, Testing Library)는 루트 `package.json` 의 `workspaces.nohoist` 로 snutt-web 안에 설치한다. (2-2 에서 확인)
- **Node 버전 고정**: 저장소에 Node 버전이 정해져 있지 않아 CI 는 러너 기본 Node 를 썼다. 루트 `.nvmrc`(22) 와 테스트 워크플로의 `actions/setup-node` 로 고정했다. 배포 워크플로는 러너 기본 Node 그대로다(별도 확인 필요). Node 24 는 전체 앱 확인 후 올린다.
- **TypeScript 7 미사용**: TS 7 은 기존 컴파일러 API 를 제공하지 않아 typescript-eslint, Next 빌드 타입 검사와 호환되지 않는다. 6.0 을 쓴다.
- **이미지 내보내기**: html2canvas 는 Tailwind v4 기본 색상 포맷인 `oklch()`를 파싱하지 못한다. `html-to-image` 또는 `modern-screenshot` 사용. ✅ 9-1 에서 `html-to-image` 로 만들었다(`shared/lib/export-image.ts`). Pretendard dynamic subset 은 글꼴 파일이 90여 개라, html-to-image 가 전부 받지 않도록 그리드 글자를 덮는 `unicode-range` 의 파일만 넣는다.
- **localStorage 토큰**: 서버에서 인증 상태를 알 수 없으므로 사실상 전부 클라이언트 렌더링이다. SSR 을 억지로 쓰지 않고 라우트 단위 `'use client'`. 배포가 정적 호스팅이면 `output: 'export'` 검토.
- **timetable-picker 는 최소 너비(1200px) 예외**: 팝업(popup opener) · RN WebView 안에서 동작하므로 모바일 폭 대응 필요. #235/#238 의 origin 검사 로직 이식.
- 기획 스펙의 개발 순서에 **알림(8번)이 빠져 있음** → Phase 9 에 포함.

---

## 1. 디렉토리 구조

**Feature 중심 + 얇은 API 층 + 순수 도메인** 구조를 쓴다.

이 앱의 복잡도는 (1) 시간표 도메인 계산(충돌, 학점, time mask, 그리드 배치)과 (2) 메인 화면 UI 상태에 몰려 있고, API 호출은 대부분 CRUD 전달이다.
그래서 계층은 도메인과 UI 상태에 두고, API 경로는 짧게 유지한다.

```
apps/snutt-web/src/
├── app/                          # 라우팅·레이아웃만 (얇게)
│   ├── providers.tsx             # QueryClient, 환경 의존 context
│   ├── (auth)/login | register | password-reset
│   ├── (main)/layout.tsx         # AuthGuard + Header + IconBar
│   ├── (main)/page.tsx           # 메인 시간표
│   ├── (main)/friends/ | mypage/
│   └── timetable-picker/         # 위젯 (별도 레이아웃, 모바일 대응)
├── domain/                       # 순수 TS. React / API 를 모름. 테스트 집중 구역
│   ├── time.ts  lecture.ts  timetable.ts  grid-layout.ts …
├── api/                          # 서버와의 경계
│   ├── client.ts                 # @sf/snutt-api 인스턴스, 토큰, 에러 변환
│   ├── mappers/                  # v2 응답 → domain 타입
│   └── timetable.ts  search.ts … # queryOptions 팩토리 + mutation hook
├── features/
│   ├── timetable/                # 탭, 학기 선택, 그리드 연결
│   ├── search/                   # 검색 패널, 필터 모달, 시간 필터
│   ├── lecture-detail/
│   ├── custom-lecture/
│   ├── bookmark/
│   ├── friends/  auth/  mypage/  export/  notification/
│   └── (각 feature: components/, hooks, 필요 시 store.ts)
└── shared/
    ├── ui/                       # Button, Input, Dialog, Tabs, Dropdown, ColorPalette …
    ├── timetable-grid/           # 가장 많이 재사용되는 컴포넌트, 별도 관리
    └── lib/
```

데이터 흐름: `컴포넌트 → useQuery(timetableQueries.detail(id)) → api/ → @sf/snutt-api → mappers → domain 타입`

### 검토한 다른 구조

| 구조 | 채택하지 않은 이유 |
|---|---|
| snutt-webclient 식 레이어 (entities / repositories / usecases / infrastructure + DI context) | API 하나에 파일 4~5개. service 대부분이 전달만 하고, 결과 래퍼(`RepositoryResponse`)가 TanStack Query 의 throw 기반 에러 처리와 겹친다 |
| Feature-Sliced Design | 이 규모에선 무겁고, feature / widget 분류 논쟁이 생기며 Next 의 `app/` 과 이름이 겹친다 |
| 라우트 옆에 두기 (`app/**/_components`) | 메인은 라우트 하나에 상태 5개, 그리드는 여러 라우트에서 공유해서 효과가 적다. 한 라우트 전용 화면에만 부분 적용 가능 |
| domain 을 `packages/` 로 분리 | 아직 이르다. `domain/` 이 아무것도 import 하지 않게 지켜 두면 나중에 그대로 옮길 수 있다 |

### BFF (Next 서버 경유) 여부: 보류

브라우저 → Next 서버(httpOnly 쿠키) → snutt-api 구조로 가면 토큰이 XSS 로부터 안전하고 API key 가 노출되지 않으며, 서버에서 인증 분기가 가능하다.
대신 Node 서버 운영이 필요하고(theme-market 처럼 컨테이너 배포), 팝업 / RN WebView 로 열리는 timetable-picker 에서는 쿠키 인증이 제한될 수 있다.

- v2 인증 방식(토큰 헤더, refresh 흐름) 확인 후 **Phase 3(인증) 전에 결정**한다. Phase 1~2 는 영향 없음.
- 3-1 은 BFF 없이 브라우저 저장(localStorage)과 클라이언트 갱신으로 진행했다. 배포 방식(정적 호스팅 / Node 서버)이 정해질 때 다시 본다. 토큰을 다루는 곳이 `api/client.ts` 하나라 바꿀 때 고칠 곳은 그 파일과 `useSignedIn` 이다.
- 어느 쪽이든 전환 비용을 줄이기 위해 **토큰 처리는 `api/client.ts` 한 곳에만** 둔다.

### 설계 포인트

**1. `TimetableGrid`는 처음부터 모드를 분리해 설계**

같은 그리드를 메인(편집), 친구(읽기 전용), 비교(2개 나란히), 시간 필터(블록 선택), 검색 hover(미리보기), picker 에서 쓴다.
`readonly` / `editable` / `selectable` / `preview` 레이어로 나눈다. 나중에 기능을 붙이면 props 가 끝없이 늘어난다.

**2. 메인 레이아웃 상태는 하나의 `MainView` 객체**

Figma 완료 영역에서 비교 화면이 검색 패널과 함께 열리므로, 패널과 비교를 서로 독립된 두 필드로 둔다. 각 필드 안은 discriminated union 이다.

```ts
type MainView = {
  panel: PanelView | null; // null = 패널 접힘
  compare: { right: TimetableId } | null; // 비교 중이면 오른쪽 시간표
};

type PanelView =
  | {
      type: 'list';
      tab: 'search' | 'lectures' | 'bookmark'; // 검색 · 강의 목록 · 관심강좌
      // 목록 옆 상세 패널. timetable: 시간표에 담긴 강의(lecture=), coursebook: 담지 않은 수강편람 강의(course=)
      detail:
        | { source: 'timetable'; lectureId: string; view: 'info' | 'review'; editing: boolean }
        | { source: 'coursebook'; lectureId: string; view: 'info' | 'review' }
        | null;
    }
  | { type: 'custom-form' }; // 직접 추가. 검색 패널 자리를 대체
```

- URL search params 와 동기화 → 뒤로가기/새로고침 자연스럽게 동작 (`features/main/main-view.ts`. 기본값은 URL 에 쓰지 않아 처음 화면은 `/`)
- 패널을 접으면 `panel=closed` 만 남는다. 좌측 바의 `검색` 으로 펼치면 처음 화면(검색 탭)으로 돌아온다
- 검색 결과의 셀을 누르면 강의 상세를 연다. 담긴 강의는 시간표 강의의 상세, 아니면 수강편람 강의의 상세(색상 · 편집 · 삭제 대신 `시간표에 담기`)이고, 담으면 시간표 강의의 상세로 바뀐다. 수강편람 강의는 단건 조회 API 가 없어 누를 때 받아 둔 것을 쓰므로, 새로 고침하면 상세가 닫힌다
- hover 미리보기처럼 패널↔그리드 간 휘발성 공유 상태만 작은 store(`useSyncExternalStore`)로. Zustand 는 Yarn 1 hoisting 문제로 넣지 않았다 (5-2)

**3. 상태 관리**

- 서버 상태: TanStack Query v5 (`api/` 의 `queryOptions` 팩토리로 query key / fn 을 한 곳에서 관리)
- UI 상태: `useState` / `useReducer`
- 전역: `useSyncExternalStore` 로 만든 작은 store (필요할 때만)

**4. 화면 크기: 반응형으로 만들지 않는다**

데스크톱 전용이다. Figma 에도 `home(1200 ~)` 과 `home(1920)` 두 크기만 있다.

| 화면 폭 | 동작 |
|---|---|
| 1200px 이상 | 좌측 바(80px)와 패널(430px)은 고정, 그리드가 남는 폭을 채운다. Figma 1920 프레임에서도 패널은 430px, 그리드만 1410px 로 넓어진다. 패널을 접으면 그리드가 그만큼 넓어진다 |
| 1200px 미만 | 화면 전체에 최소 너비 1200px 을 걸어 가로 스크롤. 레이아웃을 바꾸지 않는다 |
| 세로 | 좌측 바, 패널 머리(학기 선택 · 탭), 시간표 탭 줄은 고정하고 패널 목록만 스크롤. 그리드는 스크롤하지 않고 남은 높이를 시간 칸 수로 나눈다 (강의 시간이 넓어 칸이 늘면 한 칸이 낮아진다) |

- 예외: `timetable-picker` 는 팝업(popup opener) 또는 앱(RN WebView) 안에서 열리므로 모바일 폭에 맞춘다 (9-5).
- 휴대폰으로 웹에 들어온 경우도 가로 스크롤로 둔다. 필요하면 좁은 화면(예: 768px 미만)에 앱 안내 화면만 나중에 추가한다 (기획에 없음).

---

## 2. 개발 단위

PR 단위로 나눴다. 기획 스펙 순서에서 바꾼 점:
- **디자인 토큰을 인증보다 먼저** (로그인 페이지부터 공용 컴포넌트 필요)
- **그리드를 뼈대 단계에서 제대로** 구현
- **알림 추가**

상태: ✅ 완료 (PR 번호) · 🚧 진행 중 · 빈칸 대기. PR 을 올릴 때 해당 단위의 상태를 함께 갱신한다.

| Phase | 단위 | 내용 | 완료 기준 | 상태 |
|---|---|---|---|---|
| **0. 셋업** | 0-1 | Next 16 + Tailwind v4 + TS 6, turbo lint/tsc/test/build 연동 | 루트 `turbo run build` 통과, 다른 앱 영향 없음 | ✅ #240 |
| | 0-2 | `CLAUDE.md` + 앱 구조 확정 (경계 규칙 ESLint 강제) | | ✅ #242 |
| | 0-3 | v2 매핑표 완성 + 필요한 v2 엔드포인트를 `@sf/snutt-api`에 추가 | 기획 스펙 기능 전부 엔드포인트 확인 | ✅ #241 |
| **1. 기반** | 1-1 | `domain/` 작성 (webclient entities 참고, v2 기준 정리) + 단위 테스트 | | ✅ #243 |
| | 1-2a | `api/client.ts`(헤더, 토큰 저장, 에러 변환), mappers, queryOptions, QueryClient provider, MSW 테스트 환경. 확인용 아이디 로그인과 개발 페이지 `/api-check` | 테스트 페이지에서 `GET /v2/timetables` 성공 | ✅ #258 |
| | 1-2b | 메인 화면의 `useTimetables` 를 query · mutation 으로 바꾸고, 처음 학기 · 시간표는 `GET /v2/timetables/recent`(마지막으로 고친 시간표)로 정한다 | 메인 화면이 실제 시간표를 보여 주고 고친다 | ✅ #259 |
| | 1-3 | ev-api 클라이언트: 강의평 조회·통계·작성·좋아요 엔드포인트 (friends 는 core v2 에 있으면 `@sf/snutt-api` 에 추가) | 8-4, 8-5 에 필요한 엔드포인트 확인 | ✅ #272 |
| **2. 디자인 시스템** | 2-1 | 색 토큰 (Figma Variables → `yarn generate:tokens` → Tailwind 테마), **라이트 / 다크 테마** 전환 기반, Pretendard. 토큰 확인 페이지 `/tokens` (개발 전용) | 테마 전환 시 전체 색이 토큰으로 바뀜 | ✅ #246 |
| | 2-2 | 글자 스타일(Figma 텍스트 스타일), 아이콘(Material Symbols), Button, IconButton, TextField, SearchField, Chip, Tabs(밑줄 / 세그먼트). 개발 전용 `/ui` 페이지 | `/ui` 에서 라이트 / 다크 모두 확인 | ✅ #247 |
| | 2-3 | Base UI 기반 오버레이: ConfirmDialog(확인 팝업), Dialog(큰 모달), Menu(··· 같은 동작 목록), Select, ColorSelect(`색상1~9`). Toast 는 10-17 완료 영역 `관심강좌 추가` 에 생겨 `shared/ui/Toast` 로 만들었다 | | ✅ #252 |
| **3. 인증** | 3-1 | 로컬 로그인, 회원가입, AuthGuard, 토큰 관리(401 이면 한 번 갱신해 다시 보냄), 좌측 바 더보기의 로그아웃. 화면은 디자인 문의 4-12 | | ✅ #261 |
| | 3-2 | 소셜 로그인 (Google / Facebook / Kakao) + 더보기 → 내 계정의 SNS 연동 · 해제. 버튼은 신규 Figma 에 디자인이 없어 임시 모양(outline 버튼, 디자인 문의 4-12). 앱 키는 snutt-webclient 와 같은 앱(`NEXT_PUBLIC_GOOGLE_CLIENT_ID` = `VITE_GOOGLE_APP_ID`, `NEXT_PUBLIC_FACEBOOK_APP_ID`) 에 카카오 REST API 키(`NEXT_PUBLIC_KAKAO_REST_API_KEY`). 구글(GIS token client) · 페이스북(JS SDK)은 팝업에서 access token 을 받는다. 카카오는 예전 JS SDK(v1)의 팝업 로그인이 2026-12-31 지원 종료이고 v2 는 리다이렉트로 인가 코드만 줘서, `/oauth/kakao` 에서 REST API 키로 코드를 토큰으로 바꾼다(서버가 코드를 받지 않아 브라우저에서 교환하기로 2026-11-28 결정. 카카오 콘솔의 클라이언트 시크릿은 꺼 두어야 한다). 로그인 · 연동을 한 Redirect URI 로 처리하고 `state` 로 구분 · 검증한다. 애플은 웹 로그인을 붙이지 않아 연동은 앱에서만(해제는 웹에서도 됨). timetable-picker 인라인 로그인에는 넣지 않았다(아래 미결). 2026-12-26 카카오 콘솔 · 로컬 `.env.local` 설정 완료(사용자), 2026-12-27 카카오 로그인 확인(사용자). GitHub secret 등록과 구글 · 페이스북 확인은 남음(아래 미결) | | ✅ #304 |
| | 3-3 | 비밀번호 재설정 (이메일 인증) · 아이디 찾기. v2 흐름: `POST /v2/auth/password/reset/request`(아이디 → 가린 이메일 반환 + 코드 전송) → `verify`(코드 → resetToken) → `confirm`(새 비밀번호). 아이디 찾기: `POST /v2/auth/id/find`(이메일 → 전송). 로그인 화면에 `아이디 찾기` · `비밀번호 재설정` 버튼 추가. Figma 완료 영역에 화면 없어 예전 웹 디자인 흐름을 현재 토큰·공용 컴포넌트로 구현 (디자인 문의 4-12 항목 3). `@sf/snutt-api` v2 에 엔드포인트 4개 추가. | | ✅ #310 |
| **4. 메인 뼈대** | 4-1 | AppShell: 좌측 바(Figma `LNB`: 검색 · 강의평 · 친구 시간표 · 더보기 · 테마 전환), 헤더(직접 추가 · 시간표 비교), 접을 수 있는 패널(push), `MainView` 상태 + URL 동기화. 강의평은 8-6 에서 `/reviews` 로, 더보기는 9-3 에서 목록 패널 자리의 더보기 패널(`panel=more`)로 바뀜 | 패널 열림/접힘, 상세, 직접 추가, 비교가 빈 화면으로 전환됨 | ✅ #251 |
| | 4-2 | **TimetableGrid** (Figma `course`, 요일·시간 자동 범위, 블록에 강의명 + 장소, 모드 구조) | readonly 모드로 실데이터 렌더링 (실데이터 연결은 1-2 이후) | ✅ #250 |
| | 4-3 | 시간표 탭 CRUD (기본 시간표 체크 표시, 학점), 패널 상단 학기 드롭다운 (Figma `연도 선택`, 여름·겨울 포함), 헤더 ··· 메뉴 (이름 변경 · 복사 · 기본 지정/해제 · 삭제), 비교할 시간표 고르기. 1-2 전까지 예시 데이터(`features/main/sample-data.ts`)를 메모리에서 고친다. `복사`(#319)는 확인 없이 바로 하고 복사본을 고른다. 비교하는 쪽 메뉴에서는 왼쪽은 두고 비교할 시간표를 복사본으로 바꾼다 | | ✅ #253 · #319 |
| **5. 검색** | 5-1 | 검색 패널: 300ms debounce, 결과 목록 (`LectureCell` = Figma `cell`, `★ 4.0 (1)`, 학과·학년, 시간, 장소, 비고, 강의계획서 링크), 담기/빼기 토글, 관심강좌 토글, 시간이 겹치면 덮어쓸지 확인. 정해지지 않은 것은 디자인 문의 4-11 | | ✅ #260 |
| | 5-2 | 결과에 커서를 올리거나 포커스가 가면 고른 시간표 그리드에 그 자리를 반투명 검정 블록(강의명 + 장소)으로 미리 보여 줌. 상태는 `preview-store.ts`(`useSyncExternalStore`). 정해지지 않은 것은 디자인 문의 4-13 | | ✅ #262 |
| | 5-3 | 검색창의 필터 버튼과 적용 필터 칩(`×` 해제). 필터 모달: 정렬기준(평점 높은 순 / 강의평 많은 순), 분류, 학과(검색 · 즐겨찾기), 학년, 학점, 교양영역, (구)교양영역, 시간(5-4 모달), 기타. 하단 선택 칩 · 필터 적용. 값은 `GET /v2/tags/{year}/{semester}`. `구분` 은 값이 없어 뺐다. 정해지지 않은 것은 디자인 문의 4-21 | | ✅ #277 |
| | 5-4 | 시간대 검색 모달(필터의 `시간`, 10-14 완료 영역): 그리드를 드래그해 시간을 고르고(민트), 안내 `검색하고 싶은 시간을 드래그하세요.` · 확인, 하단 `빈 시간대만 검색` · 초기화 · 완료. 그리드 `selectable` 레이어 | | ✅ #274 |
| **6. 강의 상세 / 편집** | 6-1 | 강의 상세 인라인 패널 (목록 옆, `강의 상세` / `강의평` 전환): 수강 정보, 비고, 시간·장소, 색상 드롭다운, 강의계획서, 삭제. 그리드의 강의를 누르면 연다. 패널 폭은 Figma 도 430px (목록 430 + 상세 430). 정해지지 않은 것은 디자인 문의 4-9 | 강의평 쪽은 8-4 전까지 빈 상태 | ✅ #256 |
| | 6-2 | 강의 편집: 상세 패널 안에서 인라인 편집 (바뀐 필드만 PATCH). 강의명 · 교수 · 색상 · 비고 · 시간 및 장소, 직접 추가한 강의는 학점도. 시간 줄은 직접 추가와 함께 `ClassTimeFields`. 정해지지 않은 것은 디자인 문의 4-14, 4-29. 수강편람 강의는 `초기화`(#319)로 수강편람 값으로 되돌린다(확인 팝업, 시간이 겹치면 덮어쓸지 물음) | | ✅ #264 · #319 |
| | 6-3 | 강의실 지도: `시간 및 장소` 아래 지도, 처음엔 펼쳐 두고 `지도 접기` · `지도에서 보기` 로 접고 펼침. 휠은 페이지로 넘기고 ⌘ / Ctrl + 휠 · 핀치로만 확대(Figma `강의 상세 패널_색상 선택`: 지도 285 · 둥글기 20, `지도 접기` 줄 48). 강의 장소를 쉼표로 이어 `GET /v2/buildings?places=301-118,83-604` (백엔드는 장소마다 건물 번호를 뽑아 찾는다. 패키지에 엔드포인트 추가), 위치를 아는 건물마다 마커, 여러 곳이면 모두 보이게 맞춤. 위치를 아는 건물이 없거나 Client ID 가 없으면 버튼도 없다. 네이버 지도 SDK 는 `ncpKeyId` 로 불러온다(`NEXT_PUBLIC_NAVER_MAP_CLIENT_ID`). 지도 안 모양 · 아이콘은 디자인 문의 4-34 | | ✅ #306 |
| | 6-4 | 직접 추가 폼 (검색 패널 자리 대체): 강의명 · 교수 · 학점 · 색상 · 비고, 시간(요일 · 시작 · 종료) + 장소 여러 개, 취소 / 추가. API(1-2) 전까지 예시 데이터의 시간표에 넣는다. 정해지지 않은 것은 디자인 문의 4-8 | | ✅ #255 |
| **7. 패널 탭** | 7-1 | 관심강좌 탭(커서를 올리면 5-2 처럼 미리보기), 관심강좌 담은 뒤 화면 위 가운데 토스트 `관심강좌에 추가되었습니다.` · `보기`(10-17 에 확인 팝업에서 바뀜) | | ✅ #273 |
| | 7-2 | 강의 목록 탭 (`LectureListPanel`): 고른 시간표의 강의를 검색 결과와 같은 `LectureCell` 로, 가장 이른 수업 시간 순. 오른쪽은 빼기(−), 누르면 시간표 강의의 상세. 평점은 시간표 강의에 없어 숨기고, 직접 추가한 강의는 학점 · 관심강좌 버튼을 숨긴다. 미리보기 없음. Figma 에 화면이 없어 추정으로 만들었다(사용자 결정 2026-11-26). 정해지지 않은 것은 디자인 문의 4-33 | | ✅ #300 |
| **8. 친구 · 강의평** | 8-1 | `/friends` 목록 (Figma `친구시간표` 섹션): 430px 패널에 제목 `친구시간표` · 패널 접기, `친구 목록` · `친구 요청`(받은 요청) 두 탭, 빈 상태 안내. 받은 요청은 거절(확인 팝업) · 수락(알림 팝업). 보낸 요청 목록은 Figma 에 없어 뺐다. 정해지지 않은 것은 디자인 문의 4-31 | | ✅ #271 |
| | 8-2 | 친구 추가 (닉네임 / Kakao 링크), 닉네임 변경, 삭제: `닉네임으로 친구 요청` · `친구 이름 설정` 은 목록 안 입력 상자(Figma `Nickname Row`), 줄 ⋮ · 시간표 헤더 ··· 메뉴(`친구 이름 설정` · `목록에서 삭제`), 삭제는 확인 팝업. 카카오톡 친구 초대는 임시 UI: 초대 링크 모달(링크 복사 · `Kakao.Share.sendDefault`)과 받는 화면 `/friends/invite?token=…` (디자인 문의 4-31) | | ✅ #295 · #315 |
| | 8-3 | 친구 시간표 뷰: 처음에는 목록 첫 친구, 줄을 누르면 그 친구의 학기별 기본 시간표(읽기 전용 `TimetableGrid`). 헤더 왼쪽에 친구 이름, 오른쪽에 ··· 메뉴와 학기 드롭다운(`SemesterSelect` 의 `field` 모양). 대표 시간표가 없으면 빈 그리드 위에 알림 상자 (Figma `친구 시간표_선택한 친구가 시간표가 없을때`). 정해지지 않은 것은 디자인 문의 4-31 | | ✅ #291, #295 |
| | 8-4 | 강의평 조회 (강의 상세의 `강의평` 쪽, `EvaluationView`): 평균 점수, 항목별 점수(성적 · 강의력 · 유익함 · 널널함), 리뷰 목록(추천순 / 최신순, 무한 스크롤, 좋아요 수는 보기만). 태그 탭(성적 · 과제 · 수강신청 · 팀플) 통계는 API 가 없어 뺐다. 이메일 인증 전이면 서버 문구만, 직접 추가한 강의는 안내만. 정해지지 않은 것은 디자인 문의 4-19 | | ✅ #275 |
| | 8-5 | 강의평 상호작용 (`EvaluationView`): `강의평 작성` 버튼(Figma `Button/filled`)과 작성 · 수정 모달(수강 학기 · 총점 · 항목별 점수 1 ~ 5점 · 본문. 학기는 `GET /v2/courses/{courseId}` 의 학기별 강의 중 아직 쓰지 않은 것), 좋아요 누르기 / 취소, ⋮ 메뉴(서버의 `isMine`(처음엔 `isModifiable`) 이면 수정 · 삭제, 아니면 신고). Figma 에 작성 화면 · 메뉴가 없어 기존 모달 · 드롭다운으로 만들었다. 정해지지 않은 것은 디자인 문의 4-27 | | ✅ #289 |
| | 8-6 | 강의평 탭 (`/reviews`, `ReviewsPanel`): 메인 화면의 목록 패널 자리에 `강의평` 패널(시간표는 메인 그대로). 전체보기(강좌 검색, 태그 칩, 추천순 / 최신순, 강의명을 누르면 강좌의 강의평), 나의 강의평(최근 수강한 강의 · 내 강의평을 학기별로, 최근 강의 목록), 패널 안 작성 화면(Figma `강의평_강의평 작성`, 별 반 개 단위, 리뷰는 20자 이상 필수 — 서버가 빈 본문을 받지 않음)과 등록 완료 팝업, 이메일 인증 팝업. 강의 상세의 작성 · 수정도 모달 대신 같은 폼, 강의평이 없을 때는 empty 화면. 정해지지 않은 것은 디자인 문의 4-30 | | ✅ #296 |
| **9. 부가 기능** | 9-1 | 내보내기 (헤더의 공유 · 다운로드): 고른 시간표의 그리드를 PNG(`<시간표 이름>.png`)로 내려받고, 공유는 운영체제 공유 창(못 하면 클립보드 복사). 정해지지 않은 것은 디자인 문의 4-20 | | ✅ #276 |
| | 9-2 | 두 시간표 비교: 검색 패널과 함께 표시, 오른쪽 시간표 탭 · ··· · 비교 종료(Figma `top` 의 `복수 시간표`), 담기 대상 선택(`기본 시간표에 추가` = 왼쪽 / `보조 시간표에 추가` = 오른쪽, Figma `드롭다운`). 탭 · 비교 종료는 4-3 에서 만들었다. 정해지지 않은 것은 디자인 문의 4-22 | | ✅ #278 |
| | 9-3 | 더보기 패널(Figma `더보기`: 목록 패널 자리, `MainView` 의 `panel=more&page=…`)과 내 계정(Figma `더보기_내 계정`): 닉네임 변경, 비밀번호 변경 모달, 이메일, SNS 연동 상태, 계정삭제(확인 팝업). 로그아웃은 더보기 목록으로 옮김(확인 팝업). 아이디 줄은 처음에 v2 내 정보에 localId 가 없어 뺐다가 2027-01-02 에 `보안 > 아이디` 로 넣었다(#318. localId 가 없으면 줄을 숨긴다). 같은 PR 에서 소셜로만 가입한 사용자의 `아이디 · 비밀번호 등록`(`POST /v2/users/me/password`)을 추가했다. 모달은 Figma 에 없는 임시 모양이다. SNS 연동 · 해제 동작은 3-2 에서 붙였다. 정해지지 않은 것은 디자인 문의 4-32 | | ✅ #297 · #318 |
| | 9-4 | 알림 (Figma `더보기_알림`): `GET /v2/notifications` 커서 목록(`explicit=true`), 종류별 아이콘 · 제목 · 날짜 · 본문. 읽지 않은 수(`count`)는 보여 줄 자리가 없어 쓰지 않음 | | ✅ #297 |
| | 9-5 | timetable-picker 이식 (origin 검사 포함). 팝업(`window.opener`) · RN WebView 용. 메시지(`SNUTT_TIMETABLE_SELECTED`)와 payload 는 레거시 v1 형태 그대로이고, v2 에 없는 `class_time_mask` · `start` · `len` 은 계산한다. RN 브리지를 먼저 봐서 레거시에서 동작하지 않던 RN 경로를 고쳤다. 로그인은 주소를 바꾸지 않는 `InlineLogin`(회원가입 뒤 picker 로 돌아옴). 소비자 전환은 미결 사항 참고 | 기존 RN 앱에서 동작 확인 | ✅ #286 |
| | 9-6 | 더보기의 나머지 화면: 색상 모드(Figma `더보기_색상 모드`, 좌측 바 테마 버튼과 같은 설정), 시간표 설정(Figma `더보기_시간표 설정`: 자동 맞춤 · 강의 정보 표시, 브라우저에 저장해 메인 시간표에 적용. `꽉찬 시간표` 는 비활성), 개발자 괴롭히기(Figma `더보기_개발자 괴롭히기`, `POST /v2/feedback`), 서비스 약관 · 개인정보처리방침 링크, `shared/ui/Switch`. 정해지지 않은 것은 디자인 문의 4-32 | | ✅ #297 |
| **10. 마무리** | 10-1 | Playwright e2e (로그인 → 검색 → 담기 → 삭제). 실제 서버 대신 단위 테스트의 가짜 서버(`fakeSnutt`)를 브라우저 요청에 물린다. PR 마다 CI(`test-integration-snutt-web.yml`)에서 프로덕션 빌드로 돌린다 | | ✅ #282 |
| | 10-2 | 배포 스크립트: 정적 내보내기(`output: 'export'`) → S3 · CloudFront (snutt-webclient 와 같은 방식. 화면이 모두 클라이언트 렌더링이고 로그인 뒤 화면이라 SSR · SEO 가 필요 없다). `yarn deploy:snutt-web` 으로 dev 태그를 달면 `deploy-snutt-web-dev.yml`, `snutt-web-prod-*` 태그는 `deploy-snutt-web-prod.yml`. 페이지마다 확장자 없는 키(`friends`)로 html 을 한 벌 더 올려 CloudFront 함수 없이 새로 고침이 된다. e2e 도 `out/` 을 띄워 배포물을 확인한다 | 인프라: dev · prod 의 S3 버킷 · CloudFront 배포(기본 루트 객체 `index.html`) · 도메인, GitHub environment secrets `SNUTT_WEB_S3_BUCKET` · `SNUTT_WEB_CLOUDFRONT_DISTRIBUTION_ID` · `SNUTT_WEB_CLIENT_KEY` | ✅ #283 |

**의존 관계**: Phase 5~9 는 Phase 4 이후 서로 독립적이라 병렬 진행 가능. 단 Phase 4-2 그리드는 이후 전부가 의존하므로 먼저 끝낸다. 강의 상세의 강의평 쪽(6-1)은 8-4 에서 채운다. 9-2 비교의 담기 대상 선택은 5-1 담기 이후에 한다.

---

## 3. 미결 사항

| 항목 | 추천 / 현황 | 근거 |
|---|---|---|
| friends / ev API 위치 | friends: core v2 명세에 있으므로 `@sf/snutt-api` 에 추가 (별도 서버 필요 여부 확인). ev: ✅ 강의평도 core v2 명세(`/v2/courses/...`, `/v2/evaluations/...`)에 들어와 `@sf/snutt-api` v2 에 추가했다 (1-3). 별도 패키지를 만들지 않는다 | snutt-ev-webview 는 예전 ev 서버(`/ev-service/v1/...`, v1 헤더 `x-access-token`)를 쓴다. snutt-web 은 core v2 하나로 인증 헤더 · 토큰 갱신을 같이 쓴다 |
| 시간표 공유 | 이미지는 클라이언트(`html-to-image`, 9-1 ✅), **링크 공유는 백엔드 필요** | 링크는 서버 저장소 없이 불가. 9-1 의 공유는 이미지 파일을 보낸다(디자인 문의 4-20) |
| 강의평 점수 (검색 결과) | ✅ 해결: v2 검색 응답 `LectureResponse.evaluationSummary`에 포함 | 강의별 N+1 호출 불필요 |
| 기본 시간표 지정 | ✅ 해결: `PUT /v2/timetables/{id}/primary` | |
| 관심 목록 vs 관심강좌 | ✅ 해소: Figma 완료 영역에서 관심 목록 탭이 빠지고 `강의 목록` 탭이 들어옴 | 빈자리 알림은 현재 디자인에서 쓰지 않음 |
| `강의 목록` 탭의 내용 | 🔶 추정으로 만듦 (7-2): 고른 시간표에 담긴 강의 목록. 디자인 확인 필요 (디자인 문의 4-33) | 완료 영역에 탭 이름만 있고 화면이 없음 |
| 좌측 바의 `강의평` 아이콘 | ✅ 8-6 에서 강의평 탭(`/reviews`)으로 만들었다(사용자가 `강의평` 섹션을 완료로 보기로 함, 2026-11-26). 처음 기록: 10-07 에 작업 중 영역에 웹 화면이 생겼다. `강의평 메인`(패널 제목 `강의평`, `전체보기 / 나의 강의평` 탭, 검색창, 필터 칩, 강의평 목록)과 `강의평 상세`(뒤로 `<`, 평점, 항목별 점수, 강의평 작성) | 완료 영역으로 옮겨지면 8-x 단위로 추가한다. 강의 상세의 강의평(8-4)과 화면을 함께 쓸 수 있다 |
| 강의평 API | ✅ 1-3 에서 확인: 통계 · 목록(추천순 / 최신순) · 작성 · 수정 · 삭제 · 좋아요 · 신고 모두 core v2 에 있다 (위 API 표). snutt-web 은 `api/evaluations.ts` 로 부른다 | 강의 상세에서는 강의의 `courseId` 로 부른다(직접 추가한 강의는 `null` 이라 강의평이 없다) |
| 강의평 태그 탭 통계 | 확인 필요: 8-4 의 태그 탭(성적 · 과제 · 수강신청 · 팀플) 통계를 주는 API 가 v2 명세에 없다. `GET /v2/evaluations/tags` 는 강의평 메인의 추천 목록 태그(`RECENT`, `RECOMMENDED` 등)라 다르다 | 백엔드에 문의. 8-4 에서는 태그 탭을 뺐다(디자인 문의 4-19). API 가 생기면 `EvaluationView` 에 추가 |
| 강의평 이메일 인증 | 확인 필요: 강의평 API 는 이메일 인증을 한 사용자만 쓸 수 있다(403 `email-not-verified`). 8-4 는 강의평 자리에 서버 문구(`이메일 인증이 완료된 후 강의평을 확인할 수 있습니다`)만 띄웠고, 8-6 에서 Figma `강의평_인증_메일 입력` 의 인증 팝업으로 바꿨다(강의평 탭 · 강의 상세). 확인용 dev 계정도 인증 전이라 실제 강의평 응답은 아직 못 봤다 (mapper 는 명세 기준) | 인증 엔드포인트는 API 표 참고 |
| 학과 즐겨찾기 저장 위치 | 서버 API 가 없으면 localStorage | v2 명세에 학과 즐겨찾기 엔드포인트 없음 |
| 강의실 지도 SDK | 네이버 지도 JS SDK 로 진행 (2026-11-22). ✅ 2026-11-28 Client ID 발급, Web 서비스 URL 에 `http://localhost:3000` 등록(인증 응답 확인). 남은 것: 배포 도메인 등록, 배포 workflow 의 secret `SNUTT_WEB_NAVER_MAP_CLIENT_ID` 등록, dev v2 API 가 돌아오면(11-28 에 v2 경로 404) 실제 건물 응답으로 지도 확인 | 앱 확인 (2026-11-22): Android 는 네이버 지도 SDK(`naver.map.compose`, 접고 펼치는 `FoldableEmbedMap`, 마커 · `PolygonOverlay`), iOS 는 Apple MapKit(`SharedUIMapKit`, 캠퍼스 경계 · 주요 장소) 이고 외부 앱은 네이버맵 → 카카오맵 → Apple 지도 순으로 연다. 웹은 MapKit 을 쓸 수 없어 두 앱이 먼저 쓰는 네이버로 맞춘다. Android 키는 앱용 인증 정보라 웹용을 따로 추가한다 |
| 로그인 라우트 | `/`에서 조건부 렌더링 대신 `/login` 분리 + redirect | localStorage 토큰이라 조건부 렌더링은 깜빡임 발생 |
| v1 서버 생존 여부 | ✅ 살아 있음 (새 백엔드의 v1compat 계층) | snutt-webclient 운영 지속 기간에 영향 |
| v2 인증 방식 | ✅ 해결: 헤더는 위 표 참고 (web 은 `x-os-type: web`, `x-client-key` 받음), `userId` 는 서버가 채움. refresh 흐름은 API 표의 토큰 갱신 · 로그아웃 | 3-1 에서 `api/client.ts` 에 넣음. 동시에 401 을 받아도 한 번만 갱신한다 |
| 백엔드 명세 버그 | ✅ 해결 (2026-10-15): 그룹 명세 스키마 누락, `is` boolean 필드 이름 | v1 은 필요하면 생성 타입으로 바꿀 수 있다 |
| v2 `is` boolean 필드 이름 | ✅ 해결: 명세가 `isPrimary` 등 실제 이름으로 바뀜 | dev 실제 응답도 `isPrimary` (2026-10-15) |
| 친구 기능 서버 | 확인 필요: 별도 friends-api 가 필요한지, core v2 로 충분한지. 8-1 에서 core v2 `GET /v2/friends` 가 dev 서버에서 실제 친구 목록을 돌려주는 것을 확인했다 (2026-10-17) | core v2 명세에 친구 API 전체가 있음 |
| v2 ID 크기 | ✅ 해결: dev 응답의 ID 는 5~6자리로 2^53 보다 한참 작다 (2026-10-15). 그대로 JSON 숫자로 받아 문자열로 바꾼다 | v2 ID 는 `Int64`. domain 은 문자열로 다룸. 초과하면 JSON 파싱 단계에서 정확도가 깨지므로 별도 처리 필요 |
| 필터 칩 색 | 디자인 확인 필요: 필터 종류마다 칩 색이 정해져 있는지 | Figma 칩은 8가지 색이고 메인 화면은 전공 orange, 4학년 red, 3학점 lime, 컴퓨터공학부 mint, 평점 높은 순 회색. 필터 종류는 10개라 색보다 많다 |
| 아이콘 교체 | 🔶 대부분 해결 (11-14, 12-19): 디자이너에게 받은 SVG 21개와 로고로 바꿨고(11-14), 12-19 에 Figma 에서 직접 내보낸 SVG 로 검색창 검색 · 필터, 강의계획서 `↗`, 별, 체크, `⌄`(학기 · 셀렉트), 좋아요(빈 · 채운 엄지)를 바꾸고 `Icon/Duplicate` 를 받아 두었다. Figma 에 없어 Material Symbols 로 남은 것: 빼기(−), 빈 별, 공유 · 다운로드 · 새로고침, 강의평 `⋮`, 알림 아이콘 | Figma 에 생기면 `apps/snutt-web/design-icons/` 에 넣고 `scripts/generate-icons.mts` 의 `DESIGN_ICONS` 로 옮긴다. 디자이너 문의 C |
| 강의 시간 겹침 | 그리드는 v1 처럼 겹쳐도 칸을 나누지 않는다(기획상 겹치지 않음). 5-1 에서 v2 강의 추가 · 수정의 `forced` 가 겹치는 강의를 지우는지, 겹친 채로 넣는지 백엔드에 확인 | 겹친 채로 넣는다면 가려진 강의를 고를 방법이 필요 |
| `paletteIndex` 시작 번호 | ✅ 해결: 0부터. dev 응답에서 `paletteIndex: 1` 인 강의의 `color` 가 테마 `colors[1]` 과 같다 (2026-10-15) | domain 은 0부터(팔레트 배열 인덱스)로 가정. v1 `colorIndex` 는 1~9 가 팔레트, 0 이 직접 고른 색이었음. Figma 색상 드롭다운은 `색상1~9` (표시용 번호는 index + 1) |
| v2 강의 수정(PATCH)의 null | ✅ 해결 (2026-10-15 dev 에서 확인): `null` 과 생략은 "바꾸지 않음". 값을 지우려면 `resetFields` 에 필드 이름을 넣는다 (직접 추가한 강의는 null, 수강편람 강의는 수강편람 값으로 돌아감). `paletteIndex` 를 보내면 `customColor` 가 지워진다. 2026-11-28 명세부터 `customColor` 에 null 을 쓸 수 없어 팔레트 색일 때는 `customColor` 를 빼고 보낸다 (지워지는 동작은 dev 에서 다시 확인 필요) | `toLectureModifyRequest` 가 null 인 필드를 resetFields 로 보낸다. 6-2 에서 수강편람 강의의 값을 "지우기"가 아니라 "원래대로"로 보여 줄지 정한다 |
| 명세 `$ref` nullable 누락 | 확인 필요 (2026-11-28): 명세에서 `$ref` 필드의 null 표기만 사라졌다. 일반 필드(`["string", "null"]`)는 그대로라 springdoc 쪽 생성 문제로 보인다. 서버가 실제로 null 을 보내지 않게 바뀐 것인지 백엔드에 확인 | 생성 타입이 `?: T` 라 null 이 오면 타입과 다르다. 응답은 `?.` · `??` 로 읽어 동작에는 문제 없음 |
| 검색 시간 조건의 끝 시각 | ✅ 해결 (5-4, 2026-10-17 dev 확인): v2 는 domain 의 `[start, end)` 그대로 보내면 된다. 10:00~11:00 을 고르면 10:00~11:00 강의가 들어가고, 10:00~11:00 을 빼도 11:00 에 시작하는 강의는 남는다 | v1 웹클라이언트는 `endMinute` 에 -1 을 해서 보냈음 |
| timetable-picker payload 계산식 | 대조함 (2026-11-14, dev): 같은 시간표 23개(강의 37개)를 v1 `GET /v1/tables/:id` 와 v2 응답으로 받아, v2 를 picker 로 바꾼 payload 와 레거시 picker 가 v1 에서 만드는 payload 를 비교했다. 30분 단위가 아닌 시간(14:15–14:20, 16:05–21:10 등), 여러 요일, 직접 추가 강의, 장소 없는 수업 포함. 처음엔 `start` · `len` 이 달랐다(v1 은 08:00 기준 교시, 시작 내림 · 끝 올림 30분 단위. 백엔드 `LegacyTimetableDtos.kt`). `start_time` · `end_time` · `freshman_quota` · `snuttEvLecture` · `isPrimary` 가 빠졌고, 장소가 없을 때 v1 은 `place: ''` 를 보낸다. 고친 뒤 키 순서까지 같다(dev 값으로 회귀 테스트). 지금 v1 응답에는 `class_time_mask` · `lectureBuildings` 가 없다. 레거시 picker 도 보내지 않으므로 소비자가 쓰지 않는다고 본다. `class_time_mask` 는 옛 v1 fixture 기준 계산값을 그대로 더 보낸다. 레거시가 사용자 테마일 때 같이 보내던 `themeId` 는 보내지 않는다 | 확인 못 함: 시간 없는 강의(dev 계정에 없음), `categoryPre2025` 가 있는 강의, 소비자 쪽 실제 파싱. prod v1 이 dev 와 같은 백엔드인지 |
| timetable-picker 소비자 전환 | 확인 필요: snutt-web 은 snutt-webclient 와 도메인이 달라 소비자(행샤 앱 · 팝업으로 여는 웹)가 여는 URL, `message` 의 `event.origin` 검사, RN WebView 허용 URL 을 바꿔야 한다. 전환 전까지 레거시 picker 를 계속 운영한다. 허용 목록 secret `TIMETABLE_PICKER_ORIGINS` 는 레거시와 같은 `dev` · `prod` environment 의 것을 쓴다 | 레거시 RN 경로는 `window.opener` 가 없어 버튼이 꺼져 동작하지 않았다. 새 picker 는 RN 브리지를 먼저 본다 |
| 소셜 로그인 남은 작업 (3-2, PR #304) | 2026-12-26 카카오 콘솔 설정과 로컬 `.env.local` 의 키 완료(사용자). dev v2 API 도 다시 응답한다(11-28 에는 503). 2026-12-27 카카오 로그인을 로컬 · dev 서버에서 확인하고(사용자) PR #304 를 머지했다. 남은 것: ① 구글 · 페이스북 로그인과 더보기 연동 · 해제를 실제로 확인. 이미 카카오로 가입한 계정이 같은 계정으로 들어가는지도 배포 뒤 다시 본다 ② 배포 전에 GitHub `dev` · `prod` environment 에 secret 등록(12-26 확인: 아직 없음): `SNUTT_WEB_KAKAO_REST_API_KEY` · `SNUTT_WEB_GOOGLE_CLIENT_ID` · `SNUTT_WEB_FACEBOOK_APP_ID`. 배포에 필요한 `SNUTT_WEB_S3_BUCKET` · `SNUTT_WEB_CLOUDFRONT_DISTRIBUTION_ID` · `SNUTT_WEB_CLIENT_KEY` · `SNUTT_WEB_NAVER_MAP_CLIENT_ID` 도 없다 ③ 배포 도메인이 정해지거나 바뀌면 각 콘솔에 등록(카카오는 REST API 키의 리다이렉트 URI `<origin>/oauth/kakao`, 구글은 승인된 JavaScript 원본, 페이스북은 앱 도메인 · JavaScript SDK 허용 도메인) ④ 버튼 디자인(디자인 문의 4-12), picker 소셜 로그인(아래 줄)은 따로 | 카카오 콘솔은 2025-12-03 개편으로 클라이언트 시크릿 · 리다이렉트 URI 가 `[앱] > [플랫폼 키] > [REST API 키]` 아래로 옮겨졌다(예전 `카카오 로그인 > 보안` 메뉴는 없다). 앱 키를 플랫폼마다 5개까지 만들 수 있어, 기존 키 설정을 건드리지 않도록 웹 전용 REST API 키를 따로 쓰는 것을 권했다 |
| timetable-picker 소셜 로그인 | 3-2 뒤에도 picker 의 인라인 로그인은 아이디 로그인만 있다. RN WebView 에서는 SDK 팝업이 뜨지 않고(구글은 WebView 로그인을 막는다), 카카오는 리다이렉트로 화면을 떠났다 돌아와 팝업의 `opener` 가 유지되는지 확인하지 못했다. 소셜로만 가입한 사용자는 picker 에서 로그인할 수 없으므로 소비자 전환 전에 방법을 정한다. 우회: 웹의 더보기 → 내 계정에서 `아이디 · 비밀번호 등록` 을 하면 picker 에 아이디로 로그인할 수 있다 (#318) | 3-2 |
