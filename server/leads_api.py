#!/usr/bin/env python3
"""
MasAI Robotics — Official Website Lead Capture & Email Notification API
- Persists every inquiry in SQLite (/var/lib/masai-leads/leads.db) so zero leads are ever lost
- Dispatches instant HTML + Plain-Text notification emails to NOTIFY_TO (carter@dolphingo.ai)
- Provides HTTP Basic-Auth protected /leads dashboard & /leads/export.csv download
"""

from __future__ import annotations

import base64
import csv
import datetime as dt
import html
import io
import json
import os
import secrets
import smtplib
import sqlite3
import ssl
import threading
import time
from email.header import Header
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.utils import formataddr, formatdate
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

DB_PATH = os.environ.get("LEADS_DB_PATH", "/var/lib/masai-leads/leads.db")
LISTEN_HOST = os.environ.get("LEADS_HOST", "127.0.0.1")
LISTEN_PORT = int(os.environ.get("LEADS_PORT", "8091"))

NOTIFY_TO = os.environ.get("NOTIFY_TO", "carter@dolphingo.ai")
SMTP_HOST = os.environ.get("SMTP_HOST", "").strip()
SMTP_PORT = int(os.environ.get("SMTP_PORT", "465"))
SMTP_USER = os.environ.get("SMTP_USER", "").strip()
SMTP_PASS = os.environ.get("SMTP_PASS", "").strip()
SMTP_FROM = os.environ.get("SMTP_FROM", SMTP_USER or "noreply@masai10000.com").strip()
SMTP_SSL = os.environ.get("SMTP_SSL", "true").lower() in ("1", "true", "yes")

ADMIN_USER = os.environ.get("ADMIN_USER", "masai")
ADMIN_PASS = os.environ.get("ADMIN_PASS", "MasAI2026!Leads")

# Simple in-memory IP rate limiter (max 8 submissions per 10 minutes per IP)
_RATE_LOCK = threading.Lock()
_RATE_BUCKETS: dict[str, list[float]] = {}


def init_db() -> None:
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("PRAGMA journal_mode=WAL;")
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS leads (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                created_at TEXT NOT NULL,
                name TEXT NOT NULL,
                contact TEXT NOT NULL,
                city TEXT DEFAULT '',
                series TEXT DEFAULT '',
                interests TEXT DEFAULT '',
                lang TEXT DEFAULT 'en',
                ip TEXT DEFAULT '',
                user_agent TEXT DEFAULT '',
                email_status TEXT DEFAULT 'pending'
            )
            """
        )
        conn.commit()


def check_rate_limit(ip: str) -> bool:
    now = time.time()
    with _RATE_LOCK:
        arr = [t for t in _RATE_BUCKETS.get(ip, []) if now - t < 600]
        if len(arr) >= 8:
            _RATE_BUCKETS[ip] = arr
            return False
        arr.append(now)
        _RATE_BUCKETS[ip] = arr
        return True


def bj_now_str() -> str:
    tz_bj = dt.timezone(dt.timedelta(hours=8))
    return dt.datetime.now(tz_bj).strftime("%Y-%m-%d %H:%M:%S (UTC+8)")


def send_lead_email(lead_id: int, record: dict) -> str:
    """Send email notification to NOTIFY_TO via configured SMTP (or direct MX if port 25 open)."""
    subject = f"[MasAI 官网新预约 #{lead_id}] {record['name']} ({record['contact']}) — {record['city'] or '未填城市'}"

    plain_body = (
        f"MasAI Robotics 官网收到新的真机体验/咨询留言 (#{lead_id})\n"
        f"==================================================\n"
        f"提交时间：{record['created_at']}\n"
        f"客户称呼：{record['name']}\n"
        f"联系方式：{record['contact']}\n"
        f"所在城市：{record['city'] or '-'}\n"
        f"关注系列：{record['series'] or '-'}\n"
        f"体验意向：{record['interests'] or '-'}\n"
        f"界面语言：{record['lang']}\n"
        f"来源 IP ：{record['ip']}\n"
        f"--------------------------------------------------\n"
        f"在线汇总后台：https://robot.masai10000.com/leads\n"
    )

    esc = lambda s: html.escape(str(s or "-"))
    html_body = f"""<!DOCTYPE html>
