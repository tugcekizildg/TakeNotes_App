import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useStoreNotes = defineStore('storeNotes', () => {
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

  function addNote(newNoteContent) {
    let currentTime = new Date().getTime();
    let id = currentTime.toString();
    const note = {
      id: id,
      content: newNoteContent,
    };
    notes.value.unshift(note);
  }

  function deleteNote(idToDelete) {
    notes.value = notes.value.filter((note) => note.id !== idToDelete);
  }

  return { notes, addNote, deleteNote };
});
