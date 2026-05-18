# TP N°6: Desarrollo de Aplicación Interactiva con React

¡Bienvenido al repositorio de mi primer proyecto desarrollado en **React + Vite**! Este trabajo práctico engloba los conceptos fundamentales de la librería, tales como componentes reutilizables, pasaje de propiedades (props), manejo de estados (`useState`), formularios controlados, filtrado dinámico de datos y persistencia local de información.

## Tecnologías Utilizadas

* **React** (Biblioteca de JavaScript para interfaces de usuario)
* **Vite** (Herramienta de construcción y servidor de desarrollo ultra-rápido)
* **JavaScript (ES6+)** y **JSX**
* **CSS3** (Variables globales `:root`, flexbox, grid y diseño responsivo)
* **Git & GitHub** (Estrategia de branching y control de versiones)

---

## Características del Proyecto

El sistema está unificado en una interfaz limpia y responsiva (con temática oscura), dividida en las siguientes secciones requeridas:

1. **Header y Footer fijos:** Estructura modular del sitio con copyright personalizado.
2. **Componente Card Reutilizable:** Implementación de tarjetas dinámicas con desestructuración de props, valores por defecto y uso de `children`.
3. **Contador Interactivo:** Manejo de estado local con cambios condicionales de color y validación de límites (no permite números negativos).
4. **Formulario de Contacto:** Inputs controlados con un componente de vista previa que renderiza los datos en tiempo real.
5. **Catálogo de Productos Avanzado:** Renderizado de listas mediante `.map()` con filtrado cruzado simultáneo por categorías y productos en stock. Incorpora imágenes locales de alta fiabilidad.
6. **Gestor de Tareas (CRUD - To-Do App):** Sistema completo para agregar, listar, marcar como completadas y eliminar tareas, con persistencia de datos mediante `localStorage`.

---

## Instalación y Ejecución Local

Para clonar y correr esta aplicación en tu computadora, seguí estos simples pasos desde la terminal:

### 1. Clonar el repositorio
```bash
git clone [https://github.com/tu-usuario/tp6-react.git](https://github.com/tu-usuario/tp6-react.git)
cd tp6-react