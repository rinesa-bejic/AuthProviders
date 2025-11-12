import React, { useState } from "react";
import { View, Button, Text } from "react-native";
import { auth, githubProvider } from "../firebaseConfig";
import { signInWithPopup, signOut } from "firebase/auth";

export default function HomePage() {
  const [user, setUser] = useState(null);

  // GitHub login
  const githubLogin = async () => {
    try {
      const result = await signInWithPopup(auth, githubProvider);
      setUser(result.user);
    } catch (err) {
      alert(err.message);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
      }}
    >
      {user ? (
        <>
          <Text style={{ marginBottom: 10 }}>Welcome, {user.email}</Text>
          <Button title="Logout" onPress={logout} />
        </>
      ) : (
        <Button title="Login with GitHub" onPress={githubLogin} />
      )}
    </View>
  );
}


