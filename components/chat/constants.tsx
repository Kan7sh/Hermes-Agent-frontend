import { BookOpen, Clock, Zap } from "lucide-react";

export const chatMessages = [
  {
    "role": "user",
    "userId": "6964dad99b60669a3e261f02",
    "projectId": "69690e589eab9de331dd528",
    "content": "hello"
  },
  {
    "role": "ai",
    "userId": "6964dad99b60669a3e261f02",
    "projectId": "69690e589eab9de331dd528",
    "content": "\n\nHello! How can I assist you today?",
    "thinking": "\nOkay, the user said \"hello\". That's a greeting. I need to respond appropriately. Since there"
  },
  {
    "role": "user",
    "userId": "6964dad99b60669a3e261f02",
    "projectId": "69690e589eab9de331dd528",
    "content": "hello"
  },
  {
    "role": "ai",
    "userId": "6964dad99b60669a3e261f02",
    "projectId": "69690e589eab9de331dd528",
    "content": "\n\nHello! How can I assist you today?",
    "thinking": "\nOkay, let's see. The user wrote \"hello\". That's a greeting. I need to respond appropriately."
  },
  {
    "role": "user",
    "userId": "6964dad99b60669a3e261f02",
    "projectId": "69690e589eab9de331dd528",
    "content": "hello"
  }
];

export const menuConfig = [
  {
    section: "Control",
    items: [
      { label: "Cron Jobs", icon: Clock, href: "/cron-jobs" },
    ],
  },
  {
    section: "Agent",
    items: [
      { label: "Skills", icon: Zap, href: "/skills" },
    ],
  },
  {
    section: "Resources",
    items: [
      { label: "Docs", icon: BookOpen, href: "/docs" },
    ],
  },
];
export const threadList = [
  {
    "userId": "69930509134f281210da01d3",
    "threadId": "0a917a7b-59b9-4991-adb8-cb13e260e705",
    "title": "Researching Multion - Skills",
    "active": false,
    "createdAt": "2026-03-30T13:06:25.069Z"
  },
  {
    "userId": "69930509134f281210da01d3",
    "threadId": "06e8527a-6de0-44f9-bd41-fae91b4bb3a7",
    "title": "Initial greeting and introduction exchange",
    "active": false,
    "createdAt": "2026-04-09T10:25:02.254Z"
  },
  {
    "userId": "69930509134f281210da01d3",
    "threadId": "076ae84d-b7fa-4199-b19c-44357175232a",
    "title": "New Thread",
    "active": false,
    "createdAt": "2026-04-16T14:35:50.306Z"
  }
];