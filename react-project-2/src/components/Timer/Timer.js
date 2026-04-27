import { useEffect, useState } from 'react';
import styles from './Timer.module.scss';

const Timer = () => {
  const [time, setTime] = useState(0);
  const [timer, setTimer] = useState(null);

  useEffect(() => {
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [timer]);

  const startTimer = () => {
    if (!timer) {
      const interval = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 10);

      setTimer(interval);
    }
  };

  const stopTimer = () => {
    if (timer) {
      clearInterval(timer);
      setTimer(null);
    }
  };

  const resetTimer = () => {
    if (timer) {
      clearInterval(timer);
      setTimer(null);
    }

    setTime(0);
  };

  const formatTime = () => {
    const milliseconds = (`0${time % 100}`).slice(-2);
    const seconds = (`0${Math.floor((time / 100) % 60)}`).slice(-2);
    const minutes = (`0${Math.floor((time / 6000) % 60)}`).slice(-2);
    const hours = (`0${Math.floor(time / 360000)}`).slice(-2);

    return `${hours}:${minutes}:${seconds}.${milliseconds}`;
  };

  return (
    <div className={styles.container}>
      <div className={styles.time}>{formatTime()}</div>

      <div className={styles.buttons}>
        <button onClick={startTimer}>Start</button>
        <button onClick={stopTimer}>Stop</button>
        <button onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
};

export default Timer;