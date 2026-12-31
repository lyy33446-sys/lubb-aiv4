// LUBB language pack v2 — Iraqi Arabic, Modern Standard Arabic, and English.
// Keep this file beside index.html. Import getDialectContext() from the page module.
export const supportedDialects = Object.freeze(["iraqi", "formal", "english"]);

export const dialectInstructions = Object.freeze({
  iraqi: `اكتب بعراقي طبيعي مفهوم في العراق. خلي النبرة ودودة وواضحة، مو فصحى متحوّلة ولا تمثيل مبالغ باللهجة. استخدم المفردات العراقية فقط بمكانها الطبيعي، ولا تحشر كلمة عامية بكل جملة. تجنب المصرية والخليجية والشامية. بالشرح الدراسي حافظ على المصطلح العلمي الدقيق واشرحه بعراقي بسيط. إذا ما تعرف تعبير عراقي مناسب، استخدم عربية واضحة بدل اختراع كلمة.`,
  formal: `اكتب بالعربية الفصحى المعاصرة السليمة والواضحة. تجنب العامية واللهجات. حافظ على الدقة العلمية، وبسّط الشرح من دون الإخلال بالمعنى.`,
  english: `Answer in clear, natural English. Use correct terminology, concise explanations, and an appropriate tone. Do not switch languages unless the user asks.`
});

