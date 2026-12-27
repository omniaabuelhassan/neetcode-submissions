# Product of Array Except Self

## 1. Problem Understanding

Given an integer array, return a new array where each element contains the product of all elements except the element at the same index.

**Constraints:**
- O(n) time complexity.
- No division operation.
- O(1) auxiliary space (excluding the output array).

## 2. Approach: Prefix and Suffix Products

Instead of calculating the product of the entire array and dividing by the current element, divide the elements into two groups:

- **Prefix:** Product of all elements before the current index.
- **Suffix:** Product of all elements after the current index.

The result is:

`output[i] = prefix[i] * suffix[i]`

### Step 1: Calculate Prefix Products

- Initialize `prefix = 1`.
- Traverse the array from left to right.
- Store the current prefix in `output[i]`.
- Multiply prefix by `nums[i]` for the next iteration.

### Step 2: Calculate Suffix Products

- Initialize `suffix = 1`.
- Traverse the array from right to left.
- Multiply `output[i]` by the current suffix.
- Update suffix by multiplying it by `nums[i]`.

## 3. Important Implementation Rules

1. Initialize prefix and suffix with 1 because 1 is the identity element of multiplication.
2. Store the prefix before updating it with the current element.
3. Update the output using suffix before including the current element in suffix.
4. The last valid array index is `nums.length - 1`.
5. Use `i >= 0` when traversing backwards.

## 4. Complexity Analysis

- Time Complexity: O(n) — two linear traversals.
- Auxiliary Space Complexity: O(1).
- Output Space Complexity: O(n).

## 5. Edge Cases

- Arrays containing one zero.
- Arrays containing multiple zeros.
- Negative numbers.
- Arrays containing no zeros.

The prefix/suffix approach handles all these cases without special conditions.

## 6. Key Takeaway

Prefix and suffix products allow us to calculate the product of all elements except the current one without division or an additional prefix/suffix array.
