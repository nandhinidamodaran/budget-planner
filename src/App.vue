<template>
  <div>
    <!-- Show Navbar ONLY if user is logged in AND not on login/register -->
    <nav
      v-if="authChecked && isLoggedIn && !isAuthPage"
      style="display: flex; justify-content: space-between; padding: 10px; background: #f5f5f5;"
    >
      <div>
        <router-link to="/dashboard">Dashboard</router-link> |
        <router-link to="/income">Income</router-link> |
        <router-link to="/expenses">Expenses</router-link> |
        <router-link to="/goals">Goals</router-link> |
        <button @click="logout">Logout</button>
      </div>
    </nav>

    <!-- Page Content -->
    <router-view />
  </div>
</template>

<script>
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";

export default {
  data() {
    return {
      isLoggedIn: false,
      authChecked: false,
    };
  },
  computed: {
    // ✅ Detect login/register pages
    isAuthPage() {
      return this.$route.path === "/login" || this.$route.path === "/register";
    },
  },
  created() {
    const auth = getAuth();
    onAuthStateChanged(auth, (user) => {
      this.isLoggedIn = !!user;
      this.authChecked = true;
    });
  },
  methods: {
    async logout() {
      const auth = getAuth();
      await signOut(auth);
      this.$router.push("/login");
    },
  },
};
</script>
