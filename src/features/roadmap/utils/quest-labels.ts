import type { AriaLabelConfig } from "@xyflow/react";
import type { QuestStatus, QuestType } from "../api/firestore";

// interface names for the quest fields, shared by the map, the node names and the sheet
export const questStatusLabel: Record<QuestStatus, string> = {
  completed: "concluída",
  active: "em andamento",
  locked: "bloqueada",
};

export const questTypeLabel: Record<QuestType, string> = {
  main: "quest principal",
  side: "side quest",
};

// react flow announces its controls in english by default
export const roadmapAriaLabels: Partial<AriaLabelConfig> = {
  "node.a11yDescription.default": "Pressione Enter para abrir a quest. Esc cancela a seleção.",
  "node.a11yDescription.keyboardDisabled": "Pressione Enter para abrir a quest.",
  "node.a11yDescription.ariaLiveMessage": ({ x, y }) => `Nova posição: x ${x}, y ${y}`,
  "edge.a11yDescription.default": "Pressione Enter para selecionar a ligação. Esc cancela a seleção.",
  "controls.ariaLabel": "Controles do mapa",
  "controls.zoomIn.ariaLabel": "Aproximar",
  "controls.zoomOut.ariaLabel": "Afastar",
  "controls.fitView.ariaLabel": "Enquadrar o mapa",
  "controls.interactive.ariaLabel": "Travar o mapa",
  "minimap.ariaLabel": "Miniatura do mapa",
  "handle.ariaLabel": "Ponto de ligação",
};
