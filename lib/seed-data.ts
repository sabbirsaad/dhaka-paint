// Initial seed for the SQLite content store. Generated from reference/ (index.html + main.js).
//
// extra_ keys: visible static text in reference/index.html that has no data-i18n attribute.
//   extra_whatsapp_btn -> "WhatsApp" (Header WhatsApp button text)
//   extra_lang_bn -> "বাংলা" (Language switch: Bangla)
//   extra_lang_en -> "English" (Language switch: English)
//   (Decorative step numerals "১/২/৩" in the calculator are not seeded; the step headings already carry the numbers.)
//
// Card data uses the same field names as lib/sections.ts. Localized fields are { bn, en }.
// Services use the data-service values from index.html: waterproof and polish (not waterproofing/polishing).

import type { ContentRow, FormDef, SectionKey } from "./types";

export const seedContent: (Omit<ContentRow, "sort"> & { sort?: number })[] = [
  { key: "top_helpline", group: "Top Bar", label: "Helpline text", type: "text", bn: "হেল্পলাইন: +৮৮০ ১৬২০-৫৬৫৮০১", en: "Helpline: +880 1620-565801" },
  { key: "top_whatsapp", group: "Top Bar", label: "WhatsApp link text", type: "text", bn: "হোয়াটসঅ্যাপে চ্যাট করুন", en: "WhatsApp Us" },
  { key: "top_service_area", group: "Top Bar", label: "Service area text", type: "text", bn: "সেবা এলাকা: ঢাকা, চট্টগ্রাম, সিলেট ও সমগ্র বাংলাদেশ", en: "Service Available: Dhaka, Chittagong, Sylhet & All BD" },
  { key: "top_free_quote", group: "Top Bar", label: "Free quote notice", type: "text", bn: "ফ্রি সাইট ভিজিট ও লেজার মেজারমেন্ট", en: "Free Site Inspection & Laser Estimate" },
  { key: "nav_home", group: "Navigation", label: "Menu: Home", type: "text", bn: "হোম", en: "Home" },
  { key: "nav_services", group: "Navigation", label: "Menu: Our Services", type: "text", bn: "আমাদের সেবা", en: "Our Services" },
  { key: "nav_calculator", group: "Navigation", label: "Menu: Cost Calculator", type: "text", bn: "খরচ ক্যালকুলেটর", en: "Cost Calculator" },
  { key: "nav_process", group: "Navigation", label: "Menu: How It Works", type: "text", bn: "কাজের পদ্ধতি", en: "How It Works" },
  { key: "nav_why_us", group: "Navigation", label: "Menu: Why Us", type: "text", bn: "আমাদের বিশেষত্ব", en: "Why Us" },
  { key: "nav_visualizer", group: "Navigation", label: "Menu: Color Studio", type: "text", bn: "কালার স্টুডিও", en: "Color Studio" },
  { key: "nav_gallery", group: "Navigation", label: "Menu: Recent Works", type: "text", bn: "সাম্প্রতিক কাজ", en: "Recent Works" },
  { key: "nav_faqs", group: "Navigation", label: "Menu: FAQs", type: "text", bn: "সাধারণ প্রশ্ন", en: "FAQs" },
  { key: "nav_contact", group: "Navigation", label: "Menu: Contact", type: "text", bn: "যোগাযোগ", en: "Contact" },
  { key: "nav_book_btn", group: "Navigation", label: "Header book button", type: "text", bn: "ফ্রি সাইট ভিজিট বুক করুন", en: "Book Free Inspection" },
  { key: "hero_badge", group: "Hero", label: "Hero badge", type: "text", bn: "বাংলাদেশের সবচেয়ে নির্ভরযোগ্য পেশাদার পেইন্টিং প্ল্যাটফর্ম", en: "Bangladesh's Most Trusted Painting Platform" },
  { key: "hero_title_part1", group: "Hero", label: "Hero title (part 1)", type: "text", bn: "আপনার স্বপ্নকে নির্ভুলভাবে ", en: "Painting Your Vision With " },
  { key: "hero_title_highlight", group: "Hero", label: "Hero title (highlight)", type: "text", bn: "রঙিন করার বিশ্বস্ত সঙ্গী", en: "Precision & Perfection" },
  { key: "hero_subtitle", group: "Hero", label: "Hero subtitle", type: "textarea", bn: "Dhaka Paint নিয়ে এসেছে সেরা অনলাইন পেইন্টিং সেবা! বাজেটের মধ্যে নিখুঁত ফিনিশিং, ২ বছরের অফিসিয়াল ওয়ারেন্টি ও সম্পূর্ণ ঝামেলামুক্ত অভিজ্ঞতা।", en: "Dhaka Paint brings you Bangladesh's finest online painting experience. Planned meticulously within your budget, executed by certified masters with 2 Years Written Warranty." },
  { key: "hero_btn_book", group: "Hero", label: "Hero book button", type: "text", bn: "ফ্রি সাইট ভিজিট বুক করুন", en: "Schedule Free Site Visit" },
  { key: "hero_btn_calc", group: "Hero", label: "Hero calculator button", type: "text", bn: "পেইন্ট খরচ হিসাব করুন", en: "Calculate Paint Cost" },
  { key: "hero_stat_homes", group: "Hero", label: "Hero stat: happy homes", type: "text", bn: "১,২৫০+ সন্তুষ্ট গ্রাহক", en: "1,250+ Happy Homes" },
  { key: "hero_stat_rating", group: "Hero", label: "Hero stat: rating", type: "text", bn: "৪.৯/৫ এভারেজ রেটিং", en: "4.9/5 Average Rating" },
  { key: "hero_floating_badge", group: "Hero", label: "Hero floating badge", type: "text", bn: "বার্জার ও এশিয়ান পেইন্টস সার্টিফায়েড", en: "Berger & Asian Paints Certified" },
  { key: "calc_tag", group: "Calculator", label: "Calculator tag", type: "text", bn: "পেইন্টিং খরচ ক্যালকুলেটর", en: "Instant Cost Estimator" },
  { key: "calc_title", group: "Calculator", label: "Calculator title", type: "text", bn: "কয়েক সেকেন্ডে আপনার বাজেট হিসাব করুন", en: "Plan Your Painting Budget In Seconds" },
  { key: "calc_subtitle", group: "Calculator", label: "Calculator subtitle", type: "textarea", bn: "রং, প্রাইমার, পুটি, লেবার, সুপারভিশন ও পোস্ট-ক্লিনিংসহ সম্পূর্ণ স্বচ্ছ প্রাইসিং। কোনো গোপন চার্জ নেই!", en: "Transparent estimation for materials, primer, putty, labor, supervision, and post-clean. No hidden charges!" },
  { key: "calc_step1", group: "Calculator", label: "Step 1 heading", type: "text", bn: "১. সেবার ধরন নির্বাচন করুন", en: "Select Service Type" },
  { key: "calc_step2", group: "Calculator", label: "Step 2 heading", type: "text", bn: "২. ফ্ল্যাটের আয়তন / দেয়ালের ক্ষেত্রফল", en: "Property Size / Wall Area" },
  { key: "calc_step3", group: "Calculator", label: "Step 3 heading", type: "text", bn: "৩. রঙের মান ও ফিনিশিং নির্বাচন করুন", en: "Choose Paint Quality" },
  { key: "calc_size_label", group: "Calculator", label: "Size slider label", type: "text", bn: "আনুমানিক ফ্লোর / কার্পেট এরিয়া:", en: "Estimated Carpet / Floor Area:" },
  { key: "calc_sum_title", group: "Calculator", label: "Summary title", type: "text", bn: "আনুমানিক বাজেট সারাংশ", en: "Project Cost Estimate" },
  { key: "calc_sum_subtitle", group: "Calculator", label: "Summary subtitle", type: "text", bn: "রং + লেবার + পুটি + ক্লিনিং প্যাকেজ", en: "All-inclusive materials + labor package" },
  { key: "calc_sum_est_label", group: "Calculator", label: "Estimate label", type: "text", bn: "সম্ভাব্য মোট খরচ (টাকায়)", en: "Estimated Investment Range" },
  { key: "calc_sum_note", group: "Calculator", label: "Estimate footnote", type: "text", bn: "*ফ্রি সাইট ভিজিটে লেজার পরিমাপের পর চূড়ান্ত লিখিত কোটেশন দেওয়া হবে", en: "*Final price determined after free on-site laser inspection" },
  { key: "calc_row_area", group: "Calculator", label: "Row: wall area", type: "text", bn: "রং করার মোট দেয়ালের ক্ষেত্রফল:", en: "Total Paintable Wall Area:" },
  { key: "calc_row_paint", group: "Calculator", label: "Row: paint required", type: "text", bn: "প্রয়োজনীয় আনুমানিক রঙের পরিমাণ:", en: "Estimated Paint Required:" },
  { key: "calc_row_prep", group: "Calculator", label: "Row: surface prep", type: "text", bn: "সারফেস প্রিপারেশন ও পুটি:", en: "Surface Prep & Putty:" },
  { key: "calc_row_supervision", group: "Calculator", label: "Row: supervision", type: "text", bn: "ডেডিকেটেড প্রজেক্ট সুপারভাইজার:", en: "Dedicated Project Manager:" },
  { key: "calc_row_warranty", group: "Calculator", label: "Row: warranty", type: "text", bn: "সার্ভিস ওয়ারেন্টি:", en: "Service Warranty:" },
  { key: "calc_val_included", group: "Calculator", label: "Value: included free", type: "text", bn: "সম্পূর্ণ ফ্রি প্যাকেজে অন্তর্ভুক্ত", en: "Included Free" },
  { key: "calc_val_2yrs", group: "Calculator", label: "Value: 2-year warranty", type: "text", bn: "২ বছর লিখিত ওয়ারেন্টি", en: "2 Years Written" },
  { key: "calc_btn_book", group: "Calculator", label: "Calculator book button", type: "text", bn: "এই বাজেটে ফ্রি সাইট ভিজিট বুক করুন", en: "Book Free Site Visit for This Estimate" },
  { key: "srv_tag", group: "Services", label: "Services tag", type: "text", bn: "আমাদের প্রধান সেবাসমূহ", en: "Our Core Expertise" },
  { key: "srv_title", group: "Services", label: "Services title", type: "text", bn: "আপনার ভবনের সম্পূর্ণ সৌন্দর্য ও দীর্ঘস্থায়ী সুরক্ষা", en: "Complete Property Beautification & Protection" },
  { key: "srv_subtitle", group: "Services", label: "Services subtitle", type: "textarea", bn: "একটি রুমের রিফ্রেশ থেকে শুরু করে বহুতল ভবনের এক্সটেরিয়র ওয়াটারপ্রুফিং — Dhaka Paint দিচ্ছে সেরা সেবা।", en: "From single-room refresh to complete high-rise exterior weatherproofing, Dhaka Paint provides end-to-end perfection." },
  { key: "srv_btn_quote", group: "Services", label: "Service card button", type: "text", bn: "কোটেশন নিন", en: "Request Quote" },
  { key: "proc_tag", group: "Process", label: "Process tag", type: "text", bn: "ঝামেলাহীন কাজের পদ্ধতি", en: "Hassle-Free Experience" },
  { key: "proc_title", group: "Process", label: "Process title", type: "text", bn: "আমাদের ৪টি সহজ কার্যপ্রণালী", en: "Our 4-Step Effortless Process" },
  { key: "proc_subtitle", group: "Process", label: "Process subtitle", type: "textarea", bn: "আপনি নিশ্চিন্তে থাকুন, আমাদের সার্টিফাইড পেইন্টার ও সুপারভাইজার দল আপনার স্থানের রূপান্তর ঘটাবে।", en: "You sit back and relax while our certified supervisors and painters transform your spaces." },
  { key: "why_tag", group: "Why Us", label: "Why Us tag", type: "text", bn: "কেন Dhaka Paint", en: "Why Dhaka Paint" },
  { key: "why_title", group: "Why Us", label: "Why Us title", type: "text", bn: "আমাদের বিশেষত্ব ও সুবিধা", en: "What Makes Us The #1 Painting Choice" },
  { key: "why_subtitle", group: "Why Us", label: "Why Us subtitle", type: "textarea", bn: "আমরা প্রতিটি বাড়ি ও অফিসকে সর্বোচ্চ যত্ন ও দায়িত্বশীলতার সাথে সাজিয়ে তুলি।", en: "We treat your home with the utmost care, transparency, and architectural precision." },
  { key: "vis_tag", group: "Color Studio", label: "Color studio tag", type: "text", bn: "Dhaka Paint স্টুডিও", en: "Dhaka Paint Studio" },
  { key: "vis_title", group: "Color Studio", label: "Color studio title", type: "text", bn: "জনপ্রিয় আধুনিক ওয়াল কালার প্যালেট", en: "Explore Trending Bangladeshi Color Palettes" },
  { key: "vis_subtitle", group: "Color Studio", label: "Color studio subtitle", type: "textarea", bn: "নিচের রঙগুলোতে ক্লিক করে দেখুন লিভিং রুমের অ্যাকসেন্ট ওয়ালে কীভাবে আলো ছড়ায়।", en: "Click below to visualize how these trending shades reflect across modern living room accent walls." },
  { key: "vis_wall_label", group: "Color Studio", label: "Accent wall label", type: "text", bn: "ইন্টারেক্টিভ অ্যাকসেন্ট ওয়াল প্রিভিউ", en: "Interactive Accent Wall Preview" },
  { key: "vis_side_title", group: "Color Studio", label: "Color studio side title", type: "text", bn: "আপনার পছন্দের রঙ বেছে নিন", en: "Choose Your Mood" },
  { key: "vis_side_desc", group: "Color Studio", label: "Color studio side text", type: "textarea", bn: "বার্জার ও এশিয়ান পেইন্টসের সেরা কালার শেডগুলো থেকে পছন্দ করুন। আমাদের এক্সপার্ট আপনার বাসায় ফ্রি স্যাম্পল প্যাচ টেস্ট করিয়ে দিবেন!", en: "Select from our hand-picked Berger & Asian Paints Bangladesh popular shades. Our color experts will bring sample patches directly to your doorstep!" },
  { key: "vis_btn_sample", group: "Color Studio", label: "Shade card button", type: "text", bn: "ফ্রি কালার শেড কার্ড অর্ডার করুন", en: "Order Free Color Shade Card" },
  { key: "gal_tag", group: "Gallery", label: "Gallery tag", type: "text", bn: "আমাদের সাম্প্রতিক কাজ", en: "Our Portfolio" },
  { key: "gal_title", group: "Gallery", label: "Gallery title", type: "text", bn: "Dhaka Paint কর্তৃক সম্পন্ন প্রকল্পসমূহ", en: "Recent Projects Transformed By Dhaka Paint" },
  { key: "gal_subtitle", group: "Gallery", label: "Gallery subtitle", type: "textarea", bn: "ঢাকা ও আশেপাশের এলাকায় সম্পন্ন হওয়া কিছু নির্বাচিত প্রিমিয়াম কাজ দেখে নিন।", en: "Take a look at some of our recently delivered residential apartments, luxury villas, and commercial spaces across Dhaka." },
  { key: "part_title", group: "Partners", label: "Partners heading", type: "text", bn: "অনুমোদিত পেইন্ট পার্টনার ব্র্যান্ডসমূহ:", en: "Authorized Paint Brand Partners:" },
  { key: "test_tag", group: "Testimonials", label: "Testimonials tag", type: "text", bn: "গ্রাহকদের মতামত", en: "Client Testimonials" },
  { key: "test_title", group: "Testimonials", label: "Testimonials title", type: "text", bn: "১,২৫০+ সন্তুষ্ট পরিবারের বিশ্বাস", en: "Loved By 1,200+ Homeowners & Architects" },
  { key: "test_subtitle", group: "Testimonials", label: "Testimonials subtitle", type: "textarea", bn: "Dhaka Paint-এর সেবায় গ্রাহকরা কতটা সন্তুষ্ট তা জেনে নিন তাদের নিজ ভাষায়।", en: "Read genuine feedback from clients who trusted Dhaka Paint with their valuable properties." },
  { key: "faq_tag", group: "FAQ", label: "FAQ tag", type: "text", bn: "সাধারণ জিজ্ঞাসা", en: "Got Questions?" },
  { key: "faq_title", group: "FAQ", label: "FAQ title", type: "text", bn: "সচরাচর জিজ্ঞাসিত প্রশ্নাবলী", en: "Frequently Asked Questions" },
  { key: "faq_subtitle", group: "FAQ", label: "FAQ subtitle", type: "textarea", bn: "আমাদের পেইন্টিং সেবা, মূল্য নির্ধারণ এবং ওয়ারেন্টি সম্পর্কে বিস্তারিত জানুন।", en: "Everything you need to know about our painting procedures, pricing, and warranty." },
  { key: "cta_title", group: "Call To Action", label: "CTA title", type: "text", bn: "আপনার ঘরকে নতুন রূপ দিতে প্রস্তুত?", en: "Ready To Give Your Walls The Luxury Treatment?" },
  { key: "cta_subtitle", group: "Call To Action", label: "CTA subtitle", type: "textarea", bn: "আজই ফ্রি সাইট ভিজিটের জন্য আবেদন করুন। আমাদের অভিজ্ঞ সুপারভাইজার আপনার ঠিকানায় উপস্থিত হয়ে সঠিক পরিমাপ ও বাজেট বুঝিয়ে দিবেন।", en: "Book a free inspection today. Our expert supervisor will visit your location with laser measurement tools and shade cards." },
  { key: "cta_btn_book", group: "Call To Action", label: "CTA book button", type: "text", bn: "ফ্রি সাইট পরিদর্শনের আবেদন করুন", en: "Book Free Site Inspection" },
  { key: "cta_btn_call", group: "Call To Action", label: "CTA call button", type: "text", bn: "হেল্পলাইনে কল করুন: +৮৮০ ১৬২০-৫৬৫৮০১", en: "Call Helpline: +880 1620-565801" },
  { key: "footer_desc", group: "Footer", label: "Footer description", type: "textarea", bn: "Dhaka Paint হলো বাংলাদেশের আধুনিক প্রযুক্তি-নির্ভর পেইন্টিং, ওয়াটারপ্রুফিং ও সারফেস মেকওভার কোম্পানি। সার্টিফায়েড কারিগর ও লিখিত ওয়ারেন্টিসহ আমরা প্রদান করি সর্বোচ্চ মানের ফিনিশ।", en: "Dhaka Paint is Bangladesh's premier technology-driven painting, waterproofing, and surface makeover company. We deliver perfection with certified masters and written warranty." },
  { key: "footer_quick_links", group: "Footer", label: "Footer: quick links heading", type: "text", bn: "দ্রুত লিঙ্কসমূহ", en: "Quick Links" },
  { key: "footer_services_list", group: "Footer", label: "Footer: services heading", type: "text", bn: "আমাদের সেবাসমূহ", en: "Our Services" },
  { key: "footer_contact_title", group: "Footer", label: "Footer: contact heading", type: "text", bn: "যোগাযোগের ঠিকানা", en: "Contact Us" },
  { key: "footer_office_addr", group: "Footer", label: "Footer: office address", type: "text", bn: "বনশ্রী, ঢাকা, বাংলাদেশ", en: "Banasree, Dhaka, Bangladesh" },
  { key: "footer_rights", group: "Footer", label: "Footer: copyright line (HTML)", type: "html", bn: "© ২০২৬ Dhaka Paint বাংলাদেশ। সর্বস্বত্ব সংরক্ষিত। Powered by <a href=\"https://www.facebook.com/ssorefulislam\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--primary); font-weight: 600;\">soreful islam</a>.", en: "© 2026 Dhaka Paint Bangladesh. All rights reserved. Powered by <a href=\"https://www.facebook.com/ssorefulislam\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--primary); font-weight: 600;\">soreful islam</a>." },
  { key: "modal_title", group: "Booking Form", label: "Booking form title", type: "text", bn: "ফ্রি সাইট পরিদর্শন ও লেজার পরিমাপের বুকিং", en: "Book Free Site Inspection & Laser Estimate" },
  { key: "modal_subtitle", group: "Booking Form", label: "Booking form subtitle", type: "textarea", bn: "নিচের ফর্মটি পূরণ করুন। আমাদের প্রজেক্ট ম্যানেজার ৩০ মিনিটের মধ্যে ফোন করে আপনার সাইট ভিজিট কনফার্ম করবেন।", en: "Enter your details below. Our supervisor will call within 30 minutes to confirm your preferred visit time." },
  { key: "brand_name", group: "Brand", label: "Brand name", type: "plain", bn: "Dhaka Paint", en: "Dhaka Paint" },
  { key: "brand_tagline", group: "Brand", label: "Brand tagline", type: "text", bn: "Painting with Precision", en: "Painting with Precision" },
  { key: "logo", group: "Brand", label: "Logo image", type: "image", bn: "/assets/images/logo.jpg", en: "/assets/images/logo.jpg" },
  { key: "site_title", group: "Brand", label: "Browser tab title", type: "plain", bn: "Dhaka Paint | Painting your vision with precision", en: "Dhaka Paint | Painting your vision with precision" },
  { key: "favicon", group: "Brand", label: "Favicon (browser tab icon). Square PNG or ICO, 64×64 or larger. Empty = use the logo", type: "image", bn: "", en: "", sort: 1000 },
  { key: "site_description", group: "Brand", label: "Search description (shown by Google)", type: "plain", bn: "Bangladesh's most trusted professional painting, waterproofing and surface makeover platform.", en: "Bangladesh's most trusted professional painting, waterproofing and surface makeover platform." },
  { key: "hero_image", group: "Hero", label: "Hero image", type: "image", bn: "/assets/images/hero-room.jpg", en: "/assets/images/hero-room.jpg" },
  { key: "vis_image", group: "Color Studio", label: "Color studio image", type: "image", bn: "/assets/images/hero-room.jpg", en: "/assets/images/hero-room.jpg" },
  { key: "contact_phone", group: "Contact", label: "Phone (dial number)", type: "plain", bn: "+8801620565801", en: "+8801620565801" },
  { key: "contact_phone_display", group: "Contact", label: "Phone (display)", type: "text", bn: "+৮৮০ ১৬২০-৫৬৫৮০১", en: "+880 1620-565801" },
  { key: "contact_whatsapp", group: "Contact", label: "WhatsApp number", type: "plain", bn: "8801620565801", en: "8801620565801" },
  { key: "contact_email", group: "Contact", label: "Email", type: "plain", bn: "info@dhakapaint.com.bd", en: "info@dhakapaint.com.bd" },
  { key: "whatsapp_header_msg", group: "Contact", label: "WhatsApp message (header button)", type: "plain", bn: "Hello Dhaka Paint! I want a free site visit inspection.", en: "Hello Dhaka Paint! I want a free site visit inspection." },
  { key: "whatsapp_float_msg", group: "Contact", label: "WhatsApp message (floating button)", type: "plain", bn: "Hello Dhaka Paint! I want to get a free quote for my home.", en: "Hello Dhaka Paint! I want to get a free quote for my home." },
  { key: "footer_hours", group: "Footer", label: "Office hours", type: "text", bn: "শনিবার - বৃহস্পতিবার: সকাল ৯টা - রাত ৯টা", en: "Saturday - Thursday: 9 AM - 9 PM" },
  { key: "footer_terms", group: "Footer", label: "Bottom link: Terms", type: "text", bn: "শর্তাবলী", en: "Terms" },
  { key: "footer_warranty", group: "Footer", label: "Bottom link: Warranty", type: "text", bn: "ওয়ারেন্টি পলিসি", en: "Warranty Policy" },
  { key: "footer_privacy", group: "Footer", label: "Bottom link: Privacy", type: "text", bn: "গোপনীয়তা নীতি", en: "Privacy Policy" },
  { key: "footer_powered_text", group: "Footer", label: "Powered by: text", type: "text", bn: "Powered by soreful islam", en: "Powered by soreful islam" },
  { key: "footer_powered_url", group: "Footer", label: "Powered by: link", type: "url", bn: "https://www.facebook.com/ssorefulislam", en: "https://www.facebook.com/ssorefulislam" },
  { key: "social_facebook", group: "Social", label: "Facebook link", type: "url", bn: "https://facebook.com", en: "https://facebook.com" },
  { key: "social_instagram", group: "Social", label: "Instagram link", type: "url", bn: "https://instagram.com", en: "https://instagram.com" },
  { key: "social_youtube", group: "Social", label: "YouTube link", type: "url", bn: "https://youtube.com", en: "https://youtube.com" },
  { key: "extra_whatsapp_btn", group: "Top Bar", label: "Header WhatsApp button text", type: "plain", bn: "WhatsApp", en: "WhatsApp" },
  { key: "extra_lang_bn", group: "Top Bar", label: "Language switch: Bangla", type: "plain", bn: "বাংলা", en: "বাংলা" },
  { key: "extra_lang_en", group: "Top Bar", label: "Language switch: English", type: "plain", bn: "English", en: "English" },
];

