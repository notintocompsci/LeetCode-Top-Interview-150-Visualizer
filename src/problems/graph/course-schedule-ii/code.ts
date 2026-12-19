export const pythonCode = `class Solution:
    def findOrder(self, numCourses: int, prerequisites: list[list[int]]) -> list[int]:
        graph = defaultdict(list)

        for a, b in prerequisites:
            graph[a].append(b)
        
        order = []
        safe, visiting = set(), set()

        def dfs(i):
            if i in safe:
                return True
            if i in visiting:
                return False
            
            visiting.add(i)
            for j in graph[i]:
                if dfs(j) == False:
                    return False
            
            visiting.remove(i)
            safe.add(i)
            order.append(i)
            return True

        for i in range(numCourses):
            if dfs(i) == False:
                return []
                
        return order`;
