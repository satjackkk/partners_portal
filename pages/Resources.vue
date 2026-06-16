<script setup>
import { ref, onMounted } from 'vue';
// import { createClient } from '@supabase/supabase-js';
import { supabasecredential } from "../src/supabase";

// Initialize the Supabase client
// const supabase = createClient('https://zearxdiqipwmmlipihxb.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InplYXJ4ZGlxaXB3bW1saXBpaHhiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjQxNjM4NjAsImV4cCI6MjAzOTczOTg2MH0.c9SQcyR8QW50egjD6pP-ajzLuQACfnjA2Q26XUyhmiQ');

// Reactive variables
const resources = ref([]);
const cart = ref([]); // Shopping cart state
const name = ref('');
const email = ref('');
const remarks = ref('');
const title = ref('');
const description = ref('');
const image = ref('');
const category = ref('');
const isEditing = ref(false);
const currentResourceId = ref(null);
const affectedCatFilter = ref([]); // To store selected categories
// Reactive variable to store the IDs of clicked resources
const clickedResources = ref([]);
const searchTerm = ref('');
const marketingContentRef = ref(null); // Reference for the resources grid


// Fetch resources data from the Supabase database
async function getResources() {
  const { data, error } = await supabasecredential
    .from('Resources')
    .select();

  if (error) {
    console.error('Error fetching resources:', error);
  } else {
    resources.value = data;
  }
}



// Function to add resource to the cart and change button color
function addToCart(resource) {
  // Check if the resource is already in the cart
  const exists = cart.value.find(item => item.id === resource.id);

  // If it doesn't exist in the cart, add it and mark the button as clicked
  if (!exists) {
    cart.value.push(resource);
    // Mark the resource as clicked (for button color change)
    if (!clickedResources.value.includes(resource.id)) {
      clickedResources.value.push(resource.id);
    }
  }
}

// Function to remove resource from the cart and reset button color
function removeFromCart(resourceId) {
  // Remove the resource from the cart
  cart.value = cart.value.filter(item => item.id !== resourceId);
  
  // Remove the resource from clickedResources to reset button color
  clickedResources.value = clickedResources.value.filter(id => id !== resourceId);
}
// Function to handle the enquiry form submission
function submitEnquiry() {
  if (cart.value.length === 0) {
    alert("Your cart is empty. Please add resources before submitting.");
    return;
  }
  
  if (!name.value || !email.value) {
    alert("Please provide your name and email.");
    return;
  }

  const enquiryDetails = {
    name: name.value,
    email: email.value,
    remarks: remarks.value,
    resources: cart.value.map(resource => ({
      title: resource.title,
      description: resource.description,
      category: resource.category,
      image: resource.image,
    })),
  };

  console.log('Enquiry submitted:', enquiryDetails);
  
  // Here you can send the enquiry details to your backend or handle it as needed
  
  // Clear the form and cart after submission
  name.value = '';
  email.value = '';
  remarks.value = '';
  cart.value = [];
  clickedResources.value =[];
  alert("Enquiry submitted successfully!");
}

// Function to handle form submission for adding/updating resources
async function submitResource() {
  const resourceData = {
    title: title.value,
    description: description.value,
    image: image.value,
    category: category.value,
  };

  let response;

  if (isEditing.value && currentResourceId.value) {
    // Update existing resource
    response = await supabase
      .from('Resources')
      .update(resourceData)
      .eq('id', currentResourceId.value);
  } else {
    // Add new resource
    response = await supabase
      .from('Resources')
      .insert([resourceData]);
  }

  const { data, error } = response;

  if (error) {
    console.error('Error saving resource:', error);
  } else {
    // Clear the form
    title.value = '';
    description.value = '';
    image.value = '';
    category.value = '';
    isEditing.value = false;
    currentResourceId.value = null;

    // Re-fetch resources
    getResources();
  }
}

// Function to edit a resource (populate the form with existing data)
function editResource(resource) {
  title.value = resource.title;
  description.value = resource.description;
  image.value = resource.image;
  category.value = resource.category;
  isEditing.value = true;
  currentResourceId.value = resource.id;
}

// Computed property to filter resources based on category and search term
const filteredResources = computed(() => {
  // Apply category filter
  let filtered = resources.value.filter(resource => {
    return affectedCatFilter.value.length === 0 || affectedCatFilter.value.includes(resource.category.toLowerCase());
  });

  // Apply search term filter
  if (searchTerm.value) {
    filtered = filtered.filter(resource => {
      return resource.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
             resource.description.toLowerCase().includes(searchTerm.value.toLowerCase());
    });
  }

  return filtered;
});

// const filtersActive = computed(() => {
//   affectedCatFilter.value.length > 0;
// });

function clearFilters() {  
  affectedCatFilter.value = [];
}

// function toggleFilterActive() {
//   isFilterActive.value = !isFilterActive.value;
// }

// Function to scroll to the resources section
function scrollToResources() {
  if (marketingContentRef.value) {
    marketingContentRef.value.scrollIntoView({ behavior: 'smooth' });
  }
}

// Fetch the data when the component is mounted
onMounted(() => {
  getResources();
});
</script>


