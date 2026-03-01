import ZAI from 'z-ai-web-dev-sdk';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { clientName, channel, occasion, details } = await request.json();

    const zai = await ZAI.create();

    const channelInstructions: Record<string, string> = {
      whatsapp: 'para WhatsApp, usa un tono casual pero profesional, máximo 300 caracteres, incluye emojis sutiles',
      email: 'para email, usa un tono formal pero cálido, incluye asunto y cuerpo estructurado, máximo 300 palabras',
      social: 'para redes sociales, usa un tono dinámico y atractivo, incluye hashtags relevantes, máximo 280 caracteres',
    };

    const occasionContext: Record<string, string> = {
      followup: 'seguimiento después de una reunión o cotización enviada',
      birthday: 'felicitación de cumpleaños del cliente',
      renewal: 'recordatorio de renovación de póliza próxima a vencer',
      promotion: 'promoción especial o nuevo producto',
      new_client: 'bienvenida a nuevo cliente',
      referral: 'solicitud de referidos de forma sutil',
    };

    const prompt = `Genera un mensaje ${channelInstructions[channel] || channelInstructions.whatsapp}

El mensaje es para: ${clientName}
Ocasión: ${occasionContext[occasion] || occasion}
Detalles adicionales: ${details || 'Ninguno'}

El mensaje debe ser:
- Personalizado y cálido
- Profesional pero no robótico
- Incluir una llamada a acción sutil
- Apropiado para un agente de seguros en México

Genera SOLO el mensaje listo para copiar, sin explicaciones adicionales.`;

    const completion = await zai.chat.completions.create({
      messages: [
        { role: 'user', content: prompt }
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    const messageContent = completion.choices[0]?.message?.content || 'No pude generar el mensaje.';

    return NextResponse.json({ 
      success: true, 
      message: messageContent 
    });

  } catch (error: any) {
    console.error('Generate message API error:', error);
    return NextResponse.json(
      { success: false, error: 'Error al generar el mensaje' },
      { status: 500 }
    );
  }
}
