import {createGameServer} from '../server/http.mjs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const port=Number(process.env.PORT||4173),host=process.env.HOST||'127.0.0.1';
const {server}=createGameServer(root);
server.listen(port,host,()=>console.log('NEXORA 2 running at http://'+host+':'+port));
