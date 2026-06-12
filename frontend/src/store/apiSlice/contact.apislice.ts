import { baseApiSlice } from "./base.apislice"

interface ContactPayload {
    name: string
    email: string
    subject: string
    message: string
}

export const contactApiSlice = baseApiSlice.injectEndpoints({
    endpoints: (builder) => ({
        sendContact: builder.mutation<{ message: string }, ContactPayload>({
            query: (body) => ({ url: "/contact", method: "POST", body }),
        }),
    }),
})

export const { useSendContactMutation } = contactApiSlice