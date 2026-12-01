import { useEffect, useState } from "react";
import styled from "styled-components";

// A Windows 11 style tray: hidden-icons chevron, mic, network and volume icons, then a two-line time and date.
// The icons are decoration only; the time and date button opens the calendar.

const StyledTray = styled.div`
  align-items: center;
  display: flex;
  height: 100%;
  position: absolute;
  right: 6px;
  top: 0;

  svg {
    fill: none;
    height: 16px;
    stroke: #fff;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 1.3;
    width: 16px;
  }

  .icons,
  button {
    align-items: center;
    border-radius: 4px;
    display: flex;
    height: 40px;
    padding: 0 8px;
  }

  .icons {
    gap: 12px;
  }

  .mic {
    stroke: #60cdff;
  }

  button {
    background: transparent;
    color: #fff;
    flex-direction: column;
    font-family: inherit;
    font-size: 12px;
    justify-content: center;
    line-height: 17px;
    text-align: right;
    align-items: flex-end;
  }

  .icons:hover,
  button:hover {
    background-color: hsla(0, 0%, 100%, 8%);
  }
`;

const read = (now: Date): [string, string] => [
  now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
  now.toLocaleDateString(),
];

type WinTrayProps = {
  calendarVisible: boolean;
  toggleCalendar: (show?: boolean) => void;
};

const WinTray: FC<WinTrayProps> = ({ calendarVisible, toggleCalendar }) => {
  // empty until mounted: the page is built ahead of time, so the visitor's own clock fills it in
  const [[time, date], setNow] = useState<[string, string]>(["", ""]);

  useEffect(() => {
    setNow(read(new Date()));
    const timer = window.setInterval(() => setNow(read(new Date())), 10000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <StyledTray>
      <span aria-hidden="true" className="icons">
        <svg viewBox="0 0 16 16">
          <path d="M4 10l4-4 4 4" />
        </svg>
        <svg className="mic" viewBox="0 0 16 16">
          <rect height="8" rx="2.5" width="5" x="5.5" y="1.5" />
          <path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2.5" />
        </svg>
        <svg viewBox="0 0 16 16">
          <rect height="7" rx="1" width="10" x="1.5" y="2.5" />
          <path d="M6.5 9.5v2M4.5 11.5h4M12 12h2.5v2.5M14.5 14.5L11 11" />
        </svg>
        <svg viewBox="0 0 16 16">
          <path d="M2 6h2.5L8 3v10L4.5 10H2zM10.5 6a3 3 0 0 1 0 4M12.5 4a6 6 0 0 1 0 8" />
        </svg>
      </span>
      <button
        aria-expanded={calendarVisible}
        aria-label={`${time}, ${date}. Open calendar`}
        onClick={() => toggleCalendar()}
        type="button"
      >
        <span>{time}</span>
        <span>{date}</span>
      </button>
    </StyledTray>
  );
};

export default WinTray;
