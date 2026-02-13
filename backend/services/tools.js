export const tools = [
  {
    functionDeclarations: [
      {
        name: "update_candidate",
        description: "Updates candidate fields in DB (id or candidateEmail allowed)",
        parameters: {
          type: "object",
          properties: {
            id: { type: "string" },
            candidateEmail: { type: "string" },
            status: { type: "string" },
            score: { type: "number" },
            zoomLink: { type: "string" }
          }
        }
      },
      {
        name: "send_email",
        description: "Send email to candidate",
        parameters: {
          type: "object",
          properties: {
            to: { type: "string" },
            subject: { type: "string" },
            message: { type: "string" }
          }
        }
      },
      {
        name: "schedule_zoom",
        description: "Schedule Zoom interview",
        parameters: {
          type: "object",
          properties: {
            email: { type: "string" },
            interviewTime: { type: "string" }
          }
        }
      },
      {
        name: "sendRejectionEmail",
        description: "Send rejection mail to candidate",
        parameters: {
          type: "object",
          properties: {
            candidateName: { type: "string" },
            candidateEmail: { type: "string" }
          },
          required: ["candidateName", "candidateEmail"]
        }
      },
      {
        name: "sendSelectionEmail",
        description: "Send selection mail to candidate",
        parameters: {
          type: "object",
          properties: {
            candidateName: { type: "string" },
            candidateEmail: { type: "string" }
          },
          required: ["candidateName", "candidateEmail"]
        }
      }
    ]
  }
];
