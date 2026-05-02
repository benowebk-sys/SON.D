const railwayQuiz = [
  // --- Task 1: True or False (45 Questions) ---
  {
    type: "TF",
    question: "The compressor is located on each wagon to draw air from the atmosphere.",
    translation: "يقع الضاغط (Compressor) في كل عربة لسحب الهواء من الغلاف الجوي.",
    options: ["True", "False"],
    answer: "False",
    hint: "The compressor is actually located on the locomotive, not every wagon.",
    hintTranslation: "الضاغط موجود في القاطرة (الجرار) فقط وليس في كل عربة."
  },
  {
    type: "TF",
    question: "The Main Reservoir stores compressed air so there is enough air even when the compressor is not running.",
    translation: "يخزن الخزان الرئيسي الهواء المضغوط لضمان وجود هواء كافٍ حتى عند توقف الضاغط.",
    options: ["True", "False"],
    answer: "True",
    hint: "It acts as a large storage tank for the entire train system.",
    hintTranslation: "يعمل كخزان تخزين كبير لنظام القطار بالكامل."
  },
  {
    type: "TF",
    question: "When the pressure in the brake pipe drops, all wagons release their brakes.",
    translation: "عندما ينخفض الضغط في ماسورة الفرامل، تقوم جميع العربات بفك الفرامل.",
    options: ["True", "False"],
    answer: "False",
    hint: "A drop in pressure triggers the brakes to apply (Fail-safe design).",
    hintTranslation: "انخفاض الضغط يؤدي إلى تعشيق الفرامل (تصميم الحماية من الفشل)."
  },
  {
    type: "TF",
    question: "The Auxiliary Reservoir stores compressed air exclusively for that wagon's brakes.",
    translation: "يخزن الخزان المساعد الهواء المضغوط حصرياً لفرامل تلك العربة.",
    options: ["True", "False"],
    answer: "True",
    hint: "Each wagon has its own auxiliary reservoir for independent braking.",
    hintTranslation: "كل عربة لها خزان مساعد خاص بها للفرملة المستقلة."
  },
  {
    type: "TF",
    question: "The Triple Valve applies brakes when the brake pipe pressure drops and releases them when it rises again.",
    translation: "يقوم الصمام الثلاثي بتعشيق الفرامل عند انخفاض ضغط ماسورة الفرامل ويفكها عند ارتفاعه مرة أخرى.",
    options: ["True", "False"],
    answer: "True",
    hint: "This valve is known as the 'brain' of the braking system.",
    hintTranslation: "يُعرف هذا الصمام بأنه 'عقل' نظام الفرامل."
  },
  {
    type: "TF",
    question: "In the air brake system, if the brake pipe breaks or leaks, the train brakes by itself.",
    translation: "في نظام الفرامل الهوائية، إذا انكسرت ماسورة الفرامل أو حدث تسريب، يتفرمل القطار تلقائياً.",
    options: ["True", "False"],
    answer: "True",
    hint: "This is a key fail-safe safety feature.",
    hintTranslation: "هذه ميزة أمان أساسية للحماية من الحوادث."
  },
  {
    type: "TF",
    question: "The air intake filter of the compressor should be cleaned or replaced every 1 to 2 years.",
    translation: "يجب تنظيف أو استبدال مرشح سحب الهواء للضاغط كل سنة أو سنتين.",
    options: ["True", "False"],
    answer: "False",
    hint: "It should be serviced every 3-6 months to prevent overworking the compressor.",
    hintTranslation: "يجب صيانته كل 3-6 أشهر لمنع إجهاد الضاغط."
  },
  {
    type: "TF",
    question: "Draining moisture from the reservoirs should be done daily to prevent winter brake failures.",
    translation: "يجب تصريف الرطوبة من الخزانات يومياً لمنع أعطال الفرامل في الشتاء.",
    options: ["True", "False"],
    answer: "True",
    hint: "Water condensation can freeze and block air flow in cold weather.",
    hintTranslation: "تكثف المياه يمكن أن يتجمد ويسد تدفق الهواء في الطقس البارد."
  },
  {
    type: "TF",
    question: "Triple and Control valves are precision devices that cannot be serviced in the field by wiping with a rag.",
    translation: "الصمامات الثلاثية وصمامات التحكم هي أجهزة دقيقة لا يمكن صيانتها في الموقع بمسحها بقطعة قماش.",
    options: ["True", "False"],
    answer: "True",
    hint: "They require specialized bench testing (COT&S).",
    hintTranslation: "تتطلب اختبارات متخصصة في الورشه (COT&S)."
  },
  {
    type: "TF",
    question: "During a COT&S overhaul, the triple valve is reassembled using standard engine oil.",
    translation: "أثناء عمرة (COT&S)، يتم إعادة تجميع الصمام الثلاثي باستخدام زيت المحرك العادي.",
    options: ["True", "False"],
    answer: "False",
    hint: "Special brake cylinder oil must be used, not engine oil.",
    hintTranslation: "يجب استخدام زيت خاص بأسطوانات الفرامل وليس زيت المحرك."
  },
  {
    type: "TF",
    question: "If a brake cylinder push rod stroke is too long, it indicates that the brake pads are worn.",
    translation: "إذا كان مشوار عمود الدفع لأسطوانة الفرامل طويلاً جداً، فهذا يشير إلى تآكل لقم الفرامل.",
    options: ["True", "False"],
    answer: "True",
    hint: "Worn pads require the piston to travel further to make contact.",
    hintTranslation: "اللقم المتآكلة تتطلب تحرك المكبس لمسافة أبعد للوصول للعجلة."
  },
  {
    type: "TF",
    question: "Brake pads on the same wheel should always be changed in pairs and use the same material type.",
    translation: "يجب دائماً تغيير لقم الفرامل على نفس العجلة في أزواج واستخدام نفس نوع المادة.",
    options: ["True", "False"],
    answer: "True",
    hint: "Mixing materials or uneven thickness causes poor braking performance.",
    hintTranslation: "خلط المواد أو السماكات غير المتساوية يؤدي لضعف أداء الفرامل."
  },
  {
    type: "TF",
    question: "Routine maintenance consists of simple, frequent tasks like cleaning and lubrication.",
    translation: "تتكون الصيانة الروتينية من مهام بسيطة ومتكررة مثل التنظيف والتزييت.",
    options: ["True", "False"],
    answer: "True",
    hint: "These are basic tasks to maintain general operational health.",
    hintTranslation: "هذه مهام أساسية للحفاظ على الحالة التشغيلية العامة."
  },
  {
    type: "TF",
    question: "Corrective Maintenance means fixing an equipment only after a complete failure has occurred.",
    translation: "تعني الصيانة التصحيحية إصلاح المعدات فقط بعد حدوث فشل كامل.",
    options: ["True", "False"],
    answer: "False",
    hint: "Corrective is after detection of a problem, Reactive is after complete failure.",
    hintTranslation: "التصحيحية تكون بعد اكتشاف مشكلة، أما التفاعلية (Reactive) فهي التي تكون بعد الفشل التام."
  },
  {
    type: "TF",
    question: "A Periodical Overhaul (POH) for steam locomotives occurs every 6 years.",
    translation: "تتم العمرة الدورية (POH) للقاطرات البخارية كل 6 سنوات.",
    options: ["True", "False"],
    answer: "False",
    hint: "Steam POH is typically every 5 years; Diesel is every 6 years.",
    hintTranslation: "عمرة البخاري كل 5 سنوات، أما الديزل فهي كل 6 سنوات."
  },
  {
    type: "TF",
    question: "Schedule Shed Maintenance for steam locomotives is much more complex than for diesel.",
    translation: "جداول صيانة الورش للقاطرات البخارية أكثر تعقيداً بكثير من قاطرات الديزل.",
    options: ["True", "False"],
    answer: "False",
    hint: "Diesel maintenance is more complex due to engines and control systems.",
    hintTranslation: "صيانة الديزل أكثر تعقيداً بسبب المحركات وأنظمة التحكم."
  },
  {
    type: "TF",
    question: "Wheel reprofiling can often be done on an 'in-pit lathe' without disassembling the wheels.",
    translation: "يمكن غالباً إجراء إعادة تشكيل بروفيل العجلة على 'مخرطة تحت الأرض' دون فك العجلات.",
    options: ["True", "False"],
    answer: "True",
    hint: "In-pit lathes allow for maintenance while the wheels are still on the vehicle.",
    hintTranslation: "المخرطة تحت الأرض تسمح بالصيانة والعجلات لا تزال في مكانها."
  },
  {
    type: "TF",
    question: "In diesel locomotives, a trip schedule is performed every 15-30 days.",
    translation: "في قاطرات الديزل، يتم إجراء جدول الرحلة (Trip schedule) كل 15-30 يوماً.",
    options: ["True", "False"],
    answer: "True",
    hint: "This is a regular short-cycle inspection.",
    hintTranslation: "هذا فحص دوري قصير المدى."
  },
  {
    type: "TF",
    question: "An Intermediate Overhaul (IOH) for electric locomotives is done every 18 years.",
    translation: "تتم العمرة المتوسطة (IOH) للقاطرات الكهربائية كل 18 سنة.",
    options: ["True", "False"],
    answer: "False",
    hint: "IOH is around 6.5 years; POH is the one that happens every 18 years.",
    hintTranslation: "العمرة المتوسطة كل 6.5 سنة تقريباً، أما الـ POH فهي كل 18 سنة."
  },
  {
    type: "TF",
    question: "Electric locomotive maintenance is challenged by invisible electrical faults.",
    translation: "صيانة القاطرات الكهربائية تواجه تحديات بسبب الأعطال الكهربائية غير المرئية.",
    options: ["True", "False"],
    answer: "True",
    hint: "Electrical insulation and relay issues aren't as visible as mechanical wear.",
    hintTranslation: "مشاكل العزل والمرحلات ليست مرئية مثل التآكل الميكانيكي."
  },
  {
    type: "TF",
    question: "The IA inspection for electric locomotives is the simplest and fastest schedule.",
    translation: "فحص IA للقاطرات الكهربائية هو الجدول الأبسط والأسرع.",
    options: ["True", "False"],
    answer: "False",
    hint: "IC is the simplest; IA is the most comprehensive of the minor inspections.",
    hintTranslation: "فحص IC هو الأبسط، أما IA فهو الأكثر شمولاً في الفحوصات الصغيرة."
  },
  {
    type: "TF",
    question: "The lifespan of a diesel locomotive is typically considered to be 36 years.",
    translation: "عمر الخدمة للقاطرة الديزل يُعتبر عادةً 36 عاماً.",
    options: ["True", "False"],
    answer: "True",
    hint: "Standard industry expectation for locomotive service life.",
    hintTranslation: "هذا هو التوقع القياسي في الصناعة لعمر خدمة القاطرة."
  },
  {
    type: "TF",
    question: "A loud scraping sound during braking indicates a normal condition.",
    translation: "صوت الاحتكاك العالي أثناء الفرملة يشير إلى حالة طبيعية.",
    options: ["True", "False"],
    answer: "False",
    hint: "Scraping means the pad is gone and metal is hitting metal.",
    hintTranslation: "صوت الاحتكاك يعني أن اللقمة انتهت وهناك احتكاك معدن بمعدن."
  },
  {
    type: "TF",
    question: "Hairline cracks on brake pads are considered normal, but deep cracks require replacement.",
    translation: "تعتبر الشقوق الشعرية البسيطة في لقم الفرامل طبيعية، لكن الشقوق العميقة تتطلب الاستبدال.",
    options: ["True", "False"],
    answer: "True",
    hint: "Small surface cracks are common due to heat, but deep ones compromise safety.",
    hintTranslation: "الشقوق السطحية الصغيرة شائعة بسبب الحرارة، لكن العميقة خطر على الأمان."
  },
  {
    type: "TF",
    question: "If one wagon does not release its brakes, tapping the triple valve lightly might resolve it.",
    translation: "إذا لم تقم عربة واحدة بفك فراملها، فقد يؤدي النقر الخفيف على الصمام الثلاثي إلى حل المشكلة.",
    options: ["True", "False"],
    answer: "True",
    hint: "This may unstick a valve, but should be followed by inspection.",
    hintTranslation: "هذا قد يحرر الصمام العالق، لكن يجب فحصه لاحقاً."
  },
  {
    type: "TF",
    question: "The safety valve on the reservoirs must be tested to ensure it opens at the correct pressure.",
    translation: "يجب اختبار صمام الأمان في الخزانات للتأكد من فتحه عند الضغط الصحيح.",
    options: ["True", "False"],
    answer: "True",
    hint: "The correct pressure is usually stamped on the valve.",
    hintTranslation: "عادة ما يكون الضغط الصحيح مدوناً على الصمام."
  },
  {
    type: "TF",
    question: "Prescriptive Maintenance uses AI and analytics to recommend optimal actions.",
    translation: "تستخدم الصيانة الإرشادية (Prescriptive) الذكاء الاصطناعي والتحليلات للتوصية بالإجراءات المثلى.",
    options: ["True", "False"],
    answer: "True",
    hint: "It goes beyond prediction by suggesting how to fix the issue.",
    hintTranslation: "تتخطى مجرد التنبؤ وتقترح كيفية إصلاح المشكلة."
  },
  {
    type: "TF",
    question: "During normal running, the triple valve keeps the brake cylinder full of air.",
    translation: "أثناء التشغيل العادي، يبقي الصمام الثلاثي أسطوانة الفرامل ممتلئة بالهواء.",
    options: ["True", "False"],
    answer: "False",
    hint: "The brake cylinder should be empty when brakes are released.",
    hintTranslation: "يجب أن تكون أسطوانة الفرامل فارغة عندما تكون الفرامل مفكوكة."
  },
  {
    type: "TF",
    question: "To perform a full system leak test using soap spray, it is recommended to do it every 3 months.",
    translation: "لإجراء اختبار تسرب كامل للنظام باستخدام رذاذ الصابون، يوصى بالقيام بذلك كل 3 أشهر.",
    options: ["True", "False"],
    answer: "True",
    hint: "This ensures small leaks in fittings and hoses are found.",
    hintTranslation: "هذا يضمن العثور على التسريبات الصغيرة في الوصلات والخراطيم."
  },
  {
    type: "TF",
    question: "An electric locomotive undergoes a Periodical Overhaul (POH) every 2,400,000 km.",
    translation: "تخضع القاطرة الكهربائية لعمرة دورية (POH) كل 2,400,000 كم.",
    options: ["True", "False"],
    answer: "True",
    hint: "This is the major overhaul cycle for electric locos.",
    hintTranslation: "هذه هي دورة العمرة الكبرى للقاطرات الكهربائية."
  },
  {
    type: "TF",
    question: "A locomotive is defined as a series of connected carriages that run along a railway track.",
    translation: "تُعرف القاطرة بأنها سلسلة من العربات المتصلة التي تسير على قضبان السكك الحديدية.",
    options: ["True", "False"],
    answer: "False",
    hint: "A locomotive is the engine that provides motive power; the series of carriages is the 'train'.",
    hintTranslation: "القاطرة هي المحرك الذي يوفر قوة الدفع؛ أما سلسلة العربات فهي 'القطار'."
  },
  {
    type: "TF",
    question: "The speed-time curve for main line service consists of five distinct periods.",
    translation: "منحنى السرعة والزمن لخدمة الخطوط الرئيسية يتكون من خمس فترات متميزة.",
    options: ["True", "False"],
    answer: "True",
    hint: "Includes acceleration, free-running, coasting, and braking.",
    hintTranslation: "تشمل التسارع، السير الحر، التشريط (Coasting)، والفرملة."
  },
  {
    type: "TF",
    question: "In urban service, the free-running period is very prominent.",
    translation: "في الخدمة الحضرية (داخل المدن)، تكون فترة السير الحر بارزة جداً.",
    options: ["True", "False"],
    answer: "False",
    hint: "Stops are too frequent for a free-running period in urban service.",
    hintTranslation: "المحطات متقاربة جداً لدرجة لا تسمح بفترة سير حر في الخدمة الحضرية."
  },
  {
    type: "TF",
    question: "The symbol 'β' is usually used to denote coasting retardation.",
    translation: "الرمز 'β' يستخدم عادة للتعبير عن تباطؤ التشريط (Coasting Retardation).",
    options: ["True", "False"],
    answer: "True",
    hint: "Beta (β) represents the rate of speed decrease while coasting.",
    hintTranslation: "بيتا (β) تمثل معدل انخفاض السرعة أثناء فترة التشريط."
  },
  {
    type: "TF",
    question: "Schedule speed includes the time taken for stops at stations.",
    translation: "سرعة الجدول تشمل الوقت المستغرق للتوقف في المحطات.",
    options: ["True", "False"],
    answer: "True",
    hint: "Schedule speed = Distance / (Running time + Stop time).",
    hintTranslation: "سرعة الجدول = المسافة / (زمن الرحلة + زمن التوقف)."
  },
  {
    type: "TF",
    question: "Direct internal combustion engine drives have an efficiency of about 25 percent.",
    translation: "محركات الاحتراق الداخلي المباشرة لها كفاءة تبلغ حوالي 25 بالمائة.",
    options: ["True", "False"],
    answer: "True",
    hint: "This refers to the thermal efficiency of the engine at normal speed.",
    hintTranslation: "هذا يشير إلى الكفاءة الحرارية للمحرك عند السرعة العادية."
  },
  {
    type: "TF",
    question: "Steam electric drives are widely used today due to lack of mechanical complications.",
    translation: "تستخدم المحركات البخارية الكهربائية على نطاق واسع اليوم بسبب نقص التعقيدات الميكانيكية.",
    options: ["True", "False"],
    answer: "False",
    hint: "They are obsolete and not used in modern traction.",
    hintTranslation: "هي تكنولوجيا قديمة ولم تعد تستخدم في الجر الحديث."
  },
  {
    type: "TF",
    question: "Diesel-electric drives require no modification of the existing track for conversion from steam.",
    translation: "لا تتطلب محركات الديزل الكهربائية أي تعديل في القضبان الحالية للتحويل من الجر البخاري.",
    options: ["True", "False"],
    answer: "True",
    hint: "They can run on the same infrastructure as steam locos.",
    hintTranslation: "يمكنها العمل على نفس البنية التحتية التي كانت تستخدمها القاطرات البخارية."
  },
  {
    type: "TF",
    question: "Battery electric drives are ideal for long-distance heavy freight transport.",
    translation: "محركات البطاريات الكهربائية مثالية لنقل البضائع الثقيلة لمسافات طويلة.",
    options: ["True", "False"],
    answer: "False",
    hint: "They are limited by capacity, best for local delivery (50-60km).",
    hintTranslation: "محدودة بالسعة، وهي الأفضل للتوصيل المحلي (50-60 كم)."
  },
  {
    type: "TF",
    question: "The electric drive is the cleanest of all other types of traction systems.",
    translation: "الجر الكهربائي هو الأنظف بين جميع أنواع أنظمة الجر الأخرى.",
    options: ["True", "False"],
    answer: "True",
    hint: "It produces no exhaust emissions at the point of use.",
    hintTranslation: "لا ينتج انبعاثات عادم في مكان التشغيل."
  },
  {
    type: "TF",
    question: "A major disadvantage of electric traction is that power failure impacts the whole system.",
    translation: "من العيوب الرئيسية للجر الكهربائي أن انقطاع التيار الكهربائي يؤثر على النظام بأكمله.",
    options: ["True", "False"],
    answer: "True",
    hint: "The system depends entirely on a continuous external power supply.",
    hintTranslation: "يعتمد النظام كلياً على مصدر طاقة خارجي مستمر."
  },
  {
    type: "TF",
    question: "During COT&S, all gaskets, diaphragms, and springs in the triple valve are replaced.",
    translation: "أثناء عمرة COT&S، يتم استبدال جميع الجوانات والرقائق واليايات في الصمام الثلاثي.",
    options: ["True", "False"],
    answer: "True",
    hint: "This ensures the precision valve is restored to 'like-new' performance.",
    hintTranslation: "هذا يضمن عودة الصمام الدقيق لأداء 'كالجديد'."
  },
  {
    type: "TF",
    question: "Minor schedules for diesel locomotives take 4 to 12 hours.",
    translation: "الجداول الصغيرة لقاطرات الديزل تستغرق من 4 إلى 12 ساعة.",
    options: ["True", "False"],
    answer: "True",
    hint: "Short inspections like Trip or Weekly fall in this range.",
    hintTranslation: "الفحوصات القصيرة مثل فحص الرحلة أو الأسبوع تقع في هذا النطاق."
  },
  {
    type: "TF",
    question: "Testing fire extinguishers is part of the mechanical check activities.",
    translation: "اختبار طفايات الحريق جزء من أنشطة الفحص الميكانيكي.",
    options: ["True", "False"],
    answer: "False",
    hint: "It is categorized under 'Safety Devices' checks.",
    hintTranslation: "يتم تصنيفها تحت فحوصات 'أجهزة الأمان'."
  },
  {
    type: "TF",
    question: "The IB inspection for electric locomotives takes approximately 1 day.",
    translation: "فحص IB للقاطرات الكهربائية يستغرق حوالي يوم واحد.",
    options: ["True", "False"],
    answer: "True",
    hint: "This is a medium-level inspection schedule.",
    hintTranslation: "هذا جدول فحص متوسط المستوى."
  },

  // --- Task 2: Multiple Choice (45 Questions) ---
  {
    type: "MCQ",
    question: "What is the typical pressure range produced by the locomotive compressor?",
    translation: "ما هو نطاق الضغط المعتاد الذي ينتجه ضاغط القاطرة؟",
    options: ["2-4 bar", "8-10 bar", "15-20 bar", "1-2 bar"],
    answer: "8-10 bar",
    hint: "Think of high pressure needed for large train braking systems.",
    hintTranslation: "فكر في الضغط العالي المطلوب لأنظمة فرامل القطارات الكبيرة."
  },
  {
    type: "MCQ",
    question: "Which component is known as the 'brain' of the wagon brake system?",
    translation: "أي مكون يُعرف باسم 'عقل' نظام فرامل العربة؟",
    options: ["Main Reservoir", "Compressor", "Triple Valve", "Angle Cock"],
    answer: "Triple Valve",
    hint: "It controls charging, applying, and releasing based on pipe pressure.",
    hintTranslation: "يتحكم في الشحن والتعشيق والفك بناءً على ضغط المواسير."
  },
  {
    type: "MCQ",
    question: "During 'Normal running,' what is the state of the auxiliary reservoir?",
    translation: "أثناء 'التشغيل العادي'، ما هي حالة الخزان المساعد؟",
    options: ["Drained", "Being charged", "Powering cylinder", "Disconnected"],
    answer: "Being charged",
    hint: "It recharges from the brake pipe when the brakes are not being used.",
    hintTranslation: "يُعاد شحنه من ماسورة الفرامل عندما لا تكون الفرامل قيد الاستخدام."
  },
  {
    type: "MCQ",
    question: "What is the single most common cause of winter brake failures?",
    translation: "ما هو السبب الأكثر شيوعاً لأعطال الفرامل في فصل الشتاء؟",
    options: ["Worn blocks", "Frozen condensation", "Broken belts", "Dirty filters"],
    answer: "Frozen condensation",
    hint: "Moisture at the bottom of reservoirs is the enemy in the cold.",
    hintTranslation: "الرطوبة في قاع الخزانات هي العدو في الجو البارد."
  },
  {
    type: "MCQ",
    question: "What does the 'S' in the maintenance term COT&S stand for?",
    translation: "إلى ماذا يرمز حرف 'S' في مصطلح الصيانة COT&S؟",
    options: ["Service", "Stencil", "System", "Safety"],
    answer: "Stencil",
    hint: "It refers to a metal tag or sticker showing the next due date.",
    hintTranslation: "يشير إلى بطاقة معدنية أو ملصق يوضح موعد الصيانة القادم."
  },
  {
    type: "MCQ",
    question: "If one wagon fails to brake, what is the immediate recommended action?",
    translation: "إذا فشلت عربة واحدة في التفرمل، ما هو الإجراء الفوري الموصى به؟",
    options: ["Replace compressor", "Isolate and repair", "Increase pressure", "Lubricate wheels"],
    answer: "Isolate and repair",
    hint: "Close the angle cock of that wagon and move it to the shop.",
    hintTranslation: "أغلق محبس تلك العربة وانقلها للورشة للإصلاح."
  },
  {
    type: "MCQ",
    question: "How often should brake pad thickness be checked according to the weekly checklist?",
    translation: "كم مرة يجب فحص سمك لقم الفرامل وفقاً لقائمة الفحص الأسبوعية؟",
    options: ["Daily", "Weekly", "Monthly", "Per trip"],
    answer: "Weekly",
    hint: "The clue is in the name of the checklist.",
    hintTranslation: "الإجابة موجودة في اسم قائمة الفحص."
  },
  {
    type: "MCQ",
    question: "Which maintenance involves regular upkeep while the locomotive is functional?",
    translation: "أي نوع من الصيانة يتضمن العناية الدورية بينما لا تزال القاطرة تعمل؟",
    options: ["Reactive", "Corrective", "Preventive", "Failure-based"],
    answer: "Preventive",
    hint: "Goal is to prevent breakdowns before they happen.",
    hintTranslation: "الهدف هو منع الأعطال قبل حدوثها."
  },
  {
    type: "MCQ",
    question: "A diesel locomotive POH is typically performed every:",
    translation: "عمرة POH لقاطرة ديزل تتم عادة كل:",
    options: ["3 years", "6 years or 0.8M km", "18 years", "90 days"],
    answer: "6 years or 0.8M km",
    hint: "Diesel POH frequency for broad gauge lines.",
    hintTranslation: "تردد عمرة POH للديزل في الخطوط الواسعة."
  },
  {
    type: "MCQ",
    question: "Which maintenance is based on real-time equipment condition data?",
    translation: "أي صيانة تعتمد على بيانات حالة المعدات في الوقت الفعلي؟",
    options: ["Routine", "Preventive", "Condition-Based", "Corrective"],
    answer: "Condition-Based",
    hint: "Monitoring the actual condition of the parts.",
    hintTranslation: "مراقبة الحالة الفعلية للأجزاء."
  },
  {
    type: "MCQ",
    question: "Fuel injection pumps in diesel locomotives are detailed inspected during:",
    translation: "يتم فحص مضخات حقن الوقود في قاطرات الديزل بالتفصيل خلال:",
    options: ["Trip", "Monthly", "Quarterly / Half-Yearly", "Daily"],
    answer: "Quarterly / Half-Yearly",
    hint: "This task is performed every 3-6 months.",
    hintTranslation: "تُؤدى هذه المهمة كل 3-6 أشهر."
  },
  {
    type: "MCQ",
    question: "The IA inspection for electric locomotives lasts for:",
    translation: "يستغرق فحص IA للقاطرات الكهربائية حوالي:",
    options: ["2-3 days", "1 day", "4 hours", "1 week"],
    answer: "2-3 days",
    hint: "It is the most comprehensive of the minor electric schedules.",
    hintTranslation: "هو الأكثر شمولاً في جداول الكهرباء الصغيرة."
  },
  {
    type: "MCQ",
    question: "A symptom of a bad brake cylinder piston seal is:",
    translation: "من أعراض تلف مانع تسرب مكبس أسطوانة الفرامل:",
    options: ["Continuous compressor", "Piston retracts slowly", "Pressure increases", "Wheels stop"],
    answer: "Piston retracts slowly",
    hint: "Cylinder pushes out then slowly retracts while brakes are still applied.",
    hintTranslation: "الأسطوانة تخرج للخارج ثم تتراجع ببطء بينما الفرامل لا تزال مفعلة."
  },
  {
    type: "MCQ",
    question: "Glazing on a brake pad surface leads to:",
    translation: "تؤدي الطبقة الزجاجية (Glazing) على سطح لقمة الفرامل إلى:",
    options: ["Better braking", "Reduced friction", "Faster cooling", "No change"],
    answer: "Reduced friction",
    hint: "A shiny surface makes the pad slide rather than grip.",
    hintTranslation: "السطح اللامع يجعل اللقمة تنزلق بدلاً من أن تمسك بالعجلة."
  },
  {
    type: "MCQ",
    question: "What is the first thing to check if brakes feel weak?",
    translation: "ما هو أول شيء يجب فحصه إذا شعرت أن الفرامل ضعيفة؟",
    options: ["Reservoir rust", "Pad thickness", "Compressor oil", "Wagon paint"],
    answer: "Pad thickness",
    hint: "Most common and easiest cause to check first.",
    hintTranslation: "السبب الأكثر شيوعاً والأسهل للفحص أولاً."
  },
  {
    type: "MCQ",
    question: "Intermediate Overhaul (IOH) for electric locomotives happens every:",
    translation: "تحدث العمرة المتوسطة (IOH) للقاطرات الكهربائية كل:",
    options: ["30 days", "6 years", "18 years", "36 years"],
    answer: "6 years",
    hint: "Mid-life attention before the major POH.",
    hintTranslation: "اهتمام في منتصف العمر قبل العمرة الكبيرة (POH)."
  },
  {
    type: "MCQ",
    question: "IC, IB, and IA are inspection schedules specific to:",
    translation: "جداول الفحص IC و IB و IA خاصة بـ:",
    options: ["Steam", "Diesel", "Electric locos", "Carriages"],
    answer: "Electric locos",
    hint: "These are time-based electric maintenance cycles.",
    hintTranslation: "هذه دورات صيانة كهربائية تعتمد على الوقت."
  },
  {
    type: "MCQ",
    question: "If a compressor cannot reach normal pressure, the cause might be:",
    translation: "إذا لم يتمكن الضاغط من الوصول للضغط العادي، قد يكون السبب:",
    options: ["New rings", "Worn piston rings", "Clean filter", "Low humidity"],
    answer: "Worn piston rings",
    hint: "Internal damage prevents efficient compression.",
    hintTranslation: "التلف الداخلي يمنع الضغط الفعال."
  },
  {
    type: "MCQ",
    question: "The test to confirm every wagon brakes and releases before departure is:",
    translation: "الاختبار للتأكد من فرملة وفك كل عربة قبل المغادرة هو:",
    options: ["POH", "COT&S", "Initial Terminal Brake Test", "Leak test"],
    answer: "Initial Terminal Brake Test",
    hint: "Done at the starting terminal for every train journey.",
    hintTranslation: "يُجرى في محطة البداية لكل رحلة قطار."
  },
  {
    type: "MCQ",
    question: "Restoring the wheel profile using a lathe is called:",
    translation: "يُطلق على استعادة شكل بروفيل العجلة باستخدام المخرطة اسم:",
    options: ["Lubrication", "Re-profiling", "Undergear check", "Safety test"],
    answer: "Re-profiling",
    hint: "Turning wheels to ensure optimal adhesion.",
    hintTranslation: "خرط العجلات لضمان الالتصاق الأمثل بالسكة."
  },
  {
    type: "MCQ",
    question: "The component that converts air pressure to mechanical force is the:",
    translation: "المكون الذي يحول ضغط الهواء إلى قوة ميكانيكية هو:",
    options: ["Brake Pipe", "Brake Cylinder", "Main Reservoir", "Triple Valve"],
    answer: "Brake Cylinder",
    hint: "Contains a piston that pushes the brake rod.",
    hintTranslation: "يحتوي على مكبس يدفع عمود الفرامل."
  },
  {
    type: "MCQ",
    question: "The objective of preventive maintenance is to ensure:",
    translation: "الهدف من الصيانة الوقائية هو ضمان:",
    options: ["High costs", "Reliability and availability", "Constant failures", "Manual operation"],
    answer: "Reliability and availability",
    hint: "Keeping locos ready to work and rarely failing.",
    hintTranslation: "إبقاء القاطرات جاهزة للعمل ونادراً ما تتعطل."
  },
  {
    type: "MCQ",
    question: "Internal rust inspection for reservoirs is required every:",
    translation: "مطلوب فحص الصدأ الداخلي للخزانات كل:",
    options: ["6 months", "1 year", "5-10 years", "18 years"],
    answer: "5-10 years",
    hint: "A long-term safety requirement for pressure vessels.",
    hintTranslation: "مطلب أمان طويل المدى لأوعية الضغط."
  },
  {
    type: "MCQ",
    question: "Angle cocks are used to:",
    translation: "تستخدم المحابس الزاوية (Angle cocks) لـ:",
    options: ["Increase pressure", "Manually shut off the brake pipe", "Lubricate hoses", "Cool compressor"],
    answer: "Manually shut off the brake pipe",
    hint: "Used when coupling or uncoupling wagons.",
    hintTranslation: "تستخدم عند توصيل أو فك العربات."
  },
  {
    type: "MCQ",
    question: "A continuous running compressor usually indicates:",
    translation: "يشير عمل الضاغط المستمر عادة إلى:",
    options: ["Normal ops", "Large leak or failed governor", "Full reservoir", "Efficient cooling"],
    answer: "Large leak or failed governor",
    hint: "It's trying to build pressure that is escaping or it doesn't know when to stop.",
    hintTranslation: "يحاول بناء ضغط يتسرب أو أنه لا يعرف متى يتوقف."
  },
  {
    type: "MCQ",
    question: "Visual inspections and checking lube oil levels are part of the:",
    translation: "عمليات الفحص البصري وفحص مستويات زيت التزييت جزء من:",
    options: ["Yearly", "POH", "Trip Schedule", "IOH"],
    answer: "Trip Schedule",
    hint: "Basic daily or short-term maintenance tasks.",
    hintTranslation: "مهام الصيانة الأساسية اليومية أو قصيرة المدى."
  },
  {
    type: "MCQ",
    question: "The brake pipe transmits:",
    translation: "تقوم ماسورة الفرامل بنقل:",
    options: ["Only air", "Only signals", "Air and control signals", "Electricity"],
    answer: "Air and control signals",
    hint: "It is the primary communication and power line for brakes.",
    hintTranslation: "هي خط الاتصال والطاقة الرئيسي للفرامل."
  },
  {
    type: "MCQ",
    question: "Uneven brake pad wear usually suggests:",
    translation: "يشير تآكل لقمة الفرامل بشكل غير متساوٍ عادة إلى:",
    options: ["High speed", "Stuck rigging or bent head", "Good maintenance", "New pads"],
    answer: "Stuck rigging or bent head",
    hint: "Mechanical issues prevent the pad from pressing squarely.",
    hintTranslation: "مشاكل ميكانيكية تمنع اللقمة من الضغط بشكل مستقيم."
  },
  {
    type: "MCQ",
    question: "Minimum brake pad thickness is usually:",
    translation: "الحد الأدنى لسمك لقمة الفرامل هو عادة:",
    options: ["1 mm", "10 mm", "50 mm", "100 mm"],
    answer: "10 mm",
    hint: "Around 0.4 inches of friction material.",
    hintTranslation: "حوالي 0.4 بوصة من مادة الاحتكاك."
  },
  {
    type: "MCQ",
    question: "Using AI/analytics to recommend actions is:",
    translation: "استخدام الذكاء الاصطناعي/التحليلات للتوصية بالإجراءات هو:",
    options: ["Reactive", "Prescriptive", "Manual", "Steam"],
    answer: "Prescriptive",
    hint: "The most advanced level of AI-driven maintenance.",
    hintTranslation: "المستوى الأكثر تقدماً للصيانة المدعومة بالذكاء الاصطناعي."
  },
  {
    type: "MCQ",
    question: "Acceleration for mainline service typically ranges from:",
    translation: "يتراوح تسارع خدمة الخطوط الرئيسية عادة من:",
    options: ["1.5 to 4 kmph", "0.5 to 1 kmph", "0.15 kmph", "10 kmph"],
    answer: "0.5 to 1 kmph",
    hint: "Mainline acceleration is lower than suburban due to long runs.",
    hintTranslation: "تسارع الخطوط الرئيسية أقل من الضواحي بسبب المسافات الطويلة."
  },
  {
    type: "MCQ",
    question: "Distance between stops for suburban service is usually:",
    translation: "المسافة بين المحطات في خدمة الضواحي عادة هي:",
    options: ["< 1 km", "1 to 8 km", "50 km", "100 km"],
    answer: "1 to 8 km",
    hint: "A medium distance compared to urban and mainline.",
    hintTranslation: "مسافة متوسطة مقارنة بالحضرية والخطوط الرئيسية."
  },
  {
    type: "MCQ",
    question: "Which period is missing in urban service speed-time curves?",
    translation: "أي فترة مفقودة في منحنيات السرعة والزمن للخدمة الحضرية؟",
    options: ["Acceleration", "Braking", "Free-running", "Coasting"],
    answer: "Free-running",
    hint: "The train doesn't have enough distance to maintain constant speed.",
    hintTranslation: "القطار لا يملك مسافة كافية للحفاظ على سرعة ثابتة."
  },
  {
    type: "MCQ",
    question: "How is Schedule time defined?",
    translation: "كيف يتم تعريف زمن الجدول؟",
    options: ["Trun - Tstop", "Trun / Tstop", "Trun + Tstop", "Trun * Tstop"],
    answer: "Trun + Tstop",
    hint: "It includes both the travel time and station dwell time.",
    hintTranslation: "يشمل كلاً من وقت الرحلة ووقت المكوث في المحطة."
  },
  {
    type: "MCQ",
    question: "Longer distances between stops result in:",
    translation: "المسافات الأطول بين المحطات تؤدي إلى:",
    options: ["Lower speed", "Zero speed", "Higher schedule speed", "No change"],
    answer: "Higher schedule speed",
    hint: "The impact of station stops on overall average speed is reduced.",
    hintTranslation: "يقل تأثير توقف المحطات على متوسط السرعة العام."
  },
  {
    type: "MCQ",
    question: "POH for electric locomotives occurs every:",
    translation: "تتم عمرة POH للقاطرات الكهربائية كل:",
    options: ["6 years", "12 years", "18 years", "30 years"],
    answer: "18 years",
    hint: "The longest cycle among the locomotive types mentioned.",
    hintTranslation: "أطول دورة بين أنواع القاطرات المذكورة."
  },
  {
    type: "MCQ",
    question: "Testing traction motors and alternators is part of:",
    translation: "اختبار محركات الجر والمنوبات جزء من:",
    options: ["Mechanical", "Electrical checks", "Undergear", "Daily clean"],
    answer: "Electrical checks",
    hint: "These are key components of the electrical power system.",
    hintTranslation: "هذه مكونات رئيسية لنظام الطاقة الكهربائية."
  },
  {
    type: "MCQ",
    question: " 'Lathe in the pit' is used for:",
    translation: "تستخدم 'المخرطة في الحفرة' لـ:",
    options: ["Cleaning", "Reprofiling wheels", "Measuring oil", "Safety testing"],
    answer: "Reprofiling wheels",
    hint: "Allows for wheel maintenance without taking the wagon apart.",
    hintTranslation: "تسمح بصيانة العجلات دون فك العربة."
  },
  {
    type: "MCQ",
    question: "The term 'Locomotive' originates from:",
    translation: "يأتي مصطلح 'Locomotive' من:",
    options: ["Greek", "Latin 'loco' + 'motivus' ", "French", "Arabic"],
    answer: "Latin 'loco' + 'motivus' ",
    hint: "Combining terms for 'from a place' and 'moving'.",
    hintTranslation: "الجمع بين مصطلحات 'من مكان' و 'تحرك'."
  },
  {
    type: "MCQ",
    question: "Efficiency of a non-condensing steam engine is approximately:",
    translation: "كفاءة المحرك البخاري غير المكثف تبلغ تقريباً:",
    options: ["6 to 8 percent", "25 percent", "50 percent", "90 percent"],
    answer: "6 to 8 percent",
    hint: "Steam engines are notoriously inefficient compared to diesel.",
    hintTranslation: "المحركات البخارية معروفة بعدم كفاءتها مقارنة بالديزل."
  },
  {
    type: "MCQ",
    question: "A disadvantage of diesel-electric drives is:",
    translation: "من عيوب محركات الديزل الكهربائية:",
    options: ["Low efficiency", "High costs", "Track modification", "Noise"],
    answer: "High costs",
    hint: "Maintenance and running costs are quite high.",
    hintTranslation: "تكاليف الصيانة والتشغيل مرتفعة جداً."
  },
  {
    type: "MCQ",
    question: "The cleanest traction system for underground railways is:",
    translation: "أنظف نظام جر لسكك الحديد تحت الأرض هو:",
    options: ["Steam", "Diesel", "Electric", "Petrol"],
    answer: "Electric",
    hint: "Ideal for tunnels because it has no exhaust gases.",
    hintTranslation: "مثالي للأنفاق لأنه لا يحتوي على غازات عادم."
  },
  {
    type: "MCQ",
    question: "Battery vehicles are grouped in _____ for starting.",
    translation: "تُجمع مركبات البطاريات في وضعية _____ عند البدء.",
    options: ["Parallel", "Series", "Tandem", "Random"],
    answer: "Series",
    hint: "Used for starting and running at speeds up to half maximum.",
    hintTranslation: "تستخدم للبدء والسير بسرعات تصل إلى نصف السرعة القصوى."
  },
  {
    type: "MCQ",
    question: "Compressor air intake filters should be cleaned every:",
    translation: "يجب تنظيف مرشحات سحب الهواء للضاغط كل:",
    options: ["Day", "Week", "3-6 months", "10 years"],
    answer: "3-6 months",
    hint: "Prevents the compressor from overheating.",
    hintTranslation: "يمنع الضاغط من السخونة الزائدة."
  },
  {
    type: "MCQ",
    question: "The lifespan of an electric locomotive is approximately:",
    translation: "العمر الافتراضي للقاطرة الكهربائية هو تقريباً:",
    options: ["10 years", "20 years", "36 years", "50 years"],
    answer: "36 years",
    hint: "Same as diesel locomotives.",
    hintTranslation: "نفس العمر الافتراضي لقاطرات الديزل."
  }
];

