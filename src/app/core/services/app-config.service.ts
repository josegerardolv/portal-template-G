import { Injectable } from '@angular/core';

export interface AppConfig {
  title: string;
  subtitle?: string;
  logo?: string;
  footerLogo?: string;
  orgName?: string;
  version?: string;
  supportEmail?: string;
  remoteConfigUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  private config: AppConfig = {
    title: 'Portal de Servicios',
    subtitle: 'Gestión Corporativa',
    logo: 'assets/images/icons/Icon.svg',
    footerLogo: 'assets/images/icons/Icon_gob.svg',
    orgName: 'Mi Organización'
  };

  constructor() {
    this.loadConfig();
  }

  private async loadConfig() {
    try {
      const response = await fetch('assets/config/brand.json');
      if (response.ok) {
        let brandData = await response.json();
        
        // Si existe una URL de configuración remota, cargarla para unificar marcas
        if (brandData.remoteConfigUrl) {
          try {
            const remoteResponse = await fetch(brandData.remoteConfigUrl);
            if (remoteResponse.ok) {
              const remoteBrandData = await remoteResponse.json();
              brandData = { ...brandData, ...remoteBrandData };
            }
          } catch (err) {
            console.warn('Could not load remote brand config from ' + brandData.remoteConfigUrl, err);
          }
        }

        this.set(brandData);
        if (typeof document !== 'undefined') {
          if (brandData.title) {
            document.title = brandData.title;
          }
          if (brandData.logo) {
            const link: HTMLLinkElement | null = document.querySelector("link[rel*='icon']");
            if (link) {
              link.href = brandData.logo;
            }
          }
        }
      }
    } catch (e) {
      // Fallback gracefully
    }
  }

  get<K extends keyof AppConfig>(key: K): AppConfig[K] {
    return this.config[key];
  }

  getAll(): AppConfig {
    return { ...this.config };
  }

  set(config: Partial<AppConfig>): void {
    this.config = { ...this.config, ...config };
  }
}
