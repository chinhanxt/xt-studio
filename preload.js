const { contextBridge, ipcRenderer } = require('electron');

const on = (ch, cb) => {
  const h = (_e, d) => cb(d);
  ipcRenderer.on(ch, h);
  return () => ipcRenderer.removeListener(ch, h);
};

const api = {
  // --- Core Events ---
  onStatusUpdate: (cb) => on('status-update', cb),
  onAccountsUpdate: (cb) => on('accounts-update', cb),
  onVideoCompleted: (cb) => on('video-completed', cb),
  onCrmJobReceived: (cb) => on('crm-job-received', cb),
  onTaskUpdate: (cb) => on('task-update', cb),
  onMergeProgress: (cb) => on('merge-progress', cb),
  onStudioUpdate: (cb) => on('studio-update', cb),
  onComposeProgress: (cb) => on('compose-progress', cb),
  onProgress: (cb) => on('xt:progress', cb),

  // --- Accounts & Proxies ---
  openMuseLogin: () => ipcRenderer.invoke('open-muse-login'),
  logoutMuse: () => ipcRenderer.invoke('logout-muse'),
  checkMuseStatus: () => ipcRenderer.invoke('check-muse-status'),
  listAccounts: () => ipcRenderer.invoke('accounts-list'),
  addAccount: (name, provider) => ipcRenderer.invoke('account-add', name, provider),
  updateAccount: (id, patch) => ipcRenderer.invoke('account-update', id, patch),
  removeAccount: (id) => ipcRenderer.invoke('account-remove', id),
  loginAccount: (id) => ipcRenderer.invoke('account-login', id),
  showAccount: (id) => ipcRenderer.invoke('account-show', id),
  logoutAccount: (id) => ipcRenderer.invoke('account-logout', id),
  importAccountCookies: (id) => ipcRenderer.invoke('account-import-cookies', id),
  saveAccountSettings: (patch) => ipcRenderer.invoke('accounts-settings', patch),
  checkProxies: () => ipcRenderer.invoke('proxies-check'),
  checkAccountsQuota: (id) => ipcRenderer.invoke('accounts-check-quota', id),
  checkAccountsLogin: () => ipcRenderer.invoke('accounts-check-login'),

  // --- Studio, Tasks & Queue ---
  openOutputFolder: () => ipcRenderer.invoke('open-output-folder'),
  openMusicFolder: () => ipcRenderer.invoke('open-music-folder'),
  addMusic: (video) => ipcRenderer.invoke('add-music', video),
  getAppConfig: () => ipcRenderer.invoke('get-app-config'),
  submitTask: (input) => ipcRenderer.invoke('task-submit', input),
  listTasks: () => ipcRenderer.invoke('task-list'),
  cancelTask: (id) => ipcRenderer.invoke('task-cancel', id),
  retryTask: (id) => ipcRenderer.invoke('task-retry', id),
  removeTask: (id) => ipcRenderer.invoke('task-remove', id),
  resumeTasks: () => ipcRenderer.invoke('task-resume'),
  runTasks: (ids) => ipcRenderer.invoke('task-run', ids),
  stopAllTasks: () => ipcRenderer.invoke('task-stop-all'),
  clearFinishedTasks: () => ipcRenderer.invoke('task-clear-finished'),
  revealFile: (p) => ipcRenderer.invoke('reveal-file', p),
  getApiKey: (regenerate) => ipcRenderer.invoke('get-api-key', regenerate),
  queueLoad: () => ipcRenderer.invoke('queue-load'),
  queueSave: (data) => ipcRenderer.invoke('queue-save', data),

  // --- Merge, VieNeu TTS & Scene Compose ---
  mergeVideos: (pathsOrPayload, name, opts) => {
    if (Array.isArray(pathsOrPayload)) {
      return ipcRenderer.invoke('merge-videos', pathsOrPayload, name, opts);
    }
    return ipcRenderer.invoke('xt:merge-videos', pathsOrPayload);
  },
  vieneuVoices: () => ipcRenderer.invoke('vieneu-voices'),
  vieneuPreview: (payload) => ipcRenderer.invoke('vieneu-preview', payload),
  vieneuDubVideo: (payload) => ipcRenderer.invoke('vieneu-dub-video', payload),
  dubVideoVieneu: (payload) => ipcRenderer.invoke('vieneu-dub-video', payload),
  composeScenesVoice: (payload) => ipcRenderer.invoke('compose-scenes-voice', payload),

  // --- Assets (Characters, Bible, Projects) & Drama V5.1 ---
  getStudio: () => ipcRenderer.invoke('studio-get'),
  saveStudio: (patch) => ipcRenderer.invoke('studio-save', patch),
  addStudioImage: (src) => ipcRenderer.invoke('studio-add-image', src),
  listCharacters: () => ipcRenderer.invoke('studio-get').then(s => (s && s.characters) || []),
  verifyDrama: (spec, paths) => ipcRenderer.invoke('drama-verify', { spec, paths }),
  optimizePromptV51: (payload) => ipcRenderer.invoke('drama-optimize-v51', payload),
  scrapeAndAnalyzeLadi: (url, opts) => ipcRenderer.invoke('scrape-and-analyze-ladi', url, opts),
  addProject: (name) => ipcRenderer.invoke('project-add', name),
  updateProject: (id, patch) => ipcRenderer.invoke('project-update', id, patch),
  setProject: (id) => ipcRenderer.invoke('project-current', id),
  removeProject: (id) => ipcRenderer.invoke('project-remove', id),

  // --- Film Project v1 & Shot Board ---
  filmList: () => ipcRenderer.invoke('film-list'),
  filmGet: (id) => ipcRenderer.invoke('film-get', id),
  filmCreate: (payload) => ipcRenderer.invoke('film-create', payload),
  filmReplace: (id, changes, revision) => ipcRenderer.invoke('film-replace', id, changes, revision),
  filmMarkShot: (id, shotId, patch, revision) => ipcRenderer.invoke('film-mark-shot', id, shotId, patch, revision),
  filmImportDirector: (id, spec, revision) => ipcRenderer.invoke('film-import-director', id, spec, revision),
  filmChooseAsset: (id, characterId) => ipcRenderer.invoke('film-choose-asset', id, characterId),
  filmHoldShot: (id, shotId, revision) => ipcRenderer.invoke('film-hold-shot', id, shotId, revision),
  filmCheckDuplicate: (id, text) => ipcRenderer.invoke('film-check-duplicate', id, text),

  // --- AI Script Judge ---
  judgeScript: (specOrScenes) => ipcRenderer.invoke('script-judge', specOrScenes),
  judgeScriptPrompt: (text, genre) => ipcRenderer.invoke('script-judge-prompt', text, genre),

  // --- Facebook Reels & Settings ---
  fetchImageBase64: (url) => ipcRenderer.invoke('fetch-image-base64', url),
  getUserConfig: () => ipcRenderer.invoke('get-user-config'),
  saveUserConfig: (cfg) => ipcRenderer.invoke('save-user-config', cfg),
  fetchFbPages: (token) => ipcRenderer.invoke('fetch-fb-pages', token),
  verifyFbToken: (payload) => ipcRenderer.invoke('verify-fb-token', payload),
  publishFbReels: (payload) => ipcRenderer.invoke('publish-fb-reels', payload),
  selectVideoFile: () => ipcRenderer.invoke('select-video-file'),
  selectImageFile: (multi) => ipcRenderer.invoke('select-image-file', multi),
  getLibraryVideos: () => ipcRenderer.invoke('get-library-videos'),
  listLibrary: () => ipcRenderer.invoke('list-library'),
  trashFiles: (paths) => ipcRenderer.invoke('trash-files', paths),
  getSettings: () => ipcRenderer.invoke('get-settings'),
  saveSettings: (patch) => ipcRenderer.invoke('save-settings', patch),
  selectFolder: () => ipcRenderer.invoke('select-folder'),

  // --- Flow Builder ---
  flowGenerateProject: (input) => ipcRenderer.invoke('flow-generate-project', input),
  flowBuildScenePrompt: (scene, entities, opts) => ipcRenderer.invoke('flow-build-scene-prompt', { scene, entities, opts }),
  flowChatGptHelper: (input) => ipcRenderer.invoke('flow-chatgpt-helper', input),
  flowParseExternal: (payload) => ipcRenderer.invoke('flow-parse-external', payload),
  flowExtractEndFrame: (videoPath) => ipcRenderer.invoke('flow-extract-end-frame', videoPath),
  flowStateLoad: () => ipcRenderer.invoke('flow-state-load'),
  flowStateSave: (data) => ipcRenderer.invoke('flow-state-save', data),

  // --- Toolkit ---
  pickFile: (opts) => ipcRenderer.invoke('xt:pick-file', opts),
  pickFiles: (opts) => ipcRenderer.invoke('xt:pick-files', opts),
  pickFolder: () => ipcRenderer.invoke('xt:pick-folder'),
  openPath: (targetPath) => ipcRenderer.invoke('xt:open-path', targetPath),
  getDefaultOutputDir: () => ipcRenderer.invoke('xt:get-output-dir'),
  pathsExist: (paths) => ipcRenderer.invoke('xt:paths-exist', paths),
  checkEnvironment: () => ipcRenderer.invoke('xt:env-check'),
  listOutputs: (dirPath) => ipcRenderer.invoke('xt:list-outputs', dirPath),
  deleteFile: (filePath) => ipcRenderer.invoke('xt:delete-file', filePath),

  analyzeEduVideo: (videoPath) => ipcRenderer.invoke('xt:edu-analyze', videoPath),
  translateLines: (lines, targetLang) => ipcRenderer.invoke('xt:edu-translate', { lines, targetLang }),
  renderEduVideo: (payload) => ipcRenderer.invoke('xt:edu-render', payload),

  parseNovelScript: (payload) => ipcRenderer.invoke('xt:story-parse', payload),
  renderStoryVideo: (payload) => ipcRenderer.invoke('xt:story-render', payload),
  renderInstantWithCleanTemplate: (payload) => ipcRenderer.invoke('xt:render-instant-clean', payload),
  listCleanTemplates: () => ipcRenderer.invoke('xt:list-clean-templates'),
  generateAiScenes: (payload) => ipcRenderer.invoke('xt:story-to-xt', payload),

  downloadViralVideo: (payload) => ipcRenderer.invoke('xt:viral-download', payload),
  renderViralRemix: (payload) => ipcRenderer.invoke('xt:viral-render', payload),
  listAiScenes: () => ipcRenderer.invoke('xt:list-ai-scenes'),

  toolkitTranslateSrt: (payload) => ipcRenderer.invoke('xt:toolkit-translate-srt', payload),
  toolkitDubTrack: (payload) => ipcRenderer.invoke('xt:toolkit-dub-track', payload),
  toolkitGetVoices: () => ipcRenderer.invoke('xt:toolkit-get-voices'),
  toolkitProbeVideo: (videoPath) => ipcRenderer.invoke('xt:toolkit-probe-video', videoPath),
  toolkitDetectScenes: (payload) => ipcRenderer.invoke('xt:toolkit-detect-scenes', payload),
  toolkitPlanSegments: (payload) => ipcRenderer.invoke('xt:toolkit-plan-segments', payload),
  toolkitCutExport: (payload) => ipcRenderer.invoke('xt:toolkit-cut-export', payload),
  toolkitMergeCuts: (payload) => ipcRenderer.invoke('xt:toolkit-merge-cuts', payload),
  editList: () => ipcRenderer.invoke('xt:edit-list'),
  editNew: (name) => ipcRenderer.invoke('xt:edit-new', name),
  editLoad: (id) => ipcRenderer.invoke('xt:edit-load', id),
  editSave: (project) => ipcRenderer.invoke('xt:edit-save', project),
  editDelete: (id) => ipcRenderer.invoke('xt:edit-delete', id),
  editProbe: (files) => ipcRenderer.invoke('xt:edit-probe', files),
  editWave: (payload) => ipcRenderer.invoke('xt:edit-wave', payload),
  psyncBuild: (project) => ipcRenderer.invoke('xt:psync-build', project),
  psyncParse: (payload) => ipcRenderer.invoke('xt:psync-parse', payload),
  saveText: (payload) => ipcRenderer.invoke('xt:save-text', payload),
  editExport: (payload) => ipcRenderer.invoke('xt:edit-export', payload),
  editPreview: (payload) => ipcRenderer.invoke('xt:edit-preview', payload),
  onEditExportProgress: (cb) => on('xt:progress', (d) => { if (d && d.channel === 'edit-export') cb(d); }),
  toolkitTrimVideo: (payload) => ipcRenderer.invoke('xt:toolkit-trim-video', payload),
  toolkitSplitVideo: (payload) => ipcRenderer.invoke('xt:toolkit-split-video', payload),
  toolkitExtractAudio: (videoPath) => ipcRenderer.invoke('xt:toolkit-extract-audio', videoPath),
  toolkitTtsNormalize: (payload) => ipcRenderer.invoke('xt:toolkit-tts-normalize', payload),
  toolkitTtsParseTimed: (payload) => ipcRenderer.invoke('xt:toolkit-tts-parse-timed', payload),
  toolkitTtsReadTxt: (filePath) => ipcRenderer.invoke('xt:toolkit-tts-read-txt', filePath),
  toolkitTtsGenerate: (payload) => ipcRenderer.invoke('xt:toolkit-tts-generate', payload),
  toolkitTtsCatalog: () => ipcRenderer.invoke('xt:tts-catalog'),
  toolkitTtsPreview: (payload) => ipcRenderer.invoke('xt:tts-preview', payload),

  fbGetConfig: () => ipcRenderer.invoke('get-user-config'),
  fbSaveConfig: (cfg) => ipcRenderer.invoke('save-user-config', cfg),
  fbFetchPages: (token) => ipcRenderer.invoke('fetch-fb-pages', token),
  fbVerifyToken: (payload) => ipcRenderer.invoke('verify-fb-token', payload),
  fbPublishReel: (payload) => ipcRenderer.invoke('publish-fb-reels', payload),

  feat: (name, payload) => ipcRenderer.invoke('feat:' + name, payload),
  zoom: (action) => ipcRenderer.invoke('xt:zoom', action),
  onZoomChanged: (cb) => on('xt:zoom-changed', cb)
};

contextBridge.exposeInMainWorld('xt', api);
contextBridge.exposeInMainWorld('electronAPI', api);
