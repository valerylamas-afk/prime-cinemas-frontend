import { getFunctionById, getSeatById } from "@/lib/api";
import PaymentClient from "./PaymentClient";

export default async function PaymentPage({
  searchParams,
}: {
  searchParams: Promise<{
    functionId?: string;
    seatIds?: string;
  }>;
}) {

  const params = await searchParams;

  const functionId = params.functionId;
  const seatIds = params.seatIds;

  console.log("PARAMS:", params);

  if (!functionId || !seatIds) {
    return (
      <main className="page-shell">
        <section className="payment-card">
          <h1>Datos incompletos</h1>
          <p>No se recibió la función o los asientos seleccionados.</p>
        </section>
      </main>
    );
  }

  const parsedFunctionId = Number(functionId);

  const seatIdsArray = seatIds
    .split(",")
    .map((id) => Number(id))
    .filter(Boolean);

  const [cinemaFunction, seats] = await Promise.all([
    getFunctionById(parsedFunctionId),
    Promise.all(seatIdsArray.map((id) => getSeatById(id))),
  ]);

  return (
    <PaymentClient
      cinemaFunction={cinemaFunction}
      seats={seats}
    />
  );
}