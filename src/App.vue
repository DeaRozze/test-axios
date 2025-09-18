<template>
  <div>
    <header>
      <nav>
        <button
          @click="currentView = 'users'"
          :class="{ active: currentView === 'users' }"
        >
          Пользователи
        </button>
        <button
          @click="currentView = 'create'"
          :class="{ active: currentView === 'create' }"
        >
          Создать пользователя
        </button>
        <button
          @click="currentView = 'posts'"
          :class="{ active: currentView === 'posts' }"
        >
          Посты
        </button>
      </nav>
    </header>

    <main>
      <div v-show="currentView === 'users'">
        <UserList ref="userListRef" />
      </div>

      <div v-show="currentView === 'create'">
        <CreateUser @user-created="handleUserCreated" />
      </div>

      <div v-show="currentView === 'posts'">
        <PostList />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, nextTick } from "vue";
import UserList from "./components/UserList.vue";
import CreateUser from "./components/CreateUser.vue";
import PostList from "./components/PostList.vue";

const currentView = ref("users");
const userListRef = ref(null);

const handleUserCreated = (newUser) => {
  currentView.value = "users";

  nextTick(() => {
    if (userListRef.value && userListRef.value.addUser) {
      userListRef.value.addUser(newUser);
    }
  });
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Avenir", sans-serif;
  color: #2c3e50;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f8f9fa;
}

header {
  background-color: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

nav {
  display: flex;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
}

nav button {
  padding: 12px 24px;
  border: 2px solid #3498db;
  background: white;
  color: #3498db;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

nav button:hover {
  background: #3498db;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(52, 152, 219, 0.3);
}

nav button.active {
  background: #3498db;
  color: white;
  box-shadow: 0 4px 8px rgba(52, 152, 219, 0.3);
}

main {
  min-height: 500px;
}

.loading {
  text-align: center;
  padding: 40px;
  color: #666;
  font-style: italic;
}
</style>
