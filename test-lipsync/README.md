# Wawa-Lipsync Integration for Virtual Girlfriend

This test folder contains the integration of [wawa-lipsync](https://github.com/wass08/wawa-lipsync) with your virtual girlfriend application to enhance the lip sync functionality.

## 🎯 What is Wawa-Lipsync?

Wawa-lipsync is a **real-time lip sync library** that analyzes audio in real-time using the Web Audio API and provides viseme data for animating 2D/3D characters. It's based on the Oculus LipSync viseme set and provides much more accurate and dynamic lip sync compared to pre-generated JSON files.

## 📊 Comparison: Current vs Enhanced System

### Current System (Pre-generated JSON)
- ✅ **Pros**: Fast, predictable, works offline, no CPU overhead
- ❌ **Cons**: Static, not real-time, requires pre-processing, limited accuracy

### Wawa-Lipsync (Real-time Analysis)
- ✅ **Pros**: Real-time, dynamic, works with any audio, highly accurate
- ❌ **Cons**: More CPU intensive, requires audio context, browser compatibility

## 🚀 Integration Steps

### 1. Install the Library
```bash
npm install wawa-lipsync
```

### 2. Update Your Avatar Component

Replace your current `Avatar.jsx` with the enhanced version that includes real-time lip sync:

```jsx
// In your Avatar component
import { Lipsync, VISEMES } from 'wawa-lipsync';

// Create lipsync manager
const lipsyncManager = new Lipsync({
  fftSize: 2048,
  historySize: 10,
});

// Connect audio element
useEffect(() => {
  if (audioElement) {
    lipsyncManager.connectAudio(audioElement);
  }
}, [audioElement]);

// Process in animation frame
useFrame(() => {
  lipsyncManager.processAudio();
  const viseme = lipsyncManager.viseme;
  const state = lipsyncManager.state;
  
  // Apply viseme to avatar morph targets
  applyVisemeToAvatar(avatar, viseme, state);
});
```

### 3. Update Your Chat System

Modify your chat component to use real-time audio analysis:

```jsx
// In your chat component
const [audioElement, setAudioElement] = useState(null);

const playAudioWithLipsync = (audioData) => {
  const audio = new Audio(`data:audio/mp3;base64,${audioData}`);
  audio.onloadeddata = () => {
    setAudioElement(audio);
    audio.play();
  };
};
```

### 4. Add Configuration Options

Add controls to switch between systems:

```jsx
const [lipsyncConfig, setLipsyncConfig] = useState({
  useRealTime: true,
  smoothMovements: true,
  fftSize: 2048,
});
```

## 🔧 Implementation Files

### `lipsync-integration-test.js`
- Basic integration examples
- Helper functions for applying visemes
- Comparison between systems

### `enhanced-avatar-example.jsx`
- Complete enhanced avatar component
- Real-time lip sync integration
- Configuration controls
- Debug information

## 🎮 Usage Examples

### Basic Integration
```jsx
import { EnhancedAvatar } from './enhanced-avatar-example';

function App() {
  const [audioElement, setAudioElement] = useState(null);
  
  return (
    <Canvas>
      <EnhancedAvatar audioElement={audioElement} />
    </Canvas>
  );
}
```

### With Configuration
```jsx
import { EnhancedAvatar, useLipsyncConfig, LipsyncControls } from './enhanced-avatar-example';

function App() {
  const [config, updateConfig] = useLipsyncConfig();
  const [audioElement, setAudioElement] = useState(null);
  
  return (
    <>
      <Canvas>
        <EnhancedAvatar 
          audioElement={audioElement}
          config={config}
        />
      </Canvas>
      <LipsyncControls 
        config={config}
        onConfigChange={updateConfig}
      />
    </>
  );
}
```

## 🎨 Viseme Mapping

The library uses these visemes (based on Oculus LipSync):

| Viseme | Description | Example Sounds |
|--------|-------------|----------------|
| `sil` | Silence | No sound |
| `PP` | P, B, M | "pop", "bump", "me" |
| `FF` | F, V | "fan", "very" |
| `TH` | Th | "think", "this" |
| `DD` | D, T | "day", "time" |
| `kk` | K, G | "key", "go" |
| `CH` | Ch, J | "chair", "jump" |
| `SS` | S, Z | "see", "zoo" |
| `nn` | N, L | "no", "like" |
| `RR` | R | "red" |
| `aa` | A | "father" |
| `E` | E | "bed" |
| `I` | I | "see" |
| `O` | O | "go" |
| `U` | U | "you" |

## 🔄 Migration Strategy

### Phase 1: Hybrid Approach
1. Keep current system as fallback
2. Add wawa-lipsync for real-time audio
3. Add configuration to switch between systems

### Phase 2: Full Integration
1. Replace all pre-generated lip sync with real-time analysis
2. Optimize performance for mobile devices
3. Add advanced features (emotion detection, etc.)

### Phase 3: Advanced Features
1. Add microphone input for real-time conversation
2. Implement emotion detection from voice
3. Add gesture recognition

## 🛠️ Troubleshooting

### Audio Context Issues
```javascript
// Ensure audio context is resumed
if (audioContext.state === 'suspended') {
  await audioContext.resume();
}
```

### Performance Issues
```javascript
// Reduce FFT size for better performance
const lipsyncManager = new Lipsync({
  fftSize: 1024, // Smaller = faster but less accurate
  historySize: 5, // Smaller = less memory usage
});
```

### Browser Compatibility
```javascript
// Check for Web Audio API support
if (!window.AudioContext && !window.webkitAudioContext) {
  console.warn('Web Audio API not supported, falling back to pre-generated lip sync');
  // Use fallback system
}
```

## 📈 Performance Considerations

- **Desktop**: Use `fftSize: 2048` for best quality
- **Mobile**: Use `fftSize: 1024` for better performance
- **Low-end devices**: Disable real-time lip sync, use fallback

## 🎯 Next Steps

1. **Test the integration** with your current avatar
2. **Adjust morph target mappings** to match your avatar's structure
3. **Optimize performance** for your target devices
4. **Add configuration UI** for users to control lip sync settings
5. **Implement fallback system** for unsupported browsers

## 📚 Resources

- [Wawa-Lipsync GitHub](https://github.com/wass08/wawa-lipsync)
- [Live Demo](https://wawa-lipsync.wawasensei.dev)
- [Video Tutorial](https://www.youtube.com/watch?v=...)
- [Oculus LipSync Reference](https://developers.meta.com/horizon/documentation/unity/audio-ovrlipsync-viseme-reference/)

---

**Note**: This integration provides a significant upgrade to your lip sync system, making it more dynamic and realistic. The real-time analysis will make your virtual girlfriend's speech much more natural and engaging! 