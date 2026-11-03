/* "Admin Drain" ROI calculator.
   Annual cost = hours per week x $45 loaded hourly cost x 52 weeks.
   The HTML ships with the default (15 hrs) already worked out. */

(function () {
  "use strict";

  var input = document.getElementById("roi-hours");
  if (!input) return;

  var RATE = 45;     // loaded labour cost, $/hr
  var WEEKS = 52;

  var hoursOut = document.getElementById("roi-hours-out");
  var annualEl = document.querySelector("[data-roi-annual]");
  var mathEl = document.querySelector("[data-roi-math]");
  var monthEl = document.querySelector("[data-roi-month]");
  var weeksEl = document.querySelector("[data-roi-weeks]");

  var money;
  try {
    money = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
  } catch (err) {
    money = { format: function (n) { return "$" + Math.round(n).toLocaleString(); } };
  }

  function update() {
    var min = Number(input.min);
    var max = Number(input.max);
    var hours = Number(input.value);
    var annual = hours * RATE * WEEKS;

    hoursOut.textContent = String(hours);
    annualEl.textContent = money.format(annual);
    mathEl.textContent = hours + " hrs × $" + RATE + " × " + WEEKS + " wks";
    monthEl.textContent = money.format(annual / 12);
    // Hours spent a year, expressed as full 40-hour work weeks.
    weeksEl.textContent = (Math.round((hours * WEEKS / 40) * 10) / 10).toFixed(1);

    input.style.setProperty("--fill", ((hours - min) / (max - min)) * 100 + "%");
    input.setAttribute("aria-valuetext", hours + " hours per week, " + money.format(annual) + " a year");
  }

  input.addEventListener("input", update);
  update();
})();
