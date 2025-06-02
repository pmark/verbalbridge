"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import useLocalStorage from "@/hooks/use-local-storage";
import type { UserProfileData, PartnerProfileData } from "@/types";
import { COMMUNICATION_STYLES, PREFERRED_CHANNELS } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";
import { Save } from "lucide-react";

const userProfileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  style: z.string().min(1, "Communication style is required") as z.ZodSchema<UserProfileData['style']>,
  topicsOfInterest: z.string().optional(),
  sensitivities: z.string().optional(),
  preferredChannel: z.string().min(1, "Preferred channel is required") as z.ZodSchema<UserProfileData['preferredChannel']>,
});

const partnerProfileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  style: z.string().min(1, "Communication style is required") as z.ZodSchema<PartnerProfileData['style']>,
  topicsOfInterest: z.string().optional(),
  sensitivities: z.string().optional(),
});

const defaultUserProfile: UserProfileData = {
  name: "",
  style: "",
  topicsOfInterest: "",
  sensitivities: "",
  preferredChannel: "",
};

const defaultPartnerProfile: PartnerProfileData = {
  name: "",
  style: "",
  topicsOfInterest: "",
  sensitivities: "",
};


export default function ProfilesPage() {
  const { toast } = useToast();
  const [userProfile, setUserProfile] = useLocalStorage<UserProfileData>("userProfile", defaultUserProfile);
  const [partnerProfile, setPartnerProfile] = useLocalStorage<PartnerProfileData>("partnerProfile", defaultPartnerProfile);

  const userForm = useForm<UserProfileData>({
    resolver: zodResolver(userProfileSchema),
    defaultValues: userProfile,
    values: userProfile, // ensure form is controlled by localStorage state
  });

  const partnerForm = useForm<PartnerProfileData>({
    resolver: zodResolver(partnerProfileSchema),
    defaultValues: partnerProfile,
    values: partnerProfile, // ensure form is controlled by localStorage state
  });

  const onUserSubmit = (data: UserProfileData) => {
    setUserProfile(data);
    toast({ title: "Your Profile Updated", description: "Your communication preferences have been saved." });
  };

  const onPartnerSubmit = (data: PartnerProfileData) => {
    setPartnerProfile(data);
    toast({ title: "Partner's Profile Updated", description: "Your partner's communication preferences have been saved." });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline">Communication Profiles</h1>
      <p className="text-muted-foreground">
        Set up your and your partner&apos;s communication preferences to help the AI tailor its suggestions.
        This information is stored locally in your browser.
      </p>
      <Tabs defaultValue="user">
        <TabsList className="grid w-full grid-cols-2 md:w-1/2">
          <TabsTrigger value="user">My Profile</TabsTrigger>
          <TabsTrigger value="partner">Partner&apos;s Profile</TabsTrigger>
        </TabsList>
        <TabsContent value="user">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Your Communication Profile</CardTitle>
              <CardDescription>Tell us about your communication style and preferences.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...userForm}>
                <form onSubmit={userForm.handleSubmit(onUserSubmit)} className="space-y-8">
                  <FormField
                    control={userForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Name</FormLabel>
                        <FormControl><Input placeholder="E.g., Alex" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={userForm.control}
                    name="style"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Communication Style</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value || ""}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select your style" /></SelectTrigger></FormControl>
                          <SelectContent>
                            {COMMUNICATION_STYLES.map(style => <SelectItem key={style} value={style}>{style}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={userForm.control}
                    name="topicsOfInterest"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Topics of Interest</FormLabel>
                        <FormControl><Textarea placeholder="List topics you enjoy discussing, separated by commas or new lines..." {...field} /></FormControl>
                        <FormDescription>E.g., travel, books, future plans</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={userForm.control}
                    name="sensitivities"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Potential Sensitivities</FormLabel>
                        <FormControl><Textarea placeholder="List topics or phrases to approach with care, separated by commas or new lines..." {...field} /></FormControl>
                        <FormDescription>E.g., past experiences, specific criticisms</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={userForm.control}
                    name="preferredChannel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Preferred Communication Channel</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value || ""}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select your preferred channel" /></SelectTrigger></FormControl>
                          <SelectContent>
                            {PREFERRED_CHANNELS.map(channel => <SelectItem key={channel} value={channel}>{channel}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit"><Save className="mr-2 h-4 w-4" /> Save My Profile</Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="partner">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Partner&apos;s Communication Profile</CardTitle>
              <CardDescription>Describe your partner&apos;s communication style and preferences as you understand them.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...partnerForm}>
                <form onSubmit={partnerForm.handleSubmit(onPartnerSubmit)} className="space-y-8">
                  <FormField
                    control={partnerForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Partner&apos;s Name</FormLabel>
                        <FormControl><Input placeholder="E.g., Jamie" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={partnerForm.control}
                    name="style"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Partner&apos;s Communication Style</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value || ""}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select partner's style" /></SelectTrigger></FormControl>
                          <SelectContent>
                            {COMMUNICATION_STYLES.map(style => <SelectItem key={style} value={style}>{style}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={partnerForm.control}
                    name="topicsOfInterest"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Partner&apos;s Topics of Interest</FormLabel>
                        <FormControl><Textarea placeholder="List topics they enjoy, separated by commas or new lines..." {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={partnerForm.control}
                    name="sensitivities"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Partner&apos;s Potential Sensitivities</FormLabel>
                        <FormControl><Textarea placeholder="List topics or phrases to approach with care for them, separated by commas or new lines..." {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit"><Save className="mr-2 h-4 w-4" /> Save Partner&apos;s Profile</Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
