export type AlgorithmId = 'bubble' | 'merge' | 'quick';

export interface AlgorithmMeta {
  id: AlgorithmId;
  name: string;
  timeComplexity: string;
  spaceComplexity: string;
  operationLabel: string;
  description: string;
}

export const ALGORITHMS: Record<AlgorithmId, AlgorithmMeta> = {
  bubble: {
    id: 'bubble',
    name: 'Bubble Sort',
    timeComplexity: 'O(n²) average / worst',
    spaceComplexity: 'O(1) auxiliary',
    operationLabel: 'Swaps',
    description:
      'Repeatedly compares adjacent elements and swaps them when out of order, settling the largest remaining value at the end of each pass.',
  },
  merge: {
    id: 'merge',
    name: 'Merge Sort',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n) auxiliary',
    operationLabel: 'Array writes',
    description:
      'Divides the array recursively into halves, sorts each half, and merges sorted subarrays back in linear time.',
  },
  quick: {
    id: 'quick',
    name: 'Quick Sort',
    timeComplexity: 'O(n log n) average, O(n²) worst',
    spaceComplexity: 'O(log n) average',
    operationLabel: 'Swaps',
    description:
      'Partitions values around a pivot so smaller elements move left and larger elements move right, then sorts partitions recursively.',
  },
};

export interface SortStep {
  array: number[];
  comparing: number[];
  swapping: number[];
  pivot: number | null;
  sorted: number[];
  comparisons: number;
  operations: number;
  note: string;
}

export function generateRandomArray(length: number, min = 14, max = 96): number[] {
  const values: number[] = [];
  for (let i = 0; i < length; i += 1) {
    values.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return values;
}

export function generateSortSteps(algorithm: AlgorithmId, source: number[]): SortStep[] {
  switch (algorithm) {
    case 'bubble':
      return buildBubbleSortSteps(source);
    case 'merge':
      return buildMergeSortSteps(source);
    case 'quick':
      return buildQuickSortSteps(source);
  }
}

function buildBubbleSortSteps(source: number[]): SortStep[] {
  const arr = [...source];
  const n = arr.length;
  const sortedSet = new Set<number>();
  let comparisons = 0;
  let operations = 0;

  const steps: SortStep[] = [
    {
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: null,
      sorted: [],
      comparisons: 0,
      operations: 0,
      note: 'Initial unsorted array ready for Bubble Sort.',
    },
  ];

  for (let i = 0; i < n - 1; i += 1) {
    let swappedInPass = false;

    for (let j = 0; j < n - 1 - i; j += 1) {
      comparisons += 1;
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapping: [],
        pivot: null,
        sorted: Array.from(sortedSet),
        comparisons,
        operations,
        note: `Comparing index ${j} (${arr[j]}) and ${j + 1} (${arr[j + 1]}).`,
      });

      if (arr[j] > arr[j + 1]) {
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        operations += 1;
        swappedInPass = true;

        steps.push({
          array: [...arr],
          comparing: [],
          swapping: [j, j + 1],
          pivot: null,
          sorted: Array.from(sortedSet),
          comparisons,
          operations,
          note: `Swapped ${arr[j + 1]} and ${arr[j]} into ascending order.`,
        });
      }
    }

    sortedSet.add(n - 1 - i);

    if (!swappedInPass) {
      for (let k = 0; k < n - 1 - i; k += 1) {
        sortedSet.add(k);
      }
      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [],
        pivot: null,
        sorted: Array.from(sortedSet),
        comparisons,
        operations,
        note: 'No swaps occurred in this pass — array is sorted.',
      });
      return steps;
    }
  }

  for (let k = 0; k < n; k += 1) {
    sortedSet.add(k);
  }

  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    pivot: null,
    sorted: Array.from(sortedSet),
    comparisons,
    operations,
    note: 'Bubble Sort completed.',
  });

  return steps;
}

