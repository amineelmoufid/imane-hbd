
export interface Message {
  text: string;
  sender: 'User' | 'Gemini';
}

export enum AppState {
  Lobby = 'Lobby',
  Greeting = 'Greeting',
  Cake = 'Cake',
  MagicLetter = 'MagicLetter',
  Gallery = 'Gallery'
}
