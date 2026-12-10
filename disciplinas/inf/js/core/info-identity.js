/** INFO-ESTUDO — identidade exclusiva do aplicativo (Fase B).
 * NÃO migrar automaticamente dados de outros aplicativos ou reutilizar seus destinos.
 * Esquema v3 conserva o contrato do motor; appId e storageKey distinguem os produtos.
 */
export const INFO_IDENTITY = Object.freeze({
  appId: 'estudo-integrado-inf',
  appName: 'INFO-ESTUDO',
  subtitle: 'Informática para Concursos',
  appVersion: '2.0.0',
  schemaVersion: 3,
  storageKey: 'estudoIntegrado.inf.v1.state',
  recoveryKey: 'estudoIntegrado.inf.v1.state.preRestoreRecovery',
  themeKey: 'estudoIntegrado.ui.theme',
  backupFormat: 'estudo-integrado-inf-progress-backup',
  driveFolder: 'INFO-ESTUDO',
  driveFile: 'INFO-ESTUDO-progresso.json'
});
