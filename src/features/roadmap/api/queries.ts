import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchRoadmap, saveRoadmap } from "./firestore";

// the nodes and edges stored in firestore
export type RoadmapData = Awaited<ReturnType<typeof fetchRoadmap>>;

export const roadmapKeys = {
  main: ["roadmap", "main"] as const,
};

// fetches the roadmap; while an admin edits it, a window focus does not refetch it,
// so a background refresh never replaces the map being edited
export const useRoadmapQuery = ({ editing }: { editing: boolean }) =>
  useQuery({ queryKey: roadmapKeys.main, queryFn: fetchRoadmap, refetchOnWindowFocus: !editing });

// saves the map and keeps the saved version in the cache, so coming back shows it at once
export const useSaveRoadmap = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ nodes, edges }: RoadmapData) => saveRoadmap(nodes, edges),
    onSuccess: (_data, roadmap) => queryClient.setQueryData(roadmapKeys.main, roadmap),
  });
};
