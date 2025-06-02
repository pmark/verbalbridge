
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Star } from "lucide-react";
import Link from "next/link";

export default function PremiumPage() {
  return (
    <div className="space-y-8">
      <section className="text-center py-8">
        <h1 className="text-4xl font-headline font-bold mb-4 flex items-center justify-center">
          <Star className="w-10 h-10 mr-3 text-yellow-400 fill-yellow-400" />
          Unlock Premium Features
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Elevate your communication and relationship insights with our exclusive premium plan.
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
                <CheckCircle className="w-5 h-5 mr-2 text-green-500" /> Limited AI Tool Usage
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-500" /> Basic Profile Customization
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-500" /> Incident Journal (Up to 5 entries)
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
            <Button variant="outline" className="w-full py-3" disabled>
              Currently Active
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
                <CheckCircle className="w-5 h-5 mr-2 text-primary" /> Unlimited AI Tool Usage
              </li>
              <li className="flex items-center font-medium">
                <CheckCircle className="w-5 h-5 mr-2 text-primary" /> Advanced Profile Insights
              </li>
              <li className="flex items-center font-medium">
                <CheckCircle className="w-5 h-5 mr-2 text-primary" /> Unlimited Incident Journaling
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
            <Button className="w-full text-lg py-6 shadow-md hover:shadow-lg transition-shadow">
              <Star className="w-5 h-5 mr-2 fill-yellow-300 text-yellow-300" /> Upgrade to Premium
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Billed monthly. Cancel anytime.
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
            <p className="text-muted-foreground text-sm">We plan to accept all major credit cards once payment processing is integrated. Currently, this page is a placeholder.</p>
          </div>
          <div>
            <h4 className="font-semibold text-base mb-1">Can I cancel my subscription?</h4>
            <p className="text-muted-foreground text-sm">Yes, you will be able to cancel your subscription at any time from your account settings once the feature is live.</p>
          </div>
          <div>
            <h4 className="font-semibold text-base mb-1">How does the AI help improve communication?</h4>
            <p className="text-muted-foreground text-sm">Our AI tools analyze communication patterns, suggest NVC-aligned phrasing, and help you understand emotional perspectives to foster more empathetic and effective dialogue between partners.</p>
          </div>
          <div>
            <h4 className="font-semibold text-base mb-1">Is my data secure?</h4>
            <p className="text-muted-foreground text-sm">We take data privacy seriously. Profile and incident data are stored locally in your browser. AI interactions are processed securely. Please review our (future) privacy policy for more details.</p>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}
