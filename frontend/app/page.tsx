
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Property } from "@/types"; // Import the Property type

async function getProperties(): Promise<Property[]> {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  try {
    const res = await fetch(`${API_URL}/api/properties`, { cache: 'no-store' });
    if (!res.ok) {
      console.error("Failed to fetch properties, status:", res.status);
      return [];
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('API Fetch Error:', error);
    return [];
  }
}

export default async function HomePage() {
  const properties: Property[] = await getProperties();

  return (
    <div className="container mx-auto py-12">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          Invest in Egypt's Future
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Browse our curated selection of real estate opportunities and be part of the growth.
        </p>
      </section>

      {properties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((prop: Property) => (
            <Card key={prop.id} className="flex flex-col">
              <CardHeader>
                <CardTitle>{prop.title_en || prop.title_ar}</CardTitle>
                <CardDescription>{prop.city}, {prop.governorate}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="aspect-video bg-muted rounded-md mb-4"></div> {/* Placeholder for an image */}
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {prop.description_en || prop.description_ar}
                </p>
              </CardContent>
              <CardFooter className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-semibold">Funding Goal</p>
                  <p className="text-lg font-bold text-primary">EGP {prop.funding_goal.toLocaleString()}</p>
                </div>
                <Button asChild>
                  <Link href={`/properties/${prop.id}`}>View Details</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed rounded-lg">
            <h2 className="text-xl font-medium text-muted-foreground">No Properties Found</h2>
            <p className="mt-2 text-sm text-muted-foreground">Check back later for new investment opportunities.</p>
        </div>
      )}
    </div>
  );
}
