import { createClient } from "@supabase/supabase-js";
import { Database } from "../types/database";

// Crea un client Supabase con valori di fallback più robusti per lo sviluppo
const supabaseUrl = "https://xyzcompany.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV4YW1wbGUiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxMzA5ODU0MCwiZXhwIjoxOTI4Njc0NTQwfQ.fake-key";

// Controlla se siamo in un ambiente storyboard e usa valori fittizi
const isStoryboard = window.location.pathname.includes("/tempobook/");

// Crea il client Supabase
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: !isStoryboard, // Non persistere la sessione negli storyboard
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// Funzione di utilità per simulare l'autenticazione in modalità demo
export const simulateAuth = {
  login: async (email: string, password: string) => {
    // In modalità demo, accetta qualsiasi credenziale
    return {
      data: {
        user: {
          id: "demo-user-id",
          email,
          user_metadata: {
            nome: "Utente Demo",
          },
        },
        session: {
          access_token: "demo-token",
        },
      },
      error: null,
    };
  },
  signup: async (email: string, password: string, nome: string) => {
    return {
      data: {
        user: {
          id: "demo-user-id",
          email,
          user_metadata: {
            nome,
          },
        },
        session: {
          access_token: "demo-token",
        },
      },
      error: null,
    };
  },
  logout: async () => {
    return {
      error: null,
    };
  },
  getUser: () => {
    return {
      id: "demo-user-id",
      email: "demo@example.com",
      user_metadata: {
        nome: "Utente Demo",
      },
    };
  },
};
