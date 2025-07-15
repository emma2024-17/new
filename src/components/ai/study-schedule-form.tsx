'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { generateStudySchedule, StudyScheduleInput } from '@/ai/flows/study-schedule-generator'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import { Loader2 } from 'lucide-react'
import { Card, CardContent } from '../ui/card'

const formSchema = z.object({
  subjects: z.string().min(1, 'Please enter at least one subject.'),
  availableTime: z.string().min(1, 'Please enter your available time.'),
  examDates: z.string().min(1, 'Please enter exam dates.'),
})

export default function StudyScheduleForm() {
  const [schedule, setSchedule] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subjects: '',
      availableTime: '',
      examDates: '',
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    setSchedule('')
    try {
      const result = await generateStudySchedule(values as StudyScheduleInput)
      setSchedule(result.schedule)
    } catch (error) {
      console.error('Error generating schedule:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate study schedule. Please try again.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="subjects"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Subjects</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Math, Physics, Chemistry" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="availableTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Available Time per Day</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 3 hours" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="examDates"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Exam Dates</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Math-2024-12-15, Physics-2024-12-22" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Schedule
          </Button>
        </form>
      </Form>
      {schedule && (
        <Card>
          <CardContent className="p-4">
            <h3 className="font-headline text-lg mb-2">Your AI-Generated Study Schedule</h3>
            <pre className="whitespace-pre-wrap font-code text-sm bg-muted p-4 rounded-lg">{schedule}</pre>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
