import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../config/firebase";

/**
 * Firebase login
 * @param {Object} params
 * @param {string} params.email
 * @param {string} params.password
 */
const login = async ({ email, password }) => {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const token = await credential.user.getIdToken();

  return {
    data: {
      token,
      name: credential.user.displayName,
      email: credential.user.email,
      uid: credential.user.uid,
    },
  };
};

/**
 * Firebase signup
 * @param {Object} params
 * @param {string} params.name
 * @param {string} params.email
 * @param {string} params.password
 * @param {string} params.confirmPassword
 */
async function signUp({ name, email, password }) {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  if (name) {
    await updateProfile(credential.user, { displayName: name });
  }

  const token = await credential.user.getIdToken();

  return {
    data: {
      token,
      name: credential.user.displayName ?? name,
      email: credential.user.email,
      uid: credential.user.uid,
    },
  };
}

export { login, signUp };


