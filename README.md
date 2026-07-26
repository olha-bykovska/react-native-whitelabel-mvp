# React Native Whitelabel MVP application
A minimal React Native white-label platform demonstrating flavors, schemes, OTA updates, Fastlane and in-app updates.

### Run
```sh
npm install
npx expo start
```
#### Android

to run the main application, not whitelabel, run from root
```
npm run android
```
to release the main application, not whitelabel, run from root
```
npm run release-android
```
to run the whitelabel application for business "business1", run from root
```
npm run android -- --business=business1
```
to release the whitelabel application for business "business1", run from root
```
npm run release-android -- --business=business1
```
to release any application with fastlane, run from root/android  
Business configuration must be defined in root/businesses/<business_name>, 
track can be internal, alpha, beta, <track_name> or production,   
release_status can be draft, inProgress, halted or completed.  
For development recommended to use track:internal and release_status:completed, for production use track:production and release_status:draft.
```
bundle exec fastlane android release \
  business:business1 \
  track:internal \
  release_status:completed
```
to release all applications with fastlane, run from root/android
```
bundle exec fastlane android release_all \
  continue_on_error:true \
  track:internal \
  release_status:completed
```
#### iOS
```
pod install
npm run ios
```
