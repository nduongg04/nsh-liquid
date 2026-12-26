const icon = (paths: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;

export const plus = icon('<path d="M12 5v14M5 12h14"/>');
export const check = icon('<path d="m5 12.5 4.5 4.5L19 7.5"/>');
export const home = icon('<path d="M4 10.5 12 4l8 6.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>');
export const search = icon('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.3-4.3"/>');
