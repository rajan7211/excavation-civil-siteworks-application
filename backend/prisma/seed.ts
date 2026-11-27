import { PrismaClient, Role, EquipmentAvailability } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // 1. Seed Super Admin User
  const adminEmail = 'admin@ecs.com';
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash('Admin@12345', 10);
    await prisma.user.create({
      data: {
        email: adminEmail,
        name: 'ECS Super Admin',
        passwordHash,
        role: Role.SUPER_ADMIN,
        isActive: true,
      },
    });
    console.log(`✅ Super Admin created: ${adminEmail} (Password: Admin@12345)`);
  } else {
    console.log(`ℹ️ Super Admin already exists: ${adminEmail}`);
  }

  // 2. Seed Default Site Settings (MITG Branding)
  const settings = [
    { key: 'company_name', value: 'Machinery Inter Trade Group Inc.', group: 'general' },
    { key: 'short_name', value: 'MITG', group: 'branding' },
    { key: 'tagline', value: 'Heavy Equipment Built to Work', group: 'general' },
    {
      key: 'sub_tagline',
      value: 'Quality used and new construction machinery shipped worldwide from our Medley, Florida yard.',
      group: 'general',
    },
    { key: 'phone', value: '(645) 246-5248', group: 'contact' },
    { key: 'email', value: 'info@machineryintertrade.com', group: 'contact' },
    { key: 'whatsapp_number', value: '(645) 246-5248', group: 'contact' },
    { key: 'address', value: '8145 NW 93rd St, Medley, FL 33166', group: 'contact' },
    { key: 'business_hours', value: 'Mon – Fri: 8:00 AM – 6:00 PM | Saturday: by appointment', group: 'contact' },
    {
      key: 'google_maps_url',
      value: 'https://maps.google.com/?q=8145+NW+93rd+St,+Medley,+FL+33166',
      group: 'contact',
    },
    { key: 'copyright', value: '© 2026 Machinery Inter Trade Group Inc. All Rights Reserved.', group: 'branding' },
  ];

  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: { value: s.value, group: s.group },
      create: s,
    });
  }
  console.log('✅ Site settings seeded');

  // 3. Seed Core Services matching Screenshot 5 (MITG Full Service Dealer)
  const services = [
    {
      title: 'Equipment Sourcing',
      slug: 'equipment-sourcing',
      shortDescription:
        'Tell us what you need. We find the right machine at the right price.',
      description:
        'Tell us what you need. We find the right machine at the right price through our global network of verified dealers, auctions, and enterprise fleet liquidations.',
      category: 'Sourcing',
      coverImage: '/images/mitg/cat-336-excavator.jpg',
      featured: true,
      isPublished: true,
      order: 1,
      seoTitle: 'Heavy Equipment Sourcing | MITG',
      seoDescription: 'Find quality used and new heavy construction machinery at fair wholesale pricing.',
    },
    {
      title: 'Worldwide Export',
      slug: 'worldwide-export',
      shortDescription:
        'Full export documentation, port handling and shipping logistics.',
      description:
        'Full export documentation, port handling, RoRo (Roll-on/Roll-off), container dismantling, and customs clearance logistics to over 40 countries across Latin America, the Caribbean, Europe, and Africa.',
      category: 'Export',
      coverImage: '/images/mitg/volvo-a40g-dump-truck.jpg',
      featured: true,
      isPublished: true,
      order: 2,
      seoTitle: 'Worldwide Heavy Equipment Export | MITG',
      seoDescription: 'Export logistics, port clearance and ocean freight shipping from Port of Miami.',
    },
    {
      title: 'Local Delivery',
      slug: 'local-delivery',
      shortDescription:
        'Lowboy and flatbed delivery throughout Florida and the Southeast.',
      description:
        'Lowboy and flatbed transport trailers providing prompt job-site delivery throughout Florida and the Southeastern United States.',
      category: 'Transport',
      coverImage: '/images/mitg/grove-rt540e-crane.jpg',
      featured: true,
      isPublished: true,
      order: 3,
      seoTitle: 'Local Heavy Hauling & Delivery | MITG',
      seoDescription: 'Prompt job-site delivery across Florida with specialized lowboy trailers.',
    },
    {
      title: 'Inspection & Service',
      slug: 'inspection-service',
      shortDescription:
        'Pre-delivery inspections and in-house mechanical service.',
      description:
        'Pre-delivery 50-point inspections and in-house mechanical servicing by certified heavy machinery technicians before any machine leaves our yard.',
      category: 'Service',
      coverImage: '/images/mitg/cat-966m-loader.jpg',
      featured: true,
      isPublished: true,
      order: 4,
      seoTitle: 'Machinery Inspection & Service | MITG',
      seoDescription: '50-point mechanical and hydraulic inspection for reliable job-site readiness.',
    },
    {
      title: 'Financing Options',
      slug: 'financing-options',
      shortDescription:
        'We work with leading lenders to help you close the deal.',
      description:
        'We work with leading commercial lenders and capital partners to provide tailored equipment financing, leasing, and seasonal payment structures.',
      category: 'Financing',
      coverImage: '/images/mitg/komatsu-d65-dozer.jpg',
      featured: true,
      isPublished: true,
      order: 5,
      seoTitle: 'Heavy Equipment Financing & Leasing | MITG',
      seoDescription: 'Competitive commercial equipment financing and quick credit approvals.',
    },
    {
      title: 'Trade-Ins Welcome',
      slug: 'trade-ins-welcome',
      shortDescription:
        'Upgrade your fleet — we buy used machinery in any condition.',
      description:
        'Upgrade your fleet — we buy used construction machinery in any condition and offer aggressive trade-in allowances toward your next purchase.',
      category: 'Trade-In',
      coverImage: '/images/mitg/bobcat-s770-skid-steer.jpg',
      featured: true,
      isPublished: true,
      order: 6,
      seoTitle: 'Equipment Trade-In & Buyback | MITG',
      seoDescription: 'Upgrade your fleet with fair cash trade-in values within 24 hours.',
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }
  console.log(`✅ Seeded ${services.length} services`);

  // 4. Seed Core Equipment (Exact MITG Fleet from Screenshots)
  const equipmentList = [
    {
      name: 'CAT 336 Hydraulic Excavator',
      slug: 'cat-336-hydraulic-excavator',
      category: 'Excavators',
      description:
        'Heavy-duty 36-ton hydraulic excavator equipped with high-reach boom, hydraulic quick coupler, and integrated Grade Assist 2D technology.',
      image: '/images/mitg/cat-336-excavator.jpg',
      specifications: {
        Year: '2021',
        Hours: '3,200 hrs',
        OperatingWeight: '37,200 kg',
        EnginePower: '311 HP',
        MaxDiggingDepth: '8.2 m',
        BucketCapacity: '2.28 m³',
      },
      availability: EquipmentAvailability.AVAILABLE,
      order: 1,
    },
    {
      name: 'Komatsu D65 Crawler Dozer',
      slug: 'komatsu-d65-crawler-dozer',
      category: 'Bulldozers',
      description:
        'Hydrostatic crawler bulldozer featuring semi-U blade, hydraulic pitch, and heavy multi-shank ripper for tough rocky terrain.',
      image: '/images/mitg/komatsu-d65-dozer.jpg',
      specifications: {
        Year: '2020',
        Hours: '4,100 hrs',
        OperatingWeight: '20,500 kg',
        EnginePower: '217 HP',
        BladeCapacity: '5.6 m³',
        TrackShoeWidth: '610 mm',
      },
      availability: EquipmentAvailability.AVAILABLE,
      order: 2,
    },
    {
      name: 'CAT 966M Wheel Loader',
      slug: 'cat-966m-wheel-loader',
      category: 'Loaders',
      description:
        'High-production medium wheel loader with lockup clutch torque converter, heavy counterweight, and quick-attach general purpose bucket.',
      image: '/images/mitg/cat-966m-loader.jpg',
      specifications: {
        Year: '2022',
        Hours: '1,850 hrs',
        OperatingWeight: '23,220 kg',
        EnginePower: '307 HP',
        BucketCapacity: '4.2 m³',
        BreakoutForce: '173 kN',
      },
      availability: EquipmentAvailability.AVAILABLE,
      order: 3,
    },
    {
      name: 'Volvo A40G Articulated Dump Truck',
      slug: 'volvo-a40g-articulated-dump-truck',
      category: 'Dump Trucks',
      description:
        'High-capacity 40-ton articulated hauler with automatic traction control (ATC), all-terrain bogies, and rapid hydraulic body dump cycles.',
      image: '/images/mitg/volvo-a40g-dump-truck.jpg',
      specifications: {
        Year: '2019',
        Hours: '5,600 hrs',
        PayloadCapacity: '39,000 kg (43 Tonnes)',
        EngineOutput: '476 HP',
        BodyCapacity: '24.0 m³',
        Drivetrain: '6x6 Articulated',
      },
      availability: EquipmentAvailability.AVAILABLE,
      order: 4,
    },
    {
      name: 'Bobcat S770 Skid Steer Loader',
      slug: 'bobcat-s770-skid-steer-loader',
      category: 'Loaders',
      description:
        'Vertical lift-path skid-steer loader designed for maximum reach at full lift height, high-flow hydraulics, and enclosed climate cab.',
      image: '/images/mitg/bobcat-s770-skid-steer.jpg',
      specifications: {
        Year: '2022',
        Hours: '920 hrs',
        RatedOperatingCapacity: '1,569 kg',
        EnginePower: '92 HP',
        OperatingWeight: '4,162 kg',
        TravelSpeed: '19.8 km/h',
      },
      availability: EquipmentAvailability.AVAILABLE,
      order: 5,
    },
    {
      name: 'Grove RT540E Rough Terrain Mobile Crane',
      slug: 'grove-rt540e-mobile-crane',
      category: 'Cranes',
      description:
        '40-ton rough-terrain hydraulic crane equipped with 4-section full power boom, 4-wheel multi-mode steering, and dual axis electric joystick controls.',
      image: '/images/mitg/grove-rt540e-crane.jpg',
      specifications: {
        Year: '2018',
        Hours: '6,400 hrs',
        MaxLiftCapacity: '40 Tonnes',
        BoomLength: '31.0 m (102 ft)',
        EnginePower: '160 HP Cummins',
        OutriggerSpan: '6.1 m',
      },
      availability: EquipmentAvailability.AVAILABLE,
      order: 6,
    },
  ];

  for (const eq of equipmentList) {
    await prisma.equipment.upsert({
      where: { slug: eq.slug },
      update: eq,
      create: eq,
    });
  }
  console.log(`✅ Seeded ${equipmentList.length} equipment items`);

  // 5. Seed Core Projects
  const projects = [
    {
      title: 'Residential Custom Home Pad & Utility Trenching',
      slug: 'residential-custom-home-pad',
      description:
        'Full site preparation, basement dig, foundation backfilling, and utility trenching for custom residential developments.',
      location: 'Kitsap County, WA',
      category: 'Residential',
      client: 'Cascade Custom Homes',
      coverImage: '/images/lalonde_slider_1.png',
      featured: true,
      isPublished: true,
      order: 1,
      seoTitle: 'Residential Custom Home Earthworks | ECS',
      seoDescription: 'Residential foundation excavation and driveway grading.',
    },
    {
      title: 'Commercial Logistics Center Foundation Sitework',
      slug: 'commercial-logistics-center-foundation',
      description:
        '15-acre commercial sitework including mass grading, retention basin construction, and structural foundation pad preparation.',
      location: 'Bremerton Industrial Park, WA',
      category: 'Commercial',
      client: 'Apex Industrial Logistics',
      coverImage: '/images/lalonde_slider_2.png',
      featured: true,
      isPublished: true,
      order: 2,
      seoTitle: 'Commercial Foundation Sitework | ECS',
      seoDescription: 'Commercial site grading and structural foundation pads.',
    },
    {
      title: 'Municipal Road Widening & Storm Drainage Corridor',
      slug: 'municipal-road-widening-corridor',
      description:
        'Deep sewer trenching, culvert installations, sub-base laser grading, and utility relocation across active roadway corridors.',
      location: 'Northwest District, WA',
      category: 'Civil',
      client: 'Department of Transportation',
      coverImage: '/images/lalonde_slider_3.png',
      featured: true,
      isPublished: true,
      order: 3,
      seoTitle: 'Municipal Civil Infrastructure Sitework | ECS',
      seoDescription: 'Road excavation, storm drainage, and public infrastructure earthmoving.',
    },
    {
      title: 'Wetland Bio-Swale & Soil Remediation Project',
      slug: 'wetland-bioswale-soil-remediation',
      description:
        'Eco-sensitive earthmoving, slope stabilization, bio-retention pond construction, and silt containment near active waterways.',
      location: 'Olympic Peninsula, WA',
      category: 'Environmental',
      client: 'Regional Environmental Protection Board',
      coverImage: '/images/lalonde_slider_4.png',
      featured: true,
      isPublished: true,
      order: 4,
      seoTitle: 'Environmental Wetland Sitework & Remediation | ECS',
      seoDescription: 'Eco-conscious wetland sitework and soil remediation.',
    },
  ];

  for (const p of projects) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }
  console.log(`✅ Seeded ${projects.length} featured projects`);

  // 6. Seed Page SEO
  const seoPages = [
    {
      pageSlug: 'home',
      title: 'ECS — Excavation and Civil Siteworks | Premier Earthmoving & Site Preparation',
      metaDescription:
        'Providing industry-leading excavation, earthwork, civil infrastructure, residential, commercial, and environmental siteworks.',
      keywords: 'excavation, civil siteworks, earthmoving, foundation digging, land clearing, road construction',
    },
    {
      pageSlug: 'about',
      title: 'About Us | ECS — Excavation and Civil Siteworks',
      metaDescription:
        'Learn about ECS, our history, expert crew, modern heavy equipment fleet, and steadfast commitment to safety and quality.',
      keywords: 'about ECS, excavation company, civil contractors, construction safety',
    },
    {
      pageSlug: 'services',
      title: 'Services | ECS — Excavation and Civil Siteworks',
      metaDescription:
        'Explore our full suite of residential, commercial, civil, and environmental earthworks and excavation solutions.',
      keywords: 'excavation services, earthwork, site prep, foundation, land clearing',
    },
    {
      pageSlug: 'projects',
      title: 'Our Projects | ECS Portfolio',
      metaDescription:
        'Browse our completed and ongoing projects across civil infrastructure, commercial site prep, and residential subdivisions.',
      keywords: 'excavation portfolio, construction projects, civil engineering work',
    },
    {
      pageSlug: 'equipment',
      title: 'Equipment Fleet | ECS Modern Heavy Machinery',
      metaDescription:
        'Explore our state-of-the-art heavy machinery including hydraulic excavators, bulldozers, wheel loaders, and vibratory rollers.',
      keywords: 'excavator, bulldozer, backhoe loader, dump truck, roller fleet',
    },
    {
      pageSlug: 'contact',
      title: 'Contact Us | ECS — Excavation and Civil Siteworks',
      metaDescription:
        'Get in touch with the ECS team for consultations, site inspections, and direct project enquiries.',
      keywords: 'contact excavation company, civil siteworks phone, ECS address',
    },
    {
      pageSlug: 'quote',
      title: 'Get a Quote | ECS — Excavation and Civil Siteworks',
      metaDescription:
        'Request a detailed, fast, and competitive quotation for your excavation and civil engineering project.',
      keywords: 'request quote, excavation cost, civil sitework estimate',
    },
  ];

  for (const page of seoPages) {
    await prisma.pageSEO.upsert({
      where: { pageSlug: page.pageSlug },
      update: page,
      create: page,
    });
  }
  console.log(`✅ Seeded SEO for ${seoPages.length} pages`);

  console.log('🎉 Database seed complete!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
