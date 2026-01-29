import "./Contact.css";

// src/components/TreeCreate.tsx
import React, { useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { FilePond, registerPlugin } from "react-filepond";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";
import FilePondPluginFileValidateType from "filepond-plugin-file-validate-type";
import "filepond/dist/filepond.min.css";
import "filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css";

registerPlugin(FilePondPluginImagePreview, FilePondPluginFileValidateType);

/* ---------- Zod schema ---------- */

const schema = z.object({
  name: z.string().min(4, "Name must be at least 4 characters"),
  category: z.enum(["indoor", "outdoor", "forest"], "Select a category"),
  isActive: z.boolean(),
  description: z
    .string()
    .min(1, "Description is required")
    .refine(
      (val) => val.trim().split(/\s+/).filter(Boolean).length >= 10,
      { message: "Description must contain at least 10 words" }
    ),
  thumbnail: z.any().optional(),
  images: z.any().optional(),
});

type Schema = z.infer<typeof schema>;

/* ---------- slugify ---------- */
const slugify = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/* ---------- Component ---------- */
const TreeCreate: React.FC = () => {
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<Schema>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      name: "",
      category: "indoor",
      isActive: true,
      description: "",
      thumbnail: undefined,
      images: undefined,
    },
  });

  // live slug
  const nameValue = watch("name");
  const slug = useMemo(() => slugify(nameValue || ""), [nameValue]);

  // submit handler
  const onSubmit = (data: Schema) => {
    console.log("FORM SUBMIT VALID DATA:", {
      ...data,
      slug,
    });
  };


  return (
    <div className="container">
      <div className="tree-form-section">
        <h2>TREE Create</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="tree-form">
          {/* Row 1: name (left) / slug preview (right) */}
          <div className="row">
            <div className="col">
              <label className="label">Name</label>
              <Controller
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="text"
                    className={`input ${errors.name ? "invalid" : ""}`}
                    placeholder="Enter name"
                  />
                )}
                name="name"
              />
              {errors.name && <div className="error">{errors.name.message}</div>}
            </div>

            <div className="col">
              <label className="label">Slug (read-only)</label>
              <div className="slug-box" aria-readonly>
                {slug || "—"}
              </div>
            </div>
          </div>

          {/* Row 2: category (left) / isActive toggle (right) */}
          <div className="row">
            <div className="col">
              <label className="label">Category</label>
              <select {...register("category")} className="select">
                <option value="indoor">Indoor</option>
                <option value="outdoor">Outdoor</option>
                <option value="forest">Forest</option>
              </select>
              {errors.category && <div className="error">{errors.category.message}</div>}
            </div>

            <div className="col">
              <label className="label">Is Active</label>
              <Controller
                control={control}
                name="isActive"
                render={({ field }) => (
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                    />
                    <span className="toggle-track" />
                    <span className="toggle-label">{field.value ? "Active" : "Inactive"}</span>
                  </label>
                )}
              />
            </div>
          </div>

          {/* Row 3: description full width */}
          <div className="row">
            <div className="col-full">
              <label className="label">Description</label>
              <Controller
                control={control}
                render={({ field }) => (
                  <textarea
                    {...field}
                    rows={5}
                    className={`input ${errors.name ? "invalid" : ""}`}
                    placeholder="Write description (min 10 words)"
                  />
                )}
                name="description"
              />
              {errors.description && <div className="error">{errors.description.message}</div>}

            </div>
          </div>

          {/* Row 4: thumbnail (left) / multiple images (right) */}
          <div className="row">
            <div className="col">
              <label className="label">Thumbnail (single)</label>
              <Controller
                control={control}
                name="thumbnail"
                render={({ field }) => (
                  <FilePond
                    files={field.value || []}
                    onupdatefiles={(fileItems) => {
                      const files = fileItems.map((fi) => fi.file)
                      field.onChange(files[0] ?? undefined)
                    }}
                    allowMultiple={false}
                    acceptedFileTypes={['image/png', 'image/jpeg', 'image/jpg', 'image/webp']}
                    labelFileTypeNotAllowed="Invalid file type. Please upload an image."
                    fileValidateTypeLabelExpectedTypes="Expects {allTypes}"
                    labelIdle='Drop thumbnail or <span class="filepond--label-action">Browse</span>'
                  />
                )}
              />
            </div>

            <div className="col">
              <label className="label">Images (multiple)</label>
              <Controller
                control={control}
                name="images"
                render={({ field }) => (
                  <FilePond
                    files={field.value || []}
                    onupdatefiles={(fileItems) => {
                      const files = fileItems.map((fi: any) => fi.file);
                      field.onChange(files);
                    }}
                    allowMultiple={true}
                    acceptedFileTypes={["image/*"]}
                    maxFiles={8}
                    labelIdle='Drag & Drop images or <span class="filepond--label-action">Browse</span>'
                  />
                )}
              />
            </div>
          </div>

          {/* Submit */}
          <div style={{ marginTop: 18 }}>
            <button type="submit" className="btn-submit" disabled={!isValid}>
              Submit (console)
            </button>
          </div>
        </form>
      </div>
    </div>

  );
};

export default TreeCreate;
