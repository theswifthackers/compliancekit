import type { Metadata } from "next"
import { GeneratorApp } from "@/components/generator/generator-app"

export const metadata: Metadata = { title: "Create documents" }

export default function GeneratorPage() { return <GeneratorApp /> }
