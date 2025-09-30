import { describe, expect, test } from 'vitest';

import { render, screen } from '@testing-library/react';

import App from './App';

describe('A11y', () => {
  test('Ensures troll face image is accessible', () => {
    render(<App />);

    expect(screen.getByAltText('Troll face')).toBeInTheDocument();
  });

  test('Ensures memes image is accessible', () => {
    render(<App />);
    expect(screen.getByAltText('One Does Not Simply')).toBeInTheDocument();
  });
});
