import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Capacitor } from '@capacitor/core';
import { Device } from '@capacitor/device';
import { Camera } from '@capacitor/camera';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule],
})
export class HomePage {
  // Capacitor info
  platformName = '---';
  isNativePlatform = false;
  cameraAvailableText = '---';

  // Device info
  deviceName = '---';
  operatingSystem = '---';
  osVersion = '---';
  manufacturer = '---';
  isVirtualText = '---';
  uuid = '---';

  // Battery info
  batteryLevel = '---';
  isChargingText = '---';

  async ionViewWillEnter() {
    await this.loadCapacitorInfo();
    await this.loadDeviceInfo();
    await this.loadBatteryInfo();
    await this.loadCameraAvailability();
  }

  private async loadCapacitorInfo() {
    this.platformName = Capacitor.getPlatform();
    this.isNativePlatform = Capacitor.isNativePlatform();
  }

  private async loadDeviceInfo() {
    try {
      const info = await Device.getInfo();
      const id = await Device.getId();

      this.deviceName = info.name ?? '---';
      this.operatingSystem = info.operatingSystem ?? '---';
      this.osVersion = info.osVersion ?? '---';
      this.manufacturer = info.manufacturer ?? '---';
      this.isVirtualText =
        typeof info.isVirtual === 'boolean' ? (info.isVirtual ? 'Yes' : 'No') : '---';
      this.uuid = id.identifier ?? '---';
    } catch (e) {
      console.error('[Device] error:', e);
    }
  }

  private async loadBatteryInfo() {
    try {
      const b = await Device.getBatteryInfo();

      this.batteryLevel =
        typeof b.batteryLevel === 'number'
          ? `${Math.round(b.batteryLevel * 100)}%`
          : '---';

      this.isChargingText =
        typeof b.isCharging === 'boolean' ? (b.isCharging ? 'Yes' : 'No') : '---';
    } catch (e) {
      console.error('[Battery] error:', e);
    }
  }

  private async loadCameraAvailability() {
    try {
      const perms = await Camera.checkPermissions();
      const denied = perms.camera === 'denied' || perms.photos === 'denied';
      this.cameraAvailableText = denied ? 'No' : 'Yes';
    } catch (e) {
      this.cameraAvailableText = '---';
      console.warn('[Camera] check warning:', e);
    }
  }
}
