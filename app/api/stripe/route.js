// import { NextResponse } from "next/server";
// import Stripe from "stripe";

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// export async function POST(request) {
//   try {
//     const body = await request.text();
//     const sig = request.get("stripe-signature");

//     const event = stripe.webhooks.constructEvent(
//       body,
//       sig,
//       process.env.STRIPE_WEBHOOK_SECRET
//     );

//     const handlePaymentIntent = async (paymentIntentId, isPaid) => {};

//     switch (event.type) {
//       case "payment_intent.succeeded":
//         {
//           await handlePaymentIntent(event.data.object.id, true);
//         }
//         break;

//       case "payment_intent.canceled":
//         {
//           await handlePaymentIntent(event.data.object.id, false);
//         }
//         break;

//       default:
//         console.log("Unhandled event type:", event.type);
//         break;
//     }

//     return NextResponse.json({ received: true });
//   } catch (error) {
//     console.log(error);
//     return NextResponse.json({ error: error.message }, { status: 400 });
//   }
// }

import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  const sig = req.headers.get("stripe-signature");
  const body = await req.text(); // raw body

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("❌ Webhook signature verification failed:", err.message);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      // ✅ Payment succeeded
      case "checkout.session.completed": {
        const session = event.data.object;
        const orderId = session.metadata?.orderId;

        if (orderId) {
          await prisma.order.update({
            where: { id: orderId },
            data: {
              isPaid: true,
              status: "SUCCEEDED",
            },
          });
        }
        break;
      }

      // ❌ Session expired or payment failed → delete order
      case "checkout.session.expired":
      case "checkout.session.async_payment_failed": {
        const session = event.data.object;
        const orderId = session.metadata?.orderId;

        if (orderId) {
          await prisma.order.delete({
            where: { id: orderId },
          });
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("❌ Webhook handler error:", err.message);
    return NextResponse.json({ error: "Webhook failed" }, { status: 400 });
  }
}

// Needed for raw body (Stripe requires this)
export const config = {
  api: { bodyParser: false },
};

// import prisma from "@/lib/prisma";
// import { NextResponse } from "next/server";
// import Stripe from "stripe";

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// export async function POST(req) {
//   const sig = req.headers.get("stripe-signature");
//   const body = await req.text(); // must be raw

//   let event;
//   try {
//     event = stripe.webhooks.constructEvent(
//       body,
//       sig,
//       process.env.STRIPE_WEBHOOK_SECRET
//     );
//   } catch (err) {
//     console.error("Webhook signature verification failed:", err.message);
//     return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
//   }

//   try {
//     switch (event.type) {
//       // ✅ Payment succeeded
//       case "checkout.session.completed": {
//         const session = event.data.object;
//         const orderId = session.metadata?.orderId;

//         if (orderId) {
//           await prisma.order.update({
//             where: { id: orderId },
//             data: {
//               isPaid: true,
//               status: "SUCCEEDED",
//             },
//           });
//         }
//         break;
//       }

//       default:
//         console.log(`Unhandled event type: ${event.type}`);
//     }

//     return NextResponse.json({ received: true });
//   } catch (err) {
//     console.error("Webhook handler error:", err.message);
//     return NextResponse.json({ error: "Webhook failed" }, { status: 400 });
//   }
// }

// // Needed for raw body (Stripe requires this)
// export const config = {
//   api: { bodyParser: false },
// };
