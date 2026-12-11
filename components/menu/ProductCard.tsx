export type MenuProduct = { id: string; image: string; name: string; priceText: string };
export default function ProductCard({ product }: { product: MenuProduct }) {
  return <article className="product" id={`product-${product.id}`}><div className="img-prod"><img className="img-fluid" src={product.image} alt={product.name} loading="lazy" width="640" height="640" /><div className="overlay" aria-hidden="true" /></div>
    <div className="text py-3 pb-4 px-3 text-center"><h3><span className="prod-title">{product.name}</span></h3><div className="d-flex"><div className="pricing"><p className="price"><span className="price-sale font-weight-bold">{product.priceText}</span></p></div></div></div>
  </article>;
}
