<script lang="ts">
  import type { Award } from '$lib/data';
  import { language } from '$lib/stores';
  import { Badge } from './ui/badge';
  export let awards: Award[];
  $: zh = $language === 'zh';
  $: featured = awards.filter(a => a.featured);
  $: others = awards.filter(a => !a.featured);
</script>
{#if featured.length}
  <div class="grid gap-2.5 min-[480px]:grid-cols-2">
    {#each featured as award}
      <article class="flex min-w-0 flex-col rounded-md border border-foreground/20 bg-card px-3.5 py-2.5 shadow-sm">
        <div class="flex items-start justify-between gap-2">
          <Badge variant="default" class="min-w-0">{award.rank}</Badge>
          <time class="shrink-0 pt-0.5 text-xs tabular-nums text-muted-foreground" datetime={award.date}>{award.date}</time>
        </div>
        <h2 class="mt-1.5 text-sm font-semibold leading-5">{#if award.projectLink}<a href={award.projectLink} target="_blank" rel="noreferrer" class="hover:underline underline-offset-4">{award.name}</a>{:else}{award.name}{/if}</h2>
        <p class="mt-0.5 text-xs leading-5 text-muted-foreground">{#if award.competitionLink}<a href={award.competitionLink} target="_blank" rel="noreferrer" class="hover:underline underline-offset-4">{award.competition}</a>{:else}{award.competition}{/if}</p>
      </article>
    {/each}
  </div>
{/if}
{#if others.length}
  {#if featured.length}
    <div class="mb-2 mt-4 flex items-center gap-2.5">
      <span class="text-xs font-medium text-muted-foreground">{zh ? '更多奖项与奖学金' : 'Other awards & scholarships'}</span>
      <span class="h-px flex-1 bg-border" aria-hidden="true"></span>
    </div>
  {/if}
  <div class="grid gap-2 min-[480px]:grid-cols-2">
    {#each others as award}
      <article class="flex min-w-0 flex-col rounded-md bg-muted/45 px-3 py-2.5">
        <div class="flex items-start justify-between gap-2">
          <Badge variant={award.tier === 'national' ? 'secondary' : 'outline'} class="min-w-0">{award.rank}</Badge>
          <time class="shrink-0 pt-0.5 text-xs tabular-nums text-muted-foreground" datetime={award.date}>{award.date}</time>
        </div>
        <h2 class="mt-1.5 text-sm font-semibold leading-5">{#if award.projectLink}<a href={award.projectLink} target="_blank" rel="noreferrer" class="hover:underline underline-offset-4">{award.name}</a>{:else}{award.name}{/if}</h2>
        <p class="mt-0.5 text-xs leading-5 text-muted-foreground">{#if award.competitionLink}<a href={award.competitionLink} target="_blank" rel="noreferrer" class="hover:underline underline-offset-4">{award.competition}</a>{:else}{award.competition}{/if}</p>
      </article>
    {/each}
  </div>
{/if}
