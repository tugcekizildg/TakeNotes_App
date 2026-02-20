<script setup>
import { useStoreNotes } from '@/stores/storeNotes';

const props = defineProps({
  notes: {
    type: Array,
    required: true,
  },
});

const storeNotes = useStoreNotes();
</script>
<template>
  <div class="card-container">
    <div class="card" v-for="note in notes" :key="note.id">
      <div class="card-content">
        <div class="content">
          {{ note.content }}

          <a href="#">#html</a> <a href="#">#css</a>
          <a href="#">#responsive</a>
          <br />
          <time datetime="1.1.26"> 1 Jan 2026 </time>
        </div>
      </div>
      <div class="content-meta">
        <small>{{ note.content.length }} characters</small>
      </div>
      <footer class="card-footer">
        <a href="#" class="card-footer-item edit">Edit</a>
        <a
          @click.prevent="storeNotes.deleteNote(note.id)"
          href="#"
          class="card-footer-item delete"
          >Delete</a
        >
      </footer>
    </div>
  </div>
</template>
<style scoped>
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
  min-height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card:hover,
.card:focus {
  box-shadow: 0 0 6px rgb(46 139 87 / 50%);
}

.content a {
  color: seagreen;
  margin-right: 5px;
}

.card-content {
  margin-block-start: 10px;
  padding-block-end: 40px;
}

.content-meta {
  color: #cccccc70;
  align-self: end;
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

.card-footer-item.edit:hover,
.card-footer-item.edit:focus {
  color: rgb(235, 213, 21);
}

.card-footer-item.delete:hover,
.card-footer-item.delete:focus {
  color: rgb(240, 6, 84);
}
</style>
