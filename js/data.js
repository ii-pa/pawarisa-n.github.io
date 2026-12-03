/* =========================================================
   ALL YOUR CONTENT LIVES HERE.
   - Add / edit works in WORKS.
   - `image`: path to a file, e.g. "images/poster.jpg". Leave "" for a placeholder box.
   - `featured: true` puts the work in the home page carousel.
   - `selectedPage`: the separate page file opened from the home gallery (Project Name_SelectedPage.html).
   - `category` must match one of the CATEGORIES ids.
   ========================================================= */

const SITE = {
  name: "Your Name",
  email: "pawarisa6125@gmail.com",
  instagram: "https://www.instagram.com/piscesofcai/",
  // Social links in the home page footer (shown in this order). Leave a url "" to hide it.
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/piscesofcai/" },
    { label: "Email", url: "mailto:pawarisa6125@gmail.com" },   // opens the visitor's email app, addressed to you
  ],
};

// Home page "Selected Works" gallery: which projects are shown, in this order (project ids).
const SELECTED = [
  "project-thirteen",   // จังหวะจะรัก (Heart Beat)
  "project-five",       // Casino
  "project-two",        // Yuck: Episode the Asia Tour
  "project-one",        // Shift + T
  "project-four",       // Up on the river
];

// `order`: the order of the frames in that section on the All Work page (project ids).
// Projects not listed go at the end.
const CATEGORIES = [
  { id: "motion", title: "Motion Graphic",
    order: ["project-thirteen", "project-fourteen", "project-fifteen"] },   // Heart Beat, Freshmen Night, Gossip (hidden)
  { id: "moving-image", title: "3D Modeling & Moving Images",
    order: ["project-five", "project-one", "project-two", "burn-and-begin", "project-six", "bitter", "project-three"] },   // Casino, Shift + T, Yuck, Burn & Begin, Yuan, Bitter, It's Just Temporary
  { id: "installation", title: "Installation / Sculpture",
    order: ["project-four", "project-nine", "inside-out"] },   // Up on the river, Even, Inside Out
  { id: "graphic", title: "Graphic Design",
    order: ["project-ten", "project-eight", "project-seven"] },   // Kudi Chin, Un-Cover, The Alphabet
  { id: "collaborative", title: "Collaborative Projects", showEmpty: true,   // shown even with no projects yet
    order: ["ruam-sarn", "thephadsadin-stadium"] },   // ร้อยเรียงรวมสาส์น, Thephadsadin Stadium
];

