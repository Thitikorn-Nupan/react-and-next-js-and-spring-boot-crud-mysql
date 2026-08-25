"use client";
import { useSearchParams } from 'next/navigation'
import {useCallback, useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {CustomStudent} from "@/model/custom-student";
import {FormComponent} from "@/components/intermediary/FormComponent";
import axios from "axios";

export default function UpdateComponent() : JSX.Element | null {
    const [defaultBaseUrl] = useState<string>(process.env.NEXT_PUBLIC_BASE_URL!);
    const [student,setStudent]=useState<CustomStudent | null>( null);
    const searchParams = useSearchParams()
    const router = useRouter();

    useEffect(() => {
        (async () => await loadStudents(Number(searchParams.get('id'))))();
    },[])

    async function loadStudents(id:number) : Promise<void> {
        await axios.get(defaultBaseUrl + '/selectOne/'+id).then(async (response: any) => {
                const responseData = response.data;
                if (responseData.status == 200) {
                    const student = responseData.data as CustomStudent;
                    setStudent(student);
                } else {
                    throw new Error("Something went wrong on response");
                }
            })
            .catch(error => {
                throw error
            });
    }

    const handleSubmit = useCallback( async (studentForm: CustomStudent) : Promise<void> => {
        const formData : FormData = new FormData();
        if (student) {
            student.birthdayYear = studentForm.birthdayYear
            student.status = studentForm.status
            student.zipcode = studentForm.zipcode
            student.email = studentForm.email
            student.fullAddress = studentForm.fullAddress
            student.fullname = studentForm.fullname
        }
        // set student as json type is importance because it's application/octet-stream type
        formData.append('student', new Blob([JSON.stringify(student)], {type: 'application/json'}))
        formData.append('file', studentForm.imageProfile!)
        await axios.put(defaultBaseUrl + '/updateOne', formData).then(async (response: any) => {
            const responseData = response.data;
            if (responseData.status == 202) {
                router.push('/crud')
            } else {
                throw new Error("Something went wrong on http response");
            }
        }).catch(error => {
            throw error
        });
    }, [student]);

    return (student != null ? <FormComponent disabledPkFiled={true} titleForm={'Form Update'} studentInit={student} onSubmit={handleSubmit}/> : null)
}