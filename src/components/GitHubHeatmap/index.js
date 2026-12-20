import React, { useEffect, useMemo, useState } from 'react';
import styles from './styles.module.css';
import ContainerTextFlip from '../ContainerTextFlip';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function GitHubHeatmap({ username = 'Kaap10', months = 4 }) {
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed to fetch'))))
      .then((data) => {
        if (!active || !Array.isArray(data?.contributions)) return;
        setContributions(data.contributions);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [username]);

  const { weeks, monthLabels, totalCount } = useMemo(() => {
    if (!contributions.length) {
      return { weeks: [], monthLabels: [], totalCount: 0 };
    }

    const now = new Date();
    const cutoff = new Date(now);
    cutoff.setMonth(cutoff.getMonth() - months);
    // Align cutoff to Sunday so the first column starts cleanly
    cutoff.setDate(cutoff.getDate() - cutoff.getDay());
    const cutoffStr = cutoff.toISOString().slice(0, 10);

    const recent = contributions.filter((d) => d.date >= cutoffStr);
    const total = recent.reduce((sum, d) => sum + (d.count || 0), 0);

    // Pad remaining days up to Dec 31 of the current year
    const endOfYearStr = `${now.getFullYear()}-12-31`;
    const lastDateStr = recent.length ? recent[recent.length - 1].date : cutoffStr;
    if (lastDateStr < endOfYearStr) {
      const cursor = new Date(lastDateStr + 'T00:00:00');
      const endDate = new Date(endOfYearStr + 'T00:00:00');
      cursor.setDate(cursor.getDate() + 1);
      while (cursor <= endDate) {
        recent.push({
          date: cursor.toISOString().slice(0, 10),
          count: 0,
          level: 0,
        });
        cursor.setDate(cursor.getDate() + 1);
      }
    }

    const groupedWeeks = [];
    for (let i = 0; i < recent.length; i += 7) {
      groupedWeeks.push(recent.slice(i, i + 7));
    }

    const labels = [];
    let lastMonth = -1;
    groupedWeeks.forEach((week, idx) => {
      const firstDay = week[0];
      if (!firstDay) return;
      const m = new Date(firstDay.date + 'T00:00:00').getMonth();
      if (m !== lastMonth) {
        labels.push({ label: MONTH_NAMES[m], weekIndex: idx });
        lastMonth = m;
      }
    });

    return { weeks: groupedWeeks, monthLabels: labels, totalCount: total };
  }, [contributions, months]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerRow}>
        <h3 style={{ margin: 0 }}>
          <ContainerTextFlip text="GitHub Contributions" />
        </h3>
        <span className={styles.subtitle}>
          {loading ? 'Loading...' : `${totalCount} contributions in the last ${months} months`}
        </span>
      </div>

      <div className={styles.graphCard}>
        <div className={styles.graphInner}>
          <div className={styles.monthsRow}>
            {monthLabels.map((m) => (
              <span
                key={`${m.label}-${m.weekIndex}`}
                className={styles.monthLabel}
                style={{ left: `${m.weekIndex * 15}px` }}
              >
                {m.label}
              </span>
            ))}
          </div>

          <div className={styles.gridRow}>
            <div className={styles.daysCol} aria-hidden="true">
              <span />
              <span>Mon</span>
              <span />
              <span>Wed</span>
              <span />
              <span>Fri</span>
              <span />
            </div>

            <div className={styles.weeksGrid}>
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className={styles.weekCol}>
                  {week.map((day) => (
                    <div
                      key={day.date}
                      className={`${styles.cell} ${styles[`level${day.level || 0}`]}`}
                      title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.footerRow}>
            <span>@{username} · Live from GitHub</span>
            <div className={styles.legend}>
              <span>Less</span>
              <span className={`${styles.cell} ${styles.level0}`} />
              <span className={`${styles.cell} ${styles.level1}`} />
              <span className={`${styles.cell} ${styles.level2}`} />
              <span className={`${styles.cell} ${styles.level3}`} />
              <span className={`${styles.cell} ${styles.level4}`} />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
