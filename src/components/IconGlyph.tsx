import {
  AlertTriangle,
  Award,
  Building2,
  CreditCard,
  FileCheck2,
  FolderX,
  Gavel,
  GraduationCap,
  Handshake,
  Hospital,
  ShieldCheck,
  Wallet,
} from 'lucide-react';

interface IconGlyphProps {
  name:
    | 'hospital'
    | 'handshake'
    | 'building'
    | 'award'
    | 'alert'
    | 'payments'
    | 'folderOff'
    | 'school'
    | 'factCheck'
    | 'shield'
    | 'wallet'
    | 'gavel';
  className?: string;
}

export function IconGlyph({ name, className = 'w-6 h-6' }: IconGlyphProps) {
  switch (name) {
    case 'hospital':
      return <Hospital className={className} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'alert':
      return <AlertTriangle className={className} aria-hidden="true" />;
    case 'payments':
      return <CreditCard className={className} aria-hidden="true" />;
    case 'folderOff':
      return <FolderX className={className} aria-hidden="true" />;
    case 'school':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'factCheck':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={className} aria-hidden="true" />;
    case 'gavel':
      return <Gavel className={className} aria-hidden="true" />;
  }
}
