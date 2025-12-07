<script setup lang="ts">
// Vue
import { ref } from 'vue'

// Pinia Store
import { useUrlStore } from '@/stores/urlStore'

// UI Components
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Toaster } from '@/components/ui/sonner'
import 'vue-sonner/style.css'
import { toast } from 'vue-sonner'

const urlInput = ref('')
const store = useUrlStore()

const handleSubmit = () => {

  const trimmedUrl = urlInput.value.trim()

  if (!trimmedUrl) {
    toast.error('Please enter a URL')
    return
  }

  try {
    new URL(trimmedUrl)
  } catch {
    toast.error('Please enter a valid URL')
    return
  }

  store.shorten(trimmedUrl)
}
</script>

<template>

  <Toaster 
    position="top-right" 
    :richColors="true"
  />

  <div class="min-h-screen bg-slate-50 flex items-center justify-center p-4">
    <Card class="w-full max-w-md shadow-lg">
      <CardHeader>
        <CardTitle class="text-2xl font-bold text-center text-slate-800">
          Shortly - URL Shortener
        </CardTitle>
      </CardHeader>
      
      <CardContent class="space-y-4">
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-slate-600">Enter Long URL</label>
          <Input
            v-model="urlInput"
            placeholder="https://example.com/very-long-url..."
            @keypress.enter="handleSubmit"
          />
        </div>

        <div v-if="store.shortUrl" class="p-4 bg-green-50 border border-green-200 rounded-md mt-4">
          <p class="text-sm text-green-800 mb-1">Success! Your short link:</p>
          <a :href="store.shortUrl" target="_blank" class="text-blue-600 font-bold hover:underline break-all">
            {{ store.shortUrl }}
          </a>
        </div>
      </CardContent>

      <CardFooter>
        <Button 
          class="w-full" 
          @click="handleSubmit" 
          :disabled="store.loading"
        >
          {{ store.loading ? 'Shortening...' : 'Shorten Now' }}
        </Button>
      </CardFooter>
    </Card>

  </div>
</template>