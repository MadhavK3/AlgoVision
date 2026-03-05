export function bubbleSort(array) {
    const steps = [];
    const arr = [...array];
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            steps.push({
                type: 'compare',
                indices: [j, j + 1],
                array: [...arr],
                description: `Comparing elements at index ${j} (${arr[j]}) and index ${j + 1} (${arr[j + 1]})`,
            });

            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                steps.push({
                    type: 'swap',
                    indices: [j, j + 1],
                    array: [...arr],
                    description: `Swapped elements at index ${j} and ${j + 1}`,
                });
            }
        }
        steps.push({
            type: 'sorted',
            indices: [n - i - 1],
            array: [...arr],
            description: `Element at index ${n - i - 1} is now in its sorted position`,
        });
    }

    steps.push({
        type: 'sorted',
        indices: [0],
        array: [...arr],
        description: 'Array is fully sorted!',
    });

    return steps;
}

export const bubbleSortInfo = {
    name: 'Bubble Sort',
    description: 'Bubble Sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    pseudocode: `procedure bubbleSort(A: list)
    n = length(A)
    for i = 0 to n-2 do
        for j = 0 to n-i-2 do
            if A[j] > A[j+1] then
                swap(A[j], A[j+1])
            end if
        end for
    end for
end procedure`,
    code: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
      }
    }
  }
  return arr;
}`,
};
