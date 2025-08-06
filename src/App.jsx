import { useState, useEffect } from 'react';
import { Loader } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Leva } from "leva";
import { Experience } from "./components/Experience";
import { UI } from "./components/UI";
import LandingPage from "./components/LandingPage";
import AvatarSelection from "./components/AvatarSelection";

function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing', 'selection', 'chat'
  const [selectedAvatar, setSelectedAvatar] = useState(null);

  // Apply background based on selected avatar
  useEffect(() => {
    const body = document.body;
    
    // Remove all avatar background classes
    body.classList.remove('luna-background');
    
    // Add specific background class based on selected avatar
    if (selectedAvatar && selectedAvatar.name === 'Luna') {
      body.classList.add('luna-background');
    }
  }, [selectedAvatar]);

  const handleGetStarted = () => {
    setCurrentPage('selection');
  };

  const handleAvatarSelect = (avatar) => {
    setSelectedAvatar(avatar);
    setCurrentPage('chat');
  };

  const handleBackToSelection = () => {
    setCurrentPage('selection');
  };

  const handleBackToLanding = () => {
    setCurrentPage('landing');
    setSelectedAvatar(null);
  };

  // Render different pages based on current state
  if (currentPage === 'landing') {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  if (currentPage === 'selection') {
    return <AvatarSelection onAvatarSelect={handleAvatarSelect} onBackToHome={handleBackToLanding} />;
  }

  if (currentPage === 'chat') {
    return (
      <>
        <Loader />
        <Leva hidden />
        <UI 
          selectedAvatar={selectedAvatar} 
          onBackToMenu={handleBackToSelection}
        />
        <Canvas shadows camera={{ position: [0, 0, 1], fov: 30 }}>
          <Experience selectedAvatar={selectedAvatar} />
        </Canvas>
      </>
    );
  }

  return null;
}

export default App;
