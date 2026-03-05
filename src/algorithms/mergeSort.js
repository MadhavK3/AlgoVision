export function mergeSort(array) {
    const steps = [];
    const arr = [...array];

    function merge(arr, left, mid, right) {
        const leftArr = arr.slice(left, mid + 1);
        const rightArr = arr.slice(mid + 1, right + 1);
        let i = 0, j = 0, k = left;

        while (i < leftArr.length && j < rightArr.length) {
            steps.push({
                type: 'compare',
                indices: [left + i, mid + 1 + j],
                array: [...arr],
                description: `Comparing ${leftArr[i]} and ${rightArr[j]} during merge`,
            });

            if (leftArr[i] <= rightArr[j]) {
                arr[k] = leftArr[i];
                i++;
            } else {
                arr[k] = rightArr[j];
                j++;
            }

            steps.push({
                type: 'swap',
                indices: [k],
                array: [...arr],
                description: `Placing ${arr[k]} at index ${k}`,
            });
            k++;
        }

        while (i < leftArr.length) {
            arr[k] = leftArr[i];
            steps.push({
                type: 'swap',
                indices: [k],
                array: [...arr],
                description: `Placing remaining ${arr[k]} at index ${k}`,
            });
            i++;
            k++;
        }

        while (j < rightArr.length) {
            arr[k] = rightArr[j];
            steps.push({
                type: 'swap',
                indices: [k],
                array: [...arr],
                description: `Placing remaining ${arr[k]} at index ${k}`,
            });
            j++;
            k++;
        }

        for (let idx = left; idx <= right; idx++) {
            steps.push({
                type: 'sorted',
                indices: [idx],
                array: [...arr],
                description: `Subarray [${left}..${right}] is now merged and sorted`,
            });
        }
    }

    function sort(arr, left, right) {
        if (left < right) {
            const mid = Math.floor((left + right) / 2);
            sort(arr, left, mid);
            sort(arr, mid + 1, right);
            merge(arr, left, mid, right);
        }
    }

    sort(arr, 0, arr.length - 1);
    return steps;
}

export const mergeSortInfo = {
    name: 'Merge Sort',
    description: 'Merge Sort is a divide-and-conquer algorithm that divides the array into halves, recursively sorts them, and then merges the sorted halves. It is stable and guarantees O(n log n) performance.',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(n)',
    pseudocode: `procedure mergeSort(A, left, right)
    if left < right then
        mid = (left + right) / 2
        mergeSort(A, left, mid)
        mergeSort(A, mid + 1, right)
        merge(A, left, mid, right)
    end if
end procedure

procedure merge(A, left, mid, right)
    create temp arrays L, R
    copy A[left..mid] to L
    copy A[mid+1..right] to R
    merge L and R back into A[left..right]
end procedure`,
    code: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}`,
};
