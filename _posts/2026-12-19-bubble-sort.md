---
title: "How Bubble Sort Works in Python"
date: 2026-12-19 00:00:00 +0530
categories: [software, Python]
---

Bubble sort is a simple way to put a list in order. It repeatedly compares neighboring values and swaps them when they are in the wrong order. After each pass through the list, the largest value that has not been placed yet has moved to the end—like a bubble rising to the surface.

## A small example

Start with this list:

```python
[5, 1, 4, 2]
```

Compare each adjacent pair from left to right:

1. Compare `5` and `1`; swap them: `[1, 5, 4, 2]`.
2. Compare `5` and `4`; swap them: `[1, 4, 5, 2]`.
3. Compare `5` and `2`; swap them: `[1, 4, 2, 5]`.

The largest value, `5`, is now at the end. Repeat the process on the part before it. The next pass gives `[1, 2, 4, 5]`; another pass confirms that no more swaps are needed.

## Implementing it in Python

```python
def bubble_sort(nums):
    for i in range(len(nums)):
        for j in range(len(nums) - 1 - i):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]


nums = [5, 1, 4, 2]
bubble_sort(nums)
print(nums)  # [1, 2, 4, 5]
```

Here is what each part does:

- The outer loop (`i`) counts how many passes we have made.
- The inner loop (`j`) walks through the list and compares each item `nums[j]` with its neighbor `nums[j + 1]`.
- `len(nums) - 1 - i` stops the inner loop from checking the values that are already in place at the end.
- `nums[j], nums[j + 1] = nums[j + 1], nums[j]` swaps the two neighbors in one line.

## Stop early when the list is sorted

If a full pass makes no swaps, the list is already in order and we can stop early:

```python
def bubble_sort(nums):
    for i in range(len(nums)):
        swapped = False

        for j in range(len(nums) - 1 - i):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
                swapped = True

        if not swapped:
            break
```

## When to use bubble sort

Bubble sort is useful for learning how sorting works: its comparisons and swaps are easy to follow by hand. Its nested loops can require many comparisons as a list grows, so for ordinary Python programs, use the built-in `sorted(values)` to get a new sorted list, or `values.sort()` to sort a list in place.
