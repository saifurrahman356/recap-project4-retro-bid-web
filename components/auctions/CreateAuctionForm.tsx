"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createAuctionAction } from "@/lib/actions/auctionAction";

import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import {
  AuctionFormValues,
  auctionSchema,
} from "@/lib/validations/auctionValidation";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateAuctionForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AuctionFormValues>({
    resolver: zodResolver(auctionSchema),
    defaultValues: {
      title: "",
      description: "",
      startingPrice: "",
      endsAt: "",
    },
    mode: "onSubmit",
  });

  const title = useWatch({ control: control, name: "title" });
  const description = useWatch({ control: control, name: "description" });

  async function onSubmit(values: AuctionFormValues) {
    setServerError(null);
    const payload = {
      title: values.title,
      description: values.description,
      startingPriceInCents: Math.round(Number(values.startingPrice) * 100),
      endsAt: values.endsAt ? new Date(values.endsAt).toISOString() : undefined,
    };

    try {
      const auction = await createAuctionAction(payload);
      router.push("/auctions/" + auction.id);
      router.refresh();
      reset();
    } catch {
      setServerError("Unable to connect to RetroBid. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Title */}
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>

        <Input
          id="title"
          maxLength={120}
          {...register("title")}
          aria-invalid={!!errors.title}
        />

        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}

        <p className="text-xs text-muted-foreground">
          {title.length}/120 characters
        </p>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>

        <Textarea
          id="description"
          maxLength={2000}
          {...register("description")}
          aria-invalid={!!errors.description}
        />

        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}

        <p className="text-xs text-muted-foreground">
          {description.length}/2000 characters
        </p>
      </div>

      {/* Starting price */}
      <div className="space-y-2">
        <Label htmlFor="startingPrice">Starting price (€)</Label>

        <Input
          id="startingPrice"
          type="number"
          min="0.01"
          step="0.01"
          {...register("startingPrice")}
          aria-invalid={!!errors.startingPrice}
        />

        {errors.startingPrice && (
          <p className="text-sm text-destructive">
            {errors.startingPrice.message}
          </p>
        )}
      </div>

      {/* End date */}
      <div className="space-y-2">
        <Label htmlFor="endsAt">End date (optional)</Label>

        <Input
          id="endsAt"
          type="datetime-local"
          {...register("endsAt")}
          aria-invalid={!!errors.endsAt}
        />

        {errors.endsAt && (
          <p className="text-sm text-destructive">{errors.endsAt.message}</p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="text-sm text-destructive">
          {serverError}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Create Auction"}
      </Button>
    </form>
  );
}