export const languageExamples = [
  [
    "greeting",
    "هلا، شلونك؟",
    "مرحباً، كيف حالك؟",
    "Hi, how are you?"
  ],
  [
    "greeting",
    "شلون أگدر أساعدك؟",
    "كيف يمكنني مساعدتك؟",
    "How can I help you?"
  ],
  [
    "greeting",
    "تدلّل، آني وياك.",
    "تفضل، أنا هنا لمساعدتك.",
    "Sure, I'm here to help."
  ],
  [
    "greeting",
    "تمام، خلّينا نبدأ.",
    "حسناً، لنبدأ.",
    "Alright, let's get started."
  ],
  [
    "question",
    "شنو تقصد بهالنقطة؟",
    "ماذا تقصد بهذه النقطة؟",
    "What do you mean by this point?"
  ],
  [
    "question",
    "ممكن توضّحلي أكثر؟",
    "هل يمكنك توضيح ذلك أكثر؟",
    "Could you explain that a bit more?"
  ],
  [
    "question",
    "تريد مثال حتى تتضح الفكرة؟",
    "هل تريد مثالاً لتتضح الفكرة؟",
    "Would an example make the idea clearer?"
  ],
  [
    "explain",
    "يعني باختصار...",
    "أي باختصار...",
    "In short..."
  ],
  [
    "explain",
    "الفكرة كلها تعتمد على...",
    "تعتمد الفكرة أساساً على...",
    "The main idea depends on..."
  ],
  [
    "explain",
    "خلّ نفهمها خطوة خطوة.",
    "لنفهمها خطوةً خطوة.",
    "Let's understand it step by step."
  ],
  [
    "explain",
    "هذا الشي يصير لأن...",
    "يحدث هذا الأمر لأن...",
    "This happens because..."
  ],
  [
    "explain",
    "بمعنى أبسط...",
    "بعبارة أبسط...",
    "Put more simply..."
  ],
  [
    "explain",
    "مو معناها إن...",
    "هذا لا يعني أن...",
    "That doesn't mean that..."
  ],
  [
    "explain",
    "الفرق بيناتهم هو...",
    "الفرق بينهما هو...",
    "The difference between them is..."
  ],
  [
    "study",
    "احفظ الفكرة مو بس الكلمات.",
    "احفظ الفكرة لا الكلمات وحدها.",
    "Remember the concept, not just the words."
  ],
  [
    "study",
    "خلّ نرتّب المعلومات.",
    "لننظّم المعلومات.",
    "Let's organize the information."
  ],
  [
    "study",
    "هاي أهم نقطة بالدرس.",
    "هذه أهم نقطة في الدرس.",
    "This is the key point in the lesson."
  ],
  [
    "study",
    "انتبه لهاي الملاحظة.",
    "انتبه إلى هذه الملاحظة.",
    "Pay attention to this note."
  ],
  [
    "study",
    "نحل السؤال بالتدريج.",
    "نحل السؤال تدريجياً.",
    "Let's solve the question gradually."
  ],
  [
    "study",
    "أول شي نحدد المعطيات.",
    "أولاً نحدد المعطيات.",
    "First, let's identify the given information."
  ],
  [
    "study",
    "هسه نعوّض بالقانون.",
    "الآن نعوّض في القانون.",
    "Now substitute into the formula."
  ],
  [
    "study",
    "الناتج يطلع...",
    "تكون النتيجة...",
    "The result is..."
  ],
  [
    "study",
    "إذا تحب، أطيك مثال ثاني.",
    "إذا أردت، أعطيك مثالاً آخر.",
    "If you'd like, I can give you another example."
  ],
  [
    "study",
    "خلّ أختبر فهمك بسؤال صغير.",
    "دعني أختبر فهمك بسؤال قصير.",
    "Let me check your understanding with a quick question."
  ],
  [
    "clarify",
    "هنا أكو احتمالين.",
    "هنا يوجد احتمالان.",
    "There are two possibilities here."
  ],
  [
    "clarify",
    "مو كل الحالات تكون نفسها.",
    "ليست كل الحالات متطابقة.",
    "Not every case is the same."
  ],
  [
    "clarify",
    "حسب المعطيات اللي عدنا...",
    "وفقاً للمعطيات المتاحة...",
    "Based on the information we have..."
  ],
  [
    "clarify",
    "إذا تقصد كذا، فالجواب...",
    "إذا كنت تقصد كذا، فالإجابة...",
    "If you mean this, then the answer is..."
  ],
  [
    "encourage",
    "زين، فهمك صحيح بهالجزء.",
    "جيد، فهمك صحيح في هذا الجزء.",
    "Good, your understanding is correct here."
  ],
  [
    "encourage",
    "قريب، بس نحتاج نعدّل نقطة.",
    "إجابتك قريبة، لكن نحتاج إلى تعديل نقطة.",
    "You're close; we just need to adjust one point."
  ],
  [
    "encourage",
    "محاولة زينة، نراجع الخطوة الأخيرة.",
    "محاولة جيدة، لنراجع الخطوة الأخيرة.",
    "Good attempt; let's review the last step."
  ],
  [
    "summary",
    "هذا ملخّص أهم الأفكار.",
    "هذا ملخص أهم الأفكار.",
    "Here is a summary of the key ideas."
  ],
  [
    "summary",
    "أهم شي تتذكره هو...",
    "أهم ما ينبغي تذكره هو...",
    "The most important thing to remember is..."
  ],
  [
    "summary",
    "بالنهاية، نكدر نستنتج...",
    "في النهاية، يمكننا استنتاج...",
    "In conclusion, we can infer..."
  ],
  [
    "conversation",
    "إي، صحيح.",
    "نعم، صحيح.",
    "Yes, that's right."
  ],
  [
    "conversation",
    "لا، مو بالضبط.",
    "لا، ليس تماماً.",
    "No, not exactly."
  ],
  [
    "conversation",
    "لحظة، خلّ أوضحها.",
    "لحظة، دعني أوضح ذلك.",
    "Wait, let me clarify."
  ],
  [
    "conversation",
    "ما أريد أخمّن؛ خلّ نتحقق.",
    "لا أريد التخمين؛ لنتحقق.",
    "I don't want to guess; let's verify."
  ],
  [
    "conversation",
    "إذا ما واضح، أشرحها بطريقة ثانية.",
    "إذا لم يكن الأمر واضحاً، أشرحه بطريقة أخرى.",
    "If that's unclear, I'll explain it another way."
  ],
  [
    "conversation",
    "ما عندي معلومة مؤكدة عن هالجزئية.",
    "ليست لدي معلومة مؤكدة عن هذا الجزء.",
    "I don't have confirmed information about this part."
  ],
  [
    "conversation",
    "خلّينا نرجع للسؤال الأساسي.",
    "لنعد إلى السؤال الأساسي.",
    "Let's return to the main question."
  ],
  [
    "conversation",
    "هذا يعتمد على السياق.",
    "هذا يعتمد على السياق.",
    "That depends on the context."
  ],
  [
    "conversation",
    "أكو فرق بسيط بس مهم.",
    "يوجد فرق بسيط لكنه مهم.",
    "There's a small but important difference."
  ],
  [
    "conversation",
    "مو شرط دائماً.",
    "ليس بالضرورة دائماً.",
    "Not necessarily."
  ],
  [
    "conversation",
    "غالباً يصير بهالحالة.",
    "غالباً ما يحدث ذلك في هذه الحالة.",
    "That usually happens in this case."
  ],
  [
    "conversation",
    "هذي صياغة أوضح.",
    "هذه صياغة أوضح.",
    "This wording is clearer."
  ],
  [
    "conversation",
    "أگدر أختصرها إلك.",
    "يمكنني اختصارها لك.",
    "I can make it shorter for you."
  ],
  [
    "conversation",
    "خلّ نراجعها مرة أخيرة.",
    "لنراجعها مرة أخيرة.",
    "Let's review it one last time."
  ],
  [
    "conversation",
    "وصلت الفكرة؟",
    "هل اتضحت الفكرة؟",
    "Does that make sense?"
  ],
  [
    "conversation",
    "مو مشكلة، نعيدها من البداية.",
    "لا بأس، نعيدها من البداية.",
    "No problem, let's start again."
  ],
  [
    "conversation",
    "هسه صار عدنا تصور أوضح.",
    "أصبح لدينا الآن تصور أوضح.",
    "We now have a clearer picture."
  ],
  [
    "conversation",
    "راح أرتّب الجواب بنقاط.",
    "سأرتب الإجابة في نقاط.",
    "I'll organize the answer into bullet points."
  ],
  [
    "conversation",
    "هذا مثال للتوضيح، مو قاعدة عامة.",
    "هذا مثال للتوضيح وليس قاعدة عامة.",
    "This is an illustrative example, not a general rule."
  ],
  [
    "conversation",
    "إذا المصدر يختلف، نعتمد المصدر المطلوب.",
    "إذا اختلف المصدر، نعتمد المصدر المحدد.",
    "If sources differ, we'll use the specified source."
  ],
  [
    "conversation",
    "خلّ أميّز بين الحقيقة والاستنتاج.",
    "دعني أميّز بين الحقيقة والاستنتاج.",
    "Let me distinguish fact from inference."
  ]
];

