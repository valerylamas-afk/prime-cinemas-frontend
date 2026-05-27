import {
  getFunctionById,
  getSeatsAvailabilityByFunction,
} from "@/lib/api";
import SeatSelectorClient from "./SeatSelectorClient";

type SeatPageProps = {
  params: Promise<{
    functionId: string;
  }>;
};

export default async function SeatPage({ params }: SeatPageProps) {
  const { functionId } = await params;
  const parsedFunctionId = Number(functionId);

  const [cinemaFunction, seats] = await Promise.all([
    getFunctionById(parsedFunctionId),
    getSeatsAvailabilityByFunction(parsedFunctionId),
  ]);

  return (
    <SeatSelectorClient
      cinemaFunction={cinemaFunction}
      seats={seats}
    />
  );
}