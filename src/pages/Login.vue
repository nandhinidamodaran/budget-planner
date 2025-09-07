<template>
  <div>
    <h2>Login</h2>
    <form @submit.prevent="loginUser">
      <div>
        <label>Email</label>
        <input v-model="email" type="email" required />
      </div>

      <div>
        <label>Password</label>
        <input
          :type="showPassword ? 'text' : 'password'"
          v-model="password"
          required
        />
        <button type="button" @click="togglePassword">
          {{ showPassword ? "Hide" : "Show" }}
        </button>
      </div>

      <button type="submit">Login</button>
    </form>

    <p v-if="errorMessage" style="color:red">{{ errorMessage }}</p>
    <p>
      Don’t have an account?
      <router-link to="/register">Register here</router-link>
    </p>
  </div>
</template>

<script>
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

export default {
  data() {
    return {
      email: "",
      password: "",
      showPassword: false, // 👁 toggle state
      errorMessage: "",
    };
  },
  methods: {
    togglePassword() {
      this.showPassword = !this.showPassword;
    },
    async loginUser() {
      const auth = getAuth();
      try {
        await signInWithEmailAndPassword(auth, this.email, this.password);
        this.$router.push("/dashboard"); // ✅ redirect after login
      } catch (error) {
        this.errorMessage = "❌ Invalid email or password. Please try again.";
      }
    },
  },
};
</script>