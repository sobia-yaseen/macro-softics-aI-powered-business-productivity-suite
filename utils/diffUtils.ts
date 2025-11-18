export interface DiffLine {
  text: string;
  type: 'added' | 'removed' | 'common';
}

export function generateDiff(oldText: string, newText: string): DiffLine[] {
  const oldLines = oldText.split(/\r?\n/);
  const newLines = newText.split(/\r?\n/);
  const M = oldLines.length;
  const N = newLines.length;
  
  // Longest Common Subsequence (LCS) Dynamic Programming table
  const dp = Array(M + 1).fill(0).map(() => Array(N + 1).fill(0));

  for (let i = 1; i <= M; i++) {
    for (let j = 1; j <= N; j++) {
      if (oldLines[i - 1] === newLines[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  // Backtrack from the bottom-right of the DP table to build the diff
  const diff: DiffLine[] = [];
  let i = M, j = N;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && oldLines[i - 1] === newLines[j - 1]) {
      // Common line
      diff.unshift({ text: oldLines[i - 1], type: 'common' });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      // Added line
      diff.unshift({ text: newLines[j - 1], type: 'added' });
      j--;
    } else if (i > 0 && (j === 0 || dp[i][j - 1] < dp[i - 1][j])) {
      // Removed line
      diff.unshift({ text: oldLines[i - 1], type: 'removed' });
      i--;
    } else {
      // End of diff
      break;
    }
  }
  
  return diff;
}
