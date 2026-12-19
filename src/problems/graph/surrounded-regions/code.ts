export const pythonCode = `class Solution:
    def solve(self, board: list[list[str]]) -> None:
        """
        Do not return anything, modify board in-place instead.
        """
        m, n = len(board), len(board[0])
        directions = [
            [-1, 0],
            [0, -1],
            [1, 0],
            [0, 1]
        ]
        q = deque()
        visited = set()

        for i in range(m):
            if board[i][0] == 'O':
                board[i][0] = 'T'
                q.append((i, 0))
                visited.add((i, 0))

            if board[i][n - 1] == 'O':
                board[i][n - 1] = 'T'
                q.append((i, n - 1))
                visited.add((i, n - 1))
        
        for j in range(n):
            if board[0][j] == 'O':
                board[0][j] = 'T'
                q.append((0, j))
                visited.add((0, j))
            
            if board[m - 1][j] == 'O':
                board[m - 1][j] = 'T'
                q.append((m - 1, j))
                visited.add((m - 1, j))

        while q:
            i, j = q.popleft()

            for dr, dc in directions:
                r, c = i + dr, j + dc

                if 0 <= r < m and 0 <= c < n and (r, c) and (r, c) not in visited and board[r][c] == 'O':
                    board[r][c] = 'T'
                    q.append((r, c))

        for i in range(m):
            for j in range(n):
                if board[i][j] == 'O':
                    board[i][j] = 'X'
                if board[i][j] == 'T':
                    board[i][j] = 'O'`;
