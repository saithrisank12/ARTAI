export interface Story {
  id: string;
  title: string;
  content: string;
  author: string;
  collaborators: string[];
  artworks: Artwork[];
}

export interface Artwork {
  id: string;
  type: 'image' | 'audio' | 'animation';
  url: string;
  artist: string;
  title: string;
}