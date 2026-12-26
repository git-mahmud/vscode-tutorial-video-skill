import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";
import type { Lesson } from "./types";
import assignment from "./lessons/assignment.json";
import comparison from "./lessons/comparison.json";
import conditions from "./lessons/conditions.json";
import grading from "./lessons/grading.json";

const LESSONS = { assignment, comparison, conditions, grading };

export const Root: React.FC = () => (
  <>
    {Object.entries(LESSONS).map(([id, data]) => {
      const lesson = data as unknown as Lesson;
      return (
        <Composition key={id} id={id} component={Video} defaultProps={{ lesson }}
          durationInFrames={Math.round(lesson.duration * 30)} fps={30} width={1920} height={1080} />
      );
    })}
  </>
);
