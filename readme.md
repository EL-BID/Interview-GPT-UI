# Interview GPT

**Ayuda a los equipos a recopilar datos cualitativos mediante entrevistas conversacionales**

---

## Índice

1. [¿Qué es Interview GPT?](#qué-es-interview-gpt)  
2. [Características principales](#características-principales)  
3. [Guía de instalación](#guía-de-instalación)  
   - [3.1 Requisitos del sistema operativo](#31-requisitos-del-sistema-operativo)  
   - [3.2 Instalación de dependencias](#33-instalación-de-dependencias)  
   - [3.3 Ejecución en desarrollo](#34-ejecución-en-desarrollo)  
4. [Despliegue para producción](#despliegue-para-producción)  
5. [Contribuciones](#contribuciones)  
6. [Autores](#autores)  
7. [Licencia](#licencia)  

---

## ¿Qué es Interview GPT?

Interview GPT es una aplicación web desarrollada con React y TypeScript, diseñada para facilitar la recolección de datos cualitativos a través de experiencias conversacionales. Ofrece dos modos de interacción:

- Chat: todas las preguntas y respuestas aparecen en un hilo continuo.
- Secuencial: cada pregunta se muestra por separado, ayudando al entrevistado a centrarse en un sólo ítem a la vez.

La plataforma adopta un enfoque mobile-first, optimizado para que los usuarios puedan completar entrevistas desde cualquier dispositivo. Además:

- Permite responder por texto o usando el micrófono.
- Al finalizar, muestra un análisis configurado por el administrador, basado en las respuesta.
- Dispone de un panel de administración con los resultados agrupados por entrevista, chart con el avance de las entrevistas llenadas con respecto a las creadas, y chat en vivo para profundizar en hallazgos.

---

## Características principales

- Dos modos de entrevista: chat y secuencial.
- Respuestas por texto o voz.
- Análisis automático al finalizar cada entrevista.
- Panel para administradores.
- Chat en vivo para seguimiento y asistencia para el administrador.
- Analisis sobre los resultados con insights para el administrador.
- Mobile-first: interfaz responsiva.

---

## Guía de instalación

### 3.1 Requisitos del sistema operativo

- **macOS**, **Windows 10/11** o cualquier distribución moderna de **Linux**  
- **Node.js** v18.x o superior  
- **npm** v9+  
- **Git** v2.34 o superior (para clonar el repositorio)


### 3.2 Instalación de dependencias

git clone https://github.com/iadb/interview-gpt.git
cd interview-gpt/webapp

npm install


### 3.3 Ejecución en desarrollo

npm start

Se abrirá la aplicación en http://localhost:3000.

### 3.4 Despliegue para producción

npm run build

El resultado se generará en la carpeta build/, listo para servir con tu servidor estático favorito (e.g., Nginx, Firebase Hosting).


### 3.5 Configuración

El funcionamiento del proyecto depende de la configuración de variables de ambiente para establecer la ubicación del Backend (API) y la autenticación para el módulo administrativo. La configuración se hace creando un archivo .env en el directorio raíz (ver archivo .env.example para ver un ejemplo de este archivo).

### 3.6 Autenticación

Actualmente, el proyecto solamente soporta autenticación vía Microsoft Entra ID (Azure Active Directory). Esta autenticación y gestión de tokens de acceso se realiza mediante la librería de MSAL de Microsoft.


## Contributions

Gracias por tu interés en mejorar Interview GPT.

Actualmente no aceptamos pull requests directos a este repositorio. Sin embargo, si deseas explorar el código, desarrollar nuevas funcionalidades o proponer mejoras, te animamos a crear tu propia versión del proyecto (mediante fork o clonación).

Si tienes sugerencias, detectaste algún error o deseas compartir una propuesta de mejora, no dudes en escribirnos a:  
**techlab@iadb.org**

Estaremos encantados de conocer tus ideas y colaborar en su desarrollo.


## Autores

Alejandra Pérez Ortega

Jhoselyn Pajuelo Villanueva

Ignacio Cerrato

José Daniel Zárate



## Licencia
Este proyecto está bajo la Licencia MIT. Consulta el archivo LICENSE para más detalles.





