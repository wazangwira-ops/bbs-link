/* BBS Link: everything on the page comes from here. For a new client, copy this folder, then change this file, the photos and the details at the top of index.html. */
window.LINK = {
  name: "Brandwise Business Solutions",
  tagline: "Where Innovation Meets Delivery",
  area: "Lusaka, Zambia",
  hours: "Mon to Fri, 08:00 to 17:00",   // leave empty to hide
  // used for "Open now" and "Closed now". Days: 1 is Monday. Lusaka time.
  open: { days: [1, 2, 3, 4, 5], from: "08:00", to: "17:00" },
  // weekday public holidays, shown as closed. Add the new dates each year.
  holidays: ["2026-12-25", "2027-01-01", "2027-03-08", "2027-03-12", "2027-03-26", "2027-03-29", "2027-04-28", "2027-05-25", "2027-07-05", "2027-07-06", "2027-08-02", "2027-10-18", "2027-10-25"],
  about: "A Zambian-owned company that helps businesses and professionals look their best, online and offline. Branding, social media, websites and professional writing, from one Lusaka team.",
  whatsapp: "260979192773",
  phone: "+260 979 192 773",
  email: "brandwisebusinesssolutions@gmail.com",
  site: { label: "Visit our website", url: "https://wazangwira-ops.github.io/bbs/" },
  socials: [
    ["Facebook", "https://www.facebook.com/355231227668212"],
    ["LinkedIn", "https://www.linkedin.com/company/78457467/"],
    ["TikTok", "https://www.tiktok.com/@brandwise.bbs"]
  ],
  // real designs: file name in img/work, client
  work: [["reco-5", "Reco Refrigeration"], ["beta-4", "Beta Feeds"], ["nails-2", "Gracious Nails"], ["nuka-1", "Nuka Enterprise"], ["datum-3", "Datum Records Solutions"], ["aston-3", "Aston Air"], ["splendid-5", "Splendid Trainers"], ["tamanga-4", "Tamanga"]],
  // client reviews, word for word: review, name, business
  reviews: [
    [
        "Our pages now show the nail designs and services we actually offer, with posts that are clear and inviting. BBS has helped us keep our salon visible online and share updates without making the content feel forced.",
        "Gracious Nails",
        "Nail salon"
    ],
    [
        "The content makes it easier for customers to see the animal feeds we supply and understand what our business does. BBS keeps our social pages organised and gives us useful posts to share with our farming community.",
        "Beta Feeds",
        "Animal feeds supplier"
    ],
    [
        "The flyers make our training announcements easier to read, with the course details and key information arranged clearly. BBS has given us designs we can share online that look professional and suit the work we do.",
        "Splendid Trainers Zambia",
        "Corporate training firm"
    ]
  ],
  // up to 12 items: photo, name, price, small print, what is included
  groups: [
    { name: "Social media", items: [
      { img: "01", name: "1 Platform", price: "K4,500", per: "a month", note: "3‑month minimum", has: ["12 posts a month", "Custom graphics and captions", "2 holiday posts", "Content calendar", "Monthly performance report"] },
      { img: "02", name: "2 Platforms", label: "Most popular", price: "K7,500", per: "a month", note: "3‑month minimum", has: ["16 to 20 posts a month", "Custom graphics and copywriting", "Holiday posts and community management", "Growth recommendations and campaign strategy", "Paid ads management"] },
      { img: "03", name: "Multiple Platforms", price: "K10,000", per: "a month", note: "3‑month minimum", has: ["24 to 30 posts a month", "Everything in 2 Platforms", "Influencer and partnership coordination", "Brand reputation management"] }
    ] },
    { name: "Branding", items: [
      { img: "04", name: "Starter Branding", price: "K2,500", per: "one-off", has: ["Logo design, with all file formats", "2 logo concepts, 2 revision rounds", "Business card and letterhead design", "1 social media flyer", "Colour and font sheet"] },
      { img: "05", name: "Pro Branding", label: "Recommended", price: "K6,000", per: "one-off", has: ["Everything in Starter", "3 logo concepts, 3 revision rounds", "Brand guide, 8 to 10 pages", "Company profile, up to 8 pages", "3 social media flyers", "Email signature and invoice templates"] },
      { img: "06", name: "Ultimate Branding", price: "K15,000", per: "one-off", has: ["Everything in Pro", "Full brand manual", "Company profile, up to 16 pages", "Signage, vehicle and uniform mockups", "Domain and professional email setup", "A one-page Starter website"] }
    ] },
    { name: "Websites", items: [
      { img: "07", name: "Starter Website", price: "K3,500", per: "one-off", note: "7 to 10 working days", has: ["1 page, built for phones first", "Enquiry form and WhatsApp button", "Basic SEO and Google setup", "Contact details, map and social links", "2 revision rounds"] },
      { img: "08", name: "Business Website", label: "Most popular", price: "K7,000", per: "one-off", note: "2 to 3 weeks", has: ["5 pages", "Custom design in your brand", "SEO for every page", "Enquiry form and WhatsApp button", "3 revision rounds"] },
      { img: "09", name: "BBS Link", price: "K1,200", per: "once-off", note: "Or K200 a month, 3‑month minimum", has: ["A page like this one, for your business", "Up to 12 items with photos and prices", "WhatsApp order or booking button", "QR code and printable counter card", "12 months of hosting, then K300 a year", "Ready in 3 working days"] }
    ] },
    { name: "Writing and profiles", items: [
      { img: "11", name: "CV Writing", price: "Get a quote", has: ["Professional CV", "Cover letter on request", "Written from your own experience"] },
      { img: "12", name: "Company Profile", price: "Get a quote", has: ["Written and designed for you", "Made for clients, partners and tenders"] },
      { img: "10", name: "Personal Branding", price: "K1,000", has: ["For professionals who want to stand out online"] }
    ] }
  ]
};
