export const pythonCode = `class Solution:
    def combine(self, n: int, k: int) -> list[list[int]]:
        result = []

        def backtrack(nums, start):
            if len(nums) == k:
                result.append(nums)
                return
            
            for i in range(start, n + 1):
                backtrack(nums + [i], i + 1)
    
        backtrack([], 1)
        return result`;
