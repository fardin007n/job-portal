import { Webhook } from "svix";
import User from "../models/User.js"

const getWebhookPayload = (req) => {
  if (Buffer.isBuffer(req.body)) {
    return req.body.toString();
  }

  if (typeof req.body === "string") {
    return req.body;
  }

  return JSON.stringify(req.body ?? {});
};

const buildUserData = (data) => ({
  _id: data.id,
  email: data.email_addresses?.[0]?.email_address ?? "",
  name: [data.first_name, data.last_name].filter(Boolean).join(" ").trim() || "Clerk User",
  image: data.image_url ?? "",
  resume: "",
});

export const clerkWbhooks = async (req, res) => {
  try {
    const payload = getWebhookPayload(req);

    // create a svix instace with clerk webhook secret.
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    //  VErifying HEaders
    const evt = whook.verify(payload, {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    });

    // getitng data from req body
    const { data, type } = evt;

    // SWitch cases for different events

    switch (type) {
      case "user.created":
      case "user.updated": {
        const userData = buildUserData(data);
        await User.findByIdAndUpdate(data.id, userData, {
          upsert: true,
          new: true,
          setDefaultsOnInsert: true,
        });
        return res.status(200).json({ success: true });
      }

      case "user.deleted": {
        await User.findByIdAndDelete(data.id);
        return res.status(200).json({ success: true });
      }

      default:
        return res.status(200).json({ success: true, ignored: true });
    }
  } catch (error) {
    console.log("Clerk webhook error:", error.message);
    return res.status(400).json({ success: false, message: "Webhooks Error" });
  }
}
