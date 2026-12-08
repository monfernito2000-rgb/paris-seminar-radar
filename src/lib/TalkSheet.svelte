<script lang="ts">
  import type { Talk } from './types';
  import { data, longDate, parseDay } from './data';

  let { talk, onclose }: { talk: Talk | null; onclose: () => void } = $props();

  let dialog: HTMLDialogElement;

  $effect(() => {
    if (talk && !dialog.open) dialog.showModal();
    if (!talk && dialog.open) dialog.close();
  });

  const place = $derived(talk ? data.places[talk.place] : undefined);
  const when = $derived.by(() => {
    if (!talk) return '';
    const d = parseDay(talk.date);
    return `${longDate(d)} ${d.getFullYear()}, ${talk.start}${talk.end ? `–${talk.end}` : ''} (Paris time)`;
  });
  const mapUrl = $derived(place ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.address)}` : '');

  function backdrop(e: MouseEvent) {
    if (e.target === dialog) onclose();
  }
</script>

<dialog bind:this={dialog} onclose={onclose} onclick={backdrop} aria-labelledby="sheet-title" style="--c: var(--{talk?.area ?? 'geometry'})">
  {#if talk}
    <div class="card">
      <div class="top">
        <div class="chips">
          {#each talk.tags as tag (tag)}
            <span class="area-label" style="--c: var(--{tag})"><span class="dot"></span>{data.areas[tag].label}</span>
          {/each}
        </div>
        <button class="close" type="button" aria-label="Close" onclick={onclose}>×</button>
      </div>
      <h2 id="sheet-title">{talk.title}</h2>
      <p class="who"><b>{talk.speaker}</b>{talk.affiliation ? `, ${talk.affiliation}` : ''}</p>
      <dl>
        <dt>When</dt><dd>{when}</dd>
        <dt>Series</dt><dd>{talk.series}</dd>
        <dt>Where</dt>
        <dd>
          {#if place}{place.name}<br />{/if}
          {#if talk.room}{talk.room}<br />{/if}
          {#if place}{place.address}{/if}
        </dd>
      </dl>
      {#if talk.abstract}
        <p class="abs">{talk.abstract}</p>
      {:else}
        <p class="abs empty">No abstract posted yet.</p>
      {/if}
      <div class="links">
        <a class="primary" href={talk.url} target="_blank" rel="noopener">Seminar page</a>
        {#if mapUrl}<a href={mapUrl} target="_blank" rel="noopener">Map</a>{/if}
      </div>
    </div>
  {/if}
</dialog>

<style>
  dialog {
    border: 0; padding: 0; margin: auto auto 0; width: 100%; max-width: 640px; max-height: 88vh;
    background: var(--bg); color: var(--ink);
    border-radius: 18px 18px 0 0; border-top: 6px solid var(--c);
  }
  dialog::backdrop { background: rgb(0 0 0 / 0.45); }
  @media (min-width: 700px) { dialog { margin: auto; border-radius: 18px; } }
  @media (prefers-reduced-motion: no-preference) {
    dialog[open] { animation: up 0.22s ease-out; }
    @keyframes up { from { transform: translateY(24px); opacity: 0; } to { transform: none; opacity: 1; } }
  }
  .card { padding: 22px 20px calc(24px + env(safe-area-inset-bottom, 0px)); }
  .top { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
  .chips { display: flex; flex-wrap: wrap; gap: 10px; }
  h2 { font: 600 clamp(22px, 4vw, 28px)/1.15 var(--serif); letter-spacing: -0.01em; margin: 8px 0 6px; }
  .who { font-size: 17px; margin: 0 0 14px; }
  dl { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 8px 14px; margin: 0 0 16px; font-size: 15px; }
  dt { color: var(--soft); }
  dd { margin: 0; }
  .abs { font-size: 16px; line-height: 1.6; margin: 0 0 16px; }
  .links { display: flex; flex-wrap: wrap; gap: 10px; }
  .links a, .close {
    display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px;
    border-radius: 999px; border: 1px solid var(--line); color: var(--ink); background: var(--bg);
    text-decoration: none; font-weight: 600; font-size: 15px; cursor: pointer;
  }
  .links a.primary { background: var(--ink); color: var(--bg); border-color: var(--ink); }
  .close { width: 44px; padding: 0; justify-content: center; font-size: 22px; }
</style>
