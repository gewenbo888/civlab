"use client";

import { useApp, t } from "@/contexts/Providers";
import { PLATFORMS, PILLARS } from "@/data/spec";
import { SUBDOMAIN_FOR } from "@/components/Chrome";
import { motion } from "framer-motion";

export default function CivlabHub() {
  const { lang } = useApp();
  return (
    <>
      {/* HERO */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-16 md:pt-28 pb-16">
          <div className="font-mono text-[11px] tracking-[0.3em] text-[var(--accent)] uppercase mb-5">
            civlab · v0.1 · {lang === "zh" ? "10 个 AI 时代平台" : "10 platforms for the AI era"}
          </div>
          <h1 className="font-display text-5xl md:text-7xl xl:text-8xl leading-[1.02] tracking-tight max-w-5xl">
            {lang === "zh"
              ? "如果你今天为整个文明做产品——这十件你会先做。"
              : "If you were shipping for civilization today — ten things you'd build first."}
          </h1>
          <p className="mt-8 max-w-2xl font-body text-base md:text-lg text-[var(--ink-soft)] leading-relaxed">
            {lang === "zh"
              ? "不是创业指南。不是 AI 演示。十个独立部署的、可交互的平台——每一个针对一个文明级的认知缺口：知识压缩、未来直觉、AI 替代地图、材料图谱、失败档案、人类记忆。"
              : "Not a startup guide. Not an AI demo. Ten independently deployed, interactive platforms — each targeted at a civilization-scale cognitive gap: knowledge compression, future intuition, AI replacement maps, materials graphs, failure archives, human memory."}
          </p>
          <div className="mt-10 flex flex-wrap gap-3 font-mono text-xs">
            <a href="/platforms" className="px-5 py-2.5 border border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg)] uppercase tracking-wider transition-colors">
              {lang === "zh" ? "全部平台 →" : "All platforms →"}
            </a>
            <a href="/manifesto" className="px-5 py-2.5 border border-[var(--rule)] hover:border-[var(--accent)] uppercase tracking-wider transition-colors">
              {lang === "zh" ? "方法论" : "Manifesto"}
            </a>
          </div>
        </div>
      </section>

      {/* PLATFORM GRID */}
      <section className="border-y border-[var(--rule)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-3">{lang === "zh" ? "平台" : "Platforms"}</div>
          <h2 className="font-display text-3xl md:text-4xl mb-10">
            {lang === "zh" ? "每个独立部署。每个可交互。每个双语。" : "Each independently deployed. Each interactive. Each bilingual."}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-px bg-[var(--rule)]">
            {PLATFORMS.map((p, i) => (
              <motion.a
                key={p.id}
                href={SUBDOMAIN_FOR[p.id]}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="bg-[var(--bg)] hover:bg-[var(--bg-alt)] transition-colors p-6 flex flex-col gap-3 min-h-[15rem] group"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-3xl" style={{ color: p.hue }}>{p.glyph}</span>
                  <span className="font-mono text-[10px] tracking-wider uppercase text-[var(--ink-soft)]">{String(i+1).padStart(2,"0")}</span>
                </div>
                <h3 className="font-display text-lg leading-tight">{t(p.name, lang)}</h3>
                <p className="font-body text-[12.5px] leading-relaxed text-[var(--ink-soft)]">{t(p.oneLine, lang)}</p>
                <div className="mt-auto font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
                  {p.slug}.psyverse.fun →
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-3">{lang === "zh" ? "原则" : "Principles"}</div>
        <h2 className="font-display text-3xl md:text-4xl mb-10">
          {lang === "zh" ? "每个平台共享的五个承诺。" : "Five commitments shared across every platform."}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[var(--rule)]">
          {PILLARS.map((p, i) => (
            <div key={i} className="bg-[var(--bg)] p-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">0{i+1}</div>
              <div className="font-display text-lg mt-2">{t(p, lang)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SOVEREIGN INFRASTRUCTURE */}
      <section id="psyverse-sovereign-funnel" className="border-t border-[var(--rule)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-2">
            {lang === "zh" ? "现实主权基础设施 · 零中介抽成" : "Sovereign Infrastructure · 0% Platform Fee"}
          </div>
          <h2 className="font-display text-3xl md:text-4xl mb-4">
            {lang === "zh" ? "别再让 12% 平台抽成每月吞掉 $400+ 现金流" : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h2>
          <p className="font-body text-sm md:text-base text-[var(--ink-soft)] max-w-3xl leading-relaxed mb-8">
            {lang === "zh"
              ? "散买各类 SaaS 与 AI API 每月烧掉 $1,739 和每周 20+ 小时，但是闭源套壳平台依然锁死你的利润率。耗时 30 天实测 83 款在线工具后，第 1 步是直接把 81 套自托管 Node/CLI 源码包（$59 对比单买 $1,739 立省 $1,680）与 18 万字《现实主权》数字 OS（¥99 / $29）打包交付，支持 5 链 USDC/USDT、PayPal 与微信支付宝 0 抽成秒发。"
              : "Renting fragmented SaaS & AI APIs drains $1,739 and 20+ hours every week, however closed wrappers lock you out of your own margins. After 30 days auditing 83 live tools, step 1 is bundling all 81 self-hosted Node/CLI kits ($59 vs $1,739 — save $1,680) plus the 180k-word Reality Sovereignty Digital OS ($29) with 0%-fee 5-chain USDC/USDT, PayPal & WeChat/Alipay checkout."}
          </p>
          <div className="grid md:grid-cols-2 gap-px bg-[var(--rule)] border border-[var(--rule)]">
            <a
              href="https://psyverse.fun/pay?src=civlab&sku=master"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[var(--bg)] hover:bg-[var(--bg-alt)] p-7 transition-colors block"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
                {lang === "zh" ? "数字 OS · ¥99 / ¥199 · $29 / $49" : "DIGITAL OS · $29 / $49 · ¥99 / ¥199"}
              </div>
              <h3 className="font-display text-2xl mb-2 group-hover:text-[var(--accent)] transition-colors">
                {lang === "zh" ? "《现实主权》五卷本完整版" : "Reality Sovereignty (180k Words)"}
              </h3>
              <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">
                {lang === "zh"
                  ? "94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库，系统拆解一人工业联合体与零抽成收款架构。"
                  : "94-page vector PDF + offline Web-Book + Obsidian vault covering sovereign systems and direct settlement."}
              </p>
              <div className="mt-4 font-mono text-xs text-[var(--accent)]">
                {lang === "zh" ? "直达数字自贩机解锁 →" : "Unlock via psyverse.fun/pay →"}
              </div>
            </a>
            <a
              href="https://psyverse.fun/pay?src=civlab&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[var(--bg)] hover:bg-[var(--bg-alt)] p-7 transition-colors block"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-2)] mb-2">
                {lang === "zh" ? "生产套件 · $59 打包（原价 $1,739 立省 $1,680）" : "PRODUCTION BUNDLE · $59 VS $1,739 (SAVE $1,680)"}
              </div>
              <h3 className="font-display text-2xl mb-2 group-hover:text-[var(--accent-2)] transition-colors">
                {lang === "zh" ? "Sovereign AI Hub（83 工具 · 81 源码包）" : "Sovereign AI Hub (83 Tools · 81 Kits)"}
              </h3>
              <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">
                {lang === "zh"
                  ? "83 款在线 Base USDC x402 API 与 MCP 端点 + 81 套自托管 Node/CLI 源码包，支持 5 链 USDC/USDT 秒验解锁。"
                  : "83 live Base USDC x402 APIs & MCP endpoints plus 81 self-hosted Node/CLI kits with 5-chain USDC/USDT verification."}
              </p>
              <div className="mt-4 font-mono text-xs text-[var(--accent-2)]">
                {lang === "zh" ? "直达 $59 81 件套结账 →" : "Checkout $59 All-81-Kit Bundle →"}
              </div>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-xs text-[var(--ink-soft)]">
            <a href="https://sovereign-ai.psyverse.fun/?src=civlab" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
              {lang === "zh" ? "Sovereign AI Hub 工具总站 ↗" : "Sovereign AI Hub ↗"}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=civlab" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
              {lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}
            </a>
            <a href="https://psyverse.fun/payment?src=civlab" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
              {lang === "zh" ? "微信 · 支付宝 · Base USDC · PayPal ↗" : "WeChat · Alipay · Base USDC · PayPal ↗"}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
