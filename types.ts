export type AppStep = 'INPUT' | 'LOADING_SUMMARY' | 'SCENE_CONFIG' | 'STYLE_CONFIG' | 'LOADING_CHARACTERS' | 'REVIEW_CONFIG' | 'GENERATING' | 'OUTPUT' | 'ANIMATION_INPUT' | 'GENERATING_ANIMATION' | 'ANIMATION_OUTPUT';

export interface StyleConfigType {
  characters: string;
  artStyle: string;
  colorMood: string;
}

export interface StoryboardPrompt {
  sceneDescription: string;
  prompt: string;
}
