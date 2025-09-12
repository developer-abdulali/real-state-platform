import imagekit from "@/lib/imageKit";
import prisma from "@/lib/prisma";
import authSeller from "@/middlewares/authSeller";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// add new product function
export async function POST(request) {
  try {
    const { userId } = getAuth(request);
    const storeId = await authSeller(userId);

    if (!storeId) {
      return NextResponse.json({ error: "Not authorized!" }, { status: 401 });
    }

    // get data from form
    const formData = await request.formData();

    const name = formData.get("name");
    const description = formData.get("description");
    const mrp = Number(formData.get("mrp"));
    const price = Number(formData.get("price"));
    const category = formData.get("category");
    const images = formData.getAll("images");

    // validation
    if (
      !name ||
      !description ||
      isNaN(mrp) ||
      mrp <= 0 ||
      isNaN(price) ||
      price <= 0 ||
      !category ||
      images.length < 1
    ) {
      return NextResponse.json(
        { error: "All fields are required!" },
        { status: 400 }
      );
    }

    // upload imgs to imageKit
    const imagesUrl = await Promise.all(
      images.map(async (image) => {
        const buffer = Buffer.from(await image.arrayBuffer());
        const res = await imagekit.upload({
          file: buffer,
          fileName: image.name,
          folder: "products",
        });

        const url = imagekit.url({
          path: res.filePath,
          transformation: [
            { quality: "auto" },
            { format: "webp" },
            { width: "1024" },
          ],
        });
        return url;
      })
    );

    await prisma.product.create({
      data: {
        name,
        description,
        mrp,
        price,
        category,
        images: imagesUrl,
        storeId,
      },
    });

    return NextResponse.json({ message: "Product added successfully!" });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}

// get all seller products
export async function GET(request) {
  try {
    const { userId } = getAuth(request);
    const storeId = await authSeller(userId);

    if (!storeId) {
      return NextResponse.json({ error: "Not authorized!" }, { status: 401 });
    }

    const products = await prisma.product.findMany({ where: { storeId } });

    return NextResponse.json({ products });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}

// delete product function
export async function DELETE(request) {
  try {
    const { userId } = getAuth(request);
    const storeId = await authSeller(userId);
    if (!storeId) {
      return NextResponse.json({ error: "Not authorized!" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("id");

    if (!productId) {
      return NextResponse.json(
        { error: "Product ID required!" },
        { status: 400 }
      );
    }

    // Ensure product belongs to seller
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product || product.storeId !== storeId) {
      return NextResponse.json(
        { error: "Product not found or unauthorized!" },
        { status: 404 }
      );
    }

    await prisma.product.delete({ where: { id: productId } });

    return NextResponse.json({ message: "Product deleted successfully!" });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}

// edit product function
export async function PATCH(request) {
  try {
    const { userId } = getAuth(request);
    const storeId = await authSeller(userId);
    if (!storeId) {
      return NextResponse.json({ error: "Not authorized!" }, { status: 401 });
    }

    const body = await request.json();
    const { id, name, description, mrp, price, category } = body;

    if (!id || !name || !description || !mrp || !price || !category) {
      return NextResponse.json(
        { error: "All fields are required!" },
        { status: 400 }
      );
    }

    // Ensure product belongs to seller
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product || product.storeId !== storeId) {
      return NextResponse.json(
        { error: "Product not found or unauthorized!" },
        { status: 404 }
      );
    }

    await prisma.product.update({
      where: { id },
      data: { name, description, mrp, price, category },
    });

    return NextResponse.json({ message: "Product updated successfully!" });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}
