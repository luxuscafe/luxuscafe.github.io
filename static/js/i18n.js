/* Luxus POS – all interface texts. ku = Kurdish (Badini), ar = Arabic, en = English. Edit freely. */
window.LX_STRINGS = {
  ku: {
    dir: "rtl", lang_name: "کوردی", currency: "د.ع",
    // menu
    welcome: "بخێرهاتن بۆ لوکسوس", search: "لێگەریان...", all: "هەمی", add: "زێدەکرن", added: "هاتە زێدەکرن",
    unavailable: "بەردەست نینە", note: "تێبینی", note_ph: "بۆ نموونە: بێ شەکر، بێ بەفر...", qty: "ژمارە",
    cart: "سەبەتە", your_order: "داخوازیا تە", send_order: "ناردنا داخوازیێ", order_note: "تێبینیەکا گشتی",
    empty_cart: "سەبەتە یا ڤالایە", total: "کۆی گشتی", table: "مێز", my_orders: "داخوازیێن من", bill: "حساب",
    st_pending: "چاڤەرێیا قەبوولکرنێ", st_accepted: "دهێتە ئامادەکرن", st_ready: "ئامادەیە", st_served: "هاتە پێشکێشکرن",
    st_rejected: "نەهاتە قەبوولکرن", step_sent: "هاتە ناردن", step_accepted: "قەبوول", step_ready: "ئامادە", step_served: "گەهشت",
    order_sent: "داخوازیا تە هاتە ناردن!", order_sent_sub: "کاشێر دێ ل دەمەکێ کورت دا قەبوول کەت",
    order_ready_toast: "داخوازیا تە ئامادەیە ✨", order_accepted_toast: "داخوازیا تە هاتە قەبوولکرن",
    call_captain: "بانگکرنا کاپتنی", request_bill: "حساب بخوازە", hookah_coal: "گهۆڕینا رەژیێ",
    call_sent: "داخوازی هاتە ناردن، کاپتن دێ هێت", call_waiting: "چاڤەرێ...",
    feedback: "تێبینی و پێشنیار", fb_title: "دەنگێ تە گرنگە", fb_complaint: "گازندە", fb_suggestion: "پێشنیار", fb_praise: "دەستخۆشی",
    fb_text_ph: "تێبینیا خۆ ل ڤێرێ بنڤیسە...", fb_name: "ناڤ (دلخوازی)", fb_phone: "ژمارا مۆبایلێ (دلخوازی)",
    fb_send: "ناردن", fb_thanks: "سوپاس! تێبینیا تە گەهشت", rate: "هەلسەنگاندن",
    public_hint: "بۆ داخوازکرنێ، QR کۆدێ سەر مێزا خۆ سکان بکە", call_us: "پەیوەندی", instagram: "ئینستاگرام",
    view_bill: "دیتنا حسابی", items_count: "دانە", close: "داخستن", back: "زڤڕین", cancel: "پاشگەزبوون",
    confirm: "پشتراستکرن", save: "پاشەکەفتکرن", delete: "ژێبرن", edit: "دەستکاری", yes: "بەلێ", no: "نەخێر",
    quick_notes: ["بێ شەکر", "شەکر کێم", "بێ بەفر", "بەفر زێدە", "بێ پیڤاز", "تیژ", "بێ تیژی", "بۆ دەرڤە"],
    ordering_off: "داخوازکرن ب QR نوکە یا راوەستایە", table_invalid: "ئەڤ QR کۆدە نە دروستە",
    // staff
    login_pin: "PIN کۆدێ خۆ بنڤیسە", logout: "دەرکەفتن", tables: "مێز", floor: "قات", free: "ڤالا", occupied: "مژوول",
    new_order: "داخوازیا نوو", incoming: "داخوازیێن نوو", accept: "قەبوولکرن", reject: "رەتکرن", reject_reason: "ئەگەرێ رەتکرنێ",
    ready: "ئامادە", mark_ready: "ئامادەیە", served: "پێشکێشکرن", picked_up: "من وەرگرت", calls: "بانگکرن",
    kitchen: "مەتبەخ", bar: "بار", pay: "دان", cash: "کاش", card: "کارت", discount: "داشکاندن", paid: "هاتە دان",
    change: "زێدە", prebill: "پسوولا دەستپێکێ", move_table: "گوهاستنا مێزێ", add_items: "زێدەکرنا داخوازیێ",
    void_item: "هەلوەشاندن", reason: "ئەگەر", manager_pin: "PIN یێ مودیری", receipts: "پسوولە", reports: "راپۆرت",
    availability: "بەردەستبوون", printers: "چاپکەر", print: "چاپکرن", reprint: "دووبارە چاپ", retry: "دووبارە",
    send: "ناردن", nothing_here: "چ تشت نینە", minutes: "خولەک", since: "بەری", by: "ژلایێ", customer_qr: "کڕیار (QR)",
    settings: "رێکخستن", admin: "بەرپرسیاری", today: "ئەڤرۆ", from: "ژ", to: "بۆ", count: "ژمارە", amount: "بڕ",
    top_items: "پتر هاتینە فرۆتن", by_staff: "ل دویف کارمەندان", voided: "هەلوەشاندی", hours: "دەمژمێر",
    cancel_table: "هەلوەشاندنا مێزێ", print_failed: "چاپ سەرنەکەفت", select_table: "مێزەکێ هەلبژێرە",
    order_sent_staff: "داخوازی هاتە ناردن", accepted_ok: "هاتە قەبوولکرن و چاپکرن", done: "تمام", undo: "زڤراندن",
    new_ticket: "داخوازیا نوو بۆ مەتبەخێ", connected: "گرێدایە", offline: "پەیوەندی نینە", qr: "QR",
    current_bill: "حسابێ نوکە", no_bill: "ئەڤ مێزە یا ڤالایە", z_report: "راپۆرتا رۆژێ", export: "دەرهێنان",
    receipt_no: "ژمارا پسوولێ", status: "رەوش", method: "رێک", void: "بەتالکرن", feedback_unread: "تێبینیێن نوو",
    mark_read: "هاتە خواندن", rejected_ok: "هاتە رەتکرن", quick_cash: "پارێ زوو", exact: "تەمام",
  },
  ar: {
    dir: "rtl", lang_name: "العربية", currency: "د.ع",
    welcome: "أهلاً بكم في لوكسوس", search: "ابحث...", all: "الكل", add: "إضافة", added: "تمت الإضافة",
    unavailable: "غير متوفر", note: "ملاحظة", note_ph: "مثلاً: بدون سكر، بدون ثلج...", qty: "الكمية",
    cart: "السلة", your_order: "طلبك", send_order: "إرسال الطلب", order_note: "ملاحظة عامة على الطلب",
    empty_cart: "السلة فارغة", total: "المجموع", table: "طاولة", my_orders: "طلباتي", bill: "الحساب",
    st_pending: "بانتظار القبول", st_accepted: "قيد التحضير", st_ready: "جاهز", st_served: "تم التقديم",
    st_rejected: "مرفوض", step_sent: "أُرسل", step_accepted: "مقبول", step_ready: "جاهز", step_served: "وصل",
    order_sent: "تم إرسال طلبك!", order_sent_sub: "سيقوم الكاشير بقبوله خلال لحظات",
    order_ready_toast: "طلبك جاهز ✨", order_accepted_toast: "تم قبول طلبك",
    call_captain: "نداء الكابتن", request_bill: "طلب الحساب", hookah_coal: "تبديل فحم النركيلة",
    call_sent: "تم الإرسال، الكابتن قادم إليك", call_waiting: "بالانتظار...",
    feedback: "ملاحظات واقتراحات", fb_title: "رأيك يهمنا", fb_complaint: "شكوى", fb_suggestion: "اقتراح", fb_praise: "شكر",
    fb_text_ph: "اكتب ملاحظتك هنا...", fb_name: "الاسم (اختياري)", fb_phone: "رقم الموبايل (اختياري)",
    fb_send: "إرسال", fb_thanks: "شكراً لك! وصلتنا ملاحظتك", rate: "التقييم",
    public_hint: "للطلب، امسح رمز QR الموجود على طاولتك", call_us: "اتصل بنا", instagram: "انستغرام",
    view_bill: "عرض الحساب", items_count: "مادة", close: "إغلاق", back: "رجوع", cancel: "إلغاء",
    confirm: "تأكيد", save: "حفظ", delete: "حذف", edit: "تعديل", yes: "نعم", no: "لا",
    quick_notes: ["بدون سكر", "سكر قليل", "بدون ثلج", "ثلج زيادة", "بدون بصل", "حار", "بدون حار", "سفري"],
    ordering_off: "الطلب عبر QR متوقف حالياً", table_invalid: "رمز QR غير صالح",
    login_pin: "أدخل رمز PIN الخاص بك", logout: "خروج", tables: "الطاولات", floor: "الطابق", free: "فارغة", occupied: "مشغولة",
    new_order: "طلب جديد", incoming: "الطلبات الواردة", accept: "قبول", reject: "رفض", reject_reason: "سبب الرفض",
    ready: "جاهز", mark_ready: "جاهز", served: "تم التقديم", picked_up: "استلمت", calls: "النداءات",
    kitchen: "المطبخ", bar: "البار", pay: "دفع", cash: "نقداً", card: "بطاقة", discount: "خصم", paid: "المدفوع",
    change: "الباقي", prebill: "فاتورة مبدئية", move_table: "نقل الطاولة", add_items: "إضافة طلب",
    void_item: "إلغاء", reason: "السبب", manager_pin: "رمز المدير", receipts: "الوصولات", reports: "التقارير",
    availability: "المتوفر", printers: "الطابعات", print: "طباعة", reprint: "إعادة طباعة", retry: "إعادة",
    send: "إرسال", nothing_here: "لا يوجد شيء", minutes: "دقيقة", since: "منذ", by: "بواسطة", customer_qr: "الزبون (QR)",
    settings: "الإعدادات", admin: "الإدارة", today: "اليوم", from: "من", to: "إلى", count: "العدد", amount: "المبلغ",
    top_items: "الأكثر مبيعاً", by_staff: "حسب الموظف", voided: "الملغيات", hours: "الساعات",
    cancel_table: "إلغاء الطاولة", print_failed: "فشلت الطباعة", select_table: "اختر طاولة",
    order_sent_staff: "تم إرسال الطلب", accepted_ok: "تم القبول والطباعة", done: "تم", undo: "تراجع",
    new_ticket: "طلب جديد للمطبخ", connected: "متصل", offline: "غير متصل", qr: "QR",
    current_bill: "الحساب الحالي", no_bill: "الطاولة فارغة", z_report: "تقرير اليوم", export: "تصدير",
    receipt_no: "رقم الوصل", status: "الحالة", method: "الطريقة", void: "إلغاء الوصل", feedback_unread: "ملاحظات جديدة",
    mark_read: "تمت القراءة", rejected_ok: "تم الرفض", quick_cash: "مبالغ سريعة", exact: "المبلغ تماماً",
  },
  en: {
    dir: "ltr", lang_name: "English", currency: "IQD",
    welcome: "Welcome to Luxus", search: "Search...", all: "All", add: "Add", added: "Added",
    unavailable: "Unavailable", note: "Note", note_ph: "e.g. no sugar, no ice...", qty: "Qty",
    cart: "Cart", your_order: "Your order", send_order: "Send order", order_note: "General note for the order",
    empty_cart: "Your cart is empty", total: "Total", table: "Table", my_orders: "My orders", bill: "Bill",
    st_pending: "Waiting for approval", st_accepted: "Being prepared", st_ready: "Ready", st_served: "Served",
    st_rejected: "Declined", step_sent: "Sent", step_accepted: "Accepted", step_ready: "Ready", step_served: "Served",
    order_sent: "Your order was sent!", order_sent_sub: "The cashier will confirm it in a moment",
    order_ready_toast: "Your order is ready ✨", order_accepted_toast: "Your order was accepted",
    call_captain: "Call waiter", request_bill: "Request bill", hookah_coal: "Change hookah coal",
    call_sent: "Sent — a waiter is on the way", call_waiting: "Waiting...",
    feedback: "Feedback & suggestions", fb_title: "Your opinion matters", fb_complaint: "Complaint", fb_suggestion: "Suggestion", fb_praise: "Praise",
    fb_text_ph: "Write your feedback here...", fb_name: "Name (optional)", fb_phone: "Phone (optional)",
    fb_send: "Send", fb_thanks: "Thank you! We received your feedback", rate: "Rating",
    public_hint: "To order, scan the QR code on your table", call_us: "Call us", instagram: "Instagram",
    view_bill: "View bill", items_count: "items", close: "Close", back: "Back", cancel: "Cancel",
    confirm: "Confirm", save: "Save", delete: "Delete", edit: "Edit", yes: "Yes", no: "No",
    quick_notes: ["No sugar", "Less sugar", "No ice", "Extra ice", "No onion", "Spicy", "Not spicy", "Takeaway"],
    ordering_off: "QR ordering is paused right now", table_invalid: "This QR code is not valid",
    login_pin: "Enter your PIN", logout: "Log out", tables: "Tables", floor: "Floor", free: "Free", occupied: "Occupied",
    new_order: "New order", incoming: "Incoming orders", accept: "Accept", reject: "Reject", reject_reason: "Reason for rejecting",
    ready: "Ready", mark_ready: "Ready", served: "Served", picked_up: "Picked up", calls: "Calls",
    kitchen: "Kitchen", bar: "Bar", pay: "Pay", cash: "Cash", card: "Card", discount: "Discount", paid: "Paid",
    change: "Change", prebill: "Pre-bill", move_table: "Move table", add_items: "Add items",
    void_item: "Void", reason: "Reason", manager_pin: "Manager PIN", receipts: "Receipts", reports: "Reports",
    availability: "Availability", printers: "Printers", print: "Print", reprint: "Reprint", retry: "Retry",
    send: "Send", nothing_here: "Nothing here", minutes: "min", since: "ago", by: "By", customer_qr: "Customer (QR)",
    settings: "Settings", admin: "Admin", today: "Today", from: "From", to: "To", count: "Count", amount: "Amount",
    top_items: "Best sellers", by_staff: "By staff", voided: "Voided", hours: "Hours",
    cancel_table: "Cancel table", print_failed: "Print failed", select_table: "Select a table",
    order_sent_staff: "Order sent", accepted_ok: "Accepted and printed", done: "Done", undo: "Undo",
    new_ticket: "New kitchen order", connected: "Connected", offline: "Offline", qr: "QR",
    current_bill: "Current bill", no_bill: "This table is free", z_report: "Day report", export: "Export",
    receipt_no: "Receipt #", status: "Status", method: "Method", void: "Void receipt", feedback_unread: "New feedback",
    mark_read: "Mark read", rejected_ok: "Rejected", quick_cash: "Quick cash", exact: "Exact",
  },
};

