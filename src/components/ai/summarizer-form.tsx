'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { summarizeContent, SummarizeContentInput } from '@/ai/flows/ai-content-summarizer'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import { Loader2 } from 'lucide-react'
import { Card, CardContent } from '../ui/card'

const formSchema = z.object({
  content: z.string().min(10, 'Please enter at least 10 characters to summarize.'),
})

export default function SummarizerForm() {
  const [summary, setSummary] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: '',
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    setSummary('')
    try {
      const result = await summarizeContent(values as SummarizeContentInput)
      setSummary(result.summary)
    } catch (error) {
      console.error('Error generating summary:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate summary. Please try again.',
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
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Content to Summarize</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Paste text or a URL here..."
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Summarize
          </Button>
        </form>
      </Form>
      {summary && (
        <Card>
          <CardContent className="p-4">
            <h3 className="font-headline text-lg mb-2">Summary</h3>
            <p className="whitespace-pre-wrap text-sm">{summary}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
