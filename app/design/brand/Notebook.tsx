'use client';

import { useEffect, useState } from 'react';

type Note = { section: string; text: string; resolved: boolean };
const key = 'simon-emanuel-brand-notes-v1';

// IPFS serves static files. Keep feedback off the public site and render
// exported notes as plain text so they can be reviewed before sharing.
export function Notebook() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [open, setOpen] = useState(false);
  const [picking, pick] = useState(false);
  const [draft, edit] = useState<Note | null>(null);
  const [index, select] = useState(-1);
  const [warning, warn] = useState('');
  useEffect(() => {
    try {
      setNotes(JSON.parse(localStorage.getItem(key) || '[]'));
    } catch {
      warn('Could not load saved notes. Export before leaving.');
    }
  }, []);
  useEffect(() => {
    if (!picking) return;
    function choose(e: MouseEvent) {
      const section = (e.target as Element).closest<HTMLElement>('[data-note]')
        ?.dataset.note;
      if (!section) return;
      e.preventDefault();
      e.stopPropagation();
      select(-1);
      edit({ section, text: '', resolved: false });
      pick(false);
      setOpen(true);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') pick(false);
    }
    document.addEventListener('click', choose, true);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('click', choose, true);
      document.removeEventListener('keydown', escape);
    };
  }, [picking]);
  function save(next: Note[]) {
    setNotes(next);
    edit(null);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      warn('');
    } catch {
      warn('Changes are in memory only. Export before leaving.');
    }
  }
  const action = 'underline underline-offset-4 cursor-pointer';
  return (
    <>
      <button
        className="mt-10 cursor-pointer rounded-full border border-neutral-300 px-4 py-2 text-sm"
        onClick={() => setOpen(true)}
      >
        Annotations ({notes.filter((n) => !n.resolved).length})
      </button>
      {!open && (
        <button
          className="fixed right-4 bottom-5 z-10 cursor-pointer rounded-full bg-ink px-4 py-2 text-sm text-white"
          onClick={() => (picking ? pick(false) : setOpen(true))}
        >
          {picking ? 'Cancel selection' : 'Annotate'}
        </button>
      )}
      {picking && (
        <>
          <style>
            {
              '[data-note]{cursor:crosshair;outline:1px dashed #737373;outline-offset:3px}[data-note] *{pointer-events:none}'
            }
          </style>
          <p
            role="status"
            className="fixed top-2 left-1/2 z-20 w-max max-w-full -translate-x-1/2 bg-ink p-3 text-sm text-white"
          >
            Choose an outlined passage or study
          </p>
        </>
      )}
      {open && (
        <aside
          aria-label="Annotations"
          className="fixed inset-y-0 right-0 z-30 w-full max-w-sm overflow-auto border-l border-neutral-200 bg-white p-6 shadow-lg"
        >
          <div className="mb-6 flex justify-between">
            <strong>Annotations</strong>
            <button className={action} onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <p className="t-meta mb-5">
            Saved in this browser only. Export to keep a copy or share feedback.
          </p>
          {warning && <p role="alert">{warning}</p>}
          {draft ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                save(
                  index < 0
                    ? [...notes, draft]
                    : notes.map((n, i) => (i === index ? draft : n)),
                );
              }}
            >
              <label>
                {draft.section}
                <textarea
                  autoFocus
                  className="my-4 block min-h-40 w-full border p-2"
                  value={draft.text}
                  onChange={(e) => edit({ ...draft, text: e.target.value })}
                />
              </label>
              <div className="flex justify-between">
                <button
                  type="button"
                  className={action}
                  onClick={() => edit(null)}
                >
                  Cancel
                </button>
                <button disabled={!draft.text.trim()} className={action}>
                  Save note
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="flex justify-between">
                <button
                  className={action}
                  onClick={() => {
                    setOpen(false);
                    pick(true);
                  }}
                >
                  Place a note
                </button>
                {notes.length > 0 && (
                  <a
                    className={action}
                    download="brand-notes.txt"
                    href={
                      'data:text/plain;charset=utf-8,' +
                      encodeURIComponent(
                        notes
                          .map(
                            (n) =>
                              '[' +
                              (n.resolved ? 'Resolved' : 'Open') +
                              '] ' +
                              n.section +
                              '\n' +
                              n.text,
                          )
                          .join('\n\n'),
                      )
                    }
                  >
                    Export notes
                  </a>
                )}
              </div>
              {notes.map((n, i) => (
                <div key={i} className="mt-6 border-t border-neutral-200 pt-3">
                  <strong>
                    {n.section}
                    {n.resolved ? ' · Resolved' : ''}
                  </strong>
                  <p className="my-3 whitespace-pre-wrap break-words">
                    {n.text}
                  </p>
                  <div className="flex justify-between text-sm">
                    <button
                      className={action}
                      onClick={() => {
                        setOpen(false);
                        Array.from(
                          document.querySelectorAll<HTMLElement>('[data-note]'),
                        )
                          .find((el) => el.dataset.note === n.section)
                          ?.scrollIntoView({ block: 'center' });
                      }}
                    >
                      Locate
                    </button>
                    <button
                      className={action}
                      onClick={() => {
                        select(i);
                        edit(n);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className={action}
                      onClick={() =>
                        save(
                          notes.map((v, j) =>
                            i === j ? { ...v, resolved: !v.resolved } : v,
                          ),
                        )
                      }
                    >
                      {n.resolved ? 'Reopen' : 'Resolve'}
                    </button>
                    <button
                      className={action}
                      onClick={() => {
                        if (confirm('Delete this note?'))
                          save(notes.filter((_, j) => i !== j));
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </aside>
      )}
    </>
  );
}
