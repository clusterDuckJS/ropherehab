import { Clock, Heart, ShieldCheck, Users } from 'lucide-react';

const STRIP_ITEMS = [
  { icon: Users, text: 'Serving Quinte since 2009.' },
  { icon: Heart, text: 'One-on-one registered care.' },
  { icon: ShieldCheck, text: 'WSIB & direct billing.' },
  { icon: Clock, text: 'Morning & evening hours.' },
];

export function TrustStrip() {
  return (
    <div className="reassurance" aria-label="Clinic promises">
      <div className="wide-rail">
        <ul className="reassurance-grid">
          {STRIP_ITEMS.map(({ icon: Icon, text }) => (
            <li key={text} className="reassurance-item">
              <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
