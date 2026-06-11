import styles from './inicio.module.css';

export const Inicio = () => {
    return (
        <section className={styles.inicioPage}>
            <h1>Bienvenido a la página principal</h1>
            <p>
                Aplicación de práctica en React: componentes reutilizables, rutas, CSS Modules
                y consumo de APIs externas.
            </p>

            <div className={styles.inicioGrid}>
    <article className={styles.inicioCard}>
        <h2>Componentes Reutilizables</h2>
        <p>Creación y reutilización de componentes para optimizar el desarrollo.</p>
    </article>

    <article className={styles.inicioCard}>
        <h2>React Router</h2>
        <p>Navegación dinámica entre páginas mediante rutas.</p>
    </article>

    <article className={styles.inicioCard}>
        <h2>CSS Modules</h2>
        <p>Estilos encapsulados para evitar conflictos entre componentes.</p>
    </article>

    <article className={styles.inicioCard}>
        <h2>Consumo de APIs</h2>
        <p>Obtención de datos externos utilizando Fetch y Async/Await.</p>
    </article>

    <article className={styles.inicioCard}>
        <h2>Hooks de React</h2>
        <p>Uso de useState y useEffect para gestionar estados y ciclos de vida.</p>
    </article>

    <article className={styles.inicioCard}>
        <h2>Base de Datos</h2>
        <p>Integración con servicios de almacenamiento y gestión de información.</p>
    </article>

    <article className={styles.inicioCard}>
        <h2>Desarrollo Frontend</h2>
        <p>Diseño de interfaces modernas e interactivas para el usuario.</p>
    </article>

    <article className={styles.inicioCard}>
        <h2>Buenas Prácticas</h2>
        <p>Organización del código, modularidad y mantenimiento del proyecto.</p>
    </article>
</div>
        </section>
    );
};
