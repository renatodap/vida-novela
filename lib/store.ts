import { create } from 'zustand';

export interface QuestionnaireAnswers {
  genero?: 'Comédia' | 'Drama' | 'Aventura' | 'Romance';
  protagonista?: 'Você mesmo' | 'Versão idealizada de você' | 'Um amigo' | 'Personagem fictício';
  conflito?: string;
  climax?: string;
  desfecho?: 'Final Feliz' | 'Final Aberto' | 'Reviravolta' | 'Lição Aprendida';
}

export interface Scene {
  sceneNumber: number;
  title: string;
  content: string[];
  tone: string;
}

export interface Script {
  scenes: Scene[];
  genre: string;
}

interface AppState {
  // Questionnaire data
  answers: QuestionnaireAnswers;
  setAnswer: (key: keyof QuestionnaireAnswers, value: any) => void;

  // Generated script
  script: Script | null;
  setScript: (script: Script) => void;

  // Uploaded videos
  uploadedVideos: { [key: number]: string };
  setUploadedVideo: (sceneNumber: number, videoId: string) => void;

  // Processing status
  processingStatus: string;
  setProcessingStatus: (status: string) => void;

  // Final video
  finalVideoUrl: string | null;
  setFinalVideoUrl: (url: string) => void;

  // Reset all state
  reset: () => void;
}

const initialState = {
  answers: {},
  script: null,
  uploadedVideos: {},
  processingStatus: '',
  finalVideoUrl: null,
};

export const useAppStore = create<AppState>((set) => ({
  ...initialState,

  setAnswer: (key, value) =>
    set((state) => ({
      answers: { ...state.answers, [key]: value },
    })),

  setScript: (script) => set({ script }),

  setUploadedVideo: (sceneNumber, videoId) =>
    set((state) => ({
      uploadedVideos: { ...state.uploadedVideos, [sceneNumber]: videoId },
    })),

  setProcessingStatus: (status) => set({ processingStatus: status }),

  setFinalVideoUrl: (url) => set({ finalVideoUrl: url }),

  reset: () => set(initialState),
}));
