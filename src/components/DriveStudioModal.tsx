import { ChangeEvent, useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertTriangle,
  Check,
  Edit3,
  ExternalLink,
  FileText,
  FolderOpen,
  ImagePlus,
  Loader2,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  type DriveFileItem,
  deleteDriveFiles,
  fetchDriveImageObjectUrl,
  listDriveFiles,
  renameDriveFile,
  uploadDriveFile,
} from '../lib/googleDriveApi';
import {
  getAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from '../lib/googleDriveAuth';
import type { GalleryCategoryId, GalleryItem } from '../config/salonData';
import { GoogleSignInButton } from './GoogleSignInButton';

interface DriveStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportToGallery: (item: GalleryItem) => void;
  importedDriveIds: Set<string>;
}

type PendingMutation =
  | { type: 'delete'; files: DriveFileItem[] }
  | { type: 'rename'; file: DriveFileItem; nextName: string }
  | { type: 'upload'; file: File };

const GALLERY_CATEGORY_OPTIONS: {
  id: Exclude<GalleryCategoryId, 'all'>;
  label: string;
}[] = [
  { id: 'interiors', label: 'Salon Interiors' },
  { id: 'hair', label: 'Hair Transformations' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'bridal', label: 'Bridal Looks' },
  { id: 'beauty', label: 'Beauty Treatments' },
];

