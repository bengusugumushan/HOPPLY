# Hoppily

1–6 yaş çocuklar için sesli, reklamsız İngilizce oyun alanı. Ebeveynler e-posta ve şifreyle kayıt olur, çocuk profillerini ekler; doğum tarihine göre doğru yaş ekranı açılır.

Derleme adımı yoktur: düz HTML, CSS ve JavaScript. Her statik sunucuda çalışır.

## Klasörler

| Yol | Ne işe yarar |
| --- | --- |
| `index.html` | Sayfa ve tasarım |
| `app.js` | Uygulamanın tamamı (giriş, profiller, oyunlar) |
| `config.js` | Supabase adresi ve anahtarı |
| `supabase/schema.sql` | Veritabanı tablosu ve güvenlik kuralları |
| `audio/` | Hazır İngilizce ses dosyaları ve `manifest.json` |
| `music/` | Sizin şarkılarınız ve `manifest.json` |
| `scripts/gen-audio.mjs` | İngiliz aksanlı sesleri üreten araç |
| `manifest.webmanifest`, `sw.js`, `icons/` | Telefona uygulama gibi yükleme (PWA) |

## Kurulum

### 1. Supabase (üyelik ve veritabanı)
1. supabase.com adresinde ücretsiz hesap açın, **New project** deyin (bölge olarak Frankfurt yakın olur).
2. **SQL Editor > New query**: `supabase/schema.sql` içeriğini yapıştırıp **Run** deyin.
3. **Authentication > Sign In / Providers > Email** açık olsun. "Confirm email" açık kalırsa kayıt olan kişiye doğrulama e-postası gider (önerilir).
4. **Authentication > URL Configuration**: *Site URL* olarak sitenin adresini (ör. `https://hoppily.vercel.app`) yazın, aynı adresi *Redirect URLs* listesine de ekleyin.
5. **Project Settings > API**: *Project URL* ve *anon public* anahtarını `config.js` dosyasına yazın. `service_role` anahtarını asla bu dosyaya koymayın.

### 2. Yayın (Vercel)
1. Kodu GitHub'daki depoya koyun.
2. vercel.com'da GitHub ile giriş yapın, **Add New > Project** ile depoyu seçin. Framework: *Other*, build komutu boş. **Deploy**.
3. Çıkan adresi Supabase'deki *Site URL* alanına yazın.

### 3. İngiliz aksanlı ses
Uygulama önce `audio/` klasöründeki MP3'leri çalar; bulamazsa cihazın kendi sesine düşer.
- Azure: portal.azure.com > *Speech service* oluşturun, *Keys and Endpoint* sayfasından anahtar ve bölgeyi alın.
- Deneme: `AZURE_SPEECH_KEY=... AZURE_REGION=westeurope node scripts/gen-audio.mjs --sample` (4 farklı İngiliz sesi `audio-samples/` klasörüne yazılır).
- Hepsi: `AZURE_SPEECH_KEY=... AZURE_REGION=westeurope VOICE=en-GB-SoniaNeural node scripts/gen-audio.mjs`
- ElevenLabs kullanmak isterseniz `ELEVENLABS_API_KEY` ve `VOICE=<voice_id>` verin.
- Uygulamada yeni cümle eklenince `scripts/phrases.json` yenilenir ve komut yalnızca eksik sesleri üretir.

### 4. Müzik
MP3 dosyalarını `music/` klasörüne koyun ve `music/manifest.json` dosyasına ekleyin:
```json
[
  { "file": "colors-dance.mp3", "title": "Colors Dance", "ages": ["yas-1-2", "yas-3-4"] },
  { "file": "hello-song.mp3", "title": "Hello Song" }
]
```
`ages` yazılmazsa şarkı her yaşta görünür. Şarkı olan yaş grubunda "Şarkılar ve dans" oyunu kendiliğinden belirir.

## Telefon uygulaması
- Hemen: siteyi telefonda açıp **Ana ekrana ekle** deyin. Tam ekran, simgeli bir uygulama gibi açılır.
- Mağazalar için: aynı kod Capacitor ile App Store ve Google Play paketine dönüştürülebilir (Apple geliştirici hesabı yıllık ücretlidir, Google Play tek seferlik).

## Güvenlik notları
- Şifreler Supabase tarafından şifrelenerek saklanır; bu kod şifreyi hiçbir yere yazmaz.
- `kids` tablosunda satır düzeyi güvenlik açıktır: her ebeveyn yalnızca kendi çocuklarını görür.
- Çocuktan veri toplanmaz; profilde yalnızca ad, doğum ayı/yılı, seviye, yıldız ve keşfedilen renkler durur.
