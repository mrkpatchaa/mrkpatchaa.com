import type { Product } from '@/lib/projects'

import Image from 'next/image'

const host = (url: string) => new URL(url).host.replace(/^www\./, '')

export default function ProductEntry({ product }: { product: Product }) {
  return (
    <article className="product-entry">
      <div className="product-identity">
        <Image src={product.icon} alt="" width={96} height={96} loading="eager" className="product-icon" />
        <h3>{product.title}</h3>
      </div>
      <div className="product-body">
        <p className="product-pitch">{product.pitch}</p>
        <p className="product-description">{product.description}</p>
        <ul className="product-facts" aria-label={`About ${product.title}`}>
          {product.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <a className="text-link product-visit" href={product.url}>
          Visit {host(product.url)} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}
