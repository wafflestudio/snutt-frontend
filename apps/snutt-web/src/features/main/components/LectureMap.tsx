'use client';

import { useQuery } from '@tanstack/react-query';
import { clsx } from 'clsx';
import { useEffect, useId, useRef, useState } from 'react';
import { buildingQueries } from '@/api/buildings';
import {
  type Building,
  type GeoPoint,
  getBuildingLabel,
  getLecturePlaces,
  getMappableBuildings,
} from '@/domain/building';
import type { ClassTime } from '@/domain/lecture';
import {
  isNaverMapAvailable,
  loadNaverMaps,
  type NaverMap,
  type NaverMaps,
  onNaverMapAuthFailure,
} from '@/shared/lib/naver-map';
import { IconChevronDown, IconLocationFill } from '@/shared/ui/icons';

type MappableBuilding = Building & { location: GeoPoint };

/**
 * `시간 및 장소` 아래의 강의실 지도 (Figma `강의 상세 패널_색상 선택`). 처음에는 펼쳐 두고 `지도 접기` 로 접는다.
 * 강의 장소의 건물 중 위치를 아는 것이 없으면(장소가 없거나 서버가 모르는 건물) 아무것도 그리지 않는다.
 * Figma 의 지도는 예시 이미지라 마커 · 버튼 모양은 네이버 지도 위에 임시로 맞췄다 (디자인 문의 4-34)
 */
export function LectureMap({ classTimes }: { classTimes: readonly ClassTime[] }) {
  const places = getLecturePlaces(classTimes);
  // Client ID 가 없는 환경(테스트 등)이나 장소가 없는 강의는 건물을 묻지 않는다
  if (!isNaverMapAvailable() || places.length === 0) return null;
  return <FoldableMap places={places} />;
}

function FoldableMap({ places }: { places: readonly string[] }) {
  const buildings = useQuery(buildingQueries.byPlaces(places));
  const [open, setOpen] = useState(true);
  const mapId = useId();

  const mappable = getMappableBuildings(buildings.data ?? []);
  if (mappable.length === 0) return null;

  return (
    // Figma: 지도 높이 285, 둥글기 20, 지도와 접기 줄 사이 5. 접기 줄은 높이 48(위아래 12), 글자 14/Regular Text/alternative
    <div className="flex flex-col gap-1.25">
      {open && <NaverMapView id={mapId} buildings={mappable} />}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? mapId : undefined}
        onClick={() => setOpen(!open)}
        className="flex h-12 items-center justify-center gap-1 rounded-md text-14-regular text-alternative focus-visible:outline-2 focus-visible:outline-snutt-mint"
      >
        {!open && <IconLocationFill className="size-4 text-snutt-red" />}
        {open ? '지도 접기' : '지도에서 보기'}
        <IconChevronDown className={clsx('size-4', open && 'rotate-180')} />
      </button>
    </div>
  );
}

/** 확대 · 축소 한 단계에 모을 휠 이동량. 마우스 휠 한 칸(약 100)은 한 단계, 트랙패드 핀치는 조금씩 모아서 한 단계 */
const ZOOM_STEP_DELTA = 50;
const HINT_DURATION = 1500;

/**
 * 건물마다 마커를 둔다. 한 곳이면 그 건물을 가운데에, 여러 곳이면 모두 보이게 맞춘다.
 * 패널을 스크롤하다 지도에 걸리지 않게 휠은 페이지로 넘기고, ⌘ / Ctrl + 휠(트랙패드 핀치 포함)로만 확대 · 축소한다.
 * 그냥 휠을 굴리면 방법을 잠깐 알려 준다
 */
