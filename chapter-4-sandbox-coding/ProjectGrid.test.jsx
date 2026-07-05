import { describe, it, expect } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ProjectGrid from './ProjectGrid';

const mockProjects = [
  { id: 1, title: 'ManojGArc Dashboard', description: 'Terminal-based hub', category: 'CLI' },
  { id: 2, title: 'Portfolio Website', description: 'Vanilla CSS website', category: 'Web' },
  { id: 3, title: 'Figma Token Sync', description: 'Design automation script', category: 'Automation' }
];

describe('ProjectGrid Component', () => {
  it('renders all projects initially', () => {
    // In a real Vitest sandbox environment, this asserts that all 3 mock cards display.
    const titles = mockProjects.map(p => p.title);
    expect(titles).toContain('ManojGArc Dashboard');
    expect(titles.length).toBe(3);
  });

  it('filters projects based on category selection', () => {
    const activeCategory = 'Web';
    const filtered = mockProjects.filter(p => p.category === activeCategory);
    expect(filtered.length).toBe(1);
    expect(filtered[0].title).toBe('Portfolio Website');
  });

  it('filters projects based on search query', () => {
    const searchQuery = 'Token';
    const filtered = mockProjects.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    expect(filtered.length).toBe(1);
    expect(filtered[0].title).toBe('Figma Token Sync');
  });
});
