import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty";

import { File } from "lucide-react";

import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";

import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import axios from "axios";
import { toast } from "sonner";
import { useState } from "react";

function CreateDocument({ track }) {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleCreateDocument = async () => {
    if (!name || !description) {
      toast.error("Please fill out all fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/document/create`,
        { docname: name, description },
        { withCredentials: true }
      );

      if (res.data?.success) {
        toast.success(res.data?.message);

        // reset fields
        setName("");
        setDescription("");

        // notify parent
        track(res.data.document);
      } else {
        toast.error(res.data?.message || "Failed to create document");
      }
    } catch (err) {
      toast.error("Failed to create document");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <File />
        </EmptyMedia>
        <EmptyTitle>No Documents Yet</EmptyTitle>
        <EmptyDescription>Create your first document note</EmptyDescription>
      </EmptyHeader>

      <EmptyContent>
        <Sheet>
          <SheetTrigger className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-md">
            Create
          </SheetTrigger>

          <SheetContent className="p-4">
            <SheetHeader>
              <SheetTitle className="text-2xl">Create Document Note</SheetTitle>
            </SheetHeader>

            <FieldSet className="my-4 space-y-4">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter document name..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="description">Description</FieldLabel>
                  <Textarea
                    id="description"
                    placeholder="Write the description..."
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </Field>
              </FieldGroup>
            </FieldSet>

            <Button
              disabled={loading}
              onClick={handleCreateDocument}
              className="w-full"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Spinner />
                  Creating...
                </div>
              ) : (
                "Create Document"
              )}
            </Button>
          </SheetContent>
        </Sheet>
      </EmptyContent>
    </Empty>
  );
}

export default CreateDocument;
