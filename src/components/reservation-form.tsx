"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CalendarIcon, Clock, Users, Sparkles, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { suggestReservationTimesAction } from '@/app/actions';
import type { SuggestOptimalReservationTimesOutput } from '@/ai/flows/suggest-optimal-reservation-times';

const reservationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  partySize: z.coerce.number().min(1, "Party size must be at least 1 person.").max(12, "For parties larger than 12, please call us."),
  date: z.date({ required_error: 'A date is required.' }),
  time: z.string({ required_error: 'A time is required.' }),
});

const timeSlots = Array.from({ length: 14 }, (_, i) => {
    const hour = 11 + i;
    return [`${hour}:00`, `${hour}:30`];
}).flat().slice(0, -1);


export function ReservationForm() {
  const { toast } = useToast();
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<SuggestOptimalReservationTimesOutput | null>(null);

  const form = useForm<z.infer<typeof reservationSchema>>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: '',
      email: '',
      partySize: 2,
    },
  });

  async function handleSuggestTimes() {
    const { date, partySize, time } = form.getValues();
    if (!date || !partySize || !time) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please select a date, party size, and preferred time to get suggestions.",
      });
      return;
    }

    setIsAiLoading(true);
    setAiSuggestions(null);

    const result = await suggestReservationTimesAction({
      date: format(date, "yyyy-MM-dd"),
      partySize: partySize,
      preferredTime: time,
    });

    setIsAiLoading(false);

    if (result.success && result.data) {
      setAiSuggestions(result.data);
       toast({
        title: "AI Suggestions Ready!",
        description: "We found some optimal times for you.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    }
  }

  function onSubmit(values: z.infer<typeof reservationSchema>) {
    console.log(values);
    toast({
      title: "Reservation Submitted!",
      description: `Thank you, ${values.name}! We've sent a confirmation to ${values.email}.`,
    });
    form.reset();
    setAiSuggestions(null);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                    <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                    <Input placeholder="you@example.com" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Date</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          'w-full pl-3 text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                      >
                        {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="partySize"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Party Size</FormLabel>
                <Select onValueChange={(value) => field.onChange(Number(value))} defaultValue={String(field.value)}>
                  <FormControl>
                    <SelectTrigger>
                      <Users className="mr-2 h-4 w-4 opacity-50" />
                      <SelectValue placeholder="Select party size" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((size) => (
                      <SelectItem key={size} value={String(size)}>
                        {size} {size > 1 ? 'people' : 'person'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferred Time</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <Clock className="mr-2 h-4 w-4 opacity-50" />
                      <SelectValue placeholder="Select a time" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>{time}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <div>
          <Button type="button" variant="outline" className="w-full" onClick={handleSuggestTimes} disabled={isAiLoading}>
            {isAiLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Suggest Optimal Times with AI
          </Button>
        </div>

        {aiSuggestions && (
          <div className="p-4 bg-primary/10 rounded-lg space-y-3 animate-in fade-in-50">
            <h4 className="font-semibold font-headline">AI Suggestions</h4>
            <p className="text-sm text-muted-foreground">{aiSuggestions.reasoning}</p>
            <div className="flex flex-wrap gap-2">
              {aiSuggestions.suggestedTimes.map((time) => (
                <Button key={time} variant="secondary" size="sm" onClick={() => form.setValue('time', time, { shouldValidate: true })}>
                  {time}
                </Button>
              ))}
            </div>
          </div>
        )}

        <Button type="submit" className="w-full" size="lg" disabled={form.formState.isSubmitting}>
           {form.formState.isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Book Your Table
        </Button>
      </form>
    </Form>
  );
}
