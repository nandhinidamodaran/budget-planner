<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">💡 Savings Goals</h1>

    <!-- Add Goal Form -->
    <form @submit.prevent="addGoal" class="flex gap-2 mb-6">
      <input v-model="newGoal.name" placeholder="Goal Name (e.g. New Phone)" class="border p-2 rounded w-1/3" required />
      <input v-model.number="newGoal.target" type="number" placeholder="Target Amount" class="border p-2 rounded w-1/4" required />
      <input v-model.number="newGoal.saved" type="number" placeholder="Saved Amount" class="border p-2 rounded w-1/4" required />
      <button class="bg-blue-500 text-white px-4 py-2 rounded">Add</button>
    </form>

    <!-- Goals List -->
    <div v-for="goal in goals" :key="goal.id" class="border p-4 rounded mb-4 shadow">
      <h2 class="text-lg font-semibold">{{ goal.name }}</h2>
      <p>🎯 Target: ₹{{ goal.target }}</p>
      <p>💰 Saved: ₹{{ goal.saved }}</p>
      <p>📊 Progress: {{ progress(goal) }}%</p>

      <!-- Progress Bar -->
      <div class="w-full bg-gray-200 rounded h-4 my-2">
        <div
          class="bg-green-500 h-4 rounded"
          :style="{ width: progress(goal) + '%' }"
        ></div>
      </div>

      <!-- Update / Delete -->
      <div class="flex gap-2 mt-2">
        <input v-model.number="goal.saved" type="number" class="border p-1 rounded w-24" />
        <button @click="updateGoal(goal)" class="bg-yellow-500 text-white px-3 py-1 rounded">Update</button>
        <button @click="deleteGoal(goal.id)" class="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
      </div>
    </div>
  </div>
</template>

<script>
import { db } from "../firebase";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";

export default {
  data() {
    return {
      newGoal: { name: "", target: 0, saved: 0 },
      goals: []
    };
  },
  methods: {
    async fetchGoals() {
      const querySnapshot = await getDocs(collection(db, "goals"));
      this.goals = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
    },
    async addGoal() {
      await addDoc(collection(db, "goals"), { ...this.newGoal });
      this.newGoal = { name: "", target: 0, saved: 0 };
      this.fetchGoals();
    },
    async updateGoal(goal) {
      const ref = doc(db, "goals", goal.id);
      await updateDoc(ref, { saved: goal.saved });
      this.fetchGoals();
    },
    async deleteGoal(id) {
      await deleteDoc(doc(db, "goals", id));
      this.fetchGoals();
    },
    progress(goal) {
      if (!goal.target || goal.target === 0) return 0;
      return Math.min(((goal.saved / goal.target) * 100).toFixed(1), 100);
    }
  },
  mounted() {
    this.fetchGoals();
  }
};
</script>