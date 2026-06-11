import styles from './contacto.module.css';

export const Contacto = () => {
    return (
        <section className={styles.contactoPage}>
            <h1>Contacto</h1>

            <p>
                Bienvenido a la sección de contacto de esta aplicación desarrollada
                como parte de la asignatura de Programación Integrativa de Componentes Web.
                Este proyecto tiene como finalidad aplicar conocimientos relacionados
                con React, componentes reutilizables, navegación mediante rutas,
                manejo de estados, estilos con CSS Modules y consumo de APIs externas,
                permitiendo fortalecer las habilidades de desarrollo web moderno.
            </p>

            <div className={styles.contactoBox}>
                <h2>Información Académica</h2>
                <p><strong>Institución:</strong> Universidad de las Fuerzas Armadas ESPE</p>
                <p><strong>Asignatura:</strong> Programación Integrativa de Componentes Web</p>
                <p><strong>Docente:</strong> Kevin Chukitarco</p>
                <p><strong>Semestre:</strong> Sexto</p>
                <p><strong>Proyecto:</strong> Aplicación React con Componentes Reutilizables</p>
            </div>

            <div className={styles.contactoBox}>
                <h2>Datos del Estudiante</h2>
                <p><strong>Nombre:</strong> Kelvin Quezada</p>
                <p><strong>Teléfono:</strong> 0997897362</p>
                <p><strong>Ciudad:</strong> Santo Domingo, Ecuador</p>
                <p><strong>Tecnologías utilizadas:</strong> React, JavaScript, HTML5, CSS Modules y React Router.</p>
            </div>

            <div className={styles.contactoBox}>
                <h2>Descripción del Proyecto</h2>
                <p>
                    La aplicación fue desarrollada con el propósito de demostrar la
                    creación de interfaces modernas utilizando React. Se implementan
                    componentes reutilizables, navegación entre páginas, estilos
                    modulares y consumo de servicios web externos para obtener y
                    mostrar información dinámica al usuario.
                </p>

                <p>
                    Este proyecto constituye una práctica académica orientada al
                    fortalecimiento de competencias en el desarrollo de aplicaciones
                    web modernas, promoviendo buenas prácticas de programación,
                    organización de componentes y diseño de interfaces interactivas.
                </p>
            </div>
        </section>
    );
};