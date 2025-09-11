import { inngest } from "@/inngest/client";
import prisma from "@/lib/prisma";
import authAdmin from "@/middlewares/authAdmin";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// create new coupon
// export async function POST(request) {
//   try {
//     const { userId } = getAuth(request);
//     const isAdmin = await authAdmin(userId);

//     if (!isAdmin) {
//       return NextResponse.json(
//         { error: "Invalid credentials!" },
//         { status: 401 }
//       );
//     }

//     const { coupon } = request.json();
//     coupon.code = coupon.code.toUpperCase();

//     await prisma.coupon.create({ data: coupon });

//     return NextResponse.json({ message: "Coupon code created!" });
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json(
//       { error: error.code || error.message },
//       { status: 400 }
//     );
//   }
// }

export async function POST(request) {
  try {
    const { userId } = getAuth(request);
    const isAdmin = await authAdmin(userId);

    if (!isAdmin) {
      return NextResponse.json(
        { error: "Invalid credentials!" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { coupon } = body;

    if (!coupon || !coupon.code) {
      return NextResponse.json(
        { error: "Coupon code is required!" },
        { status: 400 }
      );
    }

    coupon.code = coupon.code.toUpperCase();

    // ✅ ensure expiresAt is a proper Date
    coupon.expiresAt = new Date(coupon.expiresAt);

    await prisma.coupon.create({ data: coupon }).then(async (coupon) => {
      // run inngest schedular function to delete coupon on expiry
      await inngest.send({
        name: "app/coupon.expired",
        data: { code: coupon.code, expires_at: coupon.expiresAt },
      });
    });

    return NextResponse.json({ message: "Coupon code created!" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}

// delete coupon code
export async function DELETE(request) {
  try {
    const { userId } = getAuth(request);
    const isAdmin = await authAdmin(userId);

    if (!isAdmin) {
      return NextResponse.json(
        { error: "Invalid credentials!" },
        { status: 401 }
      );
    }

    const { searchParams } = request.nextUrl;
    const code = searchParams.get("code");

    await prisma.coupon.delete({ where: { code } });

    return NextResponse.json({ message: "Coupon code deleted!" });
  } catch {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}

// get all coupon codes
export async function GET(request) {
  try {
    const { userId } = getAuth(request);
    const isAdmin = await authAdmin(userId);

    if (!isAdmin) {
      return NextResponse.json(
        { error: "Invalid credentials!" },
        { status: 401 }
      );
    }

    const coupons = await prisma.coupon.findMany({});

    return NextResponse.json({ coupons });
  } catch {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}
