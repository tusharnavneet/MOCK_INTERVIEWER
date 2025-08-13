import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { TooltipButton } from "./tooltip-button";
import { Volume2, VolumeX } from "lucide-react";
import { RecordAnswer } from "./record-answer";

interface QuestionSectionProps {
  questions: { question: string; answer: string }[];
}

export const QuestionSection = ({ questions }: QuestionSectionProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isWebCam, setIsWebCam] = useState(false);
  const [currentTab, setCurrentTab] = useState(questions[0]?.question);

  const [currentSpeech, setCurrentSpeech] =
    useState<SpeechSynthesisUtterance | null>(null);

  const handlePlayQuestion = (qst: string) => {
    if (isPlaying && currentSpeech) {
      // stop the speech if already playing
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setCurrentSpeech(null);
    } else {
      if ("speechSynthesis" in window) {
        const speech = new SpeechSynthesisUtterance(qst);
        window.speechSynthesis.speak(speech);
        setIsPlaying(true);
        setCurrentSpeech(speech);

        // handle the speech end
        speech.onend = () => {
          setIsPlaying(false);
          setCurrentSpeech(null);
        };
      }
    }
  };

  // Extract interview ID from URL path
  const getInterviewId = () => {
    const pathParts = window.location.pathname.split('/');
    // The URL format is /generate/interview/fBfkF98WtdHDTuzkRPrW/start
    // So we need the ID which is the 4th part (index 3)
    const interviewId = pathParts[3];
    return interviewId;
  };

  // Handle navigation to next question
  const handleNext = (currentIndex: number) => {
    if (currentIndex < questions.length - 1) {
      const nextQuestion = questions[currentIndex + 1].question;
      setCurrentTab(nextQuestion);
    }
  };

  // Handle submission with the exact URL format you specified
  const handleSubmit = () => {
    const interviewId = getInterviewId();
    if (interviewId) {
      // Using the exact URL format you provided
      window.location.href = `/generate/feedback/${interviewId}`;
    } else {
      alert("Interview ID is missing!");
    }
  };

  return (
    <div className="w-full min-h-96 border rounded-md p-4">
      <Tabs
        value={currentTab}
        onValueChange={setCurrentTab}
        className="w-full space-y-12"
        orientation="vertical"
      >
        <TabsList className="bg-transparent w-full flex flex-wrap items-center justify-start gap-4">
          {questions?.map((tab, i) => (
            <TabsTrigger
              className={cn(
                "data-[state=active]:bg-emerald-200 data-[state=active]:shadow-md text-xs px-2"
              )}
              key={tab.question}
              value={tab.question}
            >
              {`Question #${i + 1}`}
            </TabsTrigger>
          ))}
        </TabsList>

        {questions?.map((tab, i) => (
          <TabsContent key={i} value={tab.question}>
            <p className="text-base text-left tracking-wide text-neutral-500">
              {tab.question}
            </p>

            <div className="w-full flex items-center justify-end">
              <TooltipButton
                content={isPlaying ? "Stop" : "Start"}
                icon={
                  isPlaying ? (
                    <VolumeX className="min-w-5 min-h-5 text-muted-foreground" />
                  ) : (
                    <Volume2 className="min-w-5 min-h-5 text-muted-foreground" />
                  )
                }
                onClick={() => handlePlayQuestion(tab.question)}
              />
            </div>
             
            <div className="mt-4 flex justify-end">
              {i < questions.length - 1 ? (
                <button
                  className="px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600"
                  onClick={() => handleNext(i)}
                >
                  Next
                </button>
              ) : (
                <button
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                  onClick={handleSubmit}
                >
                  Submit
                </button>
              )}
            </div>

            <RecordAnswer
              question={tab}
              isWebCam={isWebCam}
              setIsWebCam={setIsWebCam}
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};