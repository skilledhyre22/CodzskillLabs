
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
  type UseFormRegister,
  type UseFormWatch,
  type UseFormGetValues,
  type UseFormSetValue,
  type UseFieldArrayRemove,
} from "react-hook-form";
import { toast } from "react-toastify";

import type { SyllabusRequest } from "../../shared/types";
import {
  getSyllabus,
  updateSyllabus,
} from "../../shared/services/syallabusService";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const emptySyllabus: SyllabusRequest = {
  courseOverview: "",
  durationWeeks: 0,
  learningHours: 0,
  targetAudience: "",
  prerequisites: "",
  modules: [],
  weeklyStructure: "",
  capstoneProjects: "",
  careerSupport: "",
  deliveryModel: "",
  contactEmail: "",
  contactNumber: "",
  website: "",
};

interface ModuleSectionProps {
  register: UseFormRegister<SyllabusRequest>;
  watch: UseFormWatch<SyllabusRequest>;
  getValues: UseFormGetValues<SyllabusRequest>;
  setValue: UseFormSetValue<SyllabusRequest>;
  moduleIndex: number;
  removeModule: UseFieldArrayRemove;
}

interface TopicSectionProps {
  register: UseFormRegister<SyllabusRequest>;
  watch: UseFormWatch<SyllabusRequest>;
  getValues: UseFormGetValues<SyllabusRequest>;
  setValue: UseFormSetValue<SyllabusRequest>;
  moduleIndex: number;
  topicIndex: number;
  removeTopic: UseFieldArrayRemove;
}

const UpdateSyllabus = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);

  const methods = useForm<SyllabusRequest>({
    defaultValues: emptySyllabus,
  });

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    getValues,
    setValue,
    formState: { isSubmitting },
  } = methods;

  const {
    fields: moduleFields,
    append: appendModule,
    remove: removeModule,
  } = useFieldArray({
    control,
    name: "modules",
  });

  useEffect(() => {
    const fetchSyllabus = async () => {
      if (!id) {
        toast.error("Cohort ID not found.");
        setIsLoading(false);
        return;
      }

      const response = await getSyllabus(id);

      if (response.isSuccess && response.data) {
        reset({
          ...response.data,
          modules: response.data.modules ?? [],
        });
      } else {
        toast.error(
          response.problemDetails?.title || "Unable to load syllabus."
        );
      }

      setIsLoading(false);
    };

    fetchSyllabus();
  }, [id, reset]);

  const submit = async (model: SyllabusRequest) => {
    if (!id) return;

    const response = await updateSyllabus(id, model);

    if (response.isSuccess) {
      toast.success(response.message || "Syllabus updated successfully.");
      navigate("/syallabus");
    } else {
      toast.error(
        response.problemDetails?.title || "Unable to update syllabus."
      );
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="font-semibold text-blue-600">
          Loading syllabus...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-7">
          <button
            type="button"
            onClick={() => navigate("/syallabus")}
            className="mb-4 text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            ← Back to Syllabus
          </button>

          <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            Update Course Syllabus
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Update course information, modules, topics and subtopics.
          </p>
        </div>

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(submit)} className="space-y-6">

            {/* Course Information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h3 className="mb-5 text-lg font-bold text-slate-800">
                Course Information
              </h3>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Course Overview
                  </label>

                  <textarea
                    {...register("courseOverview", { required: true })}
                    rows={4}
                    placeholder="Enter course overview..."
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Duration (Weeks)
                    </label>

                    <input
                      type="number"
                      min={1}
                      {...register("durationWeeks", {
                        valueAsNumber: true,
                        min: 1,
                      })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Learning Hours
                    </label>

                    <input
                      type="number"
                      min={1}
                      {...register("learningHours", {
                        valueAsNumber: true,
                        min: 1,
                      })}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Target Audience
                  </label>

                  <textarea
                    {...register("targetAudience")}
                    rows={2}
                    className={inputClass}
                    placeholder="Who should join this course?"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Prerequisites
                  </label>

                  <textarea
                    {...register("prerequisites")}
                    rows={2}
                    className={inputClass}
                    placeholder="Enter prerequisites..."
                  />
                </div>
              </div>
            </section>

            {/* Modules */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    Course Modules
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Manage modules, topics and subtopics.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    appendModule({
                      moduleName: "",
                      topics: [{ title: "", subtopics: [""] }],
                    })
                  }
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  + Add Module
                </button>
              </div>

              {moduleFields.map((module, moduleIndex) => (
                <ModuleSection
                  key={module.id}
                  register={register}
                  watch={watch}
                  getValues={getValues}
                  setValue={setValue}
                  moduleIndex={moduleIndex}
                  removeModule={removeModule}
                />
              ))}

              {moduleFields.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 py-10 text-center">
                  <p className="text-sm text-slate-500">
                    No modules available. Add your first module.
                  </p>
                </div>
              )}
            </section>

            {/* Additional Information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h3 className="mb-5 text-lg font-bold text-slate-800">
                Additional Information
              </h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {([
                  ["weeklyStructure", "Weekly Structure"],
                  ["capstoneProjects", "Capstone Projects"],
                  ["careerSupport", "Career Support"],
                  ["deliveryModel", "Delivery Model"],
                  ["contactEmail", "Contact Email"],
                  ["contactNumber", "Contact Number"],
                  ["website", "Website"],
                ] as const).map(([name, label]) => (
                  <div key={name} className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      {label}
                    </label>

                    <textarea
                      {...register(name)}
                      rows={2}
                      placeholder={`Enter ${label.toLowerCase()}...`}
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Buttons */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => navigate("/syallabus")}
                className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? "Updating..." : "Update Syllabus"}
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
};

