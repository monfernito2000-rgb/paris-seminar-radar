<script lang="ts">
  import type { Talk } from './types';
  import { MONTHS, cellLabel, dayKey, longDate, parseDay, talks, talksByDay, windowMonths } from './data';
  import TalkRow from './TalkRow.svelte';

  let { todayKey, onopen }: { todayKey: string; onopen: (t: Talk) => void } = $props();

  const months = windowMonths();
  const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Start on the next day that has a talk, or the first talk if all are past.
  let selected = $state((talks.find((t) => t.date >= todayKey) ?? talks[0])?.date ?? dayKey(new Date()));
  let monthIndex = $state(Math.max(0, months.findIndex((m) => dayKey(m).slice(0, 7) === selected.slice(0, 7))));

  type Cell = { key: string; day: number; list: Talk[] } | null;

  const cells = $derived.by<Cell[]>(() => {
    const m = months[monthIndex];
    const offset = (new Date(m.getFullYear(), m.getMonth(), 1).getDay() + 6) % 7;
    const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    const out: Cell[] = Array.from({ length: offset }, () => null);
    for (let d = 1; d <= days; d++) {
      const key = dayKey(new Date(m.getFullYear(), m.getMonth(), d));
      out.push({ key, day: d, list: talksByDay[key] ?? [] });
    }
    while (out.length % 7) out.push(null);
    return out;
  });

  const month = $derived(months[monthIndex]);
  const dayTalks = $derived(talksByDay[selected] ?? []);

  function cellLabelText(c: NonNullable<Cell>) {
    const n = c.list.length;
    return `${c.day} ${MONTHS[month.getMonth()]}, ${n ? `${n} talk${n > 1 ? 's' : ''}` : 'no talks'}`;
  }
</script>

<div class="monthbar">
  <button class="nav" type="button" aria-label="Previous month" disabled={monthIndex === 0} onclick={() => monthIndex--}>‹</button>
  <h2>{MONTHS[month.getMonth()]} {month.getFullYear()}</h2>
  <button class="nav" type="button" aria-label="Next month" disabled={monthIndex === months.length - 1} onclick={() => monthIndex++}>›</button>
</div>

<div class="grid">
  {#each WEEKDAYS as w (w)}<div class="wd">{w}</div>{/each}
  {#each cells as c, i (c ? c.key : `pad-${i}`)}
    {#if c}
      <button
        type="button"
        class="day"
        class:today={c.key === todayKey}
        class:sel={c.key === selected}
        class:past={c.key < todayKey}
        aria-label={cellLabelText(c)}
        aria-pressed={c.key === selected}
        onclick={() => (selected = c.key)}
      >
        <span class="n">{c.day}</span>
        <span class="dots">
          {#each c.list.slice(0, 4) as t (t.id)}<span class="dot" style="--c: var(--{t.area})"></span>{/each}
          {#if c.list.length > 4}<span class="more">+{c.list.length - 4}</span>{/if}
        </span>
        <span class="tags">
          {#each c.list.slice(0, 3) as t (t.id)}<span class="tag" style="--c: var(--{t.area})">{t.start} {cellLabel(t)}</span>{/each}
          {#if c.list.length > 3}<span class="more">+{c.list.length - 3} more</span>{/if}
        </span>
      </button>
    {:else}
      <div class="day out" aria-hidden="true"></div>
    {/if}
  {/each}
</div>

<h2 class="dayhead">{longDate(parseDay(selected))}</h2>
{#if dayTalks.length}
  <ul class="talks">
    {#each dayTalks as t (t.id)}<TalkRow talk={t} {onopen} />{/each}
  </ul>
{:else}
  <p class="empty">No talks found for this day.</p>
{/if}

<style>
  .monthbar { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
  h2 { font: 600 24px/1.1 var(--serif); margin: 0; }
  .nav { width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--line); background: var(--bg); font-size: 22px; cursor: pointer; }
  .nav:disabled { opacity: 0.3; cursor: default; }
  .grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); border-top: 1px solid var(--line); border-left: 1px solid var(--line); }
  .wd { font-size: 13px; color: var(--soft); text-align: center; padding: 6px 0; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
  .day {
    min-height: 64px; padding: 5px; border: 0;
    border-right: 1px solid var(--line); border-bottom: 1px solid var(--line);
    background: var(--bg); text-align: left;
    display: flex; flex-direction: column; gap: 3px; cursor: pointer;
  }
  .day.out { background: var(--panel); cursor: default; }
  .n { font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; }
  .today .n { background: var(--ink); color: var(--bg); border-radius: 999px; padding: 0 6px; align-self: flex-start; }
  .sel { box-shadow: inset 0 0 0 2px var(--ink); }
  .past { opacity: 0.55; }
  .dots { display: flex; flex-wrap: wrap; gap: 3px; }
  .tags { display: none; }
  .tag { font-size: 12px; line-height: 1.25; color: var(--c); font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .more { font-size: 12px; color: var(--soft); }
  @media (min-width: 680px) {
    .day { min-height: 96px; }
    .dots { display: none; }
    .tags { display: flex; flex-direction: column; gap: 2px; }
  }
  .dayhead { font-size: 20px; line-height: 1.2; margin: 22px 0 4px; }
  .talks { margin: 0; padding: 0; }
</style>
