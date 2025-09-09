"use client";

import type { CivicData } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Trash2, Save, ArrowLeft } from 'lucide-react';
import RepresentativeCard from './representative-card';

interface PortalViewProps {
  data: CivicData;
  onClear?: () => void;
  onSave?: () => void;
}

export default function PortalView({ data, onClear, onSave }: PortalViewProps) {
  return (
    <div className="space-y-8">
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-2xl font-headline">
            <MapPin className="text-primary" />
            Your Polling Place
          </CardTitle>
          <CardDescription>For address: {data.address}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-lg font-semibold">{data.pollingPlace.name}</p>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{data.pollingPlace.address}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{data.pollingPlace.hours}</span>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-2xl font-bold font-headline mb-4 text-primary">Your Representatives</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.representatives.map((rep) => (
            <RepresentativeCard key={rep.name} representative={rep} />
          ))}
        </div>
      </div>

      {(onClear || onSave) && (
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          {onSave && (
            <Button
              onClick={onSave}
              className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90"
              size="lg"
            >
              <Save className="mr-2 h-4 w-4" /> Save My Information
            </Button>
          )}
          {onClear && (
            <Button
              onClick={onClear}
              variant="outline"
              className="w-full sm:w-auto"
              size="lg"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Look up a different address
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
