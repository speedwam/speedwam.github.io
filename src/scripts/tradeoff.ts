document.querySelectorAll<HTMLElement>('[data-tradeoff]').forEach(chart => {
  const panels = Array.from(chart.querySelectorAll<HTMLElement>('[data-tradeoff-panel]'));
  const pendingHides = new Map<HTMLElement, number>();
  const cancelHide = (tooltip: HTMLElement) => {
    window.clearTimeout(pendingHides.get(tooltip));
    pendingHides.delete(tooltip);
  };
  const closeTooltips = () => {
    chart.querySelectorAll<HTMLElement>('.tradeoff-tooltip').forEach(tip => {
      cancelHide(tip);
      tip.hidden = true;
    });
  };

  panels.forEach(panel => {
    const plot = panel.querySelector<HTMLElement>('.tradeoff-plot');
    const tooltip = panel.querySelector<HTMLElement>('.tradeoff-tooltip');
    if (!plot || !tooltip) return;
    let activeButton: HTMLButtonElement | null = null;
    let tooltipHovered = false;
    const scheduleHide = () => {
      cancelHide(tooltip);
      if (tooltipHovered || document.activeElement === activeButton) return;
      pendingHides.set(tooltip, window.setTimeout(() => {
        tooltip.hidden = true;
        pendingHides.delete(tooltip);
      }, 180));
    };
    tooltip.addEventListener('pointerenter', () => {
      tooltipHovered = true;
      cancelHide(tooltip);
    });
    tooltip.addEventListener('pointerleave', () => {
      tooltipHovered = false;
      scheduleHide();
    });
    panel.querySelectorAll<HTMLButtonElement>('[data-tradeoff-point]').forEach(button => {
      const show = () => {
        closeTooltips();
        activeButton = button;
        tooltipHovered = false;
        tooltip.querySelector('[data-tooltip-name]')!.textContent = button.dataset.name || '';
        tooltip.querySelector('[data-tooltip-success]')!.textContent = `${Number(button.dataset.success).toFixed(2)}%`;
        tooltip.querySelector('[data-tooltip-speedup]')!.textContent = `${Number(button.dataset.speedup).toFixed(2)}×`;
        tooltip.hidden = false;
        const plotRect = plot.getBoundingClientRect();
        const pointRect = button.getBoundingClientRect();
        const x = pointRect.left + pointRect.width / 2 - plotRect.left;
        const y = pointRect.top - plotRect.top;
        const left = Math.max(8, Math.min(plotRect.width - tooltip.offsetWidth - 8, x - tooltip.offsetWidth / 2));
        const above = y - tooltip.offsetHeight - 10;
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${above >= 0 ? above : y + pointRect.height + 10}px`;
      };
      button.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') show(); });
      button.addEventListener('pointerleave', () => { if (activeButton === button) scheduleHide(); });
      button.addEventListener('focus', show);
      button.addEventListener('blur', scheduleHide);
      button.addEventListener('click', show);
    });
  });

  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeTooltips(); });
  document.addEventListener('pointerdown', event => {
    const target = event.target;
    if (!(target instanceof Element) || !chart.contains(target) || !target.closest('[data-tradeoff-point], .tradeoff-tooltip')) {
      closeTooltips();
    }
  });
  window.addEventListener('resize', closeTooltips, { passive: true });
});
