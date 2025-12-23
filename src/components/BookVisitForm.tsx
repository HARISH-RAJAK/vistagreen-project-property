import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const BookVisitForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback({ type: "", message: "" });

    try {
      const response = await fetch("/enquiry.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const result = await response.json();

      if (result.message) {
        setFeedback({ type: "success", message: "Your request has been submitted successfully!" });
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else if (result.error) {
        setFeedback({ type: "error", message: `An error occurred: ${result.error}` });
      }
    } catch (error) {
      setFeedback({ type: "error", message: "There was a problem submitting your request. Please try again later." });
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Full Name
        </label>
        <Input id="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} required />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email Address
        </label>
        <Input id="email" type="email" placeholder="Enter your email address" value={formData.email} onChange={handleChange} required />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
          Phone Number
        </label>
        <Input id="phone" type="tel" placeholder="Enter your phone number" value={formData.phone} onChange={handleChange} required />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
          Message (Optional)
        </label>
        <Textarea id="message" placeholder="Any specific questions or requests?" value={formData.message} onChange={handleChange} />
      </div>
      {feedback.message && (
        <div className={`p-4 rounded-md text-sm ${feedback.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
          {feedback.message}
        </div>
      )}
      <div className="flex justify-end">
        <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
          Submit Request
        </Button>
      </div>
    </form>
  );
};

export default BookVisitForm;
