import { createRouter, createWebHistory } from 'vue-router';

// import Router from 'vue-router';
// import Vue from 'vue';
// import index from '../pages/index.vue';
// import Login from '~/pages/Login.vue';
// import Resources from '~/pages/Resources.vue';
// import MyProfile from '../pages/Profile/MyProfile.vue'
// import PCN from '~/pages/PCN.vue'; 
// import { supabasecredential } from '~/src/supabase';

// function loadPage(view) {
//     return () =>
//       import(
//         /* webpackChunkName: "view-[request]" */ `@/views/${view}.vue`
//       );
//   }
//   const routes = [
//     {
//       path: '/',
//       name: 'index',
//       component: loadPage("index"),
//       meta: {
//         requiresAuth: true,
//       }
//     },
//     {
//       path: '/sign-up',
//       name: 'SignUp',
//       component: loadPage("SignUp")
//     },
//     {
//         path: '/Profile/MyProfile',
//         name: 'MyProfile',
//         component: loadPage("MyProfile"),
//         meta: {
//             requiresAuth: true,
//           }
//       },
//     {
//       path: '/Login',
//       name: 'Login',
//       component: loadPage("Login")
//     },
//   ]
//   const router = createRouter({
//     history: createWebHistory(process.env.BASE_URL),
//     routes
//   })
  
//   router.beforeEach((to, from, next) => {
//     // get current user info
//     const currentUser = supabasecredential.auth.user();
//     const requiresAuth = to.matched.some
//     (record => record.meta.requiresAuth);
  
//     if(requiresAuth && !currentUser) next('Login');
//     else if(!requiresAuth && currentUser) next("/");
//     else next();
//   })
  
//   export default router

// Vue.use(Router);

// const routes = [
//     {
//       path: '/',
//       name: 'index',
//       component: index,
//       meta: { requiresAuth: true },
//     },
//     {
//       path: '/Login',
//       name: 'LoginPage',
//       component: Login,
//     },
//     // other routes...
//   ];
  
//   const router = new Router({
//     mode: 'history',
//     routes,
//   });
  
//   router.beforeEach(async (to, from, next) => {
//     if (to.matched.some(record => record.meta.requiresAuth)) {
//       const user = supabasecredential.auth.user();
//       if (user) {
//         next();
//       } else {
//         next('/login');
//       }
//     } else {
//       next();
//     }
//   });
  
//   export default router;