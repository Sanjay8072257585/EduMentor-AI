import React, { useEffect, useState } from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { ProgressBar } from '../components/common/ProgressBar';
import { Button } from '../components/common/Button';
import { courseService } from '../services/courseService';
import { BookOpen, Play, Star, Users } from 'lucide-react';

export const MyCourses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    courseService.getCourses().then(setCourses);
  }, []);

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">My Enrolled Courses</h1>
          <p className="text-xs text-slate-400">Track module completions & video lectures</p>
        </div>
        <Badge variant="primary">{courses.length} Active Courses</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="flex flex-col justify-between gap-4 p-5">
            <div className="flex flex-col gap-3">
              <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
                  <div className="p-3 rounded-full bg-blue-600/90 text-white shadow-lg cursor-pointer hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-white" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Badge variant="slate">{course.category}</Badge>
                <div className="flex items-center gap-1 text-xs text-amber-400 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {course.rating}
                </div>
              </div>

              <h3 className="text-sm font-bold text-white line-clamp-2">{course.title}</h3>
              <p className="text-[11px] text-slate-400">{course.instructor}</p>

              <ProgressBar progress={course.progress} variant="primary" />
            </div>

            <Button variant="secondary" size="sm" icon={Play}>
              Continue Lesson
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
