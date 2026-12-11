import { test } from 'node:test';
import assert from 'node:assert/strict';
import { carouselLayout } from '../lib/carousel-layout.ts';
test('active testimonial is centered for one, two and three visible cards', () => {
  for (const [width,count] of [[330,1],[690,2],[1110,3]]) {
    const layout = carouselLayout(width,count,9);
    const center = 9 * (layout.itemWidth+30) - layout.offset + layout.itemWidth/2;
    assert.ok(Math.abs(center-width/2) < .001, `card must be centered at ${width}px, count=${count}`);
  }
});
test('tablet exposes the active card and both partially visible neighbors', () => {
  const layout = carouselLayout(690,2,9);
  assert.equal(layout.firstVisible,8); assert.equal(layout.lastVisible,10);
});
