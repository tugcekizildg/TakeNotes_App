<script setup>
import { ref } from 'vue';
import Note from '@/components/Note.vue';

const notes = ref([
  {
    id: 'id1',
    content:
      'Define milestones for the next quarter, including feature releases, refactoring tasks, and performance improvements.',
  },
  {
    id: 'id2',
    content:
      'Review usage of ref, reactive, computed, and watch. Refactor components to improve reusability and state clarity.',
  },
  {
    id: 'id3',
    content:
      'Update spacing system, standardize button variants, and ensure consistent typography across all pages.',
  },
  {
    id: 'id4',
    content:
      'Connect frontend to backend endpoints. Handle loading states, error boundaries, and response normalization.',
  },
  {
    id: 'id5',
    content:
      'Add unit tests for composables and components. Cover critical user flows and edge cases. Implement end-to-end tests.',
  },
]);

const newNote = ref('');

//Add new note
const addNewNote = () => {
  let currentTime = new Date().getTime();
  let id = currentTime.toString();

  const note = {
    id: id,
    content: newNote.value,
  };

  //add new note start
  notes.value.unshift(note);
  //reset
  newNote.value = '';
};

//Delete note
const deleteNote = (idToDelete) => {
  notes.value = notes.value.filter((note) => note.id !== idToDelete);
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
    <Note :notes="notes" @deleteNote="deleteNote" />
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
