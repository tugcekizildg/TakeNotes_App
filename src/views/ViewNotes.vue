<script setup>
import { ref } from 'vue';
import Note from '@/components/Note.vue';
import { useStoreNotes } from '@/stores/storeNotes';
import { storeToRefs } from 'pinia';

//Access store
const storeNotes = useStoreNotes();
const { notes } = storeToRefs(storeNotes);

const newNote = ref('');

//Add new note
const addNewNote = () => {
  storeNotes.addNote(newNote.value);
  newNote.value = '';
};
</script>
<template>
  <div class="notes">
    <h1>Notes</h1>
    <form @submit.prevent>
      <div class="field">
        <label class="label">Note</label>
        <div class="control">
          <textarea
            v-model="newNote"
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
          <button
            @click="addNewNote"
            :disabled="!newNote"
            class="button form-button">
            Add New Note
          </button>
        </div>
      </div>
    </form>
    <Note :notes="notes" />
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

.form-button:disabled {
  background-color: #999;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
