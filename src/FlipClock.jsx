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
    <div className="flex justify-center items-center min-h-screen bg-transparent p-6">
      {/* container responsivo */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        
        {/* Horas */}
        <div className="flex gap-3">
          <FlipCard value={h1} />
          <FlipCard value={h2} />
        </div>

        <div className="hidden sm:inline text-neutral-400 text-6xl sm:text-7xl select-none">:</div>

        {/* Minutos */}
        <div className="flex gap-3">
          <FlipCard value={m1} />
          <FlipCard value={m2} />
        </div>

        <div className="hidden sm:inline text-neutral-400 text-6xl sm:text-7xl select-none">:</div>

        {/* Segundos */}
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
    }, 700);
    return () => clearTimeout(t);
  }, [value, prev]);

  return (
    <div className="flip-card relative 
        w-[22vw] max-w-[120px] 
        h-[26vw] max-h-[160px] 
        bg-neutral-900 rounded-2xl overflow-hidden 
        shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
      
      {/* parte estática */}
      <div className="absolute inset-0 flex flex-col">
        <div className="static-top flex-1 flex items-center justify-center 
            text-[18vw] sm:text-[8rem] 
            leading-none font-extrabold text-neutral-300 select-none">
          {flipping ? prev : value}
        </div>
      </div>

      {/* animação */}
      {flipping && (
        <>
          <div className="flip-top absolute left-0 top-0 w-full h-1/2 flex items-center justify-center 
              text-[12vw] sm:text-[6rem] 
              leading-none font-extrabold text-neutral-300 select-none">
            {prev}
          </div>
          <div className="flip-bottom absolute left-0 bottom-0 w-full h-1/2 flex items-center justify-center 
              text-[12vw] sm:text-[6rem] 
              leading-none font-extrabold text-neutral-300 select-none">
            {value}
          </div>
        </>
      )}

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
