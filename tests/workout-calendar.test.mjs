import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const source = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
const context = { require: createRequire(import.meta.url), exports: {} };
vm.runInNewContext(compiled + `
  globalThis.workouts = { sessions, latestMonth, sessionsForMonth, latestDayForMonth, findSession, calendarDaysForMonth, calendarTone, shiftMonth, currentCalendarMonth, MonthNavigator, bodyAssessment, composition, previousBodyAssessment, previousComposition, segmentalFat };
`, context);
const data = context.workouts;

test("keeps August records and separates September from August", () => {
  assert.equal(data.sessions.length, 39);
  assert.equal(new Set(data.sessions.map((s) => s.date)).size, 39);
  assert.equal(data.sessionsForMonth(8).length, 11);
  assert.equal(data.sessionsForMonth(9).length, 9);
  assert.equal(data.sessionsForMonth(10).length, 8);
  assert.equal(data.sessionsForMonth(11).length, 10);
  assert.equal(data.sessionsForMonth(12).length, 1);
  assert.equal(data.findSession(8, 1), undefined);
  assert.equal(data.findSession(9, 1).date, "09.01");
  assert.equal(data.latestMonth, 12);
  assert.equal(data.latestDayForMonth(8), 28);
  assert.equal(data.latestDayForMonth(9), 30);
  assert.equal(data.latestDayForMonth(10), 30);
  assert.equal(data.latestDayForMonth(11), 30);
  assert.equal(data.latestDayForMonth(12), 1);
});

test("Sunday-first calendars put September 1 on Tuesday and keep month lengths", () => {
  const august = data.calendarDaysForMonth(8);
  const september = data.calendarDaysForMonth(9);
  assert.equal(august.indexOf(1), 6);
  assert.equal(september.indexOf(1), 2);
  assert.equal(august.filter(Boolean).length, 31);
  assert.equal(september.filter(Boolean).length, 30);
  assert.equal(august.length % 7, 0);
  assert.equal(september.length % 7, 0);
  assert.equal(september.includes(31), false);
});

test("September workout preserves screenshot values without adding cardio or stretching", () => {
  const workout = data.findSession(9, 1);
  assert.equal(workout.time, "13:00–14:00");
  assert.equal(workout.intensity, 75);
  assert.equal(workout.sleep, "良好");
  assert.equal(workout.feeling, "适中");
  assert.match(workout.warmup, /悬垂控腹30秒×2组/);
  assert.equal(workout.actions.length, 5);
  assert.match(workout.actions[0].sets, /4组 15次×助力65kg/);
  assert.match(workout.actions[1].sets, /4组 12次×自重/);
  assert.match(workout.actions[2].sets, /4组 8次 · 重量未记录/);
  assert.match(workout.actions[3].sets, /3组 15次×10kg/);
  assert.match(workout.actions[4].sets, /3组 15次×20kg；1组 15次×15kg/);
  assert.equal(data.calendarTone(workout), "blue");
  assert.match(data.calendarTone(data.findSession(8, 28)), /stretch-session/);
  assert.match(data.calendarTone(data.findSession(8, 19)), /cardio-session/);
});

test("September 3 chest workout preserves all screenshot sets and rest times", () => {
  const workout = data.findSession(9, 3);
  assert.equal(workout.time, "13:00–14:00");
  assert.equal(workout.intensity, 60);
  assert.equal(workout.sleep, "良好");
  assert.equal(workout.warmup, "胸椎灵活 · 前锯肌激活 · 肩袖热身");
  assert.equal(workout.actions.length, 5);
  assert.match(workout.actions[0].sets, /4组 12次×30kg · 间歇60秒/);
  assert.match(workout.actions[1].sets, /4组 15次×7.5kg · 间歇60秒/);
  assert.match(workout.actions[2].sets, /1组 12次×10kg；3组 15次×10kg · 间歇90秒/);
  assert.match(workout.actions[3].sets, /2组 12次×60kg · 间歇90秒/);
  assert.match(workout.actions[4].sets, /3组 15次×10kg · 间歇60秒/);
  assert.equal(workout.feeling, undefined);
  assert.equal(data.calendarTone(workout), "coral");
});

