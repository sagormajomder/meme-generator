import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Header from './Header';

describe('Header', () => {
  test('Displays the app name', () => {
    render(<Header />);
    expect(screen.getByText('Meme Generator')).toBeInTheDocument();
  });

  test('Displays troll face', () => {
    render(<Header />);

    expect(screen.getByRole('img').src).toContain('troll-face.png');
  });
});
