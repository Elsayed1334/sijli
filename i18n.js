/* سجلّي — طبقة اللغة: العربية هي الافتراضي، والإنجليزي بترجمة من نص عربي لنص إنجليزي.
   الاستخدام: T("سجّل الحالة") في الكود، و applyDom() بعد كل رسم للواجهة. */

const EN = {
  /* الهوية والتنقل */
  "سجلّي — يوميات المحاسب": "Sijli — the accountant's journal",
  "سجلّي": "Sijli",
  "يوميات المحاسب": "The accountant's journal",
  "الرئيسية": "Home",
  "الحالات": "Cases",
  "قاعدة المعرفة": "Knowledge base",
  "القوالب": "Templates",
  "التحليلات": "Analytics",
  "الفريق": "Team",
  "دخول": "Sign in",
  "حالة جديدة": "New case",

  /* صفحة التعريف */
  "دفتر المحاسب اللي بيحفظ اللي اتعلمته": "The accountant's notebook that keeps what you learn",
  "كل مشكلة قابلتك في الشغل…": "Every problem you hit at work…",
  "بتتحوّل لقاعدة معرفة": "turns into a knowledge base",
  "اكتب المشكلة وحلها في دقيقة. بعد شهور هتلاقي نفسك بتدوّر في سجلّك بدل ما تبدأ من الصفر، وبتشاركه مع فريقك.":
    "Write the problem and the fix in a minute. Months later you will search your own log instead of starting from zero, and you can share it with your team.",
  "ابدأ مجانًا": "Start free",
  "عندي حساب": "I have an account",
  "إدخال سريع مع تصنيف ووسوم ومرفق": "Quick entry with category, tags and an attachment",
  "بحث عربي فعلي في كل اللي كتبته": "Real Arabic search across everything you wrote",
  "مشاركة مع الفريق برابط قراءة": "Share with your team through a read-only link",
  "اتحلت": "Solved",
  "معلقة": "Open",
  "عميل ما دفعش من ٣ شهور": "A customer who has not paid for 3 months",
  "تسجيل مخصص ديون مشكوك فيها، وإقفال الفاتورة مع فرق العملة…":
    "Recording an allowance for doubtful debts and closing the invoice with an FX difference…",
  "فروق جرد المخزون آخر الشهر": "Inventory count differences at month end",
  "الجرد الفعلي أقل من الدفتري بـ ٤٣ وحدة…": "The physical count is 43 units below the book balance…",
  "🔍 بحث: «تحصيل» — ١٢ نتيجة": "🔍 Search: “collection” — 12 results",
  "سجّل في دقيقة": "Log it in a minute",
  "المشكلة، الحل، التصنيف، والوسوم. مرفق صورة أو PDF لو محتاج.":
    "Problem, solution, category and tags. Attach an image or PDF if you need to.",
  "دوّر ولاقي": "Search and find",
  "بحث بالكلمة أو التصنيف أو الوسم، بيفهم العربي (أ/ا، ة/ه، ى/ي).":
    "Search by word, category or tag, with Arabic spelling variants understood (أ/ا, ة/ه, ى/ي).",
  "قاعدة معرفة": "Knowledge base",
  "الحالات المتشابهة بتتجمع، وكل حالة متعلمة بتبقى مرجع للي بعدها.":
    "Similar cases group together, and every solved case becomes a reference for the next one.",
  "مع الفريق": "With your team",
  "دعوة برابط، صلاحية قراءة أو تحرير، ورابط مشاركة للقراءة فقط.":
    "Invite by link, read or edit permission, and a read-only share link.",
  "سجلّي مجاني للاستخدام الشخصي وللفرق الصغيرة. بياناتك محفوظة في حسابك، وتقدر تصدّرها في أي وقت (CSV أو PDF).":
    "Sijli is free for personal use and small teams. Your data stays in your account and you can export it any time (CSV or PDF).",

  /* الدخول */
  "تسجيل الدخول": "Sign in",
  "حساب جديد": "Create account",
  "الاسم": "Name",
  "البريد الإلكتروني": "Email",
  "كلمة المرور": "Password",
  "نسيت كلمة المرور؟": "Forgot your password?",
  "بالمتابعة أنت موافق إن السجل بتاعك محفوظ في حسابك ومش بيتشارك مع حد غير اللي تدعوه.":
    "By continuing you agree that your log is stored in your account and is not shared with anyone you have not invited.",
  "سجلّك هو خبرتك": "Your log is your experience",
  "كل مرة تحل مشكلة، اكتبها. بعد سنة هيكون عندك مرجع شخصي مش موجود في أي كتاب.":
    "Every time you solve a problem, write it down. In a year you will have a personal reference that no book has.",
  "بحث فوري في كل الحالات": "Instant search across every case",
  "تصنيفات جاهزة للمحاسبة والضرايب": "Ready categories for accounting and tax",
  "تصدير CSV و PDF": "CSV and PDF export",
  "مشاركة مع الفريق": "Sharing with your team",

  /* الرئيسية */
  "أهلًا": "Hello",
  "سجّل حالة النهاردة قبل ما تنساها.": "Log today's case before you forget it.",
  "عنوان المشكلة": "Problem title",
  "التصنيف": "Category",
  "المشكلة بالتفصيل": "Problem in detail",
  "الحل": "Solution",
  "وسوم (افصل بفاصلة)": "Tags (comma separated)",
  "الحالة": "Status",
  "📎 أرفق صورة أو PDF (حتى ٥٠٠ ك.ب)": "📎 Attach an image or PDF (up to 500 KB)",
  "سجّل الحالة": "Save case",
  "آخر الحالات": "Latest cases",
  "شوف الكل ←": "See all ←",

  /* الحالات */
  "تصدير CSV": "Export CSV",
  "تصدير PDF": "Export PDF",
  "كل التصنيفات": "All categories",
  "كل الحالات": "All cases",
  "كل الوسوم": "All tags",
  "الأحدث أولًا": "Newest first",
  "الأقدم أولًا": "Oldest first",

  /* قاعدة المعرفة */
  "حالاتك متجمعة بالتصنيف، وأكتر الوسوم تكرارًا، والمتشابه بيربط بعضه.":
    "Your cases grouped by category, your most used tags, and similar cases linked together.",
  "التصنيفات": "Categories",
  "أكتر الوسوم": "Most used tags",
  "حالات متشابهة محتاجة مراجعة": "Similar cases worth reviewing",
  "حالات بنفس التصنيف أو وسوم مشتركة، غالبًا ليها نفس الحل.":
    "Cases in the same category or with shared tags, usually with the same solution.",

  /* القوالب */
  "مكتبة القوالب": "Template library",
  "قوالب قيود جاهزة لكل نوع مشكلة — تحطها في الحالة بضغطة وتعدّلها.":
    "Ready journal-entry templates for each kind of problem. Drop one into a case with a click and edit it.",
  "كل الأنواع": "All types",

  /* التحليلات */
  "أكتر التصنيفات تكرارًا، عدد الحالات شهريًا، ومتوسط مدة الحل.":
    "Your most frequent categories, cases per month, and the average time to solve.",
  "تصدير Excel": "Export Excel",
  "تصدير كتاب PDF": "Export book PDF",
  "أكتر التصنيفات": "Top categories",
  "الحالات شهريًا": "Cases per month",
  "مدة الحل والوسوم": "Solve time and tags",

  /* الفريق */
  "الفريق والمشاركة": "Team and sharing",
  "شارك سجلّك مع فريقك بصلاحية قراءة أو تحرير، أو برابط قراءة بس.":
    "Share your log with your team with read or edit permission, or with a read-only link.",
  "رابط مشاركة للقراءة فقط": "Read-only share link",
  "أي حد معاه الرابط يفتح الحالات من غير حساب. تقدر توقف الرابط في أي وقت.":
    "Anyone with the link opens the cases without an account. You can stop the link any time.",
  "الحساب": "Account",
  "سجلّي — يوميات المحاسب · قاعدة معرفة شخصية": "Sijli — the accountant's journal · a personal knowledge base",
  "بياناتك في حسابك، وتصديرها متاح في أي وقت": "Your data stays in your account and can be exported any time",

  /* شريط مهنة */
  "قناة مهنة على تلجرام": "Mihna on Telegram",
  "— وظائف محاسبين كل يوم": "— accounting jobs every day",
  "· انضم ←": "· Join ←",
  "وظائف محاسبين جديدة كل يوم — السعودية ومصر": "New accounting jobs every day, Saudi Arabia and Egypt",
  "انضم ←": "Join ←",
/* نصوص من داخل التطبيق */
  "أول ما تسجّل حالات هتتجمع هنا.": "Your categories appear here as soon as you log cases.",
  "إجمالي الحالات": "Total cases",
  "إغلاق": "Close",
  "إلغاء": "Cancel",
  "إنشاء فريق": "Create team",
  "ابدأ بأول مشكلة قابلتك النهاردة — العنوان والحل يكفوا.": "Start with today's first problem. The title and the fix are enough.",
  "الدعوات بيبعتها مالك الفريق.": "Only the team owner sends invites.",
  "الشهر ده": "This month",
  "الصفحة الثابتة بتظهر لجوجل خلال ربع ساعة تقريبًا من النشر.": "The static page shows up for Google about 15 minutes after publishing.",
  "الصفحة العامة": "Public page",
  "اللينك والصفحة بيتعرض فيهم العنوان والمشكلة والحل بس. باقي حالاتك تفضل خاصة.": "The link and the page show only the title, the problem and the solution. Your other cases stay private.",
  "المشكلة": "Problem",
  "المعيار / المرجع النظامي": "Standard / legal reference",
  "انشر": "Publish",
  "تصنيفات ووسوم": "Categories and tags",
  "تعديل": "Edit",
  "تنزلها أو تبعتها على واتساب أو لينكدإن أو انستجرام.": "Download it or send it on WhatsApp, LinkedIn or Instagram.",
  "تنزيل الصورة": "Download image",
  "جرّب كلمة تانية، أو شيل الفلاتر، أو سجّل الحالة من زرار «حالة جديدة».": "Try another word, clear the filters, or log the case from “New case”.",
  "حالات في القاعدة": "Cases in the base",
  "حالات متشابهة": "Similar cases",
  "حذف": "Delete",
  "راجعت النص: مفيش اسم عميل أو رقم أو بيانات تعريف.": "I reviewed the text: no client name, number or identifying data.",
  "سلسلة الأيام": "Streak",
  "صورة الحالة": "Case image",
  "فتح": "Open",
  "فعّل تذكير": "Turn on reminders",
  "قراءة فقط": "Read only",
  "لسه ما سجلتش النهاردة —": "You have not logged anything today —",
  "لسه مفيش حالات": "No cases yet",
  "لسه مفيش وسوم — ضيف وسوم للحالات عشان تتجمع.": "No tags yet. Add tags to your cases so they group.",
  "متابعة": "Follow-up",
  "مشاركة": "Share",
  "معاينة العنوان": "Title preview",
  "مفيش تجميع مقترح دلوقتي. كل ما تسجّل حالات أكتر، هتلاقي هنا حالات متشابهة بتترابط.": "No suggested grouping yet. The more cases you log, the more similar ones link up here.",
  "مفيش تصنيفات بعد": "No categories yet",
  "مفيش حالات مطابقة": "No matching cases",
  "مفيش فريق بعد. اعمل فريق وابعت رابط الدعوة لزمايلك، وكل الحالات هتظهرلهم حسب صلاحيتهم.": "No team yet. Create one and send the invite link to your colleagues; they see the cases according to their permission.",
  "مفيش متابعات مستحقة. حدد «متابعة في» في أي حالة معلقة.": "No follow-ups due. Set “follow up on” on any open case.",
  "نسبة الحل": "Solve rate",
  "نسخ": "Copy",
  "نسخ اللينك": "Copy link",
  "نشر الحالة كصفحة عامة": "Publish the case as a public page",
  "يوم متواصل": "day streak",
  "اتحلت": "Solved",
  "معلقة": "Open",
  "محلولة": "Solved",
  "مفتوحة": "Open",
  "مستحقة": "Due",
  "اتقفلت": "Closed",
  "أخرى": "Other",
  "بدون عنوان": "Untitled",
  "محاسب": "Accountant",
  "زميل": "Teammate",
  "عضو": "Member",
  "فريقي": "My team",
  "أنت المالك": "You are the owner",
  "قراءة": "Read",
  "تحرير": "Edit",
  "إزالة": "Remove",
  "صلاحية قراءة": "Read permission",
  "صلاحية تحرير": "Edit permission",
  "المشاركة شغالة": "Sharing is on",
  "المشاركة متوقفة": "Sharing is off",
  "إنشاء رابط مشاركة": "Create a share link",
  "إيقاف الرابط": "Stop the link",
  "إنشاء الحساب": "Create account",
  "جاري الحفظ…": "Saving…",
  "حفظ": "Save",
  "آخر تعديل:": "Last edit:",
  "تعديل الحالة": "Edit case",
  "اكتب المهم بس — تقدر تكمّل بعدين.": "Write only what matters; you can finish later.",
  "مثال: فرق في جرد المخزون آخر الشهر": "Example: inventory count difference at month end",
  "مثال: الفقرة ٩ — شروط الاعتراف": "Example: paragraph 9, recognition criteria",
  "اسم الفريق (مثال: فريق الحسابات)": "Team name (for example: accounting team)",
  "تحصيل، مخصصات، ض.ق.م": "collection, allowances, VAT",
  "— بدون ربط —": "— No standard —",
  "— بدون قالب —": "— No template —",
  "قالب جاهز": "Ready template",
  "متابعة في (اختياري)": "Follow up on (optional)",
  "المرجع (فقرة / مادة)": "Reference (paragraph / article)",
  "المعيار / المادة القانونية": "Standard / legal article",
  "الوسوم": "Tags",
  "أطول سلسلة: يوم": "Longest streak: days",
  "متابعات مستحقة": "Follow-ups due",
  "تحدي الأسبوع": "Weekly challenge",
  "اعرض الإجابة": "Show the answer",
  "أول حالة": "First case",
  "١٠ حالات": "10 cases",
  "٥٠ حالة": "50 cases",
  "١٠٠ حالة": "100 cases",
  "٥ حالات محلولة": "5 solved",
  "٢٥ حالة محلولة": "25 solved",
  "٧ أيام متواصلة": "7 days in a row",
  "٣٠ يوم متواصل": "30 days in a row",
  "١٠ وسوم": "10 tags",
  "نشرت حالة": "Published a case",
  "يوم فيه حالات": "days with cases",
  "حالات شبه بعض": "similar cases",
  "وسم مشترك": "shared tag",
  "المرجع": "Reference",
  "منشورة": "Published",
  "كل الأنواع": "All types",
  "المرفقات": "Attachments",
  "مفيش مرفقات.": "No attachments.",
  "المشكلة والحل": "Problem and solution",
  "اتسجلت الحالة. 👌": "Case saved. 👌",
  "اتسجلت. تقدر تلاقيها في «الحالات».": "Saved. You can find it under “Cases”.",
  "اتحدّثت الحالة.": "Case updated.",
  "اتحذفت.": "Deleted.",
  "اتنسخ.": "Copied.",
  "اتصدّر ملف CSV.": "CSV exported.",
  "اتنشرت. اللينك اتنسخ — الصفحة الثابتة بتظهر خلال ربع ساعة.": "Published. The link is copied; the static page appears within about 15 minutes.",
  "اتلغى النشر.": "Unpublished.",
  "اتعمل رابط المشاركة.": "Share link created.",
  "اتوقف رابط المشاركة.": "Share link stopped.",
  "اتعمل الفريق. ابعت رابط الدعوة لزمايلك.": "Team created. Send the invite link to your colleagues.",
  "اتغيّرت الصلاحية.": "Permission changed.",
  "اتشال من الفريق.": "Removed from the team.",
  "اتحط القالب — عدّل اللي تحبه قبل الحفظ.": "Template added. Edit what you like before saving.",
  "اتنسخت بيانات الحالة — افتح سند والصقها في فاتورة أو قيد.": "Case details copied. Open Sanad and paste them into an invoice or entry.",
  "بعتنالك رابط استعادة على البريد.": "We sent a reset link to your email.",
  "اكتب بريدك الأول عشان نبعت رابط الاستعادة.": "Enter your email first so we can send the reset link.",
  "اكتب البريد وكلمة المرور.": "Enter your email and password.",
  "اكتب عنوان المشكلة.": "Write the problem title.",
  "اكتب عنوان المشكلة الأول.": "Write the problem title first.",
  "كلمة المرور لازم ٦ أحرف على الأقل.": "The password must be at least 6 characters.",
  "البريد الإلكتروني مش صحيح.": "That email is not valid.",
  "البريد أو كلمة المرور غلط.": "Wrong email or password.",
  "كلمة المرور غلط.": "Wrong password.",
  "مفيش حساب بالبريد ده.": "No account with that email.",
  "البريد ده مستخدم بالفعل، جرّب تدخل.": "That email is already in use. Try signing in.",
  "محاولات كتير، استنى شوية وجرّب تاني.": "Too many attempts. Wait a bit and try again.",
  "مشكلة في الشبكة، جرّب تاني.": "Network problem. Try again.",
  "مش قادر أوصل للسيرفر، جرّب تاني.": "Cannot reach the server. Try again.",
  "مفيش صلاحية للعملية دي.": "You do not have permission for that.",
  "حصل خطأ غير متوقع.": "Something went wrong.",
  "مفيش حالات للتصدير.": "No cases to export.",
  "مفيش حالات نعمل منها كتاب.": "No cases to build a book from.",
  "اختار «حفظ كـ PDF» في نافذة الطباعة.": "Choose “Save as PDF” in the print window.",
  "مش قادر أنسخ.": "Could not copy.",
  "مش قادر أنسخ — انسخ يدوي.": "Could not copy. Copy it manually.",
  "المرفق أكبر من ٥٠٠ كيلوبايت — صغّره أو ارفعه PDF أصغر.": "The attachment is larger than 500 KB. Shrink it or upload a smaller PDF.",
  "رابط الدعوة مش صالح.": "That invite link is not valid.",
  "اتضميت للفريق:": "You joined the team:",
  "المتصفح مش بيدعم الإشعارات.": "This browser does not support notifications.",
  "الإشعارات مرفوضة من المتصفح.": "Notifications are blocked in the browser.",
  "التذكير اتفعّل — هنفكّرك لو ماسجلتش.": "Reminders are on. We will nudge you if you do not log anything.",
  "تشيل العضو من الفريق؟": "Remove this member from the team?",
  "تلغي نشر الصفحة العامة للحالة دي؟ اللينك هيقف.": "Unpublish this case's public page? The link will stop working.",
  "تحذف الحالة «": "Delete the case “",
  "المتصفح مش بيدعم الكتابة بالصوت — جرّب Chrome أو اكتب النص.": "This browser does not support voice input. Try Chrome or type the text.",
  "مفيش دعم للصوت في المتصفح ده.": "No voice support in this browser.",
  "مش قادر أبدأ التسجيل.": "Could not start recording.",
  "بيسمع… اتكلم عادي، ودوس الزرار تاني عشان توقف.": "Listening… speak normally, tap the button again to stop.",
  "خلص التسجيل — راجع النص وعدّله قبل الحفظ.": "Recording finished. Review and edit the text before saving.",
  "مسمعتش حاجة — دوس الزرار تاني واتكلم قريب من الميكروفون، أو اكتب النص.": "I did not catch anything. Tap again and speak near the microphone, or type the text.",
  "مسمعتش كلام — دوس تاني واتكلم قريب من الميكروفون.": "No speech detected. Tap again and speak near the microphone.",
  "لازم تسمح للمتصفح باستخدام الميكروفون من إعدادات الموقع.": "Allow the browser to use the microphone from the site settings.",
  "الميكروفون ممنوع في المتصفح ده — استخدم Chrome أو اكتب النص.": "The microphone is blocked in this browser. Use Chrome or type the text.",
  "التحويل محتاج إنترنت — اتأكد من الشبكة أو اكتب النص.": "Transcription needs the internet. Check your connection or type the text.",
  "مفيش ميكروفون متاح على الجهاز.": "No microphone available on this device.",
  "المشاركة مش متاحة هنا — نزّل الصورة وابعتها.": "Sharing is not available here. Download the image and send it.",
  "بريد إلكتروني": "Email",
  "آيبان": "IBAN",
  "رقم": "Number",
  "اسم بعد صفة": "Name after a title",
  "اسم لاتيني": "Latin name",
  "لقيت حاجات ممكن تكون تعريفية:": "Found things that may identify someone:",
  "شيل الأسماء والأرقام قبل النشر (زرار «تعديل»)، أو انشر زي ما هي لو دي مش بيانات عميل.": "Remove names and numbers before publishing (Edit button), or publish as is if this is not client data.",
  "مفيش أسماء أو أرقام واضحة في النص — راجع بعينك برضه قبل النشر.": "No obvious names or numbers in the text. Still give it a read before publishing.",
  "فتح الصفحة": "Open the page",
  "منشورة كصفحة عامة": "Published as a public page",
  "الرئيسية": "Home",
  "سجلت النهاردة": "Logged today",
  "متابعات مستحقة": "Follow-ups due",
  "تحدي الأسبوع": "Weekly challenge",
  "استخدم في حالة جديدة": "Use in a new case",
  "دوّر في القوالب… (رواتب، إهلاك، مخزون)": "Search templates… (payroll, depreciation, inventory)",
  "دوّر بكلمة… (مثال: تحصيل، مخزون، قيد)": "Search by word… (e.g. collection, inventory, entry)",
  "دوّر في الحالات…": "Search the cases…",
  "حالة جديدة": "New case",
  "اعرض الإجابة": "Show the answer",
  "نسخ كنص": "Copy as text",
  "فاتورة في سند": "Invoice in Sanad",
  "انشر كصفحة عامة": "Publish as a public page",
  "إلغاء النشر": "Unpublish",
  "تعديل": "Edit",
  "حذف": "Delete",
  "PDF": "PDF",
  "صورة": "Image",
  "المرفقات": "Attachments",
  "حالات متشابهة": "Similar cases",
  "المعيار / المرجع النظامي": "Standard / legal reference",
  "الصفحة العامة": "Public page",
  "نسخ اللينك": "Copy link",
  "بحث": "Search",
  "تصدير CSV": "Export CSV",
  "تصدير PDF": "Export PDF",
  "أكتر الوسوم": "Most used tags",
  "التصنيفات": "Categories",
  "متوسط مدة الحل": "Average time to solve",
  "منشورة كصفحات": "Published pages",
  "مدة الحل والوسوم": "Solve time and tags",
  "الحالات شهريًا": "Cases per month",
  "أكتر التصنيفات": "Top categories"
};


