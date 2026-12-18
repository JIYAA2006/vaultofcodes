import { ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import SectionHeading from './SectionHeading';

export default function Software() {
  return (
    <section id="software" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Software & SaaS"
        title="VaultofCodes is more than education. We build technology products too."
        description="Our product ecosystem helps students, institutions, and hiring teams move faster with modern digital infrastructure."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <ProductCard product={products[0]} featured />
        {products.slice(1).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.35)] transition hover:scale-[1.02]"
        >
          Explore Our Platform
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
