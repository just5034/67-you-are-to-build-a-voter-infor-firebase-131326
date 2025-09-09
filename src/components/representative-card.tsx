"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Icon } from './icons';
import { getRepresentativeSummaryAction } from '@/app/actions';
import type { Representative } from '@/types';

interface RepresentativeCardProps {
  representative: Representative;
}

export default function RepresentativeCard({ representative }: RepresentativeCardProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchSummary() {
      setIsLoading(true);
      const result = await getRepresentativeSummaryAction(representative);
      if (result.summary) {
        setSummary(result.summary);
      } else {
        setSummary("Could not generate summary.");
      }
      setIsLoading(false);
    }
    fetchSummary();
  }, [representative]);

  return (
    <Card className="flex flex-col h-full shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
            <div>
                <CardTitle className="font-headline text-xl">{representative.name}</CardTitle>
                <CardDescription>{representative.position}</CardDescription>
            </div>
          <Icon name={representative.icon} className="w-8 h-8 text-primary/70 flex-shrink-0" />
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div>
            <p className="text-sm text-muted-foreground mb-4">{representative.bio}</p>
            <h4 className="font-semibold text-sm mb-2 text-primary">AI Summary</h4>
            {isLoading ? (
                <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </div>
            ) : (
                <p className="text-sm italic border-l-2 border-accent pl-3 py-1 bg-accent/10">
                    {summary}
                </p>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
