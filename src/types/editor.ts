export interface MentionUser {
  id: string;
  name: string;
  avatar?: string;
}

export interface Placeholder {
  id: string;
  name: string;
  defaultValue?: string;
}

export interface Template {
  id: string;
  title: string;
  content: string; // The raw text with {{placeholder}} or similar, we can process it
  placeholders?: Placeholder[];
}

export interface EditorState {
  content: string;
  lastSaved: Date | null;
}