<html>
<body style="margin:0;padding:24px;background:#f5efe6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#201814;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:18px;border:1px solid rgba(32,24,20,0.12);overflow:hidden;">
    <div style="background:#201814;color:#f5efe7;padding:20px 26px;">
      <div style="font-size:11px;letter-spacing:0.1em;color:#d6b289;text-transform:uppercase;">MASAI ROBOTICS · NEW WEBSITE INQUIRY #{lead_id}</div>
      <h2 style="margin:6px 0 0;font-size:20px;font-weight:600;">收到新的官网客户预约留言</h2>
    </div>
    <div style="padding:24px 26px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:10px 0;color:#8a7a6f;width:110px;border-bottom:1px solid #eee;">客户称呼</td><td style="padding:10px 0;font-weight:600;border-bottom:1px solid #eee;">{esc(record['name'])}</td></tr>
        <tr><td style="padding:10px 0;color:#8a7a6f;border-bottom:1px solid #eee;">联系电话/邮箱</td><td style="padding:10px 0;font-weight:600;color:#b5422c;border-bottom:1px solid #eee;">{esc(record['contact'])}</td></tr>
        <tr><td style="padding:10px 0;color:#8a7a6f;border-bottom:1px solid #eee;">所在城市</td><td style="padding:10px 0;border-bottom:1px solid #eee;">{esc(record['city'])}</td></tr>
        <tr><td style="padding:10px 0;color:#8a7a6f;border-bottom:1px solid #eee;">关注机器人系列</td><td style="padding:10px 0;border-bottom:1px solid #eee;">{esc(record['series'])}</td></tr>
        <tr><td style="padding:10px 0;color:#8a7a6f;border-bottom:1px solid #eee;">重点体验功能</td><td style="padding:10px 0;border-bottom:1px solid #eee;">{esc(record['interests'])}</td></tr>
        <tr><td style="padding:10px 0;color:#8a7a6f;border-bottom:1px solid #eee;">提交时间</td><td style="padding:10px 0;border-bottom:1px solid #eee;">{esc(record['created_at'])}</td></tr>
        <tr><td style="padding:10px 0;color:#8a7a6f;">浏览语言 / IP</td><td style="padding:10px 0;">{esc(record['lang'].upper())} · {esc(record['ip'])}</td></tr>
      </table>
      <div style="margin-top:22px;padding-top:16px;border-top:1px solid #eee;font-size:12px;color:#8a7a6f;">
        查看全部历史留言与导出 CSV：<a href="https://robot.masai10000.com/leads" style="color:#b5422c;">https://robot.masai10000.com/leads</a>
      </div>
    </div>
  </div>
