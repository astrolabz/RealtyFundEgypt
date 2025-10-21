
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { notFound } from "next/navigation";
import { Property } from "@/types"; // Import the Property type

async function getProperty(id: string): Promise<Property | null> {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  try {
    const res = await fetch(`${API_URL}/api/properties/${id}`, { cache: 'no-store' });
    if (!res.ok) {
        if (res.status === 404) {
            return null; // Property not found
        }
        throw new Error('Failed to fetch property');
    }
    return res.json();
  } catch (error) {
    console.error('API Fetch Error:', error);
    return null;
  }
}

export default async function PropertyDetailsPage({ params }: { params: { id: string } }) {
  const property = await getProperty(params.id);

  if (!property) {
    notFound(); // Triggers the Next.js 404 page
  }

  return (
    <div className="container mx-auto py-12">
        <div className="grid md:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="md:col-span-2">
                <div className="aspect-video bg-muted rounded-lg mb-6"></div> {/* Image gallery placeholder */}
                <h1 className="text-3xl md:text-4xl font-bold mb-2">{property.title_en}</h1>
                <p className="text-lg text-muted-foreground mb-6">{property.city}, {property.governorate}</p>

                <div className="prose prose-stone dark:prose-invert max-w-none">
                    <h2 className="text-2xl font-semibold mb-4">About this Property</h2>
                    <p>{property.description_en}</p>
                    {/* More details would go here */}
                </div>
            </div>

            {/* Sidebar */}
            <div className="md:col-span-1">
                <Card className="sticky top-24">
                    <CardHeader>
                        <CardTitle>Investment</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Funding Goal</span>
                                <span className="font-bold text-lg">EGP {property.funding_goal.toLocaleString()}</span>
                            </div>
                             <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Price per Share</span>
                                <span className="font-bold text-lg">EGP {(property as any).price_per_share.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Status</span>
                                <span className="font-semibold text-primary">{(property as any).status}</span>
                            </div>
                        </div>
                        
                        <Button size="lg" className="w-full mt-6">Invest Now</Button>

                        <div className="mt-4 text-xs text-center text-muted-foreground">
                            This is a long-term investment. Please review all documents before investing.
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