/* API error codes -> text */
window.LX_ERRORS = {
  ku: { bad_pin: "PIN نە دروستە", item_unavailable: "ئێک ژ تشتان نە بەردەستە", slow_down: "کێمەکێ راوەستە و دووبارە بکە",
        too_many_pending: "گەلەک داخوازی چاڤەرێنە، کێمەکێ راوەستە", manager_pin_required: "PIN یێ مودیری پێدڤیە",
        ordering_disabled: "داخوازکرن یا راوەستایە", table_not_found: "مێز نەهاتە دیتن", not_logged_in: "دووبارە بچە ژوور",
        forbidden: "دەستووری تە نینە", network: "پەیوەندی نینە", paid_less_than_total: "پارێ هاتیە دان کێمترە",
        order_already_handled: "ئەڤ داخوازیە بەرێ هاتیە کارکرن", pin_taken: "ئەڤ PIN بەرێ هاتیە بکارئینان",
        pin_format: "PIN دڤێت ٤ تا ٨ ژمارە بن", empty_order: "سەبەتە یا ڤالایە", too_many_attempts: "گەلەک جاران شاشی، پاشێ ٥ خولەکان",
        remote_pin_short: "ژ دەرڤەی کافێ PIN دڤێت ٦ ژمارە یان پتر بیت", remote_role_blocked: "ئەڤ هەژمارە ژ دەرڤەی کافێ نەشێت بچیتە ژوور",
        remote_login_off: "چوونا ژوور ژ دەرڤەی کافێ یا گرتییە" },
  ar: { bad_pin: "رمز PIN غير صحيح", item_unavailable: "إحدى المواد غير متوفرة", slow_down: "انتظر قليلاً ثم أعد المحاولة",
        too_many_pending: "هناك طلبات كثيرة بالانتظار، انتظر قليلاً", manager_pin_required: "مطلوب رمز المدير",
        ordering_disabled: "الطلب متوقف حالياً", table_not_found: "الطاولة غير موجودة", not_logged_in: "سجّل الدخول مرة أخرى",
        forbidden: "ليست لديك صلاحية", network: "لا يوجد اتصال", paid_less_than_total: "المبلغ المدفوع أقل من المجموع",
        order_already_handled: "تمت معالجة هذا الطلب مسبقاً", pin_taken: "هذا الرمز مستخدم", pin_format: "الرمز يجب أن يكون من 4 إلى 8 أرقام",
        empty_order: "السلة فارغة", too_many_attempts: "محاولات كثيرة خاطئة، حاول بعد 5 دقائق", bad_discount: "الخصم غير صحيح",
        table_has_open_bill: "الطاولة عليها حساب مفتوح", cannot_lock_yourself: "لا يمكنك قفل حسابك",
        remote_pin_short: "من خارج الكافي يجب أن يكون الرمز 6 أرقام أو أكثر", remote_role_blocked: "هذا الحساب لا يمكنه الدخول من خارج الكافي",
        remote_login_off: "الدخول من خارج الكافي متوقف", bad_domain: "الدومين غير صحيح (مثال: luxus.dntouch.com)", bad_repo: "اسم المستودع غير صحيح (مثال: luxus-cafe/luxus-cafe.github.io)",
        online_not_configured: "أكمل إعدادات الأونلاين أولاً", github_token_invalid: "مفتاح GitHub غير صحيح أو منتهي",
        github_repo_not_found: "المستودع غير موجود أو المفتاح لا يملك صلاحية عليه", github_no_write: "المفتاح لا يملك صلاحية الكتابة" },
  en: { bad_pin: "Wrong PIN", item_unavailable: "An item is not available", slow_down: "Please wait a moment and try again",
        too_many_pending: "Too many orders waiting, please wait", manager_pin_required: "Manager PIN required",
        ordering_disabled: "Ordering is paused", table_not_found: "Table not found", not_logged_in: "Please log in again",
        forbidden: "Not allowed", network: "No connection", paid_less_than_total: "Paid amount is less than total",
        order_already_handled: "This order was already handled", pin_taken: "PIN already in use", pin_format: "PIN must be 4–8 digits",
        empty_order: "Cart is empty", too_many_attempts: "Too many wrong attempts, try in 5 minutes", bad_discount: "Invalid discount",
        table_has_open_bill: "Table has an open bill", cannot_lock_yourself: "You cannot lock your own account",
        remote_pin_short: "From outside the cafe the PIN must be 6+ digits", remote_role_blocked: "This account cannot log in from outside the cafe",
        remote_login_off: "Login from outside the cafe is turned off", bad_domain: "Invalid domain (e.g. luxus.dntouch.com)", bad_repo: "Invalid repository (e.g. luxus-cafe/luxus-cafe.github.io)",
        online_not_configured: "Finish the online settings first", github_token_invalid: "GitHub token is wrong or expired",
        github_repo_not_found: "Repository not found or the token has no access", github_no_write: "The token cannot write" },
};

