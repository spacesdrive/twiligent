// the page list writes its open or closed state to this cookie, so a reload keeps the person's choice
export const SIDEBAR_COOKIE = 'sidebar_state';

// open unless the person closed it; a missing or unreadable cookie keeps the list open
export function sidebarOpenFromCookie(cookie: string): boolean {
  const entry = cookie.split(';').map(part => part.trim()).find(part => part.startsWith(`${SIDEBAR_COOKIE}=`));
  return entry === undefined || entry.slice(SIDEBAR_COOKIE.length + 1) !== 'false';
}
