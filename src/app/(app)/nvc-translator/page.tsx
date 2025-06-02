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
import { Loader2, Sparkles, ClipboardCopy, Check, Percent } from "lucide-react";
import { nvcTranslateAndScore, type NVCTranslateAndScoreInput, type NVCTranslateAndScoreOutput } from "@/ai/flows/nvc-translation-and-scoring";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";

const nvcTranslatorFormSchema = z.object({
  situationContext: z.string().min(10, "Please provide some context for the situation (min. 10 characters)."),
  intendedResponse: z.string().min(5, "Please enter your intended response (min. 5 characters)."),
});

type NvcTranslatorFormValues = z.infer<typeof nvcTranslatorFormSchema>;

export default function NvcTranslatorPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<NVCTranslateAndScoreOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedTranslation, setCopiedTranslation] = useState(false);

  const form = useForm<NvcTranslatorFormValues>({
    resolver: zodResolver(nvcTranslatorFormSchema),
    defaultValues: {
      situationContext: "",
      intendedResponse: "",
    },
  });

  const onSubmit = async (data: NvcTranslatorFormValues) => {
    setIsLoading(true);
    setAiResponse(null);
    setError(null);
    setCopiedTranslation(false);

    const input: NVCTranslateAndScoreInput = {
      situationContext: data.situationContext,
      intendedResponse: data.intendedResponse,
    };

    try {
      const result = await nvcTranslateAndScore(input);
      setAiResponse(result);
    } catch (e) {
      setError("Failed to process NVC translation. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopyTranslation = () => {
    if (aiResponse?.nvcTranslation) {
      navigator.clipboard.writeText(aiResponse.nvcTranslation);
      setCopiedTranslation(true);
      setTimeout(() => setCopiedTranslation(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline">NVC Translator & Scorer</h1>
      <p className="text-muted-foreground">
        Translate your intended response into Nonviolent Communication (NVC) language.
        The AI will also score your original response based on NVC principles.
      </p>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Input Your Situation</CardTitle>
          <CardDescription>Describe the context and your intended response.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="situationContext"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Situation Context</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe the situation briefly. E.g., 'My partner forgot our anniversary.'"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="intendedResponse"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Intended Response</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="How you initially thought of responding. E.g., 'You always forget important things!'"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Translate & Score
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
            <CardTitle className="font-headline">NVC Analysis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center">
                NVC Translation
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-2"
                  onClick={handleCopyTranslation}
                  aria-label="Copy translation"
                >
                  {copiedTranslation ? <Check className="h-4 w-4 text-green-500" /> : <ClipboardCopy className="h-4 w-4" />}
                </Button>
              </h3>
              <div className="prose dark:prose-invert bg-muted p-4 rounded-md">
                <p>{aiResponse.nvcTranslation}</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center">Original Response NVC Score: {aiResponse.nvcScore}% <Percent className="ml-1 h-5 w-5 text-primary"/></h3>
              <Progress value={aiResponse.nvcScore} className="w-full" />
              <p className="text-sm text-muted-foreground mt-2">{aiResponse.nvcExplanation}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
