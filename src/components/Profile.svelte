<script lang="ts">
  import { onMount } from 'svelte';
  import { language, getProfileData } from '$lib/stores';
  import SiteHeader from './SiteHeader.svelte';
  import { buttonVariants } from './ui/button';
  import * as Card from './ui/card';
  import * as Tabs from './ui/tabs';
  import { Badge } from './ui/badge';
  import { ArrowUpRight, Download, Github, Globe, GraduationCap, Mail, Microscope, ShieldCheck, UsersRound } from 'lucide-svelte';
  import PublicationList from './PublicationList.svelte';
  import AwardList from './AwardList.svelte';
  import NewsList from './NewsList.svelte';
  import ProjectList from './ProjectList.svelte';
  import { projects } from '$lib/projects';
  import { isListedPaper } from '$lib/publication-resources';

  $: zh = $language === 'zh';
  $: data = getProfileData($language);
  $: publications = data.publications.filter(isListedPaper);
  let tab = 'publications';
  let sidebar: HTMLElement;
  let details: HTMLDivElement;
  let results: HTMLDivElement;
  let sidebarHeight = 0;
  let detailsHeight = 0;
  let resultsHeight = 0;
  let detailsStart = 88;
  onMount(() => {

    // Each column stops when its end is visible, without adding a scroll area.
    const measureSidebars = () => {
      sidebarHeight = sidebar.getBoundingClientRect().height;
      detailsHeight = details.getBoundingClientRect().height;
      resultsHeight = results.getBoundingClientRect().height;
      const main = details.parentElement!;
      detailsStart = main.getBoundingClientRect().top + window.scrollY + parseFloat(getComputedStyle(main).paddingTop);
    };
    measureSidebars();
    const observer = new ResizeObserver(measureSidebars);
    observer.observe(sidebar);
    observer.observe(details);
    observer.observe(results);
    observer.observe(sidebar.parentElement!);
    window.addEventListener('resize', measureSidebars);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureSidebars);
    };
  });
  $: if (typeof document !== 'undefined') document.documentElement.lang = zh ? 'zh-CN' : 'en';

</script>