test("September 4 leg workout preserves screenshot values and breathing note", () => {
  const workout = data.findSession(9, 4);
  assert.equal(workout.part, "腿");
  assert.equal(workout.time, "15:00–16:00");
  assert.equal(workout.intensity, 80);
  assert.equal(workout.sleep, "良好");
  assert.equal(workout.feeling, "比较累");
  assert.equal(workout.warmup, "筋膜松解 · 动态伸展 · 毛毛虫");
  assert.equal(workout.groups, "腿部力量＋腿部拉伸");
  assert.equal(workout.extraSession, "14:00–15:00 拉伸课 · 腿部筋膜刀");
  assert.equal(workout.stretchSession, "14:00–15:00 拉伸课 · 腿部筋膜刀");
  assert.equal(workout.actions.length, 4);
  assert.match(workout.actions[0].sets, /4组 12次×50kg · 间歇90秒/);
  assert.match(workout.actions[1].sets, /4组 8次×50kg · 间歇90秒/);
  assert.match(workout.actions[2].sets, /3组 10次×7.5kg×2 · 间歇90秒/);
  assert.match(workout.actions[3].sets, /2组 10次×80kg · 间歇120秒 · 第二组做完头痛，呼吸需调整/);
  assert.match(data.calendarTone(workout), /lime stretch-session/);
});

test("September 9 records lower-body strength followed by a one-hour stretching class", () => {
  const workout = data.findSession(9, 9);
  assert.equal(workout.part, "腿");
  assert.equal(workout.groups, "腿部力量＋拉伸");
  assert.equal(workout.time, "18:30–19:30");
  assert.equal(workout.intensity, 70);
  assert.equal(workout.sleep, "一般");
  assert.equal(workout.feeling, "适中");
  assert.equal(workout.warmup, "筋膜松解 · 动态伸展");
  assert.equal(workout.extraSession, "19:30–20:30 拉伸课 · 1小时");
  assert.equal(workout.stretchSession, "19:30–20:30 拉伸课 · 1小时");
  assert.equal(workout.actions.length, 5);
  assert.match(workout.actions[0].sets, /12 \/ 10次×46.8kg/);
  assert.match(workout.actions[0].sets, /头皮疼，松解斜角肌并调整呼吸/);
  assert.match(workout.actions[1].sets, /3组 12次×10kg · 间歇90秒/);
  assert.match(workout.actions[2].sets, /4组 12次×46.8kg · 间歇90秒/);
  assert.match(workout.actions[3].sets, /3组 10次×12.5kg×2 · 间歇90秒/);
  assert.match(workout.actions[4].sets, /20 \/ 20 \/ 15 \/ 15次；20 \/ 20 \/ 20kg \/ 空/);
  assert.match(data.calendarTone(workout), /lime stretch-session/);
});

test("September 10 records chest and shoulder strength followed by incline cardio", () => {
  const workout = data.findSession(9, 10);
  assert.equal(workout.part, "胸");
  assert.equal(workout.groups, "胸部＋肩部＋有氧");
  assert.equal(workout.time, "18:15–19:15");
  assert.equal(workout.cardioTime, "19:15–19:45");
  assert.equal(workout.intensity, 75);
  assert.equal(workout.sleep, "良好");
  assert.equal(workout.feeling, "比较累");
  assert.equal(workout.warmup, "胸椎灵活 · 前锯肌激活 · 胸小肌松解 · 肩袖热身");
  assert.equal(workout.actions.length, 6);
  assert.match(workout.actions[0].sets, /4组 12次×25kg · 间歇60秒/);
  assert.match(workout.actions[1].sets, /12次×10 \/ 10 \/ 12.5 \/ 12.8kg · 间歇90秒/);
  assert.match(workout.actions[2].sets, /4组 12次×12.5kg · 间歇90秒/);
  assert.match(workout.actions[3].sets, /4组 12次×12.5kg · 间歇90秒/);
  assert.match(workout.actions[4].sets, /4组 12次×30kg · 间歇60秒/);
  assert.match(workout.actions[5].sets, /3组 12次×空杆 · 间歇60秒/);
  assert.equal(workout.cardio, "爬坡 · 30分钟 · 坡度12 · 速度3.5");
  assert.match(data.calendarTone(workout), /coral cardio-session/);
});

