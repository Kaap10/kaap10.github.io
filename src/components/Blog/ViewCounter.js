import React, { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { getSupabase } from '@site/src/components/Tracker/services/supabaseClient';
import styles from './ViewCounter.module.css';

function withTimeout(promise, ms = 4000) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('ViewCounter timeout')), ms)),
  ]);
}

export default function ViewCounter({ slug, increment = true }) {
  const [views, setViews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug || typeof window === 'undefined') {
      setLoading(false);
      return;
    }

    let isMounted = true;
    const sessionKey = `viewed_${slug}`;
    const alreadyViewed = sessionStorage.getItem(sessionKey);

    async function fetchCurrentViews(supabase) {
      try {
        const { data, error } = await withTimeout(
          supabase
            .from('page_views')
            .select('views')
            .eq('slug', slug)
            .maybeSingle()
        );

        if (!error && data && isMounted) {
          setViews(data.views);
        }
      } catch (_) {
        // ignore network/timeout errors
      }
    }

    async function handleViews() {
      const supabase = getSupabase();
      if (!supabase) {
        if (isMounted) setLoading(false);
        return;
      }

      try {
        if (increment && !alreadyViewed) {
          const { data, error } = await withTimeout(
            supabase.rpc('increment_page_view', {
              page_slug: slug,
            })
          );
          if (!error && data !== null && data !== undefined) {
            sessionStorage.setItem(sessionKey, '1');
            if (isMounted) setViews(data);
          } else {
            await fetchCurrentViews(supabase);
          }
        } else {
          await fetchCurrentViews(supabase);
        }
      } catch (err) {
        console.warn('ViewCounter error:', err);
        await fetchCurrentViews(supabase);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    handleViews();

    return () => {
      isMounted = false;
    };
  }, [slug, increment]);

  if (loading) {
    return (
      <span className={styles.counterWrap}>
        <Eye size={13} className={styles.icon} />
        <span className={styles.skeleton}>...</span>
      </span>
    );
  }

  if (views === null) return null;

  return (
    <span className={styles.counterWrap} title={`${views.toLocaleString()} total page views`}>
      <Eye size={13} className={styles.icon} />
      <span>{views.toLocaleString()} {views === 1 ? 'view' : 'views'}</span>
    </span>
  );
}
