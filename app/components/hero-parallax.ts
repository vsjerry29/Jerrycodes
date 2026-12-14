type Axis = { position: number; velocity: number };

// The closed-form damped spring retains velocity when its target changes.
export function stepSpring(axis: Axis, goal: number, dt: number, frequency: number, damping: number) {
  const decay = damping * frequency;
  const rate = frequency * Math.sqrt(1 - damping * damping);
  const sine = Math.sin(rate * dt);
  const cosine = Math.cos(rate * dt);
  const envelope = Math.exp(-decay * dt);
  const difference = axis.position - goal;
  const blend = (axis.velocity + decay * difference) / rate;
  const displacement = difference * cosine + blend * sine;
  axis.position = goal + envelope * displacement;
  axis.velocity = envelope * (rate * (blend * cosine - difference * sine) - decay * displacement);
  if (Math.abs(axis.position - goal) < 0.0001 && Math.abs(axis.velocity) < 0.001) {
    axis.position = goal;
    axis.velocity = 0;
  }
  return axis.position;
}

type Plane = { depth: number; yaw: number; roll: number };

export const planes: Plane[] = [
  { depth: 68, yaw: 8, roll: 3 },
  { depth: -92, yaw: -4, roll: -2 },
  { depth: -34, yaw: 5, roll: 2 },
  { depth: 42, yaw: -7, roll: 3 },
  { depth: -71, yaw: 5, roll: -3 },
  { depth: 29, yaw: 7, roll: 2 },
  { depth: 6, yaw: -5, roll: 3 },
  { depth: -112, yaw: 4, roll: 2 },
  { depth: 89, yaw: -8, roll: -3 },
];

export function pointerPlane(plane: Plane, x: number, y: number, anchorX: number, anchorY: number, amount: number) {
  const { depth, yaw, roll } = plane;
  const reach = (15 + (depth + 112) * 0.245) * amount;
  // Off-center planes see the camera from different angles and receive different cross-axis motion.
  const lateral = (x * (1 + anchorY * 0.17) + y * (0.1 + anchorX * 0.15)) * reach;
  const vertical = (y * (0.56 + anchorX * 0.11) - x * anchorY * 0.24) * reach;
  const leaning = x * anchorX + y * anchorY;
  const turnY = (-x * (3 + reach * 0.118) + y * yaw * 0.18) * amount;
  const turnX = (y * (2.7 + reach * 0.107) - x * yaw * 0.22) * amount;
  const turnZ = (y * anchorX - x * anchorY) * (1.2 + Math.abs(roll) * 0.24) * amount;
  const approach = leaning * reach * 0.36;
  const scale = 1 + leaning * (0.007 + reach * 0.00025);
  return `translate3d(${lateral.toFixed(2)}px,${vertical.toFixed(2)}px,${approach.toFixed(2)}px) rotateX(${turnX.toFixed(2)}deg) rotateY(${turnY.toFixed(2)}deg) rotateZ(${turnZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
}
