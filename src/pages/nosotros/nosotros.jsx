import styles from './nosotros.module.css';

export const Nosotros = () => {
    return (
        <section className={styles.nosotrosPage}>
            <h1>Acerca de este proyecto</h1>
            <p>
                Proyecto de práctica que demuestra buenas prácticas en React: estructura por
                páginas, componentes y servicios para consumo de datos.
            </p>

            <div className={styles.nosotrosInfo}>
                <article>
                    <h2>Propósito</h2>
                    <p>Construir componentes reutilizables y mantenibles con enfoque práctico.</p>
                </article>
                <article>
                    <h2>Aprendizaje</h2>
                    <p>Uso de props, PropTypes, CSS Modules, rutas y consumo de APIs con fetch.</p>
                </article>
            </div>
        </section>
    );
};
