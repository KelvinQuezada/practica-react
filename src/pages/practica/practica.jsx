import styles from './practica.module.css';
import profesor from '../../assets/profesor.jpg';

export const Practica = () => {
    return (
        <section className={styles.practicaPage}>
            <h1>Acerca del Docente</h1>

            <img
                className={styles.practicaImg}
                src={profesor}
                alt="Docente Kevin Chukitarco"
            />

            <p>
                El Ingeniero Kevin Chukitarco es docente de la Universidad de las
                Fuerzas Armadas ESPE y se desempeña en el área de tecnologías de la
                información y desarrollo de software. Su labor académica está orientada
                a fortalecer las competencias técnicas y profesionales de los estudiantes
                mediante el aprendizaje práctico y el desarrollo de proyectos reales.
            </p>

            <p>
                Dentro de la asignatura Programación Integrativa de Componentes Web,
                el docente guía a los estudiantes en el aprendizaje de tecnologías
                modernas para el desarrollo de aplicaciones web, fomentando el uso de
                herramientas actuales como React, JavaScript, HTML5, CSS y el consumo
                de servicios web mediante APIs.
            </p>

            <p>
                Su metodología de enseñanza promueve la participación activa,
                el trabajo colaborativo y la aplicación de buenas prácticas de
                programación, permitiendo que los estudiantes desarrollen soluciones
                tecnológicas eficientes, escalables y alineadas con las necesidades
                actuales de la industria del software.
            </p>

            <ul className={styles.practicaLista}>
                <li>Docente de Programación Integrativa de Componentes Web.</li>
                <li>Especialista en desarrollo de aplicaciones web modernas.</li>
                <li>Promotor de buenas prácticas de programación.</li>
                <li>Fomenta el aprendizaje basado en proyectos.</li>
                <li>Impulsa el uso de tecnologías innovadoras en el aula.</li>
            </ul>

            <p>
                Gracias a su orientación académica, los estudiantes adquieren
                conocimientos sólidos en el diseño e implementación de aplicaciones
                web, fortaleciendo habilidades de análisis, desarrollo, trabajo en
                equipo y resolución de problemas mediante el uso de herramientas
                tecnológicas actuales.
            </p>

            <p>
                La presente práctica ha sido desarrollada como parte de las actividades
                académicas de la asignatura, aplicando conceptos relacionados con
                componentes reutilizables, navegación mediante React Router, estilos
                modulares y consumo de datos desde servicios externos, contribuyendo
                al fortalecimiento de las competencias profesionales de los futuros
                ingenieros en software.
            </p>
        </section>
    );
};