// مثال على كيفية الوصول لسؤال:
// console.log(railwayQuiz[0].question); 
// console.log(railwayQuiz[0].translation);
   

let idx = 0, score = 0;
let userAns = new Array(railwayQuiz.length).fill(null);

const beboMessages = {
    intro: ["مرحبا اسمي بيبو جاهز لبدء الاختبار؟"],
    correct: [
        "عاش يا وحش! أداء أسطوري.", "الله ينور عليك، تركيزك في السما!", "ممتاز! كمل يا بطل بنفس الحماس.",
        "وحش! إجابة فنية مية مية.", "رائع، أنت فاهم اللعبة كويس جداً.", "برافو! إجابة أسطورية زي ما توقعت.",
        "عاش يا دحيح، مجهودك جبار.", "تسلم إيدك، إجابة مظبوطة بالملي.", "أحسنت! فخور بيك فعلاً يا وحش."
    ],
    wrong: [
        "غلط تماماً! ركز بقى عشان كدة كتير أوي!",
        "إيه العك ده؟ فوق كدة واقرأ السؤال كويس يا هندسة!",
        "إجابة كارثية! راجع معلوماتك فوراً كدة مينفعش!",
        "غلط! أنت بتهزر ولا إيه؟ ركز بقى شوية!"
    ],
    resultsAdvice: [
        "نتيجتك دى يسطا ولا درجة حرارة.",
        "منتا لو تبص على التلميحات وأنت بتحل مكنتش جبت درجات الحرارة دى.",
        "تعال اشرب شاي يسطا باللي أنت عامله ده.",
        "متزعلش مش مهم درجتك في الامتحان المهم الصحة والستر.",
        "هيجي شخص يحسسك إنك في كفة والكون كله في كفة وبعدين يسقفلك بالكفتين على وشك علشان النتيجة اللي أنت جايبها دى."
    ],
    resultsSuccess: [
        "ما شاء الله عليك يا بطل!",
        "هايل بجد عاش عليك، استمر.",
        "شيء جميل جداً عندك أحسن من كده كمان عاش عليك."
    ]
};

