import { useState, useRef, useMemo, useEffect, useCallback } from 'react';
import {
  MapPin, Briefcase, Clock, Plus, BookOpen, Award, Link2, Upload,
  FileText, Download, Eye, Trash2, CheckCircle, Edit2, Save, Target,
  TrendingUp, AlertCircle, Sparkles, Camera, Image, User, RotateCcw
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LOCATIONS_LIST, ALL_SKILLS, CANDIDATES } from '../../data/mockData';
import type { WorkHistory, Education, Certification } from '../../types';
import { Avatar, ScoreRing, Tabs, TagInput, Modal, ProgressBar } from '../../components/ui';

interface ProfileSection {
  key: string;
  label: string;
  icon: string;
  description: string;
  maxScore: number;
  condition: () => number;
}

export function CandidateProfilePage() {
  const { currentUser, showToast } = useApp();
  const candidate = CANDIDATES.find(c => c.userId === currentUser?.id) || CANDIDATES[0];

  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [avatarModal, setAvatarModal] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarUploadProgress, setAvatarUploadProgress] = useState(0);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const [resumeModal, setResumeModal] = useState(false);
  const [selectedResume, setSelectedResume] = useState<{id: number; name: string; color: string; icon: string} | null>(null);
  const [resumePreview, setResumePreview] = useState(false);

  const [profileData, setProfileData] = useState({
    name: candidate.name,
    headline: candidate.headline,
    location: candidate.location,
    noticePeriod: candidate.noticePeriod,
    phone: candidate.phone,
    email: candidate.email,
    linkedIn: candidate.linkedIn || '',
    github: candidate.github || '',
    summary: candidate.summary,
    languages: candidate.languages,
  });

  const [workHistory, setWorkHistory] = useState<WorkHistory[]>(candidate.workHistory);
  const [education, setEducation] = useState<Education[]>(candidate.education);
  const [certifications, setCertifications] = useState<Certification[]>(candidate.certifications);
  const [skills, setSkills] = useState<string[]>(candidate.skills);

  const [uploadedResume, setUploadedResume] = useState({
    name: candidate.resumeName,
    size: '2.4 MB',
    uploadedAt: '2024-03-15',
    type: 'pdf'
  });

  const [experienceModal, setExperienceModal] = useState(false);
  const [editingExperience, setEditingExperience] = useState<WorkHistory | null>(null);
  const [experienceForm, setExperienceForm] = useState({
    title: '', company: '', location: '', from: '', to: '', current: false, description: '', skills: ''
  });

  const [educationModal, setEducationModal] = useState(false);
  const [editingEducation, setEditingEducation] = useState<Education | null>(null);
  const [educationForm, setEducationForm] = useState({
    degree: '', field: '', institution: '', from: '', to: '', grade: '', current: false
  });

  const [certificationModal, setCertificationModal] = useState(false);
  const [editingCertification, setEditingCertification] = useState<Certification | null>(null);
  const [certificationForm, setCertificationForm] = useState({
    name: '', issuer: '', year: '', url: ''
  });

  const templates = [
    { id: 1, name: 'Modern', color: 'from-blue-500 to-purple-600', icon: '📄' },
    { id: 2, name: 'Classic', color: 'from-gray-600 to-gray-800', icon: '📋' },
    { id: 3, name: 'Creative', color: 'from-pink-500 to-rose-600', icon: '🎨' },
    { id: 4, name: 'Tech', color: 'from-cyan-500 to-blue-600', icon: '💻' },
    { id: 5, name: 'Minimal', color: 'from-teal-500 to-emerald-600', icon: '📃' },
    { id: 6, name: 'Executive', color: 'from-amber-500 to-red-600', icon: '👔' },
  ];

  const sections: ProfileSection[] = useMemo(() => [
    {
      key: 'personal',
      label: 'Personal Information',
      icon: '👤',
      description: 'Basic contact details',
      maxScore: 15,
      condition: () => {
        const fields = [profileData.name, profileData.headline, profileData.location, profileData.phone, profileData.email];
        const filledCount = fields.filter(Boolean).length;
        return Math.round((filledCount / fields.length) * 100);
      }
    },
    {
      key: 'summary',
      label: 'Professional Summary',
      icon: '📝',
      description: `${profileData.summary.length} characters`,
      maxScore: 15,
      condition: () => {
        if (!profileData.summary) return 0;
        if (profileData.summary.length < 50) return 50;
        if (profileData.summary.length < 100) return 75;
        return 100;
      }
    },
    {
      key: 'experience',
      label: 'Work Experience',
      icon: '💼',
      description: `${workHistory.length} position(s)`,
      maxScore: 20,
      condition: () => {
        if (workHistory.length === 0) return 0;
        if (workHistory.length === 1) return 60;
        return 100;
      }
    },
    {
      key: 'education',
      label: 'Education',
      icon: '🎓',
      description: `${education.length} degree(s)`,
      maxScore: 15,
      condition: () => education.length > 0 ? 100 : 0
    },
    {
      key: 'skills',
      label: 'Skills',
      icon: '🛠️',
      description: `${skills.length} skill(s)`,
      maxScore: 15,
      condition: () => {
        if (skills.length === 0) return 0;
        if (skills.length < 3) return 30;
        if (skills.length < 5) return 60;
        if (skills.length < 8) return 80;
        return 100;
      }
    },
    {
      key: 'certifications',
      label: 'Certifications',
      icon: '🏆',
      description: `${certifications.length} certification(s)`,
      maxScore: 10,
      condition: () => {
        if (certifications.length === 0) return 0;
        if (certifications.length === 1) return 60;
        return 100;
      }
    },
    {
      key: 'resume',
      label: 'Resume',
      icon: '📄',
      description: uploadedResume.name || 'Not uploaded',
      maxScore: 10,
      condition: () => uploadedResume.name ? 100 : 0
    },
  ], [profileData, workHistory, education, skills, certifications, uploadedResume]);

  const profileCompleteness = useMemo(() => {
    const totalScore = sections.reduce((sum, section) => {
      return sum + (section.condition() * section.maxScore / 100);
    }, 0);
    return Math.round(totalScore);
  }, [sections]);

  const incompleteSections = useMemo(() => {
    return sections.filter(s => s.condition() < 100).map(s => ({
      ...s,
      currentScore: s.condition()
    }));
  }, [sections]);

  // Initialize from localStorage - eslint-disable-next-line react-hooks/set-state-in-effect
  const [initialized, setInitialized] = useState(false);
  
  useEffect(() => {
    const stored = localStorage.getItem('candidateProfile');
    if (stored && !initialized) {
      try {
        const data = JSON.parse(stored);
        if (data.profileData) setProfileData(data.profileData);
        if (data.workHistory) setWorkHistory(data.workHistory);
        if (data.education) setEducation(data.education);
        if (data.skills) setSkills(data.skills);
        if (data.certifications) setCertifications(data.certifications);
        if (data.uploadedResume) setUploadedResume(data.uploadedResume);
        setInitialized(true);
      } catch {
        console.error('Failed to load profile data');
      }
    }
  }, [initialized]);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    localStorage.setItem('candidateProfile', JSON.stringify({
      profileData, workHistory, education, skills, certifications, uploadedResume
    }));
  }, [profileData, workHistory, education, skills, certifications, uploadedResume]);

  // Load profile image lazily - eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);

  const handleAvatarClick = () => {
    setAvatarModal(true);
    avatarInputRef.current?.click();
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select an image file', 'warning');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('Image size must be less than 5MB', 'warning');
      return;
    }

    setAvatarFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAvatarUpload = () => {
    if (!avatarPreview) return;

    setAvatarUploadProgress(0);
    const interval = setInterval(() => {
      setAvatarUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setProfileImage(avatarPreview);
          localStorage.setItem('profileImage', avatarPreview);
          showToast('Profile photo updated!', 'success');
          setAvatarModal(false);
          setAvatarPreview(null);
          setAvatarFile(null);
          return 100;
        }
        return prev + 20;
      });
    }, 100);
  };

  const handleRemoveAvatar = () => {
    setProfileImage(null);
    localStorage.removeItem('profileImage');
    setAvatarModal(false);
    setAvatarPreview(null);
    setAvatarFile(null);
    showToast('Profile photo removed', 'info');
  };

  const handleAvatarDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleAvatarDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleAvatarDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select an image file', 'warning');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('Image size must be less than 5MB', 'warning');
      return;
    }

    setAvatarFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const simulateUpload = useCallback((fileName: string) => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploadedResume({
            name: fileName,
            size: `${(Math.random() * 3 + 0.5).toFixed(1)} MB`,
            uploadedAt: new Date().toISOString().split('T')[0],
            type: 'pdf'
          });
          showToast('Resume uploaded successfully!', 'success');
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  }, [showToast]);

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) simulateUpload(files[0].name);
  };
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) simulateUpload(e.target.files[0].name);
  };

  const openAddExperience = () => {
    setEditingExperience(null);
    setExperienceForm({ title: '', company: '', location: '', from: '', to: '', current: false, description: '', skills: '' });
    setExperienceModal(true);
  };

  const openEditExperience = (exp: WorkHistory) => {
    setEditingExperience(exp);
    setExperienceForm({
      title: exp.title, company: exp.company, location: exp.location,
      from: exp.from, to: exp.to, current: exp.current,
      description: exp.description, skills: exp.skills.join(', ')
    });
    setExperienceModal(true);
  };

  const handleSaveExperience = () => {
    if (!experienceForm.title || !experienceForm.company || !experienceForm.from) {
      showToast('Please fill in required fields', 'warning');
      return;
    }
    const newExp: WorkHistory = {
      id: editingExperience?.id || `exp-${Date.now()}`,
      title: experienceForm.title,
      company: experienceForm.company,
      location: experienceForm.location,
      from: experienceForm.from,
      to: experienceForm.to,
      current: experienceForm.current,
      description: experienceForm.description,
      skills: experienceForm.skills.split(',').map(s => s.trim()).filter(Boolean)
    };
    if (editingExperience) {
      setWorkHistory(prev => prev.map(e => e.id === editingExperience.id ? newExp : e));
      showToast('Experience updated!', 'success');
    } else {
      setWorkHistory(prev => [newExp, ...prev]);
      showToast('Experience added!', 'success');
    }
    setExperienceModal(false);
  };

  const openAddEducation = () => {
    setEditingEducation(null);
    setEducationForm({ degree: '', field: '', institution: '', from: '', to: '', grade: '', current: false });
    setEducationModal(true);
  };

  const openEditEducation = (edu: Education) => {
    setEditingEducation(edu);
    setEducationForm({
      degree: edu.degree, field: edu.field, institution: edu.institution,
      from: edu.from, to: edu.to, grade: edu.grade, current: edu.current
    });
    setEducationModal(true);
  };

  const handleSaveEducation = () => {
    if (!educationForm.degree || !educationForm.institution || !educationForm.from) {
      showToast('Please fill in required fields', 'warning');
      return;
    }
    const newEdu: Education = {
      id: editingEducation?.id || `edu-${Date.now()}`,
      degree: educationForm.degree,
      field: educationForm.field,
      institution: educationForm.institution,
      from: educationForm.from,
      to: educationForm.to,
      grade: educationForm.grade,
      current: educationForm.current
    };
    if (editingEducation) {
      setEducation(prev => prev.map(e => e.id === editingEducation.id ? newEdu : e));
      showToast('Education updated!', 'success');
    } else {
      setEducation(prev => [newEdu, ...prev]);
      showToast('Education added!', 'success');
    }
    setEducationModal(false);
  };

  const openAddCertification = () => {
    setEditingCertification(null);
    setCertificationForm({ name: '', issuer: '', year: '', url: '' });
    setCertificationModal(true);
  };

  const openEditCertification = (cert: Certification) => {
    setEditingCertification(cert);
    setCertificationForm({ name: cert.name, issuer: cert.issuer, year: cert.year, url: cert.url || '' });
    setCertificationModal(true);
  };

  const handleSaveCertification = () => {
    if (!certificationForm.name || !certificationForm.issuer || !certificationForm.year) {
      showToast('Please fill in required fields', 'warning');
      return;
    }
    const newCert: Certification = {
      id: editingCertification?.id || `cert-${Date.now()}`,
      name: certificationForm.name,
      issuer: certificationForm.issuer,
      year: certificationForm.year,
      url: certificationForm.url || undefined
    };
    if (editingCertification) {
      setCertifications(prev => prev.map(c => c.id === editingCertification.id ? newCert : c));
      showToast('Certification updated!', 'success');
    } else {
      setCertifications(prev => [...prev, newCert]);
      showToast('Certification added!', 'success');
    }
    setCertificationModal(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-500';
    if (score >= 50) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return { text: 'text-emerald-600', label: 'Complete' };
    if (score >= 50) return { text: 'text-amber-600', label: 'In Progress' };
    return { text: 'text-red-500', label: 'Incomplete' };
  };

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">Complete your profile to increase visibility</p>
        </div>
        <div className="flex items-center gap-3">
          {isEditing && (
            <button onClick={() => { showToast('Profile saved!', 'success'); setIsEditing(false); }} className="btn-primary flex items-center gap-2">
              <Save size={15}/> Save Changes
            </button>
          )}
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={isEditing ? 'btn-secondary' : 'btn-primary'}
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <div className="card p-6">
            <div className="flex items-start gap-5 flex-wrap">
              <div className="relative group">
                {profileImage ? (
                  <div 
                    className="relative cursor-pointer" 
                    onClick={handleAvatarClick}
                  >
                    <img 
                      src={profileImage} 
                      alt={profileData.name}
                      className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                    <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Camera size={24} className="text-white"/>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center text-white shadow-md">
                      <Camera size={14}/>
                    </div>
                  </div>
                ) : (
                  <div 
                    className="relative cursor-pointer group"
                    onClick={handleAvatarClick}
                  >
                    <Avatar name={profileData.name} size="xl"/>
                    <div className="absolute inset-0 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-full">
                      <Camera size={24} className="text-white"/>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center text-white shadow-md">
                      <Camera size={14}/>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="form-label text-xs">Full Name *</label>
                        <input value={profileData.name} onChange={e => setProfileData(p => ({...p, name: e.target.value}))} className="form-input"/>
                      </div>
                      <div>
                        <label className="form-label text-xs">Headline *</label>
                        <input value={profileData.headline} onChange={e => setProfileData(p => ({...p, headline: e.target.value}))} className="form-input" placeholder="e.g. Senior Developer"/>
                      </div>
                      <div>
                        <label className="form-label text-xs">Location *</label>
                        <select value={profileData.location} onChange={e => setProfileData(p => ({...p, location: e.target.value}))} className="form-select">
                          {LOCATIONS_LIST.map(l => <option key={l}>{l}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="form-label text-xs">Notice Period *</label>
                        <select value={profileData.noticePeriod} onChange={e => setProfileData(p => ({...p, noticePeriod: e.target.value}))} className="form-select">
                          <option>Immediate</option>
                          <option>15 days</option>
                          <option>30 days</option>
                          <option>60 days</option>
                          <option>90 days</option>
                        </select>
                      </div>
                      <div>
                        <label className="form-label text-xs">Phone *</label>
                        <input value={profileData.phone} onChange={e => setProfileData(p => ({...p, phone: e.target.value}))} className="form-input"/>
                      </div>
                      <div>
                        <label className="form-label text-xs">Email *</label>
                        <input value={profileData.email} onChange={e => setProfileData(p => ({...p, email: e.target.value}))} className="form-input"/>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="form-label text-xs">LinkedIn</label>
                        <input value={profileData.linkedIn} onChange={e => setProfileData(p => ({...p, linkedIn: e.target.value}))} className="form-input" placeholder="linkedin.com/in/..."/>
                      </div>
                      <div>
                        <label className="form-label text-xs">GitHub</label>
                        <input value={profileData.github} onChange={e => setProfileData(p => ({...p, github: e.target.value}))} className="form-input" placeholder="github.com/..."/>
                      </div>
                    </div>
                    <div>
                      <label className="form-label text-xs">Professional Summary</label>
                      <textarea value={profileData.summary} onChange={e => setProfileData(p => ({...p, summary: e.target.value}))} className="form-input resize-none" rows={3} placeholder="Describe your professional background..."/>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="font-display font-bold text-2xl text-gray-900">{profileData.name}</h2>
                    <p className="text-brand-600 text-base font-semibold mt-0.5">{profileData.headline}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-2">
                      <span className="flex items-center gap-1.5"><MapPin size={13}/>{profileData.location}</span>
                      <span className="flex items-center gap-1.5"><Briefcase size={13}/>{workHistory.length} experiences</span>
                      <span className="flex items-center gap-1.5"><Clock size={13}/>{profileData.noticePeriod}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <span className="badge badge-green">₹{candidate.currentCTC}L Current</span>
                      <span className="badge badge-brand">₹{candidate.expectedCTC}L Expected</span>
                      <span className={`badge ${candidate.isAvailable ? 'badge-green' : 'badge-yellow'}`}>
                        {candidate.isAvailable ? 'Available' : 'Not Available'}
                      </span>
                    </div>
                  </>
                )}
              </div>
              <div className="text-center flex-shrink-0">
                <ScoreRing score={profileCompleteness} size={70} label="Score"/>
              </div>
            </div>
          </div>
{/* 
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Target size={18}/>Profile Completeness
              </h3>
              <span className={`text-sm font-bold ${profileCompleteness === 100 ? 'text-emerald-600' : 'text-brand-600'}`}>
                {profileCompleteness}%
              </span>
            </div>
            <div className="space-y-4">
              {sections.map(section => {
                const score = section.condition();
                const status = getScoreLabel(score);
                return (
                  <div key={section.key} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                      {section.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm text-gray-900">{section.label}</span>
                        <span className={`text-xs font-medium ${status.text}`}>{status.label}</span>
                      </div>
                      <ProgressBar value={score} color={getScoreColor(score)}/>
                      <p className="text-xs text-gray-500 mt-1">{section.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            {profileCompleteness < 100 && (
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-xl">
                <div className="flex items-start gap-2">
                  <AlertCircle size={16} className="text-blue-600 flex-shrink-0 mt-0.5"/>
                  <p className="text-sm text-blue-700">
                    Complete all sections to maximize your profile visibility to recruiters!
                  </p>
                </div>
              </div>
            )}
          </div> */}
        </div>

        <div className="space-y-5">
          <div className="card p-5 bg-gradient-to-br from-brand-600 to-brand-700 text-white">
            <div className="text-center">
              <p className="text-brand-200 text-sm mb-2">Profile Score</p>
              <p className="font-display font-bold text-5xl">{profileCompleteness}%</p>
              {profileCompleteness === 100 ? (
                <div className="mt-3 flex items-center justify-center gap-2 text-emerald-200">
                  <CheckCircle size={18}/>Profile Complete!
                </div>
              ) : (
                <p className="text-brand-200 text-xs mt-2">{100 - profileCompleteness}% remaining</p>
              )}
            </div>
            <div className="mt-4">
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full transition-all" style={{ width: `${profileCompleteness}%` }}/>
              </div>
            </div>
          </div>

          {/* {incompleteSections.length > 0 && (
            <div className="card p-5">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <TrendingUp size={18}/>Complete Your Profile
              </h3>
              <div className="space-y-2">
                {incompleteSections.slice(0, 4).map(section => (
                  <button
                    key={section.key}
                    onClick={() => {
                      if (section.key === 'experience') openAddExperience();
                      else if (section.key === 'education') openAddEducation();
                      else if (section.key === 'certifications') openAddCertification();
                      else if (section.key === 'resume') setActiveTab('resume');
                      else setIsEditing(true);
                    }}
                    className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-brand-300 hover:bg-brand-50 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-lg">
                        {section.icon}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm text-gray-900">{section.label}</p>
                        <p className="text-xs text-gray-500">+{section.maxScore}% to score</p>
                      </div>
                      <Sparkles size={16} className="text-brand-500"/>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )} */}
        </div>
      </div>

      <div className="card">
        <Tabs
          tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'experience', label: 'Experience' },
            { id: 'education', label: 'Education' },
            { id: 'skills', label: 'Skills' },
            { id: 'certifications', label: 'Certifications' },
            { id: 'resume', label: 'Resume' }
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        <div className="p-5">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Professional Summary</h4>
                  <p className="text-sm text-gray-600">{profileData.summary || 'Not provided'}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Contact Information</h4>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-gray-500">Email:</span> {profileData.email}</p>
                    <p><span className="text-gray-500">Phone:</span> {profileData.phone}</p>
                    <p><span className="text-gray-500">Location:</span> {profileData.location}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Skills ({skills.length})</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map(s => (
                    <span key={s} className="px-3 py-1.5 bg-brand-50 text-brand-700 border border-brand-200 rounded-full text-sm font-medium">
                      {s}
                    </span>
                  ))}
                  {skills.length === 0 && <span className="text-gray-400 text-sm">No skills added yet</span>}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button onClick={openAddExperience} className="btn-primary btn-sm flex items-center gap-1.5">
                  <Plus size={12}/>Add Experience
                </button>
              </div>
              {workHistory.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl">
                  <div className="text-4xl mb-3">💼</div>
                  <h3 className="font-bold text-gray-900">No work experience</h3>
                  <p className="text-sm text-gray-500 mt-1 mb-4">Add your work history</p>
                  <button onClick={openAddExperience} className="btn-primary">Add Experience</button>
                </div>
              ) : (
                workHistory.map(w => (
                  <div key={w.id} className="flex gap-4 p-4 border border-gray-200 rounded-xl hover:border-brand-200 transition-colors">
                    <div className="w-11 h-11 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-500">
                      <Briefcase size={18}/>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-gray-900">{w.title}</h4>
                          <p className="text-brand-600 font-semibold text-sm">{w.company}</p>
                          <p className="text-xs text-gray-400">{w.from} – {w.current ? 'Present' : w.to} · {w.location}</p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => openEditExperience(w)} className="btn-icon text-gray-400 hover:text-brand-600">
                            <Edit2 size={14}/>
                          </button>
                          <button onClick={() => { setWorkHistory(prev => prev.filter(e => e.id !== w.id)); showToast('Experience removed'); }} className="btn-icon text-gray-400 hover:text-red-600">
                            <Trash2 size={14}/>
                          </button>
                          {w.current && <span className="badge badge-green text-xs">Current</span>}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">{w.description}</p>
                      {w.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {w.skills.map(s => <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{s}</span>)}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'education' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button onClick={openAddEducation} className="btn-primary btn-sm flex items-center gap-1.5">
                  <Plus size={12}/>Add Education
                </button>
              </div>
              {education.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl">
                  <div className="text-4xl mb-3">🎓</div>
                  <h3 className="font-bold text-gray-900">No education added</h3>
                  <p className="text-sm text-gray-500 mt-1 mb-4">Add your educational background</p>
                  <button onClick={openAddEducation} className="btn-primary">Add Education</button>
                </div>
              ) : (
                education.map(e => (
                  <div key={e.id} className="flex gap-4 p-4 border border-gray-200 rounded-xl hover:border-brand-200 transition-colors">
                    <div className="w-11 h-11 bg-orange-50 border border-orange-100 rounded-xl flex items-center justify-center text-orange-500">
                      <BookOpen size={18}/>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-gray-900">{e.degree}{e.field && ` in ${e.field}`}</h4>
                          <p className="text-brand-600 font-semibold text-sm">{e.institution}</p>
                          <div className="flex gap-3 text-xs text-gray-400 mt-1">
                            <span>{e.from} – {e.to}</span>
                            {e.grade && <span className="font-bold text-emerald-600">{e.grade}</span>}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => openEditEducation(e)} className="btn-icon text-gray-400 hover:text-brand-600"><Edit2 size={14}/></button>
                          <button onClick={() => { setEducation(prev => prev.filter(ed => ed.id !== e.id)); showToast('Education removed'); }} className="btn-icon text-gray-400 hover:text-red-600"><Trash2 size={14}/></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-4">
              <div>
                <label className="form-label">Your Skills</label>
                <div className="flex flex-wrap gap-2 mb-4">
                  {skills.map(s => (
                    <span key={s} className="flex items-center gap-1.5 text-sm font-semibold bg-brand-50 text-brand-700 border border-brand-200 px-3 py-1.5 rounded-full">
                      {s}
                      <button onClick={() => setSkills(p => p.filter(x => x !== s))} className="text-brand-400 hover:text-red-500">×</button>
                    </span>
                  ))}
                </div>
                <TagInput tags={[]} onChange={newSkills => setSkills(p => [...new Set([...p, ...newSkills])])} placeholder="Type and press Enter..."/>
              </div>
              <div>
                <p className="form-label">Suggested Skills</p>
                <div className="flex flex-wrap gap-2">
                  {ALL_SKILLS.filter(s => !skills.includes(s)).slice(0, 15).map(s => (
                    <button key={s} onClick={() => setSkills(p => [...p, s])} className="text-xs border border-gray-200 hover:border-brand-400 hover:bg-brand-50 text-gray-500 px-2.5 py-1 rounded-full transition-colors">
                      + {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'certifications' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button onClick={openAddCertification} className="btn-primary btn-sm flex items-center gap-1.5">
                  <Plus size={12}/>Add Certification
                </button>
              </div>
              {certifications.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl">
                  <div className="text-4xl mb-3">🏆</div>
                  <h3 className="font-bold text-gray-900">No certifications</h3>
                  <p className="text-sm text-gray-500 mt-1 mb-4">Add professional certifications</p>
                  <button onClick={openAddCertification} className="btn-primary">Add Certification</button>
                </div>
              ) : (
                certifications.map(cert => (
                  <div key={cert.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-brand-200 transition-colors">
                    <div className="w-11 h-11 bg-amber-50 border border-amber-100 rounded-xl flex items-center justify-center text-amber-500">
                      <Award size={18}/>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900">{cert.name}</h4>
                      <p className="text-sm text-gray-500">{cert.issuer} · {cert.year}</p>
                    </div>
                    <div className="flex gap-2">
                      {cert.url && <a href={cert.url} target="_blank" rel="noopener noreferrer" className="btn-icon text-gray-400 hover:text-brand-600"><Link2 size={14}/></a>}
                      <button onClick={() => openEditCertification(cert)} className="btn-icon text-gray-400 hover:text-brand-600"><Edit2 size={14}/></button>
                      <button onClick={() => { setCertifications(prev => prev.filter(c => c.id !== cert.id)); showToast('Certification removed'); }} className="btn-icon text-gray-400 hover:text-red-600"><Trash2 size={14}/></button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'resume' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-brand-50 to-purple-50 border border-brand-200 rounded-xl p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center text-3xl">📄</div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{uploadedResume.name}</h3>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1"><FileText size={14}/>{uploadedResume.size}</span>
                        <span>PDF</span>
                        <span>Updated: {new Date(uploadedResume.uploadedAt).toLocaleDateString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setSelectedResume(uploadedResume as any); setResumePreview(true); }} className="btn-secondary btn-sm flex items-center gap-1.5"><Eye size={14}/>Preview</button>
                    <button onClick={() => showToast('Resume downloaded!', 'info')} className="btn-secondary btn-sm flex items-center gap-1.5"><Download size={14}/>Download</button>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-4">Upload New Resume</h3>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${isDragging ? 'border-brand-500 bg-brand-50' : 'border-gray-300 hover:border-brand-400'}`}
                >
                  <input type="file" ref={fileInputRef} onChange={handleFileSelect} accept=".pdf,.doc,.docx" className="hidden"/>
                  <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Upload size={32} className="text-brand-600"/>
                  </div>
                  <p className="text-lg font-semibold text-gray-900 mb-2">Drag & drop your resume</p>
                  <p className="text-sm text-gray-500 mb-4">or</p>
                  <button onClick={() => fileInputRef.current?.click()} className="btn-primary">Browse Files</button>
                  <p className="text-xs text-gray-400 mt-4">PDF, DOC, DOCX (Max 5MB)</p>
                </div>

                {uploadProgress > 0 && uploadProgress < 100 && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">Uploading...</span>
                      <span className="font-medium text-brand-600">{uploadProgress}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-600 rounded-full transition-all" style={{ width: `${uploadProgress}%` }}/>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900">Resume Builder</h3>
                  <button onClick={() => setResumeModal(true)} className="btn-secondary btn-sm flex items-center gap-1.5">
                    <Edit2 size={14}/>Create New Resume
                  </button>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                  {templates.map(t => (
                    <button
                      key={t.id}
                      onClick={() => { setSelectedResume(t); setResumeModal(true); }}
                      className="rounded-xl overflow-hidden border-2 border-gray-200 hover:border-brand-400 transition-all hover:shadow-md"
                    >
                      <div className={`bg-gradient-to-br ${t.color} h-16 flex items-center justify-center text-2xl text-white`}>
                        {t.icon}
                      </div>
                      <div className="bg-white py-2 text-xs font-medium text-gray-700 text-center">
                        {t.name}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-emerald-600 flex-shrink-0 mt-0.5"/>
                  <div>
                    <p className="font-bold text-emerald-800">ATS Optimization Tips</p>
                    <ul className="text-sm text-emerald-700 mt-2 space-y-1">
                      <li>• Use standard section headings</li>
                      <li>• Include keywords from job descriptions</li>
                      <li>• Avoid tables and graphics</li>
                      <li>• Use clean fonts (Arial, Calibri)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Experience Modal */}
      <Modal open={experienceModal} onClose={() => setExperienceModal(false)} title={editingExperience ? 'Edit Experience' : 'Add Experience'} size="lg"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setExperienceModal(false)} className="btn-secondary">Cancel</button>
          <button onClick={handleSaveExperience} className="btn-primary flex items-center gap-2"><Save size={14}/>Save</button>
        </div>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Job Title *</label><input value={experienceForm.title} onChange={e => setExperienceForm(p => ({...p, title: e.target.value}))} className="form-input" placeholder="e.g. Senior Developer"/></div>
            <div><label className="form-label">Company *</label><input value={experienceForm.company} onChange={e => setExperienceForm(p => ({...p, company: e.target.value}))} className="form-input" placeholder="Company name"/></div>
          </div>
          <div><label className="form-label">Location</label><input value={experienceForm.location} onChange={e => setExperienceForm(p => ({...p, location: e.target.value}))} className="form-input" placeholder="City, Country"/></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Start Date *</label><input type="month" value={experienceForm.from} onChange={e => setExperienceForm(p => ({...p, from: e.target.value}))} className="form-input"/></div>
            <div><label className="form-label">End Date</label><input type="month" value={experienceForm.to} onChange={e => setExperienceForm(p => ({...p, to: e.target.value}))} className="form-input" disabled={experienceForm.current}/></div>
          </div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={experienceForm.current} onChange={e => setExperienceForm(p => ({...p, current: e.target.checked}))} className="accent-brand-600"/><span className="text-sm">Currently working here</span></label>
          <div><label className="form-label">Description</label><textarea value={experienceForm.description} onChange={e => setExperienceForm(p => ({...p, description: e.target.value}))} className="form-input resize-none" rows={3} placeholder="Describe your responsibilities..."/></div>
          <div><label className="form-label">Skills (comma separated)</label><input value={experienceForm.skills} onChange={e => setExperienceForm(p => ({...p, skills: e.target.value}))} className="form-input" placeholder="React, TypeScript, Node.js"/></div>
        </div>
      </Modal>

      {/* Education Modal */}
      <Modal open={educationModal} onClose={() => setEducationModal(false)} title={editingEducation ? 'Edit Education' : 'Add Education'} size="lg"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setEducationModal(false)} className="btn-secondary">Cancel</button>
          <button onClick={handleSaveEducation} className="btn-primary flex items-center gap-2"><Save size={14}/>Save</button>
        </div>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Degree *</label><input value={educationForm.degree} onChange={e => setEducationForm(p => ({...p, degree: e.target.value}))} className="form-input" placeholder="e.g. B.Tech"/></div>
            <div><label className="form-label">Field of Study</label><input value={educationForm.field} onChange={e => setEducationForm(p => ({...p, field: e.target.value}))} className="form-input" placeholder="e.g. Computer Science"/></div>
          </div>
          <div><label className="form-label">Institution *</label><input value={educationForm.institution} onChange={e => setEducationForm(p => ({...p, institution: e.target.value}))} className="form-input" placeholder="University name"/></div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="form-label">Start Year *</label><input value={educationForm.from} onChange={e => setEducationForm(p => ({...p, from: e.target.value}))} className="form-input" placeholder="2015"/></div>
            <div><label className="form-label">End Year</label><input value={educationForm.to} onChange={e => setEducationForm(p => ({...p, to: e.target.value}))} className="form-input" placeholder="2019" disabled={educationForm.current}/></div>
            <div><label className="form-label">Grade</label><input value={educationForm.grade} onChange={e => setEducationForm(p => ({...p, grade: e.target.value}))} className="form-input" placeholder="8.5 CGPA"/></div>
          </div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={educationForm.current} onChange={e => setEducationForm(p => ({...p, current: e.target.checked}))} className="accent-brand-600"/><span className="text-sm">Currently studying</span></label>
        </div>
      </Modal>

      {/* Certification Modal */}
      <Modal open={certificationModal} onClose={() => setCertificationModal(false)} title={editingCertification ? 'Edit Certification' : 'Add Certification'} size="md"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setCertificationModal(false)} className="btn-secondary">Cancel</button>
          <button onClick={handleSaveCertification} className="btn-primary flex items-center gap-2"><Save size={14}/>Save</button>
        </div>}>
        <div className="space-y-4">
          <div><label className="form-label">Certification Name *</label><input value={certificationForm.name} onChange={e => setCertificationForm(p => ({...p, name: e.target.value}))} className="form-input" placeholder="e.g. AWS Solutions Architect"/></div>
          <div><label className="form-label">Issuing Organization *</label><input value={certificationForm.issuer} onChange={e => setCertificationForm(p => ({...p, issuer: e.target.value}))} className="form-input" placeholder="e.g. Amazon Web Services"/></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Year *</label><input value={certificationForm.year} onChange={e => setCertificationForm(p => ({...p, year: e.target.value}))} className="form-input" placeholder="2024"/></div>
            <div><label className="form-label">Credential URL</label><input value={certificationForm.url} onChange={e => setCertificationForm(p => ({...p, url: e.target.value}))} className="form-input" placeholder="https://..."/></div>
          </div>
        </div>
      </Modal>

      {/* Resume Preview Modal */}
      <Modal open={resumePreview} onClose={() => setResumePreview(false)} title="Resume Preview" size="xl"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setResumePreview(false)} className="btn-secondary">Close</button>
          <button onClick={() => showToast('Resume downloaded!')} className="btn-primary flex items-center gap-2"><Download size={14}/>Download</button>
        </div>}>
        {selectedResume && (
          <div className="bg-white border rounded-xl overflow-hidden">
            <div className="bg-gradient-to-r from-brand-600 to-brand-700 p-6 text-white">
              <div className="flex items-center gap-4">
                <Avatar name={profileData.name} size="lg"/>
                <div>
                  <h2 className="text-xl font-bold">{profileData.name}</h2>
                  <p className="text-brand-100">{profileData.headline}</p>
                  <div className="flex gap-4 mt-2 text-sm text-brand-100">
                    <span>{profileData.email}</span>
                    <span>{profileData.phone}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-bold text-gray-900 border-b pb-2 mb-3">Professional Summary</h3>
                <p className="text-sm text-gray-600">{profileData.summary}</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 border-b pb-2 mb-3">Experience</h3>
                {workHistory.map(w => (
                  <div key={w.id} className="mb-4">
                    <div className="flex justify-between">
                      <h4 className="font-semibold text-gray-900">{w.title}</h4>
                      <span className="text-sm text-gray-500">{w.from} - {w.current ? 'Present' : w.to}</span>
                    </div>
                    <p className="text-sm text-brand-600">{w.company}</p>
                    <p className="text-sm text-gray-600 mt-1">{w.description}</p>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 border-b pb-2 mb-3">Skills</h3>
                <div className="flex flex-wrap gap-2">{skills.map(s => <span key={s} className="text-sm bg-gray-100 px-3 py-1 rounded-full">{s}</span>)}</div>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 border-b pb-2 mb-3">Education</h3>
                {education.map(e => (
                  <div key={e.id}>
                    <h4 className="font-semibold text-gray-900">{e.degree}{e.field && ` in ${e.field}`}</h4>
                    <p className="text-sm text-brand-600">{e.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Template Selection Modal */}
      <Modal open={resumeModal} onClose={() => setResumeModal(false)} title="Create New Resume" size="lg"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setResumeModal(false)} className="btn-secondary">Cancel</button>
          <button onClick={() => { setResumeModal(false); showToast('Opening resume builder...'); }} className="btn-primary flex items-center gap-2"><Edit2 size={14}/>Start Building</button>
        </div>}>
        <div className="space-y-4">
          <p className="text-sm text-gray-500">Select a template to create your professional resume</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {templates.map(t => (
              <button
                key={t.id}
                onClick={() => setSelectedResume(t)}
                className={`rounded-xl overflow-hidden border-2 transition-all ${selectedResume?.id === t.id ? 'border-brand-500 ring-2 ring-brand-200' : 'border-gray-200 hover:border-brand-300'}`}
              >
                <div className={`bg-gradient-to-br ${t.color} h-24 flex items-center justify-center text-3xl text-white`}>{t.icon}</div>
                <div className="bg-white py-2 text-sm font-medium text-gray-700 text-center">{t.name}</div>
              </button>
            ))}
          </div>
        </div>
      </Modal>

      {/* Profile Photo Modal */}
      <Modal open={avatarModal} onClose={() => { setAvatarModal(false); setAvatarPreview(null); setAvatarFile(null); }} title="Update Profile Photo" size="md"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => { setAvatarModal(false); setAvatarPreview(null); setAvatarFile(null); }} className="btn-secondary">Cancel</button>
          {profileImage && (
            <button onClick={handleRemoveAvatar} className="btn-danger flex items-center gap-2">
              <Trash2 size={14}/>Remove
            </button>
          )}
          {avatarPreview && (
            <button onClick={handleAvatarUpload} className="btn-primary flex items-center gap-2">
              <CheckCircle size={14}/>Save Photo
            </button>
          )}
        </div>}>
        <div className="space-y-4">
          <input
            type="file"
            ref={avatarInputRef}
            accept="image/*"
            onChange={handleAvatarFileChange}
            className="hidden"
          />
          
          <div className="text-center">
            {avatarPreview ? (
              <div className="relative inline-block">
                <img 
                  src={avatarPreview} 
                  alt="Preview" 
                  className="w-40 h-40 rounded-full object-cover border-4 border-brand-200 shadow-lg mx-auto"
                />
                <button 
                  onClick={() => avatarInputRef.current?.click()}
                  className="absolute bottom-0 right-0 w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-brand-700 transition-colors"
                >
                  <RotateCcw size={16}/>
                </button>
              </div>
            ) : profileImage ? (
              <div className="relative inline-block">
                <img 
                  src={profileImage} 
                  alt="Current" 
                  className="w-40 h-40 rounded-full object-cover border-4 border-brand-200 shadow-lg mx-auto"
                />
                <div className="mt-4 text-sm text-gray-500">Current Photo</div>
              </div>
            ) : (
              <div className="w-40 h-40 rounded-full bg-gray-100 border-4 border-dashed border-gray-300 flex items-center justify-center mx-auto">
                <User size={48} className="text-gray-400"/>
              </div>
            )}
          </div>

          {!avatarPreview && (
            <div
              onDragOver={handleAvatarDragOver}
              onDragLeave={handleAvatarDragLeave}
              onDrop={handleAvatarDrop}
              onClick={() => avatarInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${isDragging ? 'border-brand-500 bg-brand-50' : 'border-gray-300 hover:border-brand-400 hover:bg-gray-50'}`}
            >
              <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Image size={24} className="text-brand-600"/>
              </div>
              <p className="font-medium text-gray-900 mb-1">Drop your photo here</p>
              <p className="text-sm text-gray-500 mb-3">or click to browse</p>
              <button onClick={(e) => { e.stopPropagation(); avatarInputRef.current?.click(); }} className="btn-primary btn-sm">
                Choose File
              </button>
            </div>
          )}

          {avatarFile && (
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 truncate max-w-[200px]">{avatarFile.name}</span>
                <span className="text-gray-400">{(avatarFile.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
            </div>
          )}

          {avatarPreview && avatarUploadProgress > 0 && avatarUploadProgress < 100 && (
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">Uploading...</span>
                <span className="font-medium text-brand-600">{avatarUploadProgress}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-brand-600 rounded-full transition-all" style={{ width: `${avatarUploadProgress}%` }}/>
              </div>
            </div>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
            <div className="flex items-start gap-2">
              <AlertCircle size={16} className="text-blue-600 flex-shrink-0 mt-0.5"/>
              <div className="text-sm text-blue-700">
                <p className="font-medium">Photo Requirements</p>
                <p className="mt-1">• Supported formats: JPG, PNG, WebP</p>
                <p>• Maximum file size: 5MB</p>
                <p>• Recommended: Square image for best results</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <CheckCircle size={14} className="text-emerald-500"/>
              <span>HD Quality</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle size={14} className="text-emerald-500"/>
              <span>Auto Crop</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle size={14} className="text-emerald-500"/>
              <span>Secure</span>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
