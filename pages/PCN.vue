<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { createClient } from '@supabase/supabase-js';
import { supabasecredential } from "../src/supabase";

// const supabase = createClient('https://oiyiokatfoiriqiatwkn.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9peWlva2F0Zm9pcmlxaWF0d2tuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDk1MzU2MTcsImV4cCI6MjAyNTExMTYxN30.K0Tf8Z1ku8ZdZG7agvNjvGxZ8671UyWKgcYBjXPZxhw');

const bh = ref([]);
const searchTerm = ref('');
const affectedCountryFilter = ref('');
const sortColumn = ref('');
const sortOrder = ref('asc');
const affectedProductFilter = ref([]);
const isFilterActive = ref(false); 

const backToTopVisible = ref(false);

async function getPCN() {
  const { data } = await supabasecredential.from('pcndata2').select();
  bh.value = data;
}

onMounted(() => {
  getPCN();
  window.addEventListener('scroll', handleScroll);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
});

function handleScroll() {
  backToTopVisible.value = window.scrollY > 300;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function sortTable(column) {
  if (sortColumn.value === column) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc';
  } else {
    sortColumn.value = column;
    sortOrder.value = 'asc';
  }
  bh.value.sort((a, b) => {
    if (a[column] < b[column]) {
      return sortOrder.value === 'asc' ? -1 : 1;
    } else if (a[column] > b[column]) {
      return sortOrder.value === 'asc' ? 1 : -1;
    } else {
      return 0;
    }
  });
}

const filteredBh = computed(() => {
  return bh.value.filter(item => {
    return (
      Object.values(item).some(value => {
        return String(value).toLowerCase().includes(searchTerm.value.toLowerCase());
      }) &&
      (affectedCountryFilter.value === '' || item.affected_countries.toLowerCase().includes(affectedCountryFilter.value.toLowerCase())) &&
      (affectedProductFilter.value.length === 0 || affectedProductFilter.value.some(filter => item.product_code.toLowerCase().includes(filter.toLowerCase())))
    );
  });
});

const currentPage = ref(1);
const rowsPerPage = 50;

function prevPage() {
  if (currentPage.value > 1) {
    currentPage.value--;
  }
}

function nextPage() {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
  }
}

function goToFirstPage() {
  currentPage.value = 1;
}

function goToLastPage() {
  currentPage.value = totalPages.value;
}

const totalPages = computed(() => Math.ceil(filteredBh.value.length / rowsPerPage));