/* ---- added: notifications, devices, reservations, location ---- */
Object.assign(window.LX_STRINGS.ku, {
  approve_device: "ئامێرەکێ نوو – PIN یێ مودیری بۆ پەسەندکرنێ", device_approved: "ئامێر هاتە پەسەندکرن ✓",
  weak_pin_warn: "⚠ PIN یێ تە یێ ب هێزە نینە – ژ بەرپرسیاریێ بگهۆڕە", notifications: "ئاگەهداری",
  notif_on: "ئاگەهداری هاتنە ڤەکرن ✓", notif_off: "ئاگەهداری هاتنە گرتن", notif_unsupported: "ئەڤ ئامێرە ئاگەهداریان پشتگیری ناکەت (لینکێ https بکاربینە یان ئەپێ دابەزینە)",
  notif_denied: "ئاگەهداری د رێکخستنێن براوزەری دا هاتینە گرتن – ژ وێرێ ڤەکە",
  reservations: "حجز", res_new: "حجزێن نوو",
  location: "ناڤ و نیشان", open_map: "ل سەر نەخشێ ڤەکە", events_title: "هەلکەفتێن تایبەت و وێنەگرتن", events_sub: "LUXUS VIP Events",
  ev_wedding_t: "بوك و زاڤا", ev_wedding_s: "جهـێ گرتنا وێنەیێن بوك و زاڤا و هەلکەفتێن تایبەت",
  ev_wedding_d: "دەمێن خۆشتر و گرتنا وێنەیێن پڕی جوانی یێن ئاهەنگ و هەلکەفتێن وە ل جهـەکێ گەلەک تایبەت و ڕێکۆپێک ل کافێ و خوارنگەها لوکسوس",
  ev_bday_t: "هەلکەفتا ژدایکبوونێ", ev_bday_s: "جهـێ تایبەت ژبۆ رۆژێن ژدایکبوونێ دگەل کێک لدیڤ داخوازیێ",
  ev_bday_d: "سازکرنا ئاهەنگێن هەلکەفتا ژدایکبوونێ ل جهـەکێ ئارام و شاهانە دگەل دابینکرنا کێک و دیزاینێ ل دیڤ داخوازی و حەزا وە",
  ev_note: "ژبۆ گرتنا خۆشترین جهـ هیڤیدکەین پێشوەخت حجز بکەن داکو ب باشترین شێوە خزمەتا هەوە بکەین",
  book_now: "حجزکرن", call_to_book: "تەلەفۆن", res_title: "حجزا هەلکەفتێ", res_kind: "جۆرێ هەلکەفتێ",
  res_name: "ناڤ", res_phone: "ژمارا مۆبایلێ", res_date: "رۆژ", res_time: "دەم", res_guests: "ژمارا میهڤانان",
  res_notes: "تێبینی (کێک، دیزاین، ...)", res_send: "ناردنا حجزێ", res_sent: "حجزا تە هاتە ناردن! دێ پەیوەندیێ ب تە کەین بۆ پشتراستکرنێ",
  rk_wedding: "وێنەگرتنا بوك و زاڤا", rk_birthday: "ژدایکبوون", rk_engagement: "دەستگیرانی", rk_graduation: "دەرچوون",
  rk_family: "خێزانی", rk_business: "کۆمپانی / کار", rk_other: "یێ دی",
  rs_new: "نوو", rs_confirmed: "پشتراستکری", rs_declined: "رەتکری", rs_done: "ب دوماهی هات", rs_cancelled: "هەلوەشاندی",
  new_device: "ئامێرێ نوو",
});
Object.assign(window.LX_STRINGS.ar, {
  approve_device: "جهاز جديد – أدخل رمز المدير للموافقة عليه", device_approved: "تمت الموافقة على الجهاز ✓",
  weak_pin_warn: "⚠ رمزك سهل التخمين – غيّره من الإدارة", notifications: "الإشعارات",
  notif_on: "تم تفعيل الإشعارات ✓", notif_off: "تم إيقاف الإشعارات", notif_unsupported: "هذا الجهاز لا يدعم الإشعارات هنا (افتح رابط https أو ثبّت التطبيق)",
  notif_denied: "الإشعارات محظورة من إعدادات المتصفح – فعّلها من هناك",
  reservations: "الحجوزات", res_new: "حجوزات جديدة",
  location: "موقعنا", open_map: "افتح الموقع على الخارطة", events_title: "المناسبات الخاصة وركن التصوير", events_sub: "LUXUS VIP Events",
  ev_wedding_t: "ركن تصوير العرسان", ev_wedding_s: "ركن تصوير العرسان والمناسبات الخاصة",
  ev_wedding_d: "أجمل اللحظات والتقاط الصور التذكارية الفاخرة لمناسباتكم في أجواء متميزة وخاصة في كافيه ومطعم لوكسوس",
  ev_bday_t: "احتفالات أعياد الميلاد", ev_bday_s: "احتفالات أعياد الميلاد مع كيك وتجهيز خاص",
  ev_bday_d: "إقامة أعياد الميلاد في جو هادئ وراقي مع تجهيز الكيك والديكور الملوكي حسب رغبتكم وطلبكم",
  ev_note: "لحجز أفضل الأماكن وأكثرها هدوءاً يرجى الحجز مسبقاً لنقدم لكم أرقى الخدمات بأبهى صورة",
  book_now: "احجز الآن", call_to_book: "اتصال", res_title: "حجز مناسبة", res_kind: "نوع المناسبة",
  res_name: "الاسم", res_phone: "رقم الموبايل", res_date: "التاريخ", res_time: "الوقت", res_guests: "عدد الضيوف",
  res_notes: "ملاحظات (الكيك، الديكور، ...)", res_send: "إرسال الحجز", res_sent: "تم إرسال حجزك! سنتصل بك لتأكيده",
  rk_wedding: "تصوير عرسان", rk_birthday: "عيد ميلاد", rk_engagement: "خطوبة", rk_graduation: "تخرج",
  rk_family: "عائلي", rk_business: "شركة / عمل", rk_other: "أخرى",
  rs_new: "جديد", rs_confirmed: "مؤكد", rs_declined: "مرفوض", rs_done: "تم", rs_cancelled: "ملغي",
  new_device: "جهاز جديد",
});
Object.assign(window.LX_STRINGS.en, {
  approve_device: "New device – manager PIN to approve it", device_approved: "Device approved ✓",
  weak_pin_warn: "⚠ Your PIN is easy to guess – change it in Admin", notifications: "Notifications",
  notif_on: "Notifications on ✓", notif_off: "Notifications off", notif_unsupported: "Notifications are not available here (use the https link or install the app)",
  notif_denied: "Notifications are blocked in the browser settings – allow them there",
  reservations: "Reservations", res_new: "New reservations",
  location: "Our location", open_map: "Open on the map", events_title: "Special Events & VIP Corner", events_sub: "LUXUS VIP Events",
  ev_wedding_t: "Wedding Photography Corner", ev_wedding_s: "Wedding & special events photography corner",
  ev_wedding_d: "Capture unforgettable memories and romantic wedding photos in our luxurious dedicated ambiance",
  ev_bday_t: "Birthday Celebrations", ev_bday_s: "Birthday celebrations & custom cake setup",
  ev_bday_d: "Celebrate special birthdays in a serene and royal ambiance with custom cake and luxury decor upon your request",
  ev_note: "To reserve the finest and most peaceful spot, please book in advance so we can serve you best",
  book_now: "Book now", call_to_book: "Call", res_title: "Event reservation", res_kind: "Occasion",
  res_name: "Name", res_phone: "Mobile number", res_date: "Date", res_time: "Time", res_guests: "Guests",
  res_notes: "Notes (cake, decor, ...)", res_send: "Send reservation", res_sent: "Reservation sent! We will call you to confirm",
  rk_wedding: "Wedding photos", rk_birthday: "Birthday", rk_engagement: "Engagement", rk_graduation: "Graduation",
  rk_family: "Family", rk_business: "Business", rk_other: "Other",
  rs_new: "New", rs_confirmed: "Confirmed", rs_declined: "Declined", rs_done: "Done", rs_cancelled: "Cancelled",
  new_device: "New device",
});
Object.assign(window.LX_ERRORS.ku, {
  device_untrusted: "ئەڤ ئامێرە هێشتا نەهاتیە پەسەندکرن", bad_manager_pin: "PIN یێ مودیری نە دروستە", bad_qty: "زۆرترین ١٠ ژ هەر تشتەکی (بۆ پتر کاپتنی بانگ بکە)",
  remote_pin_weak: "ئەڤ PIN یە ب ساناهی دهێتە زانین – بگهۆڕە", pin_weak: "PIN یێ ساناهیە (1111، 1234 ...) – یێکێ دی هەلبژێرە",
  pin_manager_short: "PIN یێ مودیری دڤێت ٦ ژمارە یان پتر بیت", bad_input: "زانیاری نە دروستن",
  res_bad_date: "رۆژ نە دروستە", res_bad_time: "دەم نە دروستە", res_name: "ناڤێ خۆ بنڤیسە", res_phone: "ژمارا مۆبایلێ نە دروستە",
  reservations_off: "حجز نوکە یا راوەستایە", push_unsupported: "ئاگەهداری ل ڤێرە کار ناکەن", push_denied: "ئاگەهداری هاتنە رێگرتن",
  push_unavailable: "ئاگەهداری ل سەر سیستەمی بەردەست نینن",
});
Object.assign(window.LX_ERRORS.ar, {
  device_untrusted: "هذا الجهاز غير معتمد بعد", bad_manager_pin: "رمز المدير غير صحيح", bad_qty: "الحد الأقصى 10 من كل مادة (للأكثر اطلب الكابتن)",
  remote_pin_weak: "هذا الرمز سهل التخمين – غيّره أولاً", pin_weak: "رمز سهل (1111، 1234 ...) – اختر رمزاً آخر",
  pin_manager_short: "رمز المدير يجب أن يكون 6 أرقام أو أكثر", pin_manager_new: "عند تحويل موظف إلى مدير اكتب له رمزاً جديداً من 6 أرقام",
  bad_input: "بيانات غير صحيحة", bad_url: "الرابط غير صحيح (يجب أن يبدأ بـ https://)",
  res_bad_date: "التاريخ غير صحيح", res_bad_time: "الوقت غير صحيح", res_name: "اكتب اسمك", res_phone: "رقم الموبايل غير صحيح",
  reservations_off: "الحجز متوقف حالياً", push_unsupported: "الإشعارات غير مدعومة هنا", push_denied: "تم رفض الإشعارات",
  push_unavailable: "الإشعارات غير متوفرة على النظام", folder_not_found: "المجلد غير موجود",
  backup_copy_failed: "فشل نسخ الاحتياط إلى المجلد", backup_dir_not_set: "اختر مجلد النسخة الثانية أولاً",
});
Object.assign(window.LX_ERRORS.en, {
  device_untrusted: "This device is not approved yet", bad_manager_pin: "Wrong manager PIN", bad_qty: "Max 10 of each item (ask the waiter for more)",
  remote_pin_weak: "This PIN is too easy to guess – change it first", pin_weak: "Too easy (1111, 1234 ...) – choose another PIN",
  pin_manager_short: "The manager PIN must be 6+ digits", pin_manager_new: "A new manager needs a new 6-digit PIN",
  bad_input: "Invalid data", bad_url: "Invalid link (must start with https://)",
  res_bad_date: "Invalid date", res_bad_time: "Invalid time", res_name: "Please write your name", res_phone: "Invalid mobile number",
  reservations_off: "Reservations are paused", push_unsupported: "Notifications are not supported here", push_denied: "Notifications were blocked",
  push_unavailable: "Notifications are not available on the system", folder_not_found: "Folder not found",
  backup_copy_failed: "Could not copy the backup to the folder", backup_dir_not_set: "Choose the second backup folder first",
});

