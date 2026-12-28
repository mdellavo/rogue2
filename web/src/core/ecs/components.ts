// bitecs 0.4 components are plain structure-of-arrays objects indexed by entity ID.
// Capacity matches the bitecs 0.3 default.
export const MAX_ENTITIES = 100_000;

const f32 = (): Float32Array => new Float32Array(MAX_ENTITIES);
const i16 = (): Int16Array => new Int16Array(MAX_ENTITIES);
const i8 = (): Int8Array => new Int8Array(MAX_ENTITIES);
const ui8 = (): Uint8Array => new Uint8Array(MAX_ENTITIES);
const ui32 = (): Uint32Array => new Uint32Array(MAX_ENTITIES);

// Position component (f32)
export const Position = ({
  x: f32(),
  y: f32(),
});

// Velocity component (f32)
export const Velocity = ({
  dx: f32(),
  dy: f32(),
});

// Health component
export const Health = ({
  current: i16(),
  max: i16(),
});

// Stats component (D&D stats)
export const Stats = ({
  str: i8(),
  dex: i8(),
  con: i8(),
  int: i8(),
  wis: i8(),
  cha: i8(),
});

// Sprite component
// Note: spriteId is a string, so we'll store it separately in a Map
// bitecs components can only store numbers
export const Sprite = ({
  frame: ui8(),
});

// ServerEntity component - maps server entity ID to client entity
export const ServerEntity = ({
  id: ui32(),
});

// Player tag component
export const Player = {};

// Name storage - bitecs can't store strings in components, so we use a Map
export const entityNames = new Map<number, string>();
export const entitySpriteIds = new Map<number, string>();

// Helper to set entity name
export function setEntityName(eid: number, name: string): void {
  entityNames.set(eid, name);
}

// Helper to get entity name
export function getEntityName(eid: number): string | undefined {
  return entityNames.get(eid);
}

// Helper to set sprite ID
export function setEntitySpriteId(eid: number, spriteId: string): void {
  entitySpriteIds.set(eid, spriteId);
}

// Helper to get sprite ID
export function getEntitySpriteId(eid: number): string | undefined {
  return entitySpriteIds.get(eid);
}

// TypeScript interfaces for use outside ECS
export interface PositionData {
  x: number;
  y: number;
}

export interface VelocityData {
  dx: number;
  dy: number;
}
