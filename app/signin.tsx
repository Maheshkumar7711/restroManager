import { Stack } from "expo-router";
import { SignInScreenView } from "@features/auth";

export default function SignInRoute() {
  return (
    <>
      <Stack.Screen
        options={{
          gestureEnabled: false,
        }}
      />
      <SignInScreenView />
    </>
  );
}
