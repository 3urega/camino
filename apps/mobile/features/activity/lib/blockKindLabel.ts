const KIND_LABELS: Record<string, string> = {
  teaching: 'Enseñanza',
  practice: 'Práctica',
  affirmation: 'Afirmación',
  meditation: 'Meditación',
  challenge: 'Reto',
  other: 'Reflexión',
};

export function blockKindLabel(kind: string): string {
  return KIND_LABELS[kind] ?? kind;
}