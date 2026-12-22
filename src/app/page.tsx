import { ProductGrid } from '@/components/ProductGrid';
import { PromoBanner } from '@/components/PromoBanner';
import { listProducts } from '@/lib/catalog';
import { HERO, heroImageUrl } from '@/lib/images';

export default async function HomePage() {
  const products = await listProducts();
  // Planted regression (slow-image): links the unoptimised original (1.7 MB)
  // instead of the compressed picture, so the biggest thing on the page loads slowly.
  const heroSrc = heroImageUrl({ original: true });

  return (
    <>
      <PromoBanner />
      <section className="hero">
        <img
          className="hero-image"
          src={heroSrc}
          width={HERO.width}
          height={HERO.height}
          alt=""
          fetchPriority="high"
        />
        <div className="hero-text">
          <h1>Good things for every day</h1>
          <p>Goods for the kitchen, garden, desk and home, made to last for years.</p>
        </div>
      </section>
      <h2 className="section-title">Browse the shop</h2>
      <ProductGrid products={products} />
    </>
  );
}
