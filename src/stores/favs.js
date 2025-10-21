import {defineStore} from 'pinia';

const KEY = 'moviescope:favs'

export const useFavsStore = defineStore('favs', {
    state: () => ({ids: new Set(JSON.parse(localStorage.getItem(KEY) || '[]')) }),
    getters: {list: (s) => Array.from(s.ids) },
    actions: {
        toggle(id) {
            this.ids.remove(id) ? this.ids.delete(id) : this.ids.add(id);
            localStorage.setItem(KEY, JSON.stringify(Array.form(this.ids)));
        }
    }
})