// ---- QR ordering per table (open / close) + staff only through Tailscale
Object.assign(window.LX_STRINGS.ku, {
  qr_open: "QR ڤەکری", qr_closed: "QR گرتی", qr_open_count: "مێزێن ڤەکری بۆ QR", open_all: "هەمی مێزان ڤەکە", close_all: "هەمی مێزان بگرە",
  open_all_hint: "هەر کەسەکێ QR هەبیت دشێت داخوازێ بکەت، هەتا ژ مالێ ژی", close_all_hint: "کەس نەشێت ب QR داخوازێ بکەت هەتا کاپتن مێزێ ڤەکەت",
  table_opened: "مێز هاتە ڤەکرن بۆ QR ✓", table_closed_ok: "مێز هاتە گرتن ✓",
  table_closed_hint: "ئەڤ مێزە هێشتا بۆ داخوازکرنێ نەهاتیە ڤەکرن – داخوازێ ژ کاپتنی بکە دا بۆ تە ڤەکەت. دشێی مینیوێ ببینی.",
  table_opened_customer: "مێزا تە هاتە ڤەکرن – نوکە دشێی داخوازێ بکەی ✓",
});
Object.assign(window.LX_STRINGS.ar, {
  qr_open: "QR مفتوح", qr_closed: "QR مقفول", qr_open_count: "طاولات مفتوحة للـ QR", open_all: "فتح كل الطاولات", close_all: "قفل كل الطاولات",
  open_all_hint: "أي شخص عنده QR الطاولة يقدر يطلب، حتى من البيت", close_all_hint: "لا أحد يقدر يطلب بالـ QR حتى يفتح الكابتن طاولته",
  table_opened: "تم فتح الطاولة للطلب ✓", table_closed_ok: "تم قفل الطاولة ✓",
  table_closed_hint: "هذه الطاولة غير مفعّلة للطلب بعد – اطلب من الكابتن يفعّلها لك. يمكنك تصفح المنيو الآن.",
  table_opened_customer: "تم تفعيل طاولتك – تقدر تطلب الآن ✓",
});
Object.assign(window.LX_STRINGS.en, {
  qr_open: "QR open", qr_closed: "QR closed", qr_open_count: "Tables open for QR", open_all: "Open all tables", close_all: "Close all tables",
  open_all_hint: "Anyone with a table QR can order, even from home", close_all_hint: "Nobody can order by QR until the captain opens the table",
  table_opened: "Table opened for orders ✓", table_closed_ok: "Table closed ✓",
  table_closed_hint: "This table is not open for ordering yet – ask the waiter to open it. You can browse the menu meanwhile.",
  table_opened_customer: "Your table is open – you can order now ✓",
});
Object.assign(window.LX_ERRORS.ku, { table_closed: "ئەڤ مێزە بۆ داخوازکرنێ نەهاتیە ڤەکرن – داخوازێ ژ کاپتنی بکە", not_found: "نەهاتە دیتن" });
Object.assign(window.LX_ERRORS.ar, { table_closed: "هذه الطاولة غير مفعّلة للطلب – اطلب من الكابتن يفعّلها", not_found: "غير موجود" });
Object.assign(window.LX_ERRORS.en, { table_closed: "This table is not open for ordering – ask the waiter", not_found: "Not found" });
// ---- printer failure window
Object.assign(window.LX_STRINGS.ku, { print_failed_title: "چاپ سەرنەکەفت!", retry_all: "هەمیان دووبارە بکە", cancel_all: "هەمیان هەلوەشینە",
  pk_order: "داخوازی", pk_cancel: "هەلوەشاندن", pk_receipt: "پسوولە", pk_test: "تاقیکرن" });
