/* ============================================================
   Milestones: content data for notes.html
   Edit this file only. assets/milestones.js groups the events by year,
   puts the newest first, and draws the road and the dashed links.

   TO ADD AN EVENT: copy one { ... }, line anywhere in the list and edit it.

   date   "2026.5.11", "2026.5" or "2026"; decides the year and the order
   place  where it happened
   text   one sentence
   icon   education | defense | research | teaching | talk | poster |
          award | funding | service | publication
   photo  (optional) { src: "assets/images/....jpg", alt: "what it shows" }
          With src: "" a "photo" slot shows in local preview, never on the live site.

   Publications here are first or co-first author only; the rest stay in the CV.

   MILESTONES_OPEN: how many of the newest years start unfolded (the rest open on click).
   ============================================================ */
window.MILESTONES_OPEN = 3;
window.MILESTONES = [
  { date: "2027.1", place: "University of Florida", icon: "education",
    text: "Jiayu starts his Ph.D. in Comparative Biomedical Sciences with a Graduate Research Assistantship!" },

  { date: "2026.10", place: "University of Florida", icon: "research",
    text: "Jiayu joined the Department of Infectious Diseases and Immunology as an OPS Research Assistant." },
  { date: "2026.8", place: "University of Nebraska-Lincoln", icon: "education",
    text: "Jiayu received his M.S. in Food Science and Technology with a minor in Statistics!",
    photo: { src: "assets/images/graduation-ms.jpg", alt: "Jiayu Tang in a graduation gown holding a mortarboard" } },
  { date: "2026.5.11", place: "University of Nebraska-Lincoln", icon: "defense",
    text: "Jiayu completed his M.Sc. thesis defense!",
    photo: { src: "", alt: "Jiayu Tang at his M.Sc. thesis defense" } },
  { date: "2026.5", place: "Nebraska Food Innovation Center", icon: "talk",
    text: "Jiayu gave a public presentation on dietary pulses, the gut microbiota, and health." },
  { date: "2026.3", place: "Missouri Valley Branch ASM Annual Meeting", icon: "poster",
    text: "Jiayu presented a poster on his dry bean clinical trial." },
  { date: "2026", place: "University of Nebraska-Lincoln", icon: "funding",
    text: "Jiayu received the Chancellor's Graduate Research Grant!" },

  { date: "2025.9", place: "University of Nebraska-Lincoln", icon: "service",
    text: "Jiayu became a Graduate Representative in the Graduate Student Assembly." },
  { date: "2025.4", place: "University of Nebraska-Lincoln", icon: "poster",
    text: "Jiayu presented his poster on dietary pulses at three symposiums." },
  { date: "2025.2", place: "University of Nebraska-Lincoln", icon: "teaching",
    text: "Jiayu began a series of three guest lectures on systematic reviews for FDST 498." },
  { date: "2025", place: "University of Nebraska-Lincoln", icon: "award",
    text: "Jiayu received the Excellence in the Department of Food Science and Technology award!" },

  { date: "2024.8", place: "University of Nebraska-Lincoln", icon: "education",
    text: "Jiayu started his M.S. in Food Science and Technology." },
  { date: "2024.6", place: "University of Nebraska-Lincoln and Northwest A&F University", icon: "education",
    text: "Jiayu completed his dual bachelor's degrees in food science!" },
  { date: "2024.3.19", place: "University of Nebraska-Lincoln", icon: "funding",
    text: "Jiayu received Graduate Research Assistantship for his Master's!" },
  { date: "2024", place: "University of Nebraska-Lincoln", icon: "award",
    text: "Jiayu received the Mary and Charles C. Cooper / Emma I. Sharpless Fellowship!" },

  { date: "2023.8", place: "University of Nebraska-Lincoln", icon: "teaching",
    text: "Jiayu began working as a Teaching Assistant." },

  { date: "2022.4", place: "Northwest A&F University", icon: "research",
    text: "Jiayu began undergraduate research with Dr. Chunxia Xiao." },

  { date: "2020.9", place: "Northwest A&F University", icon: "education",
    text: "Jiayu started his dual bachelor's program in food science." },
  { date: "2020", place: "Northwest A&F University", icon: "award",
    text: "Jiayu received the Undergraduate Merit Scholarship, the first of three years in a row!" },
];
