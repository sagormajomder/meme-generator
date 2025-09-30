import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import App from './App';

describe('App', () => {
  test('Update the top text box', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<App />);
    const topTextBox = screen.getAllByRole('textbox')[0];
    // Act
    await user.clear(topTextBox); // clear() return promise
    await user.type(topTextBox, 'A coder does not simply');
    //Assert
    expect(screen.getByText('A coder does not simply')).toBeInTheDocument();
  });

  test('Update the bottom text box', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<App />);
    const bottomTextBox = screen.getAllByRole('textbox')[1];
    // Act
    await user.clear(bottomTextBox);
    await user.type(bottomTextBox, 'Code without coffee');
    // Assert
    expect(screen.getByText('Code without coffee')).toBeInTheDocument();
  });

  test('clicking the button displays new image', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<App />);
    const btn = screen.getByRole('button');
    // Act
    await user.click(btn);
    // Assert
    const images = screen.getAllByRole('img');
    expect(images[1].src).toBe('https://i.imgflip.com/1c1uej.jpg');
  });
});
