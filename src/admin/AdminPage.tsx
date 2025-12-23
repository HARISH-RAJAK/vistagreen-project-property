
import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Interfaces
interface Enquiry {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  content: string;
  date: string;
}

const AdminPage = () => {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Data State
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(true);
  const [errorEnquiries, setErrorEnquiries] = useState<string | null>(null);

  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);
  const [errorTestimonials, setErrorTestimonials] = useState<string | null>(null);

  // --- AUTHENTICATION ---
  useEffect(() => {
    // Check for authentication token in local storage
    const storedAuth = localStorage.getItem("vistaGreenAdminAuth");
    if (storedAuth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    if (username === "click'n'cult" && password === "vistagreenclick'n'cult") {
      localStorage.setItem("vistaGreenAdminAuth", "true");
      setIsAuthenticated(true);
      setError(null);
    } else {
      setError("Invalid username or password.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("vistaGreenAdminAuth");
    setIsAuthenticated(false);
  };


  // --- DATA FETCHING ---
  const fetchEnquiries = async () => {
    setLoadingEnquiries(true);
    setErrorEnquiries(null);
    try {
      const response = await fetch("/enquiry.php");
      if (!response.ok) throw new Error("Failed to fetch enquiries.");
      const data = await response.json();
      setEnquiries(data);
    } catch (error: any) {
      setErrorEnquiries(error.message);
    } finally {
      setLoadingEnquiries(false);
    }
  };

  const fetchTestimonials = async () => {
    setLoadingTestimonials(true);
    setErrorTestimonials(null);
    try {
      const response = await fetch("/testimonial.php");
      if (!response.ok) throw new Error("Failed to fetch testimonials.");
      const data = await response.json();
      setTestimonials(data);
    } catch (error: any) {
      setErrorTestimonials(error.message);
    } finally {
      setLoadingTestimonials(false);
    }
  };

  // --- DATA ACTIONS ---
  const handleDeleteEnquiry = async (id: number) => {
    try {
      const response = await fetch(`/enquiry.php?id=${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete enquiry.");
      fetchEnquiries(); // Refresh
    } catch (error: any) {
      setErrorEnquiries(error.message);
    }
  };

  const handleDeleteTestimonial = async (id: number) => {
    try {
      const response = await fetch(`/testimonial.php?id=${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete testimonial.");
      fetchTestimonials(); // Refresh
    } catch (error: any) {
      setErrorTestimonials(error.message);
    }
  };

  const handleExportEnquiries = () => {
    window.location.href = "/enquiry.php?export=true";
  };


  // Fetch data only when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchEnquiries();
      fetchTestimonials();
    }
  }, [isAuthenticated]);


  // --- RENDER ---
  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle className="text-2xl">Admin Login</CardTitle>
            <CardDescription>Enter your credentials to access the admin panel.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="click'n'cult"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <Button onClick={handleLogin} className="w-full">Login</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 space-y-16">
       <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">Admin Panel</h1>
        <Button variant="outline" onClick={handleLogout}>Logout</Button>
      </div>

      {/* Enquiries Section */}
      <div>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Site Visit Requests</h2>
          <Button onClick={handleExportEnquiries}>Export to CSV</Button>
        </div>
        {loadingEnquiries ? (
          <p>Loading enquiries...</p>
        ) : errorEnquiries ? (
          <p className="text-red-500">Error: {errorEnquiries}</p>
        ) : (
          <Table>
            <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Phone</TableHead><TableHead>Message</TableHead><TableHead>Date</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
            <TableBody>
              {enquiries.length > 0 ? (
                enquiries.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.email}</TableCell>
                    <TableCell>{row.phone}</TableCell>
                    <TableCell className="max-w-xs truncate">{row.message}</TableCell>
                    <TableCell>{row.date}</TableCell>
                    <TableCell>
                      <AlertDialog>
                        <AlertDialogTrigger asChild><Button variant="destructive" size="sm">Delete</Button></AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader><AlertDialogTitle>Are you sure?</AlertDialogTitle><AlertDialogDescription>This will permanently delete the enquiry.</AlertDialogDescription></AlertDialogHeader>
                          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => handleDeleteEnquiry(row.id)} className="bg-red-500 hover:bg-red-600">Delete</AlertDialogAction></AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow><TableCell colSpan={6} className="text-center">No enquiries found.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Testimonials Section */}
      <div>
        <h2 className="text-3xl font-bold mb-8">Testimonials</h2>
        {loadingTestimonials ? (
          <p>Loading testimonials...</p>
        ) : errorTestimonials ? (
          <p className="text-red-500">Error: {errorTestimonials}</p>
        ) : (
          <Table>
            <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Role</TableHead><TableHead>Location</TableHead><TableHead>Content</TableHead><TableHead>Date</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
            <TableBody>
              {testimonials.length > 0 ? (
                testimonials.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.role}</TableCell>
                    <TableCell>{row.location}</TableCell>
                    <TableCell className="max-w-xs truncate">{row.content}</TableCell>
                    <TableCell>{row.date}</TableCell>
                    <TableCell>
                      <AlertDialog>
                        <AlertDialogTrigger asChild><Button variant="destructive" size="sm">Delete</Button></AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader><AlertDialogTitle>Are you sure?</AlertDialogTitle><AlertDialogDescription>This will permanently delete the testimonial.</AlertDialogDescription></AlertDialogHeader>
                          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => handleDeleteTestimonial(row.id)} className="bg-red-500 hover:bg-red-600">Delete</AlertDialogAction></AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow><TableCell colSpan={6} className="text-center">No testimonials found.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
