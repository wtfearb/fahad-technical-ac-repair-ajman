"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import {
  FACILITY_DETAILS,
  SERVICE_ITEMS,
  type ServiceName,
  buildWhatsAppUrl,
} from "@/lib/business";

export function WhatsAppEstimateSelector() {
  const [selectedService, setSelectedService] = useState<ServiceName>(
    SERVICE_ITEMS[0].name
  );
  const [area, setArea] = useState<string>("");

  const whatsappHref = buildWhatsAppUrl(selectedService, area);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
            Online Estimate Dispatch
          </p>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] mt-1">
            Request a WhatsApp Estimate
          </h2>
        </div>
        <span className="inline-flex items-center rounded-md bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#065F46] border border-[#A7F3D0] tabular-nums shrink-0">
          24/7 Active
        </span>
      </div>

      <div className="mt-4">
        <p className="text-xs font-semibold text-[#0F172A] mb-2.5">
          1. Select Service Needed
        </p>
        <div
          role="group"
          aria-label="Select service for WhatsApp estimate"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
        >
          {SERVICE_ITEMS.map((service, index) => {
            const isSelected = selectedService === service.name;
            const spanFull = index === SERVICE_ITEMS.length - 1 ? "sm:col-span-2" : "";

            return (
              <button
                key={service.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedService(service.name)}
                className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${spanFull} ${
                  isSelected
                    ? "border-[#0369A1] bg-[#F0F9FF] text-[#0F172A] ring-1 ring-[#0369A1]"
                    : "border-slate-200 bg-[#F8FAFC] text-[#334155] hover:border-slate-300 hover:bg-white"
                }`}
              >
                <span>{service.shortLabel}</span>
                {isSelected ? (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#0369A1]"
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="ajman-area-input"
          className="block text-xs font-semibold text-[#0F172A] mb-1.5"
        >
          2. Your Area in Ajman (Optional)
        </label>
        <div className="relative">
          <MapPin
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
            aria-hidden="true"
          />
          <input
            id="ajman-area-input"
            type="text"
            value={area}
            onChange={(event) => setArea(event.target.value)}
            placeholder="Enter your Ajman area or building (optional)"
            className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-500 focus:border-[#0369A1] focus:outline-none focus:ring-2 focus:ring-[#0369A1]/20"
          />
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-600">
          Selected Request
        </p>
        <p className="text-xs sm:text-sm font-medium text-[#0F172A] mt-0.5">
          {selectedService}
          {area.trim() ? ` — ${area.trim()}, Ajman` : " — Ajman"}
        </p>
      </div>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0369A1] px-4 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-[#075985] transition-colors shadow-xs"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Open WhatsApp Estimate</span>
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </a>

      <p className="mt-3 text-center text-xs text-slate-600">
        {FACILITY_DETAILS[0]} · {FACILITY_DETAILS[1]}
      </p>
    </div>
  );
}
