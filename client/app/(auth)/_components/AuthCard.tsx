"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { APP_NAME } from "@/constants";
import { ReactNode } from "react";

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Card className="w-full max-w-lg p-6 rounded-3xl shadow-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-white">{APP_NAME}</h1>

          <CardTitle className="text-1xl text-white">{title}</CardTitle>
          <p className="text-slate-300 text-sm">{subtitle}</p>
        </CardHeader>

        <CardContent>{children}</CardContent>
      </Card>
    </div>
  );
}
