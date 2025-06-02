"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, User, Users } from "lucide-react";
import { analyzeEmotionalPerspectives, type EmotionalPerspectiveAnalysisInput, type EmotionalPerspectiveAnalysisOutput } from "@/ai/flows/emotional-perspective-analysis";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const emotionalAnalyzerFormSchema = z.object({
  conversationDescription: z.string().min(50, "Please provide a detailed description of the conversation (min. 50 characters)."),
});

type EmotionalAnalyzerFormValues = z.infer<typeof emotionalAnalyzerFormSchema>;

export default function EmotionalAnalyzerPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<EmotionalPerspectiveAnalysisOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<EmotionalAnalyzerFormValues>({
    resolver: zodResolver(emotionalAnalyzerFormSchema),
    defaultValues: {
      conversationDescription: "",
    },
  });

  const onSubmit = async (data: EmotionalAnalyzerFormValues) => {
    setIsLoading(true);
    setAiResponse(null);
    setError(null);

    const input: EmotionalPerspectiveAnalysisInput = {
      conversationDescription: data.conversationDescription,
    };

    try {
      const result = await analyzeEmotionalPerspectives(input);
      setAiResponse(result);
    } catch (e) {
      setError("Failed to analyze emotional perspectives. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline">Emotional Perspective Analyzer</h1>
      <p className="text-muted-foreground">
        Describe a past conversation to understand the emotional perspectives of each partner involved.
        This tool helps you gain insights into feelings, motivations, and underlying needs.
      </p>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Describe the Conversation</CardTitle>
          <CardDescription>
            Provide as much detail as possible, including what was said, tone, and context.
            Refer to participants as &quot;Partner A&quot; and &quot;Partner B&quot; for clarity in the analysis.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="conversationDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Conversation Details</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="E.g., 'Partner A said they felt overwhelmed with chores. Partner B responded that they are also busy...'"
                        className="min-h-[200px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Analyze Perspectives
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {aiResponse && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Emotional Perspective Analysis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold flex items-center"><User className="mr-2 h-5 w-5 text-primary" /> Partner A&apos;s Perspective</h3>
              <div className="prose dark:prose-invert bg-muted p-4 rounded-md">
                <p>{aiResponse.partnerAEmotionalPerspective}</p>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold flex items-center"><Users className="mr-2 h-5 w-5 text-accent" /> Partner B&apos;s Perspective</h3>
              <div className="prose dark:prose-invert bg-muted p-4 rounded-md">
                <p>{aiResponse.partnerBEmotionalPerspective}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
