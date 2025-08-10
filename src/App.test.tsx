import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';
import { Provider } from 'react-redux';
import { store } from './store/store';

test('renders search input', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );
  const input = screen.getByPlaceholderText(/поиск пользователя github/i);
  expect(input).toBeInTheDocument();
});
