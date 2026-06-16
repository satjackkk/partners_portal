<script setup>
import { ref } from 'vue';

// import { createClient } from '@supabase/supabase-js';

// import { createRouter, createWebHistory } from 'vue-router';
// import { routerKey } from 'vue-router';
 
import { supabasecredential } from "../src/supabase";


// const supabase = createClient('https://oiyiokatfoiriqiatwkn.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9peWlva2F0Zm9pcmlxaWF0d2tuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDk1MzU2MTcsImV4cCI6MjAyNTExMTYxN30.K0Tf8Z1ku8ZdZG7agvNjvGxZ8671UyWKgcYBjXPZxhw');


const bh = ref([]);
const filteredData = ref([]);

async function getPCN() {
  const { data } = await supabasecredential.from('pcndata2').select();
  bh.value = data;
  filteredData.value = bh.value.slice().sort((a, b) => new Date(b.broadcast_date) - new Date(a.broadcast_date)).slice(0, 5);
}

onMounted(() => {
  getPCN();
});

</script>

<template>
  <!-- <p>
  <strong>Current route path:</strong> {{ $route.fullPath }}
</p> -->

  <div class="grid1">
    <div class="welcome">
      <div class ="welcomecontent">
        <h1>Welcome, </h1>
        <p>Thank you for visiting our Partner’s Portal 
          where you’ll find a variety of resources to increase your expertise, 
          accelerate sales and drive demand for our solutions.</p>
      </div>
    </div>

    <div class="grid3">
        <div class="grid3content">
        <h1 style="padding-bottom: 5px;">LATEST PCN UPDATES</h1>
              <!-- <br> -->
          <table>
             <tr>
                <th>Product Code</th>
                <th>Broadcast Date </th>
                <th>PCN Series Number</th>
                <th>Description</th>
                <th>Effective Date (EOP)</th>
                
              </tr>

              <tr v-for="bh in filteredData" :key="bh.id">
                <td>{{ bh.product_code }}</td>
                <td>{{ bh.broadcast_date }}</td>
                <td>{{ bh.series_number }}</td>
                <td style="max-width:400px;">{{ bh.description }}</td>
                <td>{{ bh.effective_date }}</td>
              </tr>
           </table>
        <br>
        
       <NuxtLink style="text-decoration: none;font-size:medium;" to='/PCN' class="listbtn">View Full List</NuxtLink>

      </div>

      </div>

    <!-- <div class="scorecard">
      <div class="gridscorecard">
        <div class="budget">
          <h1>$</h1>
          <p>2024 Budget</p>
        </div>
        
        <NuxtLink to='/Dashboard' class="dashboardtunnel" style="background-color: transparent">
          <div class="t1">
          <h1>Distributer Score Card Dashboard</h1>
        </div>
        <div class="t2">
          <h1> &rsaquo;</h1>
        </div>
      
        </NuxtLink>
      
        <div class="ytdsales">
          <h1>$</h1>
          <p>YTD Sales in S$</p>
        </div>
        <div class="orderintake">
          <h1>M</h1>
          <p>Order Intake</p>
        </div>
      </div>

      </div> -->

  </div>


  <div class="assets">
    <div class="a1">
      <h1>Download the latest assets</h1>
      <p>Get insider's access and download the digital content for your own platforms.</p>
    </div>
    <div class="a2">
      <a href="https://linktr.ee/phoenixcontactsea" target="_blank">
      <div class="sm" >
        <p>Social Media</p>
      </div>
    </a>
      <div class="pf">
        <p>Product Flyers</p>
      </div>
    </div>
    <button class="a3">
      <NuxtLink style="text-decoration: none;color:black;font-weight: bold;" to='/Resources'>Explore All Resources</NuxtLink>
    </button>
  </div>

  <div class="grid-container2">    
          <!-- </div> -->
    <div class="grid6">
        <div class="grid6content">
            <p>Can’t find what you’re looking for?
              Send us a request and we’ll work out the best solution for you!</p>
        </div>

        <div class="grid6content">
          <div class="requestbox">
                Send a Request
           </div>
        </div>
    </div>
  </div>

</template>



<style scoped>

/* 1st section */
.grid1{
  display: grid;
  grid-template-columns:35% 65%;
}

