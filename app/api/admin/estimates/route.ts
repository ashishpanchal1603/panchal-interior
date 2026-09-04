import { NextResponse } from "next/server";
import {
  getEstimates,
  saveEstimates,
  getCustomers,
  saveCustomers,
  isAuthorized,
  getAndIncrementNextEstimateNumber,
  Estimate,
} from "@/lib/admin";

// 1. GET - Fetch all estimates or a single one by ID
export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const [estimates, customers] = await Promise.all([
      getEstimates(),
      getCustomers(),
    ]);

    const customerMap = new Map(customers.map((c) => [c.id, c]));

    // Sync latest customer profile details with estimate view
    const syncedEstimates = estimates.map((est) => {
      if (est.customerId && customerMap.has(est.customerId)) {
        const cust = customerMap.get(est.customerId)!;
        return {
          ...est,
          customerName: cust.name || est.customerName,
          customerPhone: cust.phone || est.customerPhone,
          siteAddress: cust.address || est.siteAddress,
        };
      }
      return est;
    });

    if (id) {
      const estimate = syncedEstimates.find((e) => e.id === id || e.estimateNumber === id);
      if (!estimate) {
        return NextResponse.json({ error: "Estimate not found" }, { status: 404 });
      }
      return NextResponse.json(estimate);
    }

    // Sort estimates by date descending (newest first)
    const sortedEstimates = syncedEstimates.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return NextResponse.json(sortedEstimates);
  } catch (error) {
    const err = error as Error;
    console.error("GET estimates error:", err);
    return NextResponse.json({ error: "Failed to fetch estimates", message: err.message }, { status: 500 });
  }
}

// 2. POST - Create new estimate
export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const estimateData = await request.json();
    const estimates = await getEstimates();

    // Auto-generate estimate number
    const estimateNumber = await getAndIncrementNextEstimateNumber();
    const id = estimateNumber; // Using estimateNumber as ID for uniqueness and easy route params

    // Sync customer profile if existing customer was edited
    if (estimateData.customerId && estimateData.customerName) {
      const customers = await getCustomers();
      const custIndex = customers.findIndex((c) => c.id === estimateData.customerId);
      if (custIndex !== -1) {
        customers[custIndex] = {
          ...customers[custIndex],
          name: estimateData.customerName,
          phone: estimateData.customerPhone || customers[custIndex].phone,
          address: estimateData.siteAddress || customers[custIndex].address,
          updatedAt: new Date().toISOString(),
        };
        await saveCustomers(customers);
      }
    }

    const newEstimate: Estimate = {
      ...estimateData,
      id,
      estimateNumber,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    estimates.push(newEstimate);
    await saveEstimates(estimates);

    return NextResponse.json({ success: true, estimate: newEstimate });
  } catch (error) {
    const err = error as Error;
    console.error("POST estimate error:", err);
    return NextResponse.json({ error: "Failed to create estimate", message: err.message }, { status: 500 });
  }
}

// 3. PUT - Update estimate details
export async function PUT(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const updatedData = await request.json();
    const { id } = updatedData;

    if (!id) {
      return NextResponse.json({ error: "Estimate ID is required for update." }, { status: 400 });
    }

    const estimates = await getEstimates();
    const index = estimates.findIndex((e) => e.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Estimate not found." }, { status: 404 });
    }

    // Sync customer master profile if edited in this estimate
    if (updatedData.customerId && updatedData.customerName) {
      const customers = await getCustomers();
      const custIndex = customers.findIndex((c) => c.id === updatedData.customerId);
      if (custIndex !== -1) {
        customers[custIndex] = {
          ...customers[custIndex],
          name: updatedData.customerName,
          phone: updatedData.customerPhone || customers[custIndex].phone,
          address: updatedData.siteAddress || customers[custIndex].address,
          updatedAt: new Date().toISOString(),
        };
        await saveCustomers(customers);
      }
    }

    // Keep original estimate number and createdAt, update other fields
    const updatedEstimate: Estimate = {
      ...estimates[index],
      ...updatedData,
      updatedAt: new Date().toISOString(),
    };

    estimates[index] = updatedEstimate;
    await saveEstimates(estimates);

    return NextResponse.json({ success: true, estimate: updatedEstimate });
  } catch (error) {
    const err = error as Error;
    console.error("PUT estimate error:", err);
    return NextResponse.json({ error: "Failed to update estimate", message: err.message }, { status: 500 });
  }
}

// 4. DELETE - Delete estimate
export async function DELETE(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Estimate ID is required." }, { status: 400 });
    }

    const estimates = await getEstimates();
    const filteredEstimates = estimates.filter((e) => e.id !== id);

    if (estimates.length === filteredEstimates.length) {
      return NextResponse.json({ error: "Estimate not found." }, { status: 404 });
    }

    await saveEstimates(filteredEstimates);
    return NextResponse.json({ success: true, message: "Estimate deleted successfully." });
  } catch (error) {
    const err = error as Error;
    console.error("DELETE estimate error:", err);
    return NextResponse.json({ error: "Failed to delete estimate", message: err.message }, { status: 500 });
  }
}
