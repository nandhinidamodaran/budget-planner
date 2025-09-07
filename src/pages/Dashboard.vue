<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Budget Planner</h1>

    <!-- Month Filter -->
    <div class="mb-6">
      <label class="font-semibold mr-2">Select Month:</label>
      <select v-model="selectedMonth" class="border p-2 rounded">
        <option value="">All</option>
        <option v-for="m in months" :key="m.value" :value="m.value">
          {{ m.label }}
        </option>
      </select>
    </div>

    <!-- Balance Section -->
    <div class="mb-6">
      <h2 class="text-xl font-semibold">Balance</h2>
      <p>Total Income: ₹{{ filteredIncomeTotal }}</p>
      <p>Total Expenses: ₹{{ filteredExpenseTotal }}</p>
      <p>Balance: ₹{{ filteredIncomeTotal - filteredExpenseTotal }}</p>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ExpensesPieChart :expenses="filteredExpenses" />
      <IncomeVsExpenseBarChart
        :incomes="filteredIncomes"
        :expenses="filteredExpenses"
      />
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from "vue";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import ExpensesPieChart from "../components/ExpensesPieChart.vue";
import IncomeVsExpenseBarChart from "../components/IncomeVsExpenseBarChart.vue";

export default {
  components: { ExpensesPieChart, IncomeVsExpenseBarChart },
  setup() {
    const incomes = ref([]);
    const expenses = ref([]);
    const selectedMonth = ref(""); // empty = all months

    const months = [
      { value: "01", label: "January" },
      { value: "02", label: "February" },
      { value: "03", label: "March" },
      { value: "04", label: "April" },
      { value: "05", label: "May" },
      { value: "06", label: "June" },
      { value: "07", label: "July" },
      { value: "08", label: "August" },
      { value: "09", label: "September" },
      { value: "10", label: "October" },
      { value: "11", label: "November" },
      { value: "12", label: "December" },
    ];

    const fetchData = async () => {
      const incomeSnap = await getDocs(collection(db, "incomes"));
      incomes.value = incomeSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

      const expenseSnap = await getDocs(collection(db, "expenses"));
      expenses.value = expenseSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    };

    // Filter incomes/expenses by selected month
    const filteredIncomes = computed(() => {
      if (!selectedMonth.value) return incomes.value;
      return incomes.value.filter((i) => i.date?.slice(5, 7) === selectedMonth.value);
    });

    const filteredExpenses = computed(() => {
      if (!selectedMonth.value) return expenses.value;
      return expenses.value.filter((e) => e.date?.slice(5, 7) === selectedMonth.value);
    });

    const filteredIncomeTotal = computed(() =>
      filteredIncomes.value.reduce((sum, i) => sum + Number(i.amount), 0)
    );

    const filteredExpenseTotal = computed(() =>
      filteredExpenses.value.reduce((sum, e) => sum + Number(e.amount), 0)
    );

    onMounted(fetchData);

    return {
      incomes,
      expenses,
      months,
      selectedMonth,
      filteredIncomes,
      filteredExpenses,
      filteredIncomeTotal,
      filteredExpenseTotal,
    };
  },
};
</script>