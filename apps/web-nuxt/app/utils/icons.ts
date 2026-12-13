import {
  Add01Icon,
  Alert01Icon,
  AtIcon,
  CalendarCheckIcon,
  CalendarCheckOut02Icon,
  Cancel01Icon,
  ChartAnalysisIcon,
  CheckListIcon,
  Delete02Icon,
  LockPasswordIcon,
  Menu01Icon,
  Pen01Icon,
  ReloadIcon,
  Sad01Icon,
  Settings01Icon,
  TextIcon,
  TextNumberSignIcon,
} from '@hugeicons/core-free-icons';

export const sidebarIcons = {
  today: CalendarCheckIcon,
  week: CalendarCheckOut02Icon,
  habits: CheckListIcon,
  statistics: ChartAnalysisIcon,
  settings: Settings01Icon,
} as const;

export const appIcons = {
  add: Add01Icon,
  close: Cancel01Icon,
  delete: Delete02Icon,
  edit: Pen01Icon,
  menu: Menu01Icon,
  text: TextIcon,
  number: TextNumberSignIcon,
  alert: Alert01Icon,
  retry: ReloadIcon,
  sad: Sad01Icon,
  email: AtIcon,
  password: LockPasswordIcon,
} as const;

export type IconName = keyof typeof appIcons;
