// Content definitions for toggling
const data = {
  monthly: [
    { price: "$19", billing: "Billed monthly" },
    { price: "$59", billing: "Billed monthly" },
    { price: "$119", billing: "Billed monthly" },
  ],
  annually: [
    { price: "$31", billing: "Billed annually - 20% saved" },
    { price: "$47", billing: "Billed annually - 20% saved" },
    { price: "$95", billing: "Billed annually - 20% saved" },
  ],
};

// const btnMonthly = document.getElementById("btn-monthly");
// const btnYearly = document.getElementById("btn-annually");

const btnMonthly = document.querySelector("#btnMonthly");
const btnAnnual = document.querySelector("#btnAnnual");
const targets = document.querySelectorAll(".card-content-target");

function updateContent(type) {
  targets.forEach((target, index) => {
    // Remove class to reset CSS animation state
    target.classList.remove("animate-content");

    // Force a reflow/repaint to make the browser register the removed class
    void target.offsetWidth;

    // Update text content inside the target container
    target.querySelector(".pricing-value").textContent =
      data[type][index].price;
    target.querySelector(".text-mute").textContent = data[type][index].billing;

    // Re-add class to trigger the smooth fadeInScale animation
    target.classList.add("animate-content");
  });
}


// btnMonthly.addEventListener("change", () => updateContent("monthly"));
// btnYearly.addEventListener("change", () => updateContent("yearly"));

btnMonthly.addEventListener("click", function () {
  if (btnMonthly.classList.contains("active")) {
    return;
  } else {
    btnMonthly.classList.add("active");
    btnAnnual.classList.remove("active");
    updateContent("monthly");

  }
});

btnAnnual.addEventListener("click", function () {
  if (btnAnnual.classList.contains("active")) {
    return;
  } else {
    btnAnnual.classList.add("active");
    btnMonthly.classList.remove("active");
    updateContent("annually");
  }
});
