export const pythonCode = `class Solution:
    def networkDelayTime(self, times: list[list[int]], n: int, k: int) -> int:
        graph = defaultdict(list)

        for u, v, w in times:
            graph[u].append([v, w])
        
        distances = { node: float('inf') for node in range(1, n + 1) }
        distances[k] = 0

        heap = [(0, k)]
        while heap:
            t1, n1 = heapq.heappop(heap)

            if t1 > distances[n1]:
                continue
            
            for n2, t2 in graph[n1]:
                dist = t1 + t2

                if dist >= distances[n2]:
                    continue
                
                distances[n2] = dist
                heapq.heappush(heap, (dist, n2))
        
        result = max(distances.values())
        return result if result != float('inf') else -1`;
