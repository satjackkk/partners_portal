<template>
        <div class="container">
      <h1>PXC SEA PARTNER'S PORTAL </h1>
      <p>Get the information, training, tools and resources you need, <br> whenever and wherever - desktop,laptop, or mobile device.</p>
      <!-- <button><NuxtLink to='/Login'>Login</NuxtLink></button> -->
      <router-link to='/Login'><button @click="navigate" role="Link">Login</button></router-link>
      <br>
      <br>
      <p>Not a partner yet? <a href="#">Explore</a> how to partner Phoenix Contact Southeast Asia</p>
    </div>

    <a></a>

 

   </template>
 
 <script>
 definePageMeta({
   layout: 'prelogin'
 })
 </script>
 
 <style scoped>


.container{
  color: white;
  text-align: center;
  padding-top: 50px;
}

.container h1{
    font-weight: bolder;
}


         button {
  background-color:rgb(147, 239, 211);
  text-align: center;
  border-radius:10px;
  width:150px;
  font-size:80px;
  border: none;
  color: #042535;
  padding: 15px 32px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  margin: 4px 2px;
  cursor: pointer;
  font-weight: bold;
}

button a{
    text-decoration: none;
}
button:hover{
  text-decoration: none;
  background-color:#042535;
  color: white;
}
 </style>