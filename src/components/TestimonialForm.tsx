import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

const testimonialFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  role: z.string().min(2, "Role must be at least 2 characters."),
  location: z.string().min(2, "Location must be at least 2 characters."),
  content: z.string().min(10, "Testimonial must be at least 10 characters."),
});

type TestimonialFormValues = z.infer<typeof testimonialFormSchema>;

const TestimonialForm = () => {
  const { toast } = useToast();

  const form = useForm<TestimonialFormValues>({
    resolver: zodResolver(testimonialFormSchema),
    defaultValues: {
      name: "",
      role: "",
      location: "",
      content: "",
    },
  });

  async function onSubmit(data: TestimonialFormValues) {
    try {
      const response = await fetch("/testimonial.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'An unknown error occurred.' }));
        throw new Error(errorData.error || "Network response was not ok");
      }

      const result = await response.json();

      if (result.message) {
        toast({
          title: "Testimonial Submitted!",
          description: "Thank you for your feedback. We've received your testimonial.",
        });
        form.reset();
      } else if (result.error) {
        throw new Error(result.error);
      }
    } catch (error: any) {
      toast({
        title: "Submission Failed",
        description: error.message || "There was a problem submitting your testimonial. Please try again later.",
        variant: "destructive",
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Your Role or Profession</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Investor, Homebuyer" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Your City</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Gwalior" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Your Testimonial</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell us about your experience..."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" variant="gold" className="w-full">
          Submit Testimonial
        </Button>
      </form>
    </Form>
  );
};

export default TestimonialForm;