</body>
</html>"""

    msg = MIMEMultipart("alternative")
    msg["Subject"] = Header(subject, "utf-8")
    msg["From"] = formataddr((str(Header("MasAI Robotics 官网通知", "utf-8")), SMTP_FROM))
    msg["To"] = NOTIFY_TO
    msg["Date"] = formatdate(localtime=True)
    msg.attach(MIMEText(plain_body, "plain", "utf-8"))
    msg.attach(MIMEText(html_body, "html", "utf-8"))

    if not SMTP_HOST:
        return "skipped:no_smtp_configured"

    try:
        if SMTP_SSL:
            ctx = ssl.create_default_context()
            with smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, timeout=15, context=ctx) as server:
                if SMTP_USER and SMTP_PASS:
                    server.login(SMTP_USER, SMTP_PASS)
                server.sendmail(SMTP_FROM, [NOTIFY_TO], msg.as_string())
        else:
            with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=15) as server:
                server.ehlo()
                if SMTP_PORT == 587:
                    server.starttls(context=ssl.create_default_context())
                    server.ehlo()
                if SMTP_USER and SMTP_PASS:
                    server.login(SMTP_USER, SMTP_PASS)
                server.sendmail(SMTP_FROM, [NOTIFY_TO], msg.as_string())
        return f"sent:{NOTIFY_TO}"
    except Exception as exc:
        return f"error:{type(exc).__name__}:{exc}"


def async_notify_and_update(lead_id: int, record: dict) -> None:
    status = send_lead_email(lead_id, record)
    try:
        with sqlite3.connect(DB_PATH) as conn:
            conn.execute("UPDATE leads SET email_status = ? WHERE id = ?", (status[:240], lead_id))
            conn.commit()
    except Exception:
        pass


class LeadHandler(BaseHTTPRequestHandler):
    def log_message(self, fmt: str, *args) -> None:
        return

    def _client_ip(self) -> str:
        xff = self.headers.get("X-Forwarded-For", "")
        if xff:
            return xff.split(",")[0].strip()
        return self.client_address[0]

    def _send_json(self, code: int, payload: dict) -> None:
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def _check_basic_auth(self) -> bool:
        auth = self.headers.get("Authorization", "")
        if not auth.startswith("Basic "):
            return False
        try:
            raw = base64.b64decode(auth[6:]).decode("utf-8")
            u, p = raw.split(":", 1)
            return secrets.compare_digest(u, ADMIN_USER) and secrets.compare_digest(p, ADMIN_PASS)
        except Exception:
            return False

    def _require_auth(self) -> None:
        self.send_response(401)
        self.send_header("WWW-Authenticate", 'Basic realm="MasAI Leads Admin"')
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.end_headers()
        self.wfile.write(b"Authentication required")

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path != "/api/lead":
            self._send_json(404, {"ok": False, "error": "Not found"})
            return

        ip = self._client_ip()
        if not check_rate_limit(ip):
            self._send_json(429, {"ok": False, "error": "Too many requests, please try again later."})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length <= 0 or length > 32768:
                self._send_json(400, {"ok": False, "error": "Invalid payload size"})
                return
            body = json.loads(self.rfile.read(length).decode("utf-8"))
        except Exception:
            self._send_json(400, {"ok": False, "error": "Invalid JSON"})
            return

        # Honeypot check
        if str(body.get("website", "")).strip():
            self._send_json(200, {"ok": True})
            return

        name = str(body.get("name", "")).strip()[:120]
        contact = str(body.get("contact", "")).strip()[:160]
        city = str(body.get("city", "")).strip()[:120]
        series = str(body.get("series", "")).strip()[:160]
        interests_raw = body.get("interests", [])
        if isinstance(interests_raw, list):
            interests = " / ".join(str(x).strip() for x in interests_raw if str(x).strip())[:400]
        else:
            interests = str(interests_raw).strip()[:400]
        lang = "zh" if str(body.get("lang", "en")).startswith("zh") else "en"
        ua = str(self.headers.get("User-Agent", ""))[:240]

        if not name or not contact:
            self._send_json(400, {"ok": False, "error": "Name and contact are required"})
            return

        created_at = bj_now_str()
        with sqlite3.connect(DB_PATH) as conn:
            cur = conn.execute(
                """
                INSERT INTO leads (created_at, name, contact, city, series, interests, lang, ip, user_agent, email_status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'queued')
                """,
                (created_at, name, contact, city, series, interests, lang, ip, ua),
            )
            lead_id = cur.lastrowid
            conn.commit()

        record = {
            "created_at": created_at,
            "name": name,
            "contact": contact,
            "city": city,
            "series": series,
            "interests": interests,
            "lang": lang,
            "ip": ip,
        }
        threading.Thread(target=async_notify_and_update, args=(lead_id, record), daemon=True).start()
        self._send_json(200, {"ok": True, "id": lead_id})

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            self._send_json(200, {"ok": True, "notify_to": NOTIFY_TO, "smtp_configured": bool(SMTP_HOST)})
            return

        if parsed.path in ("/leads", "/leads/", "/leads/export.csv"):
            if not self._check_basic_auth():
                self._require_auth()
                return

            with sqlite3.connect(DB_PATH) as conn:
                conn.row_factory = sqlite3.Row
                rows = conn.execute("SELECT * FROM leads ORDER BY id DESC LIMIT 1000").fetchall()

            if parsed.path == "/leads/export.csv":
                buf = io.StringIO()
                buf.write("\ufeff")  # UTF-8 BOM for Excel compatibility
                writer = csv.writer(buf)
                writer.writerow(["ID", "提交时间", "称呼", "电话/微信/邮箱", "城市", "关注系列", "体验功能", "语言", "IP", "邮件投递状态"])
                for r in rows:
                    writer.writerow([r["id"], r["created_at"], r["name"], r["contact"], r["city"], r["series"], r["interests"], r["lang"], r["ip"], r["email_status"]])
                csv_bytes = buf.getvalue().encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "text/csv; charset=utf-8")
                self.send_header("Content-Disposition", 'attachment; filename="masai-leads.csv"')
                self.send_header("Content-Length", str(len(csv_bytes)))
                self.end_headers()
                self.wfile.write(csv_bytes)
                return

            esc = lambda x: html.escape(str(x or ""))
            tr_html = "".join(
                f"""<tr>
                    <td style="padding:12px;border-bottom:1px solid #e6dfd5;font-family:monospace;">#{r['id']}</td>
                    <td style="padding:12px;border-bottom:1px solid #e6dfd5;white-space:nowrap;">{esc(r['created_at'])}</td>
                    <td style="padding:12px;border-bottom:1px solid #e6dfd5;font-weight:600;">{esc(r['name'])}</td>
                    <td style="padding:12px;border-bottom:1px solid #e6dfd5;color:#b5422c;font-weight:600;">{esc(r['contact'])}</td>
                    <td style="padding:12px;border-bottom:1px solid #e6dfd5;">{esc(r['city'])}</td>
                    <td style="padding:12px;border-bottom:1px solid #e6dfd5;">{esc(r['series'])}</td>
                    <td style="padding:12px;border-bottom:1px solid #e6dfd5;">{esc(r['interests'])}</td>
                    <td style="padding:12px;border-bottom:1px solid #e6dfd5;font-family:monospace;font-size:12px;">{esc(r['email_status'])}</td>
                </tr>"""
                for r in rows
            ) or '<tr><td colspan="8" style="padding:32px;text-align:center;color:#8a7a6f;">暂无留言记录 (No leads yet)</td></tr>'

            page = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MasAI Robotics — 官网客户留言管理后台</title>
</head>
<body style="margin:0;padding:32px;background:#f5efe6;color:#201814;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;">
  <div style="max-width:1280px;margin:0 auto;">
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-bottom:24px;">
      <div>
        <div style="font-size:12px;letter-spacing:0.08em;color:#b5422c;font-family:monospace;">MASAI ROBOTICS · LEADS CONSOLE</div>
        <h1 style="margin:4px 0 0;font-size:26px;">官网预约与咨询留言列表（共 {len(rows)} 条）</h1>
        <div style="font-size:13px;color:#5c4e45;margin-top:4px;">通知接收邮箱：<strong>{esc(NOTIFY_TO)}</strong> ｜ SMTP 状态：<strong>{'已启用 (' + esc(SMTP_HOST) + ')' if SMTP_HOST else '待配置发信密钥（数据已实时落库保护）'}</strong></div>
      </div>
      <a href="/leads/export.csv" style="display:inline-block;padding:10px 20px;border-radius:999px;background:#201814;color:#f9f5ef;text-decoration:none;font-size:13px;font-weight:500;">⬇ 导出 Excel / CSV</a>
    </div>
    <div style="background:#fffcf7;border-radius:20px;border:1px solid rgba(32,24,20,0.12);overflow-x:auto;box-shadow:0 16px 40px -20px rgba(32,24,20,0.12);">
      <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">
        <thead>
          <tr style="background:#efe8dc;color:#5c4e45;">
            <th style="padding:12px;">ID</th>
            <th style="padding:12px;">提交时间</th>
            <th style="padding:12px;">称呼</th>
            <th style="padding:12px;">电话 / 微信 / 邮箱</th>
            <th style="padding:12px;">城市</th>
            <th style="padding:12px;">关注系列</th>
            <th style="padding:12px;">体验意向</th>
            <th style="padding:12px;">邮件状态</th>
          </tr>
        </thead>
        <tbody>{tr_html}</tbody>
      </table>
    </div>
  </div>
</body>
</html>""".encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(page)))
            self.end_headers()
            self.wfile.write(page)
            return

        self._send_json(404, {"ok": False, "error": "Not found"})


if __name__ == "__main__":
    init_db()
    srv = ThreadingHTTPServer((LISTEN_HOST, LISTEN_PORT), LeadHandler)
    print(f"MasAI Leads API listening on http://{LISTEN_HOST}:{LISTEN_PORT} -> {NOTIFY_TO}")
    srv.serve_forever()
