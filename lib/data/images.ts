/**
 * Central image pool sourced from professional real-estate photography on
 * Unsplash. Swap any ID here (or the URLs in properties.ts) for a client's
 * own Cloudinary asset without touching component code.
 */
function unsplash(id: string, w = 1600) {
  return `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;
}

export const EXTERIOR_IMAGES = [
  "photo-1600585154340-be6161a56a0c",
  "photo-1600607687939-ce8a6c25118c",
  "photo-1600607687644-aac4c3eac7f4",
  "photo-1600047509807-ba8f99d2cdde",
  "photo-1512917774080-9991f1c4c750",
  "photo-1613977257363-707ba9348227",
  "photo-1560448204-e02f11c3d0e2",
  "photo-1568605114967-8130f3a36994",
  "photo-1523217582562-09d0def993a6",
  "photo-1580587771525-78b9dba3b914",
  "photo-1502672260266-1c1ef2d93688",
  "photo-1600585152915-d208bec867a1",
  "photo-1600566752355-35792bedcfea",
  "photo-1615529162924-f8605388461d",
  "photo-1613490493576-7fde63acd811",
  "photo-1571939228382-b2f2b585ce15",
].map((id) => unsplash(id));

export const INTERIOR_IMAGES = [
  "photo-1600210492486-724fe5c67fb0",
  "photo-1600121848594-d8644e57abab",
  "photo-1600585152220-90363fe7e115",
  "photo-1522708323590-d24dbb6b0267",
  "photo-1493809842364-78817add7ffb",
  "photo-1616486338812-3dadae4b4ace",
  "photo-1505843513577-22bb7d21e455",
  "photo-1484154218962-a197022b5858",
  "photo-1484101403633-562f891dc89a",
  "photo-1583847268964-b28dc8f51f92",
  "photo-1519710164239-da123dc03ef4",
  "photo-1594026112284-02bb6f3352fe",
  "photo-1583608205776-bfd35f0d9f83",
  "photo-1552321554-5fefe8c9ef14",
].map((id) => unsplash(id));

export const OFFICE_IMAGES = [
  "photo-1497366216548-37526070297c",
  "photo-1554469384-e58fac16e23a",
  "photo-1541746972996-4e0b0f43e02a",
  "photo-1497366811353-6870744d04b2",
  "photo-1524758631624-e2822e304c36",
  "photo-1531973576160-7125cd663d86",
].map((id) => unsplash(id));

export const LAND_IMAGES = [
  "photo-1500382017468-9049fed747ef",
  "photo-1462826303086-329426d1aef5",
  "photo-1500534623283-312aade485b7",
  "photo-1500382000045-963e1c88a6bf",
].map((id) => unsplash(id));

export const VILLA_IMAGES = [
  "photo-1615873968403-89e068629265",
  "photo-1519998478568-1a0084b03b3a",
  "photo-1571003123894-1f0594d2b5d9",
  "photo-1585154858257-ac9f1eb4a3e1",
].map((id) => unsplash(id));

export const HOSTEL_IMAGES = [
  "photo-1555854877-bab0e564b8d5",
  "photo-1555636222-cae831e670b3",
  "photo-1519710164239-da123dc03ef4",
].map((id) => unsplash(id));

export const SKYLINE_IMAGES = [
  "photo-1477959858617-67f85cf4f1df",
  "photo-1449824913935-59a10b8d2000",
].map((id) => unsplash(id));

export function portrait(gender: "men" | "women", index: number) {
  return `https://randomuser.me/api/portraits/${gender}/${index}.jpg`;
}
