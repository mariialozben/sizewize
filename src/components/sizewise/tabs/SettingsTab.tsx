import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setUnit } from '@/store/sizewiseSlice'
import { deleteProfile } from '@/store/profileSlice'
import type { Unit } from '@/types/sizewise'

interface SettingsRowProps {
  label: string
  desc?: string
  children: React.ReactNode
  topBorder?: boolean
}

function SettingsRow({ label, desc, children, topBorder = true }: SettingsRowProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px',
        borderTop: topBorder ? '1px solid var(--sw-sand-2)' : 'none',
        gap: '12px',
      }}
    >
      <div>
        <p style={{ fontFamily: 'var(--sw-font-sans)', fontSize: '14px', color: 'var(--sw-ink)', fontWeight: 500 }}>{label}</p>
        {desc && <p style={{ fontFamily: 'var(--sw-font-sans)', fontSize: '12px', color: 'var(--sw-ink-3)', marginTop: '2px' }}>{desc}</p>}
      </div>
      {children}
    </div>
  )
}

function SectionCard({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-sand-3)', borderRadius: 'var(--sw-radius)', overflow: 'hidden', boxShadow: 'var(--sw-shadow)', marginBottom: '20px' }}>
      {children}
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontFamily: 'var(--sw-font-sans)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--sw-ink-3)', marginBottom: '8px', marginTop: '8px' }}>
      {children}
    </p>
  )
}

