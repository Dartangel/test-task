import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface GithubUser {
  login: string;
  id: number;
  avatar_url: string;
  url: string;
}

export interface GithubUserDetails {
  login: string;
  id: number;
  avatar_url: string;
  name: string;
  bio: string;
  public_repos: number;
  html_url: string;
}

export const githubApi = createApi({
  reducerPath: 'githubApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.github.com/' }),
  endpoints: (builder) => ({
    searchUsers: builder.query<{ items: GithubUser[] }, string>({
      query: (search) => `search/users?q=${search}`,
    }),
    getUserDetails: builder.query<GithubUserDetails, string>({
      query: (login) => `users/${login}`,
    }),
  }),
});

export const { useSearchUsersQuery, useGetUserDetailsQuery } = githubApi;