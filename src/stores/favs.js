import { defineStore } from 'pinia'
const KEY = 'moviescope:favs'

export const useFavsStore = defineStore('favs', {
    state: () => ({ ids: new Set(JSON.parse(localStorage.getItem(KEY) || '[]')) }),
    getters: { list: s => Array.from(s.ids) },
    actions: {
        toggle(id){ this.ids.has(id) ? this.ids.delete(id) : this.ids.add(id)
            localStorage.setItem(KEY, JSON.stringify(Array.from(this.ids))) },
        has(id){ return this.ids.has(id) }
    }
})