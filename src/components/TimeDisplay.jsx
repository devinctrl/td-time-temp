import { useState, useEffect } from 'react';

export default function TimeDisplay() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const id = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(id);
    }, []);

    const formattedTime = time.toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit'
    });

    return (
        <div>
          <div className="text-6xl md:text-7xl font-extrabold tracking-tight">
            {formattedTime}
          </div>
        </div>
    );
}
