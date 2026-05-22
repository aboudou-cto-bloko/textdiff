'use client';

import { useState, useMemo, useEffect } from 'react';
import { diffWords } from 'diff';
import { RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { TextPanel } from '@/components/text-panel';
import { ResultCard } from '@/components/result-card';
import { Legend } from '@/components/legend';
import type { LTMatch } from '@/types';

function countWords(text: string) {
  return text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
}

async function checkText(text: string): Promise<LTMatch[]> {
  const res = await fetch('/api/check', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  const data = await res.json();
  return data.matches ?? [];
}

const DEBOUNCE_MS = 800;

export default function Page() {
  const [text1, setText1] = useState('');
  const [text2, setText2] = useState('');
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [matches1, setMatches1] = useState<LTMatch[]>([]);
  const [matches2, setMatches2] = useState<LTMatch[]>([]);

  const wordCount1 = useMemo(() => countWords(text1), [text1]);
  const wordCount2 = useMemo(() => countWords(text2), [text2]);
  const diffTokens = useMemo(() => diffWords(text1, text2), [text1, text2]);
  const diffCount = useMemo(
    () => diffTokens.filter((t) => t.added || t.removed).length,
    [diffTokens]
  );

  useEffect(() => {
    if (!text1.trim()) {
      setMatches1([]);
      setLoading1(false);
      return;
    }
    setLoading1(true);
    const timer = setTimeout(async () => {
      try {
        setMatches1(await checkText(text1));
      } finally {
        setLoading1(false);
      }
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [text1]);

  useEffect(() => {
    if (!text2.trim()) {
      setMatches2([]);
      setLoading2(false);
      return;
    }
    setLoading2(true);
    const timer = setTimeout(async () => {
      try {
        setMatches2(await checkText(text2));
      } finally {
        setLoading2(false);
      }
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [text2]);

  const handleSwap = () => {
    setText1(text2);
    setText2(text1);
    setMatches1(matches2);
    setMatches2(matches1);
  };

  const handleReset = () => {
    setText1('');
    setText2('');
    setMatches1([]);
    setMatches2([]);
  };

  const hasContent = text1.trim() || text2.trim();
  const totalErrors = matches1.length + matches2.length;
  const isAnalyzing = loading1 || loading2;

  return (
    <main className="min-h-screen bg-background px-4 py-10 max-w-6xl mx-auto space-y-8">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Comparateur de textes</h1>
          <p className="text-sm text-muted-foreground">
            Analyse automatique en français — diff et erreurs en temps réel.
          </p>
        </div>
        {hasContent && (
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground gap-1.5 mt-1"
            onClick={handleReset}
          >
            <RefreshCcw className="h-3.5 w-3.5" />
            Réinitialiser
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextPanel
          label="Texte 1"
          value={text1}
          onChange={setText1}
          wordCount={wordCount1}
          charCount={text1.length}
        />
        <TextPanel
          label="Texte 2"
          value={text2}
          onChange={setText2}
          wordCount={wordCount2}
          charCount={text2.length}
          showSwap
          onSwap={handleSwap}
        />
      </div>

      {hasContent && (
        <>
          <Separator />

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-medium">Résultats</h2>

              {isAnalyzing ? (
                <Badge variant="outline" className="text-xs text-muted-foreground animate-pulse">
                  Analyse…
                </Badge>
              ) : (
                <>
                  <Badge variant="outline" className="text-xs">
                    {diffCount} différence{diffCount !== 1 ? 's' : ''}
                  </Badge>
                  {totalErrors > 0 ? (
                    <Badge
                      variant="outline"
                      className="text-orange-600 border-orange-300 text-xs"
                    >
                      {totalErrors} erreur{totalErrors !== 1 ? 's' : ''} au total
                    </Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="text-emerald-600 border-emerald-300 text-xs"
                    >
                      Aucune erreur
                    </Badge>
                  )}
                </>
              )}
            </div>

            <Legend />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ResultCard
                label="Texte 1"
                text={text1}
                diffTokens={diffTokens}
                isText1={true}
                matches={matches1}
                loading={loading1}
              />
              <ResultCard
                label="Texte 2"
                text={text2}
                diffTokens={diffTokens}
                isText1={false}
                matches={matches2}
                loading={loading2}
              />
            </div>
          </div>
        </>
      )}
    </main>
  );
}
