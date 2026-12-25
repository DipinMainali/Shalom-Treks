import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { requireAdminRole } from "@/server/auth/admin-session";
import {
  getPersistedWhatsAppLogs,
  whatsappService,
} from "@/server/integrations/whatsapp/whatsapp-service";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { AdminNav } from "@/components/layout/admin-nav";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Bot,
  MessageCircle,
  CheckCircle2,
  Users,
  ShieldAlert,
} from "lucide-react";

interface AdminMessagesPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: AdminMessagesPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: getAdminCopy(locale).messages.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function AdminMessagesPage({
  params,
}: AdminMessagesPageProps) {
  const { locale: rawLocale } = await params;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/messages`,
    "messages:read",
  );
  const messages = getMessages(locale);
  const copy = getAdminCopy(locale);
  const isHe = locale === "he";

  const persistedLogs = await getPersistedWhatsAppLogs();
  const auditLogs =
    persistedLogs.length > 0 ? persistedLogs : whatsappService.getAuditLog();
  const metaLiveConfigured = Boolean(
    process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID,
  );

  const totalDispatched = auditLogs.length;
  const uniqueRecipients = new Set(auditLogs.map((log) => log.to)).size;
  const templatesCount = new Set(auditLogs.map((log) => log.templateName)).size;

  return (
    <div className="admin-page min-h-screen pb-16">
      <AdminNav
        locale={locale}
        activeTab="messages"
        role={admin.role}
        messages={messages}
      />

      <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Metrics Row */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="surface-card border-0">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.messages.automatedTriggers}
                </span>
                <p className="mt-1 font-mono text-2xl font-black text-[var(--navy)]">
                  {totalDispatched}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--ice-blue)] p-2.5 text-[var(--navy)]">
                <Bot className="size-5" />
              </div>
            </CardContent>
          </Card>

          <Card className="surface-card border-0">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.messages.activeTemplates}
                </span>
                <p className="mt-1 font-mono text-2xl font-black text-[var(--mountain-blue)]">
                  {templatesCount}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--glacier)]/18 p-2.5 text-[var(--mountain-blue)]">
                <CheckCircle2 className="size-5" />
              </div>
            </CardContent>
          </Card>

          <Card className="surface-card border-0">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.messages.uniqueTrekkers}
                </span>
                <p className="mt-1 font-mono text-2xl font-black text-[var(--navy)]">
                  {uniqueRecipients}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--navy)] p-2.5 text-[var(--glacier-highlight)]">
                <Users className="size-5" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Honest Provider Mode Banner */}
        <div className="mb-8 flex items-center gap-2.5 rounded-2xl border border-[var(--status-pending-border)] bg-[var(--status-pending-bg)] p-4 text-xs text-[var(--navy)]">
          <ShieldAlert className="size-4 shrink-0 text-[var(--mountain-blue)]" />
          <span className="font-semibold">
            {metaLiveConfigured
              ? copy.messages.metaActiveTitle
              : copy.messages.auditModeTitle}
          </span>
          <span>
            {metaLiveConfigured
              ? copy.messages.metaActiveDesc
              : copy.messages.auditModeDesc}
          </span>
        </div>

        {/* Audit Log Table */}
        <div className="admin-table overflow-hidden rounded-3xl border">
          <div className="border-border/70 flex flex-wrap items-center justify-between gap-2 border-b px-6 py-4">
            <h2 className="text-base font-bold text-[var(--navy)]">
              {copy.messages.tableTitle} ({auditLogs.length})
            </h2>
            <div className="text-foreground/60 text-xs">
              {copy.messages.storeBadge}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead className="border-border/70 bg-muted/40 text-foreground/75 border-b text-xs font-semibold tracking-wider uppercase">
                <tr>
                  <th scope="col" className="px-6 py-3.5">
                    {copy.messages.headers.recipientPhone}
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    {copy.messages.headers.triggerEvent}
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    {copy.messages.headers.templateContent}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-center">
                    {copy.messages.headers.provider}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-center">
                    {copy.messages.headers.status}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-end">
                    {copy.messages.headers.action}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-border/60 divide-y">
                {auditLogs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-foreground/60 px-6 py-10 text-center"
                    >
                      {copy.common.noRecords}
                    </td>
                  </tr>
                ) : (
                  auditLogs.map((log) => {
                    const waUrl = `https://wa.me/${log.to.replace(/[^0-9]/g, "")}`;
                    const providerMode =
                      log.provider === "META_CLOUD"
                        ? "META_CLOUD"
                        : "AUDIT_MODE";
                    const statusLabel =
                      copy.messages.statuses[log.status] || log.status;

                    return (
                      <tr key={log.id} className="hover:bg-muted/20">
                        <td className="px-6 py-4 align-top">
                          <span className="font-semibold text-[var(--navy)]">
                            {log.recipientName}
                          </span>
                          <div className="text-foreground/70 font-mono text-xs">
                            {log.to}
                          </div>
                          <span className="text-foreground/50 block text-[11px]">
                            {new Intl.DateTimeFormat(isHe ? "he-IL" : "en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            }).format(new Date(log.timestamp))}
                          </span>
                        </td>

                        <td className="px-6 py-4 align-top">
                          <Badge variant="outline" className="font-mono text-xs">
                            {log.trigger}
                          </Badge>
                        </td>

                        <td className="px-6 py-4 align-top">
                          <span className="text-foreground/60 block font-mono text-[11px] font-bold">
                            {copy.messages.templatePrefix} {log.templateName}
                          </span>
                          <p className="text-foreground/80 mt-1 max-w-md text-xs leading-relaxed">
                            {log.bodyPreview}
                          </p>
                        </td>

                        <td className="px-6 py-4 text-center align-top">
                          <Badge
                            variant={
                              providerMode === "META_CLOUD"
                                ? "success"
                                : "secondary"
                            }
                            className="font-mono text-[10px]"
                          >
                            {copy.messages.providers[providerMode]}
                          </Badge>
                        </td>

                        <td className="px-6 py-4 text-center align-top">
                          {log.status === "FAILED" ? (
                            <Badge variant="destructive">{statusLabel}</Badge>
                          ) : log.status === "SENT_MOCK" ? (
                            <Badge
                              variant="outline"
                              className="border-[var(--status-pending-border)] bg-[var(--status-pending-bg)] text-[var(--status-pending-text)]"
                            >
                              {statusLabel}
                            </Badge>
                          ) : (
                            <Badge
                              variant="outline"
                              className="border-[var(--status-confirmed-border)] bg-[var(--status-confirmed-bg)] text-[var(--status-confirmed-text)]"
                            >
                              {statusLabel}
                            </Badge>
                          )}
                        </td>

                        <td className="px-6 py-4 text-end align-top">
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--cloud-white)] px-3 py-1.5 text-xs font-bold text-[var(--deep-ocean)] transition-colors hover:border-[var(--glacier)] hover:bg-[var(--ice-blue)]"
                          >
                            <MessageCircle className="size-3.5 text-[var(--mountain-blue)]" />
                            <span>{copy.messages.openChatBtn}</span>
                          </a>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
