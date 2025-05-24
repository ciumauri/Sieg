"use client"

import { cn } from "@/lib/utils"

interface StepperProps {
  steps: string[]
  currentStep: number
}

export function FamilyStepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div
            key={step}
            className={cn("flex flex-col items-center", index === steps.length - 1 ? "flex-1" : "flex-1 relative")}
          >
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                currentStep > index
                  ? "bg-indigo-600 text-white"
                  : currentStep === index
                    ? "bg-indigo-100 text-indigo-700 border-2 border-indigo-600"
                    : "bg-gray-100 text-gray-400",
              )}
            >
              {index + 1}
            </div>
            <div className="text-xs mt-2 text-center">{step}</div>

            {index < steps.length - 1 && (
              <div
                className={cn(
                  "absolute top-4 left-1/2 w-full h-0.5",
                  currentStep > index ? "bg-indigo-600" : "bg-gray-200",
                )}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
