<script lang="ts">
  import Profile from './Profile.svelte';
  import { Badge } from './ui/badge';
</script>

<div class="academic">
  <Profile>
    <svelte:fragment slot="navigation">
      <a href="#main" class="nav-link">About</a>
      <a href="/research/" class="nav-link">Publications</a>
      <a href="/projects/" class="nav-link">Projects</a>
      <a href="#security-title" class="nav-link">Security</a>
      <a href="#service-title" class="nav-link">Service</a>
    </svelte:fragment>
    <section slot="biography" let:data let:zh class="intro">
      <div lang="en" class="mb-3 flex flex-wrap gap-2">
        <Badge variant="secondary">Nankai University</Badge>
        <Badge variant="outline">Cybersecurity · Master’s student</Badge>
      </div>
      <h2 class="text-2xl font-semibold tracking-tight">{zh ? '关于我' : 'About Me'}</h2>
      <p class="mt-2 text-sm leading-7 text-muted-foreground">{data.introduction}</p>
    </section>
  </Profile>
</div>

<style>
  .academic {
    --page: min(1184px, calc(100% - 80px));
    --rail: 304px;
    --gutter: clamp(32px,4vw,64px);
  }
  .academic :global(.profile-shell), .academic :global(.profile-shell .fixed-header header) {
    width: var(--page);
    padding-inline: 0;
  }
  .academic :global(.fixed-header header) {
    display: grid;
    grid-template-columns: var(--rail) 1fr auto;
    column-gap: var(--gutter);
  }
  .academic :global(.fixed-header nav) { margin: 0; gap: clamp(18px,2.2vw,34px); }
  .nav-link { display: inline-flex; align-items: center; }
  .nav-link:hover { text-decoration: underline; text-underline-offset: 5px; }
  .academic :global(main), .academic :global(h2) { scroll-margin-top: 88px; }
  .academic :global(.profile-main) {
    display: grid;
    grid-template-columns: var(--rail) minmax(0,1fr);
    grid-template-rows: max-content auto 1fr auto;
    column-gap: var(--gutter);
    row-gap: 24px;
    align-items: start;
    padding-block: 36px 64px;
  }
  .academic :global(.profile-primary), .academic :global(.profile-hero), .academic :global(.profile-workspace) {
    display: contents;
  }
  .academic :global(.profile-identity) {
    grid-column: 1;
    grid-row: 1 / 3;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }
  .academic :global(.profile-identity > img) {
    width: 172px;
    height: 172px;
    border-radius: 50%;
    padding: 3px;
    object-fit: cover;
    object-position: 50% 24%;
    align-self: flex-start;
  }
  .academic :global(.profile-actions) { display: grid; grid-template-columns: 1fr 1fr; width: 100%; }
  .academic :global(.profile-sidebar) { grid-column: 1; grid-row: 3; }
  .intro { grid-column: 2; grid-row: 1; }
  .academic :global(.profile-results) { grid-column: 2; grid-row: 2/4; position: static; }
  .academic :global(.profile-details) { grid-column: 2; grid-row: 4; position: static; margin: 0; }
  .academic :global(.profile-details section > .grid) { grid-template-columns: repeat(2,minmax(0,1fr)); }
  @media(max-width: 1090px) {
    .academic { --rail: 270px; --gutter: 28px; --page: calc(100% - 48px); }
    .academic :global(.profile-actions a) { padding-inline: 6px; font-size: 12px; }
    .academic :global(.profile-identity h1) { font-size: 30px; }
    .academic :global(.profile-identity h1 span) { font-size: 19px; }
    .academic :global(.fixed-header header) { grid-template-columns: auto 1fr auto; }
  }
  @media(max-width: 880px) {
    .academic { --rail: 232px; --gutter: 24px; }
    .academic :global(.profile-actions) { grid-template-columns: 1fr; }
    .academic :global(.profile-identity h1) { font-size: 26px; }
    .academic :global(.profile-identity h1 span) { font-size: 16px; }
    .academic :global(.profile-details section > .grid) { grid-template-columns: 1fr; }
    .academic :global(.profile-identity > img) { width: 145px; height: 145px; }
    .academic :global(.profile-results) { padding: 14px; }
  }
  @media(max-width: 740px) {
    .academic { --page: calc(100% - 40px); --gutter: 16px; }
    .nav-link { display: none; }
    .academic :global(.profile-main) { display: flex; flex-direction: column; align-items: stretch; padding-top: 24px; gap: 22px; }
    .academic :global(.profile-identity) { display: grid; grid-template-columns: auto minmax(0,1fr); align-items: center; gap: 16px; }
    .academic :global(.profile-identity > img) { width: 96px; height: 96px; grid-row: 1; }
    .academic :global(.profile-identity h1) { font-size: 24px; }
    .academic :global(.profile-identity h1 span) { display: inline; font-size: 15px; margin-left: 8px; }
    .academic :global(.profile-actions) { grid-template-columns: 1fr 1fr; grid-column: 1/-1; }
    .academic :global(.profile-sidebar) { order: 1; }
    .academic :global(.profile-details) { order: 2; }
    .intro h2 { font-size: 20px; }
  }
  @media(max-width: 380px) {
    .academic { --page: calc(100% - 28px); }
    .academic :global(.profile-identity > img) { width: 80px; height: 80px; }
    .academic :global(.profile-identity h1 span) { display: block; margin-left: 0; }
    .academic :global(.profile-results) { padding: 10px; }
  }
</style>