const WORKS = [
  {
    id: "project-one",
    title: "Shift + T",
    year: 2026,
    category: "moving-image",
    featured: true,
    selectedPage: "ShiftT_SelectedPage.html",   // its own page when opened from the home gallery
    image: "",
    video: "images/Ink_31_Assignment2-web.mp4",   // a video plays instead of an image when set
    coverImage: "images/shift-t-cover.jpg",       // card cover: still frame at 0.03s of the video (video plays on hover)
    description:
      "Inspired by the concept of tweaking ordinary human life, this visual exploration uses the repetitive and monotonous aesthetics of buildings as its foundation to create complex and engaging visuals.\n\nBy translating the idea of “tweaking” into an interactive experience, a mouse tracker allows users to manipulate their perspective of the buildings, transforming familiar architectural structures into unexpected visual compositions.",
    // A detail can be a link: write it as HTML, e.g. <a href="work.html#moving-image">…</a>
    details: {
      Type: '<a href="work.html#moving-image">Moving Images</a>',
      Collaborator: "-",
    },
  },
  {
    id: "project-two",
    title: "Yuck: Episode the Asia Tour",
    titleHtml: "Yuck: Episode<br>the&nbsp;Asia&nbsp;Tour",   // big title on its page: "the Asia Tour" together on the second line
    year: 2026,
    category: "moving-image",
    featured: true,
    selectedPage: "YuckEpisodeTheAsiaTour_SelectedPage.html",   // its own page when opened from the home gallery
    image: "",
    video: "images/yuck-web.mp4",   // smaller copy (69 MB) of Posterfinal_full-web.mp4, so it fits on GitHub
    // card cover: still frame at 1:13 of the video, zoomed (cropped) so it fills the whole card
    // (moving cover kept in images/yuck-cover-web.mp4 — first 20 s cut — if you want it again: coverVideo + coverFill: true)
    coverImage: "images/yuck-cover.jpg",
    coverVideo: "images/yuck-cover-web.mp4",   // plays on hover over the card: silent copy starting at 0:20 of the page video
    coverPosition: "50% 80%",   // picture moved up 30% inside the card (50% = centred; bigger 2nd number = picture moves up)
    sound: true,  // shows a "Sound on / off" button on its page
    // Page layout: tall 9:16 video + a column of two squares on its right.
    // Put image paths in "extras" (e.g. "images/yuck-1.jpg"); "" shows an empty frame.
    layout: "portrait-pair",
    extras: ["", ""],
    description:
      "An imaginary tour poster created to present a collected visual for a selected artist &amp; song.",
    // Credit line under the description, linked to the owner
    credit: { text: "Yuck - Zhou Zhennan", url: "https://youtu.be/96Xrkd8Vor0" },
    details: {
      Type: '<a href="work.html#moving-image">Moving Images</a>',
      Collaborator: "-",
    },
  },
  {
    id: "project-four",
    title: "Up on the river",
    titleHtml: "Up on<br>the river",   // how the big title is laid out on its page (<br> = new line)
    year: 2026,
    category: "installation",
    featured: true,
    selectedPage: "UpOnTheRiver_SelectedPage.html",   // its own page when opened from the home gallery
    image: "images/upriver-5-web.jpg",   // photo under the video: web copy of "up 5.jpg"
    // more photos under that one (web copies of "up 3.jpg", "up 4.jpg")
    more: ["images/upriver-3-web.jpg", "images/upriver-4-web.jpg"],
    // card cover: silent copy of "vidssave.com UP1 720P.mp4"
    coverVideo: "images/up-on-the-river-cover.mp4",
    coverZoom: 1.1,   // cover video zoomed in 10% on the cards (All Work)
    coverZoomHome: 1.34,   // home "Selected Works" card only: zoomed so the black bars built into the video never show
    // inside its page: the video (with sound) on top, the photo underneath
    layout: "video-over-image",
    // the video file is a 16:9 picture with black bars built in above and below (960×720): filling the 16:9 frame
    // crops exactly those bars, so no gaps anywhere
    videoStyle: "object-fit: cover;",
    video: "images/up-on-the-river.mp4",
    sound: true,
    description:
      "A diorama installation of the Rio Tinto river that translates the change in the river’s purity, from translucent to pure. It stands as a symbol of stopping and changing, reminding audiences that purity can only be achieved through effort and reimagination.",
    details: {
      Type: '<a href="work.html#installation">Light installation</a>',
      // several collaborators: one per line, separated by <br>
      Collaborator:
        "Yachapha Serivichayaswadi<br>Taechathorn Mahanukul<br>Thanapan Tiratatri<br>Thanchalat Koedsuwan<br>Muktapa Sangmala",
    },
  },
  {
    id: "project-three",
    title: "It’s Just Temporary",
    year: 2025,
    category: "moving-image",
    featured: true,
    selectedPage: "ItsJustTemporary_SelectedPage.html",   // its own page when opened from the home gallery
    image: "",
    video: "images/h.624%20version.mp4",   // file name has a space, written as %20
    coverImage: "images/video%20cover.png",   // card cover: "video cover.png" (space written as %20)
    sound: true,   // shows the speaker icon on its page
    description:
      "An Art Deco era-based 3D animation. The story illustrates a fair, rich lady and a young musician who fall in love during a lavish ball.",
    details: {
      Type: '<a href="work.html#moving-image">3D Modeling &amp; Animation</a>',
      Collaborator: "-",
    },
  },
  {
    id: "project-five",
    title: "Casino",
    year: 2026,
    category: "moving-image",
    featured: true,
    selectedPage: "Casino_SelectedPage.html",   // its own page when opened from the home gallery
    image: "images/casino_final-web.jpg",   // web copy of casino_final.png
    zoom: 1.2,                                    // first picture on the Casino page zoomed in 20%
    coverImage: "images/casino_final-web.jpg",    // card cover: the casino picture
    coverVideo: "images/casino/roulette.mp4",     // plays on hover over the card
    // more videos under the picture (from the images/casino folder)
    more: [
      "images/casino/roulette.mp4",
      "images/casino/motionblur_desk.mp4",
    ],
    description:
      '3D modeling visual exploring the varied structures and dynamic camera movement of a casino.',
    details: {
      Type: '<a href="work.html#moving-image">3D Modeling</a>',
      Collaborator: "-",
    },
  },
  {
    id: "project-six",
    title: "Yuan (院)",
    year: 2026,
    category: "moving-image",
    image: "images/chinese-web.jpg",   // web copy of chinese.png (kept as backup; the video below is shown)
    video: "images/Pawarisa%20Naphanuruk_A3_turntable0001-0250%20(1).mp4",   // file name has spaces, written as %20
    coverImage: "images/yuan-cover.jpg",   // card cover: still frame at 0.02s of the video (doesn't move)
    description: "A traditional Chinese living room inspired by Chinese dividers.",
    details: {
      Type: '<a href="work.html#moving-image">3D Modeling</a>',
      Collaborator: "-",
    },
  },
  {
    id: "bitter",
    title: "รสขม (Bitter)",
    hidden: true,   // hidden from the site for now (delete this line to show it again)
    year: 2025,
    category: "moving-image",
    image: "",
    video: "images/final_storytelling.mp4",   // a video plays instead of an image when set
    coverImage: "images/bitter-cover.jpg",   // card cover: still frame at 0:09 of the video (doesn't move)
    description: "",
    details: { Type: '<a href="work.html#moving-image">Short Movie</a>', Collaborator: "-" },
  },
  {
    id: "burn-and-begin",
    title: "ไหม้รัก (Burn & Begin)",
    titleHtml: "ไหม้รัก (Burn&nbsp;&amp;&nbsp;Begin)",   // big title on its page: "(Burn & Begin)" never split across lines
    year: 2026,
    category: "moving-image",
    image: "",
    video: "images/interactive.mp4",   // a video plays instead of an image when set
    coverImage: "images/burn-and-begin-cover.jpg",   // card cover: still frame at 0:02 of the video (doesn't move)
    description:
      "Part of a visual installation design, illustrating an alternative way of moving on from a significant other.\n\nDifferent objects represent different kinds of attachment and love stories: the photo frame for falling out of love, the music box for cheating, and the roses for controlling love.",
    details: { Type: '<a href="work.html#moving-image">3D Modeling &amp; Animation</a>', Collaborator: "-" },
  },
  {
    id: "project-seven",
    title: "The Alphabet",
    year: 2025,
    category: "graphic",
    image: "images/alphabet-jpg-04-web.jpg",   // card cover: same as the first picture on its page (the poster, flat)
    // inside its page: pictures stacked, top to bottom
    layout: "image-stack",
    images: [
      "images/alphabet-jpg-04-web.jpg",   // "alphabet jpg-04.png" (the poster, flat)
      "images/alphabet-jpg-05-web.jpg",   // "alphabet jpg-05.png" (the letter sketches)
    ],
    description:
      "A collection of experimental typography sketches gathered from an existing sketchbook, which were later selected and rearranged into a poster.",
    details: { Type: '<a href="work.html#graphic">Typography Design</a>', Collaborator: "—" },
  },
  {
    id: "project-eight",
    title: "Un-Cover Vol.3: Media & Censorship",
    titleHtml: '<span style="white-space:nowrap">Un-Cover&nbsp;Vol.3:</span><br><span class="keep-line">Media &amp; Censorship</span>',   // big title on its page: two lines; "Media & Censorship" kept together (wraps on phones, see .keep-line)
    year: 2025,
    category: "graphic",
    image: "images/uncover-20263080-web.jpg",   // card cover: the magazine cover (web copy of COMMDE_Y3_20263080.jpg)
    // inside its page: all photos stacked, top to bottom (web copies of the COMMDE_Y3_… photos)
    layout: "image-stack",
    images: [
      "images/uncover-20263080-web.jpg",
      "images/uncover-public-web.jpg",   // "public.jpg" with the hands removed ("From Now to the Future" spread)
      "images/uncover-20263078-web.jpg",
      "images/uncover-20263077-web.jpg",
      "images/uncover-publication-web.jpg",   // web copy of "publication.png" (all the pages laid out flat)
    ],
    description:
      "The Un-Cover Magazine is an imaginary magazine that aims to uncover the stories behind objects and abstractions of the world, helping people see the beauty of the ordinary objects that exist within our lives.\n\nVolume 3 features the topic of censorship, expressing its importance and history.",
    details: { Type: '<a href="work.html#graphic">Publication Design</a>', Collaborator: "—" },
  },
  {
    id: "project-nine",
    title: "Even",
    year: 2026,
    category: "installation",
    image: "",
    video: "images/even-1080-web.mp4",   // web copy of "Video Final.mp4", padded to 1920×1080 with black on the sides
    // cover shown on the cards (All Work / gallery); silent web copy of "just for funn.mp4"
    coverVideo: "images/even-cover-web.mp4",
    sound: true,
    description:
      "Auspicious plants are those that have long served as pillars of belief across various cultures. Despite cultural differences, they share a common purpose: to bring balance to their owners.\n\nTo be “balanced” is to be mindful and aware of oneself at all times. To serve this purpose, this project was created to emphasize its true meaning while telling the unique story of each auspicious plant.",
    details: {
      Type: '<a href="work.html#installation">Hanging installation</a>',
      Collaborator: "Muktapa Sangmala<br>Warattra Pongpawasuit",
    },
  },
  {
    id: "inside-out",
    title: "Inside Out",
    year: 2026,
    category: "installation",
    image: "images/insideout-5-web.jpg",   // card cover only: "insideout 5.jpg" (not shown on its page)
    // inside its page: pictures stacked, each in a 16:9 frame (web copies of "s 1.JPG", "s 2.JPG", "s 3.jpg")
    layout: "image-stack",
    images: [
      "images/insideout-s1-web.jpg",
      "images/insideout-s2-web.jpg",
      "images/insideout-s3-web.jpg",
    ],
    description:
      "A set of accessories designed as a reflection of an egotistical person.\n\n<strong>Gear 01: Obsession</strong><br>A headpiece representing the act of overthinking and obsessing over every single action one performs, resulting in a never-ending loop.\n\n<strong>Gear 02: Held on by Ego</strong><br>Although overthinking happens regularly, what an egotistical person voices is usually very steadfast due to their underlying ego. The piece acts as a shield that transforms an unstable voice into a firm one, similar to how a collar is worn to protect its wearer.",
    details: { Type: '<a href="work.html#installation">Sculptural Accessories</a>', Collaborator: "-" },
  },
  {
    id: "project-ten",
    title: "Kudi Chin (กุฎีจีน)",
    year: 2025,
    category: "graphic",
    image: "images/kudichin-2-5-web.jpg",   // card cover: web copy of "kudin chin 2.5.jpg" (close-up of the cards)
    // inside its page: all photos stacked, top to bottom, each in a 16:9 frame
    layout: "image-stack",
    images: [
      "images/kudichin-1-web.jpg",     // "kudi chin.png"
      "images/kudichin-2-web.jpg",     // "kudichin 2.png"
      "images/kudichin-3-web.jpg",     // "kudichin 3.jpg"
      "images/kudichin-postermockup-bright-web.jpg",   // "postermockup.png", 50% brighter
      "images/kudichin-jpg-01-web.jpg",   // "kudi chin jpg-01.png" (poster, brand guide, cards — flat layout)
      "images/kudichin-jpg-02-web.jpg",   // "kudi chin jpg-02.png" (the four posters — flat layout)
    ],
    description:
      "Kudi Chin (กุฎีจีน) is a historic neighborhood &amp; community, originally given to the Portuguese as a reward for helping King Taksin the Great liberate Siam from the Burmese occupation. Later, after the arrival of other foreigners, it developed into a diverse community with a subtle taste of its initial owners, the Portuguese.\n\nThe identity was designed with this in mind, keeping the idea of its diversity by featuring several iconic destinations within the logo. At the same time, it reflects the essence of the Portuguese through the system’s color palette, collected from the neighborhood area.",
    details: { Type: '<a href="work.html#graphic">Visual Identity Design</a>', Collaborator: "—" },
  },
  {
    id: "project-thirteen",
    title: "จังหวะจะรัก (Heart Beat) - Violette Wautier",
    titleHtml: "จังหวะจะรัก<br>(Heart&nbsp;Beat)<br>-&nbsp;Violette&nbsp;Wautier",   // big title on its page: "- Violette Wautier" together on the last line
    year: 2026,
    category: "motion",
    // card cover: web copy of "09_Heart Beat_Final.mp4"
    coverVideo: "images/heartbeat-web.mp4",
    coverImage: "images/heartbeat-s4-web.jpg",   // card cover: the third picture on its page (the singer, "s 4"); the video plays on hover
    coverZoom: 1.3,   // card cover zoomed in 30%
    // inside its page: the video on top, the photo underneath
    layout: "video-over-image",
    video: "images/heartbeat-web.mp4",
    image: "images/heartbeat-stage-bright-web.jpg",   // stage photo (IMG_0848.JPG), 35% brighter
    videoOutline: false,   // no outline around the video
    videoNatural: true,    // the video keeps its own (very wide) shape — no empty black above / below it
    photoNatural: true,    // the stage photo keeps its own shape (not cropped to 16:9)
    // more pictures under the video + photo: the three portrait "000022590015/16/17.JPEG" photos side by side as one 16:9 picture
    more: [
      "images/heartbeat-s4-web.jpg",   // "s 4.jpg" cropped to 16:9 around the singer
      "images/heartbeat-photos-web.jpg",
    ],
    description:
      "Visual stage design for จังหวะจะรัก (Heart Beat) - Violette Wautier, performed at Freshmen Night 2026, Chulalongkorn University.\n\nThe elements suggest an essence of gentle but fresh love, similar to a collected jar of candy.",
    details: { Type: '<a href="work.html#motion">Visual Motion</a>', Collaborator: "-" },
  },
  { id: "project-fourteen", title: "Freshmen Night Concert", titleHtml: "Freshmen<br>Night&nbsp;Concert", year: 2026, category: "motion", image: "", video: "images/idle-web.mp4",   /* web copy of Idle_KV_final.mp4 */ coverImage: "images/freshmen-stage-web.jpg",   /* card cover: the stage photo (second picture) */ videoOutline: false, videoNatural: true,   /* video: no outline, no 16:9 box — its own shape */ more: ["images/freshmen-stage-web.jpg"],   /* "Freshmen Night 2026 Concert Stage.png": the stage, under the video */ description: "Visual stage design for Freshmen Night Concert 2026 as an idle standby background, reflecting the theme of a welcoming house for freshmen.", details: { Type: '<a href="work.html#motion">Visual Motion</a>', Collaborator: "Muktapa Sangmala" } },
  {
    id: "project-fifteen",
    title: "Gossip - Måneskin",
    titleHtml: "Gossip<br>- Måneskin",   // big title on its page: "- Måneskin" on the second line
    hidden: true,   // hidden from the site for now (delete this line to show it again)
    year: 2026,
    category: "motion",
    image: "",
    description:
      "Lyric video design for Gossip by Måneskin ft. Tom Morello.\n\nThe video translates gossip and the glamour of fame into a 3D-modeled scene, where dynamic camera movement carries the lyrics through its varied structure.",
    // Credit line under the description, linked to the owner
    credit: { text: "Gossip - Måneskin ft. Tom Morello", url: "https://www.youtube.com/watch?v=XrsbfrFPATs" },
    details: { Type: '<a href="work.html#motion">Visual Motion</a>', Collaborator: "-" },
  },

  // ---- Collaborative Projects ----
  {
    id: "thephadsadin-stadium",
    title: "Thephadsadin Stadium",
    year: 2026,
    category: "collaborative",
    image: "images/sanamthep-mockup-web.jpg",   // card cover: the standee mockup (second picture on its page)
    // inside its page: a gallery (one frame, ‹ › arrows) of the 14 guideline pages from images/sanamthep,
    // each made 16:9 by padding with the page's own background colour
    layout: "gallery",
    // shown below the gallery (use `lead` instead to show pictures above it)
    after: [
      { src: "images/sanamthep-mockup-web.jpg", contain: true },   // web copy of "mockup.png"
    ],
    images: [
      "images/sanamthep-01-web.jpg", "images/sanamthep-02-web.jpg", "images/sanamthep-03-web.jpg",
      "images/sanamthep-04-web.jpg", "images/sanamthep-05-web.jpg", "images/sanamthep-06-web.jpg",
      "images/sanamthep-07-web.jpg", "images/sanamthep-08-web.jpg", "images/sanamthep-09-web.jpg",
      "images/sanamthep-10-web.jpg", "images/sanamthep-11-web.jpg", "images/sanamthep-12-web.jpg",
      "images/sanamthep-13-web.jpg", "images/sanamthep-14-web.jpg",
    ],
    description:
      "Extended visual &amp; identity design as a system under the idea of “Engaging Design for Thephasadin Stadium and Surrounding Community.”\n\nThis project is part of the Communication Design Project course in the B.F.A. Communication Design (International Program), Chulalongkorn University.",
    details: {
      Type: '<a href="work.html#collaborative">Visual Identity Design</a>',
      Collaborator:
        "Yachapha Serivichayaswadi<br>Taechathorn Mahanukul<br>Thanapan Tiratatri<br>Thanchalat Koedsuwan<br>Muktapa Sangmala<br>" +
        "Woramet Harilertrat<br>Pakaporn Suwannapruk<br>Nutthitha Srisawaskraisorn<br>Jittakawee Kaewbuasa<br>Prada Sumpatchalit<br>" +
        "Minoya Govender<br>Merryl Thivavarnvong<br>Chayada Mongkolthip<br>Chanya Hirunpruk<br>Narut Asavapapol<br>Parnfun Pipitweeranund",
    },
  },
  {
    id: "ruam-sarn",
    title: "ร้อยเรียงรวมสาส์น",
    year: 2026,
    category: "collaborative",
    image: "images/ruamsarn-p1011512-web.jpg",   // card cover: the booklet being handed over (web copy of "P1011512.jpg")
    // inside its page: pictures stacked, each in a 16:9 frame (web copies of the "ruam sarn" files from the "worjs" folder)
    layout: "image-stack",
    images: [
      "images/ruamsarn-p1011512-web.jpg",   // "P1011512.jpg" (the booklet being handed over)
      "images/ruamsarn-test2-web.jpg",   // "ruam sarn test 2.png" (the booklet held open)
      "images/ruamsarn-dsc5229-bright-web.jpg",   // "_DSC5229-3.jpg", 20% brighter (photo of the printed pieces)
      "images/ruamsarn-1-web.jpg",   // "ruam sarn.png" (booklet: cover + spreads)
      "images/ruamsarn-2-web.jpg",   // "ruam sarn 2.png" (the printed pieces)
      "images/ruamsarn-3-web.jpg",   // "ruam sarn 3.png" (thank-you card)
    ],
    description:
      "ร้อยเรียงรวมสาส์น captures Ruam Sarn’s distinctive character through a selection of recommended books drawn from interviews with Piti Taweewatanasarn and Praempree Taweewatanasarn. Reinterpreted through a series of printed materials and exhibition collateral, these recommendations reveal the stories, values, and philosophy behind the bookstore’s carefully curated collection.\n\nBy reimagining the experience of browsing and discovering books, the project aims to make book selection more engaging and relevant for contemporary audiences. At the same time, it invites visitors to discover the people behind the bookstore, their approach to book curation, and the enduring values that Ruam Sarn has passed on from one generation of readers to the next.\n\nThis project is part of Wang Burapha Design Lab<br>Bangkok Book District 2nd Edition",
    details: {
      Type: "-",
      Collaborator: "Gulisara Touranachun<br>Kajonkiet Khamsuk<br>Pawarisa Naphanuruk<br>Woramet Harilertrat<br>Nuné Machamnean",
    },
  },
];
