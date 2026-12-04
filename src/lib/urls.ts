export function local(path = '') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export function externalLink(href: string) {
  if (!/^(https?:)?\/\//i.test(href)) return {};
  const url = new URL(href, 'https://abdelrahman-elsayed.com');
  if (url.hostname.replace(/^www\./i, '') === 'abdelrahman-elsayed.com') return {};
  return { target: '_blank', rel: 'noopener noreferrer' };
}

export const email = 'abdelrahmanfawaz18@gmail.com';
export const github = 'https://github.com/abdelrahman-fawaz18';
export const linkedin = 'https://www.linkedin.com/in/abdelrahmanfawaz/';
