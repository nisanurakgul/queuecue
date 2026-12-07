# QueueCue — “Deneyime Katkısı Ne?”

## 1. Sürtünme ve Problem

YouTube Watch Later listesinde izlemek için ayrılan zamanda kullanıcı küçük resimleri tekrar tekrar karşılaştırıp karar veremeyebilir. Seçim yapmak izlemekten fazla sürtünmeye dönüşür ve oturum başka bir kaydırma turuyla bitebilir.

## 2. Aday Havuzu ve Refleks

Karar katmanı altı sabit, örnek video arasından seçim yapar. Kullanıcı “öğren”, “rahatla”, “kısa”, “ilham al” modlarından birini seçebilir; listedeki bir videoya ilgi tıklaması yapabilir ya da “başka seç” diyebilir. Mod etiket ve ruh hali puanlarını; ilgi tıklaması seçeneğin puanını etkiler; yeniden seçim mevcut seçeneği havuzdan geçici olarak çıkarır. Aday havuzu tükenirse seçim yapılmaz.

## 3. Deneyime Katkı (V1 → V2)

V1 yalnızca kaydedilmiş videoları listeler ve tüm karşılaştırma yükünü kullanıcıya bırakır. V2 aynı listeden tek bir açıklanabilir sonraki adım önerir, seçim nedenini gösterir ve tek tıkla başka adaya geçiş sunar. Bu, karar adımlarını ve seçim için gereken zamanı azaltmayı hedefler; kullanıcı araştırması yapılmadığı için ölçülmüş etki iddiası yoktur. V10 için olası yön, izinli YouTube entegrasyonu ve gerçek kuyruk sinyalleriyle kişiselleştirme olur.

## 4. Yapay Zekâ & Kaynak Beyanı

OpenAI Codex geliştirme sırasında araştırma çerçevesi, kod taslağı ve dokümantasyon için kullanıldı. Canlı model/API çağrısı yoktur. Mühendislik tercihi olarak serbest içerik üreten model yerine sabit aday havuzu üzerinde deterministik bir puanlayıcı kullanıldı; sinyal ağırlıkları, eşitlik bozma, havuzdan çıkarma davranışı ve test kapsamı proje için belirlendi.