export const seedCards: Partial<Record<SectionKey, { image?: string | null; data: Record<string, unknown> }[]>> = {
  trust_badges: [
    { data: {
        "icon": "fa-solid fa-shield-halved",
        "title": {
          "bn": "২ বছরের ওয়ারেন্টি",
          "en": "2 Years Warranty"
        },
        "sub": {
          "bn": "অফিসিয়াল লিখিত গ্যারান্টি",
          "en": "Official Service Guarantee"
        }
      } },
    { data: {
        "icon": "fa-solid fa-ruler-combined",
        "title": {
          "bn": "লেজার পরিমাপ",
          "en": "Laser Measurement"
        },
        "sub": {
          "bn": "১০০% সঠিক ডিজিটাল মেজারমেন্ট",
          "en": "Accurate to the millimeter"
        }
      } },
    { data: {
        "icon": "fa-solid fa-broom",
        "title": {
          "bn": "পোস্ট-পেইন্ট ক্লিন",
          "en": "Post-Paint Clean"
        },
        "sub": {
          "bn": "কাজ শেষে পুঙ্খানুপুঙ্খ পরিষ্কার",
          "en": "Zero mess left behind"
        }
      } },
  ],
  services: [
    { image: "/assets/images/interior-paint.jpg", data: {
        "key": "interior",
        "icon": "fa-solid fa-paint-roller",
        "badge": {
          "bn": "#১ জনপ্রিয়",
          "en": "#1 Popular"
        },
        "title": {
          "bn": "ইন্টেরিয়র পেইন্টিং",
          "en": "Interior Painting"
        },
        "desc": {
          "bn": "আমাদের ইন্টেরিয়র পেইন্টিং সেবা মসৃণ ও দীর্ঘস্থায়ী ফিনিশ নিশ্চিত করে। আধুনিক ডাস্ট-ফ্রি স্যান্ডিং ও নিখুঁত রঙের প্রয়োগে আপনার ঘর হবে উজ্জ্বল।",
          "en": "Smooth, durable, and vibrant interior walls with dust-free machine sanding, 2 coats of putty, primer, and rich emulsion finish."
        },
        "bullets": [
          {
            "bn": "ফ্রি কালার শেড পরামর্শ",
            "en": "Free color shade matching"
          },
          {
            "bn": "ডাস্ট-ফ্রি মেশিন স্যান্ডিং",
            "en": "Dust-free sanding technology"
          },
          {
            "bn": "ওয়াশেবল লাক্সারি ফিনিশ",
            "en": "Washable luxury finishes"
          }
        ],
        "price_label": {
          "bn": "শুরু মাত্র",
          "en": "Starts from"
        },
        "price": {
          "bn": "৳ ১৮ / স্কয়ার ফিট",
          "en": "৳ 18 / sq ft"
        },
        "button": {
          "bn": "কোটেশন নিন",
          "en": "Request Quote"
        }
      } },
    { image: "/assets/images/exterior-paint.jpg", data: {
        "key": "exterior",
        "icon": "fa-solid fa-brush",
        "badge": {
          "bn": "আবহাওয়া সুরক্ষা",
          "en": "Weather Guard"
        },
        "title": {
          "bn": "এক্সটেরিয়র পেইন্টিং",
          "en": "Exterior Painting"
        },
        "desc": {
          "bn": "বাংলাদেশের অতিরিক্ত বৃষ্টিপাত ও রোদ থেকে আপনার ভবনের দীর্ঘস্থায়ী সুরক্ষা। ক্র্যাক ব্রিজিং ও অ্যান্টি-ফাঙ্গাল টেকনোলজি সহ ওয়েদারকোট।",
          "en": "Weather-resistant barrier coating designed for Bangladesh's extreme monsoon and heat. Prevents cracks, algae, and UV damage."
        },
        "bullets": [
          {
            "bn": "বৃষ্টি ও রোদ প্রতিরোধক কোট",
            "en": "Rain & monsoon protection"
          },
          {
            "bn": "অ্যান্টি-ফাঙ্গাল ক্র্যাক সিলিং",
            "en": "Anti-fungal & crack sealing"
          },
          {
            "bn": "ইউভি কালার প্রোটেকশন",
            "en": "High UV resistance"
          }
        ],
        "price_label": {
          "bn": "শুরু মাত্র",
          "en": "Starts from"
        },
        "price": {
          "bn": "৳ ২৬ / স্কয়ার ফিট",
          "en": "৳ 26 / sq ft"
        },
        "button": {
          "bn": "কোটেশন নিন",
          "en": "Request Quote"
        }
      } },
    { image: "/assets/images/waterproofing.jpg", data: {
        "key": "waterproof",
        "icon": "fa-solid fa-shield-halved",
        "badge": {
          "bn": "১০০% গ্যারান্টেড",
          "en": "100% Guaranteed"
        },
        "title": {
          "bn": "ওয়াটারপ্রুফিং ও ড্যাম্প সমাধান",
          "en": "Waterproofing & Damp Proof"
        },
        "desc": {
          "bn": "ছাদ, বাথরুম, প্যারাপেট ও দেয়ালের ড্যাম্প সমস্যার স্থায়ী বৈজ্ঞানিক সমাধান। পানি চুইয়ে পড়া ও লোনা ধরা সম্পূর্ণ বন্ধ করার নিশ্চয়তা।",
          "en": "Scientific damp proofing for roofs, parapets, bathrooms, and seepage-prone walls. 100% moisture stoppage guarantee."
        },
        "bullets": [
          {
            "bn": "পজিটিভ ও নেগেটিভ ওয়াটারপ্রুফিং",
            "en": "Positive & negative pressure sealing"
          },
          {
            "bn": "রুফ হিট রিফ্লেক্টিভ কোটিং",
            "en": "Roof heat reflective coating"
          },
          {
            "bn": "৫ বছর পর্যন্ত ড্যাম্প গ্যারান্টি",
            "en": "Up to 5 years damp warranty"
          }
        ],
        "price_label": {
          "bn": "শুরু মাত্র",
          "en": "Starts from"
        },
        "price": {
          "bn": "৳ ৩৪ / স্কয়ার ফিট",
          "en": "৳ 34 / sq ft"
        },
        "button": {
          "bn": "কোটেশন নিন",
          "en": "Request Quote"
        }
      } },
    { image: "/assets/images/epoxy-floor.jpg", data: {
        "key": "epoxy",
        "icon": "fa-solid fa-layer-group",
        "badge": {
          "bn": "হাই গ্লস",
          "en": "High Gloss"
        },
        "title": {
          "bn": "ইপক্সি ফ্লোরিং",
          "en": "Epoxy Flooring"
        },
        "desc": {
          "bn": "মজবুত, পিচ্ছিল-প্রতিরোধী ও আকর্ষণীয় ফিনিশিং। আধুনিক বাসা, শোরুম, গ্যারেজ বা বাণিজ্যিক স্পেসের জন্য টেকসই ইপক্সি ফ্লোরিং।",
          "en": "High-gloss, seamless, slip-resistant 3D and metallic epoxy flooring. Ideal for modern apartments, showrooms, and garages."
        },
        "bullets": [
          {
            "bn": "জয়েন্টহীন মসৃণ ফিনিশ",
            "en": "Zero joint seamless finish"
          },
          {
            "bn": "কেমিক্যাল ও দাগ প্রতিরোধী",
            "en": "Chemical & stain resistant"
          },
          {
            "bn": "ভারী ব্যবহারের উপযোগী",
            "en": "Heavy traffic load capacity"
          }
        ],
        "price_label": {
          "bn": "শুরু মাত্র",
          "en": "Starts from"
        },
        "price": {
          "bn": "৳ ৮০ / স্কয়ার ফিট",
          "en": "৳ 80 / sq ft"
        },
        "button": {
          "bn": "কোটেশন নিন",
          "en": "Request Quote"
        }
      } },
    { image: "/assets/images/polishing.jpg", data: {
        "key": "polish",
        "icon": "fa-solid fa-wand-magic-sparkles",
        "badge": {
          "bn": "মিরর শাইন",
          "en": "Mirror Shine"
        },
        "title": {
          "bn": "সারফেস পলিশিং",
          "en": "Surface Polishing"
        },
        "desc": {
          "bn": "মার্বেল ক্রিস্টালাইজেশন, গ্রানাইট বাফিং এবং কাঠের দরজা ও আসবাবপত্রের জন্য প্রিমিয়াম ডুকো ও লাক্ষ্যর পলিশিং সেবা।",
          "en": "Crystallization polishing for Italian marble, granite buffing, and premium duco/lacquer polishing for wooden doors & furniture."
        },
        "bullets": [
          {
            "bn": "মিরর ফিনিশ মার্বেল বাফিং",
            "en": "Mirror finish marble buffing"
          },
          {
            "bn": "স্ক্র্যাচ ও দাগ দূরীকরণ",
            "en": "Scratch & stain removal"
          },
          {
            "bn": "ডুকো ও মেলামাইন উড পলিশ",
            "en": "Duco & melamine wood polish"
          }
        ],
        "price_label": {
          "bn": "শুরু মাত্র",
          "en": "Starts from"
        },
        "price": {
          "bn": "৳ ৩২ / স্কয়ার ফিট",
          "en": "৳ 32 / sq ft"
        },
        "button": {
          "bn": "কোটেশন নিন",
          "en": "Request Quote"
        }
      } },
    { image: "/assets/images/cleaning.jpg", data: {
        "key": "cleaning",
        "icon": "fa-solid fa-broom",
        "badge": {
          "bn": "ঝকঝকে পরিষ্কার",
          "en": "Spotless"
        },
        "title": {
          "bn": "টাইলস গ্রাউটিং ও ডিপ ক্লিনিং",
          "en": "Tile Grouting & Deep Clean"
        },
        "desc": {
          "bn": "টাইলস গ্রাউটিং মেরামত ও পোস্ট-কনস্ট্রাকশন স্পেশাল ডিপ ক্লিনিং। কঠিন দাগ ও রঙের ছিটা দূর করে আপনার ফ্লোরকে করবে নতুনের মতো।",
          "en": "Anti-fungal tile grouting repair and post-renovation heavy deep cleaning. Leaves your floors and bathrooms sparkling clean."
        },
        "bullets": [
          {
            "bn": "ইপক্সি গ্রাউট জয়েন্ট ফিলিং",
            "en": "Epoxy grout joint filling"
          },
          {
            "bn": "রং পরবর্তী এসিড ক্লিন",
            "en": "Paint splatter acid wash"
          },
          {
            "bn": "জীবাণুমুক্ত ডিপ ক্লিন",
            "en": "Hygienic sanitization"
          }
        ],
        "price_label": {
          "bn": "শুরু মাত্র",
          "en": "Starts from"
        },
        "price": {
          "bn": "৳ ১২ / স্কয়ার ফিট",
          "en": "৳ 12 / sq ft"
        },
        "button": {
          "bn": "কোটেশন নিন",
          "en": "Request Quote"
        }
      } },
  ],
  calc_services: [
    { data: {
        "key": "repaint",
        "icon": "fa-solid fa-rotate-left",
        "label": {
          "bn": "রি-পেইন্টিং (রং পরিবর্তন)",
          "en": "Repainting (Interior)"
        },
        "baseRate": 16.5,
        "areaMultiplier": 3.2
      } },
    { data: {
        "key": "fresh",
        "icon": "fa-solid fa-paint-roller",
        "label": {
          "bn": "নতুন পেইন্টিং (পুটি সহ)",
          "en": "Fresh Painting"
        },
        "baseRate": 23.4,
        "areaMultiplier": 3.5
      } },
    { data: {
        "key": "exterior",
        "icon": "fa-solid fa-building",
        "label": {
          "bn": "এক্সটেরিয়র ওয়েদারকোট",
          "en": "Exterior Weathercoat"
        },
        "baseRate": 30,
        "areaMultiplier": 1.8
      } },
    { data: {
        "key": "waterproof",
        "icon": "fa-solid fa-umbrella",
        "label": {
          "bn": "ড্যাম্প ও ওয়াটারপ্রুফিং",
          "en": "Waterproofing & Damp"
        },
        "baseRate": 40,
        "areaMultiplier": 1.2
      } },
    { data: {
        "key": "epoxy",
        "icon": "fa-solid fa-layer-group",
        "label": {
          "bn": "মডার্ন ইপক্সি ফ্লোর",
          "en": "Epoxy Flooring"
        },
        "baseRate": 98,
        "areaMultiplier": 1
      } },
    { data: {
        "key": "polish",
        "icon": "fa-solid fa-wand-magic-sparkles",
        "label": {
          "bn": "মার্বেল/উড পলিশিং",
          "en": "Surface Polishing"
        },
        "baseRate": 38,
        "areaMultiplier": 1
      } },
  ],
  calc_sizes: [
    { data: {
        "label": {
          "bn": "১ বিএইচকে (৬৫০ স্কয়ার ফিট)",
          "en": "1 BHK (650 sft)"
        },
        "area": 650,
        "default": 0
      } },
    { data: {
        "label": {
          "bn": "২ বিএইচকে (১০৫০ স্কয়ার ফিট)",
          "en": "2 BHK (1050 sft)"
        },
        "area": 1050,
        "default": 0
      } },
    { data: {
        "label": {
          "bn": "৩ বিএইচকে (১৪৫০ স্কয়ার ফিট)",
          "en": "3 BHK (1450 sft)"
        },
        "area": 1450,
        "default": 1
      } },
    { data: {
        "label": {
          "bn": "৪ বিএইচকে (২১০০ স্কয়ার ফিট)",
          "en": "4 BHK (2100 sft)"
        },
        "area": 2100,
        "default": 0
      } },
    { data: {
        "label": {
          "bn": "ডুপ্লেক্স (৩২০০ স্কয়ার ফিট)",
          "en": "Duplex (3200 sft)"
        },
        "area": 3200,
        "default": 0
      } },
  ],
  calc_finishes: [
    { data: {
        "key": "economy",
        "icon": "",
        "title": {
          "bn": "ইকোনমি গ্রেড",
          "en": "Economy Grade"
        },
        "desc": {
          "bn": "স্ট্যান্ডার্ড এক্রিলিক বা ডিসটেম্পার। বাজেট ফ্রেন্ডলি।",
          "en": "Standard distemper/acrylic. Budget friendly."
        },
        "multiplier": 1,
        "default": 0
      } },
    { data: {
        "key": "premium",
        "icon": "",
        "title": {
          "bn": "প্রিমিয়াম ইমালশন",
          "en": "Premium Emulsion"
        },
        "desc": {
          "bn": "লাক্সারি সিল্ক ফিনিশ, ওয়াশেবল ও দীর্ঘস্থায়ী।",
          "en": "Luxury smooth sheen, stain-resistant, washable."
        },
        "multiplier": 1.35,
        "default": 1
      } },
    { data: {
        "key": "luxury",
        "icon": "",
        "title": {
          "bn": "রয়্যাল লাক্সারি ও শাইন",
          "en": "Royal Luxury & Silk"
        },
        "desc": {
          "bn": "টেফলন কোটেড, অ্যান্টি-ব্যাকটেরিয়াল প্রিমিয়াম লুক।",
          "en": "Teflon coated, high gloss, anti-bacterial finish."
        },
        "multiplier": 1.75,
        "default": 0
      } },
  ],
  calc_inclusions: [
    { data: {
        "icon": "fa-solid fa-circle-check",
        "text": {
          "bn": "১০০% অরিজিনাল বার্জার / এশিয়ান পেইন্টস",
          "en": "100% genuine Berger, Asian Paints, Nippon"
        }
      } },
    { data: {
        "icon": "fa-solid fa-circle-check",
        "text": {
          "bn": "ফার্নিচার ও ফ্লোরে হেভি ড্রপ-শিট মাস্কিং",
          "en": "Heavy duty plastic floor & furniture masking"
        }
      } },
    { data: {
        "icon": "fa-solid fa-circle-check",
        "text": {
          "bn": "কাজের শেষে সম্পূর্ণ বেসিক ক্লিনিং ফ্রি",
          "en": "Basic post-project cleanup included"
        }
      } },
  ],
  process: [
    { data: {
        "icon": "fa-solid fa-calendar-days",
        "step": {
          "bn": "১",
          "en": "1"
        },
        "title": {
          "bn": "১. সাইট পরিদর্শনের বুকিং",
          "en": "1. Book Site Visit"
        },
        "desc": {
          "bn": "অনলাইনে বা ফোনে বিনামূল্যে সাইট পরিদর্শনের আবেদন করুন। আমাদের দল আপনার সুবিধাজনক সময়ে উপস্থিত হবে।",
          "en": "Schedule online or via WhatsApp. Our team arrives on your chosen date & time completely free of charge."
        }
      } },
    { data: {
        "icon": "fa-solid fa-ruler-combined",
        "step": {
          "bn": "২",
          "en": "2"
        },
        "title": {
          "bn": "২. লেজার পরিমাপ ও কোটেশন",
          "en": "2. Laser Measurement"
        },
        "desc": {
          "bn": "ডিজিটাল লেজার দিয়ে প্রতিটি দেয়াল সঠিকভাবে মেপে বিস্তারিত আইটেমাইজড বাজেট প্রদান করা হয়।",
          "en": "We measure walls with high-precision digital laser tools and hand you a crystal-clear itemized budget."
        }
      } },
    { data: {
        "icon": "fa-solid fa-paint-roller",
        "step": {
          "bn": "৩",
          "en": "3"
        },
        "title": {
          "bn": "৩. মাস্কিং ও পেইন্টিং",
          "en": "3. Masking & Painting"
        },
        "desc": {
          "bn": "আপনার সব আসবাবপত্র ও ফ্লোর প্লাস্টিক শিট দিয়ে ঢেকে সুরক্ষিত রাখা হয়। দক্ষ পেইন্টাররা নিখুঁত রঙ করেন।",
          "en": "We shield every sofa, appliance, and floor tile with heavy plastic. Certified painters apply flawless coats."
        }
      } },
    { data: {
        "icon": "fa-solid fa-award",
        "step": {
          "bn": "৪",
          "en": "4"
        },
        "title": {
          "bn": "৪. কোয়ালিটি চেক ও ক্লিনিং",
          "en": "4. Quality Check & Clean"
        },
        "desc": {
          "bn": "প্রজেক্ট ম্যানেজার কোয়ালিটি যাচাই করেন, মেঝে পরিষ্কার করেন এবং আপনাকে ২ বছরের লিখিত ওয়ারেন্টি কার্ড হস্তান্তর করেন।",
          "en": "Project manager audits every corner, deep cleans paint residue, and hands over your 2-Year Warranty card."
        }
      } },
  ],
  features: [
    { data: {
        "icon": "fa-solid fa-tags",
        "title": {
          "bn": "সাশ্রয়ী ও স্বচ্ছ মূল্য",
          "en": "Affordable & Transparent"
        },
        "desc": {
          "bn": "কোনো গোপন খরচ নেই। রং, মালামাল, লেবার ও ক্লিনিং সবই একটি স্বচ্ছ প্যাকেজে অন্তর্ভুক্ত।",
          "en": "Zero hidden costs. Materials, primer, labor, and cleanup are all bound in a single transparent package."
        }
      } },
    { data: {
        "icon": "fa-solid fa-shield-halved",
        "title": {
          "bn": "২ বছরের লিখিত ওয়ারেন্টি",
          "en": "2 Years Written Warranty"
        },
        "desc": {
          "bn": "রং উঠে যাওয়া, চামড়া ওঠা বা ফোসকা পড়ার বিরুদ্ধে অফিসিয়াল লিখিত সার্ভিস ওয়ারেন্টি।",
          "en": "Official warranty coverage against peeling, flaking, and blistering on all premium interior & exterior jobs."
        }
      } },
    { data: {
        "icon": "fa-solid fa-user-check",
        "title": {
          "bn": "প্রশিক্ষিত ও পেশাদার কর্মী",
          "en": "Trained & Verified Painters"
        },
        "desc": {
          "bn": "ব্যাকগ্রাউন্ড ভেরিফায়েড এবং শীর্ষস্থানীয় পেইন্ট ব্র্যান্ড কর্তৃক বিশেষভাবে প্রশিক্ষিত কারিগর।",
          "en": "Police background verified, courteous, and factory trained by top paint brands in Bangladesh."
        }
      } },
    { data: {
        "icon": "fa-solid fa-crosshairs",
        "title": {
          "bn": "লেজার পরিমাপ",
          "en": "Laser Measurement"
        },
        "desc": {
          "bn": "ডিজিটাল লেজার মেজারমেন্ট নিশ্চিত করে যে আপনি শুধুমাত্র প্রকৃত ক্ষেত্রফলের জন্য মূল্য পরিশোধ করবেন।",
          "en": "Digital laser area measurement guarantees you only pay for the exact surface square footage."
        }
      } },
    { data: {
        "icon": "fa-solid fa-user-tie",
        "title": {
          "bn": "সমর্পিত সুপারভাইজার",
          "en": "Dedicated Supervisor"
        },
        "desc": {
          "bn": "কাজের মান তদারকি ও আপনার সাথে যোগাযোগের জন্য একজন সার্বক্ষণিক ডেডিকেটেড সুপারভাইজার থাকেন।",
          "en": "One single point of contact (POC) oversees safety, timeline, and quality so you never have to supervise."
        }
      } },
    { data: {
        "icon": "fa-solid fa-palette",
        "title": {
          "bn": "বিনামূল্যে রঙ পরামর্শ",
          "en": "Free Color Consultation"
        },
        "desc": {
          "bn": "আমাদের কালার কনসালটেন্ট আপনার ঘরের আলো ও আসবাবের সাথে মিলিয়ে সঠিক রঙের শেড নির্বাচন করে দেন।",
          "en": "Our in-house design experts help you pick the ideal color palettes for lighting and room dimensions."
        }
      } },
    { data: {
        "icon": "fa-solid fa-broom",
        "title": {
          "bn": "বিঘ্নবিহীন অভিজ্ঞতা",
          "en": "Zero Mess & Clean Finish"
        },
        "desc": {
          "bn": "কাজ শুরুর পূর্বে মাস্কিং প্রটেকশন এবং কাজ শেষে পরিচ্ছন্নতা সম্পন্ন করে হস্তান্তর করা হয়।",
          "en": "Full floor and furniture masking before work, plus spotless post-painting cleaning before handover."
        }
      } },
    { data: {
        "icon": "fa-solid fa-clock",
        "title": {
          "bn": "নির্দিষ্ট সময়ে ডেলিভারি",
          "en": "Guaranteed On-Time"
        },
        "desc": {
          "bn": "আমরা নির্ধারিত চুক্তি অনুযায়ী নির্দিষ্ট সময়ের মধ্যে শতভাগ নিখুঁতভাবে প্রজেক্ট সম্পন্ন করি।",
          "en": "We agree on project completion dates in writing and deliver on time with dedicated multi-painter crews."
        }
      } },
  ],
  swatches: [
    { data: {
        "name": {
          "bn": "Vibrant Rose",
          "en": "Vibrant Rose"
        },
        "code": "0398P",
        "hex": "#F87171"
      } },
    { data: {
        "name": {
          "bn": "Sky Breeze",
          "en": "Sky Breeze"
        },
        "code": "7421M",
        "hex": "#38BDF8"
      } },
    { data: {
        "name": {
          "bn": "Mint Serenity",
          "en": "Mint Serenity"
        },
        "code": "2104P",
        "hex": "#34D399"
      } },
    { data: {
        "name": {
          "bn": "Golden Glow",
          "en": "Golden Glow"
        },
        "code": "0823T",
        "hex": "#FBBF24"
      } },
    { data: {
        "name": {
          "bn": "Velvet Lilac",
          "en": "Velvet Lilac"
        },
        "code": "9123M",
        "hex": "#A78BFA"
      } },
    { data: {
        "name": {
          "bn": "Blush Blossom",
          "en": "Blush Blossom"
        },
        "code": "5120P",
        "hex": "#F472B6"
      } },
    { data: {
        "name": {
          "bn": "Nordic Mist",
          "en": "Nordic Mist"
        },
        "code": "8291P",
        "hex": "#94A3B8"
      } },
    { data: {
        "name": {
          "bn": "Warm Cream",
          "en": "Warm Cream"
        },
        "code": "0102P",
        "hex": "#FDE047"
      } },
  ],
  gallery_filters: [
    { data: {
        "key": "all",
        "label": {
          "bn": "সব প্রকল্প",
          "en": "All Projects"
        }
      } },
    { data: {
        "key": "interior",
        "label": {
          "bn": "ইন্টেরিয়র পেইন্ট",
          "en": "Interior Paint"
        }
      } },
    { data: {
        "key": "exterior",
        "label": {
          "bn": "এক্সটেরিয়র পেইন্ট",
          "en": "Exterior Paint"
        }
      } },
    { data: {
        "key": "waterproof",
        "label": {
          "bn": "ওয়াটারপ্রুফিং",
          "en": "Waterproofing"
        }
      } },
    { data: {
        "key": "epoxy",
        "label": {
          "bn": "ইপক্সি ও পলিশ",
          "en": "Epoxy & Polish"
        }
      } },
  ],
  gallery: [
    { image: "/assets/images/work-living-1.jpg", data: {
        "category": "interior",
        "tag": {
          "bn": "ইন্টেরিয়র পেইন্ট",
          "en": "Interior Paint"
        },
        "title": {
          "bn": "লাক্সারি ৩ বিএইচকে লিভিং রুম",
          "en": "Luxury 3BHK Living Room"
        },
        "location": {
          "bn": "গুলশান ২, ঢাকা",
          "en": "Gulshan 2, Dhaka"
        }
      } },
    { image: "/assets/images/work-bedroom-2.jpg", data: {
        "category": "interior",
        "tag": {
          "bn": "ইন্টেরিয়র পেইন্ট",
          "en": "Interior Paint"
        },
        "title": {
          "bn": "মাস্টার বেডরুম স্যাটিন সিল্ক ফিনিশ",
          "en": "Master Bedroom Satin Silk Finish"
        },
        "location": {
          "bn": "বনানী ডিওএইচএস, ঢাকা",
          "en": "Banani DOHS, Dhaka"
        }
      } },
    { image: "/assets/images/work-exterior-3.jpg", data: {
        "category": "exterior",
        "tag": {
          "bn": "এক্সটেরিয়র ওয়েদারকোট",
          "en": "Exterior Weathercoat"
        },
        "title": {
          "bn": "মডার্ন ডুপ্লেক্স ভিলা এক্সটেরিয়র",
          "en": "Modern Duplex Villa Exterior"
        },
        "location": {
          "bn": "বসুন্ধরা আর/এ, ঢাকা",
          "en": "Bashundhara R/A, Dhaka"
        }
      } },
    { image: "/assets/images/work-epoxy-4.jpg", data: {
        "category": "epoxy",
        "tag": {
          "bn": "ইপক্সি ফ্লোরিং",
          "en": "Epoxy Flooring"
        },
        "title": {
          "bn": "মেটালিক ৩ডি ইপক্সি ফ্লোর",
          "en": "Metallic 3D Epoxy Floor"
        },
        "location": {
          "bn": "ধানমন্ডি, ঢাকা",
          "en": "Dhanmondi, Dhaka"
        }
      } },
    { image: "/assets/images/waterproofing.jpg", data: {
        "category": "waterproof",
        "tag": {
          "bn": "ওয়াটারপ্রুফিং",
          "en": "Waterproofing"
        },
        "title": {
          "bn": "ছাদের ড্যাম্প ও লিকেজ সিল",
          "en": "Rooftop Damp & Leakage Seal"
        },
        "location": {
          "bn": "উত্তরা সেক্টর ৭, ঢাকা",
          "en": "Uttara Sector 7, Dhaka"
        }
      } },
    { image: "/assets/images/work-texture-6.jpg", data: {
        "category": "interior",
        "tag": {
          "bn": "টেক্সচার পেইন্ট",
          "en": "Texture Paint"
        },
        "title": {
          "bn": "ইটালিয়ান স্টাকো অ্যাকসেন্ট ওয়াল",
          "en": "Italian Stucco Accent Wall"
        },
        "location": {
          "bn": "মিরপুর ডিওএইচএস, ঢাকা",
          "en": "Mirpur DOHS, Dhaka"
        }
      } },
  ],
  partners: [
    { data: {
        "name": {
          "bn": "Berger Paints",
          "en": "Berger Paints"
        }
      } },
    { data: {
        "name": {
          "bn": "Asian Paints",
          "en": "Asian Paints"
        }
      } },
    { data: {
        "name": {
          "bn": "Nippon Paint",
          "en": "Nippon Paint"
        }
      } },
    { data: {
        "name": {
          "bn": "Elite Paint",
          "en": "Elite Paint"
        }
      } },
    { data: {
        "name": {
          "bn": "Roxy Paints",
          "en": "Roxy Paints"
        }
      } },
  ],
  testimonials: [
    { data: {
        "name": {
          "bn": "তানভীর আহমেদ",
          "en": "Tanvir Ahmed"
        },
        "avatar": {
          "bn": "তা",
          "en": "TA"
        },
        "location": {
          "bn": "গুলশান ২, ঢাকা",
          "en": "Gulshan 2, Dhaka"
        },
        "project": {
          "bn": "৩ বিএইচকে লাক্সারি ইন্টেরিয়র",
          "en": "3 BHK Luxury Interior"
        },
        "text": {
          "bn": "\"Dhaka Paint মাত্র ৪ দিনে গুলশানে আমার ৩ রুমের ফ্ল্যাট সম্পূর্ণ পেইন্ট করেছে। তাদের সুপারভাইজার সব ফার্নিচার সুন্দরভাবে ঢেকে কাজ করিয়েছেন। কাজের ফিনিশিং চমৎকার এবং ২ বছরের ওয়ারেন্টি বড় নিশ্চিন্ততা!\"",
          "en": "\"Dhaka Paint painted my 3-bedroom apartment in Gulshan within just 4 days. The supervisor ensured complete masking of my wooden furniture, and the walls look stunning. The 2-year warranty gives huge peace of mind!\""
        },
        "rating": 5
      } },
    { data: {
        "name": {
          "bn": "নুসরাত জাহান",
          "en": "Nusrat Jahan"
        },
        "avatar": {
          "bn": "নু",
          "en": "NJ"
        },
        "location": {
          "bn": "উত্তরা সেক্টর ৭, ঢাকা",
          "en": "Uttara Sector 7, Dhaka"
        },
        "project": {
          "bn": "ওয়াটারপ্রুফিং ও পেইন্টিং",
          "en": "Waterproofing & Paint"
        },
        "text": {
          "bn": "\"আমার বাসার ছাদে ও বেডরুমে বৃষ্টির পানিতে লোনা ধরে ড্যাম্প হয়ে গিয়েছিল। Dhaka Paint-এর ওয়াটারপ্রুফিং টিম এসে নিখুঁতভাবে সিলিং করেছে। এখন কোনো লিকেজ নেই, অসাধারণ কাজ!\"",
          "en": "\"We had severe rainwater seepage and damp patches on our rooftop and master bedroom. Dhaka Paint's waterproofing team stopped the leak completely. Very courteous and clean work!\""
        },
        "rating": 5
      } },
    { data: {
        "name": {
          "bn": "আর্কিটেক্ট রফিকুল ইসলাম",
          "en": "Architect Rafiqul Islam"
        },
        "avatar": {
          "bn": "রা",
          "en": "RI"
        },
        "location": {
          "bn": "ধানমন্ডি, ঢাকা",
          "en": "Dhanmondi, Dhaka"
        },
        "project": {
          "bn": "ইপক্সি ফ্লোরিং ও পলিশ",
          "en": "Epoxy Flooring & Polish"
        },
        "text": {
          "bn": "\"ধানমন্ডিতে আমার ডিজাইন স্টুডিওর মেঝের মেটালিক ইপক্সি ফ্লোরিং Dhaka Paint করেছে। দেখতে আন্তর্জাতিক মানের এবং পরিষ্কার করা খুব সহজ। কোনো দরকষাকষির ঝামেলা নেই, অত্যন্ত পেশাদার।\"",
          "en": "\"The metallic epoxy floor they did for my design studio in Dhanmondi is breathtaking. All our clients ask who did it. Transparent pricing, no bargaining hassle, true professionals.\""
        },
        "rating": 5
      } },
  ],
  faqs: [
    { data: {
        "q": {
          "bn": "১। আপনারা কি স্থাপনা ভিসিট করতে কোনো চার্জ করেন?",
          "en": "1. Do you charge for the initial site visit?"
        },
        "a": {
          "bn": "না, এটি আগ্রহী গ্রাহকদের জন্য সম্পূর্ণ একটি বিনামূল্যের সেবা। আমাদের ইঞ্জিনিয়ার সাইট ভিজিট করে ডিজিটাল লেজার দিয়ে পরিমাপ করে আসবেন কোনো প্রকার খরচ ছাড়া।",
          "en": "No, absolutely not! Our site visits, digital laser area measurements, and color advice are 100% free with no obligation to book."
        }
      } },
    { data: {
        "q": {
          "bn": "২। আপনারা কি প্রাইস কোটেশন দেয়ার জন্য চার্জ করেন?",
          "en": "2. Do you charge for estimates or price quotations?"
        },
        "a": {
          "bn": "না, আমরা আমাদের গ্রাহকদের পাঠানো অনুমান বা কোটেশনের জন্য কোনো প্রকার চার্জ নিই না। আইটেমাইজড কোটেশন সম্পূর্ণ বিনামূল্যে প্রদান করা হয়।",
          "en": "No, we never charge for sending detailed itemized quotations. You will receive a transparent breakdown of materials, primer, putty, labor, and timeline for free."
        }
      } },
    { data: {
        "q": {
          "bn": "৩। আপনারা কি কালার কন্সালটেশন সেবা দিয়ে থাকেন এবং এর জন্য কেমন চার্জ করেন?",
          "en": "3. Do you provide color consultation services and what are the charges?"
        },
        "a": {
          "bn": "জী, আগ্রহী গ্রাহকদের আমরা অভিজ্ঞ কালার কন্সালটেন্ট দিয়ে বিনামূল্যে কালার ম্যাচিং ও শেড সিলেকশন সেবা দিয়ে থাকি, কোনোরূপ চার্জ ছাড়াই।",
          "en": "Yes! We provide complimentary color consultation, digital shade cards, and sample test patches on your walls at zero extra cost."
        }
      } },
    { data: {
        "q": {
          "bn": "৪। প্রোজেক্ট চলাকালীন আমার যেকোনো প্রয়োজনে যোগাযোগ করার জন্য কি কেউ থাকবে?",
          "en": "4. Will there be a dedicated Point of Contact (POC) to address my concerns?"
        },
        "a": {
          "bn": "হ্যাঁ, প্রতিটি প্রজেক্টে একজন ডেডিকেটেড সাইট সুপারভাইজার উপস্থিত থাকেন। তিনি আপনার সকল প্রশ্ন ও চাহিদার জন্য একক যোগাযোগকারী (POC) হিসেবে কাজ করবেন।",
          "en": "Yes. An assigned project supervisor is stationed at your premises throughout the project duration to manage painters, track progress, and update you daily."
        }
      } },
    { data: {
        "q": {
          "bn": "৫। আমাকে কি রং এবং আনুষঙ্গিক ম্যাটেরিয়াল আলাদা করে কিনে দিতে হবে?",
          "en": "5. Do I need to buy paint and materials separately?"
        },
        "a": {
          "bn": "না! আমরা রং, আনুষঙ্গিক ম্যাটেরিয়াল, পুটি, প্রাইমার, লেবার, ও পেইন্ট পরবর্তী বেসিক ক্লিনিংসহ প্যাকেজ প্রাইস দিয়ে থাকি। আপনার সকল প্রয়োজনের সমাধান পাবেন এক জায়গা থেকেই।",
          "en": "No! Dhaka Paint provides end-to-end turnkey packages. Our quotation includes genuine Berger/Asian Paints materials, putty, primer, masking films, labor, and post-project cleanup."
        }
      } },
    { data: {
        "q": {
          "bn": "৬। কাজের সময় ফার্নিচার ও মেঝে রঙের ছিটা থেকে কীভাবে রক্ষা করা হয়?",
          "en": "6. How do you protect my furniture and floors from paint splashes?"
        },
        "a": {
          "bn": "কাজ শুরুর পূর্বে আমাদের দক্ষ দল সব আসবাবপত্র, ফ্লোর টাইলস ও সুইচবোর্ড হেভি-ডিউটি প্লাস্টিক ড্রপ শিট ও মাস্কিং টেপ দিয়ে সুরক্ষিতভাবে ঢেকে নেন।",
          "en": "Before opening a single paint can, our crew covers all your furniture, electronic appliances, and floors with heavy-duty drop sheets and premium masking tapes."
        }
      } },
  ],
};