<div class="profile-shell mx-auto max-w-[1600px] px-5 sm:px-8">
  <a class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:p-3" href="#main">{zh ? '跳转到正文' : 'Skip to content'}</a>
  <SiteHeader active="home"><slot name="navigation" /></SiteHeader>

  <main id="main" class="profile-main py-6">
    <div class="profile-primary min-w-0">
    <section aria-labelledby="profile-name" class="profile-hero mb-6 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-4 sm:gap-x-6">
      <div class="profile-identity contents">
        <img src="/portrait-suit-autolevel.png" alt={zh ? '许祖耀' : 'Zuyao Xu'} width="1122" height="1402" class="h-28 w-auto rounded-md border object-contain min-[375px]:h-32 sm:row-span-2 sm:h-40 sm:self-center" />
        <div class="flex min-w-0 max-w-2xl flex-col">
          {#if !$$slots.biography}
            <div class="mt-2 flex flex-wrap gap-1.5 sm:mb-3 sm:mt-0 sm:gap-2"><Badge variant="secondary" class="max-w-full px-2 text-[10px] leading-4 sm:px-2.5 sm:text-xs">{zh ? '南开大学' : 'Nankai University'}</Badge><Badge variant="outline" class="max-w-full px-2 text-[10px] leading-4 sm:px-2.5 sm:text-xs">{zh ? '网络空间安全 · 硕士研究生' : 'Cybersecurity · Master’s student'}</Badge></div>
          {/if}
          <h1 id="profile-name" class="order-first text-2xl font-semibold leading-tight tracking-tight sm:order-none sm:text-4xl">{data.name}<span class="mt-1 block text-sm font-normal text-muted-foreground sm:ml-2 sm:mt-0 sm:inline-block sm:text-2xl">{zh ? 'Zuyao Xu' : '许祖耀'}</span></h1>
          <p class="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-xs text-muted-foreground sm:mt-3 sm:text-sm"><span>{data.advisorHeader} <a href={data.advisorLink} class="font-medium text-foreground underline underline-offset-4" target="_blank" rel="noreferrer">{data.advisor}</a></span><span class="hidden sm:inline" aria-hidden="true">·</span><span class="basis-full sm:basis-auto">{zh ? '中国 · 天津' : 'Tianjin, China'}</span></p>
        </div>
        <div class="profile-actions col-span-2 grid grid-cols-2 gap-2 sm:col-span-1 sm:col-start-2 sm:flex sm:flex-nowrap">
          <a class={buttonVariants({size:'sm', class: 'px-2 text-xs md:px-3 md:text-sm'})} href={zh ? '/resume_zuyao_ch.pdf' : '/resume_zuyao_en.pdf'} download><Download class="mr-2 h-4 w-4" />{zh ? '下载简历' : 'Download CV'}</a>
          <a class={buttonVariants({variant:'outline',size:'sm', class: 'px-2 text-xs md:px-3 md:text-sm'})} href={data.social.email}><Mail class="mr-2 h-4 w-4" />{zh ? '联系我' : 'Email'}</a>
          <a class={buttonVariants({variant:'outline',size:'sm', class: 'px-2 text-xs md:px-3 md:text-sm'})} href={data.social.github} target="_blank" rel="noreferrer"><Github class="mr-2 h-4 w-4" />GitHub</a>
          <a class={buttonVariants({variant:'outline',size:'sm', class: 'px-2 text-xs md:px-3 md:text-sm'})} href={data.social.scholar} target="_blank" rel="noreferrer"><GraduationCap class="mr-2 h-4 w-4 shrink-0" aria-hidden="true" />{zh ? '谷歌学术' : 'Google Scholar'}</a>
        </div>
      </div>
      <slot name="biography" {data} {zh}>
        <p class="profile-biography col-span-2 max-w-5xl text-sm leading-7 text-muted-foreground"><Badge variant="secondary" class="mr-2 align-middle">{zh ? '个人简介' : 'Biography'}</Badge> {data.introduction}</p>
      </slot>
    </section>

    <div class="profile-workspace grid gap-6">
      <aside bind:this={sidebar} style={`--column-height: ${sidebarHeight}px; --column-start: ${detailsStart}px`} class="profile-sidebar space-y-5" aria-label={zh ? '教育、社团工作与研究方向' : 'Education, leadership, and research interests'}>
        <Card.Root>
          <Card.Header class="p-4 pb-3"><Card.Title tag="h2" class="flex items-center gap-2 text-sm leading-6 text-primary"><GraduationCap size={18} class="shrink-0" aria-hidden="true" />{zh ? '教育背景' : 'Education'}</Card.Title></Card.Header>
          <Card.Content class="space-y-5 p-4 pt-0 text-sm">
            <div>
              <div class="mb-2 flex flex-wrap items-center gap-2"><Badge variant="secondary">{zh ? '硕士研究生' : 'M.S. student'}</Badge><span class="text-xs text-muted-foreground">2025 — {zh ? '至今' : 'Present'}</span></div>
              <p class="font-semibold leading-6 text-primary">{data.school}</p>
              <p class="mt-1 leading-6 text-muted-foreground">{zh ? '网络空间安全' : 'Cybersecurity'}</p>
            </div>
            <div class="border-t pt-4">
              <div class="mb-2 flex flex-wrap items-center gap-2"><Badge variant="secondary">{zh ? '本科' : 'Bachelor’s'}</Badge><span class="text-xs text-muted-foreground">2021 — 2025</span></div>
              <p class="font-semibold leading-6 text-primary">{data.undergraduate}</p>
              <p class="mt-1 leading-6 text-muted-foreground">{data.undergraduateMajor}</p>
              <p class="mt-2 text-xs leading-5 text-muted-foreground">{zh ? '荣誉学士学位 · 优秀毕业生' : 'Honors bachelor’s degree · Outstanding graduate'}</p>
            </div>
          </Card.Content>
        </Card.Root>
        <Card.Root>
          <Card.Header class="p-4 pb-3"><Card.Title tag="h2" class="flex items-center gap-2 text-sm leading-6 text-primary"><UsersRound size={18} class="shrink-0" aria-hidden="true" />{zh ? '社团工作' : 'Leadership'}</Card.Title></Card.Header>
          <Card.Content class="p-4 pt-0 text-sm">
            <div class="mb-2 flex flex-wrap items-center gap-2"><Badge>{zh ? '会长' : 'President'}</Badge><span class="text-xs text-muted-foreground">2025 — {zh ? '至今' : 'Present'}</span></div>
            <p class="font-semibold leading-6 text-primary">{zh ? '南开大学信息安全协会' : 'Nankai Information Security Association'}</p>
            <p class="mt-1 text-xs leading-5 text-muted-foreground">{zh ? '组织社团建设、技术交流和竞赛实践，服务成员成长。' : 'Association coordination, technical exchange, and competition practice.'}</p>
          </Card.Content>
        </Card.Root>
        <Card.Root>
          <Card.Header class="p-4 pb-3"><Card.Title tag="h2" class="flex items-center gap-2 text-sm leading-6 text-primary"><Microscope size={18} class="shrink-0" aria-hidden="true" />{zh ? '研究方向' : 'Research interests'}</Card.Title></Card.Header>
          <Card.Content class="flex flex-wrap gap-2 p-4 pt-0"><Badge variant="secondary">{zh ? 'DNS 安全' : 'DNS Security'}</Badge><Badge variant="secondary">{zh ? '互联网测量' : 'Internet Measurement'}</Badge><Badge variant="secondary">{zh ? '大模型与智能体安全' : 'LLM & Agent Security'}</Badge></Card.Content>
        </Card.Root>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 px-1 text-sm leading-7 text-muted-foreground">
          <a class="inline-flex items-center text-foreground underline underline-offset-4" href={data.social.bilibili} target="_blank" rel="noreferrer">{zh ? '竞赛与项目分享' : 'Projects & competition videos'}<ArrowUpRight size={14} class="ml-1" /></a>
          <a class="inline-flex items-center text-foreground underline underline-offset-4" href={data.social.twitter} target="_blank" rel="noreferrer">X<ArrowUpRight size={14} class="ml-1" /></a>
          <a class="inline-flex items-center text-foreground underline underline-offset-4" href={data.social.xiaohongshu} target="_blank" rel="noreferrer">{zh ? '小红书' : 'Xiaohongshu'}<ArrowUpRight size={14} class="ml-1" /></a>
        </div>
      </aside>

      <div bind:this={results} style={`--column-height: ${resultsHeight}px; --column-start: ${detailsStart}px`} class="profile-results min-w-0 rounded-lg border bg-card p-4 sm:p-5">
        <Tabs.Root bind:value={tab} class="results-tabs">
          <Tabs.List class="grid h-auto w-full grid-cols-2 p-1 min-[320px]:grid-cols-4" aria-label={zh ? '主页板块' : 'Profile sections'}>
            <Tabs.Trigger value="publications" aria-selected={tab === 'publications'} class="min-w-0 gap-0.5 px-0.5 py-2 text-[11px] min-[375px]:gap-1 min-[375px]:px-1 min-[375px]:text-xs sm:text-sm">{zh ? '论文' : 'Research'}<span class="text-[10px] opacity-60 min-[375px]:text-xs">{publications.length}</span></Tabs.Trigger>
            <Tabs.Trigger value="awards" aria-selected={tab === 'awards'} class="min-w-0 gap-0.5 px-0.5 py-2 text-[11px] min-[375px]:gap-1 min-[375px]:px-1 min-[375px]:text-xs sm:text-sm">{zh ? '获奖' : 'Awards'}<span class="text-[10px] opacity-60 min-[375px]:text-xs">{data.awards.length}</span></Tabs.Trigger>
            <Tabs.Trigger value="news" aria-selected={tab === 'news'} class="min-w-0 gap-0.5 px-0.5 py-2 text-[11px] min-[375px]:gap-1 min-[375px]:px-1 min-[375px]:text-xs sm:text-sm">{zh ? '动态' : 'News'}<span class="text-[10px] opacity-60 min-[375px]:text-xs">{data.news.length}</span></Tabs.Trigger>
            <Tabs.Trigger value="projects" aria-selected={tab === 'projects'} class="min-w-0 gap-0.5 px-0.5 py-2 text-[11px] min-[375px]:gap-1 min-[375px]:px-1 min-[375px]:text-xs sm:text-sm">{zh ? '项目' : 'Projects'}<span class="text-[10px] opacity-60 min-[375px]:text-xs">{projects.length}</span></Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="publications" class="results-content mt-4"><PublicationList {publications} /></Tabs.Content>
          <Tabs.Content value="awards" class="results-content mt-4"><AwardList awards={data.awards} /></Tabs.Content>
          <Tabs.Content value="news" class="results-content mt-4"><NewsList news={data.news} /></Tabs.Content>
          <Tabs.Content value="projects" class="results-content mt-4"><ProjectList /></Tabs.Content>
        </Tabs.Root>
      </div>
    </div>
    </div>

      <div bind:this={details} style={`--column-height: ${detailsHeight}px; --column-start: ${detailsStart}px`} class="profile-details mt-6 min-w-0 space-y-6 lg:mt-0" role="region" aria-label={zh ? '协议实践与漏洞成果' : 'Protocol work and vulnerabilities'}>
        <section aria-labelledby="ietf-title">
          <h2 id="ietf-title" class="section-divider mb-4 text-base font-semibold"><span class="section-divider-label"><Globe size={18} class="shrink-0" aria-hidden="true" /><span>{zh ? 'IETF 与协议实践' : 'IETF & Protocol Work'}</span></span></h2>
          <div class="rounded-lg border bg-card p-4">
            <article>
              <Badge variant="outline">{zh ? 'IETF 互联网草案' : 'IETF Internet-Draft'}</Badge>
              <h3 class="mt-3 text-sm font-semibold leading-6"><a href="https://datatracker.ietf.org/doc/html/draft-li-atp-02" target="_blank" rel="noreferrer" class="hover:underline underline-offset-4">Agent Transfer Protocol<ArrowUpRight class="ml-1 inline h-4 w-4" /></a></h3>
              <p class="mt-1 text-xs text-muted-foreground">{zh ? '共同作者' : 'Co-author'} · <time datetime="2026-06">{zh ? '2026 年 6 月' : 'June 2026'}</time></p>
              <p class="mt-2 text-sm leading-6 text-muted-foreground">{zh ? 'Agent Transfer Protocol（ATP）个人草案，涵盖基于 DNS 的智能体发现、身份认证与消息通信。' : 'An individual Internet-Draft for Agent Transfer Protocol (ATP): DNS-based agent discovery, authentication, and messaging.'}</p>
            </article>
            <article class="mt-4 border-t pt-4">
              <Badge variant="outline" lang="en">IETF 126 Hackathon</Badge>
              <h3 class="mt-3 text-sm font-semibold leading-6"><a href="https://wiki.ietf.org/en/meeting/126/hackathon#demo-of-agent-transfer-protocol-server-mediated-messaging-for-the-internet-of-agents" target="_blank" rel="noreferrer" class="hover:underline underline-offset-4">{zh ? 'Agent Transfer Protocol 互通演示' : 'Demo of Agent Transfer Protocol'}<ArrowUpRight class="ml-1 inline h-4 w-4" /></a></h3>
              <p class="mt-1 text-xs text-muted-foreground">{zh ? '奥地利 · 维也纳' : 'Vienna, Austria'} · <time datetime="2026-07">{zh ? '2026 年 7 月' : 'July 2026'}</time></p>
              <p class="mt-2 text-sm leading-6 text-muted-foreground">{zh ? '参加 IETF 126 Hackathon，作为 ATP 演示项目成员参与智能体通信协议实践。' : 'Participated in IETF 126 Hackathon as a member of the ATP demonstration team.'}</p>
            </article>
          </div>
        </section>
        <section aria-labelledby="security-title">
          <h2 id="security-title" class="section-divider mb-4 text-base font-semibold"><span class="section-divider-label"><ShieldCheck size={18} class="shrink-0" aria-hidden="true" /><span>{zh ? '漏洞与技术成果' : 'Vulnerabilities & artifacts'}</span></span></h2>
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <Card.Root>
              <Card.Header class="p-4 pb-2">
                <div class="mb-2"><Badge>{zh ? 'CVSS 3.1 · 5.3 · 中危' : 'CVSS 3.1 · 5.3 · Medium'}</Badge></div>
                <Card.Title class="text-base">CVE-2026-85501</Card.Title>
              </Card.Header>
              <Card.Content class="p-4 pt-0">
                <p class="text-sm leading-6 text-muted-foreground">{zh ? 'ReTrap：Unbound DNSSEC 验证中的算法复杂度漏洞，可导致服务性能下降。与李想共同发现并负责任披露，获 NLnet Labs 署名致谢。' : 'ReTrap: DNSSEC algorithmic complexity vulnerabilities that degrade Unbound service. Jointly discovered and responsibly disclosed with Xiang Li, as credited by NLnet Labs.'}</p>
                <a class="mt-3 inline-flex items-center text-sm underline underline-offset-4" href="https://nlnetlabs.nl/downloads/unbound/CVE-2026-85501.txt" target="_blank" rel="noreferrer">{zh ? '官方公告' : 'NLnet Labs advisory'}<ArrowUpRight size={14} class="ml-1" /></a>
              </Card.Content>
            </Card.Root>
            <Card.Root>
              <Card.Header class="p-4 pb-2">
                <div class="mb-2"><Badge variant="outline">{zh ? 'CVSS 3.1 · 5.3 · 中危' : 'CVSS 3.1 · 5.3 · Medium'}</Badge></div>
                <Card.Title class="text-base">CVE-2026-19668</Card.Title>
              </Card.Header>
              <Card.Content class="p-4 pt-0">
                <p class="text-sm leading-6 text-muted-foreground">{zh ? 'BIND 9 DNSSEC 记录处理资源耗尽漏洞。与李想共同报告，获 ISC 官方署名致谢。' : 'Resource exhaustion through DNSSEC record processing in BIND 9. Co-reported with Xiang Li and acknowledged by ISC.'}</p>
                <a class="mt-3 inline-flex items-center text-sm underline underline-offset-4" href="https://kb.isc.org/docs/cve-2026-19668" target="_blank" rel="noreferrer">{zh ? '官方公告' : 'ISC advisory'}<ArrowUpRight size={14} class="ml-1" /></a>
              </Card.Content>
            </Card.Root>
            <Card.Root><Card.Header class="p-4 pb-2"><div class="mb-2"><Badge variant="outline" lang="en">CVSS 3.1 · 7.5</Badge></div><Card.Title class="text-base">CVE-2025-8677</Card.Title></Card.Header><Card.Content class="p-4 pt-0"><p class="text-sm leading-6 text-muted-foreground">{zh ? 'BIND 9 DNSKEY 处理资源耗尽漏洞。ISC 官方致谢许祖耀与李想。' : 'Resource exhaustion via malformed DNSKEY handling in BIND 9. Acknowledged by ISC alongside Xiang Li.'}</p><a class="mt-3 inline-flex items-center text-sm underline underline-offset-4" href="https://kb.isc.org/docs/cve-2025-8677" target="_blank" rel="noreferrer">{zh ? '官方公告' : 'ISC advisory'}<ArrowUpRight size={14} class="ml-1" /></a></Card.Content></Card.Root>
            <Card.Root><Card.Header class="p-4 pb-2"><div class="mb-2"><Badge>{zh ? 'ACSAC 2025 · 第二名' : 'ACSAC 2025 · 2nd Place'}</Badge></div><Card.Title class="text-base"><a href="https://arxiv.org/abs/2602.09333" rel="noreferrer" class="hover:underline underline-offset-4">XMap<ArrowUpRight size={14} class="ml-1 inline" /></a></Card.Title></Card.Header><Card.Content class="p-4 pt-0"><p class="text-sm leading-6 text-muted-foreground">{zh ? '互联网尺度 IPv4 / IPv6 网络扫描工具，获网络安全技术成果影响力奖第二名。' : 'Fast Internet-wide IPv4 and IPv6 Network Scanner. Cybersecurity Artifacts Impact Award, second place.'}</p><a lang="en" class="mt-3 inline-flex items-center text-sm underline underline-offset-4" href="https://arxiv.org/pdf/2602.09333" rel="noreferrer" aria-label="PDF: XMap">PDF<ArrowUpRight size={14} class="ml-1" /></a></Card.Content></Card.Root>
          </div>
        </section>
      </div>
  </main>
</div>

<style>
  .profile-results :global([role="tab"]) { transition-property: color, background-color; }
  :global(.dark) .profile-results :global([role="tablist"]) { background: hsl(var(--background)); }
  :global(.dark) .profile-results :global([role="tab"][data-state="active"]) {
    background: hsl(var(--highlight));
    color: hsl(var(--highlight-foreground));
  }
  :global(.dark) .profile-results :global([role="tab"] > span) { opacity: .9; }
  .section-divider { display: flex; align-items: center; gap: 0.75rem; }
  .section-divider::after { content: ''; height: 1px; min-width: 0.75rem; flex: 1; background: hsl(var(--border)); }
  .section-divider-label { display: flex; align-items: center; gap: 0.5rem; min-width: 0; text-align: left; }
  @media (min-width: 1024px) {
    .profile-main { display: grid; grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.8fr) minmax(0, 1fr); gap: 1.5rem; align-items: start; }
    .profile-primary { grid-column: span 2; align-self: stretch; display: flex; flex-direction: column; }
    .profile-hero { flex: none; }
    .profile-workspace { flex: 1; grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.8fr); align-items: start; }
    .profile-sidebar, .profile-details, .profile-results {
      position: sticky;
      align-self: start;
      top: min(var(--column-start, 5.5rem), calc(100dvh - var(--column-height, 0px) - 1.5rem));
    }
    .profile-details > :global(section + section) { margin-top: 1.25rem; }
    .profile-details :global(.section-divider) { margin-bottom: 0.75rem; }
    .profile-details :global(.grid) { gap: 0.75rem; }
    .profile-details :global(.p-4) { padding: 0.875rem; }
    .profile-details :global(.pb-2) { padding-bottom: 0.5rem; }
    .profile-details :global(.pt-0) { padding-top: 0; }
    .profile-details :global(.leading-6) { line-height: 1.375rem; }
    .profile-details :global(.mb-2) { margin-bottom: 0.25rem; }
    .profile-details :global(.mt-3) { margin-top: 0.5rem; }
  }
</style>
