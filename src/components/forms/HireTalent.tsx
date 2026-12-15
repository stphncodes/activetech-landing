"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FiCheck } from "react-icons/fi";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../shadcn/ui/form";
import { Input } from "../shadcn/ui/input";
import Button from "../formComponents/Button";
import { Textarea } from "../shadcn/ui/textarea";

import {
  HireTalentFormData,
  defaultHireTalentForm,
  hireTalentFormSchema,
} from "../../constants/validators/HireTalent.validator";
import useHireTalent from "../../hooks/useHireTalent";

const fieldClass = "h-11 bg-white dark:bg-dark/40";
const labelClass = "text-sm font-semibold";

export default function HireTalentForm() {
  const form = useForm<HireTalentFormData>({
    resolver: zodResolver(hireTalentFormSchema),
    defaultValues: defaultHireTalentForm,
  });

  const { submitHireTalent, loading, error, success, reset } = useHireTalent();
  const [honeypot, setHoneypot] = useState("");

  // Reset form when submission is successful
  useEffect(() => {
    if (success) {
      form.reset();
    }
  }, [success, form]);

  const onSubmit = async (data: HireTalentFormData) => {
    await submitHireTalent(data, honeypot);
  };

  if (success) {
    return (
      <div
        role="status"
        className="flex flex-col items-center py-10 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500/15 text-green-600 dark:text-green-400">
          <FiCheck className="text-3xl" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-xl font-bold">Request received</h2>
        <p className="mt-2 max-w-[24rem] opacity-80 max-xxmd:text-sm">
          Thank you! Your request has been sent to our team. We&apos;ll get
          back to you soon.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-8 !px-6 h-11"
          onClick={reset}
        >
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6"
        noValidate
      >
        {error && (
          <div
            role="alert"
            className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-md text-sm"
          >
            {error}
          </div>
        )}

        {/* Honeypot: hidden from people, filled in by bots. */}
        <div className="hidden" aria-hidden="true">
          <label>
            Company website
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-5 mobile:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelClass}>Full name</FormLabel>
                <FormControl>
                  <Input
                    className={fieldClass}
                    placeholder="Jane Doe"
                    autoComplete="name"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="companyName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelClass}>Company</FormLabel>
                <FormControl>
                  <Input
                    className={fieldClass}
                    placeholder="Your company"
                    autoComplete="organization"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelClass}>Work email</FormLabel>
                <FormControl>
                  <Input
                    className={fieldClass}
                    type="email"
                    placeholder="jane@company.com"
                    autoComplete="email"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="telephoneNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelClass}>Phone number</FormLabel>
                <FormControl>
                  <Input
                    className={fieldClass}
                    type="tel"
                    placeholder="+234 800 000 0000"
                    autoComplete="tel"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="mobile:col-span-2">
            <FormField
              control={form.control}
              name="jobDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>
                    What do you need?
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      rows={6}
                      className="bg-white dark:bg-dark/40"
                      placeholder="Tell us about the role or project: the skills you need, team size and timeline."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <Button
          type="submit"
          loading={loading}
          className="h-12 w-full text-base"
        >
          Send request
        </Button>
        <p className="text-center text-xs opacity-60">
          We only use your details to reply to this request.
        </p>
      </form>
    </Form>
  );
}
