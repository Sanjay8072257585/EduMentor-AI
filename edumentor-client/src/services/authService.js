import { catalystAPI } from './catalystAPI';
import { MOCK_USER } from '../constants/mockData';

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
  async login(email, password) {
    if (!email || !password) {
      throw new Error('Please enter both email and password.');
    }
    // For now use mock — real Catalyst auth requires Zoho OAuth integration
    await delay(500);
    return {
      token: 'mock_jwt_token_edumentor_99812',
      user: { ...MOCK_USER, email },
    };
  },

  async signup(name, email, password) {
    await delay(600);
    return {
      token: 'mock_jwt_token_edumentor_new',
      user: { ...MOCK_USER, name, email },
    };
  },

  async forgotPassword(email) {
    await delay(400);
    return { success: true, message: `Password reset link sent to ${email}` };
  },

  async getProfile() {
    try {
      const result = await catalystAPI.getProfile();
      return result?.data || result || MOCK_USER;
    } catch (err) {
      console.warn('[authService] getProfile fallback:', err.message);
      return MOCK_USER;
    }
  },

  async updateProfile(updates) {
    try {
      const result = await catalystAPI.updateProfile(updates);
      return result?.data || result || { ...MOCK_USER, ...updates };
    } catch (err) {
      console.warn('[authService] updateProfile fallback:', err.message);
      return { ...MOCK_USER, ...updates };
    }
  },
};
