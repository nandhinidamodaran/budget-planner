<template>
  <div class="max-w-3xl mx-auto p-4 bg-white rounded-lg shadow">
    <h3 class="text-lg font-bold text-center mb-4">Income vs Expenses</h3>
    <div class="w-full h-72">
      <canvas id="incomeExpenseChart"></canvas>
    </div>
  </div>
</template>

<script>
import { onMounted, watch } from "vue";
import { Chart, BarController, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend } from "chart.js";

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

export default {
  name: "IncomeVsExpenseBarChart",
  props: {
    incomes: {
      type: Array,
      required: true,
    },
    expenses: {
      type: Array,
      required: true,
    },
  },
  setup(props) {
    let chart;

    const renderChart = () => {
      if (chart) chart.destroy();

      const totalIncome = props.incomes.reduce((sum, inc) => sum + Number(inc.amount), 0);
      const totalExpenses = props.expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);

      const ctx = document.getElementById("incomeExpenseChart").getContext("2d");
      chart = new Chart(ctx, {
        type: "bar",
        data: {
          labels: ["Income", "Expenses"],
          datasets: [
            {
              label: "Amount (₹)",
              data: [totalIncome, totalExpenses],
              backgroundColor: ["#34d399", "#f87171"],
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    };

    onMounted(renderChart);
    watch([() => props.incomes, () => props.expenses], renderChart, { deep: true });
  },
};
</script>