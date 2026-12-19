"use client";

import { useState } from "react";
import Link from "@/components/core/Link";
import recipes from "@/data/recipes.json";
import { Recipe } from "@/types/recipe";
import { getRecipeSlug } from "@/utils/slug";

const searchString = (recipe: Recipe) => {
  return `${recipe.title}|${recipe.tags.join(", ")}|${recipe.category}|${recipe.ingredients.map(i => i.name).join('|')}`
}

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRecipes = recipes.filter((recipe) =>
    searchString(recipe).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto p-4 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <input
          type="text"
          placeholder="Search for a recipe"
          className="w-1/2 p-2 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Link href="/recipes/new" unstyled className="px-4 py-2 bg-blue-600 text-white rounded no-underline hover:bg-blue-700 transition-colors">
          Add Recipe
        </Link>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border border-gray-300 dark:border-gray-700 p-2 text-left">Title</th>
            <th className="border border-gray-300 dark:border-gray-700 p-2 text-left">Category</th>
            <th className="border border-gray-300 dark:border-gray-700 p-2 text-left">Tags</th>
          </tr>
        </thead>
        <tbody>
          {filteredRecipes.map((recipe) => (
            <tr key={recipe.title}>
              <td className="border border-gray-300 dark:border-gray-700 p-2">
                <Link href={`/recipes/${getRecipeSlug(recipe.title)}`}>
                  {recipe.title}
                </Link>
              </td>
              <td className="border border-gray-300 dark:border-gray-700 p-2">{recipe.category}</td>
              <td className="border border-gray-300 dark:border-gray-700 p-2">{recipe.tags.join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
