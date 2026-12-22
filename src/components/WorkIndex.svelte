<script lang="ts">
  import { language } from '$lib/stores';
  import WorkRow from './WorkRow.svelte';
  import { projects } from '$lib/projects';
  import { listedResearch, projectDetails } from '$lib/portfolio';
  import { Badge } from './ui/badge';
  import PublicationEntry from './PublicationEntry.svelte';
  export let kind: 'research' | 'projects';
  const numberClass = 'shrink-0 border-l pl-3 font-mono text-lg font-medium leading-6 tabular-nums text-muted-foreground';
  $: zh = $language === 'zh';
  $: details = kind === 'research' ? listedResearch : projectDetails;
</script>
<main id="main" class="mx-auto max-w-6xl py-10 sm:py-14">
  <header class="mb-9 border-b pb-7"><p lang="en" class="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Selected work</p><div class="flex flex-wrap items-center gap-4"><h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">{kind === 'research' ? (zh ? '学术研究' : 'Research') : (zh ? '开源项目' : 'Projects')}</h1><span lang="en" class="inline-flex items-center gap-2.5 rounded-full border bg-muted/40 px-3.5 py-1.5 text-xs font-medium"><span class="text-base font-semibold tabular-nums">{details.length}</span><span class="text-muted-foreground">{kind === 'research' ? 'Research works' : 'Projects'}</span></span></div><p class="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">{kind === 'research' ? (zh ? '论文、研究问题与方法。' : 'Papers, research questions, and methods.') : (zh ? '从智能教学到编译器与系统内核，记录项目的设计、实现和真实界面。' : 'From teaching assistants to compilers and kernels: the design, implementation, and interfaces behind each project.')}</p></header>
  <div class={kind === 'research' ? 'space-y-4' : 'space-y-5'}>
    {#each details as detail, index}
      {@const publication = detail.metadata}
      {@const project = projects.find(p => p.repo === detail.repo)}
      {@const number = String(index + 1).padStart(2, '0')}
      {@const label = `${zh ? '条目' : 'Item'} ${index + 1}`}
      <article class="overflow-hidden rounded-xl border bg-card">
        <WorkRow {detail} expanded>
          <div class="flex min-w-0 flex-col justify-center {kind === 'projects' ? 'p-5 sm:p-6 lg:p-7' : ''}">
            {#if kind === 'research' && publication}
              <PublicationEntry paper={publication} expanded>
                <span slot="number" class={numberClass} aria-label={label}>{number}</span>
              </PublicationEntry>
            {:else if project}
              {@const href = `https://github.com/TochusC/${project.repo}`}
              <div class="mb-4 flex items-start justify-between gap-4">
                <div lang="en" class="flex flex-wrap gap-1.5">
                  {#each detail.stack?.slice(0,3) ?? [] as tech}<Badge variant="outline">{tech}</Badge>{/each}
                </div>
                <span class={numberClass} aria-label={label}>{number}</span>
              </div>
              <div class="leading-7">
                <h2 class="inline text-lg font-semibold tracking-tight sm:text-xl"><a {href} target="_blank" rel="noreferrer" class="hover:underline underline-offset-4">{project.name}</a></h2><a
                  {href} target="_blank" rel="noreferrer" lang="en" aria-label={`GitHub: ${project.name}`}
                  class="ml-2 inline-block whitespace-nowrap text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >[GitHub]</a>
              </div>
            {/if}
            <p class="text-sm text-muted-foreground {kind === 'research' ? 'mt-2.5 leading-6' : 'mt-3 leading-7'}">{detail.summary[$language]}</p>
          </div>
        </WorkRow>
      </article>
    {/each}
  </div>
</main>
