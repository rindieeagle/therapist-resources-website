
import React from 'react';
import HomeQuestions from '@/components/HomeQuestions';
import Hero from '@/components/Hero';
import Story from '@/components/Story';
import ResourcesShowcase from '@/components/ResourcesShowcase';
import FreebieLibrary from '@/components/FreebieLibrary';
import ProjectRoadmap from '@/components/ProjectRoadmap';
import ResourceTimelines from '@/components/ResourceTimelines';
import CallToAction from '@/components/CallToAction';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Story />
      <ResourcesShowcase />
      <FreebieLibrary />
      <ProjectRoadmap />
      <CallToAction />
      <ResourceTimelines />
      <HomeQuestions />
    </>
  );
};

export default HomePage;
