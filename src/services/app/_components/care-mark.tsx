import type { ReactNode } from "react";
import { CARE_MARKS, type CareId } from "@/lib/commerce";

const TUB = (
  <path d="M5 15l4 20h30l4-20M5 15c3 3 6 3 9 0s6-3 9 0 6 3 9 0 8-3 11 0" />
);
/** 세탁 표시. 옷 안쪽 표에 붙는 그림과 같은 약속(대야, 네모, 다리미, 동그라미)을 쓴다. */
const DRAWINGS: Record<CareId, ReactNode> = {
  hand: (
    <>
      {TUB}
      <path d="M17 30v-7l4-3 8 1 3 4-3 5" />
    </>
  ),
  net: (
    <>
      {TUB}
      <path d="M17 21h14v10H17zM17 26h14M21.700 21v10M26.300 21v10" />
    </>
  ),
  dry: (
    <>
      <circle cx="24" cy="24" r="17" />
      <path d="M20 31V17h5a4 4 0 010 8h-5" />
    </>
  ),
  press: (
    <>
      <path d="M8 29h32v9H8zM8 33.500h32" />
      <path d="M24 9v14M18.500 17.500L24 23l5.500-5.500" />
    </>
  ),
  flat: (
    <>
      <path d="M8 8h32v32H8z" />
      <path d="M15 24h18" />
    </>
  ),
  steam: (
    <>
      <path d="M6 32c1-9 8-13 17-13h12l5 13zM17 19c1-4 4-5 8-5h8" />
      <path d="M14 37v4M23 37v4M32 37v4" />
    </>
  ),
  brush: (
    <>
      <path d="M6 14h36v8H6z" />
      <path d="M10 22v11M15 22v11M20 22v11M25 22v11M30 22v11M35 22v11" />
    </>
  ),
  fold: (
    <>
      <path d="M8 31h32v8H8zM8 23h32v8H8zM8 15h32v8H8z" />
      <path d="M21 15c0 2 6 2 6 0" />
    </>
  ),
};

/** 그림과 이름, 한 줄. 상품 상세와 관리법이 함께 쓴다. */
export function CareList({ care }: { care: CareId[] }) {
  const marks = care.flatMap(
    (id) => CARE_MARKS.find((mark) => mark.id === id) ?? [],
  );
  return (
    <ul className="tz-care">
      {marks.map(({ id, name, text }) => (
        <li key={id}>
          <svg viewBox="0 0 48 48" aria-hidden="true">
            {DRAWINGS[id]}
          </svg>
          <b>{name}</b>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
