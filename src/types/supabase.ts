export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      vineyards: {
        Row: {
          id: string
          name: string
          area: number
          variety: string
          age: number
          location: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          area: number
          variety: string
          age: number
          location: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          area?: number
          variety?: string
          age?: number
          location?: Json
          created_at?: string
          updated_at?: string
        }
      }
      activities: {
        Row: {
          id: string
          vineyard_id: string
          title: string
          type: string
          status: string
          date: string
          assigned_to: string | null
          created_at: string
        }
        Insert: {
          id?: string
          vineyard_id: string
          title: string
          type: string
          status?: string
          date: string
          assigned_to?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          vineyard_id?: string
          title?: string
          type?: string
          status?: string
          date?: string
          assigned_to?: string | null
          created_at?: string
        }
      }
      quality_tests: {
        Row: {
          id: string
          vineyard_id: string
          ph: number
          sugar: number
          acidity: number
          test_date: string
          created_at: string
        }
        Insert: {
          id?: string
          vineyard_id: string
          ph: number
          sugar: number
          acidity: number
          test_date: string
          created_at?: string
        }
        Update: {
          id?: string
          vineyard_id?: string
          ph?: number
          sugar?: number
          acidity?: number
          test_date?: string
          created_at?: string
        }
      }
      production_batches: {
        Row: {
          id: string
          batch_number: string
          vineyard_id: string
          volume: number
          status: string
          start_date: string
          end_date: string | null
          created_at: string
        }
        Insert: {
          id?: string
          batch_number: string
          vineyard_id: string
          volume: number
          status?: string
          start_date: string
          end_date?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          batch_number?: string
          vineyard_id?: string
          volume?: number
          status?: string
          start_date?: string
          end_date?: string | null
          created_at?: string
        }
      }
      staff: {
        Row: {
          id: string
          name: string
          role: string
          email: string
          phone: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          role: string
          email: string
          phone?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          role?: string
          email?: string
          phone?: string | null
          created_at?: string
        }
      }
      iot_sensors: {
        Row: {
          id: string
          vineyard_id: string
          sensor_type: string
          value: number
          unit: string
          timestamp: string
          created_at: string
        }
        Insert: {
          id?: string
          vineyard_id: string
          sensor_type: string
          value: number
          unit: string
          timestamp: string
          created_at?: string
        }
        Update: {
          id?: string
          vineyard_id?: string
          sensor_type?: string
          value?: number
          unit?: string
          timestamp?: string
          created_at?: string
        }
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
  }
}
