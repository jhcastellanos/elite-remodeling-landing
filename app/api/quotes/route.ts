import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { quotes } from "@/lib/db/schema";
import { quoteFormSchema } from "@/lib/validations/quote";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate form data
    const validatedData = quoteFormSchema.parse(body);
    
    // Save to database
    const [newQuote] = await db.insert(quotes).values({
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone,
      address: validatedData.address,
      city: validatedData.city,
      serviceType: validatedData.serviceType,
      projectDescription: validatedData.projectDescription,
      budget: validatedData.budget,
      preferredContactMethod: validatedData.preferredContactMethod,
    }).returning();
    
    // Send email notification
    if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
      await resend.emails.send({
        from: "Elite Remodeling <onboarding@resend.dev>", // Use your verified domain
        to: process.env.CONTACT_EMAIL,
        replyTo: validatedData.email,
        subject: `Nueva Solicitud de Cotización - ${validatedData.serviceType}`,
        html: `
          <h2>Nueva Solicitud de Cotización</h2>
          <p><strong>Nombre:</strong> ${validatedData.name}</p>
          <p><strong>Email:</strong> ${validatedData.email}</p>
          <p><strong>Teléfono:</strong> ${validatedData.phone}</p>
          <p><strong>Dirección:</strong> ${validatedData.address}</p>
          <p><strong>Ciudad:</strong> ${validatedData.city}</p>
          <p><strong>Tipo de Servicio:</strong> ${validatedData.serviceType}</p>
          <p><strong>Presupuesto:</strong> ${validatedData.budget || 'No especificado'}</p>
          <p><strong>Método de Contacto Preferido:</strong> ${validatedData.preferredContactMethod}</p>
          <h3>Descripción del Proyecto:</h3>
          <p>${validatedData.projectDescription}</p>
        `,
      });
    }
    
    return NextResponse.json({
      success: true,
      message: "Cotización enviada exitosamente",
      quoteId: newQuote.id,
    }, { status: 201 });
    
  } catch (error) {
    console.error("Error processing quote:", error);
    
    if (error instanceof Error) {
      return NextResponse.json({
        success: false,
        message: error.message,
      }, { status: 400 });
    }
    
    return NextResponse.json({
      success: false,
      message: "Error al procesar la solicitud",
    }, { status: 500 });
  }
}
