import { useState, useEffect, useMemo } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const DSA_DATA = {
  "Arrays": [
    { q: "Maximum and Minimum Element in an Array", companies: "Amazon Cisco Microsoft Google Adobe", difficulty: "Easy", remarks: "" },
    { q: "Reverse the Array", companies: "Infosys", difficulty: "Easy", remarks: "" },
    { q: "Maximum-Subarray", companies: "Microsoft Facebook", difficulty: "Medium", remarks: "Kadane's Algorithm" },
    { q: "Contains Duplicate", companies: "Amazon", difficulty: "Easy", remarks: "" },
    { q: "Chocolate Distribution Problem", companies: "Amazon", difficulty: "Easy", remarks: "" },
    { q: "Search in Rotated Sorted Array", companies: "Microsoft Google Adobe Amazon Flipkart", difficulty: "Medium", remarks: "" },
    { q: "Next Permutation", companies: "Uber Goldman Sachs Adobe", difficulty: "Medium", remarks: "" },
    { q: "Best time to Buy and Sell Stock", companies: "Amazon Flipkart Microsoft Google", difficulty: "Easy", remarks: "" },
    { q: "Repeat and Missing Number Array", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Kth-Largest Element in an Array", companies: "Amazon Microsoft Walmart Adobe", difficulty: "Medium", remarks: "" },
    { q: "Trapping Rain Water", companies: "Samsung", difficulty: "Hard", remarks: "use auxiliary arrays" },
    { q: "Product of Array Except Self", companies: "Microsoft Facebook", difficulty: "Medium", remarks: "" },
    { q: "Maximum Product Subarray", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
    { q: "Find Minimum in Rotated Sorted Array", companies: "Adobe Amazon Microsoft Samsung", difficulty: "Medium", remarks: "" },
    { q: "Find Pair with Sum in Sorted & Rotated Array", companies: "Microsoft Google Apple", difficulty: "Medium", remarks: "" },
    { q: "3Sum", companies: "Adobe Amazon Microsoft Samsung", difficulty: "Medium", remarks: "" },
    { q: "Container With Most Water", companies: "Flipkart", difficulty: "Medium", remarks: "2 pointer approach" },
    { q: "Given Sum Pair", companies: "Infosys Amazon Flipkart", difficulty: "Easy", remarks: "" },
    { q: "Kth - Smallest Element", companies: "Amazon Microsoft Google Adobe", difficulty: "Medium", remarks: "" },
    { q: "Merge Overlapping Intervals", companies: "Google", difficulty: "Medium", remarks: "" },
    { q: "Find Minimum Number of Merge Operations to Make an Array Palindrome", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Given an Array of Numbers Arrange the Numbers to Form the Biggest Number", companies: "Barclays", difficulty: "Medium", remarks: "" },
    { q: "Space Optimization Using Bit Manipulations", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Subarray Sum Divisible K", companies: "Snapdeal Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Print all Possible Combinations of r Elements in a Given Array of Size n", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Mo's Algorithm", companies: "Microsoft", difficulty: "Hard", remarks: "" },
  ],
  "Strings": [
    { q: "Valid Palindrome", companies: "Amazon Cisco Facebook Morgan Stanley", difficulty: "Easy", remarks: "" },
    { q: "Valid Anagram", companies: "Google Adobe Flipkart", difficulty: "Easy", remarks: "" },
    { q: "Valid Parentheses", companies: "Google", difficulty: "Easy", remarks: "use Stacks" },
    { q: "Remove Consecutive Characters", companies: "Samsung Adobe", difficulty: "Easy", remarks: "" },
    { q: "Longest Common Prefix", companies: "Adobe Grofers", difficulty: "Easy", remarks: "" },
    { q: "Print all the Duplicates in the Input String", companies: "Ola Amdocs", difficulty: "Easy", remarks: "" },
    { q: "Longest Substring without Repeating Characters", companies: "Morgan Stanley Amazon", difficulty: "Medium", remarks: "" },
    { q: "Longest Repeating Character Replacement", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Group Anagrams", companies: "Samsung Adobe Amazon", difficulty: "Medium", remarks: "" },
    { q: "Longest Palindromic Substring", companies: "Microsoft Google Samsung", difficulty: "Medium", remarks: "" },
    { q: "Palindromic Substrings", companies: "Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Next Permutation", companies: "Adobe Goldman Sachs Uber", difficulty: "Medium", remarks: "" },
    { q: "Count Palindromic Subsequences", companies: "Myntra", difficulty: "Hard", remarks: "" },
    { q: "Smallest Window Containing all Characters of Another String", companies: "Microsoft Amazon", difficulty: "Hard", remarks: "" },
    { q: "Wildcard String Matching", companies: "Microsoft Amazon Ola", difficulty: "Hard", remarks: "" },
    { q: "Longest Prefix Suffix", companies: "Flipkart Swiggy", difficulty: "Hard", remarks: "" },
    { q: "Rabin-Karp Algorithm for Pattern Searching", companies: "Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Minimum Window Substring", companies: "Amazon Google Microsoft Flipkart", difficulty: "Hard", remarks: "" },
    { q: "Boyer Moore Algorithm for Pattern Searching", companies: "Amdocs", difficulty: "Hard", remarks: "" },
    { q: "KMP Algorithm for Pattern Searching", companies: "Microsoft Amazon", difficulty: "Hard", remarks: "" },
    { q: "Convert Sentence to Mobile Numeric Keypad Sequence", companies: "Adobe", difficulty: "Medium", remarks: "" },
    { q: "Transform One String to Another using Minimum Operations", companies: "Directi", difficulty: "Hard", remarks: "" },
  ],
  "2D Arrays": [
    { q: "Spiral Matrix", companies: "Amazon Microsoft Samsung Adobe", difficulty: "Medium", remarks: "" },
    { q: "Search a 2D Matrix", companies: "Amazon Flipkart Adobe Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Rotate Image", companies: "Amazon Goldman Sachs Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Set Matrix Zeroes", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Pascal's Triangle", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Maximum Size Rectangle Binary Sub-Matrix with All 1s", companies: "Amazon Microsoft Adobe Samsung", difficulty: "Hard", remarks: "" },
    { q: "Number of Islands", companies: "Amazon Goldman Sachs Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Unique Paths", companies: "Amazon Microsoft Flipkart", difficulty: "Medium", remarks: "" },
    { q: "Construct a Linked List from 2D Matrix", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Sort a Matrix in all way possible", companies: "Samsung", difficulty: "Hard", remarks: "" },
  ],
  "Searching & Sorting": [
    { q: "Find a pair with a given difference", companies: "Amazon Google Adobe Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Find four elements that sum to a given value", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Maximum Sum Such That No Two Adjacent", companies: "Amazon Microsoft Samsung", difficulty: "Medium", remarks: "" },
    { q: "Count triplet with sum smaller than a given value", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Merge two sorted arrays", companies: "Amazon Microsoft Adobe Google", difficulty: "Easy", remarks: "" },
    { q: "Make two arrays equal by reversing sub-arrays", companies: "Amazon", difficulty: "Easy", remarks: "" },
    { q: "Aggresive Cows", companies: "Flipkart Amazon", difficulty: "Hard", remarks: "" },
    { q: "Book Allocation Problem", companies: "Amazon Microsoft Google", difficulty: "Hard", remarks: "" },
    { q: "Job Sequencing Problem", companies: "Amazon Samsung", difficulty: "Medium", remarks: "" },
    { q: "Find the Repeating and the Missing", companies: "Amazon Flipkart Google", difficulty: "Medium", remarks: "" },
    { q: "Merge K Sorted Arrays", companies: "Amazon Google Microsoft Adobe", difficulty: "Hard", remarks: "" },
    { q: "Find common elements in three sorted arrays", companies: "Amazon Adobe", difficulty: "Easy", remarks: "" },
    { q: "Find pivot element in a sorted array", companies: "Microsoft Amazon", difficulty: "Easy", remarks: "" },
    { q: "K-th Largest Sum Contiguous Subarray", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Find the smallest missing number", companies: "Microsoft Amazon Adobe", difficulty: "Easy", remarks: "" },
    { q: "Inversion of array", companies: "Amazon Adobe Microsoft Google", difficulty: "Medium", remarks: "" },
    { q: "Binary Search", companies: "Amazon Microsoft Google Adobe", difficulty: "Easy", remarks: "" },
    { q: "Search in a Rotated Array", companies: "Microsoft Google Adobe Amazon Flipkart", difficulty: "Medium", remarks: "" },
    { q: "Minimum Swaps to Make Two Array Identical", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "3-Way QuickSort", companies: "Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Merge Sort Tree for Range Order Statistics", companies: "Google", difficulty: "Hard", remarks: "" },
    { q: "Count of triplets with sum less than given value", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Insert in Sorted and Non-Overlapping Interval Array", companies: "Google", difficulty: "Medium", remarks: "" },
  ],
  "Backtracking": [
    { q: "Rat in a Maze Problem", companies: "Amazon Microsoft Samsung", difficulty: "Medium", remarks: "" },
    { q: "N-Queen Problem", companies: "Amazon Microsoft Google", difficulty: "Hard", remarks: "" },
    { q: "Word Break Problem using Backtracking", companies: "Amazon Microsoft Google", difficulty: "Hard", remarks: "" },
    { q: "Remove Invalid Parentheses", companies: "Facebook Amazon", difficulty: "Hard", remarks: "" },
    { q: "Sudoku Solver", companies: "Microsoft Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "M Coloring Problem", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Print all palindromic partitions", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Subset Sum Problem", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "The Knight's tour problem", companies: "Microsoft Amazon", difficulty: "Hard", remarks: "" },
    { q: "Combinational Sum", companies: "Amazon Google Facebook", difficulty: "Medium", remarks: "" },
    { q: "Find Maximum number possible by doing at-most K swaps", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Print all permutations of a string", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Longest Possible Route in a Matrix with Hurdles", companies: "Google", difficulty: "Hard", remarks: "" },
    { q: "Print all possible paths from top left to bottom right of a mXn matrix", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Partition of a set into K subsets with equal sum", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Longest Palindromic Subsequence", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Generate all binary strings", companies: "Amazon", difficulty: "Easy", remarks: "" },
    { q: "Print all subsets of given size of a set", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Tug of War", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Find shortest safe route in a path with landmines", companies: "Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Find if there is a path of more than k length from a source", companies: "Amazon", difficulty: "Hard", remarks: "" },
  ],
  "Linked List": [
    { q: "Reverse a Linked List", companies: "Amazon Microsoft Adobe Google", difficulty: "Easy", remarks: "" },
    { q: "Linked List Cycle", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Merge Two Sorted Lists", companies: "Amazon Microsoft Google", difficulty: "Easy", remarks: "" },
    { q: "Find the Duplicate Number", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
    { q: "LRU Cache", companies: "Amazon Microsoft Adobe Google", difficulty: "Hard", remarks: "" },
    { q: "Reverse Nodes in k-Group", companies: "Microsoft Amazon", difficulty: "Hard", remarks: "" },
    { q: "Copy List with Random Pointer", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Remove Nth Node From End of List", companies: "Amazon Adobe Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Sort List", companies: "Microsoft Amazon", difficulty: "Medium", remarks: "" },
    { q: "Reorder List", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Palindrome Linked List", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Intersection of Two Linked Lists", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Add Two Numbers", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Add 1 to a number represented as linked list", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Flattening a Linked List", companies: "Amazon Adobe", difficulty: "Hard", remarks: "" },
    { q: "Rotate a Linked List", companies: "Microsoft Amazon", difficulty: "Medium", remarks: "" },
    { q: "Clone a Linked List with next and random pointer", companies: "Amazon Microsoft Adobe", difficulty: "Hard", remarks: "" },
    { q: "Merge K Sorted Linked Lists", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Multiply two numbers represented by linked lists", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Delete nodes which have a greater value on right side", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Segregate even and odd nodes in a linked list", companies: "Microsoft Amazon", difficulty: "Easy", remarks: "" },
    { q: "Nth node from the end of a linked list", companies: "Amazon Adobe Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Linked List Cycle 2", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "XOR Linked List", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Middle of the Linked List", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Delete a Node in a Linked List", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
  ],
  "Stacks & Queues": [
    { q: "Valid Parentheses", companies: "Amazon Google Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Min Stack", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Evaluate Reverse Polish Notation", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Generate Parentheses", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Daily Temperatures", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Largest Rectangle in Histogram", companies: "Amazon Google Microsoft Adobe", difficulty: "Hard", remarks: "" },
    { q: "Implement Queue using Stacks", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Implement Stack using Queues", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Next Greater Element", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Sliding Window Maximum", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Celebrity Problem", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Circular tour", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "First non-repeating character in a stream", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Rotten Oranges", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Stock Span Problem", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Maximum of minimum for every window size", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Maximum Sum Rectangle in a 2D Matrix", companies: "Amazon Microsoft Adobe", difficulty: "Hard", remarks: "" },
    { q: "Next Smaller Element", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Design a stack that supports getMin() in O(1) time", companies: "Amazon Adobe", difficulty: "Medium", remarks: "" },
    { q: "Maximum product subarray", companies: "Amazon D-E-Shaw Microsoft", difficulty: "Medium", remarks: "" },
    { q: "An Interesting Method to Generate Binary Numbers from 1 to n", companies: "Amazon", difficulty: "Easy", remarks: "" },
    { q: "Implement Stack and Queue using Deque", companies: "Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Queue based approach for first non-repeating character in a stream", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Car Fleet", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Implement a stack using single queue", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "LRU Cache", companies: "Amazon Microsoft Adobe Google", difficulty: "Hard", remarks: "" },
    { q: "Maximum product subarray", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
  ],
  "Greedy": [
    { q: "Activity Selection Problem", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
    { q: "Job Sequencing Problem", companies: "Amazon Samsung", difficulty: "Medium", remarks: "" },
    { q: "Huffman Coding", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Fractional Knapsack Problem", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Greedy Algorithm to find Minimum number of Coins", companies: "Amazon Paytm", difficulty: "Easy", remarks: "" },
    { q: "Minimum Platforms", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Minimize the maximum difference between the heights", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Minimum element jumps to reach the end", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Buy and Sell Stock - Loss and Profit", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Candy", companies: "Amazon Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Assign Cookies", companies: "Amazon", difficulty: "Easy", remarks: "" },
    { q: "Shortest Job First", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Maximum profit by buying and selling a share at most twice", companies: "Amazon Flipkart", difficulty: "Hard", remarks: "" },
    { q: "Check if any interval overlaps", companies: "Google", difficulty: "Medium", remarks: "" },
    { q: "Minimum Cost to cut a board into squares", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Find minimum time to finish all jobs with given constraints", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Check if it is possible to survive on Island", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Buy Maximum Stocks if i stocks can be bought on i-th day", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Water Connection Problem", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Maximum trains for which stoppage can be provided", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Find the minimum and maximum amount to buy all N candies", companies: "Amazon Flipkart", difficulty: "Easy", remarks: "" },
    { q: "Minimum number of platforms required for a railway", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
  ],
  "Binary Trees": [
    { q: "Invert Binary Tree", companies: "Amazon Google Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Maximum Depth of Binary Tree", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Diameter of Binary Tree", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Balanced Binary Tree", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Same Tree", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Subtree of Another Tree", companies: "Amazon Microsoft Google", difficulty: "Easy", remarks: "" },
    { q: "Lowest Common Ancestor of a Binary Tree", companies: "Amazon Microsoft Adobe Google", difficulty: "Medium", remarks: "" },
    { q: "Binary Tree Level Order Traversal", companies: "Amazon Microsoft Adobe Google", difficulty: "Medium", remarks: "" },
    { q: "Binary Tree Right Side View", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Validate Binary Search Tree", companies: "Amazon Microsoft Adobe Google", difficulty: "Medium", remarks: "" },
    { q: "Kth Smallest Element in a BST", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Construct Binary Tree from Preorder and Inorder Traversal", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Binary Tree Maximum Path Sum", companies: "Amazon Microsoft Google", difficulty: "Hard", remarks: "" },
    { q: "Serialize and Deserialize Binary Tree", companies: "Amazon Microsoft Google Adobe", difficulty: "Hard", remarks: "" },
    { q: "Inorder Traversal", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Preorder Traversal", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Postorder Traversal", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Zigzag Level Order Traversal", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Vertical Order Traversal", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Top View of Binary Tree", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Bottom View of Binary Tree", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Left View of Binary Tree", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Flatten Binary Tree to Linked List", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Morris Inorder Traversal", companies: "Microsoft Amazon", difficulty: "Hard", remarks: "" },
    { q: "Count Complete Tree Nodes", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Check Completeness of a Binary Tree", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Symmetric Tree", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Sum Root to Leaf Numbers", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Path Sum", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Count Good Nodes in Binary Tree", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Find duplicate subtrees", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Boundary Traversal", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Sum of left leaves", companies: "Amazon", difficulty: "Easy", remarks: "" },
  ],
  "Binary Search Trees": [
    { q: "Search in a Binary Search Tree", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Insert into a Binary Search Tree", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Delete Node in a BST", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Validate Binary Search Tree", companies: "Amazon Microsoft Adobe Google", difficulty: "Medium", remarks: "" },
    { q: "Kth Smallest Element in a BST", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Lowest Common Ancestor of a BST", companies: "Amazon Microsoft Adobe Google", difficulty: "Easy", remarks: "" },
    { q: "Convert Sorted Array to Binary Search Tree", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Two Sum in BST", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Largest BST in Binary Tree", companies: "Amazon Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Predecessor and Successor in BST", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Recover Binary Search Tree", companies: "Amazon Microsoft Adobe", difficulty: "Hard", remarks: "" },
    { q: "Merge Two BST", companies: "Amazon Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Ceil in BST", companies: "Amazon", difficulty: "Easy", remarks: "" },
    { q: "Floor in BST", companies: "Amazon", difficulty: "Easy", remarks: "" },
    { q: "Inorder Successor in BST", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Convert BST to Greater Tree", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "BST from Postorder", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Unique Binary Search Trees", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
    { q: "Count BST nodes in a range", companies: "Amazon", difficulty: "Easy", remarks: "" },
    { q: "Balance a Binary Search Tree", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Flatten BST to sorted list", companies: "Amazon", difficulty: "Medium", remarks: "" },
  ],
  "Heaps & Hashing": [
    { q: "Kth Largest Element in an Array", companies: "Amazon Microsoft Walmart Adobe", difficulty: "Medium", remarks: "" },
    { q: "K Closest Points to Origin", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Task Scheduler", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Find Median from Data Stream", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Top K Frequent Elements", companies: "Amazon Google Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Merge K Sorted Lists", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Group Anagrams", companies: "Samsung Adobe Amazon", difficulty: "Medium", remarks: "" },
    { q: "Two Sum", companies: "Amazon Google Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Longest Consecutive Sequence", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "LRU Cache", companies: "Amazon Microsoft Adobe Google", difficulty: "Hard", remarks: "" },
    { q: "Insert Delete GetRandom O(1)", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Find All Anagrams in a String", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Subarray Sum Equals K", companies: "Amazon Google Facebook", difficulty: "Medium", remarks: "" },
    { q: "Maximum Frequency Stack", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Find K Pairs with Smallest Sums", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Reorganize String", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Minimum Cost to Connect Sticks", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Furthest Building You Can Reach", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Last Stone Weight", companies: "Amazon", difficulty: "Easy", remarks: "" },
    { q: "Contains Duplicate", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Continuous Subarray Sum", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Count Number of Nice Subarrays", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Smallest Range Covering Elements from K Lists", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Course Schedule III", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "IPO", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Seat Reservation Manager", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Design Twitter", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "All O`one Data Structure", companies: "Amazon", difficulty: "Hard", remarks: "" },
  ],
  "Graphs": [
    { q: "Number of Islands", companies: "Amazon Goldman Sachs Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Clone Graph", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Max Area of Island", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Pacific Atlantic Water Flow", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Surrounded Regions", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Rotting Oranges", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Course Schedule", companies: "Amazon Google Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Course Schedule II", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Graph Valid Tree", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
    { q: "Redundant Connection", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Word Ladder", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Network Delay Time", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Cheapest Flights Within K Stops", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Min Cost to Connect All Points", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Alien Dictionary", companies: "Amazon Google Microsoft Facebook", difficulty: "Hard", remarks: "" },
    { q: "Bipartite Graph", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Critical Connections in a Network", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Flood Fill", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Topological Sort", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Dijkstra Algorithm", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Bellman Ford Algorithm", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Floyd Warshall Algorithm", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Prim's Algorithm", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Kruskal's Algorithm", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "BFS", companies: "Amazon Google Microsoft", difficulty: "Easy", remarks: "" },
    { q: "DFS", companies: "Amazon Google Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Detect Cycle in Undirected Graph", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Detect Cycle in Directed Graph", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Strongly Connected Components", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Articulation Points", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Bridges in a Graph", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Disjoint Set Union", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Minimum Height Trees", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Number of Connected Components in an Undirected Graph", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Reconstruct Itinerary", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Swim in Rising Water", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Sequence Reconstruction", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Walls and Gates", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Eulerian Path", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Find the City With the Smallest Number of Neighbors at a Threshold Distance", companies: "Amazon", difficulty: "Medium", remarks: "" },
  ],
  "Tries": [
    { q: "Implement Trie (Prefix Tree)", companies: "Amazon Google Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Design Add and Search Words Data Structure", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Word Search II", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Longest Common Prefix", companies: "Adobe Grofers", difficulty: "Easy", remarks: "" },
    { q: "Count of Distinct Substrings", companies: "Amazon", difficulty: "Hard", remarks: "" },
    { q: "Maximum XOR of Two Numbers in an Array", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
  ],
  "DP": [
    { q: "Climbing Stairs", companies: "Amazon Microsoft Adobe Google", difficulty: "Easy", remarks: "" },
    { q: "Min Cost Climbing Stairs", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "House Robber", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
    { q: "House Robber II", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Longest Palindromic Substring", companies: "Microsoft Google Samsung", difficulty: "Medium", remarks: "" },
    { q: "Decode Ways", companies: "Amazon Microsoft Google Facebook", difficulty: "Medium", remarks: "" },
    { q: "Coin Change", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
    { q: "Maximum Product Subarray", companies: "Amazon D-E-Shaw Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Word Break Problem", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
    { q: "Longest Increasing Subsequence", companies: "Amazon Google Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Unique Paths", companies: "Amazon Microsoft Flipkart", difficulty: "Medium", remarks: "" },
    { q: "Jump Game", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "0/1 Knapsack", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Unbounded Knapsack", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Rod Cutting", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Egg Dropping Problem", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Matrix Chain Multiplication", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Partition Equal Subset Sum", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Target Sum", companies: "Amazon Google Facebook", difficulty: "Medium", remarks: "" },
    { q: "Longest Common Subsequence", companies: "Amazon Microsoft Adobe Google", difficulty: "Medium", remarks: "" },
    { q: "Edit Distance", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Distinct Subsequences", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Best Time to Buy and Sell Stock with Cooldown", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Burst Balloons", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Regular Expression Matching", companies: "Amazon Google Microsoft Facebook", difficulty: "Hard", remarks: "" },
    { q: "Wildcard Matching", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Maximum Rectangle", companies: "Amazon Microsoft Adobe", difficulty: "Hard", remarks: "" },
    { q: "Maximal Square", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Minimum Path Sum", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Triangle", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Palindrome Partitioning II", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Interleaving String", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Jump Game II", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Stone Game", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Frog Jump", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Largest Divisible Subset", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Number of Longest Increasing Subsequence", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Count Square Submatrices with All Ones", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Dungeon Game", companies: "Amazon Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Cherry Pickup", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Race Car", companies: "Google", difficulty: "Hard", remarks: "" },
    { q: "Video Stitching", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Minimum ASCII Delete Sum for Two Strings", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Longest Turbulent Subarray", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Arithmetic Slices II - Subsequence", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Count Different Palindromic Subsequences", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Strange Printer", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Out of Boundary Paths", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Knight Probability in Chessboard", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Minimum Number of Refueling Stops", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Scramble String", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Number of Dice Rolls With Target Sum", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Best Time to Buy and Sell Stock with Transaction Fee", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
    { q: "Palindromic Substrings", companies: "Microsoft", difficulty: "Medium", remarks: "" },
  ],
  "Bit Manipulation": [
    { q: "Single Number", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Number of 1 Bits", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Counting Bits", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Reverse Bits", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "Missing Number", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
    { q: "Sum of Two Integers", companies: "Amazon Microsoft Facebook", difficulty: "Medium", remarks: "" },
    { q: "Reverse Integer", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
    { q: "Power of Two", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
    { q: "XOR Queries of a Subarray", companies: "Amazon", difficulty: "Medium", remarks: "" },
    { q: "Maximum XOR of Two Numbers in an Array", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
  ],
  "Segment Trees": [
    { q: "Range Sum Query - Mutable", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
    { q: "Count of Smaller Numbers After Self", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Range Sum Query 2D - Mutable", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "The Skyline Problem", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
    { q: "Falling Squares", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
    { q: "Number of Longest Increasing Subsequence", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
  ],
};

const TOPICS = Object.keys(DSA_DATA);
const TOTAL = Object.values(DSA_DATA).reduce((s, a) => s + a.length, 0);
const DIFF_COLOR = { Easy: "#16a34a", Medium: "#d97706", Hard: "#dc2626" };
const DIFF_BG = { Easy: "#dcfce7", Medium: "#fef3c7", Hard: "#fee2e2" };
const DIFF_BG_DARK = { Easy: "#14532d", Medium: "#451a03", Hard: "#450a0a" };

const STORAGE_KEY = "apna_dsa_v3";

function load() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; }
}
function save(d) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); } catch {}
}

// Custom Select Component
function CustomSelect({ value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false);
  const selected = options.find(o => o.value === value);

  const diffColors = { Easy: "#16a34a", Medium: "#d97706", Hard: "#dc2626", All: null };

  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "9px 14px", background: "transparent",
          border: `1.5px solid var(--border)`, borderRadius: 10,
          color: "var(--text)", fontSize: 14, cursor: "pointer",
          minWidth: 150, justifyContent: "space-between",
          transition: "border-color 0.15s, box-shadow 0.15s",
          boxShadow: open ? `0 0 0 3px var(--accent-glow)` : "none",
          borderColor: open ? "var(--accent)" : "var(--border)",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
          {selected?.diff && (
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: diffColors[selected.diff], flexShrink: 0 }} />
          )}
          <span style={{ fontWeight: 500 }}>{selected?.label || placeholder}</span>
        </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          style={{ opacity: 0.5, transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 6px)", left: 0, zIndex: 200,
          background: "var(--card-bg)", border: `1.5px solid var(--border)`,
          borderRadius: 10, overflow: "hidden", minWidth: "100%",
          boxShadow: "0 8px 24px rgba(0,0,0,0.15)", animation: "fadeIn 0.1s ease"
        }}>
          {options.map(opt => (
            <div
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false); }}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "10px 14px", cursor: "pointer", fontSize: 14,
                background: value === opt.value ? "var(--accent-subtle)" : "transparent",
                color: value === opt.value ? "var(--accent)" : "var(--text)",
                fontWeight: value === opt.value ? 600 : 400,
                transition: "background 0.1s",
              }}
              onMouseEnter={e => { if (value !== opt.value) e.currentTarget.style.background = "var(--row-hover)"; }}
              onMouseLeave={e => { if (value !== opt.value) e.currentTarget.style.background = "transparent"; }}
            >
              {opt.diff && <span style={{ width: 8, height: 8, borderRadius: "50%", background: diffColors[opt.diff], flexShrink: 0 }} />}
              {value === opt.value && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginLeft: "auto", color: "var(--accent)" }}><polyline points="20 6 9 17 4 12" /></svg>}
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("apna_theme") === "dark"; } catch { return true; }
  });
  const [progress, setProgress] = useState(load);
  const [expanded, setExpanded] = useState({});
  const [search, setSearch] = useState("");
  const [diffFilter, setDiffFilter] = useState("All");
  const [topicFilter, setTopicFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("sheet");
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem("apna_notes_v3") || "{}"); } catch { return {}; }
  });
  const [editingNote, setEditingNote] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [revisionOnly, setRevisionOnly] = useState(false);
  const [revision, setRevision] = useState(() => {
    try { return JSON.parse(localStorage.getItem("apna_revision_v3") || "{}"); } catch { return {}; }
  });

  const t = dark ? themes.dark : themes.light;

  useEffect(() => { save(progress); }, [progress]);
  useEffect(() => { try { localStorage.setItem("apna_notes_v3", JSON.stringify(notes)); } catch {} }, [notes]);
  useEffect(() => { try { localStorage.setItem("apna_revision_v3", JSON.stringify(revision)); } catch {} }, [revision]);
  useEffect(() => { try { localStorage.setItem("apna_theme", dark ? "dark" : "light"); } catch {} }, [dark]);

  const doneCount = Object.values(progress).filter(Boolean).length;
  const pct = Math.round((doneCount / TOTAL) * 100);

  const toggleDone = (k) => setProgress(p => ({ ...p, [k]: !p[k] }));
  const toggleRevision = (k) => setRevision(r => ({ ...r, [k]: !r[k] }));
  const toggleExpand = (topic) => setExpanded(e => ({ ...e, [topic]: !e[topic] }));

  const filteredTopics = useMemo(() => {
    return TOPICS.filter(topic => topicFilter === "All" || topic === topicFilter);
  }, [topicFilter]);

  const getVisibleQs = (topic) => {
    return DSA_DATA[topic].map((q, i) => ({ ...q, i, key: `${topic}__${i}` })).filter(q => {
      const matchSearch = !search.trim() || q.q.toLowerCase().includes(search.toLowerCase());
      const matchDiff = diffFilter === "All" || q.difficulty === diffFilter;
      const matchRevision = !revisionOnly || revision[q.key];
      return matchSearch && matchDiff && matchRevision;
    });
  };

  const topicStats = TOPICS.map(tp => {
    const qs = DSA_DATA[tp];
    const done = qs.filter((_, i) => progress[`${tp}__${i}`]).length;
    const easy = qs.filter(q => q.difficulty === "Easy").length;
    const medium = qs.filter(q => q.difficulty === "Medium").length;
    const hard = qs.filter(q => q.difficulty === "Hard").length;
    return { topic: tp, total: qs.length, done, easy, medium, hard };
  });

  const totalEasy = TOPICS.reduce((s, tp) => s + DSA_DATA[tp].filter(q => q.difficulty === "Easy").length, 0);
  const totalMedium = TOPICS.reduce((s, tp) => s + DSA_DATA[tp].filter(q => q.difficulty === "Medium").length, 0);
  const totalHard = TOPICS.reduce((s, tp) => s + DSA_DATA[tp].filter(q => q.difficulty === "Hard").length, 0);
  const doneEasy = TOPICS.reduce((s, tp) => s + DSA_DATA[tp].filter((q, i) => q.difficulty === "Easy" && progress[`${tp}__${i}`]).length, 0);
  const doneMedium = TOPICS.reduce((s, tp) => s + DSA_DATA[tp].filter((q, i) => q.difficulty === "Medium" && progress[`${tp}__${i}`]).length, 0);
  const doneHard = TOPICS.reduce((s, tp) => s + DSA_DATA[tp].filter((q, i) => q.difficulty === "Hard" && progress[`${tp}__${i}`]).length, 0);
  const totalRevision = Object.values(revision).filter(Boolean).length;

  const topicOptions = [{ value: "All", label: "All Topics" }, ...TOPICS.map(tp => ({ value: tp, label: tp }))];
  const diffOptions = [
    { value: "All", label: "All Difficulties" },
    { value: "Easy", label: "Easy", diff: "Easy" },
    { value: "Medium", label: "Medium", diff: "Medium" },
    { value: "Hard", label: "Hard", diff: "Hard" },
  ];

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      background: t.bg, minHeight: "100vh", color: t.text,
      transition: "background 0.2s, color 0.2s",
      "--accent": t.accent, "--accent-glow": t.accentGlow, "--accent-subtle": t.accentSubtle,
      "--border": t.border, "--card-bg": t.cardBg, "--text": t.text,
      "--row-hover": t.rowHover,
    }} className="max-w-full overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeIn { from { opacity:0; transform: translateY(-4px); } to { opacity:1; transform: translateY(0); } }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-thumb { background: ${t.scrollbar}; border-radius: 4px; }
        input, select, textarea { font-family: inherit; }
        .row-hover:hover { background: ${t.rowHover} !important; transition: background 0.1s; }
        .btn { cursor: pointer; border: none; transition: opacity 0.15s, transform 0.1s; }
        .btn:hover { opacity: 0.85; transform: translateY(-1px); }
        .btn:active { transform: translateY(0); }
        input:focus, textarea:focus { outline: 2px solid ${t.accent}; outline-offset: 1px; }
        .tab-btn { transition: color 0.15s, border-color 0.15s; }
        .tab-btn:hover { color: ${t.accent} !important; }
      `}</style>

      {/* ── HEADER ── */}
      <div style={{
        background: t.headerBg,
        borderBottom: `1px solid ${t.border}`,
        padding: "0 24px",
        position: "sticky", top: 0, zIndex: 50,
        backdropFilter: "blur(12px)",
        boxShadow: dark ? "0 1px 0 rgba(255,255,255,0.04), 0 4px 20px rgba(0,0,0,0.3)" : "0 1px 0 rgba(0,0,0,0.06), 0 4px 20px rgba(0,0,0,0.06)",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          {!isMobile && <div style={{ display: "flex", alignItems: "center", gap: 16, height: 64, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
              <div style={{
                width: 40, height: 40,
                background: `linear-gradient(135deg, ${t.accent}, ${t.accentAlt})`,
                borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontWeight: 800, fontSize: 18, flexShrink: 0,
                boxShadow: `0 4px 12px ${t.accentGlow}`,
              }}>A</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 17, lineHeight: 1.2, letterSpacing: "-0.3px" }}>Apna College DSA Sheet</div>
                <div style={{ fontSize: 12, color: t.muted, marginTop: 1 }}>by Shradha Didi &amp; Aman Bhaiya · {TOTAL} questions</div>
              </div>
            </div>

            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              background: t.progressPillBg, border: `1px solid ${t.border}`,
              borderRadius: 50, padding: "7px 16px",
            }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: t.accent, lineHeight: 1 }}>{doneCount}/{TOTAL}</span>
                <span style={{ fontSize: 11, color: t.muted, lineHeight: 1, marginTop: 1 }}>completed</span>
              </div>
              <div style={{ width: 90, height: 7, background: t.progressBg, borderRadius: 10, overflow: "hidden" }}>
                <div style={{
                  width: `${pct}%`, height: "100%",
                  background: `linear-gradient(90deg, ${t.accent}, ${t.accentAlt})`,
                  borderRadius: 10, transition: "width 0.4s ease",
                }} />
              </div>
              <span style={{
                fontSize: 13, fontWeight: 700, color: t.accent,
                minWidth: 36, textAlign: "right",
              }}>{pct}%</span>
            </div>

            <button
              className="btn"
              onClick={() => setDark(d => !d)}
              style={{
                background: t.btnBg, border: `1.5px solid ${t.border}`,
                borderRadius: 10, padding: "8px 14px", color: t.text, fontSize: 14,
                display: "flex", alignItems: "center", gap: 6, fontWeight: 500,
              }}
            >
              {dark
                ? <><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg> Light</>
                : <><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg> Dark</>
              }
            </button>
          </div>}

          <div style={{ display: "flex", gap: 0, marginTop: 0 }}>
            {[["sheet", "📋", "Sheet"], ["stats", "📊", "Stats"], ["revision", "🔖", `Revision${totalRevision > 0 ? ` (${totalRevision})` : ""}`]].map(([id, icon, label]) => (
              <button
                key={id}
                className="btn tab-btn"
                onClick={() => setActiveTab(id)}
                style={{
                  padding: "12px 20px", fontSize: 14, fontWeight: activeTab === id ? 600 : 400,
                  background: "transparent", color: activeTab === id ? t.accent : t.muted,
                  borderBottom: activeTab === id ? `2.5px solid ${t.accent}` : "2.5px solid transparent",
                  borderTop: "none", borderLeft: "none", borderRight: "none",
                  display: "flex", alignItems: "center", gap: 7,
                }}
              >
                <span>{icon}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 20px 80px" }}>

        {/* ── SHEET TAB ── */}
        {activeTab === "sheet" && (<>
          {/* Controls */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 18, alignItems: "center" }}>
            {/* Search */}
            <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", opacity: 0.4, pointerEvents: "none" }}>
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search questions..."
                style={{
                  width: "100%", padding: "9px 12px 9px 36px",
                  background: t.inputBg, border: `1.5px solid ${t.border}`,
                  borderRadius: 10, color: t.text, fontSize: 14,
                }}
              />
            </div>

            {/* Topic dropdown */}
            <CustomSelect value={topicFilter} onChange={setTopicFilter} options={topicOptions} placeholder="All Topics" />

            {/* Difficulty dropdown */}
            <CustomSelect value={diffFilter} onChange={setDiffFilter} options={diffOptions} placeholder="All Difficulties" />

            {/* Revision only */}
            <label style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 14, cursor: "pointer", color: t.muted, userSelect: "none" }}>
              <div
                onClick={() => setRevisionOnly(v => !v)}
                style={{
                  width: 18, height: 18, borderRadius: 5,
                  border: revisionOnly ? "none" : `2px solid ${t.border2}`,
                  background: revisionOnly ? t.accent : "transparent",
                  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}
              >
                {revisionOnly && <span style={{ color: "#fff", fontSize: 11, fontWeight: 800 }}>✓</span>}
              </div>
              Revision only
            </label>

            {/* Expand / Collapse All — now icons */}
            <button className="btn" onClick={() => setExpanded(Object.fromEntries(TOPICS.map(tp => [tp, true])))}
              title="Expand All"
              style={{
                padding: "9px 12px", background: t.btnBg, border: `1.5px solid ${t.border}`,
                borderRadius: 10, color: t.text, fontSize: 14, display: "flex", alignItems: "center", gap: 6,
              }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="7 13 12 18 17 13"/><polyline points="7 6 12 11 17 6"/>
              </svg>
              <span style={{ fontSize: 13, fontWeight: 500 }}>Expand</span>
            </button>
            <button className="btn" onClick={() => setExpanded({})}
              title="Collapse All"
              style={{
                padding: "9px 12px", background: t.btnBg, border: `1.5px solid ${t.border}`,
                borderRadius: 10, color: t.text, fontSize: 14, display: "flex", alignItems: "center", gap: 6,
              }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="17 11 12 6 7 11"/><polyline points="17 18 12 13 7 18"/>
              </svg>
              <span style={{ fontSize: 13, fontWeight: 500 }}>Collapse</span>
            </button>
          </div>

          {/* Topic sections */}
          {filteredTopics.map(topic => {
            const visibleQs = getVisibleQs(topic);
            if (visibleQs.length === 0) return null;
            const allQs = DSA_DATA[topic];
            const topicDone = allQs.filter((_, i) => progress[`${topic}__${i}`]).length;
            const isOpen = expanded[topic];

            return (
              <div key={topic} style={{ marginBottom: 10, border: `1.5px solid ${t.border}`, borderRadius: 12, overflow: "hidden" }}>
                {/* Topic header */}
                <div
                  className="row-hover"
                  onClick={() => toggleExpand(topic)}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "13px 18px", cursor: "pointer", background: t.sectionBg,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>{topic}</span>
                    <span style={{
                      fontSize: 12, color: t.muted,
                      background: t.btnBg, padding: "2px 8px", borderRadius: 20,
                      border: `1px solid ${t.border}`,
                    }}>{allQs.length} Qs</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: topicDone === allQs.length ? "#16a34a" : t.accent }}>
                      {topicDone}/{allQs.length}
                    </span>
                    <div style={{ width: 80, height: 6, background: t.progressBg, borderRadius: 3, overflow: "hidden" }}>
                      <div style={{
                        width: `${(topicDone / allQs.length) * 100}%`, height: "100%",
                        background: `linear-gradient(90deg, ${t.accent}, ${t.accentAlt})`,
                        borderRadius: 3, transition: "width 0.3s",
                      }} />
                    </div>
                    {/* Expand/collapse icon */}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                      style={{
                        color: t.muted, transform: isOpen ? "rotate(180deg)" : "none",
                        transition: "transform 0.25s ease", flexShrink: 0,
                      }}>
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>

                {/* Questions */}
                {isOpen && (
                  <div>
                    {/* Table head */}
                    <div style={{
                      display: "grid", gridTemplateColumns: "34px 1fr 100px 90px 48px 48px",
                      padding: "8px 18px", background: t.tableHeadBg,
                      borderTop: `1px solid ${t.border}`, fontSize: 12, fontWeight: 700,
                      color: t.muted, gap: 8, textTransform: "uppercase", letterSpacing: 0.6,
                    }}>
                      <span></span>
                      <span>Problem</span>
                      <span>Difficulty</span>
                      <span>Companies</span>
                      <span>Note</span>
                      <span>Rev.</span>
                    </div>
                    {visibleQs.map(({ q, difficulty, companies, remarks, i, key }) => {
                      const done = !!progress[key];
                      const hasNote = !!notes[key];
                      const inRevision = !!revision[key];
                      return (
                        <div
                          key={key}
                          className="row-hover"
                          style={{
                            display: "grid", gridTemplateColumns: "34px 1fr 100px 90px 48px 48px",
                            padding: "11px 18px", borderTop: `1px solid ${t.border}`,
                            background: done ? t.doneBg : "transparent",
                            alignItems: "center", gap: 8,
                          }}
                        >
                          {/* Checkbox */}
                          <div
                            onClick={() => toggleDone(key)}
                            style={{
                              width: 20, height: 20, borderRadius: 5,
                              border: done ? "none" : `2px solid ${t.border2}`,
                              background: done ? t.accent : "transparent",
                              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                              flexShrink: 0, transition: "background 0.15s",
                            }}
                          >
                            {done && <span style={{ color: "#fff", fontSize: 11, fontWeight: 800, lineHeight: 1 }}>✓</span>}
                          </div>

                          {/* Question */}
                          <div>
                            <span style={{ fontSize: 14, color: done ? t.muted : t.text, textDecoration: done ? "line-through" : "none" }}>{q}</span>
                            {remarks && <span style={{ fontSize: 12, color: t.muted, marginLeft: 8, fontStyle: "italic" }}>· {remarks}</span>}
                            {hasNote && (
                              <div style={{ fontSize: 12, color: t.accent, marginTop: 3 }}>📝 {notes[key]}</div>
                            )}
                          </div>

                          {/* Difficulty badge */}
                          <div>
                            <span style={{
                              fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
                              color: DIFF_COLOR[difficulty],
                              background: dark ? DIFF_BG_DARK[difficulty] : DIFF_BG[difficulty],
                              letterSpacing: 0.2,
                            }}>{difficulty}</span>
                          </div>

                          {/* Companies */}
                          <div style={{ fontSize: 12, color: t.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={companies}>
                            {companies.split(" ").slice(0, 2).join(", ")}
                          </div>

                          {/* Note button */}
                          <button
                            className="btn"
                            onClick={() => { setEditingNote(key); setNoteText(notes[key] || ""); }}
                            style={{
                              background: hasNote ? t.accent + "22" : t.btnBg,
                              border: `1.5px solid ${hasNote ? t.accent + "55" : t.border}`,
                              borderRadius: 7, padding: "4px 7px", fontSize: 14,
                              color: hasNote ? t.accent : t.muted,
                            }}
                          >📝</button>

                          {/* Revision flag */}
                          <button
                            className="btn"
                            onClick={() => toggleRevision(key)}
                            style={{
                              background: inRevision ? "#f59e0b22" : t.btnBg,
                              border: `1.5px solid ${inRevision ? "#f59e0b55" : t.border}`,
                              borderRadius: 7, padding: "4px 7px", fontSize: 14,
                              color: inRevision ? "#f59e0b" : t.muted,
                            }}
                          >🔖</button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </>)}

        {/* ── STATS TAB ── */}
        {activeTab === "stats" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 14, marginBottom: 22 }}>
              {[
                { label: "Total Done", value: `${doneCount}/${TOTAL}`, sub: `${pct}%`, color: t.accent },
                { label: "Easy", value: `${doneEasy}/${totalEasy}`, sub: `${Math.round(doneEasy / totalEasy * 100)}%`, color: "#16a34a" },
                { label: "Medium", value: `${doneMedium}/${totalMedium}`, sub: `${Math.round(doneMedium / totalMedium * 100)}%`, color: "#d97706" },
                { label: "Hard", value: `${doneHard}/${totalHard}`, sub: `${Math.round(doneHard / totalHard * 100)}%`, color: "#dc2626" },
                { label: "For Revision", value: totalRevision, sub: "marked", color: "#f59e0b" },
              ].map(c => (
                <div key={c.label} style={{ background: t.cardBg, border: `1.5px solid ${t.border}`, borderRadius: 12, padding: "16px 18px" }}>
                  <div style={{ fontSize: 12, color: t.muted, marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.6 }}>{c.label}</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: c.color, letterSpacing: "-0.5px" }}>{c.value}</div>
                  <div style={{ fontSize: 13, color: t.muted, marginTop: 2 }}>{c.sub}</div>
                </div>
              ))}
            </div>

            <div style={{ border: `1.5px solid ${t.border}`, borderRadius: 12, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 60px 60px 60px 60px 90px", padding: "10px 18px", background: t.tableHeadBg, fontSize: 12, fontWeight: 700, color: t.muted, textTransform: "uppercase", letterSpacing: 0.6, gap: 8 }}>
                <span>Topic</span>
                <span>Total</span>
                <span>Easy</span>
                <span>Med</span>
                <span>Hard</span>
                <span>Done</span>
              </div>
              {topicStats.map(({ topic, total, done, easy, medium, hard }) => (
                <div key={topic} style={{ display: "grid", gridTemplateColumns: "1fr 60px 60px 60px 60px 90px", padding: "12px 18px", borderTop: `1px solid ${t.border}`, gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{topic}</span>
                  <span style={{ fontSize: 14, color: t.muted }}>{total}</span>
                  <span style={{ fontSize: 13, color: "#16a34a", fontWeight: 600 }}>{easy}</span>
                  <span style={{ fontSize: 13, color: "#d97706", fontWeight: 600 }}>{medium}</span>
                  <span style={{ fontSize: 13, color: "#dc2626", fontWeight: 600 }}>{hard}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <div style={{ flex: 1, height: 6, background: t.progressBg, borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ width: `${(done / total) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${t.accent}, ${t.accentAlt})`, borderRadius: 3 }} />
                    </div>
                    <span style={{ fontSize: 12, color: t.muted, minWidth: 32 }}>{done}/{total}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── REVISION TAB ── */}
        {activeTab === "revision" && (
          <div>
            {totalRevision === 0 ? (
              <div style={{ textAlign: "center", padding: "70px 20px", color: t.muted }}>
                <div style={{ fontSize: 48, marginBottom: 14 }}>🔖</div>
                <div style={{ fontSize: 17 }}>No questions marked for revision yet.</div>
                <div style={{ fontSize: 14, marginTop: 8 }}>Click the 🔖 button next to any question in the Sheet tab.</div>
              </div>
            ) : (
              <div style={{ border: `1.5px solid ${t.border}`, borderRadius: 12, overflow: "hidden" }}>
                <div style={{ padding: "12px 18px", background: t.tableHeadBg, fontSize: 12, fontWeight: 700, color: t.muted, textTransform: "uppercase", letterSpacing: 0.6 }}>
                  {totalRevision} questions marked for revision
                </div>
                {TOPICS.flatMap(topic =>
                  DSA_DATA[topic].map((q, i) => {
                    const key = `${topic}__${i}`;
                    if (!revision[key]) return null;
                    const done = !!progress[key];
                    return (
                      <div key={key} className="row-hover" style={{ display: "grid", gridTemplateColumns: "34px 1fr 110px 100px 48px", padding: "11px 18px", borderTop: `1px solid ${t.border}`, alignItems: "center", gap: 8, background: done ? t.doneBg : "transparent" }}>
                        <div
                          onClick={() => toggleDone(key)}
                          style={{ width: 20, height: 20, borderRadius: 5, border: done ? "none" : `2px solid ${t.border2}`, background: done ? t.accent : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
                        >
                          {done && <span style={{ color: "#fff", fontSize: 11, fontWeight: 800 }}>✓</span>}
                        </div>
                        <div>
                          <div style={{ fontSize: 14, color: done ? t.muted : t.text, textDecoration: done ? "line-through" : "none" }}>{q.q}</div>
                          <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>{topic}</div>
                          {notes[key] && <div style={{ fontSize: 12, color: t.accent, marginTop: 2 }}>📝 {notes[key]}</div>}
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 20, color: DIFF_COLOR[q.difficulty], background: dark ? DIFF_BG_DARK[q.difficulty] : DIFF_BG[q.difficulty] }}>{q.difficulty}</span>
                        <span style={{ fontSize: 12, color: t.muted }}>{q.companies.split(" ").slice(0, 2).join(", ")}</span>
                        <button className="btn" onClick={() => toggleRevision(key)}
                          style={{ background: "#f59e0b22", border: `1.5px solid #f59e0b44`, borderRadius: 7, padding: "4px 7px", fontSize: 14, color: "#f59e0b" }}>🔖</button>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── NOTE MODAL ── */}
      {editingNote && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 20, backdropFilter: "blur(4px)" }}>
          <div style={{ background: t.cardBg, border: `1.5px solid ${t.border}`, borderRadius: 14, padding: 24, width: "100%", maxWidth: 440, boxShadow: "0 20px 60px rgba(0,0,0,0.3)", animation: "fadeIn 0.15s ease" }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 14 }}>Add / Edit Note</div>
            <textarea
              value={noteText}
              onChange={e => setNoteText(e.target.value)}
              placeholder="Your note, hint, or approach..."
              rows={4}
              style={{ width: "100%", padding: "10px 14px", background: t.inputBg, border: `1.5px solid ${t.border}`, borderRadius: 9, color: t.text, fontSize: 14, resize: "vertical" }}
              autoFocus
            />
            <div style={{ display: "flex", gap: 10, marginTop: 14, justifyContent: "flex-end" }}>
              <button className="btn" onClick={() => setEditingNote(null)}
                style={{ padding: "9px 18px", background: t.btnBg, border: `1.5px solid ${t.border}`, borderRadius: 9, color: t.text, fontSize: 14 }}>Cancel</button>
              <button className="btn" onClick={() => { setNotes(n => ({ ...n, [editingNote]: noteText })); setEditingNote(null); }}
                style={{ padding: "9px 18px", background: t.accent, border: "none", borderRadius: 9, color: "#fff", fontSize: 14, fontWeight: 700 }}>Save Note</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── THEMES ──────────────────────────────────────────────────────────────────
const themes = {
  dark: {
    bg: "#0f1117",
    headerBg: "rgba(17,24,39,0.92)",
    sectionBg: "#1a2030",
    tableHeadBg: "#131720",
    cardBg: "#1a2030",
    inputBg: "#0f1117",
    btnBg: "#242c3d",
    border: "#2d3748",
    border2: "#4a5568",
    text: "#e8ecf3",
    muted: "#8892a4",
    accent: "#4f8ef7",
    accentAlt: "#818cf8",
    accentGlow: "rgba(79,142,247,0.35)",
    accentSubtle: "rgba(79,142,247,0.1)",
    progressBg: "#2d3748",
    progressPillBg: "rgba(79,142,247,0.08)",
    rowHover: "rgba(255,255,255,0.04)",
    doneBg: "rgba(22,163,74,0.08)",
    scrollbar: "#374151",
  },
  light: {
    bg: "#f4f6fb",
    headerBg: "rgba(255,255,255,0.95)",
    sectionBg: "#ffffff",
    tableHeadBg: "#f8f9fc",
    cardBg: "#ffffff",
    inputBg: "#ffffff",
    btnBg: "#f1f3f8",
    border: "#e2e8f0",
    border2: "#cbd5e1",
    text: "#0f172a",
    muted: "#64748b",
    accent: "#2563eb",
    accentAlt: "#6366f1",
    accentGlow: "rgba(37,99,235,0.25)",
    accentSubtle: "rgba(37,99,235,0.08)",
    progressBg: "#e2e8f0",
    progressPillBg: "rgba(37,99,235,0.05)",
    rowHover: "rgba(0,0,0,0.025)",
    doneBg: "#f0fdf4",
    scrollbar: "#cbd5e1",
  },
};

// import { useState, useEffect, useMemo } from "react";

// // ─── DATA ────────────────────────────────────────────────────────────────────
// const DSA_DATA = {
//   "Arrays": [
//     { q: "Maximum and Minimum Element in an Array", companies: "Amazon Cisco Microsoft Google Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Reverse the Array", companies: "Infosys", difficulty: "Easy", remarks: "" },
//     { q: "Maximum-Subarray", companies: "Microsoft Facebook", difficulty: "Medium", remarks: "Kadane's Algorithm" },
//     { q: "Contains Duplicate", companies: "Amazon", difficulty: "Easy", remarks: "" },
//     { q: "Chocolate Distribution Problem", companies: "Amazon", difficulty: "Easy", remarks: "" },
//     { q: "Search in Rotated Sorted Array", companies: "Microsoft Google Adobe Amazon Flipkart", difficulty: "Medium", remarks: "" },
//     { q: "Next Permutation", companies: "Uber Goldman Sachs Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Best time to Buy and Sell Stock", companies: "Amazon Flipkart Microsoft Google", difficulty: "Easy", remarks: "" },
//     { q: "Repeat and Missing Number Array", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Kth-Largest Element in an Array", companies: "Amazon Microsoft Walmart Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Trapping Rain Water", companies: "Samsung", difficulty: "Hard", remarks: "use auxiliary arrays" },
//     { q: "Product of Array Except Self", companies: "Microsoft Facebook", difficulty: "Medium", remarks: "" },
//     { q: "Maximum Product Subarray", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
//     { q: "Find Minimum in Rotated Sorted Array", companies: "Adobe Amazon Microsoft Samsung", difficulty: "Medium", remarks: "" },
//     { q: "Find Pair with Sum in Sorted & Rotated Array", companies: "Microsoft Google Apple", difficulty: "Medium", remarks: "" },
//     { q: "3Sum", companies: "Adobe Amazon Microsoft Samsung", difficulty: "Medium", remarks: "" },
//     { q: "Container With Most Water", companies: "Flipkart", difficulty: "Medium", remarks: "2 pointer approach" },
//     { q: "Given Sum Pair", companies: "Infosys Amazon Flipkart", difficulty: "Easy", remarks: "" },
//     { q: "Kth - Smallest Element", companies: "Amazon Microsoft Google Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Merge Overlapping Intervals", companies: "Google", difficulty: "Medium", remarks: "" },
//     { q: "Find Minimum Number of Merge Operations to Make an Array Palindrome", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Given an Array of Numbers Arrange the Numbers to Form the Biggest Number", companies: "Barclays", difficulty: "Medium", remarks: "" },
//     { q: "Space Optimization Using Bit Manipulations", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Subarray Sum Divisible K", companies: "Snapdeal Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Print all Possible Combinations of r Elements in a Given Array of Size n", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Mo's Algorithm", companies: "Microsoft", difficulty: "Hard", remarks: "" },
//   ],
//   "Strings": [
//     { q: "Valid Palindrome", companies: "Amazon Cisco Facebook Morgan Stanley", difficulty: "Easy", remarks: "" },
//     { q: "Valid Anagram", companies: "Google Adobe Flipkart", difficulty: "Easy", remarks: "" },
//     { q: "Valid Parentheses", companies: "Google", difficulty: "Easy", remarks: "use Stacks" },
//     { q: "Remove Consecutive Characters", companies: "Samsung Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Longest Common Prefix", companies: "Adobe Grofers", difficulty: "Easy", remarks: "" },
//     { q: "Print all the Duplicates in the Input String", companies: "Ola Amdocs", difficulty: "Easy", remarks: "" },
//     { q: "Longest Substring without Repeating Characters", companies: "Morgan Stanley Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Longest Repeating Character Replacement", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Group Anagrams", companies: "Samsung Adobe Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Longest Palindromic Substring", companies: "Microsoft Google Samsung", difficulty: "Medium", remarks: "" },
//     { q: "Palindromic Substrings", companies: "Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Next Permutation", companies: "Adobe Goldman Sachs Uber", difficulty: "Medium", remarks: "" },
//     { q: "Count Palindromic Subsequences", companies: "Myntra", difficulty: "Hard", remarks: "" },
//     { q: "Smallest Window Containing all Characters of Another String", companies: "Microsoft Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Wildcard String Matching", companies: "Microsoft Amazon Ola", difficulty: "Hard", remarks: "" },
//     { q: "Longest Prefix Suffix", companies: "Flipkart Swiggy", difficulty: "Hard", remarks: "" },
//     { q: "Rabin-Karp Algorithm for Pattern Searching", companies: "Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Minimum Window Substring", companies: "Amazon Google Microsoft Flipkart", difficulty: "Hard", remarks: "" },
//     { q: "Boyer Moore Algorithm for Pattern Searching", companies: "Amdocs", difficulty: "Hard", remarks: "" },
//     { q: "KMP Algorithm for Pattern Searching", companies: "Microsoft Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Convert Sentence to Mobile Numeric Keypad Sequence", companies: "Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Transform One String to Another using Minimum Operations", companies: "Directi", difficulty: "Hard", remarks: "" },
//   ],
//   "2D Arrays": [
//     { q: "Spiral Matrix", companies: "Amazon Microsoft Samsung Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Search a 2D Matrix", companies: "Amazon Flipkart Adobe Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Rotate Image", companies: "Amazon Goldman Sachs Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Set Matrix Zeroes", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Pascal's Triangle", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Maximum Size Rectangle Binary Sub-Matrix with All 1s", companies: "Amazon Microsoft Adobe Samsung", difficulty: "Hard", remarks: "" },
//     { q: "Number of Islands", companies: "Amazon Goldman Sachs Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Unique Paths", companies: "Amazon Microsoft Flipkart", difficulty: "Medium", remarks: "" },
//     { q: "Construct a Linked List from 2D Matrix", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Sort a Matrix in all way possible", companies: "Samsung", difficulty: "Hard", remarks: "" },
//   ],
//   "Searching & Sorting": [
//     { q: "Find a pair with a given difference", companies: "Amazon Google Adobe Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Find four elements that sum to a given value", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Maximum Sum Such That No Two Adjacent", companies: "Amazon Microsoft Samsung", difficulty: "Medium", remarks: "" },
//     { q: "Count triplet with sum smaller than a given value", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Merge two sorted arrays", companies: "Amazon Microsoft Adobe Google", difficulty: "Easy", remarks: "" },
//     { q: "Make two arrays equal by reversing sub-arrays", companies: "Amazon", difficulty: "Easy", remarks: "" },
//     { q: "Aggresive Cows", companies: "Flipkart Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Book Allocation Problem", companies: "Amazon Microsoft Google", difficulty: "Hard", remarks: "" },
//     { q: "Job Sequencing Problem", companies: "Amazon Samsung", difficulty: "Medium", remarks: "" },
//     { q: "Find the Repeating and the Missing", companies: "Amazon Flipkart Google", difficulty: "Medium", remarks: "" },
//     { q: "Merge K Sorted Arrays", companies: "Amazon Google Microsoft Adobe", difficulty: "Hard", remarks: "" },
//     { q: "Find common elements in three sorted arrays", companies: "Amazon Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Find pivot element in a sorted array", companies: "Microsoft Amazon", difficulty: "Easy", remarks: "" },
//     { q: "K-th Largest Sum Contiguous Subarray", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Find the smallest missing number", companies: "Microsoft Amazon Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Inversion of array", companies: "Amazon Adobe Microsoft Google", difficulty: "Medium", remarks: "" },
//     { q: "Binary Search", companies: "Amazon Microsoft Google Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Search in a Rotated Array", companies: "Microsoft Google Adobe Amazon Flipkart", difficulty: "Medium", remarks: "" },
//     { q: "Minimum Swaps to Make Two Array Identical", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "3-Way QuickSort", companies: "Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Merge Sort Tree for Range Order Statistics", companies: "Google", difficulty: "Hard", remarks: "" },
//     { q: "Count of triplets with sum less than given value", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Insert in Sorted and Non-Overlapping Interval Array", companies: "Google", difficulty: "Medium", remarks: "" },
//   ],
//   "Backtracking": [
//     { q: "Rat in a Maze Problem", companies: "Amazon Microsoft Samsung", difficulty: "Medium", remarks: "" },
//     { q: "N-Queen Problem", companies: "Amazon Microsoft Google", difficulty: "Hard", remarks: "" },
//     { q: "Word Break Problem using Backtracking", companies: "Amazon Microsoft Google", difficulty: "Hard", remarks: "" },
//     { q: "Remove Invalid Parentheses", companies: "Facebook Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Sudoku Solver", companies: "Microsoft Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "M Coloring Problem", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Print all palindromic partitions", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Subset Sum Problem", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "The Knight's tour problem", companies: "Microsoft Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Combinational Sum", companies: "Amazon Google Facebook", difficulty: "Medium", remarks: "" },
//     { q: "Find Maximum number possible by doing at-most K swaps", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Print all permutations of a string", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Longest Possible Route in a Matrix with Hurdles", companies: "Google", difficulty: "Hard", remarks: "" },
//     { q: "Print all possible paths from top left to bottom right of a mXn matrix", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Partition of a set into K subsets with equal sum", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Longest Palindromic Subsequence", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Generate all binary strings", companies: "Amazon", difficulty: "Easy", remarks: "" },
//     { q: "Print all subsets of given size of a set", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Tug of War", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Find shortest safe route in a path with landmines", companies: "Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Find if there is a path of more than k length from a source", companies: "Amazon", difficulty: "Hard", remarks: "" },
//   ],
//   "Linked List": [
//     { q: "Reverse a Linked List", companies: "Amazon Microsoft Adobe Google", difficulty: "Easy", remarks: "" },
//     { q: "Linked List Cycle", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Merge Two Sorted Lists", companies: "Amazon Microsoft Google", difficulty: "Easy", remarks: "" },
//     { q: "Find the Duplicate Number", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
//     { q: "LRU Cache", companies: "Amazon Microsoft Adobe Google", difficulty: "Hard", remarks: "" },
//     { q: "Reverse Nodes in k-Group", companies: "Microsoft Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Copy List with Random Pointer", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Remove Nth Node From End of List", companies: "Amazon Adobe Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Sort List", companies: "Microsoft Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Reorder List", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Palindrome Linked List", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Intersection of Two Linked Lists", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Add Two Numbers", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Add 1 to a number represented as linked list", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Flattening a Linked List", companies: "Amazon Adobe", difficulty: "Hard", remarks: "" },
//     { q: "Rotate a Linked List", companies: "Microsoft Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Clone a Linked List with next and random pointer", companies: "Amazon Microsoft Adobe", difficulty: "Hard", remarks: "" },
//     { q: "Merge K Sorted Linked Lists", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Multiply two numbers represented by linked lists", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Delete nodes which have a greater value on right side", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Segregate even and odd nodes in a linked list", companies: "Microsoft Amazon", difficulty: "Easy", remarks: "" },
//     { q: "Nth node from the end of a linked list", companies: "Amazon Adobe Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Linked List Cycle 2", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "XOR Linked List", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Middle of the Linked List", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Delete a Node in a Linked List", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//   ],
//   "Stacks & Queues": [
//     { q: "Valid Parentheses", companies: "Amazon Google Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Min Stack", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Evaluate Reverse Polish Notation", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Generate Parentheses", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Daily Temperatures", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Largest Rectangle in Histogram", companies: "Amazon Google Microsoft Adobe", difficulty: "Hard", remarks: "" },
//     { q: "Implement Queue using Stacks", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Implement Stack using Queues", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Next Greater Element", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Sliding Window Maximum", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Celebrity Problem", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Circular tour", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "First non-repeating character in a stream", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Rotten Oranges", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Stock Span Problem", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Maximum of minimum for every window size", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Maximum Sum Rectangle in a 2D Matrix", companies: "Amazon Microsoft Adobe", difficulty: "Hard", remarks: "" },
//     { q: "Next Smaller Element", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Design a stack that supports getMin() in O(1) time", companies: "Amazon Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Maximum product subarray", companies: "Amazon D-E-Shaw Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "An Interesting Method to Generate Binary Numbers from 1 to n", companies: "Amazon", difficulty: "Easy", remarks: "" },
//     { q: "Implement Stack and Queue using Deque", companies: "Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Queue based approach for first non-repeating character in a stream", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Car Fleet", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Implement a stack using single queue", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "LRU Cache", companies: "Amazon Microsoft Adobe Google", difficulty: "Hard", remarks: "" },
//     { q: "Maximum product subarray", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//   ],
//   "Greedy": [
//     { q: "Activity Selection Problem", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
//     { q: "Job Sequencing Problem", companies: "Amazon Samsung", difficulty: "Medium", remarks: "" },
//     { q: "Huffman Coding", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Fractional Knapsack Problem", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Greedy Algorithm to find Minimum number of Coins", companies: "Amazon Paytm", difficulty: "Easy", remarks: "" },
//     { q: "Minimum Platforms", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Minimize the maximum difference between the heights", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Minimum element jumps to reach the end", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Buy and Sell Stock - Loss and Profit", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Candy", companies: "Amazon Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Assign Cookies", companies: "Amazon", difficulty: "Easy", remarks: "" },
//     { q: "Shortest Job First", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Maximum profit by buying and selling a share at most twice", companies: "Amazon Flipkart", difficulty: "Hard", remarks: "" },
//     { q: "Check if any interval overlaps", companies: "Google", difficulty: "Medium", remarks: "" },
//     { q: "Minimum Cost to cut a board into squares", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Find minimum time to finish all jobs with given constraints", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Check if it is possible to survive on Island", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Buy Maximum Stocks if i stocks can be bought on i-th day", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Water Connection Problem", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Maximum trains for which stoppage can be provided", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Find the minimum and maximum amount to buy all N candies", companies: "Amazon Flipkart", difficulty: "Easy", remarks: "" },
//     { q: "Minimum number of platforms required for a railway", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//   ],
//   "Binary Trees": [
//     { q: "Invert Binary Tree", companies: "Amazon Google Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Maximum Depth of Binary Tree", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Diameter of Binary Tree", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Balanced Binary Tree", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Same Tree", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Subtree of Another Tree", companies: "Amazon Microsoft Google", difficulty: "Easy", remarks: "" },
//     { q: "Lowest Common Ancestor of a Binary Tree", companies: "Amazon Microsoft Adobe Google", difficulty: "Medium", remarks: "" },
//     { q: "Binary Tree Level Order Traversal", companies: "Amazon Microsoft Adobe Google", difficulty: "Medium", remarks: "" },
//     { q: "Binary Tree Right Side View", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Validate Binary Search Tree", companies: "Amazon Microsoft Adobe Google", difficulty: "Medium", remarks: "" },
//     { q: "Kth Smallest Element in a BST", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Construct Binary Tree from Preorder and Inorder Traversal", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Binary Tree Maximum Path Sum", companies: "Amazon Microsoft Google", difficulty: "Hard", remarks: "" },
//     { q: "Serialize and Deserialize Binary Tree", companies: "Amazon Microsoft Google Adobe", difficulty: "Hard", remarks: "" },
//     { q: "Inorder Traversal", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Preorder Traversal", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Postorder Traversal", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Zigzag Level Order Traversal", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Vertical Order Traversal", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Top View of Binary Tree", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Bottom View of Binary Tree", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Left View of Binary Tree", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Flatten Binary Tree to Linked List", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Morris Inorder Traversal", companies: "Microsoft Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Count Complete Tree Nodes", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Check Completeness of a Binary Tree", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Symmetric Tree", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Sum Root to Leaf Numbers", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Path Sum", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Count Good Nodes in Binary Tree", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Find duplicate subtrees", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Boundary Traversal", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Sum of left leaves", companies: "Amazon", difficulty: "Easy", remarks: "" },
//   ],
//   "Binary Search Trees": [
//     { q: "Search in a Binary Search Tree", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Insert into a Binary Search Tree", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Delete Node in a BST", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Validate Binary Search Tree", companies: "Amazon Microsoft Adobe Google", difficulty: "Medium", remarks: "" },
//     { q: "Kth Smallest Element in a BST", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Lowest Common Ancestor of a BST", companies: "Amazon Microsoft Adobe Google", difficulty: "Easy", remarks: "" },
//     { q: "Convert Sorted Array to Binary Search Tree", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Two Sum in BST", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Largest BST in Binary Tree", companies: "Amazon Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Predecessor and Successor in BST", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Recover Binary Search Tree", companies: "Amazon Microsoft Adobe", difficulty: "Hard", remarks: "" },
//     { q: "Merge Two BST", companies: "Amazon Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Ceil in BST", companies: "Amazon", difficulty: "Easy", remarks: "" },
//     { q: "Floor in BST", companies: "Amazon", difficulty: "Easy", remarks: "" },
//     { q: "Inorder Successor in BST", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Convert BST to Greater Tree", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "BST from Postorder", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Unique Binary Search Trees", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
//     { q: "Count BST nodes in a range", companies: "Amazon", difficulty: "Easy", remarks: "" },
//     { q: "Balance a Binary Search Tree", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Flatten BST to sorted list", companies: "Amazon", difficulty: "Medium", remarks: "" },
//   ],
//   "Heaps & Hashing": [
//     { q: "Kth Largest Element in an Array", companies: "Amazon Microsoft Walmart Adobe", difficulty: "Medium", remarks: "" },
//     { q: "K Closest Points to Origin", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Task Scheduler", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Find Median from Data Stream", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Top K Frequent Elements", companies: "Amazon Google Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Merge K Sorted Lists", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Group Anagrams", companies: "Samsung Adobe Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Two Sum", companies: "Amazon Google Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Longest Consecutive Sequence", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "LRU Cache", companies: "Amazon Microsoft Adobe Google", difficulty: "Hard", remarks: "" },
//     { q: "Insert Delete GetRandom O(1)", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Find All Anagrams in a String", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Subarray Sum Equals K", companies: "Amazon Google Facebook", difficulty: "Medium", remarks: "" },
//     { q: "Maximum Frequency Stack", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Find K Pairs with Smallest Sums", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Reorganize String", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Minimum Cost to Connect Sticks", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Furthest Building You Can Reach", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Last Stone Weight", companies: "Amazon", difficulty: "Easy", remarks: "" },
//     { q: "Contains Duplicate", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Continuous Subarray Sum", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Count Number of Nice Subarrays", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Smallest Range Covering Elements from K Lists", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Course Schedule III", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "IPO", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Seat Reservation Manager", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Design Twitter", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "All O`one Data Structure", companies: "Amazon", difficulty: "Hard", remarks: "" },
//   ],
//   "Graphs": [
//     { q: "Number of Islands", companies: "Amazon Goldman Sachs Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Clone Graph", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Max Area of Island", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Pacific Atlantic Water Flow", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Surrounded Regions", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Rotting Oranges", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Course Schedule", companies: "Amazon Google Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Course Schedule II", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Graph Valid Tree", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
//     { q: "Redundant Connection", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Word Ladder", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Network Delay Time", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Cheapest Flights Within K Stops", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Min Cost to Connect All Points", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Alien Dictionary", companies: "Amazon Google Microsoft Facebook", difficulty: "Hard", remarks: "" },
//     { q: "Bipartite Graph", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Critical Connections in a Network", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Flood Fill", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Topological Sort", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Dijkstra Algorithm", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Bellman Ford Algorithm", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Floyd Warshall Algorithm", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Prim's Algorithm", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Kruskal's Algorithm", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "BFS", companies: "Amazon Google Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "DFS", companies: "Amazon Google Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Detect Cycle in Undirected Graph", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Detect Cycle in Directed Graph", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Strongly Connected Components", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Articulation Points", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Bridges in a Graph", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Disjoint Set Union", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Minimum Height Trees", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Number of Connected Components in an Undirected Graph", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Reconstruct Itinerary", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Swim in Rising Water", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Sequence Reconstruction", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Walls and Gates", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Eulerian Path", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Find the City With the Smallest Number of Neighbors at a Threshold Distance", companies: "Amazon", difficulty: "Medium", remarks: "" },
//   ],
//   "Tries": [
//     { q: "Implement Trie (Prefix Tree)", companies: "Amazon Google Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Design Add and Search Words Data Structure", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Word Search II", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Longest Common Prefix", companies: "Adobe Grofers", difficulty: "Easy", remarks: "" },
//     { q: "Count of Distinct Substrings", companies: "Amazon", difficulty: "Hard", remarks: "" },
//     { q: "Maximum XOR of Two Numbers in an Array", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//   ],
//   "DP": [
//     { q: "Climbing Stairs", companies: "Amazon Microsoft Adobe Google", difficulty: "Easy", remarks: "" },
//     { q: "Min Cost Climbing Stairs", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "House Robber", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
//     { q: "House Robber II", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Longest Palindromic Substring", companies: "Microsoft Google Samsung", difficulty: "Medium", remarks: "" },
//     { q: "Decode Ways", companies: "Amazon Microsoft Google Facebook", difficulty: "Medium", remarks: "" },
//     { q: "Coin Change", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
//     { q: "Maximum Product Subarray", companies: "Amazon D-E-Shaw Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Word Break Problem", companies: "Amazon Microsoft Google", difficulty: "Medium", remarks: "" },
//     { q: "Longest Increasing Subsequence", companies: "Amazon Google Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Unique Paths", companies: "Amazon Microsoft Flipkart", difficulty: "Medium", remarks: "" },
//     { q: "Jump Game", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "0/1 Knapsack", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Unbounded Knapsack", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Rod Cutting", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Egg Dropping Problem", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Matrix Chain Multiplication", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Partition Equal Subset Sum", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Target Sum", companies: "Amazon Google Facebook", difficulty: "Medium", remarks: "" },
//     { q: "Longest Common Subsequence", companies: "Amazon Microsoft Adobe Google", difficulty: "Medium", remarks: "" },
//     { q: "Edit Distance", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Distinct Subsequences", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Best Time to Buy and Sell Stock with Cooldown", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Burst Balloons", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Regular Expression Matching", companies: "Amazon Google Microsoft Facebook", difficulty: "Hard", remarks: "" },
//     { q: "Wildcard Matching", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Maximum Rectangle", companies: "Amazon Microsoft Adobe", difficulty: "Hard", remarks: "" },
//     { q: "Maximal Square", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Minimum Path Sum", companies: "Amazon Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Triangle", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Palindrome Partitioning II", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Interleaving String", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Jump Game II", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Stone Game", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Frog Jump", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Largest Divisible Subset", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Number of Longest Increasing Subsequence", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Count Square Submatrices with All Ones", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Dungeon Game", companies: "Amazon Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Cherry Pickup", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Race Car", companies: "Google", difficulty: "Hard", remarks: "" },
//     { q: "Video Stitching", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Minimum ASCII Delete Sum for Two Strings", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Longest Turbulent Subarray", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Arithmetic Slices II - Subsequence", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Count Different Palindromic Subsequences", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Strange Printer", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Out of Boundary Paths", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Knight Probability in Chessboard", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Minimum Number of Refueling Stops", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Scramble String", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Number of Dice Rolls With Target Sum", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Best Time to Buy and Sell Stock with Transaction Fee", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//     { q: "Palindromic Substrings", companies: "Microsoft", difficulty: "Medium", remarks: "" },
//   ],
//   "Bit Manipulation": [
//     { q: "Single Number", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Number of 1 Bits", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Counting Bits", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Reverse Bits", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "Missing Number", companies: "Amazon Microsoft Adobe", difficulty: "Easy", remarks: "" },
//     { q: "Sum of Two Integers", companies: "Amazon Microsoft Facebook", difficulty: "Medium", remarks: "" },
//     { q: "Reverse Integer", companies: "Amazon Microsoft Adobe", difficulty: "Medium", remarks: "" },
//     { q: "Power of Two", companies: "Amazon Microsoft", difficulty: "Easy", remarks: "" },
//     { q: "XOR Queries of a Subarray", companies: "Amazon", difficulty: "Medium", remarks: "" },
//     { q: "Maximum XOR of Two Numbers in an Array", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//   ],
//   "Segment Trees": [
//     { q: "Range Sum Query - Mutable", companies: "Amazon Google Microsoft", difficulty: "Medium", remarks: "" },
//     { q: "Count of Smaller Numbers After Self", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Range Sum Query 2D - Mutable", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "The Skyline Problem", companies: "Amazon Google Microsoft", difficulty: "Hard", remarks: "" },
//     { q: "Falling Squares", companies: "Amazon Google", difficulty: "Hard", remarks: "" },
//     { q: "Number of Longest Increasing Subsequence", companies: "Amazon Google", difficulty: "Medium", remarks: "" },
//   ],
// };

// const TOPICS = Object.keys(DSA_DATA);
// const TOTAL = Object.values(DSA_DATA).reduce((s, a) => s + a.length, 0);
// const DIFF_COLOR = { Easy: "#16a34a", Medium: "#d97706", Hard: "#dc2626" };
// const DIFF_BG = { Easy: "#dcfce7", Medium: "#fef3c7", Hard: "#fee2e2" };
// const DIFF_BG_DARK = { Easy: "#14532d", Medium: "#451a03", Hard: "#450a0a" };

// const STORAGE_KEY = "apna_dsa_v3";

// function load() {
//   try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; }
// }
// function save(d) {
//   try { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); } catch {}
// }

// // Custom Select Component
// function CustomSelect({ value, onChange, options, placeholder }) {
//   const [open, setOpen] = useState(false);
//   const selected = options.find(o => o.value === value);

//   const diffColors = { Easy: "#16a34a", Medium: "#d97706", Hard: "#dc2626", All: null };

//   return (
//     <div style={{ position: "relative" }}>
//       <button
//         onClick={() => setOpen(o => !o)}
//         style={{
//           display: "flex", alignItems: "center", gap: 8,
//           padding: "9px 14px", background: "transparent",
//           border: `1.5px solid var(--border)`, borderRadius: 10,
//           color: "var(--text)", fontSize: 14, cursor: "pointer",
//           minWidth: 150, justifyContent: "space-between",
//           transition: "border-color 0.15s, box-shadow 0.15s",
//           boxShadow: open ? `0 0 0 3px var(--accent-glow)` : "none",
//           borderColor: open ? "var(--accent)" : "var(--border)",
//         }}
//       >
//         <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
//           {selected?.diff && (
//             <span style={{ width: 8, height: 8, borderRadius: "50%", background: diffColors[selected.diff], flexShrink: 0 }} />
//           )}
//           <span style={{ fontWeight: 500 }}>{selected?.label || placeholder}</span>
//         </span>
//         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
//           style={{ opacity: 0.5, transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }}>
//           <polyline points="6 9 12 15 18 9" />
//         </svg>
//       </button>
//       {open && (
//         <div style={{
//           position: "absolute", top: "calc(100% + 6px)", left: 0, zIndex: 200,
//           background: "var(--card-bg)", border: `1.5px solid var(--border)`,
//           borderRadius: 10, overflow: "hidden", minWidth: "100%",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)", animation: "fadeIn 0.1s ease"
//         }}>
//           {options.map(opt => (
//             <div
//               key={opt.value}
//               onClick={() => { onChange(opt.value); setOpen(false); }}
//               style={{
//                 display: "flex", alignItems: "center", gap: 8,
//                 padding: "10px 14px", cursor: "pointer", fontSize: 14,
//                 background: value === opt.value ? "var(--accent-subtle)" : "transparent",
//                 color: value === opt.value ? "var(--accent)" : "var(--text)",
//                 fontWeight: value === opt.value ? 600 : 400,
//                 transition: "background 0.1s",
//               }}
//               onMouseEnter={e => { if (value !== opt.value) e.currentTarget.style.background = "var(--row-hover)"; }}
//               onMouseLeave={e => { if (value !== opt.value) e.currentTarget.style.background = "transparent"; }}
//             >
//               {opt.diff && <span style={{ width: 8, height: 8, borderRadius: "50%", background: diffColors[opt.diff], flexShrink: 0 }} />}
//               {value === opt.value && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginLeft: "auto", color: "var(--accent)" }}><polyline points="20 6 9 17 4 12" /></svg>}
//               {opt.label}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default function App() {
//   const [dark, setDark] = useState(() => {
//     try { return localStorage.getItem("apna_theme") === "dark"; } catch { return true; }
//   });
//   const [progress, setProgress] = useState(load);
//   const [expanded, setExpanded] = useState({});
//   const [search, setSearch] = useState("");
//   const [diffFilter, setDiffFilter] = useState("All");
//   const [topicFilter, setTopicFilter] = useState("All");
//   const [activeTab, setActiveTab] = useState("sheet");
//   const [notes, setNotes] = useState(() => {
//     try { return JSON.parse(localStorage.getItem("apna_notes_v3") || "{}"); } catch { return {}; }
//   });
//   const [editingNote, setEditingNote] = useState(null);
//   const [noteText, setNoteText] = useState("");
//   const [revisionOnly, setRevisionOnly] = useState(false);
//   const [revision, setRevision] = useState(() => {
//     try { return JSON.parse(localStorage.getItem("apna_revision_v3") || "{}"); } catch { return {}; }
//   });

//   const t = dark ? themes.dark : themes.light;

//   useEffect(() => { save(progress); }, [progress]);
//   useEffect(() => { try { localStorage.setItem("apna_notes_v3", JSON.stringify(notes)); } catch {} }, [notes]);
//   useEffect(() => { try { localStorage.setItem("apna_revision_v3", JSON.stringify(revision)); } catch {} }, [revision]);
//   useEffect(() => { try { localStorage.setItem("apna_theme", dark ? "dark" : "light"); } catch {} }, [dark]);

//   const doneCount = Object.values(progress).filter(Boolean).length;
//   const pct = Math.round((doneCount / TOTAL) * 100);

//   const toggleDone = (k) => setProgress(p => ({ ...p, [k]: !p[k] }));
//   const toggleRevision = (k) => setRevision(r => ({ ...r, [k]: !r[k] }));
//   const toggleExpand = (topic) => setExpanded(e => ({ ...e, [topic]: !e[topic] }));

//   const filteredTopics = useMemo(() => {
//     return TOPICS.filter(topic => topicFilter === "All" || topic === topicFilter);
//   }, [topicFilter]);

//   const getVisibleQs = (topic) => {
//     return DSA_DATA[topic].map((q, i) => ({ ...q, i, key: `${topic}__${i}` })).filter(q => {
//       const matchSearch = !search.trim() || q.q.toLowerCase().includes(search.toLowerCase());
//       const matchDiff = diffFilter === "All" || q.difficulty === diffFilter;
//       const matchRevision = !revisionOnly || revision[q.key];
//       return matchSearch && matchDiff && matchRevision;
//     });
//   };

//   const topicStats = TOPICS.map(tp => {
//     const qs = DSA_DATA[tp];
//     const done = qs.filter((_, i) => progress[`${tp}__${i}`]).length;
//     const easy = qs.filter(q => q.difficulty === "Easy").length;
//     const medium = qs.filter(q => q.difficulty === "Medium").length;
//     const hard = qs.filter(q => q.difficulty === "Hard").length;
//     return { topic: tp, total: qs.length, done, easy, medium, hard };
//   });

//   const totalEasy = TOPICS.reduce((s, tp) => s + DSA_DATA[tp].filter(q => q.difficulty === "Easy").length, 0);
//   const totalMedium = TOPICS.reduce((s, tp) => s + DSA_DATA[tp].filter(q => q.difficulty === "Medium").length, 0);
//   const totalHard = TOPICS.reduce((s, tp) => s + DSA_DATA[tp].filter(q => q.difficulty === "Hard").length, 0);
//   const doneEasy = TOPICS.reduce((s, tp) => s + DSA_DATA[tp].filter((q, i) => q.difficulty === "Easy" && progress[`${tp}__${i}`]).length, 0);
//   const doneMedium = TOPICS.reduce((s, tp) => s + DSA_DATA[tp].filter((q, i) => q.difficulty === "Medium" && progress[`${tp}__${i}`]).length, 0);
//   const doneHard = TOPICS.reduce((s, tp) => s + DSA_DATA[tp].filter((q, i) => q.difficulty === "Hard" && progress[`${tp}__${i}`]).length, 0);
//   const totalRevision = Object.values(revision).filter(Boolean).length;

//   const topicOptions = [{ value: "All", label: "All Topics" }, ...TOPICS.map(tp => ({ value: tp, label: tp }))];
//   const diffOptions = [
//     { value: "All", label: "All Difficulties" },
//     { value: "Easy", label: "Easy", diff: "Easy" },
//     { value: "Medium", label: "Medium", diff: "Medium" },
//     { value: "Hard", label: "Hard", diff: "Hard" },
//   ];

//   return (
//     <div style={{
//       fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
//       background: t.bg, minHeight: "100vh", color: t.text,
//       transition: "background 0.2s, color 0.2s",
//       "--accent": t.accent, "--accent-glow": t.accentGlow, "--accent-subtle": t.accentSubtle,
//       "--border": t.border, "--card-bg": t.cardBg, "--text": t.text,
//       "--row-hover": t.rowHover,
//     }}>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
//         * { box-sizing: border-box; margin: 0; padding: 0; }
//         html, body, #root { width: 100%; min-height: 100%; }
//         body { overflow-x: hidden; }
//         @keyframes fadeIn { from { opacity:0; transform: translateY(-4px); } to { opacity:1; transform: translateY(0); } }
//         ::-webkit-scrollbar { width: 6px; height: 6px; }
//         ::-webkit-scrollbar-thumb { background: ${t.scrollbar}; border-radius: 4px; }
//         input, select, textarea { font-family: inherit; }
//         .row-hover:hover { background: ${t.rowHover} !important; transition: background 0.1s; }
//         .btn { cursor: pointer; border: none; transition: opacity 0.15s, transform 0.1s; }
//         .btn:hover { opacity: 0.9; transform: translateY(-1px); }
//         .btn:active { transform: translateY(0); }
//         input:focus, textarea:focus { outline: 2px solid ${t.accent}; outline-offset: 1px; }
//         .tab-btn { transition: all 0.18s ease; }
//         .tab-btn:hover { color: ${t.accent} !important; background: ${t.accentSubtle} !important; }

//         .app-header {
//           width: 100%;
//           background: ${t.headerBg};
//           border-bottom: 1px solid ${t.border};
//           position: sticky;
//           top: 0;
//           z-index: 50;
//           backdrop-filter: blur(12px);
//           box-shadow: ${dark ? "0 1px 0 rgba(255,255,255,0.04), 0 4px 20px rgba(0,0,0,0.3)" : "0 1px 0 rgba(0,0,0,0.06), 0 4px 20px rgba(0,0,0,0.06)"};
//         }
//         .app-header-inner {
//           width: 100%;
//           padding: 14px 20px 12px;
//         }
//         .app-header-top {
//           width: 100%;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 14px;
//           flex-wrap: wrap;
//         }
//         .app-header-brand {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           flex: 1 1 320px;
//           min-width: 0;
//         }
//         .app-header-actions {
//           display: flex;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 10px;
//           flex: 1 1 420px;
//           flex-wrap: wrap;
//           min-width: 0;
//         }
//         .app-header-tabs {
//           display: flex;
//           gap: 8px;
//           overflow-x: auto;
//           padding: 2px 0 4px;
//           scrollbar-width: none;
//           -ms-overflow-style: none;
//         }
//         .app-header-tabs::-webkit-scrollbar { display: none; }
//         .app-header-tab {
//           flex: 0 0 auto;
//           display: flex;
//           align-items: center;
//           gap: 7px;
//           padding: 10px 16px;
//           font-size: 14px;
//           font-weight: 600;
//           border-radius: 999px;
//           border: 1px solid transparent;
//           white-space: nowrap;
//           background: transparent;
//           color: ${t.muted};
//         }
//         .app-header-tab-active {
//           background: ${t.accentSubtle};
//           color: ${t.accent};
//           border-color: ${t.accentGlow};
//           box-shadow: 0 6px 18px ${t.accentGlow};
//         }

//         @media (max-width: 768px) {
//           .app-header-inner { padding: 12px 14px 10px; }
//           .app-header-top { align-items: stretch; }
//           .app-header-brand {
//             flex: 1 1 100%;
//           }
//           .app-header-actions {
//             flex: 1 1 100%;
//             justify-content: flex-start;
//           }
//           .app-header-tabs {
//             width: 100%;
//             gap: 10px;
//           }
//           .app-header-tab {
//             padding: 9px 14px;
//           }
//         }

//         @media (max-width: 520px) {
//           .app-header-actions {
//             gap: 8px;
//           }
//           .app-header-actions > * {
//             width: 100%;
//           }
//           .app-header-actions button,
//           .app-header-actions .btn {
//             justify-content: center;
//           }
//         }
//       `}</style>

//       {/* ── HEADER ── */}
//       <header className="app-header">
//         <div className="app-header-inner">
//           <div className="app-header-top">
//             {/* Brand */}
//             <div className="app-header-brand">
//               <div style={{
//                 width: 42, height: 42,
//                 background: `linear-gradient(135deg, ${t.accent}, ${t.accentAlt})`,
//                 borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center",
//                 color: "#fff", fontWeight: 800, fontSize: 18, flexShrink: 0,
//                 boxShadow: `0 6px 16px ${t.accentGlow}`,
//               }}>A</div>
//               <div style={{ minWidth: 0 }}>
//                 <div style={{
//                   fontWeight: 800,
//                   fontSize: 18,
//                   lineHeight: 1.2,
//                   letterSpacing: "-0.4px",
//                   whiteSpace: "nowrap",
//                   overflow: "hidden",
//                   textOverflow: "ellipsis",
//                 }}>
//                   Apna College DSA Sheet
//                 </div>
//                 <div style={{
//                   fontSize: 12,
//                   color: t.muted,
//                   marginTop: 3,
//                   whiteSpace: "nowrap",
//                   overflow: "hidden",
//                   textOverflow: "ellipsis",
//                 }}>
//                   by Shradha Didi &amp; Aman Bhaiya · {TOTAL} questions
//                 </div>
//               </div>
//             </div>

//             {/* Actions */}
//             <div className="app-header-actions">
//               <div style={{
//                 display: "flex", alignItems: "center", gap: 10,
//                 background: t.progressPillBg, border: `1px solid ${t.border}`,
//                 borderRadius: 999, padding: "8px 14px",
//                 minWidth: 0,
//               }}>
//                 <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
//                   <span style={{ fontSize: 13, fontWeight: 700, color: t.accent, lineHeight: 1 }}>{doneCount}/{TOTAL}</span>
//                   <span style={{ fontSize: 11, color: t.muted, lineHeight: 1, marginTop: 2 }}>completed</span>
//                 </div>
//                 <div style={{
//                   width: 96,
//                   height: 7,
//                   background: t.progressBg,
//                   borderRadius: 999,
//                   overflow: "hidden",
//                   flexShrink: 0,
//                 }}>
//                   <div style={{
//                     width: `${pct}%`, height: "100%",
//                     background: `linear-gradient(90deg, ${t.accent}, ${t.accentAlt})`,
//                     borderRadius: 999, transition: "width 0.4s ease",
//                   }} />
//                 </div>
//                 <span style={{
//                   fontSize: 13, fontWeight: 700, color: t.accent,
//                   minWidth: 36, textAlign: "right",
//                 }}>{pct}%</span>
//               </div>

//               <button
//                 className="btn"
//                 onClick={() => setDark(d => !d)}
//                 style={{
//                   background: t.btnBg, border: `1.5px solid ${t.border}`,
//                   borderRadius: 999, padding: "9px 14px", color: t.text, fontSize: 14,
//                   display: "flex", alignItems: "center", gap: 7, fontWeight: 600,
//                   minWidth: 96, justifyContent: "center",
//                 }}
//               >
//                 {dark
//                   ? <><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg> Light</>
//                   : <><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg> Dark</>
//                 }
//               </button>
//             </div>
//           </div>

//           {/* Tabs row */}
//           <div className="app-header-tabs">
//             {[ ["sheet", "📋", "Sheet"], ["stats", "📊", "Stats"], ["revision", "🔖", `Revision${totalRevision > 0 ? ` (${totalRevision})` : ""}`] ].map(([id, icon, label]) => (
//               <button
//                 key={id}
//                 className={`btn tab-btn app-header-tab ${activeTab === id ? "app-header-tab-active" : ""}`}
//                 onClick={() => setActiveTab(id)}
//               >
//                 <span>{icon}</span>
//                 <span>{label}</span>
//               </button>
//             ))}
//           </div>
//         </div>
//       </header>

//       <div style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 20px 80px" }}>

//         {/* ── SHEET TAB ── */}
//         {activeTab === "sheet" && (<>
//           {/* Controls */}
//           <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 18, alignItems: "center" }}>
//             {/* Search */}
//             <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
//                 style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", opacity: 0.4, pointerEvents: "none" }}>
//                 <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
//               </svg>
//               <input
//                 value={search}
//                 onChange={e => setSearch(e.target.value)}
//                 placeholder="Search questions..."
//                 style={{
//                   width: "100%", padding: "9px 12px 9px 36px",
//                   background: t.inputBg, border: `1.5px solid ${t.border}`,
//                   borderRadius: 10, color: t.text, fontSize: 14,
//                 }}
//               />
//             </div>

//             {/* Topic dropdown */}
//             <CustomSelect value={topicFilter} onChange={setTopicFilter} options={topicOptions} placeholder="All Topics" />

//             {/* Difficulty dropdown */}
//             <CustomSelect value={diffFilter} onChange={setDiffFilter} options={diffOptions} placeholder="All Difficulties" />

//             {/* Revision only */}
//             <label style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 14, cursor: "pointer", color: t.muted, userSelect: "none" }}>
//               <div
//                 onClick={() => setRevisionOnly(v => !v)}
//                 style={{
//                   width: 18, height: 18, borderRadius: 5,
//                   border: revisionOnly ? "none" : `2px solid ${t.border2}`,
//                   background: revisionOnly ? t.accent : "transparent",
//                   cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
//                 }}
//               >
//                 {revisionOnly && <span style={{ color: "#fff", fontSize: 11, fontWeight: 800 }}>✓</span>}
//               </div>
//               Revision only
//             </label>

//             {/* Expand / Collapse All — now icons */}
//             <button className="btn" onClick={() => setExpanded(Object.fromEntries(TOPICS.map(tp => [tp, true])))}
//               title="Expand All"
//               style={{
//                 padding: "9px 12px", background: t.btnBg, border: `1.5px solid ${t.border}`,
//                 borderRadius: 10, color: t.text, fontSize: 14, display: "flex", alignItems: "center", gap: 6,
//               }}>
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                 <polyline points="7 13 12 18 17 13"/><polyline points="7 6 12 11 17 6"/>
//               </svg>
//               <span style={{ fontSize: 13, fontWeight: 500 }}>Expand</span>
//             </button>
//             <button className="btn" onClick={() => setExpanded({})}
//               title="Collapse All"
//               style={{
//                 padding: "9px 12px", background: t.btnBg, border: `1.5px solid ${t.border}`,
//                 borderRadius: 10, color: t.text, fontSize: 14, display: "flex", alignItems: "center", gap: 6,
//               }}>
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                 <polyline points="17 11 12 6 7 11"/><polyline points="17 18 12 13 7 18"/>
//               </svg>
//               <span style={{ fontSize: 13, fontWeight: 500 }}>Collapse</span>
//             </button>
//           </div>

//           {/* Topic sections */}
//           {filteredTopics.map(topic => {
//             const visibleQs = getVisibleQs(topic);
//             if (visibleQs.length === 0) return null;
//             const allQs = DSA_DATA[topic];
//             const topicDone = allQs.filter((_, i) => progress[`${topic}__${i}`]).length;
//             const isOpen = expanded[topic];

//             return (
//               <div key={topic} style={{ marginBottom: 10, border: `1.5px solid ${t.border}`, borderRadius: 12, overflow: "hidden" }}>
//                 {/* Topic header */}
//                 <div
//                   className="row-hover"
//                   onClick={() => toggleExpand(topic)}
//                   style={{
//                     display: "flex", alignItems: "center", justifyContent: "space-between",
//                     padding: "13px 18px", cursor: "pointer", background: t.sectionBg,
//                   }}
//                 >
//                   <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                     <span style={{ fontWeight: 700, fontSize: 15 }}>{topic}</span>
//                     <span style={{
//                       fontSize: 12, color: t.muted,
//                       background: t.btnBg, padding: "2px 8px", borderRadius: 20,
//                       border: `1px solid ${t.border}`,
//                     }}>{allQs.length} Qs</span>
//                   </div>
//                   <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
//                     <span style={{ fontSize: 13, fontWeight: 700, color: topicDone === allQs.length ? "#16a34a" : t.accent }}>
//                       {topicDone}/{allQs.length}
//                     </span>
//                     <div style={{ width: 80, height: 6, background: t.progressBg, borderRadius: 3, overflow: "hidden" }}>
//                       <div style={{
//                         width: `${(topicDone / allQs.length) * 100}%`, height: "100%",
//                         background: `linear-gradient(90deg, ${t.accent}, ${t.accentAlt})`,
//                         borderRadius: 3, transition: "width 0.3s",
//                       }} />
//                     </div>
//                     {/* Expand/collapse icon */}
//                     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
//                       style={{
//                         color: t.muted, transform: isOpen ? "rotate(180deg)" : "none",
//                         transition: "transform 0.25s ease", flexShrink: 0,
//                       }}>
//                       <polyline points="6 9 12 15 18 9" />
//                     </svg>
//                   </div>
//                 </div>

//                 {/* Questions */}
//                 {isOpen && (
//                   <div>
//                     {/* Table head */}
//                     <div style={{
//                       display: "grid", gridTemplateColumns: "34px 1fr 100px 90px 48px 48px",
//                       padding: "8px 18px", background: t.tableHeadBg,
//                       borderTop: `1px solid ${t.border}`, fontSize: 12, fontWeight: 700,
//                       color: t.muted, gap: 8, textTransform: "uppercase", letterSpacing: 0.6,
//                     }}>
//                       <span></span>
//                       <span>Problem</span>
//                       <span>Difficulty</span>
//                       <span>Companies</span>
//                       <span>Note</span>
//                       <span>Rev.</span>
//                     </div>
//                     {visibleQs.map(({ q, difficulty, companies, remarks, i, key }) => {
//                       const done = !!progress[key];
//                       const hasNote = !!notes[key];
//                       const inRevision = !!revision[key];
//                       return (
//                         <div
//                           key={key}
//                           className="row-hover"
//                           style={{
//                             display: "grid", gridTemplateColumns: "34px 1fr 100px 90px 48px 48px",
//                             padding: "11px 18px", borderTop: `1px solid ${t.border}`,
//                             background: done ? t.doneBg : "transparent",
//                             alignItems: "center", gap: 8,
//                           }}
//                         >
//                           {/* Checkbox */}
//                           <div
//                             onClick={() => toggleDone(key)}
//                             style={{
//                               width: 20, height: 20, borderRadius: 5,
//                               border: done ? "none" : `2px solid ${t.border2}`,
//                               background: done ? t.accent : "transparent",
//                               cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
//                               flexShrink: 0, transition: "background 0.15s",
//                             }}
//                           >
//                             {done && <span style={{ color: "#fff", fontSize: 11, fontWeight: 800, lineHeight: 1 }}>✓</span>}
//                           </div>

//                           {/* Question */}
//                           <div>
//                             <span style={{ fontSize: 14, color: done ? t.muted : t.text, textDecoration: done ? "line-through" : "none" }}>{q}</span>
//                             {remarks && <span style={{ fontSize: 12, color: t.muted, marginLeft: 8, fontStyle: "italic" }}>· {remarks}</span>}
//                             {hasNote && (
//                               <div style={{ fontSize: 12, color: t.accent, marginTop: 3 }}>📝 {notes[key]}</div>
//                             )}
//                           </div>

//                           {/* Difficulty badge */}
//                           <div>
//                             <span style={{
//                               fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
//                               color: DIFF_COLOR[difficulty],
//                               background: dark ? DIFF_BG_DARK[difficulty] : DIFF_BG[difficulty],
//                               letterSpacing: 0.2,
//                             }}>{difficulty}</span>
//                           </div>

//                           {/* Companies */}
//                           <div style={{ fontSize: 12, color: t.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={companies}>
//                             {companies.split(" ").slice(0, 2).join(", ")}
//                           </div>

//                           {/* Note button */}
//                           <button
//                             className="btn"
//                             onClick={() => { setEditingNote(key); setNoteText(notes[key] || ""); }}
//                             style={{
//                               background: hasNote ? t.accent + "22" : t.btnBg,
//                               border: `1.5px solid ${hasNote ? t.accent + "55" : t.border}`,
//                               borderRadius: 7, padding: "4px 7px", fontSize: 14,
//                               color: hasNote ? t.accent : t.muted,
//                             }}
//                           >📝</button>

//                           {/* Revision flag */}
//                           <button
//                             className="btn"
//                             onClick={() => toggleRevision(key)}
//                             style={{
//                               background: inRevision ? "#f59e0b22" : t.btnBg,
//                               border: `1.5px solid ${inRevision ? "#f59e0b55" : t.border}`,
//                               borderRadius: 7, padding: "4px 7px", fontSize: 14,
//                               color: inRevision ? "#f59e0b" : t.muted,
//                             }}
//                           >🔖</button>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </>)}

//         {/* ── STATS TAB ── */}
//         {activeTab === "stats" && (
//           <div>
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 14, marginBottom: 22 }}>
//               {[
//                 { label: "Total Done", value: `${doneCount}/${TOTAL}`, sub: `${pct}%`, color: t.accent },
//                 { label: "Easy", value: `${doneEasy}/${totalEasy}`, sub: `${Math.round(doneEasy / totalEasy * 100)}%`, color: "#16a34a" },
//                 { label: "Medium", value: `${doneMedium}/${totalMedium}`, sub: `${Math.round(doneMedium / totalMedium * 100)}%`, color: "#d97706" },
//                 { label: "Hard", value: `${doneHard}/${totalHard}`, sub: `${Math.round(doneHard / totalHard * 100)}%`, color: "#dc2626" },
//                 { label: "For Revision", value: totalRevision, sub: "marked", color: "#f59e0b" },
//               ].map(c => (
//                 <div key={c.label} style={{ background: t.cardBg, border: `1.5px solid ${t.border}`, borderRadius: 12, padding: "16px 18px" }}>
//                   <div style={{ fontSize: 12, color: t.muted, marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.6 }}>{c.label}</div>
//                   <div style={{ fontSize: 24, fontWeight: 800, color: c.color, letterSpacing: "-0.5px" }}>{c.value}</div>
//                   <div style={{ fontSize: 13, color: t.muted, marginTop: 2 }}>{c.sub}</div>
//                 </div>
//               ))}
//             </div>

//             <div style={{ border: `1.5px solid ${t.border}`, borderRadius: 12, overflow: "hidden" }}>
//               <div style={{ display: "grid", gridTemplateColumns: "1fr 60px 60px 60px 60px 90px", padding: "10px 18px", background: t.tableHeadBg, fontSize: 12, fontWeight: 700, color: t.muted, textTransform: "uppercase", letterSpacing: 0.6, gap: 8 }}>
//                 <span>Topic</span>
//                 <span>Total</span>
//                 <span>Easy</span>
//                 <span>Med</span>
//                 <span>Hard</span>
//                 <span>Done</span>
//               </div>
//               {topicStats.map(({ topic, total, done, easy, medium, hard }) => (
//                 <div key={topic} style={{ display: "grid", gridTemplateColumns: "1fr 60px 60px 60px 60px 90px", padding: "12px 18px", borderTop: `1px solid ${t.border}`, gap: 8, alignItems: "center" }}>
//                   <span style={{ fontSize: 14, fontWeight: 500 }}>{topic}</span>
//                   <span style={{ fontSize: 14, color: t.muted }}>{total}</span>
//                   <span style={{ fontSize: 13, color: "#16a34a", fontWeight: 600 }}>{easy}</span>
//                   <span style={{ fontSize: 13, color: "#d97706", fontWeight: 600 }}>{medium}</span>
//                   <span style={{ fontSize: 13, color: "#dc2626", fontWeight: 600 }}>{hard}</span>
//                   <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
//                     <div style={{ flex: 1, height: 6, background: t.progressBg, borderRadius: 3, overflow: "hidden" }}>
//                       <div style={{ width: `${(done / total) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${t.accent}, ${t.accentAlt})`, borderRadius: 3 }} />
//                     </div>
//                     <span style={{ fontSize: 12, color: t.muted, minWidth: 32 }}>{done}/{total}</span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* ── REVISION TAB ── */}
//         {activeTab === "revision" && (
//           <div>
//             {totalRevision === 0 ? (
//               <div style={{ textAlign: "center", padding: "70px 20px", color: t.muted }}>
//                 <div style={{ fontSize: 48, marginBottom: 14 }}>🔖</div>
//                 <div style={{ fontSize: 17 }}>No questions marked for revision yet.</div>
//                 <div style={{ fontSize: 14, marginTop: 8 }}>Click the 🔖 button next to any question in the Sheet tab.</div>
//               </div>
//             ) : (
//               <div style={{ border: `1.5px solid ${t.border}`, borderRadius: 12, overflow: "hidden" }}>
//                 <div style={{ padding: "12px 18px", background: t.tableHeadBg, fontSize: 12, fontWeight: 700, color: t.muted, textTransform: "uppercase", letterSpacing: 0.6 }}>
//                   {totalRevision} questions marked for revision
//                 </div>
//                 {TOPICS.flatMap(topic =>
//                   DSA_DATA[topic].map((q, i) => {
//                     const key = `${topic}__${i}`;
//                     if (!revision[key]) return null;
//                     const done = !!progress[key];
//                     return (
//                       <div key={key} className="row-hover" style={{ display: "grid", gridTemplateColumns: "34px 1fr 110px 100px 48px", padding: "11px 18px", borderTop: `1px solid ${t.border}`, alignItems: "center", gap: 8, background: done ? t.doneBg : "transparent" }}>
//                         <div
//                           onClick={() => toggleDone(key)}
//                           style={{ width: 20, height: 20, borderRadius: 5, border: done ? "none" : `2px solid ${t.border2}`, background: done ? t.accent : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
//                         >
//                           {done && <span style={{ color: "#fff", fontSize: 11, fontWeight: 800 }}>✓</span>}
//                         </div>
//                         <div>
//                           <div style={{ fontSize: 14, color: done ? t.muted : t.text, textDecoration: done ? "line-through" : "none" }}>{q.q}</div>
//                           <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>{topic}</div>
//                           {notes[key] && <div style={{ fontSize: 12, color: t.accent, marginTop: 2 }}>📝 {notes[key]}</div>}
//                         </div>
//                         <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 20, color: DIFF_COLOR[q.difficulty], background: dark ? DIFF_BG_DARK[q.difficulty] : DIFF_BG[q.difficulty] }}>{q.difficulty}</span>
//                         <span style={{ fontSize: 12, color: t.muted }}>{q.companies.split(" ").slice(0, 2).join(", ")}</span>
//                         <button className="btn" onClick={() => toggleRevision(key)}
//                           style={{ background: "#f59e0b22", border: `1.5px solid #f59e0b44`, borderRadius: 7, padding: "4px 7px", fontSize: 14, color: "#f59e0b" }}>🔖</button>
//                       </div>
//                     );
//                   })
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {/* ── NOTE MODAL ── */}
//       {editingNote && (
//         <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 20, backdropFilter: "blur(4px)" }}>
//           <div style={{ background: t.cardBg, border: `1.5px solid ${t.border}`, borderRadius: 14, padding: 24, width: "100%", maxWidth: 440, boxShadow: "0 20px 60px rgba(0,0,0,0.3)", animation: "fadeIn 0.15s ease" }}>
//             <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 14 }}>Add / Edit Note</div>
//             <textarea
//               value={noteText}
//               onChange={e => setNoteText(e.target.value)}
//               placeholder="Your note, hint, or approach..."
//               rows={4}
//               style={{ width: "100%", padding: "10px 14px", background: t.inputBg, border: `1.5px solid ${t.border}`, borderRadius: 9, color: t.text, fontSize: 14, resize: "vertical" }}
//               autoFocus
//             />
//             <div style={{ display: "flex", gap: 10, marginTop: 14, justifyContent: "flex-end" }}>
//               <button className="btn" onClick={() => setEditingNote(null)}
//                 style={{ padding: "9px 18px", background: t.btnBg, border: `1.5px solid ${t.border}`, borderRadius: 9, color: t.text, fontSize: 14 }}>Cancel</button>
//               <button className="btn" onClick={() => { setNotes(n => ({ ...n, [editingNote]: noteText })); setEditingNote(null); }}
//                 style={{ padding: "9px 18px", background: t.accent, border: "none", borderRadius: 9, color: "#fff", fontSize: 14, fontWeight: 700 }}>Save Note</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // ─── THEMES ──────────────────────────────────────────────────────────────────
// const themes = {
//   dark: {
//     bg: "#0f1117",
//     headerBg: "rgba(17,24,39,0.92)",
//     sectionBg: "#1a2030",
//     tableHeadBg: "#131720",
//     cardBg: "#1a2030",
//     inputBg: "#0f1117",
//     btnBg: "#242c3d",
//     border: "#2d3748",
//     border2: "#4a5568",
//     text: "#e8ecf3",
//     muted: "#8892a4",
//     accent: "#4f8ef7",
//     accentAlt: "#818cf8",
//     accentGlow: "rgba(79,142,247,0.35)",
//     accentSubtle: "rgba(79,142,247,0.1)",
//     progressBg: "#2d3748",
//     progressPillBg: "rgba(79,142,247,0.08)",
//     rowHover: "rgba(255,255,255,0.04)",
//     doneBg: "rgba(22,163,74,0.08)",
//     scrollbar: "#374151",
//   },
//   light: {
//     bg: "#f4f6fb",
//     headerBg: "rgba(255,255,255,0.95)",
//     sectionBg: "#ffffff",
//     tableHeadBg: "#f8f9fc",
//     cardBg: "#ffffff",
//     inputBg: "#ffffff",
//     btnBg: "#f1f3f8",
//     border: "#e2e8f0",
//     border2: "#cbd5e1",
//     text: "#0f172a",
//     muted: "#64748b",
//     accent: "#2563eb",
//     accentAlt: "#6366f1",
//     accentGlow: "rgba(37,99,235,0.25)",
//     accentSubtle: "rgba(37,99,235,0.08)",
//     progressBg: "#e2e8f0",
//     progressPillBg: "rgba(37,99,235,0.05)",
//     rowHover: "rgba(0,0,0,0.025)",
//     doneBg: "#f0fdf4",
//     scrollbar: "#cbd5e1",
//   },
// };