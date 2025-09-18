<script setup>
import { ref, onMounted, computed } from "vue";
import { useApi } from "@/composables/useApi";
import { postAPI } from "@/services/api";

const { data, loading, error, execute } = useApi();
const currentPage = ref(1);
const itemsPerPage = ref(5);

const fetchPosts = () => {
  execute(postAPI.getPosts);
};

const paginatedPosts = computed(() => {
  if (!data.value) return [];
  const start = (currentPage.value - 1) * itemsPerPage.value;
  return data.value.slice(start, start + itemsPerPage.value);
});

const totalPages = computed(() => {
  return data.value ? Math.ceil(data.value.length / itemsPerPage.value) : 0;
});

onMounted(() => {
  fetchPosts();
});
</script>

<template>
  <div>
    <h2>Посты</h2>

    <div v-if="loading">Загрузка постов...</div>
    <div v-else-if="error">Ошибка: {{ error.message }}</div>

    <div v-else>
      <div v-for="post in paginatedPosts" :key="post.id" class="post">
        <h3>{{ post.title }}</h3>
        <p>{{ post.body }}</p>
      </div>

      <div v-if="totalPages > 1" class="pagination">
        <button
          @click="currentPage--"
          :disabled="currentPage === 1"
          class="pagination-btn"
        >
          Назад
        </button>

        <span>Страница {{ currentPage }} из {{ totalPages }}</span>

        <button
          @click="currentPage++"
          :disabled="currentPage === totalPages"
          class="pagination-btn"
        >
          Вперед
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 20px;
  padding: 20px;
}

.pagination-btn {
  padding: 8px 16px;
  border: 1px solid #3498db;
  background: white;
  color: #3498db;
  border-radius: 4px;
  cursor: pointer;
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
