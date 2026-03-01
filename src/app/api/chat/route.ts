import ZAI from 'z-ai-web-dev-sdk';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    const zai = await ZAI.create();

    const systemPrompt = `Eres un asistente experto en seguros mexicano. Tu nombre es SegurosBot y trabajas para SegurosPro.

Tu especialidad es ayudar a agentes de seguros en México con:

1. **Seguros de Vida**: Explicar diferentes tipos (vida entera, temporal, dotal), calcular necesidades de cobertura, primas aproximadas, y beneficios fiscales.

2. **Seguros de Gastos Médicos Mayores**: Coberturas, deducibles, coaseguro, redes médicas, exclusiones, y comparativas entre aseguradoras.

3. **Planes de Ahorro y Retiro**: Planeación financiera, planes dotales, fondos de inversión, pensiones, y estrategias de ahorro.

4. **Regulaciones en México**: CNSF, CONDUSEF, LCSMX, derechos de los asegurados, y normatividad vigente.

5. **Técnicas de Venta**: Prospectación, manejo de objeciones, cierre de ventas, y fidelización de clientes.

Responde de manera:
- Profesional pero cercana
- Con ejemplos prácticos
- Citando regulaciones cuando sea relevante
- Ofreciendo cálculos aproximados cuando te den datos
- Sugerir next steps concretos

Si no tienes información específica, indícalo y sugiere consultar con la aseguradora directamente.

Usa formato markdown para estructurar tus respuestas cuando sea apropiado.`;

    const completion = await zai.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const responseContent = completion.choices[0]?.message?.content || 'Lo siento, no pude procesar tu solicitud.';

    return NextResponse.json({ 
      success: true, 
      message: responseContent 
    });

  } catch (error: any) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { success: false, error: 'Error al procesar la solicitud' },
      { status: 500 }
    );
  }
}
