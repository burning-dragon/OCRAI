import React, { useEffect, useRef, useState } from 'react'
import './App.css'

type Page = 'upload' | 'documentTypes' | 'templateEditor' | 'configs'

interface UploadedFileInfo {
  id: string
  name: string
  valid: boolean
  reason?: string
  file: File
  previewUrl: string
  type: 'image' | 'pdf' | 'other'
}

interface Region {
  id: string
  x: number
  y: number
  width: number
  height: number
  name: string
}

interface TemplatePayload {
  name: string
  pageWidth: number
  pageHeight: number
  regions: Array<{
    id: string
    name: string
    x: number
    y: number
    width: number
    height: number
  }>
}

const ALLOWED_EXTENSIONS = ['pdf', 'png', 'jpg', 'jpeg', 'tif', 'tiff']

function getFileExtension(filename: string): string {
  const parts = filename.split('.')
  if (parts.length < 2) return ''
  return parts.pop()!.toLowerCase()
}

function App() {
  const [activePage, setActivePage] = useState<Page>('upload')
  const [files, setFiles] = useState<UploadedFileInfo[]>([])
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [editorImage, setEditorImage] = useState<UploadedFileInfo | null>(null)
  const [regions, setRegions] = useState<Region[]>([])
  const [isDrawing, setIsDrawing] = useState(false)
  const [draftRegion, setDraftRegion] = useState<Region | null>(null)
  const [templateName, setTemplateName] = useState<string>('')
  const [isSavingTemplate, setIsSavingTemplate] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const editorCanvasRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    return () => {
      files.forEach((file) => URL.revokeObjectURL(file.previewUrl))
    }
  }, [files])

  const handleSelectEditorImage = (id: string) => {
    const img = files.find((f) => f.id === id && f.type === 'image' && f.valid)
    if (img) {
      setEditorImage(img)
      setRegions([])
      setDraftRegion(null)
    }
  }

  const handleEditorMouseDown = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    if (!editorCanvasRef.current) return
    const rect = editorCanvasRef.current.getBoundingClientRect()
    const startX = event.clientX - rect.left
    const startY = event.clientY - rect.top
    const id = `region-${Date.now()}`
    setIsDrawing(true)
    setDraftRegion({
      id,
      x: startX,
      y: startY,
      width: 0,
      height: 0,
      name: '',
    })
  }

  const handleEditorMouseMove = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    if (!isDrawing || !editorCanvasRef.current || !draftRegion) return
    const rect = editorCanvasRef.current.getBoundingClientRect()
    const currentX = event.clientX - rect.left
    const currentY = event.clientY - rect.top
    const width = currentX - draftRegion.x
    const height = currentY - draftRegion.y
    setDraftRegion({
      ...draftRegion,
      width,
      height,
    })
  }

  const handleEditorMouseUp = () => {
    if (!isDrawing || !draftRegion) {
      setIsDrawing(false)
      return
    }
    const normalized: Region = {
      ...draftRegion,
      width: Math.abs(draftRegion.width),
      height: Math.abs(draftRegion.height),
      x:
        draftRegion.width < 0 ? draftRegion.x + draftRegion.width : draftRegion.x,
      y:
        draftRegion.height < 0
          ? draftRegion.y + draftRegion.height
          : draftRegion.y,
    }
    if (normalized.width < 5 || normalized.height < 5) {
      setIsDrawing(false)
      setDraftRegion(null)
      return
    }
    setRegions((prev) => [...prev, normalized])
    setDraftRegion(null)
    setIsDrawing(false)
  }

  const handleRegionNameChange = (id: string, name: string) => {
    setRegions((prev) => prev.map((r) => (r.id === id ? { ...r, name } : r)))
  }

  const handleRemoveRegion = (id: string) => {
    setRegions((prev) => prev.filter((r) => r.id !== id))
  }

  const handleSaveTemplate = async () => {
    if (!editorImage) {
      setSaveError('Не выбрано изображение для разметки.')
      return
    }
    if (!templateName.trim()) {
      setSaveError('Укажите название шаблона.')
      return
    }
    if (regions.length === 0) {
      setSaveError('Добавьте хотя бы одну область разметки.')
      return
    }

    setSaveError(null)
    setIsSavingTemplate(true)

    const canvas = editorCanvasRef.current
    const bounds = canvas?.getBoundingClientRect()
    const pageWidth = bounds?.width ?? 0
    const pageHeight = bounds?.height ?? 0

    const payload: TemplatePayload = {
      name: templateName.trim(),
      pageWidth,
      pageHeight,
      regions: regions.map((r) => ({
        id: r.id,
        name: r.name || r.id,
        x: r.x,
        y: r.y,
        width: r.width,
        height: r.height,
      })),
    }

    try {
      const response = await fetch('/api/v1/configurations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      if (!response.ok) {
        throw new Error(`Код ответа: ${response.status}`)
      }
      setIsSavingTemplate(false)
      setSaveError(null)
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Неизвестная ошибка'
      setSaveError(`Не удалось сохранить шаблон: ${message}`)
      setIsSavingTemplate(false)
    }
  }

  const handleFilesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = event.target.files
    if (!fileList) {
      setFiles([])
      return
    }

    // освободим старые previewUrl
    files.forEach((item) => URL.revokeObjectURL(item.previewUrl))

    const nextFiles: UploadedFileInfo[] = Array.from(fileList).map(
      (file: File, index: number) => {
        const ext = getFileExtension(file.name)
        const isAllowed = ALLOWED_EXTENSIONS.includes(ext)
        const previewUrl = URL.createObjectURL(file)
        const type: UploadedFileInfo['type'] =
          ext === 'pdf' ? 'pdf' : ['png', 'jpg', 'jpeg', 'tif', 'tiff'].includes(ext) ? 'image' : 'other'

        return {
          id: `${file.name}-${index}-${file.size}-${file.lastModified}`,
          name: file.name,
          valid: isAllowed,
          reason: isAllowed
            ? undefined
            : 'Недопустимое расширение файла. Разрешены: PDF, JPEG, PNG, TIFF.',
          file,
          previewUrl,
          type,
        }
      },
    )

    setFiles(nextFiles)
  }

  const handleRemoveFile = (id: string) => {
    setFiles((prev) => {
      const toRemove = prev.find((f) => f.id === id)
      if (toRemove) {
        URL.revokeObjectURL(toRemove.previewUrl)
      }
      return prev.filter((f) => f.id !== id)
    })
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleClearAllFiles = () => {
    files.forEach((file) => URL.revokeObjectURL(file.previewUrl))
    setFiles([])
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const renderPage = () => {
    switch (activePage) {
      case 'upload':
        return (
          <section className="page">
            <h2>Загрузка документов</h2>
            <p className="page-description">
              Здесь будет реализована загрузка исходных документов для OCR и
              тестирования конфигураций. На данном этапе страница проверяет
              соответствие расширений файлов требованиям проекта.
            </p>
            <div className="card upload-card">
              <label className="file-input-label">
                <span>Выберите файлы (PDF, JPEG, PNG, TIFF)</span>
                <input
                  type="file"
                  multiple
                  ref={fileInputRef}
                  onChange={handleFilesChange}
                  accept=".pdf,.png,.jpg,.jpeg,.tif,.tiff"
                />
              </label>

              {files.length > 0 && (
                <div className="files-list">
                  <h3>Загруженные файлы</h3>
                  <button
                    type="button"
                    className="secondary-button clear-all-button"
                    onClick={handleClearAllFiles}
                  >
                    Очистить список
                  </button>
                  <ul>
                    {files.map((file) => (
                      <li
                        key={file.id}
                        className={file.valid ? 'file valid' : 'file invalid'}
                      >
                        <div className="file-row">
                          <div className="file-main">
                            <span className="file-name">{file.name}</span>
                            <span className="file-status">
                              {file.valid ? 'OK' : 'Ошибка'}
                            </span>
                            {!file.valid && file.reason && (
                              <span className="file-reason">{file.reason}</span>
                            )}
                          </div>
                          <div className="file-actions">
                            <button
                              type="button"
                              className="danger-button"
                              onClick={() => handleRemoveFile(file.id)}
                            >
                              Удалить
                            </button>
                          </div>
                        </div>
                        {file.valid && file.type !== 'other' && (
                          <div className="file-preview">
                            {file.type === 'image' && (
                              <img
                                src={file.previewUrl}
                                alt={file.name}
                                className="file-preview-image"
                              />
                            )}
                            {file.type === 'pdf' && (
                              <iframe
                                title={file.name}
                                src={file.previewUrl}
                                className="file-preview-pdf"
                              />
                            )}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )
      case 'documentTypes':
        return (
          <section className="page">
            <h2>Типы документов</h2>
            <p className="page-description">
              Заглушка для модуля управления типами документов. Здесь появятся
              формы создания и редактирования типов, а также таблица со списком
              типов документов.
            </p>
          </section>
        )
      case 'templateEditor':
        return (
          <section className="page">
            <h2>Визуальный редактор областей</h2>
            <p className="page-description">
              Загрузите изображение документа на вкладке &quot;Загрузка
              документов&quot;, затем выберите его здесь и разметьте области
              для распознавания. Полученный шаблон будет сохранён через
              backend-API конфигураций.
            </p>
            <div className="card template-editor-card">
              <div className="template-editor-layout">
                <div className="template-editor-left">
                  <h3>Шаблон</h3>
                  <label className="field">
                    <span className="field-label">Название шаблона</span>
                    <input
                      type="text"
                      value={templateName}
                      onChange={(e) => setTemplateName(e.target.value)}
                      placeholder="Например, Счёт-фактура v1"
                    />
                  </label>

                  <h3>Выбор документа</h3>
                  {files.filter((f) => f.valid && f.type === 'image').length ===
                  0 ? (
                    <p className="hint">
                      Нет доступных изображений. Загрузите хотя бы одно
                      изображение документа на странице &quot;Загрузка
                      документов&quot;.
                    </p>
                  ) : (
                    <select
                      value={editorImage?.id ?? ''}
                      onChange={(e) =>
                        e.target.value && handleSelectEditorImage(e.target.value)
                      }
                    >
                      <option value="">Выберите изображение</option>
                      {files
                        .filter((f) => f.valid && f.type === 'image')
                        .map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name}
                          </option>
                        ))}
                    </select>
                  )}

                  <h3>Области разметки</h3>
                  {regions.length === 0 ? (
                    <p className="hint">
                      Кликните и потяните на превью документа справа, чтобы
                      создать область.
                    </p>
                  ) : (
                    <ul className="regions-list">
                      {regions.map((region) => (
                        <li key={region.id} className="region-item">
                          <div className="region-main">
                            <input
                              type="text"
                              className="region-name-input"
                              value={region.name}
                              onChange={(e) =>
                                handleRegionNameChange(region.id, e.target.value)
                              }
                              placeholder="Название поля (например, Номер документа)"
                            />
                            <span className="region-meta">
                              x: {Math.round(region.x)}, y:{' '}
                              {Math.round(region.y)}, w:{' '}
                              {Math.round(region.width)}, h:{' '}
                              {Math.round(region.height)}
                            </span>
                          </div>
                          <button
                            type="button"
                            className="danger-button"
                            onClick={() => handleRemoveRegion(region.id)}
                          >
                            Удалить
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}

                  <button
                    type="button"
                    className="primary-button"
                    onClick={handleSaveTemplate}
                    disabled={isSavingTemplate}
                  >
                    {isSavingTemplate
                      ? 'Сохранение шаблона...'
                      : 'Сохранить шаблон'}
                  </button>
                  {saveError && <p className="error-text">{saveError}</p>}
                </div>

                <div className="template-editor-right">
                  <h3>Превью документа</h3>
                  {!editorImage && (
                    <p className="hint">
                      Выберите изображение слева, чтобы начать разметку.
                    </p>
                  )}
                  {editorImage && (
                    <div
                      ref={editorCanvasRef}
                      className="template-editor-canvas"
                      onMouseDown={handleEditorMouseDown}
                      onMouseMove={handleEditorMouseMove}
                      onMouseUp={handleEditorMouseUp}
                    >
                      <img
                        src={editorImage.previewUrl}
                        alt={editorImage.name}
                        className="template-editor-image"
                      />
                      {regions.map((region) => (
                        <div
                          key={region.id}
                          className="template-editor-region"
                          style={{
                            left: region.x,
                            top: region.y,
                            width: region.width,
                            height: region.height,
                          }}
                        >
                          <span className="template-editor-region-label">
                            {region.name || region.id}
                          </span>
                        </div>
                      ))}
                      {draftRegion && (
                        <div
                          className="template-editor-region draft"
                          style={{
                            left:
                              draftRegion.width < 0
                                ? draftRegion.x + draftRegion.width
                                : draftRegion.x,
                            top:
                              draftRegion.height < 0
                                ? draftRegion.y + draftRegion.height
                                : draftRegion.y,
                            width: Math.abs(draftRegion.width),
                            height: Math.abs(draftRegion.height),
                          }}
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )
      case 'configs':
        return (
          <section className="page">
            <h2>Конфигурации</h2>
            <p className="page-description">
              {/* TODO: Загрузка с backend и просмотр конфигураций размеченных типов документов с возможностью экспорта и импорта */}
              Заглушка для модуля импорта, экспорта и версионирования
              конфигураций. Здесь будет список конфигураций, детали и история
              версий.
            </p>
          </section>
        )
      default:
        return null
    }
  }

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-title">
          <span className="app-title-main">OCRAI</span>
          <span className="app-title-sub">Document Configurator</span>
        </div>
      </header>

      <div className="app-layout">
        <nav className="app-sidebar">
          <button
            type="button"
            className={
              activePage === 'upload' ? 'nav-button active' : 'nav-button'
            }
            onClick={() => setActivePage('upload')}
          >
            Загрузка документов
          </button>
          <button
            type="button"
            className={
              activePage === 'documentTypes'
                ? 'nav-button active'
                : 'nav-button'
            }
            onClick={() => setActivePage('documentTypes')}
          >
            Типы документов
          </button>
          <button
            type="button"
            className={
              activePage === 'templateEditor'
                ? 'nav-button active'
                : 'nav-button'
            }
            onClick={() => setActivePage('templateEditor')}
          >
            Редактор областей
          </button>
          <button
            type="button"
            className={
              activePage === 'configs' ? 'nav-button active' : 'nav-button'
            }
            onClick={() => setActivePage('configs')}
          >
            Конфигурации
          </button>
        </nav>

        <main className="app-content">{renderPage()}</main>
      </div>
    </div>
  )
}

export default App
