export const pythonCode = `class Solution:
    def gameOfLife(self, board: list[list[int]]) -> None:
        """
        Do not return anything, modify board in-place instead.
        """
        m, n = len(board), len(board[0])
        changes = {}

        neighbours = [
            [-1, -1],
            [0, -1],
            [1, -1],
            [1, 0],
            [1, 1],
            [0, 1],
            [-1, 1],
            [-1, 0]
        ]

        for i in range(m):
            for j in range(n):
                live, dead = 0, 0

                for nr, nc in neighbours:
                    r, c = i + nr, j + nc

                    if 0 <= r < m and 0 <= c < n:
                        if board[r][c] == 1:
                            live += 1
                        elif board[r][c] == 0:
                            dead += 1
                
                if board[i][j] == 1 and (live < 2 or live > 3):
                    changes[(i, j)] = 0
                elif board[i][j] == 0 and live == 3:
                    changes[(i, j)] = 1
        
        for (i, j), status in changes.items():
            board[i][j] = status`;
