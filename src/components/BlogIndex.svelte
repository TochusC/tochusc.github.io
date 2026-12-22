<script lang="ts">
  import type { CollectionEntry } from 'astro:content';
  import { language } from '$lib/stores';
  import { ArrowUpRight } from 'lucide-svelte';

  type Post = Omit<CollectionEntry<'blog'>['data'], 'date'> & { date: string; href: string };
  export let posts: Post[];

  const tagNames: Record<string, string> = {
    Philosophy: '哲学', Life: '生活', AI: '人工智能', Programming: '编程', Notes: '笔记',
  };

  let selected: string | null = null;
  $: zh = $language === 'zh';
  $: topics = [...new Set(posts.flatMap(post => post.tags))].sort();
  $: visible = posts.filter(post => selected === null || post.tags.includes(selected));

  function dateLabel(iso: string, chinese: boolean) {
    const [year, month, day] = iso.split('-');
    if (chinese) return `${year} 年 ${+month} 月 ${+day} 日`;
    return new Date(iso).toLocaleDateString('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
    });
  }

  // Give the subtitle a natural line break without changing the text of the link.
  function titleParts(title: string) {
    const parts = title.match(/^(.+?(?:：|:(?=\s)))(\s*)(.+)$/u);
    return parts ? parts.slice(1) : [title];
  }

  // Omit repeated author, host and title information in the printed citation.
  function sourceLabel(post: Post) {
    const host = post.externalUrl && new URL(post.externalUrl).hostname.replace(/^www\./, '');
    const parts = post.source?.split(' · ') ?? [];
    return parts.filter(part => part !== post.author && !post.titleEn?.startsWith(part + ':')
      && (parts.length === 1 || part !== host)).join(' · ');
  }
</script>