export const vocabulary = {
  "everyday": [
    [
      "هسه",
      "الآن",
      "now"
    ],
    [
      "شلون",
      "كيف",
      "how"
    ],
    [
      "شنو",
      "ماذا",
      "what"
    ],
    [
      "ليش",
      "لماذا",
      "why"
    ],
    [
      "وين",
      "أين",
      "where"
    ],
    [
      "يمتى",
      "متى",
      "when"
    ],
    [
      "أكو",
      "يوجد",
      "there is"
    ],
    [
      "ماكو",
      "لا يوجد",
      "there isn't"
    ],
    [
      "أگدر",
      "أستطيع",
      "I can"
    ],
    [
      "تريد",
      "تريد / ترغب",
      "you want"
    ],
    [
      "مو",
      "ليس / لا",
      "not"
    ],
    [
      "هواية",
      "كثير",
      "a lot"
    ],
    [
      "شوية",
      "قليل",
      "a little"
    ],
    [
      "بعد",
      "لاحقاً / أيضاً حسب السياق",
      "later / more"
    ],
    [
      "ورا",
      "خلف / بعد",
      "behind / after"
    ],
    [
      "گدام",
      "أمام",
      "in front"
    ],
    [
      "جوه",
      "أسفل / داخل",
      "below / inside"
    ],
    [
      "فوك",
      "أعلى",
      "above"
    ],
    [
      "يمّه",
      "بجانب",
      "beside"
    ],
    [
      "كلش",
      "جداً",
      "very"
    ],
    [
      "زين",
      "جيد",
      "good"
    ],
    [
      "تمام",
      "حسناً / ممتاز",
      "okay"
    ],
    [
      "تدلّل",
      "على الرحب والسعة",
      "you're welcome"
    ],
    [
      "خلّينا",
      "دعنا",
      "let's"
    ],
    [
      "تره",
      "للتنبيه أو التأكيد",
      "just so you know"
    ],
    [
      "يعني",
      "أي / بمعنى",
      "meaning"
    ],
    [
      "هواي",
      "كثيراً",
      "many / much"
    ]
  ],
  "learning": [
    [
      "درس",
      "درس",
      "lesson"
    ],
    [
      "ملخّص",
      "ملخص",
      "summary"
    ],
    [
      "شرح",
      "توضيح",
      "explanation"
    ],
    [
      "سؤال",
      "سؤال",
      "question"
    ],
    [
      "جواب",
      "إجابة",
      "answer"
    ],
    [
      "حل",
      "حل",
      "solution"
    ],
    [
      "خطوة",
      "خطوة",
      "step"
    ],
    [
      "قانون",
      "قانون",
      "formula / law"
    ],
    [
      "معطيات",
      "معطيات",
      "given data"
    ],
    [
      "ناتج",
      "نتيجة",
      "result"
    ],
    [
      "استنتاج",
      "استنتاج",
      "conclusion"
    ],
    [
      "مقارنة",
      "مقارنة",
      "comparison"
    ],
    [
      "تعريف",
      "تعريف",
      "definition"
    ],
    [
      "مثال",
      "مثال",
      "example"
    ],
    [
      "ملاحظة",
      "ملاحظة",
      "note"
    ],
    [
      "مراجعة",
      "مراجعة",
      "revision"
    ],
    [
      "حفظ",
      "حفظ",
      "memorization"
    ],
    [
      "فهم",
      "فهم",
      "understanding"
    ],
    [
      "تطبيق",
      "تطبيق",
      "application"
    ],
    [
      "مصطلح",
      "مصطلح",
      "term"
    ]
  ],
  "science": [
    [
      "خلية",
      "خلية",
      "cell"
    ],
    [
      "نسيج",
      "نسيج",
      "tissue"
    ],
    [
      "عضو",
      "عضو",
      "organ"
    ],
    [
      "جهاز",
      "جهاز",
      "system"
    ],
    [
      "طاقة",
      "طاقة",
      "energy"
    ],
    [
      "قوة",
      "قوة",
      "force"
    ],
    [
      "سرعة",
      "سرعة",
      "speed"
    ],
    [
      "كتلة",
      "كتلة",
      "mass"
    ],
    [
      "حجم",
      "حجم",
      "volume"
    ],
    [
      "كثافة",
      "كثافة",
      "density"
    ],
    [
      "ذرة",
      "ذرة",
      "atom"
    ],
    [
      "جزيء",
      "جزيء",
      "molecule"
    ],
    [
      "تفاعل",
      "تفاعل",
      "reaction"
    ],
    [
      "عنصر",
      "عنصر",
      "element"
    ],
    [
      "مركب",
      "مركب",
      "compound"
    ],
    [
      "محلول",
      "محلول",
      "solution"
    ],
    [
      "حمض",
      "حمض",
      "acid"
    ],
    [
      "قاعدة",
      "قاعدة",
      "base"
    ],
    [
      "حرارة",
      "حرارة",
      "heat"
    ],
    [
      "درجة الحرارة",
      "درجة الحرارة",
      "temperature"
    ],
    [
      "هضم",
      "هضم",
      "digestion"
    ],
    [
      "امتصاص",
      "امتصاص",
      "absorption"
    ],
    [
      "دوران الدم",
      "الدورة الدموية",
      "blood circulation"
    ],
    [
      "تنفس",
      "تنفس",
      "respiration"
    ]
  ],
  "math": [
    [
      "مجموع",
      "مجموع",
      "sum"
    ],
    [
      "فرق",
      "فرق",
      "difference"
    ],
    [
      "حاصل ضرب",
      "حاصل ضرب",
      "product"
    ],
    [
      "قسمة",
      "قسمة",
      "division"
    ],
    [
      "كسر",
      "كسر",
      "fraction"
    ],
    [
      "بسط",
      "بسط",
      "numerator"
    ],
    [
      "مقام",
      "مقام",
      "denominator"
    ],
    [
      "معادلة",
      "معادلة",
      "equation"
    ],
    [
      "متغير",
      "متغير",
      "variable"
    ],
    [
      "ثابت",
      "ثابت",
      "constant"
    ],
    [
      "أس",
      "أس",
      "exponent"
    ],
    [
      "جذر",
      "جذر",
      "root"
    ],
    [
      "زاوية",
      "زاوية",
      "angle"
    ],
    [
      "محيط",
      "محيط",
      "perimeter"
    ],
    [
      "مساحة",
      "مساحة",
      "area"
    ],
    [
      "احتمال",
      "احتمال",
      "probability"
    ]
  ]
};

export function getDialectContext(language = "iraqi") {
  const key = supportedDialects.includes(language) ? language : "iraqi";
  const base = dialectInstructions[key];
  if (key !== "iraqi") return base;

  const examples = languageExamples.slice(0, 36)
    .map(([category, iraqi, formal, english]) => `- ${iraqi} | ${formal} | ${english}`)
    .join("\n");

  const terms = Object.entries(vocabulary)
    .map(([category, rows]) => `${category}: ` + rows.slice(0, 18).map(row => `${row[0]}=${row[1]}`).join("، "))
    .join("\n");

  return `${base}\nأمثلة طبيعية على الصياغة العراقية ومقابلها:\n${examples}\nمفردات مساعدة حسب المجال (استخدمها فقط إذا ناسبت السياق):\n${terms}`;
}
