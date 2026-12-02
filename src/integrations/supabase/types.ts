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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      attempts: {
        Row: {
          ai_feedback: string | null
          created_at: string
          exam_id: string
          id: string
          is_correct: boolean | null
          question_id: string
          score: number | null
          user_answer: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_feedback?: string | null
          created_at?: string
          exam_id: string
          id?: string
          is_correct?: boolean | null
          question_id: string
          score?: number | null
          user_answer?: string | null
          user_id: string
        }
        Update: {
          ai_feedback?: string | null
          created_at?: string
          exam_id?: string
          id?: string
          is_correct?: boolean | null
          question_id?: string
          score?: number | null
          user_answer?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attempts_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attempts_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      exams: {
        Row: {
          completed_at: string | null
          created_at: string
          difficulty: string
          duration_minutes: number
          id: string
          is_retraining: boolean
          lesson_id: string | null
          question_count: number
          question_shape: string
          question_type: string
          score: number | null
          source_id: string | null
          source_ids: Json | null
          started_at: string | null
          status: string
          subject_id: string | null
          title: string
          unit_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          difficulty: string
          duration_minutes: number
          id?: string
          is_retraining?: boolean
          lesson_id?: string | null
          question_count: number
          question_shape?: string
          question_type: string
          score?: number | null
          source_id?: string | null
          source_ids?: Json | null
          started_at?: string | null
          status?: string
          subject_id?: string | null
          title: string
          unit_id?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          difficulty?: string
          duration_minutes?: number
          id?: string
          is_retraining?: boolean
          lesson_id?: string | null
          question_count?: number
          question_shape?: string
          question_type?: string
          score?: number | null
          source_id?: string | null
          source_ids?: Json | null
          started_at?: string | null
          status?: string
          subject_id?: string | null
          title?: string
          unit_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exams_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "subject_lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exams_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exams_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exams_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "subject_units"
            referencedColumns: ["id"]
          },
        ]
      }
      integrity_events: {
        Row: {
          attempt_type: string
          created_at: string
          exam_continued: boolean
          exam_id: string
          id: string
          key_pressed: string | null
          user_id: string
          warning_shown: boolean
        }
        ComputedFields: never
        Insert: {
          attempt_type: string
          created_at?: string
          exam_continued?: boolean
          exam_id: string
          id?: string
          key_pressed?: string | null
          user_id?: string
          warning_shown?: boolean
        }
        Update: {
          attempt_type?: string
          created_at?: string
          exam_continued?: boolean
          exam_id?: string
          id?: string
          key_pressed?: string | null
          user_id?: string
          warning_shown?: boolean
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      questions: {
        Row: {
          cognitive_level: string | null
          complexity_level: string | null
          context_depth: string | null
          correct_answer: string
          created_at: string
          difficulty: string
          exam_id: string
          explanation: string | null
          id: string
          image_url: string | null
          options: Json | null
          position: number
          question_kind: string | null
          question_text: string
          requires_integration: boolean | null
          source_excerpt: string | null
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cognitive_level?: string | null
          complexity_level?: string | null
          context_depth?: string | null
          correct_answer: string
          created_at?: string
          difficulty: string
          exam_id: string
          explanation?: string | null
          id?: string
          image_url?: string | null
          options?: Json | null
          position: number
          question_kind?: string | null
          question_text: string
          requires_integration?: boolean | null
          source_excerpt?: string | null
          type: string
          user_id: string
        }
        Update: {
          cognitive_level?: string | null
          complexity_level?: string | null
          context_depth?: string | null
          correct_answer?: string
          created_at?: string
          difficulty?: string
          exam_id?: string
          explanation?: string | null
          id?: string
          image_url?: string | null
          options?: Json | null
          position?: number
          question_kind?: string | null
          question_text?: string
          requires_integration?: boolean | null
          source_excerpt?: string | null
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "questions_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
        ]
      }
      reference_exams: {
        Row: {
          created_at: string
          error: string | null
          id: string
          raw_text: string
          status: string
          style_profile: Json | null
          subject_id: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          id?: string
          raw_text: string
          status?: string
          style_profile?: Json | null
          subject_id?: string | null
          title: string
          user_id?: string
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: string
          raw_text?: string
          status?: string
          style_profile?: Json | null
          subject_id?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      sources: {
        Row: {
          char_count: number
          content: string
          content_nature: string | null
          created_at: string
          file_name: string | null
          focus_areas: Json | null
          id: string
          image_urls: Json | null
          lesson_id: string | null
          subject_id: string | null
          title: string
          unit_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          char_count?: number
          content: string
          content_nature?: string | null
          created_at?: string
          file_name?: string | null
          focus_areas?: Json | null
          id?: string
          image_urls?: Json | null
          lesson_id?: string | null
          subject_id?: string | null
          title: string
          unit_id?: string | null
          user_id: string
        }
        Update: {
          char_count?: number
          content?: string
          content_nature?: string | null
          created_at?: string
          file_name?: string | null
          focus_areas?: Json | null
          id?: string
          image_urls?: Json | null
          lesson_id?: string | null
          subject_id?: string | null
          title?: string
          unit_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sources_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "subject_lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sources_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sources_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "subject_units"
            referencedColumns: ["id"]
          },
        ]
      }
      subject_lessons: {
        Row: {
          created_at: string
          id: string
          name: string
          position: number
          unit_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          position?: number
          unit_id: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          position?: number
          unit_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subject_lessons_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "subject_units"
            referencedColumns: ["id"]
          },
        ]
      }
      subject_units: {
        Row: {
          created_at: string
          id: string
          name: string
          position: number
          subject_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          position?: number
          subject_id: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          position?: number
          subject_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subject_units_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      subjects: {
        Row: {
          color: string
          created_at: string
          description: string | null
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          user_id?: string
        }
        Update: {
          color?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      weak_questions: {
        Row: {
          created_at: string
          id: string
          last_attempt_at: string
          mastered: boolean
          question_id: string
          source_id: string | null
          times_correct: number
          times_wrong: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_attempt_at?: string
          mastered?: boolean
          question_id: string
          source_id?: string | null
          times_correct?: number
          times_wrong?: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_attempt_at?: string
          mastered?: boolean
          question_id?: string
          source_id?: string | null
          times_correct?: number
          times_wrong?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "weak_questions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "weak_questions_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "sources"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