test("September 11 records back and forearm training without cardio or stretching", () => {
  const workout = data.findSession(9, 11);
  assert.equal(workout.part, "背");
  assert.equal(workout.groups, "背部＋小臂");
  assert.equal(workout.time, "08:30–09:30");
  assert.equal(workout.intensity, 75);
  assert.equal(workout.sleep, "良好");
  assert.equal(workout.feeling, "比较累");
  assert.equal(workout.warmup, "筋膜松解 · 肩袖激活");
  assert.equal(workout.actions.length, 6);
  assert.match(workout.actions[0].sets, /2组 15次 · 重量未记录/);
  assert.match(workout.actions[1].sets, /2组 30秒 · 与TRX Y形肩交叉进行/);
  assert.match(workout.actions[2].sets, /4组 10次×9档 · 间歇90秒/);
  assert.match(workout.actions[3].sets, /4组 12次×30kg · 间歇90秒/);
  assert.match(workout.actions[4].sets, /4组 15次×20kg · 间歇90秒/);
  assert.match(workout.actions[5].sets, /2组 2回合×1.25kg · 正反手交替 · 间歇60秒/);
  assert.equal(workout.cardio, null);
  assert.equal(workout.stretchSession, undefined);
  assert.equal(data.calendarTone(workout), "blue");
});

test("October 11 corrects strength time and records incline walking and tennis", () => {
  const workout = data.findSession(10, 11);
  assert.equal(workout.part, "背");
  assert.equal(workout.time, "14:00–15:00");
  assert.equal(workout.intensity, 80);
  assert.equal(workout.sleep, "良好");
  assert.equal(workout.feeling, "比较累");
  assert.equal(workout.warmup, "筋膜松解 · 肩袖热身 · 金刚撞");
  assert.equal(workout.cardio, "爬坡 · 20分钟");
  assert.equal(workout.cardioTime, null);
  assert.equal(workout.extraSession, "网球 · 1小时（具体时间未记录）");
  assert.equal(workout.actions.length, 6);
  assert.match(workout.actions[0].sets, /12次×10kg×2；3组 12次×15kg×2/);
  assert.match(workout.actions[1].sets, /4组 10次×自重/);
  assert.match(workout.actions[2].sets, /4组 10次 · 重量未记录/);
  assert.match(workout.actions[3].sets, /4组 12次×30kg/);
  assert.match(workout.actions[4].sets, /3组 12次 · 重量未记录/);
  assert.match(workout.actions[5].sets, /3组 15次×20kg/);
  assert.equal(data.calendarTone(workout), "blue cardio-session");
});

test("October 16 chest and shoulder session preserves each set from the screenshot", () => {
  const workout = data.findSession(10, 16);
  assert.equal(workout.part, "胸");
  assert.equal(workout.groups, "胸部＋肩部");
  assert.equal(workout.time, "18:00–19:00");
  assert.equal(workout.intensity, 80);
  assert.equal(workout.sleep, "一般");
  assert.equal(workout.warmup, "筋膜松解 · 核心激活 · 胸椎灵活 · 肩袖热身");
  assert.equal(workout.actions.length, 4);
  assert.match(workout.actions[0].sets, /3组 12次×27.5kg · 间歇60秒/);
  assert.match(workout.actions[1].sets, /1组 10次×10kg×2；3组 10次×15kg×2 · 间歇120秒/);
  assert.match(workout.actions[2].sets, /4组 12次×12.5kg×2 · 间歇90秒/);
  assert.match(workout.actions[3].sets, /4组 12次×12.5kg×2 · 间歇90秒/);
  assert.equal(workout.cardio, null);
  assert.equal(data.calendarTone(workout), "coral");
});

test("October 19 back workout records seven exercises with screenshot values", () => {
  const workout = data.findSession(10, 19);
  assert.equal(workout.part, "背");
  assert.equal(workout.time, "13:30–14:30");
  assert.equal(workout.intensity, 80);
  assert.equal(workout.sleep, "良好");
  assert.equal(workout.warmup, "筋膜松解");
  assert.equal(workout.actions.length, 7);
  assert.match(workout.actions[0].sets, /3组 15次 · 重量未记录 · 间歇60秒/);
  assert.match(workout.actions[1].sets, /3组 15次 · 重量未记录 · 间歇60秒/);
  assert.match(workout.actions[2].sets, /4组 12次 · 重量未记录 · 间歇90秒/);
  assert.match(workout.actions[3].sets, /4组 12次×30kg · 间歇90秒/);
  assert.match(workout.actions[4].sets, /4组 8次×35kg · 间歇90秒/);
  assert.match(workout.actions[5].sets, /4组 12次×25kg · 间歇90秒/);
  assert.match(workout.actions[6].sets, /3组 各1回合×5kg · 间歇60秒/);
  assert.equal(data.calendarTone(workout), "blue");
});

test("October 25 leg workout preserves weight progression and timed Copenhagen holds", () => {
  const workout = data.findSession(10, 25);
  assert.equal(workout.time, "14:00–15:00");
  assert.equal(workout.intensity, 90);
  assert.equal(workout.sleep, "良好");
  assert.equal(workout.warmup, "筋膜松解 · 核心激活 · 动态伸展");
  assert.equal(workout.actions.length, 7);
  assert.match(workout.actions[0].sets, /10次×36.8kg；3组 10次×56.8kg/);
  assert.match(workout.actions[1].sets, /10 \/ 10 \/ 10 \/ 8次×70 \/ 70 \/ 80 \/ 80kg/);
  assert.match(workout.actions[2].sets, /12次×10kg×2；3组 12次×12.5kg×2/);
  assert.match(workout.actions[3].sets, /4组 12次×160kg/);
  assert.match(workout.actions[4].sets, /需辅助抬臀/);
  assert.match(workout.actions[5].sets, /15 \/ 25 \/ 21秒/);
  assert.match(workout.actions[6].sets, /4组 15次×10kg/);
  assert.equal(data.calendarTone(workout), "lime");
});

test("repeated exercise names keep separate rows when switching workout days", () => {
  const october30 = data.findSession(10, 30);
  assert.equal(october30.actions.filter((a) => a.name === "杠铃颈后深蹲").length, 2);
  assert.equal((source.match(/key=\{`\$\{selectedSession\.date\}-\$\{index\}`\}/g) || []).length, 2);
  assert.doesNotMatch(source, /key=\{a\.name\}/);
  assert.equal(data.findSession(10, 6).actions.some((a) => a.name === "杠铃颈后深蹲"), false);
});

test("November 1 self-directed chest workout retains each weight and leaves unknown details unfilled", () => {
  const workout = data.findSession(11, 1);
  assert.equal(workout.part, "胸");
  assert.equal(workout.time, "时间未记录");
  assert.equal(workout.sleep, "一般");
  assert.equal(workout.intensity, 75);
  assert.equal(workout.warmup, "未记录");
  assert.equal(workout.actions.length, 5);
  assert.match(workout.actions[0].sets, /1组 12次×12.5kg；4组 12次×15kg/);
  assert.match(workout.actions[1].sets, /4组 12次×15kg/);
  assert.match(workout.actions[2].sets, /2组 12次×15kg；1组 10次×15kg；1组 12次×12.5kg/);
  assert.match(workout.actions[3].sets, /3组 15次×27kg/);
  assert.match(workout.actions[4].sets, /2组 12次×36kg；1组 10次×36kg；1组 12次×32kg/);
  assert.equal(workout.cardio, null);
  assert.equal(data.calendarTone(workout), "coral");
});

test("November 3 back workout records sets, short sleep and assessment", () => {
  const workout = data.findSession(11, 3);
  assert.equal(workout.part, "背");
  assert.equal(workout.time, "09:00–10:00");
  assert.equal(workout.sleep, "时间短");
  assert.equal(workout.intensity, 60);
  assert.match(workout.warmup, /筋膜松解 · 猫牛式 · Y\/T\/W肩部激活/);
  assert.equal(workout.assessment, "自主完成握棍转绳");
  assert.equal(workout.actions.length, 6);
  assert.match(workout.actions[0].sets, /3组 15次 · 重量未记录 · 间歇90秒/);
  assert.match(workout.actions[1].sets, /4组 8次 · 重量未记录 · 间歇2分钟/);
  assert.match(workout.actions[2].sets, /3组 12次×12.5kg · 间歇90秒/);
  assert.match(workout.actions[3].sets, /4组 12次×30kg · 间歇90秒/);
  assert.match(workout.actions[4].sets, /4组 15次×20kg · 间歇60秒/);
  assert.equal(workout.actions[5].name, "握棍转绳");
  assert.match(workout.actions[5].sets, /4组×1.25kg · 次数未记录/);
  assert.equal(workout.cardio, null);
  assert.equal(data.calendarTone(workout), "blue");
});

