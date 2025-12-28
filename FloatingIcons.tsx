
import React, { useEffect, useState } from 'react';

const FloatingIcons: React.FC = () => {
  const [icons, setIcons] = useState<{ id: number; left: string; delay: string; duration: string; size: string; icon: string }[]>([]);

  useEffect(() => {
    const iconList = ['❤️', '✨', '🎂', '🎈', '🌸', '🎁'];
    const newIcons = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 20}s`,
      duration: `${15 + Math.random() * 15}s`,
      size: `${1 + Math.random() * 2}rem`,
      icon: iconList[Math.floor(Math.random() * iconList.length)]
    }));
    setIcons(newIcons);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {icons.map((item) => (
        <div
          key={item.id}
          className="animate-float"
          style={{
            left: item.left,
            animationDelay: item.delay,
            animationDuration: item.duration,
            fontSize: item.size,
            bottom: '-50px'
          }}
        >
          {item.icon}
        </div>
      ))}
    </div>
  );
};

export default FloatingIcons;
