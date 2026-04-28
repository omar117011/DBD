import fs from 'node:fs'
import path from 'node:path'
import http from 'node:http'
import { fileURLToPath } from 'node:url'
import { appendAutomationLog, appendRow, SHEET_NAMES, updateRowByLeadId } from './netlify/functions/_shared/googleSheets.mjs'
import { triggerAutomation } from './netlify/functions/_shared/automation.mjs'
import {
  AUTOMATION_HEADERS,
  buildSubmissionRecord,
  DIAGNOSIS_HEADERS,
  LEADS_HEADERS,
  RAW_HEADERS,
} from './netlify/functions/_shared/assessmentSubmission.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const distDir = path.join(__dirname, 'dist')

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
}

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  })
  response.end(JSON.stringify(body))
}

function sendText(response, statusCode, body) {
  response.writeHead(statusCode, {
    'content-type': 'text/plain; charset=utf-8',
    'cache-control': 'no-store',
  })
  response.end(body)
}

async function readJsonBody(request) {
  const chunks = []
  for await (const chunk of request) chunks.push(chunk)
  const rawBody = Buffer.concat(chunks).toString('utf8')
  if (!rawBody) return {}

  try {
    return JSON.parse(rawBody)
  } catch {
    throw new Error('INVALID_JSON_BODY')
  }
}

async function handleAssessmentSubmit(request, response) {
  try {
    const payload = await readJsonBody(request)
    const submission = buildSubmissionRecord(payload)

    await appendRow(SHEET_NAMES.leads, LEADS_HEADERS, submission.leadsRow)
    await appendRow(SHEET_NAMES.rawAnswers, RAW_HEADERS, submission.rawAnswersRow)
    await appendRow(SHEET_NAMES.diagnosis, DIAGNOSIS_HEADERS, submission.diagnosisRow)
    await appendAutomationLog(submission.automationLogRow, AUTOMATION_HEADERS)

    const automationResult = await triggerAutomation('assessment_submitted', {
      lead_id: submission.meta.leadId,
      created_at_utc: submission.meta.createdAtUtc,
      phone_whatsapp_full: submission.leadsRow.phone_whatsapp_full,
      clinic_name: submission.answers.clinic_name,
      person_name: submission.answers.person_name,
      country: submission.answers.country,
      city: submission.answers.city,
      scores: submission.scores,
      diagnosis: submission.diagnosis,
      support_recommendation: submission.supportRecommendation,
      recommended_course: submission.solutionSet.course,
      recommended_bundle: submission.solutionSet.bundle,
      recommended_consultation: submission.solutionSet.consultation,
    })

    return sendJson(response, 200, {
      success: true,
      lead_id: submission.meta.leadId,
      overall_score: submission.scores.overall,
      weakest_area: submission.diagnosis.weakestLabel,
      whatsapp_status: automationResult.queued ? 'queued' : 'pending',
    })
  } catch (error) {
    if (error.message === 'ASSESSMENT_VALIDATION_FAILED') {
      return sendJson(response, 422, {
        success: false,
        error: error.message,
        details: error.details || [],
      })
    }

    return sendJson(response, 500, {
      success: false,
      error: error.message || 'UNEXPECTED_SERVER_ERROR',
    })
  }
}

async function handleReportRegister(request, response) {
  try {
    const payload = await readJsonBody(request)
    const leadId = String(payload.lead_id || '').trim()

    if (!leadId) {
      return sendJson(response, 422, { success: false, error: 'lead_id is required' })
    }

    await updateRowByLeadId(SHEET_NAMES.leads, leadId, {
      report_pdf_url: payload.report_pdf_url || '',
      report_status: payload.report_status || 'ready',
      last_contact_at: new Date().toISOString(),
    })

    await appendAutomationLog({
      log_id: `${leadId}-report-${Date.now()}`,
      lead_id: leadId,
      event_type: 'report_registered',
      channel: 'system',
      template_name: '',
      payload_json: JSON.stringify(payload),
      status: 'created',
      provider_message_id: '',
      created_at: new Date().toISOString(),
      sent_at: '',
      error_message: '',
    }, AUTOMATION_HEADERS)

    await triggerAutomation('report_registered', payload)
    return sendJson(response, 200, { success: true, lead_id: leadId })
  } catch (error) {
    return sendJson(response, 500, {
      success: false,
      error: error.message || 'UNEXPECTED_SERVER_ERROR',
    })
  }
}

async function handleWhatsappStatus(request, response) {
  try {
    const payload = await readJsonBody(request)
    const leadId = String(payload.lead_id || '').trim()

    await appendAutomationLog({
      log_id: `${leadId || 'unknown'}-whatsapp-${Date.now()}`,
      lead_id: leadId,
      event_type: 'whatsapp_status_callback',
      channel: 'whatsapp',
      template_name: payload.template_name || '',
      payload_json: JSON.stringify(payload),
      status: payload.status || 'received',
      provider_message_id: payload.provider_message_id || '',
      created_at: new Date().toISOString(),
      sent_at: payload.sent_at || '',
      error_message: payload.error_message || '',
    }, AUTOMATION_HEADERS)

    return sendJson(response, 200, { success: true })
  } catch (error) {
    return sendJson(response, 500, {
      success: false,
      error: error.message || 'UNEXPECTED_SERVER_ERROR',
    })
  }
}

function resolveStaticFile(urlPathname) {
  const safePath = path.normalize(decodeURIComponent(urlPathname)).replace(/^(\.\.[/\\])+/, '')
  return path.join(distDir, safePath === path.sep ? 'index.html' : safePath)
}

function serveFile(response, filePath) {
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    return false
  }

  const ext = path.extname(filePath).toLowerCase()
  response.writeHead(200, {
    'content-type': mimeTypes[ext] || 'application/octet-stream',
    'cache-control': ext === '.html' ? 'no-store' : 'public, max-age=31536000, immutable',
  })
  fs.createReadStream(filePath).pipe(response)
  return true
}

function serveSpa(response) {
  const indexPath = path.join(distDir, 'index.html')
  if (!fs.existsSync(indexPath)) {
    sendText(response, 500, 'dist/index.html is missing. Run npm run build first.')
    return
  }

  response.writeHead(200, {
    'content-type': 'text/html; charset=utf-8',
    'cache-control': 'no-store',
  })
  fs.createReadStream(indexPath).pipe(response)
}

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`)
  const pathname = requestUrl.pathname

  if (pathname === '/health') {
    return sendJson(response, 200, { ok: true })
  }

  if (pathname === '/api/assessment/submit') {
    if (request.method !== 'POST') return sendJson(response, 405, { success: false, error: 'Method not allowed' })
    return handleAssessmentSubmit(request, response)
  }

  if (pathname === '/api/report/register') {
    if (request.method !== 'POST') return sendJson(response, 405, { success: false, error: 'Method not allowed' })
    return handleReportRegister(request, response)
  }

  if (pathname === '/api/webhooks/whatsapp-status') {
    if (request.method !== 'POST') return sendJson(response, 405, { success: false, error: 'Method not allowed' })
    return handleWhatsappStatus(request, response)
  }

  const staticPath = resolveStaticFile(pathname)
  if (serveFile(response, staticPath)) return

  return serveSpa(response)
})

const port = Number(process.env.PORT || 3000)
server.listen(port, () => {
  console.log(`DBD Hostinger server running on http://localhost:${port}`)
})
