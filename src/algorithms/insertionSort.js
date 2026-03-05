export function insertionSort(array) {
    const steps = [];
    const arr = [...array];
    const n = arr.length;

    steps.push({
        type: 'sorted',
        indices: [0],
        array: [...arr],
        description: 'First element is trivially sorted',
    });

    for (let i = 1; i < n; i++) {
        const key = arr[i];
        let j = i - 1;

        steps.push({
            type: 'compare',
            indices: [i],
            array: [...arr],
            description: `Picking element ${key} at index ${i} to insert into sorted portion`,
        });

        while (j >= 0 && arr[j] > key) {
            steps.push({
                type: 'compare',
                indices: [j, j + 1],
                array: [...arr],
                description: `Comparing ${arr[j]} > ${key}, shifting ${arr[j]} right`,
            });

            arr[j + 1] = arr[j];
            steps.push({
                type: 'swap',
                indices: [j, j + 1],
                array: [...arr],
                description: `Shifted ${arr[j]} from index ${j} to index ${j + 1}`,
            });

            j--;
        }

        arr[j + 1] = key;
        steps.push({
            type: 'sorted',
            indices: [j + 1],
            array: [...arr],
            description: `Inserted ${key} at index ${j + 1}`,
        });
    }

    return steps;
}

export const insertionSortInfo = {
    name: 'Insertion Sort',
    description: 'Insertion Sort builds the sorted array one item at a time. It picks each element and inserts it into its correct position among the previously sorted elements.',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    pseudocode: `procedure insertionSort(A: list)
    for i = 1 to length(A) - 1 do
        key = A[i]
        j = i - 1
        while j >= 0 and A[j] > key do
            A[j + 1] = A[j]
            j = j - 1
        end while
        A[j + 1] = key
    end for
end procedure`,
    code: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
};
