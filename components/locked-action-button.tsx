"use client"

import { Button, type ButtonProps } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Lock } from "lucide-react"
import Link from "next/link"

interface LockedActionButtonProps extends Omit<ButtonProps, "onClick"> {
  isLocked?: boolean
  lockedText?: string
  lockedTooltip?: string
  unlockHref?: string
  children: React.ReactNode
  onClick?: () => void
}

export function LockedActionButton({
  isLocked = false,
  lockedText,
  lockedTooltip = "Login and activate membership to unlock",
  unlockHref = "/register/candidate",
  children,
  onClick,
  ...props
}: LockedActionButtonProps) {
  if (isLocked) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              {...props}
              variant="secondary"
              className="cursor-not-allowed opacity-80"
              disabled
            >
              <Lock className="h-4 w-4 mr-2" />
              {lockedText || children}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{lockedTooltip}</p>
            <Link
              href={unlockHref}
              className="text-primary underline text-xs block mt-1"
            >
              Unlock now
            </Link>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }

  return (
    <Button {...props} onClick={onClick}>
      {children}
    </Button>
  )
}
