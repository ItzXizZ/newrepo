import { useState } from 'react';

export function BackgroundSelector({ onBackgroundChange, currentBackground }) {
  const [selectedBackground, setSelectedBackground] = useState(currentBackground || 'classroom');

  // Real backgrounds using actual image files
  const backgrounds = [
    {
      id: "classroom",
      name: "Classroom",
      description: "Cozy classroom setting",
      data: "/Magnetic-Classroom-Whiteboard.jpg"
    },
    {
      id: "fireplace",
      name: "Romantic Fireplace",
      description: "Warm and romantic fireplace",
      data: "/Classic-Fireplace-A-Guide-to-Romantic-Fireplace-Designs-in-Toronto.webp"
    },
    {
      id: "nature",
      name: "Nature Scene",
      description: "Beautiful natural setting",
      data: "/istockphoto-520239701-612x612.jpg"
    },
    {
      id: "office",
      name: "Office Space",
      description: "Professional office environment",
      data: "/gettyimages-496111538-640x640.jpg"
    },
    {
      id: "home",
      name: "Cozy Home",
      description: "Warm and inviting home",
      data: "/VFdoMoC.jpeg"
    },
    {
      id: "abstract",
      name: "Abstract Art",
      description: "Modern abstract background",
      data: "/d34f4cf0-a34d-11e4-843f-22000aa61a3e~rs_1458.webp"
    }
  ];

  const handleBackgroundChange = (backgroundId) => {
    const background = backgrounds.find(bg => bg.id === backgroundId);
    if (background) {
      setSelectedBackground(backgroundId);
      onBackgroundChange(backgroundId, background.data);
    }
  };



  return (
    <div className="absolute top-20 left-4 bg-pink-500 text-white p-4 rounded-lg shadow-lg z-10 max-w-xs">
      <h3 className="text-lg font-bold mb-3">🌍 Change Background</h3>
      <div className="space-y-2">
        {backgrounds.map((background) => (
          <button
            key={background.id}
            onClick={() => handleBackgroundChange(background.id)}
            className={`w-full text-left p-2 rounded transition-colors ${
              selectedBackground === background.id
                ? 'bg-pink-600 text-white'
                : 'bg-pink-400 hover:bg-pink-500 text-white'
            }`}
          >
            <div className="font-medium">{background.name}</div>
            <div className="text-xs opacity-75">{background.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
} 