<main id="main" class:chinese={zh}>
  <h1 class="sr-only">{zh ? '博客' : 'Blog'}</h1>

  {#if posts.length}
    <div class="index-bar">
      <div role="group" class="topics" aria-label={zh ? '按主题筛选' : 'Filter by topic'}>
        <button type="button" aria-pressed={selected === null} on:click={() => selected = null}>
          {zh ? '全部' : 'All'}
        </button>
        {#each topics as topic}
          <button type="button" aria-pressed={selected === topic} on:click={() => selected = topic}>
            {zh ? tagNames[topic] ?? topic : topic}
          </button>
        {/each}
      </div>
      <p class="count" role="status" aria-live="polite">
        {zh ? `共 ${visible.length} 篇` : `${visible.length} ${visible.length === 1 ? 'entry' : 'entries'}`}
      </p>
    </div>

    <section id="entries" aria-label={zh ? '文章列表' : 'Posts'}>
      {#each visible as post}
        {@const source = sourceLabel(post)}
        {@const external = !!post.externalUrl}
        {@const [heading, space, subtitle] = titleParts(!zh && post.titleEn ? post.titleEn : post.title)}
        <article>
          <div class="margin">
            <time datetime={post.date}>{dateLabel(post.date, zh)}</time>
            <span>{external ? (zh ? '阅读分享' : 'Reading') : (zh ? '随笔' : 'Essay')}</span>
          </div>
          <div class="annotation">
            <h2 lang={!zh && post.titleEn ? 'en' : post.lang}>
              <a href={post.href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
                <span class="title"><span>{heading}</span>{#if subtitle}{space}<span>{subtitle}</span>{/if}</span>
                {#if external}
                  <ArrowUpRight aria-hidden="true" size={20} strokeWidth={1.5} />
                  <span class="sr-only">{zh ? '（在新标签页打开原文）' : ' (opens original in a new tab)'}</span>
                {/if}
              </a>
            </h2>
            {#if post.author || source}
              <p class="citation">
                {#if post.author}<span>{post.author}</span>{/if}
                {#if post.author && source}<span aria-hidden="true"> · </span>{/if}
                {#if source}<cite>{source}</cite>{/if}
              </p>
            {/if}
            <p class="note" lang={!zh && post.descriptionEn ? 'en' : post.lang}>
              {!zh && post.descriptionEn ? post.descriptionEn : post.description}
            </p>
            {#if post.tags.length}
              <p class="subjects">{post.tags.map(topic => zh ? tagNames[topic] ?? topic : topic).join(' · ')}</p>
            {/if}
          </div>
        </article>
      {/each}
    </section>
  {:else}
    <p class="empty">{zh ? '暂无公开文章。' : 'No entries published yet.'}</p>
  {/if}

  <footer class="endnotes">
    <a href="/">← {zh ? '返回主页' : 'Back to profile'}</a>
    <a href="#top">{zh ? '返回顶部' : 'Back to top'} ↑</a>
  </footer>
</main>

<style>
  main { padding-top: clamp(1.25rem, 3.5vw, 2.75rem); }
  .index-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: .25rem 1rem;
    border-top: 4px double var(--ink);
    border-bottom: 1px solid var(--ink);
    font-size: .9rem;
  }
  .topics { display: flex; align-items: center; flex-wrap: wrap; column-gap: clamp(1rem, 3vw, 2rem); }
  .topics button { padding-block: .85rem; position: relative; }
  .topics button[aria-pressed=true], .topics button:hover { color: var(--rubric); }
  .topics button[aria-pressed=true]::after {
    content: '';
    position: absolute;
    inset: auto 0 -1px;
    height: 3px;
    background: currentColor;
  }
  .count { color: var(--secondary-ink); font-size: .82rem; white-space: nowrap; }

  article {
    display: grid;
    grid-template-columns: clamp(8rem, 12vw, 9.5rem) minmax(0, 1fr);
    gap: 1.5rem;
    padding: 1.9rem 0 1.95rem;
  }
  article + article { border-top: 1px solid var(--rule); }
  .margin { padding-top: .32rem; }
  time {
    display: block;
    font-size: .83rem;
    font-variant-numeric: lining-nums tabular-nums;
    letter-spacing: .045em;
    text-transform: uppercase;
    color: var(--rubric);
  }
  .chinese time { letter-spacing: .015em; }
  .margin span {
    display: block;
    color: var(--secondary-ink);
    margin-top: .28rem;
    font-size: .82rem;
  }
  h2 {
    font: 600 clamp(1.2rem, 1.85vw, 1.5rem)/1.35 var(--journal-font);
    letter-spacing: -.018em;
  }
  h2:lang(zh) { font-size: clamp(1.15rem, 1.8vw, 1.4rem); letter-spacing: 0; line-height: 1.45; }
  h2 a { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; }
  .title { min-width: 0; }
  .title span { display: inline-block; max-width: 100%; text-wrap: balance; word-break: keep-all; }
  h2 a :global(svg) { margin-top: .24em; color: var(--rubric); flex-shrink: 0; }
  .citation { margin-top: .45rem; font-size: .875rem; color: var(--secondary-ink); }
  .citation span[aria-hidden] { margin-inline: .15em; }
  cite { font-style: normal; }
  .note {
    font-size: 1rem;
    line-height: 1.7;
    margin-top: .87rem;
    color: var(--copy-ink);
    text-wrap: pretty;
  }
  .note:lang(zh) { line-height: 1.86; }
  .subjects {
    color: var(--secondary-ink);
    text-transform: uppercase;
    font-size: .75rem;
    letter-spacing: .07em;
    margin-top: .9rem;
  }
  .chinese .subjects { font-size: .82rem; }
  .empty { padding: 4rem 0; border-top: 3px double var(--ink); text-align: center; }

  @media (max-width: 46rem) {
    article { display: block; padding-block: 1.65rem; }
    .margin { display: flex; align-items: baseline; gap: 1rem; padding: 0; margin-bottom: .6rem; }
    .margin span { margin-top: 0; }
    .topics { gap: 0 1.1rem; }
  }
  @media (max-width: 36rem) {
    .index-bar { font-size: .855rem; }
    .topics { width: 100%; column-gap: .6rem; justify-content: space-between; }
    .topics button { padding-block: .72rem; }
    .count { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    time { font-size: .82rem; }
    .margin span { font-size: .8rem; }
    h2 a { gap: .45rem; }
    .note { font-size: .96rem; }
    .citation { font-size: .83rem; }
  }
  @media print {
    main { padding-top: 0; }
    .index-bar, h2 :global(svg) { display: none; }
    article { padding: 1.25rem 0; break-inside: avoid; }
    h2, h2:lang(zh) { font-size: 16pt; }
    .note, .note:lang(zh) { font-size: 11pt; line-height: 1.55; }
  }
</style>
