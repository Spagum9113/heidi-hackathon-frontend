import { useUIStore } from '@/stores/uiStore';

export function useRecordingControls() {
  const recordingState = useUIStore((state) => state.recordingState);
  const setRecordingState = useUIStore((state) => state.setRecordingState);
  
  const startRecording = () => {
    setRecordingState('transcribing');
    // TODO: Start actual recording
  };
  
  const pauseRecording = () => {
    setRecordingState('paused');
    // TODO: Pause actual recording
  };
  
  const stopRecording = () => {
    setRecordingState('idle');
    // TODO: Stop actual recording
  };
  
  return {
    recordingState,
    startRecording,
    pauseRecording,
    stopRecording,
  };
}

