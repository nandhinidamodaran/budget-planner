<nav class="bg-gray-800 text-white p-4 flex flex-col md:flex-row md:justify-between md:items-center">
  <!-- Left side -->
  <div class="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6">
    <router-link to="/dashboard">Dashboard</router-link>
    <router-link to="/income">Income</router-link>
    <router-link to="/expenses">Expenses</router-link>
    <router-link to="/goals">Goals</router-link>
  </div>

  <!-- Right side -->
  <div class="mt-2 md:mt-0 flex items-center space-x-4">
    <span v-if="user" class="text-sm">Welcome, {{ user.email }}</span>
    <button v-if="user" @click="logout" class="bg-red-500 px-3 py-1 rounded">Logout</button>
    <router-link v-else to="/login" class="px-3">Login</router-link>
    <router-link v-else to="/register" class="px-3">Register</router-link>
  </div>
</nav>
