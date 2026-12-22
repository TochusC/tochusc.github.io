import type { Publication } from './data';

export type PublicPaper = Publication & { link: string };

// A public preprint is enough. An acceptance notice or a local page is not a paper URL.
export function hasPublicPaperLink(paper?: Publication): paper is PublicPaper {
  if (!paper?.link) return false;
  try {
    const url = new URL(paper.link);
    return ['https:', 'http:'].includes(url.protocol)
      && !['zuyaoxu.art', 'www.zuyaoxu.art', 'tochusc.github.io', 'localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  } catch {
    return false;
  }
}

// An explicitly announced acceptance can be listed before the paper has a public URL.
export function isListedPaper(paper?: Publication): paper is Publication {
  return !!paper && (
    (paper.status === 'accepted' && paper.listOnAcceptance === true && !paper.link)
    || hasPublicPaperLink(paper)
  );
}

export function publicationResources(publication: Publication) {
  if (!hasPublicPaperLink(publication)) return [];
  const resources = [...(publication.resources ?? [])];
  if (publication.link?.startsWith('https://doi.org/') && !resources.some(r => r.href === publication.link)) {
    resources.push({label:'DOI', href:publication.link});
  }
  return resources;
}
