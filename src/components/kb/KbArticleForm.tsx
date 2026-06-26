"use client";

import React, { useState } from "react";
import { useFormStatus } from "react-dom";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { TagInput, KeywordInput } from "./TagInput";
import type { ContentStatus } from "@/lib/types";

export interface KbArticleFormProps {
  categories: { value: string; label: string }[];
  visibilityOptions: { value: string; label: string }[];
  defaultValues?: Partial<{
    title: string;
    body: string;
    categoryId: string;
    visibility: string;
    status: ContentStatus;
    tags: string[];
    keywords: string[];
  }>;
  action: (formData: FormData) => Promise<void>;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" loading={pending} disabled={pending}>
      Save Article
    </Button>
  );
}

export function KbArticleForm({
  categories,
  visibilityOptions,
  defaultValues,
  action,
}: KbArticleFormProps) {
  const [tags, setTags] = useState<string[]>(defaultValues?.tags ?? []);
  const [keywords, setKeywords] = useState<string[]>(
    defaultValues?.keywords ?? []
  );

  const handleAction = async (formData: FormData) => {
    tags.forEach((t) => formData.append("tags", t));
    keywords.forEach((k) => formData.append("keywords", k));
    await action(formData);
  };

  return (
    <Card padded={false}>
      <CardHeader title={defaultValues?.title ? "Edit Article" : "New Article"} />
      <CardBody>
        <form action={handleAction} className="flex flex-col gap-[var(--space-4)]">
          <FormField
            name="title"
            label="Title"
            type="text"
            defaultValue={defaultValues?.title}
            required
          />
          <FormField
            name="body"
            label="Body (Markdown)"
            type="textarea"
            defaultValue={defaultValues?.body}
            rows={12}
            hint="Supports Markdown formatting"
            required
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--space-4)]">
            <FormField
              name="categoryId"
              label="Category"
              type="select"
              defaultValue={defaultValues?.categoryId}
              options={categories}
            />
            <FormField
              name="visibility"
              label="Visibility"
              type="select"
              defaultValue={defaultValues?.visibility ?? "All Staff"}
              options={visibilityOptions}
            />
            <FormField
              name="status"
              label="Status"
              type="select"
              defaultValue={defaultValues?.status ?? "draft"}
              options={[
                { value: "draft", label: "Draft" },
                { value: "active", label: "Active" },
                { value: "archive", label: "Archived" },
              ]}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-4)]">
            <div className="flex flex-col gap-[var(--space-1)]">
              <label className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)]">
                Tags
              </label>
              <TagInput value={tags} onChange={setTags} name="tagIds" />
            </div>
            <div className="flex flex-col gap-[var(--space-1)]">
              <label className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)]">
                Keywords
              </label>
              <KeywordInput
                value={keywords}
                onChange={setKeywords}
                name="keywords"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <SubmitButton />
          </div>
        </form>
      </CardBody>
    </Card>
  );
}
