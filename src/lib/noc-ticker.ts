// Owner-approved company copy; keep the complete text editable in shared presentation settings.
// Each line is one ticker point: the wallboard renders points as separate parts with a wide gap between them.
export const approvedNocTickerText = [
  "شركة أكتس (ACTES) — الوكيل الرسمي والشريك الاستراتيجي المعتمد لنخبة من كبرى العلامات العالمية في الطاقة المتجددة وتخزين الطاقة",
  "وكالاتنا المعتمدة — نخبة من العلامات العالمية لحلول الطاقة المتكاملة: LiPower، Suntech، Pylontech، HiTHIUM، Sunways، Top Cable، Sinexcel",
  "الألواح الشمسية Suntech — خلايا N-Type TOPCon ثنائية الوجه بقدرات من 580W إلى 745W وكفاءة تحويل 24% وضمان أداء خطي حتى 30 عاماً",
  "محولات الطاقة الذكية والهجينة — وكالات معتمدة لـ LiPower و Sungrow و Sinexcel، مع توريد ودعم محولات Huawei الذكية وحلول Solis و Deye لمختلف المنظومات",
  "أنظمة تخزين الطاقة المتقدمة — وكالات معتمدة لـ Pylontech و HiTHIUM، بطاريات ليثيوم بعمر تشغيلي يصل إلى 11,000 دورة",
  "المراقبة والتحكم الذكي — مسجلات بيانات WiFi / GPRS / LAN مع لوحات تحكم ذكية وتنبيهات فورية على هاتفك",
  "ضمان أصلي ومباشر من المصنع 100% بدون وسيط، ومنظومة متوافقة بالكامل تعمل بلا مشاكل من أول يوم",
  "توفير حقيقي وأسرع استرداد للاستثمار، مع عروض أسعار وحسابات دقيقة وفورية",
  "دعم فني سريع وحلول جذرية، وصمود في أقسى حرارة الصيف، ومرونة توسعة متى زادت احتياجاتك",
].join("\n");

export function nocTickerPoints(text: string): string[] {
  return text.split(/\n+/).map((point) => point.trim()).filter(Boolean);
}
