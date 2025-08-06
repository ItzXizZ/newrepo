// Test file for integrating wawa-lipsync with the virtual girlfriend avatar
// This demonstrates how to replace the current lip sync system with real-time audio analysis

import { Lipsync, VISEMES } from 'wawa-lipsync';

// Create a lipsync manager instance
const lipsyncManager = new Lipsync({
  fftSize: 2048,
  historySize: 10,
});

// Function to connect audio and start real-time lip sync
export const setupRealTimeLipsync = (audioElement) => {
  // Connect the audio element to the lipsync manager
  lipsyncManager.connectAudio(audioElement);
  
  // Start the real-time analysis
  const analyzeAudio = () => {
    requestAnimationFrame(analyzeAudio);
    lipsyncManager.processAudio();
    
    // Get the current viseme and state
    const viseme = lipsyncManager.viseme;
    const state = lipsyncManager.state;
    const features = lipsyncManager.features;
    
    // Log the results for debugging
    console.log('Current viseme:', viseme);
    console.log('State:', state);
    console.log('Features:', features);
    
    // You can now use these values to animate your avatar
    return { viseme, state, features };
  };
  
  analyzeAudio();
};

// Function to apply viseme to avatar morph targets
export const applyVisemeToAvatar = (avatar, viseme, state, smoothMovements = true) => {
  // Map visemes to morph target names (adjust based on your avatar's morph targets)
  const visemeToMorphTarget = {
    [VISEMES.sil]: 'viseme_sil',
    [VISEMES.PP]: 'viseme_PP',
    [VISEMES.FF]: 'viseme_FF',
    [VISEMES.TH]: 'viseme_TH',
    [VISEMES.DD]: 'viseme_DD',
    [VISEMES.kk]: 'viseme_kk',
    [VISEMES.CH]: 'viseme_CH',
    [VISEMES.SS]: 'viseme_SS',
    [VISEMES.nn]: 'viseme_nn',
    [VISEMES.RR]: 'viseme_RR',
    [VISEMES.aa]: 'viseme_aa',
    [VISEMES.E]: 'viseme_E',
    [VISEMES.I]: 'viseme_I',
    [VISEMES.O]: 'viseme_O',
    [VISEMES.U]: 'viseme_U',
  };
  
  // Apply the current viseme
  const morphTargetName = visemeToMorphTarget[viseme];
  if (morphTargetName) {
    const speed = smoothMovements ? (state === 'vowel' ? 0.2 : 0.4) : 1;
    lerpMorphTarget(avatar, morphTargetName, 1, speed);
  }
  
  // Reset other visemes
  Object.values(VISEMES).forEach((visemeValue) => {
    if (visemeValue === viseme) return;
    
    const morphTargetName = visemeToMorphTarget[visemeValue];
    if (morphTargetName) {
      const speed = smoothMovements ? (state === 'vowel' ? 0.1 : 0.2) : 1;
      lerpMorphTarget(avatar, morphTargetName, 0, speed);
    }
  });
};

// Helper function to smoothly interpolate morph target values
const lerpMorphTarget = (avatar, target, value, speed = 0.1) => {
  avatar.traverse((child) => {
    if (child.isSkinnedMesh && child.morphTargetDictionary) {
      const index = child.morphTargetDictionary[target];
      if (index === undefined || child.morphTargetInfluences[index] === undefined) {
        return;
      }
      
      child.morphTargetInfluences[index] = THREE.MathUtils.lerp(
        child.morphTargetInfluences[index],
        value,
        speed
      );
    }
  });
};

// Example usage in a React component
export const useRealTimeLipsync = (audioElement, avatarRef) => {
  useEffect(() => {
    if (!audioElement || !avatarRef.current) return;
    
    // Setup the lipsync manager
    setupRealTimeLipsync(audioElement);
    
    // Start the animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      
      const { viseme, state } = lipsyncManager;
      applyVisemeToAvatar(avatarRef.current, viseme, state);
    };
    
    animate();
  }, [audioElement, avatarRef]);
};

// Comparison with current system
export const compareLipsyncSystems = () => {
  console.log('=== Current System (Pre-generated JSON) ===');
  console.log('- Pros: Fast, predictable, works offline');
  console.log('- Cons: Static, not real-time, requires pre-processing');
  
  console.log('\n=== Wawa-Lipsync (Real-time Analysis) ===');
  console.log('- Pros: Real-time, dynamic, works with any audio');
  console.log('- Cons: More CPU intensive, requires audio context');
  
  console.log('\n=== Integration Strategy ===');
  console.log('1. Use wawa-lipsync for real-time audio playback');
  console.log('2. Keep current system as fallback for pre-recorded audio');
  console.log('3. Add configuration to switch between systems');
};

// Export the lipsync manager for global access
export { lipsyncManager }; 