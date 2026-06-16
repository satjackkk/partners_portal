<template>
    <header>
      <nav class="navbar navbar-expand-lg navbar-dark ">
  <div class="container-fluid">
    <a class="navbar-brand">
      <RouterLink to="/"><img src="/images/PxCSEALogoWhite.png" alt="" class="d-inline-block align-text-center"> PARTNERS PORTAL</RouterLink>
    </a>



    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div class="navbar-nav ms-auto"> <!-- Use 'ms-auto' for right alignment -->
        <a class="nav-link"><RouterLink to='/Dashboard'>Dashboard</RouterLink></a>
        <a class="nav-link"><RouterLink to='/Resources'>Resources</RouterLink></a>
        <a class="nav-link"><RouterLink to='/PCN'>PCN</RouterLink></a>
        <a class="nav-link"><RouterLink to='/Profile/MyProfile'>My Profile</RouterLink></a>
        <!-- <a class="nav-link disabled" href="#" tabindex="-1" aria-disabled="true">Disabled</a> -->
      </div>
    </div>

 

  </div>
</nav>

<!-- <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <a class="navbar-brand" href="#">
        <img src="/images/PxCSEALogoWhite.png" alt="" class="d-inline-block align-text-center">Partners Portal
    </a>

      <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <a class="nav-link" href="#">Home</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#">About</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#">Contact</a>
          </li>
        </ul>
      </div>
    </div>
  </nav> -->
    </header>
  </template>
  
  <script>
  export default {
    // Add any component options or logic here
  };
  </script>
  
  <style scoped>
  /* Add CSS styles for the header component */
.navbar{
  background-color: black;
 
}

.navbar a{
  color:white;
  text-decoration: none;
}

.navbar img{
  color:#60C96E;
}

#navbarNavAltMarkup a{
  color:white;
  font-size: 12px;
  padding:8px;
}
.custom-toggler.navbar-toggler {
    border-color: lightgreen;
}


.navbar-brand img{
  width: 150px;
    height: auto;
    /* overflow: hidden; */
}

.navbar-brand {
  font-weight: bolder;
}

.container-fluid{
  width:90%;
  padding: 10px;
}

.navbar-toggler{
  justify-content: right;
}

@media screen and (max-width:480px){

  /* nav{
    min-width: 383.59px;
  } */
  .navbar-brand img{
  width: 100px;
    /* height: auto;
    overflow: hidden; */
}

.navbar-brand {
  font-size: smaller;
}

}


  </style>