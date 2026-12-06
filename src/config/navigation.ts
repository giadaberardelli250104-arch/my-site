export interface NavItem {
  to: string;
  label: string;
  description: string;
}

/** Voci del menu principale, condivise da header e footer. */
export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', description: 'Presentazione del progetto' },
  { to: '/progetto', label: 'Il progetto', description: 'Contesto, domande e dataset' },
  { to: '/indicatori', label: 'Indicatori', description: 'Le quattro dimensioni di analisi' },
  { to: '/metodologia', label: 'Metodologia', description: 'Le elaborazioni statistiche' },
  { to: '/dashboard', label: 'Dashboard', description: 'Lo strumento interattivo' },
];