<template>
    <div class="banner">
      <div class="contents">
        <h1>Marketing Resources</h1>
        <p>View the latest assets and download them for use</p>
      </div>
    </div>

    <div class="subhead">
      
      </div>
  
   



      <!-- resource contenct div -->
    <div class="resourcecontent" ref="marketingContentRef" >

    <div class="mainfilterbox">

      <div class="input-group mb-3">
                  <div class="input-group-prepend">
                      <span class="input-group-text"><i class="bi bi-search"></i></span>
                  </div>
                    <input type="text" class="form-control" v-model="searchTerm" placeholder="Search..." >
             </div>
    <div class="categorybox">
      <!-- Category Filter Checkboxes -->

      <h6 style="display: inline-block; font-weight:500; padding-right: 6px;"> Categories: </h6>
      <input type="checkbox" v-model="affectedCatFilter" value="socialmedia" class="btn-check" id="socialmedia">
      <label class="btn btn-outline-success" id="filter1" for="socialmedia">Social Media</label>

      <input type="checkbox" v-model="affectedCatFilter" value="brochure" class="btn-check" id="brochure">
      <label class="btn btn-outline-success" id="filter1" for="brochure">Brochure</label>

      <input type="checkbox" v-model="affectedCatFilter" value="product" class="btn-check" id="product">
      <label class="btn btn-outline-success"id="filter1" for="product">Product</label>
    </div>

      <div v-if="affectedCatFilter.length > 0" class="clear-filter">
        <button @click="clearFilters" class="clear-filters-button bi bi-x-lg"> Clear Filter</button>
      </div>
   
  </div>

    <!-- Resources Grid -->
    <div class="card-deck" id="marketingcontent" >
    <div v-if="filteredResources.length > 0" v-for="resource in filteredResources" :key="resource.id" class="card" style="width: 18rem;" >
      <!-- Bind the image URL to the src attribute -->
      <a :href="resource.download_link" target="_blank" 
      style="text-decoration: none;">
      <img :src="resource.image" class="card-img-top" :alt="resource.title">
      </a>

      
      <div class="card-body">
        <a :href="resource.download_link" target="_blank" 
          style="text-decoration: none;">
        <h5 class="card-title" style="color: black;">{{ resource.title }}</h5>
        <p class="card-text" style="color: black;">{{ resource.description }}</p>
      </a>

        <a :href="resource.download_link" target="_blank" 
          style="text-decoration: none;">
          <button class="bi bi-download fa-100x"> Download</button>
          </a>
          
        <div class="cardbuttons">
          <!-- Change button color when clicked -->
          <button 
            @click="addToCart(resource)" 
            class="btn" 
            id="addenquirybtn"
            :style="clickedResources.includes(resource.id) ? ' color:green;' : 'color: white;'"
          >
            <!-- Use Bootstrap icons instead of text -->
            <h2 v-if="clickedResources.includes(resource.id)" class="bi bi-check-circle-fill"></h2>
            <button style="
            margin: 0; 
            margin-left: -18px;
            background-color:  #10A0A7; 
            font-weight: 500;
            padding: 8px; 
            border-radius: 4px;
            border: none;
            color:white;
            cursor: pointer;" v-else class="bi bi-plus-circle"> Add to Enquiry</button>
            </button> 
         
        </div>
      </div>
    </div>
    <div v-else>
      <p>No resources found.</p>
    </div>
  </div>

  </div>
  <!-- End of resource contenct div -->

 

   <!-- Combined Shopping Cart and Enquiry Form -->
    <div class="banner2">
 <div class="shopping-cart mt-8">

  <div class="subhead">
        <h2>
          Send Us An Enquiry!
        </h2>

        <p>Select and add any marketing materials for us to reference from and we will get back to you!</p>
      </div>

 
      <form @submit.prevent="submitEnquiry">
        <div>
          <label for="name">Customer Name:</label>
          <input type="text" id="name" v-model="name" required />
        </div>
  
        <div>
          <label for="email">Email:</label>
          <input type="email" id="email" v-model="email" required />
        </div>
        <div>
          <label for="remarks">Request Remarks:</label>
          <textarea id="remarks" v-model="remarks"></textarea>
        </div>
        <h6 style="text-align:left; display: inline-block;">Added Reference Material For Enquiry: </h6> 
        <a id="scroll" @click="scrollToResources"
        class="bi bi-plus-circle"> ADD ITEMS</a>
        <ul class="selecteditem">
          <li v-for="item in cart" :key="item.id">
            <span style="padding: 10px;"> 
              <h5>{{ item.title }} - {{ item.description }}</h5>
              <a>category: {{ item.category }}</a>
            </span>
            <button @click="removeFromCart(item.id)" class="btn btn bi bi-x-circle" ></button>
          </li>
        </ul>
  
        <button type="submit" class="btn btn-success" id="submitbtnenquiry">Submit</button>
      </form>
    </div>

  </div>
  
   
     <!-- Resource Form -->
     <!-- <form @submit.prevent="submitResource" class="resource-form">
      <h4>Add Marketing Material</h4>
      <div>
        <label for="title">Title:</label>
        <input type="text" id="title" v-model="title" required />
      </div>
  
      <div>
        <label for="description">Description:</label>
        <textarea id="description" v-model="description" required></textarea>
      </div>
  
      <div>
        <label for="image">Image URL:</label>
        <input type="text" id="image" v-model="image" required />
      </div>
  
      <div>
        <label for="category">Category:</label>
        <input type="text" id="category" v-model="category" required />
      </div>
  
      <button type="submit">{{ isEditing ? 'Update' : 'Add' }}</button>
    </form> -->

  </template>
  
  

  
  <style>
  .banner {
   background-image: linear-gradient(to right, #60C96E, #10A0A7);
    color: white;
    padding: 2%;
  }

  .banner2{
    /* background-color:#042535; */
    
    background-image: linear-gradient(to right, #074360, #375e57);
    color: white;
    padding: 2%;
  }
  
  
  .contents {
    width: 60%;
    margin: auto;
    text-align: center;
  }
  
  .grid {
    display: grid;
    gap: 1rem;
  }

  .subhead{
  width:100%;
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


  .resourcecontent{
    max-width: 90%;
    margin: auto;
  }

  .btn-outline-success{
margin:2px;
border-radius: 18px;
}

#filter1:hover{
  background-color: rgb(228, 227, 227);
  /* color: white; */
  transition: 0.4s ease-out;
  border: 0.5px solid lightgray;
}

  .clear-filters-button{
  border:1.2px solid #dc3545;
  /* padding: 2px; */
  /* margin-left: 25px; */
height: 28px;
  width:10%;
  display: inline-block;
  border-radius: 6px;
  color: #dc3545;
  top: 50%;
  transform: translate(0, -16%);
  background-color: white;

}
.categorybox{
  padding-bottom: 10px;
}

.clear-filters-button:hover{
  background-color: #dc3545;
  color: white;
 
  transition: 0.4s ease-out;
}

  .card-deck {
  display: flex;
  flex-wrap: wrap;
  gap: 16px; /* space between cards */
  justify-content:baseline; /* align cards to fill the row */
  margin: auto;
}

.card {
  flex: 1 1 calc(20% - 16px); /* responsive card size */
  max-width: calc(20% - 16px); /* ensure max-width matches flex-basis */
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.card img {
  height: fit-content;
  object-fit: cover;
}
  
  .card-body {
    padding: 1rem;
  }

  .cardbuttons a,button{
    margin: 6px;
  }

  /* .cardbuttons a{
    color: grey;
    font-size: 26px;
    margin: auto;
    padding-top: 8px;
   display: block;

  }

  .cardbuttons a:hover{
    cursor: pointer;
  } */

  button.bi.bi-download.fa-100x{
    display: block;
    background-color: #60C96E;
    border: none;
    padding: 8px;
    border-radius: 4px;
    font-size: 16px;
    color: white;
    font-weight: 500;
    margin-left: 0px;
    width:50%;
  }

  .shopping-cart {
    margin-top: 2rem;
    max-width: 50%;
    margin: 0 auto;
 
  }

  .shopping-cart ul {
    list-style-type: none;
    padding: 0;
  }
  
  .shopping-cart li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0;
    border-bottom: 1px solid #ddd;
  }

   
  .shopping-cart div {
    margin-bottom: 1rem;
  }
  
  .shopping-cart label {
    display: block;
    margin-bottom: 0.5rem;
    text-align:left;
  }

  .shopping-cart input,
  .shopping-cart textarea {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
  }

  #scroll{
    display:inline-block; 
    margin-bottom: 10px; 
    margin-left: 5px; 
    text-decoration: none; 
    background-color: orange; 
    font-weight: 500;
    /* background-color: none ;
    border: 3px solid green; */
    padding: 8px; 
    border-radius: 4px;
    color:white;
    cursor: pointer;

  }

  #scroll:hover{
    background-color: rgb(84, 165, 68);
  }

  .selecteditem{
    background-color: rgba(8, 8, 8, 0.5);
    border-radius: 4px;
   
  }

  .bi-x-circle{
    font-size: xx-large; 
    color: red;
    
  }

  .bi-x-circle:hover::before{
    content: "\F622"; 
    color: red;
  }



  #submitbtnenquiry{
    padding: 0.5rem 1rem;
    background-color: #60C96E;
    color: white;
    border: none;
    border-radius: 4px;
    /* border:3px solid white; */
    cursor: pointer;
    width:100%;
  
    
  }

  #submitbtnenquiry:hover{
    background-color: #10A0A7
  }

  
  .resource-form {
    margin-bottom: 2rem;
    max-width: 50%;
    
  }
  
  .resource-form div {
    margin-bottom: 1rem;
  }
  
  .resource-form label {
    display: block;
    margin-bottom: 0.5rem;
  }
  
  .resource-form input,
  .resource-form textarea {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
  }
  
  .resource-form button {
    padding: 0.5rem 1rem;
    background-color:#60C96E;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  
  .resource-form button:hover {
    background-color: #60C96E;
  }
  </style>
  
