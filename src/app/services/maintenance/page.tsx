'use client'
import PillarPage from '@/components/pillar-page'

export default function MaintenancePage() {
  return (
    <PillarPage
      eyebrow="Maintenance Division"
      headline="Commercial Landscape Maintenance"
      subheadline="Full-spectrum commercial landscape care with precision turf management, sustainable mulching, and intelligent field rotation — engineered for property managers who demand measurable results."
      heroImage="/service-maintenance.png"
      sections={[
        {
          id: 'lawn-turf',
          title: 'Lawn & Turf Care',
          description: 'Our precision turf management program delivers year-round green coverage through scientific soil analysis, custom fertilizer blends, and integrated pest management. Every blade is accounted for — because first impressions start at the curb.',
          scopeItems: ['Weekly mowing & edging', 'Seasonal aeration & overseeding', 'Custom fertilization programs', 'Integrated pest management', 'Disease monitoring & treatment', 'Soil pH balancing'],
          imageSrc: '/service-maintenance.png',
          imageTag: 'Turf Care',
        },
        {
          id: 'mulching',
          title: 'Mulching Services',
          description: 'Strategic mulch application that does more than look good — it conserves soil moisture, suppresses weeds, and regulates root temperature. We specify the right material, depth, and coverage for each zone on your property.',
          scopeItems: ['Bark & wood chip application', 'Moisture retention engineering', 'Weed suppression barriers', 'Root temperature regulation', 'Seasonal refresh cycles', 'Organic material sourcing'],
          imageSrc: '/service-maintenance.png',
          imageTag: 'Mulching',
        },
        {
          id: 'field-rotation',
          title: 'Field Rotation Mapping',
          description: 'Data-driven field management that prevents turf degradation through strategic use rotation. We map high-traffic zones, schedule recovery periods, and maintain consistent playability across all surfaces.',
          scopeItems: ['Traffic pattern analysis', 'Zone rotation scheduling', 'Recovery period management', 'Surface compaction monitoring', 'Playability standards', 'Seasonal adjustment protocols'],
          imageSrc: '/service-maintenance.png',
          imageTag: 'Field Rotation',
        },
        {
          id: 'groundcover',
          title: 'Groundcover Precision',
          description: 'Low-maintenance groundcover solutions that reduce water usage while maintaining visual density and erosion control. We select species that thrive in your microclimate and deliver year-round coverage.',
          scopeItems: ['Species selection & installation', 'Erosion control engineering', 'Water reduction planning', 'Density maintenance', 'Microclimate optimization', 'Year-round coverage assurance'],
          imageSrc: '/service-maintenance.png',
          imageTag: 'Groundcover',
        },
      ]}
      ctaTitle="Ready to elevate your maintenance standard?"
      ctaSub="Our maintenance division protects and enhances every square foot of your commercial property."
    />
  )
}
