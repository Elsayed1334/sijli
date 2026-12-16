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
  "أكتر التصنيفات": "Top categories",
  "ضريبة القيمة المضافة": "VAT",
  "الزكاة والضريبة": "Zakat and tax",
  "الرواتب والمستحقات": "Payroll and accruals",
  "المخزون والجرد": "Inventory and counts",
  "العملاء والتحصيل": "Customers and collection",
  "الموردون والمشتريات": "Suppliers and purchases",
  "القيود والتسويات": "Entries and adjustments",
  "الإقفال الشهري": "Month-end close",
  "التقارير المالية": "Financial reporting",
  "الأصول الثابتة": "Fixed assets",
  "البرامج المحاسبية": "Accounting software",
  "العقود والإيجارات": "Contracts and leases",
  "شركة باعت بضاعة بـ ١٠٠٬٠٠٠ ريال (غير شامل الضريبة) على الحساب. ما قيد إثبات البيع ومبلغ ضريبة المخرجات؟": "A company sold goods for SAR 100,000 (excluding tax) on credit. What is the entry, and how much output VAT?",
  "مدين ذمم العملاء ١١٥٬٠٠٠ / دائن إيرادات المبيعات ١٠٠٬٠٠٠ / دائن ض.ق.م مستحقة (مخرجات) ١٥٬٠٠٠. الإيراد يُثبت بالصافي، والضريبة التزام على المنشأة.": "Dr receivables 115,000 / Cr sales revenue 100,000 / Cr output VAT payable 15,000. Revenue is recorded net; the tax is a liability of the business.",
  "أصل تكلفته ٦٠٬٠٠٠ ريال، قيمته المتبقية ٦٬٠٠٠، عمره ٩ سنوات. ما مصروف الإهلاك السنوي بطريقة القسط الثابت؟": "An asset costs SAR 60,000, residual value SAR 6,000, useful life 9 years. What is the annual straight-line depreciation?",
  "(٦٠٬٠٠٠ − ٦٬٠٠٠) ÷ ٩ = ٦٬٠٠٠ ريال سنويًا. القيد: مدين مصروف الإهلاك / دائن مجمع الإهلاك.": "(60,000 − 6,000) ÷ 9 = SAR 6,000 a year. Entry: Dr depreciation expense / Cr accumulated depreciation.",
  "موظف خدم ٧ سنوات براتب آخر ٩٬٠٠٠ ريال واستقال. كيف تُحتسب مكافأة نهاية الخدمة؟": "An employee served 7 years on a final salary of SAR 9,000 and resigned. How is the end-of-service benefit calculated?",
  "المادة ٨٥: للاستقالة يُستحق ثلث المكافأة لو الخدمة بين ٢ و٥ سنوات، والثلثان بين ٥ و١٠، وكامل المكافأة فوق ١٠ سنوات. المكافأة الكاملة: نصف شهر × ٥ = ٢٢٬٥٠٠ + شهر × ٢ = ١٨٬٠٠٠ = ٤٠٬٥٠٠، ويُستحق منها الثلثان (٧ سنوات) ≈ ٢٧٬٠٠٠.": "Article 85: on resignation one third is due for 2-5 years of service, two thirds for 5-10, and the full benefit above 10 years. Full benefit: half a month x 5 = 22,500 + one month x 2 = 18,000 = 40,500; two thirds of that (7 years) is about 27,000.",
  "مخزون تكلفته الدفترية ٥٠٬٠٠٠ ريال، وصافي قيمته البيعية ٤٢٬٠٠٠. ما المعالجة؟": "Inventory carried at SAR 50,000 has a net realisable value of SAR 42,000. How is it treated?",
  "يُقاس المخزون بالأقل من التكلفة وصافي القيمة البيعية، فتُثبت خسارة انخفاض ٨٬٠٠٠: مدين خسارة انخفاض قيمة المخزون / دائن المخزون. ولو ارتفعت القيمة لاحقًا يُعكس الانخفاض بحدود الخسارة السابقة.": "Inventory is measured at the lower of cost and net realisable value, so a write-down of 8,000 is recognised: Dr inventory write-down loss / Cr inventory. A later recovery is reversed up to the earlier loss.",
  "إيجار سنوي ٦٠٬٠٠٠ ريال يُدفع سنويًا مقدمًا في ١ يناير. ما القيد في ١ يناير وفي إقفال الشهر الأول؟": "Annual rent of SAR 60,000 is paid in advance on 1 January. What are the entries on 1 January and at the end of the first month?",
  "١ يناير: مدين مصروف إيجار مدفوع مقدمًا ٦٠٬٠٠٠ / دائن البنك. نهاية يناير: مدين مصروف إيجار ٥٬٠٠٠ / دائن مصروف مدفوع مقدمًا ٥٬٠٠٠. المتبقي في الأصول ٥٥٬٠٠٠.": "1 January: Dr prepaid rent 60,000 / Cr bank. End of January: Dr rent expense 5,000 / Cr prepaid rent 5,000. Remaining asset 55,000.",
  "عميل عليه ١٢٠٬٠٠٠ ريال، منها ٤٠٬٠٠٠ متأخرة ١٠٠ يوم. قدّر مخصص خسائر الائتمان المتوقعة بنسبة ١٠٪ للمتأخر و٢٪ للباقي.": "A customer owes SAR 120,000, of which 40,000 is 100 days overdue. Estimate the expected credit loss at 10% for the overdue part and 2% for the rest.",
  "المتأخر: ٤٠٬٠٠٠ × ١٠٪ = ٤٬٠٠٠. الباقي: ٨٠٬٠٠٠ × ٢٪ = ١٬٦٠٠. الإجمالي ٥٬٦٠٠: مدين مصروف خسائر ائتمان / دائن مخصص ديون مشكوك في تحصيلها.": "Overdue: 40,000 x 10% = 4,000. Rest: 80,000 x 2% = 1,600. Total 5,600: Dr expected credit loss / Cr allowance for doubtful debts.",
  "ما الفرق بين المخصص والالتزام المحتمل؟": "What is the difference between a provision and a contingent liability?",
  "المخصص: التزام حالي محتمل بدرجة كبيرة مع إمكانية قياس موثوقة — يُعترف به في القوائم. الالتزام المحتمل: احتمال ضعيف أو غير قابل للقياس — يُفصح عنه فقط، ولا يُعترف به.": "A provision is a present obligation that is probable and can be measured reliably, so it is recognised. A contingent liability is possible but not probable, or cannot be measured, so it is only disclosed.",
  "شركة استلمت فاتورة كهرباء ديسمبر في ١٠ يناير. ما القيد في ٣١ ديسمبر؟": "A company received the December electricity bill on 10 January. What is the entry on 31 December?",
  "استحقاق: مدين مصروف كهرباء / دائن مصروفات مستحقة. عند استلام الفاتورة في يناير تُعكس التسوية وتُسجل الفاتورة الفعلية (أو تُعدّل الفرق).": "Accrue it: Dr electricity expense / Cr accrued expenses. When the bill arrives in January, reverse the accrual and record the actual invoice, or adjust the difference.",
  "باعت منشأة أصلًا تكلفته ١٠٠٬٠٠٠ ومجمع إهلاكه ٧٠٬٠٠٠ مقابل ٤٠٬٠٠٠ نقدًا. ما الربح والخسارة؟": "A business sold an asset costing 100,000 with accumulated depreciation of 70,000 for 40,000 cash. What is the gain or loss?",
  "القيمة الدفترية ٣٠٬٠٠٠، سعر البيع ٤٠٬٠٠٠ → ربح ١٠٬٠٠٠. القيد: مدين النقدية ٤٠٬٠٠٠ + مدين مجمع الإهلاك ٧٠٬٠٠٠ / دائن الأصل ١٠٠٬٠٠٠ / دائن ربح بيع أصل ١٠٬٠٠٠.": "Carrying amount 30,000 against a sale price of 40,000 gives a gain of 10,000. Entry: Dr cash 40,000 + Dr accumulated depreciation 70,000 / Cr asset 100,000 / Cr gain on disposal 10,000.",
  "ما معالجة فرق العملة عند تحصيل ١٠٬٠٠٠ دولار سُجلت بـ ٣٧٬٥٠٠ وتحصلت بسعر ٣٧٬٨٠٠؟": "How is the exchange difference treated when 10,000 USD recorded at 37,500 is collected at 37,800?",
  "مدين البنك ٣٧٬٨٠٠ / دائن ذمم العملاء ٣٧٬٥٠٠ / دائن فرق عملة (ربح) ٣٠٠. الفروق تُعترف في الأرباح أو الخسائر في فترة حدوثها.": "Dr bank 37,800 / Cr receivables 37,500 / Cr exchange gain 300. Differences are recognised in profit or loss in the period they arise.",
  "قبل إقفال السنة، اذكر ٥ تسويات لازم تتأكد منها.": "Before closing the year, name five adjustments you must check.",
  "الجرد الفعلي للمخزون، استحقاقات المصروفات والإيرادات، الإهلاك، مخصصات الديون والالتزامات، ومطابقة ض.ق.م والبنك — مع مراجعة الأحداث اللاحقة.": "The physical inventory count, accruals and deferrals, depreciation, allowances for debts and obligations, and the VAT and bank reconciliations, plus a review of events after the reporting period.",
  "الفاتورة الإلكترونية المبسطة: ما البيانات الإلزامية الأساسية؟": "A simplified e-invoice: what are the core mandatory fields?",
  "اسم البائع والرقم الضريبي، تاريخ الإصدار، رقم متسلسل، وصف البند والكمية والسعر، مبلغ الضريبة والإجمالي شاملًا الضريبة، ورمز QR بصيغة ZATCA (TLV مُرمّز base64).": "Seller name and VAT number, issue date, a sequential number, item description, quantity and price, the tax amount and the total including tax, and a ZATCA-format QR code (TLV encoded as base64).",
  "فاتورة مبيعات آجلة": "Credit sales invoice",
  "فاتورة مبيعات آجلة للعميل: تثبيت الإيراد والمبلغ المستحق وضريبة المخرجات.": "A credit sales invoice to a customer: recognise the revenue, the receivable and the output tax.",
  "إثبات الإيراد عند نقل السيطرة على البضاعة/الخدمة:\nمدين: ذمم العملاء (الإجمالي شامل الضريبة)\nدائن: إيرادات المبيعات (الصافي قبل الضريبة)\nدائن: ض.ق.م مستحقة — مخرجات (١٥٪)\n\nملاحظة: لو في خصم تجاري، يتسجل على الإيراد قبل الضريبة. مراجعة الفاتورة الإلكترونية ومطابقتها مع رقم الضريبي للعميل.": "Recognise revenue when control of the goods or service passes:\nDr receivables (gross, tax included)\nCr sales revenue (net of tax)\nCr output VAT payable (15%)\n\nNote: a trade discount reduces revenue before tax. Check the e-invoice against the customer's VAT number.",
  "تحصيل من عميل": "Collection from a customer",
  "استلام مبلغ من عميل سدادًا لرصيد مستحق عليه.": "Receiving a payment from a customer against an outstanding balance.",
  "مدين: النقدية / البنك\nدائن: ذمم العملاء\n\nملاحظة: راجع كشف الحساب، ولو في فرق عملة أو خصم سداد سجّله بقيد منفصل.": "Dr cash / bank\nCr receivables\n\nNote: check the statement; record any exchange difference or settlement discount in a separate entry.",
  "مخصص ديون مشكوك في تحصيلها": "Allowance for doubtful debts",
  "عميل متأخر أكتر من ٩٠ يوم، ولازم تقدير خسارة ائتمان متوقعة.": "A customer more than 90 days overdue, so an expected credit loss has to be estimated.",
  "مدين: مصروف خسائر ائتمان متوقعة\nدائن: مخصص ديون مشكوك في تحصيلها\n\nالاحتساب: نسبة على الرصيد حسب أعمار الديون (مثال ٥٪ لـ ٩١-١٨٠ يوم، ٢٥٪ لـ ١٨١-٣٦٥، ٥٠٪ لأكثر من سنة). لو اتأكد عدم التحصيل: إعدام المخصص مقابل الذمم.": "Dr expected credit loss expense\nCr allowance for doubtful debts\n\nMeasure it as a percentage by ageing bucket (for example 5% for 91-180 days, 25% for 181-365, 50% over a year). Once collection is confirmed lost, write the receivable off against the allowance.",
  "شراء مخزون بالأجل": "Credit purchase of inventory",
  "استلام بضاعة من مورد بفاتورة ضريبية آجلة.": "Receiving goods from a supplier on a credit tax invoice.",
  "مدين: المخزون (تكلفة الشراء + مصاريف الشراء المباشرة)\nمدين: ض.ق.م المدخلات\nدائن: ذمم الموردين\n\nملاحظة: استبعاد ضريبة المدخلات غير القابلة للخصم، وتحميلها على التكلفة.": "Dr inventory (purchase cost plus direct costs)\nDr input VAT\nCr payables\n\nNote: exclude non-deductible input tax and add it to cost.",
  "سداد مورد مع خصم مكتسب": "Paying a supplier with a settlement discount",
  "سداد فاتورة مورد مع خصم سداد نقدي.": "Settling a supplier invoice with an early-settlement discount.",
  "مدين: ذمم الموردين (بالإجمالي)\nدائن: البنك (المبلغ المسدد)\nدائن: خصم مكتسب (الفرق) أو تخفيض على تكلفة المخزون لو البضاعة لسه في المخزون.": "Dr payables (gross)\nCr bank (amount paid)\nCr discount received (the difference), or reduce inventory cost if the goods are still in stock.",
  "مرتجع مبيعات": "Sales return",
  "عميل رجّع بضاعة، ولازم إلغاء جزء من الإيراد والضريبة.": "A customer returned goods, so part of the revenue and tax has to be reversed.",
  "مدين: مرتجعات المبيعات (أو تخفيض الإيراد)\nمدين: ض.ق.م مستحقة — مخرجات (عكسي)\nدائن: ذمم العملاء (أو النقدية لو استرداد نقدي)\n\nمع إعادة البضاعة للمخزون بتكلفتها: مدين مخزون / دائن تكلفة المبيعات.": "Dr sales returns (or reduce revenue)\nDr output VAT payable (reversal)\nCr receivables (or cash if refunded)\n\nPut the goods back into inventory at cost: Dr inventory / Cr cost of sales.",
  "استحقاق وصرف الرواتب": "Payroll accrual and payment",
  "مسير رواتب الشهر: استحقاق المصروف ثم الصرف والاستقطاعات.": "The monthly payroll: accrue the expense, then pay it and record the deductions.",
  "الاستحقاق:\nمدين: مصروف الرواتب والبدلات\nدائن: رواتب مستحقة الدفع\n\nالصرف:\nمدين: رواتب مستحقة الدفع\nدائن: البنك (الصافي المحول)\nدائن: التأمينات — حصة الموظف مستحقة\nدائن: ضريبة/استقطاعات أخرى مستحقة\n\nملاحظة: حصة صاحب العمل في التأمينات مصروف إضافي: مدين مصروف تأمينات / دائن تأمينات مستحقة.": "Accrual:\nDr salaries and allowances expense\nCr salaries payable\n\nPayment:\nDr salaries payable\nCr bank (net transferred)\nCr social insurance, employee share payable\nCr other taxes and deductions payable\n\nNote: the employer share is an extra expense: Dr insurance expense / Cr insurance payable.",
  "سداد التأمينات الاجتماعية": "Paying social insurance",
  "سداد اشتراكات التأمينات الشهرية (حصة الموظف + صاحب العمل).": "Paying the monthly social insurance contributions, employee and employer shares.",
  "مدين: تأمينات مستحقة (حصة الموظف)\nمدين: مصروف تأمينات صاحب العمل (أو التأمينات المستحقة لو مسجل سابقًا)\nدائن: البنك\n\nراجع مشهد الاشتراك الشهري من موقع GOSI وطابق المبلغ مع المسير.": "Dr insurance payable (employee share)\nDr employer insurance expense (or the payable if already accrued)\nCr bank\n\nReconcile the amount with the monthly GOSI statement and the payroll register.",
  "استحقاق مكافأة نهاية الخدمة": "End-of-service benefit accrual",
  "احتساب مكافأة نهاية الخدمة المستحقة عن السنة المالية.": "Accruing the end-of-service benefit due for the financial year.",
  "مدين: مصروف مكافأة نهاية الخدمة\nدائن: مخصص مكافأة نهاية الخدمة\n\nالاحتساب: أجر نصف شهر لكل سنة من الخمس الأولى وشهر لكل سنة بعدها (على أجر آخر شهر)، مع مراعاة مدة الخدمة وسبب إنهاء العقد (المادة ٨٥ للاستقالة).": "Dr end-of-service benefit expense\nCr end-of-service benefit provision\n\nMeasure half a month's wage for each of the first five years and a full month for each year after that, on the final wage, taking length of service and the reason for termination into account (Article 85 for resignation).",
  "إهلاك أصل ثابت (قسط ثابت)": "Fixed-asset depreciation (straight line)",
  "ترحيل إهلاك دوري لأصل ثابت بطريقة القسط الثابت.": "Posting periodic straight-line depreciation for a fixed asset.",
  "مدين: مصروف الإهلاك\nدائن: مجمع إهلاك الأصل\n\nالاحتساب: (التكلفة − القيمة المتبقية) ÷ العمر الإنتاجي. راجع تاريخ بدء الاستخدام ولو الأصل أُضيف خلال السنة (تناسب زمني).": "Dr depreciation expense\nCr accumulated depreciation\n\nMeasure (cost minus residual value) divided by useful life. Check the in-service date, and apportion if the asset was added during the year.",
  "بيع أصل ثابت": "Sale of a fixed asset",
  "بيع أصل ثابت نقدًا مع استبعاد مجمع الإهلاك.": "Selling a fixed asset for cash and removing its accumulated depreciation.",
  "مدين: النقدية / البنك (سعر البيع)\nمدين: مجمع الإهلاك (كامل)\nدائن: الأصل (التكلفة)\nدائن/مدين: ربح أو خسارة بيع أصل (الفرق)\n\nملاحظة: احسب إهلاك الفترة حتى تاريخ البيع أولًا.": "Dr cash / bank (sale price)\nDr accumulated depreciation (full)\nCr asset (cost)\nCr or Dr gain or loss on disposal (the difference)\n\nNote: charge depreciation up to the sale date first.",
  "فروق جرد المخزون (نقص)": "Inventory count difference (shortage)",
  "الجرد الفعلي أقل من الرصيد الدفتري.": "The physical count is lower than the book balance.",
  "مدين: خسائر/فروق جرد المخزون\nدائن: المخزون\n\nالخطوات: مطابقة كل صنف، استبعاد الحركات بعد تاريخ الجرد، ثم تعديل التكلفة. لو الفرق كبير أو متكرر، راجع الرقابة الداخلية وصرف المخزون.": "Dr inventory shrinkage loss\nCr inventory\n\nSteps: match each item, exclude movements after the count date, then adjust cost. If the gap is large or recurring, review internal control and stock issues.",
  "فروق جرد المخزون (زيادة)": "Inventory count difference (surplus)",
  "الجرد الفعلي أعلى من الرصيد الدفتري.": "The physical count is higher than the book balance.",
  "مدين: المخزون\nدائن: أرباح/فروق جرد المخزون\n\nلو الزيادة بسبب فاتورة شراء لم تسجل، الأصح تسجيل الفاتورة بدل قيد الجرد.": "Dr inventory\nCr inventory surplus\n\nIf the surplus comes from an unrecorded purchase invoice, record the invoice instead of a count entry.",
  "استحقاق مصروف (كهرباء/إيجار/خدمات)": "Expense accrual (utilities, rent, services)",
  "مصروف فترة مستحق ولم تُستلم فاتورته بعد.": "A period expense is due but its invoice has not arrived yet.",
  "مدين: المصروف (كهرباء/إيجار/خدمات)\nدائن: مصروفات مستحقة\n\nعند وصول الفاتورة: عكس الاستحقاق ثم تسجيل الفاتورة الفعلية، أو تعديل الفرق.": "Dr the expense (utilities, rent, services)\nCr accrued expenses\n\nWhen the invoice arrives: reverse the accrual and record the actual invoice, or adjust the difference.",
  "مصروف مدفوع مقدمًا": "Prepaid expense",
  "دفع إيجار أو تأمين مقدّمًا عن فترة مستقبلية.": "Rent or insurance paid in advance for a future period.",
  "عند الدفع: مدين مصروف مدفوع مقدمًا / دائن البنك\n\nعند الإطفاء الشهري: مدين المصروف / دائن مصروف مدفوع مقدمًا\n\nملاحظة: راجع الفترة المتبقية آخر السنة عشان تظهر في الأصول المتداولة.": "On payment: Dr prepaid expense / Cr bank\n\nEach month: Dr the expense / Cr prepaid expense\n\nNote: at year end check the remaining period so it shows under current assets.",
  "سداد ضريبة القيمة المضافة": "Paying VAT",
  "تسوية صافي ض.ق.م المستحقة عن الفترة وسدادها.": "Settling the net VAT due for the period and paying it.",
  "التسوية:\nمدين: ض.ق.م مستحقة — مخرجات\nدائن: ض.ق.م المدخلات\nدائن/مدين: صافي الضريبة المستحقة الدفع/القابلة للاسترداد\n\nالسداد:\nمدين: صافي ض.ق.م مستحقة\nدائن: البنك\n\nراجع الإقرار الشهري وقواعد الاسترداد.": "Settlement:\nDr output VAT payable\nCr input VAT\nCr or Dr net VAT payable or refundable\n\nPayment:\nDr net VAT payable\nCr bank\n\nCheck the monthly return and the refund rules.",
  "فرق عملة عند السداد": "Exchange difference on settlement",
  "السداد أو التحصيل بسعر صرف مختلف عن تاريخ التسجيل.": "Payment or collection at a rate different from the recording date.",
  "عند التحصيل من عميل بعملة أجنبية:\nمدين: البنك (بسعر يوم التحصيل)\nمدين: فرق عملة (خسارة)\nدائن: ذمم العملاء (بالسعر التاريخي)\n\nعند السداد لمورد: العكس (دائن فرق عملة — ربح). آخر الفترة: إعادة تقييم الأرصدة النقدية بسعر الإقفال.": "Collecting from a customer in a foreign currency:\nDr bank (at the collection date rate)\nDr exchange loss\nCr receivables (at the historical rate)\n\nPaying a supplier is the mirror image (Cr exchange gain). At period end, revalue monetary balances at the closing rate.",
  "قيد إقفال الإيرادات والمصروفات": "Closing entry for revenue and expenses",
  "إقفال السنة المالية وترحيل صافي النتيجة للأرباح المحتجزة.": "Closing the financial year and transferring the result to retained earnings.",
  "مدين: الإيرادات\nدائن: ملخص الدخل\n\nمدين: ملخص الدخل\nدائن: المصروفات\n\nثم: مدين ملخص الدخل / دائن الأرباح المحتجزة (لو ربح)، أو العكس لو خسارة.\n\nقبل الإقفال: مراجعة الجرد، الاستحقاقات، الإهلاك، المخصصات، وض.ق.م.": "Dr revenue\nCr income summary\n\nDr income summary\nCr expenses\n\nThen Dr income summary / Cr retained earnings for a profit, the reverse for a loss.\n\nBefore closing: review the count, accruals, depreciation, allowances and VAT.",
  "عقد إيجار وفق IFRS 16": "Lease under IFRS 16",
  "تسجيل عقد إيجار كمستأجر وفق IFRS 16.": "Accounting for a lease as lessee under IFRS 16.",
  "الاعتراف المبدئي:\nمدين: حق استخدام الأصل\nدائن: التزام الإيجار (القيمة الحالية للدفعات)\n\nالقسط الدوري:\nمدين: مصروف فائدة (على الالتزام)\nمدين: التزام الإيجار (أصل الدين)\nدائن: البنك\n\nمع إهلاك حق الاستخدام: مدين مصروف إهلاك / دائن مجمع إهلاك حق الاستخدام.\n\nاستثناء الإيجارات قصيرة الأجل (أقل من ١٢ شهرًا) والأصول منخفضة القيمة.": "Initial recognition:\nDr right-of-use asset\nCr lease liability (present value of the payments)\n\nEach instalment:\nDr finance cost (on the liability)\nDr lease liability (principal)\nCr bank\n\nWith depreciation of the right-of-use asset: Dr depreciation expense / Cr accumulated depreciation.\n\nShort-term leases (under 12 months) and low-value assets are exempt.",
  "رأس المال والمسحوبات": "Capital and drawings",
  "إيداع رأس مال أو مسحوبات المالك من المنشأة.": "Owner capital contributed or withdrawn from the business.",
  "إيداع رأس المال: مدين البنك / دائن رأس المال\n\nمسحوبات المالك: مدين المسحوبات (أو حساب جاري المالك) / دائن البنك\n\nفي المنشآت الفردية تظهر المسحوبات كتخفيض في حقوق الملكية، لا مصروف.": "Capital paid in: Dr bank / Cr capital\n\nOwner drawings: Dr drawings (or owner current account) / Cr bank\n\nIn a sole proprietorship drawings reduce equity; they are not an expense.",
  "تسوية بنكية (شيك معلق)": "Bank reconciliation (outstanding cheque)",
  "رصيد البنك لا يطابق رصيد الدفاتر.": "The bank balance does not match the books.",
  "البنود المعلقة لا تُسجّل قيودًا (شيكات صادرة لم تُصرف): تُعدّل في مذكرة التسوية فقط.\n\nالبنود اللي تسجّل قيودًا: عمولة بنك، فوائد، شيك مرتجع (مدين ذمم العميل / دائن البنك)، أخطاء الدفاتر.\n\nاعمل مذكرة: رصيد البنك ± بنود معلقة = رصيد الدفاتر المعدل.": "Timing items get no entry (cheques issued but not cleared); they only adjust the reconciliation memo.\n\nItems that do get entries: bank charges, interest, a returned cheque (Dr customer receivable / Cr bank), and book errors.\n\nPrepare a memo: bank balance plus or minus timing items equals the adjusted book balance.",
  "مصروف بدون مستند (تقديري)": "Expense without a document (estimated)",
  "مصروف اتصرف فعليًا بدون فاتورة ضريبية.": "An expense actually paid without a tax invoice.",
  "سجّل المصروف: مدين المصروف / دائن النقدية أو المستحق.\n\nملاحظة: بدون فاتورة نظامية تُمنع خصم ض.ق.م المدخلات، وفي ضريبة الدخل قد يُستبعد المصروف غير المدعوم — وثّق السبب واحتفظ بإثبات الدفع.": "Record it: Dr the expense / Cr cash or payable.\n\nNote: without a compliant invoice, input VAT cannot be deducted, and for income tax an unsupported expense may be disallowed. Document the reason and keep proof of payment.",
  "احتساب الزكاة المستحقة": "Computing zakat due",
  "احتساب الزكاة السنوية المستحقة على المنشأة.": "Computing the annual zakat due from the business.",
  "مدين: مصروف الزكاة\nدائن: زكاة مستحقة\n\nالوعاء: حقوق الملكية + المخصصات غير النظامية + الالتزامات طويلة الأجل − الأصول الثابتة − الاستثمارات... (احسب الوعاء النظامي من إقرار الزكاة). المعدل ٢٫٥٪ للوعاء الزكوي.": "Dr zakat expense\nCr zakat payable\n\nThe base is equity plus non-statutory provisions plus long-term liabilities minus fixed assets and investments (work the statutory base out from the zakat return). The rate is 2.5% of the zakat base.",
  "تحويل بين المخازن": "Transfer between warehouses",
  "نقل أصناف من مخزن لآخر داخل نفس المنشأة.": "Moving items from one warehouse to another inside the same business.",
  "لا يوجد قيد مالي (نفس الكيان): حركة كمية فقط — حِمل صنف من مخزن وأفرغه في الثاني بنفس التكلفة.\n\nلو المخازن فروعًا منفصلة محاسبيًا: مدين مخزون الفرع ب / دائن مخزون الفرع أ.": "No monetary entry within the same entity: a quantity movement only, loading the item out of one warehouse and into the other at the same cost.\n\nIf the warehouses are separate accounting branches: Dr branch B inventory / Cr branch A inventory.",
  "إعدام دين غير قابل للتحصيل": "Writing off an irrecoverable debt",
  "تأكد استحالة تحصيل دين من عميل.": "A customer receivable is confirmed uncollectible.",
  "مدين: مخصص ديون مشكوك في تحصيلها\nدائن: ذمم العملاء\n\nلو المخصص غير كافٍ: الفرق مصروف إضافي. وثّق محاولات التحصيل والإجراء القانوني قبل الإعدام.": "Dr allowance for doubtful debts\nCr receivables\n\nIf the allowance is not enough, the difference is an extra expense. Document the collection attempts and any legal action before writing it off.",
  "تصدير كل الحالات CSV": "Export all cases CSV",
  "تصدير كل الحالات PDF": "Export all cases PDF",
  "التأمينات الاجتماعية": "Social insurance",
  "التأمينات — GOSI": "GOSI",
  "خروج": "Sign out",
  "تغيير اللغة": "Change language",
  "مسح": "Clear",
  "٦ أحرف على الأقل": "At least 6 characters",
  "اسمك زي ما تحب يظهر": "The name you want shown",
  "ايه اللي حصل، والأرقام، والمطلوب…": "What happened, the numbers, and what's needed…",
  "ايه اللي عملته، والقيد أو الخطوات…": "What you did, the entry, or the steps…",
  "تحصيل، مخصصات، قيود": "collection, provisions, entries",
  "مثال: عميل ما دفعش من ٣ شهور": "e.g. a client hasn't paid in 3 months",
  "حالة محتاجة متابعة": "case needs follow-up",
  "متابعات فاتت موعدها": "Overdue follow-ups",
  "حالات مفتوحة من غير متابعة": "Open cases with no follow-up",
  "مفيش — كله متظبط.": "None — all clear."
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
const ORIG_ATTR = new WeakMap();
const SKIP = { SCRIPT: 1, STYLE: 1, CODE: 1 };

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
      let store = ORIG_ATTR.get(el);
      if (!store) { store = {}; ORIG_ATTR.set(el, store); }
      if (lang === "en") {
        if (!store[a] && EN[v.trim()]) { store[a] = v; el.setAttribute(a, EN[v.trim()]); }
      } else if (store[a]) {
        el.setAttribute(a, store[a]);
        delete store[a];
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
