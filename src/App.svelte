<script lang="ts">
  import type { AreaKey, Talk } from './lib/types';
  import { data, dayKey, parseDay, shortDate, talks } from './lib/data';
  import Calendar from './lib/Calendar.svelte';
  import TalkList from './lib/TalkList.svelte';
  import TalkSheet from './lib/TalkSheet.svelte';

  type View = 'calendar' | 'list';
  const viewFromHash = (): View => (location.hash === '#list' ? 'list' : 'calendar');

  let view = $state<View>(viewFromHash());
  let open = $state<Talk | null>(null);

  // Recompute "today" when the app comes back to the foreground, since an
  // installed app can stay open for days.
  let todayKey = $state(dayKey(new Date()));
  function refreshToday() {
    todayKey = dayKey(new Date());
  }

  function setView(v: View) {
    view = v;
    history.replaceState(null, '', `#${v}`);
  }

  const from = parseDay(data.window.from);
  const to = parseDay(data.window.to);
  const updated = parseDay(data.updated);
  const areaKeys = Object.keys(data.areas) as AreaKey[];
  const counts = Object.fromEntries(areaKeys.map((k) => [k, talks.filter((t) => t.area === k).length]));
</script>

<svelte:window onhashchange={() => (view = viewFromHash())} onfocus={refreshToday} />
<svelte:document onvisibilitychange={refreshToday} />

<div class="wrap">
  <header>
    <h1>Paris seminar radar</h1>
    <p class="lede">
      {talks.length} talks in geometry, moduli spaces and dynamics across greater Paris, {shortDate(from)} to {shortDate(to)}.
      Updated {shortDate(updated)} {updated.getFullYear()}. Times are Paris time.
    </p>
    <ul class="legend">
      {#each areaKeys as k (k)}
        <li style="--c: var(--{k})"><span class="dot"></span>{data.areas[k].label} ({counts[k]})</li>
      {/each}
    </ul>
  </header>

  <nav class="tabs" aria-label="Views">
    <button type="button" aria-pressed={view === 'calendar'} onclick={() => setView('calendar')}>Calendar</button>
    <button type="button" aria-pressed={view === 'list'} onclick={() => setView('list')}>List</button>
  </nav>

  <main>
    {#if view === 'calendar'}
      <Calendar {todayKey} onopen={(t) => (open = t)} />
    {:else}
      <TalkList {todayKey} onopen={(t) => (open = t)} />
    {/if}
  </main>
</div>

<TalkSheet talk={open} onclose={() => (open = null)} />

<style>
  .wrap {
    max-width: 1000px;
    margin: 0 auto;
    padding: env(safe-area-inset-top, 0px) max(16px, env(safe-area-inset-right, 0px)) 48px max(16px, env(safe-area-inset-left, 0px));
  }
  header { padding-top: 28px; }
  h1 { font: 600 clamp(32px, 6vw, 46px)/1.05 var(--serif); letter-spacing: -0.02em; margin: 0 0 8px; }
  .lede { color: var(--soft); margin: 0 0 14px; max-width: 62ch; }
  .legend { display: flex; flex-wrap: wrap; gap: 8px 16px; margin: 0 0 6px; padding: 0; list-style: none; font-size: 14px; }
  .legend li { display: flex; align-items: center; gap: 7px; }
  .tabs {
    position: sticky; top: 0; z-index: 5; background: var(--bg);
    display: flex; gap: 6px; padding: 12px 0; border-bottom: 1px solid var(--line); margin-bottom: 16px;
  }
  .tabs button {
    flex: 1; max-width: 180px; min-height: 44px; border: 1px solid var(--line); background: var(--bg);
    border-radius: 999px; font-weight: 600; font-size: 15px; cursor: pointer;
  }
  .tabs button[aria-pressed='true'] { background: var(--ink); color: var(--bg); border-color: var(--ink); }
</style>
