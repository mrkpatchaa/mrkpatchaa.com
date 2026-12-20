import ProductEntry from '@/components/product-entry'
import ProjectsGrid from '@/components/projects-grid'
import { SITE_URL } from '@/lib/constants'
import { products, projects } from '@/lib/projects'

export const generateMetadata = async () => {
  return {
    title: 'Projects',
    alternates: {
      canonical: `${SITE_URL}/projects`,
    },
  }
}

export default function ProjectsPage() {
  return (
    <>
      <div className="page-heading">
        <p className="eyebrow accent">Products & open source</p>
        <h1 className="page-title">
          Things I’ve built
          <br />
          or contributed to.
        </h1>
      </div>
      <section className="projects-section" aria-labelledby="products-title">
        <div className="section-label">
          <h2 id="products-title">Products</h2>
          <span>Apps I make and run</span>
        </div>
        <div className="product-list">
          {products.map((product) => (
            <ProductEntry key={product.title} product={product} />
          ))}
        </div>
      </section>
      <section className="projects-section" aria-labelledby="open-source-title">
        <div className="section-label">
          <h2 id="open-source-title">Open source</h2>
          <span>Side projects & contributions</span>
        </div>
        <ProjectsGrid projects={projects} />
      </section>
    </>
  )
}
