import { NextResponse } from 'next/server';
import type { Video } from '@/lib/types';

const mockVideos: Video[] = [
  {
    id: '1',
    title: 'Getting Started with Next.js 15',
    thumbnail: 'https://picsum.photos/seed/nextjs/400/225',
    duration: 345,
    status: 'published',
    views: 12500,
    createdAt: '2023-10-15T10:00:00Z',
  },
  {
    id: '2',
    title: 'Advanced TypeScript Patterns',
    thumbnail: 'https://picsum.photos/seed/typescript/400/225',
    duration: 890,
    status: 'published',
    views: 8400,
    createdAt: '2023-10-18T14:30:00Z',
  },
  {
    id: '3',
    title: 'Tailwind CSS Tips & Tricks',
    thumbnail: 'https://picsum.photos/seed/tailwind/400/225',
    duration: 420,
    status: 'draft',
    views: 0,
    createdAt: '2023-10-20T09:15:00Z',
  },
  {
    id: '4',
    title: 'Building a Dashboard with React',
    thumbnail: 'https://picsum.photos/seed/dashboard/400/225',
    duration: 1250,
    status: 'published',
    views: 15600,
    createdAt: '2023-10-22T16:45:00Z',
  },
  {
    id: '5',
    title: 'Understanding Server Components',
    thumbnail: 'https://picsum.photos/seed/server/400/225',
    duration: 680,
    status: 'draft',
    views: 0,
    createdAt: '2023-10-25T11:20:00Z',
  },
  {
    id: '6',
    title: 'CSS Grid vs Flexbox',
    thumbnail: 'https://picsum.photos/seed/css/400/225',
    duration: 540,
    status: 'published',
    views: 9200,
    createdAt: '2023-10-28T13:10:00Z',
  },
];

export async function GET() {
  return NextResponse.json(mockVideos);
}
