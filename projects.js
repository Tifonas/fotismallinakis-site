// One entry per project. Positions and sizes are in Figma pixels (frame is 5000 x 5000).
// x, y = top-left of the image. w = width. h = width x the photo's own ratio, so nothing is ever cropped.
// Leave h out (delete the h property) to let the image keep its own natural ratio.
// cap = caption under the photo (\n = new line). cats = categories, shown only while the cursor is over the photo.
// image = file inside /images. The same file is used on the homepage and the project page.
window.PROJECTS = [
  { slug: "anima",          title: "anima | Artist’s cryptocurrency brand identity", image: "images/anima.jpg",       bg: "#e8dca0", x: 1143, y: 1610, w: 500, h: 281, cap: "Anima\nbrand identity", cats: "brand identity\nmotion graphics\nUI/UX" },
  { slug: "beyond-podcast", title: "Beyond Podcast | Explainer videos showreel",    image: "images/beyond-podcast.jpg", bg: "#38c6fe", x: 2095, y: 1529, w: 500, h: 391, cap: "Beyond podcast\nexplainer videos", cats: "motion graphics\n2D animation" },
  { slug: "parthenogenesis",title: "parthenogenesis | Packaging concept",           image: "images/parthenogenesis.jpg",bg: "#d6e2db", x: 1602, y: 2236, w: 400, h: 400, cap: "Parthenogenesis\nDVD sleeves", cats: "packaging\nillustration" },
  { slug: "trinity",        title: "TRINITY | Infographics",              image: "images/trinity-tile.jpg",        bg: "#811c28", x: 1328, y: 818, w: 400, h: 400, cap: "Trinity\ninfographics", cats: "illustration\ntypography" },
  { slug: "paroles",        title: "PAROLES | French teacher visual identity",      image: "images/paroles.jpg",        bg: "#FDEFE8", x: 2152, y: 646, w: 500, h: 391, cap: "Paroles\nvisual identity", cats: "visual identity\nbrand voice" },
  { slug: "showcase",       title: "Fotis | Personal projects",                     image: "images/showcase.jpg",       bg: "#d20607", x: 3076, y: 693, w: 496, h: 496, cap: "Fotis\npersonal projects", cats: "3D motion\nkinetic typography\nanimation" },
  { slug: "blak-aviation",  title: "BLAK Aviation | Aircraft icon design",          image: "images/blak-aviation.jpg",  bg: "#1f1f1f", x: 3056, y: 1518, w: 463, h: 347, cap: "Blak aviation\nillustration system", cats: "icon design\nillustration" },
  { slug: "life-in-the-folds", title: "life in the folds | Editorial, typeface design", image: "images/life-in-the-folds.jpg", bg: "#1a0d0d", x: 2696, y: 2175, w: 360, h: 492, cap: "Life in the folds\neditorial", cats: "editorial\ntypeface design" }
];
