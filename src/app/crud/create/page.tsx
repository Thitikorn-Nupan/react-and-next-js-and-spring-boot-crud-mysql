"use client";
import {FormComponent} from "@/components/intermediary/FormComponent";
import {useCallback, useState} from "react";
import {CustomStudent} from "@/model/custom-student";
import {useRouter} from "next/navigation";
import axios from "axios";

export default function CreateComponent(): JSX.Element {
    const [defaultBaseUrl] = useState<string>(process.env.NEXT_PUBLIC_BASE_URL!);
    const router = useRouter();
    const [student] = useState<CustomStudent>({
        birthdayYear: 1901,
        email: "",
        fullAddress: "",
        fullname: "",
        imageProfile: null,
        sid: 1,
        status: "",
        zipcode: ""
    });

    const handleSubmit = useCallback(async (studentForm: CustomStudent): Promise<void> => {
        const formData: FormData = new FormData();
        student.birthdayYear = studentForm.birthdayYear
        student.sid = studentForm.sid
        student.status = studentForm.status
        student.zipcode = studentForm.zipcode
        student.email = studentForm.email
        student.fullAddress = studentForm.fullAddress
        student.fullname = studentForm.fullname
        // set student as json type is importance because it's application/octet-stream type
        formData.append('student', new Blob([JSON.stringify(student)], {type: 'application/json'}))
        formData.append('file', studentForm.imageProfile!)
        await axios.post(defaultBaseUrl + '/insertOne', formData).then(async (response: any) => {
            const responseData = response.data;
            if (responseData.status == 201) {
                router.push('/crud')
            } else {
                throw new Error("Something went wrong on http response");
            }
        }).catch(error => {
            throw error
        });
    }, []);

    return <FormComponent disabledPkFiled={false} titleForm={'Form Create'} studentInit={student}
                          onSubmit={handleSubmit}/>
}