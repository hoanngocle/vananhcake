import assert from 'node:assert/strict';
const base = process.env.PREVIEW_URL ?? 'http://127.0.0.1:3000';
let failures = 0;
async function check(name, callback) {
  try { await callback(); console.log(`PASS: ${name}`); }
  catch(error) { failures++; console.error(`FAIL: ${name}: ${error.message}`); }
}
await check('server-rendered contact form cannot submit before hydration',async()=>{
  const response = await fetch(`${base}/contact`);
  assert.equal(response.status,200);
  const html=await response.text();
  const form=html.match(/<form\b[^>]*id="contact-form"[\s\S]*?<\/form>/)?.[0];
  assert.ok(form,'contact form exists');
  assert.match(form,/<fieldset\b[^>]*disabled(?:="")?/, 'native inputs and implicit Enter must be disabled until hydration');
  assert.match(form,/<noscript>/, 'honest JavaScript-disabled fallback must exist');
});
await check('categoryId query omits products and does not mark All current',async()=>{
  const html = await (await fetch(`${base}/menu?categoryId=1`)).text();
  assert.ok(!/<article\b[^>]*class="product"/.test(html),'unavailable category must not show page-one products');
  const tabs = html.match(/<ul\b[^>]*class="product-category"[\s\S]*?<\/ul>/)?.[0];
  assert.ok(tabs); assert.ok(!tabs.includes('aria-current="page"'),'All is not the requested category');
});
await check('page 2 query does not claim that page 1/list is shown',async()=>{
  const html = await (await fetch(`${base}/menu?page=2`)).text();
  const pagination = html.match(/<nav\b[^>]*class="block-27"[\s\S]*?<\/nav>/)?.[0];
  assert.ok(pagination); assert.ok(!/<a[^>]*aria-current="page"[^>]*>1<\/a>/.test(pagination),'page 1 must not be current');
  assert.ok(!html.includes('Hiện đang hiển thị danh sách bánh có sẵn.'),'empty state cannot claim a visible list');
});
await check('only the three intended pages serve successfully',async()=>{
  for(const path of ['/','/menu','/contact']) assert.equal((await fetch(base+path)).status,200,path);
  for(const path of ['/cart','/checkout','/shop/product/66','/blog','/about']) assert.equal((await fetch(base+path)).status,404,path);
});
if(failures) process.exitCode=1;
