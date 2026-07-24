"use client";

import * as React from "react";
import { Calculator } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { formatNaira } from "@/lib/utils";

export function MortgageCalculator({ price }: { price: number }) {
  const [downPaymentPercent, setDownPaymentPercent] = React.useState(20);
  const [interestRate, setInterestRate] = React.useState(21);
  const [tenorYears, setTenorYears] = React.useState(15);

  const downPayment = (price * downPaymentPercent) / 100;
  const principal = price - downPayment;
  const monthlyRate = interestRate / 100 / 12;
  const numPayments = tenorYears * 12;
  const monthlyPayment =
    monthlyRate === 0
      ? principal / numPayments
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
        (Math.pow(1 + monthlyRate, numPayments) - 1);
  const totalPayment = monthlyPayment * numPayments;
  const totalInterest = totalPayment - principal;

  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
      <div className="mb-5 flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-display text-base font-semibold text-navy-900">Mortgage Calculator</h3>
          <p className="text-xs text-muted-foreground">Estimate your monthly repayment</p>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <Label>Down Payment</Label>
            <span className="font-semibold text-navy-900">{downPaymentPercent}% · {formatNaira(downPayment, { compact: true })}</span>
          </div>
          <Slider
            min={5}
            max={80}
            step={5}
            value={[downPaymentPercent]}
            onValueChange={([v]) => setDownPaymentPercent(v)}
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <Label>Interest Rate (Annual)</Label>
            <span className="font-semibold text-navy-900">{interestRate}%</span>
          </div>
          <Slider min={5} max={30} step={0.5} value={[interestRate]} onValueChange={([v]) => setInterestRate(v)} />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <Label>Loan Tenor</Label>
            <span className="font-semibold text-navy-900">{tenorYears} years</span>
          </div>
          <Slider min={1} max={25} step={1} value={[tenorYears]} onValueChange={([v]) => setTenorYears(v)} />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl bg-navy-50/70 p-4">
        <div>
          <p className="text-xs text-muted-foreground">Monthly Payment</p>
          <p className="mt-0.5 font-display text-lg font-bold text-navy-950">
            {formatNaira(Math.max(monthlyPayment, 0), { compact: true })}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Loan Principal</p>
          <p className="mt-0.5 font-display text-lg font-bold text-navy-950">{formatNaira(principal, { compact: true })}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Total Interest</p>
          <p className="mt-0.5 font-display text-lg font-bold text-navy-950">
            {formatNaira(Math.max(totalInterest, 0), { compact: true })}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Total Repayment</p>
          <p className="mt-0.5 font-display text-lg font-bold text-navy-950">
            {formatNaira(Math.max(totalPayment, 0), { compact: true })}
          </p>
        </div>
      </div>
      <p className="mt-3 text-[0.7rem] text-muted-foreground">
        Estimate only. Actual mortgage terms vary by lender and eligibility.
      </p>
    </div>
  );
}
