<script setup lang="ts">
import type { CreateShorterRequest } from '@/application/dto/ShorterRequest';
import { useShortStore } from '@/stores/shortStore';
import { onMounted, ref } from 'vue';


const shortStore = useShortStore()
const getFullUrl = (shortUrl: string) => {
  if (shortUrl.startsWith('http://') || shortUrl.startsWith('https://')) {
    return shortUrl
  }
  return `http://${shortUrl}`
}
const formData = ref<CreateShorterRequest>({
  name: '',
  link: ''
})
const handleCreateShortLink = async (event: Event) => {
  event.preventDefault()
  try {
    await shortStore.createShortLink(formData.value)
    
    // Reset form after successful creation
    formData.value = {
      name: '',
      link: ''
    }
    
    // Refresh the list
    await shortStore.getAllShortLinks()
  } catch (error) {
    console.error('Error creating short link:', error)
  }
}

onMounted(() => {
  shortStore.getAllShortLinks()
})
</script>

<template>
  <main>
    <form @submit="handleCreateShortLink" class="form-short">
      <input v-model="formData.link" placeholder="Input long your long url" class="input-link" type="text">
      <div class="form-link">
        <input v-model="formData.name" placeholder="Input name" class="input-link" type="text">
        <button type="submit" class="btn btn-short">Short Link</button>
      </div>
    </form>
    <h2 class="list-title">Short Links</h2>
    <section class="short-links-list">
      <ul>
        <li v-for="link in shortStore.shorts" :key="link.id" class="short-link-item">
          <div>
            <span class="name-url">{{ link.name }}</span>
            <span class="original-url">{{ link.originalUrl }}</span>
            <span class="short-url">
              <a :href="getFullUrl(link.shortUrl)" target="_blank">{{ link.shortUrl }}</a>
            </span>
          </div>
        </li>
      </ul>
    </section>
  </main>
</template>
