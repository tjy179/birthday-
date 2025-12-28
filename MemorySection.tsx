
import React from 'react';
import { Memory } from './types';

interface Props {
  memories: Memory[];
}

const MemorySection: React.FC<Props> = ({ memories }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20 relative z-10">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-pink-600">
        我们的点滴回忆
      </h2>
      
      <div className="space-y-12">
        {memories.map((memory, index) => (
          <div 
            key={memory.id} 
            className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
          >
            <div className="w-full md:w-1/2">
              <div className="relative group overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all">
                {memory.videoUrl ? (
                  <video 
                    src={memory.videoUrl} 
                    controls 
                    className="w-full h-64 object-cover"
                  />
                ) : (
                  <img 
                    src={memory.imageUrl} 
                    alt={memory.title} 
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                )}
                <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-sm font-semibold text-pink-600">
                  {memory.date}
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h3 className="text-2xl font-bold mb-4 text-gray-700">{memory.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg italic">
                "{memory.description}"
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemorySection;
