<template>
  <main>
    <h1>Things I've Done</h1>
    <div class=projects>
    <ProjectCard title="Solar System Simulation"
      description="A 3D Solar System visualization built with Three.js and Vite, featuring all eight planets with relative sizing, lighting and orbital motion, an Earth-orbiting Moon, Saturn’s rings, a 500+ object asteroid belt, orbit paths, labels, interactive camera controls, planet tracking, simulation speed controls, and a custom animated Sun shader."
      src="/solarsystem.png" altText="solar system" url="https://github.com/Ryanjones0911/UTD-Graphics-Final-Project" />
    <ProjectCard title="Assessment Helper"
                 description="A faculty assessment and peer observation management application developed as a senior capstone project at UT Dallas. As Database co-lead, I worked on relational database architecture, PostgreSQL, automated university data ingestion, faculty data anonymization, and containerized deployment. The application facilitates observation scheduling, evaluation cycles, faculty management, and feedback collection."
                 src="/AssessmentHelper.png" altText="Assessment Helper Page Example" url="https://github.com/CapstoneUTDTeam2/AssessmentHelperCapstone.git"/>
    </div>
  </main>
</template>

<script setup lang="ts">
import ProjectCard from '@/components/ProjectCard.vue';
</script>

<style scoped>
main {
  display: grid;
  place-content: center;
  text-align: center;
  min-height: 30vh;
  max-width: 850px;
  margin-left: auto;
  margin-right: auto;
  padding-top: 3rem;
  gap: 1.5rem;
}
.projects {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
}

.projects > * {
  flex: 0 1 30%;
  min-width: 400px;
  box-sizing: border-box;
}
</style>
