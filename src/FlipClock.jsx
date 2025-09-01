import React, { useEffect, useState } from "react";

export default function FlipClock() {
  const [time, setTime] = useState(getTime());

  useEffect(() => {
    const id = setInterval(() => setTime(getTime()), 1000);
    return () => clearInterval(id);
  }, []);

  const [h1, h2] = time.hours.split("");
  const [m1, m2] = time.minutes.split("");
  const [s1, s2] = time.seconds.split("");


  return (
    <div className="flex justify-center items-center min-h-screen bg-transparent p-8">
      <div className="flex items-center gap-6">
        <div className="flex gap-3">
          <FlipCard value={h1} />
          <FlipCard value={h2} />
        </div>

        <div className="text-neutral-400 text-6xl select-none">:</div>

        <div className="flex gap-3">
          <FlipCard value={m1} />
          <FlipCard value={m2} />
        </div>
        <div className="text-neutral-400 text-6xl select-none">:</div>

        <div className="flex gap-3">
          <FlipCard value={s1} />
          <FlipCard value={s2} />
        </div>
      </div>
    </div>
  );
}

function FlipCard({ value }) {
  const [prev, setPrev] = useState(value);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (value === prev) return;
    setFlipping(true);
    const t = setTimeout(() => {
      setFlipping(false);
      setPrev(value);
    }, 700); // duração da animação (deve casar com o CSS)
    return () => clearTimeout(t);
  }, [value, prev]);

  return (
    <div className="flip-card relative w-[140px] h-[170px] bg-neutral-900 rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
      {/* partes estáticas */}
      <div className="absolute inset-0 flex flex-col">
        <div className="static-top flex-1 flex items-center justify-center text-[9.5rem] leading-none font-extrabold text-neutral-300 select-none">
          {flipping ? prev : value}
        </div>
       
      </div>

      {/* peças animadas que aparecem somente durante o flip */}
      {flipping && (
        <>
          <div className="flip-top absolute left-0 top-0 w-full h-1/2 flex items-center justify-center text-[6.5rem] leading-none font-extrabold text-neutral-300 select-none">
            {prev}
          </div>
          <div className="flip-bottom absolute left-0 bottom-0 w-full h-1/2 flex items-center justify-center text-[6.5rem] leading-none font-extrabold text-neutral-300 select-none">
            {value}
          </div>
        </>
      )}

      {/* linha divisória */}
      <div className="absolute top-1/2 left-0 w-full h-[1.5px] bg-neutral-700 pointer-events-none"></div>
    </div>
  );
}

function getTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  return { hours, minutes, seconds };
}
