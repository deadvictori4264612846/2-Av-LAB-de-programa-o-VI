export const ITEMS = Array.from({ length: 30 }).map((_, i) => ({
  id: String(i + 1),
  title: `Item ${i + 1}`,
  subtitle: `Descrição do item ${i + 1}`,
}));
