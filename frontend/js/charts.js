

const API_BASE = "http://127.0.0.1:5000";

const COLORS = [
  "#2D6A4F", "#52B788", "#95D5B2", "#F4A261",
  "#E63946", "#457B9D", "#A8DADC", "#B7E4C7"
];

function groupByCategory(expenses) {
  const totals = {};
  expenses.forEach(function(e) {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  });
  return {
    labels: Object.keys(totals),
    values: Object.values(totals)
  };
}

function drawPieChart(labels, values) {
  const ctx = document.getElementById("pieChart").getContext("2d");
  new Chart(ctx, {
    type: "pie",
    data: {
      labels: labels,
      datasets: [{
        data: values,
        backgroundColor: COLORS,
        borderWidth: 2,
        borderColor: "#fff"
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom",
          labels: { padding: 14, font: { size: 12, family: "Poppins" } }
        },
        tooltip: {
          callbacks: {
            label: function(ctx) {
              return "  ₹" + ctx.parsed.toLocaleString("en-IN");
            }
          }
        }
      }
    }
  });
}

function drawBarChart(labels, values) {
  const ctx = document.getElementById("barChart").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{
        label: "Amount Spent (₹)",
        data: values,
        backgroundColor: COLORS,
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(ctx) {
              return "  ₹" + ctx.parsed.y.toLocaleString("en-IN");
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(v) { return "₹" + v.toLocaleString("en-IN"); },
            font: { family: "Poppins" }
          },
          grid: { color: "#e8f5e9" }
        },
        x: {
          ticks: { font: { family: "Poppins" } },
          grid: { display: false }
        }
      }
    }
  });
}
function loadCharts() {
  const spinner    = document.getElementById("spinner");
  const chartsGrid = document.getElementById("chartsGrid");
  const errorState = document.getElementById("errorState");

  spinner.style.display = "flex";

  fetch(API_BASE + "/expenses")
    .then(function(r) { return r.json(); })
    .then(function(data) {
      spinner.style.display = "none";

      if (!data.success || data.expenses.length === 0) {
        errorState.innerHTML = `
          <div class="icon">📭</div>
          <p>No expenses yet. <a href="add-expense.html">Add some first!</a></p>
        `;
        errorState.style.display = "block";
        return;
      }

      const { labels, values } = groupByCategory(data.expenses);
      chartsGrid.style.display = "grid";
      drawPieChart(labels, values);
      drawBarChart(labels, values);
    })
    .catch(function(err) {
      spinner.style.display = "none";
      errorState.style.display = "block";
      console.error(err);
    });
}

document.getElementById("hamburger").addEventListener("click", function() {
  document.getElementById("navLinks").classList.toggle("open");
});

loadCharts();
