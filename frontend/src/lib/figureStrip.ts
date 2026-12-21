// the layout keeps a figure strip to 3 to 5 columns; a short strip shows what it has, a long one wraps into even rows
export function figureColumns(count: number): number {
  if (count <= 5) return Math.max(count, 1);
  for (const columns of [5, 4, 3]) {
    if (count % columns === 0) return columns;
  }
  return 4;
}
