export function merge3(
  collection1: number[],
  collection2: number[],
  collection3: number[],
): number[] {
  const result = [];
  let collection1Cursor = collection1.length - 1;
  let collection4 = mergeAccending(collection2, collection3);
  let collection4Cursor = 0;

  while (collection1Cursor >= 0 && collection4Cursor < collection4.length) {
    const col1Number = collection1[collection1Cursor];
    const col4Number = collection4[collection4Cursor];
    if (col1Number < col4Number) {
      result.push(col1Number);
      collection1Cursor -= 1;
    } else {
      result.push(col4Number);
      collection4Cursor += 1;
    }
  }
  if (collection1Cursor >= 0) {
    while (collection1Cursor >= 0) {
      const col1Number = collection1[collection1Cursor];
      result.push(col1Number);
      collection1Cursor -= 1;
    }
  }
  if (collection4Cursor < collection4.length) {
    result.push(...collection4.slice(collection4Cursor, collection4.length));
  }
  return result;
}

export function mergeAccending(
  collection1: number[],
  collection2: number[],
): number[] {
  const result = [];
  let collection1Cursor = 0;
  let collection2Cursor = 0;

  while (
    collection1Cursor < collection1.length &&
    collection2Cursor < collection2.length
  ) {
    const col1Number = collection1[collection1Cursor];
    const col2Number = collection2[collection2Cursor];
    if (col1Number < col2Number) {
      result.push(col1Number);
      collection1Cursor += 1;
    } else {
      result.push(col2Number);
      collection2Cursor += 1;
    }
  }
  if (collection1Cursor < collection1.length) {
    result.push(...collection1.slice(collection1Cursor, collection1.length));
  } else {
    result.push(...collection2.slice(collection2Cursor, collection2.length));
  }
  return result;
}
