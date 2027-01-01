// Keep the sidebar date current, including when the app stays open overnight.
(() => {
  const element = document.getElementById('sidebarDate');
  if (!element) return;
  const formatter = new Intl.DateTimeFormat(document.documentElement.lang || 'da', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
  let timer;
  function refresh() {
    const now = new Date();
    element.dateTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    element.textContent = formatter.format(now);
    clearTimeout(timer);
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    timer = setTimeout(refresh, midnight.getTime() - now.getTime());
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh();
  });
  refresh();
})();

const els = {
  grid: document.getElementById("galleryGrid"),
  topbar: document.getElementById("topbar"),
  searchShell: document.getElementById("searchShell"),
  searchToggleBtn: document.getElementById("searchToggleBtn"),
  search: document.getElementById("searchInput"),
  sort: document.getElementById("sortSelect"),
  timelineHeaderActions: document.getElementById("timelineHeaderActions"),
  scanBtn: document.getElementById("scanBtn"),
  rescanBtn: document.getElementById("rescanBtn"),
  rethumbBtn: document.getElementById("rethumbBtn"),
  fixThumbsBtn: document.getElementById("fixThumbsBtn"),
  maintenanceStatus: document.getElementById("maintenanceStatus"),
  stopAllProcessesBtn: document.getElementById("stopAllProcessesBtn"),
  clearIndexBtn: document.getElementById("clearIndexBtn"),
  factoryResetBtn: document.getElementById("factoryResetBtn"),
  appUpdateTitle: document.getElementById("appUpdateTitle"),
  appUpdateBranchLabel: document.getElementById("appUpdateBranchLabel"),
  appUpdateCurrentLabel: document.getElementById("appUpdateCurrentLabel"),
  appUpdateRemoteLabel: document.getElementById("appUpdateRemoteLabel"),
  appUpdateStateLabel: document.getElementById("appUpdateStateLabel"),
  appUpdateBranch: document.getElementById("appUpdateBranch"),
  appUpdateCurrent: document.getElementById("appUpdateCurrent"),
  appUpdateRemote: document.getElementById("appUpdateRemote"),
  appUpdateState: document.getElementById("appUpdateState"),
  appUpdateAutoCheckToggle: document.getElementById("appUpdateAutoCheckToggle"),
  appUpdateAutoCheckText: document.getElementById("appUpdateAutoCheckText"),
  appUpdateIntervalLabel: document.getElementById("appUpdateIntervalLabel"),
  appUpdateIntervalInput: document.getElementById("appUpdateIntervalInput"),
  appUpdateSettingsSaveBtn: document.getElementById("appUpdateSettingsSaveBtn"),
  appUpdateAutoMeta: document.getElementById("appUpdateAutoMeta"),
  appUpdateCheckBtn: document.getElementById("appUpdateCheckBtn"),
  appUpdateStartBtn: document.getElementById("appUpdateStartBtn"),
  appUpdateStatus: document.getElementById("appUpdateStatus"),
  appUpdateProgress: document.getElementById("appUpdateProgress"),
  appUpdatePhaseLabel: document.getElementById("appUpdatePhaseLabel"),
  appUpdatePhase: document.getElementById("appUpdatePhase"),
  appUpdateProgressMeta: document.getElementById("appUpdateProgressMeta"),
  appUpdateProgressTrack: document.getElementById("appUpdateProgressTrack"),
  appUpdateProgressBar: document.getElementById("appUpdateProgressBar"),
  appUpdateLog: document.getElementById("appUpdateLog"),
  appUpdateChoiceModal: document.getElementById("appUpdateChoiceModal"),
  appUpdateChoiceTitle: document.getElementById("appUpdateChoiceTitle"),
  appUpdateChoiceText: document.getElementById("appUpdateChoiceText"),
  appUpdateChoiceClose: document.getElementById("appUpdateChoiceClose"),
  appUpdateChoiceCleanupBtn: document.getElementById("appUpdateChoiceCleanupBtn"),
  appUpdateChoiceFastBtn: document.getElementById("appUpdateChoiceFastBtn"),
  aiIngestToggle: document.getElementById("aiIngestToggle"),
  aiIngestToggleText: document.getElementById("aiIngestToggleText"),
  aiPanelTitle: document.getElementById("aiPanelTitle"),
  aiEmbedTitle: document.getElementById("aiEmbedTitle"),
  aiEmbedDesc: document.getElementById("aiEmbedDesc"),
  aiDescTitle: document.getElementById("aiDescTitle"),
  aiDescDesc: document.getElementById("aiDescDesc"),
  aiDescModelLabel: document.getElementById("aiDescModelLabel"),
  aiDescribeToggle: document.getElementById("aiDescribeToggle"),
  aiDescribeToggleText: document.getElementById("aiDescribeToggleText"),
  aiDescribeForceStopBtn: document.getElementById("aiDescribeForceStopBtn"),
  aiDescribeRerunBtn: document.getElementById("aiDescribeRerunBtn"),
  aiDescribeClearBtn: document.getElementById("aiDescribeClearBtn"),
  aiDescribeLocalControls: document.getElementById("aiDescribeLocalControls"),
  aiDescribeModelRow: document.getElementById("aiDescribeModelRow"),
  aiDescExternalToggle: document.getElementById("aiDescExternalToggle"),
  aiDescExternalToggleText: document.getElementById("aiDescExternalToggleText"),
  aiDescExternalChooseBtn: document.getElementById("aiDescExternalChooseBtn"),
  aiDescExternalInfo: document.getElementById("aiDescExternalInfo"),
  hardwareUnloadQwenBtn: document.getElementById('hardwareUnloadQwenBtn'),
  hardwareStatus: document.getElementById('hardwareStatus'),
  aiDescribeModelSelect: document.getElementById("aiDescribeModelSelect"),
  aiDescribeStatus: document.getElementById("aiDescribeStatus"),
  aiDescribeRuntime: document.getElementById("aiDescribeRuntime"),
  aiFacesTitle: document.getElementById("aiFacesTitle"),
  aiFacesDesc: document.getElementById("aiFacesDesc"),
  aiEmbedRuntime: document.getElementById("aiEmbedRuntime"),
  aiFacesRuntime: document.getElementById("aiFacesRuntime"),
  aiStatus: document.getElementById("aiStatus"),
  facesToggle: document.getElementById("facesToggle"),
  facesToggleText: document.getElementById("facesToggleText"),
  facesVideoToggle: document.getElementById('facesVideoToggle'),
  facesVideoInterval: document.getElementById('facesVideoInterval'),
  facesVideoIntervalSave: document.getElementById('facesVideoIntervalSave'),
  facesVideoToggleText: document.getElementById('facesVideoToggleText'),
  facesStatus: document.getElementById("facesStatus"),
  aiIngestThrottleInput: document.getElementById("aiIngestThrottleInput"),
  facesThrottleInput: document.getElementById("facesThrottleInput"),
  aiPerfPresetLow: document.getElementById("aiPerfPresetLow"),
  aiPerfPresetNormal: document.getElementById("aiPerfPresetNormal"),
  aiPerfPresetFast: document.getElementById("aiPerfPresetFast"),
  aiPerfSaveBtn: document.getElementById("aiPerfSaveBtn"),
  aiPerfStatus: document.getElementById("aiPerfStatus"),
  uploadWorkflowTitle: document.getElementById("uploadWorkflowTitle"),
  uploadWorkflowDesc: document.getElementById("uploadWorkflowDesc"),
  uploadWorkflowModeGentle: document.getElementById("uploadWorkflowModeGentle"),
  uploadWorkflowModeAggressive: document.getElementById("uploadWorkflowModeAggressive"),
  uploadWorkflowGentleTitle: document.getElementById("uploadWorkflowGentleTitle"),
  uploadWorkflowGentleDesc: document.getElementById("uploadWorkflowGentleDesc"),
  uploadWorkflowAggressiveTitle: document.getElementById("uploadWorkflowAggressiveTitle"),
  uploadWorkflowAggressiveDesc: document.getElementById("uploadWorkflowAggressiveDesc"),
  uploadWorkflowExtraInfo: document.getElementById("uploadWorkflowExtraInfo"),
  uploadWorkflowBatchSize: document.getElementById("uploadWorkflowBatchSize"),
  uploadWorkflowSaveBtn: document.getElementById("uploadWorkflowSaveBtn"),
  uploadWorkflowStatus: document.getElementById("uploadWorkflowStatus"),
  fileTypesTitle: document.getElementById("fileTypesTitle"),
  fileTypesDesc: document.getElementById("fileTypesDesc"),
  fileTypeInput: document.getElementById("fileTypeInput"),
  fileTypeAddBtn: document.getElementById("fileTypeAddBtn"),
  fileTypeResetBtn: document.getElementById("fileTypeResetBtn"),
  fileTypeSaveBtn: document.getElementById("fileTypeSaveBtn"),
  fileTypeAllowedList: document.getElementById("fileTypeAllowedList"),
  fileTypeBlockedTitle: document.getElementById("fileTypeBlockedTitle"),
  fileTypeBlockedDesc: document.getElementById("fileTypeBlockedDesc"),
  fileTypeBlockedList: document.getElementById("fileTypeBlockedList"),
  fileTypeStatus: document.getElementById("fileTypeStatus"),
  heicConvertToggle: document.getElementById("heicConvertToggle"),
  heicKeepToggle: document.getElementById("heicKeepToggle"),
  heicStatus: document.getElementById("heicStatus"),
  rawConvertToggle: document.getElementById("rawConvertToggle"),
  rawKeepToggle: document.getElementById("rawKeepToggle"),
  rawStatus: document.getElementById("rawStatus"),
  movConvertToggle: document.getElementById("movConvertToggle"),
  movKeepToggle: document.getElementById("movKeepToggle"),
  movDeviceSelect: document.getElementById("movDeviceSelect"),
  movConcurrencySelect: document.getElementById("movConcurrencySelect"),
  movDeviceInfo: document.getElementById("movDeviceInfo"),
  movStatus: document.getElementById("movStatus"),
  videoSettingsTitle: document.getElementById("videoSettingsTitle"),
  videoSettingsDesc: document.getElementById("videoSettingsDesc"),
  videoAutoplayToggle: document.getElementById("videoAutoplayToggle"),
  videoAutoplayToggleText: document.getElementById("videoAutoplayToggleText"),
  videoSettingsStatus: document.getElementById("videoSettingsStatus"),
  movBulkConvertBtn: document.getElementById("movBulkConvertBtn"),
  rawBulkConvertBtn: document.getElementById("rawBulkConvertBtn"),
  heicBulkConvertBtn: document.getElementById("heicBulkConvertBtn"),
  mapperTools: document.getElementById("mapperTools"),
  mapperHeaderActions: document.getElementById("mapperHeaderActions"),
  mapperCurrentPath: document.getElementById("mapperCurrentPath"),
  mapperUpBtn: document.getElementById("mapperUpBtn"),
  mapperSearchShell: document.getElementById("mapperSearchShell"),
  mapperSearchToggleBtn: document.getElementById("mapperSearchToggleBtn"),
  mapperSearchInput: document.getElementById("mapperSearchInput"),
  mapperSortSelect: document.getElementById("mapperSortSelect"),
  mapperHeaderMenu: document.getElementById("mapperHeaderMenu"),
  mapperHeaderEditAction: document.getElementById("mapperHeaderEditAction"),
  mapperHeaderShareAction: document.getElementById("mapperHeaderShareAction"),
  mapperHeaderUploadAction: document.getElementById("mapperHeaderUploadAction"),
  mapperHeaderSortNewestAction: document.getElementById("mapperHeaderSortNewestAction"),
  mapperHeaderSortOldestAction: document.getElementById("mapperHeaderSortOldestAction"),
  mapperHeaderCreateAction: document.getElementById("mapperHeaderCreateAction"),
  mapperHeaderRenameAction: document.getElementById("mapperHeaderRenameAction"),
  mapperHeaderRefreshPreviewsAction: document.getElementById("mapperHeaderRefreshPreviewsAction"),
  mapperContextMenu: document.getElementById("mapperContextMenu"),
  mapperThumbnailPickerModal: document.getElementById("mapperThumbnailPickerModal"),
  mapperThumbnailPickerTitle: document.getElementById("mapperThumbnailPickerTitle"),
  mapperThumbnailPickerHint: document.getElementById("mapperThumbnailPickerHint"),
  mapperThumbnailPickerClose: document.getElementById("mapperThumbnailPickerClose"),
  mapperThumbnailPickerGrid: document.getElementById("mapperThumbnailPickerGrid"),
  mapperThumbnailPickerStatus: document.getElementById("mapperThumbnailPickerStatus"),
  mapperThumbnailPickerCancel: document.getElementById("mapperThumbnailPickerCancel"),
  mapperThumbnailPickerSave: document.getElementById("mapperThumbnailPickerSave"),
  momentPlayerOverlay: document.getElementById("momentPlayerOverlay"),
  momentPlayerProgress: document.getElementById("momentPlayerProgress"),
  momentPlayerCloseBtn: document.getElementById("momentPlayerCloseBtn"),
  momentPlayerStage: document.getElementById("momentPlayerStage"),
  momentPlayerPrevZone: document.getElementById("momentPlayerPrevZone"),
  momentPlayerNextZone: document.getElementById("momentPlayerNextZone"),
  momentPlayerFooterTitle: document.getElementById("momentPlayerFooterTitle"),
  momentPlayerVideoBtn: document.getElementById("momentPlayerVideoBtn"),
  mapperEditBtn: document.getElementById("mapperEditBtn"),
  mapperDeleteBtn: document.getElementById("mapperDeleteBtn"),
  mapperCopyPhotosBtn: document.getElementById("mapperCopyPhotosBtn"),
  mapperMovePhotosBtn: document.getElementById("mapperMovePhotosBtn"),
  mapperDownloadBtn: document.getElementById("mapperDownloadBtn"),
  mapperSelectAllBtn: document.getElementById("mapperSelectAllBtn"),
  mapperClearBtn: document.getElementById("mapperClearBtn"),
  mapperDownloadModal: document.getElementById('mapperDownloadModal'),
  mapperDownloadModalTitle: document.getElementById('mapperDownloadModalTitle'),
  mapperDownloadModalClose: document.getElementById('mapperDownloadModalClose'),
  mapperDownloadQuestion: document.getElementById('mapperDownloadQuestion'),
  mapperDownloadDateLegend: document.getElementById('mapperDownloadDateLegend'),
  downloadDateOriginal: document.getElementById('downloadDateOriginal'),
  downloadDateOriginalTitle: document.getElementById('downloadDateOriginalTitle'),
  downloadDateOriginalHelp: document.getElementById('downloadDateOriginalHelp'),
  downloadDateToday: document.getElementById('downloadDateToday'),
  downloadDateTodayTitle: document.getElementById('downloadDateTodayTitle'),
  downloadDateTodayHelp: document.getElementById('downloadDateTodayHelp'),
  mapperDownloadHint: document.getElementById('mapperDownloadHint'),
  mapperDownloadMobileReady: document.getElementById('mapperDownloadMobileReady'),
  mapperDownloadMobileReadyText: document.getElementById('mapperDownloadMobileReadyText'),
  mapperDownloadMobileShareBtn: document.getElementById('mapperDownloadMobileShareBtn'),
  mapperDownloadMobileFallbackBtn: document.getElementById('mapperDownloadMobileFallbackBtn'),
  downloadConvertedBtn: document.getElementById('downloadConvertedBtn'),
  downloadOriginalBtn: document.getElementById('downloadOriginalBtn'),
  mapperCancelBtn: document.getElementById("mapperCancelBtn"),
  mapperNavMenu: document.getElementById("mapperNavMenu"),
  mapperTreeNav: document.getElementById("mapperTreeNav"),
  mapperDropZone: document.getElementById("mapperDropZone"),
  mapperUploadInput: document.getElementById("mapperUploadInput"),
  iosUploadPrepModal: document.getElementById("iosUploadPrepModal"),
  iosUploadPrepClose: document.getElementById("iosUploadPrepClose"),
  iosUploadPrepCancel: document.getElementById("iosUploadPrepCancel"),
  iosUploadPrepContinue: document.getElementById("iosUploadPrepContinue"),
  stopScanBtn: null,
  status: document.getElementById("statusBar"),
  empty: document.getElementById("emptyState"),

  photoCount: document.getElementById("photoCount"),
  photoCountLabel: document.getElementById("photoCountLabel"),
  favoriteCount: document.getElementById("favoriteCount"),
  favoriteCountLabel: document.getElementById("favoriteCountLabel"),
  selectedCount: document.getElementById("selectedCount"),
  selectedCountLabel: document.getElementById("selectedCountLabel"),
  statPhotos: document.getElementById("statPhotos"),
  statFavorites: document.getElementById("statFavorites"),
  statSelected: document.getElementById("statSelected"),
  statHiddenToggle: document.getElementById("statHiddenToggle"),
  showHiddenToggle: document.getElementById("showHiddenToggle"),
  statSingleToggle: document.getElementById("statSingleToggle"),
  showSingleToggle: document.getElementById("showSingleToggle"),

  viewTitle: document.getElementById("viewTitle"),
  viewSubtitle: document.getElementById("viewSubtitle"),

  detailEmpty: document.getElementById("detailEmpty"),
  detailContent: document.getElementById("detailContent"),
  detailThumb: document.getElementById("detailThumb"),
  detailName: document.getElementById("detailName"),
  detailPath: document.getElementById("detailPath"),
  detailDate: document.getElementById("detailDate"),
  detailTime: document.getElementById("detailTime"),
  detailSize: document.getElementById("detailSize"),
  detailDims: document.getElementById("detailDims"),
  detailConvertedRow: document.getElementById("detailConvertedRow"),
  detailConverted: document.getElementById("detailConverted"),
  detailDevice: document.getElementById("detailDevice"),
  detailLens: document.getElementById("detailLens"),
  detailGps: document.getElementById("detailGps"),
  detailCountry: document.getElementById("detailCountry"),
  detailCity: document.getElementById("detailCity"),
  detailWeather: document.getElementById("detailWeather"),
  detailWeatherBtn: document.getElementById("detailWeatherBtn"),
  viWeather: document.getElementById("viWeather"),
  viWeatherBtn: document.getElementById("viWeatherBtn"),
  detailUploader: document.getElementById("detailUploader"),
  editUploaderBtn: document.getElementById("editUploaderBtn"),
  uploaderEditWrap: document.getElementById("uploaderEditWrap"),
  uploaderInput: document.getElementById("uploaderInput"),
  uploaderSaveBtn: document.getElementById("uploaderSaveBtn"),
  uploaderCancelBtn: document.getElementById("uploaderCancelBtn"),
  viUploader: document.getElementById("viUploader"),
  viEditUploaderBtn: document.getElementById("viEditUploaderBtn"),
  detailAiCaption: document.getElementById("detailAiCaption"),
  detailAiTags: document.getElementById("detailAiTags"),
  similarBtn: document.getElementById("similarBtn"),
  detailReprocessBtn: document.getElementById("detailReprocessBtn"),
  rawMeta: document.getElementById("rawMeta"),
  toggleRawBtn: document.getElementById("toggleRawBtn"),
  favoriteBtn: document.getElementById("favoriteBtn"),
  detailRethumbBtn: document.getElementById("detailRethumbBtn"),
  // logs
  logsBox: document.getElementById("liveLogs"),
  logsError: document.getElementById("logsError"),
  logsClear: document.getElementById("logsClear"),
  mainLogsBox: document.getElementById("mainLogs"),
  mainLogsClear: document.getElementById("mainLogsClear"),
  logCategoryTabs: document.getElementById("logCategoryTabs"),
  logPagination: document.getElementById("logPagination"),
  logPrevPage: document.getElementById("logPrevPage"),
  logNextPage: document.getElementById("logNextPage"),
  logPageInfo: document.getElementById("logPageInfo"),
  logsPanel: document.getElementById("logsPanel"),
  settingsPanel: document.getElementById("settingsPanel"),
  dnsPanelTitle: document.getElementById("dnsPanelTitle"),
  dnsPanelDesc: document.getElementById("dnsPanelDesc"),
  dnsDuckdnsBaseUrlLabel: document.getElementById("dnsDuckdnsBaseUrlLabel"),
  dnsDuckdnsBaseUrlInput: document.getElementById("dnsDuckdnsBaseUrlInput"),
  dnsSaveBtn: document.getElementById("dnsSaveBtn"),
  dnsStatus: document.getElementById("dnsStatus"),
  sharedLinksTitle: document.getElementById("sharedLinksTitle"),
  sharedLinksDesc: document.getElementById("sharedLinksDesc"),
  sharedLinksStatus: document.getElementById("sharedLinksStatus"),
  sharedLinksList: document.getElementById("sharedLinksList"),
  clientTokensPendingStatus: document.getElementById("clientTokensPendingStatus"),
  clientTokensPendingList: document.getElementById("clientTokensPendingList"),
  clientTokensStatus: document.getElementById("clientTokensStatus"),
  clientTokensList: document.getElementById("clientTokensList"),
  sharedEditModal: document.getElementById("sharedEditModal"),
  sharedEditModalTitle: document.getElementById("sharedEditModalTitle"),
  sharedEditModalClose: document.getElementById("sharedEditModalClose"),
  sharedEditModalCancel: document.getElementById("sharedEditModalCancel"),
  sharedEditModalSave: document.getElementById("sharedEditModalSave"),
  sharedEditNameLabel: document.getElementById("sharedEditNameLabel"),
  sharedEditNameInput: document.getElementById("sharedEditNameInput"),
  sharedEditFoldersLabel: document.getElementById("sharedEditFoldersLabel"),
  sharedEditFolders: document.getElementById("sharedEditFolders"),
  sharedEditExpireValueLabel: document.getElementById("sharedEditExpireValueLabel"),
  sharedEditExpireValue: document.getElementById("sharedEditExpireValue"),
  sharedEditExpireUnitLabel: document.getElementById("sharedEditExpireUnitLabel"),
  sharedEditExpireUnit: document.getElementById("sharedEditExpireUnit"),
  sharedEditNeverToggle: document.getElementById("sharedEditNeverToggle"),
  sharedEditNeverToggleText: document.getElementById("sharedEditNeverToggleText"),
  sharedEditPermissionLabel: document.getElementById("sharedEditPermissionLabel"),
  sharedEditPermission: document.getElementById("sharedEditPermission"),
  sharedEditDuckdnsToggle: document.getElementById("sharedEditDuckdnsToggle"),
  sharedEditDuckdnsToggleText: document.getElementById("sharedEditDuckdnsToggleText"),
  sharedEditPasswordToggle: document.getElementById("sharedEditPasswordToggle"),
  sharedEditPasswordToggleText: document.getElementById("sharedEditPasswordToggleText"),
  sharedEditPasswordWrap: document.getElementById("sharedEditPasswordWrap"),
  sharedEditPasswordLabel: document.getElementById("sharedEditPasswordLabel"),
  sharedEditPasswordInput: document.getElementById("sharedEditPasswordInput"),
  sharedEditShowOthersToggle: document.getElementById("sharedEditShowOthersToggle"),
  sharedEditShowOthersToggleText: document.getElementById("sharedEditShowOthersToggleText"),
  sharedEditShowOthersHint: document.getElementById("sharedEditShowOthersHint"),
  sharedEditRequireNameToggle: document.getElementById("sharedEditRequireNameToggle"),
  sharedEditRequireNameToggleText: document.getElementById("sharedEditRequireNameToggleText"),
  sharedEditError: document.getElementById("sharedEditError"),
  placesMapWrap: document.getElementById("placesMapWrap"),
  placesMapEl: document.getElementById("placesMap"),
  // duplicates
  dupesBtn: document.getElementById("dupesBtn"),
  dupesRun: document.getElementById("dupesRun"),
  dupeDist: document.getElementById("dupeDist"),
  dupeMin: document.getElementById("dupeMin"),
  dupeFolder: document.getElementById("dupeFolder"),
  dupeStatus: document.getElementById("dupeStatus"),
  dupeResults: document.getElementById("dupeResults"),
  // viewer
  viewer: document.getElementById("viewer"),
  viewerImg: document.getElementById("viewerImg"),
  viewerVideo: document.getElementById("viewerVideo"),
  viewerVideoPlayBtn: document.getElementById("viewerVideoPlayBtn"),
  viewerPrev: document.getElementById("viewerPrev"),
  viewerNext: document.getElementById("viewerNext"),
  viewerClose: document.getElementById("viewerClose"),
  viewerMenuBtn: document.getElementById("viewerMenuBtn"),
  viewerMenu: document.getElementById("viewerMenu"),
  viewerMenuInfoBtn: document.getElementById("viewerMenuInfoBtn"),
  viewerInfoMediaBtn: document.getElementById("viewerInfoMediaBtn"),
  viewerFaceBoxToggleBtn: document.getElementById("viewerFaceBoxToggleBtn"),
  viewerOpenOrig: document.getElementById("viewerOpenOrig"),
  viewerSaveStatus: document.getElementById("viewerSaveStatus"),
  viewerDelete: document.getElementById("viewerDelete"),
  viewerDeleteDialog: document.getElementById("viewerDeleteDialog"),
  similarModal: document.getElementById("similarModal"),
  similarModalClose: document.getElementById("similarModalClose"),
  similarModalTitle: document.getElementById("similarModalTitle"),
  similarDistanceForm: document.getElementById("similarDistanceForm"),
  similarMethodLabel: document.getElementById("similarMethodLabel"),
  similarMethodSelect: document.getElementById("similarMethodSelect"),
  similarAiMinLabel: document.getElementById("similarAiMinLabel"),
  similarAiMinInput: document.getElementById("similarAiMinInput"),
  similarPhashDistanceLabel: document.getElementById("similarPhashDistanceLabel"),
  similarPhashDistanceInput: document.getElementById("similarPhashDistanceInput"),
  similarDhashDistanceLabel: document.getElementById("similarDhashDistanceLabel"),
  similarDhashDistanceInput: document.getElementById("similarDhashDistanceInput"),
  similarAhashDistanceLabel: document.getElementById("similarAhashDistanceLabel"),
  similarAhashDistanceInput: document.getElementById("similarAhashDistanceInput"),
  similarDistanceApply: document.getElementById("similarDistanceApply"),
  similarSourcePanel: document.getElementById("similarSourcePanel"),
  similarSourceLabel: document.getElementById("similarSourceLabel"),
  similarSourcePreview: document.getElementById("similarSourcePreview"),
  similarModalStatus: document.getElementById("similarModalStatus"),
  similarModalGrid: document.getElementById("similarModalGrid"),
  menuBtn: document.getElementById("menuBtn"),
  drawerBackdrop: document.getElementById("drawerBackdrop"),
  mobileBottomNav: document.getElementById("mobileBottomNav"),
  mobileNavItems: document.querySelectorAll(".mobile-nav-item"),
  mobileUploadBar: document.getElementById("mobileUploadBar"),
  mobileUploadBarFill: document.getElementById("mobileUploadBarFill"),
  mobileUploadPct: document.getElementById("mobileUploadPct"),
  mobileUploadInfo: document.getElementById("mobileUploadInfo"),
  mobileUploadsBtn: document.getElementById("mobileUploadsBtn"),
  mobileUploadsBadge: document.getElementById("mobileUploadsBadge"),
  profileLink: document.getElementById("profileLink"),
  profileModal: document.getElementById("profileModal"),
  profileModalClose: document.getElementById("profileModalClose"),
  twofaModal: document.getElementById("twofaModal"),
  twofaModalClose: document.getElementById("twofaModalClose"),
  mapperCreateModal: document.getElementById("mapperCreateModal"),
  mapperCreateModalTitle: document.getElementById("mapperCreateModalTitle"),
  mapperCreateModalClose: document.getElementById("mapperCreateModalClose"),
  mapperCreateModalInput: document.getElementById("mapperCreateModalInput"),
  mapperCreateModalCancel: document.getElementById("mapperCreateModalCancel"),
  mapperCreateModalConfirm: document.getElementById("mapperCreateModalConfirm"),
  mapperShareModal: document.getElementById("mapperShareModal"),
  mapperShareModalTitle: document.getElementById("mapperShareModalTitle"),
  mapperShareModalClose: document.getElementById("mapperShareModalClose"),
  mapperShareModalCancel: document.getElementById("mapperShareModalCancel"),
  mapperShareModalConfirm: document.getElementById("mapperShareModalConfirm"),
  mapperShareNameLabel: document.getElementById("mapperShareNameLabel"),
  mapperShareNameInput: document.getElementById("mapperShareNameInput"),
  mapperShareFolderLabel: document.getElementById("mapperShareFolderLabel"),
  mapperShareFolderInput: document.getElementById("mapperShareFolderInput"),
  mapperShareExpireLabel: document.getElementById("mapperShareExpireLabel"),
  mapperShareExpireValue: document.getElementById("mapperShareExpireValue"),
  mapperShareExpireUnitLabel: document.getElementById("mapperShareExpireUnitLabel"),
  mapperShareExpireUnit: document.getElementById("mapperShareExpireUnit"),
  mapperSharePermissionLabel: document.getElementById("mapperSharePermissionLabel"),
  mapperSharePermission: document.getElementById("mapperSharePermission"),
  mapperShareDuckdnsToggle: document.getElementById("mapperShareDuckdnsToggle"),
  mapperShareDuckdnsToggleText: document.getElementById("mapperShareDuckdnsToggleText"),
  mapperSharePasswordToggle: document.getElementById("mapperSharePasswordToggle"),
  mapperSharePasswordToggleText: document.getElementById("mapperSharePasswordToggleText"),
  mapperShareShowOthersToggle: document.getElementById("mapperShareShowOthersToggle"),
  mapperShareShowOthersToggleText: document.getElementById("mapperShareShowOthersToggleText"),
  mapperShareShowOthersHint: document.getElementById("mapperShareShowOthersHint"),
  mapperShareRequireNameToggle: document.getElementById("mapperShareRequireNameToggle"),
  mapperShareRequireNameToggleText: document.getElementById("mapperShareRequireNameToggleText"),
  mapperSharePasswordWrap: document.getElementById("mapperSharePasswordWrap"),
  mapperSharePasswordLabel: document.getElementById("mapperSharePasswordLabel"),
  mapperSharePasswordInput: document.getElementById("mapperSharePasswordInput"),
  mapperShareResultWrap: document.getElementById("mapperShareResultWrap"),
  mapperShareResultLabel: document.getElementById("mapperShareResultLabel"),
  mapperShareResultInput: document.getElementById("mapperShareResultInput"),
  mapperShareCopyBtn: document.getElementById("mapperShareCopyBtn"),
  scanModal: document.getElementById("scanModal"),
  scanModalClose: document.getElementById("scanModalClose"),
  scanModalCancel: document.getElementById("scanModalCancel"),
  scanModalStart: document.getElementById("scanModalStart"),
  aiScopeModal: document.getElementById("aiScopeModal"),
  aiScopeModalTitle: document.getElementById("aiScopeModalTitle"),
  aiScopeModalText: document.getElementById("aiScopeModalText"),
  aiScopeModalClose: document.getElementById("aiScopeModalClose"),
  aiScopeModalCancel: document.getElementById("aiScopeModalCancel"),
  aiScopeModalNew: document.getElementById("aiScopeModalNew"),
  aiScopeModalAll: document.getElementById("aiScopeModalAll"),
  conversionScopeModal: document.getElementById("conversionScopeModal"),
  conversionScopeModalTitle: document.getElementById("conversionScopeModalTitle"),
  conversionScopeModalText: document.getElementById("conversionScopeModalText"),
  conversionScopeModalClose: document.getElementById("conversionScopeModalClose"),
  conversionScopeModalCancel: document.getElementById("conversionScopeModalCancel"),
  conversionScopeModalNew: document.getElementById("conversionScopeModalNew"),
  conversionScopeModalAll: document.getElementById("conversionScopeModalAll"),
  aiExternalModal: document.getElementById("aiExternalModal"),
  aiExternalModalTitle: document.getElementById("aiExternalModalTitle"),
  aiExternalModalText: document.getElementById("aiExternalModalText"),
  aiExternalModalClose: document.getElementById("aiExternalModalClose"),
  aiExternalModalCancel: document.getElementById("aiExternalModalCancel"),
  aiExternalModalSave: document.getElementById("aiExternalModalSave"),
  aiExternalFolders: document.getElementById("aiExternalFolders"),
  aiExternalTokenInput: document.getElementById("aiExternalTokenInput"),
  aiExternalCopyTokenBtn: document.getElementById("aiExternalCopyTokenBtn"),
  aiExternalLinksBtn: document.getElementById("aiExternalLinksBtn"),
  aiExternalRotateTokenBtn: document.getElementById("aiExternalRotateTokenBtn"),
  aiExternalModalStatus: document.getElementById("aiExternalModalStatus"),
  aiExternalLinksModal: document.getElementById("aiExternalLinksModal"),
  aiExternalLinksModalTitle: document.getElementById("aiExternalLinksModalTitle"),
  aiExternalLinksModalText: document.getElementById("aiExternalLinksModalText"),
  aiExternalLinksModalClose: document.getElementById("aiExternalLinksModalClose"),
  aiExternalLinksModalDone: document.getElementById("aiExternalLinksModalDone"),
  aiExternalLinksList: document.getElementById("aiExternalLinksList"),
  aiExternalLinksStatus: document.getElementById("aiExternalLinksStatus"),
  // date edit controls
  editDateBtn: document.getElementById('editDateBtn'),
  dateEditWrap: document.getElementById('dateEditWrap'),
  dateInput: document.getElementById('dateInput'),
  dateSaveBtn: document.getElementById('dateSaveBtn'),
  dateCancelBtn: document.getElementById('dateCancelBtn'),
  // gps edit controls
  editGpsBtn: document.getElementById('editGpsBtn'),
  gpsEditWrap: document.getElementById('gpsEditWrap'),
  gpsMapEl: document.getElementById('gpsMap'),
  gpsCoordText: document.getElementById('gpsCoordText'),
  gpsSaveBtn: document.getElementById('gpsSaveBtn'),
  gpsCancelBtn: document.getElementById('gpsCancelBtn'),
  gpsEarthBtn: document.getElementById('gpsEarthBtn'),
  gpsSearchInput: document.getElementById('gpsSearchInput'),
  gpsSearchList: document.getElementById('gpsSearchList'),
  // upload overlay
  uploadOverlay: document.getElementById("uploadOverlay"),
  uploadProgressBar: document.getElementById("uploadProgressBar"),
  uploadProgressText: document.getElementById("uploadProgressText"),
  uploadMonitor: document.getElementById("uploadMonitor"),
  uploadMonitorToggle: document.getElementById("uploadMonitorToggle"),
  uploadMonitorStop: document.getElementById("uploadMonitorStop"),
  uploadMonitorBar: document.getElementById("uploadMonitorBar"),
  uploadMonitorSummary: document.getElementById("uploadMonitorSummary"),
  uploadMonitorCurrent: document.getElementById("uploadMonitorCurrent"),
  uploadMonitorList: document.getElementById("uploadMonitorList"),
  uploadTopStatus: document.getElementById("uploadTopStatus"),
  uploadTopStatusLabel: document.getElementById("uploadTopStatusLabel"),
  uploadTopStatusBar: document.getElementById("uploadTopStatusBar"),
  uploadTopProcessRow: document.getElementById("uploadTopProcessRow"),
  downloadTopStatus: document.getElementById("downloadTopStatus"),
  downloadTopStatusLabel: document.getElementById("downloadTopStatusLabel"),
  downloadTopStatusBar: document.getElementById("downloadTopStatusBar"),
  downloadTopStatusCancel: document.getElementById("downloadTopStatusCancel"),
};

function ensureTimelineHeaderActions() {
  if (els.timelineHeaderActions) return els.timelineHeaderActions;
  const header = document.querySelector(".content-header");
  if (!header) return null;
  const node = document.createElement("div");
  node.id = "timelineHeaderActions";
  node.className = "timeline-header-actions";
  node.setAttribute("aria-label", "Tidslinje handlinger");
  const mapperActions = els.mapperHeaderActions || document.getElementById("mapperHeaderActions");
  if (mapperActions && mapperActions.parentElement === header) header.insertBefore(node, mapperActions);
  else header.appendChild(node);
  els.timelineHeaderActions = node;
  return node;
}

function placeGlobalSearchSortForView() {
  const progress = els.uploadTopStatus || document.getElementById("uploadTopStatus");
  const mapperActions = els.mapperHeaderActions || document.getElementById("mapperHeaderActions");
  const main = document.querySelector(".main");
  const titleRow = document.getElementById("viewTitleRow");
  if (progress && isSmallMobile() && titleRow) {
    if (progress.parentElement !== titleRow) titleRow.appendChild(progress);
  } else if (progress && state.view === "mapper" && mapperActions) {
    if (progress.parentElement !== mapperActions) mapperActions.insertBefore(progress, els.mapperSearchShell);
  } else if (progress && main && progress.parentElement !== main) {
    main.insertBefore(progress, main.firstChild);
  }
  const topbar = els.topbar || document.getElementById("topbar") || document.querySelector(".topbar");
  if (!topbar || !els.searchShell || !els.sort) return;
  const timelineActions = ensureTimelineHeaderActions();
  const inHeaderBarView = !!(state && (state.view === "timeline" || state.view === "favorites" || state.view === "steder" || state.view === "kameraer"));
  const target = (inHeaderBarView && timelineActions) ? timelineActions : topbar;
  if (els.searchShell.parentElement !== target) target.appendChild(els.searchShell);
  // Sortering kan være pakket ind i en custom dropdown (.fl-select) — flyt i så fald wrapperen
  const sortNode = els.sort.closest(".fl-select") || els.sort;
  if (sortNode.parentElement !== target) target.appendChild(sortNode);
}

function isSmallMobile() {
  try {
    return !!(window.matchMedia && window.matchMedia('(max-width: 760px)').matches);
  } catch (e) {
    return false;
  }
}

function ensureUploadOverlayRefs() {
  if (!els.uploadOverlay) els.uploadOverlay = document.getElementById("uploadOverlay");
  if (!els.uploadProgressBar) els.uploadProgressBar = document.getElementById("uploadProgressBar");
  if (!els.uploadProgressText) els.uploadProgressText = document.getElementById("uploadProgressText");
}

function ensureUploadMonitorRefs() {
  if (!els.uploadMonitor) els.uploadMonitor = document.getElementById("uploadMonitor");
  if (!els.uploadMonitorToggle) els.uploadMonitorToggle = document.getElementById("uploadMonitorToggle");
  if (!els.uploadMonitorStop) els.uploadMonitorStop = document.getElementById("uploadMonitorStop");
  if (!els.uploadMonitorBar) els.uploadMonitorBar = document.getElementById("uploadMonitorBar");
  if (!els.uploadMonitorSummary) els.uploadMonitorSummary = document.getElementById("uploadMonitorSummary");
  if (!els.uploadMonitorCurrent) els.uploadMonitorCurrent = document.getElementById("uploadMonitorCurrent");
  if (!els.uploadMonitorList) els.uploadMonitorList = document.getElementById("uploadMonitorList");
}

function ensureUploadTopStatusRefs() {
  if (!els.uploadTopStatus) els.uploadTopStatus = document.getElementById("uploadTopStatus");
  if (!els.uploadTopStatusLabel) els.uploadTopStatusLabel = document.getElementById("uploadTopStatusLabel");
  if (!els.uploadTopStatusBar) els.uploadTopStatusBar = document.getElementById("uploadTopStatusBar");
  if (!els.uploadTopProcessRow) els.uploadTopProcessRow = document.getElementById("uploadTopProcessRow");
}

function ensureDownloadTopStatusRefs() {
  if (!els.downloadTopStatus) els.downloadTopStatus = document.getElementById("downloadTopStatus");
  if (!els.downloadTopStatusLabel) els.downloadTopStatusLabel = document.getElementById("downloadTopStatusLabel");
  if (!els.downloadTopStatusBar) els.downloadTopStatusBar = document.getElementById("downloadTopStatusBar");
  if (!els.downloadTopStatusCancel) els.downloadTopStatusCancel = document.getElementById("downloadTopStatusCancel");
}

function setDownloadTopStatusCancelable(on = false) {
  ensureDownloadTopStatusRefs();
  if (els.downloadTopStatus) els.downloadTopStatus.classList.toggle('download-cancelable', !!on);
  if (els.downloadTopStatusCancel) {
    els.downloadTopStatusCancel.disabled = !on;
    els.downloadTopStatusCancel.title = tr('download_status_cancel_title');
    els.downloadTopStatusCancel.setAttribute('aria-label', tr('download_status_cancel_title'));
  }
}

// Generic top status helpers so we can reuse the same bar
function showTopStatusMessage(label, pct = null) {
  ensureUploadTopStatusRefs();
  if (!els.uploadTopStatus) return;
  els.uploadTopStatus.classList.remove('multi');
  els.uploadTopStatus.classList.remove('hidden');
  if (els.uploadTopProcessRow) {
    els.uploadTopProcessRow.classList.add('hidden');
    els.uploadTopProcessRow.innerHTML = '';
  }
  if (els.uploadTopStatusLabel) els.uploadTopStatusLabel.textContent = String(label || '');
  if (els.uploadTopStatusBar) {
    els.uploadTopStatusBar.classList.remove('indeterminate');
    const v = pct == null ? null : Math.max(0, Math.min(100, Number(pct || 0)));
    els.uploadTopStatusBar.style.width = (v == null) ? '0%' : `${v}%`;
  }
}

function hideTopStatusMessage() {
  ensureUploadTopStatusRefs();
  if (!els.uploadTopStatus) return;
  els.uploadTopStatus.classList.remove('multi');
  els.uploadTopStatus.classList.add('hidden');
  if (els.uploadTopStatusLabel) els.uploadTopStatusLabel.textContent = 'Upload: Klar';
  if (els.uploadTopStatusBar) {
    els.uploadTopStatusBar.classList.remove('indeterminate');
    els.uploadTopStatusBar.style.width = '0%';
  }
  if (els.uploadTopProcessRow) {
    els.uploadTopProcessRow.classList.add('hidden');
    els.uploadTopProcessRow.innerHTML = '';
  }
}

// Toggle indeterminate animation for the top status bar (no known percentage)
function setTopStatusIndeterminate(on = true) {
  ensureUploadTopStatusRefs();
  if (!els.uploadTopStatus || !els.uploadTopStatusBar) return;
  els.uploadTopStatus.classList.remove('hidden');
  els.uploadTopStatusBar.classList.toggle('indeterminate', !!on);
  if (!on) {
    els.uploadTopStatusBar.style.width = '0%';
  }
}

function _uploadProcessLabel(key) {
  const k = String(key || '').toLowerCase();
  if (k === 'metadata') return tr('upload_proc_metadata');
  if (k === 'thumbnails') return tr('upload_proc_thumbnails');
  if (k === 'faces') return tr('upload_proc_faces');
  if (k === 'embeddings') return tr('upload_proc_embeddings');
  if (k === 'descriptions') return tr('upload_proc_descriptions');
  return k || '-';
}

function clearUploadTopProcessStatus() {
  ensureUploadTopStatusRefs();
  if (!els.uploadTopStatus) return;
  els.uploadTopStatus.classList.remove('multi');
  if (els.uploadTopProcessRow) {
    els.uploadTopProcessRow.classList.add('hidden');
    els.uploadTopProcessRow.innerHTML = '';
  }
}

function renderUploadTopProcessStatus(processStatus) {
  ensureUploadTopStatusRefs();
  if (!els.uploadTopStatus || !els.uploadTopProcessRow || !processStatus || typeof processStatus !== 'object') {
    clearUploadTopProcessStatus();
    return false;
  }
  const order = ['metadata', 'thumbnails', 'faces', 'embeddings', 'descriptions'];
  let activeStage = null;
  for (const key of order) {
    const src = processStatus[key];
    if (!src || typeof src !== 'object') continue;
    const enabled = src.enabled !== false;
    const total = Math.max(0, Number(src.total || 0));
    const processed = Math.max(0, Number(src.processed || 0));
    const errors = Math.max(0, Number(src.errors || 0));
    const running = !!src.running;
    const inFlight = Math.max(0, Number(src.in_flight || 0));
    const queued = Math.max(0, Number(src.queued || Math.max(0, total - processed - inFlight)));
    if (!enabled) continue;
    if (!running && (total <= 0 || processed >= total)) continue;
    activeStage = { key, enabled, total, processed, errors, running, inFlight, queued };
    break;
  }
  if (!activeStage) {
    clearUploadTopProcessStatus();
    return false;
  }
  const { key, enabled, total, processed, errors, running, inFlight, queued } = activeStage;
  const pct = total > 0 ? Math.max(0, Math.min(100, Math.round((processed / total) * 100))) : 0;
  const statusText = enabled ? `${processed}/${total}${errors ? ` · ${tr('status_errors_label')} ${errors}` : ''}` : tr('upload_proc_off');
  const queueText = enabled
    ? [
        tr('upload_proc_queue').replace('{count}', String(queued)),
        inFlight > 0 ? tr('upload_proc_running').replace('{count}', String(inFlight)) : '',
      ].filter(Boolean).join(' · ')
    : '';
  const cards = [
    `<div class="upload-top-proc ${enabled ? '' : 'off'} ${running ? 'run' : ''}" data-proc="${escapeHtml(key)}">` +
    `<div class="upload-top-proc-name">${escapeHtml(_uploadProcessLabel(key))}</div>` +
    `<div class="upload-top-proc-meta">${escapeHtml(statusText)}</div>` +
    `<div class="upload-top-proc-queue">${escapeHtml(queueText)}</div>` +
    `<div class="upload-top-proc-bar"><span style="width:${enabled ? pct : 0}%"></span></div>` +
    `</div>`
  ];
  els.uploadTopStatus.classList.add('multi');
  els.uploadTopStatus.classList.remove('hidden');
  els.uploadTopProcessRow.innerHTML = cards.join('');
  els.uploadTopProcessRow.classList.remove('hidden');
  return true;
}

function summarizeUploadProcessStatus(processStatus) {
  if (!processStatus || typeof processStatus !== 'object') return '';
  const order = ['thumbnails', 'faces', 'embeddings', 'descriptions', 'metadata'];
  let fallback = '';
  for (const key of order) {
    const src = processStatus[key];
    if (!src || typeof src !== 'object' || src.enabled === false) continue;
    const total = Math.max(0, Number(src.total || 0));
    const processed = Math.max(0, Number(src.processed || 0));
    const running = !!src.running;
    const inFlight = Math.max(0, Number(src.in_flight || 0));
    const pct = total > 0 ? Math.max(0, Math.min(100, Math.round((processed / total) * 100))) : 0;
    const label = `${_uploadProcessLabel(key)} · ${processed}/${total} · ${pct}%${inFlight ? ` · kører: ${inFlight}` : ''}`;
    if (running) return label;
    if (!fallback && total > 0 && processed < total) fallback = label;
  }
  return fallback;
}

function showDownloadTopStatusMessage(label, pct = null) {
  ensureDownloadTopStatusRefs();
  if (!els.downloadTopStatus) return;
  els.downloadTopStatus.classList.remove('hidden');
  if (els.downloadTopStatusLabel) els.downloadTopStatusLabel.textContent = String(label || '');
  if (els.downloadTopStatusBar) {
    const v = pct == null ? null : Math.max(0, Math.min(100, Number(pct || 0)));
    els.downloadTopStatusBar.style.width = (v == null) ? '0%' : `${v}%`;
  }
}

function hideDownloadTopStatusMessage() {
  ensureDownloadTopStatusRefs();
  if (!els.downloadTopStatus) return;
  setDownloadTopStatusCancelable(false);
  els.downloadTopStatus.classList.add('hidden');
  if (els.downloadTopStatusLabel) els.downloadTopStatusLabel.textContent = tr('download_status_ready');
  if (els.downloadTopStatusBar) {
    els.downloadTopStatusBar.style.width = '0%';
    els.downloadTopStatusBar.classList.remove('indeterminate');
  }
}

function setDownloadTopStatusIndeterminate(on = true) {
  ensureDownloadTopStatusRefs();
  if (!els.downloadTopStatus || !els.downloadTopStatusBar) return;
  els.downloadTopStatus.classList.remove('hidden');
  els.downloadTopStatusBar.classList.toggle('indeterminate', !!on);
  if (!on) {
    els.downloadTopStatusBar.style.width = '0%';
  }
}

let uploadMonitorDomEventsBound = false;
function bindUploadMonitorDomEvents() {
  if (uploadMonitorDomEventsBound) return;
  document.addEventListener('click', (event) => {
    const toggleBtn = event && event.target && event.target.closest ? event.target.closest('#uploadMonitorToggle') : null;
    if (toggleBtn) {
      uploadUiState.collapsed = !uploadUiState.collapsed;
      showUploadMonitor();
      return;
    }

    const stopBtn = event && event.target && event.target.closest ? event.target.closest('#uploadMonitorStop') : null;
    if (stopBtn) {
      if (stopBtn.disabled) return;
      requestStopUpload();
    }
  });
  uploadMonitorDomEventsBound = true;
}

// Immediate emergency cleanup in case an overlay/backdrop was left in DOM
(function immediateCleanup(){
  try { document.querySelectorAll('.modal-backdrop[data-ephemeral="1"]').forEach(el=>{ el.classList.remove('active'); if (el.parentElement) el.parentElement.removeChild(el); }); } catch{}
  try { document.querySelectorAll('.upload-overlay').forEach(el=> el.classList.add('hidden')); } catch{}
})();
try { window.addEventListener('DOMContentLoaded', ()=>{
  try { document.querySelectorAll('.modal-backdrop[data-ephemeral="1"]').forEach(el=>{ el.classList.remove('active'); if (el.parentElement) el.parentElement.removeChild(el); }); } catch{}
  try { document.querySelectorAll('.upload-overlay').forEach(el=> el.classList.add('hidden')); } catch{}
  try { initThemeControls(); } catch{}
}); } catch{}

function visiblePeople(items = state.people || []) {
  const visible = state.showSinglePeople ? items.slice() : items.filter(p => !p.single_find);
  return visible.sort((a, b) => Number(personHasName(b)) - Number(personHasName(a))
    || (Number(b.count) || 0) - (Number(a.count) || 0)
    || String(a.name || '').localeCompare(String(b.name || ''), 'da-DK')
    || String(a.id).localeCompare(String(b.id), 'en', { numeric: true }));
}

// People: toggle 'Vis skjulte'
try {
  if (els.showSingleToggle) els.showSingleToggle.addEventListener('change', () => {
    state.showSinglePeople = !!els.showSingleToggle.checked;
    if (state.view === 'personer') renderGrid();
  });
  if (els.showHiddenToggle) {
    els.showHiddenToggle.addEventListener('change', ()=>{
      state.showHiddenPeople = !!els.showHiddenToggle.checked;
      if (state.view === 'personer') loadPeople();
    });
  }
} catch {}

// Initialize globals from bootstrap element if not already present
(() => {
  try {
    if (!window.APP_PROFILE || !window.APP_ROLE || typeof window.APP_SCAN_ENABLED === 'undefined') {
      const el = document.getElementById('bootstrapData');
      if (el) {
        const p = el.getAttribute('data-profile') || '{}';
        const r = el.getAttribute('data-role') || '"user"';
        const s = el.getAttribute('data-scan-enabled') || 'false';
        if (!window.APP_PROFILE) window.APP_PROFILE = JSON.parse(p);
        if (!window.APP_ROLE) window.APP_ROLE = JSON.parse(r);
        if (typeof window.APP_SCAN_ENABLED === 'undefined') window.APP_SCAN_ENABLED = !!JSON.parse(s);
      }
    }
  } catch {}
})();

const APP_PROFILE = (window.APP_PROFILE && typeof window.APP_PROFILE === 'object') ? window.APP_PROFILE : {};
const SCAN_FEATURES_ENABLED = (typeof window.APP_SCAN_ENABLED === 'boolean') ? window.APP_SCAN_ENABLED : false;
const UI_LANGUAGES = new Set(['da', 'en']);

function applyScanFeatureVisibility() {
  try {
    // 'Scan bibliotek' er den eneste der skal skjules for alle, når scan-funktionen er slået fra
    if (!SCAN_FEATURES_ENABLED) {
      if (els.scanBtn) els.scanBtn.style.display = 'none';
      if (els.scanModal) els.scanModal.classList.add('hidden');
    }
    // De andre vedligeholdelsesknapper (rescan/rethumb/fix) forbliver synlige
  } catch {}
}
applyScanFeatureVisibility();

// THEME: System/Light/Dark with auto-detect and persistence
const THEME_STORE_KEY = 'fl_theme_mode'; // 'system' | 'light' | 'dark'
function getThemeMetaOverride(){ return document.querySelector('meta#theme-color-override'); }
function systemPrefersDark(){ try { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches; } catch { return true; } }
function isFjordDesignActive(){
  try {
    const link = document.getElementById('fjordDesignStylesheet');
    return !!(link && !link.disabled && link.media !== 'not all');
  } catch { return false; }
}
function themeColors(){
  if (isFjordDesignActive()) {
    return {
      dark: '#08141a',
      light: '#edf3f4',
    };
  }
  return {
    dark: '#0f1115',
    light: '#f5f6f8',
  };
}
function applyTheme(mode){
  const root = document.documentElement;
  const meta = getThemeMetaOverride();
  const colors = themeColors();
  // Normalize
  mode = (mode === 'light' || mode === 'dark') ? mode : 'system';
  if (mode === 'system') {
    root.removeAttribute('data-theme');
    const dark = systemPrefersDark();
    if (meta) meta.setAttribute('content', dark ? colors.dark : colors.light);
  } else {
    root.setAttribute('data-theme', mode);
    if (meta) meta.setAttribute('content', mode === 'dark' ? colors.dark : colors.light);
  }
  try { localStorage.setItem(THEME_STORE_KEY, mode); } catch {}
}
function setStoredProfileTheme(mode) {
  mode = (mode === 'light' || mode === 'dark') ? mode : 'system';
  try {
    if (window.APP_PROFILE && typeof window.APP_PROFILE === 'object') window.APP_PROFILE.theme_mode = mode;
    if (APP_PROFILE && typeof APP_PROFILE === 'object') APP_PROFILE.theme_mode = mode;
  } catch {}
}
function initThemeControls(){
  // Apply saved preference immediately
  let saved = 'system';
  try {
    saved = (window.APP_PROFILE && typeof window.APP_PROFILE === 'object' && window.APP_PROFILE.theme_mode) || localStorage.getItem(THEME_STORE_KEY) || 'system';
  } catch {}
  applyTheme(saved);
  // Listen for system changes only when in system mode
  try {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener ? mq.addEventListener('change', ()=>{
      try { const mode = localStorage.getItem(THEME_STORE_KEY) || 'system'; if (mode === 'system') applyTheme('system'); } catch {}
    }) : mq.addListener && mq.addListener(()=>{
      try { const mode = localStorage.getItem(THEME_STORE_KEY) || 'system'; if (mode === 'system') applyTheme('system'); } catch {}
    });
  } catch {}
  // Settings select
  const sel = document.getElementById('themeSelect');
  if (sel) {
    try { sel.value = saved; } catch {}
    sel.addEventListener('change', ()=> applyTheme(sel.value));
  }
}

const I18N = {
  da: {
    nav_timeline: '📅 Tidlinje',
    nav_favorites: '⭐ Favoritter',
    nav_places: '📍 Steder',
    nav_cameras: '📸 Kameraer',
    nav_folders: '🗂️ Mapper',
    nav_photoframe: '🖼️ Photoframe',
    nav_people: '🙂 Personer',
    nav_settings: '⚙️ Indstillinger',
    profile_link: 'Profil',
    logout_link: 'Log ud',
    search_placeholder: 'Filnavn eller @person · Enter for at søge',
    tab_maint: 'Vedligeholdelse',
    tab_update: 'Opdatering',
    tab_ai: 'AI',
    tab_upload_workflow: 'Upload workflow',
    tab_file_types: 'Filtyper',
    tab_hardware: 'Hardware',
    tab_heic: 'Konvertering',
    tab_video: 'Video',
    tab_dns: 'DNS',
    tab_shared: 'Delte',
    tab_logs: 'Logs',
    tab_users: 'Brugere',
    tab_twofa: 'Min 2FA',
    profile_open_twofa: 'Administrer 2FA',
    tab_profile: 'Profil',
    tab_other: 'Andet',
    video_settings_title: 'Videoafspilning',
    video_settings_desc: 'Vælg om videoer skal begynde at afspille automatisk, når de åbnes eller swipes frem.',
    video_autoplay_toggle: 'Afspil videoer automatisk',
    video_autoplay_on: 'Autoplay: slået til',
    video_autoplay_off: 'Autoplay: slået fra',
    video_settings_load_failed: 'Kunne ikke hente videoindstillingen.',
    video_settings_save_failed: 'Kunne ikke gemme videoindstillingen.',
    video_play: 'Afspil video',
    video_retry: 'Prøv igen',
    upload_workflow_title: 'Upload workflow',
    upload_workflow_desc: 'Vælg hvordan upload-efterbehandling kører.',
    upload_workflow_gentle_title: 'Skånsom',
    upload_workflow_gentle_desc: 'Kører én fase ad gangen for at skåne systemet.',
    upload_workflow_aggressive_title: 'Kraftig',
    upload_workflow_aggressive_desc: 'Kører faser parallelt og holder det valgte antal ansigtsjobs aktive.',
    upload_workflow_extra_info: 'Thumbnail runtime: {thumb_runtime} · Ansigtsbatch: {batch_size} · dynamisk kø',
    upload_workflow_save: 'Gem workflow',
    upload_workflow_saved: 'Upload workflow gemt.',
    upload_workflow_load_failed: 'Kunne ikke hente upload workflow.',
    upload_workflow_save_failed: 'Kunne ikke gemme upload workflow.',
    upload_workflow_running: 'Parallel behandling…',
    file_types_title: 'Upload filtyper',
    file_types_desc: 'Whitelist de filendelser, FjordLens må modtage. Ukendte typer uploades som filer uden medie-behandling.',
    file_types_add: 'Tilføj',
    file_types_reset: 'Nulstil',
    file_types_save: 'Gem filtyper',
    file_types_saved: 'Filtyper gemt.',
    file_types_load_failed: 'Kunne ikke hente filtyper.',
    file_types_save_failed: 'Kunne ikke gemme filtyper.',
    file_types_invalid: 'Skriv en filtype som .png.',
    file_types_unsupported: '{ext} kan tilføjes, men bliver ikke behandlet som billede eller video.',
    file_types_duplicate: '{ext} er allerede på listen.',
    file_types_allowed_empty: 'Ingen filtyper er tilladt.',
    file_types_blocked_title: 'Blokerede filtyper',
    file_types_blocked_desc: 'Standard mediefiltyper, der ikke er på whitelist.',
    file_types_blocked_empty: 'Ingen standard mediefiltyper er blokeret.',
    upload_blocked_file_types: 'Blokeret filtype: {types}. Kun whitelistede filtyper uploades.',
    upload_proc_metadata: 'Metadata',
    upload_proc_thumbnails: 'Thumbnails',
    upload_proc_faces: 'Ansigter',
    upload_proc_embeddings: 'Embeddings',
    upload_proc_descriptions: 'Beskrivelser',
    background_status_reconnecting: 'forbindelse afbrudt – henter status igen',
    upload_proc_off: 'Slået fra',
    upload_proc_queue: 'i kø: {count}',
    upload_proc_running: 'kører: {count}',
    view_timeline_title: 'Tidlinje',
    view_timeline_sub: 'Dato-grupperet oversigt (år/måned)',
    view_favorites_title: 'Favoritter',
    view_favorites_sub: 'Markerede billeder',
    view_steder_title: 'Steder',
    view_steder_sub: 'Billeder med GPS/placeringsdata',
    view_kameraer_title: 'Kameraer',
    view_kameraer_sub: 'Billeder opdelt efter kameramodel',
    view_mapper_title: 'Mapper',
    view_mapper_sub: 'Grupperet efter kilde-mappe',
    view_photoframe_title: 'Photoframe',
    view_photoframe_sub: 'Status på dine fotorammer',
    view_personer_title: 'Personer',
    view_personer_sub: '',
    view_settings_title: 'Indstillinger',
    view_settings_sub: 'Vedligeholdelse og administration',
    sort_date_desc: 'Nyeste først',
    sort_date_asc: 'Ældste først',
    sort_name_asc: 'Navn A-Å',
    sort_name_desc: 'Navn Å-A',
    sort_size_desc: 'Størst først',
    sort_size_asc: 'Mindst først',
    stat_photos: 'Billeder',
    stat_people: 'Personer',
    stat_favorites: 'Favoritter',
    stat_selected: 'Valgt',
    stat_show_hidden: 'Vis skjulte',
    stat_show_single: 'Vis enkeltfund',
    empty_people: 'Ingen personer endnu. Upload billeder med ansigter eller kør ansigtsindeksering.',
    empty_no_photos: 'Ingen billeder endnu. Slip filer for at uploade eller scan biblioteket.',
    empty_no_matches: "Ingen billeder matcher filteret endnu. Prøv 'Scan bibliotek'.",
    empty_mapper_tree: 'Ingen mapper endnu.',
    photoframe_intro_title: 'Photoframe',
    photoframe_intro_sub: 'Overblik over fotorammer og om de er online.',
    photoframe_loading: 'Tjekker fotorammer...',
    photoframe_refresh: 'Opdater',
    photoframe_empty_title: 'Ingen fotorammer konfigureret endnu.',
    photoframe_empty_sub: 'Generer en token med \"Opret fotoramme\", indsæt den på rammen, og vent på første forbindelse.',
    photoframe_status_online: 'Online',
    photoframe_status_offline: 'Offline',
    photoframe_status_unknown: 'Ukendt',
    photoframe_last_checked: 'Sidst tjekket',
    photoframe_card_endpoint: 'Endpoint',
    photoframe_card_ip: 'IP',
    photoframe_card_local_ip: 'Lokal IP',
    photoframe_card_token: 'Token',
    photoframe_card_scope: 'Indhold',
    photoframe_scope_summary_all: 'Alle billeder',
    photoframe_scope_summary_folders: 'Mapper ({count})',
    photoframe_scope_summary_photos: 'Billeder ({count})',
    photoframe_card_last_seen: 'Sidst online',
    photoframe_card_setup: 'Opsætning',
    photoframe_setup_ready: 'Klar',
    photoframe_setup_pending: 'Mangler setup',
    photoframe_card_feed: 'Feed',
    photoframe_card_error: 'Fejl',
    photoframe_card_update: 'Opdatering',
    photoframe_card_sync: 'Synk',
    photoframe_card_version: 'Version',
    photoframe_card_video_prepare: 'Video klargøring',
    photoframe_video_prepare_processing: 'Klargør videoer',
    photoframe_video_prepare_pending: 'Afventer klargøring',
    photoframe_video_prepare_retrying: 'Starter klargøring',
    photoframe_video_prepare_ready: 'Klar',
    photoframe_video_prepare_progress: '{ready}/{total} klar - {queued} i kø - {waiting} mangler',
    photoframe_video_prepare_capped: '(udsnit)',
    photoframe_version_latest: 'Nyeste',
    photoframe_version_outdated: 'Skal opdateres',
    photoframe_version_unknown: 'Ukendt',
    photoframe_update_btn: 'Opdater enhed',
    photoframe_update_upload_btn: 'Upload zip',
    photoframe_update_upload_all_btn: 'Upload zip til alle',
    photoframe_update_confirm: 'Start baggrundsopdatering af {name}?',
    photoframe_update_upload_confirm: 'Start opdatering af {name} med zip-filen {file}?',
    photoframe_update_upload_all_confirm: 'Start opdatering af alle ({count}) med zip-filen {file}?',
    photoframe_update_queued: 'Opdatering sat i ko.',
    photoframe_update_upload_queued: 'Zip uploadet og opdatering sat i ko.',
    photoframe_update_upload_all_queued: 'Zip uploadet. {count} fotorammer sat i ko.',
    photoframe_update_failed: 'Kunne ikke starte opdatering.',
    photoframe_update_upload_failed: 'Kunne ikke uploade update-zip.',
    photoframe_update_upload_all_failed: 'Kunne ikke starte opdatering til alle.',
    photoframe_update_cancel_btn: 'Stop opdatering',
    photoframe_update_cancel_confirm: 'Stop opdatering for {name}?',
    photoframe_update_cancel_done: 'Opdatering stoppet.',
    photoframe_update_cancel_failed: 'Kunne ikke stoppe opdatering.',
    photoframe_restart_kiosk_btn: 'Genstart kiosk',
    photoframe_restart_kiosk_confirm: 'Genstarte kioskmode for {name}?',
    photoframe_restart_kiosk_queued: 'Kiosk-genstart sendt til enhed.',
    photoframe_restart_kiosk_failed: 'Kunne ikke sende kiosk-genstart.',
    photoframe_reset_device_btn: 'Nulstil',
    photoframe_reset_device_confirm: 'Nulstil {name}? Dette sletter indstillinger og cachede billeder/videoer.',
    photoframe_reset_device_queued: 'Nulstilling sendt til enhed.',
    photoframe_reset_device_failed: 'Kunne ikke sende nulstilling.',
    photoframe_open_settings_btn: 'Indstillinger',
    photoframe_open_settings_failed: 'Kunne ikke åbne indstillinger.',
    photoframe_open_settings_waiting: 'Forbinder til rammen...',
    photoframe_open_settings_ready: 'Rammen er klar. Åbner indstillinger...',
    photoframe_open_settings_popup_blocked: 'Browseren blokerede nyt vindue. Tillad popups for at åbne indstillinger.',
    photoframe_update_state_queued: 'Venter på enhed',
    photoframe_update_state_downloading: 'Henter pakke',
    photoframe_update_state_installing: 'Installerer',
    photoframe_update_state_restarting: 'Genstarter',
    photoframe_update_state_success: 'Opdateret',
    photoframe_update_state_failed: 'Fejlet',
    photoframe_sync_state_sending: 'Sender billeder',
    photoframe_sync_state_sent: 'Billeder sendt',
    photoframe_show_token_btn: 'Vis token',
    photoframe_preview_toggle_on: 'Preview til',
    photoframe_preview_toggle_off: 'Preview fra',
    photoframe_scope_btn: 'Indhold',
    photoframe_delete_btn: 'Slet',
    photoframe_delete_confirm: 'Slet token for {name}?',
    photoframe_delete_done: 'Token slettet.',
    photoframe_delete_failed: 'Kunne ikke slette token.',
    photoframe_show_token_title: 'Vis token',
    photoframe_show_token_for: 'Token for {name}',
    photoframe_show_token_loading: 'Henter token...',
    photoframe_show_token_unavailable: 'Token kan ikke vises for denne post.',
    photoframe_show_token_failed: 'Kunne ikke hente token.',
    photoframe_show_token_close: 'Luk',
    photoframe_scope_title: 'Vælg indhold',
    photoframe_scope_target: 'Adgang for {name}',
    photoframe_scope_mode_label: 'Hvad må rammen vise?',
    photoframe_scope_mode_all: 'Alle billeder',
    photoframe_scope_mode_folders: 'Kun valgte mapper',
    photoframe_scope_mode_photos: 'Kun valgte billeder',
    photoframe_scope_folders_label: 'Mapper',
    photoframe_scope_photos_label: 'Billeder',
    photoframe_scope_search_placeholder: 'Søg i billeder eller id',
    photoframe_scope_search_btn: 'Søg',
    photoframe_scope_select_mode: 'Vælg',
    photoframe_scope_done_mode: 'Færdig',
    photoframe_scope_select_visible: 'Vælg synlige',
    photoframe_scope_unselect_visible: 'Fravælg synlige',
    photoframe_scope_selected_count: '{count} valgt',
    photoframe_scope_folder_selected: 'Valgte billeder',
    photoframe_scope_folder_all: 'Alle mapper',
    photoframe_scope_hold_hint: 'Hold på et billede for at starte valg',
    photoframe_scope_empty_folders: 'Ingen mapper fundet.',
    photoframe_scope_empty_photos: 'Ingen billeder fundet.',
    photoframe_scope_save: 'Gem',
    photoframe_scope_saved: 'Adgang gemt.',
    photoframe_scope_saved_with_video_prepare: 'Adgang gemt. Video klargøring startet for {count} videoer.',
    photoframe_scope_save_failed: 'Kunne ikke gemme adgang.',
    photoframe_scope_load_failed: 'Kunne ikke hente adgangsdata.',
    photoframe_source_setting: 'Kilde: app-indstilling',
    photoframe_source_env: 'Kilde: miljøvariabel',
    photoframe_source_file: 'Kilde: konfig-fil',
    photoframe_source_tokens: 'Kilde: tokens',
    photoframe_source_none: 'Kilde: ingen',
    photoframe_create_btn: 'Opret fotoramme',
    photoframe_create_title: 'Opret fotoramme',
    photoframe_create_intro: 'Generer et nyt token/link til en fotoramme. Det er tokenet, du indsætter på rammen.',
    photoframe_create_name_label: 'Navn',
    photoframe_create_name_placeholder: 'Fx Stue-ramme',
    photoframe_create_url_label: 'Ramme URL',
    photoframe_create_url_placeholder: 'Fx http://10.0.0.71:5001',
    photoframe_create_location_label: 'Placering (valgfri)',
    photoframe_create_location_placeholder: 'Fx Stue',
    photoframe_create_note_label: 'Note (valgfri)',
    photoframe_create_note_placeholder: 'Valgfri note',
    photoframe_create_cancel: 'Annuller',
    photoframe_create_submit: 'Generer token',
    photoframe_create_submit_loading: 'Genererer...',
    photoframe_create_result_title: 'Token genereret',
    photoframe_create_token_help: 'Gem token nu. Det kan vises igen fra kortet.',
    photoframe_create_server_label: 'Server URL',
    photoframe_create_token_label: 'Device token',
    photoframe_create_feed_label: 'Feed URL',
    photoframe_create_copy: 'Kopier',
    photoframe_create_copy_ok: 'Kopieret til udklipsholder',
    photoframe_create_copy_failed: 'Kunne ikke kopiere automatisk.',
    photoframe_create_saved_ok: 'Fotoramme oprettet.',
    photoframe_create_name_required: 'Indtast navn på fotorammen.',
    photoframe_create_url_required: 'Indtast URL til fotorammen.',
    photoframe_create_failed: 'Kunne ikke oprette fotoramme.',
    no_thumb: 'Ingen thumbnail',
    settings_title: 'Indstillinger',
    settings_sub: 'Vedligeholdelse og logs',
    maint_title: 'Vedligeholdelse',
    app_update_title: 'FjordLens update',
    app_update_branch: 'Branch',
    app_update_current: 'Installeret',
    app_update_remote: 'Nyeste',
    app_update_state: 'Status',
    app_update_phase_label: 'Aktuel fase',
    app_update_phase_idle: 'Klar',
    app_update_phase_queued: 'I kø – venter på upload og efterbehandling',
    app_update_phase_preparing: 'Forbereder opdatering',
    app_update_phase_cleanup: 'Rydder Docker-plads',
    app_update_phase_fetching: 'Henter ny kode',
    app_update_phase_building: 'Bygger containere',
    app_update_phase_restarting: 'Genstarter tjenester',
    app_update_phase_verifying: 'Kontrollerer tjenester',
    app_update_phase_finished: 'Opdatering færdig',
    app_update_phase_failed: 'Opdatering fejlede',
    app_update_phase_unknown: 'Arbejder',
    app_update_auto_check: 'Automatisk tjek',
    app_update_interval: 'Interval (minutter)',
    app_update_save_settings: 'Gem',
    app_update_settings_saved: 'Update-indstillinger gemt.',
    app_update_settings_failed: 'Kunne ikke gemme update-indstillinger.',
    app_update_next_check: 'Næste tjek: {time}',
    app_update_last_check: 'Sidst tjekket: {time}',
    app_update_auto_off: 'Automatisk tjek er slået fra.',
    app_update_check: 'Tjek',
    app_update_start: 'Opdater',
    app_update_checking: 'Tjekker for update...',
    app_update_starting: 'Starter update...',
    app_update_unavailable: 'Updater er ikke tilgængelig.',
    app_update_available: 'Update klar: {current} → {remote}',
    app_update_latest: 'Allerede nyeste version.',
    app_update_running: 'Update kører...',
    app_update_reconnecting: 'Update kører. FjordLens genstarter og forbinder igen automatisk...',
    app_update_reloading: 'Update færdig. Genindlæser siden...',
    app_update_success: 'Update færdig.',
    app_update_failed: 'Update fejlede.',
    app_update_dirty: 'Repoet har lokale tracked ændringer.',
    app_update_choice_title: 'Vælg update-type',
    app_update_choice_text: 'Ryd plads først, eller kør en hurtig update uden Docker oprydning.',
    app_update_choice_cleanup: 'Ryd plads og opdater',
    app_update_choice_fast: 'Hurtig opdatering',
    app_update_choice_close: 'Luk',
    app_update_status_idle: 'Klar',
    app_update_status_available: 'Update klar',
    app_update_status_checking: 'Tjekker',
    app_update_status_running: 'Kører',
    app_update_status_success: 'Færdig',
    app_update_status_failed: 'Fejlet',
    app_update_status_unknown: 'Ukendt',
    app_update_tab_badge: 'Ny',
    ai_panel_title: 'AI',
    ai_embed_title: 'AI-embeddings',
    ai_embed_desc: 'Starter eller stopper embedding-jobbet for billeder uden embedding.',
    ai_desc_title: 'AI beskrivelser',
    ai_desc_desc: 'Finder handlinger/scener (fx personer der svømmer) til bedre søgning.',
    ai_desc_model_label: 'Model',
    ai_desc_model_light: 'Light (hurtig)',
    ai_desc_model_qwen: 'Qwen (bedre kvalitet)',
    ai_desc_external_toggle: 'Ekstern behandling',
    ai_desc_external_choose: 'Vælg ekstern behandling',
    ai_desc_external_enabled: 'Ekstern behandling aktiv',
    ai_desc_external_disabled: 'Ekstern behandling slået fra',
    ai_desc_external_saved: 'Ekstern behandling gemt',
    ai_desc_external_save_failed: 'Kunne ikke gemme ekstern behandling',
    ai_desc_external_load_failed: 'Kunne ikke hente ekstern behandling',
    ai_desc_external_no_folders: 'Ingen mapper valgt',
    ai_desc_external_pending_label: 'venter',
    ai_desc_external_described_label: 'beskrevet',
    ai_desc_external_token_copied: 'Forbindelseslink kopieret',
    ai_desc_external_modal_title: 'Ekstern AI behandling',
    ai_desc_external_modal_text: 'Vælg mapperne som en ekstern PC må hente billeder fra og analysere. Kopiér forbindelseslinket og indsæt det i Windows-programmet.',
    ai_desc_external_token_label: 'Forbindelseslink',
    ai_desc_external_rotate: 'Nyt link',
    ai_desc_external_links: 'Vis links',
    ai_desc_external_links_title: 'Eksterne forbindelseslinks',
    ai_desc_external_links_text: 'Her kan du kopiere eller fjerne forbindelseslinks til ekstern AI behandling.',
    ai_desc_external_links_empty: 'Ingen forbindelseslinks endnu.',
    ai_desc_external_links_load_failed: 'Kunne ikke hente forbindelseslinks.',
    ai_desc_external_link_delete: 'Fjern',
    ai_desc_external_link_delete_confirm: 'Fjern dette forbindelseslink? PC’er der bruger linket kan ikke længere connecte.',
    ai_desc_external_link_deleted: 'Forbindelseslink fjernet.',
    ai_desc_external_link_delete_failed: 'Kunne ikke fjerne forbindelseslink.',
    ai_desc_external_current_link: 'Aktuelt link',
    ai_desc_external_created_label: 'Oprettet',
    ai_desc_external_save: 'Gem ekstern behandling',
    btn_rerun_ai_desc: 'Genkør alle',
    ai_desc_rerun_starting: 'Genkører beskrivelser for alle...',
    ai_desc_rerun_failed: 'Kunne ikke starte genkørsel',
    ai_desc_rerun_started: 'Genkørsel startet i baggrunden',
    btn_clear_ai_desc: 'Slet AI tags og beskrivelser',
    ai_desc_clear_confirm: 'Slet alle AI tags og AI beskrivelser fra alle billeder og videoer? Dette kan ikke fortrydes.',
    ai_desc_clear_starting: 'Sletter AI tags og beskrivelser...',
    ai_desc_clear_failed: 'Kunne ikke slette AI tags og beskrivelser.',
    ai_desc_clear_done: 'AI tags og beskrivelser slettet for {count} filer.',
    hw_unload_qwen_ok: 'Qwen er aflæst fra GPU (VRAM frigivet).',
    hw_unload_qwen_err: 'Kunne ikke aflæse Qwen fra GPU.',
    ai_faces_title: 'Ansigtsindeksering',
    ai_faces_desc: 'Scanner billeder for ansigter og opdaterer persondata.',
    dns_title: 'DNS',
    dns_desc: 'Opsæt ekstern base-URL til delte links (f.eks. https://photos.mitdomæne.dk).',
    dns_duckdns_base_url: 'Ekstern base-URL',
    dns_duckdns_placeholder: 'https://photos.eksempel.dk',
    dns_save: 'Gem DNS',
    dns_saved: 'DNS-indstillinger gemt.',
    dns_load_failed: 'Kunne ikke hente DNS-indstillinger.',
    dns_save_failed: 'Kunne ikke gemme DNS-indstillinger.',
    dns_shares_title: 'Aktive delinger',
    dns_shares_desc: 'Se aktive share-links, kopiér linket igen, tilbagekald dem eller forlæng udløb.',
    dns_shares_loading: 'Indlæser delinger…',
    dns_shares_empty: 'Ingen aktive delinger.',
    dns_shares_load_failed: 'Kunne ikke hente delinger.',
    dns_shares_col_folder: 'Navn',
    dns_shares_col_access: 'Adgang',
    dns_shares_col_expires: 'Udløber',
    dns_shares_col_last_used: 'Sidst brugt',
    dns_shares_col_link: 'Link',
    dns_shares_col_actions: 'Handlinger',
    dns_shares_never: 'Aldrig',
    dns_shares_revoke: 'Tilbagekald',
    dns_shares_deactivate: 'Deaktiver',
    dns_shares_activate: 'Aktiver',
    dns_shares_extend: 'Forlæng',
    dns_shares_copy: 'Kopiér',
    dns_shares_copy_ok: 'Share-link kopieret.',
    dns_shares_copy_failed: 'Kunne ikke kopiere share-link.',
    dns_shares_link_unavailable: 'Link ikke tilgængeligt (opret nyt for gammel deling).',
    dns_shares_revoke_confirm: 'Tilbagekald dette share-link?',
    dns_shares_revoke_ok: 'Share-link tilbagekaldt.',
    dns_shares_revoke_failed: 'Kunne ikke tilbagekalde share-link.',
    dns_shares_deactivate_confirm: 'Deaktiver dette share-link?',
    dns_shares_deactivate_ok: 'Share-link deaktiveret.',
    dns_shares_activate_prompt: 'Aktivér link i antal dage (0 eller tom = aldrig):',
    dns_shares_activate_ok: 'Share-link aktiveret.',
    dns_shares_activate_failed: 'Kunne ikke aktivere share-link.',
    dns_shares_delete: 'Slet',
    dns_shares_delete_confirm: 'Slet dette share-link permanent?',
    dns_shares_delete_ok: 'Share-link slettet.',
    dns_shares_delete_failed: 'Kunne ikke slette share-link.',
    dns_shares_edit: 'Rediger',
    dns_shares_edit_title: 'Rediger deling',
    dns_shares_edit_name_label: 'Navn',
    dns_shares_edit_folders_label: 'Mapper',
    dns_shares_edit_no_folders: 'Ingen mapper fundet.',
    dns_shares_edit_expire_value: 'Gyldig i',
    dns_shares_edit_expire_unit: 'Enhed',
    dns_shares_edit_never: 'Udløber aldrig',
    dns_shares_edit_permission: 'Adgang',
    dns_shares_edit_password_toggle: 'Kodebeskyt link',
    dns_shares_edit_password_label: 'Adgangskode',
    dns_shares_edit_password_placeholder: 'Tom = behold nuværende kode',
    dns_shares_edit_require_name: 'Kræv navn ved åbning',
    dns_shares_edit_save: 'Gem ændringer',
    dns_shares_edit_saving: 'Gemmer...',
    dns_shares_edit_saved: 'Deling opdateret.',
    dns_shares_edit_failed: 'Kunne ikke opdatere deling.',
    dns_shares_edit_select_folder: 'Vælg mindst én mappe.',
    dns_shares_edit_load_folders_failed: 'Kunne ikke hente mapper til redigering.',
    dns_shares_edit_invalid_expiry: 'Ugyldig udløbsværdi.',
    dns_shares_extend_prompt: 'Forlæng med antal dage (0 eller tom = aldrig):',
    dns_shares_extend_ok: 'Share-link forlænget.',
    dns_shares_extend_failed: 'Kunne ikke forlænge share-link.',
    btn_scan_library: 'Scan bibliotek',
    btn_stop_scan: 'Stop scan',
    btn_rescan_metadata: 'Rescan metadata',
    btn_rebuild_thumbs: 'Genbyg thumbnails',
    btn_fix_missing_thumbs: 'Ret manglende thumbnails',
    btn_stop_all_processes: 'Stop alle processer',
    btn_reset_index: 'Nulstil indeks',
    btn_factory_reset: 'Fabriksnulstil',
    btn_start_ai: 'Start AI',
    btn_stop_ai: 'Stop AI',
    btn_start_ai_desc: 'Start beskrivelser',
    btn_stop_ai_desc: 'Stop beskrivelser',
    btn_force_stop_qwen: 'Afbryd Qwen',
    btn_start_faces: 'Start ansigter',
    faces_video_toggle: 'Ansigtsgenkendelse på videoer',
    faces_video_interval: 'Sekunder mellem videoscanninger',
    faces_video_interval_save: 'Gem interval',
    faces_video_interval_saved: 'Interval gemt',
    faces_video_interval_hint: 'Højst {count} billeder pr. video. Gælder fra næste video; allerede scannede videoer ændres ikke.',
    faces_video_save_error: 'Kunne ikke gemme indstillingen for videoer.',
    btn_stop_faces: 'Stop ansigter',
    btn_index_faces: 'Indekser ansigter',
    status_faces_prefix: 'Ansigter',
    status_ai_prefix: 'AI',
    status_ai_desc_prefix: 'Beskrivelser',
    status_embedded_label: 'embedded',
    status_library_label: 'bibliotek',
    status_missing_label: 'mangler',
    status_faces_found_label: 'ansigter',
    status_described_label: 'beskrevet',
    status_processed_label: 'behandlet',
    status_stopped: 'stoppet',
    status_running: 'kører',
    status_stopping: 'stopper',
    status_runtime_label: 'Runtime',
    status_runtime_gpu: 'GPU',
    status_runtime_cpu: 'CPU',
    status_runtime_unknown: 'ukendt',
    status_dash: '—',
    upload_new_folder_placeholder: 'Ny mappe (fx ferie eller 2026/rejse)',
    upload_create_folder: 'Opret mappe',
    logs_label: 'Logs:',
    btn_stop: 'Stop',
    btn_start: 'Start',
    btn_clear: 'Ryd',
    mapper_current_folder: 'Aktuel mappe',
    mapper_root_folder: 'Rodmappe',
    mapper_drop_here: 'Slip filer eller mapper her for at uploade til',
    mapper_up: 'Tilbage',
    mapper_done: 'Færdig',
    mapper_edit: '⋮',
    mapper_edit_title: 'Flere indstillinger',
    mapper_done_title: 'Luk flere indstillinger',
    mapper_menu_edit: 'Vælg',
    mapper_menu_done: 'Luk redigering',
    mapper_menu_share: 'Del',
    mapper_menu_upload: 'Upload',
    mapper_menu_create: 'Opret mappe',
    mapper_menu_rename: 'Omd\u00f8b mappe',
    mapper_menu_refresh_previews: 'Find nye previews',
    mapper_refresh_previews_select_one: 'V\u00e6lg pr\u00e6cis \u00e9n mappe.',
    mapper_refresh_previews_success: 'Mappepreviews opdateret',
    mapper_refresh_previews_failed: 'Kunne ikke finde mappepreviews',
    mapper_ctx_upload: 'Upload',
    mapper_ctx_create_folder: 'Opret mappe',
    mapper_ctx_select: 'V\u00e6lg',
    mapper_ctx_rename: 'Omd\u00f8b',
    mapper_ctx_delete: 'Slet',
    viewer_save: 'Gem original i Fotos',
    viewer_preparing: 'Henter original…',
    viewer_save_ready: 'Tryk på Gem igen for at åbne delingsmenuen.',
    viewer_save_failed: 'Originalen kunne ikke hentes.',
    viewer_save_file: 'Kan ikke deles. Tryk på Gem igen for at hente originalfilen.',
    viewer_delete_photo: 'Slet billedet?',
    viewer_delete_video: 'Slet videoen?',
    viewer_delete_warning: 'Det kan ikke fortrydes.',
    viewer_deleting: 'Sletter…',
    viewer_delete_error: 'Filen kunne ikke slettes. Prøv igen.',
    mapper_ctx_choose_thumbnails: 'V\u00e6lg nye thumbnails til mappen',
    mapper_thumb_picker_title: 'V\u00e6lg nye thumbnails',
    mapper_thumb_picker_hint: 'V\u00e6lg 1, 2 eller 4 billeder til mappens forsidebillede.',
    mapper_thumb_picker_save: 'Gem',
    mapper_thumb_picker_empty: 'Denne mappe har ingen billeder endnu.',
    mapper_thumb_picker_loading: 'Henter billeder\u2026',
    mapper_thumb_picker_load_failed: 'Kunne ikke hente billeder',
    mapper_thumb_picker_invalid_count: 'V\u00e6lg 1, 2 eller 4 billeder.',
    mapper_thumb_picker_success: 'Thumbnails opdateret',
    mapper_thumb_picker_failed: 'Kunne ikke gemme thumbnails',
    detail_rethumb_title: 'Genskab thumbnail',
    detail_rethumb_success: 'Thumbnail genskabt',
    detail_rethumb_failed: 'Thumbnail kunne ikke genskabes',
    nav_momenter: '🧳 Minder',
    view_momenter_title: 'Minder',
    view_momenter_sub: 'Automatisk fundne rejser og årsoverblik',
    momenter_find_new: 'Find nye minder',
    momenter_finding: 'Leder efter minder...',
    momenter_scan_grouping: 'Grupperer billeder efter dato og sted…',
    momenter_scan_places: 'Undersøger seværdigheder · minde {current} af {total}…',
    momenter_scan_regions: '{photos} GPS-billeder · område {region} af {regions}',
    momenter_scan_saving: 'Gemmer og opdaterer minder…',
    momenter_possible_place: 'Muligt besøg: {place}',
    momenter_find_done: 'Fandt {n} nye minder',
    momenter_find_failed: 'Kunne ikke finde minder',
    momenter_find_zero_debug: 'Ingen nye minder. Scannede {scanned} billeder ({dated} med dato) i {segments} grupper. Sprunget over: {tooFew} med for få billeder, {tooShort} med for kort periode, {homeOnly} fra hverdagsmønstre, {alreadyCovered} allerede dækket. Tidligere valg og afvisninger bevares.',
    momenter_suggested_heading: 'Forslag',
    momenter_saved_heading: 'Gemte minder',
    momenter_hidden: 'Skjulte minder',
    momenter_back: 'Tilbage til minder',
    momenter_restore: 'Vis igen',
    momenter_restore_failed: 'Kunne ikke vise mindet igen',
    momenter_hidden_empty: 'Ingen skjulte minder.',
    momenter_empty: 'Ingen minder endnu. En administrator kan bruge «Find nye minder» til at finde ture, dagsoplevelser og årsoverblik.',
    momenter_empty_suggested: 'Ingen nye forslag lige nu.',
    momenter_accept: 'Gem',
    momenter_dismiss: 'Skjul',
    momenter_play: 'Afspil',
    momenter_opening: 'Åbner...',
    momenter_delete: 'Slet',
    momenter_rename_prompt: 'Titel på mindet',
    momenter_accept_failed: 'Kunne ikke gemme mindet',
    momenter_dismiss_failed: 'Kunne ikke skjule mindet',
    momenter_delete_confirm: 'Slet dette minde?',
    momenter_delete_failed: 'Kunne ikke slette mindet',
    momenter_load_failed: 'Kunne ikke hente minder',
    momenter_kind_trip: 'Rejse',
    momenter_kind_year_review: 'Årsoverblik',
    momenter_make_video: '🎬 Lav video',
    momenter_video_queued: 'Videoen bliver lavet...',
    momenter_video_done: 'Video klar',
    momenter_video_failed: 'Video kunne ikke laves',
    momenter_video_download: 'Download video',
    mapper_create_modal_title: 'Opret mappe',
    mapper_create_pending: 'Opretter...',
    mapper_rename_modal_title: 'Omd\u00f8b mappe',
    mapper_rename_action: 'Gem nyt navn',
    mapper_rename_pending: 'Omd\u00f8ber...',
    mapper_rename_placeholder: 'Nyt mappenavn',
    mapper_rename_select_one: 'V\u00e6lg pr\u00e6cis \u00e9n mappe at omd\u00f8be.',
    mapper_rename_root_block: 'Rodmappen kan ikke omd\u00f8bes.',
    mapper_rename_name_required: 'Skriv nyt mappenavn f\u00f8rst.',
    mapper_rename_same_name: 'Det nye navn skal v\u00e6re anderledes.',
    mapper_rename_failed: 'Kunne ikke omd\u00f8be mappe',
    mapper_rename_error: 'Fejl ved omd\u00f8bning af mappe.',
    mapper_rename_success: 'Mappe omd\u00f8bt',
    mapper_delete_selected: 'Slet valgte',
    mapper_download: 'Download',
    mapper_download_folder: 'Download mappe',
    download_hint_folder: 'Hele mappen med undermapper hentes som ZIP.',
    mapper_download_converted: 'Download konverterede',
    mapper_download_original: 'Download originale',
    download_modal_title: 'Download',
    download_modal_question: 'Vælg hvad der skal hentes:',
    download_date_legend: 'Dato på de gemte billeder',
    download_date_original_title: 'Bevar original dato',
    download_date_original_help: 'Billedets optagelsesdato bevares.',
    download_date_today_title: 'Brug dags dato',
    download_date_today_help: 'Billedet vises blandt de nyeste i din foto-app.',
    download_hint_zip: 'Ved flere valg pakkes de som ZIP.',
    download_hint_mobile: 'På telefonen klargøres alle valgte filer enkeltvis – aldrig som ZIP.',
    download_mobile_ready_share: '{count} fil(er) er klar. Tryk “Gem i Fotos” for at åbne telefonens delingsmenu.',
    download_mobile_ready_fallback: '{count} fil(er) er klar. Browseren kan ikke åbne foto-appen her; download dem enkeltvis.',
    download_mobile_share: 'Gem i Fotos',
    download_mobile_fallback: 'Download enkeltvis',
    download_mobile_fallback_next: 'Hent fil {current} af {total}',
    download_mobile_shared: 'Filerne blev sendt til telefonens delingsmenu.',
    download_mobile_fallback_started: 'De valgte filer downloades enkeltvis.',
    download_mobile_share_failed: 'Kunne ikke åbne telefonens delingsmenu.',
    download_status_ready: 'Download: Klar',
    download_status_preparing: 'Download: Forbereder...',
    download_status_fetching_one: 'Downloader billede...',
    download_status_fetching_many: 'Klargør billede {current} af {total}...',
    download_status_zipping: 'Pakker ZIP på server...',
    download_status_receiving: 'Henter fil... {pct}%',
    download_status_done: 'Download klar',
    download_status_failed: 'Download fejlede',
    download_status_cancel_title: 'Stop download',
    download_status_cancelled: 'Download annulleret',
    download_status_already_running: 'Der kører allerede en download.',
    mapper_select_all: 'Vælg alle',
    mapper_clear_selection: 'Fjern valgte',
    mapper_cancel: 'Annuller',
    mapper_create_name_required: 'Skriv mappenavn først.',
    mapper_create_failed: 'Kunne ikke oprette mappe',
    mapper_create_error: 'Fejl ved oprettelse af mappe.',
    mapper_created_status: 'Mappe oprettet',
    mapper_select_delete_none: 'Vælg mindst én mappe at slette.',
    mapper_select_download_none: 'Vælg mindst ét billede at downloade.',
    mapper_delete_confirm: 'Slet {count} mappe(r) inkl. alt indhold? Dette kan ikke fortrydes.',
    mapper_delete_pending: 'Sletter...',
    mapper_delete_progress: 'Sletter {kind}: {done} af {total} · {remaining} tilbage',
    mapper_delete_counting: 'Tæller filer…',
    mapper_delete_file_progress: 'Slettet {done} af {total} filer · {percent} %',
    mapper_delete_cleanup: 'Slettet {done} filer · rydder op i indeks…',
    mapper_delete_file_refreshing: 'Slettet {done} filer · opdaterer visning…',
    mapper_delete_folders: 'mapper',
    mapper_delete_photos: 'billeder',
    mapper_delete_refreshing: 'Slettet {total} af {total} · opdaterer visning…',
    mapper_delete_partial: '{done} af {total} behandlet. {error}',
    mapper_delete_incomplete: 'Ikke alle valgte billeder kunne slettes. Kontrollér adgang og opdatér visningen.',
    mapper_delete_failed: 'Kunne ikke slette mapper',
    mapper_delete_error: 'Fejl ved sletning af mapper.',
    mapper_delete_success: 'Slettet {count} mappe(r) og {removed} indekserede filer.',
    mapper_share_title: 'Del mapper',
    mapper_share_generate: 'Generer link',
    mapper_share_generating: 'Genererer...',
    mapper_share_name_label: 'Navn',
    mapper_share_name_placeholder: 'F.eks. Familie sommer 2026',
    mapper_share_folder_label: 'Valgte mapper',
    mapper_share_expire_label: 'Gyldig i',
    mapper_share_expire_unit_label: 'Enhed',
    mapper_share_expire_days: 'Dage',
    mapper_share_expire_hours: 'Timer',
    share_show_others: 'Vis andres uploads',
    share_show_others_hint: 'Slå fra for kun at vise besøgendes egne uploads. Brugere med mappeadgang kan stadig se alt.',
    mapper_share_permission_label: 'Adgang',
    mapper_share_perm_view: 'Se',
    mapper_share_perm_download: 'Se',
    mapper_share_perm_upload: 'Se og upload',
    mapper_share_perm_manage: 'Se, upload og slette',
    mapper_share_duckdns_toggle: 'Brug DNS-link',
    mapper_share_duckdns_not_configured: 'DNS-link er ikke konfigureret under DNS.',
    mapper_share_password_toggle: 'Kodebeskyt link',
    mapper_share_require_name_toggle: 'Kræv navn ved åbning',
    mapper_share_password_label: 'Adgangskode',
    mapper_share_password_placeholder: 'Mindst 4 tegn',
    mapper_share_result_label: 'Share-link',
    mapper_share_copy: 'Kopiér',
    mapper_share_select_one: 'Vælg mindst én mappe først.',
    mapper_share_create_failed: 'Kunne ikke oprette share-link',
    mapper_share_created: 'Share-link oprettet.',
    mapper_share_copy_ok: 'Share-link kopieret.',
    mapper_share_copy_fail: 'Kunne ikke kopiere link automatisk.',
    profile_title: 'Profil',
    profile_close: 'Luk',
    profile_username: 'Brugernavn',
    profile_password_new_optional: 'Nyt password (valgfrit)',
    profile_password_repeat: 'Gentag nyt password',
    profile_password_repeat_placeholder: 'Gentag password',
    profile_password_unchanged_placeholder: 'Tom = uændret',
    profile_ui_lang: 'UI-sprog',
    profile_search_lang: 'Søgesprog',
    profile_theme: 'Tema',
    theme_auto: 'Auto',
    theme_light: 'Lys',
    theme_dark: 'Mørk',
    profile_save: 'Gem profil',
    profile_saved: 'Profil opdateret',
    status_errors_label: 'fejl',
    status_error_prefix: 'Fejl:',
    status_ready_scan: "Klar. Tryk 'Scan bibliotek' for at indeksere dine billeder.",
    scan_modal_title: 'Scan bibliotek',
    scan_modal_text: 'Vil du starte en fuld scanning af biblioteket nu?',
    scan_modal_close: 'Luk',
    scan_modal_cancel: 'Annuller',
    scan_modal_start: 'Start scan',
    ai_scope_title_ai: 'Start AI-embeddings',
    ai_scope_title_desc: 'Start AI beskrivelser',
    ai_scope_title_desc_model: 'Skift model for AI beskrivelser',
    ai_scope_title_faces: 'Start ansigtsindeksering',
    ai_scope_text: 'Vil du køre på alle eksisterende filer, eller kun på nye uploads fremover?',
    ai_scope_all: 'Alle eksisterende',
    ai_scope_new: 'Kun nye uploads fremover',
    ai_scope_cancel: 'Annuller',
    conversion_scope_title_heic: 'Start HEIC-konvertering',
    conversion_scope_title_raw: 'Start RAW/DNG-konvertering',
    conversion_scope_title_mov: 'Start MOV-konvertering',
    conversion_scope_text: 'Vil du konvertere alle eksisterende filer nu, eller kun nye uploads fremover?',
    conversion_scope_all: 'Alle eksisterende',
    conversion_scope_new: 'Kun nye uploads fremover',
    conversion_scope_cancel: 'Annuller',
    users_loading: 'Indlæser…',
    users_load_error: 'Kan ikke hente brugere.',
    users_panel_title: 'Brugere',
    users_add_user: 'Tilføj bruger',
    users_no_users: 'Ingen brugere',
    users_col_id: 'ID',
    users_col_username: 'Brugernavn',
    users_col_role: 'Rolle',
    users_col_language: 'Sprog (UI/Søgning)',
    users_col_2fa: '2FA',
    users_btn_folders: 'Mapper',
    users_btn_edit: 'Rediger',
    users_btn_delete: 'Slet',
    users_create_title: 'Tilføj bruger',
    users_edit_title: 'Rediger bruger',
    users_folders_title: 'Mappeadgang',
    users_folders_hint: 'Klik på den valgte markering igen for at fjerne tilladelsen. Hvis du vælger en undermappe, vises overmapper automatisk kun som sti. Adgang fra en overmappe skal fjernes på overmappen.',
    users_save_access: 'Gem adgang',
    users_label_username: 'Brugernavn',
    users_label_password: 'Adgangskode',
    users_label_new_password_optional: 'Nyt password (valgfrit)',
    users_label_role: 'Rolle',
    users_label_ui_language: 'UI-sprog',
    users_label_search_language: 'Søgesprog',
    users_role_user: 'Bruger',
    users_role_manager: 'Manager',
    users_role_admin: 'Admin',
    users_enable_2fa_start: 'Aktivér 2FA fra start',
    users_close: 'Luk',
    users_cancel: 'Annuller',
    users_create: 'Opret',
    users_save: 'Gem',
    users_acl_none_found: 'Ingen mapper fundet endnu.',
    users_acl_all_folders: 'Ingen mapper valgt',
    users_acl_selected_suffix: 'valgte mapper',
    users_acl_user_prefix: 'Bruger',
    users_status_acl_save_failed: 'Kunne ikke gemme mappeadgang:',
    users_status_acl_saved: 'Mappeadgang gemt',
    users_confirm_delete: 'Slet bruger',
    users_status_delete_failed: 'Kunne ikke slette:',
    users_status_deleted: 'Bruger slettet',
    users_status_username_required: 'Brugernavn må ikke være tomt.',
    users_status_update_failed: 'Kunne ikke gemme bruger:',
    users_status_updated: 'Bruger opdateret',
    users_status_username_password_required: 'Udfyld brugernavn og adgangskode.',
    users_status_create_failed: 'Kunne ikke oprette:',
    users_status_created: 'Bruger oprettet',
    users_login_log_title: 'Login-log',
    users_login_log_empty: 'Ingen login-forsøg endnu.',
    users_login_col_time: 'Tidspunkt',
    users_login_col_user: 'Bruger',
    users_login_col_status: 'Status',
    users_login_col_reason: 'Hændelse',
    users_login_col_ip: 'IP',
    users_login_col_country: 'Land',
    users_login_col_device: 'Enhed',
    users_login_status_ok: 'OK',
    users_login_status_fail: 'Fejl',
    users_login_unknown: 'Ukendt',
    users_select_all: 'Markér alle',
    users_clear_all: 'Fjern alle markeringer',
    mapper_tree_expand: 'Fold mappe ud',
    mapper_tree_collapse: 'Fold mappe sammen',
    upload_failed_generic: 'Upload fejlede',
    upload_mapper_only: 'Upload er kun aktiv i Mapper-sektionen.',
    person_rename_save_failed: 'Kunne ikke gemme navn',
    person_rename_merged: 'Person flettet til',
    person_name_updated: 'Navn opdateret',
    person_rename_merge_error: 'Fejl ved navngivning/merge',
    person_unknown_cannot_rename: 'Ukendte kan ikke omdøbes',
    person_rename_title: 'Navngiv / merge person',
    person_rename_new_placeholder: 'Søg eller opret person',
    person_rename_save: 'Opret',
    person_rename_no_matches: 'Ingen personer matcher. Tryk Opret for at bruge navnet.',
    person_rename_none: 'Ingen eksisterende navne endnu',
    person_unknown: 'Ukendt',
    person_maybe_name: 'Måske {name}?',
    person_count_suffix: 'billede(r)',
    person_hidden_badge: 'Skjult',
    person_show_face_boxes: 'Vis ansigtsbokse',
    person_btn_accept_maybe: 'Ja',
    person_btn_rename: 'Navngiv',
    person_btn_edit_name: 'Omdøb',
    person_photo_reassign_title: 'Flyt ansigt til person',
    person_photo_reassign_help: 'Vælg den person, som ansigtet på dette billede tilhører.',
    person_photo_reassign_success: 'Ansigtet er flyttet til {name}.',
    person_photo_reassign_failed: 'Kunne ikke flytte ansigtet.',
    person_btn_hide: 'Skjul',
    person_btn_unhide: 'Vis',
    person_hide_confirm: 'Skjul denne person fra listen?',
    person_hide_failed: 'Kunne ikke skjule',
    person_hidden_ok: 'Person skjult',
    person_hide_error: 'Fejl ved skjul',
    person_unhide_failed: 'Kunne ikke gendanne',
    person_unhidden_ok: 'Person vist igen',
    person_unhide_error: 'Fejl ved gendannelse',
    people_match_btn: 'Match scan (ukendte → kendte)',
    people_match_running: 'Scanner…',
    people_match_failed: 'Match scan fejlede',
    people_match_done: 'Match scan færdig: {matched} matchet ud af {scanned}',
    person_more_matches_found: 'Matchede {count} ansigt(er) mere.',
    users_panel_render_error: 'Fejl',
    twofa_loading: 'Indlæser…',
    twofa_load_failed: 'Kan ikke hente 2FA-status.',
    twofa_remember_days: 'Husk dage',
    twofa_onetime_code: 'Engangskode',
    twofa_code_placeholder: '6-cifret kode',
    twofa_disable: 'Deaktivér',
    twofa_enable: 'Aktivér',
    twofa_regen: 'Forny QR / nøgle',
    twofa_save_btn: 'Gem',
    twofa_status_label: 'Status',
    twofa_status_enabled: 'Aktiveret',
    twofa_status_disabled: 'Deaktiveret',
    twofa_error_prefix: '2FA-fejl:',
    twofa_updated: '2FA opdateret',
    scan_done_or_stopped: 'Scan færdig eller stoppet.',
    scan_stop_failed: 'Kunne ikke stoppe scan.',
    scan_stopping: 'Stopper scan...',
    scan_stop_error: 'Fejl ved stop scan.',
    scan_failed: 'Scan fejlede',
    scan_started_hint: "Scan startet... klik 'Stop scan' for at afbryde.",
    scan_error_prefix: 'Fejl under scan:',
    rescan_starting: 'Rescanner metadata for eksisterende billeder...',
    rescan_failed: 'Rescan fejlede',
    rescan_error: 'Fejl ved rescan.',
    rescan_done_prefix: 'Rescan færdig. Gennemgået',
    rethumb_starting: 'Genbygger thumbnails (kan tage lidt tid)...',
    rethumb_failed: 'Genbyg thumbnails fejlede',
    rethumb_error: 'Fejl ved genbyg thumbnails.',
    rethumb_done_prefix: 'Genbyg thumbnails færdig. Behandlet',
    stop_all_processes_confirm: 'Stop alle igangværende processer? Aktive enkeltkald stopper først ved næste sikre punkt.',
    stop_all_processes_stopping: 'Stopper alle processer...',
    stop_all_processes_done: 'Stop sendt til alle processer.',
    stop_all_processes_failed: 'Kunne ikke stoppe alle processer.',
    stop_all_processes_error: 'Fejl ved stop af processer.',
    clear_confirm: 'Nulstil indeks? Dette sletter data, thumbnails og konverterede kopier i FjordLens (ikke dine originale billeder). Fortsæt?',
    clear_starting: 'Sletter indeks og thumbnails...',
    clear_failed: 'Fejl ved nulstilling:',
    clear_unknown: 'ukendt',
    clear_error: 'Fejl ved nulstilling.',
    clear_done_prefix: 'Indeks nulstillet. Slettet',
    factory_confirm: 'Fabriksnulstil? Dette sletter alt INDHOLD: indeksering, personer/ansigter, thumbnails, konverterede kopier, uploads og midlertidige filer. Brugere og indstillinger bevares. Originale billeder røres ikke. Fortsæt?',
    factory_starting: 'Udfører fabriksnulstilling af indhold…',
    factory_failed: 'Fabriksnulstilling fejlede:',
    factory_error: 'Fejl ved fabriksnulstilling.',
    factory_done: 'Fabriksnulstilling gennemført. Indhold slettet – brugere bevaret.',
    file_picker_open_failed: 'Kunne ikke åbne filvælger.',
    ai_starting: 'Starter AI-indeksering (embeddings)...',
    ai_start_failed: 'Kunne ikke starte AI-indeksering.',
    ai_enabled_new_uploads: 'AI aktiveret for nye uploads fremover.',
    ai_started_bg: 'AI-indeksering er startet i baggrunden.',
    ai_start_error: 'Fejl ved start af AI-indeksering.',
    ai_stop_failed: 'Kunne ikke stoppe AI-indeksering.',
    ai_stopped: 'AI-indeksering stoppet.',
    ai_stop_error: 'Fejl ved stop af AI-indeksering.',
    ai_desc_starting: 'Starter AI-beskrivelser…',
    ai_desc_start_failed: 'Kunne ikke starte AI-beskrivelser.',
    ai_desc_enabled_new_uploads: 'AI-beskrivelser aktiveret for nye uploads fremover.',
    ai_desc_started_bg: 'AI-beskrivelser er startet i baggrunden.',
    ai_desc_start_error: 'Fejl ved start af AI-beskrivelser.',
    ai_desc_model_changed_new: 'Beskrivelsesmodel ændret for nye uploads fremover.',
    ai_desc_model_changed_all: 'Beskrivelsesmodel ændret. Genkører på alle eksisterende filer i baggrunden.',
    ai_desc_model_change_failed: 'Kunne ikke ændre beskrivelsesmodel.',
    ai_desc_stop_failed: 'Kunne ikke stoppe AI-beskrivelser.',
    ai_desc_stopped: 'AI-beskrivelser stoppet.',
    ai_desc_stop_error: 'Fejl ved stop af AI-beskrivelser.',
    ai_desc_force_stopping: 'Afbryder Qwen...',
    ai_desc_force_failed: 'Kunne ikke afbryde Qwen.',
    ai_desc_force_error: 'Fejl ved afbrydelse af Qwen.',
    status_model_label: 'Model',
    faces_starting: 'Starter ansigtsindeksering…',
    faces_start_failed: 'Kunne ikke starte ansigtsindeksering',
    faces_enabled_new_uploads: 'Ansigtsindeksering aktiveret for nye uploads fremover.',
    faces_started_bg: 'Ansigtsindeksering kører i baggrunden.',
    faces_start_error: 'Fejl ved start af ansigtsindeksering',
    faces_stop_failed: 'Kunne ikke stoppe ansigtsindeksering.',
    faces_stopped: 'Ansigtsindeksering stoppet.',
    faces_stop_error: 'Fejl ved stop af ansigtsindeksering.',
    date_update_failed: 'Kunne ikke opdatere dato',
    date_updated: 'Dato opdateret',
    update_error: 'Fejl ved opdatering',
    gps_update_failed: 'Kunne ikke opdatere GPS',
    gps_updated: 'GPS opdateret',
    uploader_update_failed: 'Kunne ikke opdatere uploader',
    uploader_updated: 'Uploader opdateret',
    weather_fetching: 'Henter vejr...',
    weather_fetch_failed: 'Vejret kan ikke hentes',
    weather_ready_to_fetch: 'Klar til hentning',
    weather_missing_inputs: 'Kræver GPS/by og dato',
    weather_updated: 'Vejrdata gemt',
    weather_no_rain: 'Ingen regn',
    weather_wind: 'Vind',
    similar_fetch_failed: 'Kunne ikke hente lignende',
    similar_fetch_error: 'Fejl ved hentning af lignende',
    similar_view_title: 'Lignende billeder',
    similar_view_subtitle: 'Fundet via billed-embedding',
    similar_modal_title: 'Lignende billeder',
    similar_modal_loading: 'Finder lignende billeder...',
    similar_modal_empty: 'Ingen lignende billeder fundet med nuværende metode og indstillinger.',
    similar_modal_count: 'Fundet {count} lignende billeder (grænser: pHash {phash}, dHash {dhash}, aHash {ahash}).',
    similar_modal_count_ai: 'Fundet {count} lignende billeder med AI-embedding (AI min {aiMin}%).',
    similar_modal_count_hybrid: 'Fundet {count} lignende billeder med Hash + AI (AI min {aiMin}%, grænser: pHash {phash}, dHash {dhash}, aHash {ahash}).',
    similar_source_label: 'Matcher fra',
    similar_method_label: 'Metode',
    similar_method_hash: 'Hash',
    similar_method_ai: 'AI',
    similar_method_hybrid: 'Hash + AI',
    similar_ai_min_label: 'AI min',
    similar_phash_label: 'pHash',
    similar_dhash_label: 'dHash',
    similar_ahash_label: 'aHash',
    similar_distance_find: 'Find',
    detail_reprocess: 'Kør efterflow',
    detail_reprocess_title: 'Kør hele efter-upload-flowet igen',
    detail_reprocess_starting: 'Efterbehandling startet…',
    detail_reprocess_running: 'Efterbehandler: {phase}',
    detail_reprocess_queued: 'I kø som nr. {position}',
    detail_reprocess_waiting: 'Venter på aktiv efterbehandling…',
    detail_reprocess_done: 'Efterbehandlingen er færdig.',
    detail_reprocess_failed: 'Efterbehandlingen fejlede.',
    raw_meta_show: 'Vis rå metadata (JSON)',
    raw_meta_hide: 'Skjul rå metadata (JSON)',
  },
  en: {
    nav_timeline: '📅 Timeline',
    nav_favorites: '⭐ Favorites',
    nav_places: '📍 Places',
    nav_cameras: '📸 Cameras',
    nav_folders: '🗂️ Folders',
    nav_photoframe: '🖼️ Photoframe',
    nav_people: '🙂 People',
    nav_settings: '⚙️ Settings',
    profile_link: 'Profile',
    logout_link: 'Log out',
    search_placeholder: 'Filename or @person · Enter to search',
    tab_maint: 'Maintenance',
    tab_update: 'Update',
    tab_ai: 'AI',
    tab_upload_workflow: 'Upload workflow',
    tab_file_types: 'File types',
    tab_hardware: 'Hardware',
    tab_heic: 'Conversion',
    tab_video: 'Video',
    tab_dns: 'DNS',
    tab_shared: 'Shared',
    tab_logs: 'Logs',
    tab_users: 'Users',
    tab_twofa: 'My 2FA',
    profile_open_twofa: 'Manage 2FA',
    tab_profile: 'Profile',
    tab_other: 'Other',
    video_settings_title: 'Video playback',
    video_settings_desc: 'Choose whether videos start playing automatically when they are opened or swiped into view.',
    video_autoplay_toggle: 'Play videos automatically',
    video_autoplay_on: 'Autoplay: on',
    video_autoplay_off: 'Autoplay: off',
    video_settings_load_failed: 'Could not load the video setting.',
    video_settings_save_failed: 'Could not save the video setting.',
    video_play: 'Play video',
    video_retry: 'Try again',
    upload_workflow_title: 'Upload workflow',
    upload_workflow_desc: 'Choose how upload post-processing runs.',
    upload_workflow_gentle_title: 'Gentle',
    upload_workflow_gentle_desc: 'Runs one phase at a time to keep system load low.',
    upload_workflow_aggressive_title: 'Power mode',
    upload_workflow_aggressive_desc: 'Runs phases in parallel and keeps the selected number of face jobs active.',
    upload_workflow_extra_info: 'Thumbnail runtime: {thumb_runtime} · Face batch: {batch_size} · dynamic queue',
    upload_workflow_save: 'Save workflow',
    upload_workflow_saved: 'Upload workflow saved.',
    upload_workflow_load_failed: 'Could not load upload workflow.',
    upload_workflow_save_failed: 'Could not save upload workflow.',
    upload_workflow_running: 'Parallel processing…',
    file_types_title: 'Upload file types',
    file_types_desc: 'Whitelist the file extensions FjordLens may receive. Unknown types upload as files without media processing.',
    file_types_add: 'Add',
    file_types_reset: 'Reset',
    file_types_save: 'Save file types',
    file_types_saved: 'File types saved.',
    file_types_load_failed: 'Could not load file types.',
    file_types_save_failed: 'Could not save file types.',
    file_types_invalid: 'Enter a file type like .png.',
    file_types_unsupported: '{ext} can be added, but will not be processed as an image or video.',
    file_types_duplicate: '{ext} is already on the list.',
    file_types_allowed_empty: 'No file types are allowed.',
    file_types_blocked_title: 'Blocked file types',
    file_types_blocked_desc: 'Default media file types that are not on the whitelist.',
    file_types_blocked_empty: 'No default media file types are blocked.',
    upload_blocked_file_types: 'Blocked file type: {types}. Only whitelisted file types are uploaded.',
    upload_proc_metadata: 'Metadata',
    upload_proc_thumbnails: 'Thumbnails',
    upload_proc_faces: 'Faces',
    upload_proc_embeddings: 'Embeddings',
    upload_proc_descriptions: 'Descriptions',
    background_status_reconnecting: 'connection lost – reconnecting',
    upload_proc_off: 'Disabled',
    upload_proc_queue: 'queued: {count}',
    upload_proc_running: 'running: {count}',
    view_timeline_title: 'Timeline',
    view_timeline_sub: 'Date grouped overview (year/month)',
    view_favorites_title: 'Favorites',
    view_favorites_sub: 'Starred photos',
    view_steder_title: 'Places',
    view_steder_sub: 'Photos with location metadata',
    view_kameraer_title: 'Cameras',
    view_kameraer_sub: 'Photos grouped by camera model',
    view_mapper_title: 'Folders',
    view_mapper_sub: 'Grouped by source folder',
    view_photoframe_title: 'Photoframe',
    view_photoframe_sub: 'Status for your photo frames',
    view_personer_title: 'People',
    view_personer_sub: '',
    view_settings_title: 'Settings',
    view_settings_sub: 'Maintenance and administration',
    sort_date_desc: 'Newest first',
    sort_date_asc: 'Oldest first',
    sort_name_asc: 'Name A-Z',
    sort_name_desc: 'Name Z-A',
    sort_size_desc: 'Largest first',
    sort_size_asc: 'Smallest first',
    stat_photos: 'Photos',
    stat_people: 'People',
    stat_favorites: 'Favorites',
    stat_selected: 'Selected',
    stat_show_hidden: 'Show hidden',
    stat_show_single: 'Show single finds',
    empty_people: 'No people yet. Upload photos with faces or run face indexing.',
    empty_no_photos: 'No photos yet. Drop files to upload or scan the library.',
    empty_no_matches: "No photos match the current filters yet. Try 'Scan library'.",
    empty_mapper_tree: 'No folders yet.',
    photoframe_intro_title: 'Photoframe',
    photoframe_intro_sub: 'Overview of your photo frames and whether they are online.',
    photoframe_loading: 'Checking photo frames...',
    photoframe_refresh: 'Refresh',
    photoframe_empty_title: 'No photo frames configured yet.',
    photoframe_empty_sub: 'Generate a token with \"Create frame\", paste it on the frame, and wait for first connection.',
    photoframe_status_online: 'Online',
    photoframe_status_offline: 'Offline',
    photoframe_status_unknown: 'Unknown',
    photoframe_last_checked: 'Last checked',
    photoframe_card_endpoint: 'Endpoint',
    photoframe_card_ip: 'IP',
    photoframe_card_local_ip: 'Local IP',
    photoframe_card_token: 'Token',
    photoframe_card_scope: 'Content',
    photoframe_scope_summary_all: 'All photos',
    photoframe_scope_summary_folders: 'Folders ({count})',
    photoframe_scope_summary_photos: 'Photos ({count})',
    photoframe_card_last_seen: 'Last online',
    photoframe_card_setup: 'Setup',
    photoframe_setup_ready: 'Ready',
    photoframe_setup_pending: 'Setup needed',
    photoframe_card_feed: 'Feed',
    photoframe_card_error: 'Error',
    photoframe_card_update: 'Update',
    photoframe_card_sync: 'Sync',
    photoframe_card_version: 'Version',
    photoframe_card_video_prepare: 'Video prepare',
    photoframe_video_prepare_processing: 'Preparing videos',
    photoframe_video_prepare_pending: 'Waiting to prepare',
    photoframe_video_prepare_retrying: 'Starting prepare',
    photoframe_video_prepare_ready: 'Ready',
    photoframe_video_prepare_progress: '{ready}/{total} ready - {queued} queued - {waiting} missing',
    photoframe_video_prepare_capped: '(sample)',
    photoframe_version_latest: 'Latest',
    photoframe_version_outdated: 'Needs update',
    photoframe_version_unknown: 'Unknown',
    photoframe_update_btn: 'Update device',
    photoframe_update_upload_btn: 'Upload zip',
    photoframe_update_upload_all_btn: 'Upload zip to all',
    photoframe_update_confirm: 'Start background update for {name}?',
    photoframe_update_upload_confirm: 'Start update for {name} using zip file {file}?',
    photoframe_update_upload_all_confirm: 'Start update for all ({count}) using zip file {file}?',
    photoframe_update_queued: 'Update queued.',
    photoframe_update_upload_queued: 'Zip uploaded and update queued.',
    photoframe_update_upload_all_queued: 'Zip uploaded. {count} frames queued.',
    photoframe_update_failed: 'Could not start update.',
    photoframe_update_upload_failed: 'Could not upload update zip.',
    photoframe_update_upload_all_failed: 'Could not start update for all.',
    photoframe_update_cancel_btn: 'Stop update',
    photoframe_update_cancel_confirm: 'Stop update for {name}?',
    photoframe_update_cancel_done: 'Update stopped.',
    photoframe_update_cancel_failed: 'Could not stop update.',
    photoframe_restart_kiosk_btn: 'Restart kiosk',
    photoframe_restart_kiosk_confirm: 'Restart kiosk mode for {name}?',
    photoframe_restart_kiosk_queued: 'Kiosk restart queued for device.',
    photoframe_restart_kiosk_failed: 'Could not queue kiosk restart.',
    photoframe_reset_device_btn: 'Reset',
    photoframe_reset_device_confirm: 'Reset {name}? This deletes settings and cached photos/videos.',
    photoframe_reset_device_queued: 'Device reset queued.',
    photoframe_reset_device_failed: 'Could not queue device reset.',
    photoframe_open_settings_btn: 'Settings',
    photoframe_open_settings_failed: 'Could not open settings.',
    photoframe_open_settings_waiting: 'Connecting to the frame...',
    photoframe_open_settings_ready: 'Frame is ready. Opening settings...',
    photoframe_open_settings_popup_blocked: 'Browser blocked a new window. Allow popups to open settings.',
    photoframe_update_state_queued: 'Waiting for device',
    photoframe_update_state_downloading: 'Downloading',
    photoframe_update_state_installing: 'Installing',
    photoframe_update_state_restarting: 'Restarting',
    photoframe_update_state_success: 'Updated',
    photoframe_update_state_failed: 'Failed',
    photoframe_sync_state_sending: 'Sending photos',
    photoframe_sync_state_sent: 'Photos sent',
    photoframe_show_token_btn: 'Show token',
    photoframe_preview_toggle_on: 'Preview on',
    photoframe_preview_toggle_off: 'Preview off',
    photoframe_scope_btn: 'Content',
    photoframe_delete_btn: 'Delete',
    photoframe_delete_confirm: 'Delete token for {name}?',
    photoframe_delete_done: 'Token deleted.',
    photoframe_delete_failed: 'Could not delete token.',
    photoframe_show_token_title: 'Show token',
    photoframe_show_token_for: 'Token for {name}',
    photoframe_show_token_loading: 'Loading token...',
    photoframe_show_token_unavailable: 'Token is not available for this record.',
    photoframe_show_token_failed: 'Could not fetch token.',
    photoframe_show_token_close: 'Close',
    photoframe_scope_title: 'Choose content',
    photoframe_scope_target: 'Access for {name}',
    photoframe_scope_mode_label: 'What may this frame display?',
    photoframe_scope_mode_all: 'All photos',
    photoframe_scope_mode_folders: 'Only selected folders',
    photoframe_scope_mode_photos: 'Only selected photos',
    photoframe_scope_folders_label: 'Folders',
    photoframe_scope_photos_label: 'Photos',
    photoframe_scope_search_placeholder: 'Search photos or id',
    photoframe_scope_search_btn: 'Search',
    photoframe_scope_select_mode: 'Select',
    photoframe_scope_done_mode: 'Done',
    photoframe_scope_select_visible: 'Select visible',
    photoframe_scope_unselect_visible: 'Unselect visible',
    photoframe_scope_selected_count: '{count} selected',
    photoframe_scope_folder_selected: 'Selected photos',
    photoframe_scope_folder_all: 'All folders',
    photoframe_scope_hold_hint: 'Long-press an image to start selecting',
    photoframe_scope_empty_folders: 'No folders found.',
    photoframe_scope_empty_photos: 'No photos found.',
    photoframe_scope_save: 'Save',
    photoframe_scope_saved: 'Access saved.',
    photoframe_scope_saved_with_video_prepare: 'Access saved. Video preparation started for {count} videos.',
    photoframe_scope_save_failed: 'Could not save access.',
    photoframe_scope_load_failed: 'Could not load access data.',
    photoframe_source_setting: 'Source: app setting',
    photoframe_source_env: 'Source: environment variable',
    photoframe_source_file: 'Source: config file',
    photoframe_source_tokens: 'Source: tokens',
    photoframe_source_none: 'Source: none',
    photoframe_create_btn: 'Create frame',
    photoframe_create_title: 'Create photo frame',
    photoframe_create_intro: 'Generate a new token/link for a photo frame. This is the token you paste on the frame.',
    photoframe_create_name_label: 'Name',
    photoframe_create_name_placeholder: 'Example: Living room frame',
    photoframe_create_url_label: 'Frame URL',
    photoframe_create_url_placeholder: 'Example: http://10.0.0.71:5001',
    photoframe_create_location_label: 'Location (optional)',
    photoframe_create_location_placeholder: 'Example: Living room',
    photoframe_create_note_label: 'Note (optional)',
    photoframe_create_note_placeholder: 'Optional note',
    photoframe_create_cancel: 'Cancel',
    photoframe_create_submit: 'Generate token',
    photoframe_create_submit_loading: 'Generating...',
    photoframe_create_result_title: 'Token generated',
    photoframe_create_token_help: 'Save the token now. You can view it again from the frame card.',
    photoframe_create_server_label: 'Server URL',
    photoframe_create_token_label: 'Device token',
    photoframe_create_feed_label: 'Feed URL',
    photoframe_create_copy: 'Copy',
    photoframe_create_copy_ok: 'Copied to clipboard',
    photoframe_create_copy_failed: 'Could not copy automatically.',
    photoframe_create_saved_ok: 'Photo frame created.',
    photoframe_create_name_required: 'Enter a frame name.',
    photoframe_create_url_required: 'Enter the frame URL.',
    photoframe_create_failed: 'Could not create photo frame.',
    no_thumb: 'No thumbnail',
    settings_title: 'Settings',
    settings_sub: 'Maintenance and logs',
    maint_title: 'Maintenance',
    app_update_title: 'FjordLens update',
    app_update_branch: 'Branch',
    app_update_current: 'Installed',
    app_update_remote: 'Latest',
    app_update_state: 'Status',
    app_update_phase_label: 'Current phase',
    app_update_phase_idle: 'Ready',
    app_update_phase_queued: 'Queued – waiting for uploads and processing',
    app_update_phase_preparing: 'Preparing update',
    app_update_phase_cleanup: 'Cleaning Docker space',
    app_update_phase_fetching: 'Fetching new code',
    app_update_phase_building: 'Building containers',
    app_update_phase_restarting: 'Restarting services',
    app_update_phase_verifying: 'Checking services',
    app_update_phase_finished: 'Update complete',
    app_update_phase_failed: 'Update failed',
    app_update_phase_unknown: 'Working',
    app_update_auto_check: 'Automatic check',
    app_update_interval: 'Interval (minutes)',
    app_update_save_settings: 'Save',
    app_update_settings_saved: 'Update settings saved.',
    app_update_settings_failed: 'Could not save update settings.',
    app_update_next_check: 'Next check: {time}',
    app_update_last_check: 'Last checked: {time}',
    app_update_auto_off: 'Automatic check is off.',
    app_update_check: 'Check',
    app_update_start: 'Update',
    app_update_checking: 'Checking for update...',
    app_update_starting: 'Starting update...',
    app_update_unavailable: 'Updater is not available.',
    app_update_available: 'Update ready: {current} → {remote}',
    app_update_latest: 'Already on the latest version.',
    app_update_running: 'Update is running...',
    app_update_reconnecting: 'Update is running. FjordLens is restarting and will reconnect automatically...',
    app_update_reloading: 'Update finished. Reloading the page...',
    app_update_success: 'Update finished.',
    app_update_failed: 'Update failed.',
    app_update_dirty: 'Repository has local tracked changes.',
    app_update_choice_title: 'Choose update type',
    app_update_choice_text: 'Free up space first, or run a quick update without Docker cleanup.',
    app_update_choice_cleanup: 'Free space and update',
    app_update_choice_fast: 'Quick update',
    app_update_choice_close: 'Close',
    app_update_status_idle: 'Ready',
    app_update_status_available: 'Update ready',
    app_update_status_checking: 'Checking',
    app_update_status_running: 'Running',
    app_update_status_success: 'Done',
    app_update_status_failed: 'Failed',
    app_update_status_unknown: 'Unknown',
    app_update_tab_badge: 'New',
    ai_panel_title: 'AI',
    ai_embed_title: 'AI embeddings',
    ai_embed_desc: 'Starts or stops the embeddings job for photos without embeddings.',
    ai_desc_title: 'AI descriptions',
    ai_desc_desc: 'Finds actions/scenes (for example people swimming) for better search.',
    ai_desc_model_label: 'Model',
    ai_desc_model_light: 'Light (fast)',
    ai_desc_model_qwen: 'Qwen (better quality)',
    ai_desc_external_toggle: 'External processing',
    ai_desc_external_choose: 'Choose external processing',
    ai_desc_external_enabled: 'External processing active',
    ai_desc_external_disabled: 'External processing disabled',
    ai_desc_external_saved: 'External processing saved',
    ai_desc_external_save_failed: 'Could not save external processing',
    ai_desc_external_load_failed: 'Could not load external processing',
    ai_desc_external_no_folders: 'No folders selected',
    ai_desc_external_pending_label: 'pending',
    ai_desc_external_described_label: 'described',
    ai_desc_external_token_copied: 'Connection link copied',
    ai_desc_external_modal_title: 'External AI processing',
    ai_desc_external_modal_text: 'Choose the folders an external PC may fetch images from and analyze. Copy the connection link and paste it in the Windows app.',
    ai_desc_external_token_label: 'Connection link',
    ai_desc_external_rotate: 'New link',
    ai_desc_external_links: 'Show links',
    ai_desc_external_links_title: 'External connection links',
    ai_desc_external_links_text: 'Copy or remove connection links for external AI processing here.',
    ai_desc_external_links_empty: 'No connection links yet.',
    ai_desc_external_links_load_failed: 'Could not load connection links.',
    ai_desc_external_link_delete: 'Remove',
    ai_desc_external_link_delete_confirm: 'Remove this connection link? PCs using the link will no longer be able to connect.',
    ai_desc_external_link_deleted: 'Connection link removed.',
    ai_desc_external_link_delete_failed: 'Could not remove connection link.',
    ai_desc_external_current_link: 'Current link',
    ai_desc_external_created_label: 'Created',
    ai_desc_external_save: 'Save external processing',
    btn_rerun_ai_desc: 'Rerun all',
    ai_desc_rerun_starting: 'Rerunning descriptions for all...',
    ai_desc_rerun_failed: 'Failed to start rerun',
    ai_desc_rerun_started: 'Rerun started in background',
    btn_clear_ai_desc: 'Delete AI tags and descriptions',
    ai_desc_clear_confirm: 'Delete all AI tags and AI descriptions from all photos and videos? This cannot be undone.',
    ai_desc_clear_starting: 'Deleting AI tags and descriptions...',
    ai_desc_clear_failed: 'Could not delete AI tags and descriptions.',
    ai_desc_clear_done: 'AI tags and descriptions deleted for {count} files.',
    hw_unload_qwen_ok: 'Qwen unloaded from GPU (VRAM freed).',
    hw_unload_qwen_err: 'Failed to unload Qwen from GPU.',
    ai_faces_title: 'Face indexing',
    ai_faces_desc: 'Scans photos for faces and updates people data.',
    dns_title: 'DNS',
    dns_desc: 'Configure external base URL for shared links (e.g. https://photos.example.com).',
    dns_duckdns_base_url: 'External base URL',
    dns_duckdns_placeholder: 'https://photos.example.com',
    dns_save: 'Save DNS',
    dns_saved: 'DNS settings saved.',
    dns_load_failed: 'Could not load DNS settings.',
    dns_save_failed: 'Could not save DNS settings.',
    dns_shares_title: 'Active shares',
    dns_shares_desc: 'View active share links, copy links again, revoke them, or extend expiry.',
    dns_shares_loading: 'Loading shares…',
    dns_shares_empty: 'No active shares.',
    dns_shares_load_failed: 'Could not load shares.',
    dns_shares_col_folder: 'Name',
    dns_shares_col_access: 'Access',
    dns_shares_col_expires: 'Expires',
    dns_shares_col_last_used: 'Last used',
    dns_shares_col_link: 'Link',
    dns_shares_col_actions: 'Actions',
    dns_shares_never: 'Never',
    dns_shares_revoke: 'Revoke',
    dns_shares_deactivate: 'Deactivate',
    dns_shares_activate: 'Activate',
    dns_shares_extend: 'Extend',
    dns_shares_copy: 'Copy',
    dns_shares_copy_ok: 'Share link copied.',
    dns_shares_copy_failed: 'Could not copy share link.',
    dns_shares_link_unavailable: 'Link unavailable (recreate share for older entry).',
    dns_shares_revoke_confirm: 'Revoke this share link?',
    dns_shares_revoke_ok: 'Share link revoked.',
    dns_shares_revoke_failed: 'Could not revoke share link.',
    dns_shares_deactivate_confirm: 'Deactivate this share link?',
    dns_shares_deactivate_ok: 'Share link deactivated.',
    dns_shares_activate_prompt: 'Activate link for number of days (0 or empty = never):',
    dns_shares_activate_ok: 'Share link activated.',
    dns_shares_activate_failed: 'Could not activate share link.',
    dns_shares_delete: 'Delete',
    dns_shares_delete_confirm: 'Delete this share link permanently?',
    dns_shares_delete_ok: 'Share link deleted.',
    dns_shares_delete_failed: 'Could not delete share link.',
    dns_shares_edit: 'Edit',
    dns_shares_edit_title: 'Edit share',
    dns_shares_edit_name_label: 'Name',
    dns_shares_edit_folders_label: 'Folders',
    dns_shares_edit_no_folders: 'No folders found.',
    dns_shares_edit_expire_value: 'Valid for',
    dns_shares_edit_expire_unit: 'Unit',
    dns_shares_edit_never: 'Never expires',
    dns_shares_edit_permission: 'Access',
    dns_shares_edit_password_toggle: 'Protect link with password',
    dns_shares_edit_password_label: 'Password',
    dns_shares_edit_password_placeholder: 'Empty = keep current password',
    dns_shares_edit_require_name: 'Require visitor name',
    dns_shares_edit_save: 'Save changes',
    dns_shares_edit_saving: 'Saving...',
    dns_shares_edit_saved: 'Share updated.',
    dns_shares_edit_failed: 'Could not update share.',
    dns_shares_edit_select_folder: 'Select at least one folder.',
    dns_shares_edit_load_folders_failed: 'Could not load folders for editing.',
    dns_shares_edit_invalid_expiry: 'Invalid expiry value.',
    dns_shares_extend_prompt: 'Extend by number of days (0 or empty = never):',
    dns_shares_extend_ok: 'Share link extended.',
    dns_shares_extend_failed: 'Could not extend share link.',
    btn_scan_library: 'Scan library',
    btn_stop_scan: 'Stop scan',
    btn_rescan_metadata: 'Rescan metadata',
    btn_rebuild_thumbs: 'Rebuild thumbnails',
    btn_fix_missing_thumbs: 'Fix missing thumbnails',
    btn_stop_all_processes: 'Stop all processes',
    btn_reset_index: 'Reset index',
    btn_factory_reset: 'Factory reset',
    btn_start_ai: 'Start AI',
    btn_stop_ai: 'Stop AI',
    btn_start_ai_desc: 'Start descriptions',
    btn_stop_ai_desc: 'Stop descriptions',
    btn_force_stop_qwen: 'Abort Qwen',
    btn_start_faces: 'Start faces',
    faces_video_toggle: 'Face recognition in videos',
    faces_video_interval: 'Seconds between video scans',
    faces_video_interval_save: 'Save interval',
    faces_video_interval_saved: 'Interval saved',
    faces_video_interval_hint: 'At most {count} frames per video. Applies from the next video; previously scanned videos are unchanged.',
    faces_video_save_error: 'Could not save the video setting.',
    btn_stop_faces: 'Stop faces',
    btn_index_faces: 'Index faces',
    status_faces_prefix: 'Faces',
    status_ai_prefix: 'AI',
    status_ai_desc_prefix: 'Descriptions',
    status_embedded_label: 'embedded',
    status_library_label: 'library',
    status_missing_label: 'missing',
    status_faces_found_label: 'faces',
    status_described_label: 'described',
    status_processed_label: 'processed',
    status_stopped: 'stopped',
    status_running: 'running',
    status_stopping: 'stopping',
    status_runtime_label: 'Runtime',
    status_runtime_gpu: 'GPU',
    status_runtime_cpu: 'CPU',
    status_runtime_unknown: 'unknown',
    status_dash: '—',
    upload_new_folder_placeholder: 'New folder (e.g. holiday or 2026/trip)',
    upload_create_folder: 'Create folder',
    logs_label: 'Logs:',
    btn_stop: 'Stop',
    btn_start: 'Start',
    btn_clear: 'Clear',
    mapper_current_folder: 'Current folder',
    mapper_root_folder: 'Root',
    mapper_drop_here: 'Drop files or folders here to upload to',
    mapper_up: 'Back',
    mapper_done: 'Done',
    mapper_edit: '⋮',
    mapper_edit_title: 'More options',
    mapper_done_title: 'Close more options',
    mapper_menu_edit: 'Select',
    mapper_menu_done: 'Close editing',
    mapper_menu_share: 'Share',
    mapper_menu_upload: 'Upload',
    mapper_menu_create: 'Create folder',
    mapper_menu_rename: 'Rename folder',
    mapper_menu_refresh_previews: 'Find new previews',
    mapper_refresh_previews_select_one: 'Select exactly one folder.',
    mapper_refresh_previews_success: 'Folder previews updated',
    mapper_refresh_previews_failed: 'Could not find folder previews',
    mapper_ctx_upload: 'Upload',
    mapper_ctx_create_folder: 'Create folder',
    mapper_ctx_select: 'Select',
    mapper_ctx_rename: 'Rename',
    mapper_ctx_delete: 'Delete',
    viewer_save: 'Save original to Photos',
    viewer_preparing: 'Fetching original…',
    viewer_save_ready: 'Tap Save again to open the share sheet.',
    viewer_save_failed: 'Could not retrieve the original.',
    viewer_save_file: 'Sharing unavailable. Tap Save again to download the original file.',
    viewer_delete_photo: 'Delete photo?',
    viewer_delete_video: 'Delete video?',
    viewer_delete_warning: 'This cannot be undone.',
    viewer_deleting: 'Deleting…',
    viewer_delete_error: 'Could not delete the file. Try again.',
    mapper_ctx_choose_thumbnails: 'Choose new thumbnails for the folder',
    mapper_thumb_picker_title: 'Choose new thumbnails',
    mapper_thumb_picker_hint: 'Choose 1, 2, or 4 photos for the folder cover.',
    mapper_thumb_picker_save: 'Save',
    mapper_thumb_picker_empty: 'This folder has no photos yet.',
    mapper_thumb_picker_loading: 'Loading photos…',
    mapper_thumb_picker_load_failed: 'Could not load photos',
    mapper_thumb_picker_invalid_count: 'Choose 1, 2, or 4 photos.',
    mapper_thumb_picker_success: 'Thumbnails updated',
    mapper_thumb_picker_failed: 'Could not save thumbnails',
    detail_rethumb_title: 'Rebuild thumbnail',
    detail_rethumb_success: 'Thumbnail rebuilt',
    detail_rethumb_failed: 'Thumbnail could not be rebuilt',
    nav_momenter: '🧳 Memories',
    view_momenter_title: 'Memories',
    view_momenter_sub: 'Automatically detected trips and year reviews',
    momenter_find_new: 'Find new memories',
    momenter_finding: 'Looking for memories...',
    momenter_scan_grouping: 'Grouping photos by date and place…',
    momenter_scan_places: 'Checking attractions · memory {current} of {total}…',
    momenter_scan_regions: '{photos} GPS photos · area {region} of {regions}',
    momenter_scan_saving: 'Saving and updating memories…',
    momenter_possible_place: 'Possible visit: {place}',
    momenter_find_done: 'Found {n} new memories',
    momenter_find_failed: 'Could not find memories',
    momenter_find_zero_debug: 'No new memories. Scanned {scanned} photos ({dated} dated) into {segments} groups. Skipped: {tooFew} too few photos, {tooShort} too short a span, {homeOnly} routine activity, {alreadyCovered} already covered. Previous edits and dismissals are preserved.',
    momenter_suggested_heading: 'Suggestions',
    momenter_saved_heading: 'Saved memories',
    momenter_hidden: 'Hidden memories',
    momenter_back: 'Back to memories',
    momenter_restore: 'Show again',
    momenter_restore_failed: 'Could not restore the memory',
    momenter_hidden_empty: 'No hidden memories.',
    momenter_empty: 'No memories yet. Press "Find new memories" to look for trips and year reviews.',
    momenter_empty_suggested: 'No new suggestions right now.',
    momenter_accept: 'Save',
    momenter_dismiss: 'Hide',
    momenter_play: 'Play',
    momenter_opening: 'Opening...',
    momenter_delete: 'Delete',
    momenter_rename_prompt: 'Title for this memory',
    momenter_accept_failed: 'Could not save the memory',
    momenter_dismiss_failed: 'Could not hide the memory',
    momenter_delete_confirm: 'Delete this memory?',
    momenter_delete_failed: 'Could not delete the memory',
    momenter_load_failed: 'Could not load memories',
    momenter_kind_trip: 'Trip',
    momenter_kind_year_review: 'Year review',
    momenter_make_video: '🎬 Make video',
    momenter_video_queued: 'Building the video...',
    momenter_video_done: 'Video ready',
    momenter_video_failed: 'Video could not be built',
    momenter_video_download: 'Download video',
    mapper_create_modal_title: 'Create folder',
    mapper_create_pending: 'Creating...',
    mapper_rename_modal_title: 'Rename folder',
    mapper_rename_action: 'Save new name',
    mapper_rename_pending: 'Renaming...',
    mapper_rename_placeholder: 'New folder name',
    mapper_rename_select_one: 'Select exactly one folder to rename.',
    mapper_rename_root_block: 'The root folder cannot be renamed.',
    mapper_rename_name_required: 'Enter a new folder name first.',
    mapper_rename_same_name: 'The new name must be different.',
    mapper_rename_failed: 'Could not rename folder',
    mapper_rename_error: 'Error while renaming folder.',
    mapper_rename_success: 'Folder renamed',
    mapper_delete_selected: 'Delete selected',
    mapper_download: 'Download',
    mapper_download_folder: 'Download folder',
    download_hint_folder: 'The complete folder, including subfolders, is downloaded as a ZIP.',
    mapper_download_converted: 'Download converted',
    mapper_download_original: 'Download originals',
    download_modal_title: 'Download',
    download_modal_question: 'Choose what to download:',
    download_date_legend: 'Date on saved photos',
    download_date_original_title: 'Keep original date',
    download_date_original_help: 'Keep the photo capture date.',
    download_date_today_title: 'Use today’s date',
    download_date_today_help: 'The photo appears among the newest in your photo app.',
    download_hint_zip: 'Multiple selections are packaged as a ZIP.',
    download_hint_mobile: 'On phones, every selected file is prepared separately – never as a ZIP.',
    download_mobile_ready_share: '{count} file(s) are ready. Tap “Save to Photos” to open the phone share sheet.',
    download_mobile_ready_fallback: '{count} file(s) are ready. This browser cannot open the photo app here; download them separately.',
    download_mobile_share: 'Save to Photos',
    download_mobile_fallback: 'Download separately',
    download_mobile_fallback_next: 'Download file {current} of {total}',
    download_mobile_shared: 'The files were sent to the phone share sheet.',
    download_mobile_fallback_started: 'The selected files are downloading separately.',
    download_mobile_share_failed: 'Could not open the phone share sheet.',
    download_status_ready: 'Download: Ready',
    download_status_preparing: 'Download: Preparing...',
    download_status_fetching_one: 'Downloading image...',
    download_status_fetching_many: 'Preparing image {current} of {total}...',
    download_status_zipping: 'Creating ZIP on server...',
    download_status_receiving: 'Receiving file... {pct}%',
    download_status_done: 'Download complete',
    download_status_failed: 'Download failed',
    download_status_cancel_title: 'Stop download',
    download_status_cancelled: 'Download cancelled',
    download_status_already_running: 'A download is already running.',
    mapper_select_all: 'Select all',
    mapper_clear_selection: 'Clear selection',
    mapper_cancel: 'Cancel',
    mapper_create_name_required: 'Enter a folder name first.',
    mapper_create_failed: 'Could not create folder',
    mapper_create_error: 'Error while creating folder.',
    mapper_created_status: 'Folder created',
    mapper_select_delete_none: 'Select at least one folder to delete.',
    mapper_select_download_none: 'Select at least one photo to download.',
    mapper_delete_confirm: 'Delete {count} folder(s) including all content? This cannot be undone.',
    mapper_delete_pending: 'Deleting...',
    mapper_delete_progress: 'Deleting {kind}: {done} of {total} · {remaining} remaining',
    mapper_delete_counting: 'Counting files…',
    mapper_delete_file_progress: 'Deleted {done} of {total} files · {percent} %',
    mapper_delete_cleanup: 'Deleted {done} files · cleaning up index…',
    mapper_delete_file_refreshing: 'Deleted {done} files · refreshing view…',
    mapper_delete_folders: 'folders',
    mapper_delete_photos: 'photos',
    mapper_delete_refreshing: 'Deleted {total} of {total} · refreshing view…',
    mapper_delete_partial: '{done} of {total} processed. {error}',
    mapper_delete_incomplete: 'Not all selected photos could be deleted. Check permissions and refresh the view.',
    mapper_delete_failed: 'Could not delete folders',
    mapper_delete_error: 'Error while deleting folders.',
    mapper_delete_success: 'Deleted {count} folder(s) and {removed} indexed files.',
    mapper_share_title: 'Share folders',
    mapper_share_generate: 'Generate link',
    mapper_share_generating: 'Generating...',
    mapper_share_name_label: 'Name',
    mapper_share_name_placeholder: 'For example Family Summer 2026',
    mapper_share_folder_label: 'Selected folders',
    mapper_share_expire_label: 'Valid for',
    mapper_share_expire_unit_label: 'Unit',
    mapper_share_expire_days: 'Days',
    mapper_share_expire_hours: 'Hours',
    share_show_others: 'Show other people’s uploads',
    share_show_others_hint: 'Turn off to show only the visitor’s own uploads. Users with folder access can still see everything.',
    mapper_share_permission_label: 'Access',
    mapper_share_perm_view: 'View',
    mapper_share_perm_download: 'View',
    mapper_share_perm_upload: 'View and upload',
    mapper_share_perm_manage: 'View, upload and delete',
    mapper_share_duckdns_toggle: 'Use DNS link',
    mapper_share_duckdns_not_configured: 'DNS link is not configured in the DNS tab.',
    mapper_share_password_toggle: 'Protect link with password',
    mapper_share_require_name_toggle: 'Require visitor name',
    mapper_share_password_label: 'Password',
    mapper_share_password_placeholder: 'At least 4 characters',
    mapper_share_result_label: 'Share link',
    mapper_share_copy: 'Copy',
    mapper_share_select_one: 'Select at least one folder first.',
    mapper_share_create_failed: 'Could not create share link',
    mapper_share_created: 'Share link created.',
    mapper_share_copy_ok: 'Share link copied.',
    mapper_share_copy_fail: 'Could not copy link automatically.',
    profile_title: 'Profile',
    profile_close: 'Close',
    profile_username: 'Username',
    profile_password_new_optional: 'New password (optional)',
    profile_password_repeat: 'Repeat new password',
    profile_password_repeat_placeholder: 'Repeat password',
    profile_password_unchanged_placeholder: 'Empty = unchanged',
    profile_ui_lang: 'UI language',
    profile_search_lang: 'Search language',
    profile_theme: 'Theme',
    theme_auto: 'Auto',
    theme_light: 'Light',
    theme_dark: 'Dark',
    profile_save: 'Save profile',
    profile_saved: 'Profile updated',
    status_errors_label: 'failures',
    status_error_prefix: 'Error:',
    status_ready_scan: "Ready. Press 'Scan library' to index your photos.",
    scan_modal_title: 'Scan library',
    scan_modal_text: 'Do you want to start a full library scan now?',
    scan_modal_close: 'Close',
    scan_modal_cancel: 'Cancel',
    scan_modal_start: 'Start scan',
    ai_scope_title_ai: 'Start AI embeddings',
    ai_scope_title_desc: 'Start AI descriptions',
    ai_scope_title_desc_model: 'Change AI description model',
    ai_scope_title_faces: 'Start face indexing',
    ai_scope_text: 'Do you want to run on all existing files, or only on new uploads from now on?',
    ai_scope_all: 'All existing',
    ai_scope_new: 'Only new uploads from now on',
    ai_scope_cancel: 'Cancel',
    conversion_scope_title_heic: 'Start HEIC conversion',
    conversion_scope_title_raw: 'Start RAW/DNG conversion',
    conversion_scope_title_mov: 'Start MOV conversion',
    conversion_scope_text: 'Do you want to convert all existing files now, or only new uploads from now on?',
    conversion_scope_all: 'All existing',
    conversion_scope_new: 'Only new uploads from now on',
    conversion_scope_cancel: 'Cancel',
    users_loading: 'Loading…',
    users_load_error: 'Could not load users.',
    users_panel_title: 'Users',
    users_add_user: 'Add user',
    users_no_users: 'No users',
    users_col_id: 'ID',
    users_col_username: 'Username',
    users_col_role: 'Role',
    users_col_language: 'Language (UI/Search)',
    users_col_2fa: '2FA',
    users_btn_folders: 'Folders',
    users_btn_edit: 'Edit',
    users_btn_delete: 'Delete',
    users_create_title: 'Add user',
    users_edit_title: 'Edit user',
    users_folders_title: 'Folder access',
    users_folders_hint: 'Click the selected marker again to remove the permission. If you select a subfolder, parent folders are shown only as path containers. Access inherited from a parent must be removed on that parent.',
    users_save_access: 'Save access',
    users_label_username: 'Username',
    users_label_password: 'Password',
    users_label_new_password_optional: 'New password (optional)',
    users_label_role: 'Role',
    users_label_ui_language: 'UI language',
    users_label_search_language: 'Search language',
    users_role_user: 'User',
    users_role_manager: 'Manager',
    users_role_admin: 'Admin',
    users_enable_2fa_start: 'Enable 2FA on creation',
    users_close: 'Close',
    users_cancel: 'Cancel',
    users_create: 'Create',
    users_save: 'Save',
    users_acl_none_found: 'No folders found yet.',
    users_acl_all_folders: 'No folders selected',
    users_acl_selected_suffix: 'selected folders',
    users_acl_user_prefix: 'User',
    users_status_acl_save_failed: 'Could not save folder access:',
    users_status_acl_saved: 'Folder access saved',
    users_confirm_delete: 'Delete user',
    users_status_delete_failed: 'Could not delete:',
    users_status_deleted: 'User deleted',
    users_status_username_required: 'Username cannot be empty.',
    users_status_update_failed: 'Could not save user:',
    users_status_updated: 'User updated',
    users_status_username_password_required: 'Fill in username and password.',
    users_status_create_failed: 'Could not create:',
    users_status_created: 'User created',
    users_login_log_title: 'Login log',
    users_login_log_empty: 'No login attempts yet.',
    users_login_col_time: 'Time',
    users_login_col_user: 'User',
    users_login_col_status: 'Status',
    users_login_col_reason: 'Event',
    users_login_col_ip: 'IP',
    users_login_col_country: 'Country',
    users_login_col_device: 'Device',
    users_login_status_ok: 'OK',
    users_login_status_fail: 'Failed',
    users_login_unknown: 'Unknown',
    users_select_all: 'Select all',
    users_clear_all: 'Clear all selections',
    mapper_tree_expand: 'Expand folder',
    mapper_tree_collapse: 'Collapse folder',
    upload_failed_generic: 'Upload failed',
    upload_mapper_only: 'Upload is only active in the Folders section.',
    person_rename_save_failed: 'Could not save name',
    person_rename_merged: 'Person merged to',
    person_name_updated: 'Name updated',
    person_rename_merge_error: 'Error while renaming/merging',
    person_unknown_cannot_rename: 'Unknown people cannot be renamed',
    person_rename_title: 'Rename / merge person',
    person_rename_new_placeholder: 'Search or create person',
    person_rename_save: 'Create',
    person_rename_no_matches: 'No matching people. Press Create to use this name.',
    person_rename_none: 'No existing names yet',
    person_unknown: 'Unknown',
    person_maybe_name: 'Maybe {name}?',
    person_count_suffix: 'photo(s)',
    person_hidden_badge: 'Hidden',
    person_show_face_boxes: 'Show face boxes',
    person_btn_accept_maybe: 'Yes',
    person_btn_rename: 'Rename',
    person_btn_edit_name: 'Rename',
    person_photo_reassign_title: 'Move face to person',
    person_photo_reassign_help: 'Choose the person this face belongs to in this photo.',
    person_photo_reassign_success: 'Face moved to {name}.',
    person_photo_reassign_failed: 'Could not move face.',
    person_btn_hide: 'Hide',
    person_btn_unhide: 'Show',
    person_hide_confirm: 'Hide this person from the list?',
    person_hide_failed: 'Could not hide',
    person_hidden_ok: 'Person hidden',
    person_hide_error: 'Error while hiding',
    person_unhide_failed: 'Could not restore',
    person_unhidden_ok: 'Person shown again',
    person_unhide_error: 'Error while restoring',
    people_match_btn: 'Match scan (unknown → known)',
    people_match_running: 'Scanning…',
    people_match_failed: 'Match scan failed',
    people_match_done: 'Match scan done: {matched} matched of {scanned}',
    person_more_matches_found: 'Matched {count} more face(s).',
    users_panel_render_error: 'Error',
    twofa_loading: 'Loading…',
    twofa_load_failed: 'Could not load 2FA status.',
    twofa_remember_days: 'Remember days',
    twofa_onetime_code: 'One-time code',
    twofa_code_placeholder: '6-digit code',
    twofa_disable: 'Disable',
    twofa_enable: 'Enable',
    twofa_regen: 'Renew QR / key',
    twofa_save_btn: 'Save',
    twofa_status_label: 'Status',
    twofa_status_enabled: 'Enabled',
    twofa_status_disabled: 'Disabled',
    twofa_error_prefix: '2FA error:',
    twofa_updated: '2FA updated',
    scan_done_or_stopped: 'Scan finished or stopped.',
    scan_stop_failed: 'Could not stop scan.',
    scan_stopping: 'Stopping scan...',
    scan_stop_error: 'Error while stopping scan.',
    scan_failed: 'Scan failed',
    scan_started_hint: "Scan started... click 'Stop scan' to cancel.",
    scan_error_prefix: 'Scan error:',
    rescan_starting: 'Rescanning metadata for existing photos...',
    rescan_failed: 'Rescan failed',
    rescan_error: 'Error while rescanning.',
    rescan_done_prefix: 'Rescan completed. Scanned',
    rethumb_starting: 'Rebuilding thumbnails (may take a while)...',
    rethumb_failed: 'Rebuild thumbnails failed',
    rethumb_error: 'Error while rebuilding thumbnails.',
    rethumb_done_prefix: 'Thumbnail rebuild completed. Processed',
    stop_all_processes_confirm: 'Stop all running processes? Active single calls stop at the next safe point.',
    stop_all_processes_stopping: 'Stopping all processes...',
    stop_all_processes_done: 'Stop sent to all processes.',
    stop_all_processes_failed: 'Could not stop all processes.',
    stop_all_processes_error: 'Error while stopping processes.',
    clear_confirm: 'Reset index? This deletes FjordLens data, thumbnails and converted copies (not your original photos). Continue?',
    clear_starting: 'Deleting index and thumbnails...',
    clear_failed: 'Reset failed:',
    clear_unknown: 'unknown',
    clear_error: 'Error while resetting index.',
    clear_done_prefix: 'Index reset. Removed',
    factory_confirm: 'Factory reset? This deletes all CONTENT: indexing, people/faces, thumbnails, converted copies, uploads and temp files. Users and settings are kept. Original photos are not touched. Continue?',
    factory_starting: 'Performing content-only factory reset…',
    factory_failed: 'Factory reset failed:',
    factory_error: 'Error during factory reset.',
    factory_done: 'Factory reset complete. Content cleared; users kept.',
    file_picker_open_failed: 'Could not open file picker.',
    ai_starting: 'Starting AI indexing (embeddings)...',
    ai_start_failed: 'Could not start AI indexing.',
    ai_enabled_new_uploads: 'AI enabled for new uploads from now on.',
    ai_started_bg: 'AI indexing started in the background.',
    ai_start_error: 'Error while starting AI indexing.',
    ai_stop_failed: 'Could not stop AI indexing.',
    ai_stopped: 'AI indexing stopped.',
    ai_stop_error: 'Error while stopping AI indexing.',
    ai_desc_starting: 'Starting AI descriptions…',
    ai_desc_start_failed: 'Could not start AI descriptions.',
    ai_desc_enabled_new_uploads: 'AI descriptions enabled for new uploads from now on.',
    ai_desc_started_bg: 'AI descriptions started in the background.',
    ai_desc_start_error: 'Error while starting AI descriptions.',
    ai_desc_model_changed_new: 'Description model changed for new uploads from now on.',
    ai_desc_model_changed_all: 'Description model changed. Reprocessing all existing files in the background.',
    ai_desc_model_change_failed: 'Could not change description model.',
    ai_desc_stop_failed: 'Could not stop AI descriptions.',
    ai_desc_stopped: 'AI descriptions stopped.',
    ai_desc_stop_error: 'Error while stopping AI descriptions.',
    ai_desc_force_stopping: 'Aborting Qwen...',
    ai_desc_force_failed: 'Could not abort Qwen.',
    ai_desc_force_error: 'Error while aborting Qwen.',
    status_model_label: 'Model',
    faces_starting: 'Starting face indexing…',
    faces_start_failed: 'Could not start face indexing',
    faces_enabled_new_uploads: 'Face indexing enabled for new uploads from now on.',
    faces_started_bg: 'Face indexing is running in the background.',
    faces_start_error: 'Error while starting face indexing',
    faces_stop_failed: 'Could not stop face indexing.',
    faces_stopped: 'Face indexing stopped.',
    faces_stop_error: 'Error while stopping face indexing.',
    date_update_failed: 'Could not update date',
    date_updated: 'Date updated',
    update_error: 'Update error',
    gps_update_failed: 'Could not update GPS',
    gps_updated: 'GPS updated',
    uploader_update_failed: 'Could not update uploader',
    uploader_updated: 'Uploader updated',
    weather_fetching: 'Fetching weather...',
    weather_fetch_failed: 'Weather could not be fetched',
    weather_ready_to_fetch: 'Ready to fetch',
    weather_missing_inputs: 'Requires GPS/city and date',
    weather_updated: 'Weather saved',
    weather_no_rain: 'No rain',
    weather_wind: 'Wind',
    similar_fetch_failed: 'Could not load similar photos',
    similar_fetch_error: 'Error while loading similar photos',
    similar_view_title: 'Similar photos',
    similar_view_subtitle: 'Found via image embedding',
    similar_modal_title: 'Similar photos',
    similar_modal_loading: 'Finding similar photos...',
    similar_modal_empty: 'No similar photos found with the current method and settings.',
    similar_modal_count: 'Found {count} similar photos (limits: pHash {phash}, dHash {dhash}, aHash {ahash}).',
    similar_modal_count_ai: 'Found {count} similar photos with AI embeddings (AI min {aiMin}%).',
    similar_modal_count_hybrid: 'Found {count} similar photos with Hash + AI (AI min {aiMin}%, limits: pHash {phash}, dHash {dhash}, aHash {ahash}).',
    similar_source_label: 'Matching from',
    similar_method_label: 'Method',
    similar_method_hash: 'Hash',
    similar_method_ai: 'AI',
    similar_method_hybrid: 'Hash + AI',
    similar_ai_min_label: 'AI min',
    similar_phash_label: 'pHash',
    similar_dhash_label: 'dHash',
    similar_ahash_label: 'aHash',
    similar_distance_find: 'Find',
    detail_reprocess: 'Run post-processing',
    detail_reprocess_title: 'Run the complete post-upload workflow again',
    detail_reprocess_starting: 'Post-processing started…',
    detail_reprocess_running: 'Post-processing: {phase}',
    detail_reprocess_queued: 'Queued at position {position}',
    detail_reprocess_waiting: 'Waiting for active post-processing…',
    detail_reprocess_done: 'Post-processing completed.',
    detail_reprocess_failed: 'Post-processing failed.',
    raw_meta_show: 'Show raw metadata (JSON)',
    raw_meta_hide: 'Hide raw metadata (JSON)',
  },
};

const APP_VIEW_KEYS = new Set(['timeline', 'favorites', 'steder', 'kameraer', 'mapper', 'momenter', 'photoframe', 'personer', 'settings']);
const SETTINGS_TAB_KEYS = new Set(['update', 'ai', 'upload_workflow', 'file_types', 'hardware', 'dns', 'heic', 'video', 'shared', 'logs', 'users', 'tokens', 'profile', 'other']);

function _normalizeSettingsTab(tab) {
  const raw = String(tab || '').trim().toLowerCase();
  if (!raw) return '';
  if (raw === 'maint') return 'other';
  return SETTINGS_TAB_KEYS.has(raw) ? raw : '';
}

function resolveUiLanguage(lang) {
  return UI_LANGUAGES.has(lang) ? lang : 'da';
}

// --- Utilities: dynamic script loader (for MapLibre) ---
let _maplibrePromise = null;
function loadScriptOnce(url){
  return new Promise((resolve, reject)=>{
    try {
      const prev = Array.from(document.getElementsByTagName('script')).some(s=> s && s.src === url);
      if (prev) { resolve(true); return; }
      const el = document.createElement('script');
      el.src = url; el.async = true; el.defer = true; el.crossOrigin = 'anonymous';
      el.onload = ()=> resolve(true);
      el.onerror = ()=> reject(new Error('Script load failed: '+url));
      document.head.appendChild(el);
    } catch (e){ reject(e); }
  });
}
async function ensureMaplibre(){
  if (typeof window.maplibregl !== 'undefined') return true;
  if (!_maplibrePromise){
    _maplibrePromise = loadScriptOnce('https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.js')
      .catch(()=> false);
  }
  try { const ok = await _maplibrePromise; return !!(ok && window.maplibregl); } catch { return false; }
}

function tr(key) {
  const lang = resolveUiLanguage(state.uiLanguage || 'da');
  const dict = I18N[lang] || I18N.da;
  if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
  if (Object.prototype.hasOwnProperty.call(I18N.da, key)) return I18N.da[key];
  return key;
}

function normalizeAiDescribeModel(value) {
  const raw = String(value || '').trim().toLowerCase();
  if (raw === 'qwen' || raw === 'qwen-vl' || raw === 'qwen_vl' || raw === 'qwen2.5-vl' || raw === 'qwen2_5_vl') {
    return 'qwen';
  }
  return 'light';
}

function updateAiDescribeModelSelect() {
  if (!els.aiDescribeModelSelect) return;
  const current = normalizeAiDescribeModel(state.aiDescribeModel || 'light');
  els.aiDescribeModelSelect.value = current;
}

function updateAiToggleButton() {
  if (!els.aiIngestToggle) return;
  const enabled = !!state.aiAutoEnabled || !!state.aiRunning;
  els.aiIngestToggle.checked = enabled;
  if (els.aiIngestToggleText) {
    els.aiIngestToggleText.textContent = enabled ? tr('btn_stop_ai') : tr('btn_start_ai');
  }
  updateSimilarMethodAvailability();
}

function updateAiDescribeToggleButton() {
  const externalEnabled = !!state.aiDescExternalEnabled;
  if (els.aiDescribeLocalControls) els.aiDescribeLocalControls.classList.toggle('hidden', externalEnabled);
  if (els.aiDescribeModelRow) els.aiDescribeModelRow.classList.toggle('hidden', externalEnabled);
  if (els.aiDescExternalToggle) els.aiDescExternalToggle.checked = externalEnabled;
  if (els.aiDescExternalToggleText) els.aiDescExternalToggleText.textContent = tr('ai_desc_external_toggle');
  if (els.aiDescExternalChooseBtn) {
    els.aiDescExternalChooseBtn.classList.toggle('hidden', !externalEnabled);
    els.aiDescExternalChooseBtn.textContent = tr('ai_desc_external_choose');
  }
  if (els.aiDescExternalInfo) {
    els.aiDescExternalInfo.classList.toggle('hidden', !externalEnabled);
    if (externalEnabled) {
      const folders = Array.isArray(state.aiDescExternalFolders) ? state.aiDescExternalFolders.length : 0;
      const pending = Number(state.aiDescExternalPending || 0);
      const described = Number(state.aiDescExternalDescribed || 0);
      const total = Number(state.aiDescExternalTotal || 0);
      const folderText = folders ? `${folders} mapper` : tr('ai_desc_external_no_folders');
      els.aiDescExternalInfo.textContent = `${tr('ai_desc_external_enabled')} · ${folderText} · ${tr('ai_desc_external_pending_label')} ${pending} · ${tr('ai_desc_external_described_label')} ${described}/${total}`;
    }
  }
  if (!els.aiDescribeToggle) return;
  if (externalEnabled) {
    els.aiDescribeToggle.checked = false;
    els.aiDescribeToggle.disabled = true;
  } else {
    els.aiDescribeToggle.disabled = false;
  }
  const enabled = !!state.aiDescribeAutoEnabled || !!state.aiDescribeRunning;
  if (!externalEnabled) els.aiDescribeToggle.checked = enabled;
  if (els.aiDescribeToggleText) {
    els.aiDescribeToggleText.textContent = enabled ? tr('btn_stop_ai_desc') : tr('btn_start_ai_desc');
  }
  if (els.aiDescribeForceStopBtn) {
    const showForce = !externalEnabled && !!state.aiDescribeRunning && normalizeAiDescribeModel(state.aiDescribeModel) === 'qwen';
    els.aiDescribeForceStopBtn.classList.toggle('hidden', !showForce);
    els.aiDescribeForceStopBtn.disabled = !showForce || !!state.aiDescribeForceStopPending;
  }
  if (els.aiDescribeRerunBtn) {
    els.aiDescribeRerunBtn.textContent = tr('btn_rerun_ai_desc');
    els.aiDescribeRerunBtn.disabled = externalEnabled || !!state.aiDescribeRunning || !!state.aiDescribeStopping;
  }
  if (els.aiDescribeClearBtn) {
    els.aiDescribeClearBtn.textContent = tr('btn_clear_ai_desc');
    els.aiDescribeClearBtn.disabled = !!state.aiDescribeRunning || !!state.aiDescribeStopping;
  }
}

function updateFacesToggleButton() {
  if (!els.facesToggle) return;
  const enabled = !!state.facesAutoEnabled || !!state.facesRunning;
  els.facesToggle.checked = enabled;
  if (els.facesToggleText) {
    els.facesToggleText.textContent = enabled ? tr('btn_stop_faces') : tr('btn_start_faces');
  }
}

function formatRuntimeDevice(value) {
  const raw = String(value || '').trim().toLowerCase();
  if (!raw || raw === 'unknown') return tr('status_runtime_unknown');
  if (raw === 'external') return tr('ai_desc_external_toggle');
  if (raw === 'gpu' || raw === 'cuda' || raw.startsWith('cuda')) return tr('status_runtime_gpu');
  if (raw === 'cpu') return tr('status_runtime_cpu');
  return raw.toUpperCase();
}

function updateRuntimeIndicator(el, value) {
  if (!el) return;
  el.textContent = `${tr('status_runtime_label')}: ${formatRuntimeDevice(value)}`;
}

function navLabels() {
  return {
    timeline: [tr('view_timeline_title'), tr('view_timeline_sub')],
    favorites: [tr('view_favorites_title'), tr('view_favorites_sub')],
    steder: [tr('view_steder_title'), tr('view_steder_sub')],
    kameraer: [state.cameraModel || tr('view_kameraer_title'), tr(state.cameraModel ? 'view_kameraer_title' : 'view_kameraer_sub')],
    // Remove subtitle for mapper view
    mapper: [tr('view_mapper_title'), ''],
    momenter: [tr('view_momenter_title'), tr('view_momenter_sub')],
    photoframe: [tr('view_photoframe_title'), tr('view_photoframe_sub')],
    personer: [tr('view_personer_title'), tr('view_personer_sub')],
    settings: [tr('view_settings_title'), tr('view_settings_sub')],
  };
}

let state = {
  selectedId: null,
  items: [],
  view: APP_PROFILE.start_view === 'mapper' ? 'mapper' : 'timeline',
  sort: "date_desc",
  q: "",
  scanning: false,
  selectedIndex: -1,
  viewerItems: null,
  similarModalItems: [],
  similarSourceId: 0,
  similarSourceItem: null,
  similarSourceFolder: '',
  similarSourceCoverageFolder: '',
  similarSourceFolderCoverageKnown: false,
  similarSourceFolderEmbedded: 0,
  similarSourceFolderTotal: 0,
  similarSourceFolderMissing: 0,
  similarMethodTouchedInModal: false,
  similarAutoSelectAiPending: false,
  similarMethod: 'hybrid',
  similarAiMin: 88,
  similarHashDistances: { phash: 9, dhash: 12, ahash: 12 },
  folder: null,
  // logs
  // Default off; enable only for authorized users
  logsRunning: false,
  logsAfter: 0,
  logItems: [],
  logCategory: 'all',
  logPage: 1,
  // people view state
  people: [],
  _peopleCache: { key: '', items: [], ts: 0 },
  personView: { mode: 'list', personId: null, personName: null },
  showHiddenPeople: false,
  showSinglePeople: false,
  showFaceBoxes: (() => { try { return localStorage.getItem('fl_show_face_boxes') !== '0'; } catch { return true; } })(),
  mapperPath: "",
  mapperFolders: [],
  mapperFolderPreviews: {},
  mapperFolderPrivacy: {},
  mapperFoldersLoading: false,
  mapperFoldersError: '',
  mapperPhotosError: '',
  mapperIndexing: false,
  mapperIndexRevision: null,
  mapperIndexScope: null,
  mapperTreeFolders: [],
  mapperTreeIndexKey: null,
  cameraModel: null,
  cameras: [],
  mapperSort: "date_desc",
  settingsTab: '',
  videoAutoplay: APP_PROFILE.video_autoplay === true,
  mapperEditMode: false,
  mapperSelectedFolders: new Set(),
  mapperSelectedPhotoIds: new Set(),
  mapperFolderModalMode: "create",
  mapperRenameTargetPath: "",
  mapperUploadTargetOverride: null,
  mapperThumbnailPickerFolder: "",
  mapperThumbnailPickerSelected: [],
  mapperTreeOpen: false,
  mapperTreeExpanded: new Set([""]),
  // Small initial pages keep navigation responsive on phones as well as desktops.
  photosTotalItems: null,
  photosPageOffset: 0,
  mapperPageRows: 5,
  mapperTotalItems: 0,
  mapperGhostCapacity: 0,
  photosHasMore: false,
  photosLoading: false,
  noFolderAccess: document.body.dataset.noFolderAccess === 'true',
  currentUser: {
    id: APP_PROFILE.id || null,
    username: APP_PROFILE.username || '',
    role: APP_PROFILE.role || 'user',
  },
  uiLanguage: resolveUiLanguage(APP_PROFILE.ui_language || 'da'),
  searchLanguage: resolveUiLanguage(APP_PROFILE.search_language || 'da'),
  aiRunning: false,
  aiAutoEnabled: false,
  aiCoverageEmbedded: 0,
  aiCoverageTotal: 0,
  aiCoverageMissing: 0,
  aiRuntime: 'unknown',
  aiDescribeRunning: false,
  aiDescribeStopping: false,
  aiDescribeForceStopPending: false,
  aiDescribeAutoEnabled: false,
  aiDescribeRuntime: 'unknown',
  aiDescribeModel: 'light',
  aiDescribePendingModel: null,
  aiDescExternalEnabled: false,
  aiDescExternalFolders: [],
  aiDescExternalAvailableFolders: [],
  aiDescExternalToken: '',
  aiDescExternalConnectionUrl: '',
  aiDescExternalLinks: [],
  aiDescExternalPending: 0,
  aiDescExternalDescribed: 0,
  aiDescExternalTotal: 0,
  facesRunning: false,
  facesAutoEnabled: false,
  facesVideoEnabled: true,
  facesVideoSaving: false,
  facesRuntime: 'unknown',
  aiScopePendingFeature: null,
  conversionScopePendingType: null,
  photoframeItems: [],
  photoframeLoading: false,
  photoframeError: '',
  photoframeCheckedAt: '',
  photoframeSource: 'none',
  photoframeConfigPath: '',
  photoframeLatestVersion: '',
  photoframeLatestVersionAt: '',
  photoframePreviewHiddenById: {},
  momentsSuggested: [],
  momentsSaved: [],
  momentsHidden: [],
  momentsShowHidden: false,
  momentsLoading: false,
  momentsDetecting: false,
  momentPlayer: null,
  shareDuckdnsConfigured: false,
  shareDuckdnsEffectiveBaseUrl: '',
  sharedLinks: [],
  sharedEditShareId: 0,
  sharedEditLoadToken: 0,
  sharedFolderOptions: [],
  uploadWorkflowMode: 'gentle',
  uploadWorkflowBatchSize: 10,
  uploadWorkflowThumbnailsUseGpu: false,
  uploadFileTypes: null,
  uploadFileTypesLoaded: false,
  uploadFileTypesLoading: null,
  appUpdate: null,
  appUpdateReconnectUntil: 0,
};

// Language setup can render the log panel before the rest of this file has run.
// Keep its configuration beside the state so it is initialized first.
const LOG_PAGE_SIZE = 20;
const LOG_CATEGORIES = ['all', 'upload', 'conversion', 'changes', 'metadata', 'thumbnails', 'faces', 'ai', 'errors', 'other'];

const PHOTOFRAME_STATUS_POLL_MS = 7000;
let photoframeStatusPollTimer = null;
const APP_UPDATE_STATUS_POLL_MS = 2500;
const APP_UPDATE_BADGE_POLL_MS = 30000;
const APP_UPDATE_RECONNECT_MAX_MS = 20 * 60 * 1000;
const APP_UPDATE_RELOAD_DELAY_MS = 1800;
const APP_UPDATE_RECONNECT_KEY = 'fjordlens.appUpdate.reconnect.v1';
let appUpdateStatusPollTimer = null;
let appUpdateBadgePollTimer = null;
let appUpdateChoiceResolver = null;
let appUpdateReloadTimer = null;

const MAPPER_TREE_UI_STATE_KEY = 'fjordlens.mapperTreeUi.v1';
const PHOTOFRAME_PREVIEW_UI_STATE_KEY = 'fjordlens.photoframePreviewHiddenById.v1';

function _loadPhotoframePreviewUiState() {
  try {
    const raw = localStorage.getItem(PHOTOFRAME_PREVIEW_UI_STATE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return;
    const clean = {};
    Object.entries(parsed).forEach(([k, v]) => {
      const id = String(k || '').trim();
      if (!id) return;
      if (v === true) clean[id] = true;
    });
    state.photoframePreviewHiddenById = clean;
  } catch {}
}

function _savePhotoframePreviewUiState() {
  try {
    const source = (state && state.photoframePreviewHiddenById && typeof state.photoframePreviewHiddenById === 'object')
      ? state.photoframePreviewHiddenById
      : {};
    const clean = {};
    Object.entries(source).forEach(([k, v]) => {
      const id = String(k || '').trim();
      if (!id) return;
      if (v === true) clean[id] = true;
    });
    localStorage.setItem(PHOTOFRAME_PREVIEW_UI_STATE_KEY, JSON.stringify(clean));
  } catch {}
}

function _loadMapperTreeUiState() {
  try {
    const raw = localStorage.getItem(MAPPER_TREE_UI_STATE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      state.mapperTreeOpen = !!parsed.open;
      const expanded = Array.isArray(parsed.expanded) ? parsed.expanded : [];
      const cleaned = expanded
        .map(v => _normalizeMapperPath(v))
        .filter(v => v === '' || !!v);
      state.mapperTreeExpanded = new Set(['', ...cleaned]);
    }
  } catch {}
}

function _saveMapperTreeUiState() {
  try {
    const expanded = Array.from(state.mapperTreeExpanded || []).map(v => _normalizeMapperPath(v));
    localStorage.setItem(MAPPER_TREE_UI_STATE_KEY, JSON.stringify({
      open: !!state.mapperTreeOpen,
      expanded: Array.from(new Set(['', ...expanded])),
    }));
  } catch {}
}

_loadMapperTreeUiState();
_loadPhotoframePreviewUiState();

function _expandMapperAncestors(path) {
  const parts = String(path || '').split('/').filter(Boolean);
  let acc = '';
  state.mapperTreeExpanded.add('');
  for (const part of parts) {
    acc = acc ? `${acc}/${part}` : part;
    state.mapperTreeExpanded.add(acc);
  }
  _saveMapperTreeUiState();
}

function _buildMapperTree(paths) {
  const nodes = new Map();
  nodes.set('', { path: '', name: 'uploads', children: new Set() });
  for (const rawPath of (paths || [])) {
    const safePath = _normalizeMapperPath(rawPath);
    if (!safePath) continue;
    const parts = safePath.split('/').filter(Boolean);
    let parent = '';
    let acc = '';
    for (const part of parts) {
      acc = acc ? `${acc}/${part}` : part;
      if (!nodes.has(acc)) nodes.set(acc, { path: acc, name: part, children: new Set() });
      if (!nodes.has(parent)) nodes.set(parent, { path: parent, name: parent || 'uploads', children: new Set() });
      nodes.get(parent).children.add(acc);
      parent = acc;
    }
  }
  return nodes;
}

function renderMapperTree() {
  if (!els.mapperTreeNav) return;
  if (state.view !== 'mapper' || !state.mapperTreeOpen) {
    if (els.mapperNavMenu) els.mapperNavMenu.classList.add('hidden');
    els.mapperTreeNav.classList.add('hidden');
    return;
  }

  if (els.mapperNavMenu) els.mapperNavMenu.classList.remove('hidden');

  if (state.mapperTreeIndexKey !== mapperTreeIndexCacheKey()) {
    els.mapperTreeNav.classList.remove('hidden');
    els.mapperTreeNav.textContent = state.uiLanguage === 'en' ? 'Loading folders…' : 'Indlæser mapper…';
    loadMapperTreeIndex().then(() => renderMapperTree()).catch(error => {
      if (state.view === 'mapper' && state.mapperTreeOpen) els.mapperTreeNav.textContent = error.message;
    });
    return;
  }
  const tree = _buildMapperTree(state.mapperTreeFolders || []);
  _expandMapperAncestors(state.mapperPath || '');
  const root = tree.get('');
  const rootChildren = root ? Array.from(root.children) : [];

  els.mapperTreeNav.classList.remove('hidden');
  if (!rootChildren.length) {
    els.mapperTreeNav.innerHTML = `<div class="mini-label">${escapeHtml(tr('empty_mapper_tree'))}</div>`;
    return;
  }
  els.mapperTreeNav.innerHTML = '';

  const renderNode = (path, depth = 0) => {
    const node = tree.get(path);
    if (!node) return;

    const children = Array.from(node.children || []).sort((a, b) => {
      const an = (tree.get(a)?.name || a).toLocaleLowerCase('da-DK');
      const bn = (tree.get(b)?.name || b).toLocaleLowerCase('da-DK');
      return an.localeCompare(bn, 'da-DK');
    });
    const hasChildren = children.length > 0;
    const isExpanded = state.mapperTreeExpanded.has(path) || String(state.mapperPath || '').startsWith(path ? `${path}/` : '');

    const row = document.createElement('div');
    row.className = 'mapper-tree-item';
    row.style.paddingLeft = `${depth * 14}px`;

    const caret = document.createElement('button');
    caret.className = 'mapper-tree-caret';
    caret.type = 'button';
    caret.textContent = hasChildren ? (isExpanded ? '▾' : '▸') : '';
    caret.disabled = !hasChildren;
    if (!hasChildren) caret.style.visibility = 'hidden';
    if (hasChildren) {
      caret.title = isExpanded ? tr('mapper_tree_collapse') : tr('mapper_tree_expand');
      caret.setAttribute('aria-label', isExpanded ? tr('mapper_tree_collapse') : tr('mapper_tree_expand'));
      caret.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (state.mapperTreeExpanded.has(path)) state.mapperTreeExpanded.delete(path);
        else state.mapperTreeExpanded.add(path);
        _saveMapperTreeUiState();
        renderMapperTree();
      });
    }
    row.appendChild(caret);

    const link = document.createElement('button');
    link.className = 'mapper-tree-link' + (String(state.mapperPath || '') === path ? ' active' : '');
    link.type = 'button';
    link.textContent = node.name;
    link.addEventListener('click', async () => {
      await navigateMapperPath(path);
    });
    row.appendChild(link);
    els.mapperTreeNav.appendChild(row);

    if (hasChildren && isExpanded) {
      for (const ch of children) renderNode(ch, depth + 1);
    }
  };

  for (const ch of rootChildren.sort((a, b) => {
    const an = (tree.get(a)?.name || a).toLocaleLowerCase('da-DK');
    const bn = (tree.get(b)?.name || b).toLocaleLowerCase('da-DK');
    return an.localeCompare(bn, 'da-DK');
  })) {
    renderNode(ch, 0);
  }
}

function _normalizeMapperPath(path) {
  const raw = String(path || '').replace(/\\/g, '/').trim();
  if (!raw) return '';
  const cleaned = raw
    .split('/')
    .map(s => s.trim())
    .filter(s => s && s !== '.' && s !== '..')
    .join('/');
  if (!cleaned) return '';
  if (cleaned === 'uploads') return '';
  if (cleaned.startsWith('uploads/')) return cleaned.slice('uploads/'.length);
  return cleaned;
}

function _normalizeMapperSort(sort) {
  return String(sort || '').trim().toLowerCase() === 'date_asc' ? 'date_asc' : 'date_desc';
}

function _readRouteStateFromUrl() {
  try {
    const url = new URL(window.location.href);
    const viewRaw = String(url.searchParams.get('view') || '').trim().toLowerCase();
    const view = APP_VIEW_KEYS.has(viewRaw) ? viewRaw : null;
    const mapperPath = _normalizeMapperPath(url.searchParams.get('mappe') || url.searchParams.get('folder') || '');
    const settingsTab = _normalizeSettingsTab(url.searchParams.get('tab') || url.searchParams.get('settings_tab') || '');
    const personRaw = url.searchParams.get('person') || '';
    const personId = /^(?:[1-9]\d*|unknown)$/.test(personRaw) ? personRaw : null;
    const cameraModel = url.searchParams.get('camera') || null;
    return { view, mapperPath, settingsTab, personId, cameraModel };
  } catch {
    return { view: null, mapperPath: '', settingsTab: '' };
  }
}

function _activeSettingsTabFromUi() {
  try {
    const activeBtn = document.querySelector('#settingsPanel .tab-btn.active');
    const tab = activeBtn ? activeBtn.getAttribute('data-tab') : '';
    return _normalizeSettingsTab(tab);
  } catch {
    return '';
  }
}

function _syncRouteStateToUrl() {
  try {
    const url = new URL(window.location.href);
    if (state.view === 'kameraer' && state.cameraModel) url.searchParams.set('camera', state.cameraModel);
    else url.searchParams.delete('camera');
    if (state.view && state.view !== 'timeline') {
      url.searchParams.set('view', state.view);
    } else {
      url.searchParams.delete('view');
    }
    if (state.view === 'mapper' && state.mapperPath) {
      url.searchParams.set('mappe', state.mapperPath);
    } else {
      url.searchParams.delete('mappe');
      url.searchParams.delete('folder');
    }
    if (state.view === 'personer' && state.personView.mode === 'photos') {
      url.searchParams.set('person', String(state.personView.personId));
    } else {
      url.searchParams.delete('person');
    }
    if (state.view === 'settings') {
      const activeSettingsTab = _activeSettingsTabFromUi() || _normalizeSettingsTab(state.settingsTab);
      if (activeSettingsTab) {
        state.settingsTab = activeSettingsTab;
        url.searchParams.set('tab', activeSettingsTab);
      } else {
        url.searchParams.delete('tab');
      }
    } else {
      url.searchParams.delete('tab');
      url.searchParams.delete('settings_tab');
    }
    const next = `${url.pathname}${url.search}${url.hash}`;
    const cur = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== cur) {
      window.history.replaceState({ view: state.view, mappe: state.mapperPath || '', tab: state.settingsTab || '' }, '', next);
    }
  } catch {}
}

// mark initial view for CSS targeting
document.body.classList.add("view-timeline");

// Map state for "Steder"
let placesMap = null;
let placesSourceReady = false;
const weatherFetches = new Set();

function showStatus(text, type = "ok") {
  els.status.textContent = text;
  els.status.classList.remove("hidden", "ok", "err");
  els.status.classList.add(type);
}
function hideStatus() {
  els.status.classList.add("hidden");
}

function showMaintenanceStatus(text, type = "ok") {
  const target = els.maintenanceStatus || els.status;
  if (!target) return;
  target.textContent = String(text || '');
  target.classList.remove("hidden", "ok", "err");
  target.classList.add(type);
}

function fmtBytes(bytes) {
  if (bytes == null) return "-";
  const units = ["B", "KB", "MB", "GB", "TB"];
  let val = Number(bytes);
  let idx = 0;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx++;
  }
  return `${val.toFixed(val >= 10 || idx === 0 ? 0 : 1)} ${units[idx]}`;
}

function fmtDims(w, h) {
  if (!w || !h) return "-";
  return `${w} × ${h}`;
}

function escapeHtml(s) {
  if (s === null || s === undefined) return '';
  return String(s).replace(/[&<>"'`]/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
    '`': '&#96;'
  })[ch]);
}

function fmtDate(s) {
  if (!s) return "-";
  try {
    const locale = (state.uiLanguage === 'en') ? 'en-GB' : 'da-DK';
    return new Date(s).toLocaleString(locale);
  } catch {
    return s;
  }
}

function _pad2(n) {
  return String(Number(n) || 0).padStart(2, '0');
}

function fmtDateParts(s) {
  if (!s) return { date: '-', time: '-' };
  try {
    const d = new Date(s);
    if (Number.isNaN(d.getTime())) return { date: '-', time: '-' };
    const date = `${_pad2(d.getDate())}-${_pad2(d.getMonth() + 1)}-${d.getFullYear()}`;
    const time = `${_pad2(d.getHours())}:${_pad2(d.getMinutes())}:${_pad2(d.getSeconds())}`;
    return { date, time };
  } catch {
    return { date: '-', time: '-' };
  }
}

function _repairMojibakeText(value) {
  const txt = String(value || '');
  if (!/[ÃÂ]/.test(txt) || typeof TextDecoder === 'undefined') return txt;
  try {
    const bytes = Uint8Array.from(Array.from(txt).map((ch) => ch.charCodeAt(0) & 255));
    const fixed = new TextDecoder('utf-8').decode(bytes);
    return fixed || txt;
  } catch {
    return txt;
  }
}

function _splitTagParts(value) {
  return _repairMojibakeText(value).split(/[,;|]|\s+[–—-]\s+/g);
}

function _cleanUiTag(value) {
  return _repairMojibakeText(value)
    .trim()
    .toLowerCase()
    .replace(/^[\s"'`\[\]{}()]+|[\s"'`\[\]{}()]+$/g, '')
    .replace(/\s+/g, ' ');
}

function _normalizeTagList(raw) {
  const addParts = (arr, value) => {
    _splitTagParts(value).forEach((part) => {
      const tag = _cleanUiTag(part);
      if (tag && tag.length <= 40) arr.push(tag);
    });
  };
  if (Array.isArray(raw)) {
    const out = [];
    raw.forEach((v) => addParts(out, v));
    return out;
  }
  if (raw == null) return [];
  if (typeof raw === 'string') {
    const txt = raw.trim();
    if (!txt) return [];
    try {
      const parsed = JSON.parse(txt);
      if (Array.isArray(parsed)) {
        const out = [];
        parsed.forEach((v) => addParts(out, v));
        return out;
      }
    } catch {}
    const out = [];
    addParts(out, txt);
    return out;
  }
  return [];
}

function _collectItemTags(item) {
  const primary = _normalizeTagList(item && item.ai_tags);
  const secondary = _normalizeTagList(item && item.ai_desc_tags);
  const seen = new Set();
  const out = [];
  primary.concat(secondary).forEach((tag) => {
    const key = tag.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
    if (seen.has(key)) return;
    seen.add(key);
    out.push(tag);
  });
  return out;
}

function _formatAiAnalysisText(item) {
  const caption = _repairMojibakeText(item && item.ai_desc_caption ? item.ai_desc_caption : '').trim();
  const tags = _collectItemTags(item);
  if (caption && tags.length) return `${caption} · ${tags.join(", ")}`;
  if (tags.length) return tags.join(", ");
  return caption || "-";
}

function _formatAiCaptionText(item) {
  return _repairMojibakeText(item && item.ai_desc_caption ? item.ai_desc_caption : '').trim() || "-";
}

function _formatAiTagsText(item) {
  const tags = _collectItemTags(item);
  return tags.length ? tags.join(", ") : "-";
}

function _extractFileExt(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  const clean = raw.split('#')[0].split('?')[0];
  const leaf = clean.split('/').pop() || clean;
  const dot = leaf.lastIndexOf('.');
  if (dot < 0 || dot >= (leaf.length - 1)) return '';
  return leaf.slice(dot + 1).trim().replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
}

function _getItemConversionInfo(item) {
  const rel = String(item && item.rel_path ? item.rel_path : '').replace(/\\/g, '/').trim();
  const metadata = (item && item.metadata_json && typeof item.metadata_json === 'object') ? item.metadata_json : {};
  const conversion = (metadata && metadata.conversion && typeof metadata.conversion === 'object') ? metadata.conversion : {};

  let toExt = _extractFileExt(item && (item.ext || item.filename || rel));
  const toExtMeta = _extractFileExt(conversion.to_ext || metadata.converted_to_ext || item && item.converted_to_ext);
  if (!toExt && toExtMeta) toExt = toExtMeta;

  let fromExt = _extractFileExt(conversion.from_ext || metadata.converted_from_ext || item && item.converted_from_ext);
  if (!fromExt) {
    const fromRel = conversion.from_rel_path || metadata.converted_from_rel || item && item.converted_from_rel;
    fromExt = _extractFileExt(fromRel);
  }

  let converted = !!(item && (item.converted === true || item.is_converted === true));
  if (!converted && rel) {
    const rl = rel.toLowerCase();
    converted = rl.startsWith('uploads/converted/') || rl.startsWith('converted/') || rl.includes('/converted/');
  }
  if (!converted && fromExt && toExt && fromExt !== toExt) converted = true;

  if (!converted) return { converted: false, label: '' };
  const fromLabel = fromExt || 'Ukendt';
  const toLabel = toExt || 'Ukendt';
  return { converted: true, label: `${fromLabel} -> ${toLabel}` };
}

function _itemWeather(item) {
  const metadata = (item && item.metadata_json && typeof item.metadata_json === 'object') ? item.metadata_json : {};
  const weather = metadata && metadata.weather && typeof metadata.weather === 'object' ? metadata.weather : null;
  return weather;
}

function _weatherFetchFailed(item) {
  const metadata = (item && item.metadata_json && typeof item.metadata_json === 'object') ? item.metadata_json : {};
  const value = metadata ? metadata.weather_fetch_failed : null;
  return value === true || value === 1 || value === '1' || value === 'true' || value === 'True';
}

function _markItemWeatherFetchFailed(item) {
  if (!item || typeof item !== 'object') return item;
  const metadata = (item.metadata_json && typeof item.metadata_json === 'object') ? item.metadata_json : {};
  delete metadata.weather;
  metadata.weather_fetch_failed = true;
  item.metadata_json = metadata;
  return item;
}

function _numOrNull(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function canFetchWeather(item) {
  if (!item) return false;
  const lat = _numOrNull(item.gps_lat);
  const lon = _numOrNull(item.gps_lon);
  const metadata = (item.metadata_json && typeof item.metadata_json === 'object') ? item.metadata_json : {};
  const geo = (metadata.geo && typeof metadata.geo === 'object') ? metadata.geo : {};
  const city = String(geo.city || metadata.city || '').trim();
  const captured = String(item.captured_at || item.modified_fs || item.created_fs || '').trim();
  return !!captured && ((lat != null && lon != null) || !!city);
}

function formatWeatherSummary(item) {
  const weather = _itemWeather(item);
  if (!weather) return '';
  const lang = resolveUiLanguage(state.uiLanguage || 'da');
  const temp = _numOrNull(weather.temperature_2m);
  const precipitation = _numOrNull(weather.precipitation);
  const wind = _numOrNull(weather.wind_speed_10m);
  const label = String((lang === 'en' ? weather.weather_label_en : weather.weather_label_da) || weather.weather_label_da || weather.weather_label_en || '').trim();
  const tempUnit = String(weather.temperature_2m_unit || '°C');
  const precipUnit = String(weather.precipitation_unit || 'mm');
  const windUnit = String(weather.wind_speed_10m_unit || 'm/s');
  const parts = [];
  if (temp != null) parts.push(`${temp.toFixed(Math.abs(temp) >= 10 ? 0 : 1)} ${tempUnit}`);
  if (label) parts.push(label);
  if (precipitation != null) {
    parts.push(precipitation > 0 ? `${precipitation.toFixed(precipitation >= 10 ? 0 : 1)} ${precipUnit}` : tr('weather_no_rain'));
  }
  if (wind != null) parts.push(`${tr('weather_wind')} ${wind.toFixed(wind >= 10 ? 0 : 1)} ${windUnit}`);
  return parts.length ? parts.join(' · ') : '';
}

function setWeatherEl(text, button, item, { fetching = false } = {}) {
  const canFetch = canFetchWeather(item);
  const hasWeather = !!_itemWeather(item);
  const summary = formatWeatherSummary(item);
  const hasFetchFailure = _weatherFetchFailed(item);
  const value = fetching
    ? tr('weather_fetching')
    : (summary || (hasFetchFailure ? tr('weather_fetch_failed') : (canFetch ? tr('weather_ready_to_fetch') : tr('weather_missing_inputs'))));
  if (text) {
    text.textContent = value;
    const weather = _itemWeather(item);
    const observed = weather && weather.observed_at ? ` · ${weather.observed_at}` : '';
    const source = weather && weather.source ? ` · ${weather.source}` : '';
    text.title = weather ? `${value}${observed}${source}` : value;
  }
  if (button) {
    button.classList.toggle('hidden', !canFetch);
    button.disabled = !canFetch || fetching;
    button.title = hasWeather ? 'Opdater vejr' : 'Hent vejr';
  }
}

function renderWeatherInfo(item, opts = {}) {
  setWeatherEl(els.detailWeather, els.detailWeatherBtn, item, opts);
  setWeatherEl(els.viWeather, els.viWeatherBtn, item, opts);
}

async function fetchWeatherForItem(item, { force = false, silent = false } = {}) {
  const id = Number(item && item.id ? item.id : 0);
  if (!id || !canFetchWeather(item)) return;
  const key = `${id}:${force ? 'force' : 'manual'}`;
  if (weatherFetches.has(key)) return;
  weatherFetches.add(key);
  renderWeatherInfo(item, { fetching: true });
  try {
    const res = await fetch(`/api/photos/${encodeURIComponent(id)}/weather`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ force: !!force }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data || !data.ok) {
      const idx = state.items.findIndex(i => Number(i.id) === id);
      let failedItem = item;
      if (idx >= 0) {
        failedItem = _markItemWeatherFetchFailed(state.items[idx]);
        state.items[idx] = failedItem;
      } else {
        failedItem = _markItemWeatherFetchFailed(item);
      }
      if (!silent) showStatus((data && data.error) || tr('weather_fetch_failed'), 'err');
      if (Number(state.selectedId || 0) === id) {
        renderWeatherInfo(failedItem);
        if (els.rawMeta) els.rawMeta.textContent = JSON.stringify((failedItem && failedItem.metadata_json) || {}, null, 2);
      }
      try {
        const viewerItems = getViewerItems();
        const viewerItem = viewerItems[state.selectedIndex];
        if (viewerItem && Number(viewerItem.id) === id) {
          viewerItems[state.selectedIndex] = failedItem;
          renderWeatherInfo(failedItem);
        }
      } catch {}
      return;
    }
    const next = data.item;
    if (next && next.id) {
      const idx = state.items.findIndex(i => Number(i.id) === Number(next.id));
      if (idx >= 0) state.items[idx] = next;
      if (Number(state.selectedId || 0) === Number(next.id)) {
        renderWeatherInfo(next);
        if (els.rawMeta) els.rawMeta.textContent = JSON.stringify(next.metadata_json || {}, null, 2);
      }
      try {
        const viewerItems = getViewerItems();
        const viewerItem = viewerItems[state.selectedIndex];
        if (viewerItem && Number(viewerItem.id) === Number(next.id)) {
          viewerItems[state.selectedIndex] = next;
          renderWeatherInfo(next);
        }
      } catch {}
      if (!silent || force) showStatus(tr('weather_updated'), 'ok');
    }
  } catch (e) {
    const idx = state.items.findIndex(i => Number(i.id) === id);
    let failedItem = item;
    if (idx >= 0) {
      failedItem = _markItemWeatherFetchFailed(state.items[idx]);
      state.items[idx] = failedItem;
    } else {
      failedItem = _markItemWeatherFetchFailed(item);
    }
    if (Number(state.selectedId || 0) === id) {
      renderWeatherInfo(failedItem);
      if (els.rawMeta) els.rawMeta.textContent = JSON.stringify((failedItem && failedItem.metadata_json) || {}, null, 2);
    }
    try {
      const viewerItems = getViewerItems();
      const viewerItem = viewerItems[state.selectedIndex];
      if (viewerItem && Number(viewerItem.id) === id) {
        viewerItems[state.selectedIndex] = failedItem;
        renderWeatherInfo(failedItem);
      }
    } catch {}
    if (!silent) showStatus(tr('weather_fetch_failed'), 'err');
  } finally {
    weatherFetches.delete(key);
  }
}

function renderStats() {
  const inPeople = (state.view === 'personer');
  const inCameraOverview = state.view === 'kameraer' && !state.cameraModel;
  if (els.photoCountLabel) els.photoCountLabel.textContent = inPeople ? tr('stat_people') : tr('stat_photos');
  if (els.favoriteCountLabel) els.favoriteCountLabel.textContent = tr('stat_favorites');
  if (els.selectedCountLabel) els.selectedCountLabel.textContent = tr('stat_selected');
  const showHiddenLabel = document.querySelector('label[for="showHiddenToggle"]');
  if (showHiddenLabel) showHiddenLabel.textContent = tr('stat_show_hidden');
  const singleLabel = document.querySelector('label[for="showSingleToggle"]');
  if (singleLabel) singleLabel.textContent = tr('stat_show_single');
  if (els.statFavorites) els.statFavorites.style.display = inPeople || inCameraOverview ? 'none' : '';
  if (els.statSelected) els.statSelected.style.display = inPeople || inCameraOverview ? 'none' : '';

  if (inPeople) {
    if (els.photoCount) els.photoCount.textContent = visiblePeople().length;
  } else {
    if (els.photoCount) els.photoCount.textContent = state.view === 'kameraer' && !state.cameraModel
      ? state.cameras.reduce((sum, camera) => sum + camera.count, 0)
      : state.view === 'mapper' ? (state.mapperTotalItems ?? state.items.length)
      : isPagedGalleryView(state.view) ? (state.photosTotalItems ?? '...') : state.items.length;
    if (els.favoriteCount) els.favoriteCount.textContent = state.items.filter(i => i.favorite).length;
    if (els.selectedCount) els.selectedCount.textContent = state.selectedId ? "1" : "0";
  }
}

function photoframeSourceLabel(source) {
  if (source === 'setting') return tr('photoframe_source_setting');
  if (source === 'env') return tr('photoframe_source_env');
  if (source === 'file') return tr('photoframe_source_file');
  if (source === 'tokens') return tr('photoframe_source_tokens');
  return tr('photoframe_source_none');
}

function photoframeScopeSummary(item) {
  const mode = String(item && item.scope_mode ? item.scope_mode : 'all').trim().toLowerCase();
  const folderCount = Number(item && item.allowed_folder_count ? item.allowed_folder_count : 0) || 0;
  const photoCount = Number(item && item.allowed_photo_count ? item.allowed_photo_count : 0) || 0;
  if (mode === 'folders') return tr('photoframe_scope_summary_folders').replace('{count}', String(folderCount));
  if (mode === 'photos') return tr('photoframe_scope_summary_photos').replace('{count}', String(photoCount));
  return tr('photoframe_scope_summary_all');
}

function photoframeUpdateStatusUi(item) {
  const status = String(item && item.update_status ? item.update_status : '').trim().toLowerCase();
  let message = String(item && item.update_message ? item.update_message : '').trim();
  if (message.toLowerCase() === 'venter paa enheden') {
    message = 'Venter p\u00e5 enheden';
  }
  const requestedRaw = String(item && item.update_requested_at ? item.update_requested_at : '').trim();
  const requestedLabel = requestedRaw ? fmtDate(requestedRaw) : '';
  const versionText = String(item && item.update_version ? item.update_version : '').trim();
  if (!status) return null;

  let text = '';
  let cls = 'idle';
  let icon = '\u21bb';
  if (status === 'queued') {
    text = tr('photoframe_update_state_queued');
    cls = 'busy';
  } else if (status === 'downloading') {
    text = tr('photoframe_update_state_downloading');
    cls = 'busy';
  } else if (status === 'installing') {
    text = tr('photoframe_update_state_installing');
    cls = 'busy';
  } else if (status === 'restarting') {
    text = tr('photoframe_update_state_restarting');
    cls = 'busy';
  } else if (status === 'success') {
    text = tr('photoframe_update_state_success');
    cls = 'ok';
    icon = '\u2713';
  } else if (status === 'failed') {
    text = tr('photoframe_update_state_failed');
    cls = 'err';
    icon = '!';
  } else {
    return null;
  }

  let extra = message || '';
  if (!extra && requestedLabel) extra = requestedLabel;
  if (versionText) {
    extra = extra ? `${extra} - ${versionText}` : versionText;
  }
  const fullText = extra ? `${text} (${extra})` : text;
  return { status, cls, icon, text: fullText };
}

function photoframeContentSyncUi(item) {
  const status = String(item && item.content_sync_status ? item.content_sync_status : '').trim().toLowerCase();
  const count = Number(item && item.content_sync_count ? item.content_sync_count : 0) || 0;
  const sentAtRaw = String(item && item.content_sync_sent_at ? item.content_sync_sent_at : '').trim();
  const ackAtRaw = String(item && item.content_sync_acked_at ? item.content_sync_acked_at : '').trim();
  if (!status) return null;

  if (status === 'sending') {
    let text = tr('photoframe_sync_state_sending');
    if (count > 0) text = `${text} (${count})`;
    if (sentAtRaw) text = `${text} - ${fmtDate(sentAtRaw)}`;
    return { cls: 'busy', icon: '\u21bb', text };
  }
  if (status === 'sent') {
    let text = tr('photoframe_sync_state_sent');
    if (count > 0) text = `${text} (${count})`;
    if (ackAtRaw) text = `${text} - ${fmtDate(ackAtRaw)}`;
    return { cls: 'ok', icon: '\u2713', text };
  }
  return null;
}

function photoframeVersionUi(item) {
  const latestVersion = String(state.photoframeLatestVersion || '').trim();
  const deviceVersion = String(item && item.device_version ? item.device_version : '').trim();
  let status = String(item && item.version_status ? item.version_status : '').trim().toLowerCase();
  if (!latestVersion) status = 'unknown';
  if (!['latest', 'outdated', 'unknown'].includes(status)) status = 'unknown';

  let statusText = tr('photoframe_version_unknown');
  let cls = 'unknown';
  if (status === 'latest') {
    statusText = tr('photoframe_version_latest');
    cls = 'latest';
  } else if (status === 'outdated') {
    statusText = tr('photoframe_version_outdated');
    cls = 'outdated';
  }

  const deviceText = deviceVersion || '-';
  const targetText = latestVersion || '-';
  const text = `${statusText} (${deviceText} -> ${targetText})`;
  return { status, cls, text };
}

function photoframeVideoPrepareUi(item) {
  const total = Number(item && item.video_prepare_total ? item.video_prepare_total : 0) || 0;
  const ready = Number(item && item.video_prepare_ready ? item.video_prepare_ready : 0) || 0;
  const queued = Number(item && item.video_prepare_queued ? item.video_prepare_queued : 0) || 0;
  const requeued = Number(item && item.video_prepare_requeued ? item.video_prepare_requeued : 0) || 0;
  const waiting = Number(item && item.video_prepare_waiting ? item.video_prepare_waiting : 0) || 0;
  const capped = !!(item && item.video_prepare_capped);
  if (total <= 0) return null;

  const queuedVisible = Math.max(0, queued, requeued);
  const pctRaw = Number(item && item.video_prepare_pct ? item.video_prepare_pct : 0);
  const pct = Math.max(0, Math.min(100, Number.isFinite(pctRaw) ? Math.round(pctRaw) : Math.round((ready / Math.max(1, total)) * 100)));
  let cls = 'busy';
  let icon = '\u21bb';
  let stateText = tr('photoframe_video_prepare_processing');
  if (ready >= total) {
    cls = 'ok';
    icon = '\u2713';
    stateText = tr('photoframe_video_prepare_ready');
  } else if (queuedVisible <= 0) {
    cls = 'pending';
    icon = '\u2026';
    stateText = tr('photoframe_video_prepare_pending');
  } else if (queued <= 0 && requeued > 0) {
    cls = 'busy';
    icon = '\u21bb';
    stateText = tr('photoframe_video_prepare_retrying');
  }

  let detail = tr('photoframe_video_prepare_progress')
    .replace('{ready}', String(Math.max(0, ready)))
    .replace('{total}', String(Math.max(0, total)))
    .replace('{queued}', String(Math.max(0, queuedVisible)))
    .replace('{waiting}', String(Math.max(0, waiting)));
  if (capped) detail = `${detail} ${tr('photoframe_video_prepare_capped')}`;
  const text = `${stateText} (${pct}%)`;
  return { cls, icon, text, detail, pct };
}

const PHOTOFRAME_PREVIEW_SYNC_ROWS = 5;

function syncPhotoframePreviewHeights() {
  const cards = Array.from(document.querySelectorAll('.photoframe-card'));
  if (!cards.length) return;
  let isMobile = false;
  try {
    isMobile = !!window.matchMedia('(max-width: 760px)').matches;
  } catch (_) {
    isMobile = false;
  }

  cards.forEach((card) => {
    const preview = card.querySelector('.photoframe-preview');
    if (!(preview instanceof HTMLElement)) return;

    if (isMobile) {
      preview.style.height = '';
      preview.style.minHeight = '';
      preview.style.maxHeight = '';
      return;
    }

    const rows = Array.from(card.querySelectorAll('.photoframe-meta .photoframe-row')).slice(0, PHOTOFRAME_PREVIEW_SYNC_ROWS);
    if (rows.length < PHOTOFRAME_PREVIEW_SYNC_ROWS) {
      preview.style.height = '';
      preview.style.minHeight = '';
      preview.style.maxHeight = '';
      return;
    }

    let totalHeight = 0;
    for (let i = 0; i < rows.length; i += 1) {
      const row = rows[i];
      if (!(row instanceof HTMLElement)) continue;
      const rowRect = row.getBoundingClientRect();
      totalHeight += rowRect.height;
      if (i < (rows.length - 1)) {
        const nextRow = rows[i + 1];
        if (nextRow instanceof HTMLElement) {
          const nextRect = nextRow.getBoundingClientRect();
          totalHeight += Math.max(0, nextRect.top - rowRect.bottom);
        }
      }
    }

    const targetPx = Math.max(120, Math.round(totalHeight));
    const targetCss = `${targetPx}px`;
    preview.style.height = targetCss;
    preview.style.minHeight = targetCss;
    preview.style.maxHeight = targetCss;
  });
}

function _momentDateRangeLabel(m) {
  const parseYMD = (s) => {
    const parts = String(s || '').split('-').map(Number);
    if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  };
  const start = parseYMD(m && m.start_date);
  const end = parseYMD(m && m.end_date);
  if (!start) return '';
  const fmtOne = (d) => d.toLocaleDateString('da-DK', { day: 'numeric', month: 'short', year: 'numeric' });
  if (!end || start.getTime() === end.getTime()) return fmtOne(start);
  const sameYear = start.getFullYear() === end.getFullYear();
  const fmtShort = (d) => d.toLocaleDateString('da-DK', { day: 'numeric', month: 'short' });
  return sameYear ? `${fmtShort(start)} – ${fmtOne(end)}` : `${fmtOne(start)} – ${fmtOne(end)}`;
}

function _momentCardHtml(m, mode) {
  const canEdit = ['admin', 'manager'].includes(state.currentUser?.role);
  const coverUrl = (m.cover && (m.cover.thumb_url || m.cover.original_url)) || '';
  const kindLabel = m.kind === 'year_review' ? tr('momenter_kind_year_review') : m.kind === 'event' ? 'Dagsoplevelse' : tr('momenter_kind_trip');
  const dateLabel = _momentDateRangeLabel(m);
  const count = Number(m.photo_count || 0);
  const countLabel = `${count} ${count === 1 ? 'element' : 'elementer'}`;
  const actionsHtml = !canEdit ? `<button class="btn small" type="button" data-moment-action="play">${escapeHtml(tr('momenter_play'))}</button>` : mode === 'hidden'
    ? `<button class="btn small" type="button" data-moment-action="restore">${escapeHtml(tr('momenter_restore'))}</button>`
    : mode === 'suggested'
    ? `<button class="btn small" type="button" data-moment-action="accept">${escapeHtml(tr('momenter_accept'))}</button>
       <button class="btn small ghost" type="button" data-moment-action="dismiss">${escapeHtml(tr('momenter_dismiss'))}</button>`
    : `<button class="btn small primary" type="button" data-moment-action="play">${escapeHtml(tr('momenter_play'))}</button>
       <button class="btn small ghost" type="button" data-moment-action="delete">${escapeHtml(tr('momenter_delete'))}</button>`;
  return `
    <article class="moment-card" data-moment-id="${Number(m.id || 0)}">
      <div class="moment-card-cover"${coverUrl ? ` style="background-image:url('${escapeHtml(coverUrl)}')"` : ''}>
        <span class="moment-card-kind">${escapeHtml(kindLabel)}</span>
      </div>
      <div class="moment-card-body">
        <h4 class="moment-card-title">${escapeHtml(m.title || '')}</h4>
        ${m.evidence?.attraction?.confidence === 'possible' ? `<div class="moment-card-meta">${escapeHtml(tr('momenter_possible_place').replace('{place}', m.evidence.attraction.name))}</div>` : ''}
        <div class="moment-card-meta">
          <span>${escapeHtml(dateLabel)}</span>
          <span>${escapeHtml(countLabel)}</span>
        </div>
        ${momentEvidenceHtml(m)}
        <div class="moment-card-actions">${actionsHtml}${canEdit && mode !== 'hidden' ? '<button class="btn small ghost" type="button" data-moment-action="share">Del link</button>' : ''}${canEdit && mode !== 'hidden' ? '<button class="btn small ghost" type="button" data-moment-action="edit">Rediger</button>' : ''}${canEdit && mode === 'suggested' ? '<button class="btn small ghost" type="button" data-moment-action="play">Se minde</button>' : ''}</div>
      </div>
    </article>`;
}

function renderMomentsPanel() {
  if (!els.grid) return;
  const canManage = ['admin', 'manager'].includes(state.currentUser?.role);
  const showHidden = canManage && !!state.momentsShowHidden;
  const hidden = canManage && Array.isArray(state.momentsHidden) ? state.momentsHidden : [];
  const suggested = !showHidden && Array.isArray(state.momentsSuggested) ? state.momentsSuggested : [];
  const saved = !showHidden && Array.isArray(state.momentsSaved) ? state.momentsSaved : [];

  const suggestedHtml = suggested.map((m) => _momentCardHtml(m, 'suggested')).join('');
  const savedHtml = saved.map((m) => _momentCardHtml(m, 'saved')).join('');

  els.grid.innerHTML = `
    <div class="moments-panel">
      <div class="moments-panel-header">
        ${state.currentUser?.role === 'admin' ? `<button id="momentsFindNewBtn" class="btn" type="button">${escapeHtml(tr('momenter_find_new'))}</button>
        <button id="momentsHomeBtn" class="btn ghost" type="button">Hjemområde</button>` : ''}
        ${canManage ? `<button id="momentsHiddenBtn" class="btn ghost" type="button" aria-pressed="${showHidden}">${escapeHtml(tr(showHidden ? 'momenter_back' : 'momenter_hidden'))}${showHidden ? '' : ` (${hidden.length})`}</button>` : ''}
        <span id="momentsFindStatus" class="mini-label"></span>
      </div>
      ${showHidden ? `<h3 class="moments-section-heading">${escapeHtml(tr('momenter_hidden'))} (${hidden.length})</h3>${hidden.length ? `<div class="moments-grid">${hidden.map(m => _momentCardHtml(m, 'hidden')).join('')}</div>` : `<div class="moments-empty">${escapeHtml(tr('momenter_hidden_empty'))}</div>`}` : ''}
      ${(showHidden || suggested.length || saved.length) ? '' : `<div class="moments-empty">${escapeHtml(tr('momenter_empty'))}</div>`}
      ${suggested.length ? `
        <h3 class="moments-section-heading">${escapeHtml(tr('momenter_suggested_heading'))}</h3>
        <div class="moments-grid">${suggestedHtml}</div>
      ` : ''}
      ${saved.length ? `
        <h3 class="moments-section-heading">${escapeHtml(tr('momenter_saved_heading'))}</h3>
        <div class="moments-grid">${savedHtml}</div>
      ` : ''}
    </div>
  `;

  document.getElementById('momentsHiddenBtn')?.addEventListener('click', () => {
    state.momentsShowHidden = !showHidden;
    renderMomentsPanel();
    document.getElementById('momentsHiddenBtn')?.focus();
  });
  document.getElementById('momentsHomeBtn')?.addEventListener('click', editMomentHome);
  const findBtn = document.getElementById('momentsFindNewBtn');
  if (findBtn) {
    findBtn.disabled = !!state.momentsDetecting;
    findBtn.addEventListener('click', startMomentDetection);
  }
  const statusEl = document.getElementById('momentsFindStatus');
  if (statusEl && state.momentsDetecting) statusEl.textContent = tr('momenter_finding');

  els.grid.querySelectorAll('.moment-card').forEach((card) => {
    const id = Number(card.dataset.momentId || 0);
    if (!id) return;
    card.querySelectorAll('[data-moment-action]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const action = btn.dataset.momentAction;
        if (action === 'dismiss' || action === 'restore') {
          btn.disabled = true;
          try {
            await (action === 'dismiss' ? dismissMoment(id) : restoreMoment(id));
          } finally {
            btn.disabled = false;
          }
          return;
        }
        if (action === 'accept') acceptMoment(id);
        else if (action === 'play') playMoment(id);
        else if (action === 'delete') deleteMoment(id);
        else if (action === 'edit') editMoment(id);
        else if (action === 'share') shareMoment(id);
      });
    });
    card.addEventListener('click', (event) => {
      if (event.target.closest('details, button')) return;
      const isSaved = (state.momentsSaved || []).some((m) => Number(m.id) === id);
      if (isSaved) playMoment(id);
    });
  });
}

async function loadMoments() {
  state.momentsLoading = true;
  try {
    const res = await fetch('/api/moments');
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) {
      state.momentsSuggested = Array.isArray(data.suggested) ? data.suggested : [];
      state.momentsSaved = Array.isArray(data.saved) ? data.saved : [];
      state.momentsHidden = Array.isArray(data.hidden) ? data.hidden : [];
    } else {
      showStatus(tr('momenter_load_failed'), 'err');
    }
  } catch {
    showStatus(tr('momenter_load_failed'), 'err');
  } finally {
    state.momentsLoading = false;
  }
  if (state.view === 'momenter') renderGrid();
}

async function startMomentDetection() {
  if (state.momentsDetecting) return;
  state.momentsDetecting = true;
  renderGrid();
  try {
    const res = await fetch('/api/moments/detect', { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (res.status !== 409 && (!res.ok || !data.ok)) throw new Error(data.error || tr('momenter_find_failed'));
    await pollMomentDetection();
  } catch (error) {
    state.momentsDetecting = false;
    showStatus(String((error && error.message) || tr('momenter_find_failed')), 'err');
    renderGrid();
  }
}

async function pollMomentDetection() {
  const poll = async () => {
    try {
      const res = await fetch('/api/moments/detect/status');
      const data = await res.json().catch(() => ({}));
      if (data && data.running) {
        const statusEl = document.getElementById('momentsFindStatus');
        if (statusEl) {
          const progress = data.progress || {};
          const phase = ['grouping', 'places', 'saving'].includes(progress.phase) ? progress.phase : 'grouping';
          statusEl.textContent = tr(`momenter_scan_${phase}`)
            .replace('{current}', String(progress.current || 0))
            .replace('{total}', String(progress.total || 0));
          if (phase === 'places' && progress.regions) {
            statusEl.textContent += ' ' + tr('momenter_scan_regions')
              .replace('{photos}', String(progress.photos)).replace('{region}', String(progress.region))
              .replace('{regions}', String(progress.regions));
          }
          if (Number(data.elapsed_seconds) >= 3) statusEl.textContent += ` (${data.elapsed_seconds} s)`;
        }
        setTimeout(poll, 1500);
        return;
      }
      state.momentsDetecting = false;
      const result = data && data.result;
      if (result && result.ok) {
        const created = Number(result.created || 0);
        if (Number(result.updated || 0) > 0 || Number(result.retired || 0) > 0) {
          showStatus(`${created} nye minder · ${result.updated || 0} opdateret · ${result.retired || 0} forældede forslag fjernet`, 'ok');
        } else if (created === 0 && result.debug) {
          const d = result.debug;
          const msg = tr('momenter_find_zero_debug')
            .replace('{scanned}', String(d.scanned || 0))
            .replace('{dated}', String(d.dated || 0))
            .replace('{segments}', String(d.segments || 0))
            .replace('{minPhotos}', String(d.min_photos || 0))
            .replace('{minSpan}', String(d.min_span_hours || 0))
            .replace('{tooFew}', String(d.rejected_too_few || 0))
            .replace('{tooShort}', String(d.rejected_too_short || 0))
            .replace('{homeOnly}', String(d.rejected_home_only || 0))
            .replace('{alreadyCovered}', String(d.rejected_already_covered || 0));
          showStatus(msg, 'err');
        } else {
          showStatus(tr('momenter_find_done').replace('{n}', String(created)), 'ok');
        }
        const pendingPlaces = Number(result.debug?.poi_pending || 0);
        const failedPlaces = Number(result.debug?.poi_failed || 0);
        if (pendingPlaces || failedPlaces) {
          showStatus(`${created} nye minder · ${result.updated || 0} opdateret. ${pendingPlaces ? 'Flere steder kan undersøges ved næste scanning. ' : ''}${failedPlaces ? 'Nogle stedsopslag kunne ikke gennemføres; de forsøges igen senere.' : ''}`, 'ok');
        }
      } else {
        showStatus((result && result.error) || tr('momenter_find_failed'), 'err');
      }
      await loadMoments();
    } catch {
      state.momentsDetecting = false;
      showStatus(tr('momenter_find_failed'), 'err');
      renderGrid();
    }
  };
  await poll();
}

async function acceptMoment(id) {
  try {
    const res = await fetch(`/api/moments/${encodeURIComponent(id)}/accept`, { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || tr('momenter_accept_failed'));
    await loadMoments();
  } catch (error) {
    showStatus(String((error && error.message) || tr('momenter_accept_failed')), 'err');
  }
}

async function dismissMoment(id) {
  try {
    const res = await fetch(`/api/moments/${encodeURIComponent(id)}/hide`, { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || tr('momenter_dismiss_failed'));
    await loadMoments();
  } catch (error) {
    showStatus(String((error && error.message) || tr('momenter_dismiss_failed')), 'err');
  }
}

async function restoreMoment(id) {
  try {
    const res = await fetch(`/api/moments/${encodeURIComponent(id)}/restore`, { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || tr('momenter_restore_failed'));
    await loadMoments();
  } catch (error) {
    showStatus(error.message || tr('momenter_restore_failed'), 'err');
  }
}

async function deleteMoment(id) {
  if (!window.confirm(tr('momenter_delete_confirm'))) return;
  try {
    const res = await fetch(`/api/moments/${encodeURIComponent(id)}`, { method: 'DELETE' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || tr('momenter_delete_failed'));
    await loadMoments();
  } catch (error) {
    showStatus(String((error && error.message) || tr('momenter_delete_failed')), 'err');
  }
}

// --- Moments slideshow player ---

const MOMENT_PHOTO_DWELL_MS = 4500;
const MOMENT_TEXT_DWELL_MS = 2800;
const MOMENT_VIDEO_MAX_MS = 7000;

async function playMoment(id) {
  // Loading the moment can involve a first-time, synchronous Qwen text call on the
  // server (slow if the AI model was idle and needs to reload) — show that something
  // is happening instead of leaving the button looking dead while it waits.
  const btn = document.querySelector(`.moment-card[data-moment-id="${id}"] [data-moment-action="play"]`);
  const originalLabel = btn ? btn.textContent : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = tr('momenter_opening');
  }
  try {
    const res = await fetch(`/api/moments/${encodeURIComponent(id)}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok || !data.item) throw new Error(data.error || tr('momenter_load_failed'));
    const item = data.item;
    const script = Array.isArray(item.script) ? item.script : [];
    if (!script.length) {
      showStatus(tr('momenter_load_failed'), 'err');
      return;
    }
    state.momentPlayer = {
      id,
      title: item.title || '',
      photos: item.photos || {},
      script,
      music: item.music,
      videoUrl: item.video_status === 'done' ? `/api/moments/${id}/video` : null,
      index: 0,
      timer: null,
    };
    _momentPlayerOpen();
  } catch (error) {
    showStatus(String((error && error.message) || tr('momenter_load_failed')), 'err');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalLabel;
    }
  }
}

async function startMomentVideoRender(id, format = 'landscape') {
  if (!els.momentPlayerVideoBtn) return;
  els.momentPlayerVideoBtn.disabled = true;
  els.momentPlayerVideoBtn.textContent = tr('momenter_video_queued');
  try {
    const res = await fetch(`/api/moments/${encodeURIComponent(id)}/render-video`, { method: 'POST', headers: {'Content-Type':'application/json'}, body:JSON.stringify({format}) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || tr('momenter_video_failed'));
    _momentVideoPoll(id);
  } catch (error) {
    showStatus(String((error && error.message) || tr('momenter_video_failed')), 'err');
    els.momentPlayerVideoBtn.disabled = false;
    els.momentPlayerVideoBtn.textContent = tr('momenter_make_video');
  }
}

function _momentVideoPoll(id) {
  const poll = async () => {
    if (!state.momentPlayer || state.momentPlayer.id !== id) return;
    try {
      const res = await fetch(`/api/moments/${encodeURIComponent(id)}/render-video/status`);
      const data = await res.json().catch(() => ({}));
      const status = data && data.video_status;
      if (status === 'running' || status === 'queued') {
        setTimeout(poll, 2000);
        return;
      }
      if (!els.momentPlayerVideoBtn) return;
      if (status === 'done' && data.video_url) {
        els.momentPlayerVideoBtn.disabled = false;
        els.momentPlayerVideoBtn.textContent = tr('momenter_video_download');
        state.momentPlayer.videoUrl = data.video_url;
        showStatus(tr('momenter_video_done'), 'ok');
      } else {
        els.momentPlayerVideoBtn.disabled = false;
        els.momentPlayerVideoBtn.textContent = tr('momenter_make_video');
        showStatus((data && data.video_error) || tr('momenter_video_failed'), 'err');
      }
    } catch {
      if (els.momentPlayerVideoBtn) {
        els.momentPlayerVideoBtn.disabled = false;
        els.momentPlayerVideoBtn.textContent = tr('momenter_make_video');
      }
    }
  };
  poll();
}

function renderPhotoframePanel() {
  if (!els.grid) return;
  const items = Array.isArray(state.photoframeItems) ? state.photoframeItems : [];
  const hasFrames = items.length > 0;
  const canCreateFrame = String((state.currentUser && state.currentUser.role) || '').toLowerCase() === 'admin';
  const checkedText = state.photoframeCheckedAt ? fmtDate(state.photoframeCheckedAt) : '-';
  const pathText = String(state.photoframeConfigPath || '/data/photoframes.json');

  const cardsHtml = items.map((item) => {
    const online = !!item.online;
    const statusLabel = online ? tr('photoframe_status_online') : tr('photoframe_status_offline');
    const statusClass = online ? 'online' : 'offline';
    const frameId = String(item.id || '').trim();
    const frameName = String(item.name || 'Photoframe').trim();
    const previewHiddenMap = (state.photoframePreviewHiddenById && typeof state.photoframePreviewHiddenById === 'object')
      ? state.photoframePreviewHiddenById
      : {};
    const previewVisible = !previewHiddenMap[frameId];
    const previewToggleLabel = previewVisible
      ? tr('photoframe_preview_toggle_off')
      : tr('photoframe_preview_toggle_on');
    const settingsProxyUrl = String(item.settings_proxy_url || '').trim() || (frameId ? `/api/photoframes/${encodeURIComponent(frameId)}/settings-proxy` : '');
    const ipText = String(item.net_ip || item.ip || '').trim() || '-';
    const localIpText = String(item.local_ip || '').trim() || '-';
    const tokenHint = String(item.token_hint || '').trim();
    const tokenText = tokenHint ? `***${tokenHint}` : '-';
    const scopeText = photoframeScopeSummary(item);
    const noteText = String(item.note || '').trim();
    const locationText = String(item.location || '').trim();
    const errText = String(item.error || '').trim();
    const checkedItemText = String(item.checked_at || state.photoframeCheckedAt || '').trim();
    const checkedLabel = checkedItemText ? fmtDate(checkedItemText) : checkedText;
    const lastSeenRaw = String(item.last_seen_at || '').trim();
    const lastSeenLabel = lastSeenRaw ? fmtDate(lastSeenRaw) : '-';
    const versionUi = photoframeVersionUi(item);
    const updateUi = photoframeUpdateStatusUi(item);
    const contentSyncUi = photoframeContentSyncUi(item);
    const updateBusy = !!(updateUi && ['queued', 'downloading', 'installing', 'restarting'].includes(updateUi.status));
    const previewThumbUrl = String(item.preview_thumb_url || '').trim();
    const previewUpdatedRaw = String(item.preview_updated_at || '').trim();
    const previewUpdatedLabel = previewUpdatedRaw ? fmtDate(previewUpdatedRaw) : '';
    const previewVersionSeed = String(
      previewUpdatedRaw || item.preview_photo_id || checkedItemText || state.photoframeCheckedAt || ''
    ).trim();
    const previewThumbSrc = previewThumbUrl
      ? `${previewThumbUrl}${previewThumbUrl.includes('?') ? '&' : '?'}v=${encodeURIComponent(previewVersionSeed || '0')}`
      : '';
    return `
      <article class="photoframe-card ${online ? 'is-online' : 'is-offline'}">
        <div class="photoframe-card-head">
          <h3 class="photoframe-card-title">${escapeHtml(frameName)}</h3>
          <span class="photoframe-badge ${statusClass}">
            <span class="dot" aria-hidden="true"></span>
            ${escapeHtml(statusLabel)}
          </span>
        </div>
        <div class="photoframe-card-body${previewVisible ? '' : ' no-preview'}">
          <div class="photoframe-card-main">
            ${locationText ? `<div class="mini-label">${escapeHtml(locationText)}</div>` : ''}
            <div class="photoframe-meta">
              <div class="photoframe-row photoframe-row-token"><span>${escapeHtml(tr('photoframe_card_token'))}</span><strong class="photoframe-token-value">${escapeHtml(tokenText)}</strong></div>
              <div class="photoframe-row"><span>${escapeHtml(tr('photoframe_card_scope'))}</span><strong>${escapeHtml(scopeText)}</strong></div>
              <div class="photoframe-row"><span>${escapeHtml(tr('photoframe_card_ip'))}</span><strong>${escapeHtml(ipText)}</strong></div>
              <div class="photoframe-row"><span>${escapeHtml(tr('photoframe_card_local_ip'))}</span><strong>${escapeHtml(localIpText)}</strong></div>
              <div class="photoframe-row"><span>${escapeHtml(tr('photoframe_card_last_seen'))}</span><strong>${escapeHtml(lastSeenLabel)}</strong></div>
              <div class="photoframe-row"><span>${escapeHtml(tr('photoframe_last_checked'))}</span><strong>${escapeHtml(checkedLabel)}</strong></div>
              <div class="photoframe-row photoframe-version-row">
                <span>${escapeHtml(tr('photoframe_card_version'))}</span>
                <strong>
                  <span class="photoframe-version-pill ${escapeHtml(versionUi.cls)}">${escapeHtml(versionUi.text)}</span>
                </strong>
              </div>
              ${updateUi ? `
                <div class="photoframe-row photoframe-update-row">
                  <span>${escapeHtml(tr('photoframe_card_update'))}</span>
                  <strong>
                    <span class="photoframe-update-pill ${escapeHtml(updateUi.cls)}">
                      <span class="icon" aria-hidden="true">${escapeHtml(updateUi.icon)}</span>
                      ${escapeHtml(updateUi.text)}
                    </span>
                  </strong>
                </div>
              ` : ''}
              ${contentSyncUi ? `
                <div class="photoframe-row photoframe-update-row">
                  <span>${escapeHtml(tr('photoframe_card_sync'))}</span>
                  <strong>
                    <span class="photoframe-update-pill ${escapeHtml(contentSyncUi.cls)}">
                      <span class="icon" aria-hidden="true">${escapeHtml(contentSyncUi.icon)}</span>
                      ${escapeHtml(contentSyncUi.text)}
                    </span>
                  </strong>
                </div>
              ` : ''}
              ${errText ? `<div class="photoframe-row"><span>${escapeHtml(tr('photoframe_card_error'))}</span><strong>${escapeHtml(errText)}</strong></div>` : ''}
            </div>
            ${noteText ? `<div class="mini-label">${escapeHtml(noteText)}</div>` : ''}
            ${canCreateFrame ? `
              <div class="photoframe-card-actions">
                <button
                  class="btn small"
                  type="button"
                  data-photoframe-action="open-settings"
                  data-frame-id="${escapeHtml(frameId)}"
                  data-settings-url="${escapeHtml(settingsProxyUrl)}"
                >${escapeHtml(tr('photoframe_open_settings_btn'))}</button>
                <button
                  class="btn small"
                  type="button"
                  data-photoframe-action="scope"
                  data-frame-id="${escapeHtml(frameId)}"
                  data-frame-name="${escapeHtml(frameName)}"
                >${escapeHtml(tr('photoframe_scope_btn'))}</button>
                <button
                  class="btn small"
                  type="button"
                  data-photoframe-action="trigger-update-upload"
                  data-frame-id="${escapeHtml(frameId)}"
                  data-frame-name="${escapeHtml(frameName)}"
                  ${updateBusy ? ' disabled' : ''}
                >${escapeHtml(tr('photoframe_update_upload_btn'))}</button>
                <button
                  class="btn small"
                  type="button"
                  data-photoframe-action="restart-kiosk"
                  data-frame-id="${escapeHtml(frameId)}"
                  data-frame-name="${escapeHtml(frameName)}"
                  ${updateBusy ? ' disabled' : ''}
                >${escapeHtml(tr('photoframe_restart_kiosk_btn'))}</button>
                <button
                  class="btn small danger"
                  type="button"
                  data-photoframe-action="reset-device"
                  data-frame-id="${escapeHtml(frameId)}"
                  data-frame-name="${escapeHtml(frameName)}"
                  ${updateBusy ? ' disabled' : ''}
                >${escapeHtml(tr('photoframe_reset_device_btn'))}</button>
                ${updateBusy ? `
                  <button
                    class="btn small danger"
                    type="button"
                    data-photoframe-action="cancel-update"
                    data-frame-id="${escapeHtml(frameId)}"
                    data-frame-name="${escapeHtml(frameName)}"
                  >${escapeHtml(tr('photoframe_update_cancel_btn'))}</button>
                ` : ''}
                <button
                  class="btn small"
                  type="button"
                  data-photoframe-action="show-token"
                  data-frame-id="${escapeHtml(frameId)}"
                  data-frame-name="${escapeHtml(frameName)}"
                >${escapeHtml(tr('photoframe_show_token_btn'))}</button>
                <button
                  class="btn small"
                  type="button"
                  data-photoframe-action="toggle-preview"
                  data-frame-id="${escapeHtml(frameId)}"
                >${escapeHtml(previewToggleLabel)}</button>
                <button
                  class="btn small"
                  type="button"
                  data-photoframe-action="delete-token"
                  data-frame-id="${escapeHtml(frameId)}"
                  data-frame-name="${escapeHtml(frameName)}"
                >${escapeHtml(tr('photoframe_delete_btn'))}</button>
              </div>
            ` : ''}
          </div>
          ${previewVisible ? `
            <aside class="photoframe-preview" aria-label="Preview">
              ${previewThumbSrc
                ? `<img src="${escapeHtml(previewThumbSrc)}" alt="${escapeHtml(frameName)}" loading="lazy" decoding="async">`
                : `<div class="photoframe-preview-empty">${escapeHtml(tr('no_thumb'))}</div>`
              }
              ${previewUpdatedLabel ? `<div class="photoframe-preview-meta">${escapeHtml(previewUpdatedLabel)}</div>` : ''}
            </aside>
          ` : ''}
        </div>
      </article>
    `;
  }).join('');

  const loadingBlock = (state.photoframeLoading && !items.length)
    ? `<div class="panel"><div class="mini-label">${escapeHtml(tr('photoframe_loading'))}</div></div>`
    : '';
  const emptyBlock = (!state.photoframeLoading && !items.length)
    ? `<div class="panel">
         <h3 style="margin:0 0 8px;">${escapeHtml(tr('photoframe_empty_title'))}</h3>
         <p class="mini-label" style="margin:0 0 8px;">${escapeHtml(tr('photoframe_empty_sub').replace('{path}', pathText))}</p>
       </div>`
    : '';
  const errorBlock = state.photoframeError
    ? `<div class="status err">${escapeHtml(state.photoframeError)}</div>`
    : '';

  const contentHeader = document.querySelector('.content-header');
  if (contentHeader) {
    let headerActions = document.getElementById('photoframeHeaderActions');
    if (!headerActions) {
      headerActions = document.createElement('div');
      headerActions.id = 'photoframeHeaderActions';
      headerActions.className = 'photoframe-header-actions';
      contentHeader.appendChild(headerActions);
    }
    headerActions.innerHTML = `
      ${canCreateFrame ? `<button id="photoframeCreateBtn" class="btn small" type="button">${escapeHtml(tr('photoframe_create_btn'))}</button>` : ''}
      ${canCreateFrame ? `
        <button
          id="photoframeUploadAllBtn"
          class="btn small"
          type="button"
          ${(!hasFrames || state.photoframeLoading) ? ' disabled' : ''}
        >${escapeHtml(tr('photoframe_update_upload_all_btn'))}</button>
      ` : ''}
      <button
        id="photoframeRefreshBtn"
        class="btn small photoframe-refresh-btn"
        type="button"
        aria-label="${escapeHtml(tr('photoframe_refresh'))}"
        title="${escapeHtml(tr('photoframe_refresh'))}"
        ${state.photoframeLoading ? ' disabled' : ''}
      ><span aria-hidden="true">&#x21bb;</span></button>
    `;
  }

  els.grid.innerHTML = `
    <section class="photoframe-wrap">
      ${errorBlock}
      ${loadingBlock}
      ${emptyBlock}
      <div class="photoframe-grid">${cardsHtml}</div>
    </section>
    <div id="photoframeCreateModal" class="hidden photoframe-modal" style="position:fixed;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10000;">
      <div class="photoframe-modal-card" style="width:560px;max-width:92vw;background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <h3 style="margin:0;">${escapeHtml(tr('photoframe_create_title'))}</h3>
          <button id="photoframeCreateCloseBtn" class="btn">${escapeHtml(tr('scan_modal_close'))}</button>
        </div>
        <p class="mini-label" style="margin:0 0 14px;line-height:1.5;">${escapeHtml(tr('photoframe_create_intro'))}</p>
        <div class="actions" style="justify-content:flex-end;gap:8px;">
          <button id="photoframeCreateCancelBtn" class="btn">${escapeHtml(tr('photoframe_create_cancel'))}</button>
          <button id="photoframeCreateSubmitBtn" class="btn primary">${escapeHtml(tr('photoframe_create_submit'))}</button>
        </div>
        <div id="photoframeCreateError" class="mini-label hidden" style="color:#ff6b6b;margin-top:8px;"></div>
        <div id="photoframeCreateResultWrap" class="hidden" style="margin-top:12px;border:1px solid var(--border);border-radius:10px;background:var(--panel-2);padding:10px;">
          <div class="mini-label" style="margin-bottom:8px;font-weight:700;">${escapeHtml(tr('photoframe_create_result_title'))}</div>
          <div class="form-row" style="margin-bottom:0;">
            <label for="photoframeCreateToken">${escapeHtml(tr('photoframe_create_token_label'))}</label>
            <div class="toolbar photoframe-token-field" style="gap:8px;align-items:stretch;">
              <input id="photoframeCreateToken" class="mapper-input" type="text" readonly style="min-width:0;width:100%;">
              <button id="photoframeCreateCopyTokenBtn" class="btn" type="button">${escapeHtml(tr('photoframe_create_copy'))}</button>
            </div>
          </div>
          <div class="mini-label" style="margin-top:8px;">${escapeHtml(tr('photoframe_create_token_help'))}</div>
        </div>
      </div>
    </div>
    <div id="photoframeShowTokenModal" class="hidden photoframe-modal" style="position:fixed;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10001;">
      <div class="photoframe-modal-card" style="width:560px;max-width:92vw;background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <h3 id="photoframeShowTokenTitle" style="margin:0;">${escapeHtml(tr('photoframe_show_token_title'))}</h3>
          <button id="photoframeShowTokenCloseBtn" class="btn">${escapeHtml(tr('photoframe_show_token_close'))}</button>
        </div>
        <div class="form-row" style="margin-bottom:0;">
          <label for="photoframeShowTokenInput">${escapeHtml(tr('photoframe_create_token_label'))}</label>
          <div class="toolbar photoframe-token-field" style="gap:8px;align-items:stretch;">
            <input id="photoframeShowTokenInput" class="mapper-input" type="text" readonly style="min-width:0;width:100%;">
            <button id="photoframeShowTokenCopyBtn" class="btn" type="button">${escapeHtml(tr('photoframe_create_copy'))}</button>
          </div>
        </div>
        <div id="photoframeShowTokenError" class="mini-label hidden" style="color:#ff6b6b;margin-top:8px;"></div>
      </div>
    </div>
    <div id="photoframeScopeModal" class="hidden" style="position:fixed;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10002;">
      <div style="width:980px;max-width:96vw;background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:16px;max-height:90vh;overflow:auto;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <h3 style="margin:0;">${escapeHtml(tr('photoframe_scope_title'))}</h3>
          <button id="photoframeScopeCloseBtn" class="btn">${escapeHtml(tr('scan_modal_close'))}</button>
        </div>
        <div id="photoframeScopeTarget" class="mini-label" style="margin-bottom:10px;"></div>
        <div class="form-row">
          <label for="photoframeScopeMode">${escapeHtml(tr('photoframe_scope_mode_label'))}</label>
          <select id="photoframeScopeMode" class="select">
            <option value="all">${escapeHtml(tr('photoframe_scope_mode_all'))}</option>
            <option value="folders">${escapeHtml(tr('photoframe_scope_mode_folders'))}</option>
            <option value="photos">${escapeHtml(tr('photoframe_scope_mode_photos'))}</option>
          </select>
        </div>
        <div id="photoframeScopeFoldersWrap" class="hidden">
          <div class="mini-label" style="margin-bottom:6px;">${escapeHtml(tr('photoframe_scope_folders_label'))}</div>
          <div id="photoframeScopeFoldersList" class="photoframe-scope-list"></div>
        </div>
        <div id="photoframeScopePhotosWrap" class="hidden">
          <div class="photoframe-scope-toolbar-row">
            <button id="photoframeScopeSelectModeBtn" class="btn small" type="button">${escapeHtml(tr('photoframe_scope_select_mode'))}</button>
            <button id="photoframeScopeSelectVisibleBtn" class="btn small" type="button">${escapeHtml(tr('photoframe_scope_select_visible'))}</button>
            <button id="photoframeScopeClearVisibleBtn" class="btn small" type="button">${escapeHtml(tr('photoframe_scope_unselect_visible'))}</button>
            <div id="photoframeScopeSelectedCount" class="mini-label">${escapeHtml(tr('photoframe_scope_selected_count').replace('{count}', '0'))}</div>
          </div>
          <div class="mini-label photoframe-scope-hint">${escapeHtml(tr('photoframe_scope_hold_hint'))}</div>
          <div class="photoframe-scope-browser">
            <aside class="photoframe-scope-folders-pane">
              <div class="mini-label" style="margin-bottom:6px;">${escapeHtml(tr('photoframe_scope_folders_label'))}</div>
              <div id="photoframeScopeFolderNav" class="photoframe-scope-folder-nav"></div>
            </aside>
            <section class="photoframe-scope-photos-pane">
              <div class="toolbar" style="gap:8px;align-items:stretch;margin-bottom:8px;">
                <input id="photoframeScopePhotoSearch" class="mapper-input" type="text" placeholder="${escapeHtml(tr('photoframe_scope_search_placeholder'))}" style="min-width:0;width:100%;">
                <button id="photoframeScopePhotoSearchBtn" class="btn small" type="button">${escapeHtml(tr('photoframe_scope_search_btn'))}</button>
              </div>
              <div id="photoframeScopePhotosList" class="photoframe-scope-thumb-grid"></div>
            </section>
          </div>
        </div>
        <div id="photoframeScopeError" class="mini-label hidden" style="color:#ff6b6b;margin-top:8px;"></div>
        <div class="actions" style="justify-content:flex-end;gap:8px;margin-top:12px;">
          <button id="photoframeScopeCancelBtn" class="btn">${escapeHtml(tr('scan_modal_cancel'))}</button>
          <button id="photoframeScopeSaveBtn" class="btn primary">${escapeHtml(tr('photoframe_scope_save'))}</button>
        </div>
      </div>
    </div>
  `;

  try {
    window.requestAnimationFrame(() => syncPhotoframePreviewHeights());
  } catch (_) {
    syncPhotoframePreviewHeights();
  }
  els.grid.querySelectorAll('.photoframe-preview img').forEach((img) => {
    if (!img.complete) {
      img.addEventListener('load', syncPhotoframePreviewHeights, { once: true });
      img.addEventListener('error', syncPhotoframePreviewHeights, { once: true });
    }
  });

  const refreshBtn = document.getElementById('photoframeRefreshBtn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', async () => {
      await loadPhotoframeStatus();
    });
  }

  const createBtn = document.getElementById('photoframeCreateBtn');
  const uploadAllBtn = document.getElementById('photoframeUploadAllBtn');
  const createModal = document.getElementById('photoframeCreateModal');
  const createCloseBtn = document.getElementById('photoframeCreateCloseBtn');
  const createCancelBtn = document.getElementById('photoframeCreateCancelBtn');
  const createSubmitBtn = document.getElementById('photoframeCreateSubmitBtn');
  const createErrorEl = document.getElementById('photoframeCreateError');
  const resultWrap = document.getElementById('photoframeCreateResultWrap');
  const tokenInput = document.getElementById('photoframeCreateToken');
  const copyTokenBtn = document.getElementById('photoframeCreateCopyTokenBtn');
  const showTokenModal = document.getElementById('photoframeShowTokenModal');
  const showTokenTitle = document.getElementById('photoframeShowTokenTitle');
  const showTokenCloseBtn = document.getElementById('photoframeShowTokenCloseBtn');
  const showTokenInput = document.getElementById('photoframeShowTokenInput');
  const showTokenCopyBtn = document.getElementById('photoframeShowTokenCopyBtn');
  const showTokenErrorEl = document.getElementById('photoframeShowTokenError');
  const scopeModal = document.getElementById('photoframeScopeModal');
  const scopeCloseBtn = document.getElementById('photoframeScopeCloseBtn');
  const scopeCancelBtn = document.getElementById('photoframeScopeCancelBtn');
  const scopeSaveBtn = document.getElementById('photoframeScopeSaveBtn');
  const scopeTargetEl = document.getElementById('photoframeScopeTarget');
  const scopeModeSel = document.getElementById('photoframeScopeMode');
  const scopeFoldersWrap = document.getElementById('photoframeScopeFoldersWrap');
  const scopeFoldersList = document.getElementById('photoframeScopeFoldersList');
  const scopePhotosWrap = document.getElementById('photoframeScopePhotosWrap');
  const scopeFolderNav = document.getElementById('photoframeScopeFolderNav');
  const scopePhotosList = document.getElementById('photoframeScopePhotosList');
  const scopePhotoSearchInput = document.getElementById('photoframeScopePhotoSearch');
  const scopePhotoSearchBtn = document.getElementById('photoframeScopePhotoSearchBtn');
  const scopeSelectModeBtn = document.getElementById('photoframeScopeSelectModeBtn');
  const scopeSelectVisibleBtn = document.getElementById('photoframeScopeSelectVisibleBtn');
  const scopeClearVisibleBtn = document.getElementById('photoframeScopeClearVisibleBtn');
  const scopeSelectedCountEl = document.getElementById('photoframeScopeSelectedCount');
  const scopeErrorEl = document.getElementById('photoframeScopeError');

  let shouldRefreshOnClose = false;
  let scopeFrameId = '';
  let scopeFrameName = '';
  let scopeMode = 'all';
  let scopeFoldersSelected = new Set();
  let scopePhotosSelected = new Set();
  let scopeFolderOptions = [];
  let scopePhotoOptions = [];
  let scopePhotoFolderPath = '';
  let scopePhotoSelectMode = false;
  let scopePhotoDragSession = null;
  let scopePhotoDragSuppressClickUntil = 0;
  const SCOPE_SELECTED_FOLDER_KEY = '__selected__';
  let scopePhotoQueryText = '';
  let scopeSelectedBucketIds = new Set();

  const showCreateError = (text) => {
    if (!createErrorEl) return;
    const msg = String(text || '').trim();
    if (!msg) {
      createErrorEl.textContent = '';
      createErrorEl.classList.add('hidden');
      return;
    }
    createErrorEl.textContent = msg;
    createErrorEl.classList.remove('hidden');
  };

  const copyText = async (value) => {
    const txt = String(value || '').trim();
    if (!txt) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(txt);
      } else {
        const temp = document.createElement('input');
        temp.value = txt;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      showStatus(tr('photoframe_create_copy_ok'), 'ok');
    } catch (_) {
      showStatus(tr('photoframe_create_copy_failed'), 'err');
    }
  };

  const showTokenError = (text) => {
    if (!showTokenErrorEl) return;
    const msg = String(text || '').trim();
    if (!msg) {
      showTokenErrorEl.textContent = '';
      showTokenErrorEl.classList.add('hidden');
      return;
    }
    showTokenErrorEl.textContent = msg;
    showTokenErrorEl.classList.remove('hidden');
  };

  const closeShowTokenModal = () => {
    if (!showTokenModal) return;
    showTokenModal.classList.add('hidden');
  };

  const showScopeError = (text) => {
    if (!scopeErrorEl) return;
    const msg = String(text || '').trim();
    if (!msg) {
      scopeErrorEl.textContent = '';
      scopeErrorEl.classList.add('hidden');
      return;
    }
    scopeErrorEl.textContent = msg;
    scopeErrorEl.classList.remove('hidden');
  };

  const closeScopeModal = () => {
    if (!scopeModal) return;
    setScopePhotoSelectMode(false);
    scopeModal.classList.add('hidden');
  };

  const updateScopeModeVisibility = () => {
    const mode = String(scopeMode || (scopeModeSel && scopeModeSel.value) || 'all').trim().toLowerCase();
    if (scopeFoldersWrap) scopeFoldersWrap.classList.toggle('hidden', mode !== 'folders');
    if (scopePhotosWrap) scopePhotosWrap.classList.toggle('hidden', mode !== 'photos');
    const inPhotosMode = mode === 'photos';
    if (scopeSelectModeBtn) scopeSelectModeBtn.disabled = !inPhotosMode;
    if (scopeSelectVisibleBtn) scopeSelectVisibleBtn.disabled = !inPhotosMode;
    if (scopeClearVisibleBtn) scopeClearVisibleBtn.disabled = !inPhotosMode;
    if (mode !== 'photos') {
      setScopePhotoSelectMode(false);
    }
  };

  const updateScopeSelectedCount = () => {
    if (!scopeSelectedCountEl) return;
    const count = scopePhotosSelected ? scopePhotosSelected.size : 0;
    scopeSelectedCountEl.textContent = tr('photoframe_scope_selected_count').replace('{count}', String(count));
  };

  const stopScopePhotoDragSelection = () => {
    document.removeEventListener('pointermove', onScopePhotoDragPointerMove);
    document.removeEventListener('pointerup', onScopePhotoDragPointerUp);
    document.removeEventListener('pointercancel', onScopePhotoDragPointerUp);
    scopePhotoDragSession = null;
  };

  const setScopePhotoSelection = (photoId, shouldSelect, cardEl = null) => {
    const pid = Number(photoId || 0) || 0;
    if (!pid) return;
    if (shouldSelect) {
      scopePhotosSelected.add(pid);
      scopeSelectedBucketIds.add(pid);
    } else {
      scopePhotosSelected.delete(pid);
    }
    const card = cardEl || (scopePhotosList ? scopePhotosList.querySelector(`[data-photoframe-scope-photo-card="${pid}"]`) : null);
    if (card) card.classList.toggle('selected', !!shouldSelect);
    updateScopeSelectedCount();
  };

  const setScopePhotoSelectMode = (enabled) => {
    scopePhotoSelectMode = !!enabled;
    if (!scopePhotoSelectMode) stopScopePhotoDragSelection();
    if (scopePhotosWrap) scopePhotosWrap.classList.toggle('photoframe-scope-select-mode', scopePhotoSelectMode);
    if (scopeSelectModeBtn) {
      scopeSelectModeBtn.textContent = scopePhotoSelectMode ? tr('photoframe_scope_done_mode') : tr('photoframe_scope_select_mode');
      scopeSelectModeBtn.classList.toggle('primary', scopePhotoSelectMode);
    }
  };

  const setScopeVisibleSelection = (shouldSelect) => {
    if (!scopePhotosList) return;
    const nextState = !!shouldSelect;
    let touched = false;
    scopePhotosList.querySelectorAll('[data-photoframe-scope-photo-card]').forEach((card) => {
      const pid = Number(card.getAttribute('data-photoframe-scope-photo-card') || 0) || 0;
      if (!pid) return;
      const current = scopePhotosSelected.has(pid);
      if (current === nextState) return;
      touched = true;
      if (nextState) {
        scopePhotosSelected.add(pid);
        scopeSelectedBucketIds.add(pid);
      }
      else scopePhotosSelected.delete(pid);
      card.classList.toggle('selected', nextState);
    });
    if (touched) updateScopeSelectedCount();
  };

  const startScopePhotoDragSelection = (ev, card, forceSelect = null) => {
    if (!scopePhotoSelectMode) return;
    if (!ev || !card) return;
    try { ev.preventDefault(); } catch {}
    const pid = Number(card.getAttribute('data-photoframe-scope-photo-card') || 0) || 0;
    if (!pid) return;
    const actionSelect = (forceSelect === null) ? !scopePhotosSelected.has(pid) : !!forceSelect;
    stopScopePhotoDragSelection();
    scopePhotoDragSession = {
      pointerId: Number(ev.pointerId),
      actionSelect,
      touched: new Set(),
    };
    setScopePhotoSelection(pid, actionSelect, card);
    scopePhotoDragSession.touched.add(pid);
    document.addEventListener('pointermove', onScopePhotoDragPointerMove, { passive: false });
    document.addEventListener('pointerup', onScopePhotoDragPointerUp, { passive: true });
    document.addEventListener('pointercancel', onScopePhotoDragPointerUp, { passive: true });
  };

  function onScopePhotoDragPointerMove(ev) {
    const session = scopePhotoDragSession;
    if (!session) return;
    if (Number(ev.pointerId) !== Number(session.pointerId)) return;
    const node = document.elementFromPoint(Number(ev.clientX || 0), Number(ev.clientY || 0));
    const card = (node && node.closest) ? node.closest('[data-photoframe-scope-photo-card]') : null;
    if (!card) return;
    const pid = Number(card.getAttribute('data-photoframe-scope-photo-card') || 0) || 0;
    if (!pid || session.touched.has(pid)) return;
    session.touched.add(pid);
    setScopePhotoSelection(pid, !!session.actionSelect, card);
    try { ev.preventDefault(); } catch {}
  }

  function onScopePhotoDragPointerUp(ev) {
    const session = scopePhotoDragSession;
    if (!session) return;
    if (ev && ev.pointerId != null && Number(ev.pointerId) !== Number(session.pointerId)) return;
    scopePhotoDragSuppressClickUntil = Date.now() + 220;
    stopScopePhotoDragSelection();
  }

  const renderScopeFolderNav = () => {
    if (!scopeFolderNav) return;
    const folderOpts = Array.isArray(scopeFolderOptions) ? scopeFolderOptions : [];
    const opts = [SCOPE_SELECTED_FOLDER_KEY, ...folderOpts];
    scopeFolderNav.innerHTML = opts.map((path) => {
      const p = String(path || '').trim();
      const active = p === scopePhotoFolderPath ? ' active' : '';
      const isSelectedBucket = p === SCOPE_SELECTED_FOLDER_KEY;
      const label = isSelectedBucket ? tr('photoframe_scope_folder_selected') : (p.split('/').filter(Boolean).pop() || p);
      const labelSafe = escapeHtml(label);
      const pathSafe = escapeHtml(p);
      const sub = (!isSelectedBucket && p)
        ? `<div class="photoframe-scope-folder-line is-sub mini-label" title="${pathSafe}">
             <span class="photoframe-scope-folder-marquee-text">${pathSafe}</span>
           </div>`
        : '';
      return `<button type="button" class="photoframe-scope-folder-item${active}" data-photoframe-scope-folder-nav="${escapeHtml(p)}">
        <div class="photoframe-scope-folder-line is-title" title="${labelSafe}">
          <span class="photoframe-scope-folder-marquee-text">${labelSafe}</span>
        </div>
        ${sub}
      </button>`;
    }).join('');
    const setupScopeFolderMarquees = () => {
      scopeFolderNav.querySelectorAll('.photoframe-scope-folder-line').forEach((line) => {
        const textEl = line.querySelector('.photoframe-scope-folder-marquee-text');
        if (!textEl) return;
        line.classList.remove('is-overflow');
        line.style.removeProperty('--scroll-distance');
        line.style.removeProperty('--scroll-duration');
        const overflow = Math.ceil(textEl.scrollWidth - line.clientWidth);
        if (overflow <= 2) return;
        const distance = overflow + 20;
        const duration = Math.max(3, Math.min(18, distance / 42));
        line.style.setProperty('--scroll-distance', `${distance}px`);
        line.style.setProperty('--scroll-duration', `${duration.toFixed(2)}s`);
        line.classList.add('is-overflow');
      });
    };
    setupScopeFolderMarquees();
    requestAnimationFrame(setupScopeFolderMarquees);
    scopeFolderNav.querySelectorAll('[data-photoframe-scope-folder-nav]').forEach((el) => {
      el.addEventListener('click', async () => {
        const nextPath = String(el.getAttribute('data-photoframe-scope-folder-nav') || '').trim();
        if (nextPath === scopePhotoFolderPath) return;
        scopePhotoFolderPath = nextPath;
        renderScopeFolderNav();
        showScopeError('');
        try {
          await loadScopePhotos(String((scopePhotoSearchInput && scopePhotoSearchInput.value) || ''));
          renderScopePhotos();
        } catch (e) {
          showScopeError(String((e && e.message) || tr('photoframe_scope_load_failed')));
        }
      });
    });
  };

  const renderScopeFolders = () => {
    if (!scopeFoldersList) return;
    if (!Array.isArray(scopeFolderOptions) || !scopeFolderOptions.length) {
      scopeFoldersList.innerHTML = `<div class="mini-label">${escapeHtml(tr('photoframe_scope_empty_folders'))}</div>`;
      return;
    }
    scopeFoldersList.innerHTML = scopeFolderOptions.map((path, idx) => {
      const p = String(path || '').trim();
      if (!p) return '';
      const checked = scopeFoldersSelected.has(p) ? ' checked' : '';
      const id = `pfScopeFolder_${idx}`;
      return `<label style="display:flex;gap:8px;align-items:flex-start;padding:3px 0;">
        <input id="${id}" type="checkbox" data-photoframe-scope-folder="${escapeHtml(p)}"${checked}>
        <span style="word-break:break-all;">${escapeHtml(p)}</span>
      </label>`;
    }).join('');
    scopeFoldersList.querySelectorAll('input[data-photoframe-scope-folder]').forEach((el) => {
      el.addEventListener('change', () => {
        const p = String(el.getAttribute('data-photoframe-scope-folder') || '').trim();
        if (!p) return;
        if (el.checked) scopeFoldersSelected.add(p);
        else scopeFoldersSelected.delete(p);
      });
    });
  };

  const renderScopePhotos = () => {
    if (!scopePhotosList) return;
    const selectedOnly = String(scopePhotoFolderPath || '').trim() === SCOPE_SELECTED_FOLDER_KEY;
    const q = String(scopePhotoQueryText || '').trim().toLowerCase();
    let photoItems = Array.isArray(scopePhotoOptions)
      ? scopePhotoOptions.filter((it) => {
          const rel = String(it && it.rel_path ? it.rel_path : '').toLowerCase();
          const extRaw = String((it && (it.ext || rel)) || '').toLowerCase();
          const isVideo = !!(it && it.is_video) || ['.mp4', '.m4v', '.mov', '.avi', '.mkv', '.webm', '.3gp'].some((ext) => extRaw.endsWith(ext));
          return !isVideo;
        })
      : [];
    if (selectedOnly) {
      photoItems = photoItems.filter((it) => {
        const pid = Number(it && it.id ? it.id : 0) || 0;
        return !!pid && scopeSelectedBucketIds.has(pid);
      });
    }
    if (q) {
      photoItems = photoItems.filter((it) => {
        const pid = Number(it && it.id ? it.id : 0) || 0;
        const rel = String(it && it.rel_path ? it.rel_path : '').toLowerCase();
        const label = String(it && it.label ? it.label : '').toLowerCase();
        return String(pid).includes(q) || rel.includes(q) || label.includes(q);
      });
    }
    if (!photoItems.length) {
      scopePhotosList.innerHTML = `<div class="mini-label">${escapeHtml(tr('photoframe_scope_empty_photos'))}</div>`;
      updateScopeSelectedCount();
      return;
    }
    scopePhotosList.innerHTML = photoItems.map((it) => {
      const pid = Number(it && it.id ? it.id : 0) || 0;
      if (!pid) return '';
      const selected = scopePhotosSelected.has(pid);
      const rel = String(it && it.rel_path ? it.rel_path : '').trim();
      const label = String(it && it.label ? it.label : `Photo #${pid}`).trim();
      const thumb = String(it && it.thumb_url ? it.thumb_url : '').trim();
      const extRaw = String((it && (it.ext || rel || label)) || '').toLowerCase();
      const isGif = !!(it && it.is_gif) || extRaw.endsWith('.gif');
      const mediaBadge = isGif ? `<div class="gif-badge" aria-label="GIF" title="GIF">GIF</div>` : '';
      return `
        <article class="photoframe-scope-photo-card${selected ? ' selected' : ''}" data-photoframe-scope-photo-card="${pid}">
          <div class="photoframe-scope-photo-thumb">
            ${thumb ? `<img class="photoframe-scope-photo-img" loading="lazy" decoding="async" src="${escapeHtml(thumb)}" alt="" data-photoframe-scope-thumb="1">` : ''}
            <div class="photoframe-scope-photo-placeholder${thumb ? ' hidden' : ''}">${escapeHtml(tr('no_thumb'))}</div>
            ${mediaBadge}
            <span class="photoframe-scope-select-badge">&#10003;</span>
          </div>
          <div class="photoframe-scope-photo-body">
            <h4 class="photoframe-scope-photo-title">#${pid} - ${escapeHtml(label || `Photo #${pid}`)}</h4>
            <div class="photoframe-scope-photo-meta">
              <span>${escapeHtml(rel || '-')}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    scopePhotosList.querySelectorAll('img[data-photoframe-scope-thumb]').forEach((img) => {
      img.addEventListener('error', () => {
        img.classList.add('hidden');
        const wrap = img.closest('.photoframe-scope-photo-thumb');
        const ph = wrap ? wrap.querySelector('.photoframe-scope-photo-placeholder') : null;
        if (ph) ph.classList.remove('hidden');
      });
      img.addEventListener('load', () => {
        const wrap = img.closest('.photoframe-scope-photo-thumb');
        const ph = wrap ? wrap.querySelector('.photoframe-scope-photo-placeholder') : null;
        if (ph) ph.classList.add('hidden');
        img.classList.remove('hidden');
      });
    });

    scopePhotosList.querySelectorAll('[data-photoframe-scope-photo-card]').forEach((card) => {
      const pid = Number(card.getAttribute('data-photoframe-scope-photo-card') || 0) || 0;
      if (!pid) return;
      let lpTimer = null;
      let lpActivated = false;
      let lpStartX = 0;
      let lpStartY = 0;
      const lpThreshold = 520;
      const cancelLongPress = () => {
        if (lpTimer) {
          clearTimeout(lpTimer);
          lpTimer = null;
        }
      };

      card.addEventListener('pointerdown', (ev) => {
        if (ev.button != null && Number(ev.button) !== 0) return;
        if (scopePhotoSelectMode) {
          const pointerType = String((ev && ev.pointerType) || '').toLowerCase();
          const isTouchLike = pointerType === 'touch' || pointerType === 'pen' || !pointerType;
          if (!isTouchLike) startScopePhotoDragSelection(ev, card, null);
          return;
        }
        lpActivated = false;
        lpStartX = Number(ev.clientX || 0);
        lpStartY = Number(ev.clientY || 0);
        lpTimer = window.setTimeout(() => {
          lpActivated = true;
          setScopePhotoSelectMode(true);
          setScopePhotoSelection(pid, true, card);
          startScopePhotoDragSelection(ev, card, true);
        }, lpThreshold);
      });

      card.addEventListener('pointermove', (ev) => {
        if (!lpTimer) return;
        const dx = Number(ev.clientX || 0) - lpStartX;
        const dy = Number(ev.clientY || 0) - lpStartY;
        if (Math.hypot(dx, dy) > 10) cancelLongPress();
      });

      ['pointerup', 'pointercancel', 'pointerleave'].forEach((evtName) => {
        card.addEventListener(evtName, cancelLongPress);
      });

      card.addEventListener('click', (ev) => {
        if (Date.now() < scopePhotoDragSuppressClickUntil) {
          ev.preventDefault();
          ev.stopPropagation();
          return;
        }
        if (lpActivated) {
          lpActivated = false;
          ev.preventDefault();
          ev.stopPropagation();
          return;
        }
        if (!scopePhotoSelectMode) return;
        setScopePhotoSelection(pid, !scopePhotosSelected.has(pid), card);
        ev.preventDefault();
        ev.stopPropagation();
      });
    });
    updateScopeSelectedCount();
  };

  const loadScopeFolders = async () => {
    if (Array.isArray(scopeFolderOptions) && scopeFolderOptions.length) return;
    const res = await fetch('/api/photoframes/available-folders');
    let data = null;
    try {
      const ct = String(res.headers.get('content-type') || '');
      data = ct.includes('application/json') ? await res.json() : null;
    } catch (_) {
      data = null;
    }
    if (!res.ok || !data || !data.ok) {
      throw new Error((data && data.error) ? String(data.error) : tr('photoframe_scope_load_failed'));
    }
    scopeFolderOptions = Array.isArray(data.items) ? data.items.map((v) => String(v || '').trim()).filter(Boolean) : [];
  };

  const loadScopePhotos = async (queryText = '') => {
    scopePhotoQueryText = String(queryText || '').trim();
    const qs = new URLSearchParams();
    qs.set('limit', '220');
    const selectedOnly = String(scopePhotoFolderPath || '').trim() === SCOPE_SELECTED_FOLDER_KEY;
    if (selectedOnly) {
      const ids = Array.from(scopeSelectedBucketIds || [])
        .map((v) => Number(v))
        .filter((v) => Number.isFinite(v) && v > 0)
        .slice(0, 900);
      if (!ids.length) {
        scopePhotoOptions = [];
        return;
      }
      qs.set('ids', ids.join(','));
    } else {
      if (scopePhotoQueryText) qs.set('q', scopePhotoQueryText);
      if (String(scopePhotoFolderPath || '').trim()) qs.set('folder', String(scopePhotoFolderPath || '').trim());
    }
    const res = await fetch(`/api/photoframes/available-photos?${qs.toString()}`);
    let data = null;
    try {
      const ct = String(res.headers.get('content-type') || '');
      data = ct.includes('application/json') ? await res.json() : null;
    } catch (_) {
      data = null;
    }
    if (!res.ok || !data || !data.ok) {
      throw new Error((data && data.error) ? String(data.error) : tr('photoframe_scope_load_failed'));
    }
    const rawItems = Array.isArray(data.items) ? data.items : [];
    scopePhotoOptions = rawItems.filter((it) => {
      const rel = String(it && it.rel_path ? it.rel_path : '').toLowerCase();
      const extRaw = String((it && (it.ext || rel)) || '').toLowerCase();
      const isVideo = !!(it && it.is_video) || ['.mp4', '.m4v', '.mov', '.avi', '.mkv', '.webm', '.3gp'].some((ext) => extRaw.endsWith(ext));
      return !isVideo;
    });
  };

  const openScopeModal = async (frameId, frameName) => {
    if (!scopeModal) return;
    scopeFrameId = String(frameId || '').trim();
    scopeFrameName = String(frameName || '').trim() || 'Photoframe';
    if (!scopeFrameId) return;
    scopeMode = 'all';
    scopeFoldersSelected = new Set();
    scopePhotosSelected = new Set();
    scopeFolderOptions = [];
    scopePhotoOptions = [];
    scopePhotoFolderPath = SCOPE_SELECTED_FOLDER_KEY;
    scopePhotoQueryText = '';
    scopeSelectedBucketIds = new Set();
    scopePhotoDragSuppressClickUntil = 0;
    setScopePhotoSelectMode(false);
    showScopeError('');
    if (scopePhotoSearchInput) scopePhotoSearchInput.value = '';
    if (scopeTargetEl) scopeTargetEl.textContent = tr('photoframe_scope_target').replace('{name}', scopeFrameName);
    if (scopeModeSel) scopeModeSel.value = 'all';
    renderScopeFolderNav();
    renderScopePhotos();
    updateScopeSelectedCount();
    updateScopeModeVisibility();
    scopeModal.classList.remove('hidden');

    try {
      const res = await fetch(`/api/photoframes/${encodeURIComponent(scopeFrameId)}/scope`);
      let data = null;
      try {
        const ct = String(res.headers.get('content-type') || '');
        data = ct.includes('application/json') ? await res.json() : null;
      } catch (_) {
        data = null;
      }
      if (!res.ok || !data || !data.ok) {
        throw new Error((data && data.error) ? String(data.error) : tr('photoframe_scope_load_failed'));
      }
      scopeMode = String(data.scope_mode || 'all').trim().toLowerCase();
      if (!['all', 'folders', 'photos'].includes(scopeMode)) scopeMode = 'all';
      const folders = Array.isArray(data.allowed_folders) ? data.allowed_folders : [];
      const photoIds = Array.isArray(data.allowed_photo_ids) ? data.allowed_photo_ids : [];
      scopeFoldersSelected = new Set(folders.map((v) => String(v || '').trim()).filter(Boolean));
      scopePhotosSelected = new Set(photoIds.map((v) => Number(v || 0)).filter((v) => Number.isFinite(v) && v > 0));
      scopeSelectedBucketIds = new Set(scopePhotosSelected);
      if (scopeModeSel) scopeModeSel.value = scopeMode;
      updateScopeSelectedCount();
      updateScopeModeVisibility();
      await loadScopeFolders();
      renderScopeFolderNav();
      if (scopeMode === 'folders') {
        renderScopeFolders();
      } else if (scopeMode === 'photos') {
        await loadScopePhotos('');
        renderScopePhotos();
      }
    } catch (e) {
      showScopeError(String((e && e.message) || tr('photoframe_scope_load_failed')));
    }
  };

  const openShowTokenModal = async (frameId, frameName) => {
    if (!showTokenModal) return;
    const id = String(frameId || '').trim();
    if (!id) return;
    const name = String(frameName || '').trim() || 'Photoframe';
    if (showTokenTitle) {
      showTokenTitle.textContent = tr('photoframe_show_token_for').replace('{name}', name);
    }
    if (showTokenInput) showTokenInput.value = tr('photoframe_show_token_loading');
    if (showTokenCopyBtn) showTokenCopyBtn.disabled = true;
    showTokenError('');
    showTokenModal.classList.remove('hidden');

    try {
      const res = await fetch(`/api/photoframes/${encodeURIComponent(id)}/token`);
      let data = null;
      try {
        const ct = String(res.headers.get('content-type') || '');
        data = ct.includes('application/json') ? await res.json() : null;
      } catch (_) {
        data = null;
      }
      if (!res.ok || !data || !data.ok) {
        const message = (data && data.error) ? String(data.error) : tr('photoframe_show_token_failed');
        throw new Error(message);
      }
      const tokenValue = String(data.token || '').trim();
      if (!tokenValue) throw new Error(tr('photoframe_show_token_unavailable'));
      if (showTokenInput) showTokenInput.value = tokenValue;
      if (showTokenCopyBtn) showTokenCopyBtn.disabled = false;
    } catch (e) {
      if (showTokenInput) showTokenInput.value = '';
      showTokenError(String((e && e.message) || tr('photoframe_show_token_failed')));
    }
  };

  const openCreateModal = () => {
    if (!createModal) return;
    shouldRefreshOnClose = false;
    showCreateError('');
    if (resultWrap) resultWrap.classList.add('hidden');
    if (tokenInput) tokenInput.value = '';
    createModal.classList.remove('hidden');
    if (createSubmitBtn) {
      setTimeout(() => {
        try { createSubmitBtn.focus(); } catch {}
      }, 0);
    }
  };

  const closeCreateModal = async () => {
    if (!createModal) return;
    createModal.classList.add('hidden');
    if (shouldRefreshOnClose) await loadPhotoframeStatus();
  };

  if (createBtn) {
    createBtn.addEventListener('click', openCreateModal);
  }
  if (uploadAllBtn) {
    uploadAllBtn.addEventListener('click', async () => {
      const totalCount = Array.isArray(state.photoframeItems) ? state.photoframeItems.length : 0;
      if (totalCount <= 0) return;

      const file = await pickPhotoframeUpdateZip();
      if (!file) return;
      const question = tr('photoframe_update_upload_all_confirm')
        .replace('{count}', String(totalCount))
        .replace('{file}', String(file.name || 'update.zip'));
      if (!window.confirm(question)) return;

      uploadAllBtn.disabled = true;
      uploadAllBtn.classList.add('loading');
      try {
        const formData = new FormData();
        formData.append('package_zip', file, String(file.name || 'update.zip'));
        const res = await fetch('/api/photoframes/update-all', {
          method: 'POST',
          body: formData,
        });
        let data = null;
        try {
          const ct = String(res.headers.get('content-type') || '');
          data = ct.includes('application/json') ? await res.json() : null;
        } catch (_) {
          data = null;
        }
        if (!res.ok || !data || !data.ok) {
          const message = (data && data.error) ? String(data.error) : tr('photoframe_update_upload_all_failed');
          throw new Error(message);
        }
        const queuedCount = Number(data && data.queued_count);
        const safeCount = Number.isFinite(queuedCount) && queuedCount >= 0 ? queuedCount : totalCount;
        showStatus(
          tr('photoframe_update_upload_all_queued').replace('{count}', String(safeCount)),
          'ok'
        );
        await loadPhotoframeStatus();
      } catch (e) {
        showStatus(String((e && e.message) || tr('photoframe_update_upload_all_failed')), 'err');
      } finally {
        uploadAllBtn.disabled = false;
        uploadAllBtn.classList.remove('loading');
      }
    });
  }
  if (createCloseBtn) createCloseBtn.addEventListener('click', closeCreateModal);
  if (createCancelBtn) createCancelBtn.addEventListener('click', closeCreateModal);
  if (createModal) {
    createModal.addEventListener('click', (e) => {
      if (e.target === createModal) closeCreateModal();
    });
    createModal.addEventListener('keydown', async (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        await closeCreateModal();
      }
    });
  }
  if (copyTokenBtn) copyTokenBtn.addEventListener('click', async () => copyText(tokenInput ? tokenInput.value : ''));
  if (showTokenCloseBtn) showTokenCloseBtn.addEventListener('click', closeShowTokenModal);
  if (showTokenModal) {
    showTokenModal.addEventListener('click', (e) => {
      if (e.target === showTokenModal) closeShowTokenModal();
    });
    showTokenModal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeShowTokenModal();
      }
    });
  }
  if (showTokenCopyBtn) showTokenCopyBtn.addEventListener('click', async () => copyText(showTokenInput ? showTokenInput.value : ''));
  if (scopeCloseBtn) scopeCloseBtn.addEventListener('click', closeScopeModal);
  if (scopeCancelBtn) scopeCancelBtn.addEventListener('click', closeScopeModal);
  if (scopeModal) {
    scopeModal.addEventListener('click', (e) => {
      if (e.target === scopeModal) closeScopeModal();
    });
    scopeModal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeScopeModal();
      }
    });
  }
  if (scopeModeSel) {
    scopeModeSel.addEventListener('change', async () => {
      scopeMode = String(scopeModeSel.value || 'all').trim().toLowerCase();
      updateScopeModeVisibility();
      showScopeError('');
      try {
        if (scopeMode === 'folders') {
          await loadScopeFolders();
          renderScopeFolders();
        } else if (scopeMode === 'photos') {
          await loadScopeFolders();
          renderScopeFolderNav();
          await loadScopePhotos(String((scopePhotoSearchInput && scopePhotoSearchInput.value) || ''));
          renderScopePhotos();
        }
      } catch (e) {
        showScopeError(String((e && e.message) || tr('photoframe_scope_load_failed')));
      }
    });
  }
  if (scopeSelectModeBtn) {
    scopeSelectModeBtn.addEventListener('click', () => {
      if (String(scopeMode || '').trim().toLowerCase() !== 'photos') return;
      setScopePhotoSelectMode(!scopePhotoSelectMode);
    });
  }
  if (scopeSelectVisibleBtn) {
    scopeSelectVisibleBtn.addEventListener('click', () => {
      if (String(scopeMode || '').trim().toLowerCase() !== 'photos') return;
      setScopeVisibleSelection(true);
    });
  }
  if (scopeClearVisibleBtn) {
    scopeClearVisibleBtn.addEventListener('click', () => {
      if (String(scopeMode || '').trim().toLowerCase() !== 'photos') return;
      setScopeVisibleSelection(false);
    });
  }
  if (scopePhotoSearchBtn) {
    scopePhotoSearchBtn.addEventListener('click', async () => {
      showScopeError('');
      try {
        await loadScopePhotos(String((scopePhotoSearchInput && scopePhotoSearchInput.value) || ''));
        renderScopePhotos();
      } catch (e) {
        showScopeError(String((e && e.message) || tr('photoframe_scope_load_failed')));
      }
    });
  }
  if (scopePhotoSearchInput) {
    scopePhotoSearchInput.addEventListener('keydown', async (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      showScopeError('');
      try {
        await loadScopePhotos(String(scopePhotoSearchInput.value || ''));
        renderScopePhotos();
      } catch (err) {
        showScopeError(String((err && err.message) || tr('photoframe_scope_load_failed')));
      }
    });
  }
  if (scopeSaveBtn) {
    scopeSaveBtn.addEventListener('click', async () => {
      if (!scopeFrameId) return;
      scopeSaveBtn.disabled = true;
      scopeSaveBtn.classList.add('loading');
      showScopeError('');
      try {
        const payload = {
          scope_mode: String(scopeModeSel && scopeModeSel.value ? scopeModeSel.value : scopeMode || 'all').trim().toLowerCase(),
          allowed_folders: Array.from(scopeFoldersSelected),
          allowed_photo_ids: Array.from(scopePhotosSelected).map((v) => Number(v)).filter((v) => Number.isFinite(v) && v > 0),
        };
        const res = await fetch(`/api/photoframes/${encodeURIComponent(scopeFrameId)}/scope`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        let data = null;
        try {
          const ct = String(res.headers.get('content-type') || '');
          data = ct.includes('application/json') ? await res.json() : null;
        } catch (_) {
          data = null;
        }
        if (!res.ok || !data || !data.ok) {
          throw new Error((data && data.error) ? String(data.error) : tr('photoframe_scope_save_failed'));
        }
        showStatus(tr('photoframe_scope_saved'), 'ok');
        closeScopeModal();
        await loadPhotoframeStatus();
      } catch (e) {
        showScopeError(String((e && e.message) || tr('photoframe_scope_save_failed')));
      } finally {
        scopeSaveBtn.disabled = false;
        scopeSaveBtn.classList.remove('loading');
      }
    });
  }

  const pickPhotoframeUpdateZip = () => new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.zip,application/zip,application/x-zip-compressed';
    input.style.position = 'fixed';
    input.style.left = '-10000px';
    input.style.top = '-10000px';
    const cleanup = () => {
      try {
        input.remove();
      } catch (_) {}
    };
    input.addEventListener('change', () => {
      const file = (input.files && input.files.length) ? input.files[0] : null;
      cleanup();
      resolve(file || null);
    }, { once: true });
    input.addEventListener('cancel', () => {
      cleanup();
      resolve(null);
    }, { once: true });
    document.body.appendChild(input);
    input.click();
  });

  document.querySelectorAll('[data-photoframe-action="scope"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const frameId = String(btn.getAttribute('data-frame-id') || '').trim();
      const frameName = String(btn.getAttribute('data-frame-name') || '').trim();
      await openScopeModal(frameId, frameName);
    });
  });
  document.querySelectorAll('[data-photoframe-action="open-settings"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const frameId = String(btn.getAttribute('data-frame-id') || '').trim();
      const settingsUrl = String(btn.getAttribute('data-settings-url') || '').trim();
      if (!settingsUrl || !frameId) {
        showStatus(tr('photoframe_open_settings_failed'), 'err');
        return;
      }

      const preOpened = window.open('', '_blank');
      if (!preOpened) {
        showStatus(tr('photoframe_open_settings_popup_blocked'), 'err');
        return;
      }

      try {
        const doc = preOpened.document;
        if (doc) {
          doc.title = tr('photoframe_open_settings_btn');
          doc.body.innerHTML = `<div style="font-family:Arial,Helvetica,sans-serif;padding:24px;color:#e6edf3;background:#0d1117;min-height:100vh;">${escapeHtml(tr('photoframe_open_settings_waiting'))}</div>`;
        }
      } catch (_) {}

      btn.disabled = true;
      btn.classList.add('loading');
      try {
        showStatus(tr('photoframe_open_settings_waiting'), 'ok');
        const prepareUrl = `/api/photoframes/${encodeURIComponent(frameId)}/settings-ready`;
        const res = await fetch(prepareUrl, { method: 'POST' });
        let data = null;
        try {
          const ct = String(res.headers.get('content-type') || '');
          data = ct.includes('application/json') ? await res.json() : null;
        } catch (_) {
          data = null;
        }
        const fallbackUrl = String((data && data.settings_url) || '').trim();
        if (!res.ok || !data || !data.ok) {
          if (fallbackUrl) {
            preOpened.location.href = fallbackUrl;
            const msg = (data && data.error) ? String(data.error) : tr('photoframe_open_settings_ready');
            showStatus(msg, 'ok');
            return;
          }
          const msg = (data && data.error) ? String(data.error) : tr('photoframe_open_settings_failed');
          throw new Error(msg);
        }

        const targetUrl = fallbackUrl || settingsUrl;
        preOpened.location.href = targetUrl;
        showStatus(tr('photoframe_open_settings_ready'), 'ok');
      } catch (e) {
        try {
          const doc = preOpened.document;
          if (doc) {
            doc.title = tr('photoframe_open_settings_failed');
            doc.body.innerHTML = `<div style="font-family:Arial,Helvetica,sans-serif;padding:24px;color:#f8d7da;background:#2a0f12;min-height:100vh;">${escapeHtml(String((e && e.message) || tr('photoframe_open_settings_failed')))}</div>`;
          }
        } catch (_) {}
        showStatus(String((e && e.message) || tr('photoframe_open_settings_failed')), 'err');
      } finally {
        btn.disabled = false;
        btn.classList.remove('loading');
      }
    });
  });
  document.querySelectorAll('[data-photoframe-action="show-token"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const frameId = String(btn.getAttribute('data-frame-id') || '').trim();
      const frameName = String(btn.getAttribute('data-frame-name') || '').trim();
      await openShowTokenModal(frameId, frameName);
    });
  });
  document.querySelectorAll('[data-photoframe-action="toggle-preview"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const frameId = String(btn.getAttribute('data-frame-id') || '').trim();
      if (!frameId) return;
      const map = (state.photoframePreviewHiddenById && typeof state.photoframePreviewHiddenById === 'object')
        ? { ...state.photoframePreviewHiddenById }
        : {};
      const currentlyHidden = !!map[frameId];
      if (currentlyHidden) delete map[frameId];
      else map[frameId] = true;
      state.photoframePreviewHiddenById = map;
      _savePhotoframePreviewUiState();
      if (state.view === 'photoframe') renderGrid();
    });
  });
  document.querySelectorAll('[data-photoframe-action="trigger-update-upload"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const frameId = String(btn.getAttribute('data-frame-id') || '').trim();
      const frameName = String(btn.getAttribute('data-frame-name') || 'Photoframe').trim();
      if (!frameId) return;

      const file = await pickPhotoframeUpdateZip();
      if (!file) return;
      const question = tr('photoframe_update_upload_confirm')
        .replace('{name}', frameName || 'Photoframe')
        .replace('{file}', String(file.name || 'update.zip'));
      if (!window.confirm(question)) return;

      btn.disabled = true;
      btn.classList.add('loading');
      try {
        const formData = new FormData();
        formData.append('package_zip', file, String(file.name || 'update.zip'));
        const res = await fetch(`/api/photoframes/${encodeURIComponent(frameId)}/update`, {
          method: 'POST',
          body: formData,
        });
        let data = null;
        try {
          const ct = String(res.headers.get('content-type') || '');
          data = ct.includes('application/json') ? await res.json() : null;
        } catch (_) {
          data = null;
        }
        if (!res.ok || !data || !data.ok) {
          const message = (data && data.error) ? String(data.error) : tr('photoframe_update_upload_failed');
          throw new Error(message);
        }
        showStatus(tr('photoframe_update_upload_queued'), 'ok');
        await loadPhotoframeStatus();
      } catch (e) {
        showStatus(String((e && e.message) || tr('photoframe_update_upload_failed')), 'err');
      } finally {
        btn.disabled = false;
        btn.classList.remove('loading');
      }
    });
  });
  document.querySelectorAll('[data-photoframe-action="restart-kiosk"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const frameId = String(btn.getAttribute('data-frame-id') || '').trim();
      const frameName = String(btn.getAttribute('data-frame-name') || 'Photoframe').trim();
      if (!frameId) return;

      const question = tr('photoframe_restart_kiosk_confirm')
        .replace('{name}', frameName || 'Photoframe');
      if (!window.confirm(question)) return;

      btn.disabled = true;
      btn.classList.add('loading');
      try {
        const res = await fetch(`/api/photoframes/${encodeURIComponent(frameId)}/restart`, {
          method: 'POST',
        });
        let data = null;
        try {
          const ct = String(res.headers.get('content-type') || '');
          data = ct.includes('application/json') ? await res.json() : null;
        } catch (_) {
          data = null;
        }
        if (!res.ok || !data || !data.ok) {
          const message = (data && data.error) ? String(data.error) : tr('photoframe_restart_kiosk_failed');
          throw new Error(message);
        }
        showStatus(tr('photoframe_restart_kiosk_queued'), 'ok');
        await loadPhotoframeStatus();
      } catch (e) {
        showStatus(String((e && e.message) || tr('photoframe_restart_kiosk_failed')), 'err');
      } finally {
        btn.disabled = false;
        btn.classList.remove('loading');
      }
    });
  });
  document.querySelectorAll('[data-photoframe-action="reset-device"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const frameId = String(btn.getAttribute('data-frame-id') || '').trim();
      const frameName = String(btn.getAttribute('data-frame-name') || 'Photoframe').trim();
      if (!frameId) return;

      const question = tr('photoframe_reset_device_confirm')
        .replace('{name}', frameName || 'Photoframe');
      if (!window.confirm(question)) return;

      btn.disabled = true;
      btn.classList.add('loading');
      try {
        const res = await fetch(`/api/photoframes/${encodeURIComponent(frameId)}/reset`, {
          method: 'POST',
        });
        let data = null;
        try {
          const ct = String(res.headers.get('content-type') || '');
          data = ct.includes('application/json') ? await res.json() : null;
        } catch (_) {
          data = null;
        }
        if (!res.ok || !data || !data.ok) {
          const message = (data && data.error) ? String(data.error) : tr('photoframe_reset_device_failed');
          throw new Error(message);
        }
        showStatus(tr('photoframe_reset_device_queued'), 'ok');
        await loadPhotoframeStatus();
      } catch (e) {
        showStatus(String((e && e.message) || tr('photoframe_reset_device_failed')), 'err');
      } finally {
        btn.disabled = false;
        btn.classList.remove('loading');
      }
    });
  });
  document.querySelectorAll('[data-photoframe-action="cancel-update"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const frameId = String(btn.getAttribute('data-frame-id') || '').trim();
      const frameName = String(btn.getAttribute('data-frame-name') || 'Photoframe').trim();
      if (!frameId) return;

      const question = tr('photoframe_update_cancel_confirm')
        .replace('{name}', frameName || 'Photoframe');
      if (!window.confirm(question)) return;

      btn.disabled = true;
      btn.classList.add('loading');
      try {
        const res = await fetch(`/api/photoframes/${encodeURIComponent(frameId)}/update/cancel`, {
          method: 'POST',
        });
        let data = null;
        try {
          const ct = String(res.headers.get('content-type') || '');
          data = ct.includes('application/json') ? await res.json() : null;
        } catch (_) {
          data = null;
        }
        if (!res.ok || !data || !data.ok) {
          const message = (data && data.error) ? String(data.error) : tr('photoframe_update_cancel_failed');
          throw new Error(message);
        }
        showStatus(tr('photoframe_update_cancel_done'), 'ok');
        await loadPhotoframeStatus();
      } catch (e) {
        showStatus(String((e && e.message) || tr('photoframe_update_cancel_failed')), 'err');
      } finally {
        btn.disabled = false;
        btn.classList.remove('loading');
      }
    });
  });
  document.querySelectorAll('[data-photoframe-action="delete-token"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const frameId = String(btn.getAttribute('data-frame-id') || '').trim();
      const frameName = String(btn.getAttribute('data-frame-name') || 'Photoframe').trim();
      if (!frameId) return;
      const question = tr('photoframe_delete_confirm').replace('{name}', frameName || 'Photoframe');
      if (!window.confirm(question)) return;

      btn.disabled = true;
      try {
        const res = await fetch(`/api/photoframes/${encodeURIComponent(frameId)}`, { method: 'DELETE' });
        let data = null;
        try {
          const ct = String(res.headers.get('content-type') || '');
          data = ct.includes('application/json') ? await res.json() : null;
        } catch (_) {
          data = null;
        }
        if (!res.ok || !data || !data.ok) {
          const message = (data && data.error) ? String(data.error) : tr('photoframe_delete_failed');
          throw new Error(message);
        }
        showStatus(tr('photoframe_delete_done'), 'ok');
        await loadPhotoframeStatus();
      } catch (e) {
        showStatus(String((e && e.message) || tr('photoframe_delete_failed')), 'err');
      } finally {
        btn.disabled = false;
      }
    });
  });

  if (createSubmitBtn) {
    createSubmitBtn.addEventListener('click', async () => {
      showCreateError('');
      createSubmitBtn.disabled = true;
      createSubmitBtn.classList.add('loading');
      createSubmitBtn.textContent = tr('photoframe_create_submit_loading');
      try {
        const res = await fetch('/api/photoframes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({}),
        });
        let data = null;
        try {
          const ct = String(res.headers.get('content-type') || '');
          data = ct.includes('application/json') ? await res.json() : null;
        } catch (_) {
          data = null;
        }
        if (!res.ok || !data || !data.ok) {
          const message = (data && data.error) ? String(data.error) : tr('photoframe_create_failed');
          showCreateError(message);
          return;
        }

        const tokenValue = String(data.token || '').trim();
        if (tokenInput) tokenInput.value = tokenValue;
        if (resultWrap) resultWrap.classList.remove('hidden');
        shouldRefreshOnClose = true;
        showStatus(tr('photoframe_create_saved_ok'), 'ok');
      } catch (e) {
        const msg = String((e && e.message) || '').trim() || tr('photoframe_create_failed');
        showCreateError(msg);
      } finally {
        createSubmitBtn.disabled = false;
        createSubmitBtn.classList.remove('loading');
        createSubmitBtn.textContent = tr('photoframe_create_submit');
      }
    });
  }
}

function renderEmpty(message) {
  els.empty.innerHTML = `<div>${message}</div>`;
  els.empty.classList.remove("hidden");
}

function hideEmpty() {
  els.empty.classList.add("hidden");
}

function setDetail(item) {
  if (!item) {
    els.detailEmpty.classList.remove("hidden");
    els.detailContent.classList.add("hidden");
    if (els.detailRethumbBtn) els.detailRethumbBtn.classList.add('hidden');
    return;
  }

  els.detailEmpty.classList.add("hidden");
  els.detailContent.classList.remove("hidden");

  if (item.thumb_url) {
    els.detailThumb.src = photoThumbnailUrl(item);
    els.detailThumb.style.display = "block";
  } else {
    els.detailThumb.removeAttribute("src");
    els.detailThumb.style.display = "none";
  }
  if (els.detailRethumbBtn) {
    els.detailRethumbBtn.classList.toggle('hidden', !!item.thumb_url);
    els.detailRethumbBtn.disabled = false;
    els.detailRethumbBtn.title = tr('detail_rethumb_title');
    els.detailRethumbBtn.setAttribute('aria-label', tr('detail_rethumb_title'));
  }

  els.detailName.textContent = item.filename || "-";
  els.detailPath.textContent = item.rel_path || "-";
  const capturedDisplay = item.captured_at || item.modified_fs || item.created_fs;
  const capturedParts = fmtDateParts(capturedDisplay);
  els.detailDate.textContent = capturedParts.date;
  if (els.detailTime) els.detailTime.textContent = capturedParts.time;
  // Prefill date editor
  try {
    const iso = (item.captured_at || item.modified_fs || item.created_fs || '').toString();
    if (els.dateInput && iso) {
      const d = new Date(iso);
      const y = d.getFullYear();
      const m = String(d.getMonth()+1).padStart(2,'0');
      const da = String(d.getDate()).padStart(2,'0');
      const hh = String(d.getHours()).padStart(2,'0');
      const mm = String(d.getMinutes()).padStart(2,'0');
      els.dateInput.value = `${y}-${m}-${da}T${hh}:${mm}`;
    }
  } catch {}
  els.detailSize.textContent = fmtBytes(item.file_size);
  els.detailDims.textContent = fmtDims(item.width, item.height);
  els.detailDevice.textContent = (item.device_label || [item.camera_make, item.camera_model].filter(Boolean).join(" ") ) || "-";
  els.detailLens.textContent = (item.lens_label || item.lens_model) || "-";
  try {
    const uploadedBy = String(item && item.uploaded_by ? item.uploaded_by : '').trim();
    if (els.detailUploader) els.detailUploader.textContent = uploadedBy || '-';
    if (els.uploaderInput) els.uploaderInput.value = uploadedBy;
  } catch {}
  if (item.gps_lat != null && item.gps_lon != null) {
    els.detailGps.textContent = `${Number(item.gps_lat).toFixed(5)}, ${Number(item.gps_lon).toFixed(5)}`;
  } else {
    els.detailGps.textContent = item.gps_name || "-";
  }
  const aiCaptionText = _formatAiCaptionText(item);
  const aiTagsText = _formatAiTagsText(item);
  if (els.detailAiCaption) {
    els.detailAiCaption.textContent = aiCaptionText;
    els.detailAiCaption.title = aiCaptionText === "-" ? "" : aiCaptionText;
  }
  els.detailAiTags.textContent = aiTagsText;
  els.detailAiTags.title = aiTagsText === "-" ? "" : aiTagsText;
  const conversion = _getItemConversionInfo(item);
  if (els.detailConvertedRow) els.detailConvertedRow.classList.toggle('hidden', !conversion.converted);
  if (els.detailConverted) els.detailConverted.textContent = conversion.converted ? conversion.label : '-';
  const geo = (item.metadata_json && item.metadata_json.geo) ? item.metadata_json.geo : {};
  els.detailCountry.textContent = geo.country || "-";
  els.detailCity.textContent = geo.city || "-";
  renderWeatherInfo(item);
  els.rawMeta.textContent = JSON.stringify(item.metadata_json || {}, null, 2);
  els.favoriteBtn.textContent = item.favorite ? "★" : "☆";

  // Click on thumbnail in detail opens viewer
  els.detailThumb.onclick = () => {
    const idx = state.items.findIndex(i => i.id === item.id);
    if (idx >= 0) {
      state.viewerItems = null;
      openViewer(idx);
    }
  };
}

function getSizeLabel(w, h) {
  if (!w || !h) return "";
  const area = w * h;
  if (area >= 2500 * 2500) return "XL";
  if (area >= 1200 * 1200) return "M";
  if (area >= 600 * 600) return "SM";
  return "XS";
}

function photoThumbnailUrl(item) {
  const url = String(item?.thumb_url || '');
  if (!item?.private || state.view !== 'mapper' || !state.mapperPath || !url.startsWith('/api/thumbs/')) return url;
  return url + (url.includes('?') ? '&' : '?') + 'folder=' + encodeURIComponent(state.mapperPath);
}

function cardHTML(item) {
  const extRaw = String((item && (item.ext || item.filename || item.rel_path)) || '').toLowerCase();
  const isGif = extRaw.endsWith('.gif');
  const selectBadge = `<span class="photo-select-badge">✓</span>`;
  const thumb = item.thumb_url
    ? `<div class="card-thumb"><img loading="lazy" decoding="async" src="${photoThumbnailUrl(item)}" alt="">${selectBadge}</div>`
    : `<div class="card-thumb placeholder">${item.is_video ? '🎬 Video' : (isGif ? 'GIF' : escapeHtml(tr('no_thumb')))}${selectBadge}</div>`;
  const videoOverlay = item.is_video
    ? `<div class="video-badge" aria-label="Video" title="Video"><span class="video-badge-icon" aria-hidden="true"></span></div>`
    : "";
  const gifOverlay = (!item.is_video && isGif)
    ? `<div class="gif-badge" aria-label="GIF" title="GIF">GIF</div>`
    : "";
  const uploadedByRaw = String(item && item.uploaded_by ? item.uploaded_by : '').trim();
  const uploadedBy = uploadedByRaw ? escapeHtml(uploadedByRaw) : '';
  const uploaderTag = uploadedBy
    ? `<div class="uploader-badge" title="Uploadet af ${uploadedBy}">👤 ${uploadedBy}</div>`
    : "";

  // Gridkort uden extra tekst/metadata – kun selve billedet
  return `${thumb}${videoOverlay}${gifOverlay}${uploaderTag}`;
}

// Render a large People list in small chunks to avoid UI jank/crashes
function personCardBodyHtml(p) {
  const maybeName = String(p.maybe_person_name || '').trim();
  const hasMaybeName = !!maybeName;
  const maybeScoreVal = Number(p.maybe_score);
  const maybeScorePct = Number.isFinite(maybeScoreVal) ? Math.round(maybeScoreVal * 100) : null;
  const titleText = hasMaybeName
    ? tr('person_maybe_name').replace('{name}', maybeName)
    : String(p.name || tr('person_unknown'));
  const maybePill = hasMaybeName
    ? `<span class="pill person-maybe-pill">${escapeHtml(maybeScorePct === null ? '~' : `~${maybeScorePct}%`)}</span>`
    : '';
  return `
    <h4 class="card-title ${hasMaybeName ? 'person-maybe-title' : ''}">${escapeHtml(titleText)}</h4>
    <div class="card-meta"><span>${p.count||0} ${escapeHtml(tr('person_count_suffix'))}</span></div>
    <div class="pills">${maybePill}${p.hidden ? `<span class="pill">${escapeHtml(tr('person_hidden_badge'))}</span>` : ''}</div>
    <div class="actions" style="margin-top:6px;display:flex;gap:6px;">
      ${hasMaybeName && p.id !== 'unknown' ? `<button class="btn tiny primary" data-act="accept-maybe">${escapeHtml(tr('person_btn_accept_maybe'))}</button>` : ''}
      <button class="btn tiny" data-act="rename">${escapeHtml(tr(personHasName(p) ? 'person_btn_edit_name' : 'person_btn_rename'))}</button>
      ${p.id==='unknown' ? '' : `<button class="btn tiny ${p.hidden?'':'danger'}" data-act="${p.hidden?'unhide':'hide'}">${escapeHtml(p.hidden ? tr('person_btn_unhide') : tr('person_btn_hide'))}</button>`}
    </div>
  `;
}

function wirePersonCardBodyEvents(card, p) {
  const maybeName = String(p.maybe_person_name || '').trim();
  const hasMaybeName = !!maybeName;
  const acceptMaybeBtn = card.querySelector('[data-act="accept-maybe"]');
  if (acceptMaybeBtn) acceptMaybeBtn.addEventListener('click', async (e)=>{
    e.preventDefault(); e.stopPropagation();
    if (!hasMaybeName) return;
    acceptMaybeBtn.disabled = true;
    acceptMaybeBtn.classList.add('loading');
    try {
      await renameOrMergePerson(p.id, maybeName);
    } finally {
      if (acceptMaybeBtn.isConnected) { acceptMaybeBtn.disabled = false; acceptMaybeBtn.classList.remove('loading'); }
    }
  });
  const renBtn = card.querySelector('[data-act="rename"]');
  if (renBtn) renBtn.addEventListener('click', async (e)=>{ e.preventDefault(); e.stopPropagation(); openPersonRenameMenu(e.currentTarget, p); });
  const hideBtn = card.querySelector('[data-act="hide"]');
  if (hideBtn) hideBtn.addEventListener('click', async (e)=>{
    e.preventDefault(); e.stopPropagation();
    if (!confirm(tr('person_hide_confirm'))) return;
    hideBtn.disabled = true;
    hideBtn.classList.add('loading');
    try {
      const r = await fetch(`/api/people/${p.id}/hide`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ hidden: true })});
      const d = await r.json();
      if (!r.ok || !d.ok) { showStatus(d.error || tr('person_hide_failed'), 'err'); return; }
      showStatus(tr('person_hidden_ok'), 'ok');
      // Fjern kortet med det samme for en snappy oplevelse
      const node = document.querySelector(`.photo-card[data-person-id="${Number(p.id)}"]`);
      if (node && node.parentElement) node.parentElement.removeChild(node);
    } catch {
      showStatus(tr('person_hide_error'), 'err');
    } finally {
      if (hideBtn.isConnected) { hideBtn.disabled = false; hideBtn.classList.remove('loading'); }
    }
  });
  const unhideBtn = card.querySelector('[data-act="unhide"]');
  if (unhideBtn) unhideBtn.addEventListener('click', async (e)=>{
    e.preventDefault(); e.stopPropagation();
    try {
      const r = await fetch(`/api/people/${p.id}/hide`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ hidden: false })});
      const d = await r.json();
      if (!r.ok || !d.ok) { showStatus(d.error || tr('person_unhide_failed'), 'err'); return; }
      showStatus(tr('person_unhidden_ok'), 'ok');
      const cardEl = e.currentTarget.closest('.photo-card');
      if (cardEl) {
        const pillWrap = cardEl.querySelector('.pills');
        if (pillWrap) pillWrap.innerHTML = '';
        const btn = cardEl.querySelector('[data-act="unhide"]');
        if (btn) { btn.setAttribute('data-act','hide'); btn.classList.remove('danger'); btn.textContent = tr('person_btn_hide'); }
      }
    } catch { showStatus(tr('person_unhide_error'), 'err'); }
  });
}

// Sync the People grid to a fresh server list without tearing down and
// re-fetching thumbnails that already loaded — only touched by create/merge/
// match-scan flows. Move existing cards when their photo counts change.
function reorderPeopleCards() {
  if (!els.grid || state.view !== 'personer' || state.personView.mode !== 'list') return;
  const cards = Array.from(els.grid.querySelectorAll('.photo-card[data-person-id]'));
  const byId = new Map(cards.map(card => [card.getAttribute('data-person-id'), card]));
  const ordered = visiblePeople().map(p => byId.get(String(p.id))).filter(Boolean);
  let next = cards[0] || null;
  for (const card of ordered) {
    if (card === next) next = next.nextElementSibling;
    else els.grid.insertBefore(card, next);
  }
}

function reconcilePeopleGrid(newPeople) {
  const list = Array.isArray(newPeople) ? newPeople : [];
  state.people = list;
  state._peopleCache = { key: (state.showHiddenPeople ? 'hidden:1' : 'hidden:0'), items: list.slice(), ts: Date.now() };
  if (!els.grid || state.view !== 'personer' || state.personView.mode !== 'list') return;
  const visible = visiblePeople(list);
  const byId = new Map(visible.map((p) => [String(p.id), p]));
  const cards = Array.from(els.grid.querySelectorAll('.photo-card[data-person-id]'));
  const seenIds = new Set();
  for (const card of cards) {
    const pid = card.getAttribute('data-person-id');
    const p = byId.get(pid);
    if (!p) { card.remove(); continue; }
    seenIds.add(pid);
    const body = card.querySelector('.card-body');
    if (body) {
      body.innerHTML = personCardBodyHtml(p);
      wirePersonCardBodyEvents(card, p);
    }
  }
  const newOnes = visible.filter((p) => !seenIds.has(String(p.id)));
  if (newOnes.length) appendPeopleInChunks(newOnes);
  reorderPeopleCards();
  if (state.personView.mode === 'list') renderStats();
}

function appendPeopleInChunks(people, chunkSize = 48) {
  if (!els.grid) return;
  let index = 0;
  // Queue for sequential image loading (1 at a time)
  const pendingImgs = [];
  let imgLoading = false;

  function _ensureImgStyles(img) {
    try {
      if (!img) return;
      // Guarantee correct cover/crop immediately
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      img.style.objectPosition = 'center center';
      img.style.display = 'block';
    } catch {}
  }

  const currentEpoch = peopleRenderEpoch;
  function loadNextImg() {
    if (!pendingImgs.length) { imgLoading = false; return; }
    imgLoading = true;
    const img = pendingImgs.shift();
    if (!img) { loadNextImg(); return; }
    const src = img.getAttribute('data-src');
    if (!src) { loadNextImg(); return; }
    const pollFaceReady = (imgEl) => {
      try {
        const attrFid = String((imgEl && imgEl.getAttribute('data-face-id')) || '').trim();
        const u = String((imgEl && (imgEl.currentSrc || imgEl.src)) || '').trim();
        const m = u.match(/\/api\/face-thumb\/(\d+)/) || String(imgEl.getAttribute('data-src') || '').match(/\/api\/face-thumb\/(\d+)/);
        const fid = attrFid || (m && m[1]) || '';
        if (!fid) return;
        let tries = 0;
        const maxTries = 120;
        const startTick = () => {
          if (currentEpoch !== peopleRenderEpoch) return; // view changed
          if (!document.body.contains(imgEl)) return; // removed from DOM
          if (activeFacePolls >= MAX_ACTIVE_FACE_POLLS) { setTimeout(startTick, 120); return; }
          activeFacePolls += 1;
          tick();
        };
        const tick = async () => {
          tries += 1;
          try {
            const r = await fetch(`/api/face-thumb/status/${fid}`);
            const d = await r.json();
            if (r.ok && d && d.ok && d.ready && d.url) {
              imgEl.src = d.url; // swap in the cropped face
              activeFacePolls = Math.max(0, activeFacePolls - 1);
              return;
            }
          } catch {}
          if (tries < maxTries && currentEpoch === peopleRenderEpoch && document.body.contains(imgEl)) {
            const delay = Math.min(2000, 180 + tries * 120);
            setTimeout(tick, delay);
          } else {
            activeFacePolls = Math.max(0, activeFacePolls - 1);
          }
        };
        // Start almost immediately so crop appears fast
        setTimeout(startTick, 120);
      } catch {}
    };

    const cleanup = () => {
      img.removeEventListener('load', onload);
      img.removeEventListener('error', onerror);
      img.removeEventListener('abort', onerror);
    };
    const onload = () => {
      // Kick quick face-ready polling so crop swaps in ASAP
      pollFaceReady(img);
      try { const thumbEl = img.closest('.card-thumb'); if (thumbEl) thumbEl.classList.remove('mapper-ghost-thumb'); } catch {}
      cleanup();
      loadNextImg();
    };
    const onerror = () => {
      // Even if the first fetch failed, try polling face-ready and retry later
      pollFaceReady(img);
      const retries = Number(img.getAttribute('data-retries') || '0');
      if (retries < 3) {
        img.setAttribute('data-retries', String(retries + 1));
        // push back for a later retry
        setTimeout(() => { pendingImgs.push(img); if (!imgLoading) loadNextImg(); }, 400);
      }
      cleanup();
      loadNextImg();
    };
    img.addEventListener('load', onload, { once: true });
    img.addEventListener('error', onerror, { once: true });
    img.addEventListener('abort', onerror, { once: true });
    // Defer a tiny bit to allow layout to settle
    (window.requestIdleCallback || window.requestAnimationFrame)(() => {
      _ensureImgStyles(img);
      // Force a reflow so object-fit takes effect immediately on some browsers
      try { void img.offsetWidth; } catch {}
      img.setAttribute('src', src);
      img.removeAttribute('data-src');
    });
  }

  function enqueueImgsFrom(node) {
    // Find any newly added images with data-src
    const imgs = node.querySelectorAll('img[data-src]');
    imgs.forEach((im) => pendingImgs.push(im));
    if (!imgLoading) loadNextImg();
  }
  function step() {
    if (currentEpoch !== peopleRenderEpoch || state.view !== 'personer' || state.personView.mode !== 'list') return;
    const end = Math.min(index + chunkSize, people.length);
    const frag = document.createDocumentFragment();
    for (; index < end; index += 1) {
      const p = people[index];
      const card = document.createElement('article');
      card.className = 'photo-card';
      card.setAttribute('data-person-id', String(p.id));
      const faceMatch = String(p.thumb_url || '').match(/\/api\/face-thumb\/(\d+)/);
      const faceAttr = faceMatch ? ` data-face-id="${faceMatch[1]}"` : '';
      const imgHtml = p.thumb_url
        ? `<img data-src="${p.thumb_url}"${faceAttr} alt="${escapeHtml(p.name || '')}" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;object-position:center center;display:block;">`
        : `<div class="card-thumb placeholder">🙂</div>`;
      card.innerHTML = `
        <div class="card-thumb${p.thumb_url ? ' mapper-ghost-thumb' : ''}">${imgHtml}</div>
        <div class="card-body">${personCardBodyHtml(p)}</div>
      `;
      card.querySelectorAll('img').forEach((el) => { el.setAttribute('draggable', 'false'); });
      card.addEventListener('click', (e)=>{
        if (e.target && e.target.closest('[data-act]')) return;
        if (p.id === 'unknown') loadPersonPhotos('unknown', tr('person_unknown'));
        else loadPersonPhotos(p.id, p.name);
      });
      wirePersonCardBodyEvents(card, p);
      frag.appendChild(card);
    }
    els.grid.appendChild(frag);
    reorderPeopleCards();
    enqueueImgsFrom(els.grid);
    if (index < people.length) {
      // Yield to browser to paint and handle input, then continue
      (window.requestIdleCallback || window.requestAnimationFrame)(step);
    }
  }
  step();
}

let photoLoadMoreObserver = null;
let mapperGhostChunkObserver = null;
let photosRequestSequence = 0;
let photosLoadPromise = null;
let photosAbortController = null;
let viewNavigationSequence = 0;
function isPagedGalleryView(view) {
  return ['timeline', 'kameraer', 'favorites', 'mapper'].includes(view);
}
const galleryDataCache = window.FjordLensGalleryCache.createCache();
const mapperViews = new Map();
let pendingMapperView = null;
let mapperUnchangedCards = null;
// Last rendered item JSON per mapper photo card, so any re-render can keep
// unchanged cards instead of rebuilding them (and re-decoding thumbnails).
const mapperCardItemJson = new WeakMap();
let mapperRevalidation = null;
function revalidateMapperView() {
  const key = mapperViewKey(), sequence = photosRequestSequence;
  if (mapperRevalidation?.key === key && mapperRevalidation.sequence === sequence) return;
  const pending = {key, sequence};
  mapperRevalidation = pending;
  pending.promise = refreshMapperViewInBackground().catch(() => {}).finally(() => {
    if (mapperRevalidation === pending) mapperRevalidation = null;
  });
}
function mapperViewKey() {
  return galleryCacheKey(JSON.stringify([state.mapperPath || '', state.q, state.mapperSort, state.searchLanguage, state.uiLanguage]));
}
function rememberMapperView() {
  if (state.view !== 'mapper' || state.photosLoading || state.mapperFoldersLoading || state.mapperIndexing || state.mapperFoldersError || state.mapperPhotosError || state.mapperEditMode || !els.grid?.classList.contains('folders-view')) return;
  if ((state.items || []).length > 2000) return;
  const key = mapperViewKey();
  mapperViews.delete(key);
  mapperViews.set(key, {nodes:[...els.grid.childNodes], items:state.items.slice(), folders:(state.mapperFolders || []).slice(), previews:{...(state.mapperFolderPreviews || {})},
    offset:state.photosPageOffset, more:state.photosHasMore, total:state.mapperTotalItems, capacity:state.mapperGhostCapacity,
    scroll:captureGalleryScrollAnchor(), generation:galleryDataCache.generation(), at:Date.now(), empty:!els.empty.classList.contains('hidden')});
  while (mapperViews.size > 6) mapperViews.delete(mapperViews.keys().next().value);
}
function restoreMapperView() {
  const entry = mapperViews.get(mapperViewKey());
  if (!entry || state.mapperEditMode || entry.generation !== galleryDataCache.generation() || Date.now() - entry.at > 600000) return false;
  if (entry.nodes.length && entry.nodes.every(node => node.parentNode === els.grid)
      && state.items.length === entry.items.length && state.items.every((item, index) => item === entry.items[index])) {revalidateMapperView(); return true;}
  photosRequestSequence++;
  state.items = entry.items.slice(); state.mapperFolders = entry.folders.slice();
  state.mapperFolderPreviews = {...(entry.previews || {})};
  state.mapperFoldersLoading = false; state.mapperIndexing = false;
  state.mapperFoldersError = ''; state.mapperPhotosError = '';
  state.photosPageOffset = entry.offset; state.photosHasMore = entry.more; state.mapperTotalItems = entry.total;
  state.mapperGhostCapacity = entry.capacity; state.photosLoading = false;
  pendingMapperView = entry;
  renderGrid(); renderMapperContext(state.mapperPath || '');
  revalidateMapperView();
  return true;
}
async function refreshMapperViewInBackground() {
  const key = mapperViewKey(), sequence = photosRequestSequence, generation = galleryDataCache.generation();
  const current = () => state.view === 'mapper' && mapperViewKey() === key && photosRequestSequence === sequence
    && galleryDataCache.generation() === generation && !state.mapperEditMode;
  const qs = new URLSearchParams({view:'mapper',folder:state.mapperPath || '',direct:'1',q:state.q || '',
    sort:_normalizeMapperSort(state.mapperSort),search_lang:state.searchLanguage || 'da',offset:'0',
    limit:String(Math.min(2000, Math.max(state.items.length, estimateMapperPageLimit(false)))), browse:'1', include_total:'1'});
  appendPersonSearchParams(qs);
  try {
    const [photos, folders] = await Promise.all([
      fetch(`/api/photos?${qs}`).then(async response => {
        if (!response.ok) throw Object.assign(new Error('photos'), {status:response.status});
        return response.json();
      }),
      fetchMapperFolderIndex(state.mapperPath || '')
    ]);
    if (!current() || !Array.isArray(photos.items)) return;
    const nextFolders = folders.folders.filter(Boolean);
    const previews = mapperIndexPreviews(folders);
    if (folders.scope_revision && acceptMapperIndexScope(folders)) {
      state.mapperFolders = nextFolders; state.mapperFolderPreviews = previews;
      state.mapperIndexRevision = folders.revision;
      renderGrid(); renderMapperContext(state.mapperPath || '');
      scheduleMapperIndexRefresh(folders);
      await loadPhotos(false, false, false);
      return;
    }
    const changed = JSON.stringify(state.items) !== JSON.stringify(photos.items)
      || JSON.stringify(state.mapperFolders) !== JSON.stringify(nextFolders)
      || JSON.stringify(state.mapperFolderPreviews || {}) !== JSON.stringify(previews)
      || state.mapperTotalItems !== photos.total;
    state.mapperIndexRevision = folders.revision;
    if (changed) {
      const anchor = captureGalleryScrollAnchor();
      const previous = new Map(state.items.map(item => [String(item.id), JSON.stringify(item)]));
      mapperUnchangedCards = new Map();
      for (const item of photos.items) {
        if (previous.get(String(item.id)) === JSON.stringify(item)) {
          const card = els.grid.querySelector(`.photo-card[data-photo-id="${Number(item.id)}"]`);
          if (card) mapperUnchangedCards.set(String(item.id), card);
        }
      }
      state.items = photos.items; state.mapperFolders = nextFolders; state.mapperFolderPreviews = previews;
      state.mapperTotalItems = photos.total; state.photosPageOffset = photos.next_offset;
      state.photosHasMore = !!photos.has_more;
      renderGrid(); mapperUnchangedCards = null;
      window.FjordLensFolderPreviews.resume?.(els.grid);
      renderMapperContext(state.mapperPath || ''); restoreGalleryScrollAnchor(anchor, current);
    }
    scheduleMapperIndexRefresh(folders);
    rememberMapperView();
  } catch (error) {
    if (!current()) return;
    if ([401,403,404].includes(error.status)) {
      // Cached DOM is never authority for a permission that has been revoked.
      galleryDataCache.clear(); mapperViews.clear();
      state.items = []; state.mapperFolders = []; state.mapperFolderPreviews = {};
      state.mapperFoldersError = 'Mappen er ikke længere tilgængelig.';
      state.mapperFoldersLoading = false; state.photosLoading = false;
      renderGrid();
    } else showStatus('Kunne ikke opdatere mappevisningen. Prøv igen.', 'err');
  }
}
function galleryCacheKey(query) {
  return JSON.stringify([state.currentUser?.id, state.currentUser?.username, state.currentUser?.role, query]);
}

function estimateMapperGridMetrics(gridEl) {
  const el = gridEl || els.grid;
  try {
    const gridWidth = Math.max(0, (el && el.clientWidth) || window.innerWidth || 0);
    const rootStyle = getComputedStyle(document.documentElement);
    const gridStyle = el ? getComputedStyle(el) : null;
    const renderedTracks = gridStyle
      ? String(gridStyle.gridTemplateColumns || '').split(/\s+/).filter((value) => parseFloat(value) > 0)
      : [];
    const tileWidth = (renderedTracks.length ? parseFloat(renderedTracks[0]) : 0)
      || parseFloat(rootStyle.getPropertyValue('--folder-tile')) || 230;
    const gap = gridStyle ? (parseFloat(gridStyle.columnGap || gridStyle.gap) || 12) : 12;
    const cols = renderedTracks.length || Math.max(1, Math.floor((gridWidth + gap) / (tileWidth + gap)));
    return { cols, tileWidth, gap };
  } catch {
    return { cols: 6, tileWidth: 230, gap: 12 };
  }
}

function estimateMapperPageLimit(append = false) {
  // Timeline's outer container stacks month groups; measure the photo grid
  // inside it. Before the first page, the loading grid supplies the columns.
  const grid = state.view === 'timeline' ? els.grid?.querySelector('.timeline-grid') : null;
  const metrics = estimateMapperGridMetrics(grid);
  const rows = Math.max(1, Number(state.mapperPageRows || 5));
  return Math.max(metrics.cols * rows, metrics.cols);
}

function appendMapperGhostSlots(fromIndex, toIndex) {
  if (!els.grid) return;
  const fragment = document.createDocumentFragment();
  for (let index = fromIndex; index < toIndex; index += 1) {
    const ghost = document.createElement('article');
    ghost.className = 'photo-card mapper-ghost-card';
    ghost.setAttribute('aria-hidden', 'true');
    ghost.dataset.mapperIndex = String(index);
    ghost.innerHTML = '<div class="card-thumb mapper-ghost-thumb"></div>';
    fragment.appendChild(ghost);
  }
  els.grid.appendChild(fragment);
}

function expandMapperGhostChunk() {
  const cols = Math.max(1, estimateMapperGridMetrics().cols);
  const total = mapperDisplayCapacity(cols);
  const nextCapacity = Math.min(total, Number(state.mapperGhostCapacity || 0) + (cols * 50));
  if (nextCapacity <= Number(state.mapperGhostCapacity || 0)) return;
  const startIndex = Number(state.mapperGhostCapacity || 0);
  appendMapperGhostSlots(startIndex, nextCapacity);
  state.mapperGhostCapacity = nextCapacity;
  // The viewer may already have fetched these items while the grid was hidden.
  hydrateMapperItems(startIndex, state.items.slice(startIndex, nextCapacity));
  setupMapperGhostLoading();
}

function hydrateMapperItems(startIndex, items) {
  if (!els.grid) return;
  items.forEach((item, offset) => {
    const index = startIndex + offset;
    const ghost = els.grid.querySelector(`.mapper-ghost-card[data-mapper-index="${index}"]`);
    const fragment = document.createDocumentFragment();
    const card = appendCardTo(item, fragment);
    if (card) card.dataset.mapperIndex = String(index);
    if (ghost && fragment.firstChild) ghost.replaceWith(fragment.firstChild);
    else if (!els.grid.querySelector(`.photo-card[data-photo-id="${Number(item.id)}"]`)) els.grid.append(fragment);
  });
}

function mapperDisplayCapacity(cols) {
  if (state.mapperTotalItems != null) return Math.max(state.items.length, Number(state.mapperTotalItems) || 0);
  return state.items.length + (state.photosHasMore ? cols * 10 : 0);
}

function setupMapperGhostLoading() {
  try { if (photoLoadMoreObserver) photoLoadMoreObserver.disconnect(); } catch {}
  try { if (mapperGhostChunkObserver) mapperGhostChunkObserver.disconnect(); } catch {}
  if (!els.grid || state.view !== 'mapper') return;
  const cols = Math.max(1, estimateMapperGridMetrics().cols);
  const metrics = estimateMapperGridMetrics();
  const bufferPx = Math.ceil((metrics.tileWidth + metrics.gap) * 5);
  const firstGhost = els.grid.querySelector(`.mapper-ghost-card[data-mapper-index="${state.items.length}"]`);
  if (firstGhost && state.photosHasMore && 'IntersectionObserver' in window) {
    photoLoadMoreObserver = new IntersectionObserver((entries) => {
      if (state.view === 'mapper' && firstGhost.isConnected && state.photosHasMore
          && entries.some((entry) => entry.isIntersecting) && !state.photosLoading) loadPhotos(true);
    }, { rootMargin: `${bufferPx}px 0px` });
    photoLoadMoreObserver.observe(firstGhost);
  }
  const capacity = Number(state.mapperGhostCapacity || 0);
  const total = mapperDisplayCapacity(cols);
  if (capacity < total && 'IntersectionObserver' in window) {
    const triggerIndex = Math.max(0, capacity - (cols * 40));
    const trigger = els.grid.querySelector(`[data-mapper-index="${triggerIndex}"]`);
    if (trigger) {
      mapperGhostChunkObserver = new IntersectionObserver((entries) => {
        if (state.view === 'mapper' && trigger.isConnected && entries.some((entry) => entry.isIntersecting)) expandMapperGhostChunk();
      });
      mapperGhostChunkObserver.observe(trigger);
    }
  }
}

function appendGalleryGhostRows(expectedView) {
  if (!els.grid || state.view !== expectedView) return;
  const timeline = expectedView === 'timeline';
  const groups = els.grid.querySelectorAll('.timeline-grid');
  const lastGroup = timeline && groups.length ? groups[groups.length - 1] : null;
  const metrics = estimateMapperGridMetrics(lastGroup);
  const cols = Math.max(1, metrics.cols);
  const wrap = document.createElement('div');
  if (timeline) wrap.className = 'timeline-grid';
  else wrap.style.display = 'contents'; // Place placeholders in the existing grid tracks.
  wrap.dataset.gallerySentinel = '1';
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < cols * 10; i += 1) {
    const ghost = document.createElement('article');
    ghost.className = 'photo-card mapper-ghost-card';
    ghost.setAttribute('aria-hidden', 'true');
    ghost.innerHTML = '<div class="card-thumb mapper-ghost-thumb"></div>';
    fragment.appendChild(ghost);
  }
  wrap.appendChild(fragment);
  els.grid.appendChild(wrap);
  if ('IntersectionObserver' in window) {
    photoLoadMoreObserver = new IntersectionObserver((entries) => {
      if (state.view === expectedView && wrap.isConnected && state.photosHasMore
          && entries.some((entry) => entry.isIntersecting) && !state.photosLoading) loadPhotos(true);
    }, { rootMargin: `${Math.ceil((metrics.tileWidth + metrics.gap) * 5)}px 0px` });
    photoLoadMoreObserver.observe(wrap.firstChild);
  }
}

function appendPhotoLoadMoreButton(id, expectedView, loadNextPage = () => loadPhotos(true)) {
  try {
    if (photoLoadMoreObserver) photoLoadMoreObserver.disconnect();
  } catch {}
  if (!els.grid) return;
  els.grid.querySelectorAll('[data-gallery-sentinel]').forEach(node => node.remove());
  const old = document.getElementById(id);
  if (old && old.parentNode) old.parentNode.removeChild(old);
  if (!state.photosHasMore) return;
  if (expectedView === 'mapper') {
    setupMapperGhostLoading();
    return;
  }
  if (expectedView === 'timeline' || (['kameraer', 'favorites'].includes(expectedView) && 'IntersectionObserver' in window)) {
    appendGalleryGhostRows(expectedView);
    return;
  }
  const btn = document.createElement('button');
  btn.id = id;
  btn.dataset.gallerySentinel = '1';
  btn.className = 'btn';
  btn.style.margin = '16px auto';
  btn.style.display = 'block';
  btn.style.gridColumn = '1 / -1';
  btn.textContent = 'Indlæs flere…';
  const loadMore = async () => {
    if (!btn.isConnected || state.photosLoading || state.view !== expectedView || !state.photosHasMore) return;
    btn.disabled = true;
    btn.classList.add('loading');
    try {
      await loadNextPage();
    } finally {
      btn.disabled = false;
      btn.classList.remove('loading');
    }
  };
  btn.addEventListener('click', loadMore);
  els.grid.appendChild(btn);
  if ('IntersectionObserver' in window) {
    photoLoadMoreObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) loadMore();
    }, { rootMargin: '700px 0px' });
    photoLoadMoreObserver.observe(btn);
  }
}

// Append pages without replacing decoded images, event handlers or scroll anchors.
function appendTimelineItems(items) {
  const language = state.uiLanguage === 'en' ? 'en-GB' : 'da-DK';
  const formatter = new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric' });
  const groups = new Map();
  for (const item of items) {
    let date = new Date(item.captured_at || item.modified_fs || item.created_fs || Date.now());
    if (!Number.isFinite(date.getTime())) date = new Date();
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    if (!groups.has(key)) groups.set(key, { date, items: [] });
    groups.get(key).items.push(item);
  }
  const asc = state.sort === 'date_asc';
  for (const [key, group] of groups) {
    let wrap = els.grid.querySelector(`.timeline-grid[data-month="${key}"]`);
    if (!wrap) {
      const header = document.createElement('div');
      header.className = 'timeline-header';
      header.textContent = formatter.format(group.date);
      wrap = document.createElement('div');
      wrap.className = 'timeline-grid'; wrap.dataset.month = key;
      const next = Array.from(els.grid.querySelectorAll('.timeline-grid[data-month]'))
        .find(node => asc ? node.dataset.month > key : node.dataset.month < key);
      els.grid.insertBefore(header, next ? next.previousElementSibling : null);
      els.grid.insertBefore(wrap, next ? next.previousElementSibling : null);
    }
    const fragment = document.createDocumentFragment();
    group.items.forEach(item => appendCardTo(item, fragment));
    wrap.append(fragment);
  }
}

function appendGalleryPage(items) {
  els.grid.querySelectorAll('[data-gallery-sentinel]').forEach(node => node.remove());
  if (state.view === 'timeline') appendTimelineItems(items);
  else {
    const fragment = document.createDocumentFragment();
    items.forEach(item => appendCardTo(item, fragment));
    els.grid.append(fragment);
  }
  appendPhotoLoadMoreButton(`${state.view}LoadMoreBtn`, state.view);
  renderStats();
}

function renderCameraFolders() {
  els.grid.replaceChildren();
  els.grid.classList.remove('timeline-wrap');
  els.grid.classList.add('gallery-grid');
  if (els.sort) els.sort.style.display = 'none';
  const fragment = document.createDocumentFragment();
  for (const camera of state.cameras) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'photo-card folder-card camera-folder';
    card.dataset.camera = camera.model;
    card.style.textAlign = 'left';
    card.style.cursor = 'pointer';
    card.style.padding = '0';
    card.style.font = 'inherit';
    card.style.color = 'inherit';
    card.innerHTML = `<div class="card-thumb${camera.thumb_url ? '' : ' placeholder'}">${camera.thumb_url
      ? `<img src="${escapeHtml(camera.thumb_url)}" alt="" loading="lazy" decoding="async">` : '<span aria-hidden="true">📷</span>'}</div>
      <div class="card-body"><h4 class="card-title">${escapeHtml(camera.model)}</h4>
      <div class="card-meta">${Number(camera.count)} ${escapeHtml(tr('stat_photos'))}</div></div>`;
    card.addEventListener('click', () => setView('kameraer', { cameraModel: camera.model }));
    fragment.append(card);
  }
  els.grid.append(fragment);
  if (state.cameras.length) hideEmpty(); else renderEmpty(tr('empty_no_matches'));
  renderStats(); setDetail(null);
}

function renderGrid() {
  const reusableFolders = new Map();
  const reusablePhotos = new Map();
  if (state.view === 'mapper' && !state.mapperEditMode && els.grid?.dataset.mapperPath === String(state.mapperPath || '')) {
    // Upload/convert polling re-renders often. Keep existing cards so the grid
    // does not flash; folder mosaics swap in place once new covers decode.
    for (const card of els.grid.querySelectorAll('.folder-card[data-folder]')) {
      // Selection-mode cards still contain badges after the selection is cleared.
      // Rebuild them when returning to browse mode, including unselected cards.
      if (card.querySelector('.folder-select-badge')) continue;
      reusableFolders.set(card.dataset.folder, card);
    }
    for (const card of els.grid.querySelectorAll('.photo-card[data-photo-id]:not(.folder-card)')) {
      const json = mapperCardItemJson.get(card);
      if (json) reusablePhotos.set(card.dataset.photoId, {card, json});
    }
  }
  if (els.statPhotos) els.statPhotos.style.display = state.view === 'personer' && state.personView.mode === 'photos' ? 'none' : '';
  if (els.statSingleToggle) els.statSingleToggle.style.display = state.view === 'personer' && state.personView.mode === 'list' ? '' : 'none';
  if (els.showSingleToggle) els.showSingleToggle.checked = !!state.showSinglePeople;
  window.FjordLensFolderPreviews.reset();
  // Toggle fixed-width columns for folder view
  if (els.grid) els.grid.classList.toggle("folders-view", state.view === "mapper");
  if (els.mapperTools) els.mapperTools.classList.add("hidden");
  // Always hide special panels first
  if (els.settingsPanel) els.settingsPanel.classList.add("hidden");
  if (els.placesMapWrap) els.placesMapWrap.classList.add("hidden");
  if (state.noFolderAccess && isPagedGalleryView(state.view) && !state.items.length) {
    els.grid.replaceChildren();
    els.grid.setAttribute('aria-busy', 'false');
    state.photosTotalItems = 0;
    state.mapperTotalItems = 0;
    renderEmpty(state.uiLanguage === 'en'
      ? 'You do not have access to any folders yet. Ask an administrator to give you access.'
      : 'Du har endnu ikke adgang til nogen mapper. Bed en administrator om at give dig adgang.');
    setDetail(null); renderStats();
    return;
  }
  const loading = isPagedGalleryView(state.view) && (state.photosLoading || (state.view === 'mapper' && (state.mapperFoldersLoading || state.mapperIndexing))) && !state.items.length;
  if (els.grid) els.grid.setAttribute('aria-busy', loading ? 'true' : 'false');
  // Folder cards are usable before photos or cover thumbnails arrive.
  const hasMapperChildren = state.view === 'mapper' && (state.mapperFolders || [])
    .some(folder => mapperImmediateChildFolder(String(folder || ''), String(state.mapperPath || '')));
  if (loading && !hasMapperChildren) {
    if (els.searchShell) els.searchShell.style.display = '';
    if (els.sort) els.sort.style.display = '';
    if (els.statHiddenToggle) els.statHiddenToggle.style.display = 'none';
    const peopleButton = document.getElementById('peopleMatchScanBtn');
    if (peopleButton) peopleButton.style.display = 'none';
    els.grid.classList.remove('timeline-wrap');
    els.grid.classList.add('gallery-grid');
    els.grid.innerHTML = '';
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 12; i++) {
      const card = document.createElement('article');
      card.className = 'photo-card mapper-ghost-card';
      card.setAttribute('aria-hidden', 'true');
      card.innerHTML = '<div class="card-thumb mapper-ghost-thumb"></div>';
      fragment.append(card);
    }
    els.grid.append(fragment);
    if (els.mapperTools && state.view === 'mapper') els.mapperTools.classList.remove('hidden');
    hideEmpty(); setDetail(null); renderStats();
    return;
  }
  if (state.view === 'mapper' && !state.items.length && !hasMapperChildren && (state.mapperFoldersError || state.mapperPhotosError)) {
    els.grid.replaceChildren();
    renderEmpty(state.mapperFoldersError || state.mapperPhotosError);
    const retry = document.createElement('button');
    retry.type = 'button'; retry.className = 'btn'; retry.textContent = state.uiLanguage === 'en' ? 'Retry' : 'Prøv igen';
    retry.addEventListener('click', () => navigateMapperPath(state.mapperPath || ''));
    els.empty.appendChild(retry); renderStats();
    return;
  }
  // Handle Settings view
  if (state.view === "settings") {
    els.grid.innerHTML = "";
    if (els.settingsPanel) els.settingsPanel.classList.remove("hidden");
    const activeBtn = document.querySelector('#settingsPanel .tab-btn.active');
    const activeTab = activeBtn ? activeBtn.getAttribute('data-tab') : null;
    if (activeTab) {
      document.querySelectorAll('#settingsPanel .tab-panel').forEach(p => {
        p.classList.toggle('hidden', p.dataset.tabpanel !== activeTab);
      });
    }
    return;
  }
  // Handle Photoframe view (placeholder for upcoming Pi integration)
  if (state.view === "photoframe") {
    if (els.searchShell) els.searchShell.style.display = 'none';
    if (els.sort) els.sort.style.display = 'none';
    const peopleBtn = document.getElementById('peopleMatchScanBtn');
    if (peopleBtn) peopleBtn.style.display = 'none';
    if (els.statHiddenToggle) els.statHiddenToggle.style.display = 'none';
    els.grid.classList.remove('timeline-wrap');
    // Let photoframe panel take full width; card layout is handled by .photoframe-grid.
    els.grid.classList.remove('gallery-grid');
    renderPhotoframePanel();
    hideEmpty();
    setDetail(null);
    renderStats();
    return;
  }
  // Handle Moments (Minder) view: custom cards, not the photo/folder grid
  if (state.view === "momenter") {
    if (els.searchShell) els.searchShell.style.display = 'none';
    if (els.sort) els.sort.style.display = 'none';
    els.grid.classList.remove('timeline-wrap');
    els.grid.classList.remove('gallery-grid');
    renderMomentsPanel();
    hideEmpty();
    setDetail(null);
    renderStats();
    return;
  }
  if (els.searchShell) els.searchShell.style.display = '';
  if (els.sort) els.sort.style.display = '';
  // Handle Places (Steder) view: show map with clusters
  if (state.view === "steder") {
    if (els.placesMapWrap) els.placesMapWrap.classList.remove("hidden");
    els.grid.innerHTML = ""; // hide gallery
    initOrUpdatePlacesMap();
    return;
  }
  // Handle People (Personer) view
  if (state.view === 'personer') {
    if (els.statHiddenToggle) {
      els.statHiddenToggle.style.display = state.personView.mode === 'list' ? '' : 'none';
      if (els.showHiddenToggle) els.showHiddenToggle.checked = !!state.showHiddenPeople;
    }
    els.grid.innerHTML = '';
      els.grid.classList.remove('timeline-wrap');
      els.grid.classList.add('gallery-grid');
    // Hide global search in People view and place Match-scan in the content header (next to where search normally sits)
    (function ensurePeopleHeaderActions(){
      if (els.searchShell) els.searchShell.style.display = 'none';
      // Remove any topbar button if we previously added it
      const oldTop = document.getElementById('peopleMatchScanTopBtn');
      if (oldTop && oldTop.parentNode) { try { oldTop.parentNode.removeChild(oldTop); } catch {} }

      const header = document.querySelector('.content-header');
      if (!header) return;
      let actions = document.getElementById('peopleHeaderActions');
      if (!actions) {
        actions = document.createElement('div');
        actions.id = 'peopleHeaderActions';
        actions.style.display = 'flex';
        actions.style.alignItems = 'center';
        actions.style.gap = '8px';
        actions.style.marginLeft = 'auto';
        header.appendChild(actions);
      }
      let btn = document.getElementById('peopleMatchScanBtn');
      if (!btn) {
        btn = document.createElement('button');
        btn.id = 'peopleMatchScanBtn';
        btn.className = 'btn';
        btn.textContent = tr('people_match_btn');
        btn.addEventListener('click', ()=> matchUnknownFaces(1000));
        actions.appendChild(btn);
      } else {
        btn.textContent = tr('people_match_btn');
        btn.style.display = '';
      }
    })();
    const people = state.personView.mode === 'list' ? visiblePeople() : [];
    if (state.personView.mode === 'list') {
      peopleRenderEpoch += 1;
      activeFacePolls = 0;
      if (!people.length) {
        renderEmpty(tr('empty_people'));
        renderStats();
        setDetail(null);
        return;
      }
      hideEmpty();
      // New people render epoch: cancel any leftover polling from previous view
      // Render in chunks to avoid main-thread spikes when many people exist
      appendPeopleInChunks(people);
      renderStats();
      return;
    } else if (state.personView.mode === 'photos') {
      hideEmpty();
      // Ensure the container is not a gallery grid so inner grid can span full width
      els.grid.classList.remove('gallery-grid');
      const head = document.createElement('div');
      head.className = 'timeline-header';
      head.style.display = 'flex';
      head.style.alignItems = 'center';
      head.style.justifyContent = 'space-between';
      head.style.gap = '10px';
      const backLabel = document.createElement('span');
      backLabel.style.cursor = 'pointer';
      backLabel.textContent = `← ${state.personView.personName || 'Person'}`;
      backLabel.addEventListener('click', ()=>{ state.personView = { mode:'list', personId:null, personName:null }; _syncRouteStateToUrl(); loadPeople(); });
      head.appendChild(backLabel);
      if (state.personView.personId !== 'unknown') {
        const person = (state.people || []).find(p => String(p.id) === String(state.personView.personId))
          || { id: state.personView.personId, name: state.personView.personName };
        const renameBtn = document.createElement('button');
        renameBtn.type = 'button';
        renameBtn.className = 'btn tiny';
        person.name = state.personView.personName || person.name;
        renameBtn.textContent = tr(personHasName(person) ? 'person_btn_edit_name' : 'person_btn_rename');
        renameBtn.addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          openPersonRenameMenu(e.currentTarget, person);
        });
        head.appendChild(renameBtn);
      }
      if (['admin', 'manager'].includes(state.currentUser?.role)) {
        const reviewBtn = document.createElement('button');
        reviewBtn.type = 'button';
        reviewBtn.className = 'btn tiny';
        reviewBtn.textContent = 'Genmatch ansigter';
        reviewBtn.addEventListener('click', () => window.openPersonFaceReview?.({
          sourceId: state.personView.personId,
          sourceName: state.personView.personName,
        }));
        head.appendChild(reviewBtn);
      }
      const boxToggleWrap = document.createElement('label');
      boxToggleWrap.style.display = 'inline-flex';
      boxToggleWrap.style.alignItems = 'center';
      boxToggleWrap.style.gap = '8px';
      boxToggleWrap.style.fontSize = '0.82rem';
      boxToggleWrap.style.fontWeight = '400';
      boxToggleWrap.style.color = 'var(--muted)';
      boxToggleWrap.innerHTML = `<span>${escapeHtml(tr('person_show_face_boxes'))}</span><input id="showFaceBoxesToggle" class="switch" type="checkbox"${state.showFaceBoxes ? ' checked' : ''}>`;
      boxToggleWrap.querySelector('input').addEventListener('change', (e)=>{
        state.showFaceBoxes = !!e.target.checked;
        try { localStorage.setItem('fl_show_face_boxes', state.showFaceBoxes ? '1' : '0'); } catch {}
        els.grid.querySelectorAll('.person-face-box').forEach(box => { box.style.display = state.showFaceBoxes ? '' : 'none'; });
      });
      head.appendChild(boxToggleWrap);
      els.grid.appendChild(head);
      const wrap = document.createElement('div');
      wrap.className = 'timeline-grid';
      els.grid.appendChild(wrap);
      (state.items||[]).forEach(it => appendCardTo(it, wrap));
      appendPhotoLoadMoreButton('personPhotosLoadMoreBtn', 'personer', () => loadPersonPhotos(
        state.personView.personId,
        state.personView.personName,
        true,
      ));
      window.setupPersonFaceSelection?.(head, wrap);
      renderStats();
      return;
    }
  }
  // Hide hidden-toggle outside People view
  if (state.view !== 'personer' && els.statHiddenToggle) {
    els.statHiddenToggle.style.display = 'none';
  }
  if (state.view !== 'personer') {
    // Show global search again in other views and hide the match-scan btn in header
    if (els.searchShell) els.searchShell.style.display = '';
    if (els.sort) els.sort.style.display = '';
    const hdrBtn = document.getElementById('peopleMatchScanBtn');
    if (hdrBtn) hdrBtn.style.display = 'none';
  }
  if (state.view === 'kameraer' && !state.cameraModel) {
    renderCameraFolders();
    return;
  }
  // Timeline view: group by year-month headers
  if (state.view === "timeline") {
    els.grid.innerHTML = "";
    // Ensure vertical stacking container (not the gallery grid)
    els.grid.classList.remove('gallery-grid');
    els.grid.classList.add('timeline-wrap');
    hideEmpty();
    const items = state.items.slice();
    if (!items.length) {
      renderEmpty(tr('empty_no_photos'));
      renderStats();
      setDetail(null);
      return;
    }
    appendTimelineItems(items);
    appendPhotoLoadMoreButton('timelineLoadMoreBtn', 'timeline');
    if (!state.items.some(i => i.id === state.selectedId)) {
      state.selectedId = null; setDetail(null);
    }
    renderStats();
    return;
  }

  // Default views (mapper, etc.)
  if (state.view === 'mapper' && pendingMapperView) {
    const entry = pendingMapperView; pendingMapperView = null;
    els.grid.replaceChildren(...entry.nodes);
    els.grid.classList.add('gallery-grid'); els.grid.classList.remove('timeline-wrap');
    els.mapperTools?.classList.remove('hidden');
    if (entry.empty) renderEmpty(tr('empty_no_photos')); else hideEmpty();
    window.FjordLensFolderPreviews.resume?.(els.grid);
    setupMapperGhostLoading(); renderStats(); setDetail(null);
    const key = mapperViewKey();
    restoreGalleryScrollAnchor(entry.scroll, () => state.view === 'mapper' && mapperViewKey() === key);
    return;
  }
  els.grid.innerHTML = "";
  if (state.view === "mapper" && els.mapperTools) {
    els.mapperTools.classList.remove("hidden");
  }
  // Restore gallery grid layout for non-timeline views
  els.grid.classList.add('gallery-grid');
  els.grid.classList.remove('timeline-wrap');
  if (state.view === 'kameraer' && state.cameraModel) {
    const back = document.createElement('button');
    back.type = 'button'; back.className = 'btn'; back.dataset.cameraBack = '1';
    back.style.gridColumn = '1 / -1'; back.style.justifySelf = 'start';
    back.textContent = `← ${tr('view_kameraer_title')}`;
    back.addEventListener('click', () => setView('kameraer'));
    els.grid.append(back);
  }
  if (!state.items.length && state.view !== "mapper") {
    const msg = state.view === "personer"
      ? tr('empty_people')
      : tr('empty_no_matches');
    renderEmpty(msg);
    renderStats();
    setDetail(null);
    return;
  }
  hideEmpty();

  const items = state.items.slice();
  if (state.view === "mapper") {
    const current = String(state.mapperPath || "");
    els.grid.dataset.mapperPath = current;

    // Build child folder list purely from the folder index (fast) — do not scan items
    const childSet = new Set();
    for (const f of (state.mapperFolders || [])) {
      const child = mapperImmediateChildFolder(String(f || ''), current);
      if (child) childSet.add(child);
    }
    const sorted = Array.from(childSet.values()).sort((a, b) => a.localeCompare(b, 'da-DK'));
    if (!sorted.length && !items.length) {
      renderEmpty(tr('empty_no_photos'));
      renderStats();
      setDetail(null);
      return;
    }
    for (const folderPath of sorted) {
      const existing = reusableFolders.get(folderPath);
      if (existing) {
        els.grid.append(existing);
        const saved = (state.mapperFolderPreviews || {})[folderPath];
        const key = JSON.stringify(saved ?? null);
        if (existing.dataset.previewKey !== key) {
          existing.dataset.previewKey = key;
          // render() keeps the old mosaic until the new images are decoded.
          window.FjordLensFolderPreviews.watch(existing, () => Array.isArray(saved) ? saved : loadMapperFolderPreview(folderPath));
        }
        continue;
      }
      const title = folderPath.split('/').filter(Boolean).pop() || folderPath;
      appendFolderCard(folderPath, [], {
        title,
        onOpen: async () => {
          await navigateMapperPath(folderPath);
        },
      });
    }
    items.forEach((item, index) => {
      // Cards built in selection mode or another language differ from view-mode cards.
      const json = JSON.stringify([state.mapperEditMode ? 1 : 0, state.uiLanguage || '', item]);
      let card = mapperUnchangedCards?.get(String(item.id));
      if (!card) {
        const previous = reusablePhotos.get(String(item.id));
        if (previous && previous.json === json) card = previous.card;
      }
      if (card) {
        card.classList.toggle('active', state.selectedId === item.id);
        els.grid.append(card);
      } else card = appendCard(item);
      if (card) {
        card.dataset.mapperIndex = String(index);
        mapperCardItemJson.set(card, json);
      }
    });
    const cols = Math.max(1, estimateMapperGridMetrics().cols);
    const total = mapperDisplayCapacity(cols);
    state.mapperGhostCapacity = Math.min(total, cols * 50);
    appendMapperGhostSlots(items.length, state.mapperGhostCapacity);
    appendPhotoLoadMoreButton('mapperLoadMoreBtn', 'mapper');
    window.FjordLensFolderPreviews.resume?.(els.grid);
  } else {
    items.forEach(item => appendCard(item));
    if (isPagedGalleryView(state.view)) appendPhotoLoadMoreButton(`${state.view}LoadMoreBtn`, state.view);
    else if (state.view === 'personer' && state.personView.mode === 'photos') {
      appendPhotoLoadMoreButton('personPhotosLoadMoreBtn', 'personer', () => loadPersonPhotos(
        state.personView.personId,
        state.personView.personName,
        true,
      ));
    }
  }

  if (!state.items.some(i => i.id === state.selectedId)) {
    state.selectedId = null;
    setDetail(null);
  }
  renderStats();
}

function appendCardTo(item, container) {
  const card = document.createElement("article");
  const isMapperSelected = !!(state.view === 'mapper' && state.mapperSelectedPhotoIds && state.mapperSelectedPhotoIds.has(item.id));
  card.className = "photo-card" + (state.selectedId === item.id ? " active" : "") + (isMapperSelected ? " selected" : "");
  try {
    const photoId = Number(item && item.id);
    if (Number.isFinite(photoId) && photoId > 0) card.setAttribute('data-photo-id', String(photoId));
  } catch {}
  card.innerHTML = cardHTML(item);
  card.querySelectorAll('img').forEach((img) => {
    img.setAttribute('draggable', 'false');
  });
  // Note: photo cards have no folder-name marquee

  const thumb = card.querySelector('.card-thumb');
  const isPersonPhotoView = state?.view === 'personer' && state?.personView?.mode === 'photos';
  const canReassignPersonPhoto = ['admin', 'manager'].includes(state?.currentUser?.role);
  const allowInfoOverlay = !(state && state.view === 'mapper' && state.mapperEditMode);
  if (thumb && isPersonPhotoView && canReassignPersonPhoto && Array.isArray(item?.faces) && item.faces.length) {
    const renameButton = document.createElement('button');
    renameButton.type = 'button';
    renameButton.className = 'info-icon-overlay person-photo-reassign';
    renameButton.title = tr('person_btn_edit_name');
    renameButton.textContent = tr('person_btn_edit_name');
    renameButton.style.position = 'absolute';
    renameButton.style.left = '6px';
    renameButton.style.top = '6px';
    renameButton.style.zIndex = '3';
    renameButton.style.opacity = isDesktopContextMenuDevice() ? '0' : '1';
    renameButton.style.transition = 'opacity 0.15s';
    card.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') renameButton.style.opacity = '1'; });
    card.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') renameButton.style.opacity = '0'; });
    thumb.style.position = 'relative';
    thumb.appendChild(renameButton);
    renameButton.addEventListener('click', (ev) => {
      ev.stopPropagation();
      openPersonPhotoReassignDialog(item);
    });
  } else if (thumb) {
    const infoIcon = document.createElement('div');
    infoIcon.className = 'info-icon-overlay';
    infoIcon.style.display = allowInfoOverlay ? '' : 'none';
    infoIcon.title = 'Info';
    infoIcon.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="10" fill="#fff"/><text x="10" y="15" text-anchor="middle" font-size="13" fill="#333" font-family="Arial" font-weight="bold">i</text></svg>';
    infoIcon.style.position = 'absolute';
    infoIcon.style.left = '6px';
    infoIcon.style.top = '6px';
    infoIcon.style.zIndex = '3';
    infoIcon.style.cursor = 'pointer';
    infoIcon.style.opacity = isDesktopContextMenuDevice() ? '0' : '1';
    infoIcon.style.transition = 'opacity 0.15s';
    // Touch users see the action immediately. Emulated mouse hover on iOS
    // must not reveal new controls and consume the first tap on the photo.
    card.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') infoIcon.style.opacity = '1'; });
    card.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse' && isDesktopContextMenuDevice()) infoIcon.style.opacity = '0'; });
    // Place icon above the red dot (assume red dot is at 0,0 or adjust as needed)
    thumb.style.position = 'relative';
    thumb.appendChild(infoIcon);
    // Clicking the icon opens the sidebar (detail panel)
    infoIcon.addEventListener('click', (ev) => {
      ev.stopPropagation();
      try { document.body.classList.add('detail-open'); } catch {}
      state.selectedId = item.id;
      setDetail(item);
      // Optionally scroll sidebar into view if needed
      if (els.detailContent) els.detailContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
  // In a person's photo grid, optionally overlay their detected face box(es)
  try {
    if (state.view === 'personer' && state.personView && state.personView.mode === 'photos' && item && Array.isArray(item.faces) && item.faces.length) {
      const thumb = card.querySelector('.card-thumb');
      const img = thumb && thumb.querySelector('img');
      if (thumb && img) {
        thumb.style.position = 'relative';
        img.style.objectFit = 'contain';
        img.style.background = '#0d1016';
        const faces = item.thumbnail_faces?.length ? [item.thumbnail_faces[0]] : [item.faces[0]];
        const draw = () => {
          try {
            if (!card.isConnected) return;
            thumb.querySelectorAll('.person-face-box').forEach(box => box.remove());
            const cw = thumb.clientWidth; const ch = thumb.clientHeight;
            const iw = img.naturalWidth || (item.width||1); const ih = img.naturalHeight || (item.height||1);
            const scale = Math.min(cw/iw, ch/ih);
            const dw = iw*scale; const dh = ih*scale;
            const offX = (cw - dw)/2; const offY = (ch - dh)/2;
            faces.forEach(fc => {
              const coords = item.is_video && fc.pixel_box
                ? {x:fc.pixel_box[0]/iw, y:fc.pixel_box[1]/ih, w:fc.pixel_box[2]/iw, h:fc.pixel_box[3]/ih} : fc;
              const box = document.createElement('div');
              box.className = 'person-face-box';
              box.style.display = state.showFaceBoxes ? '' : 'none';
              box.style.position = 'absolute';
              box.style.left = `${offX + (coords.x*dw)}px`;
              box.style.top = `${offY + (coords.y*dh)}px`;
              box.style.width = `${coords.w*dw}px`;
              box.style.height = `${coords.h*dh}px`;
              box.style.border = '2px solid #e33';
              box.style.boxShadow = '0 0 0 1px rgba(0,0,0,0.4) inset';
              box.style.pointerEvents = 'none';
              thumb.appendChild(box);
            });
          } catch {}
        };
        if (img.complete) requestAnimationFrame(draw);
        else img.addEventListener('load', () => requestAnimationFrame(draw), { once: true });
      }
    }
  } catch {}
  let mapperLongPressTimer = null;
  let mapperLongPressActivated = false;
  let mapperLongPressStartX = null;
  let mapperLongPressStartY = null;
  const cancelMapperLongPress = () => {
    if (mapperLongPressTimer) window.clearTimeout(mapperLongPressTimer);
    mapperLongPressTimer = null;
    mapperLongPressStartX = null;
    mapperLongPressStartY = null;
  };
  const activateMapperLongPress = () => {
    const photoId = Number(item && item.id || 0);
    if (state.view !== 'mapper' || state.mapperEditMode || photoId <= 0) return false;
    cancelMapperLongPress();
    mapperLongPressActivated = true;
    if (!state.mapperSelectedPhotoIds) state.mapperSelectedPhotoIds = new Set();
    state.mapperSelectedPhotoIds.add(photoId);
    setMapperEditMode(true);
    return true;
  };
  const startMapperLongPress = (ev) => {
    if (isMobileSelectionGestureDevice()) return;
    if (state.view !== 'mapper' || state.mapperEditMode) return;
    if (ev && ev.type === 'mousedown' && Number(ev.button) !== 0) return;
    if (ev && ev.target && ev.target.closest && ev.target.closest('.info-icon-overlay, .btn, a')) return;
    const touch = ev && ev.touches && ev.touches[0];
    mapperLongPressActivated = false;
    cancelMapperLongPress();
    mapperLongPressStartX = touch ? touch.clientX : Number(ev && ev.clientX || 0);
    mapperLongPressStartY = touch ? touch.clientY : Number(ev && ev.clientY || 0);
    mapperLongPressTimer = window.setTimeout(activateMapperLongPress, 550);
  };
  const cancelMapperLongPressOnMove = (ev) => {
    if (!mapperLongPressTimer || mapperLongPressStartX === null || mapperLongPressStartY === null) return;
    const point = ev && ev.touches ? ev.touches[0] : ev;
    if (!point) return;
    if (Math.abs(Number(point.clientX || 0) - mapperLongPressStartX) > 14 || Math.abs(Number(point.clientY || 0) - mapperLongPressStartY) > 14) {
      cancelMapperLongPress();
    }
  };
  card.addEventListener('mousedown', startMapperLongPress);
  card.addEventListener('mousemove', cancelMapperLongPressOnMove, { passive: true });
  card.addEventListener('touchstart', startMapperLongPress, { passive: true });
  card.addEventListener('touchmove', cancelMapperLongPressOnMove, { passive: true });
  ['mouseup', 'mouseleave', 'touchend', 'touchcancel'].forEach((eventName) => card.addEventListener(eventName, cancelMapperLongPress));
  card.addEventListener('contextmenu', (ev) => {
    if (state.view !== 'mapper') return;
    if (shouldReplaceNativeMediaContextMenu()) {
      ev.preventDefault();
      ev.stopPropagation();
      cancelMapperLongPress();
      if (!isMobileSelectionGestureDevice()) activateMapperLongPress();
      return;
    }
    if (isDesktopContextMenuDevice()) {
      ev.preventDefault();
      ev.stopPropagation();
      openMapperContextMenu(ev.clientX, ev.clientY, mapperContextMenuItemsForPhoto(item.id));
    }
  });
  card.addEventListener('dragstart', (ev) => ev.preventDefault());
  card.addEventListener('pointerdown', (ev) => {
    _startMapperDragSelect(ev, card);
  });
  if (state.view === 'mapper') {
    bindMobileDoubleTapSelection(card, {
      allowDoubleTap: false,
      ignoreTarget: (target) => !!(target && target.closest && target.closest('.info-icon-overlay, .btn, a')),
      onSingleTap: () => {
        if (state.view !== 'mapper' || state.mapperEditMode) return;
        try { document.body.classList.remove('detail-open'); } catch {}
        state.selectedId = item.id;
        const idx = state.items.findIndex(i => i.id === item.id);
        if (idx >= 0) {
          state.viewerItems = null;
          openViewer(idx);
        }
      },
    });
  }
  // Single-click opens viewer directly (unless clicking info icon or in select/edit mode)
  card.addEventListener("click", (ev) => {
    if (mapperLongPressActivated) {
      mapperLongPressActivated = false;
      ev.preventDefault();
      ev.stopPropagation();
      return;
    }
    // If click was on info icon, ignore (handled above)
    if (ev.target && ev.target.closest && ev.target.closest('.info-icon-overlay')) return;
    if (_consumeMapperDragSelectClickSuppression()) {
      ev.preventDefault();
      ev.stopPropagation();
      return;
    }
    // When in selection mode (mapper edit), clicking should toggle selection instead of opening
    try {
      if (state && state.view === 'mapper' && state.mapperEditMode) {
        if (!state.mapperSelectedPhotoIds) state.mapperSelectedPhotoIds = new Set();
        const isSel = state.mapperSelectedPhotoIds.has(item.id);
        if (isSel) state.mapperSelectedPhotoIds.delete(item.id); else state.mapperSelectedPhotoIds.add(item.id);
        card.classList.toggle('selected', !isSel);
        try { renderMapperContext(state.mapperPath || ''); } catch {}
        ev.preventDefault();
        ev.stopPropagation();
        return;
      }
    } catch {}
    try { document.body.classList.remove('detail-open'); } catch {}
    state.selectedId = item.id;
    const idx = state.items.findIndex(i => i.id === item.id);
    if (idx >= 0) {
      state.viewerItems = null;
      openViewer(idx);
    }
  });
  (container || els.grid).appendChild(card);
  return card;
}

function openPersonPhotoReassignDialog(item) {
  const sourceId = state?.personView?.personId;
  const sourceName = state?.personView?.personName || '';
  const faceIds = [...new Set((item?.faces || []).map(face => Number(face?.id)).filter(Number.isFinite))];
  if ((sourceId === null || sourceId === undefined) || !faceIds.length || !window.openPersonFaceActionDialog) return;
  window.openPersonFaceActionDialog({
    sourceId: sourceId === 'unknown' ? sourceId : Number(sourceId),
    faceIds,
    people: state.people || [],
    labels: {
      title: tr('person_photo_reassign_title'),
      help: tr('person_photo_reassign_help'),
      create: tr('person_rename_save'),
      placeholder: tr('person_rename_new_placeholder'),
      hide: tr('person_btn_hide'),
      cancel: tr('scan_modal_close'),
      failed: tr('person_photo_reassign_failed'),
    },
    onSuccess: (result, action) => {
      const stillInSourcePerson = state.view === 'personer'
        && String(state?.personView?.personId) === String(sourceId);
      state.items = (state.items || []).filter(candidate => candidate.id !== item.id);
      if (stillInSourcePerson) {
        state.personView = {mode:'photos', personId:sourceId, personName:sourceName};
        try { _syncRouteStateToUrl(); } catch (_) {}
      }
      state._peopleCache = null;
      if (action === 'hide') showStatus(tr('person_hidden_ok'), 'ok');
      else showStatus(tr('person_photo_reassign_success').replace('{name}', result.name || ''), 'ok');
      renderGrid();

      // Counts and cover portraits can update after the card has disappeared.
      // Do not make that refresh control navigation or keep the album blocked.
      if (stillInSourcePerson) {
        Promise.resolve().then(() => loadPeople(false)).catch(() => {});
      }
    },
  });
}

function appendCard(item){ return appendCardTo(item, els.grid); }

const FOLDER_PREVIEW_STORE_KEY = 'fl_folder_previews_v1';

const loadMapperFolderPreview = window.FjordLensFolderPreviews.createBatchLoader(async folders => {
  const res = await fetch(`/api/folder-previews?${buildFolderPreviewsQuery(folders)}`);
  if (!res.ok) throw new Error('Folder previews unavailable');
  const data = await res.json();
  return data.items || {};
});

function buildFolderPreviewsQuery(folders) {
  const qs = new URLSearchParams();
  qs.set('folders_format', 'multi');
  for (const folder of (Array.isArray(folders) ? folders : [])) {
    const key = String(folder || '').trim();
    if (!key) continue;
    qs.append('folders', key);
  }
  return qs.toString();
}

function invalidateStoredFolderPreviews(folders) {
  const list = (Array.isArray(folders) ? folders : [])
    .map((f) => String(f || '').replace(/\\/g, '/').replace(/^\/+|\/+$/g, ''))
    .filter((f, i, a) => a.indexOf(f) === i);
  if (!list.length) return;
  for (const key of Object.keys(state.mapperFolderPreviews || {})) {
    if (list.some(folder => !folder || key === folder || key.startsWith(folder + '/'))) delete state.mapperFolderPreviews[key];
  }
  mapperViews.clear();
  // Drop cached previews for the affected folders (and their subfolders) so
  // the next render pulls the server's freshly computed previews instead of
  // showing thumbnails of deleted photos.
  try {
    const store = JSON.parse(localStorage.getItem(FOLDER_PREVIEW_STORE_KEY) || '{}') || {};
    let changed = false;
    for (const folder of list) {
      if (Object.prototype.hasOwnProperty.call(store, folder)) {
        delete store[folder];
        changed = true;
      }
      if (!folder) continue;
      const prefix = folder + '/';
      for (const key of Object.keys(store)) {
        if (key.startsWith(prefix)) {
          delete store[key];
          changed = true;
        }
      }
    }
    if (changed) localStorage.setItem(FOLDER_PREVIEW_STORE_KEY, JSON.stringify(store));
  } catch {}
}

function mapperImmediateChildFolder(folderPath, parentPath) {
  const f = String(folderPath || '');
  const p = String(parentPath || '');
  if (!f) return null;
  if (!p) {
    const seg = f.split('/').filter(Boolean)[0] || null;
    return seg || null;
  }
  if (f === p || !f.startsWith(p + '/')) return null;
  const rest = f.slice(p.length + 1);
  const seg = rest.split('/').filter(Boolean)[0] || null;
  return seg ? `${p}/${seg}` : null;
}

function updateFolderPrivacyBadge(card, folder) {
  card.querySelector('.folder-private-badge')?.remove();
  if (!state.mapperFolderPrivacy?.[folder]) return;
  const badge = document.createElement('span');
  badge.className = 'folder-private-badge';
  badge.textContent = state.uiLanguage === 'en' ? 'Private' : 'Privat';
  card.querySelector('.card-thumb')?.append(badge);
}

function appendFolderCard(folder, arr, opts = {}) {
  const card = document.createElement("article");
  const isSelected = !!(state.mapperEditMode && state.mapperSelectedFolders && state.mapperSelectedFolders.has(folder));
  card.className = "photo-card folder-card" + (isSelected ? " selected" : "");
  try { card.setAttribute('data-folder', folder); } catch {}
  const title = opts.title || folder;
  const selBadge = state.mapperEditMode ? `<span class="folder-select-badge">${isSelected ? '✓' : ''}</span>` : '';
  const folderTitle = escapeHtml(title || '');
  const hasExplicitCount = (opts && Object.prototype.hasOwnProperty.call(opts, 'count'));
  const countVal = hasExplicitCount ? Number(opts.count || 0) : (Array.isArray(arr) ? arr.length : 0);
  const countLabel = countVal > 0 ? `${countVal} ${countVal === 1 ? 'element' : 'elementer'}` : '';
  const overlay = `<div class="folder-name-overlay"><span class="folder-name">${folderTitle}</span>${countLabel ? `<span class="folder-count">${escapeHtml(countLabel)}</span>` : ''}</div>`;
  const thumbHtml = `<div class="card-thumb folder-mosaic"><div class="folder-grid v1"></div>${selBadge}${overlay}</div>`;
  card.innerHTML = `
    ${thumbHtml}
    <div class="card-body">
      <h4 class="card-title">${folderTitle}</h4>
      <div class="card-meta">
        ${countVal > 0 ? `<span>${countVal} ${countVal === 1 ? 'element' : 'elementer'}</span>` : ''}
        <span>Mapper</span>
      </div>
      </div>`;
  updateFolderPrivacyBadge(card, folder);
  card.querySelector('.folder-name').title = title || folder || '';
  card.querySelectorAll('img').forEach((img) => {
    img.setAttribute('draggable', 'false');
  });
  // Desktop can still use the old hold gesture; phones use double tap below.
  let _lpTimer = null;
  let _lpActivated = false;
  const _lpTriggerMs = 550;
  const _lpStart = () => {
    if (isMobileSelectionGestureDevice()) return;
    if (state.mapperEditMode) return; // already selecting
    _lpActivated = false;
    _lpTimer = window.setTimeout(() => {
      _lpActivated = true;
      try { setMapperEditMode(true); } catch {}
      toggleMapperFolderSelection(folder);
    }, _lpTriggerMs);
  };
  const _lpCancel = () => { if (_lpTimer) { clearTimeout(_lpTimer); _lpTimer = null; } };
  card.addEventListener('mousedown', _lpStart);
  card.addEventListener('touchstart', _lpStart, { passive: true });
  ['mouseup','mouseleave','touchend','touchcancel'].forEach(ev => card.addEventListener(ev, _lpCancel));
  card.addEventListener('contextmenu', (ev) => {
    if (state.view !== 'mapper') return;
    if (shouldReplaceNativeMediaContextMenu()) {
      ev.preventDefault();
      ev.stopPropagation();
      _lpCancel();
      return;
    }
    if (!isDesktopContextMenuDevice()) return;
    ev.preventDefault();
    ev.stopPropagation();
    _lpCancel();
    openMapperContextMenu(ev.clientX, ev.clientY, mapperContextMenuItemsForFolder(folder));
  });
  bindMobileDoubleTapSelection(card, {
    onDoubleTap: () => {
      if (state.view !== 'mapper' || state.mapperEditMode) return;
      try { setMapperEditMode(true); } catch {}
      toggleMapperFolderSelection(folder);
    },
    onSingleTap: () => {
      if (state.view !== 'mapper' || state.mapperEditMode) return;
      if (typeof opts.onOpen === 'function') {
        Promise.resolve(opts.onOpen()).catch((e) => {
          const errMsg = String((e && e.message) || e || '').trim();
          if (errMsg) showStatus(`Kunne ikke åbne mappe: ${errMsg}`, 'err');
        });
        return;
      }
      state.view = "timeline";
      state.folder = folder === "(root)" ? "" : folder;
      document.querySelectorAll(".nav-item").forEach(btn => btn.classList.remove("active"));
      loadPhotos(false, false, true);
    },
  });
  card.addEventListener("click", (ev) => {
    if (_lpActivated) { _lpActivated = false; return; }
    if (_consumeMapperDragSelectClickSuppression()) {
      try { ev.preventDefault(); ev.stopPropagation(); } catch {}
      return;
    }
    if (state.mapperEditMode) {
      toggleMapperFolderSelection(folder);
      return;
    }
    if (typeof opts.onOpen === 'function') {
      Promise.resolve(opts.onOpen()).catch((e) => {
        const errMsg = String((e && e.message) || e || '').trim();
        if (errMsg) showStatus(`Kunne ikke åbne mappe: ${errMsg}`, 'err');
      });
      return;
    }
    state.view = "timeline";
    state.folder = folder === "(root)" ? "" : folder;
    document.querySelectorAll(".nav-item").forEach(btn => btn.classList.remove("active"));
    loadPhotos(false, false, true);
  });
  els.grid.appendChild(card);

  const savedPreviews = (state.mapperFolderPreviews || {})[folder];
  card.dataset.previewKey = JSON.stringify(savedPreviews ?? null);
  window.FjordLensFolderPreviews.watch(card, () => Array.isArray(savedPreviews) ? savedPreviews : loadMapperFolderPreview(folder));

}

// Insert one freshly-created folder card without touching any other card in
// the grid (used after "create folder" so photo thumbnails already loaded
// aren't torn down and re-fetched for an unrelated change).
function insertMapperFolderCard(folderPath, opts) {
  if (!els.grid || state.view !== 'mapper') return null;
  appendFolderCard(folderPath, [], opts);
  const card = els.grid.lastElementChild; // appendFolderCard always appends to els.grid
  if (!card) return null;
  const title = String((opts && opts.title) || folderPath.split('/').filter(Boolean).pop() || folderPath);
  const before = Array.from(els.grid.querySelectorAll('.folder-card[data-folder]')).find((c) => {
    if (c === card) return false;
    const otherPath = c.getAttribute('data-folder') || '';
    const otherTitle = otherPath.split('/').filter(Boolean).pop() || otherPath;
    return title.localeCompare(otherTitle, 'da-DK') < 0;
  });
  if (before) els.grid.insertBefore(card, before);
  return card;
}

// Swap one folder card for a freshly-built one with a new path/title (used
// after "rename folder" when the rename doesn't affect the folder currently
// being browsed, so nothing else in the grid needs to reload).
function replaceMapperFolderCard(oldPath, newPath, opts) {
  if (!els.grid || state.view !== 'mapper') return false;
  let oldCard = null;
  try { oldCard = els.grid.querySelector(`.folder-card[data-folder="${CSS.escape(oldPath)}"]`); } catch { oldCard = null; }
  if (!oldCard) return false;
  appendFolderCard(newPath, [], opts);
  const newCard = els.grid.lastElementChild;
  if (!newCard) return false;
  oldCard.replaceWith(newCard);
  return true;
}

function personHasName(person) {
  const name = String(person?.name || '').trim();
  return person?.id !== 'unknown' && !!name && !/^(?:ukendt|unknown)(?:-\d+)?$/i.test(name);
}

let personRenameMenuEl = null;

function closePersonRenameMenu() {
  if (personRenameMenuEl?.getAttribute('aria-busy') === 'true') return;
  personRenameMenuEl?.cleanup?.();
  if (personRenameMenuEl && personRenameMenuEl.parentElement) {
    personRenameMenuEl.parentElement.removeChild(personRenameMenuEl);
  }
  personRenameMenuEl = null;
}

async function renameOrMergePerson(pid, name, options = {}) {
  const nv = String(name || '').trim();
  if (!nv) return;
  try {
    const r = await fetch(`/api/people/${pid}/rename`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: nv, ...options }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.ok) {
      showStatus(d.error || tr('person_rename_save_failed'), 'err');
      return false;
    }
    if (d.merged) showStatus(`${tr('person_rename_merged')} '${d.name || nv}'`, 'ok');
    else showStatus(tr('person_name_updated'), 'ok');
    // The endpoint already updates the centroid. Refresh the visible merge
    // first; automatic matching must not keep the merge dialog waiting.
    if (state.view === 'personer' && state.personView.mode === 'photos'
        && String(state.personView.personId) === String(pid)) {
      await loadPersonPhotos(d.to_id || pid, d.name || nv);
    }
    // Refresh the people list without tearing down cards whose thumbnails already loaded.
    try {
      const url = state.showHiddenPeople ? '/api/people?include_hidden=1' : '/api/people';
      const pr = await fetch(url);
      const pd = await pr.json();
      reconcilePeopleGrid(pd.items || []);
    } catch {}
    return true;
  } catch {
    showStatus(tr('person_rename_merge_error'), 'err');
    return false;
  }
}

async function matchUnknownFaces(limit = 1000) {
  const btn = document.getElementById('peopleMatchScanBtn');
  const orig = btn ? btn.textContent : tr('people_match_btn');
  try {
    if (btn) { btn.disabled = true; btn.classList.add('loading'); btn.textContent = tr('people_match_running'); }
    // Show top status in the header with indeterminate progress
    showTopStatusMessage(tr('people_match_running'));
    setTopStatusIndeterminate(true);
    const res = await fetch('/api/faces/match-unknown', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ limit: Number(limit) || 1000 }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showStatus((data && data.error) || tr('people_match_failed'), 'err');
      setTopStatusIndeterminate(false);
      hideTopStatusMessage();
      return;
    }
    const msg = (tr('people_match_done') || '').replace('{matched}', String(data.matched || 0)).replace('{scanned}', String(data.scanned || 0));
    showStatus(msg, 'ok');
    // Show brief result in top bar then hide
    if (els.uploadTopStatusLabel) els.uploadTopStatusLabel.textContent = msg;
    setTopStatusIndeterminate(false);
    setTimeout(hideTopStatusMessage, 2500);
    try {
      const url = state.showHiddenPeople ? '/api/people?include_hidden=1' : '/api/people';
      const pr = await fetch(url);
      const pd = await pr.json();
      reconcilePeopleGrid(pd.items || []);
    } catch {}
  } catch {
    showStatus(tr('people_match_failed'), 'err');
    setTopStatusIndeterminate(false);
    hideTopStatusMessage();
  } finally {
    if (btn) { btn.disabled = false; btn.classList.remove('loading'); btn.textContent = orig || tr('people_match_btn'); }
  }
}

function openNamedPersonDialog(anchorBtn, person) {
  const en = state.uiLanguage === 'en';
  const dialog = document.createElement('dialog');
  dialog.className = 'person-edit-dialog';
  dialog.setAttribute('aria-label', tr('person_btn_edit_name'));
  dialog.innerHTML = `
    <header><h2>${escapeHtml(tr('person_btn_edit_name'))}</h2><button type="button" class="btn tiny" data-close>${en ? 'Close' : 'Luk'}</button></header>
    <form data-rename>
      <label>${en ? 'Name' : 'Navn'}<input name="name" required autocomplete="off" value="${escapeHtml(person.name)}"></label>
      <button class="btn primary" type="submit">${en ? 'Save name' : 'Gem navn'}</button>
    </form>
    <hr>
    <form data-merge>
      <label>${en ? 'Merge with an existing person' : 'Flet med eksisterende person'}<select name="target" required><option value="">${en ? 'Choose person' : 'Vælg person'}</option></select></label>
      <p>${en ? 'All face matches for this person will be combined with the selected person.' : 'Alle ansigtsfund for denne person samles under den valgte person.'}</p>
      <button class="btn" type="submit">${en ? 'Merge people' : 'Flet personer'}</button>
    </form>
    <p data-error role="alert"></p>`;
  const targets = (state.people || []).filter(p => personHasName(p) && String(p.id) !== String(person.id))
    .sort((a,b) => (Number(b.count)||0)-(Number(a.count)||0) || String(a.name).localeCompare(String(b.name), 'da-DK'));
  const select = dialog.querySelector('select');
  for (const target of targets) select.add(new Option(target.name, String(target.id)));
  let busy = false;
  const submit = async (name, options) => {
    if (busy) return;
    busy = true;
    const activeBtn = dialog.querySelector(`[data-${options.action}] button[type="submit"]`);
    const originalLabel = activeBtn.textContent;
    activeBtn.textContent = options.action === 'merge'
      ? (en ? 'Merging…' : 'Fletter…') : (en ? 'Saving…' : 'Gemmer…');
    activeBtn.classList.add('loading');
    activeBtn.setAttribute('aria-busy', 'true');
    dialog.querySelector('[data-error]').textContent = '';
    dialog.querySelectorAll('button, input, select').forEach(b => b.disabled = true);
    try {
      if (await renameOrMergePerson(person.id, name, options)) dialog.close();
      else dialog.querySelector('[data-error]').textContent = options.action === 'rename'
        ? (en ? 'Could not save. If the name exists, use Merge people.' : 'Navnet kunne ikke gemmes. Hvis navnet allerede findes, skal du bruge Flet personer.')
        : (en ? 'Could not merge people. Try again.' : 'Personerne kunne ikke flettes. Prøv igen.');
    } finally {
      busy = false;
      activeBtn.textContent = originalLabel;
      activeBtn.classList.remove('loading');
      activeBtn.removeAttribute('aria-busy');
      dialog.querySelectorAll('button, input, select').forEach(b => b.disabled = false);
    }
  };
  dialog.querySelector('[data-rename]').addEventListener('submit', e => {
    e.preventDefault(); submit(dialog.querySelector('input').value.trim(), {action:'rename'});
  });
  dialog.querySelector('[data-merge]').addEventListener('submit', e => {
    e.preventDefault();
    const target = targets.find(p => String(p.id) === select.value);
    if (target) submit(target.name, {action:'merge', target_id:target.id});
  });
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('cancel', e => { if (busy) e.preventDefault(); });
  dialog.addEventListener('close', () => { dialog.remove(); if (anchorBtn?.isConnected) anchorBtn.focus(); }, {once:true});
  document.body.appendChild(dialog);
  dialog.showModal();
  dialog.querySelector('input').select();
}

function openPersonRenameMenu(anchorBtn, person) {
  if (personRenameMenuEl?.getAttribute('aria-busy') === 'true') return;
  closePersonRenameMenu();
  if (personHasName(person)) { openNamedPersonDialog(anchorBtn, person); return; }
  if (!anchorBtn || !person || person.id === 'unknown') {
    if (person && person.id === 'unknown') showStatus(tr('person_unknown_cannot_rename'), 'err');
    return;
  }

  const menu = document.createElement('div');
  menu.className = 'person-rename-menu';
  menu.innerHTML = `
    <div class="person-rename-head">${escapeHtml(tr('person_rename_title'))}</div>
    <div class="person-rename-create-row">
      <input type="search" class="person-rename-input" aria-label="${escapeHtml(tr('person_rename_new_placeholder'))}" placeholder="${escapeHtml(tr('person_rename_new_placeholder'))}" autocomplete="off" value="" />
      <button type="button" class="btn tiny primary" data-act="create">${escapeHtml(tr('person_rename_save'))}</button>
    </div>
    <div class="person-rename-divider"></div>
    <div class="person-rename-list"></div>
  `;

  let busy = false;
  const submit = async (name, button, targetId = null) => {
    if (busy) return;
    busy = true;
    const originalLabel = button.textContent;
    const en = state.uiLanguage === 'en';
    button.textContent = targetId !== null ? (en ? 'Merging…' : 'Fletter…') : (en ? 'Creating…' : 'Opretter…');
    button.classList.add('loading');
    button.setAttribute('aria-busy', 'true');
    menu.setAttribute('aria-busy', 'true');
    menu.querySelectorAll('button, input').forEach(el => el.disabled = true);
    anchorBtn.disabled = true;
    anchorBtn.classList.add('loading');
    anchorBtn.setAttribute('aria-busy', 'true');
    let saved = false;
    try {
      saved = await renameOrMergePerson(person.id, name, targetId !== null
        ? {action: 'merge', target_id: targetId} : {action: 'rename'});
    } finally {
      busy = false;
      button.textContent = originalLabel;
      button.classList.remove('loading');
      button.removeAttribute('aria-busy');
      menu.removeAttribute('aria-busy');
      menu.querySelectorAll('button, input').forEach(el => el.disabled = false);
      anchorBtn.disabled = false;
      anchorBtn.classList.remove('loading');
      anchorBtn.removeAttribute('aria-busy');
    }
    if (saved) closePersonRenameMenu();
  };

  const listEl = menu.querySelector('.person-rename-list');
  // Exclude auto-generated unknown buckets like "Ukendt-10" from merge targets
  const _isAutoUnknown = (nm) => {
    const s = String(nm || '').trim().toLowerCase();
    return /^ukendt(?:-|\b)/.test(s) || /^unknown(?:-|\b)/.test(s);
  };
  const existing = (Array.isArray(state.people) ? state.people : [])
    .filter((it) => it && it.id !== 'unknown' && Number(it.id) !== Number(person.id)
      && String(it.name || '').trim() && !_isAutoUnknown(it.name))
    .sort((a, b) => (Number(b.count) || 0) - (Number(a.count) || 0)
      || String(a.name || '').localeCompare(String(b.name || ''), 'da-DK'));

  const input = menu.querySelector('.person-rename-input');
  const filterPeople = () => {
    const query = input.value.trim().toLocaleLowerCase('da-DK');
    const matches = existing.filter(it => String(it.name).toLocaleLowerCase('da-DK').includes(query));
    listEl.replaceChildren();
    if (!matches.length) {
      listEl.innerHTML = `<div class="person-rename-empty" role="status">${escapeHtml(tr(query ? 'person_rename_no_matches' : 'person_rename_none'))}</div>`;
    }
    matches.forEach((it) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'person-rename-option';
      btn.textContent = String(it.name || tr('person_unknown'));
      btn.addEventListener('click', async () => {
        await submit(String(it.name || ''), btn, it.id);
      });
      listEl.appendChild(btn);
    });
    positionMenu();
  };
  input.addEventListener('input', filterPeople);
  const createBtn = menu.querySelector('[data-act="create"]');
  const createNow = async () => {
    if (busy) return;
    const val = String(input && input.value ? input.value : '').trim();
    if (!val) {
      input && input.focus();
      return;
    }
    await submit(val, createBtn);
  };
  createBtn && createBtn.addEventListener('click', createNow);
  input && input.addEventListener('keydown', async (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      await createNow();
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      closePersonRenameMenu();
    }
  });

  document.body.appendChild(menu);
  personRenameMenuEl = menu;
  function positionMenu() {
    const viewport = window.visualViewport;
    const width = viewport?.width || window.innerWidth;
    const height = viewport?.height || window.innerHeight;
    const x = viewport?.offsetLeft || 0;
    const y = viewport?.offsetTop || 0;
    menu.style.maxWidth = `${Math.max(0, width - 24)}px`;
    menu.style.maxHeight = `${Math.max(0, height - 24)}px`;
    const rect = anchorBtn.getBoundingClientRect();
    const size = menu.getBoundingClientRect();
    const below = rect.bottom + 6;
    const desiredTop = below + size.height <= y + height - 12 ? below : rect.top - size.height - 6;
    menu.style.left = `${Math.max(x + 12, Math.min(rect.left, x + width - size.width - 12))}px`;
    menu.style.top = `${Math.max(y + 12, Math.min(desiredTop, y + height - size.height - 12))}px`;
  }
  filterPeople();
  if (input) {
    try { input.focus(); input.select(); } catch {}
  }

  const listeners = new AbortController();
  menu.cleanup = () => listeners.abort();
  const onOutsideClick = ev => {
    if (!menu.contains(ev.target) && !anchorBtn.contains(ev.target)) closePersonRenameMenu();
  };
  document.addEventListener('click', onOutsideClick, {capture:true, signal:listeners.signal});
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && !busy) { closePersonRenameMenu(); anchorBtn.focus(); }
  }, {signal:listeners.signal});
  window.addEventListener('resize', positionMenu, {signal:listeners.signal});
  window.addEventListener('scroll', positionMenu, {capture:true, signal:listeners.signal});
  window.visualViewport?.addEventListener('resize', positionMenu, {signal:listeners.signal});
  window.visualViewport?.addEventListener('scroll', positionMenu, {signal:listeners.signal});
}

function appendPersonCard(p) {
  const card = document.createElement('article');
  card.className = 'photo-card';
  const img = p.thumb_url ? `<img src="${p.thumb_url}" alt="${p.name}" loading="lazy" decoding="async">` : `<div class="card-thumb placeholder">🙂</div>`;
  card.innerHTML = `
    <div class="card-thumb">${img}</div>
    <div class="card-body">
      <h4 class="card-title">${escapeHtml(p.name || tr('person_unknown'))}</h4>
      <div class="card-meta"><span>${p.count||0} ${escapeHtml(tr('person_count_suffix'))}</span></div>
      <div class="pills">${p.hidden ? `<span class="pill">${escapeHtml(tr('person_hidden_badge'))}</span>` : ''}</div>
      <div class="actions" style="margin-top:6px;display:flex;gap:6px;">
        <button class="btn tiny" data-act="rename">${escapeHtml(tr(personHasName(p) ? 'person_btn_edit_name' : 'person_btn_rename'))}</button>
        ${p.id==='unknown' ? '' : `<button class="btn tiny ${p.hidden?'':'danger'}" data-act="${p.hidden?'unhide':'hide'}">${escapeHtml(p.hidden ? tr('person_btn_unhide') : tr('person_btn_hide'))}</button>`}
      </div>
    </div>
  `;
  card.querySelectorAll('img').forEach((el) => {
    el.setAttribute('draggable', 'false');
  });
  // Klik på hele kortet åbner personens billeder (undtagen når man klikker på en knap)
  card.addEventListener('click', (e)=>{
    if (e.target && e.target.closest('[data-act]')) return;
    if (p.id === 'unknown') loadPersonPhotos('unknown', tr('person_unknown'));
    else loadPersonPhotos(p.id, p.name);
  });
  card.querySelector('[data-act="rename"]').addEventListener('click', async (e)=>{
    e.preventDefault();
    e.stopPropagation();
    openPersonRenameMenu(e.currentTarget, p);
  });
  const hideBtn = card.querySelector('[data-act="hide"]');
  if (hideBtn) {
    hideBtn.addEventListener('click', async ()=>{
      if (!confirm(tr('person_hide_confirm'))) return;
      try {
        const r = await fetch(`/api/people/${p.id}/hide`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ hidden: true })});
        const d = await r.json();
        if (!r.ok || !d.ok) { showStatus(d.error || tr('person_hide_failed'), 'err'); return; }
        showStatus(tr('person_hidden_ok'), 'ok');
        await loadPeople(false);
      } catch { showStatus(tr('person_hide_error'), 'err'); }
    });
  }
  const unhideBtn = card.querySelector('[data-act="unhide"]');
  if (unhideBtn) {
    unhideBtn.addEventListener('click', async ()=>{
      try {
        const r = await fetch(`/api/people/${p.id}/hide`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ hidden: false })});
        const d = await r.json();
        if (!r.ok || !d.ok) { showStatus(d.error || tr('person_unhide_failed'), 'err'); return; }
        showStatus(tr('person_unhidden_ok'), 'ok');
        await loadPeople(false);
      } catch { showStatus(tr('person_unhide_error'), 'err'); }
    });
  }
  els.grid.appendChild(card);
}

// Viewer controls
let viewerTransitionRunning = false;
// Keep async image loads from moving overlay anchors during a slide.
let viewerInfoPositionLocked = false;
let viewerPendingStep = 0;
let viewerVideoManualPlayRequired = false;
let viewerVideoSourceGeneration = 0;
let viewerVideoResizeObserver = null;
const viewerMediaPreloader = (window.FjordLensMediaPreloader && typeof window.FjordLensMediaPreloader.create === 'function')
  ? window.FjordLensMediaPreloader.create({ ahead: 10, behind: 10 })
  : { update() {}, clear() {} };
const viewerImagePresenter = window.FjordLensMediaPreloader.createImagePresenter({
  getNode: () => els.viewerImg,
  setNode: (node) => { els.viewerImg = node; },
  preloader: viewerMediaPreloader,
  getThumbnailUrl: photoThumbnailUrl,
  onReady: (item) => {
    try { positionViewerInfoPanel(); positionViewerInfoTrigger(); } catch {}
    updateViewerLandscapeClass(item);
    try { updateViewerFaceBoxes(); } catch {}
  },
});
const viewerPager = window.FjordLensMediaPreloader.createViewerPager({
  getItems: getViewerItems,
  getIndex: () => state.selectedIndex,
  hasMore: () => !Array.isArray(state.viewerItems) && isPagedGalleryView(state.view) && state.photosHasMore,
  loadMore: () => loadPhotos(true),
  getContext: () => JSON.stringify([state.view, state.cameraModel, state.mapperPath, state.folder, state.q, state.sort, state.mapperSort, viewerVideoSourceGeneration]),
  isOpen: () => !!els.viewer && !els.viewer.classList.contains('hidden'),
  onUpdate: () => viewerMediaPreloader.update(getViewerItems(), state.selectedIndex),
});
const viewerZoom = window.FjordLensViewerZoom.create({
  viewer: els.viewer,
  getImage: () => els.viewerImg,
  isEnabled: () => !viewerTransitionRunning && !els.viewer.classList.contains('hidden')
    && els.viewerImg.style.display !== 'none' && isMobileViewerLayout(),
  onGestureStart: () => {
    resetViewerTouchState();
    removeViewerSwipePreview();
    cleanupViewerMediaAnimation();
    els.viewer.style.background = viewerDismissBg || 'rgba(0,0,0,0.85)';
    els.viewer.classList.remove('viewer-controls-visible');
    if (isViewerInfoPanelOpen()) toggleViewerInfoPanel(false);
  },
});

function isViewerVideoActive() {
  if (!els.viewer || !els.viewerVideo) return false;
  if (els.viewer.classList.contains('hidden')) return false;
  if (els.viewerVideo.style.display === 'none') return false;
  const items = getViewerItems();
  const current = items[state.selectedIndex];
  return !!(current && current.is_video);
}

function setViewerVideoPlayOverlayVisible(visible) {
  if (!els.viewerVideoPlayBtn) return;
  els.viewerVideoPlayBtn.classList.toggle('hidden', !visible);
}

function syncViewerVideoPlayOverlay() {
  const active = isViewerVideoActive();
  const failed = !!els.viewerVideo?.error;
  const paused = !!(els.viewerVideo && (els.viewerVideo.paused || els.viewerVideo.ended));
  const needsButton = !state.videoAutoplay || viewerVideoManualPlayRequired;
  if (els.viewerVideoPlayBtn) {
    const label = tr(failed ? 'video_retry' : 'video_play');
    els.viewerVideoPlayBtn.setAttribute('aria-label', label);
    els.viewerVideoPlayBtn.title = label;
    els.viewerVideoPlayBtn.dataset.errorLabel = failed ? label : '';
  }
  setViewerVideoPlayOverlayVisible(active && (failed || (paused && needsButton)));
}

async function playActiveViewerVideo(generation = viewerVideoSourceGeneration) {
  if (!isViewerVideoActive() || !els.viewerVideo) return false;
  try {
    // A failed media element cannot recover through play() alone. The retry
    // click reloads it synchronously, preserving iOS user activation.
    if (els.viewerVideo.error) els.viewerVideo.load();
    const result = els.viewerVideo.play();
    if (result && typeof result.then === 'function') await result;
    if (generation !== viewerVideoSourceGeneration) return false;
    viewerVideoManualPlayRequired = false;
    syncViewerVideoPlayOverlay();
    return true;
  } catch (_) {
    if (generation !== viewerVideoSourceGeneration) return false;
    viewerVideoManualPlayRequired = true;
    syncViewerVideoPlayOverlay();
    return false;
  }
}

function prepareViewerVideoPlayback() {
  const generation = ++viewerVideoSourceGeneration;
  if (!isViewerVideoActive()) {
    viewerVideoManualPlayRequired = false;
    setViewerVideoPlayOverlayVisible(false);
    return;
  }
  viewerVideoManualPlayRequired = !state.videoAutoplay;
  syncViewerVideoPlayOverlay();
  if (state.videoAutoplay) {
    // Invoke play while the opening click still carries user activation on mobile.
    playActiveViewerVideo(generation);
  }
}

function cleanupViewerMediaAnimation() {
  viewerInfoPositionLocked = false;
  if (viewerZoom.isActive()) return;
  [els.viewerImg, els.viewerVideo].forEach((node) => {
    if (!node) return;
    node.style.transition = '';
    node.style.transform = '';
    node.style.opacity = '';
    node.style.willChange = '';
  });
}

function getViewerItems() {
  if (Array.isArray(state.viewerItems) && state.viewerItems.length) return state.viewerItems;
  return Array.isArray(state.items) ? state.items : [];
}

function openViewerWithItems(items, index = 0) {
  if (!Array.isArray(items) || !items.length) return;
  state.viewerItems = items.slice();
  const idx = Math.max(0, Math.min(items.length - 1, Number(index) || 0));
  openViewer(idx);
}

function _resolveSelectedPhotoIdForSimilar() {
  const sid = Number(state.selectedId || 0);
  if (Number.isFinite(sid) && sid > 0) return sid;
  const items = getViewerItems();
  const current = items[state.selectedIndex];
  const pid = Number(current && current.id || 0);
  return (Number.isFinite(pid) && pid > 0) ? pid : 0;
}

function getActiveViewerMediaElement() {
  if (els.viewerVideo && els.viewerVideo.style.display !== 'none') return els.viewerVideo;
  if (els.viewerImg && els.viewerImg.style.display !== 'none') return els.viewerImg;
  return els.viewerImg || els.viewerVideo || null;
}

function getViewerMediaAnchorRect() {
  const mediaEl = getActiveViewerMediaElement();
  if (!mediaEl) return null;
  try {
    const w = Number(mediaEl.offsetWidth || mediaEl.clientWidth || 0);
    const h = Number(mediaEl.offsetHeight || mediaEl.clientHeight || 0);
    if (w > 0 && h > 0 && els.viewer) {
      const viewerRect = els.viewer.getBoundingClientRect();
      const left = Number(viewerRect.left || 0) + Number(mediaEl.offsetLeft || 0);
      const top = Number(viewerRect.top || 0) + Number(mediaEl.offsetTop || 0);
      return { left, top, right: left + w, bottom: top + h, width: w, height: h };
    }
  } catch {}
  try {
    const r = mediaEl.getBoundingClientRect();
    if (r && Number.isFinite(r.left) && r.width > 0 && r.height > 0) return r;
  } catch {}
  return null;
}

function scheduleViewerInfoPosition() {
  if (!els.viewer || els.viewer.classList.contains('hidden')) return;
  try {
    requestAnimationFrame(() => {
      try { positionViewerInfoPanel(); positionViewerInfoTrigger(); } catch {}
    });
  } catch {}
}

  function updateViewerLandscapeClass(fallbackItem = null) {
    if (!els.viewer) return;

    let width = 0;
    let height = 0;
    if (els.viewerVideo && els.viewerVideo.style.display !== 'none') {
      width = Number(els.viewerVideo.videoWidth || 0);
      height = Number(els.viewerVideo.videoHeight || 0);
    } else if (els.viewerImg && els.viewerImg.style.display !== 'none') {
      width = Number(els.viewerImg.naturalWidth || 0);
      height = Number(els.viewerImg.naturalHeight || 0);
    }

    if (!(width > 0 && height > 0) && fallbackItem) {
      width = Number(fallbackItem.width || 0);
      height = Number(fallbackItem.height || 0);
    }

    if (!(width > 0 && height > 0)) {
      const active = getActiveViewerMediaElement();
      if (active) {
        width = Number(active.clientWidth || active.offsetWidth || 0);
        height = Number(active.clientHeight || active.offsetHeight || 0);
      }
    }

    const isLandscape = width > 0 && height > 0 && width > (height * 1.05);
    els.viewer.classList.toggle('viewer-landscape', isLandscape);
    scheduleViewerInfoPosition();
  }

function viewerInfoOpenTransform(offsetX = 0) {
  const x = Math.round(Number(offsetX) || 0);
  if (!x) return 'translateX(100%)';
  return `translateX(calc(100% ${x >= 0 ? '+' : '-'} ${Math.abs(x)}px))`;
}

function beginViewerInfoSlideOut(offsetX, duration) {
  if (!viPanel || !isViewerInfoPanelOpen() || isMobileViewerLayout()) return false;
  try {
    positionViewerInfoPanel(true);
    viPanel.style.willChange = 'transform, opacity';
    viPanel.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;
    viPanel.style.transform = viewerInfoOpenTransform(offsetX);
    viPanel.style.opacity = '0';
    return true;
  } catch {
    return false;
  }
}

function prepareViewerInfoSlideIn(offsetX) {
  if (!viPanel || !isViewerInfoPanelOpen() || isMobileViewerLayout()) return false;
  try {
    positionViewerInfoPanel();
    viPanel.style.willChange = 'transform, opacity';
    viPanel.style.transition = 'none';
    viPanel.style.transform = viewerInfoOpenTransform(offsetX);
    viPanel.style.opacity = '0';
    return true;
  } catch {
    return false;
  }
}

function runViewerInfoSlideIn(duration) {
  if (!viPanel || !isViewerInfoPanelOpen() || isMobileViewerLayout()) return;
  viPanel.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;
  viPanel.style.transform = viewerInfoOpenTransform(0);
  viPanel.style.opacity = '1';
}

function finishViewerInfoSlideAnimation() {
  if (!viPanel) return;
  try {
    if (isViewerInfoPanelOpen() && !isMobileViewerLayout()) {
      viPanel.style.transition = '';
      viPanel.style.transform = '';
      viPanel.style.opacity = '';
      viPanel.style.willChange = '';
      positionViewerInfoPanel();
    }
  } catch {}
}

function beginViewerInfoButtonSlideOut(offsetX, duration) {
  if (isMobileViewerLayout()) return false;
  if (!viMediaBtn || !els.viewer || els.viewer.classList.contains('hidden')) return false;
  try {
    positionViewerInfoTrigger(true);
    viMediaBtn.style.willChange = 'transform, opacity';
    viMediaBtn.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;
    viMediaBtn.style.transform = `translateX(${Math.round(Number(offsetX) || 0)}px)`;
    viMediaBtn.style.opacity = '0';
    return true;
  } catch {
    return false;
  }
}

function prepareViewerInfoButtonSlideIn(offsetX) {
  if (!viMediaBtn || !els.viewer || els.viewer.classList.contains('hidden')) return false;
  try {
    positionViewerInfoTrigger();
    viMediaBtn.style.willChange = 'transform, opacity';
    viMediaBtn.style.transition = 'none';
    viMediaBtn.style.transform = `translateX(${Math.round(Number(offsetX) || 0)}px)`;
    viMediaBtn.style.opacity = '0';
    return true;
  } catch {
    return false;
  }
}

function runViewerInfoButtonSlideIn(duration) {
  if (!viMediaBtn || !els.viewer || els.viewer.classList.contains('hidden')) return;
  viMediaBtn.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;
  viMediaBtn.style.transform = 'translateX(0)';
  viMediaBtn.style.opacity = '1';
}

function finishViewerInfoButtonSlideAnimation() {
  if (!viMediaBtn) return;
  try {
    viMediaBtn.style.transition = '';
    viMediaBtn.style.transform = '';
    viMediaBtn.style.opacity = '';
    viMediaBtn.style.willChange = '';
    positionViewerInfoTrigger();
  } catch {}
}

function animateViewerSlideTransition(step, applyUpdate) {
  if (!els.viewer || els.viewer.classList.contains('hidden')) {
    applyUpdate();
    return;
  }
  const fromEl = getActiveViewerMediaElement();
  if (!fromEl) {
    applyUpdate();
    return;
  }

  const duration = 180;
  const sourceGeneration = viewerVideoSourceGeneration;
  const distance = Math.min(Math.round(window.innerWidth * 0.22), 160);
  const outX = step > 0 ? -distance : distance;
  const inStartX = step > 0 ? distance : -distance;
  const animateInfoPanel = beginViewerInfoSlideOut(outX, duration);
  const animateInfoButton = beginViewerInfoButtonSlideOut(outX, duration);
  viewerInfoPositionLocked = true;

  fromEl.style.willChange = 'transform, opacity';
  fromEl.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;
  fromEl.style.transform = `translateX(${outX}px)`;
  fromEl.style.opacity = '0';

  window.setTimeout(() => {
    if (sourceGeneration !== viewerVideoSourceGeneration || els.viewer.classList.contains('hidden')) return;
    applyUpdate();
    const targetGeneration = viewerVideoSourceGeneration;
    const infoPanelIn = animateInfoPanel && prepareViewerInfoSlideIn(inStartX);
    const infoButtonIn = animateInfoButton && prepareViewerInfoButtonSlideIn(inStartX);
    const toEl = getActiveViewerMediaElement();
    if (!toEl) {
      cleanupViewerMediaAnimation();
      finishViewerInfoSlideAnimation();
      finishViewerInfoButtonSlideAnimation();
      scheduleViewerInfoPosition();
      viewerTransitionRunning = false;
      return;
    }

    toEl.style.willChange = 'transform, opacity';
    toEl.style.transition = 'none';
    toEl.style.transform = `translateX(${inStartX}px)`;
    toEl.style.opacity = '0';

    requestAnimationFrame(() => {
      if (targetGeneration !== viewerVideoSourceGeneration) return;
      toEl.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;
      toEl.style.transform = 'translateX(0)';
      toEl.style.opacity = '1';
      if (infoPanelIn) runViewerInfoSlideIn(duration);
      if (infoButtonIn) runViewerInfoButtonSlideIn(duration);
      // Start cleanup timing only after the incoming frame actually starts.
      window.setTimeout(() => {
        if (targetGeneration !== viewerVideoSourceGeneration) return;
        cleanupViewerMediaAnimation();
        finishViewerInfoSlideAnimation();
        finishViewerInfoButtonSlideAnimation();
        scheduleViewerInfoPosition();
        viewerTransitionRunning = false;
        if (viewerPendingStep !== 0) {
          const pending = viewerPendingStep;
          viewerPendingStep = 0;
          nextViewer(pending);
        }
      }, duration + 30);
    });
  }, duration);
}

function openViewer(index, preview = null) {
  viewerZoom.reset();
  const items = getViewerItems();
  state.selectedIndex = index;
  const it = items[index];
  if (!it || !it.original_url) return;
  try {
    const pid = Number(it.id || 0);
    if (Number.isFinite(pid) && pid > 0) state.selectedId = pid;
  } catch {}
  if (!els.viewer) return;
  els.viewer.classList.remove('viewer-landscape');
  // Toggle media elements
  if (els.viewerImg) {
    els.viewerImg.setAttribute('draggable', 'false');
    els.viewerImg.style.display = it.is_video ? 'none' : 'block';
    if (!it.is_video) {
      viewerImagePresenter.show(it, preview);
    } else {
      viewerImagePresenter.clear();
    }
  }
  if (els.viewerVideo) {
    els.viewerVideo.setAttribute('draggable', 'false');
    els.viewerVideo.onloadedmetadata = () => {
      try { positionViewerInfoPanel(); positionViewerInfoTrigger(); } catch {}
      updateViewerLandscapeClass(it);
    };
    els.viewerVideo.style.display = it.is_video ? 'block' : 'none';
    try { els.viewerVideo.pause(); } catch(_) {}
    if (it.is_video) {
      if (it.thumb_url) els.viewerVideo.setAttribute('poster', it.thumb_url);
      else els.viewerVideo.removeAttribute('poster');
      els.viewerVideo.src = it.original_url;
      try { els.viewerVideo.load(); } catch(_) {}
    } else {
      els.viewerVideo.removeAttribute('src');
      els.viewerVideo.removeAttribute('poster');
      try { els.viewerVideo.load(); } catch(_) {}
    }
  }
  updateViewerLandscapeClass(it);
  els.viewer.classList.toggle('viewer-video', !!it.is_video);
  const viewerWasHidden = els.viewer.classList.contains('hidden');
  els.viewer.classList.remove("hidden");
  if (viewerWasHidden) els.viewer.classList.remove('viewer-controls-visible');
  document.body.classList.add('viewer-scroll-lock');
  prepareViewerVideoPlayback();
  try {
    requestAnimationFrame(() => {
      positionViewerInfoPanel();
      positionViewerInfoTrigger();
      updateViewerFaceBoxes();
    });
  } catch {}
  // Keep the next 10 and previous 10 images/videos ready in the browser cache.
  viewerMediaPreloader.update(items, index);
  viewerPager.prefetch();
  // Populate slide-out info with the current item's metadata
  try {
    const title = (it.filename || it.rel_path || "-");
    const dateParts = fmtDateParts(it.captured_at || it.modified_fs || it.created_fs);
    const dims = it.width && it.height ? `${it.width} × ${it.height}` : "-";
    const dev = it.device_label || [it.camera_make, it.camera_model].filter(Boolean).join(" ");
    const lens = it.lens_label || it.lens_model || "-";
    const gps = (it.gps_lat!=null && it.gps_lon!=null) ? `${Number(it.gps_lat).toFixed(5)}, ${Number(it.gps_lon).toFixed(5)}` : (it.gps_name || "-");
    const uploader = String(it && it.uploaded_by ? it.uploaded_by : '').trim();
    const caption = _formatAiCaptionText(it);
    const tags = _formatAiTagsText(it);
    const conversion = _getItemConversionInfo(it);
    const dl = (it.download_url || it.original_url || '#');
    const q = (id) => document.getElementById(id);
    const setText = (id, value) => {
      const el = q(id);
      if (el) el.textContent = String(value == null ? '-' : value);
    };
    setText('viTitle', title);
    setText('viDate', dateParts.date);
    setText('viTime', dateParts.time);
    setText('viSize', fmtBytes(it.file_size));
    setText('viDims', dims);
    setText('viDevice', dev || '-');
    setText('viLens', lens);
    setText('viGps', gps);
    setText('viUploader', uploader || '—');
    setText('viCaption', caption);
    setText('viTags', tags);
    try { const viCaption = q('viCaption'); if (viCaption) viCaption.title = caption === '-' ? '' : caption; } catch {}
    try { const viTags = q('viTags'); if (viTags) viTags.title = tags; } catch {}
    const convRow = q('viConvertedRow');
    if (convRow) convRow.classList.toggle('hidden', !conversion.converted);
    setText('viConverted', conversion.converted ? conversion.label : '—');
    try {
      const geo = (it.metadata_json && it.metadata_json.geo) ? it.metadata_json.geo : {};
      setText('viCountry', geo.country || '-');
      setText('viCity', geo.city || '-');
    } catch {}
    renderWeatherInfo(it);
    const viDL = q('viDownload'); if (viDL) viDL.href = dl;
    try { const fbtn = q('viFavoriteBtn'); if (fbtn) fbtn.textContent = it.favorite ? '★' : '☆'; } catch {}
  } catch {}

  // Keep panel + info icon anchored to the active media.
  try { positionViewerInfoPanel(); positionViewerInfoTrigger(); } catch {}
  resetViewerSave();
  const id = Number(it.id);
  const hasOriginalId = Number.isSafeInteger(id) && id > 0;
  els.viewerOpenOrig.classList.toggle('hidden', !hasOriginalId);
  if (hasOriginalId) els.viewerOpenOrig.href = `/api/photos/${id}/original`;
  else els.viewerOpenOrig.removeAttribute('href');
  els.viewerOpenOrig.title = tr('viewer_save');
  els.viewerOpenOrig.setAttribute('aria-label', els.viewerOpenOrig.title);
  els.viewerDelete.title = tr('mapper_ctx_delete');
  els.viewerDelete.setAttribute('aria-label', els.viewerDelete.title);
  els.viewerDelete.classList.toggle('hidden', !viewerCanDelete(it));
  // Capture the displayed file, even if a gallery refresh changes the list.
  els.viewerDelete.onclick = () => confirmViewerDeletion(it);
}
function closeViewer() {
  if (!els.viewer) return;
  resetViewerSave();
  viewerZoom.reset();
  viewerTransitionRunning = false;
  viewerPendingStep = 0;
  els.viewer.classList.add("hidden");
  els.viewer.classList.remove('viewer-landscape');
  try { const fb = document.getElementById('viewerFaceBoxes'); if (fb) fb.remove(); } catch {}
  document.body.classList.remove('viewer-scroll-lock');
  viewerVideoSourceGeneration += 1;
  viewerVideoManualPlayRequired = false;
  viewerMediaPreloader.clear();
  viewerImagePresenter.clear();
  setViewerVideoPlayOverlayVisible(false);
  if (els.viewerImg) els.viewerImg.removeAttribute("src");
  if (els.viewerVideo) {
    try { els.viewerVideo.pause(); } catch(_) {}
    els.viewerVideo.removeAttribute('src');
    els.viewerVideo.removeAttribute('poster');
    try { els.viewerVideo.load(); } catch(_) {}
  }
}
async function nextViewer(step=1) {
  if (state.selectedIndex < 0) return;
  if (viewerTransitionRunning) {
    viewerPendingStep = step;
    return;
  }
  const sourceGeneration = viewerVideoSourceGeneration;
  viewerTransitionRunning = true;
  const targetIndex = await viewerPager.target(step);
  if (sourceGeneration !== viewerVideoSourceGeneration) return;
  const items = getViewerItems();
  const it = items[targetIndex];
  if (!it || !it.original_url) {
    viewerTransitionRunning = false;
    viewerPendingStep = 0;
    return;
  }
  state.selectedIndex = targetIndex;
  animateViewerSlideTransition(step, () => openViewer(state.selectedIndex));
}

function stopPhotoframeStatusPolling() {
  if (photoframeStatusPollTimer) {
    clearInterval(photoframeStatusPollTimer);
    photoframeStatusPollTimer = null;
  }
}

function isPhotoframeModalOpen() {
  if (state.view !== 'photoframe') return false;
  const ids = ['photoframeCreateModal', 'photoframeShowTokenModal', 'photoframeScopeModal'];
  for (const id of ids) {
    const modal = document.getElementById(id);
    if (modal && !modal.classList.contains('hidden')) return true;
  }
  return false;
}

function startPhotoframeStatusPolling() {
  stopPhotoframeStatusPolling();
  photoframeStatusPollTimer = setInterval(async () => {
    if (state.view !== 'photoframe' || state.photoframeLoading || isPhotoframeModalOpen()) return;
    try {
      await loadPhotoframeStatus();
    } catch {}
  }, PHOTOFRAME_STATUS_POLL_MS);
}

async function loadPhotoframeStatus() {
  if (state.photoframeLoading) return;
  state.photoframeLoading = true;
  state.photoframeError = '';
  if (state.view === 'photoframe' && !isPhotoframeModalOpen()) renderGrid();

  try {
    const res = await fetch('/api/photoframes/status');
    let data = null;
    try {
      const ct = String(res.headers.get('content-type') || '');
      data = ct.includes('application/json') ? await res.json() : null;
    } catch (_) {
      data = null;
    }
    if (!res.ok || !data || !data.ok) {
      const errTxt = (data && data.error) ? String(data.error) : tr('photoframe_status_unknown');
      throw new Error(errTxt);
    }
    state.photoframeItems = Array.isArray(data.items) ? data.items : [];
    state.photoframeCheckedAt = String(data.checked_at || new Date().toISOString());
    state.photoframeSource = String(data.source || 'none');
    state.photoframeConfigPath = String(data.config_path || '');
    state.photoframeLatestVersion = String(data.latest_version || '').trim();
    state.photoframeLatestVersionAt = String(data.latest_version_at || '').trim();
  } catch (e) {
    state.photoframeError = `${tr('photoframe_card_error')}: ${String((e && e.message) || e || tr('photoframe_status_unknown'))}`;
    state.photoframeItems = [];
    state.photoframeCheckedAt = new Date().toISOString();
    state.photoframeLatestVersion = '';
    state.photoframeLatestVersionAt = '';
  } finally {
    state.photoframeLoading = false;
    if (state.view === 'photoframe' && !isPhotoframeModalOpen()) renderGrid();
  }
}

function captureGalleryScrollAnchor() {
  if (!els.grid) return null;
  const cards = Array.from(els.grid.querySelectorAll('.photo-card[data-photo-id]'));
  const visibleCard = cards.find((card) => {
    const rect = card.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < window.innerHeight;
  });
  if (!visibleCard) return { scrollY: window.scrollY, photoId: 0, top: 0 };
  return {
    scrollY: window.scrollY,
    photoId: Number(visibleCard.getAttribute('data-photo-id') || 0),
    top: visibleCard.getBoundingClientRect().top,
  };
}

function restoreGalleryScrollAnchor(anchor, isCurrent = () => true) {
  if (!anchor) return;
  const restore = () => {
    if (!isCurrent()) return;
    const photoId = Number(anchor.photoId || 0);
    const card = photoId > 0 && els.grid
      ? els.grid.querySelector(`.photo-card[data-photo-id="${photoId}"]`)
      : null;
    const targetY = card
      ? Math.max(0, window.scrollY + card.getBoundingClientRect().top - Number(anchor.top || 0))
      : Math.max(0, Number(anchor.scrollY || 0));
    window.scrollTo(0, targetY);
  };
  restore();
  requestAnimationFrame(() => {
    restore();
    requestAnimationFrame(restore);
  });
}

async function loadPhotos(append = false, preserveScroll = false, useCache = false) {
  if (!append && useCache && state.view === 'mapper' && restoreMapperView()) return true;
  if (append && photosLoadPromise) return photosLoadPromise.catch(() => false);
  // Existing refresh calls after edits/uploads stay fresh. Only navigation opts in.
  if (!append && !useCache) galleryDataCache.clear();
  const request = loadPhotosPage(append, preserveScroll, useCache || append);
  photosLoadPromise = request;
  try {
    return await request;
  } catch (error) {
    if (photosLoadPromise === request && error?.name !== 'AbortError') {
      state.photosLoading = false;
      if (state.view === 'mapper') state.mapperPhotosError = 'Kunne ikke hente billeder. Prøv igen.';
      renderGrid();
      showStatus('Kunne ikke hente billeder. Prøv igen.', 'err');
    }
    return false;
  } finally {
    if (photosLoadPromise === request) {
      photosLoadPromise = null;
      state.photosLoading = false;
    }
  }
}

async function loadPhotosPage(append = false, preserveScroll = false, useCache = false) {
  if (state.view === 'photoframe') {
    state.items = [];
    const labels = navLabels();
    const [title, subtitle] = labels[state.view] || ["FjordLens", ""];
    if (els.viewTitle) els.viewTitle.textContent = title;
    if (els.viewSubtitle) els.viewSubtitle.textContent = subtitle;
    renderGrid();
    return;
  }

  const requestSequence = ++photosRequestSequence;
  if (state.view === 'mapper') state.mapperPhotosError = '';
  const appendStart = append ? (state.items || []).length : 0;
  photosAbortController?.abort();
  const controller = new AbortController();
  photosAbortController = controller;
  const requestedView = String(state.view || '');
  const requestedCamera = state.cameraModel;
  const requestedMapperPath = requestedView === 'mapper'
    ? _normalizeMapperPath(state.mapperPath || '')
    : '';
  const requestIsCurrent = () => (
    requestSequence === photosRequestSequence
    && String(state.view || '') === requestedView
    && (requestedView !== 'kameraer' || state.cameraModel === requestedCamera)
    && (requestedView !== 'mapper' || _normalizeMapperPath(state.mapperPath || '') === requestedMapperPath)
  );

  // All photo grids use bounded pages. Folder discovery is a separate request.
  const pagedView = isPagedGalleryView(state.view);
  if (!append) {
    state.photosTotalItems = null;
    state.photosPageOffset = 0;
    state.photosHasMore = false;
  }
  const qs = new URLSearchParams({
    q: state.q,
    view: state.view,
    sort: state.view === 'mapper' ? _normalizeMapperSort(state.mapperSort) : state.sort,
    folder: state.view === 'mapper' ? (state.mapperPath || "") : (state.folder || ""),
    search_lang: state.searchLanguage || 'da',
  });
  if (state.view === 'mapper') {
    qs.set('direct', state.q.trim() ? '0' : '1');
    qs.set('offset', String(state.photosPageOffset || 0));
    qs.set('limit', String(estimateMapperPageLimit(append)));
  } else if (pagedView) {
    qs.set('offset', String(state.photosPageOffset || 0));
    qs.set('limit', String(estimateMapperPageLimit(append)));
  }
  if (pagedView) qs.set('browse', '1');
  if (pagedView && !append) qs.set('include_total', '1');
  if (state.view === 'kameraer' && state.cameraModel) qs.set('camera', state.cameraModel);
  const cameraOverview = state.view === 'kameraer' && !state.cameraModel;
  appendPersonSearchParams(qs);
  const photoUrl = `${cameraOverview ? '/api/cameras' : '/api/photos'}?${qs.toString()}`;

  state.photosLoading = true;
  const cacheKey = galleryCacheKey(photoUrl);
  const cacheGeneration = galleryDataCache.generation();
  let data = pagedView && useCache ? galleryDataCache.get(cacheKey) : null;
  let res = { ok: true };
  if (!data) {
    res = await fetch(photoUrl, { signal: controller.signal });
    if (!requestIsCurrent()) return;
    try {
      const ct = String(res.headers.get('content-type') || '');
      data = ct.includes('application/json') ? await res.json() : null;
    } catch (_) {
      data = null;
    }
    if (pagedView && res.ok && data && !data.error && requestIsCurrent()) {
      galleryDataCache.set(cacheKey, data, cacheGeneration);
    }
  }
  if (!requestIsCurrent()) return;
  if (!data || !res.ok || data.error) {
    const text = await res.text().catch(()=> '');
    console.warn('photos non-JSON svar', { status: res.status, text: text?.slice(0, 200) });
    showStatus(data && data.error ? `Kunne ikke hente billeder: ${data.error}` : 'Kunne ikke hente billeder. Prøv igen.', 'err');
    throw new Error(data?.error || 'photos_failed');
  } else {
    const incoming = Array.isArray(data.items) ? data.items : [];
    state.noFolderAccess = data.no_folder_access === true;
    if (cameraOverview) state.cameras = Array.isArray(data.cameras) ? data.cameras : [];
    if (append) state.items = (state.items || []).concat(incoming);
    else state.items = incoming;
    state.photosHasMore = !!data.has_more;
    if (data.total != null && Number.isFinite(Number(data.total))) {
      state.photosTotalItems = Math.max(0, Number(data.total));
    }
    if (state.view === 'mapper' && data.total !== null && typeof data.total !== 'undefined' && Number.isFinite(Number(data.total))) {
      state.mapperTotalItems = Math.max(0, Number(data.total));
    } else if (state.view === 'mapper' && !append) {
      state.mapperTotalItems = null;
    }
    if (pagedView) {
      const used = incoming.length;
      const nextOffset = Number(data.next_offset);
      state.photosPageOffset = Number.isFinite(nextOffset) && nextOffset >= 0
        ? nextOffset
        : ((state.photosPageOffset || 0) + used);
    }
    if (!append && state.view === 'mapper') {
      handleMapperDiskSyncStatus(data.disk_sync);
    }
  }
  if (!requestIsCurrent()) return;
  state.photosLoading = false;

  const labels = navLabels();
  const [title, subtitle] = labels[state.view] || ["FjordLens", ""];
  els.viewTitle.textContent = title;
  els.viewSubtitle.textContent = subtitle;

  els.grid?.setAttribute('aria-busy', 'false');
  if (append && state.view === 'mapper') {
    hydrateMapperItems(appendStart, state.items.slice(appendStart));
    if (state.photosHasMore) expandMapperGhostChunk();
    else {
      els.grid.querySelectorAll('.mapper-ghost-card').forEach(node => node.remove());
      state.mapperGhostCapacity = state.items.length;
    }
    setupMapperGhostLoading();
    renderStats();
    return;
  }
  if (append && pagedView) {
    appendGalleryPage(state.items.slice(appendStart));
    return;
  }
  const scrollAnchor = (preserveScroll && !append) ? captureGalleryScrollAnchor() : null;
  renderGrid();
  restoreGalleryScrollAnchor(scrollAnchor);
}

async function loadPeople(useCache = true) {
  closePersonRenameMenu();
  try {
    const cacheKey = state.showHiddenPeople ? 'hidden:1' : 'hidden:0';
    const now = Date.now();
    if (useCache && state._peopleCache && state._peopleCache.key === cacheKey && (now - (state._peopleCache.ts || 0) < 60000)) {
      state.people = Array.isArray(state._peopleCache.items) ? state._peopleCache.items : [];
    } else {
      const url = state.showHiddenPeople ? '/api/people?include_hidden=1' : '/api/people';
      const res = await fetch(url);
      const data = await res.json();
      state.people = data.items || [];
      state._peopleCache = { key: cacheKey, items: state.people.slice(), ts: now };
    }
  } catch { state.people = []; }
  // Update headings for People view
  const labels = navLabels();
  const [title, subtitle] = labels['personer'] || ["Personer", ""];
  if (els.viewTitle) els.viewTitle.textContent = title;
  if (els.viewSubtitle) els.viewSubtitle.textContent = subtitle;
  renderGrid();
}

async function loadPersonPhotos(pid, name, append = false) {
  const appendStart = append ? state.items.length : 0;
  try {
    const url = (pid === 'unknown') ? '/api/people/unknown/photos-faces' : `/api/people/${pid}/photos`;
    const offset = append ? Math.max(0, Number(state.photosPageOffset || 0)) : 0;
    const limit = Math.max(1, Number(estimateMapperPageLimit(append) || 60));
    const res = await fetch(`${url}?offset=${offset}&limit=${limit}`);
    const data = await res.json();
    const incoming = Array.isArray(data.items) ? data.items : [];
    state.items = append ? [...state.items, ...incoming] : incoming;
    state.photosHasMore = !!data.has_more;
    state.photosPageOffset = Number.isFinite(Number(data.next_offset))
      ? Number(data.next_offset)
      : offset + incoming.length;
    state.personView = { mode: 'photos', personId: pid, personName: name };
    _syncRouteStateToUrl();
  } catch {
    if (!append) state.items = [];
    state.photosHasMore = false;
  }
  if (append) {
    els.grid?.querySelectorAll('[data-gallery-sentinel]').forEach(node => node.remove());
    const fragment = document.createDocumentFragment();
    state.items.slice(appendStart).forEach(item => appendCardTo(item, fragment));
    const personGrid = els.grid?.querySelector('.timeline-grid');
    personGrid?.append(fragment);
    appendPhotoLoadMoreButton('personPhotosLoadMoreBtn', 'personer', () => loadPersonPhotos(
      state.personView.personId,
      state.personView.personName,
      true,
    ));
    renderStats();
  } else {
    renderGrid();
  }
}

async function fetchUploadDestinationConfig(destination = null) {
  let url = '/api/settings/upload-destination';
  if (destination) url += `?destination=${encodeURIComponent(destination)}`;
  const res = await fetch(url);
  let data;
  try {
    const ct = String(res.headers.get('content-type') || '');
    data = ct.includes('application/json') ? await res.json() : null;
  } catch (_) {
    data = null;
  }
  if (!data) {
    // Fald tilbage: undgå at crashe hvis backend sender HTML (fx login/fejlside)
    const text = await res.text().catch(()=> '');
    console.warn('upload-destination non-JSON svar', { status: res.status, text: text?.slice(0, 200) });
    data = { ok: false, error: 'invalid_json', note: 'non-json', status: res.status };
  }
  return { res, data };
}

const uploadUiState = {
  totalFiles: 0,
  totalBytes: 0,
  processedFiles: 0,
  processedBytes: 0,
  failedFiles: 0,
  currentFileName: '',
  currentPhaseLabel: '',
  currentLoaded: 0,
  currentTotal: 0,
  workflowMode: 'gentle',
  processStatus: null,
  collapsed: false,
  transferLastSampleBytes: 0,
  transferLastProgressAt: 0,
  transferRateBps: 0,
  transferSamples: [],
};

let uploadOverlayHideTimer = null;
let uploadMonitorHideTimer = null;
let mobileUploadsHideTimer = null;

function scheduleUploadMonitorAutoHide(delayMs = 10000) {
  try {
    if (!els.uploadMonitor) return;
    if (uploadMonitorHideTimer) { window.clearTimeout(uploadMonitorHideTimer); uploadMonitorHideTimer = null; }
    uploadMonitorHideTimer = window.setTimeout(() => {
      try {
        els.uploadMonitor.style.transition = 'opacity .35s ease';
        els.uploadMonitor.style.opacity = '0';
        window.setTimeout(()=>{
          try {
            els.uploadMonitor.classList.add('hidden');
            els.uploadMonitor.style.opacity = '';
            els.uploadMonitor.style.transition = '';
          } catch {}
        }, 380);
      } catch {}
      uploadMonitorHideTimer = null;
    }, Math.max(0, Number(delayMs || 0)));
  } catch {}
}
let activeTusUpload = null;
let uploadStopRequested = false;
let uploadWasStopped = false;
let uploadTransferActive = false;
let uploadLiveRefreshBusy = false;
let uploadLiveRefreshAt = 0;
let uploadImmediateRevealDone = false;
let uploadQueuePumpRunning = false;
let uploadBatchSeq = 0;
let uploadSessionSavedTotal = 0;
let uploadTransferHeartbeatTimer = null;
let directUploadPostprocessPollActive = false;
let directUploadPostprocessUiActive = false;
let mapperDiskSyncWatcherTimer = null;
let mapperDiskSyncWatcherBusy = false;

async function setUploadTransferState(active, newBatch = false) {
  try {
    const response = await fetch('/api/upload/transfer-state', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !!active, new_batch: newBatch }),
    });
    if (newBatch && !response.ok) {
      const data = await response.json().catch(() => ({}));
      window.alert(data.error || 'Upload er midlertidigt utilgængelig. Vent 5–10 minutter, og prøv igen.');
      return false;
    }
    return response.ok;
  } catch {
    if (newBatch) window.alert('Kan ikke kontakte FjordLens. Vent 5–10 minutter, og prøv igen.');
    return false;
  }
}

function startUploadTransferHeartbeat() {
  if (uploadTransferHeartbeatTimer) {
    window.clearInterval(uploadTransferHeartbeatTimer);
    uploadTransferHeartbeatTimer = null;
  }
  setUploadTransferState(true).catch(() => {});
  uploadTransferHeartbeatTimer = window.setInterval(() => {
    if (!uploadQueuePumpRunning && !isUploadRunning()) {
      stopUploadTransferHeartbeat().catch(() => {});
      return;
    }
    setUploadTransferState(true).catch(() => {});
  }, 15000);
}

async function stopUploadTransferHeartbeat() {
  if (uploadTransferHeartbeatTimer) {
    window.clearInterval(uploadTransferHeartbeatTimer);
    uploadTransferHeartbeatTimer = null;
  }
  await setUploadTransferState(false);
}
const uploadQueue = [];
const uploadMonitorItemsByKey = new Map();
const UPLOAD_RESUME_DRAFT_KEY = 'fjordlens.upload.resumeDraft.v1';
const UPLOAD_RESUME_DRAFT_TTL_MS = 12 * 60 * 60 * 1000;
// People view: guard timers and concurrency for face-crop polling
let peopleRenderEpoch = 0;
let activeFacePolls = 0;
const MAX_ACTIVE_FACE_POLLS = 6;

function _uploadFileSignature(file) {
  return [
    String(file && file.name ? file.name : ''),
    String(Number(file && file.size ? file.size : 0)),
    String(Number(file && file.lastModified ? file.lastModified : 0)),
  ].join('|');
}

function _normalizeUploadDraft(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const now = Date.now();
  const createdAt = Number(raw.createdAt || 0);
  const updatedAt = Number(raw.updatedAt || createdAt || now);
  if (!createdAt || (now - updatedAt) > UPLOAD_RESUME_DRAFT_TTL_MS) return null;
  const pending = Array.isArray(raw.pending)
    ? raw.pending.map((v) => String(v || '').trim()).filter(Boolean)
    : [];
  if (!pending.length) return null;
  return {
    destination: String(raw.destination || ''),
    subdir: String(raw.subdir || ''),
    pending,
    createdAt,
    updatedAt,
  };
}

function _readUploadResumeDraft() {
  try {
    const raw = window.localStorage.getItem(UPLOAD_RESUME_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const normalized = _normalizeUploadDraft(parsed);
    if (!normalized) {
      window.localStorage.removeItem(UPLOAD_RESUME_DRAFT_KEY);
      return null;
    }
    return normalized;
  } catch {
    return null;
  }
}

function _writeUploadResumeDraft(draft) {
  const normalized = _normalizeUploadDraft(draft);
  if (!normalized) {
    try { window.localStorage.removeItem(UPLOAD_RESUME_DRAFT_KEY); } catch {}
    return;
  }
  try {
    window.localStorage.setItem(UPLOAD_RESUME_DRAFT_KEY, JSON.stringify(normalized));
  } catch {}
}

function _clearUploadResumeDraft() {
  try { window.localStorage.removeItem(UPLOAD_RESUME_DRAFT_KEY); } catch {}
}

function _queueUploadDraftFiles(files, destination = '', subdir = '') {
  const existing = _readUploadResumeDraft();
  const sameTarget = !!existing
    && String(existing.destination || '') === String(destination || '')
    && String(existing.subdir || '') === String(subdir || '');
  const pending = sameTarget ? Array.from(existing.pending || []) : [];
  const set = new Set(pending);
  for (const file of (files || [])) {
    set.add(_uploadFileSignature(file));
  }
  _writeUploadResumeDraft({
    destination: String(destination || ''),
    subdir: String(subdir || ''),
    pending: Array.from(set),
    createdAt: sameTarget && existing ? Number(existing.createdAt || Date.now()) : Date.now(),
    updatedAt: Date.now(),
  });
}

function _markUploadDraftFileDone(file) {
  const draft = _readUploadResumeDraft();
  if (!draft) return;
  const sig = _uploadFileSignature(file);
  const pending = (draft.pending || []).filter((v) => v !== sig);
  if (!pending.length) {
    _clearUploadResumeDraft();
    return;
  }
  _writeUploadResumeDraft({
    destination: draft.destination,
    subdir: draft.subdir,
    pending,
    createdAt: Number(draft.createdAt || Date.now()),
    updatedAt: Date.now(),
  });
}

function _announceUploadResumeDraftIfNeeded() {
  const draft = _readUploadResumeDraft();
  if (!draft || !(draft.pending || []).length) return;
  const pathTxt = String(draft.subdir || '').trim() || 'root';
  showStatus(
    `Upload kan genoptages: vælg de samme ${draft.pending.length} fil(er) igen (${pathTxt}) for at fortsætte via TUS.`,
    'ok'
  );
}

function _maybeAnnounceAutoResumeForBatch(files, destination = '', subdir = '') {
  const draft = _readUploadResumeDraft();
  if (!draft) return;
  if (String(draft.destination || '') !== String(destination || '')) return;
  if (String(draft.subdir || '') !== String(subdir || '')) return;
  const pending = new Set((draft.pending || []).map((v) => String(v || '').trim()).filter(Boolean));
  if (!pending.size) return;
  let matched = 0;
  for (const file of (files || [])) {
    if (pending.has(_uploadFileSignature(file))) matched += 1;
  }
  if (matched > 0) {
    showStatus(`Genoptager upload via TUS for ${matched} fil(er)…`, 'ok');
  }
}

function shouldWarnOnPageLeaveDuringUpload() {
  // Only browser-held transfers/queued files are lost on navigation. Saved
  // resume drafts and server-side postprocessing can survive a page reload.
  return isUploadRunning() || uploadQueue.length > 0;
}

window.addEventListener('beforeunload', (event) => {
  if (!shouldWarnOnPageLeaveDuringUpload()) return;
  // Browsers ignore custom text, but setting returnValue triggers a confirmation dialog.
  event.preventDefault();
  event.returnValue = '';
});

async function maybeRefreshPhotosDuringPostprocess(force = false) {
  // Do not refresh the grid during raw upload transfer to avoid showing
  // any new/partial items before metadata/thumb phases begin.
  if (!force && isUploadRunning()) return;
  if (!(state.view === 'mapper' || state.view === 'timeline')) return;
  if (uploadLiveRefreshBusy) return;
  const now = Date.now();
  if (!force && (now - uploadLiveRefreshAt) < 2500) return;
  uploadLiveRefreshBusy = true;
  uploadLiveRefreshAt = now;
  try {
    await loadPhotos(false, true);
  } catch {}
  uploadLiveRefreshBusy = false;
}

function _syncCount(value) {
  const n = Number(value || 0);
  return Number.isFinite(n) ? Math.max(0, n) : 0;
}

function applyDirectPostprocessStatusToUploadUi(status) {
  if (isUploadRunning() || uploadQueuePumpRunning || uploadPostprocessResumeActive) return;
  const src = (status && typeof status === 'object') ? status : {};
  const stageTotal = _syncCount(src.stage_total);
  const stageDone = _syncCount(src.stage_processed);
  const overallTotal = _syncCount(src.overall_total);
  const overallDone = _syncCount(src.overall_processed);
  const pending = _syncCount(src.pending);
  const total = overallTotal || stageTotal || overallDone || stageDone || pending || 0;
  const done = Math.min(total || overallDone || stageDone || 0, overallDone || stageDone || 0);
  uploadUiState.totalFiles = Math.max(Number(uploadUiState.totalFiles || 0), total || done || 0);
  uploadUiState.processedFiles = Math.max(0, Math.min(uploadUiState.totalFiles || done || 0, done));
  uploadUiState.totalBytes = 0;
  uploadUiState.processedBytes = 0;
  uploadUiState.failedFiles = 0;
  uploadUiState.workflowMode = String(src.workflow_mode || uploadUiState.workflowMode || 'gentle').toLowerCase();
  uploadUiState.processStatus = (src.process_status && typeof src.process_status === 'object') ? src.process_status : null;
  const useParallel = uploadUiState.workflowMode === 'aggressive' && !!uploadUiState.processStatus;
  uploadUiState.currentPhaseLabel = useParallel ? tr('tab_upload_workflow') : postprocessPhaseLabel(src.phase);
  uploadUiState.currentFileName = useParallel ? tr('upload_workflow_running') : (shortRelName(src.current_rel) || 'Arbejder…');
  uploadUiState.currentLoaded = uploadUiState.processedFiles;
  uploadUiState.currentTotal = uploadUiState.totalFiles;
  directUploadPostprocessUiActive = true;
  renderUploadMonitor();
}

function clearDirectPostprocessUploadUi() {
  if (!directUploadPostprocessUiActive) return;
  directUploadPostprocessUiActive = false;
  uploadUiState.totalFiles = 0;
  uploadUiState.totalBytes = 0;
  uploadUiState.processedFiles = 0;
  uploadUiState.processedBytes = 0;
  uploadUiState.failedFiles = 0;
  uploadUiState.currentFileName = '';
  uploadUiState.currentPhaseLabel = '';
  uploadUiState.currentLoaded = 0;
  uploadUiState.currentTotal = 0;
  uploadUiState.workflowMode = 'gentle';
  uploadUiState.processStatus = null;
  renderUploadMonitor();
}

async function pollDirectUploadPostprocessStatus(forceShow = false) {
  if (directUploadPostprocessPollActive) return;
  directUploadPostprocessPollActive = true;
  try {
    let sawRunning = false;
    const deadline = Date.now() + (24 * 60 * 60 * 1000);
    while (Date.now() < deadline) {
      const status = await readUploadPostprocessStatus('/api/upload/direct-postprocess/status', deadline);

      const pending = _syncCount(status.pending);
      if (status.running || pending > 0) {
        sawRunning = true;
        applyDirectPostprocessStatusToUploadUi(status);
        // No grid refresh while postprocess is running - a single refresh
        // happens below once everything is done (avoids flicker/scroll jumps).
        await new Promise((resolve) => window.setTimeout(resolve, uploadPostprocessPollDelayMs(status)));
        continue;
      }

      if (sawRunning || forceShow) {
        clearDirectPostprocessUploadUi();
        await maybeRefreshPhotosDuringPostprocess(true);
      }
      return;
    }
  } catch {
    return;
  } finally {
    directUploadPostprocessPollActive = false;
  }
}

function handleMapperDiskSyncStatus(sync) {
  if (state.view !== 'mapper' || !sync || typeof sync !== 'object') return;
  const queued = _syncCount(sync.postprocess_queued);
  const unsettled = _syncCount(sync.unsettled);
  if (Array.isArray(sync.preview_folders) && sync.preview_folders.length) invalidateStoredFolderPreviews(sync.preview_folders);
  if (queued > 0 || sync.skipped === 'running') {
    pollDirectUploadPostprocessStatus(queued > 0).catch(() => {});
  }
  if (unsettled > 0) {
    window.setTimeout(() => {
      // Skip while upload/postprocess is active - the postprocess flows do a
      // single grid refresh when they finish.
      if (directUploadPostprocessPollActive || uploadPostprocessResumeActive) return;
      if (isUploadRunning() || uploadQueuePumpRunning) return;
      if (state.view === 'mapper' && !state.photosLoading) {
        loadPhotos(false, true).catch(() => {});
      }
    }, 1800);
  }
}

async function checkMapperDiskSyncNow() {
  if (mapperDiskSyncWatcherBusy) return;
  if (state.view !== 'mapper') return;
  if (state.photosLoading || isUploadRunning() || uploadQueuePumpRunning) return;
  mapperDiskSyncWatcherBusy = true;
  const requestedPath = state.mapperPath || '';
  const navigation = viewNavigationSequence;
  try {
    const qs = new URLSearchParams({
      folder: state.mapperPath || '',
      direct: '1',
    });
    const res = await fetch(`/api/upload/folder-sync/status?${qs.toString()}`, { cache: 'no-store' });
    const data = await res.json().catch(() => ({}));
    if (state.view !== 'mapper' || (state.mapperPath || '') !== requestedPath || navigation !== viewNavigationSequence) return;
    if (!res.ok || !data || !data.ok) return;
    const sync = data.disk_sync || {};
    handleMapperDiskSyncStatus(sync);
    const post = (data.postprocess && typeof data.postprocess === 'object') ? data.postprocess : {};
    if (post.running || _syncCount(post.pending) > 0) {
      pollDirectUploadPostprocessStatus(false).catch(() => {});
    }
    const changed = _syncCount(sync.indexed) + _syncCount(sync.missing_removed) + _syncCount(sync.missing_thumbs_removed);
    if (changed > 0) {
      await loadPhotos(false, true);
      try { await loadMapperTools(state.mapperPath || ''); } catch {}
    }
  } catch {
    return;
  } finally {
    mapperDiskSyncWatcherBusy = false;
  }
}

function startMapperDiskSyncWatcher() {
  if (mapperDiskSyncWatcherTimer) return;
  mapperDiskSyncWatcherTimer = window.setInterval(() => {
    checkMapperDiskSyncNow().catch(() => {});
  }, 2200);
}

function hideUploadOverlay() {
  ensureUploadOverlayRefs();
  if (!els.uploadOverlay) return;
  els.uploadOverlay.classList.remove('active', 'upload-ready', 'upload-blocked');
  els.uploadOverlay.classList.add('hidden');
}

function isUploadRunning() {
  return !!uploadTransferActive;
}

function isUploadPostprocessPhase() {
  const phaseKey = String(uploadUiState.currentPhaseLabel || '').toLowerCase();
  return !!phaseKey && phaseKey !== 'uploader';
}

function hasRawUploadWorkQueued() {
  const total = Math.max(0, Number(uploadUiState.totalFiles || 0));
  const processed = Math.max(0, Number(uploadUiState.processedFiles || 0));
  return total > 0 && processed < total;
}

function shouldShowRawUploadMonitor() {
  if (isUploadPostprocessPhase()) return false;
  return isUploadRunning() || uploadQueuePumpRunning || uploadQueue.length > 0 || hasRawUploadWorkQueued();
}

function resetUploadUiState() {
  uploadUiState.totalFiles = 0;
  uploadUiState.totalBytes = 0;
  uploadUiState.processedFiles = 0;
  uploadUiState.processedBytes = 0;
  uploadUiState.failedFiles = 0;
  uploadUiState.currentFileName = '';
  uploadUiState.currentPhaseLabel = '';
  uploadUiState.currentLoaded = 0;
  uploadUiState.currentTotal = 0;
  uploadUiState.workflowMode = 'gentle';
  uploadUiState.processStatus = null;
  uploadUiState.transferLastSampleBytes = 0;
  uploadUiState.transferLastProgressAt = 0;
  uploadUiState.transferRateBps = 0;
  uploadUiState.transferSamples = [];
  uploadMonitorItemsByKey.clear();
}

function formatUploadEta(seconds) {
  // Avoid implying second-level accuracy for a variable network transfer.
  const raw = Math.max(0, Number(seconds || 0));
  const step = raw >= 60 ? 10 : 5;
  const total = Math.ceil(raw / step) * step;
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateUploadTransferEstimate(uploadedBytes) {
  const now = performance.now();
  const uploaded = Math.max(0, Number(uploadedBytes || 0));
  const samples = uploadUiState.transferSamples;
  if (!samples.length || uploaded < uploadUiState.transferLastSampleBytes) {
    uploadUiState.transferSamples = [{ at: now, bytes: uploaded }];
    uploadUiState.transferLastProgressAt = now;
    uploadUiState.transferLastSampleBytes = uploaded;
    uploadUiState.transferRateBps = 0;
    return;
  }
  if (uploaded > uploadUiState.transferLastSampleBytes) {
    uploadUiState.transferLastProgressAt = now;
  }
  uploadUiState.transferLastSampleBytes = uploaded;
  // Sample elapsed time even without progress; UI event frequency must not
  // influence the estimate. Keep an anchor just before the rolling window.
  const sampleElapsedMs = now - samples[samples.length - 1].at;
  if (sampleElapsedMs < 1000) return;
  samples.push({ at: now, bytes: uploaded });
  const cutoff = now - 30000;
  while (samples.length > 2 && samples[1].at <= cutoff) samples.shift();
  const first = samples[0];
  const second = samples[1];
  const startAt = Math.max(first.at, cutoff);
  const startBytes = first.at < cutoff
    ? first.bytes + (second.bytes - first.bytes) * (cutoff - first.at) / (second.at - first.at)
    : first.bytes;
  const elapsed = (now - startAt) / 1000;
  if (elapsed < 10) return;
  const measuredRate = (uploaded - startBytes) / elapsed;
  const previousRate = uploadUiState.transferRateBps;
  // Smooth once, based on elapsed time rather than the number of UI events.
  // Accept slowdowns sooner; require sustained improvement before promising
  // a much earlier finish. The rolling window includes inter-file pauses.
  const timeConstantMs = measuredRate < previousRate ? 5000 : 15000;
  const weight = 1 - Math.exp(-sampleElapsedMs / timeConstantMs);
  uploadUiState.transferRateBps = previousRate > 0
    ? previousRate + weight * (measuredRate - previousRate)
    : measuredRate;
}

function uploadEtaLabel(uploadedBytes) {
  if (!isUploadRunning() || uploadStopRequested) return '';
  const remaining = Math.max(0, Number(uploadUiState.totalBytes || 0) - Number(uploadedBytes || 0));
  if (!remaining) return '';
  if (performance.now() - uploadUiState.transferLastProgressAt >= 10000) {
    return 'Tid tilbage: afventer fremgang\u2026';
  }
  const rate = uploadUiState.transferRateBps;
  if (!(rate > 0)) return 'Tid tilbage: beregner\u2026';
  return `Tid tilbage: ca. ${formatUploadEta(remaining / rate)}`;
}

let uploadEstimateTimer = null;
function syncUploadEstimateTimer() {
  const active = isUploadRunning() && !isUploadPostprocessPhase() && !uploadStopRequested;
  if (active && uploadEstimateTimer === null) {
    uploadEstimateTimer = window.setInterval(() => renderUploadMonitor(), 1000);
  } else if (!active && uploadEstimateTimer !== null) {
    window.clearInterval(uploadEstimateTimer);
    uploadEstimateTimer = null;
  }
}

function setUploadStopButtonState() {
  ensureUploadMonitorRefs();
  if (!els.uploadMonitorStop) return;
  const running = isUploadRunning();
  els.uploadMonitorStop.disabled = !running || uploadStopRequested;
  els.uploadMonitorStop.textContent = uploadStopRequested ? 'Stopper…' : 'Stop upload';
}

function _uploadItemKey(name, index = null) {
  const safeName = String(name || '').trim() || '(ukendt fil)';
  return index === null || index === undefined
    ? safeName
    : `${safeName}::${String(index)}`;
}

function _setUploadMonitorItemProgress(key, pct) {
  const ref = uploadMonitorItemsByKey.get(String(key || ''));
  if (!ref || !ref.progressBar) return;
  const value = Math.max(0, Math.min(100, Number(pct || 0)));
  ref.progressBar.style.width = `${value}%`;
}

function updateUploadMonitorItem(key, ok, detail = '', progressPct = null) {
  const ref = uploadMonitorItemsByKey.get(String(key || ''));
  if (!ref || !ref.statusEl) return;
  ref.statusEl.classList.remove('ok', 'err', 'work');
  ref.statusEl.classList.add(ok === null ? 'work' : (ok ? 'ok' : 'err'));
  ref.statusEl.textContent = String(detail || (ok === null ? 'Arbejder…' : (ok ? 'OK' : 'Fejl')));
  if (progressPct !== null && progressPct !== undefined) {
    _setUploadMonitorItemProgress(key, progressPct);
  }
}

function requestStopUpload() {
  if (!isUploadRunning() || uploadStopRequested) return;
  uploadStopRequested = true;
  uploadWasStopped = true;
  uploadUiState.currentFileName = 'Stopper upload…';
  try {
    if (activeTusUpload && typeof activeTusUpload.abort === 'function') {
      activeTusUpload.abort();
    }
  } catch {}
  setUploadStopButtonState();
  renderUploadMonitor();
}

function renderUploadMonitor() {
  syncUploadEstimateTimer();
  ensureUploadTopStatusRefs();
  ensureUploadMonitorRefs();
  const transferLoaded = uploadTransferActive ? uploadUiState.currentLoaded : 0;
  const processedVisualBytes = Math.min(uploadUiState.totalBytes, uploadUiState.processedBytes + transferLoaded);
  const overallPct = uploadUiState.totalBytes > 0
    ? Math.max(0, Math.min(100, Math.round((processedVisualBytes / uploadUiState.totalBytes) * 100)))
    : 0;
  const isPostprocess = isUploadPostprocessPhase();
  const showRawUploadMonitor = shouldShowRawUploadMonitor();
  const workflowMode = String(uploadUiState.workflowMode || 'gentle').toLowerCase();
  const useMultiTopStatus = isPostprocess && workflowMode === 'aggressive' && !!uploadUiState.processStatus;
  const stagePct = uploadUiState.currentTotal > 0
    ? Math.max(0, Math.min(100, Math.round((uploadUiState.currentLoaded / uploadUiState.currentTotal) * 100)))
    : 0;
  const stageTxt = uploadUiState.currentTotal > 0
    ? `${uploadUiState.currentLoaded}/${uploadUiState.currentTotal}`
    : 'venter…';
  const processStatusSummary = isPostprocess ? summarizeUploadProcessStatus(uploadUiState.processStatus) : '';
  const postprocessLabel = isPostprocess
    ? (processStatusSummary || `${String(uploadUiState.currentPhaseLabel || 'Efterbehandler')} · ${stageTxt} · ${stagePct}%`)
    : '';
  if (isUploadRunning() && !isPostprocess) {
    updateUploadTransferEstimate(processedVisualBytes);
  }
  const etaTxt = !isPostprocess ? uploadEtaLabel(processedVisualBytes) : '';

  if (els.uploadTopStatus) {
    const hasTopStatus = isUploadRunning() || isPostprocess || !!String(uploadUiState.currentFileName || '').trim();
    if (hasTopStatus) {
      if (els.uploadTopStatusBar) els.uploadTopStatusBar.classList.remove('indeterminate');
      if (useMultiTopStatus && renderUploadTopProcessStatus(uploadUiState.processStatus)) {
        if (els.uploadTopStatusLabel) els.uploadTopStatusLabel.textContent = '';
        if (els.uploadTopStatusBar) els.uploadTopStatusBar.style.width = '0%';
      } else {
        clearUploadTopProcessStatus();
        const activePct = isPostprocess ? stagePct : overallPct;
        const visibleProcessed = Math.max(0, Math.min(uploadUiState.totalFiles, uploadUiState.processedFiles));
        const phaseLabel = directUploadPostprocessUiActive
          ? `Baggrund · ${uploadUiState.currentPhaseLabel}`
          : uploadUiState.currentPhaseLabel;
        const topLabel = isPostprocess
          ? `${phaseLabel} · ${stageTxt} · ${activePct}%`
          : `Uploader · ${visibleProcessed}/${uploadUiState.totalFiles} · ${activePct}%${etaTxt ? ` · ${etaTxt.replace(/^tid tilbage:\s*/i, '')}` : ''}`;
        els.uploadTopStatus.classList.remove('hidden');
        if (els.uploadTopStatusLabel) els.uploadTopStatusLabel.textContent = topLabel;
        if (els.uploadTopStatusBar) els.uploadTopStatusBar.style.width = `${activePct}%`;
      }
    } else if (!renderBackgroundWorkStatus()) {
      clearUploadTopProcessStatus();
      els.uploadTopStatus.classList.add('hidden');
      if (els.uploadTopStatusBar) els.uploadTopStatusBar.style.width = '0%';
      if (els.uploadTopStatusLabel) els.uploadTopStatusLabel.textContent = 'Upload: Klar';
    }
  }

  // Update compact mobile status bar and badge
  try {
    const remaining = Math.max(0, Number(uploadUiState.totalFiles || 0) - Number(uploadUiState.processedFiles || 0));
    const showMini = (isUploadRunning() || (!isPostprocess && remaining > 0));
    if (els.mobileUploadBar) {
      els.mobileUploadBar.classList.toggle('hidden', !showMini);
      if (els.mobileUploadBarFill) {
        const activePct = isPostprocess ? stagePct : overallPct;
        els.mobileUploadBarFill.style.width = `${activePct}%`;
        if (els.mobileUploadPct) els.mobileUploadPct.textContent = `${activePct}%`;
        if (els.mobileUploadInfo) {
          const visibleProcessed = Math.max(0, Math.min(uploadUiState.totalFiles, uploadUiState.processedFiles));
          els.mobileUploadInfo.textContent = `${visibleProcessed}/${uploadUiState.totalFiles || 0}`;
        }
      }
    }
    // Button visibility: show while active, then linger 10s after done
    const showBtnNow = showMini; // active upload or postprocess
    if (els.mobileUploadsBtn && els.mobileBottomNav) {
      if (showBtnNow) {
        if (mobileUploadsHideTimer) { window.clearTimeout(mobileUploadsHideTimer); mobileUploadsHideTimer = null; }
        if (els.mobileUploadsBtn.classList.contains('hidden')) { els.mobileUploadsBtn.classList.remove('hidden'); void els.mobileUploadsBtn.offsetWidth; }
        els.mobileBottomNav.classList.add('with-uploads');
      } else {
        if (!mobileUploadsHideTimer) {
          mobileUploadsHideTimer = window.setTimeout(() => {
            try { els.mobileBottomNav.classList.remove('with-uploads'); } catch {}
            // After slide-out transition, fully hide to remove from a11y/tab order
            window.setTimeout(() => { try { els.mobileUploadsBtn.classList.add('hidden'); } catch {} }, 300);
            mobileUploadsHideTimer = null;
          }, 10000);
        }
      }
    }
    if (els.mobileUploadsBadge) {
      const badgeCount = Math.max(0, remaining);
      if (badgeCount > 0) {
        els.mobileUploadsBadge.textContent = String(badgeCount);
        els.mobileUploadsBadge.classList.remove('hidden');
      } else {
        els.mobileUploadsBadge.classList.add('hidden');
        els.mobileUploadsBadge.textContent = '0';
      }
    }
  } catch {}

  if (!els.uploadMonitor) return;
  if (!showRawUploadMonitor) {
    els.uploadMonitor.classList.add('hidden');
    try {
      els.uploadMonitor.style.opacity = '';
      els.uploadMonitor.style.transition = '';
    } catch {}
    if (uploadMonitorHideTimer) {
      window.clearTimeout(uploadMonitorHideTimer);
      uploadMonitorHideTimer = null;
    }
    return;
  }
  setUploadStopButtonState();

  if (els.uploadMonitorBar) els.uploadMonitorBar.style.width = `${overallPct}%`;
  if (els.uploadMonitorSummary) {
    const failedTxt = uploadUiState.failedFiles ? ` · fejl: ${uploadUiState.failedFiles}` : '';
    els.uploadMonitorSummary.textContent = isPostprocess
      ? `${postprocessLabel}${failedTxt}`
      : `${uploadUiState.processedFiles}/${uploadUiState.totalFiles} filer · ${fmtBytes(processedVisualBytes)}/${fmtBytes(uploadUiState.totalBytes)} · ${overallPct}%${failedTxt}${etaTxt ? `\n${etaTxt.replaceAll(' ', '\u00A0')}` : ''}`;
  }
  if (els.uploadMonitorCurrent) {
    if (isPostprocess) {
      const currentName = String(uploadUiState.currentFileName || '').trim();
      els.uploadMonitorCurrent.textContent = currentName
        ? `${String(uploadUiState.currentPhaseLabel || 'Efterbehandler')}: ${currentName}`
        : 'Efterbehandling i gang';
    } else if (uploadUiState.currentFileName) {
      const filePct = uploadUiState.currentTotal > 0
        ? Math.max(0, Math.min(100, Math.round((uploadUiState.currentLoaded / uploadUiState.currentTotal) * 100)))
        : 0;
      const phasePrefix = String(uploadUiState.currentPhaseLabel || '').trim() || 'Uploader';
      els.uploadMonitorCurrent.textContent = `${phasePrefix}: ${uploadUiState.currentFileName} (${filePct}%)`;
    } else {
      els.uploadMonitorCurrent.textContent = uploadUiState.totalFiles
        ? 'Upload fuldført'
        : 'Ingen aktiv upload';
    }
  }

  // Auto-hide monitor:
  // - Hide the upload monitor after raw transfer is done; postprocess keeps
  //   showing progress in the top status area.
  // - Else fallback to old behavior (hide 10s after everything done)
  try {
    const transferDone = !isUploadRunning() && uploadUiState.totalFiles > 0;
    if (transferDone) {
      if (!uploadMonitorHideTimer) {
        const delay = 10000; // always wait 10s after transfer completes
        uploadMonitorHideTimer = window.setTimeout(() => {
          if (!els.uploadMonitor) { uploadMonitorHideTimer = null; return; }
          try {
            els.uploadMonitor.style.transition = 'opacity .35s ease';
            els.uploadMonitor.style.opacity = '0';
            window.setTimeout(()=>{
              try {
                els.uploadMonitor.classList.add('hidden');
                els.uploadMonitor.style.opacity = '';
                els.uploadMonitor.style.transition = '';
              } catch {}
            }, 380);
          } catch {}
          uploadMonitorHideTimer = null;
        }, delay);
      }
    } else {
      if (uploadMonitorHideTimer) { window.clearTimeout(uploadMonitorHideTimer); uploadMonitorHideTimer = null; }
    }
  } catch {}
}

function showUploadMonitor() {
  ensureUploadMonitorRefs();
  if (!shouldShowRawUploadMonitor()) return;
  bindUploadMonitorDomEvents();
  if (els.uploadMonitor) {
    els.uploadMonitor.classList.remove('hidden');
    try { els.uploadMonitor.style.opacity = '1'; els.uploadMonitor.style.transition=''; } catch {}
  }
  if (uploadMonitorHideTimer) { window.clearTimeout(uploadMonitorHideTimer); uploadMonitorHideTimer = null; }
  const collapsed = !!uploadUiState.collapsed;
  if (els.uploadMonitor) els.uploadMonitor.classList.toggle('collapsed', collapsed);
  if (els.uploadMonitorToggle) {
    els.uploadMonitorToggle.textContent = collapsed ? 'Vis detaljer' : 'Minimer';
  }
  setUploadStopButtonState();
}

function addUploadMonitorItem(name, ok, detail = '', key = null, progressPct = null) {
  ensureUploadMonitorRefs();
  if (!els.uploadMonitorList) return;
  const li = document.createElement('li');
  li.className = 'upload-monitor-item';
  const safeName = String(name || '').trim() || '(ukendt fil)';
  const itemKey = String(key || _uploadItemKey(safeName));
  const statusClass = ok === null ? 'work' : (ok ? 'ok' : 'err');
  const statusText = ok === null ? 'Arbejder…' : (ok ? 'OK' : 'Fejl');
  li.innerHTML = `
    <div class="upload-monitor-item-top">
      <span class="upload-monitor-item-name" title="${escapeHtml(safeName)}">${escapeHtml(safeName)}</span>
      <span class="upload-monitor-item-status ${statusClass}">${escapeHtml(detail || statusText)}</span>
    </div>
    <div class="upload-monitor-item-progress"><span class="upload-monitor-item-progress-bar" style="width:${Math.max(0, Math.min(100, Number(progressPct || 0)))}%"></span></div>
  `;
  els.uploadMonitorList.insertBefore(li, els.uploadMonitorList.firstChild || null);
  uploadMonitorItemsByKey.set(itemKey, {
    el: li,
    statusEl: li.querySelector('.upload-monitor-item-status'),
    progressBar: li.querySelector('.upload-monitor-item-progress-bar'),
  });
  while (els.uploadMonitorList.children.length > 8) {
    const last = els.uploadMonitorList.lastChild;
    if (!last) break;
    uploadMonitorItemsByKey.forEach((value, k) => {
      if (value && value.el === last) uploadMonitorItemsByKey.delete(k);
    });
    els.uploadMonitorList.removeChild(last);
  }
}

function uploadSingleFile(file, options = {}, onProgress = null) {
  return new Promise((resolve) => {
    const fd = new FormData();
    const safeName = String(file && file.name ? file.name : 'fil');
    fd.append('files', file, safeName);
    fd.append('meta', JSON.stringify([{ name: safeName, lastModified: Number(file && file.lastModified ? file.lastModified : 0) }]));
    const destination = (options && options.destination) ? String(options.destination) : '';
    const subdir = (options && Object.prototype.hasOwnProperty.call(options, 'subdir')) ? String(options.subdir || '') : null;
    if (destination) fd.append('destination', destination);
    if (subdir !== null) fd.append('subdir', subdir);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/upload');
    xhr.onload = () => {
      let payload = {};
      try { payload = JSON.parse(xhr.responseText || '{}'); } catch {}
      const saved = Array.isArray(payload.saved) ? payload.saved.length : 0;
      const errors = Array.isArray(payload.errors) ? payload.errors : [];
      const ok = xhr.status >= 200 && xhr.status < 300 && payload && payload.ok !== false && !(saved <= 0 && errors.length > 0);
      const firstError = errors[0];
      const errorMsg = (payload && payload.error) || (typeof firstError === 'string' ? firstError : (firstError && (firstError.error || firstError.name))) || '';
      resolve({ ok, saved, errorMsg });
    };
    xhr.onerror = () => resolve({ ok: false, saved: 0, errorMsg: 'Netværksfejl' });
    xhr.upload.onprogress = (evt) => {
      if (typeof onProgress === 'function') {
        onProgress(Number(evt && evt.loaded ? evt.loaded : 0), Number(evt && evt.total ? evt.total : 0));
      }
    };
    xhr.send(fd);
  });
}

function hasTusClient() {
  return !!(window.tus && typeof window.tus.Upload === 'function');
}

function postprocessPhaseLabel(phase) {
  const key = String(phase || '').toLowerCase();
  if (key === 'converting') return 'Konverterer RAW/HEIC/MOV';
  if (key === 'metadata') return 'Metadata';
  if (key === 'thumbnails') return 'Thumbnails';
  if (key === 'faces') return 'Ansigtsgenkendelse';
  if (key === 'embeddings') return 'AI embeddings';
  if (key === 'descriptions') return 'AI beskrivelser';
  if (key === 'parallel') return tr('tab_upload_workflow');
  if (key === 'starting') return 'Starter efterbehandling';
  if (key === 'done') return 'Efterbehandling færdig';
  if (key === 'error') return 'Efterbehandling fejl';
  return 'Efterbehandler';
}

function shortRelName(relPath) {
  const rel = String(relPath || '').trim();
  if (!rel) return '';
  const parts = rel.split('/').filter(Boolean);
  return parts.length ? parts[parts.length - 1] : rel;
}

function uploadPostprocessPollDelayMs(statusLike = null) {
  const status = (statusLike && typeof statusLike === 'object') ? statusLike : {};
  const mode = String((status.workflow_mode || uploadUiState.workflowMode || 'gentle')).toLowerCase();
  const phase = String(status.phase || '').toLowerCase();
  const proc = (status.process_status && typeof status.process_status === 'object') ? status.process_status : null;
  if (mode === 'aggressive' && (phase === 'parallel' || phase === 'faces' || !!proc)) {
    return 250;
  }
  return 900;
}

function showUploadCompleteDialog() {
  if (!isMobileSelectionGestureDevice()) return false;
  if (uploadStopRequested || isUploadRunning() || uploadQueue.length
      || uploadUiState.failedFiles || uploadSessionSavedTotal <= 0) return false;
  const dialog = document.getElementById('uploadCompleteDialog');
  if (!dialog) return false;
  const english = String(state.uiLanguage || '').startsWith('en');
  document.getElementById('uploadCompleteTitle').textContent = english ? 'Upload complete' : 'Upload er færdigt';
  document.getElementById('uploadCompleteMessage').textContent = english
    ? 'Your photos will be available once postprocessing is complete.'
    : 'Billederne bliver tilgængelige, når efterbehandlingen er færdig.';
  document.getElementById('uploadCompleteCloseHint').textContent = english
    ? 'You can close your browser now. Postprocessing continues on the server.'
    : 'Du kan godt lukke browseren nu. Efterbehandlingen fortsætter på serveren.';
  if (!dialog.open) dialog.showModal();
  return true;
}

async function readUploadPostprocessStatus(url, deadline) {
  // Losing a status response does not mean the server stopped processing.
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url, {cache: 'no-store', signal: AbortSignal.timeout(10000)});
      if (response.status === 401 || response.status === 403) {
        const error = new Error('Adgang til uploadstatus er ophørt');
        error.accessDenied = true;
        throw error;
      }
      const status = await response.json();
      if (response.ok && status?.ok === true && typeof status.running === 'boolean') return status;
    } catch (error) {
      if (error.accessDenied) throw error;
    }
    await new Promise(resolve => window.setTimeout(resolve, 2500));
  }
  throw new Error('Efterbehandling status timeout');
}

async function runUploadPostprocess(onProgress = null, onStarted = null) {
  const startRes = await fetch('/api/upload/postprocess', { method: 'POST' });
  let startData = {};
  try { startData = await startRes.json(); } catch {}
  if (!startRes.ok || !startData.ok) {
    const msg = (startData && startData.error) ? String(startData.error) : 'Efterbehandling fejlede';
    throw new Error(msg);
  }
  if (typeof onStarted === 'function') onStarted();

  if (!startData.running) {
    return startData.result || {
      ok: true,
      received: 0,
      indexed: 0,
      index_errors: 0,
      faces_enabled: false,
      faces_done: 0,
      faces_errors: 0,
      ai_enabled: false,
      ai_done: 0,
      ai_errors: 0,
      ai_desc_enabled: false,
      ai_desc_done: 0,
      ai_desc_errors: 0,
    };
  }

  const deadline = Date.now() + (24 * 60 * 60 * 1000);
  while (Date.now() < deadline) {
    const statusData = await readUploadPostprocessStatus('/api/upload/postprocess/status', deadline);
    if (statusData.running && typeof onProgress === 'function') {
      onProgress(statusData);
    }
    if (!statusData.running) {
      if (statusData.error) throw new Error(String(statusData.error));
      return statusData.result || {
        ok: true,
        received: 0,
        indexed: 0,
        index_errors: 0,
        faces_enabled: false,
        faces_done: 0,
        faces_errors: 0,
        ai_enabled: false,
        ai_done: 0,
        ai_errors: 0,
        ai_desc_enabled: false,
        ai_desc_done: 0,
        ai_desc_errors: 0,
      };
    }
    await new Promise((resolve) => window.setTimeout(resolve, uploadPostprocessPollDelayMs(statusData)));
  }

  throw new Error('Efterbehandling timeout');
}

// Read-only background monitoring is independent of the browser upload queue.
// A completed transfer, navigation or a failed request must not stop discovery.
let backgroundWorkTimer = null;
let backgroundWorkPolling = false;
const backgroundWorkSnapshots = new Map();
async function pollBackgroundWorkStatus() {
  if (!['admin', 'manager'].includes(state.currentUser?.role)) return;
  if (backgroundWorkPolling) return;
  backgroundWorkPolling = true;
  const sources = [
    ['upload', '/api/upload/postprocess/status', 'tab_upload_workflow'],
    ['direct', '/api/upload/direct-postprocess/status', 'tab_upload_workflow'],
    ['faces', '/api/faces/status', 'upload_proc_faces'],
    ['ai', '/api/ai/status', 'upload_proc_embeddings'],
    ['descriptions', '/api/ai/describe/status', 'upload_proc_descriptions'],
  ];
  try {
    await Promise.all(sources.map(async ([key, url, label]) => {
      try {
        const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(10000) });
        const data = await response.json();
        if (!response.ok || !data?.ok) throw new Error('status_unavailable');
        backgroundWorkSnapshots.set(key, { data, label, stale: false });
      } catch {
        const previous = backgroundWorkSnapshots.get(key);
        if (previous) previous.stale = true;
      } finally {
        // A slow service must not delay progress from the other workers.
        renderBackgroundWorkStatus();
      }
    }));
  } finally {
    backgroundWorkPolling = false;
  }
}

let backgroundWorkVisible = false;
function renderBackgroundWorkStatus() {
  ensureUploadTopStatusRefs();
  if (!els.uploadTopStatus) return false;
  // Browser transfers own the same progress bar while they are active.
  if (isUploadRunning() || isUploadPostprocessPhase()) {backgroundWorkVisible=false;return false;}
  const jobs = [];
  for (const { data, label, stale } of backgroundWorkSnapshots.values()) {
    if (!data.running) continue;
    const name = data.phase ? postprocessPhaseLabel(data.phase) : tr(label);
    const total = Math.max(0, Number(data.stage_total ?? data.total ?? 0) || 0);
    const done = Math.max(0, Number(data.stage_processed ?? data.processed ?? 0) || 0);
    const pct = total > 0 ? Math.max(0, Math.min(100, Math.round(done / total * 100))) : null;
    const detail = stale ? tr('background_status_reconnecting') : data.waiting;
    const text = `${name}${total > 0 ? ` · ${done}/${total} · ${pct}%` : ''}${detail ? ` · ${detail}` : ''}`;
    jobs.push({text, pct});
  }
  if (!jobs.length) {
    if (backgroundWorkVisible) hideTopStatusMessage();
    backgroundWorkVisible=false;
    return false;
  }
  backgroundWorkVisible=true;
  if (jobs.length === 1 || !els.uploadTopProcessRow) {
    showTopStatusMessage(jobs[0].text, jobs[0].pct);
    if (jobs[0].pct === null) setTopStatusIndeterminate(true);
  } else {
    showTopStatusMessage('', 0);
    els.uploadTopStatus.classList.add('multi');
    els.uploadTopProcessRow.innerHTML = jobs.map(job =>
      `<div class="upload-top-proc run"><div class="upload-top-proc-name">${escapeHtml(job.text)}</div>` +
      `<div class="upload-top-status-progress"><span class="upload-top-status-bar${job.pct === null ? ' indeterminate' : ''}" style="width:${job.pct ?? 0}%"></span></div></div>`
    ).join('');
    els.uploadTopProcessRow.classList.remove('hidden');
  }
  return true;
}

function startBackgroundWorkStatus() {
  if (!['admin', 'manager'].includes(state.currentUser?.role)) return;
  if (backgroundWorkTimer !== null) return;
  pollBackgroundWorkStatus();
  backgroundWorkTimer = window.setInterval(pollBackgroundWorkStatus, 5000);
}

let uploadPostprocessResumeActive = false;
async function resumeUploadPostprocessAfterRefresh() {
  if (uploadPostprocessResumeActive) return;
  if (uploadQueuePumpRunning || isUploadRunning()) return;
  uploadPostprocessResumeActive = true;
  try {
    const deadline = Date.now() + (24 * 60 * 60 * 1000);
    const readStatus = () => readUploadPostprocessStatus('/api/upload/postprocess/status', deadline);

    let status = await readStatus();
    if (!status) return;

    // If a refresh happened before postprocess started, kick it off automatically.
    if (!status.running && (Number(status.pending || 0) > 0 || Number(status.recoverable_pending || 0) > 0)) {
      try {
        const startRes = await fetch('/api/upload/postprocess', { method: 'POST' });
        let startData = {};
        try { startData = await startRes.json(); } catch {}
        if (!startRes.ok || !startData || !startData.ok) return;
      } catch {
        return;
      }
      status = await readStatus();
      if (!status) return;
    }

    if (!status.running) return;

    uploadUiState.collapsed = false;

    while (status && status.running && !uploadQueuePumpRunning && !isUploadRunning()) {
      const stageTotal = Number(status.stage_total || 0);
      const stageProcessed = Number(status.stage_processed || 0);
      if (stageTotal > 0) uploadUiState.totalFiles = Math.max(uploadUiState.totalFiles, stageTotal);
      if (stageProcessed > 0) uploadUiState.processedFiles = Math.max(uploadUiState.processedFiles, stageProcessed);
      uploadUiState.workflowMode = String(status.workflow_mode || uploadUiState.workflowMode || 'gentle').toLowerCase();
      uploadUiState.processStatus = (status.process_status && typeof status.process_status === 'object') ? status.process_status : null;
      const useParallel = uploadUiState.workflowMode === 'aggressive' && !!uploadUiState.processStatus;
      uploadUiState.currentPhaseLabel = useParallel ? tr('tab_upload_workflow') : postprocessPhaseLabel(status.phase);
      uploadUiState.currentFileName = useParallel ? tr('upload_workflow_running') : (shortRelName(status.current_rel) || 'Arbejder…');
      uploadUiState.currentLoaded = stageProcessed;
      uploadUiState.currentTotal = stageTotal;
      renderUploadMonitor();

      // No grid refresh while postprocess is running - a single refresh
      // happens after the loop once everything is done (avoids flicker/scroll jumps).
      await new Promise((resolve) => window.setTimeout(resolve, uploadPostprocessPollDelayMs(status)));
      status = await readStatus();
    }

    uploadUiState.currentFileName = '';
    uploadUiState.currentPhaseLabel = '';
    uploadUiState.currentLoaded = 0;
    uploadUiState.currentTotal = 0;
    uploadUiState.workflowMode = 'gentle';
    uploadUiState.processStatus = null;
    renderUploadMonitor();

    await maybeRefreshPhotosDuringPostprocess(true);
    if (state.view === 'mapper') loadMapperTools();
  } finally {
    uploadPostprocessResumeActive = false;
  }
}

function uploadSingleFileTus(file, options = {}, onProgress = null) {
  return new Promise((resolve) => {
    let settled = false;
    const done = (payload) => {
      if (settled) return;
      settled = true;
      if (activeTusUpload && activeTusUpload.__fjordlens_file === file) {
        activeTusUpload = null;
      }
      resolve(payload);
    };

    if (uploadStopRequested) {
      done({ ok: false, aborted: true, saved: 0, errorMsg: 'Stoppet af bruger' });
      return;
    }

    if (!hasTusClient()) {
      done({ ok: false, saved: 0, errorMsg: 'TUS client unavailable' });
      return;
    }
    const safeName = String(file && file.name ? file.name : 'fil');
    const destination = (options && options.destination) ? String(options.destination) : '';
    const subdir = (options && Object.prototype.hasOwnProperty.call(options, 'subdir')) ? String(options.subdir || '') : '';
    const metadata = {
      filename: safeName,
      destination,
      subdir,
      lastModified: String(Number(file && file.lastModified ? file.lastModified : 0)),
    };

    // tus-js-client's default resume fingerprint does not include metadata.
    // Scope the endpoint by account + destination + folder so an interrupted
    // upload can never be resumed under another user or into the wrong folder.
    const resumeScope = new URLSearchParams();
    const resumeUser = String((APP_PROFILE && (APP_PROFILE.id || APP_PROFILE.username)) || 'session');
    resumeScope.set('user', resumeUser);
    resumeScope.set('destination', destination || 'default');
    resumeScope.set('subdir', subdir || '');
    const tusEndpoint = `/api/upload/tus?${resumeScope.toString()}`;

    const upload = new window.tus.Upload(file, {
      endpoint: tusEndpoint,
      metadata,
      uploadDataDuringCreation: false,
      overridePatchMethod: true,
      chunkSize: 2 * 1024 * 1024,
      parallelUploads: 1,
      retryDelays: [0, 1000, 2500, 5000],
      removeFingerprintOnSuccess: true,
      onShouldRetry(error, retryAttempt, options) {
        try {
          const status = Number(error && error.originalResponse && error.originalResponse.getStatus && error.originalResponse.getStatus());
          if ([502, 503, 504].includes(status)) return true;
        } catch {}
        return window.tus.defaultOptions.onShouldRetry(error, retryAttempt, options);
      },
      onProgress(bytesUploaded, bytesTotal) {
        if (typeof onProgress === 'function') onProgress(Number(bytesUploaded || 0), Number(bytesTotal || 0));
      },
      onError(error) {
        if (uploadStopRequested) {
          done({ ok: false, aborted: true, saved: 0, errorMsg: 'Stoppet af bruger' });
          return;
        }
        const message = (error && error.message) ? String(error.message) : 'Upload fejl';
        done({ ok: false, saved: 0, errorMsg: message });
      },
      onSuccess() {
        done({ ok: true, saved: 1, errorMsg: '' });
      },
    });

    upload.__fjordlens_file = file;
    activeTusUpload = upload;
    setUploadStopButtonState();

    upload.findPreviousUploads().then((previousUploads) => {
      if (uploadStopRequested) {
        done({ ok: false, aborted: true, saved: 0, errorMsg: 'Stoppet af bruger' });
        return;
      }
      if (Array.isArray(previousUploads) && previousUploads.length > 0) {
        upload.resumeFromPreviousUpload(previousUploads[0]);
      }
      upload.start();
    }).catch(() => {
      if (uploadStopRequested) {
        done({ ok: false, aborted: true, saved: 0, errorMsg: 'Stoppet af bruger' });
        return;
      }
      upload.start();
    });
  });
}

async function uploadSingleFileTusWithAutoResume(file, options = {}, onProgress = null, onAttempt = null) {
  const maxAttempts = 3;
  let last = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    if (typeof onAttempt === 'function') {
      try { onAttempt(attempt, maxAttempts); } catch {}
    }
    const result = await uploadSingleFileTus(file, options, onProgress);
    last = result;
    if (!result || result.ok || result.aborted) return result;
    if (attempt >= maxAttempts) break;
    await new Promise((resolve) => window.setTimeout(resolve, 900 * attempt));
  }
  return last || { ok: false, saved: 0, errorMsg: 'Upload fejl' };
}

async function uploadFiles(fileList, options = {}) {
  ensureUploadOverlayRefs();
  ensureUploadMonitorRefs();
  const selectedFiles = Array.from(fileList || []).filter(f => !!f && f.name);
  if (!selectedFiles.length) return { ok: false, queued: 0 };
  await ensureUploadFileTypeSettingsLoaded();
  const split = filterUploadFilesByAllowed(selectedFiles);
  const files = split.allowed;
  if (!files.length) {
    if (split.blocked.length) showBlockedUploadFiles(split.blocked);
    return { ok: false, queued: 0 };
  }
  if (!await setUploadTransferState(true, true)) return { ok: false, queued: 0 };
  const destination = (options && options.destination) ? String(options.destination) : '';
  const subdir = (options && Object.prototype.hasOwnProperty.call(options, 'subdir')) ? String(options.subdir || '') : null;
  const totalSize = files.reduce((s,f)=>s+ (f.size||0), 0);

  _maybeAnnounceAutoResumeForBatch(files, destination, subdir || '');
  _queueUploadDraftFiles(files, destination, subdir || '');

  if (!uploadQueuePumpRunning && !isUploadRunning()) {
    resetUploadUiState();
    uploadStopRequested = false;
    uploadWasStopped = false;
    activeTusUpload = null;
    uploadSessionSavedTotal = 0;
    uploadImmediateRevealDone = false;
    uploadUiState.collapsed = false;
    if (els.uploadMonitorList) els.uploadMonitorList.innerHTML = '';

    if (els.uploadOverlay) {
      const titleEl = document.querySelector('#uploadOverlay .upload-title');
      if (titleEl) titleEl.textContent = 'Starter upload…';
      els.uploadOverlay.classList.remove('hidden');
      els.uploadOverlay.classList.add('active', 'upload-ready');
      if (uploadOverlayHideTimer) {
        window.clearTimeout(uploadOverlayHideTimer);
        uploadOverlayHideTimer = null;
      }
      uploadOverlayHideTimer = window.setTimeout(() => {
        hideUploadOverlay();
        uploadOverlayHideTimer = null;
      }, 900);
    }
    if (els.uploadProgressBar) els.uploadProgressBar.style.width = '100%';
  }
  if (split.blocked.length) showBlockedUploadFiles(split.blocked);

  uploadUiState.totalFiles += files.length;
  uploadUiState.totalBytes += totalSize;
  if (els.uploadProgressText) {
    const queuedCount = Math.max(0, uploadUiState.totalFiles - uploadUiState.processedFiles);
    els.uploadProgressText.textContent = `${queuedCount} filer i kø · ${fmtBytes(uploadUiState.totalBytes)}`;
  }
  renderUploadMonitor();
  if (!isSmallMobile()) showUploadMonitor();

  const batchId = ++uploadBatchSeq;
  const batchPromise = new Promise((resolve) => {
    uploadQueue.push({ batchId, files, destination, subdir, resolve });
  });

  if (!uploadQueuePumpRunning) {
    const runQueue = async () => {
      let post = null;
      let notifiedSavedTotal = 0;
      try {
        uploadQueuePumpRunning = true;
        startUploadTransferHeartbeat();
        await setUploadTransferState(true);
        let finished = false;
        while (!finished) {
          uploadTransferActive = true;
          setUploadStopButtonState();

          while (uploadQueue.length && !uploadStopRequested) {
            const batch = uploadQueue.shift();
            if (!batch) continue;
            let batchSaved = 0;
            let batchFailed = 0;

            for (let fileIndex = 0; fileIndex < batch.files.length; fileIndex += 1) {
              const file = batch.files[fileIndex];
              const itemKey = _uploadItemKey(file.name, `${batch.batchId}-${fileIndex}`);
              if (uploadStopRequested) break;

              uploadUiState.currentPhaseLabel = 'Uploader';
              uploadUiState.currentFileName = file.name || 'fil';
              uploadUiState.currentLoaded = 0;
              uploadUiState.currentTotal = Number(file.size || 0);
              addUploadMonitorItem(file.name, null, 'Uploader… 0%', itemKey, 0);
              renderUploadMonitor();

              if (!hasTusClient()) {
                throw new Error('TUS client mangler i browseren');
              }
              let result;
              const useTus = hasTusClient() && Number(file && file.size || 0) > (1024 * 1024); // >1MB → TUS
              if (useTus) {
                result = await uploadSingleFileTusWithAutoResume(
                  file,
                  { destination: batch.destination, subdir: batch.subdir },
                  (loaded, total) => {
                    uploadUiState.currentLoaded = Number(loaded || 0);
                    uploadUiState.currentTotal = Number(total || file.size || 0);
                    const pct = Number(total || file.size || 0) > 0
                      ? Math.max(0, Math.min(100, Math.round((Number(loaded || 0) / Number(total || file.size || 0)) * 100)))
                      : 0;
                    updateUploadMonitorItem(itemKey, null, `Uploader… ${pct}%`, pct);
                    renderUploadMonitor();
                  },
                  (attempt, maxAttempts) => {
                    if (attempt <= 1) return;
                    updateUploadMonitorItem(itemKey, null, `Genoptager upload… (${attempt}/${maxAttempts})`, null);
                    renderUploadMonitor();
                  }
                );
              } else {
                result = await uploadSingleFile(
                  file,
                  { destination: batch.destination, subdir: batch.subdir },
                  (loaded, total) => {
                    uploadUiState.currentLoaded = Number(loaded || 0);
                    uploadUiState.currentTotal = Number(total || file.size || 0);
                    const pct = Number(total || file.size || 0) > 0
                      ? Math.max(0, Math.min(100, Math.round((Number(loaded || 0) / Number(total || file.size || 0)) * 100)))
                      : 0;
                    updateUploadMonitorItem(itemKey, null, `Uploader… ${pct}%`, pct);
                    renderUploadMonitor();
                  }
                );
              }

              if (result && result.aborted) {
                updateUploadMonitorItem(itemKey, false, 'Stoppet', 0);
                renderUploadMonitor();
                break;
              }

              uploadUiState.processedFiles += 1;
              uploadUiState.processedBytes += Number(file.size || uploadUiState.currentTotal || 0);
              uploadUiState.currentLoaded = 0;
              uploadUiState.currentTotal = 0;

              if (result.ok) {
                const saved = Number(result.saved || 0) || 1;
                batchSaved += saved;
                uploadSessionSavedTotal += saved;
                _markUploadDraftFileDone(file);
                updateUploadMonitorItem(itemKey, true, `Uploadet · ${fmtBytes(file.size || 0)}`, 100);
                // Do not refresh grid during raw upload; wait until metadata/thumbnails phase
                // so the flow is strictly: upload -> metadata -> thumbnails -> faces/AI.
                // Refreshes now happen from the postprocess progress callback below.
              } else {
                // Failed bytes are removed from the queue, not transferred.
                uploadUiState.transferSamples = [];
                batchFailed += 1;
                uploadUiState.failedFiles += 1;
                updateUploadMonitorItem(itemKey, false, result.errorMsg || 'Fejl', 0);
              }

              renderUploadMonitor();
            }

            try { batch.resolve({ ok: !uploadStopRequested, saved: batchSaved, failed: batchFailed, stopped: !!uploadStopRequested }); } catch {}
          }

          uploadTransferActive = false;
          setUploadStopButtonState();

          if (uploadStopRequested) {
            while (uploadQueue.length) {
              const skipped = uploadQueue.shift();
              if (!skipped) continue;
              try { skipped.resolve({ ok: false, saved: 0, failed: skipped.files.length, stopped: true }); } catch {}
            }
            finished = true;
            break;
          }

          const queueQuietUntil = Date.now() + 700;
          while (!uploadStopRequested && !uploadQueue.length && Date.now() < queueQuietUntil) {
            await new Promise((resolve) => window.setTimeout(resolve, 70));
          }
          if (uploadStopRequested) {
            finished = true;
            break;
          }
          if (uploadQueue.length) {
            continue;
          }

          if (uploadUiState.processedFiles <= 0) {
            finished = true;
            break;
          }

          await stopUploadTransferHeartbeat();
          uploadUiState.currentPhaseLabel = 'Efterbehandler';
          uploadUiState.currentFileName = 'Klargør…';
          uploadUiState.currentLoaded = 0;
          uploadUiState.currentTotal = 0;
          renderUploadMonitor();

          try {
            post = await runUploadPostprocess((status) => {
              uploadUiState.workflowMode = String(status.workflow_mode || uploadUiState.workflowMode || 'gentle').toLowerCase();
              uploadUiState.processStatus = (status.process_status && typeof status.process_status === 'object') ? status.process_status : null;
              const useParallel = uploadUiState.workflowMode === 'aggressive' && !!uploadUiState.processStatus;
              uploadUiState.currentPhaseLabel = useParallel ? tr('tab_upload_workflow') : postprocessPhaseLabel(status.phase);
              const n = shortRelName(status.current_rel);
              uploadUiState.currentFileName = useParallel ? tr('upload_workflow_running') : (n || 'Arbejder…');
              uploadUiState.currentLoaded = Number(status.stage_processed || 0);
              uploadUiState.currentTotal = Number(status.stage_total || 0);
              // No grid refresh while postprocess is running - the single
              // refresh happens after the upload flow finishes (avoids
              // flicker/scroll jumps).
              renderUploadMonitor();
            }, () => {
              if (uploadSessionSavedTotal > notifiedSavedTotal && showUploadCompleteDialog()) {
                notifiedSavedTotal = uploadSessionSavedTotal;
              }
            });
          } catch (postErr) {
            console.error(postErr);
            showStatus(`Upload færdig, men efterbehandling fejlede: ${postErr && postErr.message ? postErr.message : 'ukendt fejl'}`, 'err');
          }

          if (uploadQueue.length) {
            post = null;
            continue;
          }

          finished = true;
        }

        uploadUiState.currentFileName = '';
        uploadUiState.currentPhaseLabel = '';
        uploadUiState.currentLoaded = 0;
        uploadUiState.currentTotal = 0;
        uploadUiState.workflowMode = 'gentle';
        uploadUiState.processStatus = null;
        renderUploadMonitor();
        // Ensure the monitor auto-hides after uploads are fully done
        scheduleUploadMonitorAutoHide(10000);

        if (post && (uploadUiState.failedFiles || Number(post.index_errors || 0) || Number(post.thumb_errors || 0) || Number(post.faces_errors || 0) || Number(post.ai_errors || 0) || Number(post.ai_desc_errors || 0))) {
          const thumbsDone = Math.max(0, Number(post.indexed || 0) - Number(post.thumb_errors || 0));
          const postParts = [
            `thumbs: ${thumbsDone}${Number(post.thumb_errors || 0) ? ` (fejl: ${Number(post.thumb_errors || 0)})` : ''}`,
            `${Number(post.heic_converted || 0) ? `konverteret: ${Number(post.heic_converted || 0)}` : ''}`,
            `ansigter: ${Number(post.faces_done || 0)}${Number(post.faces_errors || 0) ? ` (fejl: ${Number(post.faces_errors || 0)})` : ''}`,
            `embeddings: ${Number(post.ai_done || 0)}${Number(post.ai_errors || 0) ? ` (fejl: ${Number(post.ai_errors || 0)})` : ''}`,
            `beskrivelser: ${Number(post.ai_desc_done || 0)}${Number(post.ai_desc_errors || 0) ? ` (fejl: ${Number(post.ai_desc_errors || 0)})` : ''}`,
          ];
          showStatus(
            `${uploadWasStopped ? 'Upload stoppet' : 'Upload færdig'}: ${uploadSessionSavedTotal} fil(er)${uploadUiState.failedFiles ? `, fejl: ${uploadUiState.failedFiles}` : ''} · ${postParts.filter(Boolean).join(' · ')}`,
            'err'
          );
        } else if (uploadUiState.failedFiles) {
          showStatus(
            `${uploadWasStopped ? 'Upload stoppet' : 'Upload færdig'}: ${uploadSessionSavedTotal} fil(er)${uploadUiState.failedFiles ? `, fejl: ${uploadUiState.failedFiles}` : ''}`,
            'err'
          );
        }

        await maybeRefreshPhotosDuringPostprocess(true);
        if (state.view === 'mapper') {
          loadMapperTools();
        }
      } catch (e) {
        console.error(e);
        showStatus(tr('upload_failed_generic'), 'err');
      } finally {
        activeTusUpload = null;
        uploadStopRequested = false;
        uploadTransferActive = false;
        uploadQueuePumpRunning = false;
        await stopUploadTransferHeartbeat();
        const draft = _readUploadResumeDraft();
        if (draft && !(draft.pending || []).length) {
          _clearUploadResumeDraft();
        }
        if (uploadOverlayHideTimer) {
          window.clearTimeout(uploadOverlayHideTimer);
          uploadOverlayHideTimer = null;
        }
        hideUploadOverlay();
        // Efter afsluttet upload: opdater kun UI og bevar evt. auto-hide timer
        renderUploadMonitor();
      }
    };
    runQueue();
  }

  return batchPromise;
}

function renderMapperContext(path = '') {
  const p = String(path || '');
  const selFolders = state.mapperSelectedFolders ? state.mapperSelectedFolders.size : 0;
  const selPhotos = state.mapperSelectedPhotoIds ? state.mapperSelectedPhotoIds.size : 0;
  const selectedCount = selFolders + selPhotos;
  if (els.mapperCurrentPath) {
    els.mapperCurrentPath.textContent = `${tr('mapper_current_folder')}: ${p || tr('mapper_root_folder')}`;
    // On mobile, hide the current-path label while in selection mode to make room for buttons
    try {
      const isMobile = window.matchMedia('(max-width: 760px)').matches;
      els.mapperCurrentPath.classList.toggle('hidden', !!state.mapperEditMode && isMobile);
    } catch {}
  }
  if (els.mapperDropZone) {
    els.mapperDropZone.textContent = `${tr('mapper_drop_here')}: ${p || tr('mapper_root_folder')}`;
    els.mapperDropZone.classList.toggle('hidden', !!state.mapperEditMode || !mapperFolderAllows(p, 'upload'));
  }
  if (els.mapperUpBtn) {
    els.mapperUpBtn.textContent = tr('mapper_up');
    els.mapperUpBtn.disabled = !p;
  }
  if (els.mapperEditBtn) {
    els.mapperEditBtn.textContent = tr('mapper_edit');
    const mapperEditTitle = tr('mapper_edit_title');
    els.mapperEditBtn.title = mapperEditTitle;
    els.mapperEditBtn.setAttribute('aria-label', mapperEditTitle);
  }
  if (els.mapperHeaderEditAction) {
    els.mapperHeaderEditAction.disabled = !!state.mapperEditMode && selectedCount > 0 && !mapperSelectionCanDelete();
    els.mapperHeaderEditAction.classList.toggle('hidden', els.mapperHeaderEditAction.disabled);
    els.mapperHeaderEditAction.textContent = state.mapperEditMode
      ? (selectedCount > 0 ? `${tr('mapper_delete_selected')} (${selectedCount})` : tr('mapper_menu_done'))
      : tr('mapper_menu_edit');
  }
  if (els.mapperHeaderShareAction) {
    els.mapperHeaderShareAction.textContent = tr('mapper_menu_share');
    // Sharing operates on folders only
    const canShare = !!state.mapperEditMode && selFolders >= 1;
    els.mapperHeaderShareAction.disabled = !canShare;
    els.mapperHeaderShareAction.title = canShare ? tr('mapper_menu_share') : tr('mapper_share_select_one');
  }
  if (els.mapperHeaderCreateAction) {
    els.mapperHeaderCreateAction.textContent = tr('mapper_menu_create');
    els.mapperHeaderCreateAction.disabled = !!state.mapperEditMode || !mapperFolderAllows(p, 'upload');
    els.mapperHeaderCreateAction.title = state.mapperEditMode ? tr('mapper_done_title') : tr('mapper_menu_create');
  }
  if (els.mapperHeaderUploadAction) {
    els.mapperHeaderUploadAction.textContent = tr('mapper_menu_upload');
    els.mapperHeaderUploadAction.disabled = !!state.mapperEditMode || !mapperFolderAllows(p, 'upload');
    els.mapperHeaderUploadAction.title = state.mapperEditMode ? tr('mapper_done_title') : tr('mapper_menu_upload');
  }
  const mapperSortMode = _normalizeMapperSort(state.mapperSort);
  if (els.mapperHeaderSortNewestAction) {
    const isActive = mapperSortMode === 'date_desc';
    els.mapperHeaderSortNewestAction.textContent = tr('sort_date_desc');
    els.mapperHeaderSortNewestAction.disabled = !!state.mapperEditMode || isActive;
    els.mapperHeaderSortNewestAction.classList.toggle('is-active-sort', isActive);
    els.mapperHeaderSortNewestAction.title = tr('sort_date_desc');
  }
  if (els.mapperHeaderSortOldestAction) {
    const isActive = mapperSortMode === 'date_asc';
    els.mapperHeaderSortOldestAction.textContent = tr('sort_date_asc');
    els.mapperHeaderSortOldestAction.disabled = !!state.mapperEditMode || isActive;
    els.mapperHeaderSortOldestAction.classList.toggle('is-active-sort', isActive);
    els.mapperHeaderSortOldestAction.title = tr('sort_date_asc');
  }
  if (els.mapperHeaderRenameAction) {
    const canRenameInEdit = !!state.mapperEditMode && selFolders === 1 && selPhotos === 0;
    const canRenameCurrent = !state.mapperEditMode && !!p;
    const canRename = (canRenameInEdit || canRenameCurrent) && mapperFolderAllows(canRenameInEdit ? Array.from(state.mapperSelectedFolders)[0] : p);
    els.mapperHeaderRenameAction.textContent = tr('mapper_menu_rename');
    els.mapperHeaderRenameAction.disabled = !canRename;
    if (state.mapperEditMode) {
      els.mapperHeaderRenameAction.title = canRename ? tr('mapper_menu_rename') : tr('mapper_rename_select_one');
    } else {
      els.mapperHeaderRenameAction.title = canRename ? tr('mapper_menu_rename') : tr('mapper_rename_root_block');
    }
  }
  const moveAction = document.getElementById('mapperHeaderMoveAction');
  if (moveAction) {
    const target = selFolders === 1 ? Array.from(state.mapperSelectedFolders)[0] : p;
    moveAction.disabled = !target || selFolders > 1 || !mapperFolderAllows(target);
  }
  if (els.mapperHeaderRefreshPreviewsAction) {
    const canRefresh = !!state.mapperEditMode && selFolders === 1 && selPhotos === 0 && mapperFolderAllows(Array.from(state.mapperSelectedFolders)[0]);
    els.mapperHeaderRefreshPreviewsAction.textContent = tr('mapper_menu_refresh_previews');
    els.mapperHeaderRefreshPreviewsAction.disabled = !canRefresh;
    els.mapperHeaderRefreshPreviewsAction.title = canRefresh
      ? tr('mapper_menu_refresh_previews')
      : tr('mapper_refresh_previews_select_one');
  }
  if (els.mapperCopyPhotosBtn) {
    const visible = !!state.mapperEditMode && selPhotos > 0 && selFolders === 0;
    els.mapperCopyPhotosBtn.classList.toggle('hidden', !visible);
    els.mapperCopyPhotosBtn.disabled = !visible || !!state.mapperDeleteProgress;
    els.mapperCopyPhotosBtn.textContent = `Kopiér valgte (${selPhotos})`;
  }
  if (els.mapperMovePhotosBtn) {
    const visible = !!state.mapperEditMode && selPhotos > 0 && selFolders === 0;
    els.mapperMovePhotosBtn.classList.toggle('hidden', !visible);
    els.mapperMovePhotosBtn.disabled = !visible || !mapperSelectionCanDelete() || !!state.mapperDeleteProgress;
    els.mapperMovePhotosBtn.textContent = `Flyt valgte (${selPhotos})`;
  }
  if (els.mapperDeleteBtn) {
    const show = !!state.mapperEditMode || !!state.mapperDeleteProgress;
    const canDelete = show && selectedCount > 0 && mapperSelectionCanDelete();
    els.mapperDeleteBtn.classList.toggle('hidden', !canDelete && !state.mapperDeleteProgress);
    els.mapperDeleteBtn.disabled = !canDelete;
    els.mapperDeleteBtn.textContent = canDelete
      ? `${tr('mapper_delete_selected')} (${selectedCount})`
      : tr('mapper_delete_selected');
    renderMapperDeleteProgress();
  }
  if (els.mapperDownloadBtn) {
    const show = !!state.mapperEditMode;
    const canDownload = show && (selPhotos > 0 || selFolders > 0);
    els.mapperDownloadBtn.classList.toggle('hidden', !show);
    els.mapperDownloadBtn.disabled = !canDownload;
    els.mapperDownloadBtn.textContent = tr('mapper_download');
  }
  if (els.mapperSelectAllBtn) {
    const show = !!state.mapperEditMode;
    els.mapperSelectAllBtn.classList.toggle('hidden', !show);
    els.mapperSelectAllBtn.textContent = tr('mapper_select_all');
    // Enable when there are any selectable items visible
    try {
      const hasTargets = !!document.querySelector('.gallery-grid .folder-card, .gallery-grid .photo-card:not(.folder-card):not(.upload-card)');
      els.mapperSelectAllBtn.disabled = !hasTargets;
    } catch { els.mapperSelectAllBtn.disabled = false; }
  }
  if (els.mapperClearBtn) {
    const show = !!state.mapperEditMode;
    els.mapperClearBtn.classList.toggle('hidden', !show);
    els.mapperClearBtn.textContent = tr('mapper_clear_selection');
    els.mapperClearBtn.disabled = !(selectedCount > 0);
  }
  if (els.mapperCancelBtn) {
    const show = !!state.mapperEditMode;
    els.mapperCancelBtn.classList.toggle('hidden', !show);
    els.mapperCancelBtn.textContent = tr('mapper_cancel');
  }
  renderMapperTree();
}

let _pendingMobileDownloadFiles = [];
let _pendingMobileDownloadFallbackIndex = 0;

function isMobileDownloadDevice() {
  try {
    if (navigator.userAgentData && navigator.userAgentData.mobile === true) return true;
    const ua = String(navigator.userAgent || '');
    const platform = String(navigator.platform || '');
    if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return true;
    if (platform === 'MacIntel' && Number(navigator.maxTouchPoints || 0) > 1) return true;
    return !!window.matchMedia('(pointer: coarse) and (max-width: 1024px)').matches;
  } catch {
    return false;
  }
}

function getMapperDownloadDateMode() {
  return (els.downloadDateToday && els.downloadDateToday.checked) ? 'today' : 'original';
}

function _canShareDownloadedFiles(files) {
  const list = Array.isArray(files) ? files.filter(Boolean) : [];
  if (!list.length || !window.isSecureContext || typeof navigator.share !== 'function') return false;
  try {
    return typeof navigator.canShare !== 'function' || navigator.canShare({ files: list });
  } catch {
    return false;
  }
}

function _clearPreparedMobileDownloads() {
  _pendingMobileDownloadFiles = [];
  _pendingMobileDownloadFallbackIndex = 0;
  if (els.mapperDownloadMobileReady) els.mapperDownloadMobileReady.classList.add('hidden');
  if (els.mapperDownloadMobileReadyText) els.mapperDownloadMobileReadyText.textContent = '';
  if (els.mapperDownloadMobileShareBtn) els.mapperDownloadMobileShareBtn.classList.add('hidden');
  if (els.mapperDownloadMobileFallbackBtn) els.mapperDownloadMobileFallbackBtn.classList.add('hidden');
}

function _updateMapperMobileFallbackButton() {
  if (!els.mapperDownloadMobileFallbackBtn) return;
  const total = _pendingMobileDownloadFiles.length;
  if (!total || _pendingMobileDownloadFallbackIndex >= total) {
    els.mapperDownloadMobileFallbackBtn.disabled = true;
    return;
  }
  els.mapperDownloadMobileFallbackBtn.disabled = false;
  els.mapperDownloadMobileFallbackBtn.textContent = tr('download_mobile_fallback_next')
    .replace('{current}', String(_pendingMobileDownloadFallbackIndex + 1))
    .replace('{total}', String(total));
}

function updateMapperDownloadHint() {
  if (!els.mapperDownloadHint) return;
  els.mapperDownloadHint.textContent = tr(_mapperDownloadFolders.length ? 'download_hint_folder' : isMobileDownloadDevice() ? 'download_hint_mobile' : 'download_hint_zip');
}

function _setMapperDownloadControlsBusy(busy) {
  const disabled = !!busy;
  [els.downloadConvertedBtn, els.downloadOriginalBtn, els.downloadDateOriginal, els.downloadDateToday].forEach((node) => {
    if (node) node.disabled = disabled;
  });
}

let _mapperDownloadFolders = [];
let _mapperDownloadPhotoIds = [];
function openDownloadModal(folderPath, photoIds = null){
  if (!els.mapperDownloadModal) return;
  _mapperDownloadFolders = photoIds ? [] : typeof folderPath === 'string' ? [folderPath] : Array.from(state.mapperSelectedFolders || []);
  _mapperDownloadPhotoIds = photoIds ? [...photoIds] : typeof folderPath === 'string' ? [] : Array.from(state.mapperSelectedPhotoIds || []);
  _clearPreparedMobileDownloads();
  updateMapperDownloadHint();
  els.mapperDownloadModal.classList.remove('hidden');
}
function closeDownloadModal(options = {}) {
  if (options.cancelActive !== false && _downloadInProgress && isMobileDownloadDevice()) {
    cancelActiveMapperDownload();
  }
  _clearPreparedMobileDownloads();
  _setMapperDownloadControlsBusy(false);
  if (els.mapperDownloadModal) els.mapperDownloadModal.classList.add('hidden');
  if (!options.preserveTarget) {
    _mapperDownloadFolders = [];
    _mapperDownloadPhotoIds = [];
  }
}

let _downloadStatusTimer = null;
let _activeDownloadController = null;
let _downloadInProgress = false;
function _scheduleDownloadStatusHide(ms = 4200) {
  try { if (_downloadStatusTimer) clearTimeout(_downloadStatusTimer); } catch {}
  _downloadStatusTimer = setTimeout(() => {
    hideDownloadTopStatusMessage();
    _downloadStatusTimer = null;
  }, Math.max(0, Number(ms || 0)));
}

function cancelActiveMapperDownload() {
  if (!_activeDownloadController || !_downloadInProgress) return false;
  try { _activeDownloadController.abort(); } catch {}
  return true;
}

function _formatByteSize(bytes) {
  const n = Number(bytes || 0);
  if (!Number.isFinite(n) || n <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let value = n;
  let idx = 0;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx += 1;
  }
  const decimals = (value >= 100 || idx === 0) ? 0 : 1;
  return `${value.toFixed(decimals)} ${units[idx]}`;
}

function _extractFilenameFromDisposition(disposition, fallbackName) {
  const raw = String(disposition || '').trim();
  if (!raw) return String(fallbackName || 'download.bin');
  const star = raw.match(/filename\*=([^;]+)/i);
  if (star && star[1]) {
    let value = String(star[1]).trim().replace(/^UTF-8''/i, '');
    value = value.replace(/^"(.*)"$/, '$1');
    try {
      return decodeURIComponent(value) || String(fallbackName || 'download.bin');
    } catch {
      return value || String(fallbackName || 'download.bin');
    }
  }
  const plain = raw.match(/filename="?([^";]+)"?/i);
  if (plain && plain[1]) return String(plain[1]).trim();
  return String(fallbackName || 'download.bin');
}

function _downloadFileFromBlob(blob, filename) {
  const a = document.createElement('a');
  const url = URL.createObjectURL(blob);
  a.href = url;
  a.download = String(filename || 'download.bin');
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(url);
    a.remove();
  }, 1000);
}

function _uniqueDownloadFilename(filename, usedNames) {
  const clean = String(filename || 'download.bin').replace(/[\\/:*?"<>|]+/g, '_').trim() || 'download.bin';
  const key = clean.toLocaleLowerCase();
  if (!usedNames.has(key)) {
    usedNames.add(key);
    return clean;
  }
  const dot = clean.lastIndexOf('.');
  const base = dot > 0 ? clean.slice(0, dot) : clean;
  const ext = dot > 0 ? clean.slice(dot) : '';
  let index = 2;
  let candidate = `${base}_${index}${ext}`;
  while (usedNames.has(candidate.toLocaleLowerCase())) {
    index += 1;
    candidate = `${base}_${index}${ext}`;
  }
  usedNames.add(candidate.toLocaleLowerCase());
  return candidate;
}

function _downloadResponseTimestamp(headers) {
  const values = [
    headers && headers.get && headers.get('X-FjordLens-Captured-At'),
    headers && headers.get && headers.get('Last-Modified'),
  ];
  for (const value of values) {
    const parsed = Date.parse(String(value || ''));
    if (Number.isFinite(parsed)) return parsed;
  }
  return Date.now();
}

function _fileFromDownloadResult(result, fallbackName, usedNames) {
  const filename = _uniqueDownloadFilename(
    _extractFilenameFromDisposition(result.res.headers.get('content-disposition'), fallbackName),
    usedNames,
  );
  const type = String(result.blob.type || result.res.headers.get('content-type') || 'application/octet-stream');
  const lastModified = _downloadResponseTimestamp(result.res.headers);
  try {
    return new File([result.blob], filename, { type, lastModified });
  } catch {
    const fallback = new Blob([result.blob], { type });
    try {
      Object.defineProperty(fallback, 'name', { value: filename, configurable: true });
      Object.defineProperty(fallback, 'lastModified', { value: lastModified, configurable: true });
    } catch {}
    return fallback;
  }
}

function _showPreparedMobileDownloads(files) {
  _pendingMobileDownloadFiles = Array.isArray(files) ? files.filter(Boolean) : [];
  _pendingMobileDownloadFallbackIndex = 0;
  const canShare = _canShareDownloadedFiles(_pendingMobileDownloadFiles);
  if (els.mapperDownloadMobileReady) els.mapperDownloadMobileReady.classList.toggle('hidden', !_pendingMobileDownloadFiles.length);
  if (els.mapperDownloadMobileReadyText) {
    els.mapperDownloadMobileReadyText.textContent = tr(canShare ? 'download_mobile_ready_share' : 'download_mobile_ready_fallback')
      .replace('{count}', String(_pendingMobileDownloadFiles.length));
  }
  if (els.mapperDownloadMobileShareBtn) els.mapperDownloadMobileShareBtn.classList.toggle('hidden', !canShare);
  if (els.mapperDownloadMobileFallbackBtn) els.mapperDownloadMobileFallbackBtn.classList.toggle('hidden', !_pendingMobileDownloadFiles.length);
  _updateMapperMobileFallbackButton();
}

async function _extractDownloadErrorMessage(res) {
  const fallback = `${tr('download_status_failed')} (HTTP ${Number(res && res.status || 0) || '?'})`;
  if (!res) return fallback;
  try {
    const ct = String(res.headers && res.headers.get && res.headers.get('content-type') || '').toLowerCase();
    if (ct.includes('application/json')) {
      const payload = await res.json().catch(() => null);
      const msg = payload && (payload.error || payload.message);
      return String(msg || fallback);
    }
    const txt = await res.text().catch(() => '');
    const cleaned = String(txt || '').trim();
    return cleaned || fallback;
  } catch {
    return fallback;
  }
}

async function _fetchBlobWithProgress(url, options, onProgress) {
  const res = await fetch(url, options);
  if (!res.ok) return { ok: false, res };
  const totalRaw = Number(res.headers.get('content-length') || 0);
  const total = Number.isFinite(totalRaw) && totalRaw > 0 ? totalRaw : 0;
  if (!res.body || typeof res.body.getReader !== 'function') {
    const blob = await res.blob();
    if (typeof onProgress === 'function') onProgress(blob.size, total || blob.size, 100, true);
    return { ok: true, res, blob };
  }
  const reader = res.body.getReader();
  const chunks = [];
  let received = 0;
  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    if (chunk.value && chunk.value.byteLength) {
      chunks.push(chunk.value);
      received += chunk.value.byteLength;
      const pct = total > 0 ? Math.max(0, Math.min(100, Math.round((received / total) * 100))) : null;
      if (typeof onProgress === 'function') onProgress(received, total, pct, total > 0);
    }
  }
  const blob = new Blob(chunks, { type: res.headers.get('content-type') || 'application/octet-stream' });
  if (typeof onProgress === 'function' && total <= 0) onProgress(received, Math.max(received, 1), 100, true);
  return { ok: true, res, blob };
}

async function runMapperDownload(mode){
  const folders = _mapperDownloadFolders.slice();
  const ids = _mapperDownloadPhotoIds.slice();
  if (!ids.length && !folders.length) { showStatus(tr('mapper_select_download_none'), 'err'); return; }
  if (_downloadInProgress) {
    showStatus(tr('download_status_already_running'), 'err');
    return;
  }
  try { if (_downloadStatusTimer) clearTimeout(_downloadStatusTimer); } catch {}
  _downloadInProgress = true;
  _activeDownloadController = new AbortController();
  const normalizedMode = String(mode || '').toLowerCase() === 'original' ? 'original' : 'converted';
  const dateMode = getMapperDownloadDateMode();
  const useMobileFlow = isMobileDownloadDevice() && !folders.length;
  const isSingle = !folders.length && ids.length === 1;
  const fallbackName = isSingle ? `photo_${ids[0]}` : `fjordlens_download_${ids.length}.zip`;
  _clearPreparedMobileDownloads();
  _setMapperDownloadControlsBusy(true);
  showDownloadTopStatusMessage(tr('download_status_preparing'));
  setDownloadTopStatusIndeterminate(true);
  setDownloadTopStatusCancelable(true);
  try {
    if (useMobileFlow) {
      const files = [];
      const usedNames = new Set();
      for (let index = 0; index < ids.length; index += 1) {
        const photoId = ids[index];
        const stepLabel = tr('download_status_fetching_many')
          .replace('{current}', String(index + 1))
          .replace('{total}', String(ids.length));
        showDownloadTopStatusMessage(stepLabel);
        const url = `/api/photos/download/${encodeURIComponent(photoId)}?mode=${encodeURIComponent(normalizedMode)}&date_mode=${encodeURIComponent(dateMode)}`;
        const result = await _fetchBlobWithProgress(
          url,
          { method: 'GET', cache: 'no-store', signal: _activeDownloadController.signal },
          (received, total, pct, hasPct) => {
            if (hasPct && pct != null) {
              const overall = Math.max(0, Math.min(100, Math.round(((index + (pct / 100)) / ids.length) * 100)));
              setDownloadTopStatusIndeterminate(false);
              showDownloadTopStatusMessage(`${stepLabel} ${pct}%`, overall);
            } else {
              showDownloadTopStatusMessage(`${stepLabel} (${_formatByteSize(received)})`);
            }
          },
        );
        if (!result.ok) {
          throw new Error(await _extractDownloadErrorMessage(result.res));
        }
        files.push(_fileFromDownloadResult(result, `photo_${photoId}`, usedNames));
      }
      _showPreparedMobileDownloads(files);
      setDownloadTopStatusIndeterminate(false);
      showDownloadTopStatusMessage(`${tr('download_status_done')}: ${files.length}`, 100);
      _scheduleDownloadStatusHide();
      return;
    }

    const url = isSingle
      ? `/api/photos/download/${encodeURIComponent(ids[0])}?mode=${encodeURIComponent(normalizedMode)}&date_mode=${encodeURIComponent(dateMode)}`
      : '/api/photos/download-zip';
    const init = isSingle
      ? { method: 'GET', cache: 'no-store', signal: _activeDownloadController.signal }
      : {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ photo_ids: ids, folders, mode: normalizedMode, date_mode: dateMode }),
          signal: _activeDownloadController.signal,
        };
    showDownloadTopStatusMessage(tr(isSingle ? 'download_status_fetching_one' : 'download_status_zipping'));
    const result = await _fetchBlobWithProgress(url, init, (received, total, pct, hasPct) => {
      if (hasPct && pct != null) {
        setDownloadTopStatusIndeterminate(false);
        showDownloadTopStatusMessage(tr('download_status_receiving').replace('{pct}', String(pct)), pct);
        return;
      }
      const labelKey = isSingle ? 'download_status_fetching_one' : 'download_status_zipping';
      showDownloadTopStatusMessage(`${tr(labelKey)} (${_formatByteSize(received)})`);
    });
    if (!result.ok) {
      setDownloadTopStatusIndeterminate(false);
      const msg = await _extractDownloadErrorMessage(result.res);
      showDownloadTopStatusMessage(`${tr('download_status_failed')}: ${msg}`);
      showStatus(msg, 'err');
      _scheduleDownloadStatusHide(7000);
      return;
    }
    const fileName = _extractFilenameFromDisposition(result.res.headers.get('content-disposition'), fallbackName);
    _downloadFileFromBlob(result.blob, fileName);
    setDownloadTopStatusIndeterminate(false);
    showDownloadTopStatusMessage(`${tr('download_status_done')}: ${fileName}`, 100);
    _scheduleDownloadStatusHide();
  } catch (err) {
    setDownloadTopStatusIndeterminate(false);
    const isAbort = !!(err && (err.name === 'AbortError' || String(err.message || '').toLowerCase().includes('aborted')));
    if (isAbort) {
      const msg = tr('download_status_cancelled');
      showDownloadTopStatusMessage(msg);
      showStatus(msg, 'ok');
      _scheduleDownloadStatusHide(2600);
      return;
    }
    const msg = `${tr('download_status_failed')}${err && err.message ? `: ${String(err.message)}` : ''}`;
    showDownloadTopStatusMessage(msg);
    showStatus(msg, 'err');
    _scheduleDownloadStatusHide(7000);
  } finally {
    _downloadInProgress = false;
    _activeDownloadController = null;
    _setMapperDownloadControlsBusy(false);
    setDownloadTopStatusCancelable(false);
  }
}

async function sharePreparedMobileDownloads() {
  const files = _pendingMobileDownloadFiles.slice();
  if (!_canShareDownloadedFiles(files)) {
    showStatus(tr('download_mobile_share_failed'), 'err');
    return;
  }
  try {
    await navigator.share({ files, title: 'FjordLens' });
    showStatus(tr('download_mobile_shared'), 'ok');
    closeDownloadModal({ cancelActive: false });
  } catch (err) {
    const cancelled = !!(err && (err.name === 'AbortError' || String(err.message || '').toLowerCase().includes('cancel')));
    if (!cancelled) showStatus(tr('download_mobile_share_failed'), 'err');
  }
}

function downloadPreparedMobileFilesIndividually() {
  const index = _pendingMobileDownloadFallbackIndex;
  const file = _pendingMobileDownloadFiles[index];
  if (!file) return;
  _downloadFileFromBlob(file, String(file && file.name || `fjordlens_${index + 1}`));
  _pendingMobileDownloadFallbackIndex += 1;
  _updateMapperMobileFallbackButton();
  if (_pendingMobileDownloadFallbackIndex >= _pendingMobileDownloadFiles.length) {
    showStatus(tr('download_mobile_fallback_started'), 'ok');
    closeDownloadModal({ cancelActive: false });
  }
}

function startMapperDownloadFromModal(mode) {
  if (!isMobileDownloadDevice() || _mapperDownloadFolders.length) closeDownloadModal({ cancelActive: false, preserveTarget: true });
  runMapperDownload(mode);
}

function showDnsStatus(message, kind = 'ok') {
  if (!els.dnsStatus) return;
  const msg = String(message || '').trim();
  if (!msg) {
    els.dnsStatus.classList.add('hidden');
    els.dnsStatus.textContent = '';
    els.dnsStatus.classList.remove('ok', 'err');
    return;
  }
  els.dnsStatus.textContent = msg;
  els.dnsStatus.classList.remove('hidden');
  els.dnsStatus.classList.toggle('ok', kind === 'ok');
  els.dnsStatus.classList.toggle('err', kind !== 'ok');
}

function showSharedStatus(message, kind = 'ok') {
  if (!els.sharedLinksStatus) return;
  const msg = String(message || '').trim();
  if (!msg) {
    els.sharedLinksStatus.classList.add('hidden');
    els.sharedLinksStatus.textContent = '';
    els.sharedLinksStatus.classList.remove('ok', 'err');
    return;
  }
  els.sharedLinksStatus.textContent = msg;
  els.sharedLinksStatus.classList.remove('hidden');
  els.sharedLinksStatus.classList.toggle('ok', kind === 'ok');
  els.sharedLinksStatus.classList.toggle('err', kind !== 'ok');
}

function _fmtDnsShareTime(isoValue) {
  const raw = String(isoValue || '').trim();
  if (!raw) return tr('dns_shares_never');
  const dt = new Date(raw);
  if (!Number.isFinite(dt.getTime())) return raw;
  try {
    return dt.toLocaleString();
  } catch {
    return raw;
  }
}

async function _copySharedLink(link) {
  const value = String(link || '').trim();
  if (!value) {
    showSharedStatus(tr('dns_shares_link_unavailable'), 'err');
    return;
  }
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(value);
    } else {
      const temp = document.createElement('textarea');
      temp.value = value;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    showSharedStatus(tr('dns_shares_copy_ok'), 'ok');
  } catch {
    showSharedStatus(tr('dns_shares_copy_failed'), 'err');
  }
}

function adminShareUrl(id) {
  return Number(id) < 0 ? `/api/admin/moment-shares/${Math.abs(Number(id))}` : `/api/admin/shares/${encodeURIComponent(String(id))}`;
}

function renderDnsSharesList() {
  if (!els.sharedLinksList) return;
  const items = Array.isArray(state.sharedLinks) ? state.sharedLinks : [];
  if (!items.length) {
    els.sharedLinksList.innerHTML = `<div class="mini-label">${escapeHtml(tr('dns_shares_empty'))}</div>`;
    return;
  }
  const rows = items.map((item) => {
    const permission = String(item.permission || 'view');
    const permissionLabel = permission === 'manage'
      ? tr('mapper_share_perm_manage')
      : (permission === 'upload'
        ? tr('mapper_share_perm_upload')
        : tr('mapper_share_perm_view'));
    const folder = String(item.share_name || '').trim() || `uploads/${String(item.folder_path || '')}`;
    const link = String(item.link || '');
    const linkCell = link
      ? `<div class="mini-label" style="max-width:420px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${escapeHtml(link)}">${escapeHtml(link)}</div>`
      : `<span class="mini-label">${escapeHtml(tr('dns_shares_link_unavailable'))}</span>`;
    const isActive = !!item.active;
    const actionBtn = isActive
      ? `<button type="button" class="btn danger small" data-share-revoke="${Number(item.id || 0)}">${escapeHtml(tr('dns_shares_deactivate'))}</button>`
      : `<button type="button" class="btn small" data-share-activate="${Number(item.id || 0)}">${escapeHtml(tr('dns_shares_activate'))}</button>`;
    const editBtn = `<button type="button" class="btn small" data-share-edit="${Number(item.id || 0)}">${escapeHtml(tr('dns_shares_edit'))}</button>`;
    const deleteBtn = `<button type="button" class="btn danger small" data-share-delete="${Number(item.id || 0)}">${escapeHtml(tr('dns_shares_delete'))}</button>`;
    const extendBtn = isActive
      ? `<button type="button" class="btn small" data-share-extend="${Number(item.id || 0)}">${escapeHtml(tr('dns_shares_extend'))}</button>`
      : '';
    const qrBtn = `<button type="button" class="btn small" data-share-qr="${Number(item.id || 0)}">QR</button>`;
    return `
      <tr>
        <td class="col-folder">${item.kind === 'moment' ? '<span class="mini-label">Minde · </span>' : ''}${escapeHtml(folder)}</td>
        <td class="col-access" data-label="${escapeHtml(tr('dns_shares_col_access'))}">${escapeHtml(permissionLabel)}</td>
        <td class="col-expires" data-label="${escapeHtml(tr('dns_shares_col_expires'))}">${escapeHtml(_fmtDnsShareTime(item.expires_at))}</td>
        <td class="col-last-used">${escapeHtml(_fmtDnsShareTime(item.last_used_at))}</td>
        <td class="col-link">${linkCell}</td>
        <td class="col-actions" style="text-align:right;">
          <div class="dns-share-actions">
            <button type="button" class="btn small" data-share-copy="${Number(item.id || 0)}">${escapeHtml(tr('dns_shares_copy'))}</button>
            ${qrBtn}
            ${editBtn}
            ${extendBtn}
            ${actionBtn}
            ${deleteBtn}
          </div>
        </td>
      </tr>
    `;
  }).join('');

  els.sharedLinksList.innerHTML = `
    <div class="data-table dns-shares-table-wrap">
      <table>
        <thead>
          <tr>
            <th class="col-folder">${escapeHtml(tr('dns_shares_col_folder'))}</th>
            <th class="col-access">${escapeHtml(tr('dns_shares_col_access'))}</th>
            <th class="col-expires">${escapeHtml(tr('dns_shares_col_expires'))}</th>
            <th class="col-last-used">${escapeHtml(tr('dns_shares_col_last_used'))}</th>
            <th class="col-link">${escapeHtml(tr('dns_shares_col_link'))}</th>
            <th class="col-actions" style="text-align:right;">${escapeHtml(tr('dns_shares_col_actions'))}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

async function loadDnsShares() {
  if (!els.sharedLinksList) return;
  showSharedStatus('');
  els.sharedLinksList.innerHTML = `<div class="mini-label">${escapeHtml(tr('dns_shares_loading'))}</div>`;
  try {
    const res = await fetch('/api/admin/shares?include_inactive=1');
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      state.sharedLinks = [];
      els.sharedLinksList.innerHTML = `<div class="mini-label">${escapeHtml((data && data.error) || tr('dns_shares_load_failed'))}</div>`;
      return;
    }
    state.sharedLinks = Array.isArray(data.items) ? data.items : [];
    renderDnsSharesList();
  } catch {
    state.sharedLinks = [];
    els.sharedLinksList.innerHTML = `<div class="mini-label">${escapeHtml(tr('dns_shares_load_failed'))}</div>`;
  }
}

// --- Tokens tab: paired external API clients (e.g. kamera-import) ---

function showClientTokensPendingStatus(txt, type) {
  if (!els.clientTokensPendingStatus) return;
  if (!txt) { els.clientTokensPendingStatus.classList.add('hidden'); return; }
  els.clientTokensPendingStatus.textContent = txt;
  els.clientTokensPendingStatus.className = `status${type ? ' ' + type : ''}`;
}

function showClientTokensStatus(txt, type) {
  if (!els.clientTokensStatus) return;
  if (!txt) { els.clientTokensStatus.classList.add('hidden'); return; }
  els.clientTokensStatus.textContent = txt;
  els.clientTokensStatus.className = `status${type ? ' ' + type : ''}`;
}

function _fmtClientTokenTime(isoValue) {
  const raw = String(isoValue || '').trim();
  if (!raw) return 'Aldrig';
  const dt = new Date(raw);
  if (!Number.isFinite(dt.getTime())) return raw;
  try { return dt.toLocaleString(); } catch { return raw; }
}

function _clientTokenFolderSelectHtml(selectedValue = '') {
  const folders = Array.isArray(state.sharedFolderOptions) ? state.sharedFolderOptions : [];
  const selected = String(selectedValue || '').trim();
  const options = folders.map((folder) => {
    const value = String(folder || '').trim();
    return `<option value="${escapeHtml(value)}"${value === selected ? ' selected' : ''}>${escapeHtml(value)}</option>`;
  }).join('');
  const missingCurrent = selected && !folders.includes(selected)
    ? `<option value="${escapeHtml(selected)}" selected disabled>${escapeHtml(selected)} (mappen findes ikke længere)</option>`
    : '';
  const placeholder = folders.length ? 'Vælg eksisterende mappe…' : 'Ingen mapper fundet';
  return `<select class="input-number" data-client-folder-input><option value=""${selected ? '' : ' selected'} disabled>${placeholder}</option>${missingCurrent}${options}</select>`;
}

function renderClientTokensPendingList() {
  if (!els.clientTokensPendingList) return;
  const items = (Array.isArray(state.clientTokens) ? state.clientTokens : []).filter((c) => c.status === 'pending');
  if (!items.length) {
    els.clientTokensPendingList.innerHTML = `<div class="mini-label">Ingen ventende anmodninger.</div>`;
    return;
  }
  const rows = items.map((item) => `
    <div class="client-token-row" data-client-row="${Number(item.id || 0)}">
      <div class="client-token-row-main">
        <div class="client-token-row-name">${escapeHtml(item.name || 'Ukendt enhed')}</div>
        <div class="mini-label">Kode: <strong>${escapeHtml(item.verify_code || '')}</strong> · bekræft den matcher det appen viser · anmodet ${escapeHtml(_fmtClientTokenTime(item.requested_at))}</div>
      </div>
      <div class="client-token-row-actions">
        ${_clientTokenFolderSelectHtml()}
        <button type="button" class="btn primary small" data-client-approve="${Number(item.id || 0)}">Godkend</button>
        <button type="button" class="btn danger small" data-client-deny="${Number(item.id || 0)}">Afvis</button>
      </div>
    </div>
  `).join('');
  els.clientTokensPendingList.innerHTML = rows;
}

function renderClientTokensList() {
  if (!els.clientTokensList) return;
  const items = (Array.isArray(state.clientTokens) ? state.clientTokens : []).filter((c) => c.status !== 'pending');
  if (!items.length) {
    els.clientTokensList.innerHTML = `<div class="mini-label">Ingen forbundne enheder endnu.</div>`;
    return;
  }
  const statusLabels = { approved: 'Forbundet', denied: 'Afvist', revoked: 'Tilbagekaldt' };
  const statusPillClass = { approved: 'pill ok', denied: 'pill', revoked: 'pill danger' };
  const rows = items.map((item) => {
    const status = String(item.status || '');
    const folderInput = status === 'approved'
      ? `${_clientTokenFolderSelectHtml(item.target_folder || '')}<button type="button" class="btn small" data-client-save-folder="${Number(item.id || 0)}">Gem</button>`
      : '';
    const revokeBtn = status === 'approved'
      ? `<button type="button" class="btn danger small" data-client-revoke="${Number(item.id || 0)}">Tilbagekald</button>`
      : `<button type="button" class="btn small" data-client-delete="${Number(item.id || 0)}">Fjern</button>`;
    const detail = status === 'approved'
      ? `Mappe: ${escapeHtml(item.target_folder || '-')} · forbundet ${escapeHtml(_fmtClientTokenTime(item.approved_at))} · sidst brugt ${escapeHtml(_fmtClientTokenTime(item.last_used_at))}`
      : `Anmodet ${escapeHtml(_fmtClientTokenTime(item.requested_at))}`;
    return `
      <div class="client-token-row" data-client-row="${Number(item.id || 0)}">
        <div class="client-token-row-main">
          <div class="client-token-row-name">${escapeHtml(item.name || 'Ukendt enhed')} <span class="${statusPillClass[status] || 'pill'}">${escapeHtml(statusLabels[status] || status)}</span></div>
          <div class="mini-label">${detail}</div>
        </div>
        <div class="client-token-row-actions">
          ${folderInput}
          ${revokeBtn}
        </div>
      </div>
    `;
  }).join('');
  els.clientTokensList.innerHTML = rows;
}

async function loadClientTokens() {
  if (!els.clientTokensPendingList && !els.clientTokensList) return;
  showClientTokensPendingStatus('');
  showClientTokensStatus('');
  try {
    await loadSharedFolderOptions(true);
  } catch {}
  try {
    const res = await fetch('/api/admin/clients');
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      const msg = (data && data.error) || 'Kunne ikke hente enheder.';
      if (els.clientTokensPendingList) els.clientTokensPendingList.innerHTML = `<div class="mini-label">${escapeHtml(msg)}</div>`;
      if (els.clientTokensList) els.clientTokensList.innerHTML = `<div class="mini-label">${escapeHtml(msg)}</div>`;
      return;
    }
    state.clientTokens = Array.isArray(data.clients) ? data.clients : [];
    renderClientTokensPendingList();
    renderClientTokensList();
  } catch {
    const msg = 'Kunne ikke hente enheder.';
    if (els.clientTokensPendingList) els.clientTokensPendingList.innerHTML = `<div class="mini-label">${escapeHtml(msg)}</div>`;
    if (els.clientTokensList) els.clientTokensList.innerHTML = `<div class="mini-label">${escapeHtml(msg)}</div>`;
  }
}

async function _postClientTokenAction(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body || {}),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok && data && data.ok, error: data && data.error };
}

async function _handleClientTokensClick(e) {
  const target = e.target instanceof HTMLElement ? e.target : null;
  if (!target) return;

  const approveId = target.getAttribute('data-client-approve');
  if (approveId) {
    const row = target.closest('[data-client-row]');
    const input = row ? row.querySelector('[data-client-folder-input]') : null;
    const folder = input ? String(input.value || '').trim() : '';
    if (!folder) { showClientTokensPendingStatus('Vælg en mappe før du godkender.', 'err'); return; }
    target.disabled = true;
    const { ok, error } = await _postClientTokenAction(`/api/admin/clients/${approveId}/approve`, { target_folder: folder });
    if (!ok) { showClientTokensPendingStatus(error || 'Kunne ikke godkende.', 'err'); target.disabled = false; return; }
    showClientTokensPendingStatus('Godkendt.', 'ok');
    await loadClientTokens();
    return;
  }

  const denyId = target.getAttribute('data-client-deny');
  if (denyId) {
    target.disabled = true;
    const { ok, error } = await _postClientTokenAction(`/api/admin/clients/${denyId}/deny`, {});
    if (!ok) { showClientTokensPendingStatus(error || 'Kunne ikke afvise.', 'err'); target.disabled = false; return; }
    await loadClientTokens();
    return;
  }

  const revokeId = target.getAttribute('data-client-revoke');
  if (revokeId) {
    target.disabled = true;
    const { ok, error } = await _postClientTokenAction(`/api/admin/clients/${revokeId}/revoke`, {});
    if (!ok) { showClientTokensStatus(error || 'Kunne ikke tilbagekalde.', 'err'); target.disabled = false; return; }
    showClientTokensStatus('Adgang tilbagekaldt.', 'ok');
    await loadClientTokens();
    return;
  }

  const deleteId = target.getAttribute('data-client-delete');
  if (deleteId) {
    target.disabled = true;
    const { ok, error } = await _postClientTokenAction(`/api/admin/clients/${deleteId}/delete`, {});
    if (!ok) { showClientTokensStatus(error || 'Kunne ikke fjerne.', 'err'); target.disabled = false; return; }
    await loadClientTokens();
    return;
  }

  const saveFolderId = target.getAttribute('data-client-save-folder');
  if (saveFolderId) {
    const row = target.closest('[data-client-row]');
    const input = row ? row.querySelector('[data-client-folder-input]') : null;
    const folder = input ? String(input.value || '').trim() : '';
    if (!folder) { showClientTokensStatus('Vælg en mappe.', 'err'); return; }
    target.disabled = true;
    const { ok, error } = await _postClientTokenAction(`/api/admin/clients/${saveFolderId}/folder`, { target_folder: folder });
    if (!ok) { showClientTokensStatus(error || 'Kunne ikke gemme mappe.', 'err'); target.disabled = false; return; }
    showClientTokensStatus('Mappe opdateret.', 'ok');
    await loadClientTokens();
    return;
  }
}

if (els.clientTokensPendingList) els.clientTokensPendingList.addEventListener('click', _handleClientTokensClick);
if (els.clientTokensList) els.clientTokensList.addEventListener('click', _handleClientTokensClick);

function showSharedEditError(message = '') {
  if (!els.sharedEditError) return;
  const msg = String(message || '').trim();
  if (!msg) {
    els.sharedEditError.classList.add('hidden');
    els.sharedEditError.textContent = '';
    return;
  }
  els.sharedEditError.textContent = msg;
  els.sharedEditError.classList.remove('hidden');
}

function _collectShareFoldersFromItem(item) {
  const list = [];
  const paths = Array.isArray(item && item.folder_paths) ? item.folder_paths : [];
  paths.forEach((value) => {
    const fp = String(value || '').trim();
    if (fp && !list.includes(fp)) list.push(fp);
  });
  const fallback = String((item && item.folder_path) || '').trim();
  if (fallback && !list.includes(fallback)) list.push(fallback);
  return list;
}

function _deriveEditExpiryState(expiresAtRaw) {
  const raw = String(expiresAtRaw || '').trim();
  if (!raw) return { never: true, value: '0', unit: 'days' };
  const dt = new Date(raw);
  if (!Number.isFinite(dt.getTime())) return { never: false, value: '7', unit: 'days' };
  const diffMs = dt.getTime() - Date.now();
  if (!Number.isFinite(diffMs) || diffMs <= 0) return { never: false, value: '1', unit: 'days' };
  const hours = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60)));
  if (hours <= 48) return { never: false, value: String(hours), unit: 'hours' };
  return { never: false, value: String(Math.max(1, Math.ceil(hours / 24))), unit: 'days' };
}

function _syncSharedEditNeverToggle() {
  const never = !!(els.sharedEditNeverToggle && els.sharedEditNeverToggle.checked);
  if (els.sharedEditExpireValue) {
    els.sharedEditExpireValue.disabled = never;
    if (never) {
      els.sharedEditExpireValue.value = '0';
    } else {
      const raw = String(els.sharedEditExpireValue.value || '').trim();
      const val = Number(raw);
      if (!raw || !Number.isFinite(val) || val <= 0) els.sharedEditExpireValue.value = '7';
    }
  }
  if (els.sharedEditExpireUnit) els.sharedEditExpireUnit.disabled = never;
}

function _syncSharedEditPasswordToggle() {
  const enabled = !!(els.sharedEditPasswordToggle && els.sharedEditPasswordToggle.checked);
  if (els.sharedEditPasswordWrap) els.sharedEditPasswordWrap.classList.toggle('hidden', !enabled);
  if (!enabled && els.sharedEditPasswordInput) els.sharedEditPasswordInput.value = '';
}

function closeSharedEditModal() {
  if (!els.sharedEditModal) return;
  state.sharedEditLoadToken = Number(state.sharedEditLoadToken || 0) + 1;
  els.sharedEditModal.classList.add('hidden');
  els.sharedEditModal.removeAttribute('aria-busy');
  state.sharedEditShareId = 0;
  if (els.sharedEditModalSave) {
    els.sharedEditModalSave.disabled = false;
    els.sharedEditModalSave.classList.remove('loading');
  }
  showSharedEditError('');
}

async function loadSharedFolderOptions(force = false) {
  if (!force && Array.isArray(state.sharedFolderOptions) && state.sharedFolderOptions.length) {
    return state.sharedFolderOptions.slice();
  }
  const { res, data } = await fetchUploadDestinationConfig('uploads');
  if (!res.ok || !data || !data.ok) {
    throw new Error((data && data.error) || tr('dns_shares_edit_load_folders_failed'));
  }
  const folders = Array.isArray(data.folders)
    ? data.folders.map((v) => String(v || '').trim()).filter((v) => !!v)
    : [];
  const cleaned = folders.filter((value) => {
    const parts = String(value || '')
      .split('/')
      .map((seg) => String(seg || '').trim().toLowerCase())
      .filter(Boolean);
    return !parts.includes('@eadir');
  });
  state.sharedFolderOptions = Array.from(new Set(cleaned));
  return state.sharedFolderOptions.slice();
}

function _renderSharedEditFolders(allFolders, selectedFolders) {
  if (!els.sharedEditFolders) return;
  const selectedSet = new Set((Array.isArray(selectedFolders) ? selectedFolders : []).map((v) => String(v || '').trim()).filter(Boolean));
  const rows = Array.isArray(allFolders) ? allFolders : [];
  if (!rows.length) {
    els.sharedEditFolders.innerHTML = `<div class="mini-label">${escapeHtml(tr('dns_shares_edit_no_folders'))}</div>`;
    return;
  }
  els.sharedEditFolders.innerHTML = '';
  rows.forEach((folderPath) => {
    const fp = String(folderPath || '').trim();
    if (!fp) return;
    const row = document.createElement('label');
    row.className = 'toolbar';
    row.style.justifyContent = 'flex-start';
    row.style.gap = '10px';
    row.style.margin = '0 0 8px';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.setAttribute('data-folder-path', fp);
    cb.checked = selectedSet.has(fp);
    const text = document.createElement('span');
    text.className = 'mini-label';
    text.textContent = `uploads/${fp}`;
    row.appendChild(cb);
    row.appendChild(text);
    els.sharedEditFolders.appendChild(row);
  });
}

async function openSharedEditModal(shareId) {
  if (Number(shareId) < 0) return editMomentShare(shareId);
  if (!els.sharedEditModal) return;
  const sid = Number(shareId || 0) || 0;
  if (!sid) return;
  const item = Array.isArray(state.sharedLinks) ? state.sharedLinks.find((s) => Number(s.id || 0) === sid) : null;
  if (!item) {
    showSharedStatus(tr('dns_shares_edit_failed'), 'err');
    return;
  }
  showSharedEditError('');
  state.sharedEditShareId = sid;
  const loadToken = Number(state.sharedEditLoadToken || 0) + 1;
  state.sharedEditLoadToken = loadToken;
  els.sharedEditModal.classList.remove('hidden');
  els.sharedEditModal.setAttribute('aria-busy', 'true');
  if (els.sharedEditModalSave) els.sharedEditModalSave.disabled = true;
  applyUiLanguage();

  const selectedFolders = _collectShareFoldersFromItem(item);
  _renderSharedEditFolders(selectedFolders, selectedFolders);

  if (els.sharedEditNameInput) {
    const name = String(item.share_name || '').trim();
    const fallback = selectedFolders.length === 1 ? `uploads/${selectedFolders[0]}` : `${selectedFolders.length} mapper`;
    els.sharedEditNameInput.value = name || fallback;
  }
  const expiry = _deriveEditExpiryState(item.expires_at);
  if (els.sharedEditNeverToggle) els.sharedEditNeverToggle.checked = !!expiry.never;
  if (els.sharedEditExpireValue) els.sharedEditExpireValue.value = String(expiry.value || '7');
  if (els.sharedEditExpireUnit) els.sharedEditExpireUnit.value = expiry.unit || 'days';
  _syncSharedEditNeverToggle();

  if (els.sharedEditPermission) {
    const permission = String(item.permission || 'view');
    els.sharedEditPermission.value = permission === 'download' ? 'view' : permission;
  }
  if (els.sharedEditDuckdnsToggle) {
    els.sharedEditDuckdnsToggle.checked = !!item.use_duckdns;
    els.sharedEditDuckdnsToggle.disabled = true;
  }
  if (els.sharedEditPasswordToggle) els.sharedEditPasswordToggle.checked = !!item.password_enabled;
  if (els.sharedEditPasswordInput) els.sharedEditPasswordInput.value = '';
  _syncSharedEditPasswordToggle();

  if (els.sharedEditShowOthersToggle) els.sharedEditShowOthersToggle.checked = item.show_others_uploads !== false;
  if (els.sharedEditRequireNameToggle) els.sharedEditRequireNameToggle.checked = !!item.require_visitor_name;

  const [foldersResult] = await Promise.allSettled([
    loadSharedFolderOptions(true),
    refreshShareDuckdnsConfig(),
  ]);
  if (loadToken !== Number(state.sharedEditLoadToken || 0) || sid !== Number(state.sharedEditShareId || 0)) return;

  if (foldersResult.status === 'fulfilled') {
    const options = Array.from(new Set([...(state.sharedFolderOptions || []), ...selectedFolders]))
      .sort((a, b) => String(a || '').localeCompare(String(b || ''), 'da-DK'));
    _renderSharedEditFolders(options, selectedFolders);
  } else {
    showSharedEditError((foldersResult.reason && foldersResult.reason.message) || tr('dns_shares_edit_load_folders_failed'));
  }
  if (els.sharedEditDuckdnsToggle) {
    const duckdnsEnabled = !!state.shareDuckdnsConfigured;
    els.sharedEditDuckdnsToggle.disabled = !duckdnsEnabled;
    els.sharedEditDuckdnsToggle.title = duckdnsEnabled ? '' : tr('mapper_share_duckdns_not_configured');
  }
  if (els.sharedEditModalSave) {
    els.sharedEditModalSave.disabled = false;
    els.sharedEditModalSave.classList.remove('loading');
    els.sharedEditModalSave.textContent = tr('dns_shares_edit_save');
  }
  els.sharedEditModal.removeAttribute('aria-busy');
}

async function saveSharedEditModal() {
  const shareId = Number(state.sharedEditShareId || 0) || 0;
  if (!shareId) return;
  const folders = [];
  if (els.sharedEditFolders) {
    const checks = Array.from(els.sharedEditFolders.querySelectorAll('input[data-folder-path]:checked'));
    checks.forEach((cb) => {
      const fp = String(cb.getAttribute('data-folder-path') || '').trim();
      if (fp && !folders.includes(fp)) folders.push(fp);
    });
  }
  if (!folders.length) {
    showSharedEditError(tr('dns_shares_edit_select_folder'));
    return;
  }

  let expiresValue = 0;
  const neverExpires = !!(els.sharedEditNeverToggle && els.sharedEditNeverToggle.checked);
  if (!neverExpires) {
    const raw = String((els.sharedEditExpireValue && els.sharedEditExpireValue.value) || '').trim();
    if (!raw) {
      expiresValue = 0;
    } else {
      const parsed = Number(raw);
      if (!Number.isFinite(parsed) || parsed < 0) {
        showSharedEditError(tr('dns_shares_edit_invalid_expiry'));
        return;
      }
      expiresValue = Math.floor(parsed);
    }
  }

  const shareName = String((els.sharedEditNameInput && els.sharedEditNameInput.value) || '').trim();
  const permission = String((els.sharedEditPermission && els.sharedEditPermission.value) || 'view');
  const useDuckdns = !!(els.sharedEditDuckdnsToggle && els.sharedEditDuckdnsToggle.checked);
  const requireVisitorName = !!(els.sharedEditRequireNameToggle && els.sharedEditRequireNameToggle.checked);
  const passwordEnabled = !!(els.sharedEditPasswordToggle && els.sharedEditPasswordToggle.checked);
  const password = String((els.sharedEditPasswordInput && els.sharedEditPasswordInput.value) || '');
  if (passwordEnabled && password && password.length < 4) {
    showSharedEditError(tr('mapper_share_password_placeholder'));
    return;
  }

  const saveBtn = els.sharedEditModalSave;
  const original = saveBtn ? saveBtn.textContent : tr('dns_shares_edit_save');
  showSharedEditError('');
  try {
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.classList.add('loading');
      saveBtn.textContent = tr('dns_shares_edit_saving');
    }
    const res = await fetch(`${adminShareUrl(shareId)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        share_name: shareName,
        folder_paths: folders,
        permission,
        expires_value: neverExpires ? 0 : expiresValue,
        expires_unit: String((els.sharedEditExpireUnit && els.sharedEditExpireUnit.value) || 'days'),
        use_duckdns: useDuckdns,
        show_others_uploads: !!els.sharedEditShowOthersToggle?.checked,
        require_visitor_name: requireVisitorName,
        password_enabled: passwordEnabled,
        password,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showSharedEditError((data && data.error) || tr('dns_shares_edit_failed'));
      return;
    }
    closeSharedEditModal();
    showSharedStatus(tr('dns_shares_edit_saved'), 'ok');
    await loadDnsShares();
  } catch {
    showSharedEditError(tr('dns_shares_edit_failed'));
  } finally {
    if (saveBtn) {
      saveBtn.classList.remove('loading');
      saveBtn.disabled = false;
      saveBtn.textContent = original || tr('dns_shares_edit_save');
    }
  }
}

async function revokeDnsShare(shareId) {
  if (!shareId) return;
  if (!window.confirm(tr('dns_shares_deactivate_confirm'))) return;
  try {
    const res = await fetch(`${adminShareUrl(shareId)}/revoke`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showSharedStatus((data && data.error) || tr('dns_shares_revoke_failed'), 'err');
      return;
    }
    showSharedStatus(tr('dns_shares_deactivate_ok'), 'ok');
    await loadDnsShares();
  } catch {
    showSharedStatus(tr('dns_shares_revoke_failed'), 'err');
  }
}

async function activateDnsShare(shareId) {
  if (!shareId) return;
  const raw = window.prompt(tr('dns_shares_activate_prompt'), '7');
  if (raw === null) return;
  const value = String(raw || '').trim();
  let days = 0;
  if (value) {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed < 0) {
      showSharedStatus(tr('dns_shares_activate_failed'), 'err');
      return;
    }
    days = Math.floor(parsed);
  }
  try {
    const res = await fetch(`${adminShareUrl(shareId)}/activate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ expires_value: days, expires_unit: 'days' }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showSharedStatus((data && data.error) || tr('dns_shares_activate_failed'), 'err');
      return;
    }
    showSharedStatus(tr('dns_shares_activate_ok'), 'ok');
    await loadDnsShares();
  } catch {
    showSharedStatus(tr('dns_shares_activate_failed'), 'err');
  }
}

async function deleteDnsShare(shareId) {
  if (!shareId) return;
  if (!window.confirm(tr('dns_shares_delete_confirm'))) return;
  try {
    const res = await fetch(`${adminShareUrl(shareId)}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showSharedStatus((data && data.error) || tr('dns_shares_delete_failed'), 'err');
      return;
    }
    showSharedStatus(tr('dns_shares_delete_ok'), 'ok');
    await loadDnsShares();
  } catch {
    showSharedStatus(tr('dns_shares_delete_failed'), 'err');
  }
}

async function _downloadQrForLink(link, filename = 'share-qr.png') {
  const value = String(link || '').trim();
  if (!value) return;
  try {
    const res = await fetch(`/api/qr?text=${encodeURIComponent(value)}&box=6&border=2`, { cache: 'no-store' });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch {}
}

async function extendDnsShare(shareId) {
  if (!shareId) return;
  const raw = window.prompt(tr('dns_shares_extend_prompt'), '7');
  if (raw === null) return;
  const value = String(raw || '').trim();
  let days = 0;
  if (value) {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed < 0) {
      showSharedStatus(tr('dns_shares_extend_failed'), 'err');
      return;
    }
    days = Math.floor(parsed);
  }
  try {
    const res = await fetch(`${adminShareUrl(shareId)}/extend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ expires_value: days, expires_unit: 'days' }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showSharedStatus((data && data.error) || tr('dns_shares_extend_failed'), 'err');
      return;
    }
    showSharedStatus(tr('dns_shares_extend_ok'), 'ok');
    await loadDnsShares();
  } catch {
    showSharedStatus(tr('dns_shares_extend_failed'), 'err');
  }
}

async function loadDnsSettings() {
  if (!els.dnsDuckdnsBaseUrlInput) return;
  showDnsStatus('');
  try {
    const res = await fetch('/api/settings/dns');
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showDnsStatus((data && data.error) || tr('dns_load_failed'), 'err');
      return;
    }
    els.dnsDuckdnsBaseUrlInput.value = String(data.duckdns_base_url || '');
  } catch {
    showDnsStatus(tr('dns_load_failed'), 'err');
  }
}

async function saveDnsSettings() {
  if (!els.dnsDuckdnsBaseUrlInput) return;
  const saveBtn = els.dnsSaveBtn;
  const original = saveBtn ? saveBtn.textContent : tr('dns_save');
  showDnsStatus('');
  try {
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.classList.add('loading');
    }
    const res = await fetch('/api/settings/dns', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        duckdns_base_url: String((els.dnsDuckdnsBaseUrlInput.value || '')).trim(),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showDnsStatus((data && data.error) || tr('dns_save_failed'), 'err');
      return;
    }
    els.dnsDuckdnsBaseUrlInput.value = String(data.duckdns_base_url || '');
    const effectiveBaseUrl = String(data.effective_duckdns_base_url || '').trim();
    state.shareDuckdnsConfigured = !!effectiveBaseUrl;
    state.shareDuckdnsEffectiveBaseUrl = effectiveBaseUrl;
    showDnsStatus(tr('dns_saved'), 'ok');
  } catch {
    showDnsStatus(tr('dns_save_failed'), 'err');
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.classList.remove('loading');
      saveBtn.textContent = original || tr('dns_save');
    }
  }
}

function showAiPerfStatus(message, kind = 'ok') {
  if (!els.aiPerfStatus) return;
  const msg = String(message || '').trim();
  if (!msg) {
    els.aiPerfStatus.classList.add('hidden');
    els.aiPerfStatus.textContent = '';
    els.aiPerfStatus.classList.remove('ok', 'err');
    return;
  }
  els.aiPerfStatus.textContent = msg;
  els.aiPerfStatus.classList.remove('hidden');
  els.aiPerfStatus.classList.toggle('ok', kind === 'ok');
  els.aiPerfStatus.classList.toggle('err', kind !== 'ok');
}

async function loadAiPerformanceSettings() {
  if (!els.aiIngestThrottleInput || !els.facesThrottleInput) return;
  showAiPerfStatus('');
  try {
    const res = await fetch('/api/settings/ai-performance');
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showAiPerfStatus((data && data.error) || 'Kunne ikke hente AI-ydelse.', 'err');
      return;
    }
    els.aiIngestThrottleInput.value = String(data.ai_ingest_throttle_sec ?? '0.04');
    els.facesThrottleInput.value = String(data.faces_index_throttle_sec ?? '0.06');
  } catch {
    showAiPerfStatus('Kunne ikke hente AI-ydelse.', 'err');
  }
}

async function saveAiPerformanceSettings() {
  if (!els.aiIngestThrottleInput || !els.facesThrottleInput) return;
  const saveBtn = els.aiPerfSaveBtn;
  const original = saveBtn ? saveBtn.textContent : 'Gem ydelse';
  showAiPerfStatus('');
  try {
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.classList.add('loading');
    }
    const aiValue = Number(els.aiIngestThrottleInput.value);
    const facesValue = Number(els.facesThrottleInput.value);
    const res = await fetch('/api/settings/ai-performance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ai_ingest_throttle_sec: Number.isFinite(aiValue) ? aiValue : 0,
        faces_index_throttle_sec: Number.isFinite(facesValue) ? facesValue : 0,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showAiPerfStatus((data && data.error) || 'Kunne ikke gemme AI-ydelse.', 'err');
      return;
    }
    els.aiIngestThrottleInput.value = String(data.ai_ingest_throttle_sec ?? els.aiIngestThrottleInput.value);
    els.facesThrottleInput.value = String(data.faces_index_throttle_sec ?? els.facesThrottleInput.value);
    showAiPerfStatus('AI-ydelse gemt (gælder med det samme).', 'ok');
  } catch {
    showAiPerfStatus('Kunne ikke gemme AI-ydelse.', 'err');
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.classList.remove('loading');
      saveBtn.textContent = original || 'Gem ydelse';
    }
  }
}

function applyAiPerfPreset(kind) {
  if (!els.aiIngestThrottleInput || !els.facesThrottleInput) return;
  const presets = {
    low: { ai: 0.12, faces: 0.16 },
    normal: { ai: 0.04, faces: 0.06 },
    fast: { ai: 0.00, faces: 0.00 },
  };
  const p = presets[kind] || presets.normal;
  els.aiIngestThrottleInput.value = p.ai.toFixed(2);
  els.facesThrottleInput.value = p.faces.toFixed(2);
}

function showUploadWorkflowStatus(message, kind = 'ok') {
  if (!els.uploadWorkflowStatus) return;
  const msg = String(message || '').trim();
  if (!msg) {
    els.uploadWorkflowStatus.classList.add('hidden');
    els.uploadWorkflowStatus.textContent = '';
    els.uploadWorkflowStatus.classList.remove('ok', 'err');
    return;
  }
  els.uploadWorkflowStatus.textContent = msg;
  els.uploadWorkflowStatus.classList.remove('hidden');
  els.uploadWorkflowStatus.classList.toggle('ok', kind === 'ok');
  els.uploadWorkflowStatus.classList.toggle('err', kind !== 'ok');
}

function _applyUploadWorkflowData(data) {
  if (!data || typeof data !== 'object') return;
  const mode = String(data.mode || 'gentle').toLowerCase() === 'aggressive' ? 'aggressive' : 'gentle';
  state.uploadWorkflowMode = mode;
  state.uploadWorkflowBatchSize = Number(data.batch_size || 4) || 4;
  state.uploadWorkflowThumbnailsUseGpu = !!data.thumbnails_use_gpu;
  if (els.uploadWorkflowModeGentle) els.uploadWorkflowModeGentle.checked = mode === 'gentle';
  if (els.uploadWorkflowModeAggressive) els.uploadWorkflowModeAggressive.checked = mode === 'aggressive';
  if (els.uploadWorkflowBatchSize) els.uploadWorkflowBatchSize.value = String(state.uploadWorkflowBatchSize);
  if (els.uploadWorkflowExtraInfo) {
    const runtimeText = state.uploadWorkflowThumbnailsUseGpu ? tr('status_runtime_gpu') : tr('status_runtime_cpu');
    els.uploadWorkflowExtraInfo.textContent = tr('upload_workflow_extra_info')
      .replace('{thumb_runtime}', runtimeText)
      .replace('{batch_size}', String(state.uploadWorkflowBatchSize || 4));
  }
}

async function loadUploadWorkflowSettings() {
  if (!els.uploadWorkflowModeGentle || !els.uploadWorkflowModeAggressive) return;
  showUploadWorkflowStatus('');
  try {
    const res = await fetch('/api/settings/upload-workflow');
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showUploadWorkflowStatus((data && data.error) || tr('upload_workflow_load_failed'), 'err');
      return;
    }
    _applyUploadWorkflowData(data);
  } catch {
    showUploadWorkflowStatus(tr('upload_workflow_load_failed'), 'err');
  }
}

async function saveUploadWorkflowSettings() {
  if (!els.uploadWorkflowModeGentle || !els.uploadWorkflowModeAggressive) return;
  const saveBtn = els.uploadWorkflowSaveBtn;
  const original = saveBtn ? saveBtn.textContent : tr('upload_workflow_save');
  showUploadWorkflowStatus('');
  try {
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.classList.add('loading');
    }
    const mode = (els.uploadWorkflowModeAggressive && els.uploadWorkflowModeAggressive.checked) ? 'aggressive' : 'gentle';
    const batchSize = els.uploadWorkflowBatchSize ? Number(els.uploadWorkflowBatchSize.value || 4) : 4;
    const res = await fetch('/api/settings/upload-workflow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode, batch_size: batchSize }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showUploadWorkflowStatus((data && data.error) || tr('upload_workflow_save_failed'), 'err');
      return;
    }
    _applyUploadWorkflowData(data);
    showUploadWorkflowStatus(tr('upload_workflow_saved'), 'ok');
  } catch {
    showUploadWorkflowStatus(tr('upload_workflow_save_failed'), 'err');
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.classList.remove('loading');
      saveBtn.textContent = original || tr('upload_workflow_save');
    }
  }
}

function normalizeUploadFileExtension(value) {
  let raw = String(value || '').trim().toLowerCase();
  if (!raw) return '';
  raw = raw.split('?', 1)[0].split('#', 1)[0].replace(/\\/g, '/').trim();
  if (raw.includes('/')) raw = raw.split('/').pop() || '';
  let ext = raw.startsWith('.') ? raw : '';
  if (!ext) {
    const dot = raw.lastIndexOf('.');
    ext = dot >= 0 ? raw.slice(dot) : `.${raw}`;
  }
  return /^\.[a-z0-9]{1,16}$/.test(ext) ? ext : '';
}

function _summarizeFileExtensions(files) {
  const counts = new Map();
  (Array.isArray(files) ? files : []).forEach((file) => {
    const ext = normalizeUploadFileExtension(file && file.name ? file.name : '') || 'uden filtype';
    counts.set(ext, (counts.get(ext) || 0) + 1);
  });
  return Array.from(counts.entries())
    .sort((a, b) => String(a[0]).localeCompare(String(b[0])))
    .map(([ext, count]) => count > 1 ? `${ext} (${count})` : ext)
    .join(', ');
}

function showFileTypeStatus(message, kind = 'ok') {
  if (!els.fileTypeStatus) return;
  const msg = String(message || '').trim();
  if (!msg) {
    els.fileTypeStatus.classList.add('hidden');
    els.fileTypeStatus.textContent = '';
    els.fileTypeStatus.classList.remove('ok', 'err');
    return;
  }
  els.fileTypeStatus.textContent = msg;
  els.fileTypeStatus.classList.remove('hidden');
  els.fileTypeStatus.classList.toggle('ok', kind === 'ok');
  els.fileTypeStatus.classList.toggle('err', kind !== 'ok');
}

function updateUploadAcceptFromFileTypes() {
  const data = state.uploadFileTypes || {};
  const accept = String(data.upload_accept || '').trim();
  if (els.mapperUploadInput && accept) els.mapperUploadInput.accept = accept;
}

function renderUploadFileTypeSettings() {
  const data = state.uploadFileTypes || {};
  const allowed = Array.isArray(data.allowed_extensions) ? data.allowed_extensions.slice().sort() : [];
  const blocked = Array.isArray(data.blocked_extensions) ? data.blocked_extensions.slice().sort() : [];
  const customSet = new Set(Array.isArray(data.custom_extensions) ? data.custom_extensions : []);
  if (els.fileTypeAllowedList) {
    if (!allowed.length) {
      els.fileTypeAllowedList.innerHTML = `<div class="mini-label">${escapeHtml(tr('file_types_allowed_empty'))}</div>`;
    } else {
      els.fileTypeAllowedList.innerHTML = allowed.map((ext) => {
        const chipClass = customSet.has(ext) ? 'file-type-chip custom' : 'file-type-chip';
        return `<span class="${chipClass}">` +
        `<span>${escapeHtml(ext)}</span>` +
        `<button type="button" data-file-type-remove="${escapeHtml(ext)}" aria-label="Fjern ${escapeHtml(ext)}">&times;</button>` +
        `</span>`;
      }).join('');
    }
  }
  if (els.fileTypeBlockedList) {
    if (!blocked.length) {
      els.fileTypeBlockedList.innerHTML = `<div class="mini-label">${escapeHtml(tr('file_types_blocked_empty'))}</div>`;
    } else {
      els.fileTypeBlockedList.innerHTML = blocked.map((ext) => (
        `<span class="file-type-chip muted">${escapeHtml(ext)}</span>`
      )).join('');
    }
  }
  updateUploadAcceptFromFileTypes();
}

function _applyUploadFileTypesData(data) {
  if (!data || typeof data !== 'object') return;
  const allowed = Array.isArray(data.allowed_extensions) ? data.allowed_extensions.map(normalizeUploadFileExtension).filter(Boolean) : [];
  const supported = Array.isArray(data.supported_extensions) ? data.supported_extensions.map(normalizeUploadFileExtension).filter(Boolean) : [];
  const defaults = Array.isArray(data.default_extensions) ? data.default_extensions.map(normalizeUploadFileExtension).filter(Boolean) : supported.slice();
  const supportedSet = new Set(supported);
  const custom = Array.isArray(data.custom_extensions) ? data.custom_extensions.map(normalizeUploadFileExtension).filter(Boolean) : allowed.filter((ext) => !supportedSet.has(ext));
  const allowedSet = new Set(allowed);
  const blocked = Array.isArray(data.blocked_extensions)
    ? data.blocked_extensions.map(normalizeUploadFileExtension).filter(Boolean)
    : supported.filter((ext) => !allowedSet.has(ext));
  state.uploadFileTypes = {
    allowed_extensions: Array.from(new Set(allowed)).sort(),
    supported_extensions: Array.from(new Set(supported)).sort(),
    default_extensions: Array.from(new Set(defaults)).sort(),
    custom_extensions: Array.from(new Set(custom)).sort(),
    blocked_extensions: Array.from(new Set(blocked)).sort(),
    upload_accept: String(data.upload_accept || allowed.join(',')).trim(),
  };
  state.uploadFileTypesLoaded = true;
  renderUploadFileTypeSettings();
}

async function loadUploadFileTypeSettings(options = {}) {
  const silent = !!(options && options.silent);
  if (!silent) showFileTypeStatus('');
  try {
    const res = await fetch('/api/settings/upload-file-types');
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      if (!silent) showFileTypeStatus((data && data.error) || tr('file_types_load_failed'), 'err');
      return false;
    }
    _applyUploadFileTypesData(data);
    return true;
  } catch {
    if (!silent) showFileTypeStatus(tr('file_types_load_failed'), 'err');
    return false;
  }
}

async function ensureUploadFileTypeSettingsLoaded() {
  if (state.uploadFileTypesLoaded && state.uploadFileTypes) return true;
  if (state.uploadFileTypesLoading) return state.uploadFileTypesLoading;
  state.uploadFileTypesLoading = loadUploadFileTypeSettings({ silent: true }).finally(() => {
    state.uploadFileTypesLoading = null;
  });
  return state.uploadFileTypesLoading;
}

function updateUploadFileTypeBlockedFromAllowed() {
  const data = state.uploadFileTypes || {};
  const supported = Array.isArray(data.supported_extensions) ? data.supported_extensions : [];
  const allowedSet = new Set(Array.isArray(data.allowed_extensions) ? data.allowed_extensions : []);
  data.blocked_extensions = supported.filter((ext) => !allowedSet.has(ext)).sort();
  data.custom_extensions = (Array.isArray(data.allowed_extensions) ? data.allowed_extensions : []).filter((ext) => !supported.includes(ext)).sort();
  data.upload_accept = (Array.isArray(data.allowed_extensions) ? data.allowed_extensions : []).join(',');
}

function addUploadFileTypeFromInput() {
  if (!els.fileTypeInput) return;
  const ext = normalizeUploadFileExtension(els.fileTypeInput.value);
  if (!ext) {
    showFileTypeStatus(tr('file_types_invalid'), 'err');
    return;
  }
  const data = state.uploadFileTypes || {};
  const supported = new Set(Array.isArray(data.supported_extensions) ? data.supported_extensions : []);
  const allowed = new Set(Array.isArray(data.allowed_extensions) ? data.allowed_extensions : []);
  if (allowed.has(ext)) {
    showFileTypeStatus(tr('file_types_duplicate').replace('{ext}', ext), 'err');
    return;
  }
  allowed.add(ext);
  state.uploadFileTypes = {
    ...data,
    allowed_extensions: Array.from(allowed).sort(),
  };
  updateUploadFileTypeBlockedFromAllowed();
  els.fileTypeInput.value = '';
  showFileTypeStatus(supported.size && !supported.has(ext) ? tr('file_types_unsupported').replace('{ext}', ext) : '', 'ok');
  renderUploadFileTypeSettings();
}

async function saveUploadFileTypeSettings() {
  const data = state.uploadFileTypes || {};
  const allowed = Array.isArray(data.allowed_extensions) ? data.allowed_extensions.slice().sort() : [];
  const saveBtn = els.fileTypeSaveBtn;
  const original = saveBtn ? saveBtn.textContent : tr('file_types_save');
  if (!allowed.length) {
    showFileTypeStatus(tr('file_types_allowed_empty'), 'err');
    return;
  }
  showFileTypeStatus('');
  try {
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.classList.add('loading');
    }
    const res = await fetch('/api/settings/upload-file-types', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ allowed_extensions: allowed }),
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok || !payload || !payload.ok) {
      showFileTypeStatus((payload && payload.error) || tr('file_types_save_failed'), 'err');
      return;
    }
    _applyUploadFileTypesData(payload);
    showFileTypeStatus(tr('file_types_saved'), 'ok');
  } catch {
    showFileTypeStatus(tr('file_types_save_failed'), 'err');
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.classList.remove('loading');
      saveBtn.textContent = original || tr('file_types_save');
    }
  }
}

function filterUploadFilesByAllowed(files) {
  const data = state.uploadFileTypes || {};
  const allowed = new Set(Array.isArray(data.allowed_extensions) ? data.allowed_extensions : []);
  if (!allowed.size) return { allowed: files, blocked: [] };
  const pass = [];
  const blocked = [];
  (Array.isArray(files) ? files : []).forEach((file) => {
    const ext = normalizeUploadFileExtension(file && file.name ? file.name : '');
    if (ext && allowed.has(ext)) pass.push(file);
    else blocked.push(file);
  });
  return { allowed: pass, blocked };
}

function showBlockedUploadFiles(blockedFiles) {
  const summary = _summarizeFileExtensions(blockedFiles);
  if (!summary) return;
  showStatus(tr('upload_blocked_file_types').replace('{types}', summary), 'err');
  try {
    ensureUploadMonitorRefs();
    if (els.uploadMonitor) {
      showUploadMonitor();
      const list = Array.isArray(blockedFiles) ? blockedFiles.slice(0, 8) : [];
      list.forEach((file, idx) => {
        addUploadMonitorItem(file && file.name ? file.name : 'fil', false, 'Blokeret filtype', `blocked-${Date.now()}-${idx}`, 0);
      });
      if (els.uploadMonitorSummary) els.uploadMonitorSummary.textContent = `Blokeret: ${blockedFiles.length} fil(er)`;
      if (els.uploadMonitorCurrent) els.uploadMonitorCurrent.textContent = tr('upload_blocked_file_types').replace('{types}', summary);
      scheduleUploadMonitorAutoHide(10000);
    }
  } catch {}
}

function showAppUpdateStatus(message, kind = 'ok') {
  if (!els.appUpdateStatus) return;
  const msg = String(message || '').trim();
  if (!msg) {
    els.appUpdateStatus.classList.add('hidden');
    els.appUpdateStatus.textContent = '';
    els.appUpdateStatus.classList.remove('ok', 'err');
    return;
  }
  els.appUpdateStatus.textContent = msg;
  els.appUpdateStatus.classList.remove('hidden');
  els.appUpdateStatus.classList.toggle('ok', kind === 'ok');
  els.appUpdateStatus.classList.toggle('err', kind !== 'ok');
}

function appUpdateStatusLabel(value) {
  const raw = String(value || '').trim().toLowerCase();
  if (raw === 'idle') return tr('app_update_status_idle');
  if (raw === 'available') return tr('app_update_status_available');
  if (raw === 'checking') return tr('app_update_status_checking');
  if (raw === 'running') return tr('app_update_status_running');
  if (raw === 'success') return tr('app_update_status_success');
  if (raw === 'failed') return tr('app_update_status_failed');
  return tr('app_update_status_unknown');
}

function appUpdatePhaseLabel(value) {
  const raw = String(value || '').trim().toLowerCase();
  const key = `app_update_phase_${raw || 'unknown'}`;
  const translated = tr(key);
  return translated === key ? tr('app_update_phase_unknown') : translated;
}

function renderAppUpdateProgress(item, running) {
  if (!els.appUpdateProgress) return;
  const phase = String(item && item.phase ? item.phase : '').trim().toLowerCase();
  const visible = !!running || !!phase && phase !== 'idle';
  els.appUpdateProgress.classList.toggle('hidden', !visible);
  if (!visible) return;
  const progress = Math.max(0, Math.min(100, Number(item && item.phase_progress) || 0));
  if (els.appUpdatePhaseLabel) els.appUpdatePhaseLabel.textContent = tr('app_update_phase_label');
  if (els.appUpdatePhase) els.appUpdatePhase.textContent = appUpdatePhaseLabel(phase);
  if (els.appUpdateProgressMeta) els.appUpdateProgressMeta.textContent = `${progress}%`;
  if (els.appUpdateProgressBar) els.appUpdateProgressBar.style.width = `${progress}%`;
  if (els.appUpdateProgressTrack) {
    els.appUpdateProgressTrack.setAttribute('aria-valuenow', String(progress));
    els.appUpdateProgressTrack.setAttribute('aria-label', appUpdatePhaseLabel(phase));
  }
  els.appUpdateProgress.classList.toggle('is-failed', phase === 'failed');
}

function appUpdateShortRev(value) {
  const raw = String(value || '').trim();
  if (!raw) return '-';
  return raw.length > 12 ? raw.slice(0, 12) : raw;
}

function renderAppUpdateTabBadge(item = null) {
  const updateState = (item && typeof item === 'object') ? item : (state.appUpdate || {});
  const git = (updateState && updateState.git && typeof updateState.git === 'object') ? updateState.git : {};
  const serviceReachable = updateState.service_reachable !== false;
  const hasGit = !!(git && Object.keys(git).length);
  const available = serviceReachable && hasGit && git.available !== false;
  const autoEnabled = updateState.auto_check_enabled !== false;
  const hasUpdate = !!(available && git.update_available);
  const showBadge = autoEnabled && hasUpdate;

  const tabBtn = document.querySelector('#settingsPanel .tab-btn[data-tab="update"]');
  if (tabBtn) {
    tabBtn.classList.toggle('has-update-badge', showBadge);
    if (showBadge) tabBtn.setAttribute('data-update-badge', tr('app_update_tab_badge'));
    else tabBtn.removeAttribute('data-update-badge');
  }

  const updateOpt = document.querySelector('#settingsTabSelect option[value="update"]');
  if (updateOpt) {
    const base = tr('tab_update');
    updateOpt.textContent = showBadge ? `${base} • ${tr('app_update_tab_badge')}` : base;
  }

  const settingsBadgeText = tr('app_update_tab_badge');
  document.querySelectorAll('.nav-item[data-view="settings"], .mobile-nav-item[data-view="settings"]').forEach((btn) => {
    btn.classList.toggle('has-update-badge', showBadge);
    if (showBadge) {
      btn.setAttribute('data-update-badge', settingsBadgeText);
      btn.setAttribute('title', tr('app_update_status_available'));
    } else {
      btn.removeAttribute('data-update-badge');
      btn.removeAttribute('title');
    }
  });
}

function applyAppUpdateSettingsUi(item = {}) {
  if (!els.appUpdateAutoCheckToggle && !els.appUpdateIntervalInput) return;
  const enabled = item.auto_check_enabled !== false;
  const interval = Math.max(5, Math.min(1440, Number(item.auto_check_interval_minutes || 30) || 30));
  if (els.appUpdateAutoCheckToggle) els.appUpdateAutoCheckToggle.checked = enabled;
  if (els.appUpdateIntervalInput && document.activeElement !== els.appUpdateIntervalInput) {
    els.appUpdateIntervalInput.value = String(interval);
  }
  if (els.appUpdateIntervalInput) els.appUpdateIntervalInput.disabled = !enabled;
  if (els.appUpdateAutoMeta) {
    const next = String(item.next_auto_check_at || '').trim();
    const last = String(item.last_check_at || '').trim();
    if (!enabled) {
      els.appUpdateAutoMeta.textContent = tr('app_update_auto_off');
    } else if (next) {
      els.appUpdateAutoMeta.textContent = tr('app_update_next_check').replace('{time}', fmtDate(next));
    } else if (last) {
      els.appUpdateAutoMeta.textContent = tr('app_update_last_check').replace('{time}', fmtDate(last));
    } else {
      els.appUpdateAutoMeta.textContent = '';
    }
  }
}

function markAppUpdateReconnect() {
  const until = Date.now() + APP_UPDATE_RECONNECT_MAX_MS;
  state.appUpdateReconnectUntil = until;
  try {
    localStorage.setItem(APP_UPDATE_RECONNECT_KEY, JSON.stringify({ until }));
  } catch {}
}

function clearAppUpdateReconnect() {
  state.appUpdateReconnectUntil = 0;
  try { localStorage.removeItem(APP_UPDATE_RECONNECT_KEY); } catch {}
}

function appUpdateReconnectActive() {
  const nowMs = Date.now();
  let until = Number(state.appUpdateReconnectUntil || 0);
  if (!until) {
    try {
      const raw = JSON.parse(localStorage.getItem(APP_UPDATE_RECONNECT_KEY) || '{}') || {};
      until = Number(raw.until || 0);
      if (until) state.appUpdateReconnectUntil = until;
    } catch {
      until = 0;
    }
  }
  if (until > nowMs) return true;
  if (until) clearAppUpdateReconnect();
  return false;
}

function scheduleAppUpdatePageReload() {
  if (appUpdateReloadTimer) return;
  showAppUpdateStatus(tr('app_update_reloading'), 'ok');
  clearAppUpdateReconnect();
  appUpdateReloadTimer = setTimeout(() => {
    try { window.location.reload(); } catch {}
  }, APP_UPDATE_RELOAD_DELAY_MS);
}

function shouldKeepAppUpdatePolling(data = null) {
  if (data && data.running) return true;
  if (appUpdateReconnectActive()) return true;
  if (data && data.service_reachable === false) return true;
  const git = (data && data.git && typeof data.git === 'object') ? data.git : null;
  if (git && git.available === false) return true;
  return false;
}

function appUpdateLogLineLevel(line) {
  const s = String(line || '').toLowerCase();
  if (/\b(traceback|exception|error|failed|fatal)\b/.test(s) || s.includes('returncode=1')) return 'err';
  if (/\b(warn|warning|skipping|springer|unavailable)\b/.test(s) || s.includes('ikke tilg')) return 'warn';
  if (/\b(success|finished|done|healthy|started|built|klar)\b/.test(s) || /\b20\d\b/.test(s)) return 'ok';
  if (/^\s*(=>|-->|->|\[\+\]|cached|\$|==>)/i.test(s)) return 'build';
  return 'info';
}

function highlightAppUpdateLogText(rawLine) {
  let raw = String(rawLine || '');
  let prefix = '';
  const serviceMatch = raw.match(/^(\s*)([a-z0-9_.-]+)(\s+\|)(.*)$/i);
  if (serviceMatch) {
    prefix =
      escapeHtml(serviceMatch[1]) +
      `<span class="app-log-service">${escapeHtml(serviceMatch[2])}</span>` +
      `<span class="app-log-pipe">${escapeHtml(serviceMatch[3])}</span>`;
    raw = serviceMatch[4];
  }

  const tokenRe = /(https?:\/\/[^\s"]+)|(\b\d{1,3}(?:\.\d{1,3}){3}(?::\d+)?\b)|(\b[1-5]\d\d\b)|(\b(?:INFO|WARN|WARNING|ERROR|Traceback|Exception|FINISHED|DONE|OK|Built|Started|Healthy|success|failed|FAILED|CACHED)\b:?|==>|=>|-->|->|\[\+\]|\$)/g;
  let html = '';
  let last = 0;
  let m;
  while ((m = tokenRe.exec(raw)) !== null) {
    html += escapeHtml(raw.slice(last, m.index));
    const token = m[0];
    let cls = 'app-log-accent';
    if (m[1]) cls = 'app-log-url';
    else if (m[2]) cls = 'app-log-ip';
    else if (m[3]) {
      const code = Number(token);
      cls = code >= 500 ? 'app-log-err' : (code >= 400 ? 'app-log-warn' : (code >= 300 ? 'app-log-warn' : 'app-log-ok'));
    } else if (/\b(error|traceback|exception|failed)\b/i.test(token)) cls = 'app-log-err';
    else if (/\b(warn|warning)\b/i.test(token)) cls = 'app-log-warn';
    else if (/\b(info)\b/i.test(token)) cls = 'app-log-info-token';
    else if (/\b(ok|finished|done|built|started|healthy|success|cached)\b/i.test(token)) cls = 'app-log-ok';
    else if (/^(==>|=>|-->|->|\[\+\]|\$)$/.test(token)) cls = 'app-log-build';
    html += `<span class="${cls}">${escapeHtml(token)}</span>`;
    last = tokenRe.lastIndex;
  }
  html += escapeHtml(raw.slice(last));
  return prefix + html;
}

function renderAppUpdateLog(logLines) {
  if (!els.appUpdateLog) return;
  const lines = Array.isArray(logLines) ? logLines : [];
  const hasText = lines.some((line) => String(line || '').trim());
  els.appUpdateLog.classList.toggle('hidden', !hasText);
  if (!hasText) {
    els.appUpdateLog.textContent = '';
    return;
  }
  els.appUpdateLog.innerHTML = lines.map((line) => {
    const level = appUpdateLogLineLevel(line);
    const body = highlightAppUpdateLogText(line) || '&nbsp;';
    return `<span class="app-log-line app-log-line-${level}">${body}</span>`;
  }).join('');
  try { els.appUpdateLog.scrollTop = els.appUpdateLog.scrollHeight; } catch {}
}

function renderAppUpdate(data = null) {
  if (!els.appUpdateTitle) return;
  const previousItem = (state.appUpdate && typeof state.appUpdate === 'object') ? state.appUpdate : {};
  const previousStatusRaw = String(previousItem.status || '').toLowerCase();
  const previousRunning = !!previousItem.running || previousStatusRaw === 'running';

  const item = data || state.appUpdate || {};
  state.appUpdate = item;
  const git = (item && item.git && typeof item.git === 'object') ? item.git : {};
  const running = !!item.running || String(item.status || '').toLowerCase() === 'running';
  const statusRaw = String(item.status || '').toLowerCase();
  const reconnecting = appUpdateReconnectActive();
  const justFinishedFromRunning = statusRaw === 'success' && previousRunning && !running;
  const shouldReloadOnSuccess = statusRaw === 'success' && (reconnecting || justFinishedFromRunning);
  const serviceReachable = item.service_reachable !== false;
  const hasGit = !!(git && Object.keys(git).length);
  const available = serviceReachable && hasGit && git.available !== false;
  const hasUpdateAvailable = available && !!git.update_available;
  const current = appUpdateShortRev(git.current_short || git.current_rev);
  const remote = appUpdateShortRev(git.remote_short || git.remote_rev);
  const statusForLabel = (!running && hasUpdateAvailable)
    ? 'available'
    : (item.status || (running ? 'running' : 'idle'));

  if (els.appUpdateBranch) els.appUpdateBranch.textContent = String(git.branch || '-');
  if (els.appUpdateCurrent) els.appUpdateCurrent.textContent = current;
  if (els.appUpdateRemote) els.appUpdateRemote.textContent = remote;
  if (els.appUpdateState) els.appUpdateState.textContent = appUpdateStatusLabel(statusForLabel);
  applyAppUpdateSettingsUi(item);
  renderAppUpdateTabBadge(item);
  renderAppUpdateProgress(item, running);

  const logLines = Array.isArray(item.log) ? item.log : [];
  renderAppUpdateLog(logLines);

  if (els.appUpdateCheckBtn) {
    els.appUpdateCheckBtn.disabled = running || reconnecting || els.appUpdateCheckBtn.classList.contains('loading');
  }
  if (els.appUpdateStartBtn) {
    els.appUpdateStartBtn.disabled = running || reconnecting || !available || !!git.dirty || !!git.fetch_error || els.appUpdateStartBtn.classList.contains('loading');
  }

  if (hasUpdateAvailable && !running) {
    clearAppUpdateReconnect();
    showAppUpdateStatus(
      tr('app_update_available').replace('{current}', current).replace('{remote}', remote),
      'ok'
    );
  } else if (statusRaw === 'success') {
    if (shouldReloadOnSuccess) {
      scheduleAppUpdatePageReload();
    } else {
      clearAppUpdateReconnect();
      showAppUpdateStatus(tr('app_update_success'), 'ok');
    }
  } else if (statusRaw === 'failed') {
    clearAppUpdateReconnect();
    showAppUpdateStatus(tr('app_update_failed'), 'err');
  } else if (reconnecting && serviceReachable && available && !running) {
    scheduleAppUpdatePageReload();
  } else if (reconnecting && (!serviceReachable || !available || running)) {
    showAppUpdateStatus(tr('app_update_reconnecting'), 'ok');
  } else if (item.error) {
    showAppUpdateStatus(String(item.error), 'err');
  } else if (!serviceReachable || !available) {
    showAppUpdateStatus(tr('app_update_unavailable'), 'err');
  } else if (git.fetch_error) {
    showAppUpdateStatus(String(git.fetch_error), 'err');
  } else if (git.dirty) {
    showAppUpdateStatus(tr('app_update_dirty'), 'err');
  } else if (running) {
    showAppUpdateStatus(tr('app_update_running'), 'ok');
  } else if (git.current_rev && git.remote_rev) {
    showAppUpdateStatus(tr('app_update_latest'), 'ok');
  }
}

function stopAppUpdateStatusPolling() {
  if (appUpdateStatusPollTimer) {
    clearInterval(appUpdateStatusPollTimer);
    appUpdateStatusPollTimer = null;
  }
}

function startAppUpdateStatusPolling() {
  if (!els.appUpdateTitle) return;
  stopAppUpdateStatusPolling();
  appUpdateStatusPollTimer = setInterval(async () => {
    if (state.view !== 'settings') return;
    try {
      const data = await loadAppUpdateStatus({ silent: true });
      if (!shouldKeepAppUpdatePolling(data)) stopAppUpdateStatusPolling();
    } catch {}
  }, APP_UPDATE_STATUS_POLL_MS);
}

function startAppUpdateBadgePolling() {
  if (!els.appUpdateTitle || appUpdateBadgePollTimer) return;
  const tick = () => {
    loadAppUpdateStatus({ silent: true, skipFollowPolling: true }).catch(() => {});
  };
  tick();
  appUpdateBadgePollTimer = setInterval(tick, APP_UPDATE_BADGE_POLL_MS);
}

async function loadAppUpdateStatus(opts = {}) {
  if (!els.appUpdateTitle) return null;
  try {
    const res = await fetch('/api/app-update/status', { cache: 'no-store' });
    const data = await res.json().catch(() => ({}));
    renderAppUpdate(data || {});
    if (!opts.skipFollowPolling && shouldKeepAppUpdatePolling(data || {})) startAppUpdateStatusPolling();
    return data;
  } catch (e) {
    const reconnecting = appUpdateReconnectActive();
    const prev = (state.appUpdate && typeof state.appUpdate === 'object') ? state.appUpdate : {};
    const data = {
      ok: false,
      service_reachable: false,
      running: reconnecting,
      status: reconnecting ? 'running' : 'idle',
      git: (prev.git && typeof prev.git === 'object') ? prev.git : {},
      log: Array.isArray(prev.log) ? prev.log : [],
      error: reconnecting ? '' : (opts.silent ? '' : tr('app_update_unavailable')),
    };
    renderAppUpdate(data);
    if (!opts.skipFollowPolling && reconnecting && !appUpdateStatusPollTimer) startAppUpdateStatusPolling();
    return data;
  }
}

async function checkAppUpdate() {
  if (!els.appUpdateTitle) return;
  const btn = els.appUpdateCheckBtn;
  const original = btn ? btn.textContent : tr('app_update_check');
  showAppUpdateStatus(tr('app_update_checking'), 'ok');
  try {
    if (btn) {
      btn.disabled = true;
      btn.classList.add('loading');
      btn.textContent = tr('app_update_checking');
    }
    const res = await fetch('/api/app-update/check', { method: 'POST', headers: { 'Content-Type': 'application/json' } });
    const data = await res.json().catch(() => ({}));
    renderAppUpdate(data || {});
  } catch {
    renderAppUpdate({ ok: false, service_reachable: false, error: tr('app_update_unavailable') });
  } finally {
    if (btn) {
      btn.classList.remove('loading');
      btn.textContent = original || tr('app_update_check');
      btn.disabled = false;
    }
    renderAppUpdate(state.appUpdate || {});
  }
}

function closeAppUpdateChoiceModal(choice = null) {
  if (els.appUpdateChoiceModal) els.appUpdateChoiceModal.classList.add('hidden');
  if (appUpdateChoiceResolver) {
    const resolve = appUpdateChoiceResolver;
    appUpdateChoiceResolver = null;
    resolve(choice);
  }
}

function openAppUpdateChoiceModal() {
  if (!els.appUpdateChoiceModal) return Promise.resolve(true);
  if (appUpdateChoiceResolver) closeAppUpdateChoiceModal(null);
  els.appUpdateChoiceModal.classList.remove('hidden');
  setTimeout(() => {
    try { (els.appUpdateChoiceCleanupBtn || els.appUpdateChoiceFastBtn || els.appUpdateChoiceClose).focus(); } catch {}
  }, 0);
  return new Promise((resolve) => {
    appUpdateChoiceResolver = resolve;
  });
}

async function startAppUpdate() {
  if (!els.appUpdateTitle) return;
  const cleanup = await openAppUpdateChoiceModal();
  if (cleanup === null) return;
  markAppUpdateReconnect();
  const btn = els.appUpdateStartBtn;
  const original = btn ? btn.textContent : tr('app_update_start');
  showAppUpdateStatus(tr('app_update_starting'), 'ok');
  try {
    if (btn) {
      btn.disabled = true;
      btn.classList.add('loading');
      btn.textContent = tr('app_update_starting');
    }
    const res = await fetch('/api/app-update/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cleanup }),
    });
    const data = await res.json().catch(() => ({}));
    renderAppUpdate(data || {});
    if (!res.ok || !data || data.ok === false) {
      clearAppUpdateReconnect();
      renderAppUpdate(data || {});
      return;
    }
    startAppUpdateStatusPolling();
  } catch {
    renderAppUpdate({ ok: false, service_reachable: false, running: true, status: 'running', error: '' });
    startAppUpdateStatusPolling();
  } finally {
    if (btn) {
      btn.classList.remove('loading');
      btn.textContent = original || tr('app_update_start');
      btn.disabled = false;
    }
    renderAppUpdate(state.appUpdate || {});
  }
}

async function saveAppUpdateSettings() {
  if (!els.appUpdateTitle) return;
  const btn = els.appUpdateSettingsSaveBtn;
  const original = btn ? btn.textContent : tr('app_update_save_settings');
  const enabled = !!(els.appUpdateAutoCheckToggle && els.appUpdateAutoCheckToggle.checked);
  const interval = Number(els.appUpdateIntervalInput ? els.appUpdateIntervalInput.value : 30);
  try {
    if (btn) {
      btn.disabled = true;
      btn.classList.add('loading');
    }
    const res = await fetch('/api/app-update/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        auto_check_enabled: enabled,
        auto_check_interval_minutes: Number.isFinite(interval) ? interval : 30,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || data.ok === false) {
      showAppUpdateStatus((data && data.error) || tr('app_update_settings_failed'), 'err');
      return;
    }
    renderAppUpdate({ ...(state.appUpdate || {}), ...data });
    showAppUpdateStatus(tr('app_update_settings_saved'), 'ok');
  } catch {
    showAppUpdateStatus(tr('app_update_settings_failed'), 'err');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('loading');
      btn.textContent = original || tr('app_update_save_settings');
    }
  }
}

let mapperToolsRequestSequence = 0;
let mapperIndexRefreshTimer = null;
let mapperTreeIndexRequest = null;

function mapperIndexPreviews(data) {
  state.mapperFolderPrivacy ||= {};
  for (const item of data.items || []) state.mapperFolderPrivacy[item.path] = !!item.private;
  els.grid?.querySelectorAll('.folder-card[data-folder]').forEach(card => updateFolderPrivacyBadge(card, card.dataset.folder));
  return Object.fromEntries((data.items || []).map(item => [item.path, Array.isArray(item.previews) ? item.previews : []]));
}

function acceptMapperIndexScope(data) {
  const scope = data.scope_revision;
  const changed = !!scope && !!state.mapperIndexScope && scope !== state.mapperIndexScope;
  if (changed) {
    galleryDataCache.clear(); mapperViews.clear();
    state.mapperTreeFolders = []; state.mapperTreeIndexKey = null;
    state.items = []; state.photosPageOffset = 0; state.photosHasMore = false;
  }
  if (scope) state.mapperIndexScope = scope;
  return changed;
}

async function fetchMapperFolderIndex(parent = '', tree = false) {
  const query = new URLSearchParams(tree ? {tree:'1'} : {parent});
  const response = await fetch(`/api/folder-index?${query}`, {cache:'no-store'});
  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.ok || !Array.isArray(data.folders)) {
    throw Object.assign(new Error(data?.error || 'Kunne ikke hente mapper. Prøv igen.'), {status:response.status});
  }
  return data;
}

function scheduleMapperIndexRefresh(data = {}) {
  clearTimeout(mapperIndexRefreshTimer);
  const identity = galleryCacheKey('mapper-index'), path = String(state.mapperPath || '');
  const sequence = mapperToolsRequestSequence;
  // Covers/first discovery arrive independently. Other users' edits are also
  // picked up while a folder stays open, without reloading its photos.
  const delay = data.indexing || data.pending_previews ? 1200 : 20000;
  mapperIndexRefreshTimer = setTimeout(() => {
    if (identity !== galleryCacheKey('mapper-index') || state.view !== 'mapper'
        || path !== String(state.mapperPath || '') || sequence !== mapperToolsRequestSequence) return;
    if (document.hidden || state.mapperEditMode || state.photosLoading) {scheduleMapperIndexRefresh(data); return;}
    loadMapperTools(path, true);
  }, delay);
}

function mapperTreeIndexCacheKey() {
  return galleryCacheKey(JSON.stringify(['mapper-tree-index', state.mapperIndexRevision, state.mapperIndexScope, galleryDataCache.generation()]));
}

async function loadMapperTreeIndex(force = false) {
  const key = mapperTreeIndexCacheKey();
  if (!force && state.mapperTreeIndexKey === key) return state.mapperTreeFolders;
  if (mapperTreeIndexRequest?.key === key) return mapperTreeIndexRequest.promise;
  const request = {key};
  request.promise = fetchMapperFolderIndex('', true).then(data => {
    if (key !== mapperTreeIndexCacheKey()) throw new Error('Mappeindekset er ændret. Prøv igen.');
    state.mapperTreeFolders = data.folders;
    state.mapperTreeIndexKey = key;
    return data.folders;
  }).finally(() => {if (mapperTreeIndexRequest === request) mapperTreeIndexRequest = null;});
  mapperTreeIndexRequest = request;
  return request.promise;
}

function refreshMapperFolderPreviews(previews) {
  if (state.view !== 'mapper' || state.mapperEditMode || !els.grid) return;
  for (const card of els.grid.querySelectorAll('.folder-card[data-folder]')) {
    const folderPath = String(card.dataset.folder || '');
    const saved = previews[folderPath];
    const key = JSON.stringify(saved ?? null);
    if (card.dataset.previewKey === key) continue;
    card.dataset.previewKey = key;
    window.FjordLensFolderPreviews.watch(card, () => Array.isArray(saved) ? saved : loadMapperFolderPreview(folderPath));
  }
}

async function loadMapperTools(preferred = null, useCache = false) {
  const path = _normalizeMapperPath(preferred !== null ? preferred : (state.mapperPath || ''));
  const requestSequence = ++mapperToolsRequestSequence;
  const identity = galleryCacheKey('mapper-index');
  const current = () => requestSequence === mapperToolsRequestSequence && identity === galleryCacheKey('mapper-index')
    && state.view === 'mapper' && String(state.mapperPath || '') === path;
  clearTimeout(mapperIndexRefreshTimer);
  if (!useCache) galleryDataCache.clear();
  state.mapperFoldersLoading = true;
  state.mapperFoldersError = '';
  try {
    // Always revalidate against the shared server index, even after another
    // user edits folders. This never calls the upload-settings/disk walker.
    const data = await fetchMapperFolderIndex(path);
    if (!current()) return false;
    const scopeChanged = acceptMapperIndexScope(data);
    const folders = data.folders.filter(Boolean), previews = mapperIndexPreviews(data);
    const foldersChanged = JSON.stringify(state.mapperFolders) !== JSON.stringify(folders);
    const previewsChanged = JSON.stringify(state.mapperFolderPreviews || {}) !== JSON.stringify(previews);
    state.mapperFolders = folders;
    state.mapperFolderPreviews = previews;
    state.mapperIndexRevision = data.revision;
    state.mapperIndexing = !!data.indexing;
    state.mapperFoldersLoading = false;
    state.folder = path || null;
    if (state.mapperSelectedFolders?.size) {
      state.mapperSelectedFolders = new Set([...state.mapperSelectedFolders].filter(folder => folders.includes(folder)));
    }
    _expandMapperAncestors(path);
    renderMapperContext(path); _syncRouteStateToUrl();
    if (foldersChanged) {
      const anchor = state.items.length ? captureGalleryScrollAnchor() : null;
      renderGrid();
      if (anchor) restoreGalleryScrollAnchor(anchor, current);
    } else if (previewsChanged) {
      refreshMapperFolderPreviews(previews);
    }
    scheduleMapperIndexRefresh(data);
    if (scopeChanged) loadPhotos(false, false, false);
    return true;
  } catch (error) {
    if (!current()) return false;
    state.mapperFoldersLoading = false; state.mapperIndexing = false;
    state.mapperFoldersError = error.message || 'Kunne ikke hente mapper. Prøv igen.';
    if ([401,403,404].includes(error.status)) {
      galleryDataCache.clear(); mapperViews.clear();
      state.items = []; state.mapperFolders = []; state.mapperFolderPreviews = {};
      photosRequestSequence++; photosAbortController?.abort(); state.photosLoading = false;
    }
    renderGrid(); showStatus(state.mapperFoldersError, 'err');
    return false;
  }
}

function beginMapperPathNavigation(path) {
  rememberMapperView();
  const nextPath = _normalizeMapperPath(path || '');
  photosRequestSequence += 1;
  mapperToolsRequestSequence += 1;
  photosAbortController?.abort(); photosLoadPromise = null;
  clearTimeout(mapperIndexRefreshTimer);
  state.mapperPath = nextPath;
  state.folder = nextPath || null;
  state.items = []; state.mapperFolders = []; state.mapperFolderPreviews = {};
  state.photosPageOffset = 0; state.photosHasMore = false; state.mapperTotalItems = null;
  state.photosLoading = true; state.mapperFoldersLoading = true; state.mapperIndexing = false;
  state.mapperFoldersError = ''; state.mapperPhotosError = '';
  _expandMapperAncestors(nextPath);
  renderMapperContext(nextPath);
  if (state.view === 'mapper') renderGrid();
  return nextPath;
}

async function navigateMapperPath(path) {
  const target = beginMapperPathNavigation(path);
  if (restoreMapperView()) return true;
  await Promise.all([loadMapperTools(target, true), loadPhotos(false, false, true)]);
  return true;
}

async function createMapperFolder() {
  if (!els.mapperCreateModalInput) return;
  const parent = String(state.mapperPath || '');
  const path = (els.mapperCreateModalInput.value || '').trim();
  if (!path) {
    showStatus(tr('mapper_create_name_required'), 'err');
    try { els.mapperCreateModalInput.focus(); } catch {}
    return;
  }
  const createBtn = els.mapperCreateModalConfirm;
  const originalLabel = createBtn ? createBtn.textContent : tr('upload_create_folder');
  try {
    if (createBtn) {
      createBtn.disabled = true;
      createBtn.classList.add('loading');
      createBtn.textContent = tr('mapper_create_pending');
    }
    const res = await fetch('/api/settings/upload-folder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ destination: 'uploads', parent, path }),
    });
    const data = await res.json();
    if (!res.ok || !data || !data.ok) {
      showStatus((data && data.error) || tr('mapper_create_failed'), 'err');
      return;
    }
    galleryDataCache.clear(); mapperViews.clear(); state.mapperTreeIndexKey = null;
    els.mapperCreateModalInput.value = '';
    state.mapperFolders = Array.isArray(data.folders) ? data.folders.filter(f => !!f) : [];
    state.mapperPath = parent;
    state.folder = parent || null;
    renderMapperContext(parent);
    closeMapperCreateModal(false);
    const createdPath = String(data.created || path || '');
    // Creating a folder never changes the current path or its photos, so just
    // drop the new card in instead of reloading everything already on screen.
    const inserted = createdPath ? insertMapperFolderCard(createdPath, {
      title: createdPath.split('/').filter(Boolean).pop() || createdPath,
      onOpen: async () => {
        await navigateMapperPath(createdPath);
      },
    }) : null;
    if (inserted) renderStats();
    else await loadPhotos();
    showStatus(`${tr('mapper_created_status')}: ${createdPath}`, 'ok');
  } catch {
    showStatus(tr('mapper_create_error'), 'err');
  } finally {
    if (createBtn) {
      createBtn.classList.remove('loading');
      createBtn.textContent = originalLabel || tr('upload_create_folder');
      createBtn.disabled = false;
    }
  }
}

function _replaceMapperPathPrefix(value, oldPrefix, newPrefix) {
  const v = _normalizeMapperPath(value || '');
  const from = _normalizeMapperPath(oldPrefix || '');
  const to = _normalizeMapperPath(newPrefix || '');
  if (!v || !from || !to) return v;
  if (v === from) return to;
  if (v.startsWith(from + '/')) return to + v.slice(from.length);
  return v;
}

async function renameMapperFolder() {
  if (!els.mapperCreateModalInput) return;
  const target = _normalizeMapperPath(state.mapperRenameTargetPath || '');
  if (!target) {
    showStatus(tr('mapper_rename_select_one'), 'err');
    return;
  }
  const newName = String((els.mapperCreateModalInput.value || '')).trim();
  if (!newName) {
    showStatus(tr('mapper_rename_name_required'), 'err');
    try { els.mapperCreateModalInput.focus(); } catch {}
    return;
  }
  const currentName = target.includes('/') ? target.split('/').pop() : target;
  if (String(currentName || '').toLowerCase() === newName.toLowerCase()) {
    showStatus(tr('mapper_rename_same_name'), 'err');
    return;
  }

  const saveBtn = els.mapperCreateModalConfirm;
  const originalLabel = saveBtn ? saveBtn.textContent : tr('mapper_rename_action');
  try {
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.classList.add('loading');
      saveBtn.textContent = tr('mapper_rename_pending');
    }
    const res = await fetch('/api/settings/upload-folder-rename', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ destination: 'uploads', path: target, new_name: newName }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showStatus((data && data.error) || tr('mapper_rename_failed'), 'err');
      return;
    }

    const oldPath = _normalizeMapperPath(data.old_path || target);
    const newPath = _normalizeMapperPath(data.new_path || '');
    if (!newPath) {
      showStatus(tr('mapper_rename_failed'), 'err');
      return;
    }

    galleryDataCache.clear(); mapperViews.clear(); state.mapperTreeIndexKey = null;
    state.mapperFolders = Array.isArray(data.folders) ? data.folders.filter((f) => !!f) : [];
    if (state.mapperSelectedFolders && state.mapperSelectedFolders.size) {
      const next = new Set();
      state.mapperSelectedFolders.forEach((f) => {
        const mapped = _replaceMapperPathPrefix(String(f || ''), oldPath, newPath);
        if (mapped) next.add(mapped);
      });
      state.mapperSelectedFolders = next;
    }

    const previousCurrent = String(state.mapperPath || '');
    const nextCurrent = _replaceMapperPathPrefix(previousCurrent, oldPath, newPath);
    const affectsCurrentView = nextCurrent !== previousCurrent;
    state.mapperPath = nextCurrent;
    state.folder = nextCurrent || null;
    _expandMapperAncestors(nextCurrent);

    closeMapperCreateModal();
    // Renaming a sibling folder doesn't change what's currently shown, so just
    // swap that one card instead of reloading every already-loaded thumbnail.
    // If we renamed the folder we're inside (or an ancestor of it), the path
    // itself changed and we do need a fresh fetch.
    const patched = !affectsCurrentView && replaceMapperFolderCard(oldPath, newPath, {
      title: newPath.split('/').filter(Boolean).pop() || newPath,
      onOpen: async () => {
        await navigateMapperPath(newPath);
      },
    });
    if (patched) {
      renderMapperContext(nextCurrent);
      renderStats();
    } else {
      await loadMapperTools(nextCurrent);
      await loadPhotos();
    }
    showStatus(`${tr('mapper_rename_success')}: ${oldPath} -> ${newPath}`, 'ok');
  } catch {
    showStatus(tr('mapper_rename_error'), 'err');
  } finally {
    if (saveBtn) {
      saveBtn.classList.remove('loading');
      saveBtn.textContent = originalLabel || tr('mapper_rename_action');
      saveBtn.disabled = false;
    }
  }
}

function setMapperEditMode(enabled) {
  state.mapperEditMode = !!enabled;
  if (!state.mapperEditMode) {
    _stopMapperDragSelectSession();
    state.mapperSelectedFolders = new Set();
    state.mapperSelectedPhotoIds = new Set();
  }
  renderMapperContext(state.mapperPath || '');
  if (state.view === 'mapper' && els.grid) {
    // Changing selection mode only changes controls. Keep the cards and decoded
    // thumbnails mounted so the gallery does not collapse/reappear on refresh.
    const itemsById = new Map(state.items.map(item => [Number(item.id), item]));
    for (const card of els.grid.querySelectorAll('.photo-card:not(.upload-card):not(.mapper-ghost-card)')) {
      const isFolder = card.classList.contains('folder-card');
      const id = Number(card.dataset.photoId || 0);
      const selected = state.mapperEditMode && (isFolder
        ? state.mapperSelectedFolders?.has(card.dataset.folder)
        : state.mapperSelectedPhotoIds?.has(id));
      card.classList.toggle('selected', !!selected);
      if (isFolder) {
        let badge = card.querySelector('.folder-select-badge');
        if (state.mapperEditMode) {
          if (!badge) {
            badge = document.createElement('span');
            badge.className = 'folder-select-badge';
            card.querySelector('.card-thumb')?.appendChild(badge);
          }
          badge.textContent = selected ? '✓' : '';
        } else badge?.remove();
      } else {
        const item = itemsById.get(id);
        if (item) mapperCardItemJson.set(card, JSON.stringify([state.mapperEditMode ? 1 : 0, state.uiLanguage || '', item]));
      }
    }
  }
  // Hide or show any existing info overlays depending on mode
  try {
    document.querySelectorAll('.info-icon-overlay').forEach(el=>{
      el.style.display = state.mapperEditMode ? 'none' : '';
    });
  } catch {}
}

const MAPPER_DRAG_SELECT_MIN_DISTANCE_PX = 8;
const MAPPER_DRAG_SELECT_SAMPLE_STEP_PX = 18;
const MAPPER_DRAG_SELECT_ROW_TOP_EPS_PX = 10;
let mapperDragSelectSession = null;
let mapperDragSelectRefreshRaf = 0;
let mapperDragSelectSuppressClickUntil = 0;

function _queueMapperDragSelectContextRefresh() {
  if (mapperDragSelectRefreshRaf) return;
  mapperDragSelectRefreshRaf = window.requestAnimationFrame(() => {
    mapperDragSelectRefreshRaf = 0;
    try { renderMapperContext(state.mapperPath || ''); } catch {}
  });
}

function _isMapperSelectablePhotoCard(card) {
  if (!card || !card.classList) return false;
  if (!state || state.view !== 'mapper' || !state.mapperEditMode) return false;
  if (!els.grid || !els.grid.contains(card)) return false;
  if (!card.classList.contains('photo-card')) return false;
  if (card.classList.contains('folder-card')) return false;
  if (card.classList.contains('upload-card')) return false;
  return true;
}

function _applyMapperPhotoSelection(card) {
  if (!_isMapperSelectablePhotoCard(card)) return false;
  const photoId = Number(card.getAttribute('data-photo-id') || 0);
  if (!Number.isFinite(photoId) || photoId <= 0) return false;
  if (!state.mapperSelectedPhotoIds) state.mapperSelectedPhotoIds = new Set();
  if (state.mapperSelectedPhotoIds.has(photoId)) return false;
  state.mapperSelectedPhotoIds.add(photoId);
  card.classList.add('selected');
  return true;
}

function _getMapperSelectablePhotoCardsInOrder() {
  if (!els.grid) return [];
  return Array.from(els.grid.querySelectorAll('.photo-card[data-photo-id]')).filter((card) => _isMapperSelectablePhotoCard(card));
}

function _buildMapperDragRowMeta(cards) {
  const rowByIndex = new Array(cards.length).fill(0);
  const rowStartByRow = [];
  const rowEndByRow = [];
  let row = -1;
  let currentTop = null;

  for (let i = 0; i < cards.length; i++) {
    const rect = cards[i].getBoundingClientRect();
    const top = Number(rect && rect.top);
    if (currentTop === null || !Number.isFinite(top) || Math.abs(top - currentTop) > MAPPER_DRAG_SELECT_ROW_TOP_EPS_PX) {
      row += 1;
      currentTop = Number.isFinite(top) ? top : currentTop;
      rowStartByRow[row] = i;
      if (row > 0) rowEndByRow[row - 1] = i - 1;
    }
    rowByIndex[i] = row;
  }
  if (row >= 0) rowEndByRow[row] = cards.length - 1;

  return { rowByIndex, rowStartByRow, rowEndByRow };
}

function _mapperSelectableCardIndexAtPoint(session, x, y) {
  const node = document.elementFromPoint(Number(x), Number(y));
  if (!(node instanceof Element)) return -1;
  const card = node.closest('.photo-card[data-photo-id]');
  if (!_isMapperSelectablePhotoCard(card)) return -1;
  const key = card.getAttribute('data-photo-id') || '';
  if (!key) return -1;
  const idx = session && session.indexByPhotoId ? session.indexByPhotoId.get(key) : null;
  return Number.isFinite(idx) ? Number(idx) : -1;
}

function _normalizeMapperDragReadingTargetIndex(session, rawIndex) {
  const idx = Number(rawIndex);
  if (!Number.isFinite(idx) || idx < 0) return -1;
  if (!session || !Array.isArray(session.cards) || !session.cards.length) return idx;
  const max = session.cards.length - 1;
  return Math.max(0, Math.min(max, Math.round(idx)));
}

function _selectMapperPhotoRangeByIndex(session, fromIndex, toIndex) {
  if (!session || !Array.isArray(session.cards) || !session.cards.length) return false;
  const cards = session.cards;
  const max = cards.length - 1;
  const aRaw = Number(fromIndex);
  const bRaw = Number(toIndex);
  if (!Number.isFinite(aRaw) || !Number.isFinite(bRaw)) return false;
  const a = Math.max(0, Math.min(max, Math.round(aRaw)));
  const b = Math.max(0, Math.min(max, Math.round(bRaw)));
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  let changed = false;
  for (let i = lo; i <= hi; i++) {
    const card = cards[i];
    if (!card) continue;
    if (_applyMapperPhotoSelection(card)) changed = true;
  }
  if (changed) _queueMapperDragSelectContextRefresh();
  return changed;
}

function _selectMapperPhotosAlongSegment(session, fromX, fromY, toX, toY) {
  if (!session) return;
  const dx = Number(toX) - Number(fromX);
  const dy = Number(toY) - Number(fromY);
  const distance = Math.hypot(dx, dy);
  const steps = Math.max(1, Math.ceil(distance / MAPPER_DRAG_SELECT_SAMPLE_STEP_PX));
  let lastTouchedIndex = -1;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = Number(fromX) + dx * t;
    const y = Number(fromY) + dy * t;
    const idx = _mapperSelectableCardIndexAtPoint(session, x, y);
    if (idx >= 0) lastTouchedIndex = idx;
  }
  if (lastTouchedIndex < 0) return;
  const targetIdx = _normalizeMapperDragReadingTargetIndex(session, lastTouchedIndex);
  if (targetIdx < 0) return;
  _selectMapperPhotoRangeByIndex(session, session.anchorIndex, targetIdx);
  session.lastTargetIndex = targetIdx;
}

function _buildMapperDragIndexMap(cards) {
  const map = new Map();
  cards.forEach((card, idx) => {
    const key = card.getAttribute('data-photo-id') || '';
    if (key) map.set(key, idx);
  });
  return map;
}

function _resolveMapperDragAnchorIndex(card, indexByPhotoId, cards) {
  const key = card && card.getAttribute ? (card.getAttribute('data-photo-id') || '') : '';
  const mapIdx = key ? indexByPhotoId.get(key) : null;
  if (Number.isFinite(mapIdx)) return Number(mapIdx);
  const fallback = Array.isArray(cards) ? cards.indexOf(card) : -1;
  return Number.isFinite(fallback) ? fallback : -1;
}

function _buildMapperDragSession(ev, card) {
  const cards = _getMapperSelectablePhotoCardsInOrder();
  if (!cards.length) return null;
  const indexByPhotoId = _buildMapperDragIndexMap(cards);
  const anchorIndex = _resolveMapperDragAnchorIndex(card, indexByPhotoId, cards);
  if (!Number.isFinite(anchorIndex) || anchorIndex < 0) return null;
  const rowMeta = _buildMapperDragRowMeta(cards);
  return {
    pointerId: Number(ev.pointerId),
    startX: Number(ev.clientX || 0),
    startY: Number(ev.clientY || 0),
    lastX: Number(ev.clientX || 0),
    lastY: Number(ev.clientY || 0),
    dragging: false,
    cards,
    indexByPhotoId,
    anchorIndex,
    lastTargetIndex: anchorIndex,
    rowByIndex: rowMeta.rowByIndex,
    rowStartByRow: rowMeta.rowStartByRow,
    rowEndByRow: rowMeta.rowEndByRow,
  };
}

function _beginMapperDragSelectionIfNeeded(session, x, y) {
  if (session.dragging) return true;
  const distance = Math.hypot(Number(x) - session.startX, Number(y) - session.startY);
  if (distance < MAPPER_DRAG_SELECT_MIN_DISTANCE_PX) return false;
  session.dragging = true;
  _selectMapperPhotoRangeByIndex(session, session.anchorIndex, session.anchorIndex);
  return true;
}

function _updateMapperDragSelection(session, x, y) {
  if (!_beginMapperDragSelectionIfNeeded(session, x, y)) return;
  _selectMapperPhotosAlongSegment(session, session.lastX, session.lastY, x, y);
  session.lastX = x;
  session.lastY = y;
}

function _createMapperDragSession(ev, card) {
  const session = _buildMapperDragSession(ev, card);
  if (!session) return null;
  return session;
}

function _startMapperDragSelection(ev, card) {
  _stopMapperDragSelectSession();
  const session = _createMapperDragSession(ev, card);
  if (!session) return null;
  mapperDragSelectSession = session;
  document.addEventListener('pointermove', _onMapperDragSelectPointerMove, { passive: false });
  document.addEventListener('pointerup', _onMapperDragSelectPointerUp, { passive: true });
  document.addEventListener('pointercancel', _onMapperDragSelectPointerCancel, { passive: true });
  return session;
}

function _handleMapperDragPointerMove(ev) {
  const session = mapperDragSelectSession;
  if (!session) return;
  if (Number(ev.pointerId) !== Number(session.pointerId)) return;
  const x = Number(ev.clientX || 0);
  const y = Number(ev.clientY || 0);
  _updateMapperDragSelection(session, x, y);
  try { ev.preventDefault(); } catch {}
}

function _handleMapperDragPointerStart(ev, card) {
  // Touch/pen movement is native scrolling. Range selection is a mouse gesture.
  if (ev && ev.pointerType && ev.pointerType !== 'mouse') return;
  if (!_isMapperSelectablePhotoCard(card)) return;
  if (!ev) return;
  if (ev.button != null && Number(ev.button) !== 0) return;
  if (ev.pointerType === 'mouse' && ev.buttons != null && (Number(ev.buttons) & 1) !== 1) return;
  _startMapperDragSelection(ev, card);
}

function _finishMapperDragSelectSession(pointerId = null) {
  const session = mapperDragSelectSession;
  if (!session) return;
  if (pointerId !== null && Number(pointerId) !== Number(session.pointerId)) return;
  if (session.dragging) mapperDragSelectSuppressClickUntil = Date.now() + 280;
  _stopMapperDragSelectSession();
}

function _onMapperDragSelectPointerMove(ev) {
  _handleMapperDragPointerMove(ev);
}

function _onMapperDragSelectPointerUp(ev) {
  _finishMapperDragSelectSession(ev && ev.pointerId != null ? ev.pointerId : null);
}

function _onMapperDragSelectPointerCancel(ev) {
  _finishMapperDragSelectSession(ev && ev.pointerId != null ? ev.pointerId : null);
}

function _stopMapperDragSelectSession() {
  document.removeEventListener('pointermove', _onMapperDragSelectPointerMove);
  document.removeEventListener('pointerup', _onMapperDragSelectPointerUp);
  document.removeEventListener('pointercancel', _onMapperDragSelectPointerCancel);
  mapperDragSelectSession = null;
}

function _startMapperDragSelect(ev, card) {
  _handleMapperDragPointerStart(ev, card);
}

function _consumeMapperDragSelectClickSuppression() {
  if (Date.now() < mapperDragSelectSuppressClickUntil) {
    mapperDragSelectSuppressClickUntil = 0;
    return true;
  }
  return false;
}

function toggleMapperFolderSelection(folderPath) {
  if (!state.mapperSelectedFolders) state.mapperSelectedFolders = new Set();
  const wasSelected = state.mapperSelectedFolders.has(folderPath);
  if (wasSelected) state.mapperSelectedFolders.delete(folderPath); else state.mapperSelectedFolders.add(folderPath);
  // Update only the affected card in DOM to avoid grid re-render/flicker
  try {
    const sel = `.folder-card[data-folder="${CSS.escape(folderPath)}"]`;
    const card = document.querySelector(sel);
    if (card) {
      card.classList.toggle('selected', !wasSelected);
      let badge = card.querySelector('.folder-select-badge');
      if (!badge) {
        const thumb = card.querySelector('.card-thumb');
        badge = document.createElement('span');
        badge.className = 'folder-select-badge';
        if (thumb) thumb.appendChild(badge);
      }
      if (badge) badge.textContent = !wasSelected ? '✓' : '';
    }
  } catch {}
  // Update header/context counters, but do not re-render grid
  try { renderMapperContext(state.mapperPath || ''); } catch {}
}

function renderMapperDeleteProgress() {
  const progress = state.mapperDeleteProgress;
  const button = els.mapperDeleteBtn;
  if (!button || !progress) return;
  button.disabled = true;
  button.classList.remove('hidden');
  button.classList.add('loading');
  button.setAttribute('aria-busy', 'true');
  if (progress.kind === 'folders') {
    const key = progress.done === progress.total ? 'mapper_delete_file_refreshing'
      : progress.phase === 'cleanup' ? 'mapper_delete_cleanup'
      : progress.fileTotal === null ? 'mapper_delete_counting' : 'mapper_delete_file_progress';
    button.textContent = tr(key)
      .replaceAll('{done}', String(progress.fileDone))
      .replaceAll('{total}', String(progress.fileTotal || 0))
      .replace('{percent}', String(progress.fileTotal > 0 ? Math.floor(100 * progress.fileDone / progress.fileTotal) : 0));
    button.title = progress.current || '';
    button.setAttribute('aria-live', 'polite');
    return;
  }
  button.textContent = tr(progress.done === progress.total ? 'mapper_delete_refreshing' : 'mapper_delete_file_progress')
    .replaceAll('{done}', String(progress.done))
    .replaceAll('{total}', String(progress.total))
    .replace('{percent}', String(Math.floor(100 * progress.done / progress.total)));
  button.title = progress.current || '';
}

async function runMapperDeleteBatches(items, kind, send, accept) {
  if (state.mapperDeleteProgress) return false;
  const progress = {kind, total: items.length, done: 0, current: '', fileTotal: null, fileDone: 0, phase: 'counting'};
  state.mapperDeleteProgress = progress;
  try {
    // A streamed folder operation counts the entire selection before deleting.
    const size = kind === 'folders' ? items.length : 25;
    for (let offset = 0; offset < items.length; offset += size) {
      const batch = items.slice(offset, offset + size);
      progress.current = kind === 'folders' ? batch[0] : '';
      renderMapperDeleteProgress();
      const data = await send(batch);
      if (kind === 'folders') progress.fileDone = Number(data.removed_files ?? data.removed_photos ?? progress.fileDone);
      const accepted = accept(data, batch) ?? batch.length;
      progress.done += accepted;
      renderMapperDeleteProgress();
      if (accepted !== batch.length) throw new Error(tr('mapper_delete_incomplete'));
    }
    return true;
  } catch (error) {
    const done = kind === 'folders' ? progress.fileDone : progress.done;
    const total = kind === 'folders' ? progress.fileTotal ?? '?' : progress.total;
    showStatus(tr('mapper_delete_partial').replace('{done}', String(done))
      .replace('{total}', String(total)).replace('{error}', error.message || tr('mapper_delete_error')), 'err');
    return false;
  }
}

function finishMapperDeleteProgress() {
  state.mapperDeleteProgress = null;
  if (els.mapperDeleteBtn) {
    els.mapperDeleteBtn.classList.remove('loading');
    els.mapperDeleteBtn.removeAttribute('aria-busy');
    els.mapperDeleteBtn.removeAttribute('aria-live');
    els.mapperDeleteBtn.removeAttribute('title');
  }
  renderMapperContext(state.mapperPath || '');
}

async function requestMapperDeletion(url, payload) {
  if (url === '/api/settings/upload-folder-delete') payload = {...payload, progress: true};
  const res = await fetch(url, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload)});
  if (res.ok && res.headers?.get('content-type')?.includes('application/x-ndjson') && res.body) {
    const reader = res.body.getReader(), decoder = new TextDecoder();
    let buffer = '', result;
    const handle = line => {
      if (!line.trim()) return;
      const event = JSON.parse(line);
      if (event.type === 'progress' && state.mapperDeleteProgress) {
        Object.assign(state.mapperDeleteProgress, {fileDone:event.done, fileTotal:event.phase === 'counting' ? null : event.total, phase:event.phase});
        renderMapperDeleteProgress();
      } else if (event.type === 'result') {
        if (event.status >= 400 || !event.data?.ok) throw new Error(event.data?.error || tr('mapper_delete_failed'));
        result = event.data;
      }
    };
    try {
      while (true) {
        const {value, done} = await reader.read();
        buffer += decoder.decode(value, {stream:!done});
        let index;
        while ((index = buffer.indexOf('\n')) >= 0) { handle(buffer.slice(0, index)); buffer = buffer.slice(index + 1); }
        if (done) break;
      }
      handle(buffer);
      if (!result) throw new Error(tr('mapper_delete_error'));
      return result;
    } finally { reader.releaseLock(); }
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) throw new Error(data.error || tr('mapper_delete_failed'));
  return data;
}

async function deleteSelectedMapperFolders() {
  if (state.mapperDeleteProgress) return;
  const selected = Array.from(state.mapperSelectedFolders || []);
  if (!selected.every(mapperFolderCanDelete)) { showStatus('Ingen slette-adgang til de valgte mapper.', 'err'); return; }
  if (!selected.length) {
    showStatus(tr('mapper_select_delete_none'), 'err');
    return;
  }
  const confirmMsg = tr('mapper_delete_confirm').replace('{count}', String(selected.length));
  const ok = confirm(confirmMsg);
  if (!ok) return;
  // Match the backend's top-most selection rule so a selected child is not sent twice.
  const folders = selected.filter(path => !selected.some(parent => parent !== path && path.startsWith(parent + '/')));
  let deletedCount = 0, removedPhotos = 0;
  try {
    const completed = await runMapperDeleteBatches(folders, 'folders',
      paths => requestMapperDeletion('/api/settings/upload-folder-delete', {destination: 'uploads', paths}),
      (data, paths) => {
        deletedCount += Array.isArray(data.deleted) ? data.deleted.length : 0;
        removedPhotos += Number(data.removed_photos || 0);
        state.mapperFolders = Array.isArray(data.folders) ? data.folders.filter(Boolean) : state.mapperFolders;
        invalidateStoredFolderPreviews([...(data.preview_folders || []), ...paths]);
        for (const path of selected) {
          if (paths.some(parent => path === parent || path.startsWith(parent + '/'))) state.mapperSelectedFolders.delete(path);
        }
      });
    if (completed) setMapperEditMode(false);
    await loadMapperTools(state.mapperPath || '');
    await loadPhotos(false, true);
    if (completed) showStatus(tr('mapper_delete_success').replace('{count}', String(deletedCount)).replace('{removed}', String(removedPhotos)), 'ok');
  } catch {
    showStatus(tr('mapper_delete_error'), 'err');
  } finally {
    finishMapperDeleteProgress();
  }
}

function applyPhotoDeletion(data, batch) {
  invalidateStoredFolderPreviews(data.preview_folders || (data.removed && data.removed.preview_folders) || []);
  const deletedIds = new Set((data.deleted_ids || batch).map(Number));
  for (const id of deletedIds) state.mapperSelectedPhotoIds.delete(id);
  // Apply confirmed deletions immediately, even when the refresh is slow
  // or fails. Cancel older reads so they cannot restore deleted cards.
  photosRequestSequence++;
  photosAbortController?.abort();
  galleryDataCache.clear();
  mapperViews.clear();
  state.items = (state.items || []).filter(item => !deletedIds.has(Number(item.id)));
  if (Array.isArray(state.viewerItems)) state.viewerItems = state.viewerItems.filter(item => !deletedIds.has(Number(item.id)));
  renderGrid();
  return deletedIds;
}

async function deleteSelectedMapperPhotos() {
  if (state.mapperDeleteProgress) return;
  const selected = Array.from(state.mapperSelectedPhotoIds || []);
  if (!selected.every(mapperPhotoCanDelete)) { showStatus('Ingen slette-adgang til de valgte billeder.', 'err'); return; }
  if (!selected.length) {
    showStatus(tr('mapper_select_delete_none'), 'err');
    return;
  }
  if (!confirm(tr('mapper_delete_confirm').replace('{count}', String(selected.length)))) return;
  let removed = 0;
  try {
    const completed = await runMapperDeleteBatches(selected, 'photos',
      photo_ids => requestMapperDeletion('/api/photos/delete', {photo_ids}),
      (data, batch) => {
        const deletedIds = applyPhotoDeletion(data, batch);
        removed += Number((data.removed && data.removed.photos) || 0);
        return batch.filter(id => deletedIds.has(id)).length;
      });
    if (completed) setMapperEditMode(false);
    await loadPhotos(false, true);
    if (completed) showStatus(tr('mapper_delete_success').replace('{count}', String(removed)).replace('{removed}', String(removed)), 'ok');
  } catch {
    showStatus(tr('mapper_delete_error'), 'err');
  } finally {
    finishMapperDeleteProgress();
  }
}

async function deleteSelectedInMapper() {
  const photoCount = state.mapperSelectedPhotoIds ? state.mapperSelectedPhotoIds.size : 0;
  const folderCount = state.mapperSelectedFolders ? state.mapperSelectedFolders.size : 0;
  if (photoCount > 0) return deleteSelectedMapperPhotos();
  if (folderCount > 0) return deleteSelectedMapperFolders();
  showStatus(tr('mapper_select_delete_none'), 'err');
}

// Select all visible items in Mapper (prefer photos in current folder; else folders)
function mapperSelectAll() {
  try { if (!state.mapperEditMode) setMapperEditMode(true); } catch {}
  // Attempt to select all visible photo cards in current folder
  const current = String(state.mapperPath || '');
  const items = Array.isArray(state.items) ? state.items.slice() : [];
  // Normalize rel_path → folder path like in renderGrid()
  const folderOf = (rel) => {
    let f = String(rel || '');
    f = f.includes('/') ? f.split('/').slice(0, -1).join('/') : '';
    if (f === 'uploads') f = '';
    else if (f.startsWith('uploads/')) f = f.slice('uploads/'.length);
    if (f.startsWith('converted/')) f = f.slice('converted/'.length);
    if (f.startsWith('originals/')) f = f.slice('originals/'.length);
    return f;
  };
  const direct = items.filter(it => folderOf(String(it.rel_path || '')) === current);
  if (!state.mapperSelectedPhotoIds) state.mapperSelectedPhotoIds = new Set();
  if (direct.length > 0) {
    for (const it of direct) state.mapperSelectedPhotoIds.add(it.id);
    try { document.querySelectorAll('.gallery-grid .photo-card:not(.folder-card):not(.upload-card)').forEach(el=> el.classList.add('selected')); } catch {}
  } else {
    // No direct photos; select all child folders
    if (!state.mapperSelectedFolders) state.mapperSelectedFolders = new Set();
    try {
      document.querySelectorAll('.gallery-grid .folder-card').forEach(card => {
        const f = card.getAttribute('data-folder') || '';
        if (f) state.mapperSelectedFolders.add(f);
        card.classList.add('selected');
        let badge = card.querySelector('.folder-select-badge');
        if (!badge) { const t = card.querySelector('.card-thumb'); badge = document.createElement('span'); badge.className = 'folder-select-badge'; if (t) t.appendChild(badge); }
        if (badge) badge.textContent = '✓';
      });
    } catch {}
  }
  renderMapperContext(state.mapperPath || '');
}

function mapperClearSelection() {
  _stopMapperDragSelectSession();
  state.mapperSelectedPhotoIds = new Set();
  state.mapperSelectedFolders = new Set();
  try { document.querySelectorAll('.gallery-grid .photo-card.selected, .gallery-grid .folder-card.selected').forEach(el=> el.classList.remove('selected')); } catch {}
  try { document.querySelectorAll('.gallery-grid .folder-card .folder-select-badge').forEach(b=> b.textContent=''); } catch {}
  renderMapperContext(state.mapperPath || '');
}

// --- Drag & drop: collect files and directories with relative paths (supports empty folders) ---
async function _readDirectoryEntriesRecursive(entry, basePath, out) {
  const prefix = basePath ? `${basePath}/` : '';
  if (entry.isFile) {
    const file = await new Promise((resolve, reject) => {
      try { entry.file(resolve, reject); } catch (e) { reject(e); }
    });
    out.files.push({ file, relPath: `${prefix}${file.name}` });
  } else if (entry.isDirectory) {
    // Record the directory itself so we can recreate empty folders too
    const thisDir = `${prefix}${entry.name}`;
    if (thisDir) out.dirs.add(thisDir);
    const reader = entry.createReader();
    const readAll = async () => {
      const batch = await new Promise((resolve, reject) => {
        try { reader.readEntries(resolve, reject); } catch (e) { reject(e); }
      });
      if (!batch || !batch.length) return [];
      // Recursively walk children
      for (const child of batch) {
        await _readDirectoryEntriesRecursive(child, thisDir, out);
      }
      // Continue until no more entries
      await readAll();
    };
    await readAll();
  }
}

async function collectDroppedFilesWithPaths(dataTransfer) {
  const filesOut = [];
  const dirsOut = new Set();
  try {
    const items = (dataTransfer && dataTransfer.items) ? Array.from(dataTransfer.items) : [];
    const entries = [];
    for (const it of items) {
      try {
        if (it && it.kind === 'file' && typeof it.webkitGetAsEntry === 'function') {
          const entry = it.webkitGetAsEntry();
          if (entry) entries.push(entry);
        }
      } catch {}
    }
    if (entries.length) {
      for (const entry of entries) {
        const acc = { files: [], dirs: new Set() };
        await _readDirectoryEntriesRecursive(entry, '', acc);
        for (const f of acc.files) filesOut.push(f);
        for (const d of acc.dirs) dirsOut.add(d);
      }
      return { files: filesOut, dirs: Array.from(dirsOut) };
    }
  } catch {}
  // Fallback: use File.webkitRelativePath if present or just the filename
  const files = (dataTransfer && dataTransfer.files) ? Array.from(dataTransfer.files) : [];
  for (const f of files) {
    const rel = String(f.webkitRelativePath || f.relativePath || f.name || '').trim() || f.name;
    filesOut.push({ file: f, relPath: rel });
    // We can infer parent dirs from rel path (but cannot discover empty dirs in fallback)
    const parts = rel.replace(/\\/g, '/').split('/').filter(Boolean);
    if (parts.length > 1) {
      let cur = '';
      for (let i = 0; i < parts.length - 1; i += 1) {
        cur = cur ? `${cur}/${parts[i]}` : parts[i];
        dirsOut.add(cur);
      }
    }
  }
  return { files: filesOut, dirs: Array.from(dirsOut) };
}

function _groupByRelDir(fileItems, rootToStrip = '') {
  const groups = new Map();
  for (const { file, relPath } of fileItems) {
    let rp = String(relPath || '').replace(/\\/g, '/');
    if (rootToStrip) {
      const pfx = `${rootToStrip}/`;
      if (rp.startsWith(pfx)) rp = rp.slice(pfx.length);
    }
    const parts = rp.split('/').filter(Boolean);
    const dir = parts.length > 1 ? parts.slice(0, -1).join('/') : '';
    if (!groups.has(dir)) groups.set(dir, []);
    groups.get(dir).push(file);
  }
  return groups; // Map<dir, File[]>
}

async function uploadDroppedDataTransfer(dataTransfer, baseSubdir) {
  const payload = await collectDroppedFilesWithPaths(dataTransfer);
  if (!payload) return;
  const items = Array.isArray(payload.files) ? payload.files : [];
  const dirList = Array.isArray(payload.dirs) ? payload.dirs.slice() : [];
  if (!items.length && !dirList.length) return;
  // If all file items share the same top-level folder (dragged parent), strip it
  let commonRoot = '';
  try {
    if (items.length) {
      const first = String(items[0].relPath || '').replace(/\\/g, '/');
      const seg = first.split('/').filter(Boolean)[0] || '';
      if (seg && items.every(it => String(it.relPath || '').replace(/\\/g, '/').startsWith(seg + '/'))) {
        commonRoot = seg;
      }
    } else if (dirList.length) {
      const first = String(dirList[0] || '').replace(/\\/g, '/');
      const seg = first.split('/').filter(Boolean)[0] || '';
      if (seg && dirList.every(d => String(d || '').replace(/\\/g, '/').startsWith(seg + '/'))) {
        commonRoot = seg;
      }
    }
  } catch {}

  const groups = _groupByRelDir(items, commonRoot);
  // 1) Create all folders upfront for nicer UX (including empty ones)
  try {
    const makeOne = async (parent, name) => {
      const res = await fetch('/api/settings/upload-folder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destination: 'uploads', parent, path: name }),
      });
      await res.json().catch(()=>({}));
    };
    const created = new Set();
    const base = String(baseSubdir || '').trim();
    // Ensure the dropped top folder itself is created
    let effectiveBase = base;
    if (commonRoot) {
      const rootTarget = base ? `${base}/${commonRoot}` : commonRoot;
      await makeOne(base, commonRoot);
      created.add(rootTarget);
      effectiveBase = rootTarget;
    }
    // Collect all dirs from file groups and explicit dirList
    const fileDirs = Array.from(groups.keys()).filter(Boolean);
    const allDirs = fileDirs.concat(dirList)
      .map((d) => {
        const s = String(d || '').replace(/\\/g, '/');
        if (!commonRoot) return s;
        if (s === commonRoot) return '';
        if (s.startsWith(commonRoot + '/')) return s.slice(commonRoot.length + 1);
        return s;
      })
      .filter(Boolean)
      .sort((a,b)=>a.split('/').length - b.split('/').length);
    for (const dir of allDirs) {
      let parent = effectiveBase;
      const parts = dir.split('/').filter(Boolean);
      for (const part of parts) {
        const p = parent ? `${parent}/${part}` : part;
        if (!created.has(p)) {
          await makeOne(parent, part);
          created.add(p);
        }
        parent = p;
      }
    }
  } catch {}

  // If there are no files to upload, we are done after creating the directories
  if (!items.length) return;

  // If everything is root files (single group with dir==''), fall back to a single batch
  if (groups.size === 1 && groups.has('')) {
    const base = String(baseSubdir || '').trim();
    const sub = commonRoot ? (base ? `${base}/${commonRoot}` : commonRoot) : base;
    await uploadFiles(groups.get(''), { destination: 'uploads', subdir: sub });
    return;
  }
  // Otherwise, queue one batch per subfolder to preserve structure
  const promises = [];
  for (const [dir, files] of groups.entries()) {
    const base = String(baseSubdir || '').trim();
    const baseWithRoot = commonRoot ? (base ? `${base}/${commonRoot}` : commonRoot) : base;
    const subdir = dir ? (baseWithRoot ? `${baseWithRoot}/${dir}` : dir) : baseWithRoot;
    // Enqueue all batches quickly; queue runner will handle sequence
    promises.push(uploadFiles(files, { destination: 'uploads', subdir }));
  }
  // Do not await here to keep UI snappy; callers don't depend on resolution
}

let _dragDepth = 0;
let _internalImageDrag = false;

document.addEventListener('dragstart', (e) => {
  const target = e.target;
  if (!(target instanceof HTMLElement)) return;
  if (!target.closest('.photo-card') && !target.closest('#viewer')) return;
  _internalImageDrag = true;
  if (target instanceof HTMLImageElement) {
    e.preventDefault();
  }
});

document.addEventListener('dragend', () => {
  _internalImageDrag = false;
  _dragDepth = 0;
  _hideGlobalDropOverlay();
});

function _showGlobalDropOverlay() {
  ensureUploadOverlayRefs();
  if (!els.uploadOverlay) return;
  const canUploadHere = (state.view === 'mapper' && !state.mapperEditMode);
  const targetLabel = state.mapperPath ? `uploads/${state.mapperPath}` : 'uploads (rodmappe)';
  const titleEl = document.querySelector('#uploadOverlay .upload-title');
  if (titleEl) {
    titleEl.textContent = canUploadHere
      ? 'Slip filer for at uploade'
      : 'Gå til Mapper for at uploade';
  }
  if (els.uploadProgressText) {
    els.uploadProgressText.textContent = canUploadHere
      ? `Upload destination: ${targetLabel}`
      : 'Upload er kun aktiv i Mapper-sektionen';
  }
  if (els.uploadProgressBar) {
    els.uploadProgressBar.style.width = canUploadHere ? '100%' : '0%';
  }
  els.uploadOverlay.classList.toggle('upload-ready', canUploadHere);
  els.uploadOverlay.classList.toggle('upload-blocked', !canUploadHere);
  els.uploadOverlay.classList.remove('hidden');
  els.uploadOverlay.classList.add('active');
}

function _hideGlobalDropOverlay() {
  ensureUploadOverlayRefs();
  if (!els.uploadOverlay) return;
  els.uploadOverlay.classList.remove('active', 'upload-ready', 'upload-blocked');
  els.uploadOverlay.classList.add('hidden');
}

window.addEventListener('dragenter', (e) => {
  if (_internalImageDrag) return;
  if (!(e.dataTransfer && e.dataTransfer.types && e.dataTransfer.types.includes('Files'))) return;
  _dragDepth += 1;
  _showGlobalDropOverlay();
});

window.addEventListener('dragover', (e) => {
  if (_internalImageDrag) return;
  if (e.dataTransfer && e.dataTransfer.types && e.dataTransfer.types.includes('Files')) {
    e.preventDefault();
    _showGlobalDropOverlay();
  }
});

window.addEventListener('dragleave', () => {
  _dragDepth = Math.max(0, _dragDepth - 1);
  if (_dragDepth === 0) _hideGlobalDropOverlay();
});

window.addEventListener('drop', async (e) => {
  _dragDepth = 0;
  if (_internalImageDrag) {
    _internalImageDrag = false;
    _hideGlobalDropOverlay();
    return;
  }
  const hasFiles = !!(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length);
  if (hasFiles) {
    e.preventDefault();
    const droppedInsideMapperZone = !!(els.mapperDropZone && e.target && els.mapperDropZone.contains(e.target));
    if (state.view !== 'mapper' || state.mapperEditMode) {
      showStatus(tr('upload_mapper_only'), 'err');
    } else if (!droppedInsideMapperZone) {
      const targetSubdir = String(state.mapperPath || '');
      await uploadDroppedDataTransfer(e.dataTransfer, targetSubdir);
      await loadMapperTools(targetSubdir);
      await loadPhotos();
    }
  }
  _internalImageDrag = false;
  _hideGlobalDropOverlay();
});

function buildPlacesGeoJSON(items) {
  const feats = [];
  for (const it of items) {
    const lat = it.gps_lat != null ? parseFloat(it.gps_lat) : null;
    const lon = it.gps_lon != null ? parseFloat(it.gps_lon) : null;
    if (isFinite(lat) && isFinite(lon)) {
      feats.push({
        type: "Feature",
        geometry: { type: "Point", coordinates: [lon, lat] },
        properties: {
          id: it.id,
          name: it.filename || "(ukendt)",
          thumb: it.thumb_url || null,
          date: it.captured_at || it.modified_fs || "",
        },
      });
    }
  }
  return { type: "FeatureCollection", features: feats };
}

function initOrUpdatePlacesMap() {
  if (!els.placesMapEl) return;
  // Lazy init map
  if (typeof window.maplibregl === 'undefined') {
    // Try to load on demand; then re-enter
    ensureMaplibre().then((ok)=>{ if (ok) initOrUpdatePlacesMap(); else showStatus('Kortkode kunne ikke indlæses (MapLibre blokeret).', 'err'); });
    return;
  }
  if (!placesMap) {
    placesMap = new maplibregl.Map({
      container: els.placesMapEl,
      // Street/label style (Carto Positron GL) without API key
      style: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
      center: [10, 56],
      zoom: 4,
      pitch: 0,
      bearing: 0,
      dragRotate: false,
      pitchWithRotate: false,
      attributionControl: false,
    });
    // Add attribution including MapLibre (plus source attributions from the style)
    placesMap.addControl(new maplibregl.AttributionControl({
      compact: true,
      customAttribution: "MapLibre"
    }));
    placesMap.addControl(new maplibregl.NavigationControl({ showCompass: false }));
    placesMap.on("load", () => {
      // Add clustered source + layers
      const geo0 = buildPlacesGeoJSON(state.items);
      console.log("[Steder] init features:", geo0.features.length);
      addOrUpdatePlacesSource(geo0);
      addPlacesLayers();
      // Cluster click expands
      placesMap.on("click", "clusters", (e) => {
        const features = placesMap.queryRenderedFeatures(e.point, { layers: ["clusters"] });
        const clusterId = features[0].properties.cluster_id;
        const src = placesMap.getSource("places");
        src.getClusterExpansionZoom(clusterId, (err, zoom) => {
          if (err) return;
          placesMap.easeTo({ center: features[0].geometry.coordinates, zoom });
        });
      });
      // Single point click shows popup
      placesMap.on("click", "unclustered-point", (e) => {
        const f = e.features && e.features[0];
        if (!f) return;
        const p = f.properties || {};
        const html = `
          <div class="places-map-popup">
            ${p.thumb ? `<img class="thumb" src="${p.thumb}" alt="">` : ""}
            <div class="meta">${p.name || ""}</div>
            <div class="meta">${p.date ? new Date(p.date).toLocaleString("da-DK") : ""}</div>
          </div>`;
        new maplibregl.Popup({ offset: 12 })
          .setLngLat(f.geometry.coordinates)
          .setHTML(html)
          .addTo(placesMap);
      });
      placesMap.on("mouseenter", "clusters", () => (placesMap.getCanvas().style.cursor = "pointer"));
      placesMap.on("mouseleave", "clusters", () => (placesMap.getCanvas().style.cursor = ""));
      placesMap.on("mouseenter", "unclustered-point", () => (placesMap.getCanvas().style.cursor = "pointer"));
      placesMap.on("mouseleave", "unclustered-point", () => (placesMap.getCanvas().style.cursor = ""));
      placesSourceReady = true;
      // Render initial HTML markers and keep them updated
      renderPlacesMarkers();
      placesMap.on("moveend", renderPlacesMarkers);
      placesMap.on("zoomend", renderPlacesMarkers);
      placesMap.on("data", (e) => { if (e.sourceId === "places" && e.isSourceLoaded) renderPlacesMarkers(); });
    });
  }
  // Update data if map already loaded
  if (placesMap && placesMap.isStyleLoaded()) {
    const geo = buildPlacesGeoJSON(state.items);
    if (!placesMap.getSource("places")) {
      addOrUpdatePlacesSource(geo);
      addPlacesLayers();
    } else {
      placesMap.getSource("places").setData(geo);
    }
    const banner = document.getElementById("placesBanner");
    if (banner) {
      const n = (geo.features && geo.features.length) || 0;
      if (n === 0) {
        banner.style.display = "block";
        banner.textContent = "Ingen GPS-billeder fundet i visningen";
      } else {
        banner.style.display = "block";
        banner.textContent = `GPS-billeder: ${n}`;
      }
    }
    // Fit bounds to data when entering view
    try {
      if (geo.features && geo.features.length) {
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        for (const f of geo.features) {
          const [x, y] = f.geometry.coordinates;
          if (x < minX) minX = x; if (y < minY) minY = y; if (x > maxX) maxX = x; if (y > maxY) maxY = y;
        }
        const b = [[minX, minY], [maxX, maxY]];
        placesMap.fitBounds(b, { padding: 40, duration: 400, maxZoom: 12 });
      }
    } catch {}
    setTimeout(() => { try { placesMap.resize(); renderPlacesMarkers(); } catch {} }, 50);
  }
}

function addOrUpdatePlacesSource(geo) {
  if (placesMap.getSource("places")) {
    placesMap.getSource("places").setData(geo);
    return;
  }
  placesMap.addSource("places", {
    type: "geojson",
    data: geo,
    cluster: true,
      // Klynger bevares ved tæt zoom; større radius gør dem mere stabile
      clusterMaxZoom: 20,
      clusterRadius: 80,
      clusterMinPoints: 2,
  });
}

function addPlacesLayers() {
  if (placesMap.getLayer("clusters")) return;
  placesMap.addLayer({
    id: "clusters",
    type: "circle",
    source: "places",
    filter: ["has", "point_count"],
    paint: {
      "circle-color": [
        "step",
        ["get", "point_count"],
        "#4f6bdc",
        25, "#4279f4",
        100, "#2c8cff"
      ],
      "circle-radius": ["step", ["get", "point_count"], 18, 25, 24, 100, 30],
      "circle-stroke-color": "#0b1020",
      "circle-stroke-width": 2
    }
  });
  placesMap.addLayer({
    id: "cluster-count",
    type: "symbol",
    source: "places",
    filter: ["has", "point_count"],
    layout: {
      "text-field": ["get", "point_count_abbreviated"],
      "text-size": 12
    },
    paint: { "text-color": "#ffffff" }
  });
  placesMap.addLayer({
    id: "unclustered-point",
    type: "circle",
    source: "places",
    filter: ["!has", "point_count"],
    paint: {
      "circle-color": "#7aa2ff",
      "circle-radius": 7,
      "circle-stroke-color": "#0b1020",
      "circle-stroke-width": 2
    }
  });
}

// HTML-baserede markører (små thumbs + tæller) – deaktiveret for stabilitet.
// Vi bruger i stedet MapLibres egne cluster/point-lag ovenfor.
let placesHtmlMarkers = [];
function clearPlacesMarkers() {
  for (const m of placesHtmlMarkers) {
    try { m.remove(); } catch {}
  }
  placesHtmlMarkers = [];
}

function renderPlacesMarkers() {
  if (!placesMap || !placesMap.isStyleLoaded()) return;
  const src = placesMap.getSource("places");
  if (!src) return;
  clearPlacesMarkers();

  try {
    const clusterFeats = placesMap.queryRenderedFeatures({ layers: ["clusters"] }) || [];
    for (const f of clusterFeats) {
      const cid = f && f.properties ? f.properties.cluster_id : null;
      const coords = f && f.geometry && f.geometry.coordinates ? f.geometry.coordinates : null;
      if (cid == null || !coords) continue;
      try {
        src.getClusterLeaves(cid, 1, 0, (err, leaves) => {
          const el = document.createElement("div");
          el.className = "cluster-marker";
          if (!err && leaves && leaves[0] && leaves[0].properties) {
            const thumb = leaves[0].properties.thumb || null;
            if (thumb) el.style.backgroundImage = `url(${thumb})`;
          }
          const badge = document.createElement("span");
          badge.className = "cluster-badge";
          badge.textContent = String(f.properties.point_count_abbreviated || f.properties.point_count || "");
          el.appendChild(badge);
          el.addEventListener("click", () => openClusterSheet(cid));
          const m = new maplibregl.Marker({ element: el, anchor: "center" })
            .setLngLat(coords)
            .addTo(placesMap);
          placesHtmlMarkers.push(m);
        });
      } catch {}
    }

    // Unclustered points: show small photo markers using thumbs
    const pointFeats = placesMap.queryRenderedFeatures({ layers: ["unclustered-point"] }) || [];
    for (const f of pointFeats) {
      const p = f.properties || {};
      const coords = f && f.geometry && f.geometry.coordinates ? f.geometry.coordinates : null;
      if (!coords) continue;
      const el = document.createElement("div");
      el.className = "photo-marker";
      if (p.thumb) el.style.backgroundImage = `url(${p.thumb})`;
      el.title = p.name || "";
      el.addEventListener("click", () => {
        const pid = typeof p.id === "string" ? parseInt(p.id, 10) : p.id;
        const idx = state.items.findIndex(i => i.id === pid);
        if (idx >= 0) {
          state.viewerItems = null;
          openViewer(idx);
        }
      });
      const m = new maplibregl.Marker({ element: el, anchor: "center" })
        .setLngLat(coords)
        .addTo(placesMap);
      placesHtmlMarkers.push(m);
    }
  } catch {}
}
function updateScanButton() {
  if (!SCAN_FEATURES_ENABLED || !els.scanBtn) return;
  if (state.scanning) {
    els.scanBtn.textContent = tr('btn_stop_scan');
  } else {
    els.scanBtn.textContent = tr('btn_scan_library');
  }
}

function openClusterSheet(clusterId) {
  const src = placesMap.getSource("places");
  if (!src) return;
  try {
    src.getClusterLeaves(clusterId, 100, 0, (err, leaves) => {
      const sheet = document.getElementById("clusterSheet");
      const grid = document.getElementById("clusterGrid");
      if (!sheet || !grid) return;
      grid.innerHTML = "";
      if (!err && leaves && leaves.length) {
        for (const lf of leaves) {
          const p = lf.properties || {};
          const img = document.createElement("img");
          if (p.thumb) img.src = p.thumb;
          img.title = p.name || "";
          img.addEventListener("click", () => {
            // Åbn viewer på dette billede hvis muligt
            const idx = state.items.findIndex(i => i.id === p.id);
            if (idx >= 0) {
              state.viewerItems = null;
              openViewer(idx);
            }
          });
          grid.appendChild(img);
        }
      }
      sheet.classList.remove("hidden");
    });
  } catch {}
}

// Luk sheet når man klikker på baggrund eller trykker Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const sheet = document.getElementById("clusterSheet");
    if (sheet) sheet.classList.add("hidden");
  }
});

// Luk sheet ved klik udenfor panelet
document.addEventListener("click", (e) => {
  const sheet = document.getElementById("clusterSheet");
  if (!sheet || sheet.classList.contains("hidden")) return;
  if (!sheet.contains(e.target)) {
    sheet.classList.add("hidden");
  }
});

async function pollScanStatus() {
  if (!SCAN_FEATURES_ENABLED) return;
  try {
    const res = await fetch("/api/scan/status");
    const data = await res.json();
    const running = !!(data && data.running);
    state.scanning = running;
    updateScanButton();
    if (!running) {
      showStatus(tr('scan_done_or_stopped'), "ok");
      await loadPhotos();
      return; // stop polling
    }
  } catch (_) {
    // ignore polling errors
  }
  // continue polling while scanning
  if (state.scanning) {
    setTimeout(pollScanStatus, 2000);
  }
}

async function scanLibrary() {
  if (!SCAN_FEATURES_ENABLED) {
    showStatus('Scan-funktioner er deaktiveret.', 'err');
    return;
  }
  if (state.scanning) {
    // act as stop
    try {
      const res = await fetch("/api/scan/stop", { method: "POST" });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showStatus(tr('scan_stop_failed'), "err");
        return;
      }
      showStatus(tr('scan_stopping'), "ok");
    } catch (_) {
      showStatus(tr('scan_stop_error'), "err");
    }
    return;
  }

  // Start scan
  try {
    const res = await fetch("/api/scan", { method: "POST" });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      showStatus(`${tr('status_error_prefix')} ${data && data.error ? data.error : tr('scan_failed')}`, "err");
      return;
    }
    state.scanning = true;
    updateScanButton();
    showStatus(tr('scan_started_hint'), "ok");
    pollScanStatus();
  } catch (err) {
    showStatus(`${tr('scan_error_prefix')} ${err}`, "err");
  }
}

// Rescan metadata
async function pollRescanStatus() {
  try {
    const res = await fetch("/api/rescan/status");
    const data = await res.json();
    if (!data || !data.ok) {
      throw new Error('status_unavailable');
    }
    if (!data.running) {
      if (data.result) {
        const r = data.result;
        showStatus(`${tr('rescan_done_prefix')}: ${r.scanned}, updated: ${r.updated}, missing: ${r.missing}, errors: ${r.errors}.`, "ok");
      }
      await loadPhotos();
      if (els.rescanBtn) els.rescanBtn.disabled = false;
      return;
    }
  } catch {
    showStatus(tr('rescan_error'), 'err');
    if (els.rescanBtn) els.rescanBtn.disabled = false;
    return;
  }
  setTimeout(pollRescanStatus, 2000);
}

async function rescanMetadata() {
  try {
    els.rescanBtn.disabled = true;
    showStatus(tr('rescan_starting'), "ok");
    const res = await fetch("/api/rescan", { method: "POST" });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      showStatus(`${tr('status_error_prefix')} ${data && data.error ? data.error : tr('rescan_failed')}`, "err");
      els.rescanBtn.disabled = false;
      return;
    }
    pollRescanStatus();
  } catch (e) {
    showStatus(tr('rescan_error'), "err");
    els.rescanBtn.disabled = false;
  }
}

// Rethumb (rebuild thumbnails)
async function pollRethumbStatus(button = els.rethumbBtn, statusFn = showStatus) {
  try {
    const res = await fetch("/api/rethumb/status");
    const data = await res.json();
    if (!data || !data.ok) {
      throw new Error('status_unavailable');
    }
    if (!data.running) {
      if (data.result) {
        const r = data.result;
        if (Object.prototype.hasOwnProperty.call(r, 'checked')) {
          const checked = Number(r.checked || 0);
          const upToDate = Number(r.up_to_date || 0);
          const sourceMissing = Number(r.source_missing || 0);
          statusFn(`${tr('rethumb_done_prefix')}: ${r.processed}, kontrolleret: ${checked}, allerede OK: ${upToDate}, original mangler: ${sourceMissing}, errors: ${r.errors}.`, "ok");
        } else {
          statusFn(`${tr('rethumb_done_prefix')}: ${r.processed}, errors: ${r.errors}.`, "ok");
        }
      }
      await loadPhotos(false, true);
      if (button) button.disabled = false;
      return;
    }
  } catch {
    statusFn(tr('rethumb_error'), 'err');
    if (button) button.disabled = false;
    return;
  }
  setTimeout(() => pollRethumbStatus(button), 2000);
}

async function rethumbAll() {
  try {
    if (els.rethumbBtn) els.rethumbBtn.disabled = true;
    showStatus(tr('rethumb_starting'), "ok");
    const res = await fetch("/api/rethumb", { method: "POST" });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      showStatus(`${tr('status_error_prefix')} ${data && data.error ? data.error : tr('rethumb_failed')}`, "err");
      if (els.rethumbBtn) els.rethumbBtn.disabled = false;
      return;
    }
    pollRethumbStatus(els.rethumbBtn);
  } catch (e) {
    showStatus(tr('rethumb_error'), "err");
    if (els.rethumbBtn) els.rethumbBtn.disabled = false;
  }
}

async function stopAllProcesses() {
  const ok = confirm(tr('stop_all_processes_confirm'));
  if (!ok) return;
  const btn = els.stopAllProcessesBtn;
  const original = btn ? btn.textContent : tr('btn_stop_all_processes');
  try {
    if (btn) {
      btn.disabled = true;
      btn.classList.add('loading');
      btn.textContent = tr('status_stopping');
    }
    showStatus(tr('stop_all_processes_stopping'), 'ok');
    try {
      if (isUploadRunning() || uploadQueuePumpRunning) requestStopUpload();
      uploadQueue.length = 0;
    } catch {}
    const res = await fetch('/api/processes/stop-all', { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      showStatus(`${tr('stop_all_processes_failed')} ${data && data.error ? data.error : ''}`.trim(), 'err');
      return;
    }
    state.scanning = false;
    updateScanButton();
    try {
      uploadTransferActive = false;
      uploadStopRequested = false;
      uploadQueuePumpRunning = false;
      activeTusUpload = null;
      clearDirectPostprocessUploadUi();
      resetUploadUiState();
      renderUploadMonitor();
      if (els.uploadTopStatus) els.uploadTopStatus.classList.add('hidden');
    } catch {}
    if (els.rescanBtn) els.rescanBtn.disabled = false;
    if (els.rethumbBtn) els.rethumbBtn.disabled = false;
    if (els.fixThumbsBtn) els.fixThumbsBtn.disabled = false;
    showStatus(tr('stop_all_processes_done'), 'ok');
  } catch (e) {
    showStatus(tr('stop_all_processes_error'), 'err');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('loading');
      btn.textContent = original || tr('btn_stop_all_processes');
    }
  }
}

// Clear index (DB + thumbnails, not originals)
async function clearIndex() {
  const ok = confirm(tr('clear_confirm'));
  if (!ok) return;
  try {
    const btn = els.clearIndexBtn;
    const original = btn ? btn.textContent : tr('btn_reset_index');
    if (btn) {
      btn.disabled = true;
      btn.classList.add('loading');
      // Behold label eller brug oversat standard
      btn.textContent = original || tr('btn_reset_index');
    }
    showStatus(tr('clear_starting'), "ok");
    const res = await fetch("/api/clear", { method: "POST" });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      showStatus(`${tr('clear_failed')} ${data && data.error ? data.error : tr('clear_unknown')}`, "err");
      if (btn) {
        btn.disabled = false;
        btn.classList.remove('loading');
        btn.textContent = original || tr('btn_reset_index');
      }
      return;
    }
    const r = data.removed || {};
    showStatus(`${tr('clear_done_prefix')}: ${r.photos || 0} photos, ${r.faces || 0} faces, ${r.people || 0} people, ${r.thumbs || 0} thumbs, ${r.converted || 0} converted.`, "ok");
    // Tøm UI og hent frisk
    state.items = [];
    await loadPhotos();
  } catch (e) {
    showStatus(tr('clear_error'), "err");
  } finally {
    const btn = els.clearIndexBtn;
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('loading');
      btn.textContent = btn.textContent || tr('btn_reset_index');
    }
  }
}

// Fix only missing/outdated thumbnails
async function fixMissingThumbs() {
  const btn = els.fixThumbsBtn;
  try {
    if (btn) btn.disabled = true;
    showMaintenanceStatus(tr('rethumb_starting'), 'ok');
    const res = await fetch('/api/rethumb/missing', { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      showMaintenanceStatus(`${tr('rethumb_failed')} ${data && data.error ? data.error : ''}`.trim(), 'err');
      if (btn) btn.disabled = false;
      return;
    }
    pollRethumbStatus(btn, showMaintenanceStatus);
  } catch (e) {
    showMaintenanceStatus(tr('rethumb_error'), 'err');
    if (btn) btn.disabled = false;
  }
}
// Factory reset (DB file + all generated caches and uploads)
async function factoryReset() {
  const ok = confirm(tr('factory_confirm'));
  if (!ok) return;
  try {
    const btn = els.factoryResetBtn;
    const original = btn ? btn.textContent : tr('btn_factory_reset');
    if (btn) {
      btn.disabled = true;
      btn.classList.add('loading');
      btn.textContent = original || tr('btn_factory_reset');
    }
    showStatus(tr('factory_starting'), "ok");
    const res = await fetch('/api/factory-reset', { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      showStatus(`${tr('factory_failed')} ${data && data.error ? data.error : tr('clear_unknown')}`, 'err');
      if (btn) {
        btn.disabled = false;
        btn.classList.remove('loading');
        btn.textContent = original || tr('btn_factory_reset');
      }
      return;
    }
    showStatus(tr('factory_done'), 'ok');
    // After reset, refresh UI state (empty grid etc.)
    state.items = [];
    await loadPhotos();
  } catch (e) {
    showStatus(tr('factory_error'), 'err');
  } finally {
    const btn = els.factoryResetBtn;
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('loading');
      btn.textContent = btn.textContent || tr('btn_factory_reset');
    }
  }
}

async function toggleFavorite() {
  if (!state.selectedId) return;
  const selected = state.items.find(i => i.id === state.selectedId);
  if (!selected) return;

  const res = await fetch(`/api/photos/${state.selectedId}/favorite`, { method: "POST" });
  const data = await res.json();
  if (!res.ok || !data.ok) return;

  const wasFavorite = !!selected.favorite;
  selected.favorite = !!data.favorite;
  if (state.view === 'favorites' && state.items.includes(selected) && wasFavorite !== selected.favorite) {
    // The edited item was before the paging cursor in the favorites query.
    state.photosPageOffset = Math.max(0, state.photosPageOffset + (selected.favorite ? 1 : -1));
  }
  galleryDataCache.clear();
  renderGrid();
  setDetail(selected);
}

document.getElementById('galleryViewSelect')?.addEventListener('change', async (event) => {
  const select = event.target;
  const view = select.value;
  select.disabled = true;
  try {
    const response = await fetch('/api/me/start-view', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({start_view: view})});
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.error || 'Kunne ikke gemme visningen.');
    APP_PROFILE.start_view = view;
    if (state.currentUser) state.currentUser.start_view = view;
    await setView(view);
  } catch (error) {
    select.value = APP_PROFILE.start_view === 'mapper' ? 'mapper' : 'timeline';
    showStatus(error.message, 'err');
  } finally { select.disabled = false; }
});

async function setView(view, opts = {}) {
  // Input feedback must not depend on API latency or gallery rendering.
  document.body.classList.remove('drawer-open');
  rememberMapperView();
  const navigation = ++viewNavigationSequence;
  photosRequestSequence++;
  mapperToolsRequestSequence++;
  clearTimeout(mapperIndexRefreshTimer);
  state.mapperFoldersLoading = false; state.mapperIndexing = false;
  state.mapperFoldersError = ''; state.mapperPhotosError = '';
  photosAbortController?.abort();
  photosLoadPromise = null;
  state.photosLoading = false;
  photoLoadMoreObserver?.disconnect();
  mapperGhostChunkObserver?.disconnect();
  const { syncUrl = true } = opts || {};
  let nextView = APP_VIEW_KEYS.has(view) ? view : 'timeline';
  // System settings are reserved for administrators.
  try {
    const role = (state.currentUser && state.currentUser.role) ? String(state.currentUser.role) : 'user';
    if (nextView === 'settings' && role !== 'admin') nextView = 'timeline';
  } catch {}
  state.view = nextView;
  const galleryChoice = document.getElementById('galleryViewChoice');
  galleryChoice?.classList.toggle('hidden', !['timeline', 'mapper'].includes(nextView));
  const gallerySelect = document.getElementById('galleryViewSelect');
  if (gallerySelect && ['timeline', 'mapper'].includes(nextView)) {
    gallerySelect.value = APP_PROFILE.start_view === 'mapper' ? 'mapper' : 'timeline';
    const english = state.uiLanguage === 'en';
    document.getElementById('galleryViewChoiceLabel').textContent = english ? 'Start view' : 'Startvisning';
    gallerySelect.options[0].textContent = english ? 'Timeline' : 'Tidslinje';
    gallerySelect.options[1].textContent = english ? 'Folders' : 'Mapper';
    gallerySelect.title = english ? 'Saved as your personal start view' : 'Gemmes som din personlige startvisning';
  }
  if (nextView === 'kameraer') state.cameraModel = opts.cameraModel || null;
  if (nextView === 'mapper') {
    state.mapperSort = _normalizeMapperSort(state.mapperSort);
  }
  const labels = navLabels();
  const [title, subtitle] = labels[nextView] || ['FjordLens', ''];
  if (els.viewTitle) els.viewTitle.textContent = title;
  if (els.viewSubtitle) els.viewSubtitle.textContent = subtitle;
  if (nextView !== 'mapper') _stopMapperDragSelectSession();
  if (nextView !== 'mapper') state.mapperPath = _normalizeMapperPath(state.mapperPath);
  state.folder = (nextView === 'mapper' ? (_normalizeMapperPath(state.mapperPath) || null) : null);
  state.selectedId = null;
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === nextView);
  });
  updateMobileBottomNavActive(nextView);
  // Toggle body class to drive CSS for Settings view
  document.body.classList.toggle("view-settings", nextView === "settings");
  document.body.classList.toggle("view-timeline", nextView === "timeline");
  document.body.classList.toggle("view-favorites", nextView === "favorites");
  document.body.classList.toggle("view-steder", nextView === "steder");
  document.body.classList.toggle("view-kameraer", nextView === "kameraer");
  document.body.classList.toggle("view-personer", nextView === "personer");
  document.body.classList.toggle("view-mapper", nextView === "mapper");
  document.body.classList.toggle("view-momenter", nextView === "momenter");
  document.body.classList.toggle("view-photoframe", nextView === "photoframe");
  placeGlobalSearchSortForView();
  // Toggle compact Settings layout on small viewports
  try {
    const isSmall = window.matchMedia('(max-width: 760px)').matches;
    document.body.classList.toggle('compact-settings', nextView === 'settings' && isSmall);
  } catch {}
  if (nextView !== 'mapper') { closeMapperHeaderMenu(); closeMapperContextMenu(); }
  if (nextView !== 'mapper' && els.mapperTreeNav) {
    if (els.mapperNavMenu) els.mapperNavMenu.classList.add('hidden');
    els.mapperTreeNav.classList.add('hidden');
  }
  if (nextView === 'photoframe') startPhotoframeStatusPolling();
  else stopPhotoframeStatusPolling();
  if (nextView !== 'settings') stopAppUpdateStatusPolling();
  if (syncUrl) _syncRouteStateToUrl();

  if (isPagedGalleryView(nextView)) {
    if (nextView === 'mapper' && restoreMapperView()) return;
    state.items = [];
    state.photosPageOffset = 0;
    state.photosHasMore = false;
    state.mapperTotalItems = null;
    state.photosLoading = true;
    if (nextView === 'mapper') {state.mapperFolders = []; state.mapperFolderPreviews = {}; state.mapperFoldersLoading = true;}
    renderGrid();
  }

  if (nextView === "settings") {
    // show logs panel, do not load photos
    renderGrid();
    const activeTab = _activeSettingsTabFromUi();
    const desiredTab = _normalizeSettingsTab(state.settingsTab) || activeTab || 'logs';
    if (desiredTab && desiredTab !== activeTab) {
      activateSettingsTab(desiredTab);
    } else if (desiredTab === 'users' && state.currentUser?.role === 'admin') {
      await renderUsersPanel();
    }
    state.settingsTab = _activeSettingsTabFromUi() || desiredTab;
    if (syncUrl) _syncRouteStateToUrl();
    loadAppUpdateStatus({ silent: true }).catch(() => {});
  } else if (nextView === 'photoframe') {
    state.items = [];
    if (!Array.isArray(state.photoframeItems)) state.photoframeItems = [];
    renderGrid();
    await loadPhotoframeStatus();
  } else if (nextView === 'personer') {
    state.personView = { mode: 'list', personId: null, personName: null };
    await loadPeople(opts.personId ? false : true);
    if (opts.personId) {
      const person = (state.people || []).find(p => String(p.id) === String(opts.personId));
      await loadPersonPhotos(opts.personId, person?.name || tr('person_unknown'));
    } else if (syncUrl) _syncRouteStateToUrl();
  } else if (nextView === 'momenter') {
    state.items = [];
    await loadMoments();
  } else {
    if (nextView === 'mapper') {
      const path = String(state.mapperPath || '');
      const folders = loadMapperTools(path, true).then(() => {
        if (navigation === viewNavigationSequence && state.view === 'mapper' && String(state.mapperPath || '') === path) renderGrid();
      });
      await Promise.all([folders, loadPhotos(false, false, true)]);
      if (navigation === viewNavigationSequence && state.view === 'mapper') checkMapperDiskSyncNow().catch(() => {});
    } else {
      await loadPhotos(false, false, true);
    }
  }
}

function updateMobileBottomNavActive(view) {
  document.querySelectorAll('.mobile-nav-item[data-view]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === view);
  });
}

function applyUiLanguage() {
  try { document.documentElement.lang = state.uiLanguage || 'da'; } catch {}
  if (els.search) els.search.placeholder = tr('search_placeholder');
  if (els.mapperSearchInput) els.mapperSearchInput.placeholder = tr('search_placeholder');

  if (els.sort) {
    const sortTexts = {
      date_desc: tr('sort_date_desc'),
      date_asc: tr('sort_date_asc'),
      name_asc: tr('sort_name_asc'),
      name_desc: tr('sort_name_desc'),
      size_desc: tr('sort_size_desc'),
      size_asc: tr('sort_size_asc'),
    };
    Object.entries(sortTexts).forEach(([val, text]) => {
      const opt = els.sort.querySelector(`option[value="${val}"]`);
      if (opt) opt.textContent = text;
    });
  }
  if (els.mapperSortSelect) {
    const mapperSortMode = _normalizeMapperSort(state.mapperSort);
    const descOpt = els.mapperSortSelect.querySelector('option[value="date_desc"]');
    const ascOpt = els.mapperSortSelect.querySelector('option[value="date_asc"]');
    if (descOpt) descOpt.textContent = tr('sort_date_desc');
    if (ascOpt) ascOpt.textContent = tr('sort_date_asc');
    if (els.mapperSortSelect.value !== mapperSortMode) {
      els.mapperSortSelect.value = mapperSortMode;
    }
    els.mapperSortSelect.disabled = !!state.mapperEditMode;
  }
  const navMap = {
    timeline: tr('nav_timeline'),
    favorites: tr('nav_favorites'),
    steder: tr('nav_places'),
    kameraer: tr('nav_cameras'),
    mapper: tr('nav_folders'),
    momenter: tr('nav_momenter'),
    photoframe: tr('nav_photoframe'),
    personer: tr('nav_people'),
    settings: tr('nav_settings'),
  };
  Object.entries(navMap).forEach(([view, text]) => {
    const el = document.querySelector(`.nav-item[data-view="${view}"]`);
    if (!el) return;
    if (isFjordDesignActive()) {
      // Split "emoji Label" i ikon-flise + tekst (Fjord-temaets nav-layout)
      const m = String(text).match(/^(\S+)\s+(.*)$/);
      if (m) {
        el.textContent = '';
        const ic = document.createElement('span');
        ic.className = 'nav-icon';
        ic.textContent = m[1];
        const lb = document.createElement('span');
        lb.className = 'nav-label';
        lb.textContent = m[2];
        el.append(ic, lb);
        return;
      }
    }
    el.textContent = text;
  });

  if (els.profileLink) els.profileLink.textContent = tr('profile_link');
  const logoutLink = document.querySelector('.sidebar-footer a[href="/logout"]');
  if (logoutLink) logoutLink.textContent = tr('logout_link');
  if (els.similarPhashDistanceLabel) els.similarPhashDistanceLabel.textContent = tr('similar_phash_label');
  if (els.similarDhashDistanceLabel) els.similarDhashDistanceLabel.textContent = tr('similar_dhash_label');
  if (els.similarAhashDistanceLabel) els.similarAhashDistanceLabel.textContent = tr('similar_ahash_label');
  if (els.similarDistanceApply) els.similarDistanceApply.textContent = tr('similar_distance_find');
  if (els.detailReprocessBtn && !els.detailReprocessBtn.classList.contains('loading')) {
    els.detailReprocessBtn.textContent = tr('detail_reprocess');
    els.detailReprocessBtn.title = tr('detail_reprocess_title');
  }
  if (els.similarSourceLabel) els.similarSourceLabel.textContent = tr('similar_source_label');
  if (els.similarAiMinLabel) els.similarAiMinLabel.textContent = tr('similar_ai_min_label');
  if (els.similarMethodLabel) els.similarMethodLabel.textContent = tr('similar_method_label');
  if (els.similarMethodSelect) {
    const methodLabels = {
      hash: tr('similar_method_hash'),
      ai: tr('similar_method_ai'),
      hybrid: tr('similar_method_hybrid'),
    };
    Object.entries(methodLabels).forEach(([value, text]) => {
      const opt = els.similarMethodSelect.querySelector(`option[value="${value}"]`);
      if (opt) opt.textContent = text;
    });
  }

  const tabText = {
    maint: tr('tab_maint'),
    update: tr('tab_update'),
    ai: tr('tab_ai'),
    upload_workflow: tr('tab_upload_workflow'),
    file_types: tr('tab_file_types'),
    hardware: tr('tab_hardware'),
    heic: tr('tab_heic'),
    video: tr('tab_video'),
    dns: tr('tab_dns'),
    shared: tr('tab_shared'),
    logs: tr('tab_logs'),
    users: tr('tab_users'),
    profile: tr('tab_profile'),
    other: tr('tab_other'),
  };
  Object.entries(tabText).forEach(([tab, text]) => {
    const btn = document.querySelector(`#settingsPanel .tab-btn[data-tab="${tab}"]`);
    if (btn) btn.textContent = text;
  });
  Object.entries(tabText).forEach(([tab, text]) => {
    const opt = document.querySelector(`#settingsTabSelect option[value="${tab}"]`);
    if (opt) opt.textContent = text;
  });
  renderAppUpdateTabBadge(state.appUpdate || {});

  const settingsHeaderTitle = document.querySelector('#settingsPanel .settings-header h1');
  const settingsHeaderSub = document.querySelector('#settingsPanel .settings-header p');
  if (settingsHeaderTitle) settingsHeaderTitle.textContent = tr('settings_title');
  if (settingsHeaderSub) settingsHeaderSub.textContent = tr('settings_sub');

  const maintTitle = document.getElementById('maintenanceTitle');
  if (maintTitle) maintTitle.textContent = tr('maint_title');
  if (els.videoSettingsTitle) els.videoSettingsTitle.textContent = tr('video_settings_title');
  if (els.videoSettingsDesc) els.videoSettingsDesc.textContent = tr('video_settings_desc');
  if (els.videoAutoplayToggleText) els.videoAutoplayToggleText.textContent = tr('video_autoplay_toggle');
  if (els.videoAutoplayToggle) {
    els.videoAutoplayToggle.checked = !!state.videoAutoplay;
    els.videoAutoplayToggle.setAttribute('aria-label', tr('video_autoplay_toggle'));
  }
  if (els.videoSettingsStatus && els.videoSettingsStatus.dataset.tone !== 'error') {
    els.videoSettingsStatus.textContent = tr(state.videoAutoplay ? 'video_autoplay_on' : 'video_autoplay_off');
  }
  if (els.viewerVideoPlayBtn) {
    els.viewerVideoPlayBtn.setAttribute('aria-label', tr('video_play'));
    els.viewerVideoPlayBtn.setAttribute('title', tr('video_play'));
  }
  if (els.appUpdateTitle) els.appUpdateTitle.textContent = tr('app_update_title');
  if (els.appUpdateBranchLabel) els.appUpdateBranchLabel.textContent = tr('app_update_branch');
  if (els.appUpdateCurrentLabel) els.appUpdateCurrentLabel.textContent = tr('app_update_current');
  if (els.appUpdateRemoteLabel) els.appUpdateRemoteLabel.textContent = tr('app_update_remote');
  if (els.appUpdateStateLabel) els.appUpdateStateLabel.textContent = tr('app_update_state');
  if (els.appUpdateAutoCheckText) els.appUpdateAutoCheckText.textContent = tr('app_update_auto_check');
  if (els.appUpdateIntervalLabel) els.appUpdateIntervalLabel.textContent = tr('app_update_interval');
  if (els.appUpdateSettingsSaveBtn && !els.appUpdateSettingsSaveBtn.classList.contains('loading')) els.appUpdateSettingsSaveBtn.textContent = tr('app_update_save_settings');
  if (els.appUpdateCheckBtn && !els.appUpdateCheckBtn.classList.contains('loading')) els.appUpdateCheckBtn.textContent = tr('app_update_check');
  if (els.appUpdateStartBtn && !els.appUpdateStartBtn.classList.contains('loading')) els.appUpdateStartBtn.textContent = tr('app_update_start');
  if (els.appUpdateChoiceTitle) els.appUpdateChoiceTitle.textContent = tr('app_update_choice_title');
  if (els.appUpdateChoiceText) els.appUpdateChoiceText.textContent = tr('app_update_choice_text');
  if (els.appUpdateChoiceClose) els.appUpdateChoiceClose.setAttribute('aria-label', tr('app_update_choice_close'));
  if (els.appUpdateChoiceCleanupBtn) els.appUpdateChoiceCleanupBtn.textContent = tr('app_update_choice_cleanup');
  if (els.appUpdateChoiceFastBtn) els.appUpdateChoiceFastBtn.textContent = tr('app_update_choice_fast');
  if (els.aiPanelTitle) els.aiPanelTitle.textContent = tr('ai_panel_title');
    // HEIC tab labels stay Danish/English defaults already in markup
  if (els.aiEmbedTitle) els.aiEmbedTitle.textContent = tr('ai_embed_title');
  if (els.aiEmbedDesc) els.aiEmbedDesc.textContent = tr('ai_embed_desc');
  if (els.aiDescTitle) els.aiDescTitle.textContent = tr('ai_desc_title');
  if (els.aiDescDesc) els.aiDescDesc.textContent = tr('ai_desc_desc');
  if (els.aiDescModelLabel) els.aiDescModelLabel.textContent = tr('ai_desc_model_label');
  if (els.aiDescExternalToggleText) els.aiDescExternalToggleText.textContent = tr('ai_desc_external_toggle');
  if (els.aiDescExternalChooseBtn) els.aiDescExternalChooseBtn.textContent = tr('ai_desc_external_choose');
  if (els.aiDescribeClearBtn) els.aiDescribeClearBtn.textContent = tr('btn_clear_ai_desc');
  if (els.aiExternalModalTitle) els.aiExternalModalTitle.textContent = tr('ai_desc_external_modal_title');
  if (els.aiExternalModalText) els.aiExternalModalText.textContent = tr('ai_desc_external_modal_text');
  const aiExternalTokenLabel = document.getElementById('aiExternalTokenLabel');
  if (aiExternalTokenLabel) aiExternalTokenLabel.textContent = tr('ai_desc_external_token_label');
  if (els.aiExternalCopyTokenBtn) els.aiExternalCopyTokenBtn.textContent = (resolveUiLanguage(state.uiLanguage || 'da') === 'en') ? 'Copy link' : 'Kopiér link';
  if (els.aiExternalLinksBtn) els.aiExternalLinksBtn.textContent = tr('ai_desc_external_links');
  if (els.aiExternalRotateTokenBtn) els.aiExternalRotateTokenBtn.textContent = tr('ai_desc_external_rotate');
  if (els.aiExternalModalSave) els.aiExternalModalSave.textContent = tr('ai_desc_external_save');
  if (els.aiExternalModalCancel) els.aiExternalModalCancel.textContent = tr('scan_modal_cancel');
  if (els.aiExternalModalClose) els.aiExternalModalClose.textContent = tr('scan_modal_close');
  if (els.aiExternalLinksModalTitle) els.aiExternalLinksModalTitle.textContent = tr('ai_desc_external_links_title');
  if (els.aiExternalLinksModalText) els.aiExternalLinksModalText.textContent = tr('ai_desc_external_links_text');
  if (els.aiExternalLinksModalClose) els.aiExternalLinksModalClose.textContent = tr('scan_modal_close');
  if (els.aiExternalLinksModalDone) els.aiExternalLinksModalDone.textContent = (resolveUiLanguage(state.uiLanguage || 'da') === 'en') ? 'Done' : 'Færdig';
  if (els.aiDescribeForceStopBtn) els.aiDescribeForceStopBtn.textContent = tr('btn_force_stop_qwen');
  if (els.aiDescribeModelSelect) {
    const lightOpt = els.aiDescribeModelSelect.querySelector('option[value="light"]');
    const qwenOpt = els.aiDescribeModelSelect.querySelector('option[value="qwen"]');
    if (lightOpt) lightOpt.textContent = tr('ai_desc_model_light');
    if (qwenOpt) qwenOpt.textContent = tr('ai_desc_model_qwen');
  }
  updateAiDescribeModelSelect();
  if (els.aiFacesTitle) els.aiFacesTitle.textContent = tr('ai_faces_title');
  if (els.aiFacesDesc) els.aiFacesDesc.textContent = tr('ai_faces_desc');
  if (els.facesVideoToggleText) els.facesVideoToggleText.textContent = tr('faces_video_toggle');
  document.getElementById('facesVideoIntervalLabel')?.replaceChildren(tr('faces_video_interval'));
  els.facesVideoIntervalSave?.replaceChildren(tr('faces_video_interval_save'));
  if (els.uploadWorkflowTitle) els.uploadWorkflowTitle.textContent = tr('upload_workflow_title');
  if (els.uploadWorkflowDesc) els.uploadWorkflowDesc.textContent = tr('upload_workflow_desc');
  if (els.uploadWorkflowGentleTitle) els.uploadWorkflowGentleTitle.textContent = tr('upload_workflow_gentle_title');
  if (els.uploadWorkflowGentleDesc) els.uploadWorkflowGentleDesc.textContent = tr('upload_workflow_gentle_desc');
  if (els.uploadWorkflowAggressiveTitle) els.uploadWorkflowAggressiveTitle.textContent = tr('upload_workflow_aggressive_title');
  if (els.uploadWorkflowAggressiveDesc) els.uploadWorkflowAggressiveDesc.textContent = tr('upload_workflow_aggressive_desc');
  if (els.uploadWorkflowSaveBtn && !els.uploadWorkflowSaveBtn.classList.contains('loading')) {
    els.uploadWorkflowSaveBtn.textContent = tr('upload_workflow_save');
  }
  if (els.uploadWorkflowExtraInfo) {
    const runtimeText = state.uploadWorkflowThumbnailsUseGpu ? tr('status_runtime_gpu') : tr('status_runtime_cpu');
    els.uploadWorkflowExtraInfo.textContent = tr('upload_workflow_extra_info')
      .replace('{thumb_runtime}', runtimeText)
      .replace('{batch_size}', String(state.uploadWorkflowBatchSize || 10));
  }
  if (els.fileTypesTitle) els.fileTypesTitle.textContent = tr('file_types_title');
  if (els.fileTypesDesc) els.fileTypesDesc.textContent = tr('file_types_desc');
  if (els.fileTypeInput) els.fileTypeInput.placeholder = '.png';
  if (els.fileTypeAddBtn) els.fileTypeAddBtn.textContent = tr('file_types_add');
  if (els.fileTypeResetBtn) els.fileTypeResetBtn.textContent = tr('file_types_reset');
  if (els.fileTypeSaveBtn && !els.fileTypeSaveBtn.classList.contains('loading')) els.fileTypeSaveBtn.textContent = tr('file_types_save');
  if (els.fileTypeBlockedTitle) els.fileTypeBlockedTitle.textContent = tr('file_types_blocked_title');
  if (els.fileTypeBlockedDesc) els.fileTypeBlockedDesc.textContent = tr('file_types_blocked_desc');
  if (state.uploadFileTypes) renderUploadFileTypeSettings();
  updateRuntimeIndicator(els.aiEmbedRuntime, state.aiRuntime);
  updateRuntimeIndicator(els.aiDescribeRuntime, state.aiDescribeRuntime);
  updateRuntimeIndicator(els.aiFacesRuntime, state.facesRuntime);
  if (els.dnsPanelTitle) els.dnsPanelTitle.textContent = tr('dns_title');
  if (els.dnsPanelDesc) els.dnsPanelDesc.textContent = tr('dns_desc');
  if (els.dnsDuckdnsBaseUrlLabel) els.dnsDuckdnsBaseUrlLabel.textContent = tr('dns_duckdns_base_url');
  if (els.dnsDuckdnsBaseUrlInput) els.dnsDuckdnsBaseUrlInput.placeholder = tr('dns_duckdns_placeholder');
  if (els.dnsSaveBtn) els.dnsSaveBtn.textContent = tr('dns_save');
  if (els.sharedLinksTitle) els.sharedLinksTitle.textContent = tr('dns_shares_title');
  if (els.sharedLinksDesc) els.sharedLinksDesc.textContent = tr('dns_shares_desc');
  if (els.sharedLinksList && Array.isArray(state.sharedLinks) && state.sharedLinks.length) renderDnsSharesList();
  if (els.sharedEditModalTitle) els.sharedEditModalTitle.textContent = tr('dns_shares_edit_title');
  if (els.sharedEditModalClose) els.sharedEditModalClose.textContent = tr('scan_modal_close');
  if (els.sharedEditModalCancel) els.sharedEditModalCancel.textContent = tr('scan_modal_cancel');
  if (els.sharedEditModalSave && !els.sharedEditModalSave.classList.contains('loading')) {
    els.sharedEditModalSave.textContent = tr('dns_shares_edit_save');
  }
  if (els.sharedEditNameLabel) els.sharedEditNameLabel.textContent = tr('dns_shares_edit_name_label');
  if (els.sharedEditNameInput) els.sharedEditNameInput.placeholder = tr('mapper_share_name_placeholder');
  if (els.sharedEditFoldersLabel) els.sharedEditFoldersLabel.textContent = tr('dns_shares_edit_folders_label');
  if (els.sharedEditExpireValueLabel) els.sharedEditExpireValueLabel.textContent = tr('dns_shares_edit_expire_value');
  if (els.sharedEditExpireUnitLabel) els.sharedEditExpireUnitLabel.textContent = tr('dns_shares_edit_expire_unit');
  if (els.sharedEditNeverToggleText) els.sharedEditNeverToggleText.textContent = tr('dns_shares_edit_never');
  if (els.sharedEditPermissionLabel) els.sharedEditPermissionLabel.textContent = tr('dns_shares_edit_permission');
  if (els.sharedEditDuckdnsToggleText) els.sharedEditDuckdnsToggleText.textContent = tr('mapper_share_duckdns_toggle');
  if (els.sharedEditPasswordToggleText) els.sharedEditPasswordToggleText.textContent = tr('dns_shares_edit_password_toggle');
  if (els.sharedEditPasswordLabel) els.sharedEditPasswordLabel.textContent = tr('dns_shares_edit_password_label');
  if (els.sharedEditPasswordInput) els.sharedEditPasswordInput.placeholder = tr('dns_shares_edit_password_placeholder');
  if (els.sharedEditShowOthersToggleText) els.sharedEditShowOthersToggleText.textContent = tr('share_show_others');
  if (els.sharedEditShowOthersHint) els.sharedEditShowOthersHint.textContent = tr('share_show_others_hint');
  if (els.sharedEditRequireNameToggleText) els.sharedEditRequireNameToggleText.textContent = tr('dns_shares_edit_require_name');
  if (els.sharedEditExpireUnit) {
    const dayOpt = els.sharedEditExpireUnit.querySelector('option[value="days"]');
    const hourOpt = els.sharedEditExpireUnit.querySelector('option[value="hours"]');
    if (dayOpt) dayOpt.textContent = tr('mapper_share_expire_days');
    if (hourOpt) hourOpt.textContent = tr('mapper_share_expire_hours');
  }
  if (els.sharedEditPermission) {
    const viewOpt = els.sharedEditPermission.querySelector('option[value="view"]');
    const downloadOpt = els.sharedEditPermission.querySelector('option[value="download"]');
    const uploadOpt = els.sharedEditPermission.querySelector('option[value="upload"]');
    const manageOpt = els.sharedEditPermission.querySelector('option[value="manage"]');
    if (viewOpt) viewOpt.textContent = tr('mapper_share_perm_view');
    if (downloadOpt) downloadOpt.textContent = tr('mapper_share_perm_download');
    if (uploadOpt) uploadOpt.textContent = tr('mapper_share_perm_upload');
    if (manageOpt) manageOpt.textContent = tr('mapper_share_perm_manage');
  }

  if (els.scanBtn) els.scanBtn.textContent = tr('btn_scan_library');
  if (els.rescanBtn) els.rescanBtn.textContent = tr('btn_rescan_metadata');
  if (els.rethumbBtn) els.rethumbBtn.textContent = tr('btn_rebuild_thumbs');
  if (els.fixThumbsBtn) els.fixThumbsBtn.textContent = tr('btn_fix_missing_thumbs');
  if (els.stopAllProcessesBtn) els.stopAllProcessesBtn.textContent = tr('btn_stop_all_processes');
  if (els.clearIndexBtn) els.clearIndexBtn.textContent = tr('btn_reset_index');
  if (els.factoryResetBtn) els.factoryResetBtn.textContent = tr('btn_factory_reset');
  updateAiToggleButton();
  updateAiDescribeToggleButton();
  updateFacesToggleButton();

  const logsLabel = document.querySelector('#logsPanel strong');
  if (logsLabel) logsLabel.textContent = tr('logs_label');
  if (els.mainLogsClear) els.mainLogsClear.textContent = tr('btn_clear');
  renderLogList();

  if (els.mapperDownloadModalTitle) els.mapperDownloadModalTitle.textContent = tr('download_modal_title');
  if (els.mapperDownloadModalClose) {
    els.mapperDownloadModalClose.title = tr('scan_modal_close');
    els.mapperDownloadModalClose.setAttribute('aria-label', tr('scan_modal_close'));
  }
  if (els.mapperDownloadQuestion) els.mapperDownloadQuestion.textContent = tr('download_modal_question');
  if (els.mapperDownloadDateLegend) els.mapperDownloadDateLegend.textContent = tr('download_date_legend');
  if (els.downloadDateOriginalTitle) els.downloadDateOriginalTitle.textContent = tr('download_date_original_title');
  if (els.downloadDateOriginalHelp) els.downloadDateOriginalHelp.textContent = tr('download_date_original_help');
  if (els.downloadDateTodayTitle) els.downloadDateTodayTitle.textContent = tr('download_date_today_title');
  if (els.downloadDateTodayHelp) els.downloadDateTodayHelp.textContent = tr('download_date_today_help');
  if (els.downloadConvertedBtn) els.downloadConvertedBtn.textContent = tr('mapper_download_converted');
  if (els.downloadOriginalBtn) els.downloadOriginalBtn.textContent = tr('mapper_download_original');

  if (els.mapperThumbnailPickerTitle) els.mapperThumbnailPickerTitle.textContent = tr('mapper_thumb_picker_title');
  if (els.mapperThumbnailPickerHint) els.mapperThumbnailPickerHint.textContent = tr('mapper_thumb_picker_hint');
  if (els.mapperThumbnailPickerClose) els.mapperThumbnailPickerClose.setAttribute('aria-label', tr('scan_modal_close'));
  if (els.mapperThumbnailPickerCancel) els.mapperThumbnailPickerCancel.textContent = tr('scan_modal_cancel');
  if (els.mapperThumbnailPickerSave) els.mapperThumbnailPickerSave.textContent = tr('mapper_thumb_picker_save');
  if (els.mapperDownloadMobileShareBtn) els.mapperDownloadMobileShareBtn.textContent = tr('download_mobile_share');
  if (els.mapperDownloadMobileFallbackBtn) els.mapperDownloadMobileFallbackBtn.textContent = tr('download_mobile_fallback');
  updateMapperDownloadHint();

  const profileModalTitle = document.querySelector('#profileModal h3');
  if (profileModalTitle) profileModalTitle.textContent = tr('profile_title');
  if (els.profileModalClose) els.profileModalClose.textContent = tr('profile_close');
  const twofaModalTitle = document.getElementById('twofaModalTitle');
  if (twofaModalTitle) twofaModalTitle.textContent = tr('tab_twofa');
  if (els.twofaModalClose) els.twofaModalClose.textContent = tr('profile_close');

  const scanModalTitle = document.getElementById('scanModalTitle');
  const scanModalText = document.getElementById('scanModalText');
  if (scanModalTitle) scanModalTitle.textContent = tr('scan_modal_title');
  if (scanModalText) scanModalText.textContent = tr('scan_modal_text');
  if (els.scanModalClose) els.scanModalClose.textContent = tr('scan_modal_close');
  if (els.scanModalCancel) els.scanModalCancel.textContent = tr('scan_modal_cancel');
  if (els.scanModalStart) els.scanModalStart.textContent = tr('scan_modal_start');
  applyMapperFolderModalTexts();
  if (els.mapperShareModalTitle) els.mapperShareModalTitle.textContent = tr('mapper_share_title');
  if (els.mapperShareModalClose) els.mapperShareModalClose.textContent = tr('scan_modal_close');
  if (els.mapperShareModalCancel) els.mapperShareModalCancel.textContent = tr('scan_modal_cancel');
  if (els.mapperShareModalConfirm) els.mapperShareModalConfirm.textContent = tr('mapper_share_generate');
  if (els.mapperShareNameLabel) els.mapperShareNameLabel.textContent = tr('mapper_share_name_label');
  if (els.mapperShareNameInput) els.mapperShareNameInput.placeholder = tr('mapper_share_name_placeholder');
  if (els.mapperShareFolderLabel) els.mapperShareFolderLabel.textContent = tr('mapper_share_folder_label');
  if (els.mapperShareExpireLabel) els.mapperShareExpireLabel.textContent = tr('mapper_share_expire_label');
  if (els.mapperShareExpireUnitLabel) els.mapperShareExpireUnitLabel.textContent = tr('mapper_share_expire_unit_label');
  if (els.mapperSharePermissionLabel) els.mapperSharePermissionLabel.textContent = tr('mapper_share_permission_label');
  if (els.mapperShareDuckdnsToggleText) els.mapperShareDuckdnsToggleText.textContent = tr('mapper_share_duckdns_toggle');
  if (els.mapperSharePasswordToggleText) els.mapperSharePasswordToggleText.textContent = tr('mapper_share_password_toggle');
  if (els.mapperShareShowOthersToggleText) els.mapperShareShowOthersToggleText.textContent = tr('share_show_others');
  if (els.mapperShareShowOthersHint) els.mapperShareShowOthersHint.textContent = tr('share_show_others_hint');
  if (els.mapperShareRequireNameToggleText) els.mapperShareRequireNameToggleText.textContent = tr('mapper_share_require_name_toggle');
  if (els.mapperSharePasswordLabel) els.mapperSharePasswordLabel.textContent = tr('mapper_share_password_label');
  if (els.mapperSharePasswordInput) els.mapperSharePasswordInput.placeholder = tr('mapper_share_password_placeholder');
  if (els.mapperShareResultLabel) els.mapperShareResultLabel.textContent = tr('mapper_share_result_label');
  if (els.mapperShareCopyBtn) els.mapperShareCopyBtn.textContent = tr('mapper_share_copy');
  if (els.mapperShareExpireUnit) {
    const dayOpt = els.mapperShareExpireUnit.querySelector('option[value="days"]');
    const hourOpt = els.mapperShareExpireUnit.querySelector('option[value="hours"]');
    if (dayOpt) dayOpt.textContent = tr('mapper_share_expire_days');
    if (hourOpt) hourOpt.textContent = tr('mapper_share_expire_hours');
  }
  if (els.mapperSharePermission) {
    const viewOpt = els.mapperSharePermission.querySelector('option[value="view"]');
    const downloadOpt = els.mapperSharePermission.querySelector('option[value="download"]');
    const uploadOpt = els.mapperSharePermission.querySelector('option[value="upload"]');
    const manageOpt = els.mapperSharePermission.querySelector('option[value="manage"]');
    if (viewOpt) viewOpt.textContent = tr('mapper_share_perm_view');
    if (downloadOpt) downloadOpt.textContent = tr('mapper_share_perm_download');
    if (uploadOpt) uploadOpt.textContent = tr('mapper_share_perm_upload');
    if (manageOpt) manageOpt.textContent = tr('mapper_share_perm_manage');
  }
  if (els.aiScopeModalText) els.aiScopeModalText.textContent = tr('ai_scope_text');
  if (els.aiScopeModalCancel) els.aiScopeModalCancel.textContent = tr('ai_scope_cancel');
  if (els.aiScopeModalClose) els.aiScopeModalClose.textContent = tr('scan_modal_close');
  if (els.aiScopeModalNew) els.aiScopeModalNew.textContent = tr('ai_scope_new');
  if (els.aiScopeModalAll) els.aiScopeModalAll.textContent = tr('ai_scope_all');
  if (els.aiScopeModalTitle) {
    const feature = state.aiScopePendingFeature;
    if (feature === 'faces') els.aiScopeModalTitle.textContent = tr('ai_scope_title_faces');
    else if (feature === 'describe_model') els.aiScopeModalTitle.textContent = tr('ai_scope_title_desc_model');
    else if (feature === 'describe') els.aiScopeModalTitle.textContent = tr('ai_scope_title_desc');
    else els.aiScopeModalTitle.textContent = tr('ai_scope_title_ai');
  }
  updateConversionScopeModalText();

  const labels = navLabels();
  const [title, subtitle] = labels[state.view] || ['FjordLens', ''];
  if (els.viewTitle) els.viewTitle.textContent = title;
  if (els.viewSubtitle) els.viewSubtitle.textContent = subtitle;
}

function activateSettingsTab(tab) {
  const safeTab = _normalizeSettingsTab(tab);
  if (!safeTab) return;
  const btn = document.querySelector(`#settingsPanel .tab-btn[data-tab="${safeTab}"]`);
  if (btn) btn.click();
}

function openProfileModal() {
  if (!els.profileModal) return;
  els.profileModal.classList.remove('hidden');
}

function closeProfileModal() {
  if (!els.profileModal) return;
  els.profileModal.classList.add('hidden');
}

function openTwofaModal() {
  if (!els.twofaModal) return;
  els.twofaModal.classList.remove('hidden');
}

function closeTwofaModal() {
  if (!els.twofaModal) return;
  els.twofaModal.classList.add('hidden');
}

function openMapperCreateModal() {
  if (!els.mapperCreateModal) return;
  state.mapperFolderModalMode = 'create';
  state.mapperRenameTargetPath = '';
  if (els.mapperCreateModalInput) els.mapperCreateModalInput.value = '';
  applyMapperFolderModalTexts();
  els.mapperCreateModal.classList.remove('hidden');
  if (els.mapperCreateModalInput) {
    requestAnimationFrame(() => {
      try {
        els.mapperCreateModalInput.focus();
        const len = String(els.mapperCreateModalInput.value || '').length;
        els.mapperCreateModalInput.setSelectionRange(len, len);
      } catch {}
    });
  }
}

function openMapperRenameModal(folderPath) {
  const target = _normalizeMapperPath(folderPath || '');
  if (!target) {
    showStatus(tr('mapper_rename_root_block'), 'err');
    return;
  }
  state.mapperFolderModalMode = 'rename';
  state.mapperRenameTargetPath = target;
  const currentName = target.includes('/') ? target.split('/').pop() : target;
  if (els.mapperCreateModalInput) {
    els.mapperCreateModalInput.value = String(currentName || '');
  }
  applyMapperFolderModalTexts();
  if (!els.mapperCreateModal) return;
  els.mapperCreateModal.classList.remove('hidden');
  if (els.mapperCreateModalInput) {
    requestAnimationFrame(() => {
      try {
        els.mapperCreateModalInput.focus();
        const len = String(els.mapperCreateModalInput.value || '').length;
        els.mapperCreateModalInput.setSelectionRange(0, len);
      } catch {}
    });
  }
}

function applyMapperFolderModalTexts() {
  const isRename = String(state.mapperFolderModalMode || 'create') === 'rename';
  if (els.mapperCreateModalTitle) {
    els.mapperCreateModalTitle.textContent = isRename ? tr('mapper_rename_modal_title') : tr('mapper_create_modal_title');
  }
  if (els.mapperCreateModalClose) els.mapperCreateModalClose.textContent = tr('scan_modal_close');
  if (els.mapperCreateModalCancel) els.mapperCreateModalCancel.textContent = tr('scan_modal_cancel');
  if (els.mapperCreateModalConfirm) {
    els.mapperCreateModalConfirm.disabled = false;
    els.mapperCreateModalConfirm.classList.remove('loading');
    els.mapperCreateModalConfirm.textContent = isRename ? tr('mapper_rename_action') : tr('upload_create_folder');
  }
  if (els.mapperCreateModalInput) {
    els.mapperCreateModalInput.placeholder = isRename ? tr('mapper_rename_placeholder') : tr('upload_new_folder_placeholder');
  }
}

function closeMapperCreateModal(clearInput = true) {
  if (!els.mapperCreateModal) return;
  els.mapperCreateModal.classList.add('hidden');
  if (clearInput && els.mapperCreateModalInput) {
    els.mapperCreateModalInput.value = '';
  }
  state.mapperFolderModalMode = 'create';
  state.mapperRenameTargetPath = '';
}

async function submitMapperFolderModal() {
  if (String(state.mapperFolderModalMode || 'create') === 'rename') {
    await renameMapperFolder();
    return;
  }
  await createMapperFolder();
}

function _getSelectedMapperFolders() {
  return Array.from(state.mapperSelectedFolders || [])
    .map((v) => String(v || '').trim())
    .filter((v) => !!v);
}

function _defaultMapperShareName(folders) {
  const list = Array.isArray(folders) ? folders.filter(Boolean) : [];
  if (!list.length) return '';
  if (list.length === 1) return `uploads/${list[0]}`;
  return `${list.length} mapper`;
}

function _selectedMapperFoldersText(folders) {
  const list = Array.isArray(folders) ? folders.filter(Boolean) : [];
  if (!list.length) return '';
  const labels = list.map((f) => `uploads/${f}`);
  if (labels.length <= 3) return labels.join(', ');
  return `${labels.slice(0, 3).join(', ')} (+${labels.length - 3})`;
}

function _syncMapperSharePasswordVisibility() {
  const enabled = !!(els.mapperSharePasswordToggle && els.mapperSharePasswordToggle.checked);
  if (els.mapperSharePasswordWrap) els.mapperSharePasswordWrap.classList.toggle('hidden', !enabled);
  if (!enabled && els.mapperSharePasswordInput) els.mapperSharePasswordInput.value = '';
}

async function refreshShareDuckdnsConfig() {
  try {
    const res = await fetch('/api/settings/dns/effective');
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !data.ok) {
      state.shareDuckdnsConfigured = false;
      state.shareDuckdnsEffectiveBaseUrl = '';
      return;
    }
    state.shareDuckdnsConfigured = !!data.duckdns_configured;
    state.shareDuckdnsEffectiveBaseUrl = String(data.effective_duckdns_base_url || '');
  } catch {
    state.shareDuckdnsConfigured = false;
    state.shareDuckdnsEffectiveBaseUrl = '';
  }
}

function applyMapperShareDuckdnsToggleState(options = {}) {
  if (!els.mapperShareDuckdnsToggle) return;
  const preserveUserChoice = !!(options && options.preserveUserChoice);
  const enabled = !!state.shareDuckdnsConfigured;
  const wasDisabled = !!els.mapperShareDuckdnsToggle.disabled;
  if (!enabled) {
    els.mapperShareDuckdnsToggle.checked = false;
  } else if (!preserveUserChoice || wasDisabled) {
    els.mapperShareDuckdnsToggle.checked = true;
  }
  els.mapperShareDuckdnsToggle.disabled = !enabled;
  els.mapperShareDuckdnsToggle.title = enabled ? '' : tr('mapper_share_duckdns_not_configured');
}

async function openMapperShareModal() {
  if (!els.mapperShareModal) return;
  const folders = _getSelectedMapperFolders();
  if (!folders.length) {
    showStatus(tr('mapper_share_select_one'), 'err');
    return;
  }
  try { applyUiLanguage(); } catch (err) { try { console.error(err); } catch {} }
  if (els.mapperShareNameInput) els.mapperShareNameInput.value = _defaultMapperShareName(folders);
  if (els.mapperShareFolderInput) els.mapperShareFolderInput.value = _selectedMapperFoldersText(folders);
  if (els.mapperShareExpireValue) els.mapperShareExpireValue.value = '7';
  if (els.mapperShareExpireUnit) els.mapperShareExpireUnit.value = 'days';
  if (els.mapperSharePermission) els.mapperSharePermission.value = 'view';
  applyMapperShareDuckdnsToggleState({ preserveUserChoice: false });
  if (els.mapperSharePasswordToggle) els.mapperSharePasswordToggle.checked = false;
  if (els.mapperShareShowOthersToggle) els.mapperShareShowOthersToggle.checked = true;
  if (els.mapperShareRequireNameToggle) els.mapperShareRequireNameToggle.checked = false;
  _syncMapperSharePasswordVisibility();
  if (els.mapperShareResultWrap) els.mapperShareResultWrap.classList.add('hidden');
  if (els.mapperShareResultInput) els.mapperShareResultInput.value = '';
  const qrWrap = document.getElementById('mapperShareQrWrap');
  const qrImg = document.getElementById('mapperShareQrImg');
  if (qrWrap) qrWrap.classList.add('hidden');
  if (qrImg) qrImg.removeAttribute('src');
  const errEl = document.getElementById('mapperShareError');
  if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
  if (els.mapperShareModalConfirm) {
    els.mapperShareModalConfirm.disabled = false;
    els.mapperShareModalConfirm.classList.remove('loading');
    els.mapperShareModalConfirm.textContent = tr('mapper_share_generate');
  }
  els.mapperShareModal.classList.remove('hidden');

  const refreshId = (state.mapperShareDuckdnsRefreshId = Number(state.mapperShareDuckdnsRefreshId || 0) + 1);
  refreshShareDuckdnsConfig()
    .then(() => {
      if (state.mapperShareDuckdnsRefreshId !== refreshId) return;
      if (!els.mapperShareModal || els.mapperShareModal.classList.contains('hidden')) return;
      applyMapperShareDuckdnsToggleState({ preserveUserChoice: true });
    })
    .catch(() => {});
}

function closeMapperShareModal(clearOutput = true) {
  if (!els.mapperShareModal) return;
  els.mapperShareModal.classList.add('hidden');
  if (clearOutput) {
    if (els.mapperShareResultWrap) els.mapperShareResultWrap.classList.add('hidden');
    if (els.mapperShareResultInput) els.mapperShareResultInput.value = '';
  }
}

async function createMapperShareLink() {
  const folders = _getSelectedMapperFolders();
  if (!folders.length) {
    showStatus(tr('mapper_share_select_one'), 'err');
    return;
  }
  const confirmBtn = els.mapperShareModalConfirm;
  const original = confirmBtn ? confirmBtn.textContent : tr('mapper_share_generate');
  const useDuckdns = !!(els.mapperShareDuckdnsToggle && els.mapperShareDuckdnsToggle.checked);
  const passwordEnabled = !!(els.mapperSharePasswordToggle && els.mapperSharePasswordToggle.checked);
  const requireVisitorName = !!(els.mapperShareRequireNameToggle && els.mapperShareRequireNameToggle.checked);
  const password = String((els.mapperSharePasswordInput && els.mapperSharePasswordInput.value) || '');
  if (passwordEnabled && password.length < 4) {
    showStatus(tr('mapper_share_password_placeholder'), 'err');
    const errEl = document.getElementById('mapperShareError');
    if (errEl) { errEl.textContent = tr('mapper_share_password_placeholder'); errEl.classList.remove('hidden'); }
    return;
  }
  try {
    if (confirmBtn) {
      confirmBtn.disabled = true;
      confirmBtn.classList.add('loading');
      confirmBtn.textContent = tr('mapper_share_generating');
    }
    const expiresRaw = String((els.mapperShareExpireValue && els.mapperShareExpireValue.value) || '').trim();
    let expiresValue = 0;
    if (expiresRaw) {
      const parsedExpires = Number(expiresRaw);
      if (!Number.isFinite(parsedExpires) || parsedExpires < 0) {
        const message = tr('dns_shares_edit_invalid_expiry');
        showStatus(message, 'err');
        const errEl = document.getElementById('mapperShareError');
        if (errEl) { errEl.textContent = message; errEl.classList.remove('hidden'); }
        return;
      }
      expiresValue = Math.floor(parsedExpires);
    }
    const expiresUnit = String((els.mapperShareExpireUnit && els.mapperShareExpireUnit.value) || 'days');
    const permission = String((els.mapperSharePermission && els.mapperSharePermission.value) || 'view');
    const shareNameRaw = String((els.mapperShareNameInput && els.mapperShareNameInput.value) || '').trim();
    const shareName = shareNameRaw || _defaultMapperShareName(folders);
    const res = await fetch('/api/shares', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        folder_paths: folders,
        share_name: shareName,
        permission,
        expires_value: expiresValue,
        expires_unit: expiresUnit,
        use_duckdns: useDuckdns,
        show_others_uploads: !!els.mapperShareShowOthersToggle?.checked,
        require_visitor_name: requireVisitorName,
        password_enabled: passwordEnabled,
        password,
      }),
    });
    const data = await res.json().catch(async () => {
      try { return { ok:false, error: await res.text() }; } catch { return { ok:false, error:'' }; }
    });
    if (!res.ok || !data || !data.ok) {
      const message = (data && data.error) || tr('mapper_share_create_failed');
      console.error('Share create failed:', { status: res.status, message, response: data });
      showStatus(message, 'err');
      const errEl = document.getElementById('mapperShareError');
      if (errEl) { errEl.textContent = message; errEl.classList.remove('hidden'); }
      return;
    }
    const link = String(data.link || '');
    if (els.mapperShareResultInput) els.mapperShareResultInput.value = link;
    if (els.mapperShareResultWrap) els.mapperShareResultWrap.classList.remove('hidden');
    // Show QR for the generated link
    try {
      const qrImg = document.getElementById('mapperShareQrImg');
      const qrWrap = document.getElementById('mapperShareQrWrap');
      if (qrImg) qrImg.src = `/api/qr?text=${encodeURIComponent(link)}&box=6&border=2`;
      if (qrWrap) qrWrap.classList.remove('hidden');
    } catch {}
    showStatus(tr('mapper_share_created'), 'ok');
  } catch {
    showStatus(tr('mapper_share_create_failed'), 'err');
    const errEl = document.getElementById('mapperShareError');
    if (errEl) { errEl.textContent = tr('mapper_share_create_failed'); errEl.classList.remove('hidden'); }
  } finally {
    if (confirmBtn) {
      confirmBtn.classList.remove('loading');
      confirmBtn.disabled = false;
      confirmBtn.textContent = original || tr('mapper_share_generate');
    }
  }
}

async function copyMapperShareLink() {
  const link = String((els.mapperShareResultInput && els.mapperShareResultInput.value) || '').trim();
  if (!link) return;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(link);
    } else {
      if (els.mapperShareResultInput) {
        els.mapperShareResultInput.focus();
        els.mapperShareResultInput.select();
      }
      document.execCommand('copy');
    }
    showStatus(tr('mapper_share_copy_ok'), 'ok');
  } catch {
    showStatus(tr('mapper_share_copy_fail'), 'err');
  }
}

// Download QR image helper
const mapperShareQrDownload = document.getElementById('mapperShareQrDownload');
if (mapperShareQrDownload) {
  mapperShareQrDownload.addEventListener('click', async () => {
    const img = document.getElementById('mapperShareQrImg');
    if (!(img && img.src)) return;
    try {
      const res = await fetch(img.src, { cache: 'no-store' });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'share-qr.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {}
  });
}

function openScanModal() {
  if (!SCAN_FEATURES_ENABLED) return;
  if (!els.scanModal) return;
  els.scanModal.classList.remove('hidden');
}

function closeScanModal() {
  if (!els.scanModal) return;
  els.scanModal.classList.add('hidden');
}

function openAiScopeModal(feature) {
  if (feature === 'faces') state.aiScopePendingFeature = 'faces';
  else if (feature === 'describe_model') state.aiScopePendingFeature = 'describe_model';
  else if (feature === 'describe') state.aiScopePendingFeature = 'describe';
  else state.aiScopePendingFeature = 'ai';
  if (els.aiScopeModalTitle) {
    if (state.aiScopePendingFeature === 'faces') els.aiScopeModalTitle.textContent = tr('ai_scope_title_faces');
    else if (state.aiScopePendingFeature === 'describe_model') els.aiScopeModalTitle.textContent = tr('ai_scope_title_desc_model');
    else if (state.aiScopePendingFeature === 'describe') els.aiScopeModalTitle.textContent = tr('ai_scope_title_desc');
    else els.aiScopeModalTitle.textContent = tr('ai_scope_title_ai');
  }
  if (els.aiScopeModalText) els.aiScopeModalText.textContent = tr('ai_scope_text');
  if (els.aiScopeModalNew) els.aiScopeModalNew.textContent = tr('ai_scope_new');
  if (els.aiScopeModalAll) els.aiScopeModalAll.textContent = tr('ai_scope_all');
  if (els.aiScopeModalCancel) els.aiScopeModalCancel.textContent = tr('ai_scope_cancel');
  if (els.aiScopeModalClose) els.aiScopeModalClose.textContent = tr('scan_modal_close');
  if (els.aiScopeModal) els.aiScopeModal.classList.remove('hidden');
}

function closeAiScopeModal() {
  if (els.aiScopeModal) els.aiScopeModal.classList.add('hidden');
  state.aiScopePendingFeature = null;
  state.aiDescribePendingModel = null;
  updateAiToggleButton();
  updateAiDescribeToggleButton();
  updateAiDescribeModelSelect();
  updateFacesToggleButton();
}

function openMapperHeaderMenu() {
  if (!els.mapperHeaderMenu) return;
  const menu = els.mapperHeaderMenu;
  menu.classList.add('open');
  // On mobile, place the menu within the viewport using fixed positioning
  try {
    const btn = els.mapperEditBtn;
    if (btn && typeof btn.getBoundingClientRect === 'function') {
      const r = btn.getBoundingClientRect();
      const vw = Math.max(window.innerWidth || 0, document.documentElement.clientWidth || 0);
      const width = 220; // menu css width
      const pad = 8;
      let left = r.right - width; // prefer right-aligned to button
      left = Math.max(pad, Math.min(left, vw - width - pad));
      const top = Math.max(pad, r.bottom + 8);
      menu.style.position = 'fixed';
      menu.style.left = `${left}px`;
      menu.style.right = 'auto';
      menu.style.top = `${top}px`;
      menu.style.maxWidth = `${width}px`;
    }
  } catch {}
}

function closeMapperHeaderMenu() {
  if (!els.mapperHeaderMenu) return;
  const menu = els.mapperHeaderMenu;
  menu.classList.remove('open');
  // Reset any inline positioning to fall back to CSS on desktop
  try {
    menu.style.position = '';
    menu.style.left = '';
    menu.style.right = '';
    menu.style.top = '';
    menu.style.maxWidth = '';
  } catch {}
}

function toggleMapperHeaderMenu() {
  if (!els.mapperHeaderMenu) return;
  if (els.mapperHeaderMenu.classList.contains('open')) closeMapperHeaderMenu();
  else openMapperHeaderMenu();
}

const MOBILE_SELECT_DOUBLE_TAP_MS = 300;

function isMobileSelectionGestureDevice() {
  try {
    const compact = !!(window.matchMedia && window.matchMedia('(max-width: 760px)').matches);
    const coarse = !!(window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches);
    const touch = Number(navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;
    return compact && (coarse || touch);
  } catch {
    return false;
  }
}

function bindMobileDoubleTapSelection(element, { onSingleTap, onDoubleTap, ignoreTarget, allowDoubleTap = true } = {}) {
  if (!element) return;
  let pendingSingleTapTimer = null;
  let touchStart = null;
  let touchMoved = false;
  const cancelPendingTap = () => {
    if (pendingSingleTapTimer) window.clearTimeout(pendingSingleTapTimer);
    pendingSingleTapTimer = null;
  };
  const trackTouchMovement = (event) => {
    const point = event.touches?.[0] || event.changedTouches?.[0];
    if (touchStart && point && (Math.hypot(point.clientX - touchStart.x, point.clientY - touchStart.y) > 10
        || window.scrollX !== touchStart.scrollX || window.scrollY !== touchStart.scrollY)) {
      touchMoved = true;
    }
    if (touchMoved) cancelPendingTap();
  };
  element.addEventListener('touchstart', (event) => {
    const point = event.touches?.[0];
    touchStart = point ? {x: point.clientX, y: point.clientY, scrollX: window.scrollX, scrollY: window.scrollY} : null;
    touchMoved = event.touches?.length !== 1;
    if (touchMoved) cancelPendingTap();
  }, {passive: true});
  element.addEventListener('touchmove', trackTouchMovement, {passive: true});
  element.addEventListener('touchend', trackTouchMovement, {passive: true});
  element.addEventListener('touchcancel', () => {
    touchMoved = true;
    cancelPendingTap();
  }, {passive: true});
  element.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse') touchMoved = false;
  }, {passive: true});
  try { element.style.touchAction = 'manipulation'; } catch {}
  element.addEventListener('click', (event) => {
    // Capture before selection-mode click handlers, including Safari's synthetic click.
    if (touchMoved && event.detail !== 0) {
      event.preventDefault();
      event.stopImmediatePropagation();
      cancelPendingTap();
      return;
    }
    if (!isMobileSelectionGestureDevice()) return;
    if (state && state.mapperEditMode) return;
    if (typeof ignoreTarget === 'function' && ignoreTarget(event.target)) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    // Media opens in this click, including the iOS activation needed by video.
    // Folder cards retain their double-tap selection gesture.
    if (!allowDoubleTap) {
      if (typeof onSingleTap === 'function') onSingleTap();
      return;
    }

    if (pendingSingleTapTimer) {
      window.clearTimeout(pendingSingleTapTimer);
      pendingSingleTapTimer = null;
      if (typeof onDoubleTap === 'function') onDoubleTap();
      return;
    }

    pendingSingleTapTimer = window.setTimeout(() => {
      pendingSingleTapTimer = null;
      if (state && state.mapperEditMode) return;
      if (typeof onSingleTap === 'function') onSingleTap();
    }, MOBILE_SELECT_DOUBLE_TAP_MS);
  }, true);
}

// --- Desktop right-click context menu for Mapper (background / folder / photo) ---
// Mouse/trackpad keeps the normal context menu. On phones, selection starts with
// a double tap instead of a long press.
function isDesktopContextMenuDevice() {
  try {
    return !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  } catch {
    return true;
  }
}

function closeMapperContextMenu() {
  const menu = els.mapperContextMenu;
  if (!menu) return;
  menu.classList.remove('open');
  menu.classList.add('hidden');
  menu.innerHTML = '';
}

// items: [{ label, action, danger, disabled }]
function openMapperContextMenu(x, y, items) {
  const menu = els.mapperContextMenu;
  if (!menu || !Array.isArray(items) || !items.length) return;
  menu.innerHTML = '';
  items.forEach((item) => {
    if (item.hidden) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mapper-context-menu-item' + (item.danger ? ' danger' : '');
    btn.textContent = item.label;
    if (item.disabled) {
      btn.disabled = true;
    } else {
      btn.addEventListener('click', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        closeMapperContextMenu();
        try { item.action && item.action(); } catch (err) { console.error(err); }
      });
    }
    menu.appendChild(btn);
  });
  menu.classList.remove('hidden');
  menu.style.left = '0px';
  menu.style.top = '0px';
  menu.classList.add('open');
  // Clamp within viewport after layout so the menu never spills off-screen
  requestAnimationFrame(() => {
    try {
      const vw = Math.max(window.innerWidth || 0, document.documentElement.clientWidth || 0);
      const vh = Math.max(window.innerHeight || 0, document.documentElement.clientHeight || 0);
      const rect = menu.getBoundingClientRect();
      const pad = 8;
      const left = Math.max(pad, Math.min(x, vw - rect.width - pad));
      const top = Math.max(pad, Math.min(y, vh - rect.height - pad));
      menu.style.left = `${left}px`;
      menu.style.top = `${top}px`;
    } catch {}
  });
}

function selectSingleMapperFolder(folderPath) {
  if (!state.mapperSelectedFolders) state.mapperSelectedFolders = new Set();
  if (!state.mapperSelectedPhotoIds) state.mapperSelectedPhotoIds = new Set();
  state.mapperSelectedPhotoIds.clear();
  state.mapperSelectedFolders = new Set([folderPath]);
}

function selectSingleMapperPhoto(photoId) {
  if (!state.mapperSelectedFolders) state.mapperSelectedFolders = new Set();
  if (!state.mapperSelectedPhotoIds) state.mapperSelectedPhotoIds = new Set();
  state.mapperSelectedFolders.clear();
  state.mapperSelectedPhotoIds = new Set([photoId]);
}

function mapperContextMenuItemsForBackground() {
  return [
    { label: tr('mapper_ctx_upload'), disabled: !mapperFolderAllows(state.mapperPath, 'upload'), action: () => openMapperUploadPicker() },
    { label: tr('mapper_ctx_create_folder'), disabled: !mapperFolderAllows(state.mapperPath, 'upload'), action: () => openMapperCreateModal() },
    { label: tr('mapper_ctx_select'), action: () => setMapperEditMode(true) },
  ];
}

function mediaPathPermission(path) {
  const user = state.currentUser;
  if (['admin', 'manager'].includes(user?.role)) return 'edit';
  const canonical = value => String(value || '').replace(/\\/g, '/').replace(/^\/+|\/+$/g, '').replace(/^uploads\/(originals|converted)\//, 'uploads/');
  const rel = canonical(path);
  const matches = folder => rel === folder || rel.startsWith(folder + '/');
  let best = null;
  for (const grant of user?.allowed_folders || []) {
    let folder = canonical(grant.folder_path);
    if (!folder || folder === 'uploads') continue;
    folder = canonical(folder.startsWith('uploads/') ? folder : 'uploads/' + folder);
    if (matches(folder) && (!best || folder.length > best.folder.length)) best = {folder, permission: grant.permission};
  }
  return best?.permission || ((user?.owned_folders || []).some(folder => matches(canonical(folder))) ? 'edit' : null);
}

function mapperFolderAllows(folder, required = 'edit') {
  const rel = 'uploads/' + String(folder || '').replace(/^uploads\//, '').replace(/^\/+|\/+$/g, '');
  const rank = {view: 1, upload: 2, edit: 3};
  return (rank[mediaPathPermission(rel)] || 0) >= rank[required];
}

function mapperFolderCanDelete(folder) {
  if (!mapperFolderAllows(folder)) return false;
  if (['admin', 'manager'].includes(state.currentUser?.role)) return true;
  const rel = 'uploads/' + String(folder || '').replace(/^uploads\//, '').replace(/^\/+|\/+$/g, '');
  // Explicit access grants protect their entry folder; edit applies to contents.
  if ((state.currentUser?.allowed_folders || []).some(grant => {
    const path = String(grant.folder_path || '').replace(/^uploads\//, '');
    const grantedRel = 'uploads/' + path;
    return grantedRel === rel || grantedRel.startsWith(rel + '/');
  })) return false;
  return (state.currentUser?.allowed_folders || []).every(grant =>
    !grant.folder_path.startsWith(rel + '/') || mediaPathPermission(grant.folder_path) === 'edit');
}

function mapperPhotoCanDelete(id) {
  if (['admin', 'manager'].includes(state.currentUser?.role)) return true;
  const photo = (state.items || []).find(item => Number(item.id) === Number(id));
  return !!photo && mediaPathPermission(photo.rel_path) === 'edit';
}

function mapperSelectionCanDelete() {
  const folders = Array.from(state.mapperSelectedFolders || []);
  const photos = Array.from(state.mapperSelectedPhotoIds || []);
  return folders.every(mapperFolderCanDelete) && photos.every(mapperPhotoCanDelete);
}

function mapperContextMenuItemsForFolder(folderPath) {
  return [
    ...(['admin', 'manager'].includes(state.currentUser?.role) ? [{label: 'Mappetilladelser …', action: () => openFolderPermissionsDialog(folderPath)}] : []),
    ...(['admin', 'manager'].includes(state.currentUser?.role) ? [{label: 'Privat mappe …', action: () => openMapperPrivacyDialog(folderPath)}] : []),
    { label: tr('mapper_download_folder'), action: () => openDownloadModal(folderPath) },
    { label: 'Flyt mappe', disabled: !mapperFolderAllows(folderPath), action: () => openMapperMoveDialog(folderPath) },
    { label: tr('mapper_ctx_rename'), disabled: !mapperFolderAllows(folderPath), action: () => openMapperRenameModal(folderPath) },
    { label: tr('mapper_ctx_select'), action: () => { setMapperEditMode(true); toggleMapperFolderSelection(folderPath); } },
    {
      label: tr('mapper_ctx_delete'),
      danger: true,
      hidden: !mapperFolderCanDelete(folderPath),
      action: () => { selectSingleMapperFolder(folderPath); deleteSelectedMapperFolders(); },
    },
    { label: tr('mapper_ctx_choose_thumbnails'), disabled: !mapperFolderAllows(folderPath), action: () => openMapperThumbnailPickerModal(folderPath) },
    {
      label: tr('mapper_ctx_upload'),
      disabled: !mapperFolderAllows(folderPath, 'upload'),
      action: () => { state.mapperUploadTargetOverride = folderPath; openMapperUploadPicker(); },
    },
  ];
}

async function openMapperPrivacyDialog(folder) {
  try {
    const response = await fetch('/api/folder-privacy?folder=' + encodeURIComponent(folder), {cache:'no-store'});
    const info = await response.json();
    if (!response.ok) throw new Error(info.error || 'Kunne ikke hente privatindstillingen.');
    const dialog = document.createElement('dialog');
    dialog.className = 'mapper-move-dialog';
    dialog.setAttribute('aria-labelledby', 'folderPrivacyTitle');
    dialog.innerHTML = `<h3 id="folderPrivacyTitle">Privat mappe</h3><p class="privacy-folder"></p>
      <p>Mappen og dens undermapper skjules fra tidslinje, minder, kameraer, kort og personer. Mappecoveret skjules, og miniaturebilleder sløres på serveren. Billeder og ansigtsdata bevares.</p>
      <p>Fjern privatmarkeringen for at vise indholdet normalt igen. Adgang til selve mappen ændres ikke.</p>
      <p class="privacy-inherited"></p><p class="move-error" role="alert"></p>
      <div class="actions"><button type="button" class="btn ghost privacy-cancel">Annuller</button><button type="button" class="btn primary privacy-save"></button></div>`;
    dialog.querySelector('.privacy-folder').textContent = folder;
    const save = dialog.querySelector('.privacy-save');
    save.textContent = info.private ? 'Fjern privatmarkering' : 'Gør mappen privat';
    if (info.inherited) {
      dialog.querySelector('.privacy-inherited').textContent = 'Privatmarkeringen kommer fra mappen “' + info.private_parent + '”. Fjern den dér først.';
      save.disabled = true;
    }
    const cancel = dialog.querySelector('.privacy-cancel');
    let busy = false;
    cancel.onclick = () => { if (!busy) dialog.close(); };
    dialog.addEventListener('cancel', event => { if (busy) event.preventDefault(); });
    dialog.addEventListener('close', () => dialog.remove());
    save.onclick = async () => {
      if (busy) return;
      busy = true;
      save.disabled = true;
      cancel.disabled = true;
      save.classList.add('loading');
      save.setAttribute('aria-busy', 'true');
      const label = save.textContent;
      save.textContent = info.private ? 'Fjerner privatmarkering…' : 'Gør mappen privat…';
      dialog.querySelector('.move-error').textContent = '';
      try {
        const result = await fetch('/api/folder-privacy', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({folder, private:!info.private})});
        const data = await result.json();
        if (!result.ok) throw new Error(data.error || 'Kunne ikke gemme privatindstillingen.');
        for (const key of Object.keys(sessionStorage)) {
          if (key.startsWith('fjordlens:people-list:')) sessionStorage.removeItem(key);
        }
        window.location.reload();
      } catch (error) {
        dialog.querySelector('.move-error').textContent = error.message;
        busy = false;
        save.disabled = false;
        cancel.disabled = false;
        save.classList.remove('loading');
        save.removeAttribute('aria-busy');
        save.textContent = label;
      }
    };
    document.body.append(dialog); dialog.showModal();
  } catch (error) {showStatus(error.message, 'err');}
}

async function openMapperMoveDialog(source, photoIds = null, copying = false) {
  const movingPhotos = Array.isArray(photoIds);
  source = _normalizeMapperPath(source || '');
  if (!movingPhotos && !source) {showStatus('Vælg én mappe, der skal flyttes.', 'err'); return;}
  if (movingPhotos && !photoIds.length) return;
  let allFolders;
  try {allFolders = await loadMapperTreeIndex(true);} catch (error) {showStatus(error.message, 'err'); return;}
  const currentParent = source.includes('/') ? source.slice(0, source.lastIndexOf('/')) : '';
  const dialog = document.createElement('dialog');
  dialog.className = 'mapper-move-dialog'; dialog.setAttribute('aria-labelledby','mapper-move-title');
  dialog.innerHTML = `<h3 id="mapper-move-title">${copying ? 'Kopiér valgte billeder' : movingPhotos ? 'Flyt valgte billeder' : 'Flyt mappe'}</h3><p class="move-source"></p>
    <p>${copying ? 'Vælg en mappe til kopierne. Original og konverteret fil kopieres sammen. Navnesammenfald omdøbes automatisk, og kopierne efterbehandles automatisk.' : movingPhotos ? 'Vælg en eksisterende mappe, eller vælg en placering og angiv et navn på en ny undermappe. Billeder med samme navn omdøbes automatisk.' : 'Hele mappen med alle filer og undermapper flyttes. Vælg en ny placering:'}</p>
    <input type="search" class="move-search" placeholder="Søg efter destinationsmappe" aria-label="Søg efter destinationsmappe">
    <div class="move-destinations"></div>${movingPhotos ? '<div class="move-create-folder"><label>Ny undermappe (valgfrit)<input class="move-new-name move-search" placeholder="Navn på ny mappe" maxlength="100" aria-describedby="move-create-hint"></label><button type="button" class="btn" data-create-folder disabled>Opret mappe</button><small id="move-create-hint">Vælg en placering ovenfor, og skriv et mappenavn.</small></div>' : ''}<p class="move-preview" role="status"></p><p class="move-error" role="alert"></p>
    <div class="move-actions"><button class="btn" data-cancel>Annuller</button><button class="btn primary" data-save disabled>${copying ? 'Kopiér hertil' : 'Flyt hertil'}</button></div>`;
  dialog.querySelector('.move-source').textContent = movingPhotos ? `${photoIds.length} valgte billeder` : 'Mappe: ' + source;
  let destination = null, busy = false;
  const list = dialog.querySelector('.move-destinations'), search = dialog.querySelector('input'), save = dialog.querySelector('[data-save]');
  const paths = ['', ...allFolders].filter((path, index, all) => all.indexOf(path) === index
    && (movingPhotos || path !== source && !path.startsWith(source + '/') && path !== currentParent))
    .filter(path => !movingPhotos || mapperFolderAllows(path, copying ? 'upload' : 'edit'));
  const newName = dialog.querySelector('.move-new-name');
  const createFolder = dialog.querySelector('[data-create-folder]');
  function updatePreview() {
    if (createFolder) {
      createFolder.disabled = busy || destination === null || !newName.value.trim();
      dialog.querySelector('#move-create-hint').textContent = destination === null
        ? 'Vælg en placering ovenfor, og skriv et mappenavn.'
        : 'Ny mappe oprettes i: ' + (destination || 'Rodmappe');
    }
    if (destination === null) return;
    const leaf = movingPhotos ? (newName.value.trim() ? '/' + newName.value.trim() : '') : '/' + source.split('/').pop();
    dialog.querySelector('.move-preview').textContent = 'Ny placering: ' + ((destination + leaf).replace(/^\//, '') || 'Rodmappe');
  }
  if (newName) newName.oninput = updatePreview;
  const expandedFolders = new Set();
  const selectablePaths = new Set(paths);
  const nodes = new Map([['', {path: '', children: new Map()}]]);
  // Build structural parents too, including parents without write permission.
  // Those can be expanded but cannot be selected as a destination.
  function addFolder(path) {
    if (!path) return;
    let parent = nodes.get(''), prefix = '';
    for (const name of path.split('/')) {
      prefix = prefix ? prefix + '/' + name : name;
      if (!nodes.has(prefix)) nodes.set(prefix, {path: prefix, name, children: new Map()});
      parent.children.set(prefix, nodes.get(prefix));
      parent = nodes.get(prefix);
    }
  }
  for (const path of paths.filter(Boolean)) addFolder(path);
  function render() {
    list.replaceChildren();
    const query = search.value.trim().toLocaleLowerCase('da');
    const visible = new Set();
    for (const path of paths) {
      if (!path.toLocaleLowerCase('da').includes(query)) continue;
      let current = path;
      while (current) {
        visible.add(current);
        current = current.includes('/') ? current.slice(0, current.lastIndexOf('/')) : '';
      }
      visible.add('');
    }
    function option(path, label) {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'btn move-destination-option';
      button.textContent = label; button.title = path || 'Rodmappe';
      button.setAttribute('aria-pressed', String(destination === path));
      button.disabled = busy || !selectablePaths.has(path);
      button.onclick = () => {
        destination = path; save.disabled = false;
        updatePreview();
        list.querySelectorAll('.move-destination-option').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      };
      return button;
    }
    function appendBranch(node, parent) {
      if (!visible.has(node.path)) return;
      const branch = document.createElement('li');
      const row = document.createElement('div'); row.className = 'move-tree-row';
      const children = [...node.children.values()].filter(child => visible.has(child.path))
        .sort((a, b) => a.name.localeCompare(b.name, 'da', {numeric: true}));
      const toggle = document.createElement('button'); toggle.type = 'button'; toggle.className = 'move-tree-toggle';
      row.append(toggle, option(node.path, node.name)); branch.append(row);
      if (children.length) {
        const nested = document.createElement('ul'); nested.className = 'move-tree-children';
        const open = !!query || expandedFolders.has(node.path);
        nested.hidden = !open; toggle.textContent = open ? '▾' : '▸';
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', 'Undermapper i ' + node.name); toggle.disabled = busy;
        toggle.onclick = () => {
          const expanded = toggle.getAttribute('aria-expanded') !== 'true';
          if (expanded) expandedFolders.add(node.path); else expandedFolders.delete(node.path);
          nested.hidden = !expanded; toggle.textContent = expanded ? '▾' : '▸';
          toggle.setAttribute('aria-expanded', String(expanded));
        };
        for (const child of children) appendBranch(child, nested);
        branch.append(nested);
      } else {
        toggle.disabled = true; toggle.classList.add('move-tree-spacer'); toggle.setAttribute('aria-hidden', 'true');
      }
      parent.append(branch);
    }
    if (!query && selectablePaths.has('')) list.append(option('', 'Rodmappe'));
    const tree = document.createElement('ul'); tree.className = 'move-tree';
    for (const node of [...nodes.get('').children.values()].sort((a,b) => a.name.localeCompare(b.name, 'da', {numeric:true}))) appendBranch(node, tree);
    if (tree.children.length) list.append(tree);
    if (!list.children.length) list.textContent = 'Ingen andre mapper fundet.';
  }
  search.oninput = render;
  if (createFolder) createFolder.onclick = async () => {
    if (busy || destination === null || !newName.value.trim()) return;
    busy = true;
    dialog.querySelectorAll('button,input').forEach(el => el.disabled = true);
    createFolder.textContent = 'Opretter…'; createFolder.setAttribute('aria-busy', 'true');
    dialog.querySelector('.move-error').textContent = '';
    try {
      const response = await fetch('/api/settings/upload-folder', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({destination: 'uploads', parent: destination, path: newName.value.trim()}),
      });
      const data = await response.json();
      if (!response.ok || !data.ok || typeof data.created !== 'string' || !data.created) {
        throw new Error(data.error || 'Mappen kunne ikke oprettes.');
      }
      destination = data.created;
      if (!selectablePaths.has(destination)) paths.push(destination);
      selectablePaths.add(destination); addFolder(destination);
      let parent = destination;
      while (parent.includes('/')) {
        parent = parent.slice(0, parent.lastIndexOf('/')); expandedFolders.add(parent);
      }
      search.value = ''; newName.value = '';
      galleryDataCache.clear(); mapperViews.clear();
      updatePreview();
    } catch (error) {
      dialog.querySelector('.move-error').textContent = error.message;
    } finally {
      busy = false;
      dialog.querySelectorAll('button,input').forEach(el => el.disabled = false);
      createFolder.textContent = 'Opret mappe'; createFolder.removeAttribute('aria-busy');
      render(); updatePreview(); save.disabled = destination === null;
      const selected = [...list.querySelectorAll('.move-destination-option')].find(el => el.getAttribute('aria-pressed') === 'true');
      if (selected) {selected.scrollIntoView({block: 'nearest'}); selected.focus();}
    }
  };
  dialog.querySelector('[data-cancel]').onclick = () => dialog.close();
  dialog.addEventListener('cancel', event => {if (busy) event.preventDefault();});
  dialog.addEventListener('close', () => dialog.remove());
  save.onclick = async () => {
    if (busy || destination === null) return;
    busy = true; dialog.querySelectorAll('button,input').forEach(el => el.disabled = true);
    save.textContent = copying ? `Kopierer ${photoIds.length} billeder …` : movingPhotos ? `Flytter ${photoIds.length} billeder …` : 'Flytter…'; save.classList.add('loading'); save.setAttribute('aria-busy','true');
    let moved = false;
    try {
      const response = await fetch(copying ? '/api/photos/copy' : movingPhotos ? '/api/photos/move' : '/api/settings/upload-folder-move', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(movingPhotos ? {photo_ids:photoIds,parent:destination,new_name:newName.value.trim()} : {path:source,parent:destination})});
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || (copying ? 'Billederne kunne ikke kopieres.' : 'Mappen kunne ikke flyttes.'));
      moved = true;
      galleryDataCache.clear(); mapperViews.clear();
      state.mapperSelectedFolders?.clear(); state.mapperSelectedPhotoIds?.clear();
      if (state.view === 'mapper') setMapperEditMode(false);
      if (!movingPhotos) state.mapperPath = _replaceMapperPathPrefix(state.mapperPath, data.old_path, data.new_path);
      state.folder = state.mapperPath || null;
      dialog.close();
      if (state.view === 'mapper') {await loadMapperTools(state.mapperPath); await loadPhotos(false, true);}
      if (copying) {
        showStatus(`${data.copied} billeder er kopieret til ${data.destination || 'Rodmappe'}${data.renamed ? ` · ${data.renamed} omdøbt` : ''}. ${data.postprocess_pending ? 'Efterbehandlingen afventer genoptagelse.' : 'Efterbehandling er sat i gang.'}`, data.postprocess_pending ? 'err' : 'ok');
        if (!data.postprocess_pending) resumeUploadPostprocessAfterRefresh().catch(() => {});
      } else showStatus(movingPhotos ? `${data.moved} billeder er flyttet til ${data.destination || 'Rodmappe'}${data.renamed ? ` · ${data.renamed} omdøbt` : ''}` : 'Mappen er flyttet til ' + data.new_path, 'ok');
    } catch (error) {
      const message = moved ? (copying ? 'Kopieringen er færdig. Genindlæs siden for at opdatere visningen.' : 'Flytningen er færdig. Genindlæs siden for at opdatere visningen.') : error.message;
      dialog.querySelector('.move-error').textContent = message; showStatus(message, 'err');
    } finally {
      busy = false; dialog.querySelectorAll('button,input').forEach(el => el.disabled = false);
      render(); save.disabled = destination === null;
      updatePreview();
      save.textContent = copying ? 'Kopiér hertil' : 'Flyt hertil'; save.classList.remove('loading'); save.removeAttribute('aria-busy');
    }
  };
  document.body.append(dialog); render(); dialog.showModal(); search.focus();
}

document.getElementById('mapperHeaderMoveAction')?.addEventListener('click', () => {
  closeMapperHeaderMenu();
  const selected = [...(state.mapperSelectedFolders || [])];
  if (selected.length > 1 || state.mapperSelectedPhotoIds?.size) {showStatus('Vælg præcis én mappe.', 'err'); return;}
  openMapperMoveDialog(selected[0] || state.mapperPath);
});

function mapperContextMenuItemsForPhoto(photoId) {
  return [
    {label: 'Download billede', action: () => openDownloadModal(null, [photoId])},
    {label: 'Kopiér billede …', action: () => openMapperMoveDialog('', [photoId], true)},
    {label: 'Flyt billede …', disabled: !mapperPhotoCanDelete(photoId), action: () => openMapperMoveDialog('', [photoId])},
    {
      label: tr('mapper_ctx_select'),
      action: () => {
        if (!state.mapperSelectedPhotoIds) state.mapperSelectedPhotoIds = new Set();
        state.mapperSelectedPhotoIds.add(photoId);
        setMapperEditMode(true);
      },
    },
    {
      label: tr('mapper_ctx_delete'),
      danger: true,
      hidden: !mapperPhotoCanDelete(photoId),
      action: () => { selectSingleMapperPhoto(photoId); deleteSelectedMapperPhotos(); },
    },
    { label: tr('mapper_ctx_upload'), disabled: !mapperFolderAllows(state.mapperPath, 'upload'), action: () => openMapperUploadPicker() },
  ];
}

let pendingIosUploadPicker = null;

function isProbablyIosDevice() {
  try {
    const ua = String(navigator.userAgent || '');
    const platform = String(navigator.platform || '');
    return /iPad|iPhone|iPod/.test(ua) || (platform === 'MacIntel' && Number(navigator.maxTouchPoints || 0) > 1);
  } catch {
    return false;
  }
}

function shouldShowUploadPrepNotice() {
  return isSmallMobile() || isProbablyIosDevice();
}

function closeIosUploadPrepModal() {
  pendingIosUploadPicker = null;
  if (els.iosUploadPrepModal) els.iosUploadPrepModal.classList.add('hidden');
}

function showIosUploadPrepModal(onContinue) {
  if (!els.iosUploadPrepModal) {
    if (typeof onContinue === 'function') onContinue();
    return;
  }
  pendingIosUploadPicker = (typeof onContinue === 'function') ? onContinue : null;
  els.iosUploadPrepModal.classList.remove('hidden');
  try { els.iosUploadPrepContinue && els.iosUploadPrepContinue.focus({ preventScroll: true }); } catch {}
}

function continueIosUploadPrepModal() {
  const fn = pendingIosUploadPicker;
  pendingIosUploadPicker = null;
  if (els.iosUploadPrepModal) els.iosUploadPrepModal.classList.add('hidden');
  if (typeof fn === 'function') fn();
}

function openMapperUploadPicker(skipPrepNotice = false) {
  if (!els.mapperUploadInput) return;
  if (!skipPrepNotice && shouldShowUploadPrepNotice()) {
    showIosUploadPrepModal(() => openMapperUploadPicker(true));
    return;
  }
  els.mapperUploadInput.value = '';
  try {
    if (typeof els.mapperUploadInput.showPicker === 'function') {
      els.mapperUploadInput.showPicker();
      return;
    }
    els.mapperUploadInput.click();
  } catch {
    showStatus(tr('file_picker_open_failed'), 'err');
  }
}

// --- Manual folder-thumbnail picker ("Vælg nye thumbnails til mappen") ---
async function openMapperThumbnailPickerModal(folderPath) {
  if (!els.mapperThumbnailPickerModal) return;
  state.mapperThumbnailPickerFolder = String(folderPath || '');
  state.mapperThumbnailPickerSelected = [];
  if (els.mapperThumbnailPickerStatus) {
    els.mapperThumbnailPickerStatus.textContent = '';
    els.mapperThumbnailPickerStatus.classList.add('hidden');
  }
  if (els.mapperThumbnailPickerGrid) {
    els.mapperThumbnailPickerGrid.innerHTML = `<p class="mini-label">${escapeHtml(tr('mapper_thumb_picker_loading'))}</p>`;
  }
  els.mapperThumbnailPickerModal.classList.remove('hidden');
  try {
    const query = new URLSearchParams({ view: 'mapper', folder: state.mapperThumbnailPickerFolder, direct: '1', limit: '200' });
    const res = await fetch(`/api/photos?${query.toString()}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || !Array.isArray(data.items)) throw new Error((data && data.error) || 'load_failed');
    renderMapperThumbnailPickerGrid(data.items);
  } catch {
    if (els.mapperThumbnailPickerGrid) {
      els.mapperThumbnailPickerGrid.innerHTML = `<p class="mini-label">${escapeHtml(tr('mapper_thumb_picker_load_failed'))}</p>`;
    }
  }
}

function renderMapperThumbnailPickerGrid(items) {
  const grid = els.mapperThumbnailPickerGrid;
  if (!grid) return;
  grid.innerHTML = '';
  const toUrl = (p) => p && p.thumb_url;
  const usable = (Array.isArray(items) ? items : []).filter((it) => !!toUrl(it));
  if (!usable.length) {
    grid.innerHTML = `<p class="mini-label">${escapeHtml(tr('mapper_thumb_picker_empty'))}</p>`;
    return;
  }
  usable.forEach((item) => {
    const url = toUrl(item);
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'mapper-thumbnail-picker-cell';
    cell.innerHTML = `<img src="${escapeHtml(url)}" alt="" draggable="false"><span class="mapper-thumbnail-picker-badge"></span>`;
    cell.addEventListener('click', () => toggleMapperThumbnailPickerSelection(url));
    grid.appendChild(cell);
  });
}

function toggleMapperThumbnailPickerSelection(url) {
  const selected = state.mapperThumbnailPickerSelected;
  const idx = selected.indexOf(url);
  if (idx >= 0) selected.splice(idx, 1);
  else if (selected.length < 4) selected.push(url);
  const grid = els.mapperThumbnailPickerGrid;
  if (!grid) return;
  Array.from(grid.querySelectorAll('.mapper-thumbnail-picker-cell')).forEach((cell) => {
    const img = cell.querySelector('img');
    const u = img && img.getAttribute('src');
    const pos = selected.indexOf(u);
    cell.classList.toggle('selected', pos >= 0);
    const badge = cell.querySelector('.mapper-thumbnail-picker-badge');
    if (badge) badge.textContent = pos >= 0 ? String(pos + 1) : '';
  });
  if (els.mapperThumbnailPickerStatus) els.mapperThumbnailPickerStatus.classList.add('hidden');
}

function closeMapperThumbnailPickerModal() {
  if (!els.mapperThumbnailPickerModal) return;
  els.mapperThumbnailPickerModal.classList.add('hidden');
  state.mapperThumbnailPickerFolder = '';
  state.mapperThumbnailPickerSelected = [];
}

async function saveMapperThumbnailPickerSelection() {
  const folder = state.mapperThumbnailPickerFolder;
  const selected = (state.mapperThumbnailPickerSelected || []).slice();
  if (![1, 2, 4].includes(selected.length)) {
    if (els.mapperThumbnailPickerStatus) {
      els.mapperThumbnailPickerStatus.textContent = tr('mapper_thumb_picker_invalid_count');
      els.mapperThumbnailPickerStatus.className = 'status err';
      els.mapperThumbnailPickerStatus.classList.remove('hidden');
    }
    return;
  }
  const btn = els.mapperThumbnailPickerSave;
  if (btn) { btn.disabled = true; btn.classList.add('loading'); }
  try {
    const res = await fetch('/api/folder-previews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ folder, previews: selected }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || 'save_failed');
    invalidateStoredFolderPreviews([folder]);
    closeMapperThumbnailPickerModal();
    showStatus(tr('mapper_thumb_picker_success'), 'ok');
    renderGrid();
  } catch {
    if (els.mapperThumbnailPickerStatus) {
      els.mapperThumbnailPickerStatus.textContent = tr('mapper_thumb_picker_failed');
      els.mapperThumbnailPickerStatus.className = 'status err';
      els.mapperThumbnailPickerStatus.classList.remove('hidden');
    }
  } finally {
    if (btn) { btn.disabled = false; btn.classList.remove('loading'); }
  }
}

function _syncSearchInputs(value, source = null) {
  const v = String(value || '');
  if (els.search && source !== 'top' && els.search.value !== v) els.search.value = v;
  if (els.mapperSearchInput && source !== 'mapper' && els.mapperSearchInput.value !== v) els.mapperSearchInput.value = v;
}

const personSearch = PersonSearch.create({
  inputs: [els.search, els.mapperSearchInput].filter(Boolean),
  onDraft: value => _syncSearchInputs(value),
  onSubmit: value => {
    state.q = value.trim();
    _syncSearchInputs(value);
    loadPhotos();
  },
  texts: () => state.uiLanguage === 'en'
    ? {people: 'People', loading: 'Loading people...', empty: 'No people found', error: 'Could not load people', more: 'Type more letters to narrow the list'}
    : {people: 'Personer', loading: 'Henter personer...', empty: 'Ingen personer fundet', error: 'Kunne ikke hente personer', more: 'Skriv flere bogstaver for at afgrænse listen'}
});
function appendPersonSearchParams(params) {
  const parsed = personSearch.parse(state.q || '');
  params.set('q', parsed.query);
  for (const id of parsed.people) params.append('person', String(id));
}

function expandSearchField(focusInput = true) {
  if (!els.searchShell) return;
  els.searchShell.classList.add('expanded');
  if (focusInput && els.search) {
    try {
      els.search.focus();
      const len = String(els.search.value || '').length;
      els.search.setSelectionRange(len, len);
    } catch {}
  }
}

function collapseSearchField() {
  if (!els.searchShell) return;
  els.searchShell.classList.remove('expanded');
}

// Events
if (els.searchToggleBtn) {
  els.searchToggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const expanded = !!(els.searchShell && els.searchShell.classList.contains('expanded'));
    if (expanded) {
      if (els.search) els.search.focus();
      return;
    }
    expandSearchField(true);
  });
}

if (els.search) {
  els.search.addEventListener('focus', () => expandSearchField(false));
  els.search.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      collapseSearchField();
      try { els.search.blur(); } catch {}
    }
  });
}

document.addEventListener('pointerdown', (e) => {
  const target = e.target;
  if (!(target instanceof Node)) return;
  if (!(els.mapperContextMenu && els.mapperContextMenu.contains(target))) closeMapperContextMenu();
  if (els.searchShell && els.searchShell.contains(target)) return;
  if (els.mapperSearchShell && els.mapperSearchShell.contains(target)) return;
  if (els.mapperHeaderActions && els.mapperHeaderActions.contains(target)) return;
  collapseSearchField();
  if (els.mapperSearchShell) els.mapperSearchShell.classList.remove('expanded');
  closeMapperHeaderMenu();
});
window.addEventListener('scroll', () => closeMapperContextMenu(), { passive: true, capture: true });
window.addEventListener('resize', () => closeMapperContextMenu());

// Global ESC to cancel selection in Mapper view
document.addEventListener('keydown', (e) => {
  try {
    if (e.key === 'Escape' && els.mapperContextMenu && els.mapperContextMenu.classList.contains('open')) {
      closeMapperContextMenu();
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (e.key === 'Escape' && state && state.view === 'mapper' && state.mapperEditMode) {
      setMapperEditMode(false);
      e.preventDefault();
      e.stopPropagation();
    }
  } catch {}
});

if (els.grid) {
  els.grid.addEventListener('contextmenu', (ev) => {
    if (state.view !== 'mapper' || state.mapperEditMode || !isDesktopContextMenuDevice()) return;
    if (ev.target && ev.target.closest && ev.target.closest('.folder-card, .photo-card')) return;
    ev.preventDefault();
    ev.stopPropagation();
    openMapperContextMenu(ev.clientX, ev.clientY, mapperContextMenuItemsForBackground());
  });
}

if (els.mapperSearchToggleBtn) {
  els.mapperSearchToggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (!els.mapperSearchShell) return;
    const expanded = els.mapperSearchShell.classList.contains('expanded');
    if (!expanded) {
      els.mapperSearchShell.classList.add('expanded');
      if (els.mapperSearchInput) {
        try {
          els.mapperSearchInput.focus();
          const len = String(els.mapperSearchInput.value || '').length;
          els.mapperSearchInput.setSelectionRange(len, len);
        } catch {}
      }
      return;
    }
    if (els.mapperSearchInput) els.mapperSearchInput.focus();
  });
}
if (els.mapperSearchInput) {
  els.mapperSearchInput.addEventListener('focus', () => {
    if (els.mapperSearchShell) els.mapperSearchShell.classList.add('expanded');
  });
  els.mapperSearchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (els.mapperSearchShell) els.mapperSearchShell.classList.remove('expanded');
      try { els.mapperSearchInput.blur(); } catch {}
    }
  });

}
if (els.mapperEditBtn) {
  let _menuOpenedByTouchAt = 0;
  const _openMenu = (ev) => {
    try { ev && ev.preventDefault && ev.preventDefault(); } catch {}
    try { ev && ev.stopPropagation && ev.stopPropagation(); } catch {}
    toggleMapperHeaderMenu();
  };
  els.mapperEditBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    // If a touch just opened the menu, ignore the follow-up synthetic click
    if (Date.now() - _menuOpenedByTouchAt < 500) return;
    toggleMapperHeaderMenu();
  });
  // Improve mobile tap support: open on touch without toggling twice
  els.mapperEditBtn.addEventListener('touchstart', (e) => {
    try { e.preventDefault(); e.stopPropagation(); } catch {}
    openMapperHeaderMenu();
    _menuOpenedByTouchAt = Date.now();
  }, { passive: false });
  // Do not react on mouse pointerdown; rely on normal click to toggle
  els.mapperEditBtn.addEventListener('pointerdown', (e) => {
    if (!e || e.pointerType !== 'touch') return;
    try { e.preventDefault(); e.stopPropagation(); } catch {}
    openMapperHeaderMenu();
    _menuOpenedByTouchAt = Date.now();
  }, { passive: false });
}
// Prevent outside-click handler from immediately closing when interacting inside the menu
if (els.mapperHeaderMenu) {
  ['pointerdown','touchstart','click'].forEach(ev => {
    els.mapperHeaderMenu.addEventListener(ev, (e) => { e.stopPropagation(); }, { passive: true });
  });
}
if (els.iosUploadPrepClose) {
  els.iosUploadPrepClose.addEventListener('click', closeIosUploadPrepModal);
}
if (els.iosUploadPrepCancel) {
  els.iosUploadPrepCancel.addEventListener('click', closeIosUploadPrepModal);
}
if (els.iosUploadPrepContinue) {
  els.iosUploadPrepContinue.addEventListener('click', continueIosUploadPrepModal);
}
if (els.iosUploadPrepModal) {
  els.iosUploadPrepModal.addEventListener('click', (e) => {
    if (e.target === els.iosUploadPrepModal || (e.target && e.target.classList && e.target.classList.contains('modal-backdrop'))) {
      closeIosUploadPrepModal();
    }
  });
}
if (els.mapperHeaderEditAction) {
  els.mapperHeaderEditAction.addEventListener('click', async () => {
    const selectedCount = state.mapperSelectedFolders ? state.mapperSelectedFolders.size : 0;
    if (!state.mapperEditMode) {
      setMapperEditMode(true);
      closeMapperHeaderMenu();
      return;
    }
    if (selectedCount > 0) {
      await deleteSelectedMapperFolders();
      closeMapperHeaderMenu();
      return;
    }
    setMapperEditMode(false);
    closeMapperHeaderMenu();
  });
}
if (els.mapperHeaderCreateAction) {
  els.mapperHeaderCreateAction.addEventListener('click', () => {
    openMapperCreateModal();
    closeMapperHeaderMenu();
  });
}
if (els.mapperHeaderUploadAction) {
  els.mapperHeaderUploadAction.addEventListener('click', () => {
    closeMapperHeaderMenu();
    openMapperUploadPicker();
  });
}
if (els.mapperHeaderSortNewestAction) {
  els.mapperHeaderSortNewestAction.addEventListener('click', async () => {
    if (state.mapperEditMode) return;
    state.mapperSort = 'date_desc';
    closeMapperHeaderMenu();
    await loadPhotos();
  });
}
if (els.mapperHeaderSortOldestAction) {
  els.mapperHeaderSortOldestAction.addEventListener('click', async () => {
    if (state.mapperEditMode) return;
    state.mapperSort = 'date_asc';
    closeMapperHeaderMenu();
    await loadPhotos();
  });
}
if (els.mapperSortSelect) {
  els.mapperSortSelect.addEventListener('change', async () => {
    if (state.mapperEditMode) return;
    state.mapperSort = _normalizeMapperSort(els.mapperSortSelect.value);
    await loadPhotos();
  });
}
if (els.mapperHeaderShareAction) {
  let mapperShareActionLastTouchAt = 0;
  const runMapperShareAction = async (e = null) => {
    try { e && e.preventDefault && e.preventDefault(); } catch {}
    try { e && e.stopPropagation && e.stopPropagation(); } catch {}
    closeMapperHeaderMenu();
    await openMapperShareModal();
  };
  els.mapperHeaderShareAction.addEventListener('click', async (e) => {
    if (Date.now() - mapperShareActionLastTouchAt < 500) return;
    await runMapperShareAction(e);
  });
  els.mapperHeaderShareAction.addEventListener('touchend', async (e) => {
    mapperShareActionLastTouchAt = Date.now();
    await runMapperShareAction(e);
  }, { passive: false });
}
if (els.mapperHeaderRenameAction) {
  els.mapperHeaderRenameAction.addEventListener('click', () => {
    const selFolders = Array.from(state.mapperSelectedFolders || []);
    const selPhotos = state.mapperSelectedPhotoIds ? state.mapperSelectedPhotoIds.size : 0;
    if (state.mapperEditMode) {
      if (selFolders.length !== 1 || selPhotos > 0) {
        showStatus(tr('mapper_rename_select_one'), 'err');
        closeMapperHeaderMenu();
        return;
      }
      openMapperRenameModal(selFolders[0]);
      closeMapperHeaderMenu();
      return;
    }
    const current = _normalizeMapperPath(String(state.mapperPath || ''));
    if (!current) {
      showStatus(tr('mapper_rename_root_block'), 'err');
      closeMapperHeaderMenu();
      return;
    }
    openMapperRenameModal(current);
    closeMapperHeaderMenu();
  });
}
if (els.mapperHeaderRefreshPreviewsAction) {
  els.mapperHeaderRefreshPreviewsAction.addEventListener('click', async () => {
    const selected = Array.from(state.mapperSelectedFolders || []);
    if (!state.mapperEditMode || selected.length !== 1 || (state.mapperSelectedPhotoIds && state.mapperSelectedPhotoIds.size > 0)) {
      showStatus(tr('mapper_refresh_previews_select_one'), 'err');
      closeMapperHeaderMenu();
      return;
    }
    const folder = selected[0];
    const button = els.mapperHeaderRefreshPreviewsAction;
    button.disabled = true;
    button.classList.add('loading');
    closeMapperHeaderMenu();
    try {
      const res = await fetch('/api/folder-previews/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ folder }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || tr('mapper_refresh_previews_failed'));
      invalidateStoredFolderPreviews([folder]);
      renderGrid();
      showStatus(`${tr('mapper_refresh_previews_success')}: ${Number(data.count || 0)}`, 'ok');
    } catch (error) {
      showStatus(String((error && error.message) || tr('mapper_refresh_previews_failed')), 'err');
    } finally {
      button.classList.remove('loading');
      renderMapperContext(state.mapperPath || '');
    }
  });
}

if (els.detailRethumbBtn) {
  els.detailRethumbBtn.addEventListener('click', async () => {
    const id = Number(state.selectedId || 0);
    if (!id) return;
    els.detailRethumbBtn.disabled = true;
    els.detailRethumbBtn.classList.add('loading');
    try {
      const res = await fetch(`/api/photos/${encodeURIComponent(id)}/thumbnail`, { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok || !data.item) throw new Error(data.error || tr('detail_rethumb_failed'));
      const index = state.items.findIndex((item) => Number(item.id) === id);
      if (index >= 0) state.items[index] = { ...state.items[index], ...data.item };
      invalidateStoredFolderPreviews(data.preview_folders || []);
      setDetail(index >= 0 ? state.items[index] : data.item);
      renderGrid();
      showStatus(tr('detail_rethumb_success'), 'ok');
    } catch (error) {
      showStatus(String((error && error.message) || tr('detail_rethumb_failed')), 'err');
      els.detailRethumbBtn.disabled = false;
      els.detailRethumbBtn.classList.remove('loading');
    }
  });
}

if (els.detailReprocessBtn) {
  els.detailReprocessBtn.addEventListener('click', async () => {
    const originalId = Number(state.selectedId || 0);
    if (!originalId) return;
    const button = els.detailReprocessBtn;
    button.disabled = true;
    button.classList.add('loading');
    button.textContent = tr('detail_reprocess_starting');
    try {
      const startResponse = await fetch(`/api/photos/${encodeURIComponent(originalId)}/reprocess`, { method: 'POST' });
      const startData = await startResponse.json().catch(() => ({}));
      if (!startResponse.ok || !startData.ok) {
        throw new Error(startData.error || tr('detail_reprocess_failed'));
      }
      showStatus(tr('detail_reprocess_starting'), 'ok');

      let status = startData;
      while (status.running) {
        const position = Math.max(0, Number(status.queue_position || 0));
        const queuedText = tr('detail_reprocess_queued').replace('{position}', String(position || 1));
        const phase = postprocessPhaseLabel(status.phase || 'metadata');
        const waiting = String(status.phase || '').toLowerCase() === 'waiting';
        button.textContent = status.queued ? queuedText : (waiting ? tr('detail_reprocess_waiting') : phase);
        showStatus(
          status.queued
            ? queuedText
            : (waiting ? tr('detail_reprocess_waiting') : tr('detail_reprocess_running').replace('{phase}', phase)),
          'ok',
        );
        await new Promise((resolve) => window.setTimeout(resolve, 900));
        const response = await fetch(`/api/photos/${encodeURIComponent(originalId)}/reprocess`);
        status = await response.json().catch(() => ({}));
        if (!response.ok || !status.ok) {
          throw new Error(status.error || tr('detail_reprocess_failed'));
        }
      }
      if (status.error) throw new Error(status.error);

      const updated = status.item && typeof status.item === 'object' ? status.item : null;
      if (updated) {
        for (const collectionName of ['items', 'viewerItems']) {
          const collection = state[collectionName];
          if (!Array.isArray(collection)) continue;
          const index = collection.findIndex((item) => Number(item && item.id) === originalId);
          if (index >= 0) collection[index] = { ...collection[index], ...updated };
        }
        if (Number(state.selectedId || 0) === originalId) {
          state.selectedId = Number(updated.id || originalId);
          setDetail(updated);
        }
      }
      invalidateStoredFolderPreviews(status.preview_folders || []);
      renderGrid();
      showStatus(tr('detail_reprocess_done'), 'ok');
    } catch (error) {
      showStatus(String((error && error.message) || tr('detail_reprocess_failed')), 'err');
    } finally {
      button.disabled = false;
      button.classList.remove('loading');
      button.textContent = tr('detail_reprocess');
      button.title = tr('detail_reprocess_title');
    }
  });
}
if (els.search) {
  _syncSearchInputs(els.search.value || '', 'top');
}

els.sort.addEventListener("change", () => {
  state.sort = els.sort.value;
  loadPhotos();
});
els.scanBtn && els.scanBtn.addEventListener("click", () => {
  if (!SCAN_FEATURES_ENABLED) {
    showStatus('Scan-funktioner er deaktiveret.', 'err');
    return;
  }
  if (state.scanning) {
    scanLibrary();
    return;
  }
  openScanModal();
});
els.rescanBtn && els.rescanBtn.addEventListener("click", rescanMetadata);
els.rethumbBtn && els.rethumbBtn.addEventListener("click", rethumbAll);
els.stopAllProcessesBtn && els.stopAllProcessesBtn.addEventListener("click", stopAllProcesses);
els.clearIndexBtn && els.clearIndexBtn.addEventListener("click", clearIndex);
async function startAiIngest(scope = 'all') {
  try {
    showStatus(tr('ai_starting'), "ok");
    const qs = (scope === 'new') ? '?scope=new' : '?scope=all';
    const res = await fetch(`/api/ai/ingest${qs}`, { method: 'POST' });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      showStatus(tr('ai_start_failed'), "err");
      return;
    }
    if (scope === 'new') {
      showStatus(tr('ai_enabled_new_uploads'), 'ok');
    } else {
      showStatus(tr('ai_started_bg'), "ok");
    }
    state.aiAutoEnabled = true;
    state.aiRunning = !!(data && data.running);
    updateAiToggleButton();
    pollAiStatus();
  } catch { showStatus(tr('ai_start_error'), "err"); }
}

async function stopAiIngest() {
  try {
    const res = await fetch('/api/ai/stop', { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || (data && data.ok === false)) {
      showStatus(tr('ai_stop_failed'), 'err');
      return;
    }
    showStatus(tr('ai_stopped'), 'ok');
    state.aiRunning = false;
    state.aiAutoEnabled = false;
    updateAiToggleButton();
    pollAiStatus();
  } catch {
    showStatus(tr('ai_stop_error'), 'err');
  }
}

async function setAiDescribeModel(model, scope = 'new') {
  const wantedModel = normalizeAiDescribeModel(model);
  const wantedScope = (scope === 'all') ? 'all' : 'new';
  try {
    const res = await fetch('/api/ai/describe/model', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: wantedModel, scope: wantedScope }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || data.ok === false) {
      showStatus((data && data.error) || tr('ai_desc_model_change_failed'), 'err');
      updateAiDescribeModelSelect();
      return false;
    }

    state.aiDescribeModel = normalizeAiDescribeModel((data && data.model) || wantedModel);
    if (typeof data.auto_ingest !== 'undefined') state.aiDescribeAutoEnabled = !!data.auto_ingest;
    if (typeof data.running !== 'undefined') state.aiDescribeRunning = !!data.running;
    state.aiDescribeStopping = false;
    state.aiDescribeForceStopPending = false;
    updateAiDescribeModelSelect();
    updateAiDescribeToggleButton();

    if (wantedScope === 'all') showStatus(tr('ai_desc_model_changed_all'), 'ok');
    else showStatus(tr('ai_desc_model_changed_new'), 'ok');

    pollAiDescribeStatus();
    return true;
  } catch {
    showStatus(tr('ai_desc_model_change_failed'), 'err');
    updateAiDescribeModelSelect();
    return false;
  }
}

async function startAiDescribeIngest(scope = 'all') {
  try {
    showStatus(tr('ai_desc_starting'), 'ok');
    const qs = (scope === 'new') ? '?scope=new' : '?scope=all';
    const res = await fetch(`/api/ai/describe/ingest${qs}`, { method: 'POST' });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      showStatus(tr('ai_desc_start_failed'), 'err');
      return;
    }
    state.aiDescribeModel = normalizeAiDescribeModel((data && data.model) || state.aiDescribeModel);
    if (scope === 'new') {
      showStatus(tr('ai_desc_enabled_new_uploads'), 'ok');
    } else {
      showStatus(tr('ai_desc_started_bg'), 'ok');
    }
    state.aiDescribeAutoEnabled = true;
    state.aiDescribeRunning = !!(data && data.running);
    state.aiDescribeStopping = false;
    state.aiDescribeForceStopPending = false;
    updateAiDescribeModelSelect();
    updateAiDescribeToggleButton();
    pollAiDescribeStatus();
  } catch {
    showStatus(tr('ai_desc_start_error'), 'err');
  }
}

async function stopAiDescribeIngest() {
  try {
    const res = await fetch('/api/ai/describe/stop', { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || (data && data.ok === false)) {
      showStatus(tr('ai_desc_stop_failed'), 'err');
      return;
    }
    showStatus(tr('ai_desc_stopped'), 'ok');
    state.aiDescribeRunning = !!(data && data.running);
    state.aiDescribeStopping = !!(data && data.stopping);
    state.aiDescribeAutoEnabled = false;
    updateAiDescribeToggleButton();
    pollAiDescribeStatus();
  } catch {
    showStatus(tr('ai_desc_stop_error'), 'err');
  }
}

async function forceStopAiDescribeIngest() {
  state.aiDescribeForceStopPending = true;
  state.aiDescribeStopping = true;
  updateAiDescribeToggleButton();
  try {
    const res = await fetch('/api/ai/describe/stop?force=1', { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || (data && data.ok === false)) {
      state.aiDescribeForceStopPending = false;
      state.aiDescribeStopping = false;
      updateAiDescribeToggleButton();
      showStatus(tr('ai_desc_force_failed'), 'err');
      return;
    }
    showStatus(tr('ai_desc_force_stopping'), 'ok');
    state.aiDescribeForceStopPending = false;
    state.aiDescribeAutoEnabled = false;
    pollAiDescribeStatus();
  } catch {
    state.aiDescribeForceStopPending = false;
    state.aiDescribeStopping = false;
    updateAiDescribeToggleButton();
    showStatus(tr('ai_desc_force_error'), 'err');
  }
}

function showAiExternalModalStatus(message, kind = 'ok') {
  if (!els.aiExternalModalStatus) return;
  els.aiExternalModalStatus.textContent = message || '';
  els.aiExternalModalStatus.classList.toggle('hidden', !message);
  els.aiExternalModalStatus.classList.toggle('err', kind === 'err');
}

function buildAiExternalConnectionUrl(token = state.aiDescExternalToken) {
  const value = String(token || '').trim();
  if (!value) return '';
  try {
    const url = new URL('/api/ai/describe/external/ping', window.location.origin);
    url.searchParams.set('token', value);
    return url.toString();
  } catch {
    return `/api/ai/describe/external/ping?token=${encodeURIComponent(value)}`;
  }
}

function aiExternalConnectionValue(data = null) {
  const direct = data && data.connection_url ? String(data.connection_url).trim() : '';
  const browserUrl = buildAiExternalConnectionUrl((data && data.token) || state.aiDescExternalToken);
  return browserUrl || direct;
}

function updateAiExternalConnectionInput(data = null) {
  const value = aiExternalConnectionValue(data);
  state.aiDescExternalConnectionUrl = value;
  if (els.aiExternalTokenInput) els.aiExternalTokenInput.value = value;
}

function normalizeAiExternalLinkForDisplay(rawUrl) {
  const raw = String(rawUrl || '').trim();
  if (!raw) return '';
  try {
    const parsed = new URL(raw, window.location.origin);
    const token = parsed.searchParams.get('token') || parsed.searchParams.get('api_token') || parsed.searchParams.get('fjordlens_token') || '';
    return token ? buildAiExternalConnectionUrl(token) : raw;
  } catch {
    return raw;
  }
}

function applyAiExternalSettings(data) {
  if (!data || data.ok === false) return;
  state.aiDescExternalEnabled = !!data.enabled;
  state.aiDescExternalFolders = Array.isArray(data.folders) ? data.folders : [];
  state.aiDescExternalAvailableFolders = Array.isArray(data.available_folders) ? data.available_folders : [];
  state.aiDescExternalToken = Object.prototype.hasOwnProperty.call(data, 'token') ? String(data.token || '') : String(state.aiDescExternalToken || '');
  state.aiDescExternalConnectionUrl = aiExternalConnectionValue(data);
  if (Array.isArray(data.links)) state.aiDescExternalLinks = data.links;
  state.aiDescExternalPending = Number(data.pending || 0);
  state.aiDescExternalDescribed = Number(data.described || 0);
  state.aiDescExternalTotal = Number(data.total || 0);
  updateAiDescribeToggleButton();
}

function renderAiExternalFolders() {
  if (!els.aiExternalFolders) return;
  const folders = Array.isArray(state.aiDescExternalAvailableFolders) ? state.aiDescExternalAvailableFolders : [];
  const selected = new Set(Array.isArray(state.aiDescExternalFolders) ? state.aiDescExternalFolders : []);
  if (!folders.length) {
    els.aiExternalFolders.innerHTML = `<div>${escapeHtml(tr('ai_desc_external_no_folders'))}</div>`;
    return;
  }
  els.aiExternalFolders.innerHTML = folders.map((folder) => {
    const checked = selected.has(folder) ? ' checked' : '';
    return `<label class="ai-toggle-row" style="align-items:flex-start;">
      <input type="checkbox" data-ai-external-folder="${escapeHtml(folder)}"${checked} />
      <span class="mini-label">${escapeHtml(folder)}</span>
    </label>`;
  }).join('');
}

function collectAiExternalFoldersFromModal() {
  if (!els.aiExternalFolders) return [];
  return Array.from(els.aiExternalFolders.querySelectorAll('input[data-ai-external-folder]:checked'))
    .map((input) => String(input.getAttribute('data-ai-external-folder') || '').trim())
    .filter(Boolean);
}

async function loadAiExternalSettings({ openModal = false } = {}) {
  if (state.currentUser?.role !== 'admin') return null;
  try {
    const res = await fetch('/api/ai/describe/external/settings');
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || data.ok === false) throw new Error((data && data.error) || 'load_failed');
    applyAiExternalSettings(data);
    updateAiExternalConnectionInput(data);
    renderAiExternalFolders();
    if (openModal && els.aiExternalModal) {
      showAiExternalModalStatus('');
      els.aiExternalModal.classList.remove('hidden');
    }
    return data;
  } catch {
    showStatus(tr('ai_desc_external_load_failed'), 'err');
    return null;
  }
}

async function saveAiExternalSettings({ enabled = null, rotateToken = false, folders = null } = {}) {
  const wantedEnabled = (enabled === null) ? !!state.aiDescExternalEnabled : !!enabled;
  const wantedFolders = Array.isArray(folders) ? folders : (Array.isArray(state.aiDescExternalFolders) ? state.aiDescExternalFolders : []);
  try {
    const res = await fetch('/api/ai/describe/external/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        enabled: wantedEnabled,
        folders: wantedFolders,
        rotate_token: !!rotateToken,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || data.ok === false) throw new Error((data && data.error) || 'save_failed');
    applyAiExternalSettings(data);
    updateAiExternalConnectionInput(data);
    renderAiExternalFolders();
    showStatus(wantedEnabled ? tr('ai_desc_external_saved') : tr('ai_desc_external_disabled'), 'ok');
    showAiExternalModalStatus(tr('ai_desc_external_saved'), 'ok');
    return data;
  } catch {
    showStatus(tr('ai_desc_external_save_failed'), 'err');
    showAiExternalModalStatus(tr('ai_desc_external_save_failed'), 'err');
    return null;
  }
}

function closeAiExternalModal() {
  if (els.aiExternalModal) els.aiExternalModal.classList.add('hidden');
}

async function copyAiExternalToken() {
  const value = String((els.aiExternalTokenInput && els.aiExternalTokenInput.value) || state.aiDescExternalConnectionUrl || aiExternalConnectionValue() || '').trim();
  if (!value) return;
  await copyAiExternalText(value, (message, kind) => showAiExternalModalStatus(message, kind));
}

async function copyAiExternalText(value, statusFn = null) {
  const text = String(value || '').trim();
  if (!text) return;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (typeof statusFn === 'function') statusFn(tr('ai_desc_external_token_copied'), 'ok');
  } catch {
    if (typeof statusFn === 'function') statusFn(tr('mapper_share_copy_fail'), 'err');
  }
}

function showAiExternalLinksStatus(message, kind = 'ok') {
  if (!els.aiExternalLinksStatus) return;
  els.aiExternalLinksStatus.textContent = message || '';
  els.aiExternalLinksStatus.classList.toggle('hidden', !message);
  els.aiExternalLinksStatus.classList.toggle('err', kind === 'err');
}

function renderAiExternalLinks(links) {
  if (!els.aiExternalLinksList) return;
  const items = Array.isArray(links) ? links : [];
  state.aiDescExternalLinks = items;
  if (!items.length) {
    els.aiExternalLinksList.innerHTML = `<div class="mini-label">${escapeHtml(tr('ai_desc_external_links_empty'))}</div>`;
    return;
  }
  els.aiExternalLinksList.innerHTML = items.map((link) => {
    const id = String(link.id || '').trim();
    const url = normalizeAiExternalLinkForDisplay(link.connection_url);
    const created = fmtDate(link.created_at);
    const hint = String(link.token_hint || '').trim();
    const current = link.current ? `<span class="pill">${escapeHtml(tr('ai_desc_external_current_link'))}</span>` : '';
    return `
      <div style="border:1px solid var(--border);border-radius:10px;padding:10px;background:var(--bg-soft);display:grid;gap:8px;">
        <div style="display:flex;justify-content:space-between;gap:10px;align-items:center;">
          <div>
            <strong>${escapeHtml(tr('ai_desc_external_token_label'))}</strong>
            <div class="mini-label">${escapeHtml(tr('ai_desc_external_created_label'))}: ${escapeHtml(created)}${hint ? ` · ***${escapeHtml(hint)}` : ''}</div>
          </div>
          ${current}
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <input class="mapper-input" type="text" readonly value="${escapeHtml(url)}" style="min-width:0;width:100%;" />
          <button class="btn small" type="button" data-ai-external-link-copy="${escapeHtml(id)}">${escapeHtml((resolveUiLanguage(state.uiLanguage || 'da') === 'en') ? 'Copy' : 'Kopiér')}</button>
          <button class="btn small danger" type="button" data-ai-external-link-delete="${escapeHtml(id)}">${escapeHtml(tr('ai_desc_external_link_delete'))}</button>
        </div>
      </div>`;
  }).join('');
}

async function loadAiExternalLinks({ openModal = false } = {}) {
  try {
    const res = await fetch('/api/ai/describe/external/links');
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || data.ok === false) throw new Error((data && data.error) || 'load_failed');
    renderAiExternalLinks(data.links || []);
    showAiExternalLinksStatus('');
    if (openModal && els.aiExternalLinksModal) els.aiExternalLinksModal.classList.remove('hidden');
    return data;
  } catch {
    showAiExternalLinksStatus(tr('ai_desc_external_links_load_failed'), 'err');
    if (openModal && els.aiExternalLinksModal) els.aiExternalLinksModal.classList.remove('hidden');
    return null;
  }
}

async function deleteAiExternalLink(id) {
  const linkId = String(id || '').trim();
  if (!linkId) return;
  if (!window.confirm(tr('ai_desc_external_link_delete_confirm'))) return;
  try {
    const res = await fetch(`/api/ai/describe/external/links/${encodeURIComponent(linkId)}`, { method: 'DELETE' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || data.ok === false) throw new Error((data && data.error) || 'delete_failed');
    renderAiExternalLinks(data.links || []);
    if (data.token || data.connection_url) {
      state.aiDescExternalToken = String(data.token || '');
      state.aiDescExternalConnectionUrl = String(data.connection_url || '');
      updateAiExternalConnectionInput(data);
    } else if (Object.prototype.hasOwnProperty.call(data, 'token')) {
      state.aiDescExternalToken = '';
      state.aiDescExternalConnectionUrl = '';
      if (els.aiExternalTokenInput) els.aiExternalTokenInput.value = '';
    }
    showAiExternalLinksStatus(tr('ai_desc_external_link_deleted'), 'ok');
  } catch {
    showAiExternalLinksStatus(tr('ai_desc_external_link_delete_failed'), 'err');
  }
}

els.aiIngestToggle && els.aiIngestToggle.addEventListener('change', async () => {
  if (els.aiIngestToggle.checked) {
    openAiScopeModal('ai');
    return;
  }
  await stopAiIngest();
});

els.aiDescribeToggle && els.aiDescribeToggle.addEventListener('change', async () => {
  if (els.aiDescribeToggle.checked) {
    openAiScopeModal('describe');
    return;
  }
  await stopAiDescribeIngest();
});

els.aiDescExternalToggle && els.aiDescExternalToggle.addEventListener('change', async () => {
  const enabled = !!els.aiDescExternalToggle.checked;
  if (enabled) {
    await loadAiExternalSettings();
    const data = await saveAiExternalSettings({ enabled: true });
    if (!data) {
      state.aiDescExternalEnabled = false;
      updateAiDescribeToggleButton();
      return;
    }
    if (!state.aiDescExternalFolders.length) {
      await loadAiExternalSettings({ openModal: true });
    }
  } else {
    await saveAiExternalSettings({ enabled: false });
  }
});

els.aiDescExternalChooseBtn && els.aiDescExternalChooseBtn.addEventListener('click', async () => {
  await loadAiExternalSettings({ openModal: true });
});

els.aiDescribeForceStopBtn && els.aiDescribeForceStopBtn.addEventListener('click', async () => {
  await forceStopAiDescribeIngest();
});

async function rerunAiDescribe() {
  try {
    showStatus(tr('ai_desc_rerun_starting'), 'ok');
    const res = await fetch('/api/ai/describe/rerun', { method: 'POST' });
    const data = await res.json().catch(()=>({}));
    if (!res.ok || !data || data.ok === false) { showStatus(tr('ai_desc_rerun_failed'), 'err'); return; }
    showStatus(tr('ai_desc_rerun_started'), 'ok');
    state.aiDescribeRunning = true;
    state.aiDescribeStopping = false;
    state.aiDescribeAutoEnabled = true;
    updateAiDescribeToggleButton();
    pollAiDescribeStatus();
  } catch {
    showStatus(tr('ai_desc_rerun_failed'), 'err');
  }
}

els.aiDescribeRerunBtn && els.aiDescribeRerunBtn.addEventListener('click', rerunAiDescribe);

async function clearAiDescriptions() {
  if (!window.confirm(tr('ai_desc_clear_confirm'))) return;
  const btn = els.aiDescribeClearBtn;
  const original = btn ? btn.textContent : tr('btn_clear_ai_desc');
  try {
    if (btn) {
      btn.disabled = true;
      btn.classList.add('loading');
    }
    showStatus(tr('ai_desc_clear_starting'), 'ok');
    const res = await fetch('/api/ai/describe/clear', { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || data.ok === false) {
      showStatus((data && data.error) || tr('ai_desc_clear_failed'), 'err');
      return;
    }
    const count = Number(data.cleared || 0);
    showStatus(tr('ai_desc_clear_done').replace('{count}', String(count)), 'ok');
    state.aiDescribeRunning = false;
    state.aiDescribeStopping = false;
    state.aiDescribeForceStopPending = false;
    updateAiDescribeToggleButton();
    pollAiDescribeStatus();
    loadPhotos();
  } catch {
    showStatus(tr('ai_desc_clear_failed'), 'err');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('loading');
      btn.textContent = original || tr('btn_clear_ai_desc');
    }
  }
}

els.aiDescribeClearBtn && els.aiDescribeClearBtn.addEventListener('click', clearAiDescriptions);

async function unloadQwenGpu() {
  try {
    if (els.hardwareStatus) { els.hardwareStatus.classList.remove('hidden','err'); els.hardwareStatus.textContent = tr('please_wait') || 'Arbejder...'; }
    const res = await fetch('/api/ai/hardware/qwen/unload', { method: 'POST' });
    const data = await res.json().catch(()=>({}));
    if (!res.ok || !data || data.ok === false) {
      if (els.hardwareStatus) { els.hardwareStatus.classList.remove('hidden'); els.hardwareStatus.classList.add('err'); els.hardwareStatus.textContent = tr('hw_unload_qwen_err'); }
      return;
    }
    if (els.hardwareStatus) { els.hardwareStatus.classList.remove('hidden','err'); els.hardwareStatus.textContent = tr('hw_unload_qwen_ok'); }
  } catch {
    if (els.hardwareStatus) { els.hardwareStatus.classList.remove('hidden'); els.hardwareStatus.classList.add('err'); els.hardwareStatus.textContent = tr('hw_unload_qwen_err'); }
  }
}

els.hardwareUnloadQwenBtn && els.hardwareUnloadQwenBtn.addEventListener('click', unloadQwenGpu);

if (els.aiDescribeModelSelect) {
  els.aiDescribeModelSelect.addEventListener('change', async () => {
    const nextModel = normalizeAiDescribeModel(els.aiDescribeModelSelect.value);
    const currentModel = normalizeAiDescribeModel(state.aiDescribeModel || 'light');
    if (nextModel === currentModel) {
      updateAiDescribeModelSelect();
      return;
    }

    if (state.aiDescribeAutoEnabled || state.aiDescribeRunning) {
      state.aiDescribePendingModel = nextModel;
      openAiScopeModal('describe_model');
      return;
    }

    await setAiDescribeModel(nextModel, 'new');
  });
}

// Faces indexing controls
document.getElementById('facesRetryMissing')?.addEventListener('click', () => startFacesIndex('missing'));

let memoryStatusPending = false;
async function pollMemoryStatus() {
  const label = document.getElementById('memoryBudgetStatus');
  if (!label || memoryStatusPending) return;
  memoryStatusPending = true;
  try {
    const response = await fetch('/api/memory/status', {cache: 'no-store', signal: AbortSignal.timeout(6000)});
    if (!response.ok) throw new Error('RAM-status unavailable');
    const memory = await response.json();
    label.hidden = !memory.enabled;
    const gib = value => (Number(value || 0) / 1073741824).toFixed(2);
    label.textContent = !memory.ok
      ? `RAM: afventer sikker måling · ${memory.error || ''}`
      : memory.mode === 'host_global'
        ? `RAM: Hele FjordHub ${gib(memory.used_bytes)} / ${gib(memory.total_bytes)} GiB · reserve ${gib(memory.reserve_bytes)} GiB · reserveret til job ${gib(memory.reserved_bytes)} GiB · ledig jobplads ${gib(memory.available_bytes)} GiB${memory.pressure ? ' · afventer RAM' : ''}`
        : `RAM: Hele FjordHub ${gib(memory.used_bytes)} / ${gib(memory.total_bytes)} GiB · reserve ${gib(memory.reserve_bytes)} GiB · afventer opdateret RAM-styring`;
  } catch {
    label.textContent = 'RAM: kunne ikke hente en aktuel måling';
  } finally {
    memoryStatusPending = false;
  }
}

async function pollFacesStatus() {
  const videoRevision = state.facesVideoRevision || 0;
  const intervalRevision = state.facesVideoIntervalRevision || 0;
  try {
    const r = await fetch('/api/faces/status');
    const s = await r.json();
    state.facesRunning = !!(s && s.ok && s.running);
    const missingButton = document.getElementById('facesRetryMissing');
    if (missingButton) {
      const missing = Number(s?.coverage?.missing || 0);
      missingButton.disabled = !s?.ok || state.facesRunning || missing === 0;
      missingButton.textContent = `Genkør manglende (${missing})`;
    }
    state.facesAutoEnabled = !!(s && s.ok && s.auto_index);
    if (s?.ok && !state.facesVideoSaving && videoRevision === (state.facesVideoRevision || 0) && els.facesVideoToggle) {
      state.facesVideoEnabled = s.video_index !== false;
      els.facesVideoToggle.checked = state.facesVideoEnabled;
      els.facesVideoToggle.disabled = false;
    }
    if (s?.ok && Number.isFinite(s.video_interval_seconds) && els.facesVideoInterval && intervalRevision === (state.facesVideoIntervalRevision || 0)) {
      if (!state.facesVideoIntervalDirty && !state.facesVideoIntervalSaving) {
        els.facesVideoInterval.value = s.video_interval_seconds;
      }
      els.facesVideoInterval.disabled = !!state.facesVideoIntervalSaving;
      els.facesVideoIntervalSave.disabled = !!state.facesVideoIntervalSaving;
      document.getElementById('facesVideoIntervalHint').textContent = tr('faces_video_interval_hint').replace('{count}', s.video_max_frames);
    }
    state.facesRuntime = String((s && s.runtime && (s.runtime.faces || s.runtime.ai)) || 'unknown');
    updateFacesToggleButton();
    updateRuntimeIndicator(els.aiFacesRuntime, state.facesRuntime);
    if (els.facesStatus) {
      const run = s && s.running ? (s.waiting || tr('status_running')) : tr('status_stopped');
      const source = (!s.running && s.last) ? s.last : s;
      const processed = Number(source && source.processed) || 0;
      const total = Number(source && source.total) || 0;
      const coverage = (s && s.coverage && typeof s.coverage === 'object') ? s.coverage : null;
      const coverageTotal = Number(coverage && coverage.total) || 0;
      const coverageIndexed = Number(coverage && coverage.indexed) || 0;
      const coverageMissing = Number(coverage && coverage.missing) || 0;
      const facesFound = Number(coverage && coverage.faces) || 0;
      const coverageText = coverage
        ? ` · ${tr('status_library_label')} ${coverageIndexed}/${coverageTotal} · ${tr('status_missing_label')} ${coverageMissing} · ${tr('status_faces_found_label')} ${facesFound}`
        : '';
      els.facesStatus.textContent = `${tr('status_faces_prefix')}: ${run} · ${tr('status_processed_label')} ${processed}/${total}${coverageText}`;
    }
    if (s && s.running) {
      // While faces are indexing, refresh People view incrementally when progress increases
      try {
        const source = (!s.running && s.last) ? s.last : s;
        const processed = Number(source && source.processed) || 0;
        const now = Date.now();
        if (!Number.isNaN(processed)) {
          const lastProc = Number(state._facesProcessed || 0);
          const lastAt = Number(state._facesAutoRefreshAt || 0);
          if (processed > lastProc && (now - lastAt) > 1200) {
            state._facesProcessed = processed;
            state._facesAutoRefreshAt = now;
            if (state.view === 'personer') {
              if (state.personView && state.personView.mode === 'photos' && state.personView.personId) {
                // Refresh current person's photos if viewing a person
                loadPersonPhotos(state.personView.personId, state.personView.personName);
              } else {
                // Refresh the People list so new thumbs appear without manual reload
                loadPeople();
              }
            }
          }
        }
      } catch {}
      setTimeout(pollFacesStatus, 1500);
    } else {
      // refresh lists when done
      if (state.view === 'personer') loadPeople();
      else loadPhotos();
    }
  } catch {
    state.facesRunning = false;
    state.facesAutoEnabled = false;
    state.facesRuntime = 'unknown';
    updateFacesToggleButton();
    updateRuntimeIndicator(els.aiFacesRuntime, state.facesRuntime);
    if (els.facesStatus) els.facesStatus.textContent = `${tr('status_faces_prefix')}: ${tr('status_dash')}`;
  }
}

async function startFacesIndex(scope = 'all') {
  try {
    showStatus(tr('faces_starting'), 'ok');
    const url = `/api/faces/index?scope=${['new', 'missing'].includes(scope) ? scope : 'all'}`;
    const res = await fetch(url, { method: 'POST' });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      showStatus(data && data.error ? data.error : tr('faces_start_failed'), 'err');
      return;
    }
    state.facesAutoEnabled = true;
    state.facesRunning = !!(data && data.running);
    updateFacesToggleButton();
    if (scope === 'new') {
      showStatus(tr('faces_enabled_new_uploads'), 'ok');
    } else {
      showStatus(tr('faces_started_bg'), 'ok');
    }
    pollFacesStatus();
  } catch (e) {
    showStatus(tr('faces_start_error'), 'err');
  }
}

async function stopFacesIndex() {
  try {
    const res = await fetch('/api/faces/stop', { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || data.ok === false) {
      showStatus(tr('faces_stop_failed'), 'err');
      return;
    }
    showStatus(tr('faces_stopped'), 'ok');
    state.facesAutoEnabled = false;
    state.facesRunning = false;
    updateFacesToggleButton();
    pollFacesStatus();
  } catch {
    showStatus(tr('faces_stop_error'), 'err');
  }
}

els.facesVideoInterval?.addEventListener('input', () => {
  state.facesVideoIntervalDirty = true;
  document.getElementById('facesVideoIntervalFeedback').textContent = '';
});
els.facesVideoIntervalSave?.addEventListener('click', async () => {
  const field = els.facesVideoInterval;
  field.required = true;
  if (!field.reportValidity()) return;
  state.facesVideoIntervalRevision = (state.facesVideoIntervalRevision || 0) + 1;
  state.facesVideoIntervalSaving = true;
  field.disabled = true;
  els.facesVideoIntervalSave.disabled = true;
  const feedback = document.getElementById('facesVideoIntervalFeedback');
  try {
    const response = await fetch('/api/settings/faces-video', {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({interval_seconds: Number(field.value)})
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error('Save failed');
    field.value = result.interval_seconds;
    state.facesVideoIntervalDirty = false;
    feedback.textContent = tr('faces_video_interval_saved');
  } catch {
    feedback.textContent = tr('faces_video_save_error');
  } finally {
    state.facesVideoIntervalSaving = false;
    field.disabled = false;
    els.facesVideoIntervalSave.disabled = false;
  }
});

els.facesVideoToggle?.addEventListener('change', async () => {
  state.facesVideoRevision = (state.facesVideoRevision || 0) + 1;
  const enabled = els.facesVideoToggle.checked;
  state.facesVideoSaving = true;
  els.facesVideoToggle.disabled = true;
  try {
    const response = await fetch('/api/settings/faces-video', {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({enabled})
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error('Save failed');
    state.facesVideoEnabled = result.enabled;
  } catch {
    showStatus(tr('faces_video_save_error'), 'err');
  } finally {
    els.facesVideoToggle.checked = state.facesVideoEnabled;
    state.facesVideoSaving = false;
    els.facesVideoToggle.disabled = false;
  }
  pollFacesStatus();
});

if (els.facesToggle) {
  els.facesToggle.addEventListener('change', async () => {
    if (els.facesToggle.checked) {
      openAiScopeModal('faces');
      return;
    }
    await stopFacesIndex();
  });
}

async function pollAiStatus() {
  try {
    const r = await fetch('/api/ai/status');
    const s = await r.json();
    state.aiRunning = !!(s && s.ok && s.running);
    state.aiAutoEnabled = !!(s && s.ok && s.auto_ingest);
    const coverage = (s && s.coverage && typeof s.coverage === 'object') ? s.coverage : null;
    state.aiCoverageTotal = Number(coverage && coverage.total) || 0;
    state.aiCoverageEmbedded = Number(coverage && coverage.embedded) || 0;
    state.aiCoverageMissing = Number(coverage && coverage.missing) || 0;
    state.aiRuntime = String((s && s.runtime && s.runtime.ai) || 'unknown');
    updateAiToggleButton();
    updateRuntimeIndicator(els.aiEmbedRuntime, state.aiRuntime);
    if (els.aiStatus) {
      if (!s || !s.ok) { els.aiStatus.textContent = `${tr('status_ai_prefix')}: ${tr('status_dash')}`; }
      else {
        const run = s.running ? tr('status_running') : tr('status_stopped');
        const source = (!s.running && s.last) ? s.last : s;
        const embedded = Number(source && source.embedded) || 0;
        const total = Number(source && source.total) || 0;
        const failed = Number(source && source.failed) || 0;
        const coverageTotal = Number(coverage && coverage.total) || 0;
        const coverageEmbedded = Number(coverage && coverage.embedded) || 0;
        const coverageMissing = Number(coverage && coverage.missing) || 0;
        const coverageText = coverage
          ? ` · ${tr('status_library_label')} ${coverageEmbedded}/${coverageTotal} · ${tr('status_missing_label')} ${coverageMissing}`
          : '';
        els.aiStatus.textContent = `${tr('status_ai_prefix')}: ${run} · ${tr('status_embedded_label')} ${embedded}/${total} · ${tr('status_errors_label')} ${failed}${coverageText}`;
      }
    }
    updateSimilarMethodAvailability();
  } catch {
    state.aiRunning = false;
    state.aiAutoEnabled = false;
    state.aiRuntime = 'unknown';
    updateAiToggleButton();
    updateRuntimeIndicator(els.aiEmbedRuntime, state.aiRuntime);
    if (els.aiStatus) els.aiStatus.textContent = `${tr('status_ai_prefix')}: ${tr('status_dash')}`;
    updateSimilarMethodAvailability();
  }
  // Poll mens der kører noget
  try {
    const r2 = await fetch('/api/ai/status');
    const s2 = await r2.json();
    if (s2 && s2.running) setTimeout(pollAiStatus, 1200);
  } catch {}
}

async function pollAiDescribeStatus() {
  try {
    const r = await fetch('/api/ai/describe/status');
    const s = await r.json();
    state.aiDescribeRunning = !!(s && s.ok && s.running);
    state.aiDescribeStopping = !!(s && s.ok && s.stopping);
    if (!state.aiDescribeStopping) state.aiDescribeForceStopPending = false;
    state.aiDescribeAutoEnabled = !!(s && s.ok && s.auto_ingest);
    state.aiDescribeModel = normalizeAiDescribeModel(s && s.model);
    if (s && s.external) applyAiExternalSettings(s.external);
    state.aiDescribeRuntime = String((s && s.runtime && (s.runtime.describe || s.runtime.ai)) || state.aiRuntime || 'unknown');
    updateAiDescribeModelSelect();
    updateAiDescribeToggleButton();
    updateRuntimeIndicator(els.aiDescribeRuntime, state.aiDescribeRuntime);
    if (els.aiDescribeStatus) {
      if (!s || !s.ok) {
        els.aiDescribeStatus.textContent = `${tr('status_ai_desc_prefix')}: ${tr('status_dash')}`;
      } else {
        const run = s.stopping ? tr('status_stopping') : (s.running ? tr('status_running') : tr('status_stopped'));
        const source = (!s.running && s.last) ? s.last : s;
        const described = Number(source && source.described) || 0;
        const total = Number(source && source.total) || 0;
        const failed = Number(source && source.failed) || 0;
        if (state.aiDescExternalEnabled) {
          const pending = Number(state.aiDescExternalPending || 0);
          const extTotal = Number(state.aiDescExternalTotal || total || 0);
          const extDone = Number(state.aiDescExternalDescribed || described || 0);
          els.aiDescribeStatus.textContent = `${tr('status_ai_desc_prefix')}: ${tr('ai_desc_external_enabled')} · ${tr('ai_desc_external_pending_label')} ${pending} · ${tr('status_described_label')} ${extDone}/${extTotal}`;
        } else {
          const modelLabel = (state.aiDescribeModel === 'qwen') ? tr('ai_desc_model_qwen') : tr('ai_desc_model_light');
          els.aiDescribeStatus.textContent = `${tr('status_ai_desc_prefix')}: ${run} · ${tr('status_model_label')} ${modelLabel} · ${tr('status_described_label')} ${described}/${total} · ${tr('status_errors_label')} ${failed}`;
        }
      }
    }
  } catch {
    state.aiDescribeRunning = false;
    state.aiDescribeStopping = false;
    state.aiDescribeForceStopPending = false;
    state.aiDescribeAutoEnabled = false;
    state.aiDescribeRuntime = 'unknown';
    updateAiDescribeToggleButton();
    updateRuntimeIndicator(els.aiDescribeRuntime, state.aiDescribeRuntime);
    if (els.aiDescribeStatus) els.aiDescribeStatus.textContent = `${tr('status_ai_desc_prefix')}: ${tr('status_dash')}`;
  }
  try {
    const r2 = await fetch('/api/ai/describe/status');
    const s2 = await r2.json();
    if (s2 && s2.running) setTimeout(pollAiDescribeStatus, 1200);
  } catch {}
}

// Start med at vise status hvis noget kører allerede
pollAiStatus();
pollAiDescribeStatus();
pollFacesStatus();
pollMemoryStatus();
setInterval(pollMemoryStatus, 5000);
updateScanButton();
els.toggleRawBtn.addEventListener("click", () => {
  const hidden = els.rawMeta.classList.toggle("hidden");
  els.toggleRawBtn.textContent = hidden ? tr('raw_meta_show') : tr('raw_meta_hide');
});
els.favoriteBtn.addEventListener("click", toggleFavorite);

// Date edit interactions
// Small floating popovers (date/uploader edit) are anchored via position:fixed with
// viewport coordinates computed in JS — but .detail-panel animates with `transform`,
// which per the CSS spec makes it the containing block for any position:fixed
// descendant. That silently broke the coordinates (popover renders offset by the
// panel's own position and gets clipped by its overflow:auto). Reparenting to
// document.body while open — same technique already used for the GPS editor —
// escapes that transformed ancestor so the fixed positioning works as intended.
const _floatingPopoverOrigin = new WeakMap();

function openFloatingPopover(wrapEl, anchorBtn) {
  if (!wrapEl || !anchorBtn) return;
  if (!_floatingPopoverOrigin.has(wrapEl)) {
    _floatingPopoverOrigin.set(wrapEl, { parent: wrapEl.parentElement, next: wrapEl.nextElementSibling });
  }
  try { document.body.appendChild(wrapEl); } catch {}
  wrapEl.classList.remove('hidden');
  wrapEl.classList.add('floating');
  try {
    const r = anchorBtn.getBoundingClientRect();
    const w = Math.min(420, Math.max(300, window.innerWidth - 24));
    let left = r.right - w;
    const margin = 12;
    if (left < margin) left = margin;
    if (left + w > window.innerWidth - margin) left = window.innerWidth - margin - w;
    wrapEl.style.width = w + 'px';
    wrapEl.style.left = left + 'px';
    wrapEl.style.top = (r.bottom + 8) + 'px';
    wrapEl.style.zIndex = '100000';
  } catch {}
}

function closeFloatingPopover(wrapEl) {
  if (!wrapEl) return;
  wrapEl.classList.add('hidden');
  wrapEl.classList.remove('floating');
  wrapEl.style.left = '';
  wrapEl.style.top = '';
  const origin = _floatingPopoverOrigin.get(wrapEl);
  if (origin && origin.parent) {
    try {
      if (origin.next && origin.next.parentElement === origin.parent) origin.parent.insertBefore(wrapEl, origin.next);
      else origin.parent.appendChild(wrapEl);
    } catch {}
  }
}

if (els.editDateBtn) {
  els.editDateBtn.addEventListener('click', () => {
    openFloatingPopover(els.dateEditWrap, els.editDateBtn);
    try {
      const row = els.editDateBtn.closest('.detail-row');
      if (row) row.classList.add('popover-open');
    } catch {}
  });
}
if (els.dateCancelBtn) {
  els.dateCancelBtn.addEventListener('click', () => {
    closeFloatingPopover(els.dateEditWrap);
    try {
      const row = els.editDateBtn.closest('.detail-row');
      if (row) row.classList.remove('popover-open');
    } catch {}
  });
}
if (els.dateSaveBtn) {
  els.dateSaveBtn.addEventListener('click', async () => {
    if (!state.selectedId || !els.dateInput) return;
    const v = els.dateInput.value;
    if (!v) return;
    try {
      const res = await fetch(`/api/photos/${state.selectedId}/captured-at`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ captured_at: v })});
      const data = await res.json();
      if (!res.ok || !data.ok) { showStatus(data.error || tr('date_update_failed'), 'err'); return; }
      const item = data.item;
      const idx = state.items.findIndex(i => i.id === item.id);
      if (idx >= 0) state.items[idx] = item;
      showStatus(tr('date_updated'), 'ok');
      renderGrid();
      setDetail(item);
      closeFloatingPopover(els.dateEditWrap);
      try {
        const row = els.editDateBtn.closest('.detail-row');
        if (row) row.classList.remove('popover-open');
      } catch {}
    } catch (e) {
      showStatus(tr('update_error'), 'err');
    }
  });
}

// Uploader (uploaded_by) edit interactions — admin only
if (els.editUploaderBtn) {
  els.editUploaderBtn.addEventListener('click', () => {
    openFloatingPopover(els.uploaderEditWrap, els.editUploaderBtn);
    try { els.uploaderInput && els.uploaderInput.focus(); } catch {}
    try {
      const row = els.editUploaderBtn.closest('.detail-row');
      if (row) row.classList.add('popover-open');
    } catch {}
  });
}
if (els.uploaderCancelBtn) {
  els.uploaderCancelBtn.addEventListener('click', () => {
    closeFloatingPopover(els.uploaderEditWrap);
    try {
      const row = els.editUploaderBtn.closest('.detail-row');
      if (row) row.classList.remove('popover-open');
    } catch {}
  });
}
if (els.uploaderSaveBtn) {
  els.uploaderSaveBtn.addEventListener('click', async () => {
    if (!state.selectedId || !els.uploaderInput) return;
    const v = els.uploaderInput.value;
    try {
      const res = await fetch(`/api/photos/${state.selectedId}/uploader`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ uploaded_by: v })});
      const data = await res.json();
      if (!res.ok || !data.ok) { showStatus(data.error || tr('uploader_update_failed'), 'err'); return; }
      const item = data.item;
      const idx = state.items.findIndex(i => i.id === item.id);
      if (idx >= 0) state.items[idx] = item;
      showStatus(tr('uploader_updated'), 'ok');
      renderGrid();
      setDetail(item);
      closeFloatingPopover(els.uploaderEditWrap);
      try {
        const row = els.editUploaderBtn.closest('.detail-row');
        if (row) row.classList.remove('popover-open');
      } catch {}
    } catch (e) {
      showStatus(tr('update_error'), 'err');
    }
  });
}

function selectedWeatherItem() {
  const sid = Number(state.selectedId || 0);
  if (!sid) return null;
  return (state.items || []).find(i => Number(i.id) === sid) || null;
}

if (els.detailWeatherBtn) {
  els.detailWeatherBtn.addEventListener('click', async () => {
    const item = selectedWeatherItem();
    if (item) await fetchWeatherForItem(item, { force: true, silent: false });
  });
}

if (els.viWeatherBtn) {
  els.viWeatherBtn.addEventListener('click', async () => {
    let item = selectedWeatherItem();
    try {
      const viewerItems = getViewerItems();
      item = viewerItems[state.selectedIndex] || item;
    } catch {}
    if (item) await fetchWeatherForItem(item, { force: true, silent: false });
  });
}

// --- GPS editor (MapLibre) ---
let gpsMap = null;
let gpsMarker = null;
let gpsLat = null;
let gpsLon = null;
let gpsPrevParent = null;
let gpsPrevNext = null;
let gpsBackdrop = null;
let gpsEarthOn = true;
let gpsSearchTimer = null;

function initGpsMap(item) {
  if (!els.gpsMapEl) return;
  if (typeof window.maplibregl === 'undefined') {
    if (els.gpsCoordText) els.gpsCoordText.textContent = 'Kunne ikke indlaese kort.';
    return;
  }
  if (!gpsMap) {
    gpsMap = new maplibregl.Map({
      container: els.gpsMapEl,
      style: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
      center: [10,56], zoom: 4, attributionControl: false,
    });
    gpsMap.addControl(new maplibregl.NavigationControl({ showCompass:false }), 'top-right');
    gpsMap.on('click', (e)=> setGpsPoint(e.lngLat.lng, e.lngLat.lat));
    try { gpsMap.on('load', ()=> { gpsMap.getCanvas().style.cursor='crosshair'; }); } catch{}
  }
  ensureEarthLayer();
  ensurePickLayer();
  try { if (gpsMap.getLayer('esri')) gpsMap.setLayoutProperty('esri','visibility', gpsEarthOn ? 'visible' : 'none'); } catch{}
  applySatelliteLabelMode();
  if (item && item.gps_lon != null && item.gps_lat != null) {
    setGpsPoint(Number(item.gps_lon), Number(item.gps_lat), { fly:true });
  } else {
    if (gpsMarker) { gpsMarker.remove(); gpsMarker=null; }
    gpsLat=gpsLon=null;
    if (els.gpsCoordText) els.gpsCoordText.textContent = 'Klik på kortet for at vælge';
    try { gpsMap.jumpTo({ center:[10,56], zoom:4 }); } catch {}
  }
}
function ensureEarthLayer(){
  if (!gpsMap) return;
  const add = ()=>{
    try {
      if (!gpsMap.getSource('esri')) {
        gpsMap.addSource('esri', { type:'raster', tiles:['https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'], tileSize:256, attribution:'Esri' });
      }
      if (!gpsMap.getLayer('esri')) {
        // Insert raster below first symbol (labels) layer so labels stay on top
        let beforeId = null;
        try {
          const layers = gpsMap.getStyle().layers || [];
          for (const lyr of layers) { if (lyr.type === 'symbol') { beforeId = lyr.id; break; } }
        } catch {}
        gpsMap.addLayer({ id:'esri', type:'raster', source:'esri', layout:{ visibility: gpsEarthOn ? 'visible' : 'none' } }, beforeId || undefined);
      } else {
        gpsMap.setLayoutProperty('esri','visibility', gpsEarthOn ? 'visible' : 'none');
      }
      applySatelliteLabelMode();
    } catch(e){}
  };
  try { if (gpsMap.isStyleLoaded()) add(); else gpsMap.once('load', add); } catch { add(); }
}

// Keep only labels (symbol layers) above satellite and make text black
function applySatelliteLabelMode(){
  if (!gpsMap) return;
  try {
    const style = gpsMap.getStyle(); if (!style || !style.layers) return;
    let hasEarthLayer = false;
    try { hasEarthLayer = !!gpsMap.getLayer('esri'); } catch {}
    const useSatellite = !!gpsEarthOn && hasEarthLayer;
    for (const lyr of style.layers) {
      const id = lyr.id; const tp = lyr.type;
      if (id === 'pickCircle') {
        try { gpsMap.setLayoutProperty(id, 'visibility', 'visible'); } catch {}
        continue;
      }
      if (id === 'esri') {
        try { gpsMap.setLayoutProperty(id, 'visibility', useSatellite ? 'visible' : 'none'); } catch {}
        continue;
      }
      if (tp && tp !== 'symbol') {
        try { gpsMap.setLayoutProperty(id, 'visibility', useSatellite ? 'none' : 'visible'); } catch {}
      } else if (tp === 'symbol') {
        try { gpsMap.setLayoutProperty(id, 'visibility', 'visible'); } catch {}
        if (useSatellite) {
          try { gpsMap.setPaintProperty(id, 'text-color', '#000000'); } catch {}
          try { gpsMap.setPaintProperty(id, 'text-halo-color', '#ffffff'); } catch {}
          try { gpsMap.setPaintProperty(id, 'text-halo-width', 0.8); } catch {}
        }
      }
    }
  } catch {}
}
function setGpsPoint(lon, lat, opts={}){
  gpsLat=lat; gpsLon=lon;
  if (els.gpsCoordText) els.gpsCoordText.textContent = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
  // Update circle layer data for precise rendering (no DOM transform issues)
  try {
    const src = gpsMap.getSource('pick');
    if (src) {
      src.setData({ type:'FeatureCollection', features:[{ type:'Feature', geometry:{ type:'Point', coordinates:[lon,lat] } }] });
    }
  } catch {}
  // Tilføj eller flyt markør på kortet
  try {
    if (gpsMarker) { gpsMarker.remove(); gpsMarker = null; }
    gpsMarker = new maplibregl.Marker({ color: '#d00', draggable: false })
      .setLngLat([lon, lat])
      .addTo(gpsMap);
  } catch {}
  if (opts.fly) { try { gpsMap.jumpTo({ center:[lon,lat], zoom:11 }); } catch {} }
}
if (els.editGpsBtn) {
  els.editGpsBtn.addEventListener('click', async () => {
    // Safety: remove any stray backdrops before opening
    try { document.querySelectorAll('.modal-backdrop[data-ephemeral="1"]').forEach(el=>{ if(el.parentElement) el.parentElement.removeChild(el); }); } catch{}
    if (els.gpsEditWrap) {
      // Reparent to body and show centered modal with backdrop
      try { gpsPrevParent = els.gpsEditWrap.parentElement; gpsPrevNext = els.gpsEditWrap.nextElementSibling; document.body.appendChild(els.gpsEditWrap); } catch {}
      if (!gpsBackdrop) {
        gpsBackdrop = document.createElement('div');
        gpsBackdrop.className = 'modal-backdrop';
        gpsBackdrop.setAttribute('data-ephemeral', '1');
        gpsBackdrop.addEventListener('click', (e)=> { if (e.target === gpsBackdrop && els.gpsCancelBtn) els.gpsCancelBtn.click(); });
      }
      document.body.appendChild(gpsBackdrop);
      // place modal inside backdrop (centered via flex)
      gpsBackdrop.appendChild(els.gpsEditWrap);
      els.gpsEditWrap.classList.remove('hidden');
      els.gpsEditWrap.classList.add('gps-modal');
      gpsBackdrop.classList.add('active');
      const mapReady = await ensureMaplibre();
      if (!mapReady || typeof window.maplibregl === 'undefined') {
        if (els.gpsCoordText) els.gpsCoordText.textContent = 'Kunne ikke indlaese kort.';
        return;
      }
      const item = state.items.find(i => i.id === state.selectedId);
      initGpsMap(item);
      // Ensure correct size/transform after showing modal (fixes wrong click coords)
      try {
        if (gpsMap) {
          // resize now and on next frame
          gpsMap.resize();
          requestAnimationFrame(()=>{ try { gpsMap.resize(); } catch{} });
        }
      } catch {}
    }
  });
}
if (els.gpsCancelBtn) {
  els.gpsCancelBtn.addEventListener('click', ()=>{
    if (els.gpsEditWrap) { els.gpsEditWrap.classList.add('hidden'); els.gpsEditWrap.classList.remove('floating'); els.gpsEditWrap.classList.remove('gps-modal');
      try { if (gpsPrevParent) { if (gpsPrevNext) gpsPrevParent.insertBefore(els.gpsEditWrap, gpsPrevNext); else gpsPrevParent.appendChild(els.gpsEditWrap); } } catch {}
      try { if (gpsBackdrop) gpsBackdrop.classList.remove('active'); } catch{}
      try { if (gpsBackdrop && gpsBackdrop.parentElement) gpsBackdrop.parentElement.removeChild(gpsBackdrop); } catch{}
      gpsBackdrop = null;
    }
  });
}
if (els.gpsSaveBtn) {
  els.gpsSaveBtn.addEventListener('click', async ()=>{
    if (!state.selectedId || gpsLat==null || gpsLon==null) return;
    try {
      const res = await fetch(`/api/photos/${state.selectedId}/gps`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ lat: gpsLat, lon: gpsLon })});
      const data = await res.json();
      if (!res.ok || !data.ok) { showStatus(data.error || tr('gps_update_failed'), 'err'); return; }
      const item = data.item; const idx = state.items.findIndex(i => i.id === item.id); if (idx>=0) state.items[idx]=item;
      showStatus(tr('gps_updated'), 'ok'); renderGrid(); setDetail(item);
      if (els.gpsEditWrap) { els.gpsEditWrap.classList.add('hidden'); els.gpsEditWrap.classList.remove('floating'); els.gpsEditWrap.classList.remove('gps-modal');
        try { if (gpsPrevParent) { if (gpsPrevNext) gpsPrevParent.insertBefore(els.gpsEditWrap, gpsPrevNext); else gpsPrevParent.appendChild(els.gpsEditWrap); } } catch {}
        try { if (gpsBackdrop) gpsBackdrop.classList.remove('active'); } catch{}
        try { if (gpsBackdrop && gpsBackdrop.parentElement) gpsBackdrop.parentElement.removeChild(gpsBackdrop); } catch{}
        gpsBackdrop = null;
      }
    } catch(e){ showStatus(tr('update_error'), 'err'); }
  });
}

function ensurePickLayer(){
  if (!gpsMap) return;
  const add = ()=>{
    try {
      if (!gpsMap.getSource('pick')) {
        gpsMap.addSource('pick', { type:'geojson', data:{ type:'FeatureCollection', features:[] } });
      }
      if (!gpsMap.getLayer('pickCircle')) {
        gpsMap.addLayer({ id:'pickCircle', type:'circle', source:'pick', paint: { 'circle-radius': 6, 'circle-color':'#5b8cff', 'circle-stroke-color':'#ffffff', 'circle-stroke-width': 2 } });
      }
    } catch(e){}
  };
  try { if (gpsMap.isStyleLoaded()) add(); else gpsMap.once('load', add); } catch { add(); }
}

// --- Address search (Nominatim) ---
async function searchAddress(q){
  q = (q || '').trim();
  if (!els.gpsSearchList) return;
  if (!q) { els.gpsSearchList.classList.add('hidden'); els.gpsSearchList.innerHTML=''; return; }
  try{
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&accept-language=da&q=${encodeURIComponent(q)}`;
    const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
    const data = await res.json();
    if (!Array.isArray(data)) { els.gpsSearchList.classList.add('hidden'); return; }
    const html = data.map(r=>`<div class="gps-result-item" data-lat="${r.lat}" data-lon="${r.lon}">${(r.display_name||'').replaceAll('<','&lt;')}</div>`).join('');
    els.gpsSearchList.innerHTML = html || '<div class="gps-result-item">Ingen resultater</div>';
    els.gpsSearchList.classList.remove('hidden');
    els.gpsSearchList.querySelectorAll('.gps-result-item').forEach(it=>{
      it.addEventListener('click', ()=>{
        const lat = parseFloat(it.getAttribute('data-lat'));
        const lon = parseFloat(it.getAttribute('data-lon'));
        setGpsPoint(lon, lat, { fly:true });
        els.gpsSearchList.classList.add('hidden');
      });
    });
  } catch{
    els.gpsSearchList.classList.add('hidden');
  }
}

if (els.gpsSearchInput){
  els.gpsSearchInput.addEventListener('input', ()=>{
    const q = els.gpsSearchInput.value;
    if (gpsSearchTimer) clearTimeout(gpsSearchTimer);
    gpsSearchTimer = setTimeout(()=> searchAddress(q), 350);
  });
}
// Earth overlay toggle
if (els.gpsEarthBtn) {
  els.gpsEarthBtn.addEventListener('click', ()=>{
    gpsEarthOn = !gpsEarthOn;
    if (els.gpsEarthBtn) els.gpsEarthBtn.classList.toggle('toggled', gpsEarthOn);
    ensureEarthLayer();
    try { if (gpsMap && gpsMap.getLayer('esri')) gpsMap.setLayoutProperty('esri','visibility', gpsEarthOn?'visible':'none'); } catch{}
  });
}

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", async () => {
    const targetView = btn.dataset.view;
    if (targetView === 'mapper') {
      state.mapperPath = '';
      state.folder = null;
    }
    await setView(targetView);
  });
});

if (els.profileLink) {
  els.profileLink.addEventListener('click', async (e) => {
    e.preventDefault();
    await renderProfilePanel();
    openProfileModal();
    document.body.classList.remove('drawer-open');
  });
}

if (els.mobileNavItems && els.mobileNavItems.length) {
  els.mobileNavItems.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const action = btn.dataset.mobileAction;
      if (action === 'navigate') {
        if (document.body.classList.contains('drawer-open')) closeDrawer();
        else openDrawer();
        return;
      }
      if (action === 'uploads') {
        ensureUploadMonitorRefs();
        const hidden = !els.uploadMonitor || els.uploadMonitor.classList.contains('hidden');
        if (hidden) {
          uploadUiState.collapsed = false;
          showUploadMonitor();
        } else {
          // Toggle detaljer: ét tryk minimerer/udfolder
          els.uploadMonitor.classList.toggle('collapsed');
        }
        return;
      }
      if (action === 'profile') {
        await renderProfilePanel();
        openProfileModal();
        closeDrawer();
        return;
      }
      if (action === 'view' && btn.dataset.view) {
        if (btn.dataset.view === 'mapper') {
          state.mapperPath = '';
          state.folder = null;
        }
        await setView(btn.dataset.view);
      }
    });
  });
}

if (els.profileModalClose) {
  els.profileModalClose.addEventListener('click', closeProfileModal);
}
if (els.profileModal) {
  els.profileModal.addEventListener('click', (e) => {
    if (e.target === els.profileModal) closeProfileModal();
  });
}
if (els.twofaModalClose) {
  els.twofaModalClose.addEventListener('click', closeTwofaModal);
}
if (els.twofaModal) {
  els.twofaModal.addEventListener('click', (e) => {
    if (e.target === els.twofaModal) closeTwofaModal();
  });
}
if (els.mapperCreateModalClose) {
  els.mapperCreateModalClose.addEventListener('click', () => closeMapperCreateModal());
}
if (els.mapperCreateModalCancel) {
  els.mapperCreateModalCancel.addEventListener('click', () => closeMapperCreateModal());
}
if (els.mapperCreateModalConfirm) {
  els.mapperCreateModalConfirm.addEventListener('click', async () => {
    await submitMapperFolderModal();
  });
}
if (els.mapperCreateModalInput) {
  els.mapperCreateModalInput.addEventListener('keydown', async (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      await submitMapperFolderModal();
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      closeMapperCreateModal();
    }
  });
}
if (els.mapperCreateModal) {
  els.mapperCreateModal.addEventListener('click', (e) => {
    if (e.target === els.mapperCreateModal) closeMapperCreateModal();
  });
}
if (els.mapperThumbnailPickerClose) {
  els.mapperThumbnailPickerClose.addEventListener('click', () => closeMapperThumbnailPickerModal());
}
if (els.mapperThumbnailPickerCancel) {
  els.mapperThumbnailPickerCancel.addEventListener('click', () => closeMapperThumbnailPickerModal());
}
if (els.mapperThumbnailPickerSave) {
  els.mapperThumbnailPickerSave.addEventListener('click', () => { saveMapperThumbnailPickerSelection(); });
}
if (els.mapperThumbnailPickerModal) {
  els.mapperThumbnailPickerModal.addEventListener('click', (e) => {
    if (e.target === els.mapperThumbnailPickerModal) closeMapperThumbnailPickerModal();
  });
}
if (els.mapperSharePasswordToggle) {
  els.mapperSharePasswordToggle.addEventListener('change', _syncMapperSharePasswordVisibility);
}
if (els.mapperShareModalClose) {
  els.mapperShareModalClose.addEventListener('click', () => closeMapperShareModal());
}
if (els.mapperShareModalCancel) {
  els.mapperShareModalCancel.addEventListener('click', () => closeMapperShareModal());
}
if (els.mapperShareModalConfirm) {
  els.mapperShareModalConfirm.addEventListener('click', async () => {
    await createMapperShareLink();
  });
}
if (els.mapperShareCopyBtn) {
  els.mapperShareCopyBtn.addEventListener('click', async () => {
    await copyMapperShareLink();
  });
}
if (els.mapperShareModal) {
  els.mapperShareModal.addEventListener('click', (e) => {
    if (e.target === els.mapperShareModal) closeMapperShareModal();
  });
}
if (els.sharedEditNeverToggle) {
  els.sharedEditNeverToggle.addEventListener('change', _syncSharedEditNeverToggle);
}
if (els.sharedEditPasswordToggle) {
  els.sharedEditPasswordToggle.addEventListener('change', _syncSharedEditPasswordToggle);
}
if (els.sharedEditModalClose) {
  els.sharedEditModalClose.addEventListener('click', closeSharedEditModal);
}
if (els.sharedEditModalCancel) {
  els.sharedEditModalCancel.addEventListener('click', closeSharedEditModal);
}
if (els.sharedEditModalSave) {
  els.sharedEditModalSave.addEventListener('click', async () => {
    await saveSharedEditModal();
  });
}
if (els.sharedEditModal) {
  els.sharedEditModal.addEventListener('click', (e) => {
    if (e.target === els.sharedEditModal) closeSharedEditModal();
  });
}

if (els.scanModalClose) {
  els.scanModalClose.addEventListener('click', closeScanModal);
}
if (els.scanModalCancel) {
  els.scanModalCancel.addEventListener('click', closeScanModal);
}
if (els.scanModalStart) {
  els.scanModalStart.addEventListener('click', async () => {
    closeScanModal();
    await scanLibrary();
  });
}
if (els.scanModal) {
  els.scanModal.addEventListener('click', (e) => {
    if (e.target === els.scanModal) closeScanModal();
  });
}
if (els.aiScopeModalClose) {
  els.aiScopeModalClose.addEventListener('click', closeAiScopeModal);
}
if (els.aiScopeModalCancel) {
  els.aiScopeModalCancel.addEventListener('click', closeAiScopeModal);
}
if (els.aiScopeModalNew) {
  els.aiScopeModalNew.addEventListener('click', async () => {
    const feature = state.aiScopePendingFeature;
    const pendingModel = state.aiDescribePendingModel;
    closeAiScopeModal();
    if (feature === 'faces') {
      await startFacesIndex('new');
    } else if (feature === 'describe_model') {
      await setAiDescribeModel(pendingModel, 'new');
    } else if (feature === 'describe') {
      await startAiDescribeIngest('new');
    } else {
      await startAiIngest('new');
    }
  });
}
if (els.aiScopeModalAll) {
  els.aiScopeModalAll.addEventListener('click', async () => {
    const feature = state.aiScopePendingFeature;
    const pendingModel = state.aiDescribePendingModel;
    closeAiScopeModal();
    if (feature === 'faces') {
      await startFacesIndex('all');
    } else if (feature === 'describe_model') {
      await setAiDescribeModel(pendingModel, 'all');
    } else if (feature === 'describe') {
      await startAiDescribeIngest('all');
    } else {
      await startAiIngest('all');
    }
  });
}
if (els.aiScopeModal) {
  els.aiScopeModal.addEventListener('click', (e) => {
    if (e.target === els.aiScopeModal) closeAiScopeModal();
  });
}
if (els.aiExternalModalClose) {
  els.aiExternalModalClose.addEventListener('click', closeAiExternalModal);
}
if (els.aiExternalModalCancel) {
  els.aiExternalModalCancel.addEventListener('click', closeAiExternalModal);
}
if (els.aiExternalModal) {
  els.aiExternalModal.addEventListener('click', (e) => {
    if (e.target === els.aiExternalModal) closeAiExternalModal();
  });
}
if (els.aiExternalModalSave) {
  els.aiExternalModalSave.addEventListener('click', async () => {
    const folders = collectAiExternalFoldersFromModal();
    await saveAiExternalSettings({ enabled: true, folders });
  });
}
if (els.aiExternalRotateTokenBtn) {
  els.aiExternalRotateTokenBtn.addEventListener('click', async () => {
    const folders = collectAiExternalFoldersFromModal();
    await saveAiExternalSettings({ enabled: !!state.aiDescExternalEnabled, folders, rotateToken: true });
  });
}
if (els.aiExternalCopyTokenBtn) {
  els.aiExternalCopyTokenBtn.addEventListener('click', copyAiExternalToken);
}
if (els.aiExternalLinksBtn) {
  els.aiExternalLinksBtn.addEventListener('click', async () => {
    await loadAiExternalLinks({ openModal: true });
  });
}
if (els.aiExternalLinksModalClose) {
  els.aiExternalLinksModalClose.addEventListener('click', () => els.aiExternalLinksModal && els.aiExternalLinksModal.classList.add('hidden'));
}
if (els.aiExternalLinksModalDone) {
  els.aiExternalLinksModalDone.addEventListener('click', () => els.aiExternalLinksModal && els.aiExternalLinksModal.classList.add('hidden'));
}
if (els.aiExternalLinksModal) {
  els.aiExternalLinksModal.addEventListener('click', (e) => {
    if (e.target === els.aiExternalLinksModal) els.aiExternalLinksModal.classList.add('hidden');
  });
}
if (els.aiExternalLinksList) {
  els.aiExternalLinksList.addEventListener('click', async (e) => {
    const copyBtn = e.target.closest('[data-ai-external-link-copy]');
    if (copyBtn) {
      const id = String(copyBtn.getAttribute('data-ai-external-link-copy') || '').trim();
      const link = (state.aiDescExternalLinks || []).find((item) => String(item.id || '') === id);
      await copyAiExternalText(link ? normalizeAiExternalLinkForDisplay(link.connection_url) : '', (message, kind) => showAiExternalLinksStatus(message, kind));
      return;
    }
    const deleteBtn = e.target.closest('[data-ai-external-link-delete]');
    if (deleteBtn) {
      await deleteAiExternalLink(deleteBtn.getAttribute('data-ai-external-link-delete'));
    }
  });
}

// Settings tabs switching
document.querySelectorAll('#settingsPanel .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (state.currentUser?.role !== 'admin') return;
    const tab = btn.dataset.tab;
    state.settingsTab = _normalizeSettingsTab(tab) || 'logs';
    // activate button
    document.querySelectorAll('#settingsPanel .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    // show panel
    document.querySelectorAll('#settingsPanel .tab-panel').forEach(p => {
      p.classList.toggle('hidden', p.dataset.tabpanel !== tab);
    });
    // lazy-load embedded admin panels
    if (tab === 'users') renderUsersPanel();
    if (tab === 'update') {
      loadAppUpdateStatus({ silent: true }).catch(() => {});
    }
    if (tab === 'ai') {
      loadAiPerformanceSettings();
      loadAiExternalSettings();
    }
    if (tab === 'upload_workflow') {
      loadUploadWorkflowSettings();
    }
    if (tab === 'file_types') {
      loadUploadFileTypeSettings();
    }
    if (tab === 'video') {
      loadVideoPlaybackSettings().catch(() => {});
    }
    if (tab === 'dns') {
      loadDnsSettings();
    }
    if (tab === 'shared') {
      loadDnsShares();
    }
    if (tab === 'tokens') {
      loadClientTokens();
    }
    if (tab === 'other') {
      loadDupeFolders().catch(() => {});
    }
    // Sync mobile selector when clicking desktop tabs
    try { const sel = document.getElementById('settingsTabSelect'); if (sel) sel.value = tab; } catch {}
    if (state.view === 'settings') _syncRouteStateToUrl();
  });
});

// Mobile tab selector → switch tab
(function(){
  const sel = document.getElementById('settingsTabSelect');
  if (!sel) return;
  sel.addEventListener('change', () => {
    try {
      const tab = sel.value;
      const btn = document.querySelector(`#settingsPanel .tab-btn[data-tab="${tab}"]`);
      if (btn) btn.click();
    } catch {}
  });
})();

if (els.dnsSaveBtn) {
  els.dnsSaveBtn.addEventListener('click', async () => {
    await saveDnsSettings();
  });
}
if (els.aiPerfSaveBtn) {
  els.aiPerfSaveBtn.addEventListener('click', async () => {
    await saveAiPerformanceSettings();
  });
}
if (els.uploadWorkflowSaveBtn) {
  els.uploadWorkflowSaveBtn.addEventListener('click', async () => {
    await saveUploadWorkflowSettings();
  });
}
if (els.fileTypeAddBtn) {
  els.fileTypeAddBtn.addEventListener('click', addUploadFileTypeFromInput);
}
if (els.fileTypeInput) {
  els.fileTypeInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addUploadFileTypeFromInput();
    }
  });
}
if (els.fileTypeResetBtn) {
  els.fileTypeResetBtn.addEventListener('click', () => {
    const data = state.uploadFileTypes || {};
    const defaults = Array.isArray(data.default_extensions) ? data.default_extensions.slice().sort() : [];
    if (!defaults.length) return;
    state.uploadFileTypes = { ...data, allowed_extensions: defaults };
    updateUploadFileTypeBlockedFromAllowed();
    showFileTypeStatus('');
    renderUploadFileTypeSettings();
  });
}
if (els.fileTypeSaveBtn) {
  els.fileTypeSaveBtn.addEventListener('click', async () => {
    await saveUploadFileTypeSettings();
  });
}
if (els.fileTypeAllowedList) {
  els.fileTypeAllowedList.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-file-type-remove]') : null;
    if (!btn) return;
    const ext = normalizeUploadFileExtension(btn.getAttribute('data-file-type-remove'));
    if (!ext || !state.uploadFileTypes) return;
    const allowed = (state.uploadFileTypes.allowed_extensions || []).filter((item) => item !== ext);
    state.uploadFileTypes = { ...state.uploadFileTypes, allowed_extensions: allowed };
    updateUploadFileTypeBlockedFromAllowed();
    showFileTypeStatus('');
    renderUploadFileTypeSettings();
  });
}
if (els.appUpdateCheckBtn) {
  els.appUpdateCheckBtn.addEventListener('click', async () => {
    await checkAppUpdate();
  });
}
if (els.appUpdateStartBtn) {
  els.appUpdateStartBtn.addEventListener('click', async () => {
    await startAppUpdate();
  });
}
if (els.appUpdateChoiceCleanupBtn) {
  els.appUpdateChoiceCleanupBtn.addEventListener('click', () => {
    closeAppUpdateChoiceModal(true);
  });
}
if (els.appUpdateChoiceFastBtn) {
  els.appUpdateChoiceFastBtn.addEventListener('click', () => {
    closeAppUpdateChoiceModal(false);
  });
}
if (els.appUpdateChoiceClose) {
  els.appUpdateChoiceClose.addEventListener('click', () => {
    closeAppUpdateChoiceModal(null);
  });
}
if (els.appUpdateChoiceModal) {
  els.appUpdateChoiceModal.addEventListener('click', (e) => {
    if (e.target === els.appUpdateChoiceModal || (e.target && e.target.classList && e.target.classList.contains('modal-backdrop'))) {
      closeAppUpdateChoiceModal(null);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.appUpdateChoiceModal.classList.contains('hidden')) {
      closeAppUpdateChoiceModal(null);
    }
  });
}
if (els.appUpdateAutoCheckToggle) {
  els.appUpdateAutoCheckToggle.addEventListener('change', () => {
    const nextState = { ...(state.appUpdate || {}), auto_check_enabled: !!els.appUpdateAutoCheckToggle.checked };
    applyAppUpdateSettingsUi(nextState);
    renderAppUpdateTabBadge(nextState);
  });
}
if (els.appUpdateSettingsSaveBtn) {
  els.appUpdateSettingsSaveBtn.addEventListener('click', async () => {
    await saveAppUpdateSettings();
  });
}
if (els.aiPerfPresetLow) {
  els.aiPerfPresetLow.addEventListener('click', async () => {
    applyAiPerfPreset('low');
    await saveAiPerformanceSettings();
  });
}
if (els.aiPerfPresetNormal) {
  els.aiPerfPresetNormal.addEventListener('click', async () => {
    applyAiPerfPreset('normal');
    await saveAiPerformanceSettings();
  });
}
if (els.aiPerfPresetFast) {
  els.aiPerfPresetFast.addEventListener('click', async () => {
    applyAiPerfPreset('fast');
    await saveAiPerformanceSettings();
  });
}
if (els.sharedLinksList) {
  els.sharedLinksList.addEventListener('click', async (e) => {
    const source = e.target;
    if (!(source instanceof Element)) return;
    const target = source.closest('button[data-share-copy], button[data-share-qr], button[data-share-edit], button[data-share-revoke], button[data-share-activate], button[data-share-extend], button[data-share-delete]');
    if (!(target instanceof HTMLElement) || !els.sharedLinksList.contains(target)) return;
    e.preventDefault();
    const copyId = Number(target.getAttribute('data-share-copy') || 0) || 0;
    if (copyId !== 0) {
      const item = Array.isArray(state.sharedLinks) ? state.sharedLinks.find((s) => Number(s.id || 0) === copyId) : null;
      await _copySharedLink(item && item.link ? String(item.link) : '');
      return;
    }
    const qrId = Number(target.getAttribute('data-share-qr') || 0) || 0;
    if (qrId !== 0) {
      const item = Array.isArray(state.sharedLinks) ? state.sharedLinks.find((s) => Number(s.id || 0) === qrId) : null;
      const link = item && item.link ? String(item.link) : '';
      if (link) await _downloadQrForLink(link, `share-${qrId}-qr.png`);
      return;
    }
    const editId = Number(target.getAttribute('data-share-edit') || 0) || 0;
    if (editId !== 0) {
      await openSharedEditModal(editId);
      return;
    }
    const revokeId = Number(target.getAttribute('data-share-revoke') || 0) || 0;
    if (revokeId !== 0) {
      await revokeDnsShare(revokeId);
      return;
    }
    const activateId = Number(target.getAttribute('data-share-activate') || 0) || 0;
    if (activateId !== 0) {
      await activateDnsShare(activateId);
      return;
    }
    const extendId = Number(target.getAttribute('data-share-extend') || 0) || 0;
    if (extendId !== 0) {
      await extendDnsShare(extendId);
      return;
    }
    const deleteId = Number(target.getAttribute('data-share-delete') || 0) || 0;
    if (deleteId !== 0) {
      await deleteDnsShare(deleteId);
    }
  });
}

els.mapperDeleteBtn && els.mapperDeleteBtn.addEventListener('click', deleteSelectedInMapper);
els.mapperCopyPhotosBtn?.addEventListener('click', () => openMapperMoveDialog('', Array.from(state.mapperSelectedPhotoIds || []), true));
els.mapperMovePhotosBtn?.addEventListener('click', () => openMapperMoveDialog('', Array.from(state.mapperSelectedPhotoIds || [])));
els.mapperSelectAllBtn && els.mapperSelectAllBtn.addEventListener('click', mapperSelectAll);
els.mapperClearBtn && els.mapperClearBtn.addEventListener('click', mapperClearSelection);
els.mapperDownloadBtn && els.mapperDownloadBtn.addEventListener('click', openDownloadModal);
els.mapperDownloadModalClose && els.mapperDownloadModalClose.addEventListener('click', closeDownloadModal);
els.downloadConvertedBtn && els.downloadConvertedBtn.addEventListener('click', ()=>{ startMapperDownloadFromModal('converted'); });
els.downloadOriginalBtn && els.downloadOriginalBtn.addEventListener('click', ()=>{ startMapperDownloadFromModal('original'); });
els.mapperDownloadMobileShareBtn && els.mapperDownloadMobileShareBtn.addEventListener('click', sharePreparedMobileDownloads);
els.mapperDownloadMobileFallbackBtn && els.mapperDownloadMobileFallbackBtn.addEventListener('click', downloadPreparedMobileFilesIndividually);
[els.downloadDateOriginal, els.downloadDateToday].forEach((input) => {
  if (!input) return;
  input.addEventListener('change', () => {
    _clearPreparedMobileDownloads();
    updateMapperDownloadHint();
  });
});
if (els.downloadTopStatusCancel) {
  els.downloadTopStatusCancel.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    cancelActiveMapperDownload();
  });
}
if (els.mapperDownloadModal) {
  els.mapperDownloadModal.addEventListener('click', (e) => {
    const t = e && e.target;
    if (t === els.mapperDownloadModal) { closeDownloadModal(); return; }
    if (t && t.classList && t.classList.contains('modal-backdrop')) closeDownloadModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (!e || e.key !== 'Escape') return;
  if (els.sharedEditModal && !els.sharedEditModal.classList.contains('hidden')) {
    closeSharedEditModal();
    return;
  }
  if (els.similarModal && !els.similarModal.classList.contains('hidden')) {
    closeSimilarModal();
    return;
  }
  if (els.mapperDownloadModal && !els.mapperDownloadModal.classList.contains('hidden')) closeDownloadModal();
});
els.mapperCancelBtn && els.mapperCancelBtn.addEventListener('click', () => setMapperEditMode(false));
bindFolderBackSwipe(els.mapperUpBtn, () => state.view === 'mapper' && !state.mapperEditMode && state.mapperPath);
els.mapperUpBtn && els.mapperUpBtn.addEventListener('click', async () => {
  const cur = String(state.mapperPath || '');
  if (!cur) return;
  const parts = cur.split('/').filter(Boolean);
  parts.pop();
  const parent = parts.join('/');
  await navigateMapperPath(parent);
});
if (els.mapperDropZone) {
  els.mapperDropZone.addEventListener('dragover', (e) => {
    if (state.view !== 'mapper') return;
    if (e.dataTransfer && e.dataTransfer.types && e.dataTransfer.types.includes('Files')) {
      e.preventDefault();
      els.mapperDropZone.classList.add('dragover');
    }
  });
  els.mapperDropZone.addEventListener('dragleave', () => {
    els.mapperDropZone.classList.remove('dragover');
  });
  els.mapperDropZone.addEventListener('drop', async (e) => {
    els.mapperDropZone.classList.remove('dragover');
    if (state.view !== 'mapper') return;
    if (!(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length)) return;
    e.preventDefault();
    const targetSubdir = String(state.mapperPath || '');
    await uploadDroppedDataTransfer(e.dataTransfer, targetSubdir);
    await loadMapperTools(targetSubdir);
    await loadPhotos();
  });
}

if (els.mapperUploadInput) {
  els.mapperUploadInput.addEventListener('change', () => {
    const list = (els.mapperUploadInput && els.mapperUploadInput.files) ? els.mapperUploadInput.files : null;
    if (!list || !list.length) return;
    const targetSubdir = state.mapperUploadTargetOverride != null
      ? String(state.mapperUploadTargetOverride)
      : String(state.mapperPath || '');
    state.mapperUploadTargetOverride = null;
    // Clone FileList immediately; iOS may keep the picker open until the handler returns.
    // Defer heavy work so the system UI can dismiss smoothly.
    const files = Array.from(list);
    window.setTimeout(() => {
      try {
        uploadFiles(files, { destination: 'uploads', subdir: targetSubdir });
      } catch (e) {
        console.error(e);
      }
    }, 50);
    // Clear value so the same files can be picked again later if needed
    els.mapperUploadInput.value = '';
  });
}

let viewerSave = null;

function resetViewerSave() {
  viewerSave?.controller.abort();
  viewerSave = null;
  els.viewerOpenOrig.removeAttribute('aria-busy');
  els.viewerSaveStatus.textContent = '';
}

async function saveViewerOriginal(event) {
  const button = els.viewerOpenOrig;
  // The anchor always targets the strict original endpoint. Keep native
  // downloads for browsers without file sharing and explicit fallback taps.
  if (viewerSave?.busy || viewerTransitionRunning || !button.hasAttribute('href')) {
    event.preventDefault();
    return;
  }
  if (!window.isSecureContext || typeof navigator.share !== 'function' || viewerSave?.download) {
    resetViewerSave();
    return;
  }
  event.preventDefault();
  const job = viewerSave ||= { controller: new AbortController(), file: null };
  const status = els.viewerSaveStatus;
  const retry = !!job.file;
  job.busy = true;
  button.setAttribute('aria-busy', 'true');
  try {
    if (!job.file) {
      status.textContent = tr('viewer_preparing');
      const res = await fetch(button.href, { cache: 'no-store', signal: job.controller.signal });
      if (!res.ok || !/^attachment/i.test(res.headers.get('content-disposition') || '')) {
        throw new Error('Original unavailable');
      }
      const blob = await res.blob();
      if (job !== viewerSave) return;
      if (viewerTransitionRunning) {
        resetViewerSave();
        return;
      }
      if (!blob.size) throw new Error('Empty original');
      job.file = _fileFromDownloadResult({ res, blob }, 'original', new Set());
    }
    const files = [job.file];
    if (!_canShareDownloadedFiles(files)) {
      _downloadFileFromBlob(job.file, job.file.name);
    } else if (navigator.userActivation?.isActive === false && !retry) {
      // Safari may expire the tap during a slow download. The next tap
      // must call share synchronously, using exactly these bytes.
      status.textContent = tr('viewer_save_ready');
      return;
    } else {
      status.textContent = '';
      await navigator.share({ files });
    }
    if (job === viewerSave) resetViewerSave();
  } catch (error) {
    if (job !== viewerSave) return;
    if (error.name === 'AbortError') {
      resetViewerSave();
    } else if (!job.file) {
      status.textContent = tr('viewer_save_failed');
    } else if (error.name === 'NotAllowedError' && !retry) {
      status.textContent = tr('viewer_save_ready');
    } else {
      job.file = null;
      job.download = true;
      status.textContent = tr('viewer_save_file');
    }
  } finally {
    job.busy = false;
    if (job === viewerSave) button.removeAttribute('aria-busy');
  }
}

function viewerCanDelete(item) {
  return Number.isSafeInteger(Number(item.id)) && Number(item.id) > 0
    && mediaPathPermission(item.rel_path) === 'edit';
}

function confirmViewerDeletion(item) {
  if (viewerTransitionRunning || state.mapperDeleteProgress || !viewerCanDelete(item)) return;
  const dialog = els.viewerDeleteDialog;
  const cancel = dialog.querySelector('[autofocus]');
  const remove = dialog.querySelector('.danger');
  const error = dialog.querySelector('[role="alert"]');
  dialog.querySelector('h2').textContent = tr(item.is_video ? 'viewer_delete_video' : 'viewer_delete_photo');
  dialog.querySelector('#viewerDeleteFile').textContent = item.filename || item.rel_path;
  dialog.querySelector('#viewerDeleteWarning').textContent = tr('viewer_delete_warning');
  error.textContent = '';
  cancel.textContent = tr('mapper_cancel');
  remove.textContent = tr('mapper_ctx_delete');
  cancel.onclick = () => dialog.close();
  dialog.oncancel = event => { if (remove.disabled) event.preventDefault(); };
  remove.onclick = async () => {
    if (remove.disabled) return;
    if (!viewerCanDelete(item)) {
      error.textContent = tr('viewer_delete_error');
      return;
    }
    error.textContent = '';
    cancel.disabled = remove.disabled = true;
    remove.textContent = tr('viewer_deleting');
    const id = Number(item.id);
    let data;
    try {
      data = await requestMapperDeletion('/api/photos/delete', {photo_ids: [id]});
      if (!Array.isArray(data.deleted_ids) || !data.deleted_ids.includes(id)) throw new Error('Deletion not confirmed');
    } catch {
      error.textContent = tr('viewer_delete_error');
      return;
    } finally {
      cancel.disabled = remove.disabled = false;
      remove.textContent = tr('mapper_ctx_delete');
    }
    dialog.close();
    closeViewer();
    state.selectedIndex = -1;
    state.selectedId = null;
    if (isPersonPhotosContext()) state.photosPageOffset = Math.max(0, state.photosPageOffset - 1);
    applyPhotoDeletion(data, [id]);
    if (isPagedGalleryView(state.view)) await loadPhotos(false, true);
  };
  dialog.showModal();
}

// viewer events
els.viewerOpenOrig?.addEventListener("click", saveViewerOriginal);
els.viewerClose && els.viewerClose.addEventListener("click", () => closeViewer());
els.viewerPrev && els.viewerPrev.addEventListener("click", () => nextViewer(-1));
els.viewerNext && els.viewerNext.addEventListener("click", () => nextViewer(1));
if (els.viewerVideoPlayBtn) {
  els.viewerVideoPlayBtn.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    playActiveViewerVideo();
  });
}

function shouldReplaceNativeMediaContextMenu() {
  if (isProbablyIosDevice()) return true;
  try {
    return !!(window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches);
  } catch {
    return false;
  }
}
if (els.viewerVideo) {
  const syncViewerVideoLayout = () => {
    syncViewerVideoPlayOverlay();
    scheduleViewerInfoPosition();
  };

  els.viewerVideo.addEventListener('play', () => {
    if (isViewerVideoActive() && !els.viewerVideo.paused) setViewerVideoPlayOverlayVisible(false);
    else syncViewerVideoPlayOverlay();
    scheduleViewerInfoPosition();
  });
  els.viewerVideo.addEventListener('playing', scheduleViewerInfoPosition);
  els.viewerVideo.addEventListener('pause', syncViewerVideoPlayOverlay);
  els.viewerVideo.addEventListener('ended', syncViewerVideoPlayOverlay);
  els.viewerVideo.addEventListener('loadedmetadata', syncViewerVideoLayout);
  els.viewerVideo.addEventListener('loadeddata', scheduleViewerInfoPosition);
  els.viewerVideo.addEventListener('error', () => {
    syncViewerVideoPlayOverlay();
    if (!isViewerVideoActive()) return;
    const item = getViewerItems()[state.selectedIndex];
    window.FjordLensVideoDiagnostics?.report(els.viewerVideo, item, `/api/media/playback-error/${item.id}`);
  });

  if (typeof ResizeObserver === 'function') {
    viewerVideoResizeObserver = new ResizeObserver(() => {
      if (isViewerVideoActive()) scheduleViewerInfoPosition();
    });
    viewerVideoResizeObserver.observe(els.viewerVideo);
  }
}

let viewerTouchStartX = null;
let viewerTouchStartY = null;
let viewerTouchStartTime = 0;
let viewerDragActive = false;
let viewerDragAxis = null; // 'x' = bladre, 'y' = træk ned for at lukke
let viewerDragDx = 0;
let viewerDragDy = 0;
let viewerDismissBg = '';
let viewerSwipePreviewEl = null;
let viewerSwipePreviewIndex = -1;
let viewerLongPressTimer = null;
let viewerLongPressActivated = false;
let viewerLongPressMouseX = null;
let viewerLongPressMouseY = null;
let viewerLastSelectionTapAt = 0;
let viewerLastSelectionTapX = null;
let viewerLastSelectionTapY = null;

function cancelViewerLongPress() {
  if (viewerLongPressTimer) window.clearTimeout(viewerLongPressTimer);
  viewerLongPressTimer = null;
  viewerLongPressMouseX = null;
  viewerLongPressMouseY = null;
}

function activateViewerLongPressSelection() {
  const items = getViewerItems();
  const item = items[state.selectedIndex] || null;
  const photoId = Number(item && item.id || 0);
  if (state.view !== 'mapper' || state.mapperEditMode || photoId <= 0) return false;
  cancelViewerLongPress();
  viewerLongPressActivated = true;
  if (!state.mapperSelectedPhotoIds) state.mapperSelectedPhotoIds = new Set();
  state.mapperSelectedPhotoIds.add(photoId);
  closeViewer();
  setMapperEditMode(true);
  return true;
}

function scheduleViewerLongPressSelection() {
  if (isMobileSelectionGestureDevice()) return;
  if (state.view !== 'mapper' || state.mapperEditMode) return;
  cancelViewerLongPress();
  viewerLongPressTimer = window.setTimeout(activateViewerLongPressSelection, 550);
}

function activateViewerDoubleTapSelection() {
  const items = getViewerItems();
  const item = items[state.selectedIndex] || null;
  const photoId = Number(item && item.id || 0);
  if (!isMobileSelectionGestureDevice() || state.view !== 'mapper' || state.mapperEditMode || photoId <= 0) return false;
  if (!state.mapperSelectedPhotoIds) state.mapperSelectedPhotoIds = new Set();
  state.mapperSelectedPhotoIds.add(photoId);
  closeViewer();
  setMapperEditMode(true);
  return true;
}

function getViewerTargetIndex(step) {
  return viewerPager.peek(step);
}

function removeViewerSwipePreview() {
  if (!viewerSwipePreviewEl) {
    viewerSwipePreviewIndex = -1;
    return;
  }
  try {
    if (viewerSwipePreviewEl.tagName === 'VIDEO') {
      try { viewerSwipePreviewEl.pause(); } catch (_) {}
      viewerSwipePreviewEl.removeAttribute('src');
    }
  } catch (_) {}
  try {
    if (viewerSwipePreviewEl.parentElement) viewerSwipePreviewEl.parentElement.removeChild(viewerSwipePreviewEl);
  } catch (_) {}
  viewerSwipePreviewEl = null;
  viewerSwipePreviewIndex = -1;
}

function ensureViewerSwipePreview(targetIndex) {
  if (!els.viewer || els.viewer.classList.contains('hidden')) return null;
  const items = getViewerItems();
  if (targetIndex < 0 || !items[targetIndex]) {
    removeViewerSwipePreview();
    return null;
  }
  if (viewerSwipePreviewEl && viewerSwipePreviewIndex === targetIndex) return viewerSwipePreviewEl;

  removeViewerSwipePreview();
  const it = items[targetIndex];
  if (!it || !it.original_url) return null;

  const cachedImage = !it.is_video ? viewerMediaPreloader.getImage(it) : null;
  const node = cachedImage && !cachedImage.isConnected
    ? cachedImage
    : document.createElement(it.is_video ? 'video' : 'img');
  node.removeAttribute('id');
  node.removeAttribute('style');
  node.onload = null;
  if (it.is_video) {
    node.muted = true;
    node.playsInline = true;
    node.preload = 'metadata';
    node.src = it.original_url;
  } else {
    node.alt = '';
    const url = it.original_url || it.thumb_url || '';
    if (node.getAttribute('src') !== url) node.src = url;
  }
  node.style.position = 'absolute';
  node.style.left = '0';
  node.style.top = '0';
  node.style.width = '100%';
  node.style.height = '100%';
  node.style.objectFit = 'contain';
  node.style.background = '#000';
  node.style.pointerEvents = 'none';
  node.style.zIndex = '1';
  node.style.opacity = '1';
  node.style.transform = 'translateX(0)';
  node.style.willChange = 'transform, opacity';

  els.viewer.insertBefore(node, els.viewer.firstChild || null);
  viewerSwipePreviewEl = node;
  viewerSwipePreviewIndex = targetIndex;
  return node;
}

function resetViewerTouchState() {
  cancelViewerLongPress();
  viewerTouchStartX = null;
  viewerTouchStartY = null;
  viewerTouchStartTime = 0;
  viewerDragActive = false;
  viewerDragAxis = null;
  viewerDragDx = 0;
  viewerDragDy = 0;
}

function applyViewerDragTransform(dx) {
  const active = getActiveViewerMediaElement();
  if (!active) return;
  setViewerVideoPlayOverlayVisible(false);
  const w = Math.max(1, window.innerWidth || 1);
  const ratio = Math.min(1, Math.abs(dx) / w);
  const step = dx < 0 ? 1 : -1;
  const targetIndex = getViewerTargetIndex(step);
  const preview = ensureViewerSwipePreview(targetIndex);
  active.style.willChange = 'transform, opacity';
  active.style.transition = 'none';
  active.style.transform = `translateX(${Math.round(dx)}px)`;
  active.style.opacity = String(Math.max(0.72, 1 - ratio * 0.38));
  if (preview) {
    const offset = step > 0 ? w : -w;
    preview.style.transition = 'none';
    preview.style.transform = `translateX(${Math.round(dx + offset)}px)`;
    preview.style.opacity = '1';
  }
}

function animateViewerDragReset() {
  const active = getActiveViewerMediaElement();
  if (!active) return;
  active.style.willChange = 'transform, opacity';
  active.style.transition = 'transform 170ms ease, opacity 170ms ease';
  active.style.transform = 'translateX(0)';
  active.style.opacity = '1';
  if (viewerSwipePreviewEl) {
    const step = viewerDragDx < 0 ? 1 : -1;
    const w = Math.max(1, window.innerWidth || 1);
    const offset = step > 0 ? w : -w;
    viewerSwipePreviewEl.style.transition = 'transform 170ms ease, opacity 170ms ease';
    viewerSwipePreviewEl.style.transform = `translateX(${offset}px)`;
    viewerSwipePreviewEl.style.opacity = '1';
  }
  window.setTimeout(() => {
    cleanupViewerMediaAnimation();
    removeViewerSwipePreview();
    syncViewerVideoPlayOverlay();
    scheduleViewerInfoPosition();
  }, 190);
}

function applyViewerDismissTransform(dy) {
  const active = getActiveViewerMediaElement();
  if (!active || !els.viewer) return;
  setViewerVideoPlayOverlayVisible(false);
  const h = Math.max(1, window.innerHeight || 1);
  const ratio = Math.min(1, dy / h);
  const scale = Math.max(0.82, 1 - ratio * 0.18);
  active.style.willChange = 'transform, opacity';
  active.style.transition = 'none';
  active.style.transform = `translateY(${Math.round(dy)}px) scale(${scale.toFixed(3)})`;
  els.viewer.style.background = `rgba(0,0,0,${(0.85 * (1 - ratio * 0.75)).toFixed(3)})`;
}

function animateViewerDismissReset() {
  const active = getActiveViewerMediaElement();
  if (active) {
    active.style.willChange = 'transform, opacity';
    active.style.transition = 'transform 190ms ease';
    active.style.transform = 'translateY(0) scale(1)';
  }
  if (els.viewer) {
    els.viewer.style.transition = 'background 190ms ease';
    els.viewer.style.background = viewerDismissBg || 'rgba(0,0,0,0.85)';
  }
  window.setTimeout(() => {
    cleanupViewerMediaAnimation();
    if (els.viewer) els.viewer.style.transition = '';
    syncViewerVideoPlayOverlay();
    scheduleViewerInfoPosition();
  }, 210);
}

function commitViewerDismiss() {
  const active = getActiveViewerMediaElement();
  const h = Math.max(1, window.innerHeight || 1);
  viewerTransitionRunning = true;
  if (active) {
    active.style.willChange = 'transform, opacity';
    active.style.transition = 'transform 200ms ease, opacity 200ms ease';
    active.style.transform = `translateY(${h}px) scale(0.82)`;
    active.style.opacity = '0.3';
  }
  if (els.viewer) {
    els.viewer.style.transition = 'background 200ms ease';
    els.viewer.style.background = 'rgba(0,0,0,0)';
  }
  window.setTimeout(() => {
    if (els.viewer) {
      els.viewer.style.transition = '';
      els.viewer.style.background = viewerDismissBg || 'rgba(0,0,0,0.85)';
    }
    viewerTransitionRunning = false;
    closeViewer();
  }, 210);
}

async function commitViewerDragSwipe(step) {
  const sourceGeneration = viewerVideoSourceGeneration;
  const targetIndex = await viewerPager.target(step);
  if (sourceGeneration !== viewerVideoSourceGeneration) return;
  const items = getViewerItems();
  if (targetIndex < 0 || !items[targetIndex]) {
    viewerTransitionRunning = false;
    animateViewerDragReset();
    return;
  }
  const active = getActiveViewerMediaElement();
  const preview = ensureViewerSwipePreview(targetIndex);
  if (!active || !preview) {
    state.selectedIndex = targetIndex;
    openViewer(targetIndex);
    removeViewerSwipePreview();
    scheduleViewerInfoPosition();
    viewerTransitionRunning = false;
    return;
  }

  const duration = 170;
  const w = Math.max(1, window.innerWidth || 1);
  const outX = step > 0 ? -w : w;
  active.style.willChange = 'transform, opacity';
  active.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;
  active.style.transform = `translateX(${outX}px)`;
  active.style.opacity = '0.25';

  preview.style.willChange = 'transform, opacity';
  preview.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;
  preview.style.transform = 'translateX(0)';
  preview.style.opacity = '1';

  window.setTimeout(() => {
    if (sourceGeneration !== viewerVideoSourceGeneration || els.viewer.classList.contains('hidden')) return;
    state.selectedIndex = targetIndex;
    // Keep the already displayed photo instead of reverting to the old <img>.
    const readyPreview = preview.tagName === 'IMG' && preview.complete && preview.naturalWidth > 0;
    if (readyPreview) {
      viewerSwipePreviewEl = null;
      viewerSwipePreviewIndex = -1;
    }
    openViewer(targetIndex, readyPreview ? preview : null);
    removeViewerSwipePreview();
    cleanupViewerMediaAnimation();
    scheduleViewerInfoPosition();
    viewerTransitionRunning = false;
    if (viewerPendingStep !== 0) {
      const pending = viewerPendingStep;
      viewerPendingStep = 0;
      nextViewer(pending);
    }
  }, duration + 25);
}

function viewerTouchStartsInNativeVideoControls(target, touch) {
  if (!els.viewerVideo || !target || !touch) return false;
  if (target !== els.viewerVideo && !(target.closest && target.closest('#viewerVideo'))) return false;
  try {
    const rect = els.viewerVideo.getBoundingClientRect();
    const controlBand = Math.min(96, Math.max(58, rect.height * 0.18));
    return touch.clientY >= (rect.bottom - controlBand);
  } catch (_) {
    return false;
  }
}

if (els.viewer) {
  els.viewer.addEventListener('touchstart', (e) => {
    if (!e.touches || e.touches.length !== 1) return;
    if (viewerTransitionRunning) return;
    const target = e.target;
    if (target?.closest('button, a, #viewerMenu, #viewerInfo')) return;
    const t = e.touches[0];
    if (viewerTouchStartsInNativeVideoControls(target, t)) return;
    viewerTouchStartX = t.clientX;
    viewerTouchStartY = t.clientY;
    viewerTouchStartTime = Date.now();
    viewerDragActive = false;
    viewerDragAxis = null;
    viewerDragDx = 0;
    viewerDragDy = 0;
    viewerLongPressActivated = false;
    scheduleViewerLongPressSelection();
  }, { passive: true });

  els.viewer.addEventListener('touchmove', (e) => {
    if (viewerTouchStartX === null || viewerTouchStartY === null) return;
    if (!els.viewer || els.viewer.classList.contains('hidden')) return;
    if (viewerTransitionRunning) return;
    const t = e.touches && e.touches[0];
    if (!t) return;
    const dx = t.clientX - viewerTouchStartX;
    const dy = t.clientY - viewerTouchStartY;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);
    if (absX > 14 || absY > 14) cancelViewerLongPress();
    if (!viewerDragActive) {
      if (absX >= 8 && absX > absY * 1.1) {
        viewerDragActive = true;
        viewerDragAxis = 'x';
      } else if (dy >= 8 && absY > absX * 1.1) {
        // Swipe ned: luk vieweren. Hvis info-panelet er åbent, lukkes det i stedet.
        if (isViewerInfoPanelOpen() && isMobileViewerLayout()) {
          toggleViewerInfoPanel(false);
          resetViewerTouchState();
          return;
        }
        viewerDragActive = true;
        viewerDragAxis = 'y';
        viewerDismissBg = (els.viewer && els.viewer.style.background) || '';
      } else {
        return;
      }
    }
    if (viewerDragAxis === 'y') {
      viewerDragDy = Math.max(0, dy);
      applyViewerDismissTransform(viewerDragDy);
    } else {
      viewerDragDx = dx;
      applyViewerDragTransform(dx);
    }
    e.preventDefault();
  }, { passive: false });

  els.viewer.addEventListener('touchend', (e) => {
    cancelViewerLongPress();
    if (viewerLongPressActivated) {
      viewerLongPressActivated = false;
      resetViewerTouchState();
      return;
    }
    if (viewerTouchStartX === null || viewerTouchStartY === null) return;
    if (!els.viewer || els.viewer.classList.contains('hidden')) {
      resetViewerTouchState();
      return;
    }
    const changed = e.changedTouches && e.changedTouches[0];
    if (!changed) return;
    const dx = (viewerDragActive && viewerDragAxis === 'x') ? viewerDragDx : (changed.clientX - viewerTouchStartX);
    const dy = changed.clientY - viewerTouchStartY;
    const dt = Date.now() - viewerTouchStartTime;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);
    if (viewerDragActive && viewerDragAxis === 'y') {
      const velocity = viewerDragDy / Math.max(1, dt);
      const minDismiss = Math.max(90, Math.round((window.innerHeight || 640) * 0.12));
      if (viewerDragDy >= minDismiss || velocity > 0.42) {
        commitViewerDismiss();
      } else {
        animateViewerDismissReset();
      }
      resetViewerTouchState();
      return;
    }
    const minSwipe = Math.max(52, Math.round((window.innerWidth || 320) * 0.16));
    const isHorizontalSwipe = absX >= minSwipe && absX > absY * 1.12 && dt <= 900;
    if (isHorizontalSwipe) {
      const step = dx < 0 ? 1 : -1;
      if (viewerDragActive) {
        viewerTransitionRunning = true;
        commitViewerDragSwipe(step);
      } else {
        nextViewer(step);
      }
    } else if (viewerDragActive) {
      animateViewerDragReset();
    } else if (absX < 10 && absY < 10 && dt < 500) {
      const now = Date.now();
      const lastDx = viewerLastSelectionTapX === null ? Infinity : Math.abs(changed.clientX - viewerLastSelectionTapX);
      const lastDy = viewerLastSelectionTapY === null ? Infinity : Math.abs(changed.clientY - viewerLastSelectionTapY);
      const isDoubleTap = isMobileSelectionGestureDevice()
        && viewerLastSelectionTapAt > 0
        && (now - viewerLastSelectionTapAt) <= MOBILE_SELECT_DOUBLE_TAP_MS
        && lastDx <= 24
        && lastDy <= 24;
      if (isDoubleTap && activateViewerDoubleTapSelection()) {
        viewerLastSelectionTapAt = 0;
        viewerLastSelectionTapX = null;
        viewerLastSelectionTapY = null;
        resetViewerTouchState();
        return;
      }
      viewerLastSelectionTapAt = now;
      viewerLastSelectionTapX = changed.clientX;
      viewerLastSelectionTapY = changed.clientY;
      toggleViewerControls();
    }
    resetViewerTouchState();
  }, { passive: true });

  els.viewer.addEventListener('touchcancel', () => {
    if (viewerDragActive) {
      if (viewerDragAxis === 'y') animateViewerDismissReset();
      else animateViewerDragReset();
    }
    resetViewerTouchState();
  }, { passive: true });

  els.viewer.addEventListener('mousedown', (e) => {
    if (Number(e.button) !== 0 || (e.target !== els.viewerImg && e.target !== els.viewerVideo)) return;
    viewerLongPressActivated = false;
    scheduleViewerLongPressSelection();
    viewerLongPressMouseX = Number(e.clientX || 0);
    viewerLongPressMouseY = Number(e.clientY || 0);
  });
  els.viewer.addEventListener('mousemove', (e) => {
    if (!viewerLongPressTimer || viewerLongPressMouseX === null || viewerLongPressMouseY === null) return;
    if (Math.abs(Number(e.clientX || 0) - viewerLongPressMouseX) > 14 || Math.abs(Number(e.clientY || 0) - viewerLongPressMouseY) > 14) {
      cancelViewerLongPress();
    }
  }, { passive: true });
  ['mouseup', 'mouseleave'].forEach((eventName) => els.viewer.addEventListener(eventName, cancelViewerLongPress));
  els.viewer.addEventListener('contextmenu', (e) => {
    if ((e.target !== els.viewerImg && e.target !== els.viewerVideo) || !shouldReplaceNativeMediaContextMenu()) return;
    e.preventDefault();
    e.stopPropagation();
    cancelViewerLongPress();
    if (!isMobileSelectionGestureDevice()) activateViewerLongPressSelection();
  });
  els.viewer.addEventListener('click', (e) => {
    if (!viewerLongPressActivated) return;
    viewerLongPressActivated = false;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
}

window.addEventListener("keydown", (e) => {
  if (!els.viewer || els.viewer.classList.contains("hidden")) return;
  if (els.viewerDeleteDialog.open) return;
  if (e.key === "Escape") closeViewer();
  if (e.key === "ArrowLeft") nextViewer(-1);
  if (e.key === "ArrowRight") nextViewer(1);
});

// Keep compact-settings class in sync on resize
window.addEventListener('resize', () => {
  placeGlobalSearchSortForView();
  try {
    const isSmall = window.matchMedia('(max-width: 760px)').matches;
    if (document.body.classList.contains('view-settings')) {
      document.body.classList.toggle('compact-settings', isSmall);
    } else {
      document.body.classList.remove('compact-settings');
    }
    if (state.view === 'photoframe') {
      syncPhotoframePreviewHeights();
    }
  } catch {}
});

// Detail panel: luk med Escape og klik udenfor
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    try { document.body.classList.remove('detail-open'); } catch {}
  }
});
const __mainEl = document.querySelector('main.main');
if (__mainEl) {
  __mainEl.addEventListener('click', (e) => {
    if (!document.body.classList.contains('detail-open')) return;
    // Bevar åben hvis man klikker på info-ikon eller inde i panelet
    const t = e.target;
    if (t && (t.closest('.detail-panel') || t.closest('.info-icon-overlay'))) return;
    document.body.classList.remove('detail-open');
  });
}

// Close viewer when clicking the dark backdrop (outside media/content)
if (els.viewer) {
  els.viewer.addEventListener('click', (e) => {
    if (e.target === els.viewer) closeViewer();
  });
}

// Face-box overlay: only meaningful while browsing a person's photos, toggled
// persistently (grid header / viewer button) or peeked at by holding Space.
let viewerFaceBoxSpaceHeld = false;
function isPersonPhotosContext() {
  return state.view === 'personer' && !!state.personView && state.personView.mode === 'photos';
}
function updateViewerFaceBoxes() {
  try {
    const existing = document.getElementById('viewerFaceBoxes');
    if (existing) existing.remove();
    const btn = els.viewerFaceBoxToggleBtn;
    const items = getViewerItems();
    const it = items[state.selectedIndex];
    const hasFaces = !!(it && Array.isArray(it.faces) && it.faces.length);
    const inContext = isPersonPhotosContext();
    if (btn) {
      btn.classList.toggle('hidden', !(inContext && hasFaces));
      btn.classList.toggle('active', state.showFaceBoxes);
    }
    const shouldDraw = inContext && hasFaces && (state.showFaceBoxes || viewerFaceBoxSpaceHeld)
      && els.viewerImg && els.viewerImg.style.display !== 'none'
      && els.viewer && !els.viewer.classList.contains('hidden');
    if (!shouldDraw) return;
    const rect = els.viewerImg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const overlay = document.createElement('div');
    overlay.id = 'viewerFaceBoxes';
    overlay.style.position = 'fixed';
    overlay.style.left = `${rect.left}px`;
    overlay.style.top = `${rect.top}px`;
    overlay.style.width = `${rect.width}px`;
    overlay.style.height = `${rect.height}px`;
    overlay.style.pointerEvents = 'none';
    // Sit above the viewer itself: position:fixed siblings under <body> stack
    // purely by z-index, and #viewer's own z-index differs between the
    // classic (10000) and fjord (20010) themes, so read it instead of
    // hardcoding a number that could drift out of sync with either theme.
    let viewerZ = 10000;
    try { viewerZ = parseInt(window.getComputedStyle(els.viewer).zIndex, 10) || 10000; } catch {}
    overlay.style.zIndex = String(viewerZ + 5);
    it.faces.forEach((fc) => {
      const box = document.createElement('div');
      box.style.position = 'absolute';
      box.style.left = `${fc.x * 100}%`;
      box.style.top = `${fc.y * 100}%`;
      box.style.width = `${fc.w * 100}%`;
      box.style.height = `${fc.h * 100}%`;
      box.style.border = '2px solid #e33';
      box.style.borderRadius = '2px';
      box.style.boxShadow = '0 0 0 1px rgba(0,0,0,0.4) inset';
      overlay.appendChild(box);
    });
    document.body.appendChild(overlay);
  } catch {}
}
if (els.viewerFaceBoxToggleBtn) {
  els.viewerFaceBoxToggleBtn.addEventListener('click', () => {
    state.showFaceBoxes = !state.showFaceBoxes;
    try { localStorage.setItem('fl_show_face_boxes', state.showFaceBoxes ? '1' : '0'); } catch {}
    updateViewerFaceBoxes();
  });
}
window.addEventListener('resize', () => { try { updateViewerFaceBoxes(); } catch {} });
window.addEventListener('keydown', (e) => {
  if (e.code !== 'Space' && e.key !== ' ') return;
  if (viewerFaceBoxSpaceHeld) return;
  if (!els.viewer || els.viewer.classList.contains('hidden')) return;
  if (!isPersonPhotosContext()) return;
  const activeTag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
  if (activeTag === 'input' || activeTag === 'textarea' || (document.activeElement && document.activeElement.isContentEditable)) return;
  viewerFaceBoxSpaceHeld = true;
  e.preventDefault();
  updateViewerFaceBoxes();
});
window.addEventListener('keyup', (e) => {
  if (e.code !== 'Space' && e.key !== ' ') return;
  if (!viewerFaceBoxSpaceHeld) return;
  viewerFaceBoxSpaceHeld = false;
  updateViewerFaceBoxes();
});

// Viewer Info toggle
const viPanel = document.getElementById('viewerInfo');
const viBtn = document.getElementById('viewerInfoBtn');
const viMediaBtn = els.viewerInfoMediaBtn || document.getElementById('viewerInfoMediaBtn');
const viewerMenu = els.viewerMenu;
const viewerMenuBtn = els.viewerMenuBtn;
const viewerMenuInfoBtn = els.viewerMenuInfoBtn;
const viewerInfoGrab = document.getElementById('viewerInfoGrab');
let viewerInfoHideTimer = null;
let viewerInfoDragActive = false;
let viewerInfoDragStartY = 0;
let viewerInfoDragDeltaY = 0;
let viewerInfoDragStartTime = 0;

function isMobileViewerLayout() {
  return window.matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 540px)').matches;
}

function toggleViewerControls(forceVisible = null) {
  if (!els.viewer || !isMobileViewerLayout()) return;
  if (forceVisible === true) els.viewer.classList.add('viewer-controls-visible');
  else if (forceVisible === false) els.viewer.classList.remove('viewer-controls-visible');
  else els.viewer.classList.toggle('viewer-controls-visible');
}

function isViewerInfoPanelOpen() {
  return !!viPanel && viPanel.classList.contains('open') && !viPanel.classList.contains('hidden');
}

function resetViewerInfoDragState() {
  viewerInfoDragActive = false;
  viewerInfoDragStartY = 0;
  viewerInfoDragDeltaY = 0;
  viewerInfoDragStartTime = 0;
}

function setViewerInfoOpenLayout(open) {
  if (!els.viewer) return;
  els.viewer.classList.toggle('viewer-info-open', !!open && !isMobileViewerLayout());
}

function positionViewerInfoPanel(force = false) {
  if (!viPanel || (viewerInfoPositionLocked && !force)) return;
  if (isMobileViewerLayout()) {
    viPanel.style.left = '';
    viPanel.style.right = '';
    viPanel.style.top = '';
    viPanel.style.bottom = '';
    viPanel.style.height = '';
    return;
  }
  try {
    const r = getViewerMediaAnchorRect();
    if (!r) return;
    const w = viPanel.offsetWidth || 360;
    const underOffset = 8;
    const viewportPad = 16;
    const preferredVisibleLeft = Math.round(r.right - underOffset);
    const maxVisibleLeft = Math.max(viewportPad, Math.round(window.innerWidth - w - viewportPad));
    const visibleLeft = Math.min(preferredVisibleLeft, maxVisibleLeft);
    viPanel.style.left = `${Math.round(visibleLeft - w)}px`;
    viPanel.style.right = 'auto';
    const vPad = 16;
    const top = Math.max(0, Math.round(r.top + vPad));
    const bottomGap = Math.max(0, Math.round(window.innerHeight - (r.bottom - vPad)));
    viPanel.style.top = `${top}px`;
    viPanel.style.bottom = `${bottomGap}px`;
    viPanel.style.height = '';
  } catch {}
}

function positionViewerInfoTrigger(force = false) {
  if (!viMediaBtn || (viewerInfoPositionLocked && !force)) return;
  if (!els.viewer || els.viewer.classList.contains('hidden')) return;
  try {
    if (isMobileViewerLayout()) {
      viMediaBtn.style.left = viMediaBtn.style.top = viMediaBtn.style.right = '';
      return;
    }
    const r = getViewerMediaAnchorRect();
    if (!r) {
      viMediaBtn.style.left = '62px';
      viMediaBtn.style.top = '12px';
      viMediaBtn.style.right = 'auto';
      return;
    }
    if (!Number.isFinite(r.left) || !Number.isFinite(r.right) || r.width <= 0 || r.height <= 0) return;

    const pad = 8;
    viMediaBtn.style.left = `${Math.round(r.left + pad)}px`;
    viMediaBtn.style.top = `${Math.round(r.top + pad)}px`;
    viMediaBtn.style.right = 'auto';
  } catch {}
}

function toggleViewerInfoPanel(forceOpen = null) {
  if (!viPanel) return;
  if (viewerInfoHideTimer) {
    window.clearTimeout(viewerInfoHideTimer);
    viewerInfoHideTimer = null;
  }
  resetViewerInfoDragState();
  viPanel.style.transition = '';
  viPanel.style.transform = '';
  const shouldOpen = forceOpen === null ? !viPanel.classList.contains('open') : !!forceOpen;
  if (!shouldOpen) {
    setViewerInfoOpenLayout(false);
    viPanel.classList.remove('open');
    if (isMobileViewerLayout()) {
      viPanel.classList.add('hidden');
      viPanel.style.transition = '';
      viPanel.style.transform = '';
      return;
    }
    viewerInfoHideTimer = window.setTimeout(() => {
      viPanel.classList.add('hidden');
      viewerInfoHideTimer = null;
    }, isMobileViewerLayout() ? 260 : 220);
    return;
  }
  setViewerInfoOpenLayout(true);
  viPanel.classList.remove('hidden');
  try { void els.viewer.offsetWidth; } catch {}
  positionViewerInfoPanel();
  positionViewerInfoTrigger();
  void viPanel.offsetWidth;
  viPanel.classList.add('open');
  scheduleViewerInfoPosition();
}

if (viBtn && viPanel) {
  viBtn.addEventListener('click', () => toggleViewerInfoPanel());
}
if (viMediaBtn && viPanel) {
  viMediaBtn.addEventListener('click', (e) => {
    try { e.stopPropagation(); } catch {}
    toggleViewerInfoPanel();
  });
}

if (viewerMenuBtn && viewerMenu) {
  viewerMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    viewerMenu.classList.toggle('hidden');
  });
}

if (viewerMenuInfoBtn) {
  viewerMenuInfoBtn.addEventListener('click', () => {
    if (viewerMenu) viewerMenu.classList.add('hidden');
    toggleViewerInfoPanel();
  });
}

if (viPanel) {
  viPanel.addEventListener('touchstart', (e) => {
    if (!isMobileViewerLayout() || !isViewerInfoPanelOpen()) return;
    if (!e.touches || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const target = e.target;
    const fromGrab = !!(target && target.closest && target.closest('#viewerInfoGrab'));
    const panelTop = viPanel.getBoundingClientRect().top;
    const touchNearTop = (touch.clientY - panelTop) <= 72;
    const panelAtTop = (viPanel.scrollTop || 0) <= 0;
    if (!fromGrab && !(touchNearTop && panelAtTop)) return;

    viewerInfoDragActive = true;
    viewerInfoDragStartY = touch.clientY;
    viewerInfoDragDeltaY = 0;
    viewerInfoDragStartTime = Date.now();
    viPanel.style.transition = 'none';
  }, { passive: true });

  viPanel.addEventListener('touchmove', (e) => {
    if (!viewerInfoDragActive || !isMobileViewerLayout()) return;
    const touch = e.touches && e.touches[0];
    if (!touch) return;
    const delta = Math.max(0, touch.clientY - viewerInfoDragStartY);
    viewerInfoDragDeltaY = delta;
    viPanel.style.transform = `translateY(${Math.round(delta)}px)`;
    if (delta > 0) e.preventDefault();
  }, { passive: false });

  viPanel.addEventListener('touchend', () => {
    if (!viewerInfoDragActive || !isMobileViewerLayout()) {
      resetViewerInfoDragState();
      return;
    }
    const dt = Math.max(1, Date.now() - viewerInfoDragStartTime);
    const velocity = viewerInfoDragDeltaY / dt;
    const minSwipeDown = Math.max(90, Math.round((window.innerHeight || 640) * 0.12));
    const shouldClose = viewerInfoDragDeltaY >= minSwipeDown || velocity > 0.42;
    if (shouldClose) {
      viPanel.style.transition = '';
      viPanel.style.transform = '';
      resetViewerInfoDragState();
      toggleViewerInfoPanel(false);
      return;
    }
    viPanel.style.transition = 'transform .2s ease';
    viPanel.style.transform = 'translateY(0)';
    window.setTimeout(() => {
      if (isViewerInfoPanelOpen()) {
        viPanel.style.transition = '';
        viPanel.style.transform = '';
      }
    }, 210);
    resetViewerInfoDragState();
  }, { passive: true });

  viPanel.addEventListener('touchcancel', () => {
    if (!viewerInfoDragActive) return;
    viPanel.style.transition = '';
    viPanel.style.transform = '';
    resetViewerInfoDragState();
  }, { passive: true });
}

if (els.viewer && viPanel) {
  els.viewer.addEventListener('click', (e) => {
    if (!isMobileViewerLayout() || !isViewerInfoPanelOpen()) return;
    const target = e.target;
    if (target === els.viewerImg || target === els.viewerVideo) {
      toggleViewerInfoPanel(false);
    }
  });
}

if (els.viewer && viewerMenu) {
  els.viewer.addEventListener('click', (e) => {
    if (viewerMenu.classList.contains('hidden')) return;
    const target = e.target;
    if (target && (target.closest('#viewerMenu') || target.closest('#viewerMenuBtn'))) return;
    viewerMenu.classList.add('hidden');
  });
}
// Hide panel on close
const _origCloseViewer = closeViewer;
closeViewer = function(){
  try {
    if (viewerInfoHideTimer) {
      window.clearTimeout(viewerInfoHideTimer);
      viewerInfoHideTimer = null;
    }
    if (viPanel) {
      viPanel.classList.remove('open');
      viPanel.classList.add('hidden');
      viPanel.style.left = '';
      viPanel.style.right = '';
      viPanel.style.top = '';
      viPanel.style.bottom = '';
      viPanel.style.height = '';
      viPanel.style.transition = '';
      viPanel.style.transform = '';
      resetViewerInfoDragState();
    }
    setViewerInfoOpenLayout(false);
    if (viewerMenu) { viewerMenu.classList.add('hidden'); }
    cleanupViewerMediaAnimation();
    removeViewerSwipePreview();
    if (els.viewer) {
      els.viewer.style.transition = '';
      els.viewer.style.background = viewerDismissBg || 'rgba(0,0,0,0.85)';
    }
    resetViewerTouchState();
    state.viewerItems = null;
  } catch {}
  _origCloseViewer();
}

// Keep the slide-out anchored to the media edge on resize
window.addEventListener('resize', ()=>{
  try {
    if (!els.viewer || els.viewer.classList.contains('hidden')) return;
    updateViewerLandscapeClass();
    setViewerInfoOpenLayout(isViewerInfoPanelOpen());
    positionViewerInfoPanel();
    positionViewerInfoTrigger();
  } catch {}
});

// Proxy edit buttons inside viewer to open the main editors
const viEditDateBtn = document.getElementById('viEditDateBtn');
if (viEditDateBtn) {
  viEditDateBtn.addEventListener('click', ()=>{ try { closeViewer(); } catch{}; try { els.editDateBtn && els.editDateBtn.click(); } catch{} });
}
const viEditGpsBtn = document.getElementById('viEditGpsBtn');
if (viEditGpsBtn) {
  viEditGpsBtn.addEventListener('click', ()=>{ try { closeViewer(); } catch{}; try { els.editGpsBtn && els.editGpsBtn.click(); } catch{} });
}
if (els.viEditUploaderBtn) {
  els.viEditUploaderBtn.addEventListener('click', ()=>{ try { closeViewer(); } catch{}; try { els.editUploaderBtn && els.editUploaderBtn.click(); } catch{} });
}

// Viewer actions: favorite + similar
const viFavoriteBtn = document.getElementById('viFavoriteBtn');
if (viFavoriteBtn) {
  viFavoriteBtn.addEventListener('click', async ()=>{
    await toggleFavorite();
    try {
      const selected = Array.isArray(state.items) ? state.items.find(i=>i.id===state.selectedId) : null;
      const viewerItems = getViewerItems();
      const current = viewerItems[state.selectedIndex] || null;
      if (selected) {
        viFavoriteBtn.textContent = selected.favorite ? '★' : '☆';
      } else if (current) {
        current.favorite = !current.favorite;
        viFavoriteBtn.textContent = current.favorite ? '★' : '☆';
      }
    } catch {}
  });
}

const SIMILAR_HASH_DISTANCE_DEFAULTS = { phash: 9, dhash: 12, ahash: 12 };
const SIMILAR_HASH_DISTANCE_STORAGE_KEY = 'fjordlens.similarHashDistances.v2';
const SIMILAR_PHASH_DISTANCE_STORAGE_KEY = 'fjordlens.similarPhashDistance.v1';
const SIMILAR_METHOD_STORAGE_KEY = 'fjordlens.similarMethod.v1';
const SIMILAR_METHODS = new Set(['hash', 'ai', 'hybrid']);
const SIMILAR_AI_MIN_DEFAULT = 88;
const SIMILAR_AI_MIN_STORAGE_KEY = 'fjordlens.similarAiMin.v1';

function normalizeSimilarMethod(value) {
  const method = String(value || '').trim().toLowerCase();
  return SIMILAR_METHODS.has(method) ? method : 'hybrid';
}

function normalizeSimilarSourceFolder(relPath) {
  let folder = String(relPath || '').replace(/\\/g, '/').trim();
  if (!folder) return '';
  folder = folder.includes('/') ? folder.split('/').slice(0, -1).join('/') : '';
  if (folder === 'uploads') folder = '';
  else if (folder.startsWith('uploads/')) folder = folder.slice('uploads/'.length);
  if (folder.startsWith('converted/')) folder = folder.slice('converted/'.length);
  if (folder.startsWith('originals/')) folder = folder.slice('originals/'.length);
  return folder;
}

function setSimilarSourceFolderCoverage(coverage) {
  const sourceFolder = String(state.similarSourceFolder || '');
  if (!coverage || typeof coverage !== 'object') {
    state.similarSourceCoverageFolder = sourceFolder;
    state.similarSourceFolderCoverageKnown = false;
    state.similarSourceFolderEmbedded = 0;
    state.similarSourceFolderTotal = 0;
    state.similarSourceFolderMissing = 0;
    return;
  }
  const coverageFolder = normalizeSimilarSourceFolder(
    Object.prototype.hasOwnProperty.call(coverage, 'folder') ? coverage.folder : sourceFolder
  );
  state.similarSourceCoverageFolder = coverageFolder;
  state.similarSourceFolderEmbedded = Number(coverage.embedded) || 0;
  state.similarSourceFolderTotal = Number(coverage.total) || 0;
  state.similarSourceFolderMissing = Number(coverage.missing) || 0;
  state.similarSourceFolderCoverageKnown = (coverageFolder === sourceFolder);
}

function setSimilarSourceItem(item) {
  state.similarSourceItem = item || null;
  state.similarSourceFolder = normalizeSimilarSourceFolder(
    state.similarSourceItem && state.similarSourceItem.rel_path ? state.similarSourceItem.rel_path : ''
  );
  setSimilarSourceFolderCoverage(null);
  renderSimilarSource(state.similarSourceItem);
}

function isSimilarAiMethodAvailable() {
  if (!!state.aiAutoEnabled || !!state.aiRunning) return true;
  const hasSourceContext = !!state.similarSourceItem || Number(state.similarSourceId || 0) > 0;
  if (hasSourceContext) {
    const sourceFolder = String(state.similarSourceFolder || '');
    const coverageFolder = String(state.similarSourceCoverageFolder || '');
    if (state.similarSourceFolderCoverageKnown && coverageFolder === sourceFolder) {
      return Number(state.similarSourceFolderEmbedded || 0) > 0;
    }
    return false;
  }
  const embedded = Number(state.aiCoverageEmbedded || 0);
  return embedded > 0;
}

function shouldPreselectSimilarAiMethod() {
  if (!!state.aiAutoEnabled || !!state.aiRunning) return true;
  const sourceFolder = String(state.similarSourceFolder || '');
  const coverageFolder = String(state.similarSourceCoverageFolder || '');
  if (state.similarSourceFolderCoverageKnown && coverageFolder === sourceFolder) {
    return Number(state.similarSourceFolderEmbedded || 0) > 0;
  }
  return false;
}

function applyPreferredSimilarMethod(opts = {}) {
  const force = !!(opts && opts.force);
  if (!force && !!state.similarMethodTouchedInModal) return false;
  if (!shouldPreselectSimilarAiMethod()) return false;
  const preferred = normalizeSimilarMethodForAvailability('ai');
  if (preferred !== 'ai') return false;
  const current = currentSimilarMethod();
  if (current === 'ai') return false;
  storeSimilarMethod('ai');
  setSimilarMethodInput('ai');
  return true;
}

function normalizeSimilarMethodForAvailability(value) {
  const method = normalizeSimilarMethod(value);
  if (!isSimilarAiMethodAvailable() && method === 'ai') return 'hash';
  return method;
}

function updateSimilarMethodAvailability() {
  if (!els.similarMethodSelect) return;
  const aiOption = els.similarMethodSelect.querySelector('option[value="ai"]');
  const aiAvailable = isSimilarAiMethodAvailable();
  if (aiOption) {
    aiOption.disabled = !aiAvailable;
    aiOption.hidden = !aiAvailable;
  }
  const current = normalizeSimilarMethod(els.similarMethodSelect.value);
  const next = normalizeSimilarMethodForAvailability(current);
  if (next !== current) {
    storeSimilarMethod(next);
    setSimilarMethodInput(next);
  }
}

function readSimilarMethod() {
  try {
    const stored = window.localStorage.getItem(SIMILAR_METHOD_STORAGE_KEY);
    if (stored) return normalizeSimilarMethodForAvailability(stored);
  } catch {}
  return normalizeSimilarMethodForAvailability(state.similarMethod || 'hybrid');
}

function storeSimilarMethod(value) {
  const method = normalizeSimilarMethodForAvailability(value);
  state.similarMethod = method;
  try {
    window.localStorage.setItem(SIMILAR_METHOD_STORAGE_KEY, method);
  } catch {}
  return method;
}

function setSimilarMethodInput(value) {
  const method = normalizeSimilarMethodForAvailability(value);
  if (els.similarMethodSelect) els.similarMethodSelect.value = method;
  if (els.similarDistanceForm) els.similarDistanceForm.dataset.method = method;
  return method;
}

function currentSimilarMethod() {
  return normalizeSimilarMethodForAvailability(els.similarMethodSelect ? els.similarMethodSelect.value : state.similarMethod);
}

function normalizeSimilarAiMin(value, fallback = SIMILAR_AI_MIN_DEFAULT) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(100, n));
}

function readSimilarAiMin() {
  try {
    const stored = window.localStorage.getItem(SIMILAR_AI_MIN_STORAGE_KEY);
    if (stored !== null && stored !== undefined && stored !== '') {
      return normalizeSimilarAiMin(stored);
    }
  } catch {}
  return normalizeSimilarAiMin(state.similarAiMin, SIMILAR_AI_MIN_DEFAULT);
}

function storeSimilarAiMin(value) {
  const min = normalizeSimilarAiMin(value);
  state.similarAiMin = min;
  try {
    window.localStorage.setItem(SIMILAR_AI_MIN_STORAGE_KEY, String(min));
  } catch {}
  return min;
}

function setSimilarAiMinInput(value) {
  const min = normalizeSimilarAiMin(value);
  if (els.similarAiMinInput) els.similarAiMinInput.value = String(min);
  return min;
}

function currentSimilarAiMin() {
  return normalizeSimilarAiMin(els.similarAiMinInput ? els.similarAiMinInput.value : state.similarAiMin);
}

function normalizeSimilarHashDistance(value, fallback = 12) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(64, n));
}

function normalizeSimilarHashSettings(value = {}) {
  const src = (value && typeof value === 'object') ? value : {};
  return {
    phash: normalizeSimilarHashDistance(src.phash, SIMILAR_HASH_DISTANCE_DEFAULTS.phash),
    dhash: normalizeSimilarHashDistance(src.dhash, SIMILAR_HASH_DISTANCE_DEFAULTS.dhash),
    ahash: normalizeSimilarHashDistance(src.ahash, SIMILAR_HASH_DISTANCE_DEFAULTS.ahash),
  };
}

function readSimilarHashSettings() {
  try {
    const stored = window.localStorage.getItem(SIMILAR_HASH_DISTANCE_STORAGE_KEY);
    if (stored) {
      return normalizeSimilarHashSettings(JSON.parse(stored));
    }
  } catch {}
  try {
    const oldPhash = window.localStorage.getItem(SIMILAR_PHASH_DISTANCE_STORAGE_KEY);
    if (oldPhash !== null && oldPhash !== undefined && oldPhash !== '') {
      return normalizeSimilarHashSettings({ ...SIMILAR_HASH_DISTANCE_DEFAULTS, phash: oldPhash });
    }
  } catch {}
  if (state.similarHashDistances && typeof state.similarHashDistances === 'object') {
    return normalizeSimilarHashSettings(state.similarHashDistances);
  }
  return normalizeSimilarHashSettings(SIMILAR_HASH_DISTANCE_DEFAULTS);
}

function storeSimilarHashSettings(value) {
  const settings = normalizeSimilarHashSettings(value);
  state.similarHashDistances = settings;
  try {
    window.localStorage.setItem(SIMILAR_HASH_DISTANCE_STORAGE_KEY, JSON.stringify(settings));
  } catch {}
  return settings;
}

function setSimilarDistanceInputs(value) {
  const settings = normalizeSimilarHashSettings(value);
  if (els.similarPhashDistanceInput) els.similarPhashDistanceInput.value = String(settings.phash);
  if (els.similarDhashDistanceInput) els.similarDhashDistanceInput.value = String(settings.dhash);
  if (els.similarAhashDistanceInput) els.similarAhashDistanceInput.value = String(settings.ahash);
  return settings;
}

function currentSimilarHashInputValues() {
  return normalizeSimilarHashSettings({
    phash: els.similarPhashDistanceInput ? els.similarPhashDistanceInput.value : undefined,
    dhash: els.similarDhashDistanceInput ? els.similarDhashDistanceInput.value : undefined,
    ahash: els.similarAhashDistanceInput ? els.similarAhashDistanceInput.value : undefined,
  });
}

function _setSimilarModalStatus(message, kind = 'ok') {
  if (!els.similarModalStatus) return;
  const txt = String(message || '').trim();
  if (!txt) {
    els.similarModalStatus.classList.add('hidden');
    els.similarModalStatus.textContent = '';
    els.similarModalStatus.classList.remove('ok', 'err');
    return;
  }
  els.similarModalStatus.textContent = txt;
  els.similarModalStatus.classList.remove('hidden');
  els.similarModalStatus.classList.toggle('ok', kind === 'ok');
  els.similarModalStatus.classList.toggle('err', kind !== 'ok');
}

function closeSimilarModal(opts = {}) {
  const clearItems = opts && opts.clearItems !== false;
  if (els.similarModal) els.similarModal.classList.add('hidden');
  if (els.similarModalGrid) els.similarModalGrid.innerHTML = '';
  _setSimilarModalStatus('');
  if (clearItems) {
    state.similarModalItems = [];
    state.similarSourceId = 0;
    state.similarMethodTouchedInModal = false;
    state.similarAutoSelectAiPending = false;
    setSimilarSourceItem(null);
  }
}

function openSimilarModal() {
  if (!els.similarModal) return;
  els.similarModal.classList.remove('hidden');
}

function findPhotoItemById(photoId) {
  const id = Number(photoId || 0);
  if (!Number.isFinite(id) || id <= 0) return null;
  const pools = [state.items, state.viewerItems, state.similarModalItems];
  for (const pool of pools) {
    if (!Array.isArray(pool)) continue;
    const found = pool.find((it) => Number(it && it.id) === id);
    if (found) return found;
  }
  return null;
}

function renderSimilarSource(item) {
  if (!els.similarSourcePanel || !els.similarSourcePreview) return;
  els.similarSourcePreview.innerHTML = '';
  if (!item) {
    els.similarSourcePanel.classList.add('hidden');
    return;
  }
  if (els.similarSourceLabel) els.similarSourceLabel.textContent = tr('similar_source_label');
  const card = document.createElement('article');
  card.className = 'photo-card similar-source-card';
  card.innerHTML = cardHTML(item);
  try {
    const title = String(item.filename || item.rel_path || '').trim();
    if (title) card.setAttribute('title', title);
  } catch {}
  card.querySelectorAll('img').forEach((img) => {
    img.setAttribute('draggable', 'false');
  });
  card.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    closeSimilarModal({ clearItems: false });
    openViewerWithItems([item], 0);
  });
  els.similarSourcePreview.appendChild(card);
  els.similarSourcePanel.classList.remove('hidden');
}

function renderSimilarModalGrid(items, opts = {}) {
  if (!els.similarModalGrid) return;
  els.similarModalGrid.innerHTML = '';
  const arr = Array.isArray(items) ? items : [];
  const showEmpty = !(opts && opts.showEmpty === false);
  if (!arr.length) {
    if (showEmpty) {
      els.similarModalGrid.innerHTML = `<div class="similar-modal-empty">${escapeHtml(tr('similar_modal_empty'))}</div>`;
    }
    return;
  }
  arr.forEach((it, idx) => {
    appendCardTo(it, els.similarModalGrid);
    const card = els.similarModalGrid.lastElementChild;
    if (!card || !(card instanceof HTMLElement)) return;
    const hd = it && it.hash_distances && typeof it.hash_distances === 'object' ? it.hash_distances : null;
    if (hd) {
      const hashTitle = `pHash ${hd.phash ?? '-'} · dHash ${hd.dhash ?? '-'} · aHash ${hd.ahash ?? '-'} · match ${hd.matched_hashes ?? '-'}/3`;
      card.setAttribute('title', card.getAttribute('title') ? `${card.getAttribute('title')} · ${hashTitle}` : hashTitle);
    }
    if (Number.isFinite(Number(it && it.ai_similarity))) {
      const aiTitle = `AI ${(Number(it.ai_similarity) * 100).toFixed(1)}%`;
      card.setAttribute('title', card.getAttribute('title') ? `${card.getAttribute('title')} · ${aiTitle}` : aiTitle);
    }
    card.addEventListener('click', (ev) => {
      if (ev && ev.target && ev.target.closest && ev.target.closest('.info-icon-overlay')) return;
      if (_consumeMapperDragSelectClickSuppression()) {
        ev.preventDefault();
        ev.stopPropagation();
        return;
      }
      ev.preventDefault();
      ev.stopPropagation();
      const viewerItems = Array.isArray(state.similarModalItems) ? state.similarModalItems.slice() : [];
      if (!viewerItems.length) return;
      closeSimilarModal({ clearItems: false });
      openViewerWithItems(viewerItems, idx);
    }, true);
  });
}

async function loadSimilarForSource(sourceId, distanceValue) {
  let retryWithPreferredAi = false;
  const distances = storeSimilarHashSettings(distanceValue);
  const method = storeSimilarMethod(currentSimilarMethod());
  const aiMin = storeSimilarAiMin(currentSimilarAiMin());
  setSimilarMethodInput(method);
  setSimilarAiMinInput(aiMin);
  setSimilarDistanceInputs(distances);
  if (!sourceId) return;
  if (els.similarModalTitle) els.similarModalTitle.textContent = tr('similar_modal_title');
  if (!state.similarSourceItem) {
    setSimilarSourceItem(findPhotoItemById(sourceId));
  } else {
    renderSimilarSource(state.similarSourceItem);
  }
  _setSimilarModalStatus(tr('similar_modal_loading'), 'ok');
  if (els.similarDistanceApply) els.similarDistanceApply.disabled = true;
  [els.similarMethodSelect, els.similarAiMinInput, els.similarPhashDistanceInput, els.similarDhashDistanceInput, els.similarAhashDistanceInput].forEach((input) => {
    if (input) input.disabled = true;
  });
  renderSimilarModalGrid([], { showEmpty: false });
  try {
    const qs = new URLSearchParams({
      limit: '120',
      mode: method,
      ai_min_similarity: String(aiMin / 100),
      distance: String(distances.phash),
      phash_distance: String(distances.phash),
      dhash_distance: String(distances.dhash),
      ahash_distance: String(distances.ahash),
    });
    const res = await fetch(`/api/photos/${sourceId}/similar-phash?${qs.toString()}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || data.ok === false) {
      _setSimilarModalStatus((data && data.error) ? String(data.error) : tr('similar_fetch_failed'), 'err');
      return;
    }
    const items = Array.isArray(data.items) ? data.items : [];
    if (data.source_item && typeof data.source_item === 'object') {
      setSimilarSourceItem(data.source_item);
    }
    if (data.ai_folder_coverage && typeof data.ai_folder_coverage === 'object') {
      setSimilarSourceFolderCoverage(data.ai_folder_coverage);
      updateSimilarMethodAvailability();
      if (state.similarAutoSelectAiPending && applyPreferredSimilarMethod()) {
        retryWithPreferredAi = (method !== 'ai');
      }
    }
    state.similarModalItems = items;
    const returnedDistances = data && data.distances && typeof data.distances === 'object' ? data.distances : distances;
    const returnedMethod = normalizeSimilarMethod((data && data.method) || method);
    const returnedAiMin = normalizeSimilarAiMin(
      Number.isFinite(Number(data && data.ai_min_similarity)) ? Number(data.ai_min_similarity) * 100 : aiMin,
      aiMin
    );
    const msgKey = returnedMethod === 'ai'
      ? 'similar_modal_count_ai'
      : (returnedMethod === 'hybrid' ? 'similar_modal_count_hybrid' : 'similar_modal_count');
    const msg = tr(msgKey)
      .replace('{count}', String(items.length))
      .replace('{aiMin}', String(returnedAiMin))
      .replace('{phash}', String(returnedDistances.phash ?? distances.phash))
      .replace('{dhash}', String(returnedDistances.dhash ?? distances.dhash))
      .replace('{ahash}', String(returnedDistances.ahash ?? distances.ahash));
    _setSimilarModalStatus(items.length ? msg : tr('similar_modal_empty'), items.length ? 'ok' : 'ok');
    if (els.similarModalTitle) {
      els.similarModalTitle.textContent = `${tr('similar_modal_title')} (${items.length})`;
    }
    renderSimilarModalGrid(items);
  } catch {
    _setSimilarModalStatus(tr('similar_fetch_error'), 'err');
  } finally {
    state.similarAutoSelectAiPending = false;
    if (els.similarDistanceApply) els.similarDistanceApply.disabled = false;
    [els.similarMethodSelect, els.similarAiMinInput, els.similarPhashDistanceInput, els.similarDhashDistanceInput, els.similarAhashDistanceInput].forEach((input) => {
      if (input) input.disabled = false;
    });
  }
  if (retryWithPreferredAi) {
    await loadSimilarForSource(sourceId, distances);
  }
}

async function openSimilarForSelected(){
  const sourceId = _resolveSelectedPhotoIdForSimilar();
  if (!sourceId) return;
  if (els.viewer && !els.viewer.classList.contains('hidden')) {
    closeViewer();
  }
  state.similarSourceId = sourceId;
  state.similarMethodTouchedInModal = false;
  state.similarAutoSelectAiPending = true;
  setSimilarSourceItem(findPhotoItemById(sourceId));
  state.similarModalItems = [];
  updateSimilarMethodAvailability();
  setSimilarMethodInput(readSimilarMethod());
  applyPreferredSimilarMethod({ force: true });
  setSimilarAiMinInput(readSimilarAiMin());
  const distances = setSimilarDistanceInputs(readSimilarHashSettings());
  renderSimilarModalGrid([], { showEmpty: false });
  openSimilarModal();
  await loadSimilarForSource(sourceId, distances);
}
const viSimilarBtn = document.getElementById('viSimilarBtn');
if (viSimilarBtn) viSimilarBtn.addEventListener('click', openSimilarForSelected);
if (els.similarBtn) els.similarBtn.addEventListener('click', openSimilarForSelected);
if (els.similarDistanceForm) {
  els.similarDistanceForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const sourceId = Number(state.similarSourceId || _resolveSelectedPhotoIdForSimilar() || 0);
    if (!sourceId) return;
    loadSimilarForSource(sourceId, currentSimilarHashInputValues()).catch(() => {
      _setSimilarModalStatus(tr('similar_fetch_error'), 'err');
    });
  });
}
if (els.similarMethodSelect) {
  els.similarMethodSelect.addEventListener('change', () => {
    state.similarMethodTouchedInModal = true;
    state.similarAutoSelectAiPending = false;
    const method = storeSimilarMethod(els.similarMethodSelect.value);
    setSimilarMethodInput(method);
    updateSimilarMethodAvailability();
  });
  updateSimilarMethodAvailability();
  setSimilarMethodInput(readSimilarMethod());
}
if (els.similarAiMinInput) {
  els.similarAiMinInput.addEventListener('change', () => {
    setSimilarAiMinInput(storeSimilarAiMin(els.similarAiMinInput.value));
  });
  setSimilarAiMinInput(readSimilarAiMin());
}
if (els.similarModalClose) {
  els.similarModalClose.addEventListener('click', () => closeSimilarModal());
}
if (els.similarModal) {
  els.similarModal.addEventListener('click', (e) => {
    const t = e && e.target;
    if (t === els.similarModal) {
      closeSimilarModal();
      return;
    }
    if (t && t.classList && t.classList.contains('modal-backdrop')) closeSimilarModal();
  });
}

// Mobile drawer toggle
function openDrawer(){ document.body.classList.add("drawer-open"); }
function closeDrawer(){ document.body.classList.remove("drawer-open"); }
els.menuBtn && els.menuBtn.addEventListener("click", () => {
  if (document.body.classList.contains("drawer-open")) closeDrawer(); else openDrawer();
});
els.drawerBackdrop && els.drawerBackdrop.addEventListener("click", closeDrawer);
window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

// Initial load
const _initialRoute = _readRouteStateFromUrl();
if (_initialRoute.view) {
  state.view = _initialRoute.view;
}
if (state.view === 'mapper') {
  state.mapperPath = _initialRoute.mapperPath || '';
  state.folder = state.mapperPath || null;
} else if (state.view === 'settings') {
  state.settingsTab = _normalizeSettingsTab(_initialRoute.settingsTab) || '';
}

applyUiLanguage();
startAppUpdateBadgePolling();

let videoSettingsRequestVersion = 0;
let videoSettingsSavePending = false;

function renderVideoPlaybackSettings(data) {
  if (!data || data.ok === false || typeof data.autoplay !== 'boolean') return;
  state.videoAutoplay = data.autoplay;
  if (els.videoAutoplayToggle) els.videoAutoplayToggle.checked = data.autoplay;
  if (els.videoSettingsStatus) {
    delete els.videoSettingsStatus.dataset.tone;
    els.videoSettingsStatus.textContent = tr(data.autoplay ? 'video_autoplay_on' : 'video_autoplay_off');
  }
  syncViewerVideoPlayOverlay();
}

async function loadVideoPlaybackSettings(options = {}) {
  if (videoSettingsSavePending) {
    return { ok: true, autoplay: !!state.videoAutoplay };
  }
  const requestVersion = ++videoSettingsRequestVersion;
  try {
    const response = await fetch('/api/settings/video', { cache: 'no-store' });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data || data.ok === false || typeof data.autoplay !== 'boolean') {
      throw new Error((data && data.error) || 'settings_failed');
    }
    if (requestVersion !== videoSettingsRequestVersion) return data;
    renderVideoPlaybackSettings(data);
    return data;
  } catch (error) {
    if (requestVersion === videoSettingsRequestVersion && !options.silent && els.videoSettingsStatus) {
      els.videoSettingsStatus.dataset.tone = 'error';
      els.videoSettingsStatus.textContent = tr('video_settings_load_failed');
    }
    throw error;
  }
}

async function saveVideoPlaybackSettings(autoplay) {
  const requestVersion = ++videoSettingsRequestVersion;
  const response = await fetch('/api/settings/video', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ autoplay: autoplay === true }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data || data.ok === false || typeof data.autoplay !== 'boolean') {
    throw new Error((data && data.error) || 'settings_failed');
  }
  if (requestVersion !== videoSettingsRequestVersion) return data;
  renderVideoPlaybackSettings(data);
  return data;
}

function renderHeicConversionSettings(data) {
  if (!data || !data.ok) return;
  if (els.heicConvertToggle) els.heicConvertToggle.checked = !!data.convert_on_upload;
  if (els.heicKeepToggle) els.heicKeepToggle.checked = !!data.keep_originals;
  if (els.heicStatus) els.heicStatus.textContent = `HEIC: konvertering ${data.convert_on_upload ? 'til' : 'fra'}, ${data.keep_originals ? 'bevar originaler' : 'slet originaler'}`;
}

function renderRawConversionSettings(data) {
  if (!data || !data.ok) return;
  if (els.rawConvertToggle) els.rawConvertToggle.checked = !!data.convert_on_upload;
  if (els.rawKeepToggle) els.rawKeepToggle.checked = !!data.keep_originals;
  if (els.rawStatus) els.rawStatus.textContent = `RAW/DNG: konvertering ${data.convert_on_upload ? 'til' : 'fra'}, ${data.keep_originals ? 'bevar originaler' : 'slet originaler'}`;
}

function renderMovConversionSettings(data) {
  if (!data || !data.ok) return;
  if (els.movConvertToggle) els.movConvertToggle.checked = !!data.convert_on_upload;
  if (els.movKeepToggle) els.movKeepToggle.checked = !!data.keep_originals;
  if (els.movDeviceSelect) els.movDeviceSelect.value = String(data.device || 'gpu') === 'cpu' ? 'cpu' : 'gpu';
  if (els.movConcurrencySelect) els.movConcurrencySelect.value = String(Math.max(1, Math.min(4, Number(data.concurrency || 1))));
  if (els.movDeviceInfo) {
    if (String(data.device || 'gpu') === 'cpu') {
      els.movDeviceInfo.textContent = 'Aktiv: CPU · GPU-konvertering slået fra';
    } else if (data.gpu_available) {
      els.movDeviceInfo.textContent = `Aktiv: NVIDIA GPU · NVENC${data.nvdec_available ? ' + NVDEC' : ''}`;
    } else {
      els.movDeviceInfo.textContent = 'GPU valgt, men NVENC er ikke tilgængelig · CPU-fallback bruges';
    }
  }
  if (els.movStatus) els.movStatus.textContent = `MOV: konvertering ${data.convert_on_upload ? 'til' : 'fra'}, ${data.keep_originals ? 'bevar originaler' : 'slet originaler'}`;
}

function conversionTypeConfig(type) {
  if (type === 'raw') {
    return {
      type: 'raw',
      settingsUrl: '/api/settings/raw',
      bulkUrl: '/api/raw/convert-existing',
      statusUrl: '/api/raw/convert-existing/status',
      render: renderRawConversionSettings,
      titleKey: 'conversion_scope_title_raw',
      label: 'RAW',
      startText: 'RAW-konvertering starter…',
      runningText: 'RAW-konvertering kører…',
      doneText: 'RAW-konvertering færdig',
      failText: 'Kunne ikke starte RAW-konvertering',
      buttonText: 'Konvertér eksisterende RAW/DNG → JPEG',
    };
  }
  if (type === 'mov') {
    return {
      type: 'mov',
      settingsUrl: '/api/settings/mov',
      bulkUrl: '/api/mov/convert-existing',
      statusUrl: '/api/mov/convert-existing/status',
      render: renderMovConversionSettings,
      titleKey: 'conversion_scope_title_mov',
      label: 'MOV',
      startText: 'MOV-konvertering starter…',
      runningText: 'MOV-konvertering kører…',
      doneText: 'MOV-konvertering færdig',
      failText: 'Kunne ikke starte MOV-konvertering',
      buttonText: 'Konvertér eksisterende MOV → MP4',
    };
  }
  return {
    type: 'heic',
    settingsUrl: '/api/settings/heic',
    bulkUrl: '/api/heic/convert-existing',
    statusUrl: '/api/heic/convert-existing/status',
    render: renderHeicConversionSettings,
    titleKey: 'conversion_scope_title_heic',
    label: 'HEIC',
    startText: 'HEIC-konvertering starter…',
    runningText: 'HEIC-konvertering kører…',
    doneText: 'HEIC-konvertering færdig',
    failText: 'Kunne ikke starte HEIC-konvertering',
    buttonText: 'Konvertér eksisterende HEIC → JPEG',
  };
}

async function loadConversionSettings(type = null) {
  const types = type ? [type] : ['heic', 'raw', 'mov'];
  await Promise.all(types.map(async (itemType) => {
    const cfg = conversionTypeConfig(itemType);
    try {
      const r = await fetch(cfg.settingsUrl, { cache: 'no-store' });
      const d = await r.json();
      if (!r.ok || !d || d.ok === false) throw new Error((d && d.error) || 'settings_failed');
      cfg.render(d);
    } catch {
      const statusEl = itemType === 'raw' ? els.rawStatus : (itemType === 'mov' ? els.movStatus : els.heicStatus);
      if (statusEl) statusEl.textContent = `${cfg.label}: kunne ikke hente indstillinger`;
    }
  }));
}

async function saveConversionSettings(type, body) {
  const cfg = conversionTypeConfig(type);
  const r = await fetch(cfg.settingsUrl, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)});
  const d = await r.json().catch(()=>({}));
  if (!r.ok || !d || d.ok === false) throw new Error((d && d.error) || 'settings_failed');
  cfg.render(d);
  return d;
}

function handleConversionSettingsSaveError(type) {
  showStatus('Kunne ikke gemme konverteringsindstillingen', 'err');
  loadConversionSettings(type).catch(()=>{});
}

function updateConversionScopeModalText() {
  const pendingType = state.conversionScopePendingType || 'heic';
  const cfg = conversionTypeConfig(pendingType);
  if (els.conversionScopeModalTitle) els.conversionScopeModalTitle.textContent = tr(cfg.titleKey);
  if (els.conversionScopeModalText) els.conversionScopeModalText.textContent = tr('conversion_scope_text');
  if (els.conversionScopeModalNew) els.conversionScopeModalNew.textContent = tr('conversion_scope_new');
  if (els.conversionScopeModalAll) els.conversionScopeModalAll.textContent = tr('conversion_scope_all');
  if (els.conversionScopeModalCancel) els.conversionScopeModalCancel.textContent = tr('conversion_scope_cancel');
  if (els.conversionScopeModalClose) els.conversionScopeModalClose.textContent = tr('scan_modal_close');
}

function openConversionScopeModal(type) {
  state.conversionScopePendingType = conversionTypeConfig(type).type;
  updateConversionScopeModalText();
  if (els.conversionScopeModal) els.conversionScopeModal.classList.remove('hidden');
}

function closeConversionScopeModal(options = {}) {
  const pendingType = state.conversionScopePendingType;
  if (els.conversionScopeModal) els.conversionScopeModal.classList.add('hidden');
  state.conversionScopePendingType = null;
  if (options && options.restore && pendingType) {
    loadConversionSettings(pendingType).catch(()=>{});
  }
}

function conversionProgressSummary(data) {
  if (data.running && data.progress?.phase === 'checking') {
    const pr = data.progress;
    if (!pr.check_stage) return {text: 'Henter filliste…', percent: null};
    if (pr.check_stage === 'disk') return {
      text: `Gennemgår disken: ${Number(pr.scanned || 0)} filer undersøgt · ${Number(pr.found || 0)} originalfiler fundet · ${Number(pr.added || 0)} ikke registreret i databasen`,
      percent: null,
    };
    const checked = Number(pr.checked || 0), total = Number(pr.check_total || 0);
    const percent = total ? Math.round(100 * checked / total) : 100;
    const text = pr.check_stage === 'metadata'
      ? `Undersøger konverteringshistorik: ${checked}/${total} · ${percent}%`
      : `Undersøger eksisterende filer: ${checked}/${total} · ${percent}% · ${Number(pr.pending || 0)} mangler konvertering · ${Number(pr.skipped || 0)} allerede konverteret`;
    return {text, percent};
  }
  const pr = data.running ? (data.progress || {}) : (data.result || {});
  if (!data.running && !data.result) return {text: 'Ikke startet', percent: null};
  if (pr.ok === false) return {text: `Fejl: ${pr.error || 'Konverteringen blev afbrudt'}`, percent: null};
  const total = Number(pr.total || 0), converted = Number(pr.processed || 0), errors = Number(pr.errors || 0);
  const done = Math.min(total, converted + errors);
  const percent = total ? Math.round(100 * done / total) : (data.running ? null : 100);
  const phase = data.running ? 'Konverterer' : (pr.stopped ? 'Stoppet' : 'Færdig');
  const counts = `${phase}: ${done}/${total} behandlet${percent === null ? '' : ` · ${percent}%`} · ${converted} konverteret · ${errors} fejl · ${Number(pr.skipped || 0)} allerede konverteret`;
  return {text: counts + (data.running && pr.current ? ` · Aktuel fil: ${pr.current}` : ''), percent};
}

const conversionPolls = new Map();
function watchExistingConversion(type) {
  const previous = conversionPolls.get(type);
  if (previous) clearTimeout(previous.timer);
  const token = {timer: null, sawRunning: false};
  conversionPolls.set(type, token);
  const cfg = conversionTypeConfig(type);
  const button = document.getElementById(`${type}BulkConvertBtn`);
  const label = document.getElementById(`${type}BulkProgressStatus`);
  const bar = document.getElementById(`${type}BulkProgressBar`);
  const poll = async () => {
    if (conversionPolls.get(type) !== token) return;
    try {
      const response = await fetch(cfg.statusUrl);
      const data = await response.json();
      if (conversionPolls.get(type) !== token) return;
      if (!response.ok || !data.ok) throw new Error(data.error || 'Kunne ikke hente status');
      const summary = conversionProgressSummary(data);
      if (label) label.textContent = summary.text;
      if (bar) {
        bar.hidden = !data.running && !data.result;
        if (summary.percent === null) bar.removeAttribute('value'); else bar.value = summary.percent;
      }
      if (button) {
        button.disabled = !!data.running;
        button.classList.toggle('loading', !!data.running);
        button.textContent = data.running ? 'Konverterer…' : cfg.buttonText;
      }
      if (!data.running) {
        if (token.sawRunning) {
          await loadPhotos();
          if (state.view === 'mapper') loadMapperTools();
        }
        return;
      }
      token.sawRunning = true;
    } catch (error) {
      if (conversionPolls.get(type) !== token) return;
      if (label) label.textContent = `Status utilgængelig · prøver igen: ${error.message}`;
    }
    token.timer = setTimeout(poll, 1200);
  };
  void poll();
}

async function startExistingConversion(type, btn = null) {
  const cfg = conversionTypeConfig(type);
  const label = document.getElementById(`${type}BulkProgressStatus`);
  try {
    if (btn) { btn.disabled = true; btn.classList.add('loading'); }
    if (label) label.textContent = 'Starter…';
    const response = await fetch(cfg.bulkUrl, {method: 'POST'});
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error(data.error || cfg.failText);
    watchExistingConversion(type);
  } catch (error) {
    if (label) label.textContent = error.message;
    if (btn) { btn.disabled = false; btn.classList.remove('loading'); }
    showStatus(error.message, 'err');
  }
}

// Resolve user role early to gate admin UI (wrapped to avoid top-level await)
(async () => {
  try {
    const mr = await fetch('/api/me');
    const mj = await mr.json();
    if (mr.ok && mj && mj.ok && mj.item) {
      state.currentUser = { ...mj.item, role: mj.item.role || 'user' };
      renderMapperContext(state.mapperPath || '');
    }
  } catch {}
  try {
    const role = (state.currentUser && state.currentUser.role) ? String(state.currentUser.role) : 'user';
    if (role !== 'admin') {
      const settingsBtn = document.querySelector('.nav-item[data-view="settings"]');
      if (settingsBtn) settingsBtn.style.display = 'none';
      document.querySelectorAll('.mobile-nav-item[data-view="settings"]').forEach(el=>{ el.style.display = 'none'; });
      if (state.view === 'settings') state.view = 'timeline';
    }
    if (role === 'admin') {
      if (els.editUploaderBtn) els.editUploaderBtn.classList.remove('hidden');
      if (els.viEditUploaderBtn) els.viEditUploaderBtn.classList.remove('hidden');
      startLogs();
    }
  } catch {}
})();

setView(state.view, { syncUrl: false, personId: _initialRoute.personId, cameraModel: _initialRoute.cameraModel }).then(async () => {
  // Start with a quick status check in case scan was running
  if (SCAN_FEATURES_ENABLED) {
    fetch("/api/scan/status").then(r => r.json()).then(d => {
      if (d && d.running) {
        state.scanning = true;
        updateScanButton();
        pollScanStatus();
      }
    }).catch(() => {});
  }
  try {
    const role = (state.currentUser && state.currentUser.role) ? String(state.currentUser.role) : 'user';
    if (role === 'admin') loadVideoPlaybackSettings({ silent: true }).catch(() => {});
  } catch {}
  loadUploadFileTypeSettings({ silent: true }).catch(() => {});
  // Load conversion settings into toggles
  try {
    loadConversionSettings().catch(()=>{});
  } catch {}
  // Restore each conversion status independently after reopening the page.
  if (state.currentUser?.role === 'admin') {
    for (const type of ['heic', 'raw', 'mov']) watchExistingConversion(type);
  }
  _announceUploadResumeDraftIfNeeded();
  try {
    if (els.uploadMonitor) els.uploadMonitor.classList.add('hidden');
  } catch {}
  startMapperDiskSyncWatcher();
  startBackgroundWorkStatus();
  // Safety: remove any stray backdrops/overlays that might block UI after reload
  try { document.querySelectorAll('.modal-backdrop[data-ephemeral="1"]').forEach(el=>{ if(el.parentElement) el.parentElement.removeChild(el); }); } catch{}
  try { document.querySelectorAll('.upload-overlay').forEach(el=> el.classList.remove('active')); } catch{}
  // Watchdog: every 5s remove any backdrop with no visible modal child
  setInterval(()=>{
    try {
      document.querySelectorAll('.modal-backdrop[data-ephemeral="1"]').forEach(el=>{
        const hasModal = !!el.querySelector('.gps-modal:not(.hidden)');
        if (!hasModal) { if (el.parentElement) el.parentElement.removeChild(el); }
      });
      document.querySelectorAll('.upload-overlay').forEach(el=>{ if (!el.classList.contains('active')) el.classList.remove('active'); });
    } catch{}
  }, 1000);
});

if (els.videoAutoplayToggle) {
  els.videoAutoplayToggle.addEventListener('change', async () => {
    const previous = !!state.videoAutoplay;
    const desired = !!els.videoAutoplayToggle.checked;
    els.videoAutoplayToggle.disabled = true;
    videoSettingsSavePending = true;
    try {
      await saveVideoPlaybackSettings(desired);
    } catch (_) {
      state.videoAutoplay = previous;
      els.videoAutoplayToggle.checked = previous;
      if (els.videoSettingsStatus) {
        els.videoSettingsStatus.dataset.tone = 'error';
        els.videoSettingsStatus.textContent = tr('video_settings_save_failed');
      }
    } finally {
      videoSettingsSavePending = false;
      els.videoAutoplayToggle.disabled = false;
    }
  });
}

// Conversion settings handlers
try {
  if (els.heicConvertToggle) els.heicConvertToggle.addEventListener('change', async ()=>{
    try {
      if (els.heicConvertToggle.checked) {
        await saveConversionSettings('heic', { convert_on_upload: true });
        openConversionScopeModal('heic');
      } else {
        await saveConversionSettings('heic', { convert_on_upload: false });
      }
    } catch { handleConversionSettingsSaveError('heic'); }
  });
  if (els.heicKeepToggle) els.heicKeepToggle.addEventListener('change', async ()=>{
    try {
      await saveConversionSettings('heic', { keep_originals: !!els.heicKeepToggle.checked });
    } catch { handleConversionSettingsSaveError('heic'); }
  });
  if (els.rawConvertToggle) els.rawConvertToggle.addEventListener('change', async ()=>{
    try {
      if (els.rawConvertToggle.checked) {
        await saveConversionSettings('raw', { convert_on_upload: true });
        openConversionScopeModal('raw');
      } else {
        await saveConversionSettings('raw', { convert_on_upload: false });
      }
    } catch { handleConversionSettingsSaveError('raw'); }
  });
  if (els.rawKeepToggle) els.rawKeepToggle.addEventListener('change', async ()=>{
    try {
      await saveConversionSettings('raw', { keep_originals: !!els.rawKeepToggle.checked });
    } catch { handleConversionSettingsSaveError('raw'); }
  });
  if (els.movConvertToggle) els.movConvertToggle.addEventListener('change', async ()=>{
    try {
      if (els.movConvertToggle.checked) {
        await saveConversionSettings('mov', { convert_on_upload: true });
        openConversionScopeModal('mov');
      } else {
        await saveConversionSettings('mov', { convert_on_upload: false });
      }
    } catch { handleConversionSettingsSaveError('mov'); }
  });
  if (els.movKeepToggle) els.movKeepToggle.addEventListener('change', async ()=>{
    try {
      await saveConversionSettings('mov', { keep_originals: !!els.movKeepToggle.checked });
    } catch { handleConversionSettingsSaveError('mov'); }
  });
  if (els.movDeviceSelect) els.movDeviceSelect.addEventListener('change', async ()=>{
    try {
      els.movDeviceSelect.disabled = true;
      await saveConversionSettings('mov', { device: els.movDeviceSelect.value === 'cpu' ? 'cpu' : 'gpu' });
      showStatus(`Videokonvertering bruger nu ${els.movDeviceSelect.value === 'cpu' ? 'CPU' : 'NVIDIA GPU'}.`, 'ok');
    } catch {
      handleConversionSettingsSaveError('mov');
    } finally {
      els.movDeviceSelect.disabled = false;
    }
  });
  if (els.movConcurrencySelect) els.movConcurrencySelect.addEventListener('change', async ()=>{
    try {
      els.movConcurrencySelect.disabled = true;
      const concurrency = Math.max(1, Math.min(4, Number(els.movConcurrencySelect.value || 1)));
      await saveConversionSettings('mov', { concurrency });
      showStatus(`Konverteringskø sat til ${concurrency} samtidige job${concurrency === 1 ? '' : 's'}.`, 'ok');
    } catch {
      handleConversionSettingsSaveError('mov');
    } finally {
      els.movConcurrencySelect.disabled = false;
    }
  });
  if (els.conversionScopeModalClose) els.conversionScopeModalClose.addEventListener('click', ()=> closeConversionScopeModal({ restore: true }));
  if (els.conversionScopeModalCancel) els.conversionScopeModalCancel.addEventListener('click', ()=> closeConversionScopeModal({ restore: true }));
  if (els.conversionScopeModal) {
    els.conversionScopeModal.addEventListener('click', (e) => {
      if (e.target === els.conversionScopeModal) closeConversionScopeModal({ restore: true });
    });
  }
  if (els.conversionScopeModalNew) els.conversionScopeModalNew.addEventListener('click', async ()=>{
    const pendingType = state.conversionScopePendingType;
    closeConversionScopeModal();
    if (!pendingType) return;
    try {
      await saveConversionSettings(pendingType, { convert_on_upload: true });
    } catch {
      showStatus('Kunne ikke gemme konverteringsindstilling', 'err');
      loadConversionSettings(pendingType).catch(()=>{});
    }
  });
  if (els.conversionScopeModalAll) els.conversionScopeModalAll.addEventListener('click', async ()=>{
    const pendingType = state.conversionScopePendingType;
    closeConversionScopeModal();
    if (!pendingType) return;
    try {
      await saveConversionSettings(pendingType, { convert_on_upload: true });
      await startExistingConversion(pendingType);
    } catch {
      showStatus('Kunne ikke starte konvertering', 'err');
      loadConversionSettings(pendingType).catch(()=>{});
    }
  });
  if (els.heicBulkConvertBtn) els.heicBulkConvertBtn.addEventListener('click', async ()=>{
    startExistingConversion('heic', els.heicBulkConvertBtn);
  });

  if (els.rawBulkConvertBtn) els.rawBulkConvertBtn.addEventListener('click', async ()=>{
    startExistingConversion('raw', els.rawBulkConvertBtn);
  });
  if (els.movBulkConvertBtn) els.movBulkConvertBtn.addEventListener('click', async ()=>{
    startExistingConversion('mov', els.movBulkConvertBtn);
  });
} catch {}

// --- Embedded Admin Panels ---

async function initForgotPasswordToggle(){
  const cb = document.getElementById('fp_toggle');
  if (!cb) return;
  try{
    const r = await fetch('/api/admin/forgot-password-toggle');
    const js = await r.json();
    cb.checked = js && js.enabled !== false;
  }catch{ cb.checked = true; }
  cb.addEventListener('change', async () => {
    try{
      await fetch('/api/admin/forgot-password-toggle', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ enabled: cb.checked }),
      });
    }catch{}
  });
}

async function renderMailSettingsPanel(){
  const inner = document.getElementById('mailSettingsInner');
  if (!inner) return;
  inner.textContent = 'Indlæser…';
  let js;
  try{
    const r = await fetch('/api/admin/mail-settings');
    js = await r.json();
  }catch{
    inner.innerHTML = '<div class="empty">Kan ikke hente mailopsætning.</div>';
    return;
  }
  if (!js || !js.ok){
    inner.innerHTML = `<div class="empty">Kan ikke hente mailopsætning. ${escapeHtml((js && js.error) || '')}</div>`;
    return;
  }
  if (js.hub_managed){
    inner.innerHTML = '<p class="mini-label">Denne installation bruger FjordHubs mailopsætning. Selve mailafsendelsen konfigureres under Indstillinger i FjordHub.</p>';
    return;
  }
  const configured = !!js.configured;
  inner.innerHTML = `
    <p class="mini-label" style="margin-bottom:12px;">Fx Gmail eller Resend. Du sender en testmail for at bekræfte at den virker, før den gemmes.</p>
    <div id="ms_status" style="margin-bottom:10px;"></div>
    <div class="form-row"><label for="ms_from">Afsender-email</label><input id="ms_from" type="email" placeholder="noreply@dit-domæne.dk" value="${escapeHtml(js.smtp_from || '')}"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
      <div class="form-row"><label for="ms_user">SMTP-brugernavn</label><input id="ms_user" placeholder='fx din Gmail-adresse, eller "resend"' value="${escapeHtml(js.smtp_user || '')}"></div>
      <div class="form-row"><label for="ms_password">Adgangskode / API-nøgle</label><input id="ms_password" type="password" placeholder="${configured ? 'Lad stå tom for at beholde den nuværende' : ''}"></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 100px;gap:10px;">
      <div class="form-row"><label for="ms_host">SMTP-server</label><input id="ms_host" placeholder="fx smtp.resend.com" value="${escapeHtml(js.smtp_host || 'smtp.gmail.com')}"></div>
      <div class="form-row"><label for="ms_port">Port</label><input id="ms_port" type="number" value="${Number(js.smtp_port) || 465}"></div>
    </div>
    <button id="ms_save" class="btn primary" style="margin-top:6px;">Test og gem</button>

    <div id="ms_test_modal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,.6);align-items:center;justify-content:center;z-index:9999;">
      <div style="width:400px;max-width:92vw;background:var(--panel,#0f1115);border:1px solid var(--border,#2a2f3a);border-radius:12px;padding:18px;">
        <h3 style="margin:0 0 6px;">Send en testmail først</h3>
        <p class="mini-label" style="margin:0 0 12px;">Vi sender en rigtig mail med de nye indstillinger, så du kan bekræfte at den kommer frem, før den gemmes.</p>
        <div id="ms_test_ask">
          <div class="form-row"><label for="ms_test_to">Send testmail til</label><input id="ms_test_to" type="email" placeholder="din@email.dk"></div>
          <div id="ms_test_error" class="empty" style="display:none;color:#e57373;margin-top:6px;"></div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;">
            <button type="button" class="btn" id="ms_test_cancel">Annuller</button>
            <button type="button" class="btn primary" id="ms_test_send">Send testmail</button>
          </div>
        </div>
        <div id="ms_test_sent" style="display:none;">
          <p class="mini-label" style="color:#8fd19e;">Testmailen er sendt. Tjek indbakken (og Spam) for at bekræfte at den kom frem.</p>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;">
            <button type="button" class="btn" id="ms_test_retry">Prøv en anden adresse</button>
            <button type="button" class="btn primary" id="ms_test_confirm">Jeg modtog mailen</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const statusEl = document.getElementById('ms_status');
  const modal = document.getElementById('ms_test_modal');
  const askStep = document.getElementById('ms_test_ask');
  const sentStep = document.getElementById('ms_test_sent');
  const errorBox = document.getElementById('ms_test_error');
  const testToInput = document.getElementById('ms_test_to');
  const saveBtn = document.getElementById('ms_save');
  const sendBtn = document.getElementById('ms_test_send');
  const confirmBtn = document.getElementById('ms_test_confirm');

  function currentValues(){
    return {
      smtp_user: document.getElementById('ms_user').value,
      smtp_password: document.getElementById('ms_password').value,
      smtp_host: document.getElementById('ms_host').value,
      smtp_port: document.getElementById('ms_port').value,
      smtp_from: document.getElementById('ms_from').value,
    };
  }
  function openModal(){
    askStep.style.display = '';
    sentStep.style.display = 'none';
    errorBox.style.display = 'none';
    testToInput.value = '';
    modal.style.display = 'flex';
    testToInput.focus();
  }
  function closeModal(){ modal.style.display = 'none'; }

  saveBtn.addEventListener('click', openModal);
  document.getElementById('ms_test_cancel').addEventListener('click', closeModal);
  document.getElementById('ms_test_retry').addEventListener('click', openModal);

  sendBtn.addEventListener('click', async () => {
    const testTo = testToInput.value.trim();
    if (!testTo) { testToInput.focus(); return; }
    errorBox.style.display = 'none';
    sendBtn.disabled = true; sendBtn.textContent = 'Sender…';
    try{
      const body = Object.assign(currentValues(), { test_to: testTo });
      const r = await fetch('/api/admin/mail-settings/test', {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body),
      });
      const data = await r.json();
      if (r.ok && data.ok){
        askStep.style.display = 'none';
        sentStep.style.display = '';
      } else {
        errorBox.textContent = (data && data.error) || 'Kunne ikke sende testmailen.';
        errorBox.style.display = '';
      }
    }catch{
      errorBox.textContent = 'Kunne ikke kontakte serveren.';
      errorBox.style.display = '';
    }finally{
      sendBtn.disabled = false; sendBtn.textContent = 'Send testmail';
    }
  });

  confirmBtn.addEventListener('click', async () => {
    confirmBtn.disabled = true; confirmBtn.textContent = 'Gemmer…';
    try{
      const r = await fetch('/api/admin/mail-settings', {
        method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(currentValues()),
      });
      const data = await r.json();
      closeModal();
      if (r.ok && data.ok){
        statusEl.innerHTML = '<p class="mini-label" style="color:#8fd19e;">Mailopsætningen er gemt.</p>';
        renderMailSettingsPanel();
      } else {
        statusEl.innerHTML = `<p class="mini-label" style="color:#e57373;">${escapeHtml((data && data.error) || 'Kunne ikke gemme.')}</p>`;
      }
    }catch{
      closeModal();
      statusEl.innerHTML = '<p class="mini-label" style="color:#e57373;">Kunne ikke kontakte serveren.</p>';
    }finally{
      confirmBtn.disabled = false; confirmBtn.textContent = 'Jeg modtog mailen';
    }
  });
}

const normalizeAclFolder = (value) => String(value || '')
  .replace(/\\/g, '/')
  .replace(/\/+/g, '/')
  .replace(/^\/+|\/+$/g, '');

const toPerm = (raw) => {
  const v = String(raw || '').toLowerCase();
  if (v === 'edit' || v === 'manage' || v === 'delete') return 'edit';
  if (v === 'upload') return 'upload';
  if (v === 'view') return 'view';
  return 'none';
};

const permRank = (p) => (p === 'edit' ? 3 : p === 'upload' ? 2 : p === 'view' ? 1 : 0);

const setFolderSelection = (containerId, selectedFolders, allFolders = []) => {
  const root = document.getElementById(containerId);
  if (!root) return;
  if (Array.isArray(allFolders) && allFolders.length) {
    // Build a map of folder -> permission from selectedFolders (supports legacy strings)
    const selectedPerm = new Map();
    (selectedFolders || []).forEach((it) => {
      if (typeof it === 'string') {
        const p = normalizeAclFolder(it);
        if (p && p !== 'uploads') selectedPerm.set(p, 'view');
        return;
      }
      if (it && typeof it === 'object'){
        const p = normalizeAclFolder(it.folder_path || it.folder || it.path || '');
        const perm = toPerm(it.permission || it.perm);
        if (p && p !== 'uploads' && perm !== 'none') selectedPerm.set(p, perm);
      }
    });
    const seen = new Set();
    const filteredFolders = allFolders
      .map((folder) => normalizeAclFolder(folder))
      .filter((folder) => folder && folder !== 'uploads')
      .filter((folder) => {
        if (seen.has(folder)) return false;
        seen.add(folder);
        return true;
      });
    // Build parent->hasChildren map
    const hasChildren = new Set();
    const parentOf = (p) => {
      const i = String(p||'').lastIndexOf('/');
      return i === -1 ? '' : String(p).slice(0, i);
    };
    filteredFolders.forEach((f)=>{
      const parent = parentOf(f);
      if (parent) hasChildren.add(parent);
    });
    const rows = filteredFolders.map((folder) => {
      const depth = String(folder || '').split('/').filter(Boolean).length;
      const pad = Math.max(0, (depth - 1) * 14);
      const labelFull = String(folder || '').startsWith('uploads/') ? String(folder || '').slice(8) : String(folder || '');
      const label = labelFull.split('/').filter(Boolean).pop() || labelFull;
      const current = selectedPerm.get(folder) || 'none';
      const name = `perm:${folder}`;
      const cell = (val, txt) => `
        <label class="ua-dot" data-level="${val}" title="${escapeHtml(txt||'')}">
          <input type="checkbox" name="${escapeHtml(name)}" value="${val}" ${current===val?'checked':''} />
          <span class="dot" aria-hidden="true"></span>
          <span class="ua-cap">${escapeHtml(txt||'')}</span>
        </label>`;
      const caret = hasChildren.has(folder)
        ? `<button class=\"ua-caret\" type=\"button\" aria-label=\"Fold\"></button>`
        : `<span class=\"ua-caret ua-caret-placeholder\"></span>`;
      const parent = parentOf(folder);
      return `
        <div class="ua-row" data-folder="${escapeHtml(folder)}" data-parent="${escapeHtml(parent)}" data-depth="${depth}" style="display:grid;grid-template-columns:auto 96px 110px 110px;gap:8px;align-items:center;padding:4px 0;border-bottom:1px dashed var(--border-soft);">
          <div class="ua-label" style="padding-left:${pad}px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${caret}<span class="ua-name" title="${escapeHtml(labelFull)}">${escapeHtml(label)}</span></div>
          ${cell('view','Viser')}
          ${cell('upload','Uploader')}
          ${cell('edit','Redigere')}
        </div>`;
    }).join('');
    const header = `
      <div class="ua-head" style="display:grid;grid-template-columns:auto 96px 110px 110px;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--border);font-weight:600;">
        <div>Mappe</div>
        <div style="text-align:center;">Viser</div>
        <div style="text-align:center;">Uploader</div>
        <div style="text-align:center;">Redigere</div>
      </div>`;
    root.innerHTML = header + rows;

    // Initialize visual levels so earlier dots fill up
    const toRank = (v) => (v==='edit'?3:(v==='upload'?2:(v==='view'?1:0)));
    const updateRowLevel = (row) => {
      const folder = normalizeAclFolder(row.getAttribute('data-folder') || '');
      const sel = row.querySelector(`input[name="perm:${CSS.escape(folder)}"]:checked`);
      const val = sel ? String(sel.value||'') : 'none';
      row.classList.remove('lvl-view','lvl-upload','lvl-edit');
      if (val==='view') row.classList.add('lvl-view');
      else if (val==='upload') row.classList.add('lvl-upload');
      else if (val==='edit') row.classList.add('lvl-edit');
    };
    const rowsAll = Array.from(root.querySelectorAll('.ua-row[data-folder]'));
    const rowByPath = new Map(rowsAll.map(r => [String(r.getAttribute('data-folder')||''), r]));
    const updateTreeVisibility = () => {
      rowsAll.forEach((row)=>{
        const depth = parseInt(row.getAttribute('data-depth')||'1', 10) || 1;
        if (depth === 1) { row.style.display = 'grid'; return; }
        const path = String(row.getAttribute('data-folder')||'');
        let parent = parentOf(path);
        let visible = true;
        while (parent) {
          const pr = rowByPath.get(parent);
          if (pr && !pr.classList.contains('open')) { visible = false; break; }
          parent = parentOf(parent);
        }
        row.style.display = visible ? 'grid' : 'none';
      });
    };

    rowsAll.forEach((row)=>{
      const folder = normalizeAclFolder(row.getAttribute('data-folder') || '');
      const caretBtn = row.querySelector('.ua-caret');
      if (caretBtn && !caretBtn.classList.contains('ua-caret-placeholder')){
        caretBtn.addEventListener('click', ()=>{
          row.classList.toggle('open');
          updateTreeVisibility();
        });
      }
    });
    updateTreeVisibility();

    rowsAll.forEach((row)=>{
      updateRowLevel(row);
      const folder = normalizeAclFolder(row.getAttribute('data-folder') || '');
      row.querySelectorAll(`input[name="perm:${CSS.escape(folder)}"]`).forEach((r)=>{
        r.addEventListener('change', ()=> {
          // One permission per folder, with a second click clearing the grant.
          if (r.checked) row.querySelectorAll('input').forEach(other => {
            if (other !== r) other.checked = false;
          });
          updateRowLevel(row);
        });
      });
    });
  } else if (!root.children.length) {
    root.innerHTML = `<div class="mini-label muted">${escapeHtml(tr('users_acl_none_found'))}</div>`;
  }
  // Pre-selection handled above by radio 'checked' attributes
};

const getFolderSelection = (containerId) => {
  const root = document.getElementById(containerId);
  if (!root) return [];
  const rows = Array.from(root.querySelectorAll('.ua-row[data-folder]'));
  const out = [];
  rows.forEach((row) => {
    const folder = normalizeAclFolder(row.getAttribute('data-folder') || '');
    if (!folder || folder === 'uploads') return;
    const sel = row.querySelector(`input[name="perm:${CSS.escape(folder)}"]:checked`);
    const perm = sel ? toPerm(sel.value) : 'none';
    if (perm !== 'none') out.push({ folder_path: folder, permission: perm });
  });
  return out;
};

const bindAclHierarchy = (containerId) => {
  const root = document.getElementById(containerId);
  if (!root) return;
  root.querySelectorAll('input[type="checkbox"][data-folder]').forEach((el) => {
    el.addEventListener('change', () => {
      const folder = normalizeAclFolder(el.getAttribute('data-folder') || '');
      if (!folder) return;
      if (!el.checked) return;
      root.querySelectorAll('input[type="checkbox"][data-folder]').forEach((other) => {
        if (other === el) return;
        const otherFolder = normalizeAclFolder(other.getAttribute('data-folder') || '');
        if (!otherFolder || !otherFolder.startsWith(folder + '/')) return;
        other.checked = true;
      });
    });
  });
};


async function renderUsersPanel(){
  const wrap = document.getElementById('usersPanelInner');
  if (!wrap) return;
  wrap.textContent = 'Indlæser…';
  try{
    const r = await fetch('/api/admin/users', {cache: 'no-store'});
    const raw = await r.text();
    let js;
    try { js = JSON.parse(raw); }
    catch(parseErr){
      const snippet = (raw || '').slice(0, 200).trim();
      wrap.innerHTML = `<div class="empty">Kan ikke hente brugere. Server svarede ikke med JSON.${snippet ? `\n\n${escapeHtml(snippet)}` : ''}</div>`;
      return;
    }
    if (!r.ok || !js.ok){
      wrap.innerHTML = `<div class="empty">Kan ikke hente brugere. ${js && js.error ? js.error : ''}</div>`;
      return;
    }
    const items = js.items || [];
    const loginAudit = Array.isArray(js.login_audit) ? js.login_audit : [];
    const availableFolders = Array.isArray(js.available_folders) ? js.available_folders : [];
    const managedByHub = !!js.managed_by_fjordhub;
    const rows = items.map(u => {
      const role = String(u.role || '').toLowerCase();
      const aclButton = role === 'admin' || role === 'manager'
        ? ''
        : `<button data-acl="${u.id}" class="btn small">Mapper</button>`;
      return `
      <tr>
        <td class="col-id muted">#${u.id}</td>
        <td class="col-user"><strong>${escapeHtml(u.username)}</strong>${managedByHub ? ' <span class="badge muted">Hub</span>' : ''}</td>
        <td class="col-role">${u.role}</td>
        <td class="col-lang">${(u.ui_language || 'da').toUpperCase()} / ${(u.search_language || 'da').toUpperCase()}</td>
        <td class="col-2fa">${u.totp_enabled ? '<span class="badge twofa">2FA</span>' : '<span class="badge muted">—</span>'}</td>
        <td class="col-actions" style="text-align:right;display:flex;gap:6px;justify-content:flex-end;">
          ${aclButton}
          <button data-edit="${u.id}" class="btn small" aria-label="Rediger bruger">Rediger</button>
          <button data-del="${u.id}" class="btn danger small">Slet</button>
        </td>
      </tr>`;
    }).join('');
    // Build compact, paginated login log (4 per page) with expandable details
    const LOG_PAGE_SIZE = 4;
    const curPageInput = parseInt(window.usersLogPage || '1', 10);
    const pageSafe = isNaN(curPageInput) ? 1 : Math.max(1, curPageInput);
    const totalPages = Math.max(1, Math.ceil((loginAudit.length || 0) / LOG_PAGE_SIZE));
    const curPage = Math.min(pageSafe, totalPages);
    if (curPage !== pageSafe) window.usersLogPage = curPage;
    const start = (curPage - 1) * LOG_PAGE_SIZE;
    const pageItems = (loginAudit || []).slice(start, start + LOG_PAGE_SIZE);
    const auditRows = pageItems.map((entry, idx) => {
      const status = entry && entry.success ? tr('users_login_status_ok') : tr('users_login_status_fail');
      const statusClass = entry && entry.success ? 'ok' : 'err';
      const userTxt = (entry && entry.username) || (entry && entry.username_input) || tr('users_login_unknown');
      const reasonTxt = (entry && entry.reason) || (entry && entry.event_type) || '—';
      const targetId = `log_${start + idx}`;
      return `
      <tr>
        <td class="col-time">${escapeHtml(fmtDate(entry && entry.at))}</td>
        <td class="col-user">${escapeHtml(userTxt)}</td>
        <td class="col-status"><span class="upload-monitor-item-status ${statusClass}">${escapeHtml(status)}</span></td>
        <td class="col-action" style="text-align:right;"><button class="btn small log-toggle" data-target="${targetId}">Vis mere</button></td>
      </tr>
      <tr class="log-details hidden" id="${targetId}">
        <td colspan="4">
          <div class="mini-label">Begrundelse: ${escapeHtml(reasonTxt)}</div>
          <div class="mini-label">IP: ${escapeHtml((entry && entry.ip) || '—')} · Land: ${escapeHtml((entry && entry.country) || '—')} · Enhed: ${escapeHtml((entry && entry.device) || '—')}</div>
        </td>
      </tr>`;
    }).join('');
    wrap.innerHTML = `
      <div class="panel" style="margin-bottom:12px;">
        <label style="display:flex;align-items:center;gap:10px;cursor:pointer;margin:0;">
          <input type="checkbox" id="fp_toggle">
          <span>Tillad "Glemt adgangskode?" på login-siden</span>
        </label>
        <p class="mini-label" style="margin:4px 0 0 26px;">Slår kun FjordLens' egen glemt-kode-side til/fra. FjordHub og andre apps har hver deres egen tilsvarende indstilling.</p>
      </div>
      <div class="panel" style="margin-bottom:12px;" id="mailSettingsPanel">
        <div class="sidebar-card-title" style="margin-bottom:8px;">Email til glemt adgangskode</div>
        <div id="mailSettingsInner">Indlæser…</div>
      </div>
      <div class="panel" style="margin-bottom:12px;">
        <div class="toolbar">
          <strong>${escapeHtml(tr('users_panel_title'))}</strong>
          <button id="nu_open" class="btn primary" style="margin-left:auto;">${escapeHtml(tr('users_add_user'))}</button>
        </div>
      </div>
      <div class="data-table" style="margin-bottom:12px;">
        <table>
          <thead><tr><th class="col-id">${escapeHtml(tr('users_col_id'))}</th><th class="col-user">${escapeHtml(tr('users_col_username'))}</th><th class="col-role">${escapeHtml(tr('users_col_role'))}</th><th class="col-lang">${escapeHtml(tr('users_col_language'))}</th><th class="col-2fa">${escapeHtml(tr('users_col_2fa'))}</th><th class="col-actions"></th></tr></thead>
          <tbody>${rows || `<tr><td colspan=6 class="muted">${escapeHtml(tr('users_no_users'))}</td></tr>`}</tbody>
        </table>
      </div>
      <div class="panel" style="margin-bottom:8px;">
        <div class="toolbar"><strong>${escapeHtml(tr('users_login_log_title'))}</strong></div>
      </div>
      <div class="data-table" style="margin-bottom:8px;">
        <table>
          <thead><tr><th>${escapeHtml(tr('users_login_col_time'))}</th><th>${escapeHtml(tr('users_login_col_user'))}</th><th>${escapeHtml(tr('users_login_col_status'))}</th><th></th></tr></thead>
          <tbody>${auditRows || `<tr><td colspan=4 class="muted">${escapeHtml(tr('users_login_log_empty'))}</td></tr>`}</tbody>
        </table>
      </div>
      <div class="pager" id="loginLogPager" style="display:flex;gap:8px;align-items:center;justify-content:flex-end;margin:6px 0 12px;">
        <button id="log_prev" class="btn small" ${(typeof totalPages!=='undefined' && totalPages>1 && window.usersLogPage>1)?'':'disabled'}>Forrige</button>
        <span class="mini-label">Side <strong>${(typeof totalPages!=='undefined') ? Math.min(window.usersLogPage||1,totalPages) : 1}</strong> / ${(typeof totalPages!=='undefined') ? totalPages : 1}</span>
        <button id="log_next" class="btn small" ${(typeof totalPages!=='undefined' && (window.usersLogPage||1) < totalPages)?'':'disabled'}>Næste</button>
      </div>
      <!-- Create user modal -->
      <div id="nu_modal" class="hidden" style="position:fixed;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:9999;">
        <div style="width:520px;max-width:92vw;background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
            <h3 style="margin:0;">Tilføj bruger</h3>
            <button id="nu_close" class="btn">Luk</button>
          </div>
          <div class="form-row"><label for="nu_username">Brugernavn</label><input id="nu_username" placeholder="Brugernavn"></div>
          <div class="form-row reveal-wrap"><label for="nu_password">Adgangskode</label>
            <div class="pwd-field">
              <input id="nu_password" placeholder="Adgangskode" type="password" style="padding-right:42px;">
              <button id="nu_pw_toggle" type="button" class="reveal-btn" aria-label="Vis adgangskode">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 5c4.5 0 8.4 2.9 10 7-1.6 4.1-5.5 7-10 7s-8.4-2.9-10-7c1.6-4.1 5.5-7 10-7zm0 2c-3.3 0-6.3 2.1-7.6 5 1.3 2.9 4.3 5 7.6 5s6.3-2.1 7.6-5c-1.3-2.9-4.3-5-7.6-5zm0 2.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5z"/></svg>
              </button>
            </div>
          </div>
          <div class="form-row"><label for="nu_role">Rolle</label>
            <select id="nu_role" class="select">
              <option value="user">Bruger</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div class="form-row"><label for="nu_ui_language">UI-sprog</label>
            <select id="nu_ui_language" class="select">
              <option value="da">Dansk</option>
              <option value="en">English</option>
            </select>
          </div>
          <div class="form-row"><label for="nu_search_language">Søgesprog</label>
            <select id="nu_search_language" class="select">
              <option value="da">Dansk</option>
              <option value="en">English</option>
            </select>
          </div>
          <div class="toolbar" style="gap:8px;margin:8px 0;align-items:center;">
            <button id="nu_acl" class="btn">Mappeadgang…</button>
            <div id="nu_acl_count" class="mini-label" style="opacity:.8;">Ingen mapper valgt</div>
          </div>
          <label style="display:flex;align-items:center;gap:8px;margin:6px 0 2px;">
            <input type="checkbox" id="nu_2fa" />
            <span>Aktivér 2FA fra start</span>
          </label>
          <div class="actions" style="justify-content:flex-end;">
            <button id="nu_cancel" class="btn">Annuller</button>
            <button id="nu_save" class="btn primary">Opret</button>
          </div>
        </div>
      </div>

      <!-- Edit user modal -->
      <div id="eu_modal" class="hidden" style="position:fixed;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:9999;">
        <div style="width:520px;max-width:92vw;background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
            <h3 style="margin:0;">Rediger bruger</h3>
            <button id="eu_close" class="btn">Luk</button>
          </div>
          <div class="form-row"><label for="eu_username">Brugernavn</label><input id="eu_username" placeholder="Brugernavn"></div>
          <div class="form-row"><label for="eu_password">Nyt password (valgfrit)</label><input id="eu_password" placeholder="Tom = uændret" type="password"></div>
          <div class="form-row"><label for="eu_role">Rolle</label>
            <select id="eu_role" class="select">
              <option value="user">Bruger</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div class="form-row"><label for="eu_ui_language">UI-sprog</label>
            <select id="eu_ui_language" class="select">
              <option value="da">Dansk</option>
              <option value="en">English</option>
            </select>
          </div>
          <div class="form-row"><label for="eu_search_language">Søgesprog</label>
            <select id="eu_search_language" class="select">
              <option value="da">Dansk</option>
              <option value="en">English</option>
            </select>
          </div>
          <div class="form-row">
            <button id="eu_acl" type="button" class="btn">${escapeHtml(tr('users_folders_title'))}…</button>
          </div>
          <div class="actions" style="justify-content:space-between;gap:8px;">
            <button id="eu_delete" class="btn danger">Slet bruger</button>
            <div style="display:flex;gap:8px;">
              <button id="eu_cancel" class="btn">Annuller</button>
              <button id="eu_save" class="btn primary">Gem</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Folder access modal -->
      <div id="ua_modal" class="hidden" style="position:fixed;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10000;">
        <div class="ua-box" style="width:700px;max-width:95vw;max-height:90vh;overflow:auto;background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;gap:8px;">
            <h3 style="margin:0;">${escapeHtml(tr('users_folders_title'))}</h3>
            <button id="ua_close" class="btn">${escapeHtml(tr('users_close'))}</button>
          </div>
          <div id="ua_user" class="mini-label" style="margin-bottom:8px;"></div>
          <div id="ua_hint" class="mini-label" style="margin-bottom:8px;">${escapeHtml(tr('users_folders_hint'))}</div>
          <div id="ua_folder_access" class="ua-list" style="max-height:55vh;overflow:auto;padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--bg-soft);"></div>
          <div class="actions" style="justify-content:flex-end;margin-top:10px;">
            <button id="ua_clear_all" class="btn">${escapeHtml(tr('users_clear_all'))}</button>
            <button id="ua_cancel" class="btn">${escapeHtml(tr('users_cancel'))}</button>
            <button id="ua_save" class="btn primary">${escapeHtml(tr('users_save_access'))}</button>
          </div>
        </div>
      </div>
    `;

    renderMailSettingsPanel();
    initForgotPasswordToggle();

    const byId = new Map(items.map(u => [String(u.id), u]));

    const aclModal = document.getElementById('ua_modal');
    const aclCloseBtn = document.getElementById('ua_close');
    const aclCancelBtn = document.getElementById('ua_cancel');
    const aclClearAllBtn = document.getElementById('ua_clear_all');
    const aclSaveBtn = document.getElementById('ua_save');
    const aclUserLabel = document.getElementById('ua_user');
    let aclEditingUserId = null;

    function closeAclModal() {
      if (!aclModal) return;
      aclModal.classList.add('hidden');
      aclEditingUserId = null;
    }

    function openUserAcl(id) {
        const user = byId.get(String(id));
        if (!user) return;
        aclEditingUserId = user.id;
        if (aclUserLabel) {
          const count = Array.isArray(user.allowed_folders) ? user.allowed_folders.length : 0;
          aclUserLabel.textContent = `${tr('users_acl_user_prefix')}: ${user.username} (#${user.id}) — ${count ? `${count} ${tr('users_acl_selected_suffix')}` : tr('users_acl_all_folders')}`;
        }
        setFolderSelection('ua_folder_access', user.allowed_folders || [], availableFolders);
        bindAclHierarchy('ua_folder_access');
        if (aclModal) aclModal.classList.remove('hidden');
    }
    wrap.querySelectorAll('button[data-acl]').forEach(btn => {
      btn.addEventListener('click', () => openUserAcl(btn.getAttribute('data-acl')));
    });

    aclCloseBtn && aclCloseBtn.addEventListener('click', closeAclModal);
    aclCancelBtn && aclCancelBtn.addEventListener('click', closeAclModal);
    aclClearAllBtn && aclClearAllBtn.addEventListener('click', () => {
      const root = document.getElementById('ua_folder_access');
      if (!root) return;
      root.querySelectorAll('.ua-row[data-folder]').forEach((row) => {
        const folder = normalizeAclFolder(row.getAttribute('data-folder') || '');
        const radios = row.querySelectorAll(`input[name="perm:${CSS.escape(folder)}"]`);
        radios.forEach((r)=>{ r.checked = false; });
        row.classList.remove('lvl-view','lvl-upload','lvl-edit');
      });
    });
    aclModal && aclModal.addEventListener('click', (e)=>{ if(e.target === aclModal) closeAclModal(); });
    aclSaveBtn && aclSaveBtn.addEventListener('click', async () => {
      const allowed_folders = getFolderSelection('ua_folder_access');
      // If editing existing user
      if (aclEditingUserId) {
        await withBtnLoading(aclSaveBtn, async () => {
          const rr = await fetch('/api/admin/users/' + aclEditingUserId + '/folders', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ allowed_folders }),
          });
          const jj = await rr.json();
          if (!rr.ok || !jj.ok) {
            showStatus(`${tr('users_status_acl_save_failed')} ${((jj && jj.error) || '')}`.trim(), 'err');
            return;
          }
          showStatus(tr('users_status_acl_saved'), 'ok');
          const user = byId.get(String(aclEditingUserId));
          if (user) user.allowed_folders = jj.allowed_folders || allowed_folders;
          closeAclModal();
          // Keep unsaved profile edits when folder access was opened from Edit user.
          if (!editModal || editModal.classList.contains('hidden')) renderUsersPanel();
        });
      } else {
        // Pre-create mode: just store locally for the new user form
        newUserAllowedFolders = allowed_folders || [];
        setNuAclCount();
        closeAclModal();
      }
    });

    // bind delete
    wrap.querySelectorAll('button[data-del]').forEach(btn=>{
      btn.addEventListener('click', async ()=>{
        const id = btn.getAttribute('data-del');
        if (!confirm(`${tr('users_confirm_delete')} #${id}?`)) return;
        const rr = await fetch('/api/admin/users/'+id, {method:'DELETE'});
        const jj = await rr.json();
        if (!rr.ok || !jj.ok){ showStatus(`${tr('users_status_delete_failed')} ${(jj && jj.error || '')}`.trim(), 'err'); return; }
        showStatus(tr('users_status_deleted'), 'ok');
        renderUsersPanel();
      });
    });

    // edit modal wiring
    const editModal = document.getElementById('eu_modal');
    const editCloseBtn = document.getElementById('eu_close');
    const editCancelBtn = document.getElementById('eu_cancel');
    const editAclBtn = document.getElementById('eu_acl');
    let editingUserId = null;
    editAclBtn && editAclBtn.addEventListener('click', () => {
      if (editingUserId) openUserAcl(editingUserId);
    });

    function closeEdit(){
      if (!editModal) return;
      editModal.classList.add('hidden');
      editingUserId = null;
      const ep = document.getElementById('eu_password');
      if (ep) ep.value = '';
    }

    wrap.querySelectorAll('button[data-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = String(btn.getAttribute('data-edit') || '');
        const user = byId.get(id);
        if (!user) return;
        editingUserId = user.id;
        const eu = document.getElementById('eu_username');
        const ep = document.getElementById('eu_password');
        const er = document.getElementById('eu_role');
        const eul = document.getElementById('eu_ui_language');
        const esl = document.getElementById('eu_search_language');
        if (eu) eu.value = user.username || '';
        if (ep) ep.value = '';
        if (eu) eu.disabled = managedByHub;
        if (ep) {
          ep.disabled = managedByHub;
          ep.placeholder = managedByHub ? 'Styres i FjordHub' : 'Tom = uændret';
        }
        if (er) er.value = user.role || 'user';
        if (eul) eul.value = user.ui_language || 'da';
        if (esl) esl.value = user.search_language || 'da';
        if (editAclBtn) editAclBtn.classList.toggle('hidden', ['admin', 'manager'].includes(user.role));
        if (editModal) editModal.classList.remove('hidden');
      });
    });

    editCloseBtn && editCloseBtn.addEventListener('click', closeEdit);
    editCancelBtn && editCancelBtn.addEventListener('click', closeEdit);
    editModal && editModal.addEventListener('click', (e)=>{ if(e.target === editModal) closeEdit(); });

    const editSaveBtn = document.getElementById('eu_save');
    const editDeleteBtn = document.getElementById('eu_delete');
    if (editSaveBtn) {
      editSaveBtn.addEventListener('click', async () => {
        await withBtnLoading(editSaveBtn, async () => {
          if (!editingUserId) return;
          const username = (document.getElementById('eu_username').value || '').trim();
          const password = document.getElementById('eu_password').value || '';
          const role = document.getElementById('eu_role').value || 'user';
          const ui_language = document.getElementById('eu_ui_language').value || 'da';
          const search_language = document.getElementById('eu_search_language').value || 'da';
          if (!username) { showStatus(tr('users_status_username_required'), 'err'); return; }
          const payload = { username, role, ui_language, search_language };
          if (password) payload.password = password;
          const rr = await fetch('/api/admin/users/' + editingUserId, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
          const jj = await rr.json();
          if (!rr.ok || !jj.ok) { showStatus(`${tr('users_status_update_failed')} ${((jj && jj.error) || '')}`.trim(), 'err'); return; }
          showStatus(tr('users_status_updated'), 'ok');
          closeEdit();
          renderUsersPanel();
        });
      });
    }

    if (editDeleteBtn) {
      editDeleteBtn.addEventListener('click', async () => {
        if (!editingUserId) return;
        if (!confirm(`${tr('users_confirm_delete')} #${editingUserId}?`)) return;
        await withBtnLoading(editDeleteBtn, async () => {
          const rr = await fetch('/api/admin/users/' + editingUserId, { method:'DELETE' });
          const jj = await rr.json();
          if (!rr.ok || !jj.ok) { showStatus(`${tr('users_status_delete_failed')} ${((jj && jj.error) || '')}`.trim(), 'err'); return; }
          showStatus(tr('users_status_deleted'), 'ok');
          closeEdit();
          renderUsersPanel();
        });
      });
    }

    // Expand/collapse login log details
    wrap.querySelectorAll('.log-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-target');
        const row = document.getElementById(id);
        if (!row) return;
        const hidden = row.classList.toggle('hidden');
        btn.textContent = hidden ? 'Vis mere' : 'Skjul';
      });
    });
    // Pager handlers
    const prevBtn = document.getElementById('log_prev');
    const nextBtn = document.getElementById('log_next');
    prevBtn && prevBtn.addEventListener('click', () => {
      const p = parseInt(window.usersLogPage || '1', 10) || 1;
      if (p <= 1) return;
      window.usersLogPage = p - 1;
      renderUsersPanel();
    });
    nextBtn && nextBtn.addEventListener('click', () => {
      const p = parseInt(window.usersLogPage || '1', 10) || 1;
      const total = Math.max(1, Math.ceil(((Array.isArray(loginAudit)?loginAudit.length:0)) / 4));
      if (p >= total) return;
      window.usersLogPage = p + 1;
      renderUsersPanel();
    });

    // small helper for button loading states
    const withBtnLoading = async (btn, fn) => {
      if (!btn || typeof fn !== 'function') return await fn?.();
      const prevDisabled = btn.disabled;
      btn.classList.add('loading');
      btn.disabled = true;
      try { return await fn(); }
      finally { btn.classList.remove('loading'); btn.disabled = prevDisabled; }
    };

    // modal wiring
    const modal = document.getElementById('nu_modal');
    const openBtn = document.getElementById('nu_open');
    const closeBtn = document.getElementById('nu_close');
    const cancelBtn = document.getElementById('nu_cancel');
    const nuAclBtn = document.getElementById('nu_acl');
    const nuAclCount = document.getElementById('nu_acl_count');
    let newUserAllowedFolders = [];
    const setNuAclCount = () => {
      const n = Array.isArray(newUserAllowedFolders) ? newUserAllowedFolders.length : 0;
      if (nuAclCount) nuAclCount.textContent = n ? `${n} mapper valgt` : 'Ingen mapper valgt';
    };
    function open(){ if(modal) modal.classList.remove('hidden'); }
    function clear(){
      const u = document.getElementById('nu_username');
      const p = document.getElementById('nu_password');
      const r = document.getElementById('nu_role');
      const f = document.getElementById('nu_2fa');
      const ul = document.getElementById('nu_ui_language');
      const sl = document.getElementById('nu_search_language');
      if (u) u.value = '';
      if (p) p.value = '';
      if (r) r.value = 'user';
      if (f) f.checked = false;
      if (ul) ul.value = 'da';
      if (sl) sl.value = 'da';
      newUserAllowedFolders = [];
      setNuAclCount();
    }
    function close(){ if(modal) { modal.classList.add('hidden'); clear(); } }
    openBtn && openBtn.addEventListener('click', open);
    closeBtn && closeBtn.addEventListener('click', close);
    cancelBtn && cancelBtn.addEventListener('click', close);
    modal && modal.addEventListener('click', (e)=>{ if(e.target === modal) close(); });

    // Password reveal in create-user modal
    const nuPwToggle = document.getElementById('nu_pw_toggle');
    const nuPwInput = document.getElementById('nu_password');
    if (nuPwToggle && nuPwInput) {
      nuPwToggle.addEventListener('click', () => {
        nuPwInput.type = (nuPwInput.type === 'password') ? 'text' : 'password';
        try { nuPwInput.focus({ preventScroll: true }); } catch {}
      });
    }

    // Open ACL modal for new user
    nuAclBtn && nuAclBtn.addEventListener('click', () => {
      if (!availableFolders) return;
      aclEditingUserId = null; // pre-create mode
      if (aclUserLabel) aclUserLabel.textContent = `Mappeadgang: ny bruger`;
      setFolderSelection('ua_folder_access', newUserAllowedFolders || [], availableFolders);
      bindAclHierarchy('ua_folder_access');
      if (aclModal) aclModal.classList.remove('hidden');
    });

    // bind create (modal)
    const saveBtn = document.getElementById('nu_save');
    if (saveBtn){
      saveBtn.addEventListener('click', async ()=>{
        await withBtnLoading(saveBtn, async () => {
          const username = (document.getElementById('nu_username').value || '').trim();
          const password = document.getElementById('nu_password').value || '';
          const role = document.getElementById('nu_role').value || 'user';
          const ui_language = document.getElementById('nu_ui_language').value || 'da';
          const search_language = document.getElementById('nu_search_language').value || 'da';
          const enforce_2fa = !!(document.getElementById('nu_2fa') && document.getElementById('nu_2fa').checked);
          if (!username || !password){ showStatus(tr('users_status_username_password_required'), 'err'); return; }
          const payload = { username, password, role, enforce_2fa, ui_language, search_language, allowed_folders: newUserAllowedFolders || [] };
          const rr = await fetch('/api/admin/users', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)});
          const raw = await rr.text();
          let jj; try { jj = JSON.parse(raw); } catch(e){ jj = null; }
          if (!rr.ok || !jj || !jj.ok){
            const snippet = raw ? raw.slice(0,200) : '';
            showStatus(`${tr('users_status_create_failed')} ${jj && jj.error ? jj.error : snippet}`.trim(), 'err');
            return;
          }
          showStatus(tr('users_status_created'), 'ok');
          close();
          renderUsersPanel();
        });
      });
    }
  }catch(e){ wrap.innerHTML = `<div class="empty">${tr('users_panel_render_error')}: ${e}</div>`; }
}

async function renderTwofaPanel(){
  const wrap = document.getElementById('twofaPanelInner');
  if (!wrap) return;
  wrap.textContent = tr('twofa_loading');
  try{
    const r = await fetch('/api/me/2fa');
    const js = await r.json();
    if (!r.ok || !js.ok){ wrap.innerHTML = `<div class="empty">${tr('twofa_load_failed')}</div>`; return; }
    const enabled = !!js.enabled;
    const daysVal = (js.remember_days||0);
    // Build UI depending on state
    let leftCol = '';
    if (!enabled && js.qr) {
      leftCol = `<img src="${js.qr}" alt="QR" style="width:140px;height:140px;border:1px solid var(--border);border-radius:8px;background:#fff;"/>`;
    }
    let secretRow = '';
    const toggleLabel = enabled ? tr('twofa_disable') : tr('twofa_enable');
    const toggleClass = enabled ? 'btn danger' : 'btn primary';
    const regenBtnHtml = enabled ? `<button id="tf_regen" class="btn">${escapeHtml(tr('twofa_regen'))}</button>` : '';
    wrap.innerHTML = `
      <div class="panel" style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;">
        ${leftCol}
        <div style="flex:1;min-width:260px;">
          <div class="form-row"><label>${tr('twofa_remember_days')}</label><input id="tf_days" class="input-number" type="number" min="0" max="30" value="${daysVal}"></div>
          ${secretRow}
          <div class="form-row"><label>${tr('twofa_onetime_code')}</label><input id="tf_code" class="input-number" placeholder="${tr('twofa_code_placeholder')}" autocomplete="one-time-code"></div>
          <div class="actions" style="flex-wrap:wrap;gap:8px;justify-content:flex-start;">
            <button id="tf_toggle" class="${toggleClass}">${toggleLabel}</button>
            <button id="tf_save" class="btn">${tr('twofa_save_btn')}</button>
            ${regenBtnHtml}
          </div>
          <div class="mini-label" style="margin-top:6px;">${tr('twofa_status_label')}: <strong>${enabled ? tr('twofa_status_enabled') : tr('twofa_status_disabled')}</strong></div>
        </div>
      </div>
    `;
    async function post(action){
      const payload = { action, code: (document.getElementById('tf_code').value||'').trim(), days: parseInt(document.getElementById('tf_days').value || '0',10) };
      const rr = await fetch('/api/me/2fa', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)});
      const jj = await rr.json();
      if (!rr.ok || !jj.ok){ showStatus(`${tr('twofa_error_prefix')} ${(jj && jj.error || '')}`.trim(), 'err'); return; }
      showStatus(tr('twofa_updated'), 'ok');
      renderTwofaPanel();
    }
    document.getElementById('tf_toggle').addEventListener('click', ()=>post(enabled ? 'disable' : 'enable'));
    document.getElementById('tf_save').addEventListener('click', ()=>post('save'));
    const regenBtn = document.getElementById('tf_regen');
    regenBtn && regenBtn.addEventListener('click', ()=>post('regen'));
  }catch(e){ wrap.innerHTML = `<div class="empty">Fejl: ${e}</div>`; }
}

async function renderProfilePanel() {
  const wrap = document.getElementById('profilePanelInner');
  wrap.textContent = '...';

  const setProfileInlineStatus = (text, type = 'ok') => {
    const box = document.getElementById('pf_status');
    if (!box) return;
    if (!text) {
      box.textContent = '';
      box.className = 'mini-label hidden';
      return;
    }
    box.textContent = text;
    box.className = `status ${type}`;
    box.classList.remove('hidden');
  };

  try {
    const r = await fetch('/api/me');
    const js = await r.json();
    if (!r.ok || !js.ok || !js.item) {
      wrap.innerHTML = `<div class="empty">${state.uiLanguage === 'en' ? 'Could not load profile.' : 'Kan ikke hente profil.'} ${js && js.error ? js.error : ''}</div>`;
      return;
    }
    const me = js.item;
    state.currentUser = { ...me, role: me.role || 'user' };
    wrap.innerHTML = `
      <div class="panel" style="max-width:700px;">
        <div class="form-row"><label for="pf_username">${tr('profile_username')}</label><input id="pf_username" value="${escapeHtml(me.username || '')}" /></div>
        <div class="form-row"><label for="pf_password">${tr('profile_password_new_optional')}</label><input id="pf_password" type="password" placeholder="${tr('profile_password_unchanged_placeholder')}" /></div>
        <div class="form-row"><label for="pf_password2">${tr('profile_password_repeat')}</label><input id="pf_password2" type="password" placeholder="${tr('profile_password_repeat_placeholder')}" /></div>
        <div class="form-row"><label for="pf_ui_language">${tr('profile_ui_lang')}</label>
          <select id="pf_ui_language" class="select">
            <option value="da">Dansk</option>
            <option value="en">English</option>
          </select>
        </div>
        <div class="form-row"><label for="pf_search_language">${tr('profile_search_lang')}</label>
          <select id="pf_search_language" class="select">
            <option value="da">Dansk</option>
            <option value="en">English</option>
          </select>
        </div>
        <div class="form-row"><label for="pf_theme_mode">${tr('profile_theme')}</label>
          <select id="pf_theme_mode" class="select">
            <option value="system">${tr('theme_auto')}</option>
            <option value="light">${tr('theme_light')}</option>
            <option value="dark">${tr('theme_dark')}</option>
          </select>
        </div>
        <div class="actions" style="justify-content:flex-start;margin-bottom:8px;">
          <button id="pf_open_twofa" class="btn">${tr('profile_open_twofa')}</button>
        </div>
        <div class="actions" style="justify-content:flex-end;">
          <button id="pf_save" class="btn primary">${tr('profile_save')}</button>
        </div>
        <div id="pf_status" class="mini-label hidden" style="margin-top:8px;"></div>
      </div>
    `;

    const uiSelect = document.getElementById('pf_ui_language');
    const searchSelect = document.getElementById('pf_search_language');
    if (uiSelect) uiSelect.value = me.ui_language || state.uiLanguage || 'da';
    if (searchSelect) searchSelect.value = me.search_language || state.searchLanguage || 'da';
    const themeSelect = document.getElementById('pf_theme_mode');
    if (themeSelect) {
      themeSelect.value = (me.theme_mode || 'system');
      themeSelect.addEventListener('change', () => {
        try { applyTheme(themeSelect.value || 'system'); } catch {}
      });
    }

    const openTwofaBtn = document.getElementById('pf_open_twofa');
    if (openTwofaBtn) {
      openTwofaBtn.addEventListener('click', async () => {
        await renderTwofaPanel();
        openTwofaModal();
      });
    }

    const saveBtn = document.getElementById('pf_save');
    if (saveBtn) {
      saveBtn.addEventListener('click', async () => {
        const username = (document.getElementById('pf_username').value || '').trim();
        const password = document.getElementById('pf_password').value || '';
        const password2 = document.getElementById('pf_password2').value || '';
        const ui_language = document.getElementById('pf_ui_language').value || 'da';
        const search_language = document.getElementById('pf_search_language').value || 'da';
        const theme_mode = (document.getElementById('pf_theme_mode').value || 'system');
        if (!username) { setProfileInlineStatus(state.uiLanguage === 'en' ? 'Username cannot be empty.' : 'Brugernavn må ikke være tomt.', 'err'); return; }
        if (password && password !== password2) { setProfileInlineStatus(state.uiLanguage === 'en' ? 'Passwords do not match.' : 'Password matcher ikke.', 'err'); return; }

        setProfileInlineStatus('', 'ok');

        const payload = { username, ui_language, search_language, theme_mode };
        if (password) payload.password = password;

        const rr = await fetch('/api/me/profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const jj = await rr.json();
        if (!rr.ok || !jj.ok) {
          setProfileInlineStatus((state.uiLanguage === 'en' ? 'Could not save profile: ' : 'Kunne ikke gemme profil: ') + ((jj && jj.error) || ''), 'err');
          return;
        }

        state.currentUser.username = username;
        state.uiLanguage = resolveUiLanguage(ui_language);
        state.searchLanguage = resolveUiLanguage(search_language);
        setStoredProfileTheme(theme_mode);
        applyUiLanguage();
        try { applyTheme(theme_mode); } catch {}
        await loadPhotos();
        setProfileInlineStatus(tr('profile_saved'), 'ok');
        const p1 = document.getElementById('pf_password');
        const p2 = document.getElementById('pf_password2');
        if (p1) p1.value = '';
        if (p2) p2.value = '';
      });
    }
  } catch (e) {
    wrap.innerHTML = `<div class="empty">${state.uiLanguage === 'en' ? 'Error' : 'Fejl'}: ${e}</div>`;
  }
}

// Duplicates UI
function setDupeStatus(txt, type) {
  const statusEl = document.getElementById('dupeStatus');
  if (!statusEl) return;
  statusEl.textContent = txt;
  statusEl.className = `status${type ? ' ' + type : ''}`;
  statusEl.style.display = 'block';
}

async function loadDupeFolders() {
  if (!els.dupeFolder) return;
  try {
    const res = await fetch('/api/duplicates/folders');
    const data = await res.json();
    if (!data.ok) return;
    const sel = els.dupeFolder;
    const prev = sel.value;
    sel.innerHTML = '<option value="">Alle mapper</option>';
    for (const f of data.folders) {
      const opt = document.createElement('option');
      opt.value = f.path;
      const name = f.path.split('/').pop();
      const indent = '  '.repeat(f.depth) + (f.depth > 0 ? '└ ' : '');
      opt.textContent = `${indent}${name}  (${f.count})`;
      sel.appendChild(opt);
    }
    if (prev && [...sel.options].some(o => o.value === prev)) sel.value = prev;
  } catch {}
}

async function refreshDuplicatesAfterMerge(message = 'Flettet. Opdaterer...') {
  setDupeStatus(message, 'ok');
  try { await loadDupeFolders(); } catch {}
  await fetchDuplicates();
}

function getDupeExpandedSections() {
  if (!window.__fjordlensDupeExpandedSections) {
    window.__fjordlensDupeExpandedSections = new Set();
  }
  return window.__fjordlensDupeExpandedSections;
}

function captureDupeExpandedSections() {
  const expanded = getDupeExpandedSections();
  try {
    document.querySelectorAll('#dupeResults .dupe-group[data-dupe-section-key]').forEach(sec => {
      const key = sec.getAttribute('data-dupe-section-key') || '';
      const grid = sec.querySelector('.dupe-pair-grid');
      if (!key || !grid) return;
      if (grid.style.display === 'none') expanded.delete(key);
      else expanded.add(key);
    });
  } catch {}
}

async function fetchDuplicates() {
  const dist = parseInt(els.dupeDist ? els.dupeDist.value : 5, 10) || 5;
  const min = parseInt(els.dupeMin ? els.dupeMin.value : 2, 10) || 2;
  const folder = els.dupeFolder ? els.dupeFolder.value : '';
  const btn = els.dupesRun;
  if (btn) { btn.disabled = true; btn.classList.add('loading'); }
  try {
    captureDupeExpandedSections();
    setDupeStatus(`Søger efter dupletter… (afstand=${dist}, min=${min})`, 'ok');
    if (els.dupeResults) els.dupeResults.innerHTML = '';
    const qs = new URLSearchParams({ distance: dist, min });
    if (folder) qs.set('folder', folder);
    const res = await fetch(`/api/duplicates?${qs}`);
    const raw = await res.text();
    let data = {};
    try {
      data = raw ? JSON.parse(raw) : {};
    } catch {
      const preview = String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 180);
      throw new Error(preview || `HTTP ${res.status}`);
    }
    if (!res.ok) { setDupeStatus((data && data.error) || 'Fejl ved duplet-søgning.', 'err'); return; }
    const c = (data && data.counts) || {};
    const totalGroups = (c.checksum || 0) + (c.phash_equal || 0) + (c.phash_near || 0);
    try {
      renderDuplicates(data);
    } catch (renderErr) {
      try { console.error(renderErr); } catch {}
      throw new Error(`Visning fejlede: ${(renderErr && renderErr.message) || renderErr || 'ukendt fejl'}`);
    }
    const inFolder = folder ? ` i "${folder.split('/').pop()}"` : '';
    if (totalGroups === 0) {
      setDupeStatus(`Ingen dupletter fundet${inFolder}.`, 'ok');
    } else {
      const parts = [];
      if (c.checksum) parts.push(`${c.checksum} identiske`);
      if (c.phash_equal) parts.push(`${c.phash_equal} visuelt ens`);
      if (c.phash_near) parts.push(`${c.phash_near} lignende`);
      setDupeStatus(`Fundet ${totalGroups} gruppe${totalGroups !== 1 ? 'r' : ''} med dupletter${inFolder}: ${parts.join(', ')}.`, 'ok');
    }
  } catch (e) {
    const detail = String((e && e.message) || e || '').trim();
    setDupeStatus(detail ? `Fejl ved duplet-søgning: ${detail}` : 'Fejl ved duplet-søgning.', 'err');
  } finally {
    if (btn) { btn.disabled = false; btn.classList.remove('loading'); }
  }
}

try { window.fetchDuplicates = fetchDuplicates; } catch {}

// Duplicate comparison modal — lazy init (modal HTML is after the script tag in DOM)
var _dupeCompareA = null, _dupeCompareB = null, _dupeCompareCard = null;
var _dupeCompareInited = false;
var _dupeCompareLastOpenAt = 0;

function getDupePairCardData() {
  if (!window.__fjordlensDupePairCardData) {
    window.__fjordlensDupePairCardData = new WeakMap();
  }
  return window.__fjordlensDupePairCardData;
}

function ensureDupeCompareModal() {
  let modal = document.getElementById('dupeCompareModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'dupeCompareModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    document.body.appendChild(modal);
  }
  if (!modal.querySelector('#dupeCompareImages')) {
    modal.innerHTML = `
    <div class="dupe-compare-box">
      <div class="dupe-compare-header">
        <h3>Sammenlign billeder</h3>
        <button class="btn small" id="dupeCompareClose" type="button">&times; Luk</button>
      </div>
      <div class="dupe-compare-images" id="dupeCompareImages"></div>
      <div class="dupe-compare-footer">
        <button class="btn" id="dupeCompareCancel" type="button">Annuller</button>
        <button class="btn primary" id="dupeCompareMerge" type="button">Flet (auto) - slet duplikat</button>
      </div>
    </div>
  `;
  }
  return modal;
}

function _initDupeCompare() {
  if (_dupeCompareInited) return true;
  const modal = ensureDupeCompareModal();
  if (!modal) return false;
  _dupeCompareInited = true;

  const mergeBtn = document.getElementById('dupeCompareMerge');
  const closeBtn = document.getElementById('dupeCompareClose');
  const cancelBtn = document.getElementById('dupeCompareCancel');

  const _close = () => {
    modal.classList.remove('open');
    modal.style.display = '';
    _dupeCompareA = _dupeCompareB = _dupeCompareCard = null;
    document.removeEventListener('keydown', _escClose);
  };
  const _escClose = (e) => { if (e.key === 'Escape') _close(); };

  closeBtn && closeBtn.addEventListener('click', _close);
  cancelBtn && cancelBtn.addEventListener('click', _close);
  modal.addEventListener('click', (e) => { if (e.target === modal) _close(); });

  mergeBtn && mergeBtn.addEventListener('click', async () => {
    if (!_dupeCompareA || !_dupeCompareB) return;
    mergeBtn.disabled = true; mergeBtn.classList.add('loading');
    try {
      const r = await fetch('/api/duplicates/merge-auto', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({id1: Number(_dupeCompareA.id), id2: Number(_dupeCompareB.id)}) });
      const d = await r.json();
      if (!r.ok || !d.ok) { alert((d && d.error) || 'Fletning fejlede'); return; }
      _dupeCompareCard && _dupeCompareCard.parentElement && _dupeCompareCard.parentElement.removeChild(_dupeCompareCard);
      _close();
      await refreshDuplicatesAfterMerge('Flettet. Opdaterer dupletter...');
    } finally { mergeBtn.disabled = false; mergeBtn.classList.remove('loading'); }
  });

  // Expose open function after init
  window._openDupeCompare = function(a, b, cardEl) {
    const activeModal = ensureDupeCompareModal();
    const imagesEl = activeModal ? activeModal.querySelector('#dupeCompareImages') : null;
    if (!activeModal || !imagesEl) {
      setDupeStatus('Kunne ikke åbne sammenligning: modal mangler.', 'err');
      return;
    }
    _dupeCompareA = a; _dupeCompareB = b; _dupeCompareCard = cardEl;
    imagesEl.innerHTML = '';
    [a, b].forEach(it => {
      const side = document.createElement('div');
      side.className = 'dupe-compare-side';
      const imgSrc = it.rel_path ? `/api/original/${encodeURIComponent(it.rel_path)}` : it.thumb_url;
      if (imgSrc) {
        const img = document.createElement('img');
        img.src = imgSrc; img.alt = it.filename || '';
        img.title = 'Klik for at åbne originalen';
        img.addEventListener('click', () => window.open(imgSrc, '_blank'));
        side.appendChild(img);
      } else {
        const ph = document.createElement('div');
        ph.style.cssText = 'aspect-ratio:4/3;background:#0d0f14;border-radius:10px;display:grid;place-items:center;color:var(--muted);font-size:.8rem;';
        ph.textContent = 'Ingen thumbnail';
        side.appendChild(ph);
      }
      const meta = document.createElement('div');
      meta.className = 'dupe-compare-meta';
      meta.innerHTML = `<strong>${it.filename || '—'}</strong>${it.rel_path ? `<span>${it.rel_path}</span>` : ''}${it.file_size ? `<span>${(it.file_size/1024/1024).toFixed(1)} MB</span>` : ''}${it.captured_at ? `<span>${it.captured_at.slice(0,10)}</span>` : ''}`;
      side.appendChild(meta);
      imagesEl.appendChild(side);
    });
    activeModal.classList.add('open');
    activeModal.style.display = 'flex';
    document.addEventListener('keydown', _escClose);
  };
  return true;
}

window._openDupeCompare = function(a, b, cardEl) {
  if (_initDupeCompare()) window._openDupeCompare(a, b, cardEl);
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', _initDupeCompare, { once: true });
} else {
  setTimeout(_initDupeCompare, 0);
}

function openDupeCompare(a, b, cardEl) {
  if (window._openDupeCompare) {
    window._openDupeCompare(a, b, cardEl);
    return;
  }
  if (_initDupeCompare() && window._openDupeCompare) {
    window._openDupeCompare(a, b, cardEl);
  }
}

function openDupeCompareFromCard(cardEl, ev = null) {
  if (!cardEl) return;
  const pair = getDupePairCardData().get(cardEl);
  if (!pair || !pair.a || !pair.b) return;
  try { ev && ev.preventDefault && ev.preventDefault(); } catch {}
  try { ev && ev.stopPropagation && ev.stopPropagation(); } catch {}
  const now = Date.now();
  if (now - _dupeCompareLastOpenAt < 250) return;
  _dupeCompareLastOpenAt = now;
  openDupeCompare(pair.a, pair.b, cardEl);
}

document.addEventListener('click', (ev) => {
  const target = ev && ev.target;
  if (!(target instanceof Element)) return;
  const card = target.closest('.dupe-pair-card');
  if (!card) return;
  if (els.dupeResults && !els.dupeResults.contains(card)) return;
  if (target.closest('button, a, input, select, textarea')) return;
  openDupeCompareFromCard(card, ev);
}, true);

document.addEventListener('keydown', (ev) => {
  if (ev.key !== 'Enter' && ev.key !== ' ') return;
  const target = ev && ev.target;
  if (!(target instanceof Element)) return;
  const card = target.closest('.dupe-pair-card');
  if (!card || target !== card) return;
  if (els.dupeResults && !els.dupeResults.contains(card)) return;
  openDupeCompareFromCard(card, ev);
}, true);

async function _mergeAllPairs(pairKeys, triggerBtn, sectionEl) {
  if (triggerBtn) { triggerBtn.disabled = true; triggerBtn.classList.add('loading'); }
  const statusEl = document.getElementById('dupeStatus');
  const setDupeStatus = (txt, type) => {
    if (!statusEl) return;
    statusEl.textContent = txt;
    statusEl.className = `status${type ? ' ' + type : ''}`;
    statusEl.style.display = 'block';
  };
  const pairs = pairKeys.map(k => { const [id1, id2] = k.split(':').map(Number); return { id1, id2 }; });
  setDupeStatus(`Fletter ${pairs.length} par…`, 'ok');
  try {
    const res = await fetch('/api/duplicates/merge-all-pairs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pairs })
    });
    const d = await res.json();
    if (!res.ok || !d.ok) {
      setDupeStatus((d && d.error) || 'Fejl ved batch-fletning.', 'err');
      return;
    }
    const msg = `Flettet ${d.merged} par${d.errors ? `, ${d.errors} fejl` : ''}.`;
    if (sectionEl && sectionEl.parentElement) sectionEl.parentElement.removeChild(sectionEl);
    await refreshDuplicatesAfterMerge(`${msg} Opdaterer dupletter...`);
  } catch (e) {
    setDupeStatus('Fejl ved batch-fletning.', 'err');
  } finally {
    if (triggerBtn) { triggerBtn.disabled = false; triggerBtn.classList.remove('loading'); }
  }
}

function renderDuplicates(data) {
  if (!els.dupeResults) return;
  const wrap = els.dupeResults;
  wrap.innerHTML = "";
  if (!data || !data.groups) {
    wrap.innerHTML = "<div class='empty'>Ingen resultater.</div>";
    return;
  }

  // Helper: build a pair-card DOM element
  function makePairCard(a, b, badgeClass, badgeText, onMerge) {
    const card = document.createElement('div');
    card.className = 'dupe-pair-card';
    getDupePairCardData().set(card, { a, b });
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('title', 'Klik for at sammenligne billederne');
    const openCompare = (ev = null) => {
      const target = ev && ev.target;
      if (target && target.closest && target.closest('button, a, input, select, textarea')) return;
      openDupeCompareFromCard(card, ev);
    };
    card.addEventListener('click', openCompare);
    card.addEventListener('pointerup', openCompare);
    card.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      openCompare(ev);
    });
    const thumbs = document.createElement('div');
    thumbs.className = 'dupe-pair-thumbs';
    [a, b].forEach(it => {
      if (it.thumb_url) {
        const img = document.createElement('img');
        img.src = it.thumb_url; img.alt = ''; img.loading = 'lazy';
        img.title = 'Klik for at sammenligne';
        thumbs.appendChild(img);
      } else {
        const ph = document.createElement('div');
        ph.className = 'dupe-thumb-ph'; ph.textContent = 'Ingen';
        ph.title = 'Klik for at sammenligne';
        thumbs.appendChild(ph);
      }
    });
    card.appendChild(thumbs);
    const footer = document.createElement('div');
    footer.className = 'dupe-pair-footer';
    const names = document.createElement('div');
    names.className = 'dupe-pair-names';
    const s1 = document.createElement('span'); s1.textContent = a.filename || '';
    const s2 = document.createElement('span'); s2.textContent = b.filename || '';
    names.appendChild(s1); names.appendChild(s2);
    const badge = document.createElement('span');
    badge.className = `dupe-match-badge ${badgeClass}`; badge.textContent = badgeText;
    const btn = document.createElement('button');
    btn.className = 'btn tiny primary'; btn.textContent = 'Flet';
    btn.addEventListener('click', async () => {
      btn.disabled = true; btn.classList.add('loading');
      try { await onMerge(card); } finally { btn.disabled = false; btn.classList.remove('loading'); }
    });
    footer.appendChild(names); footer.appendChild(badge); footer.appendChild(btn);
    card.appendChild(footer);
    return card;
  }

  // Helper: section with header + "Flet alle" + collapsible grid
  function makeSection(sectionKey, titleText, pairKeys, isPrimary, renderGrid) {
    const sec = document.createElement('section');
    sec.className = 'dupe-group';
    sec.dataset.dupeSectionKey = sectionKey;
    const hdr = document.createElement('div');
    hdr.className = 'dupe-group-header';
    const h4 = document.createElement('h4');
    h4.textContent = titleText;
    hdr.appendChild(h4);
    if (pairKeys.length) {
      const mergeAllBtn = document.createElement('button');
      mergeAllBtn.className = `btn tiny${isPrimary ? ' primary' : ''}`;
      mergeAllBtn.textContent = 'Flet alle (auto)';
      mergeAllBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (!confirm(`Flet alle ${pairKeys.length} par?\n\nDette sletter ${pairKeys.length} filer permanent fra disk.`)) return;
        await _mergeAllPairs(pairKeys, mergeAllBtn, sec);
      });
      hdr.appendChild(mergeAllBtn);
    }
    sec.appendChild(hdr);
    const grid = document.createElement('div');
    grid.className = 'dupe-pair-grid';
    renderGrid(grid);
    const expanded = getDupeExpandedSections();
    const isOpen = expanded.has(sectionKey);
    grid.style.display = isOpen ? '' : 'none';
    const toggle = document.createElement('button');
    toggle.className = 'btn tiny'; toggle.textContent = isOpen ? 'Skjul' : `Vis ${pairKeys.length} par`;
    toggle.style.marginTop = '4px';
    toggle.addEventListener('click', () => {
      const hidden = grid.style.display === 'none';
      grid.style.display = hidden ? '' : 'none';
      toggle.textContent = hidden ? 'Skjul' : `Vis ${pairKeys.length} par`;
      if (hidden) expanded.add(sectionKey);
      else expanded.delete(sectionKey);
    });
    sec.appendChild(toggle);
    sec.appendChild(grid);
    return sec;
  }

  // Async merge single pair via merge-auto endpoint
  async function mergePair(aId, bId, cardEl) {
    const r = await fetch('/api/duplicates/merge-auto', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({id1: aId, id2: bId}) });
    const d = await r.json();
    if (!r.ok || !d.ok) { alert((d && d.error) || 'Fletning fejlede'); return; }
    cardEl && cardEl.parentElement && cardEl.parentElement.removeChild(cardEl);
    await refreshDuplicatesAfterMerge('Flettet. Opdaterer dupletter...');
  }

  // Build intersection (100% match = checksum ∩ phash_equal)
  const checksumPairs = new Set();
  const phashPairs = new Set();
  const findGrp = (reason) => (data.groups.find(g => g.reason === reason) || {}).items || [];
  const addPairKeys = (items, set) => {
    for (const arr of items) {
      if (arr.length >= 2) {
        const ids = [Number(arr[0].id), Number(arr[1].id)].sort((a,b)=>a-b).join(':');
        set.add(ids);
      }
    }
  };
  try { addPairKeys(findGrp('checksum'), checksumPairs); addPairKeys(findGrp('phash_equal'), phashPairs); } catch {}
  const intersectionKeys = [...checksumPairs].filter(x => phashPairs.has(x));

  // 100% match section
  if (intersectionKeys.length) {
    const getItemById = (id) => {
      for (const reason of ['checksum', 'phash_equal']) {
        for (const arr of findGrp(reason)) for (const it of arr) if (Number(it.id) === id) return it;
      }
      return null;
    };
    const sec = makeSection('intersection', `100% match · ${intersectionKeys.length} par`, intersectionKeys, true, (grid) => {
      for (const key of intersectionKeys) {
        const [aId, bId] = key.split(':').map(Number);
        const a = getItemById(aId), b = getItemById(bId);
        if (!a || !b) continue;
        grid.appendChild(makePairCard(a, b, 'exact', '100%', (card) => mergePair(aId, bId, card)));
      }
    });
    wrap.appendChild(sec);
  }

  // Per-reason sections (excluding pairs already in 100% match)
  const titleMap = { checksum: 'Identiske (checksum)', phash_equal: 'Visuelt ens (pHash)', phash_near: 'Lignende (pHash nær)' };
  const badgeMap = { checksum: ['exact','≡'], phash_equal: ['exact','≈'], phash_near: ['near','~'] };
  for (const grp of data.groups) {
    const sets = grp.items || [];
    if (!sets.length) continue;
    const pairKeys = sets.filter(arr => arr.length >= 2).map(arr => {
      return [Number(arr[0].id), Number(arr[1].id)].sort((a,b)=>a-b).join(':');
    }).filter(k => !intersectionKeys.includes(k));
    if (!pairKeys.length) continue;
    const [bCls, bTxt] = badgeMap[grp.reason] || ['near', grp.reason];
    const sec = makeSection(`reason:${grp.reason}`, `${titleMap[grp.reason] || grp.reason} · ${pairKeys.length} par`, pairKeys, false, (grid) => {
      for (let i = 0; i < sets.length; i++) {
        const arr = sets[i];
        if (arr.length < 2) continue;
        const key = [Number(arr[0].id), Number(arr[1].id)].sort((a,b)=>a-b).join(':');
        if (intersectionKeys.includes(key)) continue;
        const a = arr[0], b = arr[1];
        grid.appendChild(makePairCard(a, b, bCls, bTxt, (card) => mergePair(Number(a.id), Number(b.id), card)));
      }
    });
    wrap.appendChild(sec);
  }

  if (!wrap.children.length) {
    wrap.innerHTML = "<div class='empty'>Ingen dupletter fundet med de aktuelle kriterier.</div>";
  }
}

// Button click is wired inline in the template so it still works if later app.js setup aborts.
els.dupesBtn && els.dupesBtn.addEventListener('click', fetchDuplicates);

// Live logs
// Determine severity for a log event -> one of: 'ok' | 'warn' | 'err' | 'info'
function classifySeverity(eventName) {
  const ev = String(eventName || '').toLowerCase();
  // Errors: hard failures
  if (ev === 'error' || ev.endsWith('_error') || ev.endsWith('_fail') || ev === 'ai_http_error' || ev === 'share_upload_failed' || ev === 'share_postprocess_failed') return 'err';
  // Warnings: skipped or not critical changes
  if (ev === 'skip_unchanged' || ev === 'no_new' || ev === 'upload_skip_unsupported' || ev === 'upload_skip_blocked_file_type' || ev === 'share_upload_skip_blocked_file_type' || ev === 'missing' || ev.endsWith('_check')) return 'warn';
  // Success/info: the rest of positive events
  if (ev.endsWith('_done') || ev.endsWith('_saved') || ev.endsWith('_ok') || ev.endsWith('_created') || ev.endsWith('_renamed') || ev.endsWith('_deleted') || ev.endsWith('_updated') || ev === 'indexed' || ev === 'faces_detect' || ev === 'faces_index_done' || ev === 'face_saved' || ev === 'upload_indexed' || ev === 'rethumb_ok') return 'ok';
  return 'info';
}

function logCategoryLabels() {
  const en = String(state.uiLanguage || '').toLowerCase().startsWith('en');
  return en
    ? { all: 'All', upload: 'Uploads', conversion: 'Conversions', changes: 'Changes', metadata: 'Metadata', thumbnails: 'Thumbnails', faces: 'Faces', ai: 'AI', errors: 'Errors', other: 'Other' }
    : { all: 'Alle', upload: 'Uploads', conversion: 'Konverteringer', changes: 'Ændringer', metadata: 'Metadata', thumbnails: 'Thumbnails', faces: 'Ansigter', ai: 'AI', errors: 'Fejl', other: 'Andet' };
}

function categoriesForLog(item) {
  const eventName = String((item && item.event) || '').toLowerCase();
  const categories = new Set();
  if (eventName.includes('upload') || eventName.includes('tus')) categories.add('upload');
  if (eventName.includes('convert') || eventName.includes('heic') || eventName.includes('raw_') || eventName.includes('mov_')) categories.add('conversion');
  if (eventName.includes('renamed') || eventName.includes('deleted') || eventName.includes('created') || eventName.includes('updated')) categories.add('changes');
  if (eventName.includes('metadata') || eventName.includes('index') || eventName.includes('scan')) categories.add('metadata');
  if (eventName.includes('thumb') || eventName.includes('preview')) categories.add('thumbnails');
  if (eventName.includes('face') || eventName.includes('person')) categories.add('faces');
  if (eventName.includes('ai_') || eventName.includes('embed') || eventName.includes('description')) categories.add('ai');
  if (classifySeverity(eventName) === 'err' || Number(item && item.errors) > 0 || item && item.error) categories.add('errors');
  if (!categories.size) categories.add('other');
  return categories;
}

const logRetryMonitors = new Set();
let logViewRevision = 0;

function applyLogResolutions(data) {
  const resolved = new Set(data.resolved_ids || []);
  if (resolved.size) state.logItems = state.logItems.filter(item => !resolved.has(item.id));
}

async function refreshResolvedLogs() {
  try {
    const response = await fetch(`/api/logs?after=${state.logsAfter || 0}`);
    if (!response.ok) return;
    applyLogResolutions(await response.json());
    renderLogList();
  } catch {}
}

async function monitorLogRetry(item) {
  if (logRetryMonitors.has(item.id)) return;
  logRetryMonitors.add(item.id);
  try {
    while (['queued','running'].includes(item.retry?.status)) {
      await new Promise(resolve => window.setTimeout(resolve, 1000));
      const response = await fetch(`/api/logs/${item.id}/retry`);
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'Kunne ikke hente status');
      item.retry = result;
      renderLogList();
      if (result.status !== 'running') await refreshResolvedLogs();
    }
  } catch (error) {
    item.retry = { status: 'unknown', error: error.message };
    renderLogList();
  } finally {
    logRetryMonitors.delete(item.id);
  }
}

async function retryLogItem(item) {
  if (['running', 'succeeded'].includes(item.retry?.status)) return;
  item.retry = { status: 'running' };
  renderLogList();
  try {
    const response = await fetch(`/api/logs/${item.id}/retry`, { method: 'POST' });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.error || 'Kunne ikke starte genforsøg');
    item.retry = result;
    if (result.status !== 'running') await refreshResolvedLogs();
  } catch (error) {
    item.retry = { status: 'failed', error: error.message };
  }
  renderLogList();
}

async function clearFileLogErrors(item) {
  if (item.clearing) return;
  item.clearing = true;
  item.clearError = '';
  ++logViewRevision;
  renderLogList();
  try {
    const response = await fetch(`/api/logs/${item.id}/clear`, { method: 'POST' });
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error(data.error || 'Kunne ikke rydde fejl');
    ++logViewRevision;
    const removed = new Set(data.removed_ids || []);
    state.logItems = state.logItems.filter(entry => !removed.has(entry.id));
    document.dispatchEvent(new Event('fjordlens:errors-cleared'));
  } catch (error) {
    item.clearError = error.message;
  } finally {
    item.clearing = false;
    renderLogList();
  }
}

function renderLogList() {
  if (!els.mainLogsBox) return;
  const labels = logCategoryLabels();
  const isEnglish = String(state.uiLanguage || '').toLowerCase().startsWith('en');
  const allItems = Array.isArray(state.logItems) ? state.logItems : [];
  const category = LOG_CATEGORIES.includes(state.logCategory) ? state.logCategory : 'all';
  const filtered = allItems
    .filter((item) => category === 'all' || categoriesForLog(item).has(category))
    .slice()
    .reverse();
  const pageCount = Math.max(1, Math.ceil(filtered.length / LOG_PAGE_SIZE));
  state.logPage = Math.max(1, Math.min(pageCount, Number(state.logPage || 1)));
  const start = (state.logPage - 1) * LOG_PAGE_SIZE;
  const pageItems = filtered.slice(start, start + LOG_PAGE_SIZE);

  if (els.logCategoryTabs) {
    els.logCategoryTabs.innerHTML = '';
    for (const key of LOG_CATEGORIES) {
      const count = key === 'all' ? allItems.length : allItems.filter((item) => categoriesForLog(item).has(key)).length;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `log-category-tab${key === category ? ' active' : ''}`;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', key === category ? 'true' : 'false');
      button.textContent = `${labels[key]} (${count})`;
      button.addEventListener('click', () => {
        state.logCategory = key;
        state.logPage = 1;
        renderLogList();
      });
      els.logCategoryTabs.appendChild(button);
    }
  }

  els.mainLogsBox.innerHTML = '';
  if (!pageItems.length) {
    const empty = document.createElement('div');
    empty.className = 'log-list-empty';
    empty.textContent = isEnglish ? 'No log entries in this category.' : 'Ingen logs i denne kategori.';
    els.mainLogsBox.appendChild(empty);
  } else {
    for (const item of pageItems) {
      const row = document.createElement('article');
      const level = item._level || classifySeverity(item.event);
      row.className = `log-list-row log-${level}`;
      const head = document.createElement('div');
      head.className = 'log-list-head';
      const time = document.createElement('time');
      time.textContent = fmtLogTime(item.t);
      const badge = document.createElement('span');
      badge.className = 'log-event-badge';
      badge.textContent = item._label || item.event || '-';
      head.append(time, badge);
      const detail = document.createElement('div');
      detail.className = 'log-list-detail';
      detail.textContent = item._extra || '-';
      row.append(head, detail);
      if (item.retry_stage || item.clearable) {
        row.classList.add('has-retry');
        const actions = document.createElement('div');
        actions.className = 'log-retry-actions';
        const status = item.retry?.status;
        if (item.retry_stage) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'btn log-retry-button';
          button.disabled = ['queued', 'running', 'succeeded'].includes(status);
          button.textContent = status === 'queued' ? (isEnglish ? 'Queued' : 'I kø') : status === 'running' ? (isEnglish ? 'Retrying…' : 'Prøver igen…')
            : status === 'succeeded' ? (isEnglish ? 'Succeeded' : 'Lykkedes')
            : (isEnglish ? 'Try again' : 'Prøv igen');
          button.addEventListener('click', () => retryLogItem(item));
          actions.appendChild(button);
        }
        if (item.retry?.error) {
          const message = document.createElement('span');
          message.className = 'log-retry-error';
          message.setAttribute('role', 'status');
          message.textContent = item.retry.error;
          actions.appendChild(message);
        }
        if (item.clearable) {
          const clear = document.createElement('button');
          clear.type = 'button';
          clear.className = 'btn log-clear-button';
          clear.disabled = !!item.clearing;
          clear.textContent = item.clearing ? (isEnglish ? 'Clearing…' : 'Rydder…')
            : item.rel_path ? (isEnglish ? 'Clear file errors' : 'Ryd filens fejl')
            : (isEnglish ? 'Clear error' : 'Ryd fejl');
          clear.title = item.rel_path
            ? (isEnglish ? 'Remove all logged errors for this file: ' : 'Fjern alle logfejl for denne fil: ') + item.rel_path
            : (isEnglish ? 'Remove this log entry' : 'Fjern denne logpost');
          clear.addEventListener('click', () => clearFileLogErrors(item));
          actions.appendChild(clear);
        }
        if (item.clearError) {
          const message = document.createElement('span');
          message.className = 'log-retry-error';
          message.setAttribute('role', 'status');
          message.textContent = item.clearError;
          actions.appendChild(message);
        }
        row.appendChild(actions);
        if (status === 'running') monitorLogRetry(item);
      }
      els.mainLogsBox.appendChild(row);
    }
  }
  if (els.logPageInfo) els.logPageInfo.textContent = `${isEnglish ? 'Page' : 'Side'} ${state.logPage} ${isEnglish ? 'of' : 'af'} ${pageCount}`;
  if (els.logPagination) els.logPagination.classList.toggle('hidden', pageCount <= 1);
  if (els.logPrevPage) els.logPrevPage.textContent = isEnglish ? 'Previous' : 'Forrige';
  if (els.logNextPage) els.logNextPage.textContent = isEnglish ? 'Next' : 'Næste';
  if (els.logPrevPage) els.logPrevPage.disabled = state.logPage <= 1;
  if (els.logNextPage) els.logNextPage.disabled = state.logPage >= pageCount;
}

function appendLogItem(item, extra, level) {
  state.logItems.push({
    ...item,
    _extra: String(extra || '').replace(/^\s*::\s*/, '') || '-',
    _level: level,
    _label: humanizeLogEvent(item.event),
  });
}

function humanizeLogEvent(eventName) {
  const key = String(eventName || '').trim().toLowerCase();
  const labels = {
    folder_created: 'Mappe oprettet',
    folder_renamed: 'Mappe omdøbt',
    folders_deleted: 'Mapper slettet',
    photos_deleted: 'Filer slettet',
    captured_at_updated: 'Dato ændret',
    gps_updated: 'GPS ændret',
    uploader_updated: 'Uploader ændret',
    favorite_updated: 'Favorit ændret',
    share_photos_deleted: 'Delte filer slettet',
  };
  if (labels[key]) return labels[key];
  if (key === 'skip_unchanged' || key === 'no_new') return 'Ingen ændringer';
  return key.replaceAll('_', ' ') || '-';
}

function fmtLogTime(ts) {
  const raw = (ts == null) ? '' : String(ts).trim();
  if (!raw) return '-';
  try {
    const d = new Date(raw);
    if (!Number.isFinite(d.getTime())) return raw;
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    return `${dd}-${mm}-${yyyy} ${hh}:${mi}:${ss}`;
  } catch {
    return raw;
  }
}

let logsPollTimer = null;
let logsPollGeneration = 0;
let logsRequestController = null;

function showLogsError(message) {
  if (!els.logsError) return;
  els.logsError.textContent = message;
  els.logsError.hidden = !message;
}

async function pollLogs() {
  if (!state.logsRunning) return;
  const generation = logsPollGeneration;
  const revision = logViewRevision;
  const controller = new AbortController();
  logsRequestController = controller;
  try {
    const res = await fetch(`/api/logs?after=${state.logsAfter}`, { signal: controller.signal });
    if (!state.logsRunning || generation !== logsPollGeneration) return;
    // If user lacks permission (401/403), stop polling to avoid spam
    if (res && (res.status === 401 || res.status === 403)) {
      stopLogs();
      showLogsError(res.status === 401 ? 'Log ind igen for at hente logs.' : 'Du har ikke adgang til logs. Log ind som administrator.');
      return;
    }
    if (!res.ok) {
      throw new Error(`Serveren kunne ikke hente logs (HTTP ${res.status}).`);
    }
    const data = await res.json();
    if (!state.logsRunning || generation !== logsPollGeneration) return;
    if (!data || !Array.isArray(data.items)) throw new Error('Serveren returnerede et ugyldigt logsvar.');
    showLogsError('');
    if (data && data.items && revision === logViewRevision) {
      applyLogResolutions(data);
      const knownIds = new Set(state.logItems.map(item => item.id));
      for (const it of data.items) {
        state.logsAfter = Math.max(Number(state.logsAfter || 0), Number(it.id));
        if (knownIds.has(it.id)) continue;
        let extra = "";
        if (it.rel_path) extra += ` :: ${it.rel_path}`;
        if (it.actor) extra += ` · af ${it.actor}`;
        if (it.path) extra += ` · ${it.path}`;
        if (Array.isArray(it.paths) && it.paths.length) extra += ` · ${it.paths.join(', ')}`;
        if (it.old_path && it.new_path) extra += ` · ${it.old_path} → ${it.new_path}`;
        if (typeof it.old_value !== "undefined" || typeof it.new_value !== "undefined") extra += ` · ${it.old_value ?? '-'} → ${it.new_value ?? '-'}`;
        if (typeof it.new_lat !== "undefined" && typeof it.new_lon !== "undefined") extra += ` · GPS ${it.new_lat}, ${it.new_lon}`;
        if (typeof it.removed_photos !== "undefined") extra += ` · ${it.removed_photos} filer`;
        if (it.from_rel) extra += ` from=${it.from_rel}`;
        if (it.from_ext) extra += ` from_ext=${it.from_ext}`;
        if (it.to_ext) extra += ` to_ext=${it.to_ext}`;
        if (it.from_path) extra += ` ← ${it.from_path}`;
        if (typeof it.distance !== "undefined") extra += ` [d=${it.distance}]`;
        if (typeof it.scanned !== "undefined") extra += ` scanned=${it.scanned}`;
        if (typeof it.updated !== "undefined") extra += ` updated=${it.updated}`;
        if (typeof it.errors !== "undefined") extra += ` errors=${it.errors}`;
        if (typeof it.missing !== "undefined") extra += ` missing=${it.missing}`;
        if (typeof it.heic_converted !== "undefined") extra += ` converted=${it.heic_converted}`;
        // Upload postprocess summaries: include useful counters
        if (typeof it.files !== "undefined") extra += ` files=${it.files}`;
        if (typeof it.indexed !== "undefined") extra += ` indexed=${it.indexed}`;
        if (typeof it.faces_scanned !== "undefined") extra += ` faces_scanned=${it.faces_scanned}`;
        if (typeof it.faces_found !== "undefined") extra += ` faces_found=${it.faces_found}`;
        if (typeof it.index_errors !== "undefined") extra += ` index_errors=${it.index_errors}`;
        if (typeof it.faces_errors !== "undefined") extra += ` faces_errors=${it.faces_errors}`;
        if (typeof it.ai_done !== "undefined") extra += ` ai=${it.ai_done}`;
        if (typeof it.ai_errors !== "undefined") extra += ` ai_errors=${it.ai_errors}`;
        if (typeof it.ai_desc_done !== "undefined") extra += ` ai_desc=${it.ai_desc_done}`;
        if (typeof it.ai_desc_errors !== "undefined") extra += ` ai_desc_errors=${it.ai_desc_errors}`;
        if (it.share_name) extra += ` share=${it.share_name}`;
        if (it.uploaded_by) extra += ` uploaded_by=${it.uploaded_by}`;
        if (it.filename) extra += ` file=${it.filename}`;
        if (typeof it.saved !== "undefined") extra += ` saved=${it.saved}`;
        if (it.transfer) extra += ` transfer=${it.transfer}`;
        if (it.workflow_mode) extra += ` workflow=${it.workflow_mode}`;
        if (it.message) extra += ` :: ${it.message}`;
        if (it.error) extra += ` :: ${it.error}`;
        const lvl = (it.error || Number(it.errors) > 0) ? 'err' : classifySeverity(it.event);
        appendLogItem(it, extra, lvl);
        state.logsAfter = it.id;
      }
      state.logsAfter = Math.max(Number(state.logsAfter || 0), Number(data.next || 0));
      renderLogList();
    }
  } catch (error) {
    if (state.logsRunning && generation === logsPollGeneration && error.name !== 'AbortError') {
      showLogsError(`Kunne ikke hente logs: ${error.message} Prøver automatisk igen.`);
    }
  }
  finally {
    if (logsRequestController === controller) logsRequestController = null;
  }
  if (state.logsRunning && generation === logsPollGeneration) {
    logsPollTimer = setTimeout(pollLogs, 1000);
  }
}

function startLogs() {
  if (state.logsRunning) return;
  state.logsRunning = true;
  pollLogs();
}
function stopLogs() {
  state.logsRunning = false;
  ++logsPollGeneration;
  clearTimeout(logsPollTimer);
  logsPollTimer = null;
  if (logsRequestController) logsRequestController.abort();
  logsRequestController = null;
}

async function clearLogs() {
  ++logViewRevision;
  try {
    const response = await fetch('/api/logs/clear', { method: 'POST' });
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error(data.error || 'Kunne ikke rydde logs');
    ++logViewRevision;
    const previous = new Map(state.logItems.map(item => [item.id, item]));
    state.logItems = [];
    for (const item of data.items || []) {
      const existing = previous.get(item.id);
      if (existing) state.logItems.push({...existing, ...item});
      else appendLogItem(item, [item.rel_path, item.message, item.error].filter(Boolean).join(' :: '), 'err');
    }
    if (els.logsBox) els.logsBox.innerHTML = '';
    state.logPage = 1;
    renderLogList();
  } catch (error) {
    showStatus(error.message, 'err');
  }
}

els.logsClear && els.logsClear.addEventListener('click', clearLogs);
els.mainLogsClear && els.mainLogsClear.addEventListener('click', clearLogs);
els.logPrevPage && els.logPrevPage.addEventListener('click', () => {
  state.logPage = Math.max(1, Number(state.logPage || 1) - 1);
  renderLogList();
});
els.logNextPage && els.logNextPage.addEventListener('click', () => {
  state.logPage = Number(state.logPage || 1) + 1;
  renderLogList();
});
renderLogList();
els.factoryResetBtn && els.factoryResetBtn.addEventListener('click', factoryReset);
els.fixThumbsBtn && els.fixThumbsBtn.addEventListener('click', fixMissingThumbs);

// Bulk retries use the server's complete unresolved log snapshot, not only the visible page.
const logsRetryAnchor = els.mainLogsClear || els.logsClear;
if (logsRetryAnchor) {
  const button=document.createElement('button');
  button.type='button';button.className='btn';button.id='logsRetryAll';button.textContent='Prøv alle igen';
  const status=document.createElement('span');status.setAttribute('role','status');status.className='muted';
  logsRetryAnchor.after(button,status);
  let timer=null, requesting=false;
  async function updateBulkRetry(method='GET') {
    if(requesting)return;
    requesting=true;clearTimeout(timer);
    if(method==='POST')button.disabled=true;
    try{
      const response=await fetch('/api/logs/retry-all',{method});const result=await response.json();
      if(!response.ok || !result.ok)throw new Error(result.error || 'Kunne ikke hente genforsøg');
      button.disabled=result.running;
      for(const item of state.logItems || []){
        if(result.retry_states?.[item.id])item.retry=result.retry_states[item.id];
      }
      renderLogList();
      status.textContent=result.running
        ? `${result.waiting?'I kø – venter på igangværende behandling. ':'Prøver igen. '}${result.processed}/${result.total} trin færdige`
        : result.total ? `${result.processed}/${result.total} trin færdige · ${result.failed} fejlede` : method==='POST'?'Ingen fejl kan genkøres.':'';
      if(method==='POST' || result.total)await refreshResolvedLogs();
      if(result.running)timer=setTimeout(()=>updateBulkRetry(),1500);
    }catch(error){button.disabled=false;if(method==='POST')status.textContent=error.message;}
    finally{requesting=false;}
  }
  button.addEventListener('click',()=>updateBulkRetry('POST'));
  updateBulkRetry();
}

