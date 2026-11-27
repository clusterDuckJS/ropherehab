import { Clock, CreditCard, FileCheck2, ShieldCheck } from 'lucide-react';
import { CLINIC_CREDENTIALS } from '../data/clinicData';

const ICONS = [ShieldCheck, FileCheck2, CreditCard, Clock];

export function CredentialsBanner() {
  return (
    <section className="credentials-strip" aria-labelledby="credentials-heading">
      <div className="container">
        <h2 id="credentials-heading" className="visually-hidden">
          Clinic Credentials and Billing Information
        </h2>

        <ul className="credentials-grid">
          {CLINIC_CREDENTIALS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <li key={item.id} className="credential-item">
                <span className="credential-item__icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
