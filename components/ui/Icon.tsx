import {
  Bot,
  Cpu,
  Database,
  FlaskConical,
  Gauge,
  Layers,
  Mail,
  MapPin,
  Phone,
  Radio,
  Server,
  Smartphone,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import type { ContactIcon, SkillIcon } from "@/data/portfolio";

const skillIcons: Record<SkillIcon, LucideIcon> = {
  smartphone: Smartphone,
  layers: Layers,
  sparkles: Sparkles,
  cpu: Cpu,
  radio: Radio,
  server: Server,
  database: Database,
  gauge: Gauge,
  flask: FlaskConical,
  bot: Bot,
  wrench: Wrench,
};

const contactIcons: Record<ContactIcon, LucideIcon> = {
  mail: Mail,
  phone: Phone,
  "map-pin": MapPin,
};

type GlyphProps = {
  className?: string;
};

export function SkillGlyph({
  name,
  className,
}: GlyphProps & { name: SkillIcon }) {
  const Icon = skillIcons[name];
  return <Icon aria-hidden="true" className={className} />;
}

export function ContactGlyph({
  name,
  className,
}: GlyphProps & { name: ContactIcon }) {
  const Icon = contactIcons[name];
  return <Icon aria-hidden="true" className={className} />;
}
