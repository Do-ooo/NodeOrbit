import { GraphData } from "../types";
import { threeBody } from "./threeBody";
import { aiEcosystem } from "./aiEcosystem";

export const DATASETS: Record<string, GraphData> = {
  threeBody,
  aiEcosystem,
};

export const DATASET_KEYS = [
  { key: "threeBody", label: "《三体》宇宙关系图谱", count: threeBody.nodes.length },
  { key: "aiEcosystem", label: "AI 大模型生态图谱", count: aiEcosystem.nodes.length },
];
