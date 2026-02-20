// ============================================================================
// Site Configuration
// ============================================================================

export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "Lumina Studios | Professional Photography",
  description: "Premium photography and videography services for editorial, commercial, and luxury brands. Capturing visions with artistic excellence.",
  language: "en",
};

// ============================================================================
// Navigation Configuration
// ============================================================================

export interface NavItem {
  label: string;
  href: string;
}

export interface NavigationConfig {
  logo: string;
  items: NavItem[];
}

export const navigationConfig: NavigationConfig = {
  logo: "LUMINA",
  items: [
    { label: "Works", href: "#works" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
};

// ============================================================================
// Hero Section Configuration
// ============================================================================

export interface HeroConfig {
  title: string;
  subtitle: string;
  backgroundImage: string;
  servicesLabel: string;
  copyright: string;
}

export const heroConfig: HeroConfig = {
  title: "LUMINA",
  subtitle: "Capture Your Vision",
  backgroundImage: "/hero-main.jpg",
  servicesLabel: "Photography | Video | Post",
  copyright: "© 2024 Lumina Studios",
};

// ============================================================================
// About Section Configuration
// ============================================================================

export interface AboutConfig {
  titleLine1: string;
  titleLine2: string;
  description: string;
  image1: string;
  image1Alt: string;
  image2: string;
  image2Alt: string;
  authorImage: string;
  authorName: string;
  authorBio: string;
}

export const aboutConfig: AboutConfig = {
  titleLine1: "We blend artistry with technical excellence,",
  titleLine2: "creating visual stories that captivate and endure.",
  description: "At Lumina Studios, we believe every frame tells a story. With over a decade of experience in editorial, commercial, and luxury photography, our team transforms creative visions into stunning visual narratives that resonate with audiences and elevate brands.",
  image1: "/about-1.jpg",
  image1Alt: "Professional photographer in studio",
  image2: "/about-2.jpg",
  image2Alt: "Behind the scenes photography session",
  authorImage: "/photographer.jpg",
  authorName: "Marcus Chen",
  authorBio: "Award-winning photographer with 15+ years of experience capturing moments for Vogue, Harper's Bazaar, and luxury brands worldwide. Passionate about light, shadow, and the art of visual storytelling.",
};

// ============================================================================
// Works Section Configuration
// ============================================================================

export interface WorkItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface WorksConfig {
  title: string;
  subtitle: string;
  projects: WorkItem[];
}

export const worksConfig: WorksConfig = {
  title: "Selected Works",
  subtitle: "A curated collection of our finest work.",
  projects: [
    { id: 1, title: "Crimson Elegance", category: "Editorial", image: "/work-1.jpg" },
    { id: 2, title: "Shadows & Light", category: "Portrait", image: "/work-2.jpg" },
    { id: 3, title: "Essence Collection", category: "Commercial", image: "/work-3.jpg" },
    { id: 4, title: "Urban Geometry", category: "Architecture", image: "/work-4.jpg" },
  ],
};

// ============================================================================
// Services Section Configuration
// ============================================================================

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface ServicesConfig {
  title: string;
  subtitle: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  title: "Our Craft",
  subtitle: "Every project is an opportunity to push boundaries.",
  services: [
    { 
      id: "01", 
      title: "Editorial Photography", 
      description: "High-end fashion and editorial shoots for magazines, lookbooks, and brand campaigns.", 
      image: "/service-1.jpg" 
    },
    { 
      id: "02", 
      title: "Wedding & Events", 
      description: "Capturing timeless moments with an artistic approach to your special day.", 
      image: "/service-2.jpg" 
    },
    { 
      id: "03", 
      title: "Product Photography", 
      description: "Luxury product imagery that elevates your brand and drives conversions.", 
      image: "/service-3.jpg" 
    },
    { 
      id: "04", 
      title: "Video Production", 
      description: "Cinematic video content from concept to final cut for brands and campaigns.", 
      image: "/service-4.jpg" 
    },
  ],
};

// ============================================================================
// Testimonials Section Configuration
// ============================================================================

export interface TestimonialItem {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

export interface TestimonialsConfig {
  title: string;
  testimonials: TestimonialItem[];
}

export const testimonialsConfig: TestimonialsConfig = {
  title: "Client Voices",
  testimonials: [
    { 
      id: 1, 
      name: "Sarah Mitchell", 
      title: "Creative Director, Vogue", 
      quote: "Lumina Studios transformed our vision into reality. Their attention to detail and artistic sensibility is unmatched in the industry.", 
      image: "/testimonial-1.jpg" 
    },
    { 
      id: 2, 
      name: "James Richardson", 
      title: "CEO, Luxe Brands", 
      quote: "Working with Marcus and his team was an absolute pleasure. They captured the essence of our brand perfectly.", 
      image: "/testimonial-2.jpg" 
    },
    { 
      id: 3, 
      name: "Elena Vasquez", 
      title: "Fashion Designer", 
      quote: "The level of professionalism and creativity exceeded all expectations. Truly world-class photography.", 
      image: "/testimonial-3.jpg" 
    },
  ],
};

// ============================================================================
// Pricing Section Configuration
// ============================================================================

export interface PricingPlan {
  id: number;
  name: string;
  price: number;
  unit: string;
  featured: boolean;
  features: string[];
}

export interface PricingConfig {
  title: string;
  subtitle: string;
  ctaButtonText: string;
  plans: PricingPlan[];
}

export const pricingConfig: PricingConfig = {
  title: "Investment",
  subtitle: "Premium packages crafted for exceptional results.",
  ctaButtonText: "Choose Plan",
  plans: [
    { 
      id: 1, 
      name: "Essential", 
      price: 800, 
      unit: "per session", 
      featured: false, 
      features: [
        "2-hour studio session",
        "25 edited high-res photos",
        "Online gallery",
        "Basic retouching",
        "7-day delivery"
      ] 
    },
    { 
      id: 2, 
      name: "Professional", 
      price: 2500, 
      unit: "per session", 
      featured: true, 
      features: [
        "Full-day shoot (8 hours)",
        "75 edited high-res photos",
        "Private online gallery",
        "Advanced retouching",
        "3-day priority delivery",
        "Behind-the-scenes video"
      ] 
    },
    { 
      id: 3, 
      name: "Enterprise", 
      price: 7500, 
      unit: "per project", 
      featured: false, 
      features: [
        "Multi-day campaign shoot",
        "200+ edited photos",
        "Dedicated project manager",
        "Premium retouching",
        "48-hour rush delivery",
        "Full video production",
        "Usage rights included"
      ] 
    },
  ],
};

// ============================================================================
// FAQ Section Configuration
// ============================================================================

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQConfig {
  title: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  title: "FAQ",
  faqs: [
    { 
      question: "What is your typical turnaround time?", 
      answer: "Most projects are delivered within 7-14 days depending on the package selected. Rush delivery options are available for time-sensitive campaigns." 
    },
    { 
      question: "Do you travel for destination shoots?", 
      answer: "Absolutely. We regularly travel worldwide for editorial and commercial projects. Travel fees are calculated based on location and duration." 
    },
    { 
      question: "Can we request specific editing styles?", 
      answer: "Yes, we work closely with clients to achieve their desired aesthetic. We offer everything from natural light looks to dramatic high-fashion retouching." 
    },
    { 
      question: "What equipment do you use?", 
      answer: "We shoot with professional medium format and full-frame cameras, complemented by a complete lighting setup and cinema-grade video equipment." 
    },
    { 
      question: "How do we book a session?", 
      answer: "Simply reach out through our contact form with your project details. We'll schedule a consultation to discuss your vision and provide a custom quote." 
    },
  ],
};

// ============================================================================
// Blog Section Configuration
// ============================================================================

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  category: string;
}

export interface BlogConfig {
  title: string;
  subtitle: string;
  allPostsLabel: string;
  readMoreLabel: string;
  readTimePrefix: string;
  posts: BlogPost[];
}

export const blogConfig: BlogConfig = {
  title: "Studio Notes",
  subtitle: "Insights from our creative journey.",
  allPostsLabel: "All Posts",
  readMoreLabel: "Read More",
  readTimePrefix: "Read ",
  posts: [
    { 
      id: 1, 
      title: "The Art of Natural Light", 
      excerpt: "Discover how to harness golden hour and ambient light to create stunning, emotive portraits that feel authentic and timeless.", 
      readTime: "5 min", 
      date: "Mar 15, 2024", 
      image: "/blog-1.jpg", 
      category: "Tips" 
    },
    { 
      id: 2, 
      title: "Behind the Lens: Editorial Process", 
      excerpt: "A deep dive into our creative process for high-fashion editorial shoots, from concept development to final delivery.", 
      readTime: "8 min", 
      date: "Feb 28, 2024", 
      image: "/blog-2.jpg", 
      category: "Behind the Scenes" 
    },
  ],
};

// ============================================================================
// Contact Section Configuration
// ============================================================================

export interface ContactFormOption {
  value: string;
  label: string;
}

export interface ContactConfig {
  title: string;
  subtitle: string;
  nameLabel: string;
  emailLabel: string;
  projectTypeLabel: string;
  projectTypePlaceholder: string;
  projectTypeOptions: ContactFormOption[];
  messageLabel: string;
  submitButtonText: string;
  image: string;
}

export const contactConfig: ContactConfig = {
  title: "Let's Create Together",
  subtitle: "Your vision deserves an extraordinary presentation.",
  nameLabel: "Name *",
  emailLabel: "Email *",
  projectTypeLabel: "Project Type",
  projectTypePlaceholder: "Select...",
  projectTypeOptions: [
    { value: "editorial", label: "Editorial Photography" },
    { value: "commercial", label: "Commercial / Product" },
    { value: "wedding", label: "Wedding / Event" },
    { value: "video", label: "Video Production" },
    { value: "other", label: "Other" },
  ],
  messageLabel: "Message",
  submitButtonText: "Send Message",
  image: "/contact.jpg",
};

// ============================================================================
// Footer Configuration
// ============================================================================

export interface FooterLink {
  label: string;
  href: string;
  icon?: string;
}

export interface FooterConfig {
  marqueeText: string;
  marqueeHighlightChars: string[];
  navLinks1: FooterLink[];
  navLinks2: FooterLink[];
  ctaText: string;
  ctaHref: string;
  copyright: string;
  tagline: string;
}

export const footerConfig: FooterConfig = {
  marqueeText: "Every Vision Deserves to Be Captured",
  marqueeHighlightChars: ["V", "C"],
  navLinks1: [
    { label: "Home", href: "#hero" },
    { label: "Works", href: "#works" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
  ],
  navLinks2: [
    { label: "Instagram", href: "#", icon: "Instagram" },
    { label: "Dribbble", href: "#", icon: "Dribbble" },
    { label: "Contact", href: "#contact" },
  ],
  ctaText: "View More",
  ctaHref: "#works",
  copyright: "© 2024 Lumina Studios. All rights reserved.",
  tagline: "Crafted with passion",
};
