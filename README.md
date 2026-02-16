<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1OEG42lacJZj6U9i7bybQjswR8AUtaKuk

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## APK alma (Android)

Bu proje web tabanlıdır. APK üretmek için Capacitor ile Android kabuğu eklenmiştir.

### Gereksinimler
- Node.js
- Android Studio
- JDK 17+
- Android SDK (Android Studio içinden)

### İlk kurulum
1. Bağımlılıkları kur:
   ```bash
   npm install
   ```
2. Android projesini oluştur:
   ```bash
   npm run android:init
   ```

### APK build
Aşağıdaki komut web uygulamasını build eder, Android ile senkronlar ve debug APK üretir:

```bash
npm run android:apk
```

Çıktı dosyası:
`android/app/build/outputs/apk/debug/app-debug.apk`

### Android Studio ile açmak için
```bash
npm run android:open
```
