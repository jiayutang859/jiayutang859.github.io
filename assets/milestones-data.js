/* ============================================================
   Milestones: content data for notes.html and the News list on Home
   Edit this file only. assets/milestones.js sorts the events (newest first),
   groups them, draws the thread, and shows the newest five on Home.

   TO ADD AN EVENT: copy one { ... }, line anywhere in the list and edit it.

   date   "2026.5.11"; decides the group and the order. Day unknown: use the 1st, "2026.5.1"
   place  (optional) where it happened
   text   one sentence
   icon   education | defense | research | teaching | talk | poster | work |
          award | funding | service | publication
   link   (optional) web address; the sentence becomes a link
   photo  (optional) { src: "assets/images/milestones/....jpg", alt: "what it shows" }
          Shown in a 4:3 frame and enlarged on click; save new pictures as 720 x 540 JPG so they all match.
          With src: "" a "photo" slot shows in local preview, never on the live site.

   MILESTONES_OPEN    how many of the newest groups start unfolded (the rest open on click)
   MILESTONES_GROUPS  runs of years shown as one group; every other year is its own group
   ============================================================ */
window.MILESTONES_OPEN = 3;
window.MILESTONES_GROUPS = [{ from: 2020, to: 2024 }];

window.MILESTONES = [
  { date: "2027.1.1", place: "University of Florida", icon: "education",
    text: "Jiayu starts his Ph.D. journey in Comparative Biomedical Sciences Program!" },

  { date: "2026.10.15", place: "University of Florida", icon: "research",
    text: "Jiayu started as an OPS Research Assistant in the Department of Infectious Diseases and Immunology!" },
  { date: "2026.8.16", place: "University of Nebraska-Lincoln", icon: "education",
    text: "Jiayu graduated with his M.S. in Food Science and Technology and a minor in Statistics!",
    photo: { src: "assets/images/graduation-ms.jpg", alt: "Jiayu Tang in a graduation gown holding a mortarboard" } },
  { date: "2026.5.11", place: "University of Nebraska-Lincoln", icon: "defense",
    text: "Jiayu completed his M.Sc. thesis defense!", link: "https://digitalcommons.unl.edu/cgi/viewcontent.cgi?params=/context/foodscidiss/article/1169/&path_info=Jiayu_Tang_MS_Thesis.pdf",
    photo: { src: "assets/images/milestones/2026-05-11-thesis-defense.jpg", alt: "Jiayu Tang with five lab mates beside the title slide of his M.Sc. thesis defense" } },
  { date: "2026.3.22", place: "University of Nebraska-Lincoln", icon: "funding",
    text: "Jiayu received the Chancellor's Graduate Research Grant with his clinical trial research!" },

  { date: "2025.9.1", place: "University of Nebraska-Lincoln", icon: "service",
    text: "Jiayu became a Graduate Representative in the Graduate Student Assembly." },
  { date: "2025.5.7", place: "University of Nebraska-Lincoln", icon: "award",
    text: "Jiayu received the Excellence in the Department of Food Science and Technology award!",
    photo: { src: "assets/images/milestones/2025-05-07-department-award.jpg", alt: "Jiayu Tang receiving a certificate of achievement on stage" } },
  { date: "2025.4.16", place: "University of Nebraska-Lincoln", icon: "poster",
    text: "Jiayu gave a poster presentation!",
    photo: { src: "assets/images/milestones/2025-04-16-poster.jpg", alt: "Jiayu Tang standing beside his research poster" } },

  { date: "2024.10.16", place: "University of Nebraska-Lincoln", icon: "award",
    text: "Jiayu received the Mary and Charles C. Cooper / Emma I. Sharpless Fellowship!",
    photo: { src: "assets/images/milestones/2024-10-16-fellowship-certificate.jpg", alt: "Certificate of Award for the Mary and Charles C. Cooper / Emma I. Sharpless Fellowship" } },
  { date: "2024.5.18", place: "University of Nebraska-Lincoln and Northwest A&F University", icon: "education",
    text: "Jiayu completed his dual bachelor's degrees in food science!",
    photo: { src: "assets/images/milestones/2024-05-18-undergraduate-graduation.jpg", alt: "Jiayu Tang in cap and gown at commencement in Memorial Stadium" } },
  { date: "2024.3.18", place: "University of Nebraska-Lincoln", icon: "funding",
    text: "Jiayu received Graduate Research Assistantship for his Master's!" },

  { date: "2023.9.26", place: "Northwest A&F University", icon: "award",
    text: "Jiayu received the Undergraduate Merit Scholarship!" },
  { date: "2023.8.15", place: "Northwest A&F University", icon: "service",
    text: "Jiayu completed his one-year appointment as Academic Assistant!",
    photo: { src: "assets/images/milestones/2023-08-15-appointment-letter.jpg", alt: "Letter of appointment from the College of Food Science and Engineering, Northwest A&F University" } },
  { date: "2023.8.5", place: "Foods", icon: "publication",
    text: "Jiayu published a paper as co-author!", link: "https://doi.org/10.3390/foods12152964",
    photo: { src: "assets/images/milestones/2023-08-05-foods-paper.jpg", alt: "Cover page of the article in Foods" } },
  { date: "2023.3.15", place: "Xi'an New Oriental Education & Technology Group", icon: "work",
    text: "Jiayu completed his internship!",
    photo: { src: "assets/images/milestones/2023-03-15-internship-certificate.jpg", alt: "Certificate of internship from New Oriental" } },

  { date: "2022.12.19", place: "Northwest A&F University", icon: "award",
    text: "Jiayu won Second Prize in the College Students Pastry Baking Skills Contest!",
    photo: { src: "assets/images/milestones/2022-12-19-baking-contest-certificate.jpg", alt: "Certificate of honor from Northwest A&F University" } },
  { date: "2022.10.12", place: "Journal of the Science of Food and Agriculture", icon: "publication",
    text: "Jiayu published a paper as co-author!", link: "https://doi.org/10.1002/jsfa.12270",
    photo: { src: "assets/images/milestones/2022-10-12-jsfa-paper.jpg", alt: "First page of the review in the Journal of the Science of Food and Agriculture" } },
  { date: "2022.9.26", place: "Northwest A&F University", icon: "award",
    text: "Jiayu received the Undergraduate Merit Scholarship!" },
  { date: "2022.9.15", place: "Northwest A&F University", icon: "service",
    text: "Jiayu completed his one-year appointment as Communications Lead!",
    photo: { src: "assets/images/milestones/2022-09-15-appointment-letter.jpg", alt: "Letter of appointment from the College of Food Science and Engineering, Northwest A&F University" } },

  { date: "2021.9.26", place: "Northwest A&F University", icon: "award",
    text: "Jiayu received the Undergraduate Merit Scholarship!" },
];