Object.assign(window.LX_STRINGS.ar, { print_failed_title: "فشلت الطباعة!", retry_all: "إعادة الكل", cancel_all: "إلغاء الكل",
  pk_order: "طلب", pk_cancel: "إلغاء مادة", pk_receipt: "وصل", pk_test: "تجربة" });
Object.assign(window.LX_STRINGS.en, { print_failed_title: "Printing failed!", retry_all: "Retry all", cancel_all: "Cancel all",
  pk_order: "Order", pk_cancel: "Cancel ticket", pk_receipt: "Receipt", pk_test: "Test" });
Object.assign(window.LX_ERRORS.ku, { printer_paper_out: "کاغەز نەماییە – رۆلەکا نوو بدانە", printer_cover_open: "دەرێ چاپکەری یێ ڤەکرییە",
  printer_paper_jam: "کاغەز یێ گیرکری", printer_offline: "چاپکەر یێ ڤەمراندییە یان کێبل یێ ڤەقەتاندییە", printer_not_responding: "چاپکەر بەرسڤێ نادەت – ڤەکرنێ و کێبلێ بپشکنە",
  printer_unreachable: "پەیوەندی ب چاپکەری نەبوو – ڤەکرنێ و تۆڕێ بپشکنە", printer_error: "خەلەتیەک د چاپکەری دا", printer_no_ip: "IP یا چاپکەری نەهاتیە نڤیسین",
  printer_not_found: "ئەڤ چاپکەرە د ویندۆزێ دا نینە" });
