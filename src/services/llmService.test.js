import { sendMessageToLLM } from "./llmService";
import { findTopics, NOT_COVERED, TOPICS } from "./chatAnswers";

const topicOf = (question) => findTopics(question)[0]?.id;

describe("chat answers", () => {
  test.each([
    ["Tell me about your experience", "experience"],
    ["What's his work history?", "experience"],
    ["Where has Lance worked?", "experience"],
    ["What does Lance do?", "alayacare"],
    ["Where does he work now?", "alayacare"],
    ["What is his current role?", "alayacare"],
    ["Tell me about AlayaCare", "alayacare"],
    ["What did he do at VOGLIO?", "voglio"],
    ["What was his previous job?", "voglio"],
    ["What are your technical skills?", "skills"],
    ["What tools does he use?", "skills"],
    ["Can he code?", "coding"],
    ["What programming languages does he know?", "coding"],
    ["Does he know React?", "coding"],
    ["Does he have experience with SQL?", "data"],
    ["Is he good with Excel?", "data"],
    ["Does he know Python?", "unlistedSkill"],
    ["Has he used C++?", "unlistedSkill"],
    ["Any Power BI experience?", "unlistedSkill"],
    ["Does Lance have Epic certification?", "epic"],
    ["Has he worked with an EHR?", "epic"],
    ["Is he a good fit for a healthcare analyst role?", "fit"],
    ["Why should we hire Lance?", "fit"],
    ["What are his strengths?", "fit"],
    ["What is his biggest accomplishment?", "achievements"],
    ["What are his weaknesses?", "weakness"],
    ["Why did he leave physical therapy?", "careerChange"],
    ["How did he get into tech?", "careerChange"],
    ["What was the pandemic pivot?", "careerChange"],
    ["Was he a physical therapist?", "clinical"],
    ["What's his healthcare background?", "clinical"],
    ["Has he worked with patients?", "clinical"],
    ["Does he know HIPAA?", "compliance"],
    ["What is his experience with PDGM?", "compliance"],
    ["How many years of experience does he have?", "years"],
    ["Can he gather requirements?", "requirements"],
    ["Has he trained users?", "training"],
    ["Is he a team player?", "teamwork"],
    ["Does he have leadership experience?", "teamwork"],
    ["What about accessibility?", "accessibility"],
    ["What projects have you worked on?", "projects"],
    ["What has he built?", "projects"],
    ["Tell me about Pain Point", "painPoint"],
    ["What is Duelist?", "duelist"],
    ["What's Poddr?", "poddr"],
    ["Tell me about the Chrome extension", "adSkipper"],
    ["What degree does he have?", "education"],
    ["Where did he go to school?", "education"],
    ["Does he have any certifications?", "education"],
    ["Where is Lance located?", "location"],
    ["Where does he live?", "location"],
    ["Does he work remotely?", "location"],
    ["Would he relocate?", "relocation"],
    ["What are his hobbies?", "interests"],
    ["What does he do for fun?", "interests"],
    ["Can I see your resume?", "resume"],
    ["Can I see your résumé?", "resume"],
    ["How can I contact you?", "contact"],
    ["What's his email?", "contact"],
    ["Is he looking for a job?", "availability"],
    ["What is his salary expectation?", "salary"],
    ["Does he need visa sponsorship?", "workAuthorization"],
    ["How old is he?", "personal"],
    ["Who is Lance?", "about"],
    ["Tell me about yourself", "about"],
    ["Are you a real person?", "bot"],
    ["How was this site made?", "site"],
    ["Hello", "greeting"],
    ["What can I ask?", "greeting"],
    ["Thanks!", "thanks"],
    ["What's Lance's story?", "careerChange"],
    ["What are his career goals?", "goals"],
    ["What does he want to do next?", "goals"],
    ["Does he have a license?", "license"],
    ["Who are his clients?", "clients"],
    ["What industries has he worked in?", "clients"],
    ["Does he know AWS?", "coding"],
    ["Which project is he most proud of?", "projects"],
    ["What makes him different?", "fit"],
    ["Is he good at communication?", "teamwork"],
    ["What's he like to work with?", "teamwork"],
    ["Why did he leave AlayaCare?", "weakness"],
    ["whats his experiance", "experience"],
    ["tell me his skils", "skills"],
  ])("%s -> %s", (question, expected) => {
    expect(topicOf(question)).toBe(expected);
  });

  test("answers two broad topics asked together", () => {
    expect(
      findTopics("What are his skills and education?").map(({ id }) => id)
    ).toEqual(["education", "skills"]);
  });

  test("every 'tell me more' link points to a real topic", () => {
    const ids = TOPICS.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    TOPICS.filter(({ more }) => more).forEach(({ more }) =>
      expect(ids).toContain(more)
    );
  });
});

describe("sendMessageToLLM", () => {
  test("answers without any network request", async () => {
    global.fetch = jest.fn();
    expect(await sendMessageToLLM("Tell me about AlayaCare")).toContain(
      "Senior Implementation Specialist"
    );
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("follows up on 'tell me more'", async () => {
    await sendMessageToLLM("What experience does he have?");
    expect(await sendMessageToLLM("Tell me more")).toContain("AlayaCare");
    expect(await sendMessageToLLM("yes please")).toContain("VOGLIO");
  });

  test("says so when a question isn't covered", async () => {
    expect(await sendMessageToLLM("What is the capital of France?")).toBe(
      NOT_COVERED
    );
  });

  test.each(["", null, undefined])("handles %p", async (message) => {
    expect(await sendMessageToLLM(message)).toBe(NOT_COVERED);
  });
});
