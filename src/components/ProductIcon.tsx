import {
  Activity,
  Bot,
  Briefcase,
  Building2,
  Cpu,
  Gavel,
  GraduationCap,
  Layers,
  MessageSquareText,
  PhoneCall,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Trophy,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

export function ProductIcon({ id, className = "size-5" }: { id: string; className?: string }) {
  switch (id) {
    case "lms":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "crm":
      return <Users className={className} aria-hidden="true" />;
    case "whatsapp-automation":
      return <MessageSquareText className={className} aria-hidden="true" />;
    case "ai-calling":
      return <PhoneCall className={className} aria-hidden="true" />;
    case "auction-platform":
      return <Gavel className={className} aria-hidden="true" />;
    case "erp-solutions":
      return <Layers className={className} aria-hidden="true" />;
    default:
      return <Cpu className={className} aria-hidden="true" />;
  }
}

export function SolutionIcon({ id, className = "size-6" }: { id: string; className?: string }) {
  switch (id) {
    case "education-training":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "smb":
      return <Briefcase className={className} aria-hidden="true" />;
    case "sales-marketing":
      return <TrendingUp className={className} aria-hidden="true" />;
    case "sports":
      return <Trophy className={className} aria-hidden="true" />;
    case "enterprises":
      return <Building2 className={className} aria-hidden="true" />;
    case "service-businesses":
      return <ShieldCheck className={className} aria-hidden="true" />;
    default:
      return <Layers className={className} aria-hidden="true" />;
  }
}

export function FeatureIcon({ id, className = "size-5" }: { id: string; className?: string }) {
  switch (id) {
    case "workflow-automation":
      return <Workflow className={className} aria-hidden="true" />;
    case "centralized-management":
      return <Layers className={className} aria-hidden="true" />;
    case "real-time-insights":
      return <Activity className={className} aria-hidden="true" />;
    case "improved-productivity":
      return <Zap className={className} aria-hidden="true" />;
    case "better-customer-engagement":
      return <Bot className={className} aria-hidden="true" />;
    case "scalable-technology":
      return <Rocket className={className} aria-hidden="true" />;
    default:
      return <Cpu className={className} aria-hidden="true" />;
  }
}
