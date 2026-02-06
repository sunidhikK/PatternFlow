export interface Problem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  leetcodeUrl: string;
}

export interface Pattern {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  problemCount: number;
  overview: string;
  whenToUse: string[];
  template: string;
  timeComplexity: string;
  spaceComplexity: string;
  problems: Problem[];
}

export const patterns: Pattern[] = [
  {
    id: 'two-pointers',
    name: 'Two Pointers',
    icon: '👆👆',
    description: 'Use two pointers to traverse data from different positions',
    color: 'pattern-two-pointers',
    difficulty: 'Beginner',
    problemCount: 25,
    overview: 'The Two Pointers technique uses two references to traverse a data structure, typically from different ends or at different speeds. This pattern is particularly useful for sorted arrays or when searching for pairs.',
    whenToUse: [
      'Finding pairs in a sorted array',
      'Removing duplicates in-place',
      'Reversing arrays or strings',
      'Finding the middle of a linked list',
      'Detecting cycles in linked lists'
    ],
    template: `def two_pointers(arr):
    left, right = 0, len(arr) - 1
    
    while left < right:
        # Process elements at both pointers
        if condition_met:
            # Found answer
            return result
        elif need_larger:
            left += 1
        else:
            right -= 1
    
    return default_result`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    problems: [
      { id: '1', title: 'Two Sum II - Input Array Is Sorted', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
      { id: '2', title: '3Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/3sum/' },
      { id: '3', title: 'Container With Most Water', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/container-with-most-water/' },
      { id: '4', title: 'Trapping Rain Water', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/' },
      { id: '5', title: 'Valid Palindrome', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/valid-palindrome/' },
    ]
  },
  {
    id: 'sliding-window',
    name: 'Sliding Window',
    icon: '🪟',
    description: 'Maintain a window that slides through data to find optimal subarrays',
    color: 'pattern-sliding-window',
    difficulty: 'Intermediate',
    problemCount: 20,
    overview: 'The Sliding Window technique maintains a subset of elements (window) and slides it across the data structure. It\'s powerful for problems involving contiguous sequences.',
    whenToUse: [
      'Finding longest/shortest substring with conditions',
      'Maximum sum subarray of size k',
      'String permutation problems',
      'Finding anagrams in a string',
      'Minimum window substring'
    ],
    template: `def sliding_window(arr, k):
    window_start = 0
    result = 0
    
    for window_end in range(len(arr)):
        # Add element to window
        
        # Shrink window if needed
        while window_invalid:
            # Remove element from window
            window_start += 1
        
        # Update result
        result = max(result, window_end - window_start + 1)
    
    return result`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k) where k is window size',
    problems: [
      { id: '1', title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
      { id: '2', title: 'Minimum Window Substring', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/minimum-window-substring/' },
      { id: '3', title: 'Sliding Window Maximum', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/sliding-window-maximum/' },
      { id: '4', title: 'Permutation in String', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/permutation-in-string/' },
      { id: '5', title: 'Find All Anagrams in a String', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/' },
    ]
  },
  {
    id: 'dynamic-programming',
    name: 'Dynamic Programming',
    icon: '🧮',
    description: 'Break down complex problems into simpler overlapping subproblems',
    color: 'pattern-dp',
    difficulty: 'Advanced',
    problemCount: 50,
    overview: 'Dynamic Programming solves complex problems by breaking them into overlapping subproblems and storing solutions to avoid redundant computation. It combines optimal substructure with memoization.',
    whenToUse: [
      'Optimization problems (min/max)',
      'Counting problems (number of ways)',
      'Problems with overlapping subproblems',
      'Sequence alignment',
      'Path finding with constraints'
    ],
    template: `def dp_solution(n):
    # Initialize DP table
    dp = [0] * (n + 1)
    dp[0] = base_case
    
    for i in range(1, n + 1):
        # Transition: dp[i] depends on previous states
        dp[i] = optimal(dp[i-1], dp[i-2], ...)
    
    return dp[n]`,
    timeComplexity: 'O(n) to O(n²) typically',
    spaceComplexity: 'O(n) - can often be optimized to O(1)',
    problems: [
      { id: '1', title: 'Climbing Stairs', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/climbing-stairs/' },
      { id: '2', title: 'Longest Increasing Subsequence', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
      { id: '3', title: 'Coin Change', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/coin-change/' },
      { id: '4', title: 'Edit Distance', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/edit-distance/' },
      { id: '5', title: 'Longest Common Subsequence', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-common-subsequence/' },
    ]
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    icon: '🔍',
    description: 'Efficiently search sorted data by repeatedly dividing the search space',
    color: 'pattern-binary-search',
    difficulty: 'Beginner',
    problemCount: 18,
    overview: 'Binary Search divides the search space in half with each comparison. It works on sorted data and achieves logarithmic time complexity, making it extremely efficient for large datasets.',
    whenToUse: [
      'Searching in sorted arrays',
      'Finding boundaries (first/last occurrence)',
      'Search space reduction problems',
      'Finding peak elements',
      'Rotated sorted array problems'
    ],
    template: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = left + (right - left) // 2
        
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1`,
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    problems: [
      { id: '1', title: 'Binary Search', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/binary-search/' },
      { id: '2', title: 'Search in Rotated Sorted Array', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
      { id: '3', title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
      { id: '4', title: 'Search a 2D Matrix', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/search-a-2d-matrix/' },
      { id: '5', title: 'Median of Two Sorted Arrays', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' },
    ]
  },
  {
    id: 'dfs-bfs',
    name: 'DFS & BFS',
    icon: '🌳',
    description: 'Traverse trees and graphs depth-first or breadth-first',
    color: 'pattern-dfs-bfs',
    difficulty: 'Intermediate',
    problemCount: 35,
    overview: 'DFS explores as far as possible before backtracking, while BFS explores level by level. These traversal techniques are fundamental for tree and graph problems.',
    whenToUse: [
      'Tree traversals (inorder, preorder, postorder)',
      'Finding paths in graphs',
      'Connected components',
      'Shortest path (unweighted graphs - BFS)',
      'Topological sorting'
    ],
    template: `# DFS
def dfs(node, visited):
    if not node or node in visited:
        return
    visited.add(node)
    # Process node
    for neighbor in node.neighbors:
        dfs(neighbor, visited)

# BFS
def bfs(start):
    queue = deque([start])
    visited = {start}
    
    while queue:
        node = queue.popleft()
        # Process node
        for neighbor in node.neighbors:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)`,
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    problems: [
      { id: '1', title: 'Number of Islands', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/number-of-islands/' },
      { id: '2', title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
      { id: '3', title: 'Course Schedule', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/course-schedule/' },
      { id: '4', title: 'Word Ladder', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/word-ladder/' },
      { id: '5', title: 'Clone Graph', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/clone-graph/' },
    ]
  },
  {
    id: 'greedy',
    name: 'Greedy',
    icon: '🎯',
    description: 'Make locally optimal choices hoping for a global optimum',
    color: 'pattern-greedy',
    difficulty: 'Intermediate',
    problemCount: 22,
    overview: 'Greedy algorithms make the locally optimal choice at each step, hoping to find a global optimum. They work when local optima lead to global optima.',
    whenToUse: [
      'Interval scheduling',
      'Huffman coding',
      'Activity selection',
      'Minimum spanning trees',
      'Fractional knapsack'
    ],
    template: `def greedy_solution(items):
    # Sort by some criteria
    items.sort(key=lambda x: x.value)
    
    result = []
    for item in items:
        if is_valid(item, result):
            result.append(item)
    
    return result`,
    timeComplexity: 'O(n log n) due to sorting',
    spaceComplexity: 'O(1) to O(n)',
    problems: [
      { id: '1', title: 'Jump Game', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/jump-game/' },
      { id: '2', title: 'Gas Station', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/gas-station/' },
      { id: '3', title: 'Task Scheduler', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/task-scheduler/' },
      { id: '4', title: 'Merge Intervals', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/merge-intervals/' },
      { id: '5', title: 'Non-overlapping Intervals', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/non-overlapping-intervals/' },
    ]
  },
  {
    id: 'backtracking',
    name: 'Backtracking',
    icon: '🔙',
    description: 'Explore all possibilities by building solutions incrementally',
    color: 'pattern-backtracking',
    difficulty: 'Advanced',
    problemCount: 18,
    overview: 'Backtracking builds solutions incrementally and abandons paths that cannot lead to valid solutions. It\'s essentially a refined brute-force approach.',
    whenToUse: [
      'Generating permutations/combinations',
      'Solving puzzles (N-Queens, Sudoku)',
      'Finding all possible paths',
      'Subset generation',
      'Constraint satisfaction problems'
    ],
    template: `def backtrack(path, choices):
    if is_solution(path):
        result.append(path[:])
        return
    
    for choice in choices:
        if is_valid(choice, path):
            path.append(choice)
            backtrack(path, remaining_choices)
            path.pop()  # Backtrack`,
    timeComplexity: 'O(n!) or O(2^n) typically',
    spaceComplexity: 'O(n) for recursion stack',
    problems: [
      { id: '1', title: 'Subsets', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/subsets/' },
      { id: '2', title: 'Permutations', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/permutations/' },
      { id: '3', title: 'N-Queens', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/n-queens/' },
      { id: '4', title: 'Combination Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/combination-sum/' },
      { id: '5', title: 'Word Search', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/word-search/' },
    ]
  },
  {
    id: 'heap',
    name: 'Heap / Priority Queue',
    icon: '📊',
    description: 'Efficiently access minimum or maximum elements',
    color: 'pattern-heap',
    difficulty: 'Intermediate',
    problemCount: 15,
    overview: 'Heaps provide O(log n) insertion and O(1) access to min/max elements. They\'re essential for problems requiring repeated access to extreme values.',
    whenToUse: [
      'Finding k largest/smallest elements',
      'Merge k sorted lists',
      'Median finding in streams',
      'Task scheduling with priorities',
      'Dijkstra\'s algorithm'
    ],
    template: `import heapq

def heap_solution(nums, k):
    # Min heap
    heap = []
    
    for num in nums:
        heapq.heappush(heap, num)
        if len(heap) > k:
            heapq.heappop(heap)
    
    return heap[0]  # kth largest`,
    timeComplexity: 'O(n log k)',
    spaceComplexity: 'O(k)',
    problems: [
      { id: '1', title: 'Kth Largest Element in an Array', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
      { id: '2', title: 'Merge k Sorted Lists', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
      { id: '3', title: 'Find Median from Data Stream', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/find-median-from-data-stream/' },
      { id: '4', title: 'Top K Frequent Elements', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/' },
      { id: '5', title: 'Reorganize String', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/reorganize-string/' },
    ]
  },
];

export const getPatternById = (id: string): Pattern | undefined => {
  return patterns.find(p => p.id === id);
};
