'use client';

import { useRef } from 'react';
import { ClipboardPaste, X, ArrowLeftRight } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface Props {
  label: string;
  value: string;
  onChange: (v: string) => void;
  wordCount: number;
  charCount: number;
  showSwap?: boolean;
  onSwap?: () => void;
}

export function TextPanel({
  label,
  value,
  onChange,
  wordCount,
  charCount,
  showSwap,
  onSwap,
}: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (!text) return;
      onChange(text);
      toast.success('Collé depuis le presse-papier');
      textareaRef.current?.focus();
    } catch {
      toast.error('Accès au presse-papier refusé');
    }
  };

  const handleClear = () => {
    onChange('');
    textareaRef.current?.focus();
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between min-h-7">
        <label className="text-sm font-medium">{label}</label>
        <div className="flex items-center gap-0.5">
          {showSwap && (
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-muted-foreground hover:text-foreground"
              onClick={onSwap}
              title="Échanger les textes"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
            </Button>
          )}
          <Button
            size="icon"
            variant="ghost"
            className="h-7 w-7 text-muted-foreground hover:text-foreground"
            onClick={handlePaste}
            title="Coller depuis le presse-papier"
          >
            <ClipboardPaste className="h-3.5 w-3.5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className={cn(
              'h-7 w-7 text-muted-foreground hover:text-foreground transition-opacity',
              value ? 'opacity-100' : 'opacity-0 pointer-events-none'
            )}
            onClick={handleClear}
            title="Effacer"
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <Textarea
        ref={textareaRef}
        placeholder={`Collez ou saisissez le ${label.toLowerCase()}…`}
        className="h-48 resize-none font-mono text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      <div className="flex items-center gap-3 text-xs text-muted-foreground tabular-nums">
        <span>{charCount} car.</span>
        <span>{wordCount} mot{wordCount !== 1 ? 's' : ''}</span>
      </div>
    </div>
  );
}