test("November 5 leg workout keeps jump rotations and failed 100kg attempt distinct", () => {
  const workout = data.findSession(11, 5);
  assert.equal(workout.time, "11:00–12:00");
  assert.equal(workout.sleep, "良好");
  assert.equal(workout.intensity, 90);
  assert.equal(workout.feeling, "比较累");
  assert.equal(workout.warmup, "筋膜松解 · 动态伸展");
  assert.equal(workout.actions.length, 8);
  assert.match(workout.actions[0].sets, /第1组原地；第2组转体90°；第3组转体180°/);
  assert.match(workout.actions[1].sets, /10次×60kg；5次×80kg；5次×90kg/);
  assert.match(workout.actions[2].sets, /第1组 3次×100kg；第2组 3次×100kg，最后一次尝试未拉起（未计入完成次数）/);
  assert.match(workout.actions[3].sets, /2组 12次×40kg/);
  assert.match(workout.actions[4].sets, /3组 12次×60kg/);
  assert.match(workout.actions[5].sets, /12次×60kg；8次×60kg；12次×40kg；12次×40kg/);
  assert.match(workout.actions[6].sets, /3组 12次×7.5kg×2/);
  assert.match(workout.actions[7].sets, /4组 15次×25kg/);
  assert.equal(workout.cardio, null);
});

test("November 10 chest workout and stair cardio keep timing and intensity separate", () => {
  const workout = data.findSession(11, 10);
  assert.equal(workout.time, "14:00–15:00");
  assert.equal(workout.cardioTime, "15:00–15:30");
  assert.equal(workout.intensity, 80);
  assert.equal(workout.sleep, "良好");
  assert.equal(workout.feeling, "比较累");
  assert.equal(workout.warmup, "筋膜松解 · 胸椎灵活 · 前锯肌激活");
  assert.equal(workout.assessment, "自主完成腹部训练");
  assert.equal(workout.actions.length, 6);
  assert.match(workout.actions[0].sets, /3组 12次×25kg · 间歇90秒/);
  assert.match(workout.actions[1].sets, /3组 10次×50kg · 辅助完成 · 间歇2分钟/);
  assert.match(workout.actions[2].sets, /4组 12次×20kg · 间歇2分钟/);
  assert.match(workout.actions[3].sets, /3组 12次×5kg · 间歇2分钟/);
  assert.match(workout.actions[4].sets, /3组 12次×37.5kg · 间歇2分钟/);
  assert.equal(workout.actions[5].name, "卷腹机");
  assert.equal(workout.actions[5].sets, "空杆 · 3个方向各2组 · 次数未记录");
  assert.equal(workout.cardio, "爬楼梯 · 30分钟 · 强度档位3–4");
  assert.match(data.calendarTone(workout), /coral cardio-session/);
});

test("November 11 back workout preserves six screenshot exercises", () => {
  const workout = data.findSession(11, 11);
  assert.equal(workout.time, "19:45–20:45");
  assert.equal(workout.intensity, 70);
  assert.equal(workout.sleep, "良好");
  assert.equal(workout.feeling, "适中");
  assert.equal(workout.warmup, "筋膜松解 · 胸椎灵活");
  assert.equal(workout.actions.length, 6);
  assert.match(workout.actions[0].sets, /3组 15次.*间歇60秒/);
  assert.match(workout.actions[1].sets, /3组 15次.*间歇60秒/);
  assert.match(workout.actions[2].sets, /4组 12次×35kg · 间歇90秒/);
  assert.match(workout.actions[3].sets, /4组 12次×35kg · 间歇90秒/);
  assert.match(workout.actions[4].sets, /4组 10次.*间歇2分钟/);
  assert.match(workout.actions[5].sets, /4组 12次×25kg · 间歇60秒/);
  assert.equal(workout.cardio, null);
  assert.equal(data.calendarTone(workout), "blue");
});

test("November 15 leg workout records autonomous warmup and screenshot sets", () => {
  const workout = data.findSession(11, 15);
  assert.equal(workout.part, "腿");
  assert.equal(workout.time, "14:20–15:20");
  assert.equal(workout.intensity, 80);
  assert.equal(workout.sleep, "良好");
  assert.equal(workout.feeling, "很累");
  assert.equal(workout.warmup, "自主热身：拉伸 · 跪跳起3组");
  assert.equal(workout.actions.length, 4);
  assert.match(workout.actions[0].sets, /10次×40kg；10次×40kg；10次×60kg · 间歇2分钟/);
  assert.match(workout.actions[1].sets, /10次×60kg；3组 8次×80kg · 间歇3分钟/);
  assert.match(workout.actions[2].sets, /10次×60kg；10次×60kg；10次×40kg；10次×40kg · 间歇2分钟/);
  assert.match(workout.actions[3].sets, /3组 12次×15kg×2 · 间歇2分钟/);
  assert.equal(workout.cardio, null);
  assert.equal(data.calendarTone(workout), "lime");
});

