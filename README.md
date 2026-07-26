# React Native Whitelabel MVP application
A minimal React Native white-label platform demonstrating flavors, schemes, OTA updates, Fastlane and in-app updates.

### Run
```sh
npm install
npx expo start
```
#### Android
```
# to run the main application, not whitelabel
npm run android
# to release the main application, not whitelabel
npm run release-android
# to release any application with fastlane
bundle exec fastlane android release \
  business:business1 \
  track:internal \
  release_status:draft
# to release all applications with fastlane
bundle exec fastlane android release_all \
  continue_on_error:true \
  track:internal \
  release_status:draft
# to run the whitelabel application for business "business1"
npm run android -- --business=business1
# to release the whitelabel application for business "business1"
npm run release-android -- --business=business1
```
#### iOS
```
pod install
npm run ios
```
