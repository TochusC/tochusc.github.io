<script lang="ts">
  import type { NewsItem } from '$lib/data';
  import { Badge } from './ui/badge';
  export let news: NewsItem[];
</script>
<div class="news-list">
  {#each news as item}
    <article class={item.highlight
      ? 'news-highlight my-1.5 grid items-start gap-1 rounded-md border border-foreground/20 bg-muted/35 px-3 py-2.5 first:mt-0 last:mb-0 min-[480px]:grid-cols-[5.25rem_minmax(0,1fr)] min-[480px]:gap-3'
      : 'news-regular grid items-start gap-1 border-x border-transparent px-3 py-2.5 min-[480px]:grid-cols-[5.25rem_minmax(0,1fr)] min-[480px]:gap-3'}>
      <time datetime={item.date} class={item.highlight
        ? 'text-xs font-medium leading-5 tabular-nums text-foreground/80'
        : 'text-xs leading-5 tabular-nums text-muted-foreground'}>{item.date}</time>
      <div class="min-w-0">
        <div class="flex items-start justify-between gap-2">
          <h2 class="min-w-0 text-sm font-semibold leading-5">{#if item.titleLink}<a href={item.titleLink} target={item.titleLink.startsWith("/") ? undefined : "_blank"} rel="noreferrer" class="hover:underline underline-offset-4">{item.title}</a>{:else}{item.title}{/if}</h2>
          {#if item.badge}<Badge variant={item.highlight ? 'default' : 'outline'} class="shrink-0 px-2 py-0 text-[11px] leading-5">{item.badge}</Badge>{/if}
        </div>
        <p class="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">{#if item.descriptionLink}<a href={item.descriptionLink} target={item.descriptionLink.startsWith("/") ? undefined : "_blank"} rel="noreferrer" class="underline underline-offset-4">{item.description}</a>{:else}{item.description}{/if}</p>
      </div>
    </article>
  {/each}
</div>

<style>
  .news-regular + .news-regular {
    border-top: 1px solid hsl(var(--border));
  }
</style>
