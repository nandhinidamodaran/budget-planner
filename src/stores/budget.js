import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useBudgetStore = defineStore('budget', () => {
  // Incomes & Expenses
  const incomes = ref([])
  const expenses = ref([])

  // Add functions
  function addIncome(source, amount) {
    incomes.value.push({ source, amount })
  }

  function addExpense(type, amount) {
    expenses.value.push({ type, amount })
  }

  // Totals
  const totalIncome = computed(() =>
    incomes.value.reduce((sum, item) => sum + item.amount, 0)
  )

  const totalExpenses = computed(() =>
    expenses.value.reduce((sum, item) => sum + item.amount, 0)
  )

  const balance = computed(() => totalIncome.value - totalExpenses.value)

  return { incomes, expenses, addIncome, addExpense, totalIncome, totalExpenses, balance }
})
