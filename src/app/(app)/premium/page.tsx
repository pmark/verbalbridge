
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Star, Loader2 } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";
import { updateUserPremiumStatus } from "@/lib/firebase/firestore";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function PremiumPage() {
  const { user, setUser, firebaseUser } = useAuth();
  const [isUpgrading, setIsUpgrading] = useState(false);
  const { toast } = useToast();

  const handleUpgrade = async () => {
    if (!firebaseUser) {
      toast({ title: "Error", description: "You must be logged in to upgrade.", variant: "destructive" });
      return;
    }
    setIsUpgrading(true);
    try {
      await updateUserPremiumStatus(firebaseUser.uid, true);
      // Update local auth context state
      if (user) {
        setUser({ ...user, isPremium: true });
      }
      toast({ title: "Success!", description: "You are now a Premium member!", className:"bg-green-500 text-white"});
    } catch (error) {
      console.error("Upgrade error:", error);
      toast({ title: "Upgrade Failed", description: "Could not process your upgrade. Please try again.", variant: "destructive" });
    } finally {
      setIsUpgrading(false);
    }
  };


  return (
    <div className="space-y-8">
      <section className="text-center py-8">
        <h1 className="text-4xl font-headline font-bold mb-4 flex items-center justify-center">
          <Star className="w-10 h-10 mr-3 text-yellow-400 fill-yellow-400" />
          {user?.isPremium ? "You're a Premium Member!" : "Unlock Premium Features"}
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {user?.isPremium 
            ? "Enjoy full access to all Verbal Bridge tools and insights."
            : "Elevate your communication and relationship insights with our exclusive premium plan."
          }
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        <Card className="shadow-lg flex flex-col rounded-xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Free Plan</CardTitle>
            <CardDescription>Basic tools to get you started.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 flex-grow">
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-500" /> Limited AI Tool Usage (Message Suggestion, NVC Translator)
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-500" /> Basic Profile Customization
              </li>
              <li className="flex items-center opacity-50">
                <CheckCircle className="w-5 h-5 mr-2 text-muted" /> Emotional Analyzer
              </li>
              <li className="flex items-center opacity-50">
                <CheckCircle className="w-5 h-5 mr-2 text-muted" /> Incident Journal
              </li>
               <li className="flex items-center opacity-50">
                <CheckCircle className="w-5 h-5 mr-2 text-muted" /> Advanced Profile Insights
              </li>
              <li className="flex items-center opacity-50">
                <CheckCircle className="w-5 h-5 mr-2 text-muted" /> Priority Support
              </li>
            </ul>
          </CardContent>
          <div className="p-6 pt-0 mt-auto">
            <Button variant="outline" className="w-full py-3" disabled={!user?.isPremium}>
              {!user?.isPremium ? "Current Plan" : "Active on Premium"}
            </Button>
          </div>
        </Card>

        <Card className="border-primary border-2 shadow-xl flex flex-col rounded-xl ring-4 ring-primary/30">
          <CardHeader>
            <div className="flex justify-between items-center mb-2">
              <CardTitle className="font-headline text-2xl text-primary">Premium Plan</CardTitle>
              <div className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full shadow-sm">POPULAR</div>
            </div>
            <CardDescription>All features, unlimited access for enhanced growth.</CardDescription>
            <p className="text-4xl font-bold mt-4">$9.99 <span className="text-base font-normal text-muted-foreground">/ month</span></p>
          </CardHeader>
          <CardContent className="space-y-4 flex-grow">
            <ul className="space-y-3">
              <li className="flex items-center font-medium">
                <CheckCircle className="w-5 h-5 mr-2 text-primary" /> Unlimited AI Tool Usage (All Tools)
              </li>
              <li className="flex items-center font-medium">
                <CheckCircle className="w-5 h-5 mr-2 text-primary" /> Emotional Analyzer
              </li>
              <li className="flex items-center font-medium">
                <CheckCircle className="w-5 h-5 mr-2 text-primary" /> Unlimited Incident Journaling
              </li>
              <li className="flex items-center font-medium">
                <CheckCircle className="w-5 h-5 mr-2 text-primary" /> Advanced Profile Insights
              </li>
              <li className="flex items-center font-medium">
                <CheckCircle className="w-5 h-5 mr-2 text-primary" /> Priority Support
              </li>
              <li className="flex items-center font-medium">
                <CheckCircle className="w-5 h-5 mr-2 text-primary" /> Early Access to New Features
              </li>
            </ul>
          </CardContent>
          <div className="p-6 pt-0 mt-auto">
            {user?.isPremium ? (
              <Button className="w-full text-lg py-6 shadow-md" disabled>
                <CheckCircle className="w-5 h-5 mr-2 fill-green-400 text-green-400" /> You are Premium!
              </Button>
            ) : (
              <Button onClick={handleUpgrade} className="w-full text-lg py-6 shadow-md hover:shadow-lg transition-shadow" disabled={isUpgrading}>
                {isUpgrading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Star className="w-5 h-5 mr-2 fill-yellow-300 text-yellow-300" />}
                Upgrade to Premium
              </Button>
            )}
            <p className="text-xs text-muted-foreground text-center mt-3">
              {user?.isPremium ? "Thank you for your support!" : "Billed monthly. Cancel anytime (conceptually)."}
            </p>
          </div>
        </Card>
      </div>

      <Card className="rounded-xl">
        <CardHeader>
          <CardTitle className="font-headline">Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="font-semibold text-base mb-1">What payment methods do you accept?</h4>
            <p className="text-muted-foreground text-sm">This is a prototype. Real payment processing (e.g., Stripe) would be integrated here.</p>
          </div>
          <div>
            <h4 className="font-semibold text-base mb-1">Can I cancel my subscription?</h4>
            <p className="text-muted-foreground text-sm">Yes, once a real subscription system is in place, you would be able to cancel anytime.</p>
          </div>
          <div>
            <h4 className="font-semibold text-base mb-1">Is my data secure?</h4>
            <p className="text-muted-foreground text-sm">We use Firebase for authentication and data storage. Profile data is stored per user. AI interactions are processed securely.</p>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}
