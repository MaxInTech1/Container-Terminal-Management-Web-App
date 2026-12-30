// One page serves all 12 operations: /operations/lift_on, /operations/move, etc.
// The list of URLs is generated from the Operation enum in lib/operations.ts.
import { notFound } from "next/navigation"

import { OperationScreen } from "@/components/operation-screen"
import { allOperations, fromOperationSlug } from "@/lib/operations"
import { sampleOperations } from "@/lib/yard-data"

export function generateStaticParams() {
  return allOperations.map((operation) => ({
    operation: operation.toLowerCase(),
  }))
}

export default async function OperationPage({
  params,
}: {
  params: Promise<{ operation: string }>
}) {
  const { operation: slug } = await params
  const operation = fromOperationSlug(slug)
  if (!operation) {
    notFound()
  }

  return (
    <OperationScreen
      operation={operation}
      initialOperations={sampleOperations.filter(
        (record) => record.operation === operation
      )}
    />
  )
}
