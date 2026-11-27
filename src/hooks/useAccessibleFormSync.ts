import { useEffect, useRef } from 'react';

/**
 * Synchronizes native :user-invalid (with a WeakMap fallback where unsupported)
 * to aria-invalid, dynamic aria-describedby error IDs, and a centralized
 * polite live-region announcer — avoiding premature screen-reader errors.
 */
export function useAccessibleFormSync(formRef: React.RefObject<HTMLFormElement | null>) {
  const announcerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('selector(:user-invalid)');

    const dirtyState = new WeakMap<
      Element,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: Element | null = null;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) {
        el.setAttribute('aria-describedby', ids.join(' '));
      } else {
        el.removeAttribute('aria-describedby');
      }
    };

    const spokenText = (node: HTMLElement): string => {
      const copy = node.cloneNode(true) as HTMLElement;
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
        n.replaceWith(`${n.getAttribute('aria-label')}: `);
      });
      return (copy.textContent || '').replace(/\s+/g, ' ').trim();
    };

    const announceError = (el: HTMLElement) => {
      const errorId = el.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;

      const labelEl =
        'labels' in el && (el as HTMLInputElement).labels?.[0]
          ? ((el as HTMLInputElement).labels![0] as HTMLElement)
          : null;
      const labelPrefix = labelEl ? `${spokenText(labelEl)}: ` : '';

      clearTimeout(announceTimer);
      announcerRef.current.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = labelPrefix + spokenText(errorEl);
        }
      }, 500);
    };

    const isControlInvalid = (el: HTMLElement): boolean => {
      if (supportsUserInvalid) {
        return el.matches(':user-invalid');
      }
      return el.classList.contains('user-invalid-fallback');
    };

    const syncAria = (el: EventTarget | null, announce = false) => {
      if (!(el instanceof HTMLElement)) return;
      if (!el.matches('input, select, textarea')) return;

      const invalid = isControlInvalid(el);
      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el && announcerRef.current) {
          clearTimeout(announceTimer);
          announcerRef.current.textContent = '';
        }
      }
    };

    const updateFallbackClasses = (
      control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    ) => {
      const valid = control.validity.valid;
      control.classList.toggle('user-invalid-fallback', !valid);
      control.classList.toggle('user-valid-fallback', valid);
    };

    // Initialize every field at aria-invalid="false"
    form.querySelectorAll('input, select, textarea').forEach((el) => {
      if (el instanceof HTMLElement && el.getAttribute('aria-hidden') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
      }
    });

    const onBlur = (e: FocusEvent) => {
      const target = e.target;
      if (
        !supportsUserInvalid &&
        (target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement)
      ) {
        const state = dirtyState.get(target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasBlurred = true;
        dirtyState.set(target, state);
        if (state.hasInteracted) {
          updateFallbackClasses(target);
        }
      }
      syncAria(target, true);
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (
        !supportsUserInvalid &&
        (target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement)
      ) {
        const state = dirtyState.get(target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyState.set(target, state);
        if (state.hasBlurred) {
          updateFallbackClasses(target);
        }
      }
      if (target instanceof HTMLElement && target.hasAttribute('aria-invalid')) {
        syncAria(target, false);
      }
    };

    const onChange = (e: Event) => {
      const target = e.target;
      if (
        !supportsUserInvalid &&
        (target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement)
      ) {
        const state = dirtyState.get(target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyState.set(target, state);
        if (state.hasBlurred) {
          updateFallbackClasses(target);
        }
      }
      syncAria(target, true);
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (
        !supportsUserInvalid &&
        (target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement)
      ) {
        dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
        updateFallbackClasses(target);
      }
      if (target instanceof HTMLElement) {
        announced.add(target);
        syncAria(target, false);
      }
    };

    const onReset = () => {
      setTimeout(() => {
        form.querySelectorAll('input, select, textarea').forEach((el) => {
          dirtyState.delete(el);
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          if (el instanceof HTMLElement) {
            syncAria(el, false);
          }
        });
      });
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onChange, true);
    form.addEventListener('invalid', onInvalid, true);
    form.addEventListener('reset', onReset, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onChange, true);
      form.removeEventListener('invalid', onInvalid, true);
      form.removeEventListener('reset', onReset, true);
    };
  }, [formRef]);

  return announcerRef;
}
