import { useAuthActions } from "@convex-dev/auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {useForm} from "react-hook-form";
import {z} from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const signInSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters long"),
});

const signUpSchema = z.object({
    firstName: z.string().min(1, "First name must be at least 1 character long"),
    lastName: z.string().min(1, "Last name must be at least 1 character long"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters long"),
});

type SignInData = z.infer<typeof signInSchema>;
type SignUpData = z.infer<typeof signUpSchema>;
export const useAuth = () => {
    const {signIn, signOut} = useAuthActions();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const signInForm = useForm<SignInData>({
        resolver: zodResolver(signInSchema),
        defaultValues:{
            email: '',
            password: '',
        }
    })

    const signUpForm = useForm<SignUpData>({
        resolver: zodResolver(signUpSchema),
        defaultValues:{
            firstName: '',
            lastName: '',
            email: '',
            password: '',
        }
    })

    const handleSignIn = async (data: SignInData) => {
        setLoading(true);

        setLoading(false);
    }

    const handleSignUp = async (data: SignUpData) => {
        setLoading(true);
try {
    
} catch (error) {
    
}
        setLoading(false);
    }

    const handleSignOut = async () => {
        setLoading(true);
    await signOut();
        setLoading(false);
    }

    return {
        signInForm,
        signUpForm,
        handleSignIn,
        handleSignUp,
        handleSignOut,
        isLoading: loading,
    }
}