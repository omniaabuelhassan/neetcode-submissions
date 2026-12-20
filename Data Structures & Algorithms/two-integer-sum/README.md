# Two Sum

## 1. Problem Understanding

Given an array of integers `nums` and an integer `target`, find two different elements in the array whose sum equals the target.

The function should return the **indices** of these two elements, not the values themselves.

## 2. Approach

My first thought was to solve this problem using nested loops (Brute Force), checking every possible pair of elements until I find two numbers whose sum equals the target. However, this approach has a time complexity of O(n²).

I wanted to find a more efficient solution.

Instead of using nested loops, I can use a single loop and a Hash Map.

For each element, I calculate its complement:

`complement = target - currentElement`

Then, I check whether this complement already exists in the Hash Map.

- If it exists, I have found the two numbers, so I return their indices.
- If it doesn't exist, I store the current number and its index in the Hash Map and continue.

This allows me to avoid searching the array repeatedly.

## 3. Algorithm

1. Create an empty Hash Map.
2. Loop through the array using one loop.
3. Calculate the complement by subtracting the current element from the target.
4. Check if the complement exists in the Hash Map.
5. If it exists, return the index of the complement and the current index.
6. Otherwise, store the current element as the key and its index as the value.
7. Continue until a valid pair is found.

## 4. Complexity Analysis

- **Time Complexity:** O(n) — We iterate through the array once, and Hash Map lookups and insertions take O(1) on average.
- **Space Complexity:** O(n) — In the worst case, we store up to n elements in the Hash Map.

## 5. What I Learned

- How to optimize a Brute Force solution using a Hash Map.
- How to use a Hash Map to store values and their corresponding indices.
- Instead of searching for a pair directly, I can calculate the complement and check whether it already exists.
- I should check for the complement before inserting the current element to avoid using the same element twice.
