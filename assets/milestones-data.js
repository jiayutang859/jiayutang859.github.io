/* ============================================================
   Milestones: content data for notes.html and the News list on Home
   Edit this file only. assets/milestones.js sorts the events (newest first),
   groups them, draws the thread, and shows the newest five on Home.

   TO ADD AN EVENT: copy one { ... }, line anywhere in the list and edit it.

   date   "2026.5.11", "2026.5" or "2026"; decides the group and the order
   place  (optional) where it happened
   text   one sentence
   icon   education | defense | research | teaching | talk | poster | work |
          award | funding | service | publication
   link   (optional) web address; the sentence becomes a link
   photo  (optional) { src: "assets/images/....jpg", alt: "what it shows" }
          With src: "" a "photo" slot shows in local preview, never on the live site.

   MILESTONES_OPEN    how many of the newest groups start unfolded (the rest open on click)
   MILESTONES_GROUPS  runs of years shown as one group; every other year is its own group
   ============================================================ */
window.MILESTONES_OPEN = 3;
window.MILESTONES_GROUPS = [{ from: 2020, to: 2024 }];

window.MILESTONES = [
  { date: "2027.1", place: "University of Florida", icon: "education",
    text: "Jiayu starts his Ph.D. in Comparative Biomedical Sciences with a Graduate Research Assistantship!" },

  { date: "2026.10.15", place: "University of Florida", icon: "research",
    text: "Jiayu started as an OPS Research Assistant in the Department of Infectious Diseases and Immunology!" },
  { date: "2026.8.16", place: "University of Nebraska-Lincoln", icon: "education",
    text: "Jiayu graduated with his M.S. in Food Science and Technology and a minor in Statistics!",
    photo: { src: "assets/images/graduation-ms.jpg", alt: "Jiayu Tang in a graduation gown holding a mortarboard" } },
  { date: "2026.5.11", place: "University of Nebraska-Lincoln", icon: "defense",
    text: "Jiayu completed his M.Sc. thesis defense!",
    photo: { src: "", alt: "Jiayu Tang at his M.Sc. thesis defense" } },
  { date: "2026.5", place: "Nebraska Food Innovation Center", icon: "talk",
    text: "Jiayu gave a public presentation on dietary pulses, the gut microbiota, and health." },
  { date: "2026.3.22", place: "University of Nebraska-Lincoln", icon: "funding",
    text: "Jiayu received the Chancellor's Graduate Research Grant from the Graduate Student Assembly!" },
  { date: "2026.3", place: "Missouri Valley Branch ASM Annual Meeting", icon: "poster",
    text: "Jiayu presented a poster on his dry bean clinical trial." },

  { date: "2025.9", place: "University of Nebraska-Lincoln", icon: "service",
    text: "Jiayu became a Graduate Representative in the Graduate Student Assembly." },
  { date: "2025.5.7", place: "University of Nebraska-Lincoln", icon: "award",
    text: "Jiayu received the Excellence in the Department of Food Science and Technology award!" },
  { date: "2025.4.16", place: "ASM Annual Meeting", icon: "poster",
    text: "Jiayu gave a poster presentation!" },
  { date: "2025.2", place: "University of Nebraska-Lincoln", icon: "teaching",
    text: "Jiayu began a series of three guest lectures on systematic reviews for FDST 498." },

  { date: "2024.10.16", place: "University of Nebraska-Lincoln", icon: "award",
    text: "Jiayu received the Mary and Charles C. Cooper / Emma I. Sharpless Fellowship!" },
  { date: "2024.8", place: "University of Nebraska-Lincoln", icon: "education",
    text: "Jiayu started his M.S. in Food Science and Technology." },
  { date: "2024.6", place: "University of Nebraska-Lincoln and Northwest A&F University", icon: "education",
    text: "Jiayu completed his dual bachelor's degrees in food science!" },
  { date: "2024.3.18", place: "University of Nebraska-Lincoln", icon: "funding",
    text: "Jiayu received Graduate Research Assistantship for his Master's!" },

  { date: "2023.8.15", place: "Northwest A&F University", icon: "service",
    text: "Jiayu completed his one-year appointment as Academic Assistant!" },
  { date: "2023.8.5", place: "Foods", icon: "publication",
    text: "Jiayu published a paper as co-author!", link: "https://doi.org/10.3390/foods12152964" },
  { date: "2023.8", place: "University of Nebraska-Lincoln", icon: "teaching",
    text: "Jiayu began working as a Teaching Assistant." },
  { date: "2023.3.15", place: "Xi'an New Oriental Education & Technology Group", icon: "work",
    text: "Jiayu completed his internship!" },

  { date: "2022.12.19", icon: "award",
    text: "Jiayu won Second Prize in the College Students Pastry Baking Skills Contest!" },
  { date: "2022.10.12", place: "Journal of the Science of Food and Agriculture", icon: "publication",
    text: "Jiayu published a paper as co-author!", link: "https://doi.org/10.1002/jsfa.12270" },
  { date: "2022.9.15", place: "Northwest A&F University", icon: "service",
    text: "Jiayu completed his one-year appointment as Communications Lead!" },
  { date: "2022.4", place: "Northwest A&F University", icon: "research",
    text: "Jiayu began undergraduate research with Dr. Chunxia Xiao." },

  { date: "2020.9", place: "Northwest A&F University", icon: "education",
    text: "Jiayu started his dual bachelor's program in food science." },
  { date: "2020", place: "Northwest A&F University", icon: "award",
    text: "Jiayu received the Undergraduate Merit Scholarship, the first of three years in a row!" },
];
