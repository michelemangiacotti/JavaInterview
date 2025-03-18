import { useState, useEffect } from "react";
import { supabase, simulateAuth } from "../lib/supabase";
import { Database } from "../types/database";

// Modalità demo per evitare errori di rete
const DEMO_MODE = true;

// Hook per ottenere le domande dal database
export function useDomande(difficolta?: string) {
  const [domande, setDomande] = useState<
    Database["public"]["Tables"]["domande"]["Row"][]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchDomande() {
      try {
        setLoading(true);

        if (DEMO_MODE) {
          // Dati di esempio in modalità demo
          setDomande([
            {
              id: 1,
              testo: "Qual è la differenza tra '==' e '.equals()' in Java?",
              difficolta: "medium",
              categoria: "Fondamenti Java",
              risposta_ideale:
                "In Java, l'operatore '==' confronta i riferimenti degli oggetti, mentre il metodo .equals() confronta il contenuto degli oggetti.",
              created_at: new Date().toISOString(),
            },
            {
              id: 2,
              testo: "Spiega il concetto di garbage collection in Java.",
              difficolta: "medium",
              categoria: "JVM",
              risposta_ideale:
                "Il garbage collection è un processo automatico che identifica e rimuove gli oggetti non più utilizzati dall'applicazione, liberando memoria.",
              created_at: new Date().toISOString(),
            },
            {
              id: 3,
              testo:
                "Quali sono le differenze tra un'interfaccia e una classe astratta?",
              difficolta: "medium",
              categoria: "OOP",
              risposta_ideale:
                "Le interfacce possono contenere solo metodi astratti e costanti, mentre le classi astratte possono avere implementazioni di metodi. Una classe può implementare più interfacce ma estendere solo una classe astratta.",
              created_at: new Date().toISOString(),
            },
          ]);
          setLoading(false);
          return;
        }

        let query = supabase.from("domande").select("*");

        if (difficolta) {
          query = query.eq("difficolta", difficolta);
        }

        const { data, error } = await query;

        if (error) throw error;
        setDomande(data || []);
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Errore sconosciuto"));
      } finally {
        setLoading(false);
      }
    }

    fetchDomande();
  }, [difficolta]);

  return { domande, loading, error };
}

// Hook per ottenere le sessioni dell'utente
export function useSessioni(userId: string) {
  const [sessioni, setSessioni] = useState<
    Database["public"]["Tables"]["sessioni"]["Row"][]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchSessioni() {
      try {
        setLoading(true);

        if (DEMO_MODE) {
          // Dati di esempio in modalità demo
          setSessioni([
            {
              id: 1,
              data: new Date().toISOString(),
              punteggio: 85,
              difficolta: "medium",
              domande_risposte: 10,
              domande_corrette: 8,
              user_id: userId,
              created_at: new Date().toISOString(),
            },
            {
              id: 2,
              data: new Date(Date.now() - 86400000).toISOString(), // Ieri
              punteggio: 72,
              difficolta: "hard",
              domande_risposte: 12,
              domande_corrette: 9,
              user_id: userId,
              created_at: new Date(Date.now() - 86400000).toISOString(),
            },
          ]);
          setLoading(false);
          return;
        }

        const { data, error } = await supabase
          .from("sessioni")
          .select("*")
          .eq("user_id", userId)
          .order("data", { ascending: false });

        if (error) throw error;
        setSessioni(data || []);
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Errore sconosciuto"));
      } finally {
        setLoading(false);
      }
    }

    if (userId) {
      fetchSessioni();
    }
  }, [userId]);

  return { sessioni, loading, error };
}

// Hook per salvare una nuova sessione
export function useSalvaSessione() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [success, setSuccess] = useState(false);

  const salvaSessione = async (
    sessione: Database["public"]["Tables"]["sessioni"]["Insert"],
  ) => {
    try {
      setLoading(true);
      setSuccess(false);
      setError(null);

      if (DEMO_MODE) {
        // Simula il salvataggio in modalità demo
        console.log("Sessione salvata (demo):", sessione);
        setSuccess(true);
        setLoading(false);
        return;
      }

      const { error } = await supabase.from("sessioni").insert(sessione);

      if (error) throw error;
      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error("Errore durante il salvataggio"),
      );
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return { salvaSessione, loading, error, success };
}

// Hook per gestire l'autenticazione
export function useAuth() {
  const [user, setUser] = useState(DEMO_MODE ? simulateAuth.getUser() : null);
  const [loading, setLoading] = useState(!DEMO_MODE);

  useEffect(() => {
    if (DEMO_MODE) return;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session ? session.user : null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    if (DEMO_MODE) {
      const result = await simulateAuth.login(email, password);
      setUser(result.data.user);
      return result;
    }
    return supabase.auth.signInWithPassword({ email, password });
  };

  const signup = async (email: string, password: string, nome: string) => {
    if (DEMO_MODE) {
      const result = await simulateAuth.signup(email, password, nome);
      setUser(result.data.user);
      return result;
    }

    const authResponse = await supabase.auth.signUp({ email, password });
    if (authResponse.data.user) {
      await supabase.from("utenti").insert({
        id: authResponse.data.user.id,
        email,
        nome,
        impostazioni: {},
      });
    }
    return authResponse;
  };

  const logout = async () => {
    if (DEMO_MODE) {
      setUser(null);
      return simulateAuth.logout();
    }
    return supabase.auth.signOut();
  };

  return { user, loading, login, signup, logout };
}