Object.assign(window.LX_ERRORS.ar, { printer_paper_out: "خلص الورق – ركّب رول جديد", printer_cover_open: "غطاء الطابعة مفتوح",
  printer_paper_jam: "الورق عالق بالطابعة", printer_offline: "الطابعة مطفية أو الكيبل مفصول", printer_not_responding: "الطابعة لا ترد – تأكد أنها شغالة والكيبل موصول",
  printer_unreachable: "ما يوصل للطابعة – تأكد أنها شغالة وموصولة بالشبكة", printer_error: "خطأ بالطابعة", printer_no_ip: "IP الطابعة غير مكتوب",
  printer_not_found: "هذه الطابعة غير موجودة في ويندوز" });
Object.assign(window.LX_ERRORS.en, { printer_paper_out: "Out of paper – put in a new roll", printer_cover_open: "Printer cover is open",
  printer_paper_jam: "Paper jam", printer_offline: "Printer is off or unplugged", printer_not_responding: "Printer does not respond – check power and cable",
  printer_unreachable: "Cannot reach the printer – check power and network", printer_error: "Printer error", printer_no_ip: "Printer IP is not set",
  printer_not_found: "This printer is not installed in Windows" });
// ---- customer cancel, contact sheet, bookings, table booking, username login
Object.assign(window.LX_STRINGS.ku, {
  cancel_my_order: "داخوازیێ هەلوەشینە", cancel_my_order_hint: "دێ ڤێ داخوازیێ هەلوەشینی؟ هێشتا نەهاتیە وەرگرتن.", order_cancelled_ok: "داخوازی هاتە هەلوەشاندن ✓",
  st_cancelled: "هاتە هەلوەشاندن", customer_cancelled: "موشتەری داخوازیا خۆ هەلوەشاند", call_phone: "پەیوەندی بکە",
  res_ok_toast: "حجزا تە هاتە پەسەندکرن ✓", res_sorry_toast: "ببورە، حجزا تە نەهاتە پەسەندکرن",
  res_st_new: "چاڤەڕێیا بەرسڤێ", res_st_confirmed: "پەسەندکری ✓", res_st_declined: "نەهاتە پەسەندکرن", res_st_cancelled: "هاتە هەلوەشاندن", res_st_done: "ب دوماهی هات",
  res_send_msg: "نامێ ب واتسئاپ بهنێرە", res_msg_ok_hint: "نامەیا پەسەندکرنێ بۆ موشتەری بهنێرە", res_msg_sorry_hint: "نامەیا لێبوورینێ بۆ موشتەری بهنێرە",
  table_booked: "حجزکری", res_arrived: "گەهشتن", res_cancel_booking: "حجزێ هەلوەشینە", book_table: "مێزێ حجز بکە", book_note_ph: "تێبینی (نموونە: رۆژبوون)", optional: "نە پێدڤییە",
  username: "ناڤێ بکارهێنەری", password: "پەیڤا نهێنی", show: "نیشان بدە", login_btn: "چوونەژوور",
  login_user: "ناڤێ بکارهێنەری و پەیڤا نهێنی بنڤیسە", login_with_pin: "چوونەژوور ب PIN (کۆدێ کەڤن)", login_with_user: "چوونەژوور ب ناڤ و پەیڤا نهێنی",
});
Object.assign(window.LX_STRINGS.ar, {
  cancel_my_order: "إلغاء الطلب", cancel_my_order_hint: "تريد تلغي هذا الطلب؟ بعده ما انقبل.", order_cancelled_ok: "تم إلغاء الطلب ✓",
  st_cancelled: "ملغي", customer_cancelled: "الزبون ألغى طلبه", call_phone: "اتصال",
  res_ok_toast: "تم تأكيد حجزك ✓", res_sorry_toast: "نعتذر، ما نكدر نأكد حجزك",
  res_st_new: "بانتظار الرد", res_st_confirmed: "مؤكد ✓", res_st_declined: "مرفوض", res_st_cancelled: "ملغي", res_st_done: "منتهي",
  res_send_msg: "إرسال رسالة واتساب", res_msg_ok_hint: "أرسل رسالة التأكيد للزبون", res_msg_sorry_hint: "أرسل رسالة الاعتذار للزبون",
  table_booked: "محجوزة", res_arrived: "وصلوا", res_cancel_booking: "إلغاء الحجز", book_table: "حجز الطاولة", book_note_ph: "ملاحظة (مثلاً: عيد ميلاد)", optional: "اختياري",
  username: "اسم المستخدم", password: "كلمة السر", show: "إظهار", login_btn: "دخول",
  login_user: "اكتب اسم المستخدم وكلمة السر", login_with_pin: "الدخول برمز PIN (القديم)", login_with_user: "الدخول باسم المستخدم وكلمة السر",
});
Object.assign(window.LX_STRINGS.en, {
  cancel_my_order: "Cancel order", cancel_my_order_hint: "Cancel this order? It has not been accepted yet.", order_cancelled_ok: "Order cancelled ✓",
  st_cancelled: "Cancelled", customer_cancelled: "Customer cancelled the order", call_phone: "Call",
  res_ok_toast: "Your booking is confirmed ✓", res_sorry_toast: "Sorry, we could not confirm your booking",
  res_st_new: "Waiting for reply", res_st_confirmed: "Confirmed ✓", res_st_declined: "Declined", res_st_cancelled: "Cancelled", res_st_done: "Done",
  res_send_msg: "Send WhatsApp message", res_msg_ok_hint: "Send the confirmation to the customer", res_msg_sorry_hint: "Send the apology to the customer",
  table_booked: "Booked", res_arrived: "Arrived", res_cancel_booking: "Cancel booking", book_table: "Book table", book_note_ph: "Note (e.g. birthday)", optional: "optional",
  username: "Username", password: "Password", show: "Show", login_btn: "Log in",
  login_user: "Enter your username and password", login_with_pin: "Log in with PIN (old way)", login_with_user: "Log in with username & password",
});
Object.assign(window.LX_ERRORS.ku, { order_already_accepted: "ببورە، داخوازی بەرێ هاتیە وەرگرتن – نەشێی هەلوەشینی", order_not_found: "داخوازی نەهاتە دیتن",
  bad_login: "ناڤێ بکارهێنەری یان پەیڤا نهێنی نە دروستە", password_short: "پەیڤا نهێنی دڤێت 6 پیت یان پتر بیت", password_weak: "ئەڤ پەیڤا نهێنیە یا ب ساناهیە – یەکا دی بنڤیسە",
  username_format: "ناڤێ بکارهێنەری: 3–30 پیت/ژمارە، بێ ڤالاهی", username_taken: "ئەڤ ناڤە بەرێ هاتیە بکارئینان", pin_or_login: "دڤێت PIN یان ناڤێ بکارهێنەری هەبیت" });
