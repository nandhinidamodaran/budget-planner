<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">💸 Expense Records</h2>

    <!-- Add Expense Form -->
    <form @submit.prevent="addExpense" class="mb-6 bg-gray-100 p-4 rounded shadow">
      <div class="flex flex-col md:flex-row gap-4">
        <select v-model="newExpense.category" required class="border p-2 rounded w-full">
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Rent">Rent</option>
          <option value="Shopping">Shopping</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Jewelry">Jewelry</option>
          <option value="Others">Others</option>
        </select>

        <input
          type="number"
          v-model="newExpense.amount"
          placeholder="Amount"
          required
          class="border p-2 rounded w-full"
        />

        <input
          type="date"
          v-model="newExpense.date"
          required
          class="border p-2 rounded w-full"
        />

        <button type="submit" class="bg-red-600 text-white px-4 py-2 rounded">
          ➕ Add Expense
        </button>
      </div>
    </form>

    <!-- Filters -->
    <div class="flex gap-4 mb-4">
      <select v-model="selectedCategory" class="border p-2 rounded">
        <option value="">All Categories</option>
        <option value="Food">Food</option>
        <option value="Rent">Rent</option>
        <option value="Shopping">Shopping</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Jewelry">Jewelry</option>
        <option value="Others">Others</option>
      </select>

      <select v-model="sortOrder" class="border p-2 rounded">
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>

      <input type="month" v-model="selectedMonth" class="border p-2 rounded" />
    </div>

    <!-- Records -->
    <div
      v-for="exp in filteredExpenses"
      :key="exp.id"
      class="border p-2 mb-2 rounded shadow bg-white"
    >
      <p><strong>Category:</strong> {{ exp.category }}</p>
      <p><strong>Amount:</strong> ₹{{ exp.amount }}</p>
      <p><strong>Date:</strong> {{ exp.date }}</p>

      <div class="mt-2 flex gap-2">
        <button @click="editIncome(inc)" class="bg-yellow-500 text-white px-3 py-1 rounded">✏️ Edit</button>
        <button @click="deleteIncome(inc.id)" class="bg-red-500 text-white px-3 py-1 rounded">🗑️ Delete</button>
    </div>
  </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from "vue";
import { db } from "../firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

export default {
  setup() {
    const expenses = ref([]);
    const selectedCategory = ref("");
    const selectedMonth = ref("");
    const sortOrder = ref("newest");

    // New expense object
    const newExpense = ref({
      category: "",
      amount: "",
      date: "",
    });

    // Fetch expenses
    const fetchExpenses = async () => {
      const querySnapshot = await getDocs(collection(db, "expenses"));
      expenses.value = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    };

    onMounted(fetchExpenses);

    // Add expense
    const addExpense = async () => {
      if (!newExpense.value.category || !newExpense.value.amount || !newExpense.value.date) return;
      await addDoc(collection(db, "expenses"), { ...newExpense.value });
      newExpense.value = { category: "", amount: "", date: "" }; // reset form
      fetchExpenses();
    };

    // Filters
    const filteredExpenses = computed(() => {
      let data = [...expenses.value];

      if (selectedCategory.value) {
        data = data.filter(exp => exp.category === selectedCategory.value);
      }

      if (selectedMonth.value) {
        const [year, month] = selectedMonth.value.split("-");
        data = data.filter(exp => {
          const expDate = new Date(exp.date);
          return expDate.getFullYear() === parseInt(year) && expDate.getMonth() + 1 === parseInt(month);
        });
      }

      data.sort((a, b) =>
        sortOrder.value === "newest"
          ? new Date(b.date) - new Date(a.date)
          : new Date(a.date) - new Date(b.date)
      );

      return data;
    });

    return {
      expenses,
      selectedCategory,
      selectedMonth,
      sortOrder,
      filteredExpenses,
      newExpense,
      addExpense,
    };
  },
};
</script>
