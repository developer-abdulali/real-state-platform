// import { inngest } from "@/inngest/client";
// import prisma from "@/lib/prisma";
// import authAdmin from "@/middlewares/authAdmin";
// import { getAuth } from "@clerk/nextjs/server";
// import { NextResponse } from "next/server";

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

//     const body = await request.json();
//     const { coupon } = body;

//     if (!coupon || !coupon.code) {
//       return NextResponse.json(
//         { error: "Coupon code is required!" },
//         { status: 400 }
//       );
//     }

//     coupon.code = coupon.code.toUpperCase();

//     // ✅ ensure expiresAt is a proper Date
//     coupon.expiresAt = new Date(coupon.expiresAt);

//     await prisma.coupon.create({ data: coupon }).then(async (coupon) => {
//       // run inngest schedular function to delete coupon on expiry
//       await inngest.send({
//         name: "app/coupon.expired",
//         data: { code: coupon.code, expires_at: coupon.expiresAt },
//       });
//     });

//     return NextResponse.json({ message: "Coupon code created!" });
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json(
//       { error: error.code || error.message },
//       { status: 400 }
//     );
//   }
// }

// // delete coupon code
// export async function DELETE(request) {
//   try {
//     const { userId } = getAuth(request);
//     const isAdmin = await authAdmin(userId);

//     if (!isAdmin) {
//       return NextResponse.json(
//         { error: "Invalid credentials!" },
//         { status: 401 }
//       );
//     }

//     const { searchParams } = request.nextUrl;
//     const code = searchParams.get("code");

//     await prisma.coupon.delete({ where: { code } });

//     return NextResponse.json({ message: "Coupon code deleted!" });
//   } catch {
//     console.error(error);
//     return NextResponse.json(
//       { error: error.code || error.message },
//       { status: 400 }
//     );
//   }
// }

// // get all coupon codes
// export async function GET(request) {
//   try {
//     const { userId } = getAuth(request);
//     const isAdmin = await authAdmin(userId);

//     if (!isAdmin) {
//       return NextResponse.json(
//         { error: "Invalid credentials!" },
//         { status: 401 }
//       );
//     }

//     const coupons = await prisma.coupon.findMany({});

//     return NextResponse.json({ coupons });
//   } catch {
//     console.error(error);
//     return NextResponse.json(
//       { error: error.code || error.message },
//       { status: 400 }
//     );
//   }
// }

import { inngest } from "@/inngest/client";
import prisma from "@/lib/prisma";
import authAdmin from "@/middlewares/authAdmin";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// create coupon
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

    // normalize
    coupon.code = coupon.code.toUpperCase();

    if (coupon.expiresAt) {
      coupon.expiresAt = new Date(coupon.expiresAt);
      if (isNaN(coupon.expiresAt.getTime())) {
        return NextResponse.json(
          { error: "Invalid expiry date!" },
          { status: 400 }
        );
      }
    }

    const createdCoupon = await prisma.coupon.create({ data: coupon });

    // run inngest scheduler to delete coupon on expiry
    if (createdCoupon.expiresAt) {
      await inngest.send({
        name: "app/coupon.expired",
        data: {
          code: createdCoupon.code,
          expires_at: createdCoupon.expiresAt,
        },
      });
    }

    return NextResponse.json({ message: "Coupon code created!" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message || "Something went wrong" },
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

    if (!code) {
      return NextResponse.json(
        { error: "Coupon code is required!" },
        { status: 400 }
      );
    }

    await prisma.coupon.delete({ where: { code: code.toUpperCase() } });

    return NextResponse.json({ message: "Coupon code deleted!" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message || "Something went wrong" },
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

    const coupons = await prisma.coupon.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ coupons });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message || "Something went wrong" },
      { status: 400 }
    );
  }
}
