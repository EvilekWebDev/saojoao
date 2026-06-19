import clsx, { type ClassValue } from 'clsx';

/** Combina classes condicionalmente sem ruído. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
