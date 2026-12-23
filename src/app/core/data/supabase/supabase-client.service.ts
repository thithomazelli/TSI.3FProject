import { Injectable } from '@angular/core';
import { SupabaseClient, createClient } from '@supabase/supabase-js';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SupabaseClientService {
  private instance?: SupabaseClient;

  get client(): SupabaseClient {
    if (!environment.supabaseUrl || !environment.supabasePublishableKey) {
      throw new Error('Supabase is not configured in src/environments/environment.ts');
    }
    this.instance ??= createClient(environment.supabaseUrl, environment.supabasePublishableKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    return this.instance;
  }
}
