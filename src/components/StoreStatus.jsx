
import { useEffect, useState } from 'react';

function getStoreStatus() {
  const formatter = new Intl.DateTimeFormat('en-ZA', {
    timeZone: 'Africa/Johannesburg',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  });

  const parts = formatter.formatToParts(new Date());

  const hour = Number(
    parts.find((part) => part.type === 'hour').value
  );

  return hour >= 19 || hour < 4;
}

function StoreStatus() {
  const [isOpen, setIsOpen] = useState(getStoreStatus());

  useEffect(() => {
    const interval = setInterval(() => {
      setIsOpen(getStoreStatus());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className={`store-status ${isOpen ? 'open' : 'closed'}`}>
      <span className="status-dot"></span>
      {isOpen ? 'Open Now' : 'Closed'}
    </span>
  );
}

export default StoreStatus;