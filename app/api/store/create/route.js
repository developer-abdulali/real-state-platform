import imagekit from "@/lib/imageKit";
import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// create store function
export async function POST(request) {
  try {
    // get userId from clerk
    const { userId } = getAuth(request);

    // get data from form
    const formData = await request.formData();

    const name = formData.get("name");
    const username = formData.get("username");
    const description = formData.get("description");
    const email = formData.get("email");
    const contact = formData.get("contact");
    const address = formData.get("address");
    const image = formData.get("image");

    // validation
    if (
      !name ||
      !username ||
      !description ||
      !email ||
      !contact ||
      !address ||
      !image
    ) {
      return NextResponse.json(
        { error: "All fields are required!" },
        { status: 400 }
      );
    }

    // check if user have store already
    const store = await prisma.store.findFirst({
      where: { userId: userId },
    });

    // if there is store already registered then send status of store
    if (store) return NextResponse.json({ status: store.status });

    // check if username already taken by someone
    const isUsernameTaken = await prisma.store.findFirst({
      where: { username: username.toLowerCase() },
    });

    if (isUsernameTaken)
      return NextResponse.json(
        { error: "Username is already taken!" },
        { status: 400 }
      );

    // upload img to imageKit
    const buffer = Buffer.from(await image.arrayBuffer());
    const res = await imagekit.upload({
      file: buffer,
      fileName: image.name,
      folder: "logos",
    });

    const optimizedImg = imagekit.url({
      path: res.filePath,
      transformation: [
        { quality: "auto" },
        { format: "webp" },
        { width: "512" },
      ],
    });

    const newStore = await prisma.store.create({
      data: {
        userId,
        name,
        description,
        username: username.toLowerCase(),
        email,
        contact,
        address,
        logo: optimizedImg,
      },
    });

    // link store with user
    await prisma.user.update({
      where: { id: userId },
      data: { store: { connect: { id: newStore.id } } },
    });

    return NextResponse.json({
      message: "Store application submitted successfully. Awaiting approval.",
    });

    // return NextResponse.json({ message: "Applied, waiting for approval," });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}

// check if user have already registerd store if yes then send store status
export async function GET(request) {
  try {
    // get userId from clerk
    const { userId } = getAuth(request);

    // check if user have store already
    const store = await prisma.store.findFirst({
      where: { userId: userId },
    });

    // if there is store already registered then send status of store
    if (store) return NextResponse.json({ status: store.status });

    return NextResponse.json({ status: "Store not registered!" });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}
