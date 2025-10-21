import {defineStore} from 'pinia'
import {supbase} from "@/lib/supabaseClient.js";

export const useAuthStore = defineStore('auth', {
    state: () => ({users: null, ready: false}),
    actions: {
        async init() {
            if(this.ready) return
            const {data} = await supbase.auth.getUser()
            this.user = data.user ?? null
            supbase.auth.onAuthStateChange((_e, session) => {
                this.user = session?.user ?? null
            })
            this.ready = true
        },
        async signUp(email, password) {
            const {error} = await  supabase.auth.signUp({email, password})
            if(error) throw error
        },
        async signIn(email, password) {
            const { error } = await supabase.auth.signInWithPassword({ email, password })
            if(error) throw error
        },
        async signOut() {
            await  supabase.auth.signOut().signOut()
        }
    }
})