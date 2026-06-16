<script>

import { ref} from "vue";
import { reactive } from "vue";
import { useStore } from "vuex";
import { supabasecredential } from "../src/supabase";


// export default {
//   setup() {
//     // wrap data gotten from form input in vue's reactive object
//     const form = reactive({
//       email: "",
//       password: "",
//     });
//     //create new store instance
//     const store = useStore();
//     // const signUp = () => {
//     //   // dispatch the sign in action to Log in the user
//     //   store.dispatch("signInAction", form);
//     // };
//     return {
//       form,
//       Login,
//     };
//   },
// };

// export default {
//   data() {
//     return {
//       email: '',
//       password: '',
//     };
//   },
//   methods: {
//     async login() {
//       const { error } = await supabasecredential.auth.signInWithPassword({
//         email: this.email,
//         password: this.password,
//       });
//       if (error) {
//         console.error('Error logging in:', error.message);
//       } else {
//         // Redirect to admin or another page after successful login
//         this.$router.push('/');
//       }
//     },
//   },
// };

// let email = ref("");
// let password = ref("");

// async function login(){
//   const {data, error}= await supabasecredential.auth.signInWithPassword({
//     email: email.value,
//     password: password.value
//   })
//   if (error){
//     console.log(error);
//   }
//   else {
//     console.log(data);
//   }
// }

// async function seeCurrentUser(){
//   const localuser = await supabasecredential.auth.getSession();
//   // console.log(localuser);
//   // console.log("seeCurrentUser")
// }

// async function logout(){
//   const { error } = await supabasecredential.auth.signOut();

//   if (error) {
//     console.log(error);
//   }
//   else {
//     console.log("logout has been successful")
//   }
// }

definePageMeta({
   layout: 'prelogin'
 })

</script>


<template>
  <div class="loginform">
      <form name="login-form" @submit.prevent="Login">
        <h1>Login Here</h1>
        <div class="container" id="form1">
          <label for="email"><b>Email</b></label>
          <input v-model="email" type="email" placeholder="xxxx@email.com" name="email" required>
     <br>
     <br>
          <label for="password"><b>PASSWORD</b></label>
          <input v-model="password" type="password" placeholder="Password" name="password" required>
            <br>
            <br>  
          

        <div class="forgetpassword">
          <span class="psw">Forgot <a href="#">Password?</a></span>
        </div>

        <!-- <button @click="login">Log In</button> -->
          <button type="submit">Log In</button>

          <!-- <button @click="seeCurrentUser">See Current User</button>
          <button @click="logout">Log Out</button> -->
         
          <!-- <label>
            <input type="checkbox" checked="checked" name="remember"> Remember me
          </label> -->

        </div>
      </form>
    </div>


    <div>
    
    <!-- <form @submit.prevent="login">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button type="submit">Login</button>
    </form> -->
  </div>

  </template>



<style scoped>
body img{
            max-width: 100%;
            height: auto;
            background-repeat: no-repeat;
            background-size: cover;
        }

.loginform{
   /* display: flex; */
  justify-content: center;
  align-items: center;
width: 100%;
margin: auto;
/* background-color: red; */
padding: 40px;
}

.loginform h1{
    text-align: center;
    padding-bottom: 20px;
    font-size: 24px;;
}

form{
  color: white;
background-color: rgba(8, 8, 8, 0.5);
 border:none;
 border-radius:  10px;
 margin: auto;
 padding:50px;
width:400px;

}



input {
  width: 100%;
  padding: 12px 20px;
  margin: 8px 0;
  display: inline-block;
  border: none;
  border-radius: 4px;
  box-sizing: border-box;
}

button {
  background-color:rgb(147, 239, 211);
  color: white;
  padding: 14px 20px;
  margin: 8px 0;
  border: none;
  cursor: pointer;
  border-radius: 10px;
  width:100%;
   color: #042535;
}

b{
    font-size: 13px;
}

</style>

