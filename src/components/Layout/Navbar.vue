<template>
  <nav class="navbar" role="navigation" aria-label="main navigation">
    <div class="navbar-container">
      <div class="logo">TakeNotes</div>
      <div class="buttons">
        <RouterLink to="/" class="button"> Notes </RouterLink>
        <RouterLink to="/stats" class="button"> Stats </RouterLink>
      </div>
    </div>
  </nav>
</template>
<style>
.navbar {
  background-color: rgb(59 73 66 / 50%);
  padding: 10px;
  border-bottom: 1px solid rgb(46 139 87 / 50%);
}

.navbar-container {
  max-width: 1100px;
  width: 100%;
  margin-inline: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.5rem;
  font-family: monospace;
  letter-spacing: 1px;
}

.buttons {
  display: flex;
  gap: 15px;
}

.button {
  cursor: pointer;
  text-decoration: none;
  padding: 5px 10px;
  border-radius: 5px;
  background-color: #333;
  color: #fefefe;
  transition: background-color 0.2s ease-in-out;
}

.button:hover {
  background-color: seagreen;
}

.router-link-exact-active {
  background-color: seagreen;
}
</style>
