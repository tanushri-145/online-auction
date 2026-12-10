
import { useEffect, useState } from "react";

function Countdown({ endTime }) {
  const calculateTime = () => {
    const difference = new Date(endTime).getTime() - Date.now();

    if (difference <= 0) return null;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  };

  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  if (!time) {
    return <span className="expired">Auction Ended</span>;
  }

  return (
    <span className="countdown">
      {time.days}d {time.hours}h {time.minutes}m {time.seconds}s
    </span>
  );
}

export default Countdown;
