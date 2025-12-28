
export interface Memory {
  id: string;
  date: string;
  title: string;
  description: string;
  imageUrl?: string;
  videoUrl?: string;
  type: 'meeting' | 'moment' | 'milestone';
}

export interface SiteConfig {
  friendName: string;
  yourName: string;
  birthdayDate: string;
  firstMeetingDate: string;
  mainMessage: string;
  memories: Memory[];
}
