// Standing video rooms on the public Jitsi server (meet.jit.si). A room is only a fixed
// name: there is nothing to book. Each one opens in a new tab.

export const JITSI_BASE = 'https://meet.jit.si';

export type RoomId = 'lobby' | 'europe' | 'asiaPacific' | 'americas' | 'workbench1' | 'workbench2';

// A weekly meeting, anchored to the wall clock of one time zone.
export type WeeklySlot = {
  weekday: number; // 0 = Sunday ... 6 = Saturday, in `timeZone`
  hour: number;
  minute: number;
  timeZone: string; // IANA name
};

export type Room = {
  id: RoomId;
  jitsiName: string;
  weekly?: WeeklySlot;
};

export const ROOMS: Room[] = [
  { id: 'lobby', jitsiName: 'NeuroTechX-Lobby' },
  {
    id: 'europe',
    jitsiName: 'NeuroTechX-Hacknight',
    // The room the Paris Hacknights use (it is the link on their Luma event pages).
    // Paris Hacknights: Wednesdays, 9:30 AM Pacific.
    weekly: { weekday: 3, hour: 9, minute: 30, timeZone: 'America/Los_Angeles' },
  },
  { id: 'asiaPacific', jitsiName: 'NeuroTechX-Asia-Pacific' },
  { id: 'americas', jitsiName: 'NeuroTechX-Americas' },
  { id: 'workbench1', jitsiName: 'NeuroTechX-Workbench-1' },
  { id: 'workbench2', jitsiName: 'NeuroTechX-Workbench-2' },
];

export const roomUrl = (room: Room) => `${JITSI_BASE}/${room.jitsiName}`;
