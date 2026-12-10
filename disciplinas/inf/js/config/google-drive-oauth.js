import { INFO_IDENTITY } from '../core/info-identity.js';
/** INFO-ESTUDO — configuração pública; nunca inserir client secret ou token. */
export const DRIVE_OAUTH_CONFIG = Object.freeze({
  // Mesmo Client ID público; confirme no Google Cloud se a origem publicada está autorizada.
  clientId: '',
  folderName: INFO_IDENTITY.driveFolder,
  fileName: INFO_IDENTITY.driveFile
});
