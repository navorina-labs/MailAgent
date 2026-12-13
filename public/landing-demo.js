// Use the ring as the timer so hover and reduced motion also control autoplay.
(function () {
  const tabs = [...document.querySelectorAll('.stg input[name="stg"]')];
  const screens = document.querySelectorAll(".stg-w iframe");

  function restartScreen(index) {
    for (const animation of screens[index].contentDocument?.getAnimations() ?? []) {
      animation.currentTime = 0;
    }
  }

  tabs.forEach((tab, index) => {
    const label = tab.labels[0];
    tab.addEventListener("click", () => {
      // Clicking the current tab again should also give it a full cycle.
      for (const animation of label.getAnimations()) {
        if (animation.animationName === "demo-progress") animation.currentTime = 0;
      }
      restartScreen(index);
    });
    label.addEventListener("animationend", (event) => {
      if (event.animationName !== "demo-progress" || !tab.checked) return;
      const next = (index + 1) % tabs.length;
      tabs[next].checked = true;
      restartScreen(next);
    });
  });
})();
