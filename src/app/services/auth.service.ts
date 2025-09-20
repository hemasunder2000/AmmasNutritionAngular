import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';

export type UserRole = 'admin' | 'agent' | 'customer';
export interface AuthUser { id: string; name: string; email: string; role: UserRole; points?: number; referralCode?: string; }
interface CredentialRecord { email: string; password: string; role: UserRole; name: string; points?: number; }

const LS_KEY = 'ammas_auth_user_v1';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router: Router;
  user = signal<AuthUser | null>(null);
  isLoggedIn = computed(()=> !!this.user());
  role = computed<UserRole | null>(()=> this.user()?.role ?? null);
  isAdmin = computed(()=> this.role()==='admin');
  isAgent = computed(()=> this.role()==='agent');
  isCustomer = computed(()=> this.role()==='customer');

  private credentials: CredentialRecord[] = [
    // Admins (2)
    { email: 'owner@ammas.com', password: 'Admin@123', role: 'admin', name: 'Owner' },
    { email: 'founder@ammas.com', password: 'Admin@123', role: 'admin', name: 'Founder' },
    // Agents (3)
    { email: 'agent1@ammas.com', password: 'Agent@123', role: 'agent', name: 'Rakesh' },
    { email: 'agent2@ammas.com', password: 'Agent@123', role: 'agent', name: 'Suman' },
    { email: 'agent3@ammas.com', password: 'Agent@123', role: 'agent', name: 'Iqbal' },
    // Customers (5)
    { email: 'arjun@example.com', password: 'Cust@123', role: 'customer', name: 'Arjun', points: 660 },
    { email: 'meera@example.com', password: 'Cust@123', role: 'customer', name: 'Meera', points: 340 },
    { email: 'ravi@example.com', password: 'Cust@123', role: 'customer', name: 'Ravi', points: 140 },
    { email: 'latha@example.com', password: 'Cust@123', role: 'customer', name: 'Latha', points: 220 },
    { email: 'vijay@example.com', password: 'Cust@123', role: 'customer', name: 'Vijay', points: 510 }
  ];

  constructor(router: Router){
    this.router = router;
    const raw = localStorage.getItem(LS_KEY);
    if(raw){
      try { this.user.set(JSON.parse(raw)); } catch {}
    }
  }

  login(email: string, password: string): boolean {
    const record = this.credentials.find(c=> c.email.toLowerCase()===email.toLowerCase() && c.password===password);
    if(!record) return false;
    const mock: AuthUser = {
      id: crypto.randomUUID(),
      name: record.name,
      email: record.email,
      role: record.role,
      points: record.role==='customer'? (record.points ?? 0) : undefined,
      referralCode: record.role==='customer'? this.generateReferral(record.name) : undefined
    };
    this.user.set(mock);
    localStorage.setItem(LS_KEY, JSON.stringify(mock));
    if(record.role==='admin') this.router.navigate(['/admin']);
    else if(record.role==='agent') this.router.navigate(['/agent']);
    else this.router.navigate(['/account']);
    return true;
  }

  /**
   * Returns a small list of sample credentials (sanitized) for quick-fill buttons on the login UI.
   * By default only two records per role are exposed to avoid clutter.
   */
  sampleCredentials(role?: UserRole, limit: number = 2){
    const list = this.credentials.filter(c=> !role || c.role===role).slice(0, limit);
    return list.map(c=> ({ email: c.email, password: c.password, role: c.role, name: c.name }));
  }

  logout(){
    this.user.set(null);
    localStorage.removeItem(LS_KEY);
    this.router.navigate(['/']);
  }

  private generateReferral(seed: string){
    return 'AMMA-' + seed.slice(0,4).toUpperCase() + '-' + Math.floor(1000 + Math.random()*9000);
  }
}
