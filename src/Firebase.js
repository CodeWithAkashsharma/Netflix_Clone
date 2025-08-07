import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyB220tVgHHXI27kU6-nMXnieFhUBIg1Y0Q",
  authDomain: "netflix-clone-efe3c.firebaseapp.com",
  projectId: "netflix-clone-efe3c",
  storageBucket: "netflix-clone-efe3c.firebasestorage.app",
  messagingSenderId: "223762038885",
  appId: "1:223762038885:web:56adad3b0226766b60868c",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signUp = async (name, email, password) => {
  try {
    const response = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = response.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split("-").join(" "));
  }
};

const login = async (email, password) => {
  try {
   await signInWithEmailAndPassword(auth, email, password);

  } catch (error) {
    console.log(error);
      toast.error(error.code.split('/')[1].split("-").join(" "));

  }
};

const logout =()=>{
    signOut(auth);
}

export {auth, db, login, signUp, logout};
