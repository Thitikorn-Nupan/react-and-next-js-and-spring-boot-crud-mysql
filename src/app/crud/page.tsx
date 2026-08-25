"use client"
import React, {useEffect, useState} from "react";
import {Student} from "@/model/student";
import {useRouter} from "next/navigation";
import axios from "axios";
import Image from "next/image";

/**
    Example you can render this page.tsx by *** localhost:3000/home/
*/
export default function CrudComponent(): JSX.Element {
    const [defaultBaseUrl] = useState<string>(process.env.NEXT_PUBLIC_BASE_URL!);
    const [students, setStudents] = useState<Student[]>();
    const [studentHeader, setStudentHeader] = useState<string[]>()
    const [mode, setMode] = useState<{ mode:  'delete' }>();
    const router = useRouter();

    useEffect(() => {
        loadStudents().then(() => console.log('loaded students'))
    }, [mode])

    async function loadStudents() : Promise<void> {
        await axios.get(defaultBaseUrl + '/selectAll').then(async (response: any) => {
                const responseData = response.data;
                if (responseData.status == 200) {
                    const students = responseData.data;
                    students.forEach((student : any) => {
                        student.imageProfile = student.imageProfile.replace('B:\\practice-nodejs-php-typescript-angular\\applications\\Project-React\\lab-react-and-next-js-for-spring-boot-crud\\public\\images\\', '/images/');
                        // if (student.imageProfile.includes('lab-react-and-next-js-for-spring-boot-crud')) {
                        //     student.imageProfile = student.imageProfile.replace('B:\\practice-nodejs-php-typescript-angular\\applications\\Project-React\\lab-react-and-next-js-for-spring-boot-crud\\public\\images\\', '/images/');
                        // }
                    })
                    setStudents(students);
                    setStudentHeader(Object.keys(responseData.data[0]))
                } else {
                    throw new Error("Something went wrong on http response");
                }
            })
            .catch(error => {
                throw error
            });
    }

    async function onDeleteStudent(sid: number, event: React.MouseEvent<HTMLButtonElement, MouseEvent>) : Promise<void> {
        if (event) {
            await axios.delete(defaultBaseUrl + '/deleteOne/'+sid).then(async (response: any) => {
                const responseData = response.data;
                if (responseData.status == 202) {
                    setMode({mode : 'delete'})
                }  else {
                    throw new Error("Something went wrong on http response");
                }
            }).catch(error => {
                throw error
            });
        }
    }

    function StudentHeaderComponent() : JSX.Element {
        return (
            <tr>
                {
                    studentHeader && studentHeader.length > 0 && studentHeader.map((header: string, index: number) => (
                        <th key={index}
                            scope="col"
                            style={{ width: '7.1%' }}
                            className="px-6 py-3">
                            {header.toUpperCase()}
                        </th>
                    ))
                }
                <th scope="col" className="px-6 py-3"  style={{ width: '11.1%' }}>{'option'.toUpperCase()}</th>
            </tr>
        )
    }

    function StudentRowComponent({student, index}: { student: any | Student, index: number }) : JSX.Element {
        return (
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200" key={index}>
                {
                    studentHeader && studentHeader.length > 0 && studentHeader.map((header: string) => (
                        (header != 'imageProfile') ?
                            (<td className="px-6 py-4" key={student[header]}>{student[header]}</td>) :
                            (<td className="px-6 py-4" key={student[header]}>
                                {
                                    student[header] != null ? <Image src={student[header]} width={40} height={40} alt={"..."}/> : '' // Path relative to the /public folder
                                }
                            </td>)
                    ))
                }
                <td>
                    <div className="btn-group" role="group" aria-label="Basic mixed styles example">
                        {/*
                            The first argument to bind (null here) sets 'this'.
                            The following arguments are custom params.
                            The event is automatically passed last.
                        */}
                        <button type="button"
                                className={`${student.sid <= 8 && 'cursor-no-drop'} px-4 py-2 text-sm font-medium text-blue-700 bg-white border border-gray-200 rounded-s-lg hover:bg-gray-100 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:text-white dark:hover:bg-gray-700 dark:focus:ring-blue-500 dark:focus:text-white`}
                                disabled={student.sid <= 8}
                                onClick={() => router.push('/crud/update?id='+student.sid)}>
                            update
                        </button>
                        <button type="button"
                                className={`${student.sid <= 8 && 'cursor-no-drop'} px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-e-lg hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:text-white dark:hover:bg-gray-700 dark:focus:ring-blue-500 dark:focus:text-white`}
                                disabled={student.sid <= 8}
                                onClick={onDeleteStudent.bind(null, student.sid!)}>
                            delete
                        </button>
                    </div>
                </td>
            </tr>
        )
    }

    return (
        <main className=" min-h-screen flex-col items-center justify-between p-4">
            <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <StudentHeaderComponent/>
                    </thead>
                    <tbody>
                    {
                        (students && students.length > 0) && students.map((student: Student, index: number) => (<StudentRowComponent student={student} index={index} key={index}/>))
                    }
                    </tbody>
                </table>
            </div>
            <button type="button"
                    className="mt-2 px-4 py-2 text-sm font-medium text-blue-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:text-white dark:hover:bg-gray-700 dark:focus:ring-blue-500 dark:focus:text-white"
                    onClick={() => router.push('/crud/create')}
                    data-bs-toggle="modal">
                create
            </button>
        </main>
    )
}