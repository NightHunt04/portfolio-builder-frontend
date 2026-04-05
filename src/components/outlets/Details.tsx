import { usePortfolioContext } from "@/context/PortfolioContext"
import {
  BriefcaseBusiness,
  Fingerprint,
  FolderOpen,
  FolderOpenDot,
  Github,
  Link,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  User,
  Loader2,
  Trash,
  FileCheck2,
  UploadCloud,
  LayoutTemplate,
  ImageIcon
} from "lucide-react"
import { useEffect, useState } from "react"
import { Button } from "../ui/button"
import { updateUserProfile } from "@/utils/updateUserProfile"
import { toast } from "sonner"
import { getProjects } from "@/utils/getProjects"
import { createProject } from "@/utils/createProject"
import { deleteProject } from "@/utils/deleteProject"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { getCertifications } from "@/utils/getCertifications"
import { uploadCertificate } from "@/utils/uploadCertificate"
import { deleteCertificate } from "@/utils/deleteCertificate"
import { addCustomSection } from "@/utils/addCustomSection"
import { getCustomSections } from "@/utils/getCustomSection"
import { deleteCustomSection } from "@/utils/deleteCustomSection"
import { getUser } from "@/utils/getUser"

export default function Details() {
  const context = usePortfolioContext()

  const [detailLoader, setDetailLoader] = useState(false)

  const [projectTitle, setProjectTitle] = useState("")
  const [projectDescription, setProjectDescription] = useState("")
  const [projectUrl, setProjectUrl] = useState("")
  const [projectAddLoader, setProjectAddLoader] = useState(false)
  const [projectToBeDeleted, setProjectToBeDeleted] = useState("")

  const [certificateFile, setCertificateFile] = useState<File | null>(null)
  const [certificateDescription, setCertificateDescription] = useState("")
  const [certificateAddLoader, setCertificateAddLoader] = useState(false)
  const [certificateToBeDeleted, setCertificateToBeDeleted] = useState("")

  const [customSectionTitle, setCustomSectionTitle] = useState("")
  const [customSectionFile, setCustomSectionFile] = useState<File | null>(null)
  const [customSectionDescription, setCustomSectionDescription] = useState("")
  const [customSectionAddLoader, setCustomSectionAddLoader] = useState(false)
  const [customSectionToBeDeleted, setCustomSectionToBeDeleted] = useState("")

  const [userImage, setUserImage] = useState<File | null>(null)
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [portfolioEmail, setPortfolioEmail] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [location, setLocation] = useState("")
  const [bio, setBio] = useState("")
  const [githubLink, setGithubLink] = useState("")
  const [linkedinLink, setLinkedinLink] = useState("")
  const [skills, setSkills] = useState<string[]>([])

  const [originalData, setOriginalData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    location: "",
    bio: "",
    githubLink: "",
    linkedinLink: "",
    skills: "",
    photoUrl: ""
  })

  useEffect(() => {
    context?.setCurrentPage("details")

    const portfolio = context?.userDetails?.portfolioDetails
    if (portfolio) {
      const first = portfolio?.portfolioName?.firstName || ""
      const last = portfolio?.portfolioName?.lastName || ""
      const email = portfolio?.portfolioEmail || ""
      const phone = portfolio?.phoneNumber || ""
      const loc = portfolio?.location || ""
      const b = portfolio?.bio || ""
      const github = portfolio?.githubLink || ""
      const linkedin = portfolio?.linkedinLink || ""
      const skillsList = portfolio?.skills?.join(", ") || ""
      const photo = portfolio?.photoUrl || ""

      setOriginalData({
        firstName: first,
        lastName: last,
        email,
        phoneNumber: phone,
        location: loc,
        bio: b,
        githubLink: github,
        linkedinLink: linkedin,
        skills: skillsList,
        photoUrl: photo
      })

      setFirstName(first)
      setLastName(last)
      setPortfolioEmail(email)
      setPhoneNumber(phone)
      setLocation(loc)
      setBio(b)
      setGithubLink(github)
      setLinkedinLink(linkedin)
      setSkills(skillsList ? skillsList.split(", ").map((s: string) => s.trim()) : [])
    }
  }, [context])

  const hasChanges = () => {
    return (
      firstName !== originalData.firstName ||
      lastName !== originalData.lastName ||
      portfolioEmail !== originalData.email ||
      phoneNumber !== originalData.phoneNumber ||
      location !== originalData.location ||
      bio !== originalData.bio ||
      githubLink !== originalData.githubLink ||
      linkedinLink !== originalData.linkedinLink ||
      skills.join(", ") !== originalData.skills ||
      userImage !== null
    )
  }

  const handleSave = async () => {
    setDetailLoader(true)
    if (!hasChanges()) {
        toast.error("No changes detected")
        setDetailLoader(false)
        return
    }
    const response = await updateUserProfile({
        portfolioDetails: {
            portfolioName: {
                firstName,
                lastName
            },
            portfolioEmail,
            skills,
            bio,
            location,
            githubLink,
            linkedinLink,
            phoneNumber
        }
    }, userImage ?? new File([], ""))
    if (!response.success) toast.error(response.message)
    else {
        toast.success("Profile updated successfully")
        setOriginalData({
            firstName,
            lastName,
            email: portfolioEmail,
            phoneNumber,
            location,
            bio,
            githubLink,
            linkedinLink,
            skills: skills.join(", "),
            photoUrl: userImage ? URL.createObjectURL(userImage) : originalData.photoUrl
        })
        
        const userDetails = await getUser()
        if (!userDetails.success) toast.error('Failed to fetch user details') 
        else context?.setUserDetails(userDetails.user!)
    
        setUserImage(null)
    }
    setDetailLoader(false)
  }

  const handleCancel = () => {
    setFirstName(originalData.firstName)
    setLastName(originalData.lastName)
    setPortfolioEmail(originalData.email)
    setPhoneNumber(originalData.phoneNumber)
    setLocation(originalData.location)
    setBio(originalData.bio)
    setGithubLink(originalData.githubLink)
    setLinkedinLink(originalData.linkedinLink)
    setSkills(originalData.skills.split(", ").map((s) => s.trim()))
    setUserImage(null)
  }

  const handleAddProject = async () => {
    if (projectTitle === "" || projectDescription === "") {
        toast.error("Please fill in all project title and description, URL is optional")
        return
    }

    setProjectAddLoader(true)
    const response = await createProject({
      title: projectTitle,
      description: projectDescription,
      url: projectUrl
    })

    if (!response.success) toast.error(response.message)
    else {
      toast.success("Project added successfully")
      context?.setProjects([...context?.projects, response.project!])
      setProjectTitle("")
      setProjectDescription("")
      setProjectUrl("")
    }
    setProjectAddLoader(false)
  }

  const handleDeleteProject = async (projectId: string) => {
    setProjectToBeDeleted(projectId)
    const response = await deleteProject(projectId)
    if (!response.success) toast.error(response.message)
    else {
      toast.success("Project deleted successfully")
      context?.setProjects(context?.projects.filter((project) => project._id !== projectId))
    }
    setProjectToBeDeleted("")
  }

  useEffect(() => {
    if (context.hasFetchedDetails.current) return

    const fetchProjects = async () => {
        const response = await getProjects()
        if (!response.success) toast.error(response.message)
        else context?.setProjects(response.projects)
    }

    const fetchCertifications = async () => {
        const response = await getCertifications()
        if (!response.success) toast.error(response.message)
        else context?.setCertifications(response.certifications)
    }

    const fetchCustomSections = async () => {
        const response = await getCustomSections()
        if (!response.success) toast.error(response.message)
        else context?.setCustomSections(response.customSections)
    }

    context.hasFetchedDetails.current = true
    
    if (context?.projects.length === 0) fetchProjects()
    if (context?.certifications.length === 0) fetchCertifications()
    if (context?.customSections.length === 0) fetchCustomSections()
  }, [context?.isUserSynced])

  const getCertificationImage = (url: string) => {
    return url.replace(/\.pdf$/, '.jpg')
  }

  const handleAddCertificate = async () => {
    if (certificateFile === null || certificateDescription === "") {
        toast.error("Please select a certificate file and provide a description")
        return
    }

    setCertificateAddLoader(true)
    const response = await uploadCertificate(
      certificateDescription,
      certificateFile
    )

    if (!response.success) toast.error(response.message)
    else {
      toast.success("Certificate added successfully")
      const response = await getCertifications()
      if (!response.success) toast.error(response.message)
      else context?.setCertifications(response.certifications)
      setCertificateFile(null)
      setCertificateDescription("")
    }
    setCertificateAddLoader(false)
  }

  const handleClearCertificateForm = () => {
    setCertificateFile(null)
    setCertificateDescription("")
  }

  const handleDeleteCertificate = async (certificateId: string) => {
    setCertificateToBeDeleted(certificateId)
    const response = await deleteCertificate(certificateId)
    if (!response.success) toast.error(response.message)
    else {
      toast.success("Certificate deleted successfully")
      context?.setCertifications(context?.certifications.filter((certificate) => certificate._id !== certificateId))
    }
    setCertificateToBeDeleted("")
  }

  const getCloudinaryThumbnail = (url: string, width: number = 300): string => {
    if (!url) return ""
    const imageUrl = url.replace(/\.(pdf|png|jpeg|webp)$/i, '.jpg')
    const parts = imageUrl.split('/upload/')

    if (parts.length !== 2) return imageUrl
    
    const transformation = `w_${width},c_limit,q_auto`
    
    return `${parts[0]}/upload/${transformation}/${parts[1]}`
  }

  const handleDeleteCustomSection = async (sectionId: string) => {
    setCustomSectionToBeDeleted(sectionId)
    const response = await deleteCustomSection(sectionId)
    if (!response.success) toast.error(response.message)
    else {
      toast.success("Custom section deleted successfully")
      context?.setCustomSections(context?.customSections.filter((section) => section._id !== sectionId))
    }
    setCustomSectionToBeDeleted("")
  }

  const handleClearCustomSectionForm = () => {
    setCustomSectionTitle("")
    setCustomSectionDescription("")
    setCustomSectionFile(null)
  }

  const handleAddCustomSection = async () => {
    if (customSectionTitle === "" || customSectionDescription === "") {
        toast.error("Please provide a title and description")
        return
    }

    setCustomSectionAddLoader(true)
    const response = await addCustomSection(
      customSectionTitle,
      customSectionDescription,
      customSectionFile ?? null
    )

    if (!response.success) toast.error(response.message)
    else {
      toast.success("Custom section added successfully")
      const response = await getCustomSections()
      if (!response.success) toast.error(response.message)
      else context?.setCustomSections(response.customSections)
      setCustomSectionTitle("")
      setCustomSectionDescription("")
      setCustomSectionFile(null)
    }
    setCustomSectionAddLoader(false)
  }

  return (
    <div className="w-full h-full flex flex-col items-start justify-start">
      <div className="w-full flex items-start p-3 justify-between border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-start justify-between w-full">
          <div className="flex flex-col items-start justify-start">
            <p className="font-bold text-lg flex items-center justify-center gap-1">
              <User className="w-5 h-5" strokeWidth={3} />
              User Details
            </p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              Fill in your details which will be used while generating portfolio site
            </p>
          </div>
          {hasChanges() && (
            <div className="flex items-center justify-end gap-1">
              <Button
                className="px-3 py-1 bg-gradient-to-br from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 shadow-md hover:cursor-pointer text-white rounded-md border border-neutral-200 dark:border-neutral-800 text-xs font-semibold"
                onClick={handleSave}>
                {detailLoader ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save changes'}
              </Button>
              <Button
                className="px-3 py-1 bg-gradient-to-br from-neutral-500 to-neutral-700 hover:from-neutral-600 hover:to-neutral-800 shadow-md hover:cursor-pointer text-white rounded-md border border-neutral-200 dark:border-neutral-800 text-xs font-semibold"
                onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          )}
        </div>
      </div>

        {/* Details */}
      <div className="w-full h-full overflow-y-auto flex flex-col items-start justify-start p-3">
        <div className="w-full flex flex-col items-start justify-start gap-2">
            <div className="p-3 w-[30%] rounded-md border border-neutral-200 dark:border-neutral-800 flex flex-col items-start justify-start gap-2">
                <div>
                <p className="font-semibold text-sm">User Image</p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                    Upload your profile picture
                </p>
                </div>
                <div className="w-full flex flex-col items-start justify-start gap-2">
                {(originalData.photoUrl || userImage) && (
                    <img
                    src={
                        userImage
                        ? URL.createObjectURL(userImage)
                        : originalData.photoUrl
                    }
                    alt=""
                    className="w-full h-96 object-cover rounded-md" />
                )}
                <input
                    type="file"
                    className="w-full text-xs rounded-md hover:cursor-pointer outline-none focus:border-neutral-500 dark:focus:border-neutral-600 shadow-sm border border-neutral-200 dark:border-neutral-800 p-2"
                    accept="image/*"
                    onChange={(e) => setUserImage(e.target.files![0])} />
                </div>
            </div>

            <div className="p-3 w-[70%] rounded-md border border-neutral-200 dark:border-neutral-800 flex flex-col items-start justify-start gap-3">
                <p className="font-semibold text-sm">Other Details</p>

                {[
                { label: "First Name", icon: <User className="w-3 h-3" />, state: firstName, setState: setFirstName, placeholder: "No first name provided" },
                { label: "Last Name", icon: <User className="w-3 h-3" />, state: lastName, setState: setLastName, placeholder: "No last name provided" },
                { label: "Email", icon: <Mail className="w-3 h-3" />, state: portfolioEmail, setState: setPortfolioEmail, placeholder: "No email provided" },
                { label: "Phone Number", icon: <Phone className="w-3 h-3" />, state: phoneNumber, setState: setPhoneNumber, placeholder: "No phone number provided" },
                { label: "Location", icon: <MapPin className="w-3 h-3" />, state: location, setState: setLocation, placeholder: "No location provided" },
                { label: "GitHub Link", icon: <Github className="w-3 h-3" />, state: githubLink, setState: setGithubLink, placeholder: "No GitHub link provided" },
                { label: "LinkedIn Link", icon: <Linkedin className="w-3 h-3" />, state: linkedinLink, setState: setLinkedinLink, placeholder: "No LinkedIn link provided" },
                { label: "Skills (comma separated)", icon: <BriefcaseBusiness className="w-3 h-3" />, state: skills.join(", "), setState: (val: string) => setSkills(val.split(",").map(s => s.trim())), placeholder: "No skills provided (e.g. React, Node.js)" }
                ].map(({ label, icon, state, setState, placeholder }, idx) => (
                <div key={idx} className="w-full flex flex-col items-start justify-start gap-1">
                    <p className="text-xs flex items-center gap-1 text-neutral-600 dark:text-neutral-400">
                    {icon}
                    {label}
                    </p>
                    <input
                    type="text"
                    placeholder={placeholder}
                    className="w-full text-xs placeholder:text-red-400 dark:placeholder:text-red-400/80 outline-none focus:border-neutral-500 dark:focus:border-neutral-600 shadow-sm rounded-md border border-neutral-200 dark:border-neutral-700 p-2"
                    value={state}
                    onChange={(e) => setState(e.target.value)} />
                </div>
                ))}

                <div className="w-full flex flex-col items-start justify-start gap-1">
                <p className="text-xs flex items-center gap-1 text-neutral-600 dark:text-neutral-400">
                    <Fingerprint className="w-3 h-3" />
                    Bio
                </p>
                <textarea
                    rows={5}
                    placeholder="No bio provided"
                    className="w-full text-xs placeholder:text-red-400 resize-none dark:placeholder:text-red-400/80 outline-none focus:border-neutral-500 dark:focus:border-neutral-600 shadow-sm rounded-md border border-neutral-200 dark:border-neutral-700 p-2"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)} />
                </div>
            </div>

            {/* Projects */}
            <div className="p-3 w-[70%] rounded-md border border-neutral-200 dark:border-neutral-800 flex flex-col items-start justify-start gap-2">
                <p className="font-semibold text-sm flex items-center justify-center gap-1">
                <FolderOpenDot className="w-5 h-5" strokeWidth={3} />
                    Projects
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                    Fill in your projects details which will be used while generating portfolio site
                </p>
                <div className="w-full flex flex-col items-start justify-start gap-2">
                    <div className="text-sm flex flex-col items-start p-3 rounded-md border border-neutral-200 dark:border-neutral-800 w-full justify-start gap-1 text-neutral-800 dark:text-neutral-200">
                        <p className="font-semibold text-xs">Added projects</p>
                        {context?.projects.length === 0 && (
                            <div className="flex text-red-400/80 items-center gap-1">
                                <FolderOpen className="w-4 h-4" />
                                No projects added
                            </div>
                        )}
                        {context?.projects.length > 0 && context?.projects.map((project, index) => (
                        <div key={project._id} className={`w-full shadow-md p-3 rounded-md border border-neutral-200 dark:border-neutral-800 flex flex-col bg-neutral-100 dark:bg-neutral-900 items-start justify-start gap-1 ${project._id === projectToBeDeleted ? "bg-red-600/20 dark:bg-red-600/20" : ""}`}>
                            <p className="text- flex items-center w-full justify-between text-neutral-900 font-semibold dark:text-neutral-100">
                                {index + 1}. {project.title}
                                <Dialog>
                                    <DialogTrigger>
                                        <Trash className="w-4 text-red-500 h-4 cursor-pointer" />
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Are you sure you want to delete this project?</DialogTitle>
                                            <DialogDescription>
                                                This action cannot be undone.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <DialogFooter>
                                            <div className="flex items-center gap-1">
                                                <DialogClose>
                                                    <Button variant="ghost" className="hover:cursor-pointer">Cancel</Button>
                                                </DialogClose>
                                                <DialogClose>
                                                    <Button onClick={() => handleDeleteProject(project._id)} className="bg-red-500 text-white hover:cursor-pointer hover:bg-red-600">Confirm</Button>
                                                </DialogClose>
                                            </div>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            </p>
                            <p className="text-xs text-neutral-600 dark:text-neutral-400">
                                {project.description}
                            </p>
                            <a href={project.url} target="_blank" className="text-xs text-indigo-600 flex items-center gap-1 dark:text-indigo-400 hover:cursor-pointer hover:underline">
                                <Link className="w-3 h-3" />
                                {project.url}
                            </a>
                        </div>
                    ))}
                    </div>
                    <div className="w-full p-3 flex flex-col items-start justify-start gap-1">
                        <p className="font-semibold text-xs">Add new project</p>
                        <div className="w-full flex flex-col items-start justify-start gap-2">
                            <input 
                                type="text"
                                value={projectTitle}
                                onChange={(e) => setProjectTitle(e.target.value)} 
                                placeholder="Project title" className="w-full text-xs placeholder:text-neutral-400 dark:placeholder:text-neutral-400/80 outline-none focus:border-neutral-500 dark:focus:border-neutral-600 shadow-sm rounded-md border border-neutral-200 dark:border-neutral-700 p-2" />
                            <textarea 
                                rows={4}
                                value={projectDescription}
                                onChange={(e) => setProjectDescription(e.target.value)} 
                                placeholder="Project description" className="w-full text-xs placeholder:text-neutral-400 dark:placeholder:text-neutral-400/80 outline-none focus:border-neutral-500 dark:focus:border-neutral-600 shadow-sm rounded-md border border-neutral-200 dark:border-neutral-700 p-2" />
                            <input 
                                type="text"
                                value={projectUrl}
                                onChange={(e) => setProjectUrl(e.target.value)} 
                                placeholder="Project URL" className="w-full text-xs placeholder:text-neutral-400 dark:placeholder:text-neutral-400/80 outline-none focus:border-neutral-500 dark:focus:border-neutral-600 shadow-sm rounded-md border border-neutral-200 dark:border-neutral-700 p-2" />
                        </div>
                        <div className="flex mt-2 items-center justify-center gap-1">
                            <Button variant={"ghost"} className="text-xs hover:cursor-pointer">Clear</Button>
                            <Button 
                                disabled={projectAddLoader}
                                className="text-xs bg-green-500 hover:cursor-pointer hover:bg-green-600 text-white" 
                                onClick={handleAddProject}>
                                    {projectAddLoader ? <Loader2 className="w-4 h-4 animate-spin" /> : "Add Project"}
                                </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* certifications */}
            <div className="p-3 w-[70%] rounded-md border border-neutral-200 dark:border-neutral-800 flex flex-col items-start justify-start gap-2">
                <p className="font-semibold text-sm flex items-center justify-center gap-1">
                    <FileCheck2 className="w-5 h-5" strokeWidth={3} />
                        Certifications
                    </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                    Add your certifications which will be displayed in your portfolio site
                </p>
                <div className="w-full flex flex-col items-start p-3 rounded-md border border-neutral-200 dark:border-neutral-800 justify-start gap-2">
                    <p className="font-semibold text-xs">Added Certifications</p>
                    <div className="w-full flex flex-col items-start justify-start p-3 rounded-md border border-neutral-200 dark:border-neutral-800 gap-2">
                        {context?.certifications.length === 0 ? (
                            <div className="flex text-red-400/80 items-center gap-1">
                                <FolderOpen className="w-4 h-4" />
                                No certifications added
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 items-start justify-start gap-2">
                            {context?.certifications.map((certification, index) => {
                                return (
                                    <div key={index} className={`flex p-3 w-full flex-col items-start justify-start ${certificateToBeDeleted === certification._id ? "bg-red-600/20 dark:bg-red-600/20" : ""}`}>
                                        <img
                                            src={getCertificationImage(certification.certificateSecureUrl)}
                                            className="w-64 h-auto"
                                            title="Certification"
                                        />
                                        <div className="flex items-center w-full justify-between mt-2 gap-1">
                                            <p className="text-sm font-semibold">Description</p>
                                            <Dialog>
                                                <DialogTrigger>
                                                    <button className="hover:cursor-pointer">
                                                        <Trash className="w-4 text-red-500 h-4" />
                                                    </button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>Delete Certification</DialogTitle>
                                                        <DialogDescription>
                                                            Delete your certification details
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    <DialogFooter>
                                                        <DialogClose>
                                                            <Button variant="ghost" className="hover:cursor-pointer">Cancel</Button>
                                                        </DialogClose>
                                                        <DialogClose>
                                                            <Button onClick={() => handleDeleteCertificate(certification._id)} className="bg-red-500 text-white hover:cursor-pointer hover:bg-red-600">Delete</Button>
                                                        </DialogClose>
                                                    </DialogFooter>
                                                </DialogContent>
                                            </Dialog>
                                        </div>
                                        <p className="text-xs">{certification.description}</p>
                                    </div>
                                )
                            })}
                            </div>
                        )}
                    </div>
                    <div className="w-full p-3 flex flex-col items-start justify-start gap-1">
                        <p className="font-semibold text-xs">Add new certificate</p>
                        <div className="w-full flex flex-col items-start justify-start gap-2">
                           <label htmlFor="cert-file" className="w-full text-xs p-4 flex flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800/50 cursor-pointer">
                                <UploadCloud className="w-6 h-6 text-neutral-500"/>
                                {certificateFile ? (
                                    <span className="font-semibold text-green-600">{certificateFile.name}</span>
                                ) : (
                                    <span className="text-neutral-500">Click to select certificate file here (.pdf)</span>
                                )}
                           </label>
                           <input id="cert-file" type="file" className="hidden" accept=".pdf" onChange={(e) => setCertificateFile(e.target.files ? e.target.files[0] : null)} />
                           <textarea
                                value={certificateDescription}
                                onChange={(e) => setCertificateDescription(e.target.value)}
                                placeholder="Certificate Description (e.g., 'Certified Kubernetes Administrator')"
                                className="w-full text-xs placeholder:text-neutral-400 dark:placeholder:text-neutral-400/80 outline-none focus:border-neutral-500 dark:focus:border-neutral-600 shadow-sm rounded-md border border-neutral-200 dark:border-neutral-700 p-2" />
                        </div>
                        <div className="flex mt-2 items-center justify-center gap-1">
                            <Button onClick={handleClearCertificateForm} variant={"ghost"} className="text-xs hover:cursor-pointer">Clear</Button>
                            <Button
                                disabled={certificateAddLoader}
                                className="text-xs bg-green-500 hover:cursor-pointer hover:bg-green-600 text-white"
                                onClick={handleAddCertificate}>
                                {certificateAddLoader ? <Loader2 className="w-4 h-4 animate-spin" /> : "Add Certificate"}
                            </Button>
                        </div>
                        </div>
                        </div>
                    </div>

                    <div className="p-3 w-full md:w-[calc(70%-1rem)] rounded-md border border-neutral-200 dark:border-neutral-800 flex flex-col items-start justify-start gap-2">
                <p className="font-semibold text-sm flex items-center justify-center gap-1">
                    <LayoutTemplate className="w-5 h-5" strokeWidth={3} />
                    Custom Sections
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                    Add custom content to your portfolio, like achievements, volunteering, etc.
                </p>
                <div className="w-full flex flex-col items-start justify-start gap-2">
                    <div className="text-sm flex flex-col items-start p-3 rounded-md border border-neutral-200 dark:border-neutral-800 w-full justify-start gap-2 text-neutral-800 dark:text-neutral-200">
                        <p className="font-semibold text-xs">Added sections</p>
                        {(!context?.customSections || context?.customSections.length === 0) && (
                            <div className="flex text-red-400/80 items-center gap-1">
                                <FolderOpen className="w-4 h-4" />
                                No custom sections added
                            </div>
                        )}
                        {context?.customSections?.map((section, index) => (
                            <div key={section._id || index} className={`w-full shadow-sm p-3 rounded-md border dark:border-neutral-800 flex bg-neutral-100 dark:bg-neutral-900 items-start justify-start gap-4 ${section._id === customSectionToBeDeleted ? "bg-red-600/20 dark:bg-red-600/20" : ""}`}>
                                {section.mediaSecureUrl && (
                                    <img src={getCloudinaryThumbnail(section.mediaSecureUrl, 150)} alt={section.title} className="w-24 h-24 object-cover rounded-md" />
                                )}
                                <div className="flex-1 flex flex-col">
                                    <div className="flex justify-between items-start">
                                        <p className="font-semibold text-neutral-900 dark:text-neutral-100">{section.title}</p>
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <button className="hover:cursor-pointer p-1 rounded-full hover:bg-red-500/10"><Trash className="w-4 h-4 text-red-500" /></button>
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>Delete Custom Section?</DialogTitle>
                                                    <DialogDescription>This action is permanent and cannot be undone.</DialogDescription>
                                                </DialogHeader>
                                                <DialogFooter>
                                                    <DialogClose asChild><Button variant="ghost" className="hover:cursor-pointer">Cancel</Button></DialogClose>
                                                    <DialogClose> 
                                                        <Button onClick={() => handleDeleteCustomSection(section._id)} className="bg-red-500 hover:cursor-pointer text-white hover:bg-red-600">Delete</Button>
                                                    </DialogClose>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                    <p className="text-xs mt-1 text-neutral-600 dark:text-neutral-400">{section.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Add New Custom Section */}
                    <div className="w-full p-3 flex flex-col items-start justify-start gap-1">
                        <p className="font-semibold text-xs">Add new custom section</p>
                        <div className="w-full flex flex-col items-start justify-start gap-2">
                           <input type="text" value={customSectionTitle} onChange={(e) => setCustomSectionTitle(e.target.value)} placeholder="Section Title" className="w-full text-xs placeholder:text-neutral-400 dark:placeholder:text-neutral-400/80 outline-none focus:border-neutral-500 dark:focus:border-neutral-600 shadow-sm rounded-md border border-neutral-200 dark:border-neutral-700 p-2" />
                           <textarea rows={3} value={customSectionDescription} onChange={(e) => setCustomSectionDescription(e.target.value)} placeholder="Section Description" className="w-full text-xs placeholder:text-neutral-400 dark:placeholder:text-neutral-400/80 outline-none focus:border-neutral-500 dark:focus:border-neutral-600 shadow-sm rounded-md border border-neutral-200 dark:border-neutral-700 p-2" />
                           <label htmlFor="custom-file" className="w-full text-xs p-4 flex items-center justify-center gap-2 rounded-md border-2 border-dashed border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800/50 cursor-pointer">
                               {customSectionFile ? (
                                   <img src={URL.createObjectURL(customSectionFile)} alt="Preview" className="w-20 h-20 object-cover rounded" />
                               ) : (
                                   <div className="flex flex-col items-center gap-2">
                                    <ImageIcon className="w-6 h-6 text-neutral-500"/>
                                    <span className="text-neutral-500">Add an optional image (.png, .jpg)</span>
                                   </div>
                               )}
                           </label>
                           <input id="custom-file" type="file" className="hidden" accept="image/*" onChange={(e) => setCustomSectionFile(e.target.files ? e.target.files[0] : null)} />
                        </div>
                        <div className="flex mt-2 items-center justify-center gap-1">
                            <Button onClick={handleClearCustomSectionForm} variant={"ghost"} className="text-xs hover:cursor-pointer">Clear</Button>
                            <Button disabled={customSectionAddLoader} className="text-xs bg-green-500 hover:cursor-pointer hover:bg-green-600 text-white" onClick={handleAddCustomSection}>
                                {customSectionAddLoader ? <Loader2 className="w-4 h-4 animate-spin" /> : "Add Section"}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
                </div>
            </div>
        </div>
  )
}