function buildMergeSortSteps(source: number[]): SortStep[] {
  const arr = [...source];
  const n = arr.length;
  let comparisons = 0;
  let operations = 0;

  const steps: SortStep[] = [
    {
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: null,
      sorted: [],
      comparisons: 0,
      operations: 0,
      note: 'Initial unsorted array ready for Merge Sort.',
    },
  ];

  function merge(left: number, mid: number, right: number, isFinalMerge: boolean) {
    const leftSlice = arr.slice(left, mid + 1);
    const rightSlice = arr.slice(mid + 1, right + 1);

    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftSlice.length && j < rightSlice.length) {
      comparisons += 1;
      const leftIdx = left + i;
      const rightIdx = mid + 1 + j;

      steps.push({
        array: [...arr],
        comparing: [leftIdx, rightIdx],
        swapping: [],
        pivot: null,
        sorted: [],
        comparisons,
        operations,
        note: `Comparing subarray values ${leftSlice[i]} and ${rightSlice[j]}.`,
      });

      if (leftSlice[i] <= rightSlice[j]) {
        arr[k] = leftSlice[i];
        i += 1;
      } else {
        arr[k] = rightSlice[j];
        j += 1;
      }
      operations += 1;

      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [k],
        pivot: null,
        sorted: isFinalMerge ? Array.from({ length: k + 1 }, (_, idx) => idx) : [],
        comparisons,
        operations,
        note: `Wrote ${arr[k]} into position ${k}.`,
      });
      k += 1;
    }

    while (i < leftSlice.length) {
      arr[k] = leftSlice[i];
      operations += 1;
      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [k],
        pivot: null,
        sorted: isFinalMerge ? Array.from({ length: k + 1 }, (_, idx) => idx) : [],
        comparisons,
        operations,
        note: `Copied remaining left value ${arr[k]} into position ${k}.`,
      });
      i += 1;
      k += 1;
    }

    while (j < rightSlice.length) {
      arr[k] = rightSlice[j];
      operations += 1;
      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [k],
        pivot: null,
        sorted: isFinalMerge ? Array.from({ length: k + 1 }, (_, idx) => idx) : [],
        comparisons,
        operations,
        note: `Copied remaining right value ${arr[k]} into position ${k}.`,
      });
      j += 1;
      k += 1;
    }
  }

  function sort(left: number, right: number) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    sort(left, mid);
    sort(mid + 1, right);
    merge(left, mid, right, left === 0 && right === n - 1);
  }

  sort(0, n - 1);

  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    pivot: null,
    sorted: Array.from({ length: n }, (_, idx) => idx),
    comparisons,
    operations,
    note: 'Merge Sort completed.',
  });

  return steps;
}

function buildQuickSortSteps(source: number[]): SortStep[] {
  const arr = [...source];
  const n = arr.length;
  const sortedSet = new Set<number>();
  let comparisons = 0;
  let operations = 0;

  const steps: SortStep[] = [
    {
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: null,
      sorted: [],
      comparisons: 0,
      operations: 0,
      note: 'Initial unsorted array ready for Quick Sort.',
    },
  ];

  function partition(low: number, high: number): number {
    const pivotValue = arr[high];
    let i = low - 1;

    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: high,
      sorted: Array.from(sortedSet),
      comparisons,
      operations,
      note: `Selected pivot ${pivotValue} at index ${high}.`,
    });

    for (let j = low; j < high; j += 1) {
      comparisons += 1;
      steps.push({
        array: [...arr],
        comparing: [j, high],
        swapping: [],
        pivot: high,
        sorted: Array.from(sortedSet),
        comparisons,
        operations,
        note: `Comparing index ${j} (${arr[j]}) against pivot ${pivotValue}.`,
      });

      if (arr[j] < pivotValue) {
        i += 1;
        if (i !== j) {
          const temp = arr[i];
          arr[i] = arr[j];
          arr[j] = temp;
          operations += 1;

          steps.push({
            array: [...arr],
            comparing: [],
            swapping: [i, j],
            pivot: high,
            sorted: Array.from(sortedSet),
            comparisons,
            operations,
            note: `Swapped ${arr[j]} and ${arr[i]} to partition around ${pivotValue}.`,
          });
        }
      }
    }

    const pivotTarget = i + 1;
    if (pivotTarget !== high) {
      const temp = arr[pivotTarget];
      arr[pivotTarget] = arr[high];
      arr[high] = temp;
      operations += 1;

      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [pivotTarget, high],
        pivot: pivotTarget,
        sorted: Array.from(sortedSet),
        comparisons,
        operations,
        note: `Placed pivot ${pivotValue} at its sorted index ${pivotTarget}.`,
      });
    }

    sortedSet.add(pivotTarget);
    return pivotTarget;
  }

  function sort(low: number, high: number) {
    if (low > high) return;
    if (low === high) {
      sortedSet.add(low);
      return;
    }
    const pi = partition(low, high);
    sort(low, pi - 1);
    sort(pi + 1, high);
  }

  sort(0, n - 1);

  for (let idx = 0; idx < n; idx += 1) {
    sortedSet.add(idx);
  }

  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    pivot: null,
    sorted: Array.from(sortedSet),
    comparisons,
    operations,
    note: 'Quick Sort completed.',
  });

  return steps;
}
