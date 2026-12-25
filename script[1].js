const letters = [
  {
    title: "Le cadeau de la reconnaissance",
    text: `Babe, thank you for everything that you do, not only for me, but foe Lune, for mum, for mamie and Dalia, and all the people in your life that you care for. Thank you for being there for me on the hard days, for making my days brighter, for making me smile without fail everyday, for this year that you have spent with me, for the birthdays and anniversaries, and now for Christmas.

Thank you baby for being so strong and showing up everyday even when you didn't feel like it. I love you Riche♥️`
  },
  {
    title: "Le cadeau de l’admiration",
    text: `I admire so many things in you. Your determination, ambition, patience, faith, hope, and persistence. Riche, your willingness to stay consistent even when it's frustrating and painful. I love how caring and how gentle yet firm you are. You are the epitome of strength, even on the days you don't feel like it, even on the days you don't see yourself that way, babe you show a strength beyond society's definitions. I love you sweetheart 🫂`
  },
  {
    title: "Le cadeau des souvenirs",
    text: `From the very beginning of our relationship, you made everyday special, unforgettable and amazing. We fought, and cried and laughed and we're still here. Through all the different seasons you stayed, you protected me, our family, our love and ultimately the foundations of our relationship. Watching you grow into the man that you are now, throughout the year has been one of the most experiences of my life. I look forward to making even more memories as our family grows over the years. 😘`
  },
  {
    title: "Le cadeau d’être vu",
    text: `Riche, you are such a beautiful person from the soul through to the spirit and into the body. In all the ways I could possibly think of you are so incredibly amazing, and i find it so hard to see your flaws. You mean the absolute world to me and even more. I see all the little things you do....the way you crack your neck, lick you lips and that specific look in your eyes when you're truly happy. I love you Saint Ri🥹♥️`
  },
  {
    title: "Le cadeau du rire",
    text: `looking back, we've had so much fun with each other, in so many different ways, whether its more spicy....or silly, life with you always feel light. one specific memory i have is earlier on in the year, when we would tease each other indirectly, and 'wondering who' we were teasing😂. those are some of my favourite moments with you. thank you for putting a smile on my face everyday baby, it truly makes a huge difference.`
  },
  {
    title: "Le cadeau de l’encouragement",
    text: `this is to the current you. the version of you which feels inadequate sometimes(even though i think you are the best and no one can even match your level). but seriously, this is to the version of you that aspires to acjieve so much, that is full of ambition and determination. baby, this is a tap on your back, and me telling you WELLDONE. you've made so much progress in so many aspects of your life, from your langauge learning journey, to graduating from highschool, to getting multiple jobs. baby, this is to show you how far you've come this year. and to tell you, i'm proud of you Riche. i'm REALLY proud of you.`
  },
  {
    title: "Le cadeau du réconfort",
    text: `baby, you must be tired of reading these letters by now, but just know, they truly come from the heart. and i want you to remember, that on the days where life is feeling difficult, frustrating and unsure, that everthing happens for a reason. no coincidences remember? but most of all, i want you to know that you mean the world to me, and i'm not gonna leave you. always remember that there's a woman out there who will always love you and support you. and no one else will ever steal my heart( except for our children😂😜)`
  },
  {
    title: "Le cadeau de l’évolution",
    text: `this particular letter, is dedicated to your growth. your progress. and i know i talk about it all the time. but Riche you are truly remarkable. and i need you to give yourself credit where credit is due. you have surpassed so many people's expectations, and even your own. i know you'll continue to that becauseyou are so talented and blessed. i love you darling.🥰`
  },
  {
    title: "Le cadeau de la culture",
    text: `there's so much and so little to say. i think this is one the overlooked parts of our relationship. but i see the effort you put in baby in learning about me and my culture. and i'm so grateful. i'm looking forward to future christmases and family events where we'll be able to visit your family and truly experience the Republic of Congo and all it's beauty.`
  },
  {
    title: "Le cadeau de l’espoir",
    text: `hope. that's a gift you give me everyday Riche. a gift you continue to give me. hope for the future, for finally meeting, for building our life together, for having children together....whether it be in the big, eventful moments or in the little ones where it's just us two.....you give me hope my love. and i hope😉😂 that i'm able to give you the same and even more my love.`
  },
  {
    title: "Le cadeau de la gratitude",
    text: `we both know if i start with this, this letter isn't going to end😂. but darling, thank you for the little things, for the big things, for the hard days and good days, for your love, patience, softeness, kindness, for your faithfulness and sacrifices, and for your protection. thank you baby, for all the things that you do for me, for us, and for our relationship. i'm truly so grateful to God for giving me such a wonderful gift as you`
  },
  {
    title: "Le cadeau de l’amour",
    text: `I love you my baby, my best friend, my hubby, my darling, my everything. And i will always love you. you truly are the apple of my eye. Merry Christmas darling. i hope you have the best day ever. Hugs and kisses🫂🫂🫂🫂🫂🫂😘😘😘😘😘😘😘, from, your Wifey`
  }
];

const giftArea = document.getElementById("gift-area");
const overlay = document.getElementById("letter-overlay");
const letterTitle = document.getElementById("letter-title");
const letterBody = document.getElementById("letter-body");
const progress = document.getElementById("gift-progress");
const opened = new Set();

function makeGifts() {
  letters.forEach((letter, index) => {
    const button = document.createElement("button");
    button.className = "gift";
    button.type = "button";
    button.setAttribute("aria-label", `Déballer le cadeau ${index + 1} : ${letter.title}`);
    button.innerHTML = `
      <span class="gift-bow"></span>
      <span class="gift-lid"></span>
      <span class="gift-ribbon"></span>
      <span class="gift-box"></span>
      <span class="gift-number">${String(index + 1).padStart(2, "0")}</span>`;
    button.addEventListener("click", () => openLetter(index, button));
    giftArea.appendChild(button);
  });
}

function openLetter(index, button) {
  const letter = letters[index];
  letterTitle.textContent = letter.title;
  if (letter.placeholder) {
    letterBody.textContent = "Ta lettre sera bientôt là.";
  } else {
    letterBody.textContent = letter.text;
  }
  overlay.classList.add("visible");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  opened.add(index);
  button.classList.add("opened");
  progress.textContent = `${opened.size} cadeau(x) sur 12 déballé(s).`;
  document.getElementById("close-letter").focus();
}

function closeLetter() {
  overlay.classList.remove("visible");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("begin-button").addEventListener("click", () => showPage("tree-page"));
document.getElementById("finish-button").addEventListener("click", () => showPage("final-page"));
document.getElementById("restart-button").addEventListener("click", () => showPage("tree-page"));
document.getElementById("close-letter").addEventListener("click", closeLetter);
document.getElementById("letter-close-button").addEventListener("click", closeLetter);
overlay.addEventListener("click", event => { if (event.target === overlay) closeLetter(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeLetter(); });

function makeSnow() {
  const layer = document.querySelector(".snow-layer");
  for (let i = 0; i < 34; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = `${0.2 + Math.random() * 0.55}`;
    flake.style.animationDuration = `${8 + Math.random() * 13}s`;
    flake.style.animationDelay = `${-Math.random() * 18}s`;
    flake.style.setProperty("--drift", `${Math.random() * 100 - 50}px`);
    flake.style.transform = `scale(${0.5 + Math.random() * 1.5})`;
    layer.appendChild(flake);
  }
}

makeGifts();
makeSnow();