/* Module Section */
const ModuleSection = ({
  register,
  watch,
  getValues,
  setValue,
  moduleIndex,
  removeModule,
}: ModuleSectionProps) => {
  const { control } = useFormContext<SyllabusRequest>();

  const {
    fields: topicFields,
    append: appendTopic,
    remove: removeTopic,
  } = useFieldArray({
    control,
    name: `modules.${moduleIndex}.topics`,
  });

  return (
    <div className="mb-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-bold text-slate-800">
          Module {moduleIndex + 1}
        </h4>

        <button
          type="button"
          onClick={() => removeModule(moduleIndex)}
          className="text-sm font-semibold text-red-500 hover:text-red-700"
        >
          Remove Module
        </button>
      </div>

      <input
        {...register(`modules.${moduleIndex}.moduleName`)}
        placeholder="Enter Module Name"
        className={inputClass}
      />

      <div className="mt-5 space-y-4">
        {topicFields.map((topic, topicIndex) => (
          <TopicSection
            key={topic.id}
            register={register}
            watch={watch}
            getValues={getValues}
            setValue={setValue}
            moduleIndex={moduleIndex}
            topicIndex={topicIndex}
            removeTopic={removeTopic}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() =>
          appendTopic({ title: "", subtopics: [""] })
        }
        className="mt-4 text-sm font-bold text-blue-600 hover:text-blue-800"
      >
        + Add Topic
      </button>
    </div>
  );
};

/* Topic Section */
const TopicSection = ({
  register,
  watch,
  getValues,
  setValue,
  moduleIndex,
  topicIndex,
  removeTopic,
}: TopicSectionProps) => {
  const subtopics =
    watch(`modules.${moduleIndex}.topics.${topicIndex}.subtopics`) ?? [];

  const addSubtopic = () => {
    const path =
      `modules.${moduleIndex}.topics.${topicIndex}.subtopics` as const;

    const current = getValues(path) ?? [];

    setValue(path, [...current, ""], {
      shouldDirty: true,
    });
  };

  const deleteSubtopic = (subtopicIndex: number) => {
    const path =
      `modules.${moduleIndex}.topics.${topicIndex}.subtopics` as const;

    const current = getValues(path) ?? [];

    if (current.length <= 1) {
      toast.info("At least one subtopic is required.");
      return;
    }

    setValue(
      path,
      current.filter((_, index) => index !== subtopicIndex),
      { shouldDirty: true }
    );
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h5 className="text-sm font-bold text-slate-800">
          Topic {topicIndex + 1}
        </h5>

        <button
          type="button"
          onClick={() => removeTopic(topicIndex)}
          className="text-xs font-semibold text-red-500 hover:text-red-700"
        >
          Remove Topic
        </button>
      </div>

      <input
        {...register(
          `modules.${moduleIndex}.topics.${topicIndex}.title`
        )}
        placeholder="Enter Topic Title"
        className={inputClass}
      />

      <div className="mt-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
          Subtopics
        </p>

        {subtopics.map((_, subtopicIndex) => (
          <div key={subtopicIndex} className="flex items-center gap-2">
            <input
              {...register(
                `modules.${moduleIndex}.topics.${topicIndex}.subtopics.${subtopicIndex}`
              )}
              placeholder={`Subtopic ${subtopicIndex + 1}`}
              className={inputClass}
            />

            <button
              type="button"
              onClick={() => deleteSubtopic(subtopicIndex)}
              disabled={subtopics.length <= 1}
              className="shrink-0 rounded-lg bg-red-50 px-3 py-3 text-sm font-semibold text-red-500 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ✕
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addSubtopic}
          className="text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          + Add Subtopic
        </button>
      </div>
    </div>
  );
};

export default UpdateSyllabus;