function formatFileSize(bytesStr?: string): string {
  if (!bytesStr) return '';
  const bytes = Number(bytesStr);
  if (Number.isNaN(bytes) || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function DriveStudioModal({
  isOpen,
  onClose,
  onImportToGallery,
  importedDriveIds,
}: DriveStudioModalProps) {
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [imagesOnly, setImagesOnly] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [importCategory, setImportCategory] =
    useState<Exclude<GalleryCategoryId, 'all'>>('bridal');
  const [importingId, setImportingId] = useState<string | null>(null);

  const [renameTarget, setRenameTarget] = useState<DriveFileItem | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [pendingMutation, setPendingMutation] = useState<PendingMutation | null>(null);
  const [mutating, setMutating] = useState(false);

  const loadFiles = useCallback(async () => {
    const token = await getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      return;
    }

    setLoadingFiles(true);
    setErrorMsg(null);
    try {
      const items = await listDriveFiles(token, {
        query: searchQuery,
        imagesOnly,
      });
      setFiles(items);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to load Google Drive files.';
      setErrorMsg(message);
      if (message.toLowerCase().includes('401') || message.toLowerCase().includes('invalid')) {
        setNeedsAuth(true);
      }
    } finally {
      setLoadingFiles(false);
    }
  }, [imagesOnly, searchQuery]);

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser) => {
        setUser(authedUser);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setNeedsAuth(true);
        setFiles([]);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (isOpen && !needsAuth) {
      loadFiles();
    }
  }, [isOpen, needsAuth, loadFiles]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !pendingMutation && !renameTarget) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose, pendingMutation, renameTarget]);

  if (!isOpen) return null;

  const handleLogin = async () => {
    setIsSigningIn(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const result = await googleSignIn();
      setUser(result.user);
      setNeedsAuth(false);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Google sign-in was cancelled or failed.'
      );
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setNeedsAuth(true);
    setFiles([]);
    setStatusMsg(null);
    setErrorMsg(null);
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    e.target.value = '';
    if (!selected) return;
    setPendingMutation({ type: 'upload', file: selected });
  };

  const handleImportImage = async (file: DriveFileItem) => {
    const token = await getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      return;
    }

    setImportingId(file.id);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const objectUrl = await fetchDriveImageObjectUrl(token, file.id);
      const selectedCat =
        GALLERY_CATEGORY_OPTIONS.find((c) => c.id === importCategory) ??
        GALLERY_CATEGORY_OPTIONS[0];
      const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');

      const galleryItem: GalleryItem = {
        id: `drive-${file.id}`,
        title: cleanTitle || 'Salon Portfolio Photograph',
        category: selectedCat.id,
        categoryLabel: selectedCat.label,
        caption: `Authentic salon photography imported from Google Drive (${file.name}).`,
        image: objectUrl,
        aspectClass: 'aspect-[4/3]',
        isIllustrative: false,
      };

      onImportToGallery(galleryItem);
      setStatusMsg(`Added "${file.name}" to the ${selectedCat.label} gallery.`);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Could not import image from Google Drive.'
      );
    } finally {
      setImportingId(null);
    }
  };

  const executePendingMutation = async () => {
    if (!pendingMutation) return;
    const token = await getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      setPendingMutation(null);
      return;
    }

    setMutating(true);
    setErrorMsg(null);
    setStatusMsg(null);

    try {
      if (pendingMutation.type === 'delete') {
        const ids = pendingMutation.files.map((f) => f.id);
        await deleteDriveFiles(token, ids);
        setStatusMsg(
          `Deleted ${pendingMutation.files.length} file${
            pendingMutation.files.length > 1 ? 's' : ''
          } from Google Drive.`
        );
      } else if (pendingMutation.type === 'rename') {
        await renameDriveFile(token, pendingMutation.file.id, pendingMutation.nextName);
        setStatusMsg(`Renamed "${pendingMutation.file.name}" to "${pendingMutation.nextName}".`);
      } else if (pendingMutation.type === 'upload') {
        const uploaded = await uploadDriveFile(token, pendingMutation.file);
        setStatusMsg(`Uploaded "${uploaded.name}" to Google Drive.`);
      }

      setPendingMutation(null);
      setRenameTarget(null);
      await loadFiles();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Operation failed.');
    } finally {
      setMutating(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Google Drive Salon Media Studio"
      className="fixed inset-0 z-50 bg-[#0B0B0C]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div className="w-full max-w-4xl max-h-[88vh] bg-[#FAF7F2] text-[#141416] border border-[#141416]/20 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-[#0B0B0C] text-[#FAF7F2] flex items-center justify-between gap-4 border-b border-white/10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#DFC693]">
              Google Workspace Integration
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-medium">
              Salon Google Drive Studio
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Google Drive Studio"
            className="w-10 h-10 inline-flex items-center justify-center border border-white/20 text-[#FAF7F2] hover:border-[#C9A96E] hover:text-[#DFC693] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 bg-[#9E2A2B]/10 border border-[#9E2A2B]/30 text-xs text-[#7D1D1E] flex items-start gap-2.5"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {statusMsg && (
            <div
              role="status"
              className="p-3.5 bg-[#C9A96E]/15 border border-[#A6864C]/40 text-xs text-[#141416] flex items-start gap-2.5"
            >
              <Check className="w-4 h-4 text-[#A6864C] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{statusMsg}</span>
            </div>
          )}

          {needsAuth ? (
            <div className="py-10 px-4 text-center max-w-lg mx-auto space-y-5">
              <div className="w-12 h-12 mx-auto flex items-center justify-center bg-[#EFE8DC] border border-[#141416]/15 text-[#A6864C]">
                <FolderOpen className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h4 className="font-serif text-2xl font-medium text-[#141416]">
                  Connect Your Google Drive
                </h4>
                <p className="text-sm leading-relaxed text-[#46413B]">
                  Sign in with Google to browse your salon folders, upload bridal lookbooks, and
                  import authentic salon photography directly into the website gallery.
                </p>
              </div>
              <div className="flex justify-center pt-1">
                <GoogleSignInButton
                  onClick={handleLogin}
                  disabled={isSigningIn}
                  label={isSigningIn ? 'Signing in...' : 'Sign in with Google'}
                />
              </div>
            </div>
          ) : (
            <>
              {/* Account & Actions Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#141416]/12">
                <div className="text-xs text-[#46413B]">
                  <span className="uppercase tracking-[0.12em] text-[#6B655D]">Connected: </span>
                  <strong className="text-[#141416]">
                    {user?.email || user?.displayName || 'Google Account'}
                  </strong>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase bg-[#0B0B0C] text-[#FAF7F2] hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors cursor-pointer whitespace-nowrap shrink-0">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload File</span>
                    <input
                      type="file"
                      onChange={handleFileInput}
                      className="sr-only"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium tracking-[0.08em] uppercase border border-[#141416]/25 text-[#141416] hover:border-[#141416] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Disconnect</span>
                  </button>
                </div>
              </div>

              {/* Search, Filter & Import Category */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                <div className="md:col-span-5 relative">
                  <Search
                    className="w-4 h-4 text-[#6B655D] absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') loadFiles();
                    }}
                    placeholder="Search Drive files..."
                    aria-label="Search Google Drive files"
                    className="w-full h-10 pl-9 pr-3 bg-white border border-[#141416]/20 text-sm text-[#141416] focus:outline-none focus:border-[#0B0B0C]"
                  />
                </div>

                <div className="md:col-span-4 flex items-center gap-2">
                  <label
                    htmlFor="drive-import-category"
                    className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6B655D] whitespace-nowrap"
                  >
                    Gallery Target:
                  </label>
                  <select
                    id="drive-import-category"
                    value={importCategory}
                    onChange={(e) =>
                      setImportCategory(e.target.value as Exclude<GalleryCategoryId, 'all'>)
                    }
                    className="flex-1 h-10 px-2.5 bg-white border border-[#141416]/20 text-xs text-[#141416] focus:outline-none focus:border-[#0B0B0C]"
                  >
                    {GALLERY_CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-3 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setImagesOnly((prev) => !prev)}
                    className={`h-10 px-3 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      imagesOnly
                        ? 'bg-[#0B0B0C] text-[#FAF7F2] border-[#0B0B0C]'
                        : 'bg-white text-[#46413B] border-[#141416]/20 hover:border-[#141416]'
                    }`}
                  >
                    Images Only
                  </button>
                  <button
                    type="button"
                    onClick={loadFiles}
                    disabled={loadingFiles}
                    aria-label="Refresh Google Drive files"
                    className="w-10 h-10 inline-flex items-center justify-center bg-white border border-[#141416]/20 text-[#141416] hover:border-[#0B0B0C] cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw
                      className={`w-4 h-4 ${loadingFiles ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              {/* Files List */}
              {loadingFiles ? (
                <div className="py-12 flex flex-col items-center justify-center gap-2 text-xs text-[#6B655D]">
                  <Loader2 className="w-5 h-5 animate-spin text-[#A6864C]" aria-hidden="true" />
                  <span>Loading files from Google Drive...</span>
                </div>
              ) : files.length === 0 ? (
                <div className="py-10 text-center border border-dashed border-[#141416]/20 text-sm text-[#6B655D]">
                  No matching files found in Google Drive.
                </div>
              ) : (
                <div className="divide-y divide-[#141416]/10 border border-[#141416]/12 bg-white">
                  {files.map((file) => {
                    const isImage = file.mimeType.startsWith('image/');
                    const alreadyImported = importedDriveIds.has(`drive-${file.id}`);
                    const sizeText = formatFileSize(file.size);

                    return (
                      <div
                        key={file.id}
                        className="p-3.5 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <FileText
                            className="w-4 h-4 text-[#A6864C] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#141416] truncate">
                              {file.name}
                            </p>
                            <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#6B655D]">
                              <span>{file.mimeType}</span>
                              {sizeText && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">{sizeText}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {isImage && (
                            <button
                              type="button"
                              disabled={alreadyImported || importingId === file.id}
                              onClick={() => handleImportImage(file)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase bg-[#C9A96E] text-[#0B0B0C] hover:bg-[#DFC693] disabled:opacity-55 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              {importingId === file.id ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                              ) : (
                                <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              <span>{alreadyImported ? 'In Gallery' : 'Add to Gallery'}</span>
                            </button>
                          )}

                          {file.webViewLink && (
                            <a
                              href={file.webViewLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${file.name} in Google Drive`}
                              className="w-8 h-8 inline-flex items-center justify-center border border-[#141416]/15 text-[#46413B] hover:border-[#141416] hover:text-[#141416]"
                            >
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              setRenameTarget(file);
                              setRenameDraft(file.name);
                            }}
                            aria-label={`Rename ${file.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center border border-[#141416]/15 text-[#46413B] hover:border-[#141416] hover:text-[#141416] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setPendingMutation({ type: 'delete', files: [file] })}
                            aria-label={`Delete ${file.name} from Google Drive`}
                            className="w-8 h-8 inline-flex items-center justify-center border border-[#9E2A2B]/30 text-[#9E2A2B] hover:bg-[#9E2A2B] hover:text-white transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Rename Input Dialog */}
      {renameTarget && !pendingMutation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Rename Google Drive file"
          className="fixed inset-0 z-60 bg-[#0B0B0C]/70 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-[#FAF7F2] border border-[#141416]/20 p-6 space-y-4">
            <h4 className="font-serif text-xl font-medium text-[#141416]">Rename File</h4>
            <div>
              <label
                htmlFor="drive-rename-input"
                className="block text-xs font-medium uppercase tracking-[0.08em] text-[#6B655D] mb-1.5"
              >
                New File Name
              </label>
              <input
                id="drive-rename-input"
                type="text"
                value={renameDraft}
                onChange={(e) => setRenameDraft(e.target.value)}
                className="w-full h-10 px-3 bg-white border border-[#141416]/20 text-sm text-[#141416] focus:outline-none focus:border-[#0B0B0C]"
              />
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setRenameTarget(null)}
                className="px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] border border-[#141416]/25 text-[#141416] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!renameDraft.trim() || renameDraft.trim() === renameTarget.name}
                onClick={() =>
                  setPendingMutation({
                    type: 'rename',
                    file: renameTarget,
                    nextName: renameDraft.trim(),
                  })
                }
                className="px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] bg-[#0B0B0C] text-[#FAF7F2] disabled:opacity-50 cursor-pointer"
              >
                Review Change
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mandatory Explicit Confirmation Dialog for Drive Mutations */}
      {pendingMutation && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-label="Confirm Google Drive change"
          className="fixed inset-0 z-70 bg-[#0B0B0C]/80 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-[#FAF7F2] border border-[#141416]/25 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="w-5 h-5 text-[#9E2A2B] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h4 className="font-serif text-xl font-medium text-[#141416]">
                  {pendingMutation.type === 'delete' &&
                    `Delete ${pendingMutation.files.length} file${
                      pendingMutation.files.length > 1 ? 's' : ''
                    } from Google Drive?`}
                  {pendingMutation.type === 'rename' && 'Confirm File Rename'}
                  {pendingMutation.type === 'upload' && 'Confirm Upload to Google Drive'}
                </h4>
                <p className="text-sm text-[#46413B] mt-1.5 leading-relaxed">
                  {pendingMutation.type === 'delete' && (
                    <>
                      This will permanently delete{' '}
                      <strong className="text-[#141416]">
                        {pendingMutation.files.map((f) => f.name).join(', ')}
                      </strong>{' '}
                      from your Google Drive. This action cannot be undone.
                    </>
                  )}
                  {pendingMutation.type === 'rename' && (
                    <>
                      Update the file name from{' '}
                      <strong className="text-[#141416]">"{pendingMutation.file.name}"</strong> to{' '}
                      <strong className="text-[#141416]">"{pendingMutation.nextName}"</strong> in
                      your Google Drive?
                    </>
                  )}
                  {pendingMutation.type === 'upload' && (
                    <>
                      Upload{' '}
                      <strong className="text-[#141416]">"{pendingMutation.file.name}"</strong> to
                      your connected Google Drive?
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={mutating}
                onClick={() => setPendingMutation(null)}
                className="px-4 py-2.5 text-xs font-medium uppercase tracking-[0.08em] border border-[#141416]/25 text-[#141416] hover:border-[#141416] cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={mutating}
                onClick={executePendingMutation}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer disabled:opacity-60 ${
                  pendingMutation.type === 'delete'
                    ? 'bg-[#9E2A2B] text-white hover:bg-[#7D1D1E]'
                    : 'bg-[#0B0B0C] text-[#FAF7F2] hover:bg-[#C9A96E] hover:text-[#0B0B0C]'
                }`}
              >
                {mutating && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />}
                <span>
                  {pendingMutation.type === 'delete'
                    ? 'Delete File'
                    : pendingMutation.type === 'rename'
                    ? 'Confirm Rename'
                    : 'Confirm Upload'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
