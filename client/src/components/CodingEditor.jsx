import { useState, useEffect } from 'react'
import Editor from '@monaco-editor/react'

const LANGUAGE_MAP = {
  python: 'python',
  java: 'java',
  cpp: 'cpp',
  javascript: 'javascript',
}

const LANGUAGE_LABELS = {
  python: 'Python (3.7)',
  java: 'Java (11)',
  cpp: 'C++ (17)',
  javascript: 'JavaScript (Node.js)',
}

export default function CodingEditor({
  question,
  language = 'python',
  code = '',
  codingState = {},
  onCodeChange,
  onLanguageChange,
  onRunCode,
  onSubmitCode,
  isExecuting = false,
  isSubmitting = false,
}) {
  const [selectedLang, setSelectedLang] = useState(language || 'python')
  const [currentCode, setCurrentCode] = useState(code || '')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeTab, setActiveTab] = useState(0)

  // Sync internal state when props change
  useEffect(() => {
    setSelectedLang(language || 'python')
  }, [language])

  useEffect(() => {
    setCurrentCode(code || '')
  }, [code])

  const handleLanguageSelect = (e) => {
    const newLang = e.target.value
    setSelectedLang(newLang)
    if (onLanguageChange) {
      onLanguageChange(newLang)
    }
  }

  const handleEditorChange = (val) => {
    const newCode = val || ''
    setCurrentCode(newCode)
    if (onCodeChange) {
      onCodeChange(newCode, selectedLang)
    }
  }

  const handleRun = async () => {
    setDrawerOpen(true)
    if (onRunCode) {
      await onRunCode(selectedLang, currentCode)
    }
  }

  const handleSubmit = async () => {
    setDrawerOpen(true)
    if (onSubmitCode) {
      await onSubmitCode(selectedLang, currentCode)
    }
  }

  const testResults = codingState.testResults || []
  const passedCount = codingState.passedCount ?? null
  const totalCount = codingState.totalCount ?? null

  return (
    <div className="flex h-full min-h-0 flex-col border-l border-hairline bg-[#fcfcfc]">
      {/* Editor Header Bar 1 */}
      <div className="flex shrink-0 items-center justify-between border-b border-hairline bg-white px-4 py-2 text-[12px]">
        <span className="inline-flex items-center rounded-full bg-[#eef6e8] px-2.5 py-0.5 font-medium text-[#4d7c2a]">
          ✓ Code saved
        </span>
        <div className="flex items-center gap-3 text-[#555]">
          <button type="button" className="hover:underline text-xs text-gray-600">
            Show tips
          </button>
          <button type="button" aria-label="Help" className="flex h-5 w-5 items-center justify-center rounded-full border border-gray-300 text-xs font-bold text-gray-600">
            ?
          </button>
        </div>
      </div>

      {/* Editor Header Bar 2: Language Selector */}
      <div className="flex shrink-0 items-center justify-between border-b border-hairline bg-[#f8f9fa] px-4 py-1.5">
        <span className="text-xs font-medium text-gray-500">Programming Language:</span>
        <select
          value={selectedLang}
          onChange={handleLanguageSelect}
          className="rounded border border-hairline bg-white px-3 py-1 text-xs font-semibold text-ink shadow-xs outline-none focus:border-login-btn"
        >
          <option value="python">{LANGUAGE_LABELS.python}</option>
          <option value="java">{LANGUAGE_LABELS.java}</option>
          <option value="cpp">{LANGUAGE_LABELS.cpp}</option>
          <option value="javascript">{LANGUAGE_LABELS.javascript}</option>
        </select>
      </div>

      {/* Monaco Editor Pane */}
      <div className="relative min-h-0 flex-1 bg-white">
        <Editor
          height="100%"
          language={LANGUAGE_MAP[selectedLang] || 'python'}
          value={currentCode}
          onChange={handleEditorChange}
          theme="vs-light"
          options={{
            fontSize: 13,
            lineHeight: 22,
            fontFamily: 'Consolas, "Courier New", monospace',
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            insertSpaces: true,
            lineNumbers: 'on',
            renderLineHighlight: 'all',
            padding: { top: 12, bottom: 12 },
          }}
        />
      </div>

      {/* Collapsible Test Case & Execution Results Drawer */}
      {drawerOpen ? (
        <div className="flex h-48 shrink-0 flex-col border-t border-hairline bg-[#f8f9fa]">
          {/* Drawer Top Header */}
          <div className="flex items-center justify-between border-b border-hairline bg-white px-4 py-1.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-bold text-gray-800">Test Case Results</span>
              {passedCount !== null && totalCount !== null ? (
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  passedCount === totalCount ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {passedCount} / {totalCount} Passed
                </span>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="text-xs text-gray-500 hover:text-gray-800 font-bold"
              aria-label="Close panel"
            >
              ✕ Close
            </button>
          </div>

          {/* Test Case Tabs */}
          {isExecuting || isSubmitting ? (
            <div className="flex flex-1 items-center justify-center text-xs text-gray-600">
              <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-login-btn border-t-transparent"></span>
              {isExecuting ? 'Executing test cases...' : 'Evaluating submission...'}
            </div>
          ) : testResults.length > 0 ? (
            <div className="flex flex-1 flex-col overflow-hidden">
              <div className="flex border-b border-hairline bg-gray-100/70 px-3">
                {testResults.map((tc, idx) => (
                  <button
                    key={tc.id || idx}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`flex items-center gap-1.5 border-b-2 px-3 py-1.5 text-xs font-semibold ${
                      activeTab === idx
                        ? 'border-login-btn bg-white text-login-btn'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <span>Test Case {idx + 1}</span>
                    <span className={`text-[10px] font-bold ${
                      tc.status === 'Passed' ? 'text-emerald-600' : 'text-red-600'
                    }`}>
                      {tc.status === 'Passed' ? '✓' : '✕'}
                    </span>
                  </button>
                ))}
              </div>

              {/* Active Tab Details */}
              {testResults[activeTab] ? (
                <div className="flex-1 overflow-y-auto p-3 text-xs leading-5">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="font-semibold text-gray-700">Status:</span>
                    <span className={`font-bold ${
                      testResults[activeTab].status === 'Passed'
                        ? 'text-emerald-600'
                        : 'text-red-600'
                    }`}>
                      {testResults[activeTab].status} ({testResults[activeTab].executionTime || '0 ms'})
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <div className="text-[11px] font-bold uppercase text-gray-500">Input:</div>
                      <pre className="mt-0.5 rounded bg-white p-1.5 font-mono text-[11px] border border-gray-200">{testResults[activeTab].input}</pre>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase text-gray-500">Expected Output:</div>
                      <pre className="mt-0.5 rounded bg-white p-1.5 font-mono text-[11px] border border-gray-200">{testResults[activeTab].expectedOutput}</pre>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase text-gray-500">Actual Output:</div>
                      <pre className="mt-0.5 rounded bg-white p-1.5 font-mono text-[11px] border border-gray-200">{testResults[activeTab].actualOutput}</pre>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="flex flex-1 items-center justify-center text-xs text-gray-400">
              Click &quot;Compile &amp; Run&quot; to test your code against visible test cases.
            </div>
          )}
        </div>
      ) : null}

      {/* Editor Footer Action Bar */}
      <div className="flex shrink-0 items-center justify-between border-t border-hairline bg-white px-4 py-2.5">
        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="flex items-center gap-1 text-xs text-gray-600 hover:text-gray-900 font-semibold"
        >
          <span>{drawerOpen ? '▼ Hide Console' : '▲ Show Console'}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={isExecuting || isSubmitting}
            onClick={handleRun}
            className="rounded-md border border-hairline bg-gray-50 px-4 py-2 text-xs font-bold text-ink hover:bg-gray-100 disabled:opacity-50"
          >
            {isExecuting ? 'RUNNING...' : 'COMPILE & RUN'}
          </button>
          <button
            type="button"
            disabled={isExecuting || isSubmitting}
            onClick={handleSubmit}
            className="rounded-md bg-submit px-5 py-2 text-xs font-bold tracking-wide text-white uppercase hover:bg-submit-hover disabled:opacity-50"
          >
            {isSubmitting ? 'SUBMITTING...' : 'SOLUTION'}
          </button>
        </div>
      </div>
    </div>
  )
}
