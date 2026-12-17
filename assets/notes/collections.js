/* ============================================================
   Collections — content data for collections.html
   Edit this file to add thoughts, photographs, or chef-time pictures.
   assets/notes/notes.js renders it; nothing here is duplicated in HTML.

   thoughts[] date (YYYY-MM-DD), text (a sentence or a short paragraph)
   longer[]   longer notes: title, date (YYYY-MM-DD, used only for newest-first order),
              summary (two sentences), link
   photos[]   src (1800px, lightbox), thumb (900px, panel + grid), w, h, date, caption
   chef[]     same shape as photos[]

   The FIRST entry of photos[] and chef[] is the signature picture that each
   panel opens on; the rest follow in the order written here.
   Originals live in studio/photography and studio/chef_time (not published).
   ============================================================ */
window.COLLECTIONS = {
  // Short fragments. Add newest first, e.g.
  // { "date": "2026-10-01", "text": "…", "tags": ["research"] }
  thoughts: [],

  longer: [
  {
    "title": "From Interaction to Outcome",
    "date": "2026-10-04",
    "summary": "Functional foods, the gut microbiome, clinical trials, and antibodies kept returning me to one question: why does an interaction produce one outcome rather than another, and can we change it? This is my research philosophy, and the five-stage cycle I use to work on it: observe, understand, model and predict, validate, modulate.",
    "link": "notes/from-interaction-to-outcome.html"
  },
  {
    "title": "AI-Designed Antibodies in 2026: The Hard Parts, the Pipelines, and the Path to Patients",
    "date": "2026-10-14",
    "summary": "My map of the industry around my research: where AI antibody design is still hard, what the newest methods can do, and how far AI-made drugs have travelled. It ends with the milestones that would mark real translation and who stands to benefit.",
    "link": "notes/ai-drug-discovery.html"
  },
  {
    "title": "What AI Is, and How I Use It: Thoughts on Terence Tao’s “Slightly Drunk Collaborator”",
    "date": "2026-10-16",
    "summary": "Three years of using AI, from shock and speed to anxiety and a loss of meaning. Why I reject push-button autonomy, let AI either propose or execute but never both, and keep the thinking for myself.",
    "link": "notes/ai-slightly-drunk-collaborator.html"
  },
  {
    "title": "A High Score Isn’t a Truth",
    "date": "2026-11-29",
    "summary": "De novo generators crank out antibody candidates far faster than any wet lab can test them, and almost all the optimisation still happens on the model side. The lesson transfers from gut microbiome trials: a score is a stand-in until someone proves it correlates with a real-world outcome, and optimising the stand-in produces highly productive nonsense.",
    "link": "notes/designs-we-cannot-test.html"
  },
  {
    "title": "Universal Answers, or Universal Strategies",
    "date": "2026-11-29",
    "summary": "Machine learning usually means only one thing by generalization: a transferable rule that answers directly for a target it has never seen. There is a second kind we name far less often, where the search procedure transfers instead of the answer, and the two make different assumptions, produce different outputs and fail in different ways.",
    "link": "notes/universal-answers-or-universal-strategies.html"
  },
  {
    "title": "Stop Now! You Should Minimize Your Publication Counts.",
    "date": "2026-12-01",
    "summary": "When writing, coding and even reviewing get cheap, a paper stops being a scarce signal, and the publication count becomes the least informative number on a CV. My bet is that the value is moving to what a paper describes but can’t contain: datasets, strategies, infrastructure and independent validation.",
    "link": "notes/minimize-your-publication-count.html"
  }
],

  photos: [
  {
    "src": "assets/collections/photography/tjy1390.jpg",
    "thumb": "assets/collections/photography/thumb/tjy1390.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2026-07-22",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/tjy0745.jpg",
    "thumb": "assets/collections/photography/thumb/tjy0745.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2026-11-23",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/tjy0907.jpg",
    "thumb": "assets/collections/photography/thumb/tjy0907.jpg",
    "w": 1200,
    "h": 1800,
    "date": "2026-11-23",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/tjy1596.jpg",
    "thumb": "assets/collections/photography/thumb/tjy1596.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2026-07-24",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/tjy1431.jpg",
    "thumb": "assets/collections/photography/thumb/tjy1431.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2026-07-23",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/tjy1151.jpg",
    "thumb": "assets/collections/photography/thumb/tjy1151.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2026-06-27",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/tjy1078.jpg",
    "thumb": "assets/collections/photography/thumb/tjy1078.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2026-06-26",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/3-22-26-8939.jpg",
    "thumb": "assets/collections/photography/thumb/3-22-26-8939.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2026-03-22",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/3-21-26-8570.jpg",
    "thumb": "assets/collections/photography/thumb/3-21-26-8570.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2026-03-21",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/3-13-26-7767.jpg",
    "thumb": "assets/collections/photography/thumb/3-13-26-7767.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2026-03-13",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/3-13-26-8001.jpg",
    "thumb": "assets/collections/photography/thumb/3-13-26-8001.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2026-03-13",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/12-24-25-4159.jpg",
    "thumb": "assets/collections/photography/thumb/12-24-25-4159.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2025-12-24",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/12-24-25-4277.jpg",
    "thumb": "assets/collections/photography/thumb/12-24-25-4277.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2025-12-24",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/adg2324.jpg",
    "thumb": "assets/collections/photography/thumb/adg2324.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2025-04-19",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/adg00102.jpg",
    "thumb": "assets/collections/photography/thumb/adg00102.jpg",
    "w": 1200,
    "h": 1800,
    "date": "2024-12-28",
    "caption": ""
  },
  {
    "src": "assets/collections/photography/adg00547.jpg",
    "thumb": "assets/collections/photography/thumb/adg00547.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2024-12-28",
    "caption": ""
  }
],

  chef: [
  {
    "src": "assets/collections/chef/adg2173.jpg",
    "thumb": "assets/collections/chef/thumb/adg2173.jpg",
    "w": 1800,
    "h": 1800,
    "date": "2025-01-19",
    "caption": ""
  },
  {
    "src": "assets/collections/chef/img-2820-2.jpg",
    "thumb": "assets/collections/chef/thumb/img-2820-2.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2026-12-17",
    "caption": ""
  },
  {
    "src": "assets/collections/chef/img-0618.jpg",
    "thumb": "assets/collections/chef/thumb/img-0618.jpg",
    "w": 1800,
    "h": 1350,
    "date": "2026-11-09",
    "caption": ""
  },
  {
    "src": "assets/collections/chef/img-0560.jpg",
    "thumb": "assets/collections/chef/thumb/img-0560.jpg",
    "w": 1349,
    "h": 1800,
    "date": "2026-10-29",
    "caption": ""
  },
  {
    "src": "assets/collections/chef/adg01211.jpg",
    "thumb": "assets/collections/chef/thumb/adg01211.jpg",
    "w": 1800,
    "h": 1200,
    "date": "2025-01-01",
    "caption": ""
  },
  {
    "src": "assets/collections/chef/img-2323.jpg",
    "thumb": "assets/collections/chef/thumb/img-2323.jpg",
    "w": 1800,
    "h": 1800,
    "date": "",
    "caption": ""
  },
  {
    "src": "assets/collections/chef/img-2324.jpg",
    "thumb": "assets/collections/chef/thumb/img-2324.jpg",
    "w": 1800,
    "h": 1800,
    "date": "",
    "caption": ""
  },
  {
    "src": "assets/collections/chef/img-2326.jpg",
    "thumb": "assets/collections/chef/thumb/img-2326.jpg",
    "w": 1800,
    "h": 1800,
    "date": "",
    "caption": ""
  },
  {
    "src": "assets/collections/chef/img-8623.jpg",
    "thumb": "assets/collections/chef/thumb/img-8623.jpg",
    "w": 1800,
    "h": 1800,
    "date": "",
    "caption": ""
  },
  {
    "src": "assets/collections/chef/img-8624.jpg",
    "thumb": "assets/collections/chef/thumb/img-8624.jpg",
    "w": 1800,
    "h": 1800,
    "date": "",
    "caption": ""
  },
  {
    "src": "assets/collections/chef/img-8627.jpg",
    "thumb": "assets/collections/chef/thumb/img-8627.jpg",
    "w": 1800,
    "h": 1800,
    "date": "",
    "caption": ""
  },
  {
    "src": "assets/collections/chef/img-8628.jpg",
    "thumb": "assets/collections/chef/thumb/img-8628.jpg",
    "w": 1800,
    "h": 1199,
    "date": "",
    "caption": ""
  }
]
};