Object.assign(window.LX_ERRORS.ar, { order_already_accepted: "عذراً، الطلب انقبل وما ينلغي – كلّم الكابتن", order_not_found: "الطلب غير موجود",
  bad_login: "اسم المستخدم أو كلمة السر غلط", password_short: "كلمة السر لازم 6 حروف أو أكثر", password_weak: "كلمة السر سهلة جداً – اختار غيرها",
  username_format: "اسم المستخدم: 3 إلى 30 حرف/رقم بدون فراغ", username_taken: "اسم المستخدم مستخدم لموظف ثاني", pin_or_login: "لازم يبقى PIN أو اسم مستخدم حتى يكدر يدخل" });
Object.assign(window.LX_ERRORS.en, { order_already_accepted: "Sorry, the order was already accepted – ask the waiter", order_not_found: "Order not found",
  bad_login: "Wrong username or password", password_short: "Password must be at least 6 characters", password_weak: "That password is too easy – choose another",
  username_format: "Username: 3–30 letters/numbers, no spaces", username_taken: "Username already used by someone else", pin_or_login: "Keep a PIN or a username so they can log in" });
Object.assign(window.LX_ERRORS.ku, { res_time_passed: "ئەڤ دەمە بەرێ دەرباز بوویە – دەمەکێ دی هەلبژێرە" });
Object.assign(window.LX_ERRORS.ar, { res_time_passed: "هذا الوقت فات – اختار وقت لاحق" });
Object.assign(window.LX_ERRORS.en, { res_time_passed: "That time has already passed – pick a later one" });
// ---- emergency brake for QR orders
Object.assign(window.LX_STRINGS.ku, { qr_stop_all: "راوەستاندنا هەمی داخوازێن QR", qr_restart_all: "داخوازێن QR دووبارە ڤەکە",
  qr_stop_hint: "چ کەس نەشێت ب QR داخوازێ بکەت هەتا تو دووبارە ڤەکەی. مینیو دێ هەر دیار بیت. ئاگەهداری دێ بۆ مدیری چیت.",
  qr_stopped_banner: "هەمی داخوازێن QR راوەستاندینە – زبون تنێ مینیوێ دبینن" });
Object.assign(window.LX_STRINGS.ar, { qr_stop_all: "إيقاف كل طلبات QR", qr_restart_all: "تشغيل طلبات QR",
  qr_stop_hint: "لا أحد يقدر يطلب بالـ QR حتى ترجع تشغّله. المنيو يبقى ينشاف. راح يوصل تنبيه للمدير.",
  qr_stopped_banner: "كل طلبات QR موقوفة – الزبائن يشوفون المنيو فقط" });
Object.assign(window.LX_STRINGS.en, { qr_stop_all: "Stop all QR orders", qr_restart_all: "Restart QR orders",
  qr_stop_hint: "Nobody can order by QR until you turn it back on. The menu stays visible. The manager gets an alert.",
  qr_stopped_banner: "All QR orders are stopped – customers only see the menu" });
Object.assign(window.LX_STRINGS.ku, { conn_lost: "پەیوەندی ب کۆمپیوتەرێ کاشێری نەما – دێ ب خۆ دووبارە گرێدەت… (کۆمپیوتەر ڤەکری یە؟ Tailscale ڤەکری یە؟)", conn_back: "پەیوەندی ڤەگەڕیا ✓" });
Object.assign(window.LX_STRINGS.ar, { conn_lost: "انقطع الاتصال بكمبيوتر الكاشير – يحاول يرجع وحده… (الكمبيوتر شغال؟ Tailscale مفعّل؟)", conn_back: "رجع الاتصال ✓" });
Object.assign(window.LX_STRINGS.en, { conn_lost: "Lost connection to the cashier PC – reconnecting by itself… (is the PC on? Tailscale on?)", conn_back: "Connection is back ✓" });
// ---- password only login
Object.assign(window.LX_STRINGS.ku, { pw_new_title: "پەیڤا نهێنی یا نوو", pw_first_hint: "جارا ئێکێ یە: پەیڤەکا نهێنی یا تایبەت ب خۆ هەلبژێرە (6 پیت یان پتر).",
  pw_change_hint: "پەیڤا نهێنی یا نوکە و یا نوو بنڤیسە.", pw_current: "پەیڤا نهێنی یا نوکە", pw_new: "پەیڤا نهێنی یا نوو", pw_repeat: "دووبارە بنڤیسە",
  pw_mismatch: "هەردوو پەیڤ وەک ئێک نینن", pw_saved: "پەیڤا نهێنی هاتە پاشەکەفتکرن ✓", change_password: "گوهۆڕینا پەیڤا نهێنی" });
