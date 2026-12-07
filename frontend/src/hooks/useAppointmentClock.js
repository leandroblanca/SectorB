import { useState, useEffect } from "react";

export function useAppointmentClock() {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    let timer;

    function tick() {
      const current = Date.now();
      setNow(current);
      timer = setTimeout(tick, 60_000 - (current % 60_000) + 1);
    }

    tick();
    return () => clearTimeout(timer);
  }, []);

  return now;
}