.scorecard{
  background-color: #87DCC2;
  
}
.welcome{
  display: flex; /* Use flexbox for centering */
  justify-content: center;
  align-items: center; /* Center vertically */
  background-image: linear-gradient(to right, #10A0A7, #60C96E);
}

.welcome:hover{
  /* transition-delay: 0.5s; */
  transition: 0.5s ease-out;
  background-image: linear-gradient(to bottom,  #10A0A7,#60C96E);
 
  
}
.welcomecontent{
  margin:30px;
  color: white;
  max-width: 100%;
  
}

.welcomecontent h1{
  font-size:70px;
  font-weight: bolder;
}

.gridscorecard{
  margin: 30px;
  /* background-color: blue; */
  display: grid;
  grid-template-columns:50% 50%;
  
 }

 .grid3{
  background-color:#A0DDCA;
  padding-bottom: 20px;
  /* text-align: center; */
 }

 .grid3content{
  /* background-color: red; */
  width:80%;
  margin: auto;
 }

 .grid3content h1{
  /* text-align: center; */
  /* color: white; */
  font-size:30px;
  font-weight: bolder;
  padding-top:20px;

 }

 table {
  /* border-spacing: 0;
  border-collapse: separate;
  border-radius: 20px; */
  width: 100%;
  margin: auto;
  table-layout: fixed;
  font-size: small;
  background-color:#D0EEE5 ;
  color:black;

}

th{
  /* position: -webkit-sticky;
  position: sticky;
  top: 0;
  z-index: 2; */
  background-color: #00ABB3;
  color: black;
  /* border-spacing: 0;
  border-collapse: separate;
  border-radius: 20px; */
 
}



th, td {
  padding: 8px;
  width:10px;
  text-align: left;
  border-bottom: 1px solid white;
}
/* tr:nth-child(even) {background-color: #f2f2f2;} */

tr:hover{
  background-color:rgb(238, 238, 238);
}

.listbtn{
  color:#A0DDCA;

  background-color: black;
    border-radius: 8px;
    width: fit-content;
    height: fit-content;
    font-size: 80px;
    border: none;
    
    padding: 5px 10px;
    /* text-align: center; */
    text-decoration:none;
    font-size: 14px;
   
    cursor: pointer;
    font-weight: bold;
    margin: 0 auto;
}

.listbtn:hover{
color: #10A0A7;
background-color: #D0EEE5 ;
}

/* .pcnbutton:hover{
  background-color:#D0EEE5;
} */


.gridscorecard > div{
  background-color: #D0EEE5;
  /* border: 1px solid black; */
  text-align: center;
  margin:24px;
  border-radius: 8px;
  /* height:140px; */
  padding:25px 0;
  font-size: larger;
}


.dashboardtunnel h1{
  text-align: left;
  /* width:50%; */
  font-weight:bolder;
  /* padding-left: 20px; */
  
 }

 .dashboardtunnel{
  display: flex; /* Use flexbox for centering */
  justify-content:center;
  align-items:center; /* Center vertically */
  text-decoration: none;
  color: black;
}

.dashboardtunnel:hover{
  color:white;
}

.t1 h1{
  padding-left: 20px;
  width:90%;
}

.t2 h1{
  font-size:100px;
}

/* end of 1st section */


/* assets section */
.assets{
  background-color: black;
  color: white;
  text-align: center;
  max-width: 100%;
  padding-bottom: 20px;
}

.a1{
 /* background-color: red; */
 padding: 30px;
 padding-bottom: 0;
 width: 80%;
 margin: auto;
 text-align: center;
}

.a2{
  display: flex;
  justify-content:center;
  align-items:center; /* Center vertically */
}

.a2 a{
  text-decoration: none;
  color:white;
}

.a2 div{
  margin: 40px;
  border-radius: 8px;
  width:320px;
  height:160px;
  /* background-image: linear-gradient(to right ,transparent, #60C96E); */
  background-size: cover;
  font-weight:500;
  font-size: larger;
 
}

.sm{
  background-image: linear-gradient(to left ,transparent, #60C96E), url("/images/socialmediastockimage.png");
  display: flex;
  justify-content:center;
  align-items:center; /* Center vertically */
}

.sm:hover{
  background-image: linear-gradient(to right ,transparent, #10A0A7),url("/images/socialmediastockimage.png");
  background-size:auto;
  font-size: 30px;
}

.pf{
  background-image: linear-gradient(to right ,#10A0A7, transparent), url("/images/productflyerstockimage.png");
  display: flex;
  justify-content:center;
  align-items:center; /* Center vertically */
}

.pf:hover{
  background-image: linear-gradient(to left , #60C96E, transparent), url("/images/productflyerstockimage.png");
  background-size:auto;
  font-size: 30px;
}

.a3{
  background-color:rgb(147, 239, 211);
  padding:10px auto;
  border-radius: 8px;
  width: 200px;
  height:50px;
  margin: auto;
}


.grid-container2{
  background-image: linear-gradient(to right, #60C96E, #10A0A7);
}

.grid-container2 > div {
  text-align: center;
  padding: 20px 0;
  font-size: 30px;
}

.button1{
  background-color:rgb(147, 239, 211);
  border-radius:10px;
  width:fit-content;
  height: auto;
  font-size:80px;
  border: none;
  color: #042535;
  padding: 15px 32px;
  text-align: center;
  text-decoration: none;
  font-size: 14px;
  margin:auto;
  cursor: pointer;
  font-weight: bold;
  display: block;
}

.button1:hover{
  text-decoration: none;
  background-color:#042535;
  color: white;
}


.grid6{
  color: white;

  width: 80%;
  display: grid;
  
  grid-template-columns:auto auto;
  margin: auto;
  align-content: center;
  justify-content: center;
}

.grid6content{
  margin: auto;
  align-content: center;
  justify-content: center;
  /* border: 1px solid red; */
  padding: 1rem 1rem;
  vertical-align: middle;
  

}

.grid6 p{
  width: 40%;
  font-size: 14px;
  text-align: left;
  
}

.requestbox{
  border: solid;
  border-color: white;
  font-weight: bolder;
  font-size: 15px;
  width: 150px;
  height: 40px;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.requestbox:hover{
  text-decoration: none;
  background-color:#042535;
  color: white;
  cursor: pointer;
}


/* .a3 a{
  margin:auto;
  font-size: bold;
} */

@media screen and (max-width:480px){

  .grid1{
  display: grid;
  grid-template-columns:100%;
  /* max-width: 480px; */
}
.grid3content{
  /* background-color: red; */
  width:88%;
  margin: auto;
 }

table{
  font-size: xx-small;
  width:100%;
}

.gridscorecard{
  width:330px;
  margin: 25px auto;
}

.gridscorecard > div{
  margin:10px;
  height:140px;
  font-size: 14px;
}

.gridscorecard h1{
  font-size: 24px;
}

.welcomecontent{
  margin:40px;
  max-width: 100%;;
}

.dashboardtunnel h1{
  text-align: left;
  /* width:50%; */
  font-size:16px;
  font-weight:bolder;
}

.t2 h1{
  font-size:40px;
}

.assets{
  /* background-color: black;
  color: white;
  text-align: center; */
  width: 480px;
}


.a1{
 /* background-color: red; */
 padding: 20px;
 padding-bottom: 0;
 width:90%;
 margin: auto;
 text-align: center;
 font-size: 14px;
 font-weight: 200;
}

.a1 p{
  width: 85%;
  margin: auto;
  font-size: smaller;
}

.a1 h1{
  font-size:x-large;
}

.a2{
  display: block;
}

.a2 div{
  margin: 25px auto ;
  width:320px;
  height:140px;
};
 

}

@media screen and (max-width:990px){

  .welcomecontent h1{
    font-size: 40px;
}

.welcomecontent p{
  font-size: 13px;
}

.t1 h1{
  font-size:25px ;
}
  
}

@media screen and (max-width:810px){

  .a1{
 /* background-color: red; */
 padding: 20px;
 padding-bottom: 0;
 width:90%;
 margin: auto;
 text-align: center;
 font-size: 14px;
 font-weight: 200;
}

.a2{
  display: block;
}

.a2 div{
  margin: 25px auto ;
  width:320px;
  height:140px;
};
 
}

</style>