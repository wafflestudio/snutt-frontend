export type CursorPage<T> = {
  content: T[];
  /** 다음 페이지를 받을 때 보낼 값. 마지막 페이지면 null */
  cursor: string | null;
};