function setBebo(state, category) {
    const robot = document.getElementById('bebo-robot');
    const bubble = document.getElementById('bebo-bubble');
    const msgs = beboMessages[category];
    robot.className = `bebo-robot ${state}`;
    if (msgs) {
        bubble.innerText = msgs[Math.floor(Math.random() * msgs.length)];
        bubble.classList.add('active');
    }
    setTimeout(() => { bubble.classList.remove('active'); }, 4000);
}

function toggleHint() {
    const content = document.getElementById('hint-content');
    const bulb = document.querySelector('.bulb-icon');
    content.classList.toggle('hidden');
    bulb.style.fill = content.classList.contains('hidden') ? '#333' : '#3b82f6';
}

function render() {
    const q = railwayQuiz[idx];
    document.getElementById('question-number').innerText = `ASSESSMENT POINT ${idx + 1} OF ${railwayQuiz.length}`;
    document.getElementById('question-text').innerText = q.question;
    document.getElementById('question-translation').innerText = q.translation || "";
    document.getElementById('hint-text').innerText = q.hint;
    document.getElementById('hint-translation').innerText = q.hintTranslation || "";
    document.getElementById('hint-content').classList.add('hidden');
    document.querySelector('.bulb-icon').style.fill = '#333';
    
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    
    const answered = userAns[idx] !== null;
    document.getElementById('next-btn').disabled = !answered;
    document.getElementById('back-btn').disabled = idx === 0;

    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn rounded-sm flex flex-col w-full';
        const optLabel = String.fromCharCode(65 + i);
        const optTr = q.translationOptions ? q.translationOptions[i] : "";
        
        btn.innerHTML = `
            <div class="flex items-center gap-2 md:gap-3">
                <span class="bg-white/5 w-5 h-5 md:w-6 md:h-6 rounded-md flex items-center justify-center font-bold text-[9px] md:text-[10px]">${optLabel}</span>
                <span class="text-xs md:text-sm">${opt}</span>
            </div>
            <span class="translation-text text-[10px] md:text-[11px] opacity-70 mt-1">${optTr}</span>
        `;
        
        if (answered) {
            btn.classList.add('locked');
            if (opt === q.answer) btn.classList.add('correct');
            if (userAns[idx] === opt && opt !== q.answer) btn.classList.add('wrong');
        } else {
            btn.onclick = () => select(opt);
        }
        container.appendChild(btn);
    });
    
    document.getElementById('progress-fill').style.width = `${((idx + 1) / railwayQuiz.length) * 100}%`;
}

