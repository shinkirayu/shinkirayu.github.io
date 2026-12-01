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
      else if (kirayuWin?.startsWith("drag") && handleRef.current) {
        // the window's own drag, as if its titlebar was pressed here; while the button is held the browser keeps
        // the mouse in the iframe, so the app passes its moves and the release on as well
        const box = frame.getBoundingClientRect();
        const at = { bubbles: true, button: 0, clientX: box.left + x, clientY: box.top + y };

        if (kirayuWin === "drag") handleRef.current.dispatchEvent(new MouseEvent("mousedown", at));
        else if (kirayuWin === "dragmove") document.dispatchEvent(new MouseEvent("mousemove", at));
        else if (kirayuWin === "dragend") document.dispatchEvent(new MouseEvent("mouseup", at));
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
