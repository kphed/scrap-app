import { createContext } from 'react';

export const DropdownContext = createContext({
  anchorEl: null,
  onMenuEnter: null,
  onMenuLeave: null,
  onTriggerEnter: null,
  onTriggerLeave: null,
  open: false,
});
