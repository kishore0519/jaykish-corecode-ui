/**
 * Temporary local adapter used until the AI backend is integrated.
 * Keep the UI dependent on this service rather than a network endpoint.
 */
const COMING_SOON_MESSAGE =
  "I'm currently being upgraded. AI-powered assistance will be available soon. Meanwhile, feel free to explore my portfolio!";

export const aiAssistantService = {
  async sendMessage() {
    return { reply: COMING_SOON_MESSAGE, mode: 'coming-soon' };
  },
};
