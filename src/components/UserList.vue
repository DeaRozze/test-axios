<script setup>
import { ref, onMounted } from "vue";
import { userAPI } from "@/services/api";

const users = ref([]);
const loading = ref(false);
const error = ref(null);

const fetchUsers = async () => {
  loading.value = true;
  error.value = null;

  try {
    const response = await userAPI.getUsers();
    users.value = response.data;
  } catch (err) {
    error.value = err.message || "Произошла ошибка";
    console.error("Ошибка при загрузке пользователей:", err);
  } finally {
    loading.value = false;
  }
};

const addUser = (newUser) => {
  const tempId = Date.now();
  users.value.unshift({ ...newUser, id: tempId });
};

const deleteUser = async (userId) => {
  if (!confirm("Вы уверены, что хотите удалить пользователя?")) return;

  try {
    await userAPI.deleteUser(userId);
    users.value = users.value.filter((user) => user.id !== userId);
  } catch (err) {
    console.error("Ошибка при удалении пользователя:", err);
    alert("Не удалось удалить пользователя");
  }
};

defineExpose({
  fetchUsers,
  addUser,
});

onMounted(() => {
  fetchUsers();
});
</script>

<template>
  <div>
    <h2>Список пользователей</h2>

    <div v-if="loading" class="loading">Загрузка...</div>

    <div v-else-if="error" class="error">
      Ошибка: {{ error }}
      <button @click="fetchUsers">Повторить</button>
    </div>

    <div v-else-if="users.length === 0" class="empty">
      Пользователи не найдены
    </div>

    <div v-else>
      <div v-for="user in users" :key="user.id" class="user-card">
        <h3>{{ user.name }}</h3>
        <p>Email: {{ user.email }}</p>
        <p>Телефон: {{ user.phone }}</p>
        <p>ID: {{ user.id }}</p>
        <button @click="deleteUser(user.id)" class="delete-btn">Удалить</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.loading {
  color: #666;
  font-style: italic;
  padding: 20px;
  text-align: center;
}

.error {
  color: #d32f2f;
  padding: 15px;
  background-color: #ffebee;
  border-radius: 8px;
  margin: 10px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.error button {
  padding: 5px 10px;
  background-color: #d32f2f;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.empty {
  text-align: center;
  padding: 40px;
  color: #666;
  font-style: italic;
}

.user-card {
  border: 1px solid #e0e0e0;
  padding: 20px;
  margin: 15px 0;
  border-radius: 12px;
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.user-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.user-card h3 {
  margin: 0 0 12px 0;
  color: #2c3e50;
  font-size: 1.2em;
}

.user-card p {
  margin: 6px 0;
  color: #546e7a;
}

.user-card .delete-btn {
  margin-top: 12px;
  padding: 8px 16px;
  background-color: #f44336;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.user-card .delete-btn:hover {
  background-color: #d32f2f;
}
</style>
