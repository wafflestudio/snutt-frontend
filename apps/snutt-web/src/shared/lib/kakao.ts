/**
 * 카카오 JavaScript SDK 를 불러온다. 친구 초대의 `카카오톡으로 보내기`(Kakao.Share)에서 쓴다.
 * JavaScript 키는 공개 값이라 빌드할 때 번들에 넣는다(`NEXT_PUBLIC_KAKAO_JS_KEY`). 카카오 콘솔에
 * JavaScript SDK 도메인과 제품 링크 관리의 웹 도메인으로 이 사이트 주소가 있어야 보낼 수 있다.
 */

/** 버전을 올릴 때는 integrity 도 함께 바꾼다 (https://developers.kakao.com/docs/ko/javascript/download) */
const SDK_URL = 'https://t1.kakaocdn.net/kakao_js_sdk/2.8.5/kakao.min.js';
const SDK_INTEGRITY = 'sha384-v6JKY3z4FUkWq21oZDHZe74YvuPk/WUrVLrDHTBojHXClOSa3iXy7sCXPY1jkFbj';

/** 쓰는 것만 적은 SDK 타입 */
export type Kakao = {
  init: (javascriptKey: string) => void;
  isInitialized: () => boolean;
  Share: {
    /** 카카오톡 공유 창을 연다. 팝업이 막히지 않게 클릭 안에서 바로 부른다 */
    sendDefault: (settings: KakaoTextShare) => void;
  };
};
/** 텍스트 템플릿. text 는 200자까지 */
export type KakaoTextShare = {
  objectType: 'text';
  text: string;
  link: { mobileWebUrl: string; webUrl: string };
  buttonTitle?: string;
};

type KakaoWindow = Window & { Kakao?: Kakao };

const getJavascriptKey = () => process.env.NEXT_PUBLIC_KAKAO_JS_KEY ?? '';

/** 키가 있어 카카오톡 공유를 쓸 수 있는지. 없으면 버튼을 보여 주지 않는다 */
export const isKakaoAvailable = () => getJavascriptKey() !== '';

const initialize = (kakao: Kakao) => {
  if (!kakao.isInitialized()) kakao.init(getJavascriptKey());
  return kakao;
};

let loading: Promise<Kakao> | null = null;

/** SDK 를 한 번만 불러와 초기화한다. 스크립트를 받지 못하면 실패하고 다음에 다시 시도한다 */
export const loadKakao = (): Promise<Kakao> => {
  const win = window as KakaoWindow;
  const loaded = win.Kakao;
  if (loaded) return Promise.resolve().then(() => initialize(loaded));

  loading ??= new Promise<Kakao>((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => {
      script.remove();
      reject(new Error('카카오 SDK 를 불러오지 못했습니다'));
    };
    script.src = SDK_URL;
    script.integrity = SDK_INTEGRITY;
    script.crossOrigin = 'anonymous';
    script.async = true;
    script.onload = () => (win.Kakao ? resolve(win.Kakao) : fail());
    script.onerror = fail;
    document.head.appendChild(script);
  })
    .then(initialize)
    .finally(() => {
      loading = null;
    });
  return loading;
};
