'use client';

import { useState } from 'react';
import { Copy, Check, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AnnotatedText } from '@/components/annotated-text';
import { toast } from 'sonner';
import type { Change } from 'diff';
import type { LTMatch } from '@/types';

interface Props {
  label: string;
  text: string;
  diffTokens: Change[];
  isText1: boolean;
  matches: LTMatch[];
  loading: boolean;
}

export function ResultCard({ label, text, diffTokens, isText1, matches, loading }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Texte copié !');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Impossible de copier');
    }
  };

  return (
    <Card>
      <CardHeader className="pb-2 pt-4 px-4">
        <CardTitle className="text-sm font-medium flex items-center justify-between">
          <div className="flex items-center gap-2">
            {label}
            {loading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />
            ) : text && matches.length === 0 ? (
              <Badge
                variant="secondary"
                className="text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 text-xs h-5 px-1.5"
              >
                Aucune erreur
              </Badge>
            ) : matches.length > 0 ? (
              <Badge
                variant="secondary"
                className="text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 text-xs h-5 px-1.5"
              >
                {matches.length} erreur{matches.length !== 1 ? 's' : ''}
              </Badge>
            ) : null}
          </div>
          {text && !loading && (
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-muted-foreground hover:text-foreground"
              onClick={handleCopy}
              title="Copier le texte"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </Button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        {loading ? (
          <div className="space-y-2.5 pt-1">
            <div className="h-2.5 bg-muted rounded-full animate-pulse w-full" />
            <div className="h-2.5 bg-muted rounded-full animate-pulse w-[85%]" />
            <div className="h-2.5 bg-muted rounded-full animate-pulse w-[70%]" />
            <div className="h-2.5 bg-muted rounded-full animate-pulse w-[90%]" />
          </div>
        ) : (
          <AnnotatedText
            text={text}
            diffTokens={diffTokens}
            isText1={isText1}
            matches={matches}
          />
        )}
      </CardContent>
    </Card>
  );
}
