import type { DataType } from "@/lib/types";

export interface Sample { id: string; label: string; dataType: DataType; title: string; context: string; data: string; }

export const SAMPLES: Sample[] = [{
  id: "mira-sol-profile",
  label: "Mira Sol",
  dataType: "artist",
  title: "Mira Sol — Artist Profile",
  context: "Independent alternative-R&B artist building momentum around 'Tidelines'. Diagnose whether discovery is converting into durable fans before the debut EP campaign.",
  data: `week,monthly_listeners,tidelines_streams,catalog_streams,saves,skips_pct,playlist_share_pct,profile_visits,follows
1,9400,18200,7600,1320,34,48,2100,310
2,12800,25400,8300,1810,32,52,2860,440
3,17600,36100,9400,2480,30,57,3710,590
4,23100,49200,11200,3260,29,61,4580,760
5,28700,60800,13900,4050,28,64,5360,920
6,33400,70100,17100,4720,27,66,6040,1080
7,36900,75900,20500,5180,27,67,6490,1190
8,39100,78100,23800,5490,28,66,6720,1260
9,40300,77500,27100,5660,29,64,6810,1310
10,40900,74800,30100,5740,30,61,6770,1330
11,41200,71100,32600,5790,31,58,6690,1340
12,41600,68200,34800,5860,31,55,6630,1350`,
}];

export function getSample(id: string): Sample | undefined { return SAMPLES.find((sample) => sample.id === id); }
