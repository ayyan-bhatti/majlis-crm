import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Welcome = () => (
  <Card className="overflow-hidden">
    <div
      className="h-28 bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(to top, rgba(20,33,61,0.85), rgba(20,33,61,0.15)), url(https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=70&auto=format&fit=crop)",
      }}
      role="img"
      aria-label="The Dubai skyline at sunrise"
    />
    <CardHeader className="px-4">
      <CardTitle>Welcome to Majlis CRM</CardTitle>
    </CardHeader>
    <CardContent className="px-4">
      <p className="text-sm mb-4">
        Contacts, companies, deals, tasks and notes for businesses in Dubai and
        across the UAE, with values in AED.
      </p>
      <p className="text-sm mb-4">
        This demo runs on sample data, so you can explore and change anything.
        It resets when you reload the page.
      </p>
      <p className="text-xs text-muted-foreground">
        Built on the open-source{" "}
        <a
          href="https://github.com/marmelab/atomic-crm"
          className="underline hover:no-underline"
        >
          Atomic CRM
        </a>{" "}
        (MIT).
      </p>
    </CardContent>
  </Card>
);