function NaverMapView({ id, buildings }: { id: string; buildings: readonly MappableBuilding[] }) {
  const container = useRef<HTMLDivElement>(null);
  const region = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [hint, setHint] = useState(false);
  // 같은 건물 목록이면 지도를 다시 만들지 않는다
  const key = buildings.map((building) => building.id).join(',');

  useEffect(() => {
    let destroyed = false;
    let destroy = () => {};
    let hideHint: ReturnType<typeof setTimeout> | undefined;
    const stopListening = onNaverMapAuthFailure(() => setFailed(true));

    loadNaverMaps()
      .then((maps) => {
        if (destroyed || !container.current || !region.current) return;
        const map = drawMap(maps, container.current, buildings);
        const stopWheel = listenZoomWheel(region.current, map, () => {
          setHint(true);
          clearTimeout(hideHint);
          hideHint = setTimeout(() => setHint(false), HINT_DURATION);
        });
        destroy = () => {
          stopWheel();
          map.destroy();
        };
      })
      .catch(() => !destroyed && setFailed(true));

    return () => {
      destroyed = true;
      clearTimeout(hideHint);
      stopListening();
      destroy();
    };
    // buildings 는 key 가 같으면 같은 내용이다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <div
      ref={region}
      id={id}
      role="region"
      aria-label="강의실 지도"
      className="relative h-71.25 overflow-hidden rounded-[20px] bg-light-field"
    >
      <div ref={container} className="size-full" />
      {hint && !failed && (
        // Figma 에 없는 안내라 Toast 모양을 빌렸다 (디자인 문의 4-34)
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <p role="status" className="rounded-[10px] bg-guide px-4 py-3 text-14-medium text-on-bg backdrop-blur-xs">
            {getZoomModifier()} + 스크롤로 지도를 확대 · 축소할 수 있어요
          </p>
        </div>
      )}
      {failed && (
        <p className="absolute inset-0 flex items-center justify-center text-14-regular text-alternative">
          지도를 불러오지 못했습니다
        </p>
      )}
    </div>
  );
}

const drawMap = (maps: NaverMaps, element: HTMLElement, buildings: readonly MappableBuilding[]) => {
  const toLatLng = ({ location }: MappableBuilding) => new maps.LatLng(location.latitude, location.longitude);
  const map = new maps.Map(element, {
    center: toLatLng(buildings[0]),
    zoom: 17,
    // 휠은 페이지 스크롤로 넘긴다. 확대 · 축소는 listenZoomWheel 이 ⌘ / Ctrl + 휠로만 한다
    scrollWheel: false,
    scaleControl: false,
    mapDataControl: false,
    logoControlOptions: { position: 1 },
  });
  for (const building of buildings)
    new maps.Marker({
      map,
      position: toLatLng(building),
      title: building.nameKor,
      icon: { content: createMarker(building), anchor: new maps.Point(0, 0) },
    });

  if (buildings.length > 1) {
    const latitudes = buildings.map(({ location }) => location.latitude);
    const longitudes = buildings.map(({ location }) => location.longitude);
    map.fitBounds(
      new maps.LatLngBounds(
        new maps.LatLng(Math.min(...latitudes), Math.min(...longitudes)),
        new maps.LatLng(Math.max(...latitudes), Math.max(...longitudes)),
      ),
      { top: 48, right: 48, bottom: 48, left: 48 },
    );
  }
  return map;
};

/** ⌘ / Ctrl + 휠(트랙패드 핀치는 ctrlKey 가 붙은 휠로 온다)은 지도를 확대 · 축소하고, 그냥 휠은 페이지에 두고 onPlainWheel 을 부른다 */
const listenZoomWheel = (element: HTMLElement, map: NaverMap, onPlainWheel: () => void) => {
  let delta = 0;
  const onWheel = (event: WheelEvent) => {
    if (!event.ctrlKey && !event.metaKey) {
      onPlainWheel();
      return;
    }
    // 브라우저 확대(Ctrl + 휠)를 막는다
    event.preventDefault();
    delta += event.deltaY;
    if (Math.abs(delta) < ZOOM_STEP_DELTA) return;
    map.setZoom(map.getZoom() + (delta < 0 ? 1 : -1), true);
    delta = 0;
  };
  element.addEventListener('wheel', onWheel, { passive: false });
  return () => element.removeEventListener('wheel', onWheel);
};

const getZoomModifier = () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘' : 'Ctrl');

/** 마커: 점(Figma 는 검은 핀) 아래에 `50동`. 지도는 다크 테마에서도 밝아서, 토큰 색이 뒤집혀도 보이게 테두리를 둔다. 서버 값은 글자로만 넣는다 */
const createMarker = (building: Building) => {
  const marker = document.createElement('div');
  marker.className = 'flex -translate-x-1/2 -translate-y-2.5 flex-col items-center gap-0.5';
  const dot = document.createElement('span');
  dot.className = 'size-5 rounded-full border-4 border-line-border bg-icon-on-item shadow-md';
  const label = document.createElement('span');
  label.className = 'rounded-full bg-normal px-1.5 text-12-medium whitespace-nowrap text-normal shadow-sm';
  label.textContent = getBuildingLabel(building);
  marker.append(dot, label);
  return marker;
};
