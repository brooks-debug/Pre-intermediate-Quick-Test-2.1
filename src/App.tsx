import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Pre-intermediate';
const TEST_UNIT = '2';

const GOOGLE_WEBHOOK_URL = '';
// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1 When we arrived, it _____.'], options: ['was rain', 'were raining', 'was raining'], correct: 2, explanation: '"Was raining" is correct because the past continuous describes an action already in progress when we arrived.' },
        { id: 'g2', text: ['2 The bus _____ outside the cinema.'], options: ['did stop', 'stopped', 'was stop'], correct: 1, explanation: '"Stopped" is the correct past simple form for a completed action in the past.' },
        { id: 'g3', text: ['3 We were very late, _____ we took a taxi.'], options: ['because', 'but', 'so'], correct: 2, explanation: '"So" correctly introduces the result of being very late.' },
        { id: 'g4', text: ['4 They _____ their apartment.'], options: ['didn’t liked', 'don’t liked', 'didn’t like'], correct: 2, explanation: 'After "didn’t", we use the base form of the verb: "like".' },
        { id: 'g5', text: ['5 When I _____ her, she was working in a supermarket.'], options: ['met', 'meet', 'was meeting'], correct: 0, explanation: '"Met" is the correct past simple form for a finished action in the past.' },
        { id: 'g6', text: ['6 I was really tired _____ I decided not to go out.'], options: ['so', 'but', 'because'], correct: 0, explanation: '"So" shows the result of being tired.' },
        { id: 'g7', text: ['7 Who _____ that email to?'], options: ['he wrote', 'did he write', 'he was writing'], correct: 1, explanation: 'Past simple questions use "did + subject + base verb": "did he write".' },
        { id: 'g8', text: ['8 It was really cold in Cairo, _____ it’s normally hot there.'], options: ['because', 'although', 'so'], correct: 1, explanation: '"Although" correctly shows contrast between cold weather and normally hot weather.' },
        { id: 'g9', text: ['9 _____ to a restaurant last night?'], options: ['Did you go', 'Did you went', 'Were you'], correct: 0, explanation: '"Did you go" is the correct past simple question form.' },
        { id: 'g10', text: ['10 I usually go by car, but yesterday, I _____ by bus.'], options: ['gone', 'go', 'went'], correct: 2, explanation: '"Went" is the correct past simple form of "go".' },
        { id: 'g11', text: ['11 A Were the children playing in the garden?', 'B No, they _____.'], options: ['aren’t', 'wasn’t', 'weren’t'], correct: 2, explanation: '"Weren’t" correctly answers a past continuous question with the plural subject "they".' },
        { id: 'g12', text: ['12 What _____ the weather like when you were there?'], options: ['was', 'did', 'is'], correct: 0, explanation: '"Was" is the correct past form of "be" in this question.' },
        { id: 'g13', text: ['13 We sat down on the beach. It started to rain five minutes _____!'], options: ['then', 'after', 'later'], correct: 2, explanation: '"Later" is the natural word to mean after a period of time.' },
        { id: 'g14', text: ['14 When I saw him, he _____ working; he was watching TV.'], options: ['didn’t', 'wasn’t', 'isn’t'], correct: 1, explanation: '"Wasn’t working" is the correct negative past continuous form.' },
        { id: 'g15', text: ['15 What _____ doing when you arrived?'], options: ['was he', 'were he', 'he was'], correct: 0, explanation: '"Was he" is the correct question word order for the past continuous.' },
        { id: 'g16', text: ['16 _____ it started raining, so we went inside.'], options: ['Suddenly', 'When', 'After'], correct: 0, explanation: '"Suddenly" fits naturally to show the rain began unexpectedly.' },
        { id: 'g17', text: ['17 _____ you buy any bread this morning?'], options: ['Do', 'Were', 'Did'], correct: 2, explanation: '"Did" is the correct auxiliary for a past simple question.' },
        { id: 'g18', text: ['18 He’s very tall, _____ he’s not very good at basketball.'], options: ['because', 'although', 'but'], correct: 2, explanation: '"But" correctly joins two contrasting ideas.' },
        { id: 'g19', text: ['19 What _____ on your last holiday?'], options: ['you did', 'did you do', 'did you'], correct: 1, explanation: '"Did you do" is the correct word order for a past simple question.' },
        { id: 'g20', text: ['20 A Who _____ the match?', 'B Arsenal. It was 3–0.'], options: ['won', 'did win', 'was winning'], correct: 0, explanation: '"Won" is correct because "who" is the subject of the question.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'v1', text: ['1 a _____ day'], options: ['rich', 'windy', 'young'], correct: 1, explanation: '"Windy" is the adjective that naturally collocates with "day".' },
        { id: 'v2', text: ['2 a _____ crowd'], options: ['new', 'basic', 'noisy'], correct: 2, explanation: '"Noisy" is the natural adjective to describe a crowd.' },
        { id: 'v3', text: ['3 a _____ time'], options: ['good', 'friendly', 'sunny'], correct: 0, explanation: '"A good time" is the correct fixed expression.' },
        { id: 'v4', text: ['4 a _____ hotel'], options: ['foggy', 'sunny', 'luxurious'], correct: 2, explanation: '"Luxurious" is the adjective that naturally describes a hotel.' },
        { id: 'v5', text: ['5 a _____ museum'], options: ['wonderful', 'sunny', 'helpful'], correct: 0, explanation: '"Wonderful" is the best adjective to describe a museum.' },
        { id: 'v6', text: ['6 My parents _____ a lot of money on their plane tickets.'], options: ['had', 'spent', 'booked'], correct: 1, explanation: 'We "spend" money, so "spent" is correct.' },
        { id: 'v7', text: ['7 We _____ bicycles for the week, so we could travel cheaply.'], options: ['bought', 'spent', 'hired'], correct: 2, explanation: '"Hired" means paid to use something for a short time.' },
        { id: 'v8', text: ['8 Mum and Dad often go _____ the weekend.'], options: ['swimming', 'a good time', 'away for'], correct: 2, explanation: '"Go away for the weekend" is the correct expression.' },
        { id: 'v9', text: ['9 I’m _____ our flights online.'], options: ['booking', 'having', 'renting'], correct: 0, explanation: 'We "book" flights online.' },
        { id: 'v10', text: ['10 We didn’t go _____ last year. We stayed in this country.'], options: ['abroad', 'holiday', 'sightseeing'], correct: 0, explanation: '"Abroad" means to a foreign country.' },
        { id: 'v11', text: ['11 My cousin lives _____ Canada.'], options: ['in', 'at', 'on'], correct: 0, explanation: 'We use "in" with countries: "in Canada".' },
        { id: 'v12', text: ['12 I can’t talk now. I’m _____ a bus and it’s noisy.'], options: ['in', 'at', 'on'], correct: 2, explanation: 'We say "on a bus".' },
        { id: 'v13', text: ['13 What did you study _____ university?'], options: ['in', 'at', 'on'], correct: 1, explanation: 'We say "at university".' },
        { id: 'v14', text: ['14 Please put those books back _____ the shelf.'], options: ['in', 'at', 'on'], correct: 2, explanation: 'Books go "on" a shelf.' },
        { id: 'v15', text: ['15 Are you visiting your grandparents _____ Easter?'], options: ['in', 'at', 'on'], correct: 1, explanation: 'We say "at Easter" for this holiday period.' },
        { id: 'v16', text: ['16 I _____ Carla to the new Mexican restaurant on Hills Road.'], options: ['took', 'gave', 'met'], correct: 0, explanation: '"Took" is correct because it means accompanied someone to a place.' },
        { id: 'v17', text: ['17 Never run _____ the road. It’s very dangerous.'], options: ['across', 'next', 'from'], correct: 0, explanation: 'We say "run across the road".' },
        { id: 'v18', text: ['18 We aren’t ready. Can you wait _____ us?'], options: ['to', 'on', 'for'], correct: 2, explanation: 'The correct expression is "wait for us".' },
        { id: 'v19', text: ['19 Thanks for dinner. I _____ a great time.'], options: ['passed', 'had', 'took'], correct: 1, explanation: 'The correct phrase is "had a great time".' },
        { id: 'v20', text: ['20 Sorry, I can’t stop. I’m _____ hurry.'], options: ['in a', 'with', 'to the'], correct: 0, explanation: 'The fixed phrase is "in a hurry".' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1 Which word has a different sound?'], options: ['s<b>aw</b>', 'b<b>ough</b>t', 'c<b>ou</b>ld'], correct: 2, explanation: '"Could" has a different vowel sound from "saw" and "bought".' },
        { id: 'p2', text: ['2 Which word has a different sound?'], options: ['ask<b>ed</b>', 'enjoy<b>ed</b>', 'lik<b>ed</b>'], correct: 1, explanation: '"Enjoyed" ends with a different -ed sound from "asked" and "liked".' },
        { id: 'p3', text: ['3 Which word has a different sound?'], options: ['cl<b>i</b>mbed', 'inv<b>i</b>ted', 'm<b>i</b>ssed'], correct: 2, explanation: '"Missed" has a different vowel sound from the other two words.' },
        { id: 'p4', text: ['4 Which word has a different sound?'], options: ['th<b>ough</b>t', 'p<b>u</b>t', 't<b>oo</b>k'], correct: 0, explanation: '"Thought" has a different vowel sound from "put" and "took".' },
        { id: 'p5', text: ['5 Which word has a different sound?'], options: ['sunbath<b>ed</b>', 'decid<b>ed</b>', 'invit<b>ed</b>'], correct: 0, explanation: '"Sunbathed" has a different -ed ending sound from "decided" and "invited".' },
        { id: 'p6', text: ['6 Which -ed past simple ending adds an extra syllable /ɪd/?'], options: ['start|<b>ed</b>', 'produc|<b>ed</b>', 'us|<b>ed</b>'], correct: 0, explanation: '"Started" adds an extra syllable /ɪd/.' },
        { id: 'p7', text: ['7 Which -ed past simple ending adds an extra syllable /ɪd/?'], options: ['fix|<b>ed</b>', 'decid|<b>ed</b>', 'ask|<b>ed</b>'], correct: 1, explanation: '"Decided" adds an extra syllable /ɪd/.' },
        { id: 'p8', text: ['8 Which -ed past simple ending adds an extra syllable /ɪd/?'], options: ['direct|<b>ed</b>', 'call|<b>ed</b>', 'show|<b>ed</b>'], correct: 0, explanation: '"Directed" adds an extra syllable /ɪd/.' },
        { id: 'p9', text: ['9 Which -ed past simple ending adds an extra syllable /ɪd/?'], options: ['invent|<b>ed</b>', 'play|<b>ed</b>', 'smil|<b>ed</b>'], correct: 0, explanation: '"Invented" adds an extra syllable /ɪd/.' },
        { id: 'p10', text: ['10 Which -ed past simple ending adds an extra syllable /ɪd/?'], options: ['lov|<b>ed</b>', 'hop|<b>ed</b>', 'creat|<b>ed</b>'], correct: 2, explanation: '"Created" adds an extra syllable /ɪd/.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) {
      setView('test');
      window.scrollTo(0, 0);
    }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s =>
      s.questions.forEach(q => {
        if (answers[q.id] === q.correct) score++;
      })
    );
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A', 'B', 'C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) {
        setSubmitStatus('error');
      }
      setIsSubmitting(false);
    }

    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">
              English File <span className="font-light lowercase">{TEST_LEVEL}</span>
            </h1>
          </div>
          {view === 'test' && (
            <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">
              Progress: {Object.keys(answers).length} / {totalQuestions}
            </div>
          )}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">
              QUICK TEST UNIT {TEST_UNIT}
            </h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">
                  Student Name
                </label>
                <input
                  placeholder="Enter name"
                  className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50"
                  required
                  onChange={e => setStudent({ ...student, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">
                  Class / Group
                </label>
                <input
                  placeholder="e.g. Sonaca 3"
                  className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50"
                  onChange={e => setStudent({ ...student, class: e.target.value })}
                />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">
                Start Test
              </button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6">
            {testData.sections.map(section => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium">{section.instructions}</p>
                </div>

                <div className="divide-y divide-slate-50">
                  {section.questions.map(q => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="space-y-1 mb-4">
                        {q.text.map((line, idx) => (
                          <p key={idx} className="font-bold text-slate-800 text-left text-lg leading-relaxed whitespace-pre-wrap">
                            {line}
                          </p>
                        ))}
                      </div>

                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label
                            key={optIndex}
                            className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${
                              answers[q.id] === optIndex
                                ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm'
                                : 'border-slate-100 hover:bg-slate-50'
                            }`}
                          >
                            <input
                              type="radio"
                              checked={answers[q.id] === optIndex}
                              onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))}
                              className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0"
                            />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">
                              {['A', 'B', 'C'][optIndex]}.
                            </span>
                            <span className="text-slate-700 text-left" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <button
              onClick={handleFinishTest}
              disabled={isSubmitting}
              className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all"
            >
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">
                {calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span>
              </div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">
                {student.name}
              </p>

              {submitStatus === 'success' && (
                <div className="mt-8 flex justify-center">
                  <div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs">
                    <IconCheckCircle className="w-5 h-5" /> Saved to Gradebook
                  </div>
                </div>
              )}

              <button
                onClick={() => window.location.reload()}
                className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"
              >
                <IconRotateCcw className="w-5 h-5" /> Restart Test
              </button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">
                Test Review
              </h3>

              <div className="space-y-12">
                {testData.sections.map(section => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">
                      {section.title}
                    </h4>

                    <div className="space-y-6">
                      {section.questions.map(q => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;

                        return (
                          <div
                            key={q.id}
                            className={`p-6 rounded-2xl border-2 ${
                              isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'
                            }`}
                          >
                            <div className="space-y-1 mb-4">
                              {q.text.map((line, idx) => (
                                <p key={idx} className="font-bold text-slate-800 text-left whitespace-pre-wrap">
                                  {line}
                                </p>
                              ))}
                            </div>

                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;

                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';

                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A', 'B', 'C'][i]}.</span>
                                      <span dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>

                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">
                                Explanation:
                              </span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">
                                {q.explanation}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}