<script setup>
import { ref, reactive } from "vue";
import { userAPI } from "@/services/api";

const emit = defineEmits(["user-created"]);

const form = reactive({
  name: "",
  email: "",
  phone: "",
});

const loading = ref(false);
const error = ref(null);
const success = ref(false);

const handleSubmit = async () => {
  loading.value = true;
  error.value = null;
  success.value = false;

  try {
    const response = await userAPI.createUser(form);
    const createdUser = response.data;

    success.value = true;
    emit("user-created", createdUser);

    Object.assign(form, {
      name: "",
      email: "",
      phone: "",
    });

    setTimeout(() => {
      success.value = false;
    }, 3000);
  } catch (err) {
    error.value =
      err.response?.data?.message || "Ошибка при создании пользователя";
  } finally {
    loading.value = false;
  }
};
</script>
<template>
  <div class="create-user">
    <h2>Создать пользователя</h2>

    <form @submit.prevent="handleSubmit" class="user-form">
      <div class="form-group">
        <label>Имя:</label>
        <input
          v-model="form.name"
          type="text"
          required
          :disabled="loading"
          placeholder="Введите имя пользователя"
        />
      </div>

      <div class="form-group">
        <label>Email:</label>
        <input
          v-model="form.email"
          type="email"
          required
          :disabled="loading"
          placeholder="Введите email"
        />
      </div>

      <div class="form-group">
        <label>Телефон:</label>
        <input
          v-model="form.phone"
          type="tel"
          :disabled="loading"
          placeholder="Введите телефон"
        />
      </div>

      <button type="submit" :disabled="loading" class="submit-btn">
        {{ loading ? "Создание..." : "Создать пользователя" }}
      </button>

      <div v-if="error" class="error-message">
        <span>⚠️</span>
        {{ error }}
      </div>

      <div v-if="success" class="success-message">
        <span>✅</span>
        Пользователь создан успешно!
      </div>
    </form>
  </div>
</template>

<style scoped>
.create-user {
  max-width: 500px;
  margin: 0 auto;
}

.user-form {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #2c3e50;
}

input {
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s ease;
}

input:focus {
  outline: none;
  border-color: #3498db;
}

input:disabled {
  background-color: #f5f5f5;
  cursor: not-allowed;
}

.submit-btn {
  width: 100%;
  padding: 14px;
  background-color: #27ae60;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.submit-btn:hover:not(:disabled) {
  background-color: #219a52;
}

.submit-btn:disabled {
  background-color: #95a5a6;
  cursor: not-allowed;
}

.error-message {
  margin-top: 20px;
  padding: 12px;
  background-color: #ffebee;
  color: #d32f2f;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.success-message {
  margin-top: 20px;
  padding: 12px;
  background-color: #e8f5e9;
  color: #2e7d32;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