export default function SettingsTab() {
  const dispatch = useAppDispatch()
  const unit = useAppSelector((s) => s.sizewise.unit)
  const profile = useAppSelector((s) => s.profile.profile)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [showDataDialog, setShowDataDialog] = useState(false)

  const pillBase: React.CSSProperties = {
    fontFamily: 'var(--sw-font-sans)',
    fontSize: '13px',
    fontWeight: 500,
    padding: '5px 16px',
    borderRadius: 'var(--sw-radius-pill)',
    border: 'none',
    cursor: 'pointer',
    minHeight: '32px',
    minWidth: '44px',
    transition: 'var(--sw-transition)',
  }

  function handleDeleteConfirm() {
    dispatch(deleteProfile())
    setShowDeleteConfirm(false)
  }

  return (
    <div data-el="sw-settings-tab" style={{ fontFamily: 'var(--sw-font-sans)' }}>
      <SectionLabel>Units & Display</SectionLabel>
      <SectionCard>
        <SettingsRow label="Measurement unit" desc="Applied to all size charts and converters" topBorder={false}>
          <div
            role="group"
            aria-label="Unit"
            style={{ display: 'flex', background: 'var(--sw-sand-2)', borderRadius: 'var(--sw-radius-pill)', padding: '3px', gap: '2px' }}
          >
            {(['cm', 'in'] as Unit[]).map((u) => (
              <button
                key={u}
                onClick={() => dispatch(setUnit(u))}
                aria-pressed={unit === u}
                style={{
                  ...pillBase,
                  backgroundColor: unit === u ? 'var(--sw-ink)' : 'transparent',
                  color: unit === u ? 'var(--sw-white)' : 'var(--sw-ink-2)',
                }}
              >
                {u}
              </button>
            ))}
          </div>
        </SettingsRow>
        <SettingsRow label="Language">
          <span style={{ fontSize: '13px', color: 'var(--sw-ink-3)' }}>English</span>
        </SettingsRow>
      </SectionCard>

      <SectionLabel>Privacy & Data</SectionLabel>
      <SectionCard>
        <SettingsRow label="Data storage" desc="Your fit profile is stored only on this device" topBorder={false}>
          <span style={{ fontSize: '11px', fontWeight: 600, padding: '3px 10px', background: 'var(--sw-green-2)', color: 'var(--sw-green)', borderRadius: 'var(--sw-radius-pill)' }}>
            Local only
          </span>
        </SettingsRow>
        {profile && (
          <SettingsRow label="View stored data" desc="See what's saved on this device">
            <button
              data-el="settings-view-data-btn"
              onClick={() => setShowDataDialog(true)}
              style={{
                fontFamily: 'var(--sw-font-sans)',
                fontSize: '13px',
                fontWeight: 500,
                padding: '7px 14px',
                borderRadius: 'var(--sw-radius-sm)',
                border: '1.5px solid var(--sw-sand-3)',
                color: 'var(--sw-ink-2)',
                background: 'transparent',
                cursor: 'pointer',
                minHeight: '36px',
                minWidth: '44px',
              }}
            >
              View →
            </button>
          </SettingsRow>
        )}
        <SettingsRow label="Delete my profile" desc="Clears all stored data from this device">
          <button
            data-el="settings-delete-btn"
            onClick={() => setShowDeleteConfirm(true)}
            style={{
              fontFamily: 'var(--sw-font-sans)',
              fontSize: '13px',
              fontWeight: 500,
              padding: '7px 14px',
              borderRadius: 'var(--sw-radius-sm)',
              border: '1.5px solid var(--sw-red)',
              color: 'var(--sw-red)',
              background: 'transparent',
              cursor: 'pointer',
              minHeight: '36px',
              minWidth: '44px',
            }}
          >
            Delete
          </button>
        </SettingsRow>
      </SectionCard>

      <SectionLabel>About</SectionLabel>
      <SectionCard>
        <SettingsRow label="Version" topBorder={false}>
          <span style={{ fontSize: '13px', color: 'var(--sw-ink-3)' }}>1.0.0 · Phase 2–3</span>
        </SettingsRow>
        <SettingsRow label="Suggest a brand">
          <a
            href="mailto:hello@sizewise.app?subject=Brand suggestion"
            style={{ fontSize: '13px', color: 'var(--sw-accent)', fontWeight: 500, textDecoration: 'none' }}
          >
            Email us →
          </a>
        </SettingsRow>
      </SectionCard>

      {/* Delete confirmation dialog */}
      {showDeleteConfirm && (
        <>
          <div onClick={() => setShowDeleteConfirm(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 300 }} />
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            data-el="settings-delete-dialog"
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 301,
              background: 'var(--sw-white)',
              borderRadius: 'var(--sw-radius)',
              padding: '24px',
              width: 'min(340px, calc(100vw - 40px))',
              boxShadow: 'var(--sw-shadow-md)',
            }}
          >
            <h3 id="delete-dialog-title" style={{ fontSize: '16px', fontWeight: 600, color: 'var(--sw-ink)', marginBottom: '12px', fontFamily: 'var(--sw-font-sans)' }}>
              Delete your profile?
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--sw-ink-2)', marginBottom: '20px', lineHeight: 1.5, fontFamily: 'var(--sw-font-sans)' }}>
              This will permanently delete your fit profile, measurements, and fit history from this device.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                style={{ flex: 1, height: '44px', borderRadius: 'var(--sw-radius-sm)', border: '1.5px solid var(--sw-sand-3)', background: 'transparent', color: 'var(--sw-ink-2)', fontSize: '14px', fontFamily: 'var(--sw-font-sans)', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                style={{ flex: 1, height: '44px', borderRadius: 'var(--sw-radius-sm)', border: 'none', background: 'var(--sw-red)', color: 'var(--sw-white)', fontSize: '14px', fontWeight: 500, fontFamily: 'var(--sw-font-sans)', cursor: 'pointer' }}
              >
                Delete
              </button>
            </div>
          </div>
        </>
      )}

      {/* View data dialog */}
      {showDataDialog && profile && (
        <>
          <div onClick={() => setShowDataDialog(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 300 }} />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="data-dialog-title"
            data-el="settings-data-dialog"
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 301,
              background: 'var(--sw-white)',
              borderRadius: 'var(--sw-radius)',
              padding: '24px',
              width: 'min(400px, calc(100vw - 40px))',
              maxHeight: '80dvh',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 'var(--sw-shadow-md)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 id="data-dialog-title" style={{ fontSize: '16px', fontWeight: 600, color: 'var(--sw-ink)', fontFamily: 'var(--sw-font-sans)' }}>
                Stored Profile Data
              </h3>
              <button
                onClick={() => setShowDataDialog(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--sw-ink-2)', fontSize: '18px', padding: '4px', minHeight: '44px', minWidth: '44px' }}
              >
                ×
              </button>
            </div>
            <div style={{ overflowY: 'auto', flex: 1 }}>
              <pre
                style={{
                  fontSize: '12px',
                  color: 'var(--sw-ink-2)',
                  fontFamily: 'monospace',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  background: 'var(--sw-sand-2)',
                  borderRadius: 'var(--sw-radius-sm)',
                  padding: '12px',
                  lineHeight: 1.6,
                }}
              >
                {JSON.stringify(profile, null, 2)}
              </pre>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
