import { Page } from './page';

export function makePage<T>(
  rows: T[],
  limit: number,
  offset: number,
): Page<T> {
  const total = rows.length;
  const items = rows.slice(offset, offset + limit);

  return {
    items,
    total,
    limit,
    offset,
  };
}
