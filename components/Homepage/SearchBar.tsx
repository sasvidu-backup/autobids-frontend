"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex gap-2 bg-white rounded-lg p-2">
        <div className="flex-1 flex">
          <Input
            placeholder="Search by make, model, or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-0 focus-visible:ring-0 text-gray-900"
          />
        </div>
        <Button size="lg" className="px-8">
          <Search className="h-5 w-5 mr-2" />
          Search
        </Button>
      </div>
    </div>
  )
}