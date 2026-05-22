import HeroVehicleCanvas from "./HeroVehicleCanvas";
import { useMemo } from "react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

function inferLowPowerDevice() {
  if (typeof navigator === "undefined") return false;
  const conn = navigator.connection;
  const saveData = !!conn?.saveData;
  const hw = typeof navigator.hardwareConcurrency === "number" ? navigator.hardwareConcurrency : 8;
  const mem = typeof navigator.deviceMemory === "number" ? navigator.deviceMemory : 8;
  return saveData || hw <= 4 || mem <= 4;
}

export default function FixedBackgroundCar() {
  const reducedMotion = usePrefersReducedMotion();
  const lowPower = useMemo(() => inferLowPowerDevice(), []);

  return (
    <div className="absolute inset-0">
      <HeroVehicleCanvas reducedMotion={reducedMotion} lowPower={lowPower} />
    </div>
  );
}
