import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const HEADER_OFFSET = 96;
const MAX_SCROLL_RETRIES = 24;

export function HashScrollHandler() {
  const location = useLocation();
  const lastPathRef = useRef<string>("");

  useEffect(() => {
    const currentPath = location.pathname;

    if (!location.hash) {
      if (lastPathRef.current && lastPathRef.current !== currentPath) {
        const previousPath = lastPathRef.current;
        const isClientsSegmentSwitch =
          previousPath.startsWith("/clientes/") && currentPath.startsWith("/clientes/");

        if (!isClientsSegmentSwitch) {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      }
      lastPathRef.current = currentPath;
      return;
    }

    const hashId = decodeURIComponent(location.hash.replace("#", ""));
    let attempts = 0;

    const scrollToHash = () => {
      const element = document.getElementById(hashId);
      if (!element) {
        attempts += 1;
        if (attempts < MAX_SCROLL_RETRIES) {
          requestAnimationFrame(scrollToHash);
        }
        return;
      }

      const targetTop = element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({ top: Math.max(targetTop, 0), behavior: "smooth" });
    };

    requestAnimationFrame(scrollToHash);
    lastPathRef.current = currentPath;
  }, [location.pathname, location.hash]);

  return null;
}
