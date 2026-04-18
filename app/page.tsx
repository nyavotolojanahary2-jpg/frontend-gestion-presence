import AjoutEtudiantForm from "@/components/AjoutEtudiantForm";
import NotifierEtudiant from "@/components/NotifierEtudiantProps";
import NotifierParent from "@/components/NotifierParent";

export default function Page() {
  return (
    <>
      <AjoutEtudiantForm />
      <NotifierEtudiant nomEtudiant="lahatra rafano" />
      <NotifierParent nomParent="jeannot rakoto" />
    </>
  );
}