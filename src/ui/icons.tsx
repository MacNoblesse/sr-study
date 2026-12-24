import type { SVGProps } from 'react'

// Icônes au trait (24 px), dessinées pour l'appli.
const P = (props: SVGProps<SVGSVGElement>) => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props} />
)

export const IHome = () => <P><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></P>
export const IBook = () => <P><path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z" /><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20" /><path d="M8 7h8M8 11h6" /></P>
export const ICards = () => <P><rect x="3" y="6" width="14" height="15" rx="2" /><path d="M7 3h12a2 2 0 0 1 2 2v13" /><path d="M7 11h6M7 15h4" /></P>
export const IExam = () => <P><path d="M9 3h6l1 2h3v16H5V5h3z" /><path d="m9 13 2 2 4-4" /></P>
export const IChart = () => <P><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></P>
export const IUser = () => <P><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></P>
export const IQuiz = () => <P><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7" /><path d="M12 17h.01" /></P>
export const IPen = () => <P><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></P>
export const IGame = () => <P><rect x="2" y="7" width="20" height="11" rx="4" /><path d="M7 11v3M5.5 12.5h3" /><circle cx="15.5" cy="11.5" r=".6" fill="currentColor" /><circle cx="18" cy="13.5" r=".6" fill="currentColor" /></P>
export const ITarget = () => <P><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" fill="currentColor" /></P>
export const IPairs = () => <P><rect x="3" y="4" width="7" height="7" rx="1.5" /><rect x="14" y="13" width="7" height="7" rx="1.5" /><path d="M10 7.5h3a2 2 0 0 1 2 2V13" /></P>
export const IOrder = () => <P><path d="M8 6h12M8 12h12M8 18h12" /><path d="M3.5 5v3M3 11h1.5l-1.5 2h1.5M3 17h1.5v2H3" /></P>
export const ICheck = () => <P><path d="m5 12.5 4.5 4.5L19 7" /></P>
export const ICross = () => <P><path d="M6 6l12 12M18 6 6 18" /></P>
export const ICalc = () => <P><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" /></P>
export const IUp = () => <P><path d="m6 15 6-6 6 6" /></P>
export const IDown = () => <P><path d="m6 9 6 6 6-6" /></P>
export const IBack = () => <P><path d="M15 6 9 12l6 6" /></P>
export const INext = () => <P><path d="m9 6 6 6-6 6" /></P>
export const IClock = () => <P><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></P>
export const ISync = () => <P><path d="M20 11a8 8 0 0 0-14.5-4.5L4 8" /><path d="M4 4v4h4" /><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16" /><path d="M20 20v-4h-4" /></P>
export const ISun = () => <P><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></P>
export const IFlag = () => <P><path d="M5 21V4h11l-1.5 4L16 12H5" /></P>
