
<template>
  <div>
    <h1>Data from Node.js Backend</h1>
    <ul>
      <li v-for="item in items" :key="item.id">{{ item.username }}</li>
    </ul>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      items: []
    };
  },
  async mounted() {
    try {
      const response = await axios.get('http://localhost:4000/api/login');
      this.items = response.data;
      console.log()
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
};
</script>
  