let lang = "ar";
try { lang = localStorage.getItem("sijli.lang") || "ar"; } catch (e) { lang = "ar"; }

export function getLang() { return lang; }
export function isEn() { return lang === "en"; }

export function T(ar) {
  if (lang !== "en") return ar;
  return EN[ar] || ar;
}

const ATTRS = ["placeholder", "title", "aria-label", "alt"];
const SKIP = { SCRIPT: 1, STYLE: 1, CODE: 1, PRE: 1 };

export function applyDom(root) {
  const scope = root || document.body;
  if (!scope) return;
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const p = node.parentNode;
      if (p && SKIP[p.nodeName]) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const raw = node.nodeValue;
    const trimmed = raw.trim();
    const hit = EN[trimmed];
    if (!hit) return;
    node.nodeValue = lang === "en" ? raw.replace(trimmed, hit) : raw;
  });
  scope.querySelectorAll(ATTRS.map((a) => "[" + a + "]").join(",")).forEach((el) => {
    ATTRS.forEach((a) => {
      const v = el.getAttribute(a);
      if (!v) return;
      const key = "en:" + a;
      const stored = el.dataset[key];
      if (lang === "en") {
        if (!stored && EN[v.trim()]) { el.dataset[key] = v; el.setAttribute(a, EN[v.trim()]); }
      } else if (stored) {
        el.setAttribute(a, stored);
        delete el.dataset[key];
      }
    });
  });
}

export function setLang(next) {
  lang = next === "en" ? "en" : "ar";
  try { localStorage.setItem("sijli.lang", lang); } catch (e) { /* ignore */ }
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
  applyDom(document.body);
  if (typeof window !== "undefined" && typeof window.__sijliAfterLang === "function") {
    window.__sijliAfterLang(lang);
  }
}

export function toggleLang() {
  setLang(lang === "en" ? "ar" : "en");
}

export function initLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
  if (lang === "en") applyDom(document.body);
}
