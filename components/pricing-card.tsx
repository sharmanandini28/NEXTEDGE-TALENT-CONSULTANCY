import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface PricingCardProps {
  title: string
  price: string
  period?: string
  description: string
  features: string[]
  buttonText: string
  buttonHref: string
  highlighted?: boolean
  badge?: string
}

export function PricingCard({
  title,
  price,
  period,
  description,
  features,
  buttonText,
  buttonHref,
  highlighted = false,
  badge,
}: PricingCardProps) {
  return (
    <Card
      className={cn(
        "relative border-border/60 transition-all duration-300 hover:shadow-lg",
        highlighted && "border-primary shadow-lg shadow-primary/10"
      )}
    >
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
            {badge}
          </span>
        </div>
      )}
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <span className="text-4xl font-bold text-foreground">{price}</span>
          {period && (
            <span className="text-muted-foreground ml-1">/{period}</span>
          )}
        </div>

        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Check className="h-3 w-3 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>

        <Button
          className={cn("w-full", !highlighted && "variant-outline")}
          variant={highlighted ? "default" : "outline"}
          asChild
        >
          <Link href={buttonHref}>{buttonText}</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
