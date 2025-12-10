import CreateDocument from "./CreateDocument";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { ExternalLink, Trash } from "lucide-react";
import { toast } from "sonner";

function Document() {
  const [loading, setLoading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [observer, setObserver] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false)

  const handleObserver = (value) => {
    setObserver(value); // parent tracks child change
  };

  const handleDocumentDelete = async (docId) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/document/delete`,
        {
          id: docId,
        },
        { withCredentials: true }
      );
      if(res.data?.success){
        toast.success("Document deleted!")
        setObserver({})
      }
      setIsDeleting(false)
    } catch (err) {
      setIsDeleting(false)
      console.log(err);
    }
  };

  const getDocuments = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/document/all`,
        { withCredentials: true }
      );

      if (res.data?.success) {
        setDocuments(res.data.documents);
      }
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    getDocuments();
  }, [observer]);

  return (
    <div className="w-full h-full flex-col flex-wrap justify-center items-center">
      <CreateDocument track={handleObserver} />

      {loading ? (
        <Spinner />
      ) : (
        <div className="flex flex-wrap justify-center items-center">
          {documents.map((doc) => (
            <Item key={doc._id} variant="outline" className="m-2">
              <ItemContent>
                <ItemTitle>{doc.docname}</ItemTitle>
                <ItemDescription>{doc.description}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button variant="outline" size="sm">
                  <ExternalLink />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline">
                      <Trash />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Are you absolutely sure?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently
                        delete the Document and remove your data from our
                        servers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel onClick={() => setIsDeleting(false)}>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDocumentDelete(doc._id)}>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </ItemActions>
            </Item>
          ))}
        </div>
      )}
    </div>
  );
}

export default Document;
