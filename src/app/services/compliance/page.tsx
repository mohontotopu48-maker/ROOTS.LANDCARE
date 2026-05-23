'use client'
import PillarPage from '@/components/pillar-page'

export default function CompliancePage() {
  return (
    <PillarPage
      eyebrow="Compliance Division"
      headline="Water Compliance & Environmental Services"
      subheadline="Comprehensive water management and environmental compliance services that protect your property from regulatory risk while optimizing resource efficiency."
      heroImage="/service-compliance.png"
      sections={[
        {
          id: 'water-auditing',
          title: 'Water Auditing',
          description: 'Comprehensive irrigation audits that identify waste, quantify savings, and create actionable improvement plans. Our certified auditors deliver the documentation you need for compliance and budget justification.',
          scopeItems: ['System efficiency analysis', 'Distribution uniformity testing', 'Flow rate measurement', 'Savings projections', 'Compliance documentation', 'ROI calculations'],
          imageSrc: '/service-compliance.png',
          imageTag: 'Water Auditing',
        },
        {
          id: 'recycled-water',
          title: 'Recycled Water Systems',
          description: 'Full-service recycled water integration that meets California Title 22 requirements while reducing your potable water usage by up to 80%. We handle the conversion from planning through ongoing management.',
          scopeItems: ['Title 22 compliance', 'System conversion planning', 'Cross-connection testing', 'Signage & labeling', 'Ongoing monitoring', 'Regulatory reporting'],
          imageSrc: '/service-compliance.png',
          imageTag: 'Recycled Water',
        },
        {
          id: 'tree-care',
          title: 'Tree Health Care',
          description: 'Certified arborist services that protect your tree assets — often the most valuable landscape element on your property. From pruning to pest management, we extend tree lifespan and manage risk.',
          scopeItems: ['Certified arborist assessments', 'Pruning & structural care', 'Pest & disease management', 'Root zone protection', 'Risk assessment reports', 'Replacement planning'],
          imageSrc: '/service-compliance.png',
          imageTag: 'Tree Care',
        },
        {
          id: 'drought-defense',
          title: 'Drought Defense',
          description: 'Proactive drought preparedness programs that keep your property compliant and visually strong through water restrictions. We build resilience into your landscape before drought hits.',
          scopeItems: ['Drought contingency planning', 'Water budget optimization', 'Drought-tolerant conversions', 'Smart irrigation scheduling', 'Regulatory compliance tracking', 'Recovery programs'],
          imageSrc: '/service-compliance.png',
          imageTag: 'Drought Defense',
        },
      ]}
      ctaTitle="Concerned about water compliance?"
      ctaSub="Our compliance division ensures your property meets every regulation while maximizing water efficiency."
    />
  )
}
