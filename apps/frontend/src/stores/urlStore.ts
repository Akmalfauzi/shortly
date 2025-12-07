import { ref } from "vue"
import { toast } from "vue-sonner"

import { api } from "../lib/axios";
import { defineStore } from "pinia";
import type { ApiResponse, ShortenUrlRequest, ShortenUrlResponse } from "../domain/schema";

export const useUrlStore = defineStore('url', () => {
  const shortUrl = ref<string>('');
  const loading = ref<boolean>(false);

  // Use case: Shorten URL
  async function shorten(originalUrl: string) {
    loading.value = true;
    try {
      const payload: ShortenUrlRequest = { url: originalUrl };
      const response = await api.post<ApiResponse<ShortenUrlResponse>>('/urls', payload);
      if (response.data && response.data.success && response.data.data) {
        shortUrl.value = response.data.data.fullShortUrl;
        toast.success('URL shortened successfully! 🎉');
      } else {
        shortUrl.value = '';
        toast.error(response.data?.message || '❌ Failed to shorten URL');
      }
    } catch (error: any) {
      shortUrl.value = '';
      const errorMessage = error.response?.data?.message || '❌ Failed to shorten URL';
      toast.error(errorMessage);
      console.error('Shorten error:', error);
    } finally {
      loading.value = false;
    }
  }

  return {
    shortUrl,
    loading,
    shorten
  };
});