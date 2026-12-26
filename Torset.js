(function () {
  'use strict';

  var settings = {
    torbox_pref_quality_order: '4K,FHD,HD,SD',
    torbox_pref_audio_langs: 'RU,EN',
    torbox_pref_video_codecs: 'HEVC,H265,AV1,H264,AVC,VP9,MPEG4,MPEG2VIDEO,VC1',
    torbox_video_extensions: 'mkv,mp4,m4v,avi,ts,webm,mov',
    torbox_track_interval_ms: '10000',
    torbox_track_retries: '24'
  };

  Object.keys(settings).forEach(function (key) {
    localStorage.setItem(key, settings[key]);
  });

  console.log('[TorBox] Preferences applied');
})();
