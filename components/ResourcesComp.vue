<script setup>

defineProps([
    'resources'
])


const user = useSupabaseUser()
const cart = useCart()
const alreadyInCart = (cartState, resourcesToCheck) => {
    return cartState.some((resourcesInCart) =>{
        return resourcesInCart.id === resourcesToCheck.id
    })
}

const addToCart = (resources) => {
    cart.value.push(resources)

}
</script>

<template>
    
<div :id="`resourcescomp${resources.id}`" class="card" style="width: 18rem;">

<NuxtLink :to="`resources-${resources.id}`">
  <img class="card-img-top" :src="`${resources.id}`" alt="Card image cap">
  </NuxtLink>

  <div class="card-body">
    <NuxtLink :to="`resources-${resources.id}`">
    <h5 class="card-title">{{ resources.title }}</h5>
</NuxtLink>

<NuxtLink :to="`resources-${resources.id}`">
    <p class="card-text">{{ resources.description }}</p>
</NuxtLink>

    <a href="#" class="btn btn-primary">Download Now</a>
    <button @click="addToCart(resources)">
        Add to Cart
        <span v-if="alreadyInCart(cart, resources)">Item Added</span>
    </button>
  </div>
</div>
</template>
