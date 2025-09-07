<template>
  <div>
    <h2>Register</h2>
    <form @submit.prevent="registerUser">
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

      <button type="submit">Register</button>
    </form>

    <p v-if="errorMessage" style="color:red">{{ errorMessage }}</p>
    <p v-if="successMessage" style="color:green">{{ successMessage }}</p>

    <p>
      Already have an account?
      <router-link to="/login">Login here</router-link>
    </p>
  </div>
</template>

<script>
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

export default {
  data() {
    return {
      email: "",
      password: "",
      showPassword: false, // 👁 toggle state
      errorMessage: "",
      successMessage: "",
    };
  },
  methods: {
    togglePassword() {
      this.showPassword = !this.showPassword;
    },
    async registerUser() {
      const auth = getAuth();
      try {
        await createUserWithEmailAndPassword(auth, this.email, this.password);
        this.successMessage = "✅ Registration successful! Please login.";
        this.errorMessage = "";
        this.$router.push("/login");
      } catch (error) {
        this.errorMessage = error.message;
      }
    },
  },
};
</script>
