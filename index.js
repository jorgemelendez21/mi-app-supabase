import { createClient } from '@supabase/supabase-js'

// 🔑 Reemplaza con tus datos de Supabase
const supabaseUrl = 'https://rgufnublgnclvokryyir.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJndWZudWJsZ25jbHZva3J5eWlyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4MzEwODEsImV4cCI6MjA5MzQwNzA4MX0.pH5J47jaB5kYHcTh1iBVc95onMNXbVgAGReKkqMD6kU'

// 🔗 Crear cliente
const supabase = createClient(supabaseUrl, supabaseKey)

// 📥 Función para obtener datos
async function obtenerEstudiante() {
  const { data, error } = await supabase
  .from('Estudiante')
  .select('id, Nombre, Carrera')

console.log('Datos:', data)
console.log('Error:', error)
}


// ▶️ Ejecutar función
obtenerEstudiante()

