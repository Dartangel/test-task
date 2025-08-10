import React, { useState, useCallback, FC, memo, useEffect, ChangeEvent } from 'react';
import { useSearchUsersQuery } from '../store/githubApi';
import styles from '../styles/UserSearch.module.scss';

const DEBOUNCE_DELAY = 500;

export const UserSearch: FC<{ onSelectUser: (login: string) => void }> = memo(({ onSelectUser }) => {
  const [search, setSearch] = useState('');
  const [debounced, setDebounced] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => setDebounced(search), DEBOUNCE_DELAY);
    return () => clearTimeout(handler);
  }, [search]);

  const { data, isLoading, error } = useSearchUsersQuery(debounced, {
    skip: debounced.length === 0,
  });

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  }, []);

  return (
    <div className={styles.searchWrapper}>
      <input
        className={styles.input}
        type="text"
        placeholder="Поиск пользователя GitHub..."
        value={search}
        onChange={handleChange} />
      {isLoading && <div className={styles.loader}>Загрузка...</div>}
      {error && <div className={styles.error}>Ошибка при загрузке</div>}
      {data && (
        <ul className={styles.userList}>
          {data.items.map((user) => (
            <li key={user.id} className={styles.userItem} onClick={() => onSelectUser(user.login)}            >
              <img src={user.avatar_url} alt={user.login} className={styles.avatar} />
              <span>{user.login}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});

