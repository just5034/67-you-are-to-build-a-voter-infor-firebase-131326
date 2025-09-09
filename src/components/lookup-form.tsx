"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';

import type { CivicData } from '@/types';
import { findDataForAddress } from '@/data/mock-data';
import { validateAddressAction } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, MapPin, Search, Terminal } from 'lucide-react';
import PortalView from './portal-view';
import { useToast } from '@/hooks/use-toast';

const FormSchema = z.object({
  address: z.string().min(10, {
    message: 'Please enter a more complete address.',
  }),
});

interface LookupFormProps {
  onSave: (data: CivicData) => void;
}

export default function LookupForm({ onSave }: LookupFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [lookupResult, setLookupResult] = useState<CivicData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      address: '',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setError(null);
    setLookupResult(null);

    const validationResult = await validateAddressAction(data.address);

    if (validationResult.error || !validationResult.isValid || !validationResult.correctedAddress) {
      const errorMessage = validationResult.error || 'The address could not be validated. Please try again with a different format.';
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Address Invalid",
        description: errorMessage,
      });
      setIsLoading(false);
      return;
    }
    
    const civicData = findDataForAddress(validationResult.correctedAddress);

    if (civicData) {
      setLookupResult(civicData);
    } else {
      const notFoundMessage = "We couldn't find any election information for that address. Please check the address and try again. (Hint: try '123 Main St, Anytown, CA 90210')";
      setError(notFoundMessage);
      toast({
        variant: "destructive",
        title: "Information Not Found",
        description: notFoundMessage,
      });
    }

    setIsLoading(false);
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-headline">
          <MapPin className="text-primary" />
          Find Your Information
        </CardTitle>
        <CardDescription>
          Enter your residential address to find your polling place and local representatives.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Address</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 123 Main St, Anytown, CA 90210" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Search />
              )}
              Look Up Information
            </Button>
          </form>
        </Form>
        <AnimatePresence>
          {error && (
             <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6"
            >
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Lookup Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
        {lookupResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 pt-8 border-t"
          >
            <h2 className="text-2xl font-bold text-center mb-4 text-primary font-headline">Your Civic Information</h2>
            <PortalView
              data={lookupResult}
              onSave={() => onSave(lookupResult)}
            />
          </motion.div>
        )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
