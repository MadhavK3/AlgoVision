export function quickSort(array) {
    const steps = [];
    const arr = [...array];

    function partition(arr, low, high) {
        const pivot = arr[high];
        steps.push({
            type: 'compare',
            indices: [high],
            array: [...arr],
            description: `Choosing pivot: ${pivot} at index ${high}`,
        });

        let i = low - 1;

        for (let j = low; j < high; j++) {
            steps.push({
                type: 'compare',
                indices: [j, high],
                array: [...arr],
                description: `Comparing ${arr[j]} at index ${j} with pivot ${pivot}`,
            });

            if (arr[j] < pivot) {
                i++;
                if (i !== j) {
                    [arr[i], arr[j]] = [arr[j], arr[i]];
                    steps.push({
                        type: 'swap',
                        indices: [i, j],
                        array: [...arr],
                        description: `Swapping ${arr[j]} and ${arr[i]} (element < pivot)`,
                    });
                }
            }
        }

        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        steps.push({
            type: 'swap',
            indices: [i + 1, high],
            array: [...arr],
            description: `Placing pivot ${pivot} at its correct position ${i + 1}`,
        });

        steps.push({
            type: 'sorted',
            indices: [i + 1],
            array: [...arr],
            description: `Pivot ${pivot} is now in its sorted position at index ${i + 1}`,
        });

        return i + 1;
    }

    function sort(arr, low, high) {
        if (low < high) {
            const pi = partition(arr, low, high);
            sort(arr, low, pi - 1);
            sort(arr, pi + 1, high);
        } else if (low === high) {
            steps.push({
                type: 'sorted',
                indices: [low],
                array: [...arr],
                description: `Single element at index ${low} is sorted`,
            });
        }
    }

    sort(arr, 0, arr.length - 1);
    return steps;
}

export const quickSortInfo = {
    name: 'Quick Sort',
    description: 'Quick Sort is a divide-and-conquer algorithm that selects a pivot element and partitions the array around it. Elements smaller than the pivot go left, larger go right. It then recursively sorts the sub-arrays.',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    spaceComplexity: 'O(log n)',
    pseudocode: `procedure quickSort(A, low, high)
    if low < high then
        pi = partition(A, low, high)
        quickSort(A, low, pi - 1)
        quickSort(A, pi + 1, high)
    end if
end procedure

procedure partition(A, low, high)
    pivot = A[high]
    i = low - 1
    for j = low to high - 1 do
        if A[j] < pivot then
            i = i + 1
            swap(A[i], A[j])
        end if
    end for
    swap(A[i+1], A[high])
    return i + 1
end procedure`,
    code: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i+1], arr[high]] = [arr[high], arr[i+1]];
  return i + 1;
}`,
};
