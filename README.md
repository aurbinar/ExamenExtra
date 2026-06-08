Para poder ejecutar el codigo, necesitas:

en primer lugar, clonar el repositorio con un git clone

una vez descargado en local, dirigirte a la carpeta donde se encuentra el proyecto, en caso de que no estes ahi ya y hacer un:

--  npm install

Esto se hace para descargar todos los paquetes necesarios.

Para ejecutar la aplicacion, simplemente haz un 

--  npm run dev

Nota:
Como estoy usando Windows, me daba algun que otro error al conectarme a la base de datos de mongo. Para resolver ese problema, he tenido que añadir
la dns a la que se conecta(la de google). Por lo que he tenido que añadir esta parte de codigo en el index.ts:

import dns from 'dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

La he dejado comentada para que no te de error al compilarlo en tu maquina.


Variables de entorno (.env)

MONGO_URL=mongodb+srv://aurbinar:alberto55@cluster0.7g3pqya.mongodb.net/
SUPER_SECRETO=alberto55