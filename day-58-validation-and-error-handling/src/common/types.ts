export type Area = 'Bole' | 'Kazanchis' | 'Piassa' | 'Megenagna';

export enum OrderStatus {
  PENDING = 'PENDING',
  PREPARING = 'PREPARING',
  ON_THE_WAY = 'ON_THE_WAY',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}

export interface Page<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
}

export function makePage<T>(rows: T[], limit = 20, offset = 0): Page<T> {
  return {
    items: rows.slice(offset, offset + limit),
    total: rows.length,
    limit,
    offset,
  };
}

export function applySparseFields<T extends object>(
  rows: T[],
  fields?: string,
): Array<Partial<T>> {
  if (!fields) return rows;
  const names = fields.split(',').map((field) => field.trim()).filter(Boolean);
  return rows.map((row) => {
    const result: Partial<T> = {};
    for (const name of names) {
      if (Object.prototype.hasOwnProperty.call(row, name)) {
        (result as unknown as Record<string, unknown>)[name] =
          (row as unknown as Record<string, unknown>)[name];
      }
    }
    return result;
  });
}

export function applySort<T extends Record<string, unknown>>(
  rows: T[],
  sort?: string,
): T[] {
  if (!sort) return rows;
  const rules = sort.split(',').map((part) => part.trim()).filter(Boolean);
  return [...rows].sort((a, b) => {
    for (const rule of rules) {
      const descending = rule.startsWith('-');
      const key = descending ? rule.slice(1) : rule;
      const left = a[key];
      const right = b[key];
      if (left === right) continue;
      if (left === undefined || left === null) return 1;
      if (right === undefined || right === null) return -1;
      const comparison =
        typeof left === 'number' && typeof right === 'number'
          ? left - right
          : String(left).localeCompare(String(right));
      if (comparison !== 0) return descending ? -comparison : comparison;
    }
    return 0;
  });
}