function select(choice) {
    if (userAns[idx] !== null) return;
    userAns[idx] = choice;
    const correct = (choice === railwayQuiz[idx].answer);
    if (correct) { score++; setBebo('success', 'correct'); }
    else { setBebo('error', 'wrong'); }
    render();
}

function nextQuestion() { 
    if (idx < railwayQuiz.length - 1) { idx++; render(); } 
    else finish(); 
}

function prevQuestion() { if (idx > 0) { idx--; render(); } }

function finish() {
    document.getElementById('quiz-container').classList.add('hidden');
    document.querySelector('.bebo-wrapper').classList.add('hidden');
    document.getElementById('result-view').classList.remove('hidden');
    const pct = Math.round((score / railwayQuiz.length) * 100);
    document.getElementById('final-score').innerText = pct + '%';
    const category = pct >= 70 ? 'resultsSuccess' : 'resultsAdvice';
    document.getElementById('result-message').innerText = beboMessages[category][Math.floor(Math.random()*beboMessages[category].length)];
}

function restartQuiz() {
    idx = 0; score = 0;
    userAns = new Array(railwayQuiz.length).fill(null);
    document.querySelector('.bebo-wrapper').classList.remove('hidden');
    document.getElementById('quiz-container').classList.remove('hidden');
    document.getElementById('result-view').classList.add('hidden');
    render();
    setBebo('ready', 'intro');
}

window.onload = () => { render(); setBebo('ready', 'intro'); };