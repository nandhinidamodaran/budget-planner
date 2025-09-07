import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../pages/Dashboard.vue";
import Income from "../pages/Income.vue";
import Expenses from "../pages/Expenses.vue";
import Goals from "../pages/Goals.vue";
import Login from "../pages/Login.vue";
import Register from "../pages/Register.vue";
import { getAuth, onAuthStateChanged } from "firebase/auth";

const routes = [
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  {
    path: "/dashboard",
    component: Dashboard,
    meta: { requiresAuth: true },
  },
  {
    path: "/income",
    component: Income,
    meta: { requiresAuth: true },
  },
  {
    path: "/expenses",
    component: Expenses,
    meta: { requiresAuth: true },
  },
  {
    path: "/goals",
    component: Goals,
    meta: { requiresAuth: true },
  },
  { path: "/", redirect: "/login" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Protect routes
router.beforeEach((to, from, next) => {
  const auth = getAuth();
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);

  onAuthStateChanged(auth, (user) => {
    if (requiresAuth && !user) {
      next("/login"); // 🚨 Redirect if not logged in
    } else {
      next();
    }
  });
});

export default router;