export const seedForms: Omit<FormDef, "id" | "active">[] = [
  {
    "slug": "booking",
    "title": {
      "bn": "ফ্রি সাইট পরিদর্শন ও লেজার পরিমাপের বুকিং",
      "en": "Book Free Site Inspection & Laser Estimate"
    },
    "description": {
      "bn": "নিচের ফর্মটি পূরণ করুন। আমাদের প্রজেক্ট ম্যানেজার ৩০ মিনিটের মধ্যে ফোন করে আপনার সাইট ভিজিট কনফার্ম করবেন।",
      "en": "Enter your details below. Our supervisor will call within 30 minutes to confirm your preferred visit time."
    },
    "submit_label": {
      "bn": "বুকিং সম্পন্ন করুন",
      "en": "Confirm Free Inspection Booking"
    },
    "success_title": {
      "bn": "আপনার অনুরোধটি সফলভাবে গৃহীত হয়েছে!",
      "en": "Appointment Request Received!"
    },
    "success_message": {
      "bn": "ধন্যবাদ! আমাদের প্রজেক্ট সুপারভাইজার অতি দ্রুত আপনার সাথে ফোনে যোগাযোগ করবেন।",
      "en": "Thank you! Our supervisor will contact you shortly to confirm your free site visit."
    },
    "fields": [
      {
        "name": "name",
        "label": {
          "bn": "আপনার নাম",
          "en": "Your Full Name"
        },
        "placeholder": {
          "bn": "যেমন: তানভীর হাসান",
          "en": "e.g. Tanvir Hasan"
        },
        "type": "text",
        "required": true
      },
      {
        "name": "phone",
        "label": {
          "bn": "ফোন নম্বর (যেমন: ০১৭xxxxxxxx)",
          "en": "Phone Number (e.g. 017xxxxxxxx)"
        },
        "placeholder": {
          "bn": "017xxxxxxxx",
          "en": "017xxxxxxxx"
        },
        "type": "tel",
        "required": true
      },
      {
        "name": "area",
        "label": {
          "bn": "আপনার ঠিকানা / এলাকা",
          "en": "Area / Location in Bangladesh"
        },
        "placeholder": {
          "bn": "যেমন: গুলশান / উত্তরা / ধানমন্ডি",
          "en": "e.g. Gulshan / Uttara / Dhanmondi"
        },
        "type": "text",
        "required": true
      },
      {
        "name": "service",
        "label": {
          "bn": "প্রয়োজনীয় সেবা নির্বাচন করুন",
          "en": "Select Service Required"
        },
        "placeholder": {
          "bn": "সেবা নির্বাচন করুন",
          "en": "Select a service"
        },
        "type": "select",
        "required": true,
        "options": [
          {
            "value": "interior",
            "label": {
              "bn": "ইন্টেরিয়র পেইন্টিং",
              "en": "Interior Painting"
            }
          },
          {
            "value": "exterior",
            "label": {
              "bn": "এক্সটেরিয়র পেইন্টিং",
              "en": "Exterior Weathercoat"
            }
          },
          {
            "value": "waterproof",
            "label": {
              "bn": "ড্যাম্প ও ওয়াটারপ্রুফিং",
              "en": "Waterproofing"
            }
          },
          {
            "value": "epoxy",
            "label": {
              "bn": "ইপক্সি ফ্লোরিং",
              "en": "Epoxy Flooring"
            }
          },
          {
            "value": "polish",
            "label": {
              "bn": "সারফেস পলিশিং",
              "en": "Marble / Wood Polish"
            }
          },
          {
            "value": "cleaning",
            "label": {
              "bn": "টাইলস গ্রাউটিং ও ডিপ ক্লিন",
              "en": "Tile Grout"
            }
          },
          {
            "value": "full-home",
            "label": {
              "bn": "সম্পূর্ণ ফ্ল্যাট রিনোভেশন",
              "en": "Full Home Renovation"
            }
          }
        ]
      },
      {
        "name": "date",
        "label": {
          "bn": "সাইট পরিদর্শনের সুবিধাজনক তারিখ",
          "en": "Preferred Inspection Date"
        },
        "placeholder": {
          "bn": "তারিখ নির্বাচন করুন",
          "en": "Select a date"
        },
        "type": "date",
        "required": true
      },
      {
        "name": "notes",
        "label": {
          "bn": "অতিরিক্ত তথ্য (ফ্ল্যাটের সাইজ, ড্যাম্প সমস্যা ইত্যাদি)",
          "en": "Additional Details (Apartment size, damp issues, etc.)"
        },
        "placeholder": {
          "bn": "আপনার কোনো বিশেষ চাহিদা বা বিবরণ থাকলে লিখুন...",
          "en": "Tell us about any special needs or details..."
        },
        "type": "textarea",
        "required": false
      }
    ]
  },
];
