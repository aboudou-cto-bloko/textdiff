'use client';

import type { Change } from 'diff';
import type { LTMatch } from '@/types';
import { buildSegments } from '@/lib/annotate';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface Props {
  text: string;
  diffTokens: Change[];
  isText1: boolean;
  matches: LTMatch[];
}

export function AnnotatedText({ text, diffTokens, isText1, matches }: Props) {
  if (!text) {
    return <p className="text-muted-foreground text-sm italic">Aucun texte.</p>;
  }

  const segments = buildSegments(text, diffTokens, isText1, matches);

  return (
    <TooltipProvider delay={100}>
      <p className="whitespace-pre-wrap leading-7 text-sm">
        {segments.map((seg, i) => {
          const diffClass = seg.isDiff
            ? isText1
              ? 'bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200 rounded-sm'
              : 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 rounded-sm'
            : '';

          const errorClass = seg.isError
            ? 'underline decoration-wavy decoration-orange-500 cursor-help'
            : '';

          if (!seg.isError) {
            return (
              <span key={i} className={`${diffClass} ${errorClass}`}>
                {seg.text}
              </span>
            );
          }

          return (
            <Tooltip key={i}>
              <TooltipTrigger
                render={
                  <span className={`${diffClass} ${errorClass}`}>{seg.text}</span>
                }
              />
              <TooltipContent className="max-w-xs">
                <p className="text-xs font-medium">{seg.errorMessage}</p>
                {seg.errorReplacements.length > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Suggestion :{' '}
                    {seg.errorReplacements.map((r, ri) => (
                      <span key={ri}>
                        <strong>{r}</strong>
                        {ri < seg.errorReplacements.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </p>
                )}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </p>
    </TooltipProvider>
  );
}