test("month navigation handles year boundaries, leap years and empty months without repeating records", () => {
  const next = data.shiftMonth(2026, 12, 1);
  const previous = data.shiftMonth(2026, 1, -1);
  assert.equal(next.year, 2027);
  assert.equal(next.month, 1);
  assert.equal(previous.year, 2025);
  assert.equal(previous.month, 12);
  assert.equal(data.calendarDaysForMonth(2, 2028).filter(Boolean).length, 29);
  assert.equal(data.calendarDaysForMonth(2, 2027).filter(Boolean).length, 28);
  assert.equal(data.sessionsForMonth(9, 2027).length, 0);
  assert.equal(data.findSession(9, 3, 2027), undefined);
  assert.equal(data.latestDayForMonth(9, 2027), 1);
  assert.equal(data.sessionsForMonth(10, 2026).length, 8);
  const current = data.currentCalendarMonth(new Date(2026, 8, 3));
  assert.equal(current.year, 2026);
  assert.equal(current.month, 9);
});

test("initial page shows latest workout with arrows, direct month selection and return to current month", () => {
  const html = renderToStaticMarkup(createElement(context.exports.default));
  const text = html.replace(/<[^>]*>/g, "");
  assert.match(text, /12月训练月历/);
  assert.match(text, /14:00–15:00/);
  assert.match(text, /胸部＋肩部力量/);
  assert.match(text, /3组 12次×45kg/);
  assert.match(text, /全身拉伸1小时/);
  assert.match(text, /爬楼机 · 30分钟 · 强度6 · 心率150/);
  assert.match(text, /累计完成39次训练/);
  assert.doesNotMatch(html, /cardio-dot/);
  assert.match(html, /aria-label="上个月"/);
  assert.match(html, /aria-label="下个月"/);
  assert.match(html, /class="month-title"[^>]*aria-label="2026年12月，选择年月"/);
  assert.match(html, /aria-label="选择年份"/);
  assert.match(html, /value="2026" selected=""/);
  for (let month = 1; month <= 12; month++) {
    assert.ok(html.includes(`aria-label="2026年${month}月" aria-pressed="${month === 12}"`));
  }
  assert.match(text, /回到本月/);
  assert.match(html, /aria-label="2026年12月1日胸＋肩部训练，查看训练细节"/);
  assert.doesNotMatch(html, /aria-label="2026年11月32日/);
});

test("navigator disables year boundary arrows and leaves only the selected month pressed", () => {
  const first = renderToStaticMarkup(createElement(data.MonthNavigator, { year: 1900, month: 1, onChange() {} }));
  const last = renderToStaticMarkup(createElement(data.MonthNavigator, { year: 2100, month: 12, onChange() {} }));
  assert.match(first, /aria-label="上个月" disabled=""/);
  assert.match(first, /aria-label="上一年" disabled=""/);
  assert.match(last, /aria-label="下个月" disabled=""/);
  assert.match(last, /aria-label="下一年" disabled=""/);
  assert.equal((first.match(/aria-pressed="true"/g) || []).length, 1);
  assert.equal((last.match(/aria-pressed="true"/g) || []).length, 1);
});

test("September 4 body assessment keeps the complete Visbody snapshot and comparison", () => {
  assert.equal(data.previousBodyAssessment.date, "2026.09.04");
  assert.equal(data.previousBodyAssessment.time, "14:47");
  assert.equal(data.previousBodyAssessment.comparedWith, "2026.08.16");
  assert.equal(data.previousBodyAssessment.bodyScore, 69);
  assert.equal(data.previousBodyAssessment.postureScore, 83);
  assert.equal(data.previousComposition.length, 15);
  const metric = (name) => data.previousComposition.find((item) => item.name === name);
  assert.equal(metric("体重").value, "69.3");
  assert.equal(metric("体重").change, "↓0.2");
  assert.equal(metric("体脂率").value, "22.8");
  assert.equal(metric("肌肉量").value, "50.4");
  assert.equal(metric("骨骼肌").value, "31.2");
  assert.equal(metric("总水分").value, "38.6");
  assert.equal(metric("基础代谢").value, "1567.5");
  assert.equal(metric("腰臀比").value, "0.88");
  assert.deepEqual(Array.from(data.segmentalFat, (item) => Array.from(item)), [
    ["右上肢", "0.8"], ["左上肢", "0.9"], ["躯干", "8.3"], ["右下肢", "2.4"], ["左下肢", "2.4"],
  ]);
});
