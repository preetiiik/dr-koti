// `icon` is an array of SVG path strings; `clay` switches to the terracotta colour variant.
export const TABS = [
  ["all", "All"],
  ["children", "Children"],
  ["young", "Teens & Young Adults"],
  ["adults", "Adults"],
  ["fertility", "Fertility"],
];

export const SERVICES = [
  {
    id: "knee", group: "adults", featured: true, tag: "Adults · Major Focus",
    image: "Knee Pain.png", imageAlt: "A person holding a painful knee",
    icon: ["M9 2v7a3 3 0 0 0 6 0V2M9 22v-7a3 3 0 0 1 6 0v7"], dot: true,
    title: "Knee & Joint Pain", concern: "Knee and joint pain",
    text: "Our main area of focus for adults aged about 35 to 75. Ayurvedic treatment with medicines prepared in our clinic, together with physiotherapy guidance and suggested exercises to support comfortable, everyday movement.",
  },
  {
    id: "resp", group: "children", tag: "Children",
    image: "Respiratory child.png", imageAlt: "Respiratory infection care for children",
    icon: ["M3 12h4l2-4 3 8 2-4h7"],
    title: "Recurrent Respiratory Infections", concern: "Recurrent respiratory infections (child)",
    text: "Support for children who often catch coughs, colds and chest infections, or have needed repeated hospital stays.",
  },
  {
    id: "lbw", group: "children", tag: "Children",
    image: "low birth weight.png", imageAlt: "Care for low birth weight babies",
    icon: ["M12 21s-7-4.5-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.5-7 11-7 11z"],
    title: "Low Birth Weight (LBW) Care", concern: "Low birth weight care",
    text: "Gentle care and guidance for low birth weight babies and the concerns that come with it.",
  },
  {
    id: "dev", group: "children", tag: "Children",
    image: "Development .png", imageAlt: "Support for childhood development",
    icon: ["M4 20l4-8 4 4 4-10 4 14"],
    title: "Developmental Delays", concern: "Developmental delays",
    text: "Assessment and supportive care for children who are slower to reach growth or developmental milestones.",
  },
  {
    id: "immunity-growth", group: "children", tag: "Children",
    image: "k-swarnabindu.png", imageAlt: "A golden dropper above a boy's face for K-Swarnabindu consultation", imageFit: "contain", mediaTheme: "herbal",
    icon: [],
    title: "K-Swarnabindu", concern: "K-Swarnabindu",
    text: "Personalised consultation for children's immunity, growth, appetite and digestion concerns, with Ayurvedic care and guidance based on the doctor's assessment.",
  },
  {
    id: "memory", group: "children", tag: "Children",
    image: "Memory development.png", imageAlt: "Memory and learning support for children",
    icon: ["M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"],
    title: "Memory & Learning Support", concern: "Memory and learning concerns",
    text: "Care for concerns related to concentration, memory and learning in school-going children.",
  },
  {
    id: "acne", group: "young", tag: "Teens & Young Adults", clay: true,
    image: "Acne and  Hair Loss.png", imageAlt: "A person concerned about acne and hair loss",
    icon: [], circles: [["12", "12", "9"], ["9", "10", "1"], ["15", "14", "1"], ["14", "8", ".8"]],
    title: "Acne & Hair Loss", concern: "Acne and hair loss",
    text: "Ayurvedic care for skin and hair concerns, looking at diet, lifestyle and underlying factors.",
  },
  {
    id: "pcod", group: "young", tag: "Teens & Young Adults", clay: true,
    image: "PCOS .png", imageAlt: "PCOD and PCOS care",
    icon: ["M12 14v7M9 18h6"], circles: [["12", "9", "5"]],
    title: "PCOD / PCOS", concern: "PCOD / PCOS",
    text: "Consultation and ongoing support for PCOD and PCOS-related concerns in young women.",
  },
  {
    id: "menstrual", group: "young", tag: "Teens & Young Adults", clay: true,
    image: "Menstural health.png", imageAlt: "Menstrual health care",
    icon: ["M3 10h18M8 3v4M16 3v4"], rect: { x: 3, y: 5, w: 18, h: 16, r: 2 }, circles: [["12", "15", "1.5"]],
    title: "Menstrual Health", concern: "Menstrual health",
    text: "Care for irregular periods and other menstrual health concerns.",
  },
  {
    id: "diabetes", group: "adults", tag: "Adults",
    image: "Diabetics.png", imageAlt: "Diabetes care",
    icon: ["M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"],
    title: "Diabetes Care", concern: "Diabetes care",
    text: "Supportive Ayurvedic care for diabetes, along with diet and lifestyle guidance.",
  },
  {
    id: "kidney-stones", group: "adults", tag: "Adults",
    image: "kidney-stone-treatment.png", imageAlt: "An illustration of kidney stones beside an adult experiencing abdominal pain",
    icon: [],
    title: "Kidney Stone Treatment", concern: "Kidney stone treatment",
    text: "Consultation and supportive Ayurvedic care for kidney stone concerns, with personalised guidance based on the doctor's assessment.",
  },
  {
    id: "thyroid", group: "adults young", tag: "Young Adults & Adults",
    image: "Thyroid.png", imageAlt: "Thyroid health care",
    icon: ["M6 4c0 6 12 6 12 0M6 20c0-6 12-6 12 0", "M12 10v4"],
    title: "Thyroid Care", concern: "Thyroid care",
    text: "Consultation and care for thyroid-related concerns at any adult age.",
  },
  {
    id: "fertility", group: "fertility", tag: "Fertility", clay: true,
    image: "Infertility.png", imageAlt: "Fertility consultation and support",
    icon: [], circles: [["9", "12", "4"], ["15", "12", "4"]],
    title: "Infertility Consultation", concern: "Infertility consultation",
    text: "Private, respectful consultation and Ayurvedic care for couples facing infertility-related concerns.",
  },
];

export const CONCERNS = [
  "Knee and joint pain", "Diabetes care", "Kidney stone treatment", "Thyroid care", "PCOD / PCOS", "Menstrual health",
  "Acne and hair loss", "Recurrent respiratory infections (child)", "Low birth weight care",
  "Developmental delays", "K-Swarnabindu", "Memory and learning concerns", "Infertility consultation", "Other",
];

export const MARQUEE = [
  "Knee & Joint Pain", "Diabetes Care", "Thyroid Care", "PCOD / PCOS", "Menstrual Health",
  "Acne & Hair Loss", "Child Respiratory Care", "Low Birth Weight Care", "Developmental Delays",
  "Memory & Learning", "Infertility Consultation",
];