const paginatedData = computed(() => {
  const startIndex = (currentPage.value - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  return filteredBh.value.slice(startIndex, endIndex);
});

const filtersActive = computed(() => {
  return searchTerm.value !== '' || affectedCountryFilter.value !== '' || affectedProductFilter.value.length > 0;
});

function clearFilters() {
  searchTerm.value = '';
  affectedCountryFilter.value = '';
  affectedProductFilter.value = [];
}

function toggleFilterActive() {
  isFilterActive.value = !isFilterActive.value;
}
</script>

<template>

     <div class="banner">
              <div class="contents">
                  <h1>Product Change Notification</h1>
                  <p>Be updated with the latest product changes and discontinuations</p>
              </div>
      </div>

      <div class="subhead">
        <h4>
          Product changes are a sign of optimization and innovation.
        </h4>

        <p>See a list of the latest product changes and discontinuations issued by Phoenix Contact since February 2019. For older PCNs, please contact your
          respective account manager.</p>
      </div>
    
    <div class="pcntable">
          <div class="grid">

            <div class="input-group mb-3">
                  <div class="input-group-prepend">
                      <span class="input-group-text"><i class="bi bi-search"></i></span>
                  </div>
                    <input type="text" class="form-control" v-model="searchTerm" placeholder="Search..." >
             </div>

        
    <div class="filterbox"  >
    
      <span class='filtericons'>
        <!-- <button
           :class="isFilterActive ? 'bi bi-filter-circle-fill' : 'bi bi-filter'" 
            @click="toggleFilterActive"
            style="cursor: pointer; margin-left: 10px;">
        
        </button> -->
        <!-- <p style="font-size:small;display: inline-block; text-align: left;">Filter</p> -->
        
        <button v-if="filtersActive" @click="clearFilters" class="clear-filters-button bi bi-x-lg"> Clear Filter </button>
      </span>
       

        <div class="mainfilterbox">
          <div class="filters"  >

            <div class="productcodebox">

          <!-- <input type="checkbox" v-model="affectedProductFilter" value="" class="btn-check" id="success-outlined" style="padding:20px;">
          <label class="btn btn-outline-success" for="success-outlined">All Products</label> -->

          <input type="checkbox" v-model="affectedProductFilter" value="AA" class="btn-check" id="PCB Connectors" >
          <label class="btn btn-outline-success" for="PCB Connectors">AA: PCB Connectors (PCC)</label>

          <input type="checkbox" v-model="affectedProductFilter" value="AB" class="btn-check" id="Field Device Connectors">
          <label class="btn btn-outline-success" for="Field Device Connectors">AB: Field Device Connectors (FDC)</label>

          <input type="checkbox" v-model="affectedProductFilter" value="BE" class="btn-check" id="Industrial Cabinet Connectivity">
          <label class="btn btn-outline-success" for="Industrial Cabinet Connectivity" > BE: Industrial Cabinet Connectivity (ICC)</label>

          <input type="checkbox" v-model="affectedProductFilter" value="BG" class="btn-check" id="Marking and Installation">
          <label class="btn btn-outline-success" for="Marking and Installation"> BG: Marking and Installation (MI)</label>

          <input type="checkbox" v-model="affectedProductFilter" value="CK" class="btn-check" id="Interface Components">
          <label class="btn btn-outline-success" for="Interface Components">CK: Interface Components (IF)</label>

          <input type="checkbox" v-model="affectedProductFilter" value="CL" class="btn-check" id="Trabtech">
          <label class="btn btn-outline-success" for="Trabtech"> CL: Trabtech (TT)</label>

          <input type="checkbox" v-model="affectedProductFilter" value="CM" class="btn-check" id="Power Supplies">
          <label class="btn btn-outline-success" for="Power Supplies"> CM: Power Supplies (PS)</label>

        </div>


                  <div class="countrybox">
                    <select class="countryfilter" v-model="affectedCountryFilter">
                        <option value="">All Countries</option>
                        <option value="Singapore">Singapore</option>
                        <option value="Indonesia">Indonesia</option>
                        <option value="Malaysia">Malaysia</option>
                        <option value="Philippines">Philippines</option>
                        <option value="Vietnam">Vietnam</option>
                    </select> 
                  </div>

        </div>

      </div>

<!-- <a class="btn btn-primary" data-bs-toggle="collapse" href="#collapseExample" role="button" aria-expanded="false" aria-controls="collapseExample">
 
   Filters
  </a>
  


<div class="collapse" id="collapseExample" >

  <div class="countrybox">
                <select class="countryfilter" v-model="affectedCountryFilter">
                    <option value="">All Countries</option>
                    <option value="Singapore">Singapore</option>
                    <option value="Indonesia">Indonesia</option>
                    <option value="Malaysia">Malaysia</option>
                    <option value="Philippines">Philippines</option>
                    <option value="Vietnam">Vietnam</option>
                  </select>
            </div>

           
  
 
  <label class="btn btn-light"> <input type="radio"  class="btn-check" v-model="affectedProductFilter" value="">All Products</label>
<label  class="btn btn-light"><input type="radio" class="btn-check"  v-model="affectedProductFilter" value="AA">AA: PCB Connectors (PCC) </label>
<label class="btn btn-light"><input type="radio" class="btn-check" v-model="affectedProductFilter" value="AB">AB: Field Device Connectors (FDC)</label>
<label class="btn btn-light"><input type="radio" class="btn-check" v-model="affectedProductFilter" value="BE">BE: Industrial Cabinet Connectivity (ICC)</label>
<label class="btn btn-light" ><input type="radio" class="btn-check" v-model="affectedProductFilter" value="BG">BG: Marking and Installation (MI)</label>
<label class="btn btn-light"><input type="radio" class="btn-check" v-model="affectedProductFilter" value="CK">CK: Interface Components (IF)</label>
<label class="btn btn-light"><input type="radio" class="btn-check" v-model="affectedProductFilter" value="CL">CL: Trabtech (TT)</label>
<label class="btn btn-light"><input type="radio" class="btn-check" v-model="affectedProductFilter" value="CM">CM: Power Supplies (PS)</label>

</div> -->

<!-- <select class="productfilter" v-model="affectedProductFilter">
      <option value="">All Products</option>
      <option value="AA">AA: PCB Connectors (PCC)</option>
      <option value="AB">AB: Field Device Connectors (FDC) </option>
      <option value="BE">BE: Industrial Cabinet Connectivity (ICC)</option>
      <option value="BG">BG: Marking and Installation (MI)</option>
      <option value="CK">CK: Interface Componenets (IF)</option>
      <option value="CL">CL: Trabtech (TT)</option>
      <option value="CM">CM: Power Supplies (PS)</option>
    </select> -->


</div>
<!-- end of product code box -->
</div>  
 

  <div class="tablewrap">

    <div class="pagination">
    <button @click="goToFirstPage" :disabled="currentPage === 1" class="bi bi-chevron-double-left"></button>
    <button @click="prevPage" :disabled="currentPage === 1" class="bi bi-chevron-left"></button>
    <span> 
      <a style="font-weight: bold; color:#10A0A7">{{ currentPage }}</a> /
      <a style="font-weight: lighter;" >{{ totalPages }}</a>
    </span>
    <button @click="nextPage" :disabled="currentPage === totalPages" class="bi bi-chevron-right"></button>
    <button @click="goToLastPage" :disabled="currentPage === totalPages" class="bi bi-chevron-double-right"></button>
  </div>

    <table>
      <tr>
        <th style="width:5%;">Product Code</th>
        <th>Broadcast Date <button @click="sortTable('broadcast_date')" class="icon-red bi bi-arrows-vertical"></button></th>
        <th>PCN Series No.</th>
        <th>Article Category</th>
        <th>Change Category</th>
        <th>Description</th>
        <th>Affected Country</th>
        <th>Effective Date (EOP) <button @click="sortTable('effective_date')"  class="bi bi-arrows-vertical"></button></th>
        <th>Affected Article No.</th>
        <th>Download Revision</th>
      </tr>

      <tr v-for="bh in paginatedData" :key="bh.id">
        <td >{{ bh.product_code }}</td>
        <td>{{ bh.broadcast_date }}</td>
        <td>{{ bh.series_number }}</td>
        <td>{{ bh.article_cat }}</td>
        <td>{{ bh.change_cat }}</td>
        <td style="max-width:400px;">{{ bh.description }}</td>
        <td>{{ bh.affected_countries }}</td>
        <td>{{ bh.effective_date }}</td>
        <td>{{ bh.affected_article_no }}</td>
        <td style="text-align: center;">
          <a :href="bh.revision" target="_blank" rel="noopener noreferrer" 
          style="text-decoration: none;" class="bi bi-download"></a>
        </td>
      </tr>
    </table>
  </div>
  <!--  end of Table wrap div -->
    <button v-if="backToTopVisible" @click="scrollToTop" id="myBtn" class="bi bi-chevron-double-up" tag="scroll to top"></button>
  </div>

</template>

<style scoped>
.banner{
    background-image: linear-gradient(to right, #60C96E, #10A0A7);
    color: white;
    padding: 2%;
   
}

.contents{
    width: 60%;
    margin: auto;
    text-align: center;
}

.subhead{
  width:90%;
  margin: auto;
  padding-top: 2%;

}

.subhead p{
  font-size: small;
}

.subhead h4{
 font-weight: bold;
 font-size: small;
}

/* .btn-check:active{
  color:red;
} */


.pcntable{
  padding-top: 20px;
  width:90%;
  margin: auto;
  padding-bottom: 40px;
  /* background-color: yellow; */
}



.grid{
  margin: auto;
  /* display: grid;
  grid-template-columns:50% 50%; */
  padding-bottom: 10px;
  max-width:100%;
  /* background-color: green; */
}

.clear-filters-button{
  width:200px;
}

.search{
  float: right;
  border-radius: 8px;
  width: 50%;
  height: 40px;
  border: 1px solid grey;

}

/* .filtericons{
  background-color:yellow ;
  height: 50px;
} */

.bi-filter{
  font-size:xx-large;
  color:black; 
}

.bi-filter:hover{
  -webkit-text-stroke: 1px ;
  transition: 0.3s ease-out;
}


.bi-filter-circle-fill{
  font-size:xx-large;
  color:#10A0A7; 
  
}

.clear-filters-button{
  border:1.2px solid #dc3545;
  /* padding: 2px; */
  margin-left: 25px;
height: 28px;
  width:10%;
  display: inline-block;
  border-radius: 6px;
  color: #dc3545;
  top: 50%;
  transform: translate(0, -16%);

}

.clear-filters-button:hover{
  background-color: #dc3545;
  color: white;
 
  transition: 0.4s ease-out;
}
/* 
.mainfilterbox{
  display: block;
  grid-template-columns: 50% 50%;
} */

.btn-outline-success{
margin:2px;
}

.btn-outline-success:hover{
  background-color: rgb(228, 227, 227);
  /* color: white; */
  transition: 0.4s ease-out;
  border: 0.5px solid lightgray;
}

.countryfilter{
  border-radius: 8px;
  height: 40px;
  border: 1px solid grey;
  font-size: smaller;
  width: 30%;

}

.countrybox{
  padding-top: 1%;
}

/* .productbox{
  display: block;
  width:100%;
} */

/* .btn-outline-success{
  padding: 2px;
} */

input[type="radio"]{
  margin: 0 10px 0 10px;
}

.productdropdown{
  /* width: 70%; */
  /* height: 40px; */
  border: 1px solid grey;
  border-radius: 8px;
  padding:1%;

}

.productdropdown label{
  display: inline block;
  text-align: left;
  font-size: smaller;
}



.tablewrap{
  max-width: 100%;
  /* background-color: red; */
}

table {
  border-collapse: collapse;
  width: 100%;
  margin: auto;
  table-layout: fixed;
  font-size: small;
  background-color: #D0EEE5;
  overflow: hidden;
  
}

.bi-download{
 font-size: x-large;
}

.bi-download:hover{
  color: red;
  -webkit-text-stroke: 1px ;
  transition: 0.3s ease-out;
}



th{
  position: -webkit-sticky;
  position: sticky;
  top: 0;
  z-index: 2;
  background-color: rgb(0 0 0);
  color: white;
  max-width: 100%;
  /* overflow:inherit; */
}

.bi-arrows-vertical{
  font-size: large;
  color:white;
 
}

.bi-arrows-vertical:hover{
  -webkit-text-stroke: 1px ;
  color:#00ABB3;
}



td{
  max-width: 100px;
  overflow:auto;
  white-space:wrap;
}

th, td {
  padding: 8px;
  width:10px;
  text-align: left;
  border-bottom: 1px solid white;
}


tr:nth-child(even) {
  background-color: #f2f2f2;}


button{
  border: none;
  width: 20px;
  background-color: transparent;
  margin: auto;
}

#myBtn {
  

  position: fixed; /* Fixed/sticky position */
  bottom: 60px; /* Place the button at the bottom of the page */
  width: 50px;
  height: 50px;
  border: none; /* Remove borders */
  outline: none; /* Remove outline */
  background-color:#00ABB3; /* Set a background color */
  color: black; /* Text color */
  cursor: pointer; /* Add a mouse pointer on hover */
  font-size:x-large;
  border-radius: 50%; /* Rounded corners */
  right: 40px; /* Place the button 30px from the right */
 
}

#myBtn:hover {
  background-color: #60C96E; /* Add a dark-grey background on hover */
  
  -webkit-text-stroke: 1px ;
  transition: 0.3s ease-out;
}

.pagination{
  width:30%;
  background-color:lightgray;
  border-radius: 10px;
  opacity: 0.;
  text-align: center;
  margin: 0 auto;
  position: fixed; /* Fixed/sticky position */
  bottom: 60px; /* Place the button at the bottom of the page */
  right:25%;
  left:25%;
font-size: large;
-webkit-text-stroke: 0.5px ;

}

/* .pagination button{
color: white;
} */

.pagination button:hover{
  color:#10A0A7;
  -webkit-text-stroke: 1.2px ;
  transition: 0.3s ease-out;
}


@media screen and (max-width:480px){
  .banner{
    font-size:xx-small;
  }

  .banner h1{
    font-size: large;
  }

  .contents{
    width: 80%;
    margin: auto;
    padding: 20px;
    text-align: center;
}

.bi-download{
 font-size: xx-small;
}

.bi-arrows-vertical{
  font-size: xx-small;
 
}

.tablewrap{
  overflow: auto;
 
}

.table{
  width:100%;
  border-collapse: collapse;
  border-spacing: 0;
}



th, td{
  font-size: 5px;
}


/* Hide table columns for product code, article change */
td:nth-child(1) {
    display: none;
  }

th:nth-child(1) {
    display: none;
  }

  td:nth-child(4) {
    display: none;
  }

th:nth-child(4) {
    display: none;
  }

  td:nth-child(5) {
    display: none;
  }

th:nth-child(5) {
    display: none;
  }
/* End of Hide table columns for product code, article change */

#myBtn {
  

 
  bottom: 70px; /* Place the button at the bottom of the page */
  width: 40px;
  height: 40px;
  font-size:small;
  right: 40px; /* Place the button 30px from the right */
 
}
.pagination{
  width:55%;
  font-size: smaller;
 

}

}
</style>
