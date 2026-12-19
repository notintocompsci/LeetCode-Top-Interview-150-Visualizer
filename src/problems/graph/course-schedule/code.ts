export const pythonCode = `class Solution:
    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:
        graph = defaultdict(list)

        for a, b in prerequisites:
            graph[a].append(b)
        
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
            return True
        
        for i in range(numCourses):
            if dfs(i) == False:
                return False
        
        return True`;
