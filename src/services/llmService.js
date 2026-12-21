import { findTopics, NOT_COVERED } from "./chatAnswers";

const REPLY_DELAY_MS = 500; // Brief pause so replies feel natural

let lastTopic = null; // Lets "tell me more" follow the previous answer

export async function sendMessageToLLM(message) {
  await new Promise((resolve) => setTimeout(resolve, REPLY_DELAY_MS));

  const topics = findTopics(message, lastTopic);
  lastTopic = topics[topics.length - 1] || null;
  return topics.map(({ answer }) => answer).join("\n\n") || NOT_COVERED;
}
