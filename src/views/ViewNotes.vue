<template>
  <div class="notes">
    <h1>Notes</h1>
    <form @submit.prevent>
      <div class="field">
        <label class="label">Note</label>
        <div class="control">
          <textarea
            class="textarea"
            placeholder="Write your note here..."></textarea>
        </div>
      </div>
      <div class="field">
        <div class="control">
          <label class="checkbox">
            <input type="checkbox" />
            I agree to the <a href="#">terms and conditions</a>
          </label>
        </div>
      </div>
      <div class="field form-buttons">
        <div class="control">
          <button class="button form-button">Add New Note</button>
        </div>
      </div>
    </form>

    <div class="card-container">
      <div class="card" v-for="i in 3">
        <header class="card-header">
          <p class="card-header-title">Component</p>
        </header>
        <div class="card-content">
          <div class="content">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
            nec iaculis mauris.
            <a href="#">#html</a> <a href="#">#css</a>
            <a href="#">#responsive</a>
            <br />
            <time datetime="2016-1-1">11:09 PM - 1 Jan 2016</time>
          </div>
        </div>
        <footer class="card-footer">
          <a href="#" class="card-footer-item save">Save</a>
          <a href="#" class="card-footer-item edit">Edit</a>
          <a href="#" class="card-footer-item delete">Delete</a>
        </footer>
      </div>
    </div>
  </div>
</template>
<style scoped>
form {
  background-color: rgb(59 73 66 /50%);
  margin-block-end: 40px;
  border-radius: 20px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

input,
textarea,
button {
  font-family: inherit;
}

form .textarea {
  background-color: rgb(255 255 255 / 50%);
  border-radius: 10px;
  padding: 10px;
  width: 100%;
  resize: vertical;
  min-height: 100px;
  font-family: inherit;
  margin-block-start: 10px;
}

form .textarea::placeholder {
  color: rgb(0 0 0 / 70%);
}

.control .checkbox a {
  color: seagreen;
}

input[type='checkbox'],
input[type='radio'] {
  accent-color: seagreen;
}

.form-buttons {
  display: flex;
  gap: 10px;
  margin-block-start: 10px;
}

.form-button {
  padding: 10px 20px;
  border: 1px solid #222;
  background-color: seagreen;
  transition: background-color 0.2s ease-in-out;
}

.form-button:hover,
.form-button:focus {
  background-color: #222;
}

.card-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 10px;
  place-items: center;
}

.card {
  cursor: pointer;
  background-color: rgb(59 73 66 /50%);
  border-radius: 20px;
  padding: 20px;
  transition: box-shadow 0.2s ease-in-out;
  margin-block-end: 20px;
  max-width: 450px;
}

.card:hover,
.card:focus {
  box-shadow: 0 0 6px rgb(46 139 87 / 50%);
}

.card-header {
  font-size: 1.25rem;
  border-bottom: 1px solid rgb(255 255 255 / 50%);
}

.card-header-title {
  margin: 0;
  margin-block-end: 10px;
}

.content a {
  color: seagreen;
  margin-right: 5px;
}

.card-content {
  margin-block-start: 10px;
  padding-block: 40px;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid rgb(255 255 255 / 50%);
  padding-block-start: 10px;
}

.card-footer-item {
  color: rgb(255 255 255 / 70%);
  text-decoration: none;
  transition:
    color 0.3s ease-in-out,
    text-decoration 0.3s ease-in-out;
}

.card-footer-item:hover,
.card-footer-item:focus {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.card-footer-item.save:hover,
.card-footer-item.save:focus {
  color: rgb(1, 218, 95);
}

.card-footer-item.edit:hover,
.card-footer-item.edit:focus {
  color: rgb(235, 213, 21);
}

.card-footer-item.delete:hover,
.card-footer-item.delete:focus {
  color: rgb(240, 6, 84);
}
</style>
