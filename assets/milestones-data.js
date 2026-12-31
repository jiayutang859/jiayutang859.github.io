/* ============================================================
   Milestones: content data for notes.html
   Edit this file only. assets/milestones.js sorts the years (newest first),
   draws the curved line and lays everything out.

   TO ADD A MILESTONE: copy one { ... }, line into the year it belongs to and
   edit the text. For a new year, copy a whole { year: ..., items: [ ... ] }, block.
   Items appear in the order written here.

   type     education | experience | publication | award | scholarship | funding |
            talk | presentation | service      (sets the label, icon and colour)
   title    the main line
   detail   (optional) smaller second line: institution, venue, journal
   when     (optional) dates, only if they say more than the year does
   link     (optional) web address; the title becomes a link
   authors  (optional) for publications. J. Tang is highlighted;
            # = co-first author, * = corresponding author
   photo    (optional) { src: "assets/images/....jpg", alt: "what it shows" }
   draft    (optional) true = placeholder: shown in local preview, never on the live site

   Degrees sit in the year they were earned (the Ph.D. in the year it starts);
   everything else sits in the year it began.
   Publications here are first or co-first author only; the rest stay in the CV.
   ============================================================ */
window.MILESTONES = [
  {
    year: 2027,
    items: [
      { type: "education", title: "Ph.D., Comparative Biomedical Sciences", detail: "University of Florida", when: "From January" },
      { type: "funding", title: "Graduate Research Assistantship", detail: "Department of Infectious Diseases and Immunology, University of Florida", when: "From January" },
    ],
  },
  {
    year: 2026,
    items: [
      { type: "education", title: "M.S., Food Science and Technology; Minor in Statistics", detail: "University of Nebraska–Lincoln", when: "2024–2026",
        photo: { src: "assets/images/graduation-ms.jpg", alt: "Jiayu Tang in a graduation gown holding a mortarboard" } },
      { type: "experience", title: "OPS Research Assistant", detail: "Department of Infectious Diseases and Immunology, University of Florida", when: "Oct–Dec" },
      { type: "publication", title: "Exploring the impact of different dietary pulse market classes on human gut microbiota and health",
        authors: "J. Tang#, C. Adinchezor#, …, E. Deehan*", when: "In preparation" },
      { type: "publication", title: "Effect of distinct dietary pulse market classes on gut microbiome and health markers: a systematic review of intervention trials",
        authors: "J. Tang#, C. Rasmussen#, E. Deehan*", when: "In preparation" },
      { type: "talk", title: "Exploring the impact of different dietary pulse market classes on human gut microbiota and health", detail: "Nebraska Food Innovation Center" },
      { type: "presentation", title: "Effect of different Nebraska dry bean market classes on human health and the gut microbiota", detail: "Poster · Missouri Valley Branch ASM Annual Meeting" },
      { type: "funding", title: "Chancellor's Graduate Research Grant", detail: "$400 · Graduate Student Assembly, University of Nebraska–Lincoln" },
      { type: "award", title: "Add an award", detail: "Institution or organization", draft: true },
    ],
  },
  {
    year: 2025,
    items: [
      { type: "award", title: "Excellence in the Department of Food Science and Technology", detail: "University of Nebraska–Lincoln" },
      { type: "presentation", title: "Exploring the impact of different dietary pulse market classes on host metabolic health and gut microbiome", detail: "Poster · Three symposiums at the University of Nebraska–Lincoln" },
      { type: "service", title: "Graduate Representative", detail: "Graduate Student Assembly, University of Nebraska–Lincoln", when: "2025–2026" },
      { type: "talk", title: "Guest Lecturer, FDST 498", detail: "Three lectures on systematic review methods and AI-assisted screening" },
    ],
  },
  {
    year: 2024,
    items: [
      { type: "education", title: "B.Sc., Food Science and Technology", detail: "University of Nebraska–Lincoln (dual degree)", when: "2020–2024" },
      { type: "education", title: "B.Eng., Food Science and Engineering", detail: "Northwest A&F University (dual degree)", when: "2020–2024" },
      { type: "scholarship", title: "Mary and Charles C. Cooper / Emma I. Sharpless Fellowship", detail: "University of Nebraska–Lincoln" },
      { type: "funding", title: "Graduate Research Assistantship", detail: "Department of Food Science and Technology, University of Nebraska–Lincoln", when: "2024–2026" },
      { type: "service", title: "Junior Reviewer, Clinical Nutrition" },
    ],
  },
  {
    year: 2023,
    items: [
      { type: "experience", title: "Teaching Assistant", detail: "University of Nebraska–Lincoln", when: "2023–2024" },
      { type: "presentation", title: "Add a talk or presentation", detail: "Event, place", draft: true },
    ],
  },
  {
    year: 2022,
    items: [
      { type: "experience", title: "Undergraduate Research Assistant", detail: "College of Food Science and Engineering, Northwest A&F University", when: "2022–2023" },
      { type: "service", title: "Academic Advisor", detail: "College of Food Science and Engineering, Northwest A&F University", when: "2022–2023" },
    ],
  },
  {
    year: 2020,
    items: [
      { type: "scholarship", title: "Undergraduate Merit Scholarship", detail: "Northwest A&F University", when: "2020–2023" },
      { type: "education", title: "Add how it started", detail: "School, city", draft: true },
    ],
  },
];
