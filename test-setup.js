import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, beforeAll } from 'vitest';

import { rest } from 'msw';
import { setupServer } from 'msw/node';

// Prepare data
const memes = {
  data: {
    memes: [
      {
        url: 'https://i.imgflip.com/1c1uej.jpg',
      },
    ],
  },
};

// Define handlers using MSW 1.x
export const restHandlers = [
  rest.get('https://api.imgflip.com/get_memes', (req, res, ctx) => {
    return res(ctx.json(memes));
  }),
];

// Set up server
const server = setupServer(...restHandlers);

// Establish requests interception layer before all tests.
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

// Clean up after all tests are done, preventing this
// interception layer from affecting irrelevant tests.
afterAll(() => server.close());

// Clean up handlers
afterEach(() => {
  server.resetHandlers();
  cleanup();
});
