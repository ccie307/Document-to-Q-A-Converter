export interface QAPair {
  question: string;
  answer: string;
  imageBase64?: string;
}

export interface DocumentFile {
  base64: string;
  mimeType: string;
  name: string;
}