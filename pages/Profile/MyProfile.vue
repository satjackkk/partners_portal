<template>
  <div class="banner">
      <div class="contents">
          <h1>My Profile</h1>
         
      </div>
  </div>

  <div class="pcntable">
      table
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

<script>

</script>

<style scoped>
.banner{
  background-image: linear-gradient(to right, #60C96E, #10A0A7);
  color: white;
}

.contents{
  width: 60%;
  /* background-color: red; */
  margin: auto;
  padding: 20px;
  text-align: center;
}

/* .grid-container > div {
  text-align: left;
  padding: 20px 0;
  
} */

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

@media screen and (max-width:640px){


  .grid-container2{
    margin: auto;
    text-align: center;
}

  .grid6{
  display: grid;
  grid-template-columns:100%;
  margin: auto;
  align-content: center;
  justify-content: center;
}

.grid6content{
  
  margin: auto;
  align-content: center;
  justify-content: center;
  

}

.grid6 p{
  width: 60%;
  margin: auto;
  
}

}

</style>