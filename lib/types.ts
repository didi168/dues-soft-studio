export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: number; // in seconds
  status: 'published' | 'draft';
  views: number;
  createdAt: string;
}
