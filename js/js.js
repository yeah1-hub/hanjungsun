(function () {
  const section = document.getElementById("inner-wrap");
  if (!section) return;

  const group0Cards = document.querySelectorAll("#card-group-0 .card");

  ScrollTrigger.create({
    trigger: "#inner-wrap",
    start: "top 80%",
    once: true,
    onEnter: () => {
      gsap.to(group0Cards, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power2.out",
        stagger: 0.2,
      });
    },
  });

  let mm = gsap.matchMedia();

  mm.add("(min-width: 993px)", () => {
    const texts = document.querySelectorAll(".inner-text-item");
    const group1Cards = document.querySelectorAll("#card-group-1 .card-reveal img");
    const group2Cards = document.querySelectorAll("#card-group-2 .card-reveal img");

    // CSS Transition 제거 (GSAP 제어와 충돌 방지)
    texts.forEach((t) => (t.style.transition = "none"));

    gsap.set(texts[0], { opacity: 1, y: 0 });
    gsap.set(texts[1], { opacity: 0, y: 28 });
    gsap.set(texts[2], { opacity: 0, y: 28 });

    document.getElementById("card-group-0").style.zIndex = "1";
    document.getElementById("card-group-1").style.zIndex = "2";
    document.getElementById("card-group-2").style.zIndex = "3";

    gsap.set(group1Cards, { y: "100%" });
    gsap.set(group2Cards, { y: "100%" });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#inner-wrap",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    tl.to(texts[0], { opacity: 0, y: -28, duration: 1 }, "step1")
      .to(texts[1], { opacity: 1, y: 0, duration: 1 }, "step1")
      .to(group1Cards, { y: "0%", duration: 1.5, ease: "none", stagger: 0.1 }, "step1")

      .to({}, { duration: 0.4 }) // 간격

      .to(texts[1], { opacity: 0, y: -28, duration: 1 }, "step2")
      .to(texts[2], { opacity: 1, y: 0, duration: 1 }, "step2")
      .to(group2Cards, { y: "0%", duration: 1.5, ease: "none", stagger: 0.1 }, "step2");

    return () => {
      texts.forEach((t) => (t.style.transition = ""));
      gsap.set(texts, { clearProps: "all" });
      gsap.set(group1Cards, { clearProps: "all" });
      gsap.set(group2Cards, { clearProps: "all" });
    };
  });
})();

// 매장 칩 클릭 시 이미지/주소 변경
const storeChipButtons = document.querySelectorAll(".store-chip-row button");
const storeMainImage = document.querySelector(".store-main-circle img");
const storeAddressText = document.querySelector(".store-address-text");

if (storeChipButtons.length && storeMainImage && storeAddressText) {
  const updateStoreInfo = (button) => {
    const { image, alt, address } = button.dataset;
    if (image) storeMainImage.src = image;
    if (alt) storeMainImage.alt = alt;
    if (address) storeAddressText.textContent = address;
  };

  storeChipButtons.forEach((button) => {
    button.addEventListener("click", () => {
      storeChipButtons.forEach((btn) => btn.classList.remove("is-active"));
      button.classList.add("is-active");
      updateStoreInfo(button);
    });
  });

  const initialActiveChip = document.querySelector(".store-chip-row button.is-active") || storeChipButtons[0];
  updateStoreInfo(initialActiveChip);
}
