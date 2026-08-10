"use strict";
const cards = document.querySelectorAll(".card");

/*=========================================
PAGE LOAD
=========================================*/
window.addEventListener("load", () => {
  playSequence();
});

/*=========================================
SEQUENCE
=========================================*/
function playSequence() {
  setTimeout(() => {
    cards.forEach((card, index) => {
      setTimeout(() => {
        animateCard(card);
      }, index * 1000);
    });
  }, 1000);
}

/*=========================================
CARD ANIMATION
=========================================*/
function animateCard(card) {
  card.classList.add("animate");
  shake(card);
  createFlashGlow(card);
  createParticles(card);
}

/*=========================================
CARD SHAKE
=========================================*/
function shake(card) {
  card.animate(
    [
      {
        transform: "translateX(0px)",
      },
      {
        transform: "translateX(-4px)",
      },
      {
        transform: "translateX(4px)",
      },
      {
        transform: "translateX(-3px)",
      },
      {
        transform: "translateX(3px)",
      },
      {
        transform: "translateX(0px)",
      },
    ],
    {
      duration: 350,
      easing: "ease",
    },
  );
}

/*=========================================
FLASH GLOW
=========================================*/
function createFlashGlow(card) {
  card.animate(
    [
      {
        boxShadow: "0 20px 60px rgba(0,0,0,.35)",
      },
      {
        boxShadow: "0 0 80px rgba(70,170,255,.65)",
      },
      {
        boxShadow: "0 20px 60px rgba(0,0,0,.35)",
      },
    ],
    {
      duration: 800,
      easing: "ease-out",
    },
  );
}

/*=========================================
SPARK PARTICLES
=========================================*/
function createParticles(card) {
  for (let i = 0; i < 14; i++) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.style.left = "50%";
    spark.style.top = "42%";
    card.appendChild(spark);
    const angle = Math.random() * Math.PI * 2;
    const distance = 40 + Math.random() * 70;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    spark.animate(
      [
        {
          transform: "translate(-50%,-50%) scale(1)",
          opacity: 1,
        },
        {
          transform: `translate(${x}px,${y}px) scale(0)`,
          opacity: 0,
        },
      ],
      {
        duration: 700,
        easing: "ease-out",
      },
    );
    setTimeout(() => {
      spark.remove();
    }, 700);
  }
}
console.log("ESR Premium Pricing Loaded");
/*=========================================
FAQ ACCORDION
=========================================*/
const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const currentItem = question.parentElement;
    const answer = currentItem.querySelector(".faq-answer");
    // close other FAQ items
    document.querySelectorAll(".faq-item").forEach((item) => {
      if (item !== currentItem) {
        item.classList.remove("active");
        item.querySelector(".faq-answer").style.maxHeight = null;
      }
    });
    // toggle current FAQ
    if (currentItem.classList.contains("active")) {
      currentItem.classList.remove("active");
      answer.style.maxHeight = null;
    } else {
      currentItem.classList.add("active");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});
