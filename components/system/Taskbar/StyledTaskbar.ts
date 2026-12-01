import styled from "styled-components";
import { TASKBAR_HEIGHT } from "utils/constants";

const TASKBAR_Z_INDEX = 100000;

const StyledTaskbar = styled.nav`
  background-color: ${({ theme }) => theme.colors.taskbar.background};
  bottom: 0;
  align-items: center;
  contain: size layout;
  display: flex;
  height: ${TASKBAR_HEIGHT}px;
  justify-content: center;

  /* Windows 11: start, search and the open apps sit together in the middle */
  > button:nth-of-type(1),
  > button:nth-of-type(2) {
    border-radius: 4px;
    height: 40px;
    left: auto;
    position: relative;
  }

  > ol {
    flex: 0 1 auto;
    height: 40px;
    left: auto;
    max-width: 50vw;
    position: relative;
    right: auto;
  }
  left: 0;
  position: absolute;
  right: 0;
  width: 100vw;
  z-index: ${TASKBAR_Z_INDEX};

  &::after {
    backdrop-filter: ${({ theme }) => `blur(${theme.sizes.taskbar.blur})`};
    content: "";
    display: block;
    inset: 0;
    position: absolute;
    z-index: -${TASKBAR_Z_INDEX};
  }
`;

export default StyledTaskbar;
