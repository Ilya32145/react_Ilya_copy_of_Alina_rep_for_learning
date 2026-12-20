// Реестр иконок: имя -> содержимое svg-файла.
// Чтобы добавить иконку: положите <name>.svg в папку svg/ и добавьте строку сюда.
// В svg используйте stroke/fill="currentColor", тогда иконка берёт цвет текста.
import arrowLeft from './svg/arrow-left.svg?raw';
import arrowRight from './svg/arrow-right.svg?raw';
import check from './svg/check.svg?raw';
import chevronDown from './svg/chevron-down.svg?raw';
import close from './svg/close.svg?raw';
import edit from './svg/edit.svg?raw';
import minus from './svg/minus.svg?raw';
import plus from './svg/plus.svg?raw';
import search from './svg/search.svg?raw';
import settings from './svg/settings.svg?raw';
import trash from './svg/trash.svg?raw';
import user from './svg/user.svg?raw';

export const icons = {
  'arrow-left': arrowLeft,
  'arrow-right': arrowRight,
  check,
  'chevron-down': chevronDown,
  close,
  edit,
  minus,
  plus,
  search,
  settings,
  trash,
  user,
} as const;

export type IconName = keyof typeof icons;
