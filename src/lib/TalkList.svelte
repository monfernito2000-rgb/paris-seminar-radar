<script lang="ts">
  import type { Talk } from './types';
  import { data, dayKey, longDate, parseDay, shortDate, talks, weekStart } from './data';
  import TalkRow from './TalkRow.svelte';

  let { todayKey, onopen }: { todayKey: string; onopen: (t: Talk) => void } = $props();

  type Day = { key: string; talks: Talk[] };
  type Week = { key: string; label: string; days: Day[] };

  const weeks = $derived.by<Week[]>(() => {
    const out: Week[] = [];
    for (const t of talks) {
      if (t.date < todayKey) continue;
      const mon = weekStart(parseDay(t.date));
      const wk = dayKey(mon);
      let w = out[out.length - 1];
      if (!w || w.key !== wk) out.push((w = { key: wk, label: `Week of ${shortDate(mon)}`, days: [] }));
      let d = w.days[w.days.length - 1];
      if (!d || d.key !== t.date) w.days.push((d = { key: t.date, talks: [] }));
      d.talks.push(t);
    }
    return out;
  });
</script>

{#each weeks as w (w.key)}
  <section>
    <h2>{w.label}</h2>
    {#each w.days as d (d.key)}
      <h3>{longDate(parseDay(d.key))}</h3>
      <ul>
        {#each d.talks as t (t.id)}<TalkRow talk={t} {onopen} />{/each}
      </ul>
    {/each}
  </section>
{:else}
  <p class="empty">No upcoming talks in this update. Ask for a refresh in the project.</p>
{/each}

<details>
  <summary>Sources checked for this update</summary>
  <ul class="sources">
    {#each data.sources as s (s.url)}
      <li><a href={s.url} target="_blank" rel="noopener">{s.name}</a><br /><span>{s.note}</span></li>
    {/each}
  </ul>
</details>

<style>
  section:first-child h2 { margin-top: 4px; }
  h2 { font: 600 22px/1.2 var(--serif); margin: 28px 0 0; padding-bottom: 6px; border-bottom: 2px solid var(--ink); }
  h3 { font-size: 14px; font-weight: 600; margin: 14px 0 0; color: var(--soft); }
  ul { margin: 0; padding: 0; }
  details { margin-top: 36px; border-top: 1px solid var(--line); padding-top: 12px; }
  summary { cursor: pointer; font-weight: 600; min-height: 44px; display: flex; align-items: center; }
  .sources li { list-style: none; margin: 10px 0; font-size: 14px; }
  .sources a { color: var(--ink); }
  .sources span { color: var(--soft); }
</style>
