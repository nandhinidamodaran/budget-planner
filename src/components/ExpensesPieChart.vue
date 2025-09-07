<template>
  <div class="max-w-md mx-auto p-4 bg-white rounded-lg shadow">
    <h3 class="text-lg font-bold text-center mb-4">Expenses by Category</h3>
    <div class="w-full h-64">
      <canvas id="expensesChart"></canvas>
    </div>
  </div>
</template>

<script>
import { onMounted, watch } from "vue";
import { Chart, PieController, ArcElement, Title, Tooltip, Legend } from "chart.js";

Chart.register(PieController, ArcElement, Title, Tooltip, Legend);

export default {
  name: "ExpensesPieChart",
  props: {
    expenses: {
      type: Array,
      required: true,
    },
  },
  setup(props) {
    let chart;

    const renderChart = () => {
      if (chart) chart.destroy();

      const categories = {};
      props.expenses.forEach((exp) => {
        categories[exp.category] =
          (categories[exp.category] || 0) + Number(exp.amount);
      });

      const ctx = document.getElementById("expensesChart").getContext("2d");
      chart = new Chart(ctx, {
        type: "pie",
        data: {
          labels: Object.keys(categories),
          datasets: [
            {
              data: Object.values(categories),
              backgroundColor: ["#f87171", "#60a5fa", "#34d399", "#fbbf24", "#a78bfa", "#f472b6"],
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
        },
      });
    };

    onMounted(renderChart);
    watch(() => props.expenses, renderChart, { deep: true });
  },
};
</script>