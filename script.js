const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");
const labels = document.querySelectorAll(".pricing-card > p");

// Function to update billing
function updateBilling(type) {

    prices.forEach(function(price) {

        if (type === "monthly") {
            price.textContent = "₹" + price.dataset.monthly;
        } else {
            price.textContent = "₹" + price.dataset.yearly;
        }

    });

    labels.forEach(function(label) {
        label.textContent =
            type === "monthly" ? "per month" : "per year";
    });

    // Change button colour
    if (type === "monthly") {

        monthlyBtn.classList.add("active");
        yearlyBtn.classList.remove("active");

        monthlyBtn.setAttribute("aria-pressed", "true");
        yearlyBtn.setAttribute("aria-pressed", "false");

    } else {

        yearlyBtn.classList.add("active");
        monthlyBtn.classList.remove("active");

        yearlyBtn.setAttribute("aria-pressed", "true");
        monthlyBtn.setAttribute("aria-pressed", "false");

    }
}

// Button click events
monthlyBtn.addEventListener("click", function() {
    updateBilling("monthly");
});

yearlyBtn.addEventListener("click", function() {
    updateBilling("yearly");
});

// Default billing
updateBilling("monthly");