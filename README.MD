# Expo + PartyKit Demo

This is a **minimal repository for testing in development only**, showcasing the integration of **Expo** with **PartyKit**.

## Overview

This project demonstrates how to use PartyKit with an Expo application. It includes all the necessary polyfills to make it work on React Native.

## Setup

Install dependencies:
```bash
bun install
```

## Running the Project

**Important:** You need to run **both** the PartyKit dev server and the Expo app simultaneously.

### Start PartyKit Dev Server

```bash
bun partykit
```

This starts the PartyKit development server on port `1999`.

### Start Expo

This project requires a development build as it uses `react-native-quick-crypto` which is not supported by Expo Go.
Choose one of the following commands depending on your target platform:

**To build for iOS:**
```bash
bun ios
```

**To build for Android:**
```bash
bun android
```

**To start the dev server:**
```bash
bun start
```

## Project Structure

```
├── party/             # PartyKit server code
│   └── index.ts       # PartyKit server entry point
├── src/
│   ├── app/           # Expo Router app directory
│   ├── party/         # PartyKit client integration
│   ├── screens/       # App screens
│   └── polyfills/     # Platform-specific polyfills
└── partykit.json      # PartyKit configuration
```
