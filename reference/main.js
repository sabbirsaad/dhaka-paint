/**
 * MR. COLOR - PROFESSIONAL PAINTING & WATERPROOFING SOLUTIONS
 * Main JavaScript Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. LANGUAGE TRANSLATION DICTIONARY (Bilingual: EN & BN)
  // ==========================================================================
  const translations = {
    en: {
      // Top Bar
      top_helpline: 'Helpline: +880 1620-565801',
      top_whatsapp: 'WhatsApp Us',
      top_service_area: 'Service Available: Dhaka, Chittagong, Sylhet & All BD',
      top_free_quote: 'Free Site Inspection & Laser Estimate',

      // Navbar
      nav_home: 'Home',
      nav_services: 'Our Services',
      nav_calculator: 'Cost Calculator',
      nav_process: 'How It Works',
      nav_why_us: 'Why Us',
      nav_visualizer: 'Color Studio',
      nav_gallery: 'Recent Works',
      nav_faqs: 'FAQs',
      nav_contact: 'Contact',
      nav_book_btn: 'Book Free Inspection',

      // Dropdown services
      srv_interior_title: 'Interior Painting',
      srv_exterior_title: 'Exterior Painting',
      srv_waterproofing_title: 'Waterproofing & Damp Proof',
      srv_epoxy_title: 'Epoxy Flooring',
      srv_polishing_title: 'Surface Polishing',
      srv_cleaning_title: 'Tile Grouting & Deep Clean',

      // Hero Section
      hero_badge: 'Bangladesh\'s Most Trusted Painting Platform',
      hero_title_part1: 'Painting Your Vision With ',
      hero_title_highlight: 'Precision & Perfection',
      hero_subtitle: 'Mr. Color brings you Bangladesh\'s finest online painting experience. Planned meticulously within your budget, executed by certified masters with 2 Years Written Warranty.',
      hero_btn_book: 'Schedule Free Site Visit',
      hero_btn_calc: 'Calculate Paint Cost',
      hero_trust_warranty: '2 Years Warranty',
      hero_trust_warranty_sub: 'Official Service Guarantee',
      hero_trust_laser: 'Laser Measurement',
      hero_trust_laser_sub: 'Accurate to the millimeter',
      hero_trust_cleanup: 'Post-Paint Clean',
      hero_trust_cleanup_sub: 'Zero mess left behind',
      hero_stat_homes: '1,250+ Happy Homes',
      hero_stat_rating: '4.9/5 Average Rating',
      hero_floating_badge: 'Berger & Asian Paints Certified',

      // Calculator Section
      calc_tag: 'Instant Cost Estimator',
      calc_title: 'Plan Your Painting Budget In Seconds',
      calc_subtitle: 'Transparent estimation for materials, primer, putty, labor, supervision, and post-clean. No hidden charges!',
      calc_step1: 'Select Service Type',
      calc_step2: 'Property Size / Wall Area',
      calc_step3: 'Choose Paint Quality',
      calc_opt_repaint: 'Repainting (Interior)',
      calc_opt_fresh: 'Fresh Painting',
      calc_opt_exterior: 'Exterior Weathercoat',
      calc_opt_waterproof: 'Waterproofing & Damp',
      calc_opt_epoxy: 'Epoxy Flooring',
      calc_opt_polish: 'Surface Polishing',
      calc_size_label: 'Estimated Carpet / Floor Area:',
      calc_preset_1bhk: '1 BHK (650 sft)',
      calc_preset_2bhk: '2 BHK (1050 sft)',
      calc_preset_3bhk: '3 BHK (1450 sft)',
      calc_preset_4bhk: '4 BHK (2100 sft)',
      calc_preset_duplex: 'Duplex (3200 sft)',
      calc_grade_economy: 'Economy Grade',
      calc_grade_economy_desc: 'Standard distemper/acrylic. Budget friendly.',
      calc_grade_premium: 'Premium Emulsion',
      calc_grade_premium_desc: 'Luxury smooth sheen, stain-resistant, washable.',
      calc_grade_luxury: 'Royal Luxury & Silk',
      calc_grade_luxury_desc: 'Teflon coated, high gloss, anti-bacterial finish.',
      calc_sum_title: 'Project Cost Estimate',
      calc_sum_subtitle: 'All-inclusive materials + labor package',
      calc_sum_est_label: 'Estimated Investment Range',
      calc_sum_note: '*Final price determined after free on-site laser inspection',
      calc_row_area: 'Total Paintable Wall Area:',
      calc_row_paint: 'Estimated Paint Required:',
      calc_row_prep: 'Surface Prep & Putty:',
      calc_row_supervision: 'Dedicated Project Manager:',
      calc_row_warranty: 'Service Warranty:',
      calc_val_included: 'Included Free',
      calc_val_2yrs: '2 Years Written',
      calc_perk1: '100% genuine Berger, Asian Paints, Nippon',
      calc_perk2: 'Heavy duty plastic floor & furniture masking',
      calc_perk3: 'Basic post-project cleanup included',
      calc_btn_book: 'Book Free Site Visit for This Estimate',

      // Services Section
      srv_tag: 'Our Core Expertise',
      srv_title: 'Complete Property Beautification & Protection',
      srv_subtitle: 'From single-room refresh to complete high-rise exterior weatherproofing, Mr. Color provides end-to-end perfection.',
      srv_desc_interior: 'Smooth, durable, and vibrant interior walls with dust-free machine sanding, 2 coats of putty, primer, and rich emulsion finish.',
      srv_desc_exterior: 'Weather-resistant barrier coating designed for Bangladesh\'s extreme monsoon and heat. Prevents cracks, algae, and UV damage.',
      srv_desc_waterproof: 'Scientific damp proofing for roofs, parapets, bathrooms, and seepage-prone walls. 100% moisture stoppage guarantee.',
      srv_desc_epoxy: 'High-gloss, seamless, slip-resistant 3D and metallic epoxy flooring. Ideal for modern apartments, showrooms, and garages.',
      srv_desc_polishing: 'Crystallization polishing for Italian marble, granite buffing, and premium duco/lacquer polishing for wooden doors & furniture.',
      srv_desc_cleaning: 'Anti-fungal tile grouting repair and post-renovation heavy deep cleaning. Leaves your floors and bathrooms sparkling clean.',
      srv_feat_int1: 'Free color shade matching',
      srv_feat_int2: 'Dust-free sanding technology',
      srv_feat_int3: 'Washable luxury finishes',
      srv_feat_ext1: 'Rain & monsoon protection',
      srv_feat_ext2: 'Anti-fungal & crack sealing',
      srv_feat_ext3: 'High UV resistance',
      srv_feat_wp1: 'Positive & negative pressure sealing',
      srv_feat_wp2: 'Roof heat reflective coating',
      srv_feat_wp3: 'Up to 5 years damp warranty',
      srv_feat_ep1: 'Zero joint seamless finish',
      srv_feat_ep2: 'Chemical & stain resistant',
      srv_feat_ep3: 'Heavy traffic load capacity',
      srv_feat_pl1: 'Mirror finish marble buffing',
      srv_feat_pl2: 'Scratch & stain removal',
      srv_feat_pl3: 'Duco & melamine wood polish',
      srv_feat_cl1: 'Epoxy grout joint filling',
      srv_feat_cl2: 'Paint splatter acid wash',
      srv_feat_cl3: 'Hygienic sanitization',
      srv_btn_quote: 'Request Quote',

      // Process Section
      proc_tag: 'Hassle-Free Experience',
      proc_title: 'Our 4-Step Effortless Process',
      proc_subtitle: 'You sit back and relax while our certified supervisors and painters transform your spaces.',
      proc_s1_title: '1. Book Site Visit',
      proc_s1_desc: 'Schedule online or via WhatsApp. Our team arrives on your chosen date & time completely free of charge.',
      proc_s2_title: '2. Laser Measurement',
      proc_s2_desc: 'We measure walls with high-precision digital laser tools and hand you a crystal-clear itemized budget.',
      proc_s3_title: '3. Masking & Painting',
      proc_s3_desc: 'We shield every sofa, appliance, and floor tile with heavy plastic. Certified painters apply flawless coats.',
      proc_s4_title: '4. Quality Check & Clean',
      proc_s4_desc: 'Project manager audits every corner, deep cleans paint residue, and hands over your 2-Year Warranty card.',

      // Why Us Section
      why_tag: 'Why Mr. Color',
      why_title: 'What Makes Us The #1 Painting Choice',
      why_subtitle: 'We treat your home with the utmost care, transparency, and architectural precision.',
      why_f1_title: 'Affordable & Transparent',
      why_f1_desc: 'Zero hidden costs. Materials, primer, labor, and cleanup are all bound in a single transparent package.',
      why_f2_title: '2 Years Written Warranty',
      why_f2_desc: 'Official warranty coverage against peeling, flaking, and blistering on all premium interior & exterior jobs.',
      why_f3_title: 'Trained & Verified Painters',
      why_f3_desc: 'Police background verified, courteous, and factory trained by top paint brands in Bangladesh.',
      why_f4_title: 'Laser Measurement',
      why_f4_desc: 'Digital laser area measurement guarantees you only pay for the exact surface square footage.',
      why_f5_title: 'Dedicated Supervisor',
      why_f5_desc: 'One single point of contact (POC) oversees safety, timeline, and quality so you never have to supervise.',
      why_f6_title: 'Free Color Consultation',
      why_f6_desc: 'Our in-house design experts help you pick the ideal color palettes for lighting and room dimensions.',
      why_f7_title: 'Zero Mess & Clean Finish',
      why_f7_desc: 'Full floor and furniture masking before work, plus spotless post-painting cleaning before handover.',
      why_f8_title: 'Guaranteed On-Time',
      why_f8_desc: 'We agree on project completion dates in writing and deliver on time with dedicated multi-painter crews.',

      // Color Studio Visualizer
      vis_tag: 'Mr. Color Studio',
      vis_title: 'Explore Trending Bangladeshi Color Palettes',
      vis_subtitle: 'Click below to visualize how these trending shades reflect across modern living room accent walls.',
      vis_wall_label: 'Interactive Accent Wall Preview',
      vis_side_title: 'Choose Your Mood',
      vis_side_desc: 'Select from our hand-picked Berger & Asian Paints Bangladesh popular shades. Our color experts will bring sample patches directly to your doorstep!',
      vis_btn_sample: 'Order Free Color Shade Card',

      // Gallery / Portfolio
      gal_tag: 'Our Portfolio',
      gal_title: 'Recent Projects Transformed By Mr. Color',
      gal_subtitle: 'Take a look at some of our recently delivered residential apartments, luxury villas, and commercial spaces across Dhaka.',
      gal_filter_all: 'All Projects',
      gal_filter_int: 'Interior Paint',
      gal_filter_ext: 'Exterior Paint',
      gal_filter_wp: 'Waterproofing',
      gal_filter_ep: 'Epoxy & Polish',

      // Partners
      part_title: 'Authorized Paint Brand Partners:',

      // Testimonials
      test_tag: 'Client Testimonials',
      test_title: 'Loved By 1,200+ Homeowners & Architects',
      test_subtitle: 'Read genuine feedback from clients who trusted Mr. Color with their valuable properties.',
      test_q1: '"Mr. Color painted my 3-bedroom apartment in Gulshan within just 4 days. The supervisor ensured complete masking of my wooden furniture, and the walls look stunning. The 2-year warranty gives huge peace of mind!"',
      test_a1_name: 'Tanvir Ahmed',
      test_a1_loc: 'Gulshan 2, Dhaka • 3 BHK Luxury Interior',
      test_q2: '"We had severe rainwater seepage and damp patches on our rooftop and master bedroom. Mr. Color\'s waterproofing team stopped the leak completely. Very courteous and clean work!"',
      test_a2_name: 'Nusrat Jahan',
      test_a2_loc: 'Uttara Sector 7, Dhaka • Waterproofing & Paint',
      test_q3: '"The metallic epoxy floor they did for my design studio in Dhanmondi is breathtaking. All our clients ask who did it. Transparent pricing, no bargaining hassle, true professionals."',
      test_a3_name: 'Architect Rafiqul Islam',
      test_a3_loc: 'Dhanmondi, Dhaka • Epoxy Flooring & Polish',

      // FAQ
      faq_tag: 'Got Questions?',
      faq_title: 'Frequently Asked Questions',
      faq_subtitle: 'Everything you need to know about our painting procedures, pricing, and warranty.',
      faq_q1: '1. Do you charge for the initial site visit?',
      faq_a1: 'No, absolutely not! Our site visits, digital laser area measurements, and color advice are 100% free with no obligation to book.',
      faq_q2: '2. Do you charge for estimates or price quotations?',
      faq_a2: 'No, we never charge for sending detailed itemized quotations. You will receive a transparent breakdown of materials, primer, putty, labor, and timeline for free.',
      faq_q3: '3. Do you provide color consultation services and what are the charges?',
      faq_a3: 'Yes! We provide complimentary color consultation, digital shade cards, and sample test patches on your walls at zero extra cost.',
      faq_q4: '4. Will there be a dedicated Point of Contact (POC) to address my concerns?',
      faq_a4: 'Yes. An assigned project supervisor is stationed at your premises throughout the project duration to manage painters, track progress, and update you daily.',
      faq_q5: '5. Do I need to buy paint and materials separately?',
      faq_a5: 'No! Mr. Color provides end-to-end turnkey packages. Our quotation includes genuine Berger/Asian Paints materials, putty, primer, masking films, labor, and post-project cleanup.',
      faq_q6: '6. How do you protect my furniture and floors from paint splashes?',
      faq_a6: 'Before opening a single paint can, our crew covers all your furniture, electronic appliances, and floors with heavy-duty drop sheets and premium masking tapes.',

      // CTA Banner
      cta_title: 'Ready To Give Your Walls The Luxury Treatment?',
      cta_subtitle: 'Book a free inspection today. Our expert supervisor will visit your location with laser measurement tools and shade cards.',
      cta_btn_book: 'Book Free Site Inspection',
      cta_btn_call: 'Call Helpline: +880 1620-565801',

      // Footer
      footer_desc: 'Mr. Color is Bangladesh\'s premier technology-driven painting, waterproofing, and surface makeover company. We deliver perfection with certified masters and written warranty.',
      footer_quick_links: 'Quick Links',
      footer_services_list: 'Our Services',
      footer_contact_title: 'Contact Us',
      footer_office_addr: 'Banasree, Dhaka, Bangladesh',
      footer_rights: '© 2026 Mr. Color Bangladesh. All rights reserved. Powered by <a href="https://www.facebook.com/ssorefulislam" target="_blank" rel="noopener noreferrer" style="color: var(--primary); font-weight: 600;">soreful islam</a>.',

      // Modal
      modal_title: 'Book Free Site Inspection & Laser Estimate',
      modal_subtitle: 'Enter your details below. Our supervisor will call within 30 minutes to confirm your preferred visit time.',
      modal_lbl_name: 'Your Full Name *',
      modal_lbl_phone: 'Phone Number (e.g. 017xxxxxxxx) *',
      modal_lbl_location: 'Area / Location in Bangladesh *',
      modal_lbl_service: 'Select Service Required *',
      modal_lbl_date: 'Preferred Inspection Date *',
      modal_lbl_notes: 'Additional Details (Apartment size, damp issues, etc.)',
      modal_btn_submit: 'Confirm Free Inspection Booking',
      modal_success_title: 'Appointment Request Received!',
      modal_success_msg: 'Thank you! Our supervisor will contact you shortly to confirm your free site visit.'
    },

    bn: {
      // Top Bar
      top_helpline: 'হেল্পলাইন: +৮৮০ ১৬২০-৫৬৫৮০১',
      top_whatsapp: 'হোয়াটসঅ্যাপে চ্যাট করুন',
      top_service_area: 'সেবা এলাকা: ঢাকা, চট্টগ্রাম, সিলেট ও সমগ্র বাংলাদেশ',
      top_free_quote: 'ফ্রি সাইট ভিজিট ও লেজার মেজারমেন্ট',

      // Navbar
      nav_home: 'হোম',
      nav_services: 'আমাদের সেবা',
      nav_calculator: 'খরচ ক্যালকুলেটর',
      nav_process: 'কাজের পদ্ধতি',
      nav_why_us: 'আমাদের বিশেষত্ব',
      nav_visualizer: 'কালার স্টুডিও',
      nav_gallery: 'সাম্প্রতিক কাজ',
      nav_faqs: 'সাধারণ প্রশ্ন',
      nav_contact: 'যোগাযোগ',
      nav_book_btn: 'ফ্রি সাইট ভিজিট বুক করুন',

      // Dropdown services
      srv_interior_title: 'ইন্টেরিয়র পেইন্টিং',
      srv_exterior_title: 'এক্সটেরিয়র পেইন্টিং',
      srv_waterproofing_title: 'ওয়াটারপ্রুফিং ও ড্যাম্প সমাধান',
      srv_epoxy_title: 'ইপক্সি ফ্লোরিং',
      srv_polishing_title: 'সারফেস পলিশিং',
      srv_cleaning_title: 'টাইলস গ্রাউটিং ও ডিপ ক্লিনিং',

      // Hero Section
      hero_badge: 'বাংলাদেশের সবচেয়ে নির্ভরযোগ্য পেশাদার পেইন্টিং প্ল্যাটফর্ম',
      hero_title_part1: 'আপনার স্বপ্নকে নির্ভুলভাবে ',
      hero_title_highlight: 'রঙিন করার বিশ্বস্ত সঙ্গী',
      hero_subtitle: 'Mr. Color নিয়ে এসেছে সেরা অনলাইন পেইন্টিং সেবা! বাজেটের মধ্যে নিখুঁত ফিনিশিং, ২ বছরের অফিসিয়াল ওয়ারেন্টি ও সম্পূর্ণ ঝামেলামুক্ত অভিজ্ঞতা।',
      hero_btn_book: 'ফ্রি সাইট ভিজিট বুক করুন',
      hero_btn_calc: 'পেইন্ট খরচ হিসাব করুন',
      hero_trust_warranty: '২ বছরের ওয়ারেন্টি',
      hero_trust_warranty_sub: 'অফিসিয়াল লিখিত গ্যারান্টি',
      hero_trust_laser: 'লেজার পরিমাপ',
      hero_trust_laser_sub: '১০০% সঠিক ডিজিটাল মেজারমেন্ট',
      hero_trust_cleanup: 'পোস্ট-পেইন্ট ক্লিন',
      hero_trust_cleanup_sub: 'কাজ শেষে পুঙ্খানুপুঙ্খ পরিষ্কার',
      hero_stat_homes: '১,২৫০+ সন্তুষ্ট গ্রাহক',
      hero_stat_rating: '৪.৯/৫ এভারেজ রেটিং',
      hero_floating_badge: 'বার্জার ও এশিয়ান পেইন্টস সার্টিফায়েড',

      // Calculator Section
      calc_tag: 'পেইন্টিং খরচ ক্যালকুলেটর',
      calc_title: 'কয়েক সেকেন্ডে আপনার বাজেট হিসাব করুন',
      calc_subtitle: 'রং, প্রাইমার, পুটি, লেবার, সুপারভিশন ও পোস্ট-ক্লিনিংসহ সম্পূর্ণ স্বচ্ছ প্রাইসিং। কোনো গোপন চার্জ নেই!',
      calc_step1: '১. সেবার ধরন নির্বাচন করুন',
      calc_step2: '২. ফ্ল্যাটের আয়তন / দেয়ালের ক্ষেত্রফল',
      calc_step3: '৩. রঙের মান ও ফিনিশিং নির্বাচন করুন',
      calc_opt_repaint: 'রি-পেইন্টিং (রং পরিবর্তন)',
      calc_opt_fresh: 'নতুন পেইন্টিং (পুটি সহ)',
      calc_opt_exterior: 'এক্সটেরিয়র ওয়েদারকোট',
      calc_opt_waterproof: 'ড্যাম্প ও ওয়াটারপ্রুফিং',
      calc_opt_epoxy: 'মডার্ন ইপক্সি ফ্লোর',
      calc_opt_polish: 'মার্বেল/উড পলিশিং',
      calc_size_label: 'আনুমানিক ফ্লোর / কার্পেট এরিয়া:',
      calc_preset_1bhk: '১ বিএইচকে (৬৫০ স্কয়ার ফিট)',
      calc_preset_2bhk: '২ বিএইচকে (১০৫০ স্কয়ার ফিট)',
      calc_preset_3bhk: '৩ বিএইচকে (১৪৫০ স্কয়ার ফিট)',
      calc_preset_4bhk: '৪ বিএইচকে (২১০০ স্কয়ার ফিট)',
      calc_preset_duplex: 'ডুপ্লেক্স (৩২০০ স্কয়ার ফিট)',
      calc_grade_economy: 'ইকোনমি গ্রেড',
      calc_grade_economy_desc: 'স্ট্যান্ডার্ড এক্রিলিক বা ডিসটেম্পার। বাজেট ফ্রেন্ডলি।',
      calc_grade_premium: 'প্রিমিয়াম ইমালশন',
      calc_grade_premium_desc: 'লাক্সারি সিল্ক ফিনিশ, ওয়াশেবল ও দীর্ঘস্থায়ী।',
      calc_grade_luxury: 'রয়্যাল লাক্সারি ও শাইন',
      calc_grade_luxury_desc: 'টেফলন কোটেড, অ্যান্টি-ব্যাকটেরিয়াল প্রিমিয়াম লুক।',
      calc_sum_title: 'আনুমানিক বাজেট সারাংশ',
      calc_sum_subtitle: 'রং + লেবার + পুটি + ক্লিনিং প্যাকেজ',
      calc_sum_est_label: 'সম্ভাব্য মোট খরচ (টাকায়)',
      calc_sum_note: '*ফ্রি সাইট ভিজিটে লেজার পরিমাপের পর চূড়ান্ত লিখিত কোটেশন দেওয়া হবে',
      calc_row_area: 'রং করার মোট দেয়ালের ক্ষেত্রফল:',
      calc_row_paint: 'প্রয়োজনীয় আনুমানিক রঙের পরিমাণ:',
      calc_row_prep: 'সারফেস প্রিপারেশন ও পুটি:',
      calc_row_supervision: 'ডেডিকেটেড প্রজেক্ট সুপারভাইজার:',
      calc_row_warranty: 'সার্ভিস ওয়ারেন্টি:',
      calc_val_included: 'সম্পূর্ণ ফ্রি প্যাকেজে অন্তর্ভুক্ত',
      calc_val_2yrs: '২ বছর লিখিত ওয়ারেন্টি',
      calc_perk1: '১০০% অরিজিনাল বার্জার / এশিয়ান পেইন্টস',
      calc_perk2: 'ফার্নিচার ও ফ্লোরে হেভি ড্রপ-শিট মাস্কিং',
      calc_perk3: 'কাজের শেষে সম্পূর্ণ বেসিক ক্লিনিং ফ্রি',
      calc_btn_book: 'এই বাজেটে ফ্রি সাইট ভিজিট বুক করুন',

      // Services Section
      srv_tag: 'আমাদের প্রধান সেবাসমূহ',
      srv_title: 'আপনার ভবনের সম্পূর্ণ সৌন্দর্য ও দীর্ঘস্থায়ী সুরক্ষা',
      srv_subtitle: 'একটি রুমের রিফ্রেশ থেকে শুরু করে বহুতল ভবনের এক্সটেরিয়র ওয়াটারপ্রুফিং — মিস্টার কালার দিচ্ছে সেরা সেবা।',
      srv_desc_interior: 'আমাদের ইন্টেরিয়র পেইন্টিং সেবা মসৃণ ও দীর্ঘস্থায়ী ফিনিশ নিশ্চিত করে। আধুনিক ডাস্ট-ফ্রি স্যান্ডিং ও নিখুঁত রঙের প্রয়োগে আপনার ঘর হবে উজ্জ্বল।',
      srv_desc_exterior: 'বাংলাদেশের অতিরিক্ত বৃষ্টিপাত ও রোদ থেকে আপনার ভবনের দীর্ঘস্থায়ী সুরক্ষা। ক্র্যাক ব্রিজিং ও অ্যান্টি-ফাঙ্গাল টেকনোলজি সহ ওয়েদারকোট।',
      srv_desc_waterproof: 'ছাদ, বাথরুম, প্যারাপেট ও দেয়ালের ড্যাম্প সমস্যার স্থায়ী বৈজ্ঞানিক সমাধান। পানি চুইয়ে পড়া ও লোনা ধরা সম্পূর্ণ বন্ধ করার নিশ্চয়তা।',
      srv_desc_epoxy: 'মজবুত, পিচ্ছিল-প্রতিরোধী ও আকর্ষণীয় ফিনিশিং। আধুনিক বাসা, শোরুম, গ্যারেজ বা বাণিজ্যিক স্পেসের জন্য টেকসই ইপক্সি ফ্লোরিং।',
      srv_desc_polishing: 'মার্বেল ক্রিস্টালাইজেশন, গ্রানাইট বাফিং এবং কাঠের দরজা ও আসবাবপত্রের জন্য প্রিমিয়াম ডুকো ও লাক্ষ্যর পলিশিং সেবা।',
      srv_desc_cleaning: 'টাইলস গ্রাউটিং মেরামত ও পোস্ট-কনস্ট্রাকশন স্পেশাল ডিপ ক্লিনিং। কঠিন দাগ ও রঙের ছিটা দূর করে আপনার ফ্লোরকে করবে নতুনের মতো।',
      srv_feat_int1: 'ফ্রি কালার শেড পরামর্শ',
      srv_feat_int2: 'ডাস্ট-ফ্রি মেশিন স্যান্ডিং',
      srv_feat_int3: 'ওয়াশেবল লাক্সারি ফিনিশ',
      srv_feat_ext1: 'বৃষ্টি ও রোদ প্রতিরোধক কোট',
      srv_feat_ext2: 'অ্যান্টি-ফাঙ্গাল ক্র্যাক সিলিং',
      srv_feat_ext3: 'ইউভি কালার প্রোটেকশন',
      srv_feat_wp1: 'পজিটিভ ও নেগেটিভ ওয়াটারপ্রুফিং',
      srv_feat_wp2: 'রুফ হিট রিফ্লেক্টিভ কোটিং',
      srv_feat_wp3: '৫ বছর পর্যন্ত ড্যাম্প গ্যারান্টি',
      srv_feat_ep1: 'জয়েন্টহীন মসৃণ ফিনিশ',
      srv_feat_ep2: 'কেমিক্যাল ও দাগ প্রতিরোধী',
      srv_feat_ep3: 'ভারী ব্যবহারের উপযোগী',
      srv_feat_pl1: 'মিরর ফিনিশ মার্বেল বাফিং',
      srv_feat_pl2: 'স্ক্র্যাচ ও দাগ দূরীকরণ',
      srv_feat_pl3: 'ডুকো ও মেলামাইন উড পলিশ',
      srv_feat_cl1: 'ইপক্সি গ্রাউট জয়েন্ট ফিলিং',
      srv_feat_cl2: 'রং পরবর্তী এসিড ক্লিন',
      srv_feat_cl3: 'জীবাণুমুক্ত ডিপ ক্লিন',
      srv_btn_quote: 'কোটেশন নিন',

      // Process Section
      proc_tag: 'ঝামেলাহীন কাজের পদ্ধতি',
      proc_title: 'আমাদের ৪টি সহজ কার্যপ্রণালী',
      proc_subtitle: 'আপনি নিশ্চিন্তে থাকুন, আমাদের সার্টিফাইড পেইন্টার ও সুপারভাইজার দল আপনার স্থানের রূপান্তর ঘটাবে।',
      proc_s1_title: '১. সাইট পরিদর্শনের বুকিং',
      proc_s1_desc: 'অনলাইনে বা ফোনে বিনামূল্যে সাইট পরিদর্শনের আবেদন করুন। আমাদের দল আপনার সুবিধাজনক সময়ে উপস্থিত হবে।',
      proc_s2_title: '২. লেজার পরিমাপ ও কোটেশন',
      proc_s2_desc: 'ডিজিটাল লেজার দিয়ে প্রতিটি দেয়াল সঠিকভাবে মেপে বিস্তারিত আইটেমাইজড বাজেট প্রদান করা হয়।',
      proc_s3_title: '৩. মাস্কিং ও পেইন্টিং',
      proc_s3_desc: 'আপনার সব আসবাবপত্র ও ফ্লোর প্লাস্টিক শিট দিয়ে ঢেকে সুরক্ষিত রাখা হয়। দক্ষ পেইন্টাররা নিখুঁত রঙ করেন।',
      proc_s4_title: '৪. কোয়ালিটি চেক ও ক্লিনিং',
      proc_s4_desc: 'প্রজেক্ট ম্যানেজার কোয়ালিটি যাচাই করেন, মেঝে পরিষ্কার করেন এবং আপনাকে ২ বছরের লিখিত ওয়ারেন্টি কার্ড হস্তান্তর করেন।',

      // Why Us Section
      why_tag: 'কেন মিস্টার কালার',
      why_title: 'আমাদের বিশেষত্ব ও সুবিধা',
      why_subtitle: 'আমরা প্রতিটি বাড়ি ও অফিসকে সর্বোচ্চ যত্ন ও দায়িত্বশীলতার সাথে সাজিয়ে তুলি।',
      why_f1_title: 'সাশ্রয়ী ও স্বচ্ছ মূল্য',
      why_f1_desc: 'কোনো গোপন খরচ নেই। রং, মালামাল, লেবার ও ক্লিনিং সবই একটি স্বচ্ছ প্যাকেজে অন্তর্ভুক্ত।',
      why_f2_title: '২ বছরের লিখিত ওয়ারেন্টি',
      why_f2_desc: 'রং উঠে যাওয়া, চামড়া ওঠা বা ফোসকা পড়ার বিরুদ্ধে অফিসিয়াল লিখিত সার্ভিস ওয়ারেন্টি।',
      why_f3_title: 'প্রশিক্ষিত ও পেশাদার কর্মী',
      why_f3_desc: 'ব্যাকগ্রাউন্ড ভেরিফায়েড এবং শীর্ষস্থানীয় পেইন্ট ব্র্যান্ড কর্তৃক বিশেষভাবে প্রশিক্ষিত কারিগর।',
      why_f4_title: 'লেজার পরিমাপ',
      why_f4_desc: 'ডিজিটাল লেজার মেজারমেন্ট নিশ্চিত করে যে আপনি শুধুমাত্র প্রকৃত ক্ষেত্রফলের জন্য মূল্য পরিশোধ করবেন।',
      why_f5_title: 'সমর্পিত সুপারভাইজার',
      why_f5_desc: 'কাজের মান তদারকি ও আপনার সাথে যোগাযোগের জন্য একজন সার্বক্ষণিক ডেডিকেটেড সুপারভাইজার থাকেন।',
      why_f6_title: 'বিনামূল্যে রঙ পরামর্শ',
      why_f6_desc: 'আমাদের কালার কনসালটেন্ট আপনার ঘরের আলো ও আসবাবের সাথে মিলিয়ে সঠিক রঙের শেড নির্বাচন করে দেন।',
      why_f7_title: 'বিঘ্নবিহীন অভিজ্ঞতা',
      why_f7_desc: 'কাজ শুরুর পূর্বে মাস্কিং প্রটেকশন এবং কাজ শেষে পরিচ্ছন্নতা সম্পন্ন করে হস্তান্তর করা হয়।',
      why_f8_title: 'নির্দিষ্ট সময়ে ডেলিভারি',
      why_f8_desc: 'আমরা নির্ধারিত চুক্তি অনুযায়ী নির্দিষ্ট সময়ের মধ্যে শতভাগ নিখুঁতভাবে প্রজেক্ট সম্পন্ন করি।',

      // Color Studio Visualizer
      vis_tag: 'মিস্টার কালার স্টুডিও',
      vis_title: 'জনপ্রিয় আধুনিক ওয়াল কালার প্যালেট',
      vis_subtitle: 'নিচের রঙগুলোতে ক্লিক করে দেখুন লিভিং রুমের অ্যাকসেন্ট ওয়ালে কীভাবে আলো ছড়ায়।',
      vis_wall_label: 'ইন্টারেক্টিভ অ্যাকসেন্ট ওয়াল প্রিভিউ',
      vis_side_title: 'আপনার পছন্দের রঙ বেছে নিন',
      vis_side_desc: 'বার্জার ও এশিয়ান পেইন্টসের সেরা কালার শেডগুলো থেকে পছন্দ করুন। আমাদের এক্সপার্ট আপনার বাসায় ফ্রি স্যাম্পল প্যাচ টেস্ট করিয়ে দিবেন!',
      vis_btn_sample: 'ফ্রি কালার শেড কার্ড অর্ডার করুন',

      // Gallery / Portfolio
      gal_tag: 'আমাদের সাম্প্রতিক কাজ',
      gal_title: 'মিস্টার কালার কর্তৃক সম্পন্ন প্রকল্পসমূহ',
      gal_subtitle: 'ঢাকা ও আশেপাশের এলাকায় সম্পন্ন হওয়া কিছু নির্বাচিত প্রিমিয়াম কাজ দেখে নিন।',
      gal_filter_all: 'সব প্রকল্প',
      gal_filter_int: 'ইন্টেরিয়র পেইন্ট',
      gal_filter_ext: 'এক্সটেরিয়র পেইন্ট',
      gal_filter_wp: 'ওয়াটারপ্রুফিং',
      gal_filter_ep: 'ইপক্সি ও পলিশ',

      // Partners
      part_title: 'অনুমোদিত পেইন্ট পার্টনার ব্র্যান্ডসমূহ:',

      // Testimonials
      test_tag: 'গ্রাহকদের মতামত',
      test_title: '১,২৫০+ সন্তুষ্ট পরিবারের বিশ্বাস',
      test_subtitle: 'মিস্টার কালারের সেবায় গ্রাহকরা কতটা সন্তুষ্ট তা জেনে নিন তাদের নিজ ভাষায়।',
      test_q1: '"মিস্টার কালার মাত্র ৪ দিনে গুলশানে আমার ৩ রুমের ফ্ল্যাট সম্পূর্ণ পেইন্ট করেছে। তাদের সুপারভাইজার সব ফার্নিচার সুন্দরভাবে ঢেকে কাজ করিয়েছেন। কাজের ফিনিশিং চমৎকার এবং ২ বছরের ওয়ারেন্টি বড় নিশ্চিন্ততা!"',
      test_a1_name: 'তানভীর আহমেদ',
      test_a1_loc: 'গুলশান ২, ঢাকা • ৩ বিএইচকে লাক্সারি ইন্টেরিয়র',
      test_q2: '"আমার বাসার ছাদে ও বেডরুমে বৃষ্টির পানিতে লোনা ধরে ড্যাম্প হয়ে গিয়েছিল। মিস্টার কালারের ওয়াটারপ্রুফিং টিম এসে নিখুঁতভাবে সিলিং করেছে। এখন কোনো লিকেজ নেই, অসাধারণ কাজ!"',
      test_a2_name: 'নুসরাত জাহান',
      test_a2_loc: 'উত্তরা সেক্টর ৭, ঢাকা • ওয়াটারপ্রুফিং ও পেইন্টিং',
      test_q3: '"ধানমন্ডিতে আমার ডিজাইন স্টুডিওর মেঝের মেটালিক ইপক্সি ফ্লোরিং মিস্টার কালার করেছে। দেখতে আন্তর্জাতিক মানের এবং পরিষ্কার করা খুব সহজ। কোনো দরকষাকষির ঝামেলা নেই, অত্যন্ত পেশাদার।"',
      test_a3_name: 'আর্কিটেক্ট রফিকুল ইসলাম',
      test_a3_loc: 'ধানমন্ডি, ঢাকা • ইপক্সি ফ্লোরিং ও পলিশ',

      // FAQ
      faq_tag: 'সাধারণ জিজ্ঞাসা',
      faq_title: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলী',
      faq_subtitle: 'আমাদের পেইন্টিং সেবা, মূল্য নির্ধারণ এবং ওয়ারেন্টি সম্পর্কে বিস্তারিত জানুন।',
      faq_q1: '১। আপনারা কি স্থাপনা ভিসিট করতে কোনো চার্জ করেন?',
      faq_a1: 'না, এটি আগ্রহী গ্রাহকদের জন্য সম্পূর্ণ একটি বিনামূল্যের সেবা। আমাদের ইঞ্জিনিয়ার সাইট ভিজিট করে ডিজিটাল লেজার দিয়ে পরিমাপ করে আসবেন কোনো প্রকার খরচ ছাড়া।',
      faq_q2: '২। আপনারা কি প্রাইস কোটেশন দেয়ার জন্য চার্জ করেন?',
      faq_a2: 'না, আমরা আমাদের গ্রাহকদের পাঠানো অনুমান বা কোটেশনের জন্য কোনো প্রকার চার্জ নিই না। আইটেমাইজড কোটেশন সম্পূর্ণ বিনামূল্যে প্রদান করা হয়।',
      faq_q3: '৩। আপনারা কি কালার কন্সালটেশন সেবা দিয়ে থাকেন এবং এর জন্য কেমন চার্জ করেন?',
      faq_a3: 'জী, আগ্রহী গ্রাহকদের আমরা অভিজ্ঞ কালার কন্সালটেন্ট দিয়ে বিনামূল্যে কালার ম্যাচিং ও শেড সিলেকশন সেবা দিয়ে থাকি, কোনোরূপ চার্জ ছাড়াই।',
      faq_q4: '৪। প্রোজেক্ট চলাকালীন আমার যেকোনো প্রয়োজনে যোগাযোগ করার জন্য কি কেউ থাকবে?',
      faq_a4: 'হ্যাঁ, প্রতিটি প্রজেক্টে একজন ডেডিকেটেড সাইট সুপারভাইজার উপস্থিত থাকেন। তিনি আপনার সকল প্রশ্ন ও চাহিদার জন্য একক যোগাযোগকারী (POC) হিসেবে কাজ করবেন।',
      faq_q5: '৫। আমাকে কি রং এবং আনুষঙ্গিক ম্যাটেরিয়াল আলাদা করে কিনে দিতে হবে?',
      faq_a5: 'না! আমরা রং, আনুষঙ্গিক ম্যাটেরিয়াল, পুটি, প্রাইমার, লেবার, ও পেইন্ট পরবর্তী বেসিক ক্লিনিংসহ প্যাকেজ প্রাইস দিয়ে থাকি। আপনার সকল প্রয়োজনের সমাধান পাবেন এক জায়গা থেকেই।',
      faq_q6: '৬। কাজের সময় ফার্নিচার ও মেঝে রঙের ছিটা থেকে কীভাবে রক্ষা করা হয়?',
      faq_a6: 'কাজ শুরুর পূর্বে আমাদের দক্ষ দল সব আসবাবপত্র, ফ্লোর টাইলস ও সুইচবোর্ড হেভি-ডিউটি প্লাস্টিক ড্রপ শিট ও মাস্কিং টেপ দিয়ে সুরক্ষিতভাবে ঢেকে নেন।',

      // CTA Banner
      cta_title: 'আপনার ঘরকে নতুন রূপ দিতে প্রস্তুত?',
      cta_subtitle: 'আজই ফ্রি সাইট ভিজিটের জন্য আবেদন করুন। আমাদের অভিজ্ঞ সুপারভাইজার আপনার ঠিকানায় উপস্থিত হয়ে সঠিক পরিমাপ ও বাজেট বুঝিয়ে দিবেন।',
      cta_btn_book: 'ফ্রি সাইট পরিদর্শনের আবেদন করুন',
      cta_btn_call: 'হেল্পলাইনে কল করুন: +৮৮০ ১৬২০-৫৬৫৮০১',

      // Footer
      footer_desc: 'Mr. Color হলো বাংলাদেশের আধুনিক প্রযুক্তি-নির্ভর পেইন্টিং, ওয়াটারপ্রুফিং ও সারফেস মেকওভার কোম্পানি। সার্টিফায়েড কারিগর ও লিখিত ওয়ারেন্টিসহ আমরা প্রদান করি সর্বোচ্চ মানের ফিনিশ।',
      footer_quick_links: 'দ্রুত লিঙ্কসমূহ',
      footer_services_list: 'আমাদের সেবাসমূহ',
      footer_contact_title: 'যোগাযোগের ঠিকানা',
      footer_office_addr: 'বনশ্রী, ঢাকা, বাংলাদেশ',
      footer_rights: '© ২০২৬ Mr. Color বাংলাদেশ। সর্বস্বত্ব সংরক্ষিত। Powered by <a href="https://www.facebook.com/ssorefulislam" target="_blank" rel="noopener noreferrer" style="color: var(--primary); font-weight: 600;">soreful islam</a>.',

      // Modal
      modal_title: 'ফ্রি সাইট পরিদর্শন ও লেজার পরিমাপের বুকিং',
      modal_subtitle: 'নিচের ফর্মটি পূরণ করুন। আমাদের প্রজেক্ট ম্যানেজার ৩০ মিনিটের মধ্যে ফোন করে আপনার সাইট ভিজিট কনফার্ম করবেন।',
      modal_lbl_name: 'আপনার নাম *',
      modal_lbl_phone: 'ফোন নম্বর (যেমন: ০১৭xxxxxxxx) *',
      modal_lbl_location: 'আপনার ঠিকানা / এলাকা *',
      modal_lbl_service: 'প্রয়োজনীয় সেবা নির্বাচন করুন *',
      modal_lbl_date: 'সাইট পরিদর্শনের সুবিধাজনক তারিখ *',
      modal_lbl_notes: 'অতিরিক্ত তথ্য (ফ্ল্যাটের সাইজ, ড্যাম্প সমস্যা ইত্যাদি)',
      modal_btn_submit: 'বুকিং সম্পন্ন করুন',
      modal_success_title: 'আপনার অনুরোধটি সফলভাবে গৃহীত হয়েছে!',
      modal_success_msg: 'ধন্যবাদ! আমাদের প্রজেক্ট সুপারভাইজার অতি দ্রুত আপনার সাথে ফোনে যোগাযোগ করবেন।'
    }
  };

  // Current Language State
  let currentLang = localStorage.getItem('mrcolor_lang') || 'bn';

  // Apply Language Function
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('mrcolor_lang', lang);

    document.documentElement.lang = lang === 'bn' ? 'bn-BD' : 'en';
    if (lang === 'bn') {
      document.body.classList.add('lang-bn');
    } else {
      document.body.classList.remove('lang-bn');
    }

    // Toggle active state on lang buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Translate all elements with data-i18n
    const dict = translations[lang] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        if (dict[key].includes('<') && dict[key].includes('>')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // Translate placeholder attributes with data-i18n-ph
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // Recalculate calculator to refresh language labels if needed
    updateCalculator();
  }

  // Language Switcher Event Listeners
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const lang = e.currentTarget.getAttribute('data-lang');
      applyLanguage(lang);
    });
  });


  // ==========================================================================
  // 2. INTERACTIVE PAINT COST ESTIMATOR (CALCULATOR)
  // ==========================================================================
  const serviceRates = {
    repaint: { baseRate: 16.5, nameEn: 'Repainting (Interior)', nameBn: 'রি-পেইন্টিং (ইন্টেরিয়র)', areaMultiplier: 3.2 },
    fresh: { baseRate: 23.4, nameEn: 'Fresh Painting (Full Putty)', nameBn: 'নতুন পেইন্টিং (পুটি সহ)', areaMultiplier: 3.5 },
    exterior: { baseRate: 30, nameEn: 'Exterior Weathercoat', nameBn: 'এক্সটেরিয়র ওয়েদারকোট', areaMultiplier: 1.8 },
    waterproof: { baseRate: 40, nameEn: 'Waterproofing & Damp', nameBn: 'ড্যাম্প ও ওয়াটারপ্রুফিং', areaMultiplier: 1.2 },
    epoxy: { baseRate: 98, nameEn: 'Epoxy Flooring', nameBn: 'ইপক্সি ফ্লোরিং', areaMultiplier: 1.0 },
    polish: { baseRate: 38, nameEn: 'Surface Polishing', nameBn: 'সারফেস পলিশিং', areaMultiplier: 1.0 }
  };

  const finishMultipliers = {
    economy: 1.0,
    premium: 1.35,
    luxury: 1.75
  };

  let calcState = {
    service: 'fresh',
    carpetArea: 1450,
    finish: 'premium'
  };

  const carpetSlider = document.getElementById('calcCarpetSlider');
  const carpetValDisplay = document.getElementById('calcCarpetValDisplay');
  const presetBtns = document.querySelectorAll('.size-btn');
  const finishCards = document.querySelectorAll('.finish-card');
  const serviceRadios = document.querySelectorAll('input[name="calc_service"]');

  function updateCalculator() {
    const srvInfo = serviceRates[calcState.service] || serviceRates.fresh;
    const mult = finishMultipliers[calcState.finish] || 1.35;

    // Calculate paintable surface area (approximate wall surface)
    const wallArea = Math.round(calcState.carpetArea * srvInfo.areaMultiplier);
    
    // Estimate paint required in Litres (approx 130 sq ft per litre for 2 coats)
    const paintLitres = Math.round(wallArea / 125);

    // Rate calculation with quality multiplier
    const ratePerSqFt = srvInfo.baseRate * mult;
    const totalMin = Math.round((wallArea * ratePerSqFt * 0.95) / 500) * 500;
    const totalMax = Math.round((wallArea * ratePerSqFt * 1.06) / 500) * 500;

    // Format BDT numbers
    const isBn = currentLang === 'bn';
    const numFormatter = (num) => {
      if (isBn) {
        const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
        return num.toLocaleString('en-US').replace(/\d/g, d => bnDigits[d]);
      }
      return num.toLocaleString('en-US');
    };

    // Update UI elements
    if (carpetValDisplay) {
      carpetValDisplay.textContent = `${numFormatter(calcState.carpetArea)} ${isBn ? 'স্কয়ার ফিট' : 'sq ft'}`;
    }

    const estPriceEl = document.getElementById('calcEstPrice');
    if (estPriceEl) {
      estPriceEl.textContent = `৳ ${numFormatter(totalMin)} - ৳ ${numFormatter(totalMax)}`;
    }

    const estAreaEl = document.getElementById('calcEstWallArea');
    if (estAreaEl) {
      estAreaEl.textContent = `~ ${numFormatter(wallArea)} ${isBn ? 'বর্গফুট' : 'sq ft'}`;
    }

    const estPaintEl = document.getElementById('calcEstPaintVol');
    if (estPaintEl) {
      estPaintEl.textContent = `~ ${numFormatter(paintLitres)} ${isBn ? 'লিটার' : 'Litres'}`;
    }
  }

  // Slider change
  if (carpetSlider) {
    carpetSlider.addEventListener('input', (e) => {
      calcState.carpetArea = parseInt(e.target.value, 10);
      // Remove active from preset buttons if doesn't match
      presetBtns.forEach(b => b.classList.remove('active'));
      updateCalculator();
    });
  }

  // Preset Buttons
  presetBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const val = parseInt(btn.getAttribute('data-size'), 10);
      calcState.carpetArea = val;
      if (carpetSlider) carpetSlider.value = val;
      updateCalculator();
    });
  });

  // Service Radios
  serviceRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      if (e.target.checked) {
        calcState.service = e.target.value;
        updateCalculator();
      }
    });
  });

  // Finish Grade Cards
  finishCards.forEach(card => {
    card.addEventListener('click', () => {
      finishCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      calcState.finish = card.getAttribute('data-finish');
      updateCalculator();
    });
  });

  // "Book this estimate" CTA in calculator
  const bookCalcBtn = document.getElementById('btnBookFromCalc');
  if (bookCalcBtn) {
    bookCalcBtn.addEventListener('click', () => {
      const srvInfo = serviceRates[calcState.service];
      const srvName = currentLang === 'bn' ? srvInfo.nameBn : srvInfo.nameEn;
      const notes = `Calculator Estimate: ${srvName}, Property Size: ${calcState.carpetArea} sqft, Finish: ${calcState.finish}. Estimated: ${document.getElementById('calcEstPrice').textContent}`;
      openBookingModal(calcState.service, notes);
    });
  }


  // ==========================================================================
  // 3. COLOR PALETTE VISUALIZER
  // ==========================================================================
  const swatches = document.querySelectorAll('.color-swatch-item');
  const visualizerWall = document.getElementById('visualizerWall');
  const activeColorNameEl = document.getElementById('visualizerColorName');

  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      swatches.forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');

      const hex = swatch.getAttribute('data-color');
      const name = swatch.getAttribute('data-name');

      if (visualizerWall) {
        visualizerWall.style.backgroundColor = hex;
      }
      if (activeColorNameEl) {
        activeColorNameEl.textContent = name;
      }
    });
  });


  // ==========================================================================
  // 4. PORTFOLIO / GALLERY FILTER
  // ==========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      galleryItems.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });


  // ==========================================================================
  // 5. FAQ ACCORDION
  // ==========================================================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(other => other.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });


  // ==========================================================================
  // 6. BOOKING MODAL & DRAWER
  // ==========================================================================
  const modalBackdrop = document.getElementById('bookingModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const bookingForm = document.getElementById('siteBookingForm');
  const serviceSelect = document.getElementById('modalServiceSelect');
  const notesTextarea = document.getElementById('modalNotes');

  function openBookingModal(defaultService = '', defaultNotes = '') {
    if (defaultService && serviceSelect) {
      serviceSelect.value = defaultService;
    }
    if (defaultNotes && notesTextarea) {
      notesTextarea.value = defaultNotes;
    }
    if (modalBackdrop) {
      modalBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeBookingModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // Open modal triggers
  document.querySelectorAll('.trigger-booking-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service') || '';
      openBookingModal(service);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeBookingModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeBookingModal();
      }
    });
  }

  // Escape key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('active')) {
      closeBookingModal();
    }
  });

  // Handle Form Submit
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('modalName').value.trim();
      const phone = document.getElementById('modalPhone').value.trim();
      const area = document.getElementById('modalArea').value.trim();
      const srv = serviceSelect ? serviceSelect.value : '';
      const date = document.getElementById('modalDate').value;
      const notes = notesTextarea ? notesTextarea.value.trim() : '';

      if (!name || !phone) {
        alert(currentLang === 'bn' ? 'অনুগ্রহ করে আপনার নাম ও ফোন নম্বর পূরণ করুন।' : 'Please enter your name and phone number.');
        return;
      }

      // 1. Send to backend send-booking.php (for cPanel email & bookings_log.txt)
      const formData = new FormData();
      formData.append('name', name);
      formData.append('phone', phone);
      formData.append('area', area);
      formData.append('service', srv);
      formData.append('date', date);
      formData.append('notes', notes);

      fetch('send-booking.php', {
        method: 'POST',
        body: formData
      }).catch(err => console.log('Booking server notification sent:', err));

      // 2. Also prepare direct WhatsApp notification to +8801620565801
      const waMessage = encodeURIComponent(
        `*New Site Inspection Booking - Mr. Color*\n` +
        `👤 Name: ${name}\n` +
        `📞 Phone: ${phone}\n` +
        `📍 Area: ${area}\n` +
        `🎨 Service: ${srv}\n` +
        `📅 Preferred Date: ${date}\n` +
        `📝 Details: ${notes || 'Standard Inspection'}`
      );
      const waUrl = `https://wa.me/8801620565801?text=${waMessage}`;

      // Close modal
      closeBookingModal();

      // Show toast
      showToast(
        currentLang === 'bn' ? 'বুকিং অনুরোধ সফল হয়েছে!' : 'Booking Confirmed!',
        currentLang === 'bn' 
          ? `ধন্যবাদ ${name}! আপনার অনুরোধটি জমা হয়েছে। দ্রুত কনফার্মেশনের জন্য হোয়াটসঅ্যাপে যোগাযোগ করা হচ্ছে।` 
          : `Thank you ${name}! Your request has been recorded. We will contact you shortly.`
      );

      // Open WhatsApp in new tab so owner gets the notification instantly
      setTimeout(() => {
        window.open(waUrl, '_blank');
      }, 800);

      // Reset form
      bookingForm.reset();
    });
  }


  // ==========================================================================
  // 7. TOAST NOTIFICATION
  // ==========================================================================
  function showToast(title, message) {
    let toast = document.getElementById('toastNotification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toastNotification';
      toast.className = 'toast-msg';
      toast.innerHTML = `
        <div class="toast-icon"><i class="fa-solid fa-circle-check"></i></div>
        <div class="toast-content">
          <h5 id="toastTitle"></h5>
          <p id="toastMessage"></p>
        </div>
      `;
      document.body.appendChild(toast);
    }

    document.getElementById('toastTitle').textContent = title;
    document.getElementById('toastMessage').textContent = message;

    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }


  // ==========================================================================
  // 8. MOBILE DRAWER NAVIGATION
  // ==========================================================================
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener('click', () => {
      mobileDrawer.classList.add('active');
    });
  }

  if (drawerCloseBtn && mobileDrawer) {
    drawerCloseBtn.addEventListener('click', () => {
      mobileDrawer.classList.remove('active');
    });
  }

  document.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer) mobileDrawer.classList.remove('active');
    });
  });


  // ==========================================================================
  // 9. SCROLL EFFECTS & BACK TO TOP
  // ==========================================================================
  const header = document.querySelector('.main-header');
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      if (header) header.classList.add('scrolled');
      if (backToTopBtn) backToTopBtn.classList.add('show');
    } else {
      if (header) header.classList.remove('scrolled');
      if (backToTopBtn) backToTopBtn.classList.remove('show');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  // ==========================================================================
  // 10. INITIALIZATION
  // ==========================================================================
  applyLanguage(currentLang);
  updateCalculator();

  // Set today as min date for booking date picker
  const modalDateInput = document.getElementById('modalDate');
  if (modalDateInput) {
    const today = new Date().toISOString().split('T')[0];
    modalDateInput.setAttribute('min', today);
  }
});
