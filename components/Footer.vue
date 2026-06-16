<!-- components/Footer.vue -->

<template>
  <footer class="footer bg-black text-light">

  <div class="footerlinks">

    <div class="footer-left">

      <div class="footer1">
      <ul class="link1">
      <li><a class="text">Terms Of Use Privacy</a></li>
      <li><a class="text">Legal Disclosures</a></li>
      <!-- <li><a class="text">Become a Partner</a></li> -->
      <!-- <li><a class="text">Follow</a></li> -->
      </ul>
      </div>

      <div class="footer1">
      <ul class="socialmedia">
        <li><a class="text">Follow us:</a></li>
        <li><a class="bi bi-instagram" href="#" target="_blank" rel="noopener noreferrer"></a></li>
        <li><a class="bi bi-youtube" href="#" target="_blank" rel="noopener noreferrer"></a></li>
        <li><a class="bi bi-tiktok" href="#" target="_blank" rel="noopener noreferrer"></a></li>
        <!-- <li><a class=""></a></li> -->
      </ul>

    </div>
    </div>
  
    <!-- <div class="footer-right">
      <a class="text">Follow</a>
    </div> -->

  </div>

  </footer>
</template>

<script>

</script>

<style scoped>

.footer {
   position: fixed;
   left: 0;
   bottom: 0;
   width: 100%;
}
/* footer {
  position: relative;
  bottom: 0;
  width: 100%;

  
  background-color: rgb(86, 17, 17);

  
} */

/* .container {
  text-align: left;
  display: inline;
} */

.footerlinks {
  max-width: 100%;
padding-top: 12px;
  font-size: 12px;
  align-content: center;
 
  background-color: rgb(53, 53, 53);
 }

 .footer-left{
  display: grid;
  grid-template-columns:70% 30%;
  
 }

 .footerlinks a {
  max-width: 100%;
  padding: 20px;
 }


 .link1 li{
  display: inline;
  max-width: 100%;
 }

 .link1 li a{
  text-decoration: none;
  color: white;
  
 }

 /* .link1{
  background-color: yellow;
 } */

 .socialmedia{
  font-size: larger;
  /* background-color: red; */
 }
 .socialmedia li{
  display: inline;
  max-width: 100%;
  
 }

 .socialmedia li a{
  text-decoration: none;
  color: white;
 }

 @media screen and (max-width:768px){
  .footerlinks a{
  display: block;
  padding: 0px;
  display: flex;
    flex-wrap: wrap;
  }
 }

</style>