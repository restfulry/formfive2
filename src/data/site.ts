export type NavItem = {
  label: string;
  href: string;
};

export type HeroData = {
  titleLines: string[];
  subtitle: string;
  cta: string;
  vimeoUrl: string;
  posterSrc: string;
};

export type ClientData = {
  name: string;
  logoSrc: string;
};

export type PositioningData = {
  headlineLines: string[];
  industriesTitle: string;
  industriesLines: string[];
  body: string;
};

export type TestimonialData = {
  quote: string;
  name: string;
  title: string;
};

export type ServiceStep = {
  step: string;
  title: string;
  body: string;
};

export type StudioData = {
  titleLines: string[];
  body: string;
  imageSrcs: string[];
};

export type CtaData = {
  titleLines: string[];
  body: string;
  cta: string;
};

export type WorkProject = {
  title: string;
  category: string;
  year: string;
  thumbSrc: string;
  vimeoUrl: string;
};

export type AboutData = {
  story: string;
  values: string[];
  team: { name: string; role: string }[];
};

export type ContactData = {
  email: string;
  phone: string;
  location: string;
  formFields: { label: string; name: string; type: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const hero: HeroData = {
  titleLines: ["Motion to", "Emotion"],
  subtitle: "We connect your brand to your customers through creativity.",
  cta: "Tell us about your project",
  vimeoUrl: "https://vimeo.com/872423965/5259f3b75d?fl=tl&fe=ec",
  posterSrc: "/assets/website/photos/170711-DSC04648-1.jpg",
};

export const clients: ClientData[] = [
  { name: "CAA", logoSrc: "/assets/website/client-logos/CAA.png" },
  { name: "CPPA", logoSrc: "/assets/website/client-logos/CPPA.png" },
  { name: "GBC", logoSrc: "/assets/website/client-logos/GBC.png" },
  { name: "IBI", logoSrc: "/assets/website/client-logos/IBI.png" },
  { name: "Jack.org", logoSrc: "/assets/website/client-logos/Jack.org.png" },
  { name: "MTO", logoSrc: "/assets/website/client-logos/MTO.png" },
  { name: "Ontario Discover", logoSrc: "/assets/website/client-logos/ONT_Discover_logo.jpeg" },
  { name: "One&Only", logoSrc: "/assets/website/client-logos/One&Only.png" },
  { name: "Queen's", logoSrc: "/assets/website/client-logos/Queen's.png" },
];

export const positioning: PositioningData = {
  headlineLines: ["We film", "Real people.", "Real places.", "Real stories."],
  industriesTitle: "Content for",
  industriesLines: ["Tourism,", "Hospitality,", "& Real-World", "Organizations"],
  body:
    "We help organizations build brand and community through emotion-focussed and strategic video content. Grow your audience, drive sales, and build lasting awareness through evergreen and seasonal content.",
};

export const testimonial: TestimonialData = {
  quote:
    "Their team has single-handedly elevated the quality of our entire organization's content.",
  name: "Joey P",
  title: "Creative Services Director, Destination Ontario",
};

export const services: ServiceStep[] = [
  {
    step: "1",
    title: "Marketing Strategy",
    body:
      "What makes your organization special? Should you start with a brand video, Instagram, or Facebook Ads? We'll analyze your brand, audience, and positioning to create tailored strategies.",
  },
  {
    step: "2",
    title: "Pre-Production",
    body:
      "Our pre-production process lays the foundation for the execution of the strategy — from conceptualization, to scriptwriting, and storyboarding.",
  },
  {
    step: "3",
    title: "Production",
    body:
      "Set days! We'll take out the cameras and turn visions into reality, and reality into cinematic scenes.",
  },
  {
    step: "4",
    title: "Post-Production",
    body:
      "We tie everything together to create the final piece(s), whether it be a mini-documentary, 10s ads, or your brand anthem.",
  },
];

export const studio: StudioData = {
  titleLines: ["Our studio", "Is the world"],
  body: "In the modern world, connection is all about people & place.",
  imageSrcs: [
    "/assets/website/photos/170711-DSC04648-1.jpg",
    "/assets/website/photos/20170501-_DSC5638.jpg",
    "/assets/website/photos/20170812-DSC03154-19.jpg",
    "/assets/website/photos/20171212-_DSC2050.jpg",
  ],
};

export const cta: CtaData = {
  titleLines: ["Let's make", "Magic", "Together."],
  body: "Message us for your video and photo needs. We'd love to hear from you.",
  cta: "Tell us about your project",
};

export const workProjects: WorkProject[] = [];

export const about: AboutData = {
  story:
    "Form Five is a creative video production company that makes brands feel human. We film real people, real places, and real stories to help organizations connect with audiences through emotion-focussed content.",
  values: [
    "Human-first storytelling",
    "Collaborative production",
    "Emotive visual craft",
    "Strategic distribution",
  ],
  team: [
    { name: "Alex Chen", role: "Creative Director" },
    { name: "Maya Patel", role: "Producer" },
    { name: "Jordan Lee", role: "Cinematographer" },
    { name: "Sam Brooks", role: "Editor" },
  ],
};

export const contact: ContactData = {
  email: "hello@formfive.ca",
  phone: "+1 (416) 555-0199",
  location: "Proudly based in Toronto, Canada (but not far from the airport)",
  formFields: [
    { label: "Name", name: "name", type: "text" },
    { label: "Email", name: "email", type: "email" },
    { label: "Company", name: "company", type: "text" },
    { label: "Project Details", name: "details", type: "textarea" },
  ],
};
