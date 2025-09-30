import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Main from './Main';

describe('Main', () => {
  test('displays the top and bottom text lines and the meme image', () => {
    render(<Main />);

    expect(screen.getByText('One does not simply')).toBeInTheDocument();
    expect(screen.getByText('Walk into Mordor')).toBeInTheDocument();
    expect(screen.getByRole('img').src).toBe('https://i.imgflip.com/1bij.jpg');
  });

  test('Displays label text line with two input fields placeholder and the button text line ', () => {
    render(<Main />);

    expect(screen.getByText('Top Text')).toBeInTheDocument();
    expect(screen.getByText('Bottom Text')).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText('One does not simply')
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Walk into Mordor')).toBeInTheDocument();

    expect(screen.getByRole('button').textContent).toBe(
      'Get a new meme image 🖼'
    );
  });
});
