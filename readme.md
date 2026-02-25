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

Interview GPT es un proyecto compuesto por tres repositorios:

- **Interfaz Web (UI)**: [EL-BID/Interview-GPT-UI](https://github.com/EL-BID/Interview-GPT-UI)
- **Backend**: [EL-BID/Interview-GPT-backend](https://github.com/EL-BID/Interview-GPT-backend)
- **AI API**: [EL-BID/Interview-GPT-AI-API](https://github.com/EL-BID/Interview-GPT-AI-API)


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
- **Node.js** v16.x 
- **npm** v8  
- **Git** v2.34 o superior (para clonar el repositorio)


### 3.2 Instalación de dependencias

* git clone https://github.com/EL-BID/Interview-GPT-UI
* create a file .env following ""example.env""
* cd interview-gpt/webapp

* npm install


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
License.md

---------------------------

# Interview GPT

**Helps teams to collect qualitative data through conversational interviewing

---

## Table of contents

1. [What is Interview GPT](#what-is-interview-gpt)
2. [Main features](#main-features-principal-features)
3. [Installation guide](#installation-guide)
   - 3.1 Operating system requirements](#31-operating-system-requirements)
   - 3.2 Installing dependencies](#33-installing-dependencies)
   - 3.3 Execution-in-development](#34-execution-in-development)
4. [Deployment for production](#deployment-for-production)
5. [Contributions](#contributions)
6. [Authors](#authors)
7. [License](#license)

---

## What is Interview GPT?

Interview GPT is a web application developed with React and TypeScript, designed to facilitate the collection of qualitative data through conversational experiences. It offers two modes of interaction:

- Chat: all questions and answers appear in a continuous thread.
- Sequential: each question is displayed separately, helping the respondent to focus on a single item at a time.

The platform takes a mobile-first approach, optimized so users can complete interviews from any device. In addition:

- Allows you to respond by text or using the microphone.
- At the end, it displays an analysis configured by the administrator, based on the answers.
- It has an administration panel with the results grouped by interview, chart with the progress of the completed interviews with respect to the created ones, and live chat to deepen the findings.

Interview GPT includes 3 repositories:

- **Web Interface (UI)**: [EL-BID/Interview-GPT-UI](https://github.com/EL-BID/Interview-GPT-UI)
- **Backend**: [EL-BID/Interview-GPT-backend](https://github.com/EL-BID/Interview-GPT-backend)
- **AI API**: [EL-BID/Interview-GPT-AI-API](https://github.com/EL-BID/Interview-GPT-AI-API)

---

## Main features

- Two interview modes: chat and sequential.
- Text or voice responses.
- Automatic analysis at the end of each interview.
- Panel for administrators.
- Live chat for follow-up and assistance for the administrator.
- Analysis of results with insights for the administrator.
- Mobile-first: responsive interface.

---

## Installation guide

### 3.1 Operating system requirements

- **macOS**, **Windows 10/11** or any modern **Linux** distribution  
- **Node.js** v16.x 
- npm** v8  
- **Git** v2.34 or higher (to clone the repository)


### 3.2 Installing dependencies

* git clone https://github.com/EL-BID/Interview-GPT-UI
* cd interview-gpt/webapp

* npm install


### 3.3 Running in development

npm start

The application will open at http://localhost:3000.

### 3.4 Production deployment

npm run build

The output will be generated in the build/ folder, ready to serve with your favorite static server (e.g., Nginx, Firebase Hosting).

### 3.5 Configuration

The operation of the project depends on the configuration of environment variables to set the location of the Backend (API) and the authentication for the administrative module. The configuration is done by creating an .env file in the root directory (see .env.example file for an example of this file).

### 3.6 Authentication

Currently, the project only supports authentication via Microsoft Entra ID (Azure Active Directory). This authentication and access token management is done via Microsoft's MSAL library.


## Contributions

Thank you for your interest in improving Interview GPT.

We do not currently accept direct pull requests to this repository. However, if you wish to explore the code, develop new features or propose improvements, we encourage you to create your own version of the project (by fork or cloning).

If you have suggestions, detected a bug or want to share an improvement proposal, feel free to write to us at:  
**techlab@iadb.org**

We will be happy to hear your ideas and collaborate in its development.


## Authors

Alejandra Pérez Ortega

Jhoselyn Pajuelo Villanueva

Ignacio Cerrato

José Daniel Zárate



## License
License.md


## Acknowledgments / Reconocimientos

**Copyright © [2025]. Inter-American Development Bank ("IDB"). Authorized Use.**  
The procedures and results obtained based on the execution of this software are those programmed by the developers and do not necessarily reflect the views of the IDB, its Board of Executive Directors or the countries it represents.

**Copyright © [2025]. Banco Interamericano de Desarrollo ("BID"). Uso Autorizado.**  
Los procedimientos y resultados obtenidos con la ejecución de este software son los programados por los desarrolladores y no reflejan necesariamente las opiniones del BID, su Directorio Ejecutivo ni los países que representa.

### Support and Usage Documentation / Documentación de Soporte y Uso

**Copyright © [2025]. Inter-American Development Bank ("IDB").** The Support and Usage Documentation is licensed under the Creative Commons License CC-BY 4.0 license. The opinions expressed in the Support and Usage Documentation are those of its authors and do not necessarily reflect the opinions of the IDB, its Board of Executive Directors, or the countries it represents.

**Copyright © [2025]. Banco Interamericano de Desarrollo (BID).** La Documentación de Soporte y Uso está licenciada bajo la licencia Creative Commons CC-BY 4.0. Las opiniones expresadas en la Documentación de Soporte y Uso son las de sus autores y no reflejan necesariamente las opiniones del BID, su Directorio Ejecutivo ni los países que representa.

### AI-Powered Services Disclaimer / Exención de responsabilidad por Servicios Impulsados por IA

The Software may include features which use, are powered by, or are an artificial intelligence system (“AI-Powered Services”), and as a result, the services provided via the Software may not be completely error-free or up to date. Additionally, the User acknowledges that due to the incorporation of AI-Powered Services in the Software, the Software may not dynamically (in “real time”) retrieve information and that, consequently, the output provided to the User may not account for events, updates, or other facts that have occurred or become available after the Software was trained. Accordingly, the User acknowledges that the use of the Software, and that any actions taken or reliance on such products, are at the User’s own risk, and the User acknowledges that the User must independently verify any information provided by the Software.

El Software puede incluir funciones que utilizan, están impulsadas por o son un sistema de inteligencia artificial (“Servicios Impulsados por IA”) y, como resultado, los servicios proporcionados a través del Software pueden no estar completamente libres de errores ni actualizados. Además, el Usuario reconoce que, debido a la incorporación de Servicios Impulsados por IA en el Software, este puede no recuperar información dinámicamente (en “tiempo real”) y que, en consecuencia, la información proporcionada al Usuario puede no reflejar eventos, actualizaciones u otros hechos que hayan ocurrido o estén disponibles después del entrenamiento del Software. En consecuencia, el Usuario reconoce que el uso del Software, y que cualquier acción realizada o la confianza depositada en dichos productos, se realiza bajo su propio riesgo, y reconoce que debe verificar de forma independiente cualquier información proporcionada por el Software.