import ZAI from 'z-ai-web-dev-sdk'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { clientData, policyData } = await request.json()

    const zai = await ZAI.create()

    // Generate a professional proposal text
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `Eres un generador de propuestas de seguros profesionales en México. Genera una propuesta estructurada y profesional que incluya:

1. Encabezado con datos del cliente
2. Resumen ejecutivo
3. Cobertura recomendada
4. Prima mensual estimada
5. Beneficios principales
6. Condiciones generales
7. Próximos pasos

Usa formato Markdown para estructurar el documento.`
        },
        {
          role: 'user',
          content: `Genera una propuesta de seguro con los siguientes datos:

Cliente:
- Nombre: ${clientData.name}
- Edad: ${clientData.age} años
- Email: ${clientData.email}
- Teléfono: ${clientData.phone}

Póliza Recomendada:
- Tipo: ${policyData.type}
- Suma Asegurada: $${policyData.sumAssured?.toLocaleString()} MXN
- Prima Mensual: $${policyData.monthlyPremium?.toLocaleString()} MXN
- Plazo: ${policyData.term} años
- Deducible: $${policyData.deductible?.toLocaleString() || 'N/A'} MXN

Notas adicionales: ${policyData.notes || 'Ninguna'}`
        }
      ],
      temperature: 0.5,
      max_tokens: 1500
    })

    const proposalContent = completion.choices[0]?.message?.content

    return NextResponse.json({ 
      proposal: proposalContent,
      success: true 
    })
  } catch (error: any) {
    console.error('Generate proposal API error:', error)
    return NextResponse.json(
      { error: 'Error al generar la propuesta', success: false },
      { status: 500 }
    )
  }
}
