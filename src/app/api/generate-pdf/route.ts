import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { clientName, clientEmail, phone, insuranceType, coverage, premium, validity, agentName, notes } = data;

    // Generate HTML for PDF
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <title>Propuesta de Seguro - SegurosPro</title>
        <style>
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px;
            color: #1e3a5f;
          }
          .header {
            text-align: center;
            border-bottom: 3px solid #2563eb;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .logo {
            font-size: 32px;
            font-weight: bold;
            color: #2563eb;
          }
          .subtitle {
            color: #64748b;
            font-size: 14px;
            margin-top: 5px;
          }
          .section {
            margin-bottom: 25px;
          }
          .section-title {
            font-size: 18px;
            font-weight: 600;
            color: #1e3a5f;
            border-left: 4px solid #2563eb;
            padding-left: 15px;
            margin-bottom: 15px;
          }
          .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
          }
          .info-item {
            background: #f8fafc;
            padding: 15px;
            border-radius: 8px;
          }
          .info-label {
            font-size: 12px;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          .info-value {
            font-size: 16px;
            font-weight: 600;
            color: #1e3a5f;
            margin-top: 5px;
          }
          .highlight-box {
            background: linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%);
            color: white;
            padding: 25px;
            border-radius: 12px;
            text-align: center;
            margin: 30px 0;
          }
          .highlight-value {
            font-size: 36px;
            font-weight: bold;
          }
          .highlight-label {
            font-size: 14px;
            opacity: 0.9;
          }
          .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
            text-align: center;
            color: #64748b;
            font-size: 12px;
          }
          .notes {
            background: #fefce8;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #eab308;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="logo">SegurosPro</div>
          <div class="subtitle">Tu aliado en protección financiera</div>
        </div>

        <div class="section">
          <div class="section-title">Información del Cliente</div>
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Nombre</div>
              <div class="info-value">${clientName || 'Cliente'}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Email</div>
              <div class="info-value">${clientEmail || '-'}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Teléfono</div>
              <div class="info-value">${phone || '-'}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Fecha de Propuesta</div>
              <div class="info-value">${new Date().toLocaleDateString('es-MX')}</div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Detalles de la Cobertura</div>
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Tipo de Seguro</div>
              <div class="info-value">${insuranceType || '-'}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Suma Asegurada</div>
              <div class="info-value">${coverage || '-'}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Vigencia</div>
              <div class="info-value">${validity || '-'}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Agente</div>
              <div class="info-value">${agentName || '-'}</div>
            </div>
          </div>
        </div>

        <div class="highlight-box">
          <div class="highlight-label">Prima Mensual Estimada</div>
          <div class="highlight-value">${premium || 'Por confirmar'}</div>
        </div>

        ${notes ? `
        <div class="section">
          <div class="section-title">Notas Adicionales</div>
          <div class="notes">${notes}</div>
        </div>
        ` : ''}

        <div class="footer">
          <p>Esta propuesta es válida por 30 días a partir de la fecha de emisión.</p>
          <p>SegurosPro - Plataforma para Agentes de Seguros | contacto@segurospro.mx</p>
          <p>Documento generado el ${new Date().toLocaleString('es-MX')}</p>
        </div>
      </body>
      </html>
    `;

    return NextResponse.json({ 
      success: true, 
      html,
      filename: `propuesta_${clientName?.replace(/\s+/g, '_') || 'cliente'}_${Date.now()}.html`
    });

  } catch (error: any) {
    console.error('Generate PDF API error:', error);
    return NextResponse.json(
      { success: false, error: 'Error al generar la propuesta' },
      { status: 500 }
    );
  }
}