Object.assign(window.LX_STRINGS.ar, { pw_new_title: "كلمة سر جديدة", pw_first_hint: "هذا أول دخول: اختار كلمة سر خاصة بيك (6 حروف أو أكثر، أي حروف أو أرقام أو رموز).",
  pw_change_hint: "اكتب كلمة السر الحالية والجديدة.", pw_current: "كلمة السر الحالية", pw_new: "كلمة السر الجديدة", pw_repeat: "أعد كتابتها",
  pw_mismatch: "الكلمتين مو نفس الشي", pw_saved: "انحفظت كلمة السر ✓", change_password: "تغيير كلمة السر" });
Object.assign(window.LX_STRINGS.en, { pw_new_title: "New password", pw_first_hint: "First login: choose your own password (6+ characters, anything).",
  pw_change_hint: "Type your current and your new password.", pw_current: "Current password", pw_new: "New password", pw_repeat: "Repeat it",
  pw_mismatch: "The two passwords are not the same", pw_saved: "Password saved ✓", change_password: "Change password" });
// ---- Cloudflare mailbox (cafe PC off)
Object.assign(window.LX_STRINGS.ku, { st_queued: "پاشەکەفتکری", system_offline: "سیستەمێ کافێ نوکە ڤەمراندییە",
  box_hint: "سیستەمێ کافێ نوکە ڤەمراندییە – داخوازا تە دێ هێتە پاشەکەفتکرن و دێ گەهیتە کاشێری هەر کو ڤەبیت.",
  box_sent: "داخوازا تە هاتە پاشەکەفتکرن ✓", box_sent_sub: "هەر کو سیستەم ڤەبیت دێ گەهیتە کاشێری، و ل ڤێرێ دێ بینی." });
Object.assign(window.LX_STRINGS.ar, { st_queued: "محفوظ", system_offline: "نظام الكافي مطفي حالياً",
  box_hint: "نظام الكافي مطفي حالياً – طلبك ينحفظ ويوصل للكاشير أول ما يشتغل.",
  box_sent: "انحفظ طلبك ✓", box_sent_sub: "راح يوصل للكاشير أول ما يشتغل النظام، وتشوف حالته هنا." });
Object.assign(window.LX_STRINGS.en, { st_queued: "Saved", system_offline: "The cafe system is off right now",
  box_hint: "The cafe system is off right now – your order is saved and reaches the cashier as soon as it is back.",
  box_sent: "Your order is saved ✓", box_sent_sub: "It reaches the cashier as soon as the system is back; you will see it here." });
Object.assign(window.LX_ERRORS.ku, { report_pw_short: "پەیڤا نهێنی یا راپۆرتان دڤێت 8 پیت یان پتر بیت", cf_token_missing: "تۆکنا Cloudflare بنڤیسە",
  cf_token_rights: "تۆکن دەستهەلاتێن پێدڤی نینن", cf_no_internet: "ئینتەرنێت نینە", cf_error: "خەلەتیەک ل Cloudflare" });
Object.assign(window.LX_ERRORS.ar, { report_pw_short: "كلمة سر التقارير لازم 8 حروف أو أكثر", cf_token_missing: "الصق توكن Cloudflare",
  cf_token_rights: "التوكن ما عنده الصلاحيات المطلوبة (Workers Scripts + D1)", cf_no_internet: "ما كو إنترنت", cf_error: "خطأ من Cloudflare" });
Object.assign(window.LX_ERRORS.en, { report_pw_short: "Reports password: 8 characters or more", cf_token_missing: "Paste the Cloudflare token",
  cf_token_rights: "The token lacks rights (Workers Scripts + D1)", cf_no_internet: "No internet", cf_error: "Cloudflare error" });
// ---- QR table while the cafe PC is off
Object.assign(window.LX_STRINGS.ku, { off_title: "ببورە، سیستەمێ داخوازان نوکە ڤەمراندییە",
  off_sub: "نوکە نەشێی ب QR داخوازێ بکەی. دشێی مینیوێ ببینی، یان کاپتنی گازی بکە. هەر کو سیستەم ڤەبیت، ئەڤ پەڕە دێ ب خۆ چیتە سەر مێزا تە.",
  off_wait: "چاڤەڕێی سیستەمی دکەین…" });
Object.assign(window.LX_STRINGS.ar, { off_title: "نعتذر منك، نظام الطلبات مطفي الآن",
  off_sub: "حالياً ما تكدر تطلب بالـQR. تكدر تتصفح المنيو أو تنادي الكابتن، وأول ما يشتغل النظام هاي الصفحة تروح وحدها لطاولتك.",
  off_wait: "ننتظر رجوع النظام…" });
Object.assign(window.LX_STRINGS.en, { off_title: "Sorry, ordering is offline right now",
  off_sub: "You can't order by QR at the moment. Feel free to browse the menu or ask the captain — this page returns to your table by itself as soon as the system is back.",
  off_wait: "Waiting for the system…" });
// ---- offers + sections closed today for QR
Object.assign(window.LX_STRINGS.ku, { sec_closed: "ئەڤ بەشە ئەڤرۆ داخستییە بۆ داخوازا QR – ببورە", sec_closed_hint: "ئەڤرۆ داخستییە",
  qr_closed_today: "ئەڤرۆ داخستی (QR)", close_kitchen: "داخستنا مەتبەخێ ئەڤرۆ", open_all_secs: "ڤەکرنا هەمی بەشان" });
Object.assign(window.LX_STRINGS.ar, { sec_closed: "هذا القسم مسكّر اليوم للطلب بالـQR – نعتذر", sec_closed_hint: "مسكّر اليوم",
  qr_closed_today: "مسكّر اليوم (QR)", close_kitchen: "سكّر المطبخ اليوم", open_all_secs: "افتح كل الأقسام" });
Object.assign(window.LX_STRINGS.en, { sec_closed: "This section is closed today for QR orders – sorry", sec_closed_hint: "Closed today",
  qr_closed_today: "Closed today (QR)", close_kitchen: "Close the kitchen today", open_all_secs: "Open all sections" });
Object.assign(window.LX_ERRORS.ku, { section_closed: "بەشەک ژ داخوازا تە ئەڤرۆ داخستییە" });
Object.assign(window.LX_ERRORS.ar, { section_closed: "قسم من طلبك مسكّر اليوم" });
Object.assign(window.LX_ERRORS.en, { section_closed: "A section in your order is closed today" });
Object.assign(window.LX_STRINGS.ku, { close_sec_hint: "داخستنا بەشەکێ ئەڤرۆ: کڕیارێ QR دبینیت «ئەڤرۆ داخستییە» و نەشێت داخواز بکەت. مینیوێ گشتی ناگوهۆڕیت، و سبەهی هەمی ب خۆ ڤەدبن." });
Object.assign(window.LX_STRINGS.ar, { close_sec_hint: "إقفال قسم اليوم: الزبون اللي يمسح QR يشوف «مسكّر اليوم» وما يكدر يطلب منه. المينيو العام ما يتغير، وكل شي ينفتح وحده باچر." });
Object.assign(window.LX_STRINGS.en, { close_sec_hint: "Close a section today: QR customers see “closed today” and cannot order from it. The public menu does not change; everything opens again tomorrow." });
