# Acro

Acro is a Java-based Android music player project. It is designed to make browsing and playing local audio files simple, fast, and convenient.

## Features

- Browse music stored on the device
- View songs by artist, album, or playlist
- Play, pause, skip, and seek through tracks
- Queue and playlist support
- Background playback with media controls
- Offline playback with no account required

## Requirements

- Android Studio
- Android SDK
- A supported Android device or emulator
- Java 8 or a compatible JDK

## Getting Started

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd musicolet
   ```

2. Open the project in Android Studio.

3. Let Gradle sync and install any requested SDK components.

4. Build and run the app on an Android device or emulator.

## Usage

Open the app and grant storage/media access when prompted. Musicolet will scan supported audio files on the device and organize them in its library views.

## Project Structure

```text
app/                  Android application module
  src/main/           Application source code and resources
  build.gradle        App-specific Gradle configuration
build.gradle          Project Gradle configuration
gradle/               Gradle wrapper files
```

## Building

Run the app from Android Studio, or build a debug APK from the project root:

```bash
./gradlew assembleDebug
```

The generated APK will be in the app module's `build/outputs/apk/debug/` directory.

## Contributing

Contributions are welcome. Please keep changes focused, follow the existing code style, and test Android behavior before submitting a pull request.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Open a pull request.

## License

License information has not yet been added. Add a license file and update this section if the project should be distributed under a specific license.
