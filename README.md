# Página Web Navideña Interactiva

Una página web dinámica con temática navideña creada por Nexus Web, que incluye un contador regresivo hasta Navidad y un muro de mensajes públicos almacenados en Supabase.

## 🚀 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño moderno con Tailwind CSS
- **JavaScript (Vanilla)**: Lógica del contador y conexión a Supabase
- **Supabase**: Base de datos PostgreSQL para mensajes

## 📁 Archivos

- `index.html`: Estructura principal de la página
- `styles.css`: Estilos personalizados adicionales
- `script.js`: Lógica JavaScript
- `README.md`: Este archivo con instrucciones

## ⚙️ Configuración de Supabase

### 1. Crear un Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea una cuenta si no tienes una.
2. Crea un nuevo proyecto.
3. Espera a que se configure (puede tomar unos minutos).

### 2. Crear la Tabla de Mensajes

En el panel de Supabase, ve a la sección **SQL Editor** y ejecuta la siguiente consulta para crear la tabla:

```sql
CREATE TABLE mensajes_navidad (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    nombre TEXT,
    mensaje TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. Configurar Permisos (RLS - Row Level Security)

Para permitir lecturas y inserciones públicas (ya que es un sitio público), configura las políticas:

1. Ve a **Authentication > Policies** en el panel de Supabase.
2. Para la tabla `mensajes_navidad`:
   - Crea una política para **SELECT** (lectura): Permitir a todos los usuarios autenticados y anónimos.
   - Crea una política para **INSERT** (inserción): Permitir a todos los usuarios autenticados y anónimos.

O ejecuta en SQL Editor:

```sql
-- Habilitar RLS
ALTER TABLE mensajes_navidad ENABLE ROW LEVEL SECURITY;

-- Política para lectura
CREATE POLICY "Allow public read" ON mensajes_navidad FOR SELECT USING (true);

-- Política para inserción
CREATE POLICY "Allow public insert" ON mensajes_navidad FOR INSERT WITH CHECK (true);
```

### 4. Obtener las Claves de API

En el panel de Supabase, ve a **Settings > API**:

- **Project URL**: Copia la URL del proyecto.
- **anon public key**: Copia la clave anónima.

### 5. Configurar en el Código

Abre `script.js` y reemplaza los placeholders:

```javascript
const SUPABASE_URL = 'https://tu-proyecto.supabase.co'; // Reemplaza con tu Project URL
const SUPABASE_ANON_KEY = 'tu-anon-key'; // Reemplaza con tu anon public key
```

## 🌐 Despliegue

La página está lista para subir a cualquier hosting estático como:

- **Netlify**: Arrastra la carpeta del proyecto a [netlify.com](https://netlify.com)
- **Vercel**: Usa su CLI o panel web
- **GitHub Pages**: Sube a un repositorio de GitHub y habilita Pages

Asegúrate de que todos los archivos (`index.html`, `styles.css`, `script.js`) estén en la raíz del hosting.

## 🎨 Características

- **Contador Regresivo**: Muestra días, horas, minutos y segundos hasta Navidad.
- **Mensajes Navideños**: Los visitantes pueden dejar mensajes que se almacenan en Supabase y se muestran en tiempo real.
- **Diseño Responsivo**: Funciona en móvil, tablet y escritorio.
- **Tema Navideño**: Colores festivos, animaciones suaves y elementos decorativos.

## 📝 Notas

- El contador se actualiza automáticamente cada segundo.
- Los mensajes se ordenan del más reciente al más antiguo.
- Validaciones básicas en el formulario (mensaje obligatorio, límite de 200 caracteres).
- Manejo de errores para conexiones fallidas a Supabase.

¡Feliz Navidad! 🎄