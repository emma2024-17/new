// study-schedule-generator.ts
'use server';

/**
 * @fileOverview Generates a personalized study schedule based on user inputs.
 *
 * - generateStudySchedule - A function that generates a study schedule.
 * - StudyScheduleInput - The input type for the generateStudySchedule function.
 * - StudyScheduleOutput - The return type for the generateStudySchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudyScheduleInputSchema = z.object({
  subjects: z
    .string()
    .describe('List of subjects to study, separated by commas.'),
  availableTime: z
    .string()
    .describe(
      'The amount of time available for studying each day, e.g., 3 hours.'
    ),
  examDates: z
    .string()
    .describe(
      'The dates of the exams for each subject, separated by commas, e.g., Math-2024-05-15, Physics-2024-05-22.'
    ),
});
export type StudyScheduleInput = z.infer<typeof StudyScheduleInputSchema>;

const StudyScheduleOutputSchema = z.object({
  schedule: z.string().describe('The generated study schedule.'),
});
export type StudyScheduleOutput = z.infer<typeof StudyScheduleOutputSchema>;

export async function generateStudySchedule(
  input: StudyScheduleInput
): Promise<StudyScheduleOutput> {
  return studyScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studySchedulePrompt',
  input: {schema: StudyScheduleInputSchema},
  output: {schema: StudyScheduleOutputSchema},
  prompt: `You are an expert study schedule generator.

  Based on the subjects, available study time, and exam dates, generate a personalized study schedule with specific tasks and timings.

  Subjects: {{{subjects}}}
  Available Time: {{{availableTime}}}
  Exam Dates: {{{examDates}}}

  The study schedule should be well-organized and easy to follow.
  `,
});

const studyScheduleFlow = ai.defineFlow(
  {
    name: 'studyScheduleFlow',
    inputSchema: StudyScheduleInputSchema,
    outputSchema: StudyScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
