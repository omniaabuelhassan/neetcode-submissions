# Encode and Decode Strings

## 1. Problem Understanding

The problem is about encoding a list of strings into a single string, then decoding that string to restore the original list of strings.

The decoded result must be exactly the same as the original input.

## 2. Approach

The main idea is to use a pattern that helps identify where each string starts and ends.

Using a random delimiter character is not always safe because that character might already exist inside one of the original strings. This would make it difficult to distinguish between the delimiter and the actual string content.

To solve this problem, I use the following pattern:

`length#string`

For example:

`5#hello4#code`

The length tells us exactly how many characters belong to the current string, while `#` separates the length from the actual content.

During decoding, I use two loops:

- The outer loop traverses the encoded string to identify each string's length.
- The inner loop reads the length digits, which is important because the length might contain more than one digit.

After reading the length, I extract exactly that number of characters and add the decoded string to the result array.

## 3. Algorithm

### Encoding

1. Initialize an empty string.
2. Loop through the input array.
3. For each string:
   - Get its length using `str.length`.
   - Append the length, followed by `#`, followed by the original string.
4. Return the encoded string.

### Decoding

1. Initialize an empty result array and an index `i = 0`.
2. Loop through the encoded string.
3. Use another index `j` to find the `#` delimiter and read the length digits.
4. Convert the extracted length into a number.
5. Extract the next `length` characters.
6. Add the extracted string to the result array.
7. Move `i` forward to the beginning of the next encoded string.
8. Return the result array.

## 4. Complexity Analysis

Let `n` represent the total number of characters across all input strings.

- **Time Complexity:** O(n) — Encoding and decoding process each character a constant number of times.
- **Space Complexity:** O(n) — The encoded string and decoded result require space proportional to the total input size.

## 5. What I Learned

- Why using a delimiter alone can be unsafe when encoding strings.
- How to use length-prefix encoding to make the format unambiguous.
- Why the length must be read until the delimiter is found, since it can contain multiple digits.
- How to use two pointers (`i` and `j`) to parse an encoded string.
- How to reconstruct the original data without knowing the contents of the strings in advance.
