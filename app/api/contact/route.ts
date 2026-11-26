import { NextRequest, NextResponse } from "next/server";
import { orderFormSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    // 1. In-memory IP rate limiting (5 requests per 10 min)
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";
    const rateCheck = checkRateLimit(ip);

    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please try again after a few minutes or message us on WhatsApp.",
        },
        { status: 429 }
      );
    }

    // 2. Parse request JSON body
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid request payload." },
        { status: 400 }
      );
    }

    // 3. Strict Server-Side Validation via Zod
    const result = orderFormSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed. Please verify all required fields.",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const {
      fullName,
      whatsapp,
      email,
      service,
      plan,
      approxImages,
      photoLink,
      message,
      honeypot,
    } = result.data;

    // 4. Honeypot check - silently discard bot submissions
    if (honeypot && honeypot.length > 0) {
      return NextResponse.json({
        success: true,
        message: "Your project details have been received successfully.",
      });
    }

    // 5. Access Key is read STRICTLY on the server side (never in client bundles or network responses)
    const accessKey =
      process.env.WEB3FORMS_ACCESS_KEY || "eb315869-4e22-44f1-85c3-2bdb85fd1d0f";

    const formattedMessage = [
      `NEW PROJECT ORDER - MANGALA TECH STUDIO`,
      `=========================================`,
      `Client Name: ${fullName}`,
      `WhatsApp: ${whatsapp}`,
      `Email: ${email}`,
      `Service: ${service}`,
      `Selected Plan: ${plan}`,
      `Approx Image Count: ${approxImages}`,
      `Drive / Photos URL: ${photoLink}`,
      ``,
      `Creative Notes:`,
      `${message || "None provided"}`,
      `=========================================`,
    ].join("\n");

    const web3FormData = new FormData();
    web3FormData.append("access_key", accessKey);
    web3FormData.append(
      "subject",
      `📸 New Order: ${fullName} (${plan} - ${approxImages} imgs)`
    );
    web3FormData.append("from_name", "Mangala Tech Studio");
    web3FormData.append("name", fullName);
    web3FormData.append("email", email);
    web3FormData.append("message", formattedMessage);
    web3FormData.append("WhatsApp", whatsapp);
    web3FormData.append("Service", service);
    web3FormData.append("Plan", plan);
    web3FormData.append("Photos Link", photoLink);

    // Forward securely to Web3Forms API
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: web3FormData,
      headers: {
        Accept: "application/json",
      },
    });

    const web3Result = await response.json().catch(() => ({}));

    if (response.ok && web3Result.success) {
      return NextResponse.json({
        success: true,
        message:
          "Thank you! Your order has been submitted. Our creative team will review your photos and contact you on WhatsApp within a few hours.",
      });
    } else {
      console.warn("Web3Forms upstream response:", web3Result);
      return NextResponse.json(
        {
          success: false,
          message:
            "Could not process submission at this moment. Please reach out to us directly on WhatsApp for instant confirmation.",
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Order API route error:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "A server error occurred. Please message our WhatsApp desk at +91 99748 32889.",
      },
      { status: 500 }
    );
  }
}
