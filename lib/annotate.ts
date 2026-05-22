import type { Change } from 'diff';
import type { LTMatch, TextSegment } from '@/types';

export function buildSegments(
  text: string,
  diffTokens: Change[],
  isText1: boolean,
  matches: LTMatch[]
): TextSegment[] {
  const len = text.length;
  const diffFlags = new Array<boolean>(len).fill(false);
  const errorIndex = new Array<number>(len).fill(-1);

  // Map diff tokens onto char positions
  let pos = 0;
  for (const token of diffTokens) {
    const existsHere = isText1 ? !token.added : !token.removed;
    const isChanged = isText1 ? !!token.removed : !!token.added;
    if (existsHere) {
      if (isChanged) {
        for (let i = 0; i < token.value.length && pos + i < len; i++) {
          diffFlags[pos + i] = true;
        }
      }
      pos += token.value.length;
    }
  }

  // Map error positions
  for (let m = 0; m < matches.length; m++) {
    const { offset, length } = matches[m];
    for (let i = offset; i < Math.min(offset + length, len); i++) {
      errorIndex[i] = m;
    }
  }

  // Build segments by grouping consecutive chars with same flags
  const segments: TextSegment[] = [];
  let i = 0;
  while (i < len) {
    const isDiff = diffFlags[i];
    const errIdx = errorIndex[i];
    const isError = errIdx !== -1;

    let j = i + 1;
    while (
      j < len &&
      diffFlags[j] === isDiff &&
      (errorIndex[j] !== -1) === isError &&
      (isError ? errorIndex[j] === errIdx : true)
    ) {
      j++;
    }

    const match = isError ? matches[errIdx] : null;
    segments.push({
      text: text.slice(i, j),
      isDiff,
      isError,
      errorMessage: match?.message ?? '',
      errorReplacements: match?.replacements.slice(0, 3).map((r) => r.value) ?? [],
    });

    i = j;
  }

  return segments;
}
