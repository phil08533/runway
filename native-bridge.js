import { Capacitor } from '@capacitor/core';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.RunwayNative = {
  async saveBackup(json, filename) {
    if (!Capacitor.isNativePlatform()) {
      throw new Error('Native backup is only available in the Android app.');
    }

    const saved = await Filesystem.writeFile({
      path: filename,
      data: json,
      directory: Directory.Cache,
      encoding: Encoding.UTF8
    });

    await Share.share({
      title: 'Runway Backup',
      text: 'Runway financial data backup',
      files: [saved.uri],
      dialogTitle: 'Save Runway backup'
    });
  }
};
