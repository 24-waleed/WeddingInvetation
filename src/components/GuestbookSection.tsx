
import React from 'react';
import { GuestWish, FloralTheme } from '../types';

interface GuestbookSectionProps {
  wishes: GuestWish[];
  onAddWish: (wish: Omit<GuestWish, 'id' | 'timestamp' | 'likesCount'>) => void;
  onLikeWish: (wishId: string) => void;
  theme: FloralTheme;
}

export const GuestbookSection: React.FC<GuestbookSectionProps> = () => {
  return null;
};
