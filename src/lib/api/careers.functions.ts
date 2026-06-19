import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const submitJobApplication = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      fullName: z.string().min(2, "Full name must be at least 2 characters"),
      email: z.string().email("Invalid email address"),
      phone: z.string().min(10, "Phone number must be at least 10 digits"),
      role: z.string().min(1, "Role is required"),
      message: z.string().min(10, "Message must be at least 10 characters"),
      fileName: z.string().optional(),
      fileSize: z.number().optional(),
    })
  )
  .handler(async ({ data }) => {
    // Simulate server side database saving or routing delay
    await new Promise((resolve) => setTimeout(resolve, 1200));

    console.log("=== Job Application Received ===");
    console.log("Name:", data.fullName);
    console.log("Email:", data.email);
    console.log("Phone:", data.phone);
    console.log("Role Interested In:", data.role);
    console.log("Message:", data.message);
    if (data.fileName) {
      console.log(`Resume: ${data.fileName} (${(data.fileSize ? data.fileSize / 1024 : 0).toFixed(1)} KB)`);
    }
    console.log("================================");

    return {
      success: true,
      message: "Application submitted successfully",
      referenceNumber: `LL-APP-${Math.floor(100000 + Math.random() * 900000)}`,
    };
  });
