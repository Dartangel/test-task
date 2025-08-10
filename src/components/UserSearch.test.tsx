import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../store/store';
import { UserSearch } from './UserSearch';

describe('UserSearch', () => {
  it('renders input and allows typing', () => {
    render(
      <Provider store={store}>
        <UserSearch onSelectUser={() => {}} />
      </Provider>
    );
    const input = screen.getByPlaceholderText(/поиск пользователя github/i);
    expect(input).toBeInTheDocument();
    fireEvent.change(input, { target: { value: 'octocat' } });
    expect((input as HTMLInputElement).value).toBe('octocat');
  });
});

