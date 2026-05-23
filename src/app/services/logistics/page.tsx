'use client'
import PillarPage from '@/components/pillar-page'

export default function LogisticsPage() {
  return (
    <PillarPage
      eyebrow="Logistics Division"
      headline="Day Porting & Property Logistics"
      subheadline="Proactive daily property management with instant issue reporting and complete logistical support — ensuring your commercial space makes a flawless impression from dawn to dusk."
      heroImage="/service-dayporting.png"
      sections={[
        {
          id: 'day-porting',
          title: 'Day Porting',
          description: 'Dedicated on-site personnel who maintain your property throughout the business day. Our day porters are trained ambassadors who keep common areas pristine, respond to incidents in real-time, and represent your property standards with professionalism.',
          scopeItems: ['Dedicated on-site personnel', 'Common area maintenance', 'Real-time incident response', 'Lobby & entrance upkeep', 'Parking structure patrols', 'Tenant request coordination'],
          imageSrc: '/service-dayporting.png',
          imageTag: 'Day Porting',
        },
        {
          id: 'graffiti',
          title: 'Graffiti Removal',
          description: 'Rapid-response graffiti abatement that protects your property value and neighborhood standing. Our specialized removal techniques work on all surfaces without substrate damage — typically within 24 hours of reporting.',
          scopeItems: ['24-hour response guarantee', 'Multi-surface removal techniques', 'Anti-graffiti coatings', 'Photo documentation', 'Recurring patrol checks', 'Substrate-safe cleaning methods'],
          imageSrc: '/service-dayporting.png',
          imageTag: 'Graffiti Removal',
        },
        {
          id: 'trash-hauling',
          title: 'Bulk Trash Hauling',
          description: 'Scheduled and on-demand bulk waste removal for commercial properties. From tenant move-outs to construction debris, we handle the logistics so your property never accumulates unsightly waste.',
          scopeItems: ['Scheduled pickup programs', 'On-demand removal service', 'Tenant move-out cleanup', 'Construction debris removal', 'Recycling & donation sorting', 'Enclosure area maintenance'],
          imageSrc: '/service-dayporting.png',
          imageTag: 'Trash Hauling',
        },
        {
          id: 'monitoring',
          title: 'Property Monitoring',
          description: 'Proactive surveillance of your property condition with instant reporting. Our monitoring teams identify issues before they become problems — from irrigation breaks to safety hazards.',
          scopeItems: ['Daily property walks', 'Instant photo reporting', 'Irrigation break detection', 'Safety hazard identification', 'Maintenance issue logging', 'Tenant communication support'],
          imageSrc: '/service-dayporting.png',
          imageTag: 'Monitoring',
        },
      ]}
      ctaTitle="Need reliable daily property logistics?"
      ctaSub="Our logistics division keeps your commercial space impeccable — every hour of every business day."
    />
  )
}
