
import { useEffect, useState } from "react";
import {
  useFieldArray,
  useForm,
  type UseFormRegister,
  type UseFormWatch,
  type UseFormGetValues,
  type UseFormSetValue,
  type Control,
  type UseFieldArrayRemove,
} from "react-hook-form";
import { toast } from "react-toastify";
import type { CohortResponse, SyllabusRequest } from "../../shared/types";
import { getAllCohorts } from "../../shared/services/cohortService";
import { addSyllabus } from "../../shared/services/syallabusService";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const emptySyllabus: SyllabusRequest = {
  courseOverview: "",
  durationWeeks: 0,
  learningHours: 0,
  targetAudience: "",
  prerequisites: "",
  modules: [
    {
      moduleName: "",
      topics: [{ title: "", subtopics: [""] }],
    },
  ],
  weeklyStructure: "",
  capstoneProjects: "",
  careerSupport: "",
  deliveryModel: "",
  contactEmail: "",
  contactNumber: "",
  website: "",
};

interface ModuleSectionProps {
  control: Control<SyllabusRequest>;
  register: UseFormRegister<SyllabusRequest>;
  watch: UseFormWatch<SyllabusRequest>;
  getValues: UseFormGetValues<SyllabusRequest>;
  setValue: UseFormSetValue<SyllabusRequest>;
  moduleIndex: number;
  removeModule: UseFieldArrayRemove;
}

const CreateSyllabus = () => {
  const [cohorts, setCohorts] = useState<CohortResponse[]>([]);
  const [selectedCohortId, setSelectedCohortId] = useState("");
  const [cohortLoading, setCohortLoading] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    getValues,
    setValue,
    formState: { isSubmitting },
  } = useForm<SyllabusRequest>({
    defaultValues: emptySyllabus,
  });

  const {
    fields: moduleFields,
    append: appendModule,
    remove: removeModule,
  } = useFieldArray({
    control,
    name: "modules",
  });

  const fetchAllCohorts = async () => {
    setCohortLoading(true);

    const response = await getAllCohorts();

    if (response.isSuccess) {
      setCohorts(response.data ?? []);
    } else {
      toast.error(response.problemDetails?.title || "Unable to load cohorts.");
    }

    setCohortLoading(false);
  };

  const addSubtopic = (moduleIndex: number, topicIndex: number) => {
    const path =
      `modules.${moduleIndex}.topics.${topicIndex}.subtopics` as const;

    const current = getValues(path) ?? [];
    setValue(path, [...current, ""], { shouldDirty: true });
  };

  const removeSubtopic = (
    moduleIndex: number,
    topicIndex: number,
    subtopicIndex: number
  ) => {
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

  const submit = async (model: SyllabusRequest) => {
    if (!selectedCohortId) {
      toast.error("Please select a cohort.");
      return;
    }

    const response = await addSyllabus(selectedCohortId, model);

    if (response.isSuccess) {
      toast.success(response.message || "Syllabus created successfully.");
      reset(emptySyllabus);
      setSelectedCohortId("");
    } else {
      toast.error(response.problemDetails?.title || "Unable to create syllabus.");
    }
  };

  useEffect(() => {
    fetchAllCohorts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        <div className="mb-7">
          <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            Create Course Syllabus
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Create a complete syllabus with modules, topics and subtopics.
          </p>
        </div>

        <form onSubmit={handleSubmit(submit)} className="space-y-6">

          {/* Cohort Selection */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <h3 className="mb-5 text-lg font-bold text-slate-800">
              Cohort Information
            </h3>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Select Cohort
            </label>

            <select
              value={selectedCohortId}
              onChange={(e) => setSelectedCohortId(e.target.value)}
              required
              disabled={cohortLoading}
              className={inputClass}
            >
              <option value="">
                {cohortLoading ? "Loading cohorts..." : "Select Cohort"}
              </option>

              {cohorts.map((cohort) => (
                <option key={cohort.id} value={cohort.id}>
                  {cohort.name}
                </option>
              ))}
            </select>
          </section>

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
                  {...register("courseOverview", { required: "Course overview is required." })}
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
                    placeholder="12"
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
                    placeholder="120"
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
                  placeholder="Who should join this course?"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Prerequisites
                </label>
                <textarea
                  {...register("prerequisites")}
                  rows={2}
                  placeholder="Enter prerequisites..."
                  className={inputClass}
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
                  Add modules, topics and their subtopics.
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
                control={control}
                register={register}
                watch={watch}
                getValues={getValues}
                setValue={setValue}
                moduleIndex={moduleIndex}
                removeModule={removeModule}
              />
            ))}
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

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting || !selectedCohortId}
            className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Creating Syllabus..." : "Create Syllabus"}
          </button>

        </form>
      </div>
    </div>
  );
};

const ModuleSection = ({
  control,
  register,
  watch,
  getValues,
  setValue,
  moduleIndex,
  removeModule,
}: ModuleSectionProps) => {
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
            control={control}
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
        onClick={() => appendTopic({ title: "", subtopics: [""] })}
        className="mt-4 text-sm font-bold text-blue-600 hover:text-blue-800"
      >
        + Add Topic
      </button>
    </div>
  );
};

interface TopicSectionProps {
  control: Control<SyllabusRequest>;
  register: UseFormRegister<SyllabusRequest>;
  watch: UseFormWatch<SyllabusRequest>;
  getValues: UseFormGetValues<SyllabusRequest>;
  setValue: UseFormSetValue<SyllabusRequest>;
  moduleIndex: number;
  topicIndex: number;
  removeTopic: UseFieldArrayRemove;
}

const TopicSection = ({
  control,
  register,
  watch,
  getValues,
  setValue,
  moduleIndex,
  topicIndex,
  removeTopic,
}: TopicSectionProps) => {
  const {
    fields: subtopicFields,
  } = useFieldArray({
    control,
    name: `modules.${moduleIndex}.topics.${topicIndex}.subtopics` as any,
  });

  const subtopics =
    watch(`modules.${moduleIndex}.topics.${topicIndex}.subtopics`) ?? [];

  const addSubtopic = () => {
    const path =
      `modules.${moduleIndex}.topics.${topicIndex}.subtopics` as const;

    setValue(path, [...(getValues(path) ?? []), ""], {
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
              title="Remove Subtopic"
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

export default CreateSyllabus;
