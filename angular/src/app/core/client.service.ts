import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { environment } from '@environment/environment';

export interface ClientInfo {
  client: string | null;
  database: string | null;
}

/** Contexto del cliente activo, consultado una sola vez. */
@Injectable({ providedIn: 'root' })
export class ClientService {
  private info: ClientInfo | null = null;
  private pending: Promise<ClientInfo> | null = null;

  constructor(private http: HttpClient) {}

  load(): Promise<ClientInfo> {
    if (this.info) return Promise.resolve(this.info);

    if (!this.pending) {
      this.pending = firstValueFrom(
        this.http.get<ClientInfo>(`${environment.apiUrl}client-info`),
      )
        .then((info) => {
          this.info = info;
          return info;
        })
        .catch(() => {
          this.info = { client: null, database: null };
          return this.info;
        });
    }

    return this.pending;
  }

  async isClient(client: string): Promise<boolean> {
    const info = await this.load();
    const name = client.toLowerCase();
    const database = `core_${name.replace(/-/g, '_')}`;

    return (
      info.client?.toLowerCase() === name ||
      info.database?.toLowerCase() === database
    );
  }
}
