// Enhanced Avatar Component with Wawa-Lipsync Integration
// This shows how to upgrade your current avatar to use real-time lip sync

import { useAnimations, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Lipsync, VISEMES } from 'wawa-lipsync';

// Create a global lipsync manager
const lipsyncManager = new Lipsync({
  fftSize: 2048,
  historySize: 10,
});

export function EnhancedAvatar({ audioElement, ...props }) {
  const { nodes, materials, scene } = useGLTF("/models/64f1a714fe61576b46f27ca2.glb");
  const { animations } = useGLTF("/models/animations.glb");
  
  const group = useRef();
  const { actions, mixer } = useAnimations(animations, group);
  const [animation, setAnimation] = useState("Idle");
  
  // State for lip sync
  const [currentViseme, setCurrentViseme] = useState(VISEMES.sil);
  const [lipsyncState, setLipsyncState] = useState('silence');
  const [useRealTimeLipsync, setUseRealTimeLipsync] = useState(true);
  
  // Setup animations
  useEffect(() => {
    actions[animation]
      ?.reset()
      .fadeIn(mixer.stats.actions.inUse === 0 ? 0 : 0.5)
      .play();
    return () => actions[animation]?.fadeOut(0.5);
  }, [animation]);
  
  // Setup real-time lip sync
  useEffect(() => {
    if (!audioElement || !useRealTimeLipsync) return;
    
    // Connect audio to lipsync manager
    lipsyncManager.connectAudio(audioElement);
    
    console.log('Real-time lip sync enabled for:', audioElement.src);
  }, [audioElement, useRealTimeLipsync]);
  
  // Smooth morph target interpolation
  const lerpMorphTarget = (target, value, speed = 0.1) => {
    scene.traverse((child) => {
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
  
  // Apply viseme to avatar
  const applyViseme = (viseme, state) => {
    // Map visemes to morph target names (adjust based on your avatar)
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
    
    // Apply current viseme
    const morphTargetName = visemeToMorphTarget[viseme];
    if (morphTargetName) {
      const speed = state === 'vowel' ? 0.2 : 0.4;
      lerpMorphTarget(morphTargetName, 1, speed);
    }
    
    // Reset other visemes
    Object.values(VISEMES).forEach((visemeValue) => {
      if (visemeValue === viseme) return;
      
      const morphTargetName = visemeToMorphTarget[visemeValue];
      if (morphTargetName) {
        const speed = state === 'vowel' ? 0.1 : 0.2;
        lerpMorphTarget(morphTargetName, 0, speed);
      }
    });
  };
  
  // Animation frame loop
  useFrame(() => {
    if (useRealTimeLipsync && audioElement) {
      // Process real-time audio analysis
      lipsyncManager.processAudio();
      
      const viseme = lipsyncManager.viseme;
      const state = lipsyncManager.state;
      
      // Update state
      setCurrentViseme(viseme);
      setLipsyncState(state);
      
      // Apply to avatar
      applyViseme(viseme, state);
    }
  });
  
  // Blink animation
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3000 + Math.random() * 2000);
    
    return () => clearInterval(blinkInterval);
  }, []);
  
  useFrame(() => {
    lerpMorphTarget("eyeBlinkLeft", blink ? 1 : 0, 0.5);
    lerpMorphTarget("eyeBlinkRight", blink ? 1 : 0, 0.5);
  });
  
  return (
    <group ref={group} {...props}>
      <primitive object={scene} />
      
      {/* Debug info (remove in production) */}
      {process.env.NODE_ENV === 'development' && (
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          background: 'rgba(0,0,0,0.7)',
          color: 'white',
          padding: '10px',
          borderRadius: '5px',
          fontSize: '12px'
        }}>
          <div>Viseme: {currentViseme}</div>
          <div>State: {lipsyncState}</div>
          <div>Animation: {animation}</div>
          <div>Real-time: {useRealTimeLipsync ? 'ON' : 'OFF'}</div>
        </div>
      )}
    </group>
  );
}

// Hook for managing lip sync configuration
export const useLipsyncConfig = () => {
  const [config, setConfig] = useState({
    useRealTime: true,
    fftSize: 2048,
    historySize: 10,
    smoothMovements: true,
  });
  
  const updateConfig = (newConfig) => {
    setConfig({ ...config, ...newConfig });
    
    // Update lipsync manager settings
    if (newConfig.fftSize || newConfig.historySize) {
      // Note: Lipsync manager settings can't be changed after initialization
      // You'd need to create a new instance for this
      console.log('Lipsync config updated:', newConfig);
    }
  };
  
  return [config, updateConfig];
};

// Component for lip sync controls
export const LipsyncControls = ({ config, onConfigChange }) => {
  return (
    <div style={{
      position: 'absolute',
      bottom: '10px',
      left: '10px',
      background: 'rgba(0,0,0,0.7)',
      color: 'white',
      padding: '10px',
      borderRadius: '5px',
      fontSize: '12px'
    }}>
      <h4>Lip Sync Controls</h4>
      <label>
        <input
          type="checkbox"
          checked={config.useRealTime}
          onChange={(e) => onConfigChange({ useRealTime: e.target.checked })}
        />
        Real-time Analysis
      </label>
      <br />
      <label>
        <input
          type="checkbox"
          checked={config.smoothMovements}
          onChange={(e) => onConfigChange({ smoothMovements: e.target.checked })}
        />
        Smooth Movements
      </label>
    </div>
  );
}; 