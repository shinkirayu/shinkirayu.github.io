import { useEffect, useRef } from "react";
import { type ComponentProcessProps } from "components/system/Apps/RenderComponent";
import useWindowActions from "components/system/Window/Titlebar/useWindowActions";
import { useProcess, useProcessesActions } from "contexts/process";

// A portfolio app (one of public/Apps) in a window of its own, with no browser bars.
// Frameless apps draw their own titlebar and send "minimize", "toggle-maximize", "close" or "drag" by postMessage.
const WebApp: FC<ComponentProcessProps> = ({ id }) => {
  const { url = "" } = useProcess(id);
  const { title } = useProcessesActions();
  const { onClose, onMaximize, onMinimize } = useWindowActions(id);
  const frameRef = useRef<HTMLIFrameElement | null>(null);
  const handleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onMessage = ({ data, source }: MessageEvent): void => {
      const frame = frameRef.current;

      if (!frame || source !== frame.contentWindow) return;

      const { kirayuWin, x = 0, y = 0 } = (data || {}) as { kirayuWin?: string; x?: number; y?: number };

      if (kirayuWin === "min" || kirayuWin === "minimize") onMinimize();
      else if (kirayuWin === "max" || kirayuWin === "toggle-maximize") onMaximize();
      else if (kirayuWin === "close") onClose();
      else if (kirayuWin === "drag" && handleRef.current) {
        // start the window's own drag as if its titlebar was pressed here; once the drag begins the desktop stops the
        // iframe from catching the mouse, so the rest of the drag reaches the window
        const box = frame.getBoundingClientRect();

        handleRef.current.dispatchEvent(
          new MouseEvent("mousedown", { bubbles: true, button: 0, clientX: box.left + x, clientY: box.top + y })
        );
      }
    };

    window.addEventListener("message", onMessage);

    return () => window.removeEventListener("message", onMessage);
  }, [onClose, onMaximize, onMinimize]);

  return (
    <>
      <div ref={handleRef} className="handle" style={{ position: "absolute", height: 0, width: 0 }} />
      <iframe
        ref={frameRef}
        onLoad={() => {
          try {
            const name = frameRef.current?.contentDocument?.title;

            if (name) title(id, name);
          } catch {
            // another site: keep the shortcut's name
          }
        }}
        src={url}
        style={{ border: 0, display: "block", height: "100%", width: "100%" }}
        title={id}
      />
    </>
  );
};

export default WebApp;
