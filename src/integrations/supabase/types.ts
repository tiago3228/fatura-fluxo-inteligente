export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      cards: {
        Row: {
          active: boolean
          brand: string | null
          closing_day: number
          created_at: string
          credit_limit: number | null
          due_day: number
          id: string
          issuer: string
          last4: string
          name: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          brand?: string | null
          closing_day: number
          created_at?: string
          credit_limit?: number | null
          due_day: number
          id?: string
          issuer: string
          last4: string
          name: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          active?: boolean
          brand?: string | null
          closing_day?: number
          created_at?: string
          credit_limit?: number | null
          due_day?: number
          id?: string
          issuer?: string
          last4?: string
          name?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cards_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      dog_albums: {
        Row: {
          created_at: string
          id: string
          name: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dog_albums_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      dog_photos: {
        Row: {
          album_id: string
          caption: string
          created_at: string
          created_by: string
          id: string
          path: string
          sort_order: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          album_id: string
          caption?: string
          created_at?: string
          created_by?: string
          id?: string
          path: string
          sort_order?: number
          workspace_id: string
        }
        Update: {
          album_id?: string
          caption?: string
          created_at?: string
          created_by?: string
          id?: string
          path?: string
          sort_order?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dog_photos_album_id_fkey"
            columns: ["album_id"]
            isOneToOne: false
            referencedRelation: "dog_albums"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dog_photos_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      installment_plan_shares: {
        Row: {
          id: string
          percentage: number
          person_id: string
          plan_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          percentage: number
          person_id: string
          plan_id: string
          workspace_id: string
        }
        Update: {
          id?: string
          percentage?: number
          person_id?: string
          plan_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "installment_plan_shares_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "installment_plan_shares_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "installment_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "installment_plan_shares_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      installment_plans: {
        Row: {
          card_id: string
          created_at: string
          description: string
          first_month: string
          id: string
          installment_amounts: NonNullable<Json>
          purchase_date: string
          total: number
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          card_id: string
          created_at?: string
          description: string
          first_month: string
          id?: string
          installment_amounts?: NonNullable<Json>
          purchase_date: string
          total: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          card_id?: string
          created_at?: string
          description?: string
          first_month?: string
          id?: string
          installment_amounts?: NonNullable<Json>
          purchase_date?: string
          total?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "installment_plans_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "installment_plans_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          card_id: string
          created_at: string
          due_date: string
          id: string
          imported_at: string | null
          official_total: number
          original_filename: string | null
          payments: NonNullable<Json>
          reference_month: string
          source: string
          status: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          card_id: string
          created_at?: string
          due_date: string
          id?: string
          imported_at?: string | null
          official_total: number
          original_filename?: string | null
          payments?: NonNullable<Json>
          reference_month: string
          source?: string
          status?: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          card_id?: string
          created_at?: string
          due_date?: string
          id?: string
          imported_at?: string | null
          official_total?: number
          original_filename?: string | null
          payments?: NonNullable<Json>
          reference_month?: string
          source?: string
          status?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      minigame_scores: {
        Row: {
          correct_answers: number
          created_at: string
          display_name: string
          duration_seconds: number
          id: string
          mode: string
          score: number
          timed_mode: boolean
          user_id: string
          wrong_answers: number
        }
        ComputedFields: never
        Insert: {
          correct_answers?: number
          created_at?: string
          display_name: string
          duration_seconds?: number
          id?: string
          mode?: string
          score: number
          timed_mode?: boolean
          user_id: string
          wrong_answers?: number
        }
        Update: {
          correct_answers?: number
          created_at?: string
          display_name?: string
          duration_seconds?: number
          id?: string
          mode?: string
          score?: number
          timed_mode?: boolean
          user_id?: string
          wrong_answers?: number
        }
        Relationships: []
      }
      people: {
        Row: {
          active: boolean
          created_at: string
          id: string
          monthly_limit: number
          name: string
          notes: string | null
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          monthly_limit?: number
          name: string
          notes?: string | null
          updated_at?: string
          workspace_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          monthly_limit?: number
          name?: string
          notes?: string | null
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "people_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      person_cards: {
        Row: {
          card_id: string
          person_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          card_id: string
          person_id: string
          workspace_id: string
        }
        Update: {
          card_id?: string
          person_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "person_cards_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "person_cards_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "person_cards_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      transaction_allocations: {
        Row: {
          amount: number
          created_at: string
          id: string
          person_id: string
          transaction_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          person_id: string
          transaction_id: string
          workspace_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          person_id?: string
          transaction_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transaction_allocations_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transaction_allocations_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transaction_allocations_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          adjustment_note: string | null
          amount: number
          created_at: string
          description: string
          id: string
          installment_number: number | null
          installment_total: number | null
          invoice_id: string
          plan_id: string | null
          transaction_date: string
          transaction_type: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          adjustment_note?: string | null
          amount: number
          created_at?: string
          description: string
          id?: string
          installment_number?: number | null
          installment_total?: number | null
          invoice_id: string
          plan_id?: string | null
          transaction_date: string
          transaction_type: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          adjustment_note?: string | null
          amount?: number
          created_at?: string
          description?: string
          id?: string
          installment_number?: number | null
          installment_total?: number | null
          invoice_id?: string
          plan_id?: string | null
          transaction_date?: string
          transaction_type?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "installment_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      workspace_members: {
        Row: {
          created_at: string
          role: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          role?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          role?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_members_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_settings: {
        Row: {
          background_image: string | null
          compact: boolean
          csv_separator: string
          duplicate_check: boolean
          persist: boolean
          reference_month: string
          updated_at: string
          warn_pct: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          background_image?: string | null
          compact?: boolean
          csv_separator?: string
          duplicate_check?: boolean
          persist?: boolean
          reference_month?: string
          updated_at?: string
          warn_pct?: number
          workspace_id: string
        }
        Update: {
          background_image?: string | null
          compact?: boolean
          csv_separator?: string
          duplicate_check?: boolean
          persist?: boolean
          reference_month?: string
          updated_at?: string
          warn_pct?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_settings_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: true
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_state: {
        Row: {
          data: NonNullable<Json>
          revision: number
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          data: NonNullable<Json>
          revision?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          data?: NonNullable<Json>
          revision?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_state_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: true
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspaces: {
        Row: {
          created_at: string
          created_by: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_workspace: { Args: { p_name: string }; Returns: string }
      ensure_user_workspace: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      join_family_workspace: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      reorder_dog_album_photos: {
        Args: {
          p_album_id: string
          p_photo_ids: string[]
          p_workspace_id: string
        }
        Returns: undefined
      }
      save_workspace_state: {
        Args: {
          p_data: Json
          p_expected_revision: number
          p_workspace_id: string
        }
        Returns: {
          data: Json
          revision: number
          saved: boolean
        }[]
      }
    }
    Enums: {
      app_role: "master" | "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["master", "admin", "user"],
    },
  },
} as const
