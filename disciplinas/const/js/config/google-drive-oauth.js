/** OAuth Web público compartilhado entre os aplicativos de estudo; backups separados por identidade. */
import { APP_ID, APP_NAME } from './identity.js';
export const DRIVE_OAUTH_CONFIG = Object.freeze({
  enabled: false,
  clientId: '', // Credencial pública existente; nunca inserir segredo ou token.
  folderName: APP_NAME,
  fileName: APP_NAME + '-progresso.json',
  appProperties: Object.freeze({ appId: APP_ID })
});
