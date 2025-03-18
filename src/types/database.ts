export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      domande: {
        Row: {
          id: number;
          testo: string;
          difficolta: string;
          categoria: string;
          risposta_ideale: string;
          created_at: string;
        };
        Insert: {
          id?: number;
          testo: string;
          difficolta: string;
          categoria: string;
          risposta_ideale: string;
          created_at?: string;
        };
        Update: {
          id?: number;
          testo?: string;
          difficolta?: string;
          categoria?: string;
          risposta_ideale?: string;
          created_at?: string;
        };
      };
      sessioni: {
        Row: {
          id: number;
          data: string;
          punteggio: number;
          difficolta: string;
          domande_risposte: number;
          domande_corrette: number;
          user_id: string;
          created_at: string;
        };
        Insert: {
          id?: number;
          data: string;
          punteggio: number;
          difficolta: string;
          domande_risposte: number;
          domande_corrette: number;
          user_id: string;
          created_at?: string;
        };
        Update: {
          id?: number;
          data?: string;
          punteggio?: number;
          difficolta?: string;
          domande_risposte?: number;
          domande_corrette?: number;
          user_id?: string;
          created_at?: string;
        };
      };
      utenti: {
        Row: {
          id: string;
          email: string;
          nome: string;
          created_at: string;
          impostazioni: Json;
        };
        Insert: {
          id: string;
          email: string;
          nome: string;
          created_at?: string;
          impostazioni?: Json;
        };
        Update: {
          id?: string;
          email?: string;
          nome?: string;
          created_at?: string;
          impostazioni?: Json;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}
