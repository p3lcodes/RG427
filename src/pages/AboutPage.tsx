import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, GraduationCap, MapPin, Calendar, Award } from 'lucide-react';
import candidatePortrait from '@/assets/candidate-portrait.png';
import campaignLogo from '@/assets/campaign-logo.png';

const milestones = [
  { year: '2017 - Present', title: 'Member of Parliament, Saku Constituency', description: 'First elected to represent the people of Saku' },
  { year: '2022', title: 'Re-elected MP, Saku Constituency', description: 'Won on UDA ticket with 7,192 votes' },
  { year: '2023', title: 'Announced Gubernatorial Bid', description: 'Declared intention to run for Marsabit Governor in 2027' },
];

const achievements = [
  'Infrastructure Development - Roads and water projects in Saku',
  'Education Support - Bursaries for over 5,000 students',
  'Healthcare Initiatives - Medical camps and facility upgrades',
  'Youth Empowerment - Job creation and skills training programs',
];

export default function AboutPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl space-y-6 animate-fade-in">
        {/* Hero Section */}
        <Card className="overflow-hidden">
          <div className="bg-primary p-6 flex items-center gap-6">
            <img 
              src={candidatePortrait} 
              alt="Hon. Dido Ali Raso" 
              className="w-32 h-32 rounded-xl object-cover border-4 border-primary-foreground/20"
            />
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <img src={campaignLogo} alt="" className="w-10 h-10" />
                <Badge className="bg-secondary text-secondary-foreground">2027 Governor Aspirant</Badge>
              </div>
              <h1 className="text-xl font-bold text-primary-foreground leading-tight tracking-tight">Hon. Dido Ali Raso</h1>
              <p className="text-primary-foreground/80 flex items-center gap-2 mt-1 leading-snug">
                <MapPin className="h-4 w-4" />
                Member of Parliament, Saku Constituency, Marsabit County
              </p>
            </div>
          </div>
        </Card>

        {/* Biography */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2 leading-tight tracking-tight">
            <Briefcase className="h-5 w-5 text-primary" />
            Biography
          </h2>
          <div className="prose prose-sm max-w-none text-muted-foreground">
            <p className="mb-3">
              Hon. Dido Ali Raso is a distinguished Kenyan politician serving as the Member of Parliament 
              for Saku Constituency in Marsabit County. Known for his dedication to grassroots development 
              and community service, he has been at the forefront of championing development projects in 
              the ASAL (Arid and Semi-Arid Lands) regions of Kenya.
            </p>
            <p className="mb-3">
              First elected in 2017 and re-elected in 2022 on the United Democratic Alliance (UDA) ticket, 
              Hon. Raso has consistently advocated for infrastructure development, education access, healthcare 
              improvement, and economic empowerment for the people of Marsabit County.
            </p>
            <p>
              In December 2023, he announced his intention to contest for the Marsabit Governor seat in the 
              2027 General Elections, with a vision to bring transformative leadership and development to 
              the entire county.
            </p>
          </div>
        </Card>

        {/* Political Journey */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Political Journey
          </h2>
          <div className="space-y-4">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border mt-1" />
                  )}
                </div>
                <div className="pb-4">
                  <p className="text-sm font-medium text-primary">{milestone.year}</p>
                  <h3 className="font-semibold text-foreground leading-tight">{milestone.title}</h3>
                  <p className="text-sm text-muted-foreground leading-snug">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Key Achievements */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            Key Achievements
          </h2>
          <ul className="space-y-3">
            {achievements.map((achievement, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                <span className="text-muted-foreground">{achievement}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Education */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            Education & Background
          </h2>
          <p className="text-muted-foreground">
            Hon. Dido Ali Raso holds a strong academic background and has dedicated his career to 
            public service and community development. His experience in grassroots organizing and 
            community engagement has been instrumental in his political success and continued 
            commitment to the people of Marsabit County.
          </p>
        </Card>
      </div>
    </AppLayout>
  );
}
