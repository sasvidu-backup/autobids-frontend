"use client"

import React from "react";
import { Button } from "@/components/ui/button";
import { auth, googleProvider } from "@/config/firebase";
import { signInWithPopup } from "firebase/auth";

const SignInGoogleBtn = () => {
    console.log(auth?.currentUser?.email);

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Button variant="outline" size="sm" onClick={signInWithGoogle}>
      Sign In with Google
    </Button>
  );
};

export default SignInGoogleBtn;
