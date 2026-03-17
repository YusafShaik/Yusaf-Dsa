import { useState, useRef } from "react";

const dsaData = [
  {
    id: "foundations",
    emoji: "⚙️",
    title: "Foundations",
    subtitle: "The Engineering Blueprint",
    color: "#e8d5a3",
    accent: "#c4a35a",
    bg: "#1a1410",
    philosophy: `Think of this like reading engineering drawings before building a machine. Every DSA problem is a machine — inputs go in, outputs come out. Before you build anything, you must understand how to measure efficiency (time/space complexity) and how to think recursively (a machine that calls itself).`,
    mastery: 25,
    topics: [
      {
        name: "Time & Space Complexity",
        analogy: "Like measuring fuel efficiency (km/L) and trunk size for a car. Big-O is your efficiency rating.",
        concepts: ["Big-O notation", "O(1), O(log n), O(n), O(n log n), O(n²)", "Space complexity & auxiliary space", "Best/average/worst cases", "Amortized analysis"],
        problems: [
          { name: "Complexity Analysis Practice (GFG)", platform: "GFG", url: "https://www.geeksforgeeks.org/analysis-of-algorithms-set-1-asymptotic-analysis/", difficulty: "Concept" },
          { name: "Big O Cheat Sheet Problems", platform: "LeetCode", url: "https://leetcode.com/discuss/general-discussion/1152824/big-o-cheat-sheet", difficulty: "Concept" },
        ]
      },
      {
        name: "Recursion Pattern 1 — Basic Recursion",
        analogy: "Like a machine that calls a smaller version of itself. Always define: what is the smallest version (base case) and how to reduce to it (recursive step).",
        concepts: ["Base case & recursive case", "Call stack visualization", "Parameterized vs functional recursion", "Multiple recursive calls"],
        problems: [
          { name: "Factorial of a Number", platform: "GFG", url: "https://www.geeksforgeeks.org/program-for-factorial-of-a-number/", difficulty: "Easy" },
          { name: "Fibonacci Number", platform: "LeetCode", url: "https://leetcode.com/problems/fibonacci-number/", difficulty: "Easy" },
          { name: "Reverse a String using Recursion", platform: "GFG", url: "https://www.geeksforgeeks.org/reverse-a-string-using-recursion/", difficulty: "Easy" },
          { name: "Sum of Digits", platform: "GFG", url: "https://www.geeksforgeeks.org/sum-digit-number-using-recursion/", difficulty: "Easy" },
          { name: "Check if Array is Sorted (recursive)", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/check-if-array-is-sorted0940/1", difficulty: "Easy" },
          { name: "Tower of Hanoi", platform: "GFG", url: "https://www.geeksforgeeks.org/c-program-for-tower-of-hanoi/", difficulty: "Medium" },
          { name: "Power(x, n)", platform: "LeetCode", url: "https://leetcode.com/problems/powx-n/", difficulty: "Medium" },
          { name: "Sort a Stack using Recursion", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/sort-a-stack/1", difficulty: "Medium" },
          { name: "Reverse a Stack using Recursion", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/reverse-a-stack/1", difficulty: "Medium" },
        ]
      },
      {
        name: "Recursion Pattern 2 — Subsequences & Subsets (Pick / Not Pick)",
        analogy: "At each element you make a binary choice: include it or exclude it. This generates 2^n combinations — like toggling n light switches to see all possible ON/OFF states.",
        concepts: ["Pick / not-pick framework", "Power set generation", "Subset sum", "Print all subsequences", "Count subsequences with condition"],
        problems: [
          { name: "Subsets I (Power Set)", platform: "LeetCode", url: "https://leetcode.com/problems/subsets/", difficulty: "Medium" },
          { name: "Subsets II (with duplicates)", platform: "LeetCode", url: "https://leetcode.com/problems/subsets-ii/", difficulty: "Medium" },
          { name: "Combination Sum I (reuse elements)", platform: "LeetCode", url: "https://leetcode.com/problems/combination-sum/", difficulty: "Medium" },
          { name: "Combination Sum II (no reuse)", platform: "LeetCode", url: "https://leetcode.com/problems/combination-sum-ii/", difficulty: "Medium" },
          { name: "Combination Sum III", platform: "LeetCode", url: "https://leetcode.com/problems/combination-sum-iii/", difficulty: "Medium" },
          { name: "Count Subsets with Given Sum", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/perfect-sum-problem5633/1", difficulty: "Medium" },
          { name: "Letter Combinations of Phone Number", platform: "LeetCode", url: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", difficulty: "Medium" },
          { name: "Flood Fill", platform: "LeetCode", url: "https://leetcode.com/problems/flood-fill/", difficulty: "Easy" },
        ]
      },
      {
        name: "Recursion Pattern 3 — Permutations",
        analogy: "Arranging n workers in n seats — swap the first seat with each other seat and recurse for the rest. Track which positions are occupied using a visited flag.",
        concepts: ["Swap-based permutations", "Visited array approach", "Permutations with duplicates", "Pruning with hashset"],
        problems: [
          { name: "Permutations I", platform: "LeetCode", url: "https://leetcode.com/problems/permutations/", difficulty: "Medium" },
          { name: "Permutations II (with duplicates)", platform: "LeetCode", url: "https://leetcode.com/problems/permutations-ii/", difficulty: "Medium" },
          { name: "Permutation Sequence (kth permutation)", platform: "LeetCode", url: "https://leetcode.com/problems/permutation-sequence/", difficulty: "Hard" },
          { name: "Generate Parentheses", platform: "LeetCode", url: "https://leetcode.com/problems/generate-parentheses/", difficulty: "Medium" },
          { name: "Palindrome Partitioning", platform: "LeetCode", url: "https://leetcode.com/problems/palindrome-partitioning/", difficulty: "Medium" },
        ]
      },
      {
        name: "Recursion Pattern 4 — Hard Backtracking",
        analogy: "Like navigating a maze — go forward, hit a dead end, undo your last step (backtrack), then try another direction. The key discipline: always UNDO the choice before trying the next one.",
        concepts: ["Backtracking template", "State undo/restore", "Constraint pruning", "Hard combinatorial problems"],
        problems: [
          { name: "N-Queens", platform: "LeetCode", url: "https://leetcode.com/problems/n-queens/", difficulty: "Hard" },
          { name: "N-Queens II (count solutions)", platform: "LeetCode", url: "https://leetcode.com/problems/n-queens-ii/", difficulty: "Hard" },
          { name: "Sudoku Solver", platform: "LeetCode", url: "https://leetcode.com/problems/sudoku-solver/", difficulty: "Hard" },
          { name: "Word Search (Backtracking on Grid)", platform: "LeetCode", url: "https://leetcode.com/problems/word-search/", difficulty: "Medium" },
          { name: "Rat in a Maze", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/rat-in-a-maze-problem/1", difficulty: "Medium" },
          { name: "M-Coloring Problem", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1", difficulty: "Medium" },
          { name: "Expression Add Operators", platform: "LeetCode", url: "https://leetcode.com/problems/expression-add-operators/", difficulty: "Hard" },
        ]
      },
      {
        name: "Math & Logic for DSA",
        analogy: "The toolkit in your toolbox — GCD is like finding the largest standard bolt size that fits two holes.",
        concepts: ["GCD/LCM (Euclidean algorithm)", "Prime numbers & Sieve of Eratosthenes", "Modular arithmetic", "Bit manipulation basics", "Number theory basics"],
        problems: [
          { name: "Count Digits", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/count-digits5716/1", difficulty: "Easy" },
          { name: "Reverse Integer", platform: "LeetCode", url: "https://leetcode.com/problems/reverse-integer/", difficulty: "Medium" },
          { name: "Palindrome Number", platform: "LeetCode", url: "https://leetcode.com/problems/palindrome-number/", difficulty: "Easy" },
          { name: "GCD of Two Numbers", platform: "LeetCode", url: "https://leetcode.com/problems/find-greatest-common-divisor-of-array/", difficulty: "Easy" },
          { name: "Count Primes", platform: "LeetCode", url: "https://leetcode.com/problems/count-primes/", difficulty: "Medium" },
          { name: "Power(x, n)", platform: "LeetCode", url: "https://leetcode.com/problems/powx-n/", difficulty: "Medium" },
          { name: "Number of 1 Bits", platform: "LeetCode", url: "https://leetcode.com/problems/number-of-1-bits/", difficulty: "Easy" },
          { name: "Single Number", platform: "LeetCode", url: "https://leetcode.com/problems/single-number/", difficulty: "Easy" },
          { name: "Missing Number", platform: "LeetCode", url: "https://leetcode.com/problems/missing-number/", difficulty: "Easy" },
        ]
      }
    ],
    checkpoint: "You understand Big-O intuitively, can trace recursive call stacks through all 4 patterns (basic, subsequences, permutations, backtracking), and solve basic math problems. You're ready to tackle arrays.",
    milestone: "🏁 Foundation Complete → Recursion is your superpower. Arrays, DP, Graphs all use this foundation."
  },
  {
    id: "arrays",
    emoji: "📊",
    title: "Arrays",
    subtitle: "The Assembly Line",
    color: "#a3c4e8",
    accent: "#4a90d9",
    bg: "#0f1a2e",
    philosophy: `An array is like a factory assembly line — each slot has a fixed position (index), and workers (algorithms) move along the line. Understanding how far workers travel and how many times they revisit positions is the key to array mastery.`,
    mastery: 50,
    topics: [
      {
        name: "Array Basics & Two Pointers",
        analogy: "Two workers starting from opposite ends of an assembly line, walking toward each other — meeting in the middle to find defects.",
        concepts: ["Traversal patterns", "Two pointer technique", "Sliding window preview", "In-place operations"],
        problems: [
          { name: "Running Sum of 1D Array", platform: "LeetCode", url: "https://leetcode.com/problems/running-sum-of-1d-array/", difficulty: "Easy" },
          { name: "Two Sum", platform: "LeetCode", url: "https://leetcode.com/problems/two-sum/", difficulty: "Easy" },
          { name: "Best Time to Buy and Sell Stock", platform: "LeetCode", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", difficulty: "Easy" },
          { name: "Move Zeroes", platform: "LeetCode", url: "https://leetcode.com/problems/move-zeroes/", difficulty: "Easy" },
          { name: "Remove Duplicates from Sorted Array", platform: "LeetCode", url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/", difficulty: "Easy" },
          { name: "Merge Sorted Array", platform: "LeetCode", url: "https://leetcode.com/problems/merge-sorted-array/", difficulty: "Easy" },
          { name: "Container With Most Water", platform: "LeetCode", url: "https://leetcode.com/problems/container-with-most-water/", difficulty: "Medium" },
          { name: "3Sum", platform: "LeetCode", url: "https://leetcode.com/problems/3sum/", difficulty: "Medium" },
          { name: "Sort Colors (Dutch National Flag)", platform: "LeetCode", url: "https://leetcode.com/problems/sort-colors/", difficulty: "Medium" },
          { name: "Trapping Rain Water", platform: "LeetCode", url: "https://leetcode.com/problems/trapping-rain-water/", difficulty: "Hard" },
        ]
      },
      {
        name: "Searching in Arrays",
        analogy: "Binary search is like finding a page in a book — open the middle, decide left or right, discard half each time.",
        concepts: ["Linear search", "Binary search (all variants)", "Search in rotated array", "Finding boundaries"],
        problems: [
          { name: "Binary Search", platform: "LeetCode", url: "https://leetcode.com/problems/binary-search/", difficulty: "Easy" },
          { name: "First Bad Version", platform: "LeetCode", url: "https://leetcode.com/problems/first-bad-version/", difficulty: "Easy" },
          { name: "Search Insert Position", platform: "LeetCode", url: "https://leetcode.com/problems/search-insert-position/", difficulty: "Easy" },
          { name: "Find Minimum in Rotated Sorted Array", platform: "LeetCode", url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", difficulty: "Medium" },
          { name: "Search in Rotated Sorted Array", platform: "LeetCode", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/", difficulty: "Medium" },
          { name: "Find Peak Element", platform: "LeetCode", url: "https://leetcode.com/problems/find-peak-element/", difficulty: "Medium" },
          { name: "Median of Two Sorted Arrays", platform: "LeetCode", url: "https://leetcode.com/problems/median-of-two-sorted-arrays/", difficulty: "Hard" },
          { name: "Koko Eating Bananas", platform: "LeetCode", url: "https://leetcode.com/problems/koko-eating-bananas/", difficulty: "Medium" },
          { name: "Aggressive Cows (Binary Search on Answer)", platform: "GFG", url: "https://www.geeksforgeeks.org/aggressive-cows/", difficulty: "Hard" },
          { name: "Book Allocation Problem", platform: "GFG", url: "https://www.geeksforgeeks.org/allocate-minimum-number-pages/", difficulty: "Hard" },
        ]
      },
      {
        name: "Prefix Sum & Difference Array",
        analogy: "Like a cumulative odometer reading — you don't retrace the whole journey to find distance between two cities, just subtract readings.",
        concepts: ["Prefix sum array", "Range sum queries", "Difference array", "2D prefix sum"],
        problems: [
          { name: "Range Sum Query - Immutable", platform: "LeetCode", url: "https://leetcode.com/problems/range-sum-query-immutable/", difficulty: "Easy" },
          { name: "Subarray Sum Equals K", platform: "LeetCode", url: "https://leetcode.com/problems/subarray-sum-equals-k/", difficulty: "Medium" },
          { name: "Continuous Subarray Sum", platform: "LeetCode", url: "https://leetcode.com/problems/continuous-subarray-sum/", difficulty: "Medium" },
          { name: "Count Number of Nice Subarrays", platform: "LeetCode", url: "https://leetcode.com/problems/count-number-of-nice-subarrays/", difficulty: "Medium" },
          { name: "Product of Array Except Self", platform: "LeetCode", url: "https://leetcode.com/problems/product-of-array-except-self/", difficulty: "Medium" },
          { name: "Maximum Size Subarray Sum Equals k", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/", difficulty: "Medium" },
          { name: "Range Sum Query 2D", platform: "LeetCode", url: "https://leetcode.com/problems/range-sum-query-2d-immutable/", difficulty: "Medium" },
        ]
      },
      {
        name: "Sliding Window",
        analogy: "Like a train window sliding along a track — you see exactly k stations at a time. Add one in front, remove one from back.",
        concepts: ["Fixed window size", "Variable window size", "Window with conditions", "Two pointers as window"],
        problems: [
          { name: "Maximum Average Subarray I", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-average-subarray-i/", difficulty: "Easy" },
          { name: "Longest Substring Without Repeating Characters", platform: "LeetCode", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", difficulty: "Medium" },
          { name: "Minimum Size Subarray Sum", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-size-subarray-sum/", difficulty: "Medium" },
          { name: "Permutation in String", platform: "LeetCode", url: "https://leetcode.com/problems/permutation-in-string/", difficulty: "Medium" },
          { name: "Max Consecutive Ones III", platform: "LeetCode", url: "https://leetcode.com/problems/max-consecutive-ones-iii/", difficulty: "Medium" },
          { name: "Fruit Into Baskets", platform: "LeetCode", url: "https://leetcode.com/problems/fruit-into-baskets/", difficulty: "Medium" },
          { name: "Minimum Window Substring", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-window-substring/", difficulty: "Hard" },
          { name: "Sliding Window Maximum", platform: "LeetCode", url: "https://leetcode.com/problems/sliding-window-maximum/", difficulty: "Hard" },
        ]
      },
      {
        name: "Kadane's Algorithm & Subarrays",
        analogy: "Like tracking net profit on a business trip — keep running total, reset when it goes negative (losing streak), track peak.",
        concepts: ["Maximum subarray sum", "Kadane's variants", "Circular subarrays", "Count subarrays"],
        problems: [
          { name: "Maximum Subarray (Kadane's)", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-subarray/", difficulty: "Medium" },
          { name: "Maximum Product Subarray", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-product-subarray/", difficulty: "Medium" },
          { name: "Maximum Sum Circular Subarray", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-sum-circular-subarray/", difficulty: "Medium" },
          { name: "Subarray Product Less Than K", platform: "LeetCode", url: "https://leetcode.com/problems/subarray-product-less-than-k/", difficulty: "Medium" },
          { name: "K-Concatenation Maximum Sum", platform: "LeetCode", url: "https://leetcode.com/problems/k-concatenation-maximum-sum/", difficulty: "Medium" },
        ]
      },
      {
        name: "Sorting & Rearrangement",
        analogy: "Like organizing parts on a shelf — different sorting strategies are like different organizational systems.",
        concepts: ["Merge sort", "Quick sort", "Counting sort", "Custom comparators", "Rearrangement problems"],
        problems: [
          { name: "Sort Array by Parity", platform: "LeetCode", url: "https://leetcode.com/problems/sort-array-by-parity/", difficulty: "Easy" },
          { name: "Squares of a Sorted Array", platform: "LeetCode", url: "https://leetcode.com/problems/squares-of-a-sorted-array/", difficulty: "Easy" },
          { name: "Rotate Array", platform: "LeetCode", url: "https://leetcode.com/problems/rotate-array/", difficulty: "Medium" },
          { name: "Merge Intervals", platform: "LeetCode", url: "https://leetcode.com/problems/merge-intervals/", difficulty: "Medium" },
          { name: "Insert Interval", platform: "LeetCode", url: "https://leetcode.com/problems/insert-interval/", difficulty: "Medium" },
          { name: "Largest Number", platform: "LeetCode", url: "https://leetcode.com/problems/largest-number/", difficulty: "Medium" },
          { name: "Next Permutation", platform: "LeetCode", url: "https://leetcode.com/problems/next-permutation/", difficulty: "Medium" },
          { name: "Find All Duplicates in an Array", platform: "LeetCode", url: "https://leetcode.com/problems/find-all-duplicates-in-an-array/", difficulty: "Medium" },
          { name: "First Missing Positive", platform: "LeetCode", url: "https://leetcode.com/problems/first-missing-positive/", difficulty: "Hard" },
          { name: "Count of Smaller Numbers After Self", platform: "LeetCode", url: "https://leetcode.com/problems/count-of-smaller-numbers-after-self/", difficulty: "Hard" },
        ]
      },
      {
        name: "Matrix (2D Arrays)",
        analogy: "Like a city grid — rows are streets, columns are avenues. Navigation strategies define your algorithm.",
        concepts: ["Matrix traversal", "Spiral order", "Rotation", "Diagonal traversal", "Matrix as graph"],
        problems: [
          { name: "Rotate Image", platform: "LeetCode", url: "https://leetcode.com/problems/rotate-image/", difficulty: "Medium" },
          { name: "Spiral Matrix", platform: "LeetCode", url: "https://leetcode.com/problems/spiral-matrix/", difficulty: "Medium" },
          { name: "Set Matrix Zeroes", platform: "LeetCode", url: "https://leetcode.com/problems/set-matrix-zeroes/", difficulty: "Medium" },
          { name: "Search a 2D Matrix", platform: "LeetCode", url: "https://leetcode.com/problems/search-a-2d-matrix/", difficulty: "Medium" },
          { name: "Search a 2D Matrix II", platform: "LeetCode", url: "https://leetcode.com/problems/search-a-2d-matrix-ii/", difficulty: "Medium" },
          { name: "Game of Life", platform: "LeetCode", url: "https://leetcode.com/problems/game-of-life/", difficulty: "Medium" },
        ]
      }
    ],
    checkpoint: "You can solve any array problem using two pointers, sliding window, prefix sums, or binary search. You understand when to use each technique.",
    milestone: "🏁 Arrays Complete → Ready for startup-level screening rounds"
  },
  {
    id: "strings",
    emoji: "🔤",
    title: "Strings",
    subtitle: "The Character Stream",
    color: "#b8e8a3",
    accent: "#5ab84a",
    bg: "#0f1e0f",
    philosophy: `Strings are arrays of characters — but with extra structure (language, patterns, order). Think of a string like ticker tape from a teletype machine. Pattern matching is about finding shapes within that tape. Most string problems reduce to array techniques, but with character frequency maps added.`,
    mastery: 35,
    topics: [
      {
        name: "String Basics & Manipulation",
        analogy: "Character-by-character operations are like reading a book letter by letter — sometimes you need the whole word, sometimes just one letter.",
        concepts: ["String as char array", "ASCII values", "Character frequency maps", "String building"],
        problems: [
          { name: "Valid Anagram", platform: "LeetCode", url: "https://leetcode.com/problems/valid-anagram/", difficulty: "Easy" },
          { name: "Reverse String", platform: "LeetCode", url: "https://leetcode.com/problems/reverse-string/", difficulty: "Easy" },
          { name: "Reverse Words in a String", platform: "LeetCode", url: "https://leetcode.com/problems/reverse-words-in-a-string/", difficulty: "Medium" },
          { name: "Valid Parentheses", platform: "LeetCode", url: "https://leetcode.com/problems/valid-parentheses/", difficulty: "Easy" },
          { name: "Longest Common Prefix", platform: "LeetCode", url: "https://leetcode.com/problems/longest-common-prefix/", difficulty: "Easy" },
          { name: "Roman to Integer", platform: "LeetCode", url: "https://leetcode.com/problems/roman-to-integer/", difficulty: "Easy" },
          { name: "Group Anagrams", platform: "LeetCode", url: "https://leetcode.com/problems/group-anagrams/", difficulty: "Medium" },
          { name: "String to Integer (atoi)", platform: "LeetCode", url: "https://leetcode.com/problems/string-to-integer-atoi/", difficulty: "Medium" },
          { name: "Count and Say", platform: "LeetCode", url: "https://leetcode.com/problems/count-and-say/", difficulty: "Medium" },
        ]
      },
      {
        name: "Palindromes",
        analogy: "Like a palindrome gear — it meshes identically from both directions.",
        concepts: ["Two pointer palindrome check", "Expand around center", "Manacher's algorithm"],
        problems: [
          { name: "Valid Palindrome", platform: "LeetCode", url: "https://leetcode.com/problems/valid-palindrome/", difficulty: "Easy" },
          { name: "Valid Palindrome II", platform: "LeetCode", url: "https://leetcode.com/problems/valid-palindrome-ii/", difficulty: "Easy" },
          { name: "Longest Palindromic Substring", platform: "LeetCode", url: "https://leetcode.com/problems/longest-palindromic-substring/", difficulty: "Medium" },
          { name: "Palindrome Partitioning", platform: "LeetCode", url: "https://leetcode.com/problems/palindrome-partitioning/", difficulty: "Medium" },
          { name: "Shortest Palindrome", platform: "LeetCode", url: "https://leetcode.com/problems/shortest-palindrome/", difficulty: "Hard" },
          { name: "Palindrome Pairs", platform: "LeetCode", url: "https://leetcode.com/problems/palindrome-pairs/", difficulty: "Hard" },
        ]
      },
      {
        name: "Pattern Matching",
        analogy: "Like a stamp looking for its impression in clay — KMP pre-processes the stamp itself to skip redundant checks.",
        concepts: ["Naive pattern matching", "KMP algorithm", "Rabin-Karp hashing", "Z-algorithm"],
        problems: [
          { name: "Implement strStr() / Find Needle in Haystack", platform: "LeetCode", url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/", difficulty: "Easy" },
          { name: "Repeated Substring Pattern", platform: "LeetCode", url: "https://leetcode.com/problems/repeated-substring-pattern/", difficulty: "Easy" },
          { name: "Longest Prefix which is also Suffix", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/longest-prefix-suffix2527/1", difficulty: "Medium" },
          { name: "String Matching in Array", platform: "LeetCode", url: "https://leetcode.com/problems/string-matching-in-an-array/", difficulty: "Easy" },
          { name: "Wildcard Matching", platform: "LeetCode", url: "https://leetcode.com/problems/wildcard-matching/", difficulty: "Hard" },
          { name: "Regular Expression Matching", platform: "LeetCode", url: "https://leetcode.com/problems/regular-expression-matching/", difficulty: "Hard" },
        ]
      },
      {
        name: "Advanced String Problems",
        analogy: "Combining all your string tools to solve complex word puzzles.",
        concepts: ["Anagram window", "Minimum operations on strings", "Encoding/decoding"],
        problems: [
          { name: "Minimum Window Substring", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-window-substring/", difficulty: "Hard" },
          { name: "Encode and Decode Strings", platform: "LeetCode", url: "https://leetcode.com/problems/encode-and-decode-strings/", difficulty: "Medium" },
          { name: "Longest Substring with At Most K Distinct Characters", platform: "LeetCode", url: "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/", difficulty: "Medium" },
          { name: "Word Break", platform: "LeetCode", url: "https://leetcode.com/problems/word-break/", difficulty: "Medium" },
          { name: "Word Break II", platform: "LeetCode", url: "https://leetcode.com/problems/word-break-ii/", difficulty: "Hard" },
          { name: "Interleaving String", platform: "LeetCode", url: "https://leetcode.com/problems/interleaving-string/", difficulty: "Medium" },
          { name: "Edit Distance", platform: "LeetCode", url: "https://leetcode.com/problems/edit-distance/", difficulty: "Medium" },
          { name: "Distinct Subsequences", platform: "LeetCode", url: "https://leetcode.com/problems/distinct-subsequences/", difficulty: "Hard" },
        ]
      }
    ],
    checkpoint: "You handle strings as arrays + frequency maps. You understand palindromes, pattern matching, and advanced string DP.",
    milestone: "🏁 Strings Complete → Ready for FAANG phone screens"
  },
  {
    id: "linkedlist",
    emoji: "🔗",
    title: "Linked Lists",
    subtitle: "The Chain of Carriages",
    color: "#e8a3d5",
    accent: "#c45a9f",
    bg: "#1e0f1a",
    philosophy: `A linked list is like a train — each carriage knows only the next carriage (and sometimes the previous). Unlike arrays (where carriages are in a fixed depot), trains can reroute mid-journey. The key skill is pointer manipulation: understanding exactly where every pointer points before and after any operation.`,
    mastery: 30,
    topics: [
      {
        name: "Singly Linked List Fundamentals",
        analogy: "A chain of paper clips — each clip holds the next. To insert, you open one clip and relink.",
        concepts: ["Node structure", "Traversal", "Insert/delete at head/tail/position", "Length calculation"],
        problems: [
          { name: "Reverse Linked List", platform: "LeetCode", url: "https://leetcode.com/problems/reverse-linked-list/", difficulty: "Easy" },
          { name: "Merge Two Sorted Lists", platform: "LeetCode", url: "https://leetcode.com/problems/merge-two-sorted-lists/", difficulty: "Easy" },
          { name: "Linked List Cycle", platform: "LeetCode", url: "https://leetcode.com/problems/linked-list-cycle/", difficulty: "Easy" },
          { name: "Linked List Cycle II", platform: "LeetCode", url: "https://leetcode.com/problems/linked-list-cycle-ii/", difficulty: "Medium" },
          { name: "Middle of the Linked List", platform: "LeetCode", url: "https://leetcode.com/problems/middle-of-the-linked-list/", difficulty: "Easy" },
          { name: "Remove Nth Node From End of List", platform: "LeetCode", url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", difficulty: "Medium" },
          { name: "Delete Node in a Linked List", platform: "LeetCode", url: "https://leetcode.com/problems/delete-node-in-a-linked-list/", difficulty: "Medium" },
          { name: "Intersection of Two Linked Lists", platform: "LeetCode", url: "https://leetcode.com/problems/intersection-of-two-linked-lists/", difficulty: "Easy" },
        ]
      },
      {
        name: "Doubly Linked List & Advanced Pointer Manipulation",
        analogy: "A doubly-linked train — each carriage knows both the next and previous carriage, allowing backward traversal.",
        concepts: ["Doubly linked list operations", "Sentinel nodes", "LRU cache structure"],
        problems: [
          { name: "Design Linked List", platform: "LeetCode", url: "https://leetcode.com/problems/design-linked-list/", difficulty: "Medium" },
          { name: "LRU Cache", platform: "LeetCode", url: "https://leetcode.com/problems/lru-cache/", difficulty: "Medium" },
          { name: "Flatten a Multilevel Doubly Linked List", platform: "LeetCode", url: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/", difficulty: "Medium" },
          { name: "Copy List with Random Pointer", platform: "LeetCode", url: "https://leetcode.com/problems/copy-list-with-random-pointer/", difficulty: "Medium" },
        ]
      },
      {
        name: "Sorting & Merging Linked Lists",
        analogy: "Like sorting train carriages that are already coupled — you can't pick them up, only relink them.",
        concepts: ["Merge sort on linked list", "Partition", "Merge k sorted lists"],
        problems: [
          { name: "Sort List", platform: "LeetCode", url: "https://leetcode.com/problems/sort-list/", difficulty: "Medium" },
          { name: "Merge K Sorted Lists", platform: "LeetCode", url: "https://leetcode.com/problems/merge-k-sorted-lists/", difficulty: "Hard" },
          { name: "Partition List", platform: "LeetCode", url: "https://leetcode.com/problems/partition-list/", difficulty: "Medium" },
          { name: "Insertion Sort List", platform: "LeetCode", url: "https://leetcode.com/problems/insertion-sort-list/", difficulty: "Medium" },
        ]
      },
      {
        name: "In-place Reversal & Rearrangement",
        analogy: "Like reversing a section of a train without uncoupling — pure pointer rewiring.",
        concepts: ["Reverse sublist", "k-group reversal", "Reorder list", "Palindrome check"],
        problems: [
          { name: "Reverse Linked List II", platform: "LeetCode", url: "https://leetcode.com/problems/reverse-linked-list-ii/", difficulty: "Medium" },
          { name: "Reverse Nodes in k-Group", platform: "LeetCode", url: "https://leetcode.com/problems/reverse-nodes-in-k-group/", difficulty: "Hard" },
          { name: "Reorder List", platform: "LeetCode", url: "https://leetcode.com/problems/reorder-list/", difficulty: "Medium" },
          { name: "Palindrome Linked List", platform: "LeetCode", url: "https://leetcode.com/problems/palindrome-linked-list/", difficulty: "Easy" },
          { name: "Rotate List", platform: "LeetCode", url: "https://leetcode.com/problems/rotate-list/", difficulty: "Medium" },
          { name: "Odd Even Linked List", platform: "LeetCode", url: "https://leetcode.com/problems/odd-even-linked-list/", difficulty: "Medium" },
          { name: "Swap Nodes in Pairs", platform: "LeetCode", url: "https://leetcode.com/problems/swap-nodes-in-pairs/", difficulty: "Medium" },
          { name: "Add Two Numbers", platform: "LeetCode", url: "https://leetcode.com/problems/add-two-numbers/", difficulty: "Medium" },
          { name: "Add Two Numbers II", platform: "LeetCode", url: "https://leetcode.com/problems/add-two-numbers-ii/", difficulty: "Medium" },
        ]
      }
    ],
    checkpoint: "You can manipulate pointers with confidence. Fast-slow pointer, reversal, merge — all feel mechanical and predictable.",
    milestone: "🏁 Linked Lists Complete → Pointer mastery achieved"
  },
  {
    id: "stackqueue",
    emoji: "📚",
    title: "Stack & Queue",
    subtitle: "The Buffer Systems",
    color: "#e8c4a3",
    accent: "#d4854a",
    bg: "#1e150a",
    philosophy: `Stack is like a stack of plates — Last In, First Out (LIFO). Queue is like a checkout line — First In, First Out (FIFO). These are not just data structures — they're the backbone of how your computer executes programs (call stack) and processes work (job queues).`,
    mastery: 25,
    topics: [
      {
        name: "Stack: Implementation & Core Problems",
        analogy: "Stack of engineering drawings — you always work with the top drawing first, never dig to the bottom mid-task.",
        concepts: ["Push/pop/peek", "Monotonic stack", "Stack for expression parsing", "Stack using queues"],
        problems: [
          { name: "Valid Parentheses", platform: "LeetCode", url: "https://leetcode.com/problems/valid-parentheses/", difficulty: "Easy" },
          { name: "Min Stack", platform: "LeetCode", url: "https://leetcode.com/problems/min-stack/", difficulty: "Medium" },
          { name: "Implement Stack using Queues", platform: "LeetCode", url: "https://leetcode.com/problems/implement-stack-using-queues/", difficulty: "Easy" },
          { name: "Daily Temperatures", platform: "LeetCode", url: "https://leetcode.com/problems/daily-temperatures/", difficulty: "Medium" },
          { name: "Next Greater Element I", platform: "LeetCode", url: "https://leetcode.com/problems/next-greater-element-i/", difficulty: "Easy" },
          { name: "Next Greater Element II (Circular)", platform: "LeetCode", url: "https://leetcode.com/problems/next-greater-element-ii/", difficulty: "Medium" },
          { name: "Largest Rectangle in Histogram", platform: "LeetCode", url: "https://leetcode.com/problems/largest-rectangle-in-histogram/", difficulty: "Hard" },
          { name: "Maximal Rectangle", platform: "LeetCode", url: "https://leetcode.com/problems/maximal-rectangle/", difficulty: "Hard" },
          { name: "Decode String", platform: "LeetCode", url: "https://leetcode.com/problems/decode-string/", difficulty: "Medium" },
          { name: "Evaluate Reverse Polish Notation", platform: "LeetCode", url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/", difficulty: "Medium" },
          { name: "Basic Calculator II", platform: "LeetCode", url: "https://leetcode.com/problems/basic-calculator-ii/", difficulty: "Medium" },
          { name: "Asteroid Collision", platform: "LeetCode", url: "https://leetcode.com/problems/asteroid-collision/", difficulty: "Medium" },
        ]
      },
      {
        name: "Queue: Implementation & BFS Foundation",
        analogy: "Manufacturing process queue — parts move through stations in order, no cutting in line.",
        concepts: ["Enqueue/dequeue", "Circular queue", "Deque (double-ended queue)", "Queue for BFS", "Priority queue preview"],
        problems: [
          { name: "Implement Queue using Stacks", platform: "LeetCode", url: "https://leetcode.com/problems/implement-queue-using-stacks/", difficulty: "Easy" },
          { name: "Design Circular Queue", platform: "LeetCode", url: "https://leetcode.com/problems/design-circular-queue/", difficulty: "Medium" },
          { name: "Number of Recent Calls", platform: "LeetCode", url: "https://leetcode.com/problems/number-of-recent-calls/", difficulty: "Easy" },
          { name: "Task Scheduler", platform: "LeetCode", url: "https://leetcode.com/problems/task-scheduler/", difficulty: "Medium" },
          { name: "Sliding Window Maximum (Deque)", platform: "LeetCode", url: "https://leetcode.com/problems/sliding-window-maximum/", difficulty: "Hard" },
          { name: "Design Hit Counter", platform: "LeetCode", url: "https://leetcode.com/problems/design-hit-counter/", difficulty: "Medium" },
        ]
      }
    ],
    checkpoint: "You confidently apply monotonic stacks and BFS-ready queues. Parenthesis matching, next greater element, histogram problems — solved.",
    milestone: "🏁 Stack & Queue Complete → Ready for Tree traversals (which use both!)"
  },
  {
    id: "trees",
    emoji: "🌳",
    title: "Trees",
    subtitle: "The Hierarchical Machine",
    color: "#a3e8c4",
    accent: "#4ac478",
    bg: "#0a1e14",
    philosophy: `Trees are everywhere in engineering — org charts, file systems, decision trees, hydraulic networks. A binary tree is like a valve system: at each valve (node), flow goes left or right. The shape of the tree encodes the structure of the problem. Mastering trees means mastering recursion in action.`,
    mastery: 55,
    topics: [
      {
        name: "Binary Tree Traversals",
        analogy: "Three ways to tour a factory: visit office first then floors (preorder), visit floors then office (postorder), visit left floor, then office, then right floor (inorder).",
        concepts: ["Inorder / Preorder / Postorder (recursive & iterative)", "Level order (BFS)", "Zigzag traversal", "Boundary traversal", "Morris traversal"],
        problems: [
          { name: "Binary Tree Inorder Traversal", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-inorder-traversal/", difficulty: "Easy" },
          { name: "Binary Tree Preorder Traversal", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-preorder-traversal/", difficulty: "Easy" },
          { name: "Binary Tree Postorder Traversal", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-postorder-traversal/", difficulty: "Easy" },
          { name: "Binary Tree Level Order Traversal", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/", difficulty: "Medium" },
          { name: "Binary Tree Zigzag Level Order Traversal", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", difficulty: "Medium" },
          { name: "Vertical Order Traversal", platform: "LeetCode", url: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/", difficulty: "Hard" },
          { name: "Right Side View", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-right-side-view/", difficulty: "Medium" },
          { name: "Bottom View of Binary Tree", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1", difficulty: "Medium" },
          { name: "Top View of Binary Tree", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/top-view-of-binary-tree/1", difficulty: "Medium" },
          { name: "Boundary Traversal of Binary Tree", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1", difficulty: "Medium" },
        ]
      },
      {
        name: "Tree Properties & Measurements",
        analogy: "Measuring a tree's height is like finding the longest pipe run in a hydraulic system from root to furthest leaf.",
        concepts: ["Height/depth", "Diameter", "Symmetry", "Balance", "Completeness"],
        problems: [
          { name: "Maximum Depth of Binary Tree", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", difficulty: "Easy" },
          { name: "Balanced Binary Tree", platform: "LeetCode", url: "https://leetcode.com/problems/balanced-binary-tree/", difficulty: "Easy" },
          { name: "Diameter of Binary Tree", platform: "LeetCode", url: "https://leetcode.com/problems/diameter-of-binary-tree/", difficulty: "Easy" },
          { name: "Symmetric Tree", platform: "LeetCode", url: "https://leetcode.com/problems/symmetric-tree/", difficulty: "Easy" },
          { name: "Same Tree", platform: "LeetCode", url: "https://leetcode.com/problems/same-tree/", difficulty: "Easy" },
          { name: "Subtree of Another Tree", platform: "LeetCode", url: "https://leetcode.com/problems/subtree-of-another-tree/", difficulty: "Easy" },
          { name: "Count Complete Tree Nodes", platform: "LeetCode", url: "https://leetcode.com/problems/count-complete-tree-nodes/", difficulty: "Easy" },
          { name: "Maximum Width of Binary Tree", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-width-of-binary-tree/", difficulty: "Medium" },
        ]
      },
      {
        name: "Tree Paths",
        analogy: "Path in a tree is like a pipe route — from source to destination. Some paths pass through a central junction (root-to-root crossing).",
        concepts: ["Root-to-leaf paths", "Path sum", "Maximum path sum", "LCA"],
        problems: [
          { name: "Path Sum", platform: "LeetCode", url: "https://leetcode.com/problems/path-sum/", difficulty: "Easy" },
          { name: "Path Sum II (All paths)", platform: "LeetCode", url: "https://leetcode.com/problems/path-sum-ii/", difficulty: "Medium" },
          { name: "Path Sum III", platform: "LeetCode", url: "https://leetcode.com/problems/path-sum-iii/", difficulty: "Medium" },
          { name: "Binary Tree Maximum Path Sum", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", difficulty: "Hard" },
          { name: "Sum Root to Leaf Numbers", platform: "LeetCode", url: "https://leetcode.com/problems/sum-root-to-leaf-numbers/", difficulty: "Medium" },
          { name: "Lowest Common Ancestor of Binary Tree", platform: "LeetCode", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", difficulty: "Medium" },
          { name: "Serialize and Deserialize Binary Tree", platform: "LeetCode", url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", difficulty: "Hard" },
          { name: "Flatten Binary Tree to Linked List", platform: "LeetCode", url: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/", difficulty: "Medium" },
        ]
      },
      {
        name: "Binary Search Tree (BST)",
        analogy: "BST is like a sorted filing cabinet — left drawer has smaller files, right has larger. Finding any file is O(log n) — no need to check every file.",
        concepts: ["BST property", "Insert/delete/search", "Inorder = sorted", "BST validation", "Kth smallest/largest"],
        problems: [
          { name: "Validate Binary Search Tree", platform: "LeetCode", url: "https://leetcode.com/problems/validate-binary-search-tree/", difficulty: "Medium" },
          { name: "Kth Smallest Element in BST", platform: "LeetCode", url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", difficulty: "Medium" },
          { name: "Lowest Common Ancestor of BST", platform: "LeetCode", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", difficulty: "Medium" },
          { name: "Insert into BST", platform: "LeetCode", url: "https://leetcode.com/problems/insert-into-a-binary-search-tree/", difficulty: "Medium" },
          { name: "Delete Node in BST", platform: "LeetCode", url: "https://leetcode.com/problems/delete-node-in-a-bst/", difficulty: "Medium" },
          { name: "Convert Sorted Array to BST", platform: "LeetCode", url: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/", difficulty: "Easy" },
          { name: "Two Sum IV - BST", platform: "LeetCode", url: "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/", difficulty: "Easy" },
          { name: "Recover Binary Search Tree", platform: "LeetCode", url: "https://leetcode.com/problems/recover-binary-search-tree/", difficulty: "Medium" },
          { name: "Binary Search Tree Iterator", platform: "LeetCode", url: "https://leetcode.com/problems/binary-search-tree-iterator/", difficulty: "Medium" },
        ]
      },
      {
        name: "Tree Construction",
        analogy: "Building a tree from traversal sequences is like reconstructing a machine's assembly order from its usage logs.",
        concepts: ["Build from inorder + preorder/postorder", "Build from level order", "Clone/copy trees"],
        problems: [
          { name: "Construct Binary Tree from Preorder and Inorder", platform: "LeetCode", url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", difficulty: "Medium" },
          { name: "Construct Binary Tree from Inorder and Postorder", platform: "LeetCode", url: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/", difficulty: "Medium" },
          { name: "Construct BST from Preorder Traversal", platform: "LeetCode", url: "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/", difficulty: "Medium" },
          { name: "All Possible Full Binary Trees", platform: "LeetCode", url: "https://leetcode.com/problems/all-possible-full-binary-trees/", difficulty: "Medium" },
        ]
      }
    ],
    checkpoint: "You can solve any binary tree problem recursively. You understand DFS/BFS on trees and all BST properties cold.",
    milestone: "🏁 Trees Complete → Ready for mid-level product company interviews (Amazon, Flipkart)"
  },
  {
    id: "graphs",
    emoji: "🕸️",
    title: "Graphs",
    subtitle: "The Network of Everything",
    color: "#a3d4e8",
    accent: "#4a90c4",
    bg: "#0a141e",
    philosophy: `Graphs are the most powerful and universal data structure. Every network is a graph: roads, internet, social connections, dependencies. A tree is a special case of a graph. Once you understand graphs, you understand the fabric of complex systems. Think of graph algorithms as water flowing through a pipe network.`,
    mastery: 60,
    topics: [
      {
        name: "Graph Representation & BFS",
        analogy: "BFS is like water flooding from a source — it reaches all nodes at distance 1 before distance 2. Like ripples in a pond.",
        concepts: ["Adjacency list vs matrix", "BFS traversal", "Level-by-level processing", "Shortest path in unweighted graph"],
        problems: [
          { name: "Number of Islands", platform: "LeetCode", url: "https://leetcode.com/problems/number-of-islands/", difficulty: "Medium" },
          { name: "Rotting Oranges (Multi-source BFS)", platform: "LeetCode", url: "https://leetcode.com/problems/rotting-oranges/", difficulty: "Medium" },
          { name: "01 Matrix", platform: "LeetCode", url: "https://leetcode.com/problems/01-matrix/", difficulty: "Medium" },
          { name: "Walls and Gates", platform: "LeetCode", url: "https://leetcode.com/problems/walls-and-gates/", difficulty: "Medium" },
          { name: "Shortest Path in Binary Matrix", platform: "LeetCode", url: "https://leetcode.com/problems/shortest-path-in-binary-matrix/", difficulty: "Medium" },
          { name: "Word Ladder", platform: "LeetCode", url: "https://leetcode.com/problems/word-ladder/", difficulty: "Hard" },
          { name: "Snakes and Ladders", platform: "LeetCode", url: "https://leetcode.com/problems/snakes-and-ladders/", difficulty: "Medium" },
        ]
      },
      {
        name: "DFS & Connected Components",
        analogy: "DFS is like exploring a cave system — go deep into one tunnel before backtracking and trying another.",
        concepts: ["DFS traversal", "Connected components", "Cycle detection", "Bipartite check", "Color marking"],
        problems: [
          { name: "Clone Graph", platform: "LeetCode", url: "https://leetcode.com/problems/clone-graph/", difficulty: "Medium" },
          { name: "Number of Provinces", platform: "LeetCode", url: "https://leetcode.com/problems/number-of-provinces/", difficulty: "Medium" },
          { name: "Pacific Atlantic Water Flow", platform: "LeetCode", url: "https://leetcode.com/problems/pacific-atlantic-water-flow/", difficulty: "Medium" },
          { name: "Is Graph Bipartite?", platform: "LeetCode", url: "https://leetcode.com/problems/is-graph-bipartite/", difficulty: "Medium" },
          { name: "Course Schedule (Cycle Detection)", platform: "LeetCode", url: "https://leetcode.com/problems/course-schedule/", difficulty: "Medium" },
          { name: "Number of Connected Components in Undirected Graph", platform: "LeetCode", url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/", difficulty: "Medium" },
          { name: "Surrounded Regions", platform: "LeetCode", url: "https://leetcode.com/problems/surrounded-regions/", difficulty: "Medium" },
          { name: "Max Area of Island", platform: "LeetCode", url: "https://leetcode.com/problems/max-area-of-island/", difficulty: "Medium" },
        ]
      },
      {
        name: "Topological Sort",
        analogy: "Like scheduling tasks on a production line where certain tasks must complete before others can begin — a dependency ordering.",
        concepts: ["Kahn's algorithm (BFS-based)", "DFS-based toposort", "Cycle detection in directed graph", "Dependency resolution"],
        problems: [
          { name: "Course Schedule II", platform: "LeetCode", url: "https://leetcode.com/problems/course-schedule-ii/", difficulty: "Medium" },
          { name: "Alien Dictionary", platform: "LeetCode", url: "https://leetcode.com/problems/alien-dictionary/", difficulty: "Hard" },
          { name: "Sequence Reconstruction", platform: "LeetCode", url: "https://leetcode.com/problems/sequence-reconstruction/", difficulty: "Medium" },
          { name: "Minimum Height Trees", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-height-trees/", difficulty: "Medium" },
          { name: "Find Eventual Safe States", platform: "LeetCode", url: "https://leetcode.com/problems/find-eventual-safe-states/", difficulty: "Medium" },
          { name: "Parallel Courses", platform: "LeetCode", url: "https://leetcode.com/problems/parallel-courses/", difficulty: "Medium" },
        ]
      },
      {
        name: "Union Find (Disjoint Set Union)",
        analogy: "Like tracking which workers belong to which team on a large jobsite — union two workers, find which team anyone belongs to.",
        concepts: ["Union by rank", "Path compression", "Connected components dynamically", "Cycle detection"],
        problems: [
          { name: "Redundant Connection", platform: "LeetCode", url: "https://leetcode.com/problems/redundant-connection/", difficulty: "Medium" },
          { name: "Number of Operations to Make Network Connected", platform: "LeetCode", url: "https://leetcode.com/problems/number-of-operations-to-make-network-connected/", difficulty: "Medium" },
          { name: "Satisfiability of Equality Equations", platform: "LeetCode", url: "https://leetcode.com/problems/satisfiability-of-equality-equations/", difficulty: "Medium" },
          { name: "Accounts Merge", platform: "LeetCode", url: "https://leetcode.com/problems/accounts-merge/", difficulty: "Medium" },
          { name: "Largest Component Size by Common Factor", platform: "LeetCode", url: "https://leetcode.com/problems/largest-component-size-by-common-factor/", difficulty: "Hard" },
        ]
      },
      {
        name: "Shortest Path Algorithms",
        analogy: "GPS navigation algorithms — Dijkstra finds the fastest real-road route, Bellman-Ford handles roads with tolls that change dynamically.",
        concepts: ["Dijkstra's algorithm", "Bellman-Ford", "Floyd-Warshall (all-pairs)", "Shortest path variants"],
        problems: [
          { name: "Network Delay Time (Dijkstra)", platform: "LeetCode", url: "https://leetcode.com/problems/network-delay-time/", difficulty: "Medium" },
          { name: "Path With Minimum Effort", platform: "LeetCode", url: "https://leetcode.com/problems/path-with-minimum-effort/", difficulty: "Medium" },
          { name: "Cheapest Flights Within K Stops (Bellman-Ford)", platform: "LeetCode", url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/", difficulty: "Medium" },
          { name: "Find the City With the Smallest Number of Neighbors (Floyd-Warshall)", platform: "LeetCode", url: "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/", difficulty: "Medium" },
          { name: "Swim in Rising Water", platform: "LeetCode", url: "https://leetcode.com/problems/swim-in-rising-water/", difficulty: "Hard" },
          { name: "Word Ladder II", platform: "LeetCode", url: "https://leetcode.com/problems/word-ladder-ii/", difficulty: "Hard" },
        ]
      },
      {
        name: "Minimum Spanning Tree",
        analogy: "Connecting all cities with minimum total road length — Prim's grows the tree outward, Kruskal's sorts all roads by cost and connects.",
        concepts: ["Prim's algorithm", "Kruskal's algorithm", "MST applications"],
        problems: [
          { name: "Min Cost to Connect All Points (Prim's/Kruskal's)", platform: "LeetCode", url: "https://leetcode.com/problems/min-cost-to-connect-all-points/", difficulty: "Medium" },
          { name: "Optimize Water Distribution", platform: "LeetCode", url: "https://leetcode.com/problems/optimize-water-distribution-in-a-village/", difficulty: "Hard" },
        ]
      }
    ],
    checkpoint: "You can model any problem as a graph and choose BFS/DFS/Dijkstra/Toposort/DSU appropriately. This is a major milestone.",
    milestone: "🏁 Graphs Complete → Ready for senior-level interviews at top product companies"
  },
  {
    id: "heap",
    emoji: "⛰️",
    title: "Heap / Priority Queue",
    subtitle: "The Smart Priority System",
    color: "#d4a3e8",
    accent: "#9a4ad4",
    bg: "#140a1e",
    philosophy: `A heap is like a hospital emergency room — the most critical patient always gets seen first, no matter when they arrived. Internally it's a complete binary tree arranged so the top element is always the min (or max). The key insight: you don't need the full sorted order — just the top K elements.`,
    mastery: 25,
    topics: [
      {
        name: "Heap Fundamentals & Top-K Problems",
        analogy: "Like a tournament bracket that auto-reorganizes after each match — the winner always floats to the top.",
        concepts: ["Min heap vs max heap", "Heapify", "Push/pop operations", "Top-K pattern", "K-th largest/smallest"],
        problems: [
          { name: "Kth Largest Element in an Array", platform: "LeetCode", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/", difficulty: "Medium" },
          { name: "Top K Frequent Elements", platform: "LeetCode", url: "https://leetcode.com/problems/top-k-frequent-elements/", difficulty: "Medium" },
          { name: "K Closest Points to Origin", platform: "LeetCode", url: "https://leetcode.com/problems/k-closest-points-to-origin/", difficulty: "Medium" },
          { name: "Sort K Sorted Array", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/nearly-sorted-algorithm/0", difficulty: "Medium" },
          { name: "Find Median from Data Stream", platform: "LeetCode", url: "https://leetcode.com/problems/find-median-from-data-stream/", difficulty: "Hard" },
          { name: "Kth Smallest Element in a Sorted Matrix", platform: "LeetCode", url: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/", difficulty: "Medium" },
          { name: "Top K Frequent Words", platform: "LeetCode", url: "https://leetcode.com/problems/top-k-frequent-words/", difficulty: "Medium" },
          { name: "Last Stone Weight", platform: "LeetCode", url: "https://leetcode.com/problems/last-stone-weight/", difficulty: "Easy" },
          { name: "Ugly Number II", platform: "LeetCode", url: "https://leetcode.com/problems/ugly-number-ii/", difficulty: "Medium" },
          { name: "Merge K Sorted Lists", platform: "LeetCode", url: "https://leetcode.com/problems/merge-k-sorted-lists/", difficulty: "Hard" },
          { name: "Smallest Range Covering Elements from K Lists", platform: "LeetCode", url: "https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/", difficulty: "Hard" },
          { name: "IPO (Maximize Capital)", platform: "LeetCode", url: "https://leetcode.com/problems/ipo/", difficulty: "Hard" },
        ]
      }
    ],
    checkpoint: "You apply heaps whenever you see 'top K', 'kth largest', 'streaming data', or 'running median'.",
    milestone: "🏁 Heap Complete → Priority-based problems solved efficiently"
  },
  {
    id: "sorting",
    emoji: "🔀",
    title: "Sorting Techniques",
    subtitle: "The Order Machines",
    color: "#f0c4a0",
    accent: "#e07840",
    bg: "#1e1008",
    philosophy: `Sorting is one of the most studied problems in CS. Each algorithm is like a different strategy for organizing parts in a warehouse. Bubble sort is a rookie — keeps swapping neighbors. Merge sort is systematic — divide, sort halves, merge. Quick sort is a gambler — picks a pivot and bets everything on a good split. Understanding WHY each works builds algorithm design intuition.`,
    mastery: 20,
    topics: [
      {
        name: "Comparison-Based Sorting",
        analogy: "Bubble sort: two workers repeatedly swap adjacent misplaced items. Merge sort: split the warehouse into two halves, sort each, then merge. Quick sort: pick a reference part — all cheaper on left, all pricier on right.",
        concepts: ["Bubble sort O(n²)", "Selection sort O(n²)", "Insertion sort O(n²)", "Merge sort O(n log n)", "Quick sort O(n log n) avg", "Stability concept", "In-place vs extra space"],
        problems: [
          { name: "Sort an Array (implement merge sort)", platform: "LeetCode", url: "https://leetcode.com/problems/sort-an-array/", difficulty: "Medium" },
          { name: "Insertion Sort List", platform: "LeetCode", url: "https://leetcode.com/problems/insertion-sort-list/", difficulty: "Medium" },
          { name: "Sort Colors (3-way partition / Dutch Flag)", platform: "LeetCode", url: "https://leetcode.com/problems/sort-colors/", difficulty: "Medium" },
          { name: "Merge Sorted Array", platform: "LeetCode", url: "https://leetcode.com/problems/merge-sorted-array/", difficulty: "Easy" },
          { name: "Sort List (Merge Sort on LL)", platform: "LeetCode", url: "https://leetcode.com/problems/sort-list/", difficulty: "Medium" },
          { name: "Wiggle Sort II", platform: "LeetCode", url: "https://leetcode.com/problems/wiggle-sort-ii/", difficulty: "Medium" },
          { name: "Kth Largest Element (Quick Select)", platform: "LeetCode", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/", difficulty: "Medium" },
        ]
      },
      {
        name: "Non-Comparison Sorting & Custom Sort",
        analogy: "Counting sort is like counting votes by candidate — you don't compare votes to each other, just tally per bin. Radix sort processes digit by digit, like sorting mail by zip code one digit at a time.",
        concepts: ["Counting sort O(n+k)", "Radix sort", "Bucket sort", "Custom comparators", "Partial sort"],
        problems: [
          { name: "Maximum Gap (Bucket Sort / Radix Sort)", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-gap/", difficulty: "Hard" },
          { name: "Largest Number (Custom Comparator)", platform: "LeetCode", url: "https://leetcode.com/problems/largest-number/", difficulty: "Medium" },
          { name: "Frequency Sort", platform: "LeetCode", url: "https://leetcode.com/problems/sort-array-by-increasing-frequency/", difficulty: "Easy" },
          { name: "H-Index (Counting Sort approach)", platform: "LeetCode", url: "https://leetcode.com/problems/h-index/", difficulty: "Medium" },
          { name: "Top K Frequent Elements (Bucket Sort)", platform: "LeetCode", url: "https://leetcode.com/problems/top-k-frequent-elements/", difficulty: "Medium" },
          { name: "Sort Characters By Frequency", platform: "LeetCode", url: "https://leetcode.com/problems/sort-characters-by-frequency/", difficulty: "Medium" },
          { name: "Relative Sort Array", platform: "LeetCode", url: "https://leetcode.com/problems/relative-sort-array/", difficulty: "Easy" },
        ]
      }
    ],
    checkpoint: "You can implement all major sorting algorithms from scratch. You know which to choose for in-place, stable, or O(n) constraints.",
    milestone: "🏁 Sorting Complete → You understand algorithm design trade-offs at a foundational level"
  },
  {
    id: "bitmanipulation",
    emoji: "⚡",
    title: "Bit Manipulation",
    subtitle: "The Binary Toolkit",
    color: "#a8e0f0",
    accent: "#40b8d8",
    bg: "#081820",
    philosophy: `Every number in a computer is bits. Bit manipulation lets you do in O(1) what would otherwise take O(n) or loops. Think of bits like switches on a control panel — AND is "both switches ON", OR is "at least one ON", XOR is "exactly one ON". Mastering bits unlocks elegant, fast solutions that feel like magic.`,
    mastery: 20,
    topics: [
      {
        name: "Bit Basics & Classic Tricks",
        analogy: "XOR is the 'difference detector' — XOR of identical bits = 0. So if you XOR a number with itself, it vanishes. This is why XOR finds the single unpaired element in an array.",
        concepts: ["AND, OR, XOR, NOT", "Left/right shift", "Check/set/clear/toggle a bit", "Count set bits", "Power of 2 check", "XOR properties", "Two's complement"],
        problems: [
          { name: "Single Number (XOR)", platform: "LeetCode", url: "https://leetcode.com/problems/single-number/", difficulty: "Easy" },
          { name: "Single Number II", platform: "LeetCode", url: "https://leetcode.com/problems/single-number-ii/", difficulty: "Medium" },
          { name: "Single Number III", platform: "LeetCode", url: "https://leetcode.com/problems/single-number-iii/", difficulty: "Medium" },
          { name: "Number of 1 Bits (Hamming Weight)", platform: "LeetCode", url: "https://leetcode.com/problems/number-of-1-bits/", difficulty: "Easy" },
          { name: "Counting Bits", platform: "LeetCode", url: "https://leetcode.com/problems/counting-bits/", difficulty: "Easy" },
          { name: "Reverse Bits", platform: "LeetCode", url: "https://leetcode.com/problems/reverse-bits/", difficulty: "Easy" },
          { name: "Power of Two (bit trick)", platform: "LeetCode", url: "https://leetcode.com/problems/power-of-two/", difficulty: "Easy" },
          { name: "Power of Four", platform: "LeetCode", url: "https://leetcode.com/problems/power-of-four/", difficulty: "Easy" },
          { name: "Missing Number (XOR approach)", platform: "LeetCode", url: "https://leetcode.com/problems/missing-number/", difficulty: "Easy" },
          { name: "Find the Difference", platform: "LeetCode", url: "https://leetcode.com/problems/find-the-difference/", difficulty: "Easy" },
          { name: "Hamming Distance", platform: "LeetCode", url: "https://leetcode.com/problems/hamming-distance/", difficulty: "Easy" },
          { name: "Total Hamming Distance", platform: "LeetCode", url: "https://leetcode.com/problems/total-hamming-distance/", difficulty: "Medium" },
        ]
      },
      {
        name: "Advanced Bit Manipulation",
        analogy: "Using bitmask as a 'state fingerprint' — a 32-bit integer can represent which of 32 items are selected. This replaces arrays for subset enumeration.",
        concepts: ["Bitmask for subsets", "Brian Kernighan's algorithm", "XOR for pairs", "Bit DP preview", "Subset enumeration via bits"],
        problems: [
          { name: "Subsets (bitmask approach)", platform: "LeetCode", url: "https://leetcode.com/problems/subsets/", difficulty: "Medium" },
          { name: "Sum of Two Integers (no + operator)", platform: "LeetCode", url: "https://leetcode.com/problems/sum-of-two-integers/", difficulty: "Medium" },
          { name: "Divide Two Integers (bit shifting)", platform: "LeetCode", url: "https://leetcode.com/problems/divide-two-integers/", difficulty: "Medium" },
          { name: "Maximum XOR of Two Numbers in Array", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/", difficulty: "Medium" },
          { name: "XOR Queries of Subarray", platform: "LeetCode", url: "https://leetcode.com/problems/xor-queries-of-a-subarray/", difficulty: "Medium" },
          { name: "Minimum XOR Sum of Two Arrays", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/", difficulty: "Hard" },
          { name: "Find XOR of Numbers in Range", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/find-xor-of-numbers-from-1-to-n/1", difficulty: "Easy" },
        ]
      }
    ],
    checkpoint: "You can use XOR, shifts, and masks to solve problems that seem to need sets or extra arrays — in O(1) space.",
    milestone: "🏁 Bit Manipulation Complete → Unlocks elegant O(1) space solutions"
  },
  {
    id: "tries",
    emoji: "🌐",
    title: "Tries",
    subtitle: "The Prefix Tree",
    color: "#c4e8a3",
    accent: "#78c440",
    bg: "#0e1a08",
    philosophy: `A Trie (prefix tree) is like a dictionary organized as a branching tree — each branch is a letter, each path from root to leaf spells a word. Instead of hashing an entire word, you walk letter by letter. Tries are the data structure behind autocomplete, spell-checkers, and IP routing. They trade space for blazing-fast prefix lookups.`,
    mastery: 15,
    topics: [
      {
        name: "Trie Implementation & Core Problems",
        analogy: "Like a telephone directory tree — each digit branches into 10 paths. Walking 10 digits navigates a 10-billion-entry directory in exactly 10 steps.",
        concepts: ["TrieNode structure", "Insert/search/startsWith", "Delete from Trie", "Count words with prefix", "Wildcard search in Trie"],
        problems: [
          { name: "Implement Trie (Prefix Tree)", platform: "LeetCode", url: "https://leetcode.com/problems/implement-trie-prefix-tree/", difficulty: "Medium" },
          { name: "Design Add and Search Words Data Structure", platform: "LeetCode", url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/", difficulty: "Medium" },
          { name: "Word Search II (Trie + Backtracking)", platform: "LeetCode", url: "https://leetcode.com/problems/word-search-ii/", difficulty: "Hard" },
          { name: "Replace Words (Trie)", platform: "LeetCode", url: "https://leetcode.com/problems/replace-words/", difficulty: "Medium" },
          { name: "Map Sum Pairs", platform: "LeetCode", url: "https://leetcode.com/problems/map-sum-pairs/", difficulty: "Medium" },
          { name: "Index Pairs of a String", platform: "LeetCode", url: "https://leetcode.com/problems/index-pairs-of-a-string/", difficulty: "Easy" },
          { name: "Longest Word in Dictionary", platform: "LeetCode", url: "https://leetcode.com/problems/longest-word-in-dictionary/", difficulty: "Medium" },
          { name: "Prefix and Suffix Search", platform: "LeetCode", url: "https://leetcode.com/problems/prefix-and-suffix-search/", difficulty: "Hard" },
        ]
      },
      {
        name: "Trie + Bit Manipulation (XOR Trie)",
        analogy: "Store numbers bit-by-bit in a trie, branching on each bit (0 or 1). To maximize XOR, always try to go the opposite bit — like finding your perfect complement.",
        concepts: ["Binary Trie for numbers", "Maximum XOR pair", "Greedy on Trie"],
        problems: [
          { name: "Maximum XOR of Two Numbers in Array (Trie)", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/", difficulty: "Medium" },
          { name: "Maximum XOR With an Element From Array", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/", difficulty: "Hard" },
          { name: "Count Pairs with Given XOR", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/count-pairs-with-given-xor/1", difficulty: "Medium" },
        ]
      }
    ],
    checkpoint: "You can build a Trie from scratch and apply it to prefix search, word matching, and XOR-based problems.",
    milestone: "🏁 Tries Complete → String search problems solved at dictionary speed"
  },
  {
    id: "greedy",
    emoji: "💰",
    title: "Greedy Algorithms",
    subtitle: "The Locally Optimal Machine",
    color: "#e8e8a3",
    accent: "#b8b84a",
    bg: "#1a1a0a",
    philosophy: `Greedy is like a hiker who always takes the steepest uphill path available — locally optimal at every step. The key challenge is proving that local optimality leads to global optimality. Not all problems have this property — learning when greedy works is the real skill.`,
    mastery: 30,
    topics: [
      {
        name: "Classic Greedy Problems",
        analogy: "Greedy job scheduling: always pick the task that finishes earliest — this leaves maximum time for future tasks.",
        concepts: ["Activity selection", "Interval scheduling", "Coin change (greedy conditions)", "Huffman coding intuition"],
        problems: [
          { name: "Jump Game", platform: "LeetCode", url: "https://leetcode.com/problems/jump-game/", difficulty: "Medium" },
          { name: "Jump Game II", platform: "LeetCode", url: "https://leetcode.com/problems/jump-game-ii/", difficulty: "Medium" },
          { name: "Gas Station", platform: "LeetCode", url: "https://leetcode.com/problems/gas-station/", difficulty: "Medium" },
          { name: "Candy", platform: "LeetCode", url: "https://leetcode.com/problems/candy/", difficulty: "Hard" },
          { name: "Non-overlapping Intervals", platform: "LeetCode", url: "https://leetcode.com/problems/non-overlapping-intervals/", difficulty: "Medium" },
          { name: "Minimum Number of Arrows to Burst Balloons", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/", difficulty: "Medium" },
          { name: "Assign Cookies", platform: "LeetCode", url: "https://leetcode.com/problems/assign-cookies/", difficulty: "Easy" },
          { name: "Lemonade Change", platform: "LeetCode", url: "https://leetcode.com/problems/lemonade-change/", difficulty: "Easy" },
          { name: "Partition Labels", platform: "LeetCode", url: "https://leetcode.com/problems/partition-labels/", difficulty: "Medium" },
          { name: "Task Scheduler", platform: "LeetCode", url: "https://leetcode.com/problems/task-scheduler/", difficulty: "Medium" },
          { name: "Reorganize String", platform: "LeetCode", url: "https://leetcode.com/problems/reorganize-string/", difficulty: "Medium" },
          { name: "Minimum Cost to Connect Ropes", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1", difficulty: "Medium" },
          { name: "Fractional Knapsack", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1", difficulty: "Medium" },
          { name: "Job Sequencing Problem", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1", difficulty: "Medium" },
        ]
      }
    ],
    checkpoint: "You know when greedy applies and can prove it. You distinguish greedy-solvable from DP-required problems.",
    milestone: "🏁 Greedy Complete → Optimization problems tackled efficiently"
  },
  {
    id: "dp",
    emoji: "🧩",
    title: "Dynamic Programming",
    subtitle: "The Memory Machine",
    color: "#e8a3a3",
    accent: "#d44a4a",
    bg: "#1e0a0a",
    philosophy: `DP is just smart recursion — instead of solving the same sub-problem 1000 times, you remember (memoize) the answer. Think of it like a smart accountant who writes down every calculation they've done. Start with recursion (trust the process), then add memory, then convert to table. NEVER jump to DP directly.`,
    mastery: 80,
    topics: [
      {
        name: "1D DP — Linear State",
        analogy: "Like climbing stairs — at each step, you can use the answers from previous steps. Your position depends only on a few recent positions.",
        concepts: ["Fibonacci pattern", "Climbing stairs", "House robber", "Min cost path", "State transition"],
        problems: [
          { name: "Climbing Stairs", platform: "LeetCode", url: "https://leetcode.com/problems/climbing-stairs/", difficulty: "Easy" },
          { name: "House Robber", platform: "LeetCode", url: "https://leetcode.com/problems/house-robber/", difficulty: "Medium" },
          { name: "House Robber II (Circular)", platform: "LeetCode", url: "https://leetcode.com/problems/house-robber-ii/", difficulty: "Medium" },
          { name: "Min Cost Climbing Stairs", platform: "LeetCode", url: "https://leetcode.com/problems/min-cost-climbing-stairs/", difficulty: "Easy" },
          { name: "Decode Ways", platform: "LeetCode", url: "https://leetcode.com/problems/decode-ways/", difficulty: "Medium" },
          { name: "Perfect Squares", platform: "LeetCode", url: "https://leetcode.com/problems/perfect-squares/", difficulty: "Medium" },
          { name: "Word Break", platform: "LeetCode", url: "https://leetcode.com/problems/word-break/", difficulty: "Medium" },
          { name: "Integer Break", platform: "LeetCode", url: "https://leetcode.com/problems/integer-break/", difficulty: "Medium" },
          { name: "Jump Game (DP approach)", platform: "LeetCode", url: "https://leetcode.com/problems/jump-game/", difficulty: "Medium" },
          { name: "Jump Game VII", platform: "LeetCode", url: "https://leetcode.com/problems/jump-game-vii/", difficulty: "Medium" },
        ]
      },
      {
        name: "2D DP — Grid & Matrix",
        analogy: "Like navigating a city grid where each intersection has a cost. You build a cost map from source, each cell depends on cells above and to its left.",
        concepts: ["Grid path counting", "Min path sum", "Unique paths", "Obstacles", "State as (row, col)"],
        problems: [
          { name: "Unique Paths", platform: "LeetCode", url: "https://leetcode.com/problems/unique-paths/", difficulty: "Medium" },
          { name: "Unique Paths II (with Obstacles)", platform: "LeetCode", url: "https://leetcode.com/problems/unique-paths-ii/", difficulty: "Medium" },
          { name: "Minimum Path Sum", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-path-sum/", difficulty: "Medium" },
          { name: "Triangle", platform: "LeetCode", url: "https://leetcode.com/problems/triangle/", difficulty: "Medium" },
          { name: "Dungeon Game", platform: "LeetCode", url: "https://leetcode.com/problems/dungeon-game/", difficulty: "Hard" },
          { name: "Cherry Pickup", platform: "LeetCode", url: "https://leetcode.com/problems/cherry-pickup/", difficulty: "Hard" },
          { name: "Out of Boundary Paths", platform: "LeetCode", url: "https://leetcode.com/problems/out-of-boundary-paths/", difficulty: "Medium" },
        ]
      },
      {
        name: "0/1 Knapsack & Variants",
        analogy: "Like packing a hiking bag — each item has a weight and value. You can't cut items in half (0/1 — take it or leave it).",
        concepts: ["Classic 0/1 knapsack", "Subset sum", "Partition equal subset", "Target sum"],
        problems: [
          { name: "0/1 Knapsack", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1", difficulty: "Medium" },
          { name: "Partition Equal Subset Sum", platform: "LeetCode", url: "https://leetcode.com/problems/partition-equal-subset-sum/", difficulty: "Medium" },
          { name: "Target Sum", platform: "LeetCode", url: "https://leetcode.com/problems/target-sum/", difficulty: "Medium" },
          { name: "Last Stone Weight II", platform: "LeetCode", url: "https://leetcode.com/problems/last-stone-weight-ii/", difficulty: "Medium" },
          { name: "Number of Subsets with Given Sum", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/perfect-sum-problem5633/1", difficulty: "Medium" },
          { name: "Ones and Zeroes", platform: "LeetCode", url: "https://leetcode.com/problems/ones-and-zeroes/", difficulty: "Medium" },
          { name: "Profitable Schemes", platform: "LeetCode", url: "https://leetcode.com/problems/profitable-schemes/", difficulty: "Hard" },
        ]
      },
      {
        name: "Unbounded Knapsack",
        analogy: "Like a vending machine restocking — you can use each coin type unlimited times to make exact change.",
        concepts: ["Unbounded items", "Coin change", "Rod cutting", "Minimum coins"],
        problems: [
          { name: "Coin Change (Minimum coins)", platform: "LeetCode", url: "https://leetcode.com/problems/coin-change/", difficulty: "Medium" },
          { name: "Coin Change II (Count ways)", platform: "LeetCode", url: "https://leetcode.com/problems/coin-change-ii/", difficulty: "Medium" },
          { name: "Rod Cutting", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/rod-cutting0840/1", difficulty: "Medium" },
          { name: "Integer Break", platform: "LeetCode", url: "https://leetcode.com/problems/integer-break/", difficulty: "Medium" },
          { name: "Minimum Cost For Tickets", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-cost-for-tickets/", difficulty: "Medium" },
        ]
      },
      {
        name: "Longest Increasing Subsequence (LIS) Family",
        analogy: "LIS is like selecting recruits from a lineup where each new recruit must be taller than the last — maximize the team size.",
        concepts: ["LIS O(n²) DP", "LIS O(n log n) patience sorting", "LCS", "Variants"],
        problems: [
          { name: "Longest Increasing Subsequence", platform: "LeetCode", url: "https://leetcode.com/problems/longest-increasing-subsequence/", difficulty: "Medium" },
          { name: "Longest Common Subsequence", platform: "LeetCode", url: "https://leetcode.com/problems/longest-common-subsequence/", difficulty: "Medium" },
          { name: "Delete Operation for Two Strings", platform: "LeetCode", url: "https://leetcode.com/problems/delete-operation-for-two-strings/", difficulty: "Medium" },
          { name: "Longest Common Substring", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/longest-common-substring1452/1", difficulty: "Medium" },
          { name: "Maximum Length of Repeated Subarray", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-length-of-repeated-subarray/", difficulty: "Medium" },
          { name: "Russian Doll Envelopes", platform: "LeetCode", url: "https://leetcode.com/problems/russian-doll-envelopes/", difficulty: "Hard" },
          { name: "Largest Divisible Subset", platform: "LeetCode", url: "https://leetcode.com/problems/largest-divisible-subset/", difficulty: "Medium" },
          { name: "Number of Longest Increasing Subsequences", platform: "LeetCode", url: "https://leetcode.com/problems/number-of-longest-increasing-subsequence/", difficulty: "Medium" },
          { name: "Minimum Number of Removals to Make Mountain Array", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/", difficulty: "Hard" },
        ]
      },
      {
        name: "String DP",
        analogy: "Like auto-correcting text — edit distance measures how many keystrokes it takes to transform one word into another.",
        concepts: ["Edit distance", "Shortest common supersequence", "Wildcard/regex matching", "Palindromic subsequences"],
        problems: [
          { name: "Edit Distance", platform: "LeetCode", url: "https://leetcode.com/problems/edit-distance/", difficulty: "Medium" },
          { name: "Shortest Common Supersequence", platform: "LeetCode", url: "https://leetcode.com/problems/shortest-common-supersequence/", difficulty: "Hard" },
          { name: "Longest Palindromic Subsequence", platform: "LeetCode", url: "https://leetcode.com/problems/longest-palindromic-subsequence/", difficulty: "Medium" },
          { name: "Minimum Insertions to Make String Palindrome", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/", difficulty: "Hard" },
          { name: "Distinct Subsequences", platform: "LeetCode", url: "https://leetcode.com/problems/distinct-subsequences/", difficulty: "Hard" },
          { name: "Wildcard Matching", platform: "LeetCode", url: "https://leetcode.com/problems/wildcard-matching/", difficulty: "Hard" },
          { name: "Regular Expression Matching", platform: "LeetCode", url: "https://leetcode.com/problems/regular-expression-matching/", difficulty: "Hard" },
        ]
      },
      {
        name: "Interval DP",
        analogy: "Like breaking a chocolate bar — the cost of breaking depends on the order you make breaks. You try all split points.",
        concepts: ["Matrix chain multiplication", "Burst balloons", "Optimal BST", "Palindrome partitioning min cuts"],
        problems: [
          { name: "Burst Balloons", platform: "LeetCode", url: "https://leetcode.com/problems/burst-balloons/", difficulty: "Hard" },
          { name: "Palindrome Partitioning II (Min Cuts)", platform: "LeetCode", url: "https://leetcode.com/problems/palindrome-partitioning-ii/", difficulty: "Hard" },
          { name: "Strange Printer", platform: "LeetCode", url: "https://leetcode.com/problems/strange-printer/", difficulty: "Hard" },
          { name: "Remove Boxes", platform: "LeetCode", url: "https://leetcode.com/problems/remove-boxes/", difficulty: "Hard" },
          { name: "Minimum Cost Tree from Leaf Values", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/", difficulty: "Medium" },
          { name: "Matrix Chain Multiplication", platform: "GFG", url: "https://practice.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1", difficulty: "Hard" },
        ]
      },
      {
        name: "DP on Trees & Graphs",
        analogy: "Like calculating the best team bonus structure — the optimal package for the whole company depends on each subtree (department).",
        concepts: ["DP on tree with rerooting", "Tree diameter via DP", "Independent set on tree", "DP on DAG"],
        problems: [
          { name: "House Robber III (Tree DP)", platform: "LeetCode", url: "https://leetcode.com/problems/house-robber-iii/", difficulty: "Medium" },
          { name: "Binary Tree Maximum Path Sum", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", difficulty: "Hard" },
          { name: "Diameter of Binary Tree (DP view)", platform: "LeetCode", url: "https://leetcode.com/problems/diameter-of-binary-tree/", difficulty: "Easy" },
          { name: "Sum of Distances in Tree", platform: "LeetCode", url: "https://leetcode.com/problems/sum-of-distances-in-tree/", difficulty: "Hard" },
          { name: "Unique Binary Search Trees II", platform: "LeetCode", url: "https://leetcode.com/problems/unique-binary-search-trees-ii/", difficulty: "Medium" },
        ]
      },
      {
        name: "State Machine DP",
        analogy: "Like a factory machine that can be in different states (idle, running, cooling down) — transitions have costs, maximize profit.",
        concepts: ["Stock problems as state machines", "Hold/sell/cooldown states", "K transactions"],
        problems: [
          { name: "Best Time to Buy and Sell Stock II", platform: "LeetCode", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/", difficulty: "Medium" },
          { name: "Best Time to Buy and Sell Stock with Cooldown", platform: "LeetCode", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/", difficulty: "Medium" },
          { name: "Best Time to Buy and Sell Stock with Transaction Fee", platform: "LeetCode", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/", difficulty: "Medium" },
          { name: "Best Time to Buy and Sell Stock III (at most 2)", platform: "LeetCode", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/", difficulty: "Hard" },
          { name: "Best Time to Buy and Sell Stock IV (at most k)", platform: "LeetCode", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/", difficulty: "Hard" },
        ]
      }
    ],
    checkpoint: "You approach every DP problem recursion-first. You know all major DP patterns and can identify which to apply within 2 minutes of reading a problem.",
    milestone: "🏁 DP Complete → You are interview-ready for any top-tier company worldwide"
  }
];

const difficultyConfig = {
  "Easy": { color: "#4ac47a", bg: "rgba(74,196,122,0.12)" },
  "Medium": { color: "#e8a84a", bg: "rgba(232,168,74,0.12)" },
  "Hard": { color: "#e84a4a", bg: "rgba(232,74,74,0.12)" },
  "Concept": { color: "#a3a3e8", bg: "rgba(163,163,232,0.12)" }
};

const platformConfig = {
  "LeetCode": { color: "#f89f1b", short: "LC" },
  "GFG": { color: "#2f8d46", short: "GFG" }
};

export default function DSASheet() {
  const [activeSection, setActiveSection] = useState("foundations");
  const [activeTopic, setActiveTopic] = useState(null);
  const [completed, setCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem("dsa-progress");
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [view, setView] = useState("overview"); // overview | section
  const topRef = useRef(null);

  const currentSection = dsaData.find(s => s.id === activeSection);
  const totalProblems = dsaData.reduce((acc, s) => acc + s.topics.reduce((a, t) => a + t.problems.length, 0), 0);
  const completedCount = Object.values(completed).filter(Boolean).length;
  const progressPct = Math.round((completedCount / totalProblems) * 100);

  const toggleComplete = (key) => {
    setCompleted(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      try { localStorage.setItem("dsa-progress", JSON.stringify(updated)); } catch {}
      return updated;
    });
  };

  const sectionProgress = (section) => {
    const probs = section.topics.flatMap(t => t.problems);
    const done = probs.filter(p => completed[`${section.id}-${p.name}`]).length;
    return { done, total: probs.length, pct: Math.round((done / probs.length) * 100) };
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
      color: "#e0d8c8",
      overflow: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }

        .section-btn {
          transition: all 0.2s ease;
          cursor: pointer;
          border: none;
          background: none;
        }
        .section-btn:hover { transform: translateX(4px); }
        
        .problem-row {
          transition: all 0.15s ease;
          cursor: pointer;
        }
        .problem-row:hover { background: rgba(255,255,255,0.04) !important; }
        
        .nav-btn {
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .nav-btn:hover { opacity: 0.8; transform: scale(1.02); }
        
        .topic-card {
          transition: all 0.2s ease;
        }
        .topic-card:hover { border-color: rgba(255,255,255,0.15) !important; }
        
        .glow-text {
          text-shadow: 0 0 30px currentColor;
        }
        
        .progress-bar-fill {
          transition: width 0.5s ease;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in { animation: fadeIn 0.3s ease forwards; }

        .check-box {
          transition: all 0.2s ease;
          cursor: pointer;
          user-select: none;
        }
        .check-box:hover { transform: scale(1.2); }
      `}</style>

      {/* HEADER */}
      <div style={{
        borderBottom: "1px solid #1a1a2e",
        padding: "20px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(10,10,15,0.95)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(20px)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{
            fontSize: "11px",
            letterSpacing: "0.3em",
            color: "#666",
            textTransform: "uppercase",
            fontWeight: 500
          }}>DSA Mastery Sheet</div>
          <div style={{ color: "#333", fontSize: "16px" }}>|</div>
          <div style={{
            fontSize: "11px",
            color: "#e8a84a",
            letterSpacing: "0.1em"
          }}>First Principles Edition</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "10px", color: "#555", letterSpacing: "0.2em", marginBottom: "4px" }}>OVERALL PROGRESS</div>
            <div style={{ fontSize: "12px", color: "#e8a84a" }}>{completedCount} / {totalProblems} problems</div>
          </div>
          <div style={{
            width: "120px",
            height: "4px",
            background: "#1a1a2e",
            borderRadius: "2px",
            overflow: "hidden"
          }}>
            <div className="progress-bar-fill" style={{
              height: "100%",
              width: `${progressPct}%`,
              background: "linear-gradient(90deg, #e8a84a, #e84a4a)",
              borderRadius: "2px"
            }} />
          </div>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "#e8a84a", minWidth: "40px" }}>{progressPct}%</div>
        </div>
      </div>

      <div style={{ display: "flex", height: "calc(100vh - 65px)" }}>
        
        {/* SIDEBAR */}
        <div style={{
          width: "260px",
          minWidth: "260px",
          borderRight: "1px solid #1a1a2e",
          overflowY: "auto",
          padding: "20px 0",
          background: "#07070d"
        }}>
          <div style={{ padding: "0 20px 16px", fontSize: "9px", letterSpacing: "0.3em", color: "#444", textTransform: "uppercase" }}>
            Topics
          </div>
          {dsaData.map(section => {
            const sp = sectionProgress(section);
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                className="section-btn"
                onClick={() => { setActiveSection(section.id); setActiveTopic(null); setView("section"); }}
                style={{
                  width: "100%",
                  padding: "12px 20px",
                  textAlign: "left",
                  background: isActive ? `rgba(255,255,255,0.04)` : "transparent",
                  borderLeft: isActive ? `3px solid ${section.accent}` : "3px solid transparent",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "14px" }}>{section.emoji}</span>
                    <span style={{
                      fontSize: "12px",
                      fontWeight: isActive ? 600 : 400,
                      color: isActive ? section.color : "#888",
                      fontFamily: "'Space Grotesk', sans-serif"
                    }}>{section.title}</span>
                  </div>
                  <span style={{ fontSize: "10px", color: sp.pct === 100 ? "#4ac47a" : "#555" }}>
                    {sp.done}/{sp.total}
                  </span>
                </div>
                <div style={{
                  width: "100%",
                  height: "2px",
                  background: "#1a1a2e",
                  borderRadius: "1px",
                  overflow: "hidden"
                }}>
                  <div className="progress-bar-fill" style={{
                    height: "100%",
                    width: `${sp.pct}%`,
                    background: section.accent,
                    borderRadius: "1px"
                  }} />
                </div>
              </button>
            );
          })}
          
          {/* STATS */}
          <div style={{ padding: "24px 20px 0", borderTop: "1px solid #111", marginTop: "16px" }}>
            <div style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#444", textTransform: "uppercase", marginBottom: "12px" }}>Stats</div>
            {[
              { label: "Total Problems", value: totalProblems, color: "#e8a84a" },
              { label: "Completed", value: completedCount, color: "#4ac47a" },
              { label: "Topics", value: dsaData.reduce((a, s) => a + s.topics.length, 0), color: "#a3a3e8" },
            ].map(stat => (
              <div key={stat.label} style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontSize: "11px", color: "#555" }}>{stat.label}</span>
                <span style={{ fontSize: "11px", color: stat.color, fontWeight: 600 }}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div style={{ flex: 1, overflowY: "auto", padding: "32px" }} ref={topRef}>
          {view === "overview" || !currentSection ? (
            // OVERVIEW
            <div className="fade-in">
              <div style={{ marginBottom: "48px" }}>
                <div style={{ fontSize: "9px", letterSpacing: "0.4em", color: "#555", textTransform: "uppercase", marginBottom: "12px" }}>
                  Your Path to DSA Mastery
                </div>
                <h1 style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "40px",
                  fontWeight: 700,
                  margin: 0,
                  lineHeight: 1.1,
                  color: "#f0e8d0"
                }}>
                  First Principles<br/>
                  <span style={{ color: "#e8a84a" }}>DSA Sheet</span>
                </h1>
                <p style={{ color: "#666", fontSize: "14px", marginTop: "16px", maxWidth: "600px", lineHeight: 1.7 }}>
                  Built for deep understanding, not memorization. Every topic starts with intuition, 
                  builds through progressive problems, and connects to real-world systems. 
                  Select a topic from the sidebar to begin.
                </p>
              </div>
              
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
                {dsaData.map((section, idx) => {
                  const sp = sectionProgress(section);
                  return (
                    <button
                      key={section.id}
                      className="nav-btn"
                      onClick={() => { setActiveSection(section.id); setView("section"); }}
                      style={{
                        background: `${section.bg}`,
                        border: `1px solid ${section.accent}33`,
                        borderRadius: "12px",
                        padding: "24px",
                        textAlign: "left",
                        cursor: "pointer",
                        position: "relative",
                        overflow: "hidden"
                      }}
                    >
                      <div style={{
                        position: "absolute",
                        top: 0, left: 0, right: 0,
                        height: "3px",
                        background: section.accent,
                        opacity: 0.7
                      }} />
                      <div style={{ fontSize: "28px", marginBottom: "12px" }}>{section.emoji}</div>
                      <div style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "18px",
                        fontWeight: 600,
                        color: section.color,
                        marginBottom: "4px"
                      }}>{section.title}</div>
                      <div style={{ fontSize: "11px", color: "#666", marginBottom: "16px" }}>{section.subtitle}</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                        <span style={{ fontSize: "11px", color: "#555" }}>{sp.total} problems · {section.topics.length} topics</span>
                        <span style={{ fontSize: "11px", color: sp.pct > 0 ? section.accent : "#444" }}>{sp.pct}%</span>
                      </div>
                      <div style={{ height: "2px", background: "#1a1a2e", borderRadius: "1px", overflow: "hidden" }}>
                        <div style={{
                          height: "100%",
                          width: `${sp.pct}%`,
                          background: section.accent,
                          transition: "width 0.5s ease"
                        }} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            // SECTION VIEW
            <div className="fade-in">
              {/* Section Header */}
              <div style={{
                borderBottom: "1px solid #1a1a2e",
                paddingBottom: "32px",
                marginBottom: "32px"
              }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontSize: "36px", marginBottom: "8px" }}>{currentSection.emoji}</div>
                    <h1 style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "36px",
                      fontWeight: 700,
                      margin: "0 0 4px",
                      color: currentSection.color
                    }}>{currentSection.title}</h1>
                    <div style={{ fontSize: "13px", color: "#666", marginBottom: "20px" }}>{currentSection.subtitle}</div>
                    <div style={{
                      maxWidth: "680px",
                      fontSize: "13px",
                      color: "#999",
                      lineHeight: 1.8,
                      padding: "16px 20px",
                      background: `${currentSection.bg}`,
                      borderLeft: `3px solid ${currentSection.accent}`,
                      borderRadius: "0 8px 8px 0"
                    }}>
                      {currentSection.philosophy}
                    </div>
                  </div>
                  <div style={{ textAlign: "right", minWidth: "120px" }}>
                    {(() => { const sp = sectionProgress(currentSection); return (
                      <div>
                        <div style={{ fontSize: "36px", fontWeight: 700, color: currentSection.accent }}>{sp.pct}%</div>
                        <div style={{ fontSize: "11px", color: "#555" }}>{sp.done}/{sp.total} done</div>
                        <div style={{ fontSize: "10px", color: "#444", marginTop: "4px" }}>~{currentSection.mastery}h to master</div>
                      </div>
                    )})()}
                  </div>
                </div>
              </div>

              {/* Topics */}
              {currentSection.topics.map((topic, tIdx) => (
                <div key={tIdx} className="topic-card" style={{
                  marginBottom: "32px",
                  border: "1px solid #1a1a2e",
                  borderRadius: "12px",
                  overflow: "hidden"
                }}>
                  {/* Topic Header */}
                  <button
                    className="section-btn"
                    style={{
                      width: "100%",
                      padding: "20px 24px",
                      background: `${currentSection.bg}cc`,
                      textAlign: "left",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "16px",
                      justifyContent: "space-between"
                    }}
                    onClick={() => setActiveTopic(activeTopic === `${currentSection.id}-${tIdx}` ? null : `${currentSection.id}-${tIdx}`)}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                        <span style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontSize: "16px",
                          fontWeight: 600,
                          color: currentSection.color
                        }}>{topic.name}</span>
                        <span style={{
                          fontSize: "10px",
                          background: `${currentSection.accent}22`,
                          color: currentSection.accent,
                          padding: "2px 8px",
                          borderRadius: "20px",
                          letterSpacing: "0.1em"
                        }}>{topic.problems.length} problems</span>
                      </div>
                      <div style={{
                        fontSize: "12px",
                        color: "#777",
                        fontStyle: "italic",
                        marginBottom: "12px"
                      }}>💡 {topic.analogy}</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {topic.concepts.map((c, ci) => (
                          <span key={ci} style={{
                            fontSize: "10px",
                            background: "#111",
                            color: "#888",
                            padding: "3px 8px",
                            borderRadius: "4px",
                            border: "1px solid #222"
                          }}>{c}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{
                      color: "#555",
                      fontSize: "18px",
                      transform: activeTopic === `${currentSection.id}-${tIdx}` ? "rotate(90deg)" : "none",
                      transition: "transform 0.2s ease",
                      paddingTop: "2px"
                    }}>›</div>
                  </button>

                  {/* Problems Table */}
                  {(activeTopic === `${currentSection.id}-${tIdx}` || true) && (
                    <div>
                      {topic.problems.map((problem, pIdx) => {
                        const key = `${currentSection.id}-${problem.name}`;
                        const isDone = completed[key];
                        const diff = difficultyConfig[problem.difficulty] || difficultyConfig["Easy"];
                        const plat = platformConfig[problem.platform] || platformConfig["LeetCode"];
                        return (
                          <div
                            key={pIdx}
                            className="problem-row"
                            style={{
                              display: "flex",
                              alignItems: "center",
                              padding: "12px 24px",
                              borderTop: "1px solid #111",
                              background: isDone ? "rgba(74,196,122,0.03)" : "transparent",
                              gap: "16px"
                            }}
                          >
                            {/* Checkbox */}
                            <div
                              className="check-box"
                              onClick={() => toggleComplete(key)}
                              style={{
                                width: "18px",
                                height: "18px",
                                border: `1.5px solid ${isDone ? "#4ac47a" : "#333"}`,
                                borderRadius: "4px",
                                background: isDone ? "#4ac47a22" : "transparent",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0
                              }}
                            >
                              {isDone && <span style={{ color: "#4ac47a", fontSize: "12px" }}>✓</span>}
                            </div>

                            {/* Problem number */}
                            <span style={{ fontSize: "10px", color: "#444", minWidth: "24px", textAlign: "right" }}>
                              {pIdx + 1}
                            </span>

                            {/* Problem name */}
                            <a
                              href={problem.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                flex: 1,
                                fontSize: "13px",
                                color: isDone ? "#666" : "#c8c0b0",
                                textDecoration: isDone ? "line-through" : "none",
                                fontFamily: "'Space Grotesk', sans-serif"
                              }}
                              onClick={e => e.stopPropagation()}
                            >
                              {problem.name}
                            </a>

                            {/* Platform */}
                            <span style={{
                              fontSize: "10px",
                              color: plat.color,
                              fontWeight: 600,
                              minWidth: "36px",
                              textAlign: "center",
                              opacity: 0.8
                            }}>{plat.short}</span>

                            {/* Difficulty */}
                            <span style={{
                              fontSize: "10px",
                              color: diff.color,
                              background: diff.bg,
                              padding: "2px 8px",
                              borderRadius: "20px",
                              minWidth: "60px",
                              textAlign: "center",
                              fontWeight: 500
                            }}>{problem.difficulty}</span>

                            {/* Link */}
                            <a
                              href={problem.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={e => e.stopPropagation()}
                              style={{
                                fontSize: "11px",
                                color: "#444",
                                textDecoration: "none",
                                padding: "4px 8px",
                                border: "1px solid #222",
                                borderRadius: "4px",
                                transition: "all 0.2s"
                              }}
                              onMouseEnter={e => { e.target.style.borderColor = currentSection.accent; e.target.style.color = currentSection.accent; }}
                              onMouseLeave={e => { e.target.style.borderColor = "#222"; e.target.style.color = "#444"; }}
                            >
                              Solve →
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}

              {/* Checkpoint & Milestone */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginTop: "24px" }}>
                <div style={{
                  padding: "20px",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid #1a1a2e",
                  borderRadius: "12px",
                }}>
                  <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "#555", textTransform: "uppercase", marginBottom: "12px" }}>
                    ✅ Revision Checkpoint
                  </div>
                  <p style={{ fontSize: "13px", color: "#888", lineHeight: 1.7, margin: 0 }}>
                    {currentSection.checkpoint}
                  </p>
                </div>
                <div style={{
                  padding: "20px",
                  background: `${currentSection.bg}`,
                  border: `1px solid ${currentSection.accent}44`,
                  borderRadius: "12px",
                }}>
                  <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: currentSection.accent, textTransform: "uppercase", marginBottom: "12px" }}>
                    🏆 Milestone
                  </div>
                  <p style={{ fontSize: "13px", color: currentSection.color, lineHeight: 1.7, margin: 0, fontWeight: 500 }}>
                    {currentSection.milestone}
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #1a1a2e" }}>
                {(() => {
                  const idx = dsaData.findIndex(s => s.id === activeSection);
                  const prev = idx > 0 ? dsaData[idx - 1] : null;
                  const next = idx < dsaData.length - 1 ? dsaData[idx + 1] : null;
                  return (
                    <>
                      {prev ? (
                        <button className="nav-btn" onClick={() => { setActiveSection(prev.id); setActiveTopic(null); topRef.current?.scrollTo(0, 0); }} style={{
                          background: "transparent",
                          border: "1px solid #222",
                          borderRadius: "8px",
                          padding: "12px 20px",
                          color: "#888",
                          fontSize: "12px",
                          cursor: "pointer",
                          textAlign: "left"
                        }}>
                          ← {prev.emoji} {prev.title}
                        </button>
                      ) : <div />}
                      {next ? (
                        <button className="nav-btn" onClick={() => { setActiveSection(next.id); setActiveTopic(null); topRef.current?.scrollTo(0, 0); }} style={{
                          background: `${next.bg}`,
                          border: `1px solid ${next.accent}66`,
                          borderRadius: "8px",
                          padding: "12px 20px",
                          color: next.color,
                          fontSize: "12px",
                          cursor: "pointer",
                          textAlign: "right"
                        }}>
                          {next.emoji} {next.title} →
                        </button>
                      ) : <div />}
                    </>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
