"use client";

import { useState, useEffect } from 'react';
import type { CivicData } from '@/types';
import LookupForm from '@/components/lookup-form';
import PortalView from '@/components/portal-view';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Vote } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'civiclock-data';

export default function Home() {
  const [civicData, setCivicData] = useState<CivicData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedData) {
        setCivicData(JSON.parse(savedData));
      }
    } catch (error) {
      console.error("Failed to parse civic data from localStorage", error);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSaveData = (data: CivicData) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
      setCivicData(data);
    } catch (error) {
      console.error("Failed to save civic data to localStorage", error);
    }
  };

  const handleClearData = () => {
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      setCivicData(null);
    } catch (error) {
      console.error("Failed to clear civic data from localStorage", error);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return null; // or a loading spinner for the whole page
    }
    if (civicData) {
      return <PortalView data={civicData} onClear={handleClearData} />;
    }
    return <LookupForm onSave={handleSaveData} />;
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-4xl mx-auto">
        <Card className="w-full mb-8 border-primary/20 shadow-lg">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center gap-4 mb-2">
              <Vote className="w-10 h-10 text-primary" />
              <h1 className="text-4xl font-headline font-bold text-primary">
                CivicLock
              </h1>
            </div>
            <p className="text-muted-foreground font-body">
              Your personal portal for local election information.
            </p>
          </CardHeader>
        </Card>
        {renderContent()}
      </div>
    </main>
  );
}
