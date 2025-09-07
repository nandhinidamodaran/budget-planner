<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">💵 Income Records</h2>

    <!-- Add Income Form -->
    <form @submit.prevent="addIncome" class="mb-6 bg-gray-100 p-4 rounded shadow">
      <div class="flex flex-col md:flex-row gap-4">
        <select v-model="newIncome.category" required class="border p-2 rounded w-full">
          <option value="">Select Category</option>
          <option value="Salary">Salary</option>
          <option value="Bonus">Bonus</option>
          <option value="Business">Business</option>
          <option value="House Property">House Property</option>
        </select>

        <input
          type="number"
          v-model="newIncome.amount"
          placeholder="Amount"
          required
          class="border p-2 rounded w-full"
        />

        <input
          type="date"
          v-model="newIncome.date"
          required
          class="border p-2 rounded w-full"
        />

        <button type="submit" class="bg-green-600 text-white px-4 py-2 rounded">
          ➕ Add Income
        </button>
      </div>
    </form>

    <!-- Filters -->
    <div class="flex gap-4 mb-4">
      <select v-model="selectedCategory" class="border p-2 rounded">
        <option value="">All Categories</option>
        <option value="Salary">Salary</option>
        <option value="Bonus">Bonus</option>
        <option value="Business">Business</option>
        <option value="House Property">House Property</option>
      </select>

      <select v-model="sortOrder" class="border p-2 rounded">
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>

      <input type="month" v-model="selectedMonth" class="border p-2 rounded" />
    </div>

    <!-- Records -->
    <div
      v-for="inc in filteredIncome"
      :key="inc.id"
      class="border p-2 mb-2 rounded shadow bg-white"
    >
      <p><strong>Category:</strong> {{ inc.category }}</p>
      <p><strong>Amount:</strong> ₹{{ inc.amount }}</p>
      <p><strong>Date:</strong> {{ inc.date }}</p>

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
    const incomes = ref([]);
    const selectedCategory = ref("");
    const selectedMonth = ref("");
    const sortOrder = ref("newest");

    // New income object
    const newIncome = ref({
      category: "",
      amount: "",
      date: "",
    });

    // Fetch incomes
    const fetchIncomes = async () => {
      const querySnapshot = await getDocs(collection(db, "incomes"));
      incomes.value = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    };

    onMounted(fetchIncomes);

    // Add income
    const addIncome = async () => {
      if (!newIncome.value.category || !newIncome.value.amount || !newIncome.value.date) return;
      await addDoc(collection(db, "incomes"), { ...newIncome.value });
      newIncome.value = { category: "", amount: "", date: "" }; // reset form
      fetchIncomes();
    };

    // Filters
    const filteredIncome = computed(() => {
      let data = [...incomes.value];

      if (selectedCategory.value) {
        data = data.filter(inc => inc.category === selectedCategory.value);
      }

      if (selectedMonth.value) {
        const [year, month] = selectedMonth.value.split("-");
        data = data.filter(inc => {
          const incDate = new Date(inc.date);
          return incDate.getFullYear() === parseInt(year) && incDate.getMonth() + 1 === parseInt(month);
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
      incomes,
      selectedCategory,
      selectedMonth,
      sortOrder,
      filteredIncome,
      newIncome,
      addIncome,
    };
  },
};
</script>
