"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input"; // Added import
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, ClipboardCopy, Check } from "lucide-react";
import useLocalStorage from "@/hooks/use-local-storage";
import type { UserProfileData, PartnerProfileData, CommunicationPreferencesData } from "@/types";
import { ISSUE_TYPES } from "@/lib/constants";
import { suggestMessage, type MessageSuggestionInput, type MessageSuggestionOutput } from "@/ai/flows/message-suggestion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const messageSuggestionFormSchema = z.object({
  issueType: z.string().min(1, "Issue type is required"),
  customUserStyle: z.string().optional(),
  customUserTopics: z.string().optional(),
  customUserSensitivities: z.string().optional(),
  customPartnerStyle: z.string().optional(),
  customPartnerTopics: z.string().optional(),
  customPartnerSensitivities: z.string().optional(),
});

type MessageSuggestionFormValues = z.infer<typeof messageSuggestionFormSchema>;

const defaultUserProfile: UserProfileData = { name: "", style: "", topicsOfInterest: "", sensitivities: "", preferredChannel: "" };
const defaultPartnerProfile: PartnerProfileData = { name: "", style: "", topicsOfInterest: "", sensitivities: "" };

// Helper to parse text area into string array
const parseTopicsOrSensitivities = (text?: string): string[] => {
  if (!text) return [];
  return text.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
};

export default function MessageSuggestionPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<MessageSuggestionOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [userProfile] = useLocalStorage<UserProfileData>("userProfile", defaultUserProfile);
  const [partnerProfile] = useLocalStorage<PartnerProfileData>("partnerProfile", defaultPartnerProfile);

  const form = useForm<MessageSuggestionFormValues>({
    resolver: zodResolver(messageSuggestionFormSchema),
    defaultValues: {
      issueType: "",
      customUserStyle: userProfile.style || "",
      customUserTopics: userProfile.topicsOfInterest || "",
      customUserSensitivities: userProfile.sensitivities || "",
      customPartnerStyle: partnerProfile.style || "",
      customPartnerTopics: partnerProfile.topicsOfInterest || "",
      customPartnerSensitivities: partnerProfile.sensitivities || "",
    },
  });
  
  useEffect(() => {
    form.reset({
      issueType: form.getValues("issueType") || "", // keep selected issue type
      customUserStyle: userProfile.style || "",
      customUserTopics: userProfile.topicsOfInterest || "",
      customUserSensitivities: userProfile.sensitivities || "",
      customPartnerStyle: partnerProfile.style || "",
      customPartnerTopics: partnerProfile.topicsOfInterest || "",
      customPartnerSensitivities: partnerProfile.sensitivities || "",
    });
  }, [userProfile, partnerProfile, form]);


  const onSubmit = async (data: MessageSuggestionFormValues) => {
    setIsLoading(true);
    setAiResponse(null);
    setError(null);
    setCopied(false);

    const userPrefs: CommunicationPreferencesData = {
      style: data.customUserStyle || userProfile.style || "Neutral",
      topicsOfInterest: parseTopicsOrSensitivities(data.customUserTopics || userProfile.topicsOfInterest),
      sensitivities: parseTopicsOrSensitivities(data.customUserSensitivities || userProfile.sensitivities),
    };

    const partnerPrefs: CommunicationPreferencesData = {
      style: data.customPartnerStyle || partnerProfile.style || "Neutral",
      topicsOfInterest: parseTopicsOrSensitivities(data.customPartnerTopics || partnerProfile.topicsOfInterest),
      sensitivities: parseTopicsOrSensitivities(data.customPartnerSensitivities || partnerProfile.sensitivities),
    };
    
    const input: MessageSuggestionInput = {
      userPreference: {
        style: userPrefs.style,
        topicsOfInterest: userPrefs.topicsOfInterest,
        sensitivities: userPrefs.sensitivities,
      },
      partnerPreference: {
        style: partnerPrefs.style,
        topicsOfInterest: partnerPrefs.topicsOfInterest,
        sensitivities: partnerPrefs.sensitivities,
      },
      issueType: data.issueType,
    };

    try {
      const result = await suggestMessage(input);
      setAiResponse(result);
    } catch (e) {
      setError("Failed to generate message suggestion. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (aiResponse?.suggestedMessage) {
      navigator.clipboard.writeText(aiResponse.suggestedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline">AI Message Suggester</h1>
      <p className="text-muted-foreground">
        Get help crafting conversation starters that are mindful of NVC principles and individual communication preferences.
        Preferences are loaded from your saved profiles but can be temporarily overridden below.
      </p>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Craft Your Message Prompt</CardTitle>
          <CardDescription>Specify the context for the AI to generate a message.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="issueType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Issue Type / Topic of Conversation</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select an issue type" /></SelectTrigger></FormControl>
                      <SelectContent>
                        {ISSUE_TYPES.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold font-headline">Your Preferences (Override)</h3>
                  <FormField control={form.control} name="customUserStyle" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Communication Style</FormLabel>
                      <FormControl><Input placeholder={userProfile.style || "E.g., Direct"} {...field} /></FormControl>
                    </FormItem>
                  )}/>
                  <FormField control={form.control} name="customUserTopics" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Topics of Interest</FormLabel>
                      <FormControl><Textarea placeholder={userProfile.topicsOfInterest || "E.g., travel, books (comma/newline separated)"} {...field} /></FormControl>
                    </FormItem>
                  )}/>
                  <FormField control={form.control} name="customUserSensitivities" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Sensitivities</FormLabel>
                      <FormControl><Textarea placeholder={userProfile.sensitivities || "E.g., finances, past job (comma/newline separated)"} {...field} /></FormControl>
                    </FormItem>
                  )}/>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold font-headline">Partner&apos;s Preferences (Override)</h3>
                  <FormField control={form.control} name="customPartnerStyle" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Partner&apos;s Communication Style</FormLabel>
                      <FormControl><Input placeholder={partnerProfile.style || "E.g., Indirect"} {...field} /></FormControl>
                    </FormItem>
                  )}/>
                  <FormField control={form.control} name="customPartnerTopics" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Partner&apos;s Topics of Interest</FormLabel>
                      <FormControl><Textarea placeholder={partnerProfile.topicsOfInterest || "E.g., movies, cooking (comma/newline separated)"} {...field} /></FormControl>
                    </FormItem>
                  )}/>
                  <FormField control={form.control} name="customPartnerSensitivities" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Partner&apos;s Sensitivities</FormLabel>
                      <FormControl><Textarea placeholder={partnerProfile.sensitivities || "E.g., family, work stress (comma/newline separated)"} {...field} /></FormControl>
                    </FormItem>
                  )}/>
                </div>
              </div>
              
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Generate Suggestion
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
            <CardTitle className="font-headline">AI Generated Suggestion</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="prose dark:prose-invert bg-muted p-4 rounded-md relative">
              <p>{aiResponse.suggestedMessage}</p>
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2"
                onClick={handleCopy}
                aria-label="Copy message"
              >
                {copied ? <Check className="h-4 w-4 text-green-500" /> : <ClipboardCopy className="h-4 w-4" />}
              </Button>
            </div>
            {aiResponse.nvcExplanation && (
              <div>
                <h4 className="font-semibold mb-2">NVC Explanation:</h4>
                <p className="text-sm text-muted-foreground">{aiResponse.nvcExplanation}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
