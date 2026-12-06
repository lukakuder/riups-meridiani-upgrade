import { useEffect, useState } from 'react';
import { CardsModal, FloatingPanel } from '@meridiani/components';
import type { AuthUser } from '@/api/types';
import { followUser, getFollowing, searchUsers, unfollowUser, type FollowedUser, type FoundUser } from '@/api/apiUserService';
import { gameText } from './gameText';
import styles from './FollowingPanel.module.css';
import pageStyles from './page.module.css';

function FollowingPanel({ user }: { user: AuthUser | null }) {
  const [following, setFollowing] = useState<FollowedUser[]>([]);
  const [results, setResults] = useState<FoundUser[]>([]);
  const [query, setQuery] = useState('');
  const [openedUser, setOpenedUser] = useState<FollowedUser | null>(null);

  // komu že sledi
  useEffect(() => {
    if (user) void getFollowing().then(setFollowing);
  }, [user]);

  const searchText = query.trim();
  const isSearching = searchText !== '';

  useEffect(() => {
    if (!isSearching) return;
    const timeout = setTimeout(() => void searchUsers(searchText).then(setResults), 300);
    return () => clearTimeout(timeout);
  }, [isSearching, searchText]);

  if (!user) return null;

  const toggleFollow = async (target: FoundUser) => {
    await (target.isFollowing ? unfollowUser(target.id) : followUser(target.id));
    setResults(await searchUsers(query));
    setFollowing(await getFollowing());
  };

  const unfollow = async (followed: FollowedUser) => {
    await unfollowUser(followed.id);
    setFollowing(await getFollowing());
  };

  return (
    <>
      <FloatingPanel position="top-right" mobilePosition="bottom-right" size="wide">
        <section className={styles.panel}>
          <div className={styles.block}>
            <h3 className={styles.blockTitle}>{gameText.following.searchTitle}</h3>
            <input
              type="search"
              className={styles.search}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={gameText.following.searchPlaceholder}
            />

            {isSearching && (
              <>
                <p className={styles.label}>{gameText.following.resultsTitle}</p>
                {results.length === 0 && <p className={styles.muted}>{gameText.following.noResults}</p>}
                {results.map((found) => (
                  <div key={found.id} className={styles.row}>
                    <span>{found.username} <small>{gameText.following.followers(found.followers)}</small></span>
                    <button type="button" className={styles.followButton} onClick={() => void toggleFollow(found)}>
                      {found.isFollowing ? gameText.following.unfollow : gameText.following.follow}
                    </button>
                  </div>
                ))}
              </>
            )}
          </div>

          {!isSearching && (
            <div className={styles.block}>
              <h3 className={styles.blockTitle}>{gameText.following.title}</h3>
              {following.length === 0 && <p className={styles.muted}>{gameText.following.empty}</p>}
              {following.map((followed) => (
                <div key={followed.id} className={styles.row}>
                  <button type="button" className={styles.person} onClick={() => setOpenedUser(followed)}>
                    {followed.username} <small>{gameText.following.followers(followed.followers)}</small>
                  </button>
                  <button type="button" className={styles.unfollowButton} onClick={() => void unfollow(followed)}>
                    {gameText.following.unfollow}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </FloatingPanel>

      <CardsModal
        isOpen={openedUser !== null}
        className={pageStyles.profilePageModal}
        overlayClassName={pageStyles.profilePageOverlay}
        title={openedUser ? gameText.following.quizzesTitle(openedUser.username) : ''}
        backButton={{ onClick: () => setOpenedUser(null), label: gameText.following.backLabel }}
      />
    </>
  );
}

export default FollowingPanel;