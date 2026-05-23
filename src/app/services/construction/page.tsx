'use client'
import PillarPage from '@/components/pillar-page'

export default function ConstructionPage() {
  return (
    <PillarPage
      eyebrow="Construction Division"
      headline="Landscape Construction"
      subheadline="High-end landscape architecture and construction — from design concept to full-scale installation with architectural precision. Every project managed to commercial standards."
      heroImage="/service-construction.png"
      sections={[
        {
          id: 'design-build',
          title: 'Design-Build',
          description: 'Integrated design-build delivery that streamlines your project from concept through completion. One team, one vision, one point of accountability — eliminating the gaps between designer and contractor.',
          scopeItems: ['Concept & schematic design', '3D visualization & renderings', 'Budget optimization', 'Value engineering', 'Permit coordination', 'Project management'],
          imageSrc: '/service-construction.png',
          imageTag: 'Design-Build',
        },
        {
          id: 'hardscape',
          title: 'Hardscape Installation',
          description: 'Premium hardscape construction that transforms outdoor spaces into functional, beautiful environments. From architectural pavers to retaining walls, every element is engineered for permanence.',
          scopeItems: ['Architectural paver systems', 'Retaining wall construction', 'Outdoor living spaces', 'Walkway & pathway design', 'Drainage integration', 'ADA-compliant installations'],
          imageSrc: '/service-construction.png',
          imageTag: 'Hardscape',
        },
        {
          id: 'lighting',
          title: 'Landscape Lighting',
          description: 'Strategic outdoor lighting design that enhances safety, security, and after-hours curb appeal. We specify commercial-grade LED systems with smart controls for energy efficiency.',
          scopeItems: ['LED system design', 'Pathway & accent lighting', 'Security illumination', 'Smart control systems', 'Energy-efficient specifications', 'Maintenance programs'],
          imageSrc: '/service-construction.png',
          imageTag: 'Lighting',
        },
        {
          id: 'irrigation',
          title: 'Irrigation Renovations',
          description: 'Full irrigation system overhauls that dramatically reduce water waste while improving coverage. We upgrade to smart controllers, high-efficiency heads, and integrate recycled water systems where available.',
          scopeItems: ['Smart controller upgrades', 'High-efficiency head replacement', 'Drip system installation', 'Recycled water integration', 'Water usage analytics', 'Seasonal adjustment programs'],
          imageSrc: '/service-construction.png',
          imageTag: 'Irrigation',
        },
      ]}
      ctaTitle="Planning a landscape construction project?"
      ctaSub="Our construction division delivers commercial-grade installations with architectural precision."
    />
  )
}
