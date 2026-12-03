import { START_DATE } from '../data/notes.js';

function pad2(n) {
  return String(n).padStart(2, '0');
}

function calculateCalendarDiff(start, now) {
  if (now < start) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0, totalDays: 0, totalMonths: 0 };
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();
  let minutes = now.getMinutes() - start.getMinutes();
  let seconds = now.getSeconds() - start.getSeconds();

  if (seconds < 0) { seconds += 60; minutes -= 1; }
  if (minutes < 0) { minutes += 60; hours -= 1; }
  if (hours < 0) { hours += 24; days -= 1; }
  if (days < 0) {
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const totalMonths = years * 12 + months;

  return { years, months, days, hours, minutes, seconds, totalDays, totalMonths };
}

function getNextAnniversaryInfo(now) {
  let nextMonthDate = new Date(now.getFullYear(), now.getMonth(), 24, 0, 0, 0);
  if (now.getDate() > 24 || (now.getDate() === 24 && now >= nextMonthDate)) {
    if (now.getDate() === 24) {
      return '¡Hoy celebramos un mes más juntos!';
    }
    nextMonthDate = new Date(now.getFullYear(), now.getMonth() + 1, 24, 0, 0, 0);
  }

  const diffMs = nextMonthDate.getTime() - now.getTime();
  const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (daysLeft === 1) {
    const isYearly = nextMonthDate.getMonth() === 10;
    return isYearly
      ? '¡Mañana cumplimos nuestro aniversario anual!'
      : '¡Mañana celebramos un mes más juntos!';
  }
  return `Faltan ${daysLeft} días para nuestro próximo 24`;
}

export function initLiveCounter() {
  const heroTotalDays = document.getElementById('hero-total-days');
  const yearsWrap = document.getElementById('unit-years-wrap');
  const elYears = document.getElementById('cd-years');
  const lblYears = document.getElementById('lbl-years');
  const elMonths = document.getElementById('cd-months');
  const lblMonths = document.getElementById('lbl-months');
  const elDays = document.getElementById('cd-days');
  const lblDays = document.getElementById('lbl-days');
  const elHours = document.getElementById('cd-hours');
  const elMinutes = document.getElementById('cd-minutes');
  const elSeconds = document.getElementById('cd-seconds');
  const milestoneText = document.getElementById('milestone-text');
  const nextMilestoneInfo = document.getElementById('next-milestone-info');

  if (!elMonths) return;

  function update() {
    const now = new Date();
    const diff = calculateCalendarDiff(START_DATE, now);

    if (heroTotalDays) {
      heroTotalDays.textContent = diff.totalDays.toLocaleString('es-ES');
    }

    if (diff.years > 0 && yearsWrap) {
      yearsWrap.hidden = false;
      elYears.textContent = diff.years;
      lblYears.textContent = diff.years === 1 ? 'Año' : 'Años';
    } else if (yearsWrap) {
      yearsWrap.hidden = true;
    }

    elMonths.textContent = diff.months;
    lblMonths.textContent = diff.months === 1 ? 'Mes' : 'Meses';
    elDays.textContent = diff.days;
    lblDays.textContent = diff.days === 1 ? 'Día' : 'Días';
    elHours.textContent = pad2(diff.hours);
    elMinutes.textContent = pad2(diff.minutes);
    elSeconds.textContent = pad2(diff.seconds);

    if (milestoneText) {
      if (now.getDate() === 24 && now.getMonth() === 10 && diff.years >= 1) {
        milestoneText.textContent = `¡Feliz aniversario #${diff.years}, mi amor!`;
      } else if (now.getDate() === 24 && diff.totalMonths >= 1) {
        milestoneText.textContent = `¡Feliz mes #${diff.totalMonths}, mi amor!`;
      } else if (diff.years >= 1) {
        const yLabel = diff.years === 1 ? '1 año' : `${diff.years} años`;
        milestoneText.textContent = `Más de ${yLabel} escribiendo nuestra historia`;
      } else {
        milestoneText.textContent = `${diff.totalMonths} meses y contando · Desde el 24/11/2025`;
      }
    }

    if (nextMilestoneInfo) {
      nextMilestoneInfo.textContent = getNextAnniversaryInfo(now);
    }
  }

  update();
  setInterval(update, 1000);
}
