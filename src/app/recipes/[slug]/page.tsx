import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Recipe } from "@/types/recipe";
import recipes from "@/data/recipes.json";
import RecipeCard from "@/components/RecipeCard";
import { getRecipeSlug } from "@/utils/slug";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const recipe = recipes.find(
    (r) => getRecipeSlug(r.title) === slug
  );
  return {
    title: recipe ? recipe.title : "Recipe Not Found",
  };
}

export async function generateStaticParams() {
  return recipes.map((recipe) => ({
    slug: getRecipeSlug(recipe.title),
  }));
}

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const recipe = recipes.find(
    (r) => getRecipeSlug(r.title) === slug
  ) as Recipe | undefined;

  if (!recipe) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto p-2 md:p-4">
      <RecipeCard recipe={recipe} />
    </div>
  );
}
