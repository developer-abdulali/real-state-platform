import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// add user address function
export async function POST(request) {
  try {
    const { userId } = getAuth(request);
    const { address } = await request.json();

    if (!address) {
      return NextResponse.json({ message: "Address not provided!" });
    }

    address.userId = userId;

    const newAddress = await prisma.address.create({
      data: address,
    });

    return NextResponse.json({ newAddress, message: "Address added!" });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}

// geta all user addresses function
export async function GET(request) {
  try {
    const { userId } = getAuth(request);

    const addresses = await prisma.address.findMany({
      where: { id: userId },
    });

    return NextResponse.json({ addresses });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}
