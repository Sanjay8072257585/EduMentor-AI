import { MOCK_COURSES } from '../constants/mockData';

const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

export const courseService = {
  async getCourses() {
    await delay(400);
    return MOCK_COURSES;
  },

  async getCourseById(id) {
    await delay(300);
    const course = MOCK_COURSES.find((c) => c.id === id);
    if (!course) {
      return MOCK_COURSES[0];
    }
    return course;
  },
};
