import { requestJson } from './api';

export type FollowedUser = { id: string; username: string; followers: number };
export type FoundUser = FollowedUser & { isFollowing: boolean };

export const getFollowing = async () => (await requestJson('/users/following')) as FollowedUser[];

export const searchUsers = async (query: string) => (await requestJson(`/users/search?q=${encodeURIComponent(query)}`)) as FoundUser[];

export const followUser = (id: string) => requestJson(`/users/${id}/follow`, { method: 'POST' });

export const unfollowUser = (id: string) => requestJson(`/users/${id}/follow`, { method: 'DELETE' });