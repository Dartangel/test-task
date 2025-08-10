import React, { FC, memo } from 'react';
import { useGetUserDetailsQuery } from '../store/githubApi';
import styles from '../styles/UserDetail.module.scss';

interface UserDetailProps {
  login: string;
  onClose: () => void;
}

export const UserDetail: FC<UserDetailProps> = memo(({ login, onClose }) => {
  const { data, isLoading, error } = useGetUserDetailsQuery(login, { skip: !login });

  if (!login) return null;

  return (
    <div className={styles.detailWrapper}>
      <button className={styles.closeBtn} onClick={onClose}>&times;</button>
      {isLoading && <div className={styles.loader}>Загрузка...</div>}
      {error && <div className={styles.error}>Ошибка при загрузке</div>}
      {data && (
        <div className={styles.info}>
          <img src={data.avatar_url} alt={data.login} className={styles.avatar} />
          <h2>{data.name || data.login}</h2>
          <p className={styles.bio}>{data.bio}</p>
          <div className={styles.stats}>Публичных репозиториев: <b>{data.public_repos}</b></div>
          <a href={data.html_url} target="_blank" rel="noopener noreferrer" className={styles.link}>
            Перейти в профиль
          </a>
        </div>
      )}
    </div>
  );
});

