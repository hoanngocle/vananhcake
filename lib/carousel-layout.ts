/** Geometry equivalent to Owl's centered items, including partial neighbors on tablet. */
export function carouselLayout(width: number, count: number, position: number) {
  const unit = (width + 30) / count;
  const start = position - (count - 1) / 2;
  return { offset: start * unit, itemWidth: unit - 30, firstVisible: Math.floor(start), lastVisible: Math.ceil(start + count) - 1 };
}
