import {Form, Formik, Field} from "formik";
import {CustomStudent} from "@/model/custom-student";

export function FormComponent({disabledPkFiled,titleForm,studentInit, onSubmit}: { disabledPkFiled : boolean,titleForm: string,studentInit: CustomStudent, onSubmit: any }) : JSX.Element {
    const statuses: string[] = [
        "active",
        "inactive",
    ]
    return (
        <div className={"mx-auto mt-4 block max-w-lg p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"}>
            <h3 className="text-3xl font-bold dark:text-white">{titleForm}</h3>
            <Formik
                initialValues={studentInit}
                onSubmit={onSubmit}>
                {({ setFieldValue }) => (
                    <Form>
                        <label className={"block mb-2 text-sm font-medium text-gray-900 dark:text-white"} htmlFor="sid">SID</label>
                        <Field
                            className={"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"}
                            id="sid"
                            name="sid"
                            type="number"
                            step="1"
                            disabled={disabledPkFiled}
                            placeholder="sid..."/>


                        <label className={"block mb-2 text-sm font-medium text-gray-900 dark:text-white"} htmlFor="fullname">FULLNAME</label>
                        <Field
                            className={"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"}
                            id="fullname"
                            name="fullname"
                            placeholder="fullname..."/>


                        <label className={"block mb-2 text-sm font-medium text-gray-900 dark:text-white"} htmlFor="birthdayYear">BIRTHDAY YEAR</label>
                        <Field
                            className={"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"}
                            id="birthdayYear"
                            name="birthdayYear"
                            type="number"
                            step="1"
                            min="1900"
                            max="2026"
                            placeholder="1900"/>


                        <label className={"block mb-2 text-sm font-medium text-gray-900 dark:text-white"} htmlFor="fullAddress">FULL ADDRESS</label>
                        <Field
                            className={"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"}
                            id="fullAddress"
                            name="fullAddress"
                            placeholder="fullAddress..."/>


                        <label className={"block mb-2 text-sm font-medium text-gray-900 dark:text-white"} htmlFor="zipcode">ZIPCODE</label>
                        <Field
                            className={"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"}
                            name="zipcode"
                            pattern="[0-9]*"
                            maxLength="5"
                            minLength="5"
                            inputMode="numeric"
                            placeholder="zipcode..."/>


                        <label className={"block mb-2 text-sm font-medium text-gray-900 dark:text-white"}>Status</label>
                        {statuses.map((status, index) => (
                            <div className="flex items-center mb-4" key={index}>
                                <Field
                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                    type="radio"
                                    value={status}
                                    name="status"/>
                                <label className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">{status}</label>
                            </div>
                        ))}


                        <label className={"block mb-2 text-sm font-medium text-gray-900 dark:text-white"} htmlFor="email">EMAIL</label>
                        <Field
                            className={"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"}
                            id="email"
                            name="email"
                            placeholder="email..."/>


                        <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white" htmlFor="imageProfile">IMAGE PROFILE</label>
                        <input className="block w-full text-lg text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                               id="imageProfile"
                               name="imageProfile"
                               onChange={(event: any) => (setFieldValue("imageProfile", event.currentTarget.files[0]))}
                               type="file"/>


                        <button type="submit" className="mt-4 text-white bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800">
                            Submit
                        </button>
                        <button type="reset" className="text-white bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:focus:ring-yellow-900">
                            Clear
                        </button>
                    </Form>
                )}
            </Formik>
        </div>
    )
}