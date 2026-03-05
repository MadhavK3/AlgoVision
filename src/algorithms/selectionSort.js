export function selectionSort(array) {
    const steps = [];
    const arr = [...array];
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        steps.push({
            type: 'compare',
            indices: [i],
            array: [...arr],
            description: `Starting from index ${i}, looking for the minimum element`,
        });

        for (let j = i + 1; j < n; j++) {
            steps.push({
                type: 'compare',
                indices: [minIdx, j],
                array: [...arr],
                description: `Comparing current minimum (${arr[minIdx]}) at index ${minIdx} with element (${arr[j]}) at index ${j}`,
            });

            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }

        if (minIdx !== i) {
            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
            steps.push({
                type: 'swap',
                indices: [i, minIdx],
                array: [...arr],
                description: `Swapping element at index ${i} with minimum element at index ${minIdx}`,
            });
        }

        steps.push({
            type: 'sorted',
            indices: [i],
            array: [...arr],
            description: `Element at index ${i} is now in its sorted position`,
        });
    }

    steps.push({
        type: 'sorted',
        indices: [n - 1],
        array: [...arr],
        description: 'Array is fully sorted!',
    });

    return steps;
}

export const selectionSortInfo = {
    name: 'Selection Sort',
    description: 'Selection Sort divides the input list into a sorted and unsorted region. It repeatedly selects the smallest element from the unsorted region and moves it to the sorted region.',
    timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    pseudocode: `procedure selectionSort(A: list)
    n = length(A)
    for i = 0 to n-2 do
        minIdx = i
        for j = i+1 to n-1 do
            if A[j] < A[minIdx] then
                minIdx = j
            end if
        end for
        swap(A[i], A[minIdx])
    end for
end procedure`,
    code: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
  return arr;
}`,
};
