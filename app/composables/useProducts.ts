import type { Product, ProductsResponse } from '~/types'

const API_BASE = 'https://test-task-api.tapir.ws'

export const useProducts = () => {
  const products = ref<Product[]>([])
  const currentPage = ref(1)
  const totalPages = ref(1)
  const hasNextPage = computed(() => currentPage.value < totalPages.value)
  const isLoading = ref(false)
  const hasError = ref(false)

  const setInitialData = (data: ProductsResponse) => {
    products.value = data.products
    currentPage.value = data.currentPage
    totalPages.value = data.totalPages
  }

  const loadMore = async () => {
    if (isLoading.value) return
    isLoading.value = true
    hasError.value = false

    try {
      const nextPage = currentPage.value + 1
      const data = await $fetch<ProductsResponse>(`${API_BASE}/products`, {
        params: { page: nextPage },
      })
      products.value = [...products.value, ...data.products]
      currentPage.value = data.currentPage
      totalPages.value = data.totalPages
    } catch {
      hasError.value = true
    } finally {
      isLoading.value = false
    }
  }

  const retry = () => loadMore()

  return {
    products,
    currentPage,
    totalPages,
    hasNextPage,
    isLoading,
    hasError,
    setInitialData,
    loadMore,
    retry,
  }
}