<script lang="ts">
  import type { Talk } from './types';
  import { data, isTba, placeLine } from './data';

  let { talk, onopen }: { talk: Talk; onopen: (t: Talk) => void } = $props();
  const area = $derived(data.areas[talk.area]);
</script>

<li>
  <button type="button" style="--c: var(--{talk.area})" onclick={() => onopen(talk)}>
    <span class="time">{talk.start}</span>
    <span class="body">
      <span class="area-label"><span class="dot"></span>{area.label}{talk.type === 'conference' ? ', special session' : ''}</span>
      <span class="ttl" class:tba={isTba(talk)}>{talk.title}</span>
      <span class="meta"><b>{talk.speaker}</b>{talk.affiliation ? ` (${talk.affiliation})` : ''}</span>
      <span class="meta">{talk.series}</span>
      <span class="meta">{placeLine(talk)}</span>
    </span>
  </button>
</li>

<style>
  li { border-bottom: 1px solid var(--line); list-style: none; }
  button {
    all: unset;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: 4.2em minmax(0, 1fr);
    gap: 4px 14px;
    width: 100%;
    padding: 14px 4px;
    cursor: pointer;
  }
  button:hover { background: var(--panel); }
  button:focus-visible { outline: 3px solid var(--focus); }
  .time { font: 600 19px/1.2 var(--serif); font-variant-numeric: tabular-nums; white-space: nowrap; }
  .body { display: flex; flex-direction: column; }
  .ttl { font: 500 17px/1.3 var(--serif); margin: 2px 0; }
  .ttl.tba { color: var(--soft); font-style: italic; }
  .meta { font-size: 14px; color: var(--soft); }
  .meta b { color: var(--ink); font-weight: 600; }
</style>
