"use client";
import { useEffect, useRef, useState } from "react";

const sessions = [
  {
    date: "08.03",
    part: "胸",
    intensity: 70,
    note: "胸部基础容量",
    tone: "coral",
    time: "08:00–09:00",
    cardioTime: null,
    mode: "力量训练 · 胸部",
    sleep: "一般",
    warmup: "筋膜松解 · 胸椎灵活 · 肩袖热身",
    calories: "280–380",
    actions: [
      { name: "杠铃平板卧推", sets: "12×20kg；3组 12×30kg" },
      { name: "哑铃上斜卧推", sets: "2组 12×10kg；12×7.5kg" },
      { name: "助力双杠臂屈伸", sets: "10×助力50kg；2组 10×助力55kg" },
      { name: "坐姿推胸", sets: "3组 12×20kg" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "08.04",
    part: "背",
    intensity: 70,
    note: "垂直拉与水平拉",
    tone: "blue",
    time: "11:00–12:00",
    cardioTime: null,
    mode: "力量训练 · 背部",
    sleep: "一般",
    warmup: "筋膜松解 · 胸椎灵活",
    calories: "300–410",
    actions: [
      { name: "助力引体向上", sets: "4组 10×助力45kg" },
      { name: "仰卧上斜划船", sets: "4组 10×自重" },
      { name: "对握下拉", sets: "4组 10×25kg" },
      { name: "对握坐姿划船", sets: "4组 12×20kg" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "08.06",
    part: "腿",
    intensity: 85,
    note: "深蹲主导训练",
    tone: "lime",
    time: "10:00–11:00",
    cardioTime: null,
    mode: "力量训练 · 腿部",
    sleep: "一般",
    warmup: "筋膜松解 · 动态伸展",
    calories: "390–500",
    actions: [
      { name: "泽奇深蹲", sets: "12×20kg；3组 12×40kg" },
      { name: "保加利亚分腿蹲", sets: "12×自重；3组 12×10kg" },
      { name: "哈克深蹲", sets: "3组 10×40kg" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "08.10",
    part: "胸",
    intensity: 70,
    note: "胸部力量＋独立有氧",
    tone: "coral",
    time: "09:00–10:00",
    cardioTime: "10:00–10:30",
    hideCardioMark: true,
    mode: "力量训练＋有氧训练",
    sleep: "良好 · 6小时",
    warmup: "筋膜松解 · 胸椎灵活 · 肩袖热身 · 前锯肌激活 · 呼吸",
    calories: "590–750",
    actions: [
      { name: "杠铃平板卧推", sets: "4组 12×20kg" },
      { name: "哑铃上斜卧推", sets: "4组 12×7.5kg" },
      { name: "杠铃下斜卧推", sets: "4组 12×20kg" },
      { name: "坐姿推胸", sets: "4组 12×25kg" },
      { name: "蝴蝶机夹胸", sets: "4组 12×20kg" },
    ],
    cardio: "爬楼机 · 30分钟",
    strengthCalories: "300–410",
    cardioCalories: "290–340",
  },
  {
    date: "08.14",
    part: "背",
    intensity: 80,
    note: "引体容量明显提升",
    tone: "blue",
    time: "21:00–22:00",
    cardioTime: null,
    mode: "力量训练 · 背部",
    sleep: "较差",
    warmup: "筋膜松解 · 胸椎灵活 · 前锯肌激活 · 靠墙天使",
    calories: "330–440",
    actions: [
      { name: "助力引体向上", sets: "12 / 12 / 10 / 10×助力45kg" },
      { name: "绳索对握下拉", sets: "4组 12×50kg" },
      { name: "绳索对握划船", sets: "12×50kg；3组 12×40kg" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "08.16",
    part: "腿",
    intensity: 80,
    note: "完整臀腿后侧＋核心",
    tone: "lime",
    time: "14:00–16:00",
    cardioTime: null,
    mode: "力量训练 · 腿部＋核心",
    sleep: "良好",
    warmup: "筋膜松解 · 核心激活 · 动态伸展",
    calories: "700–900",
    actions: [
      { name: "泽奇深蹲", sets: "3组 12×20kg；12×50kg" },
      { name: "犀牛深蹲", sets: "4组 12×40kg" },
      { name: "哈克深蹲", sets: "4组 12×30kg" },
      { name: "杠铃罗马尼亚硬拉", sets: "4组 12×40kg" },
      { name: "坐姿腿弯举", sets: "4组 15×25kg" },
      { name: "坐姿腿屈伸", sets: "4组 15×25kg" },
      { name: "负重卷腹", sets: "4组 15×10kg" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "08.19",
    part: "胸",
    groups: "胸部＋肩部＋腹部",
    intensity: 75,
    note: "胸肩推动＋腹部稳定",
    tone: "coral",
    time: "19:45–20:45",
    mode: "力量训练＋爬坡有氧 · 胸肩腹",
    sleep: "良好",
    warmup: "胸椎灵活 · 肩袖热身 · 前锯肌激活",
    calories: "560–700",
    actions: [
      { name: "史密斯站姿推肩", sets: "3组 15×空" },
      { name: "蝴蝶机坐姿推肩", sets: "3组 15×20kg" },
      { name: "蝴蝶机上斜卧推", sets: "4组 12×25kg" },
      { name: "固定分推平板卧推", sets: "4组 10×5kg" },
      { name: "固定下斜夹胸", sets: "3组 12×20kg" },
      { name: "固定卷腹", sets: "4组 12×空" },
    ],
    cardio: "爬坡机 · 30分钟",
    cardioTime: "20:45–21:15",
    hideCardioMark: true,
    cardioHeartRate: 120,
    strengthCalories: "280–390",
    cardioCalories: "280–310",
  },
  {
    date: "08.20",
    part: "背",
    groups: "背部",
    intensity: 60,
    note: "感受动作发力",
    tone: "blue",
    time: "19:30–20:30",
    cardioTime: null,
    mode: "力量训练 · 背部",
    sleep: "良好",
    warmup: "筋膜松解 · 胸椎灵活 · 前锯肌激活",
    calories: "300–420",
    actions: [
      { name: "悬垂控腿", sets: "2组 25秒×自重 · 间歇60秒" },
      { name: "助力引体", sets: "10×50kg；10×50kg；15×60kg；15×60kg" },
      { name: "窄距坐姿划船", sets: "15×20kg；15×20kg；15×15kg；15×15kg" },
      { name: "反手窄距下拉", sets: "15×20kg；15×20kg；15×25kg；15×25kg" },
      { name: "TRX划船", sets: "4组 15×自重" },
      { name: "悬垂抬腿", sets: "3组 15×自重" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "08.25",
    part: "腿",
    groups: "腿部",
    intensity: 75,
    note: "西安健身房 · 自主训练",
    tone: "lime",
    time: "13:30–15:00",
    cardioTime: null,
    mode: "力量训练 · 腿部",
    sleep: "良好",
    warmup: "前锯肌激活 · 腿部拉伸激活",
    calories: "650–850",
    actions: [
      { name: "泽奇深蹲", sets: "3组 12×30kg；1组 12×50kg" },
      { name: "保加利亚分腿蹲", sets: "4组 12×10kg" },
      { name: "杠铃罗马尼亚硬拉", sets: "2组 12×40kg；1组 12×20kg；1组 12×30kg" },
      { name: "哈克深蹲", sets: "2组 12×40kg；1组 12×50kg；1组 12×65kg" },
      { name: "坐姿腿弯举", sets: "4组 15×30kg" },
      { name: "站姿腿屈伸", sets: "4组 15×0kg" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "08.27",
    part: "胸＋背",
    groups: "胸部＋背部＋腹部",
    intensity: 80,
    note: "胸背复合训练＋核心",
    tone: "split-chest-back",
    time: "15:00–16:00",
    cardioTime: null,
    mode: "力量训练 · 胸背腹",
    sleep: "良好",
    warmup: "筋膜松解 · 前锯肌激活 · 胸椎旋转",
    extraSession: "14:00–15:00 拉伸课 · 上半身筋膜松解",
    stretchSession: "14:00–15:00 拉伸课 · 上半身筋膜松解",
    calories: "480–620",
    actions: [
      { name: "杠铃平板卧推", sets: "4组 8×40kg" },
      { name: "固定俯身划船", sets: "4组 8×20kg" },
      { name: "蝴蝶机上斜推胸", sets: "4组 12×25kg" },
      { name: "背大下拉", sets: "4组 12×40kg" },
      { name: "固定下斜卧推", sets: "4组 12×45kg" },
      { name: "龙门架坐姿划船", sets: "4组 12×13kg" },
      { name: "蝴蝶机下拉", sets: "4组 12×30kg" },
      { name: "坐姿水平夹胸", sets: "4组 12×15kg" },
      { name: "固定卷腹", sets: "4组 15×空" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "08.28",
    part: "腿",
    groups: "腿部力量＋腿部拉伸",
    intensity: 95,
    note: "高强度腿部训练 · 很累",
    tone: "lime",
    time: "18:00–19:00",
    cardioTime: null,
    mode: "力量训练 · 腿部",
    sleep: "良好",
    diet: "已进食",
    warmup: "慢跑10分钟 · 筋膜松解 · 核心激活 · 动态伸展",
    stretchSession: "腿部拉伸",
    calories: "480–620",
    actions: [
      { name: "弓步交叉跳", sets: "1组 12次 · 神经激活" },
      { name: "泽奇深蹲", sets: "4组 10×50kg · 间歇90秒" },
      { name: "杠铃罗马尼亚硬拉", sets: "4组 12×40kg · 间歇90秒" },
      { name: "弓步行走", sets: "3组 12×12.5kg×2 · 间歇120秒" },
      { name: "俯卧腿弯举", sets: "12 / 15 / 15 / 15×空杠 · 间歇60秒" },
      { name: "杠铃臀推", sets: "12×50kg；3组 12×70kg · 间歇90秒" },
      { name: "哈克深蹲", sets: "4组 12×40kg · 间歇90秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "09.01",
    part: "背",
    intensity: 75,
    note: "背部拉力训练 · 感受适中",
    feeling: "适中",
    tone: "blue",
    time: "13:00–14:00",
    cardioTime: null,
    mode: "力量训练 · 背部",
    sleep: "良好",
    warmup: "筋膜松解 · 胸椎灵活 · 肩袖热身 · 悬垂控腹30秒×2组",
    calories: null,
    actions: [
      { name: "助力引体", sets: "4组 15次×助力65kg · 间歇90秒" },
      { name: "仰卧正手划船", sets: "4组 12次×自重 · 间歇90秒" },
      { name: "蹲起辅助引体", sets: "4组 8次 · 重量未记录 · 间歇90秒" },
      { name: "单臂哑铃划船", sets: "3组 15次×10kg · 间歇60秒" },
      { name: "直臂下压", sets: "3组 15次×20kg；1组 15次×15kg · 间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "09.03",
    part: "胸",
    intensity: 60,
    note: "胸部推举与夹胸训练",
    tone: "coral",
    time: "13:00–14:00",
    cardioTime: null,
    mode: "力量训练 · 胸部",
    sleep: "良好",
    warmup: "胸椎灵活 · 前锯肌激活 · 肩袖热身",
    calories: null,
    actions: [
      { name: "蝴蝶机夹胸", sets: "4组 12次×30kg · 间歇60秒" },
      { name: "哑铃上斜卧推", sets: "4组 15次×7.5kg · 间歇60秒" },
      { name: "哑铃平板卧推", sets: "1组 12次×10kg；3组 15次×10kg · 间歇90秒" },
      { name: "双杠臂屈伸", sets: "2组 12次×60kg · 间歇90秒" },
      { name: "单臂蝴蝶机夹胸", sets: "3组 15次×10kg · 间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "09.04",
    part: "腿",
    groups: "腿部力量＋腿部拉伸",
    intensity: 80,
    note: "下肢深蹲与髋伸训练 · 比较累",
    feeling: "比较累",
    tone: "lime",
    time: "15:00–16:00",
    cardioTime: null,
    mode: "力量训练 · 下肢",
    sleep: "良好",
    warmup: "筋膜松解 · 动态伸展 · 毛毛虫",
    extraSession: "14:00–15:00 拉伸课 · 腿部筋膜刀",
    stretchSession: "14:00–15:00 拉伸课 · 腿部筋膜刀",
    calories: null,
    actions: [
      { name: "泽奇深蹲", sets: "4组 12次×50kg · 间歇90秒" },
      { name: "杠铃罗马尼亚硬拉", sets: "4组 8次×50kg · 间歇90秒" },
      { name: "保加利亚箭步", sets: "3组 10次×7.5kg×2 · 间歇90秒" },
      { name: "哈克深蹲", sets: "2组 10次×80kg · 间歇120秒 · 第二组做完头痛，呼吸需调整" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "09.09",
    part: "腿",
    groups: "腿部力量＋拉伸",
    intensity: 70,
    note: "下肢力量＋拉伸 · 感受适中",
    feeling: "适中",
    tone: "lime",
    time: "18:30–19:30",
    cardioTime: null,
    mode: "力量训练 · 下肢",
    sleep: "一般",
    warmup: "筋膜松解 · 动态伸展",
    extraSession: "19:30–20:30 拉伸课 · 1小时",
    stretchSession: "19:30–20:30 拉伸课 · 1小时",
    calories: null,
    actions: [
      { name: "泽奇深蹲", sets: "12 / 10次×46.8kg · 头皮疼，松解斜角肌并调整呼吸" },
      { name: "单腿硬拉", sets: "3组 12次×10kg · 间歇90秒" },
      { name: "杠铃罗马硬拉", sets: "4组 12次×46.8kg · 间歇90秒" },
      { name: "哑铃弓步行走", sets: "3组 10次×12.5kg×2 · 间歇90秒" },
      { name: "坐姿勾脚背", sets: "20 / 20 / 15 / 15次；20 / 20 / 20kg / 空 · 间歇90秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "09.10",
    part: "胸",
    groups: "胸部＋肩部＋有氧",
    intensity: 75,
    note: "胸肩推举＋爬坡有氧 · 比较累",
    feeling: "比较累",
    tone: "coral",
    time: "18:15–19:15",
    cardioTime: "19:15–19:45",
    mode: "力量训练 · 胸部＋肩部",
    sleep: "良好",
    warmup: "胸椎灵活 · 前锯肌激活 · 胸小肌松解 · 肩袖热身",
    calories: null,
    actions: [
      { name: "蝴蝶机夹胸", sets: "4组 12次×25kg · 间歇60秒" },
      { name: "哑铃上斜卧推", sets: "12次×10 / 10 / 12.5 / 12.8kg · 间歇90秒" },
      { name: "哑铃平板卧推", sets: "4组 12次×12.5kg · 间歇90秒" },
      { name: "哑铃下斜卧推", sets: "4组 12次×12.5kg · 间歇90秒" },
      { name: "坐姿推胸", sets: "4组 12次×30kg · 间歇60秒" },
      { name: "史密斯推肩", sets: "3组 12次×空杆 · 间歇60秒" },
    ],
    cardio: "爬坡 · 30分钟 · 坡度12 · 速度3.5",
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "09.11",
    part: "背",
    groups: "背部＋小臂",
    intensity: 75,
    note: "背部拉力＋小臂训练 · 比较累",
    feeling: "比较累",
    tone: "blue",
    time: "08:30–09:30",
    cardioTime: null,
    mode: "力量训练 · 背部＋小臂",
    sleep: "良好",
    warmup: "筋膜松解 · 肩袖激活",
    calories: null,
    actions: [
      { name: "TRX Y形肩", sets: "2组 15次 · 重量未记录" },
      { name: "悬垂控腹", sets: "2组 30秒 · 与TRX Y形肩交叉进行" },
      { name: "仰卧反手史密斯划船", sets: "4组 10次×9档 · 间歇90秒" },
      { name: "高位下拉", sets: "4组 12次×30kg · 间歇90秒" },
      { name: "坐姿划船", sets: "4组 15次×20kg · 间歇90秒" },
      { name: "站姿卷绳", sets: "2组 2回合×1.25kg · 正反手交替 · 间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "09.25",
    part: "腿",
    groups: "腿部力量＋拉伸",
    intensity: 90,
    note: "下肢力量＋拉伸 · 很累",
    feeling: "很累",
    tone: "lime",
    time: "07:45–08:45",
    cardioTime: null,
    mode: "力量训练 · 下肢",
    sleep: "良好",
    warmup: "筋膜松解 · 核心激活 · 动态伸展",
    extraSession: "拉伸课 · 30分钟",
    stretchSession: "拉伸课 · 30分钟",
    calories: null,
    actions: [
      { name: "弓步上台阶转体", sets: "3组 15次×5kg · 间歇60秒" },
      { name: "泽奇深蹲", sets: "4组 12次×50kg · 间歇90秒" },
      { name: "杠铃罗马硬拉", sets: "4组 12次×50kg · 间歇90秒" },
      { name: "哑铃弓步行走", sets: "4组 10次×15kg×2 · 间歇120秒" },
      { name: "杠铃臀推", sets: "4组 15次×70kg · 间歇90秒" },
      { name: "器械髋内收", sets: "4组 15次×30kg · 间歇90秒" },
      { name: "坐姿勾脚背", sets: "4组 15次×10kg · 间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "09.26",
    part: "胸",
    groups: "胸部力量",
    intensity: 80,
    note: "胸部力量训练 · 比较累",
    feeling: "比较累",
    tone: "coral",
    time: "14:00–15:00",
    cardioTime: null,
    mode: "力量训练 · 胸部",
    sleep: "良好",
    warmup: "筋膜松解 · 核心激活 · 胸椎灵活",
    calories: null,
    actions: [
      { name: "蝴蝶机夹胸", sets: "4组 15次×20kg · 间歇60秒" },
      { name: "哑铃上斜卧推", sets: "4组 12次×12.5kg×2 · 间歇90秒" },
      { name: "哑铃平板卧推", sets: "4组 8次×15kg×2 · 间歇90秒" },
      { name: "哑铃下斜卧推", sets: "4组 12次×12.5kg×2 · 间歇90秒" },
      { name: "坐姿推胸", sets: "4组 12次×30kg · 间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "09.30",
    part: "背",
    groups: "背部＋二头",
    intensity: 80,
    note: "背部拉力＋二头训练 · 比较累",
    feeling: "比较累",
    tone: "blue",
    time: "09:00–10:00",
    cardioTime: null,
    mode: "力量训练 · 背部＋二头",
    sleep: "良好",
    warmup: "筋膜松解 · 肩袖热身",
    calories: null,
    actions: [
      { name: "助力引体", sets: "4组 10次×50kg · 间歇90秒" },
      { name: "俯身哑铃划船", sets: "4组 12次×10kg×2 · 间歇60秒" },
      { name: "蝴蝶机下拉", sets: "4组 12次×35kg · 间歇90秒" },
      { name: "对握坐姿划船", sets: "3组 20次×26kg · 间歇60秒" },
      { name: "纽泰克下拉", sets: "3组 12次×50kg · 间歇90秒" },
      { name: "Max二头弯举", sets: "3组 10次×5kg · 间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "10.04",
    part: "腿",
    groups: "腿部力量",
    intensity: 90,
    note: "下肢力量训练 · 很累",
    feeling: "很累",
    tone: "lime",
    time: "08:00–10:00",
    cardioTime: null,
    mode: "力量训练 · 下肢",
    sleep: "良好",
    warmup: "筋膜松解 · 核心激活 · 动态伸展",
    calories: null,
    actions: [
      { name: "泽奇深蹲", sets: "10次×40kg；3组 8次×60kg · 间歇3分钟" },
      { name: "杠铃相扑硬拉", sets: "2组 12次×40kg · 间歇120秒" },
      { name: "杠铃相扑硬拉", sets: "4组 12次×60kg · 间歇2分钟" },
      { name: "弓步行走", sets: "3组 15次×7.5kg×2 · 间歇60秒" },
      { name: "杠铃臀推", sets: "4组 20次×60kg · 间歇60秒" },
      { name: "坐姿髋内收", sets: "4组 20次×20kg · 间歇60秒" },
      { name: "坐姿勾脚背", sets: "4组 25次×空杆 · 间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "10.06",
    part: "胸",
    groups: "胸部＋肩部",
    intensity: 70,
    note: "胸肩力量训练 · 比较累",
    feeling: "比较累",
    tone: "coral",
    time: "09:00–10:00",
    cardioTime: null,
    mode: "力量训练 · 胸部＋肩部",
    sleep: "良好",
    warmup: "筋膜松解 · 肩袖热身 · 金刚撞",
    calories: null,
    actions: [
      { name: "蝴蝶机夹胸", sets: "3组 15次×25kg · 间歇60秒" },
      { name: "哑铃上斜卧推", sets: "4组 12次×12.5kg×2 · 间歇90秒" },
      { name: "哑铃平板卧推", sets: "7 / 8 / 7 / 10次×15kg×2 · 间歇90秒" },
      { name: "哑铃下斜卧推", sets: "4组 12次×12.5kg×2 · 间歇90秒" },
      { name: "哑铃侧平举", sets: "4组 20次×2.5kg×2 · 间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "10.11",
    part: "背",
    groups: "背部力量＋有氧＋网球",
    intensity: 80,
    note: "背部力量＋爬坡＋网球 · 比较累",
    feeling: "比较累",
    tone: "blue",
    time: "14:00–15:00",
    cardioTime: null,
    mode: "力量训练 · 背部",
    sleep: "良好",
    warmup: "筋膜松解 · 肩袖热身 · 金刚撞",
    calories: null,
    actions: [
      { name: "俯身哑铃划船", sets: "12次×10kg×2；3组 12次×15kg×2 · 间歇90秒" },
      { name: "弹力带引体", sets: "4组 10次×自重 · 间歇90秒" },
      { name: "TRX 划船", sets: "4组 10次 · 重量未记录 · 间歇90秒" },
      { name: "单肩下拉", sets: "4组 12次×30kg · 间歇90秒" },
      { name: "TRX Y形肩", sets: "3组 12次 · 重量未记录 · 间歇90秒" },
      { name: "蝴蝶机反向飞鸟", sets: "3组 15次×20kg · 间歇60秒" },
    ],
    cardio: "爬坡 · 20分钟",
    extraSession: "网球 · 1小时（具体时间未记录）",
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "10.16",
    part: "胸",
    groups: "胸部＋肩部",
    intensity: 80,
    note: "胸肩力量训练 · 比较累",
    feeling: "比较累",
    tone: "coral",
    time: "18:00–19:00",
    cardioTime: null,
    mode: "力量训练 · 胸部＋肩部",
    sleep: "一般",
    warmup: "筋膜松解 · 核心激活 · 胸椎灵活 · 肩袖热身",
    calories: null,
    actions: [
      { name: "蝴蝶机夹胸", sets: "3组 12次×27.5kg · 间歇60秒" },
      { name: "哑铃平板卧推", sets: "1组 10次×10kg×2；3组 10次×15kg×2 · 间歇120秒" },
      { name: "哑铃上斜卧推", sets: "4组 12次×12.5kg×2 · 间歇90秒" },
      { name: "哑铃下斜卧推", sets: "4组 12次×12.5kg×2 · 间歇90秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "10.19",
    part: "背",
    groups: "背部力量",
    intensity: 80,
    note: "背部力量训练 · 比较累",
    feeling: "比较累",
    tone: "blue",
    time: "13:30–14:30",
    cardioTime: null,
    mode: "力量训练 · 背部",
    sleep: "良好",
    warmup: "筋膜松解",
    calories: null,
    actions: [
      { name: "TRX 肩飞机", sets: "3组 15次 · 重量未记录 · 间歇60秒" },
      { name: "TRX Y形肩", sets: "3组 15次 · 重量未记录 · 间歇60秒" },
      { name: "弹力带引体", sets: "4组 12次 · 重量未记录 · 间歇90秒" },
      { name: "俯身杠铃划船", sets: "4组 12次×30kg · 间歇90秒" },
      { name: "高位下拉", sets: "4组 8次×35kg · 间歇90秒" },
      { name: "坐姿划船", sets: "4组 12次×25kg · 间歇90秒" },
      { name: "握棍转绳", sets: "3组 各1回合×5kg · 间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "10.25",
    part: "腿",
    groups: "腿部力量",
    intensity: 90,
    note: "腿部力量训练 · 很累",
    feeling: "很累",
    tone: "lime",
    time: "14:00–15:00",
    cardioTime: null,
    mode: "力量训练 · 下肢",
    sleep: "良好",
    warmup: "筋膜松解 · 核心激活 · 动态伸展",
    calories: null,
    actions: [
      { name: "泽奇深蹲", sets: "10次×36.8kg；3组 10次×56.8kg · 间歇2分钟" },
      { name: "垫上相扑硬拉", sets: "10 / 10 / 10 / 8次×70 / 70 / 80 / 80kg · 间歇2分钟" },
      { name: "弓步行走", sets: "12次×10kg×2；3组 12次×12.5kg×2 · 间歇2分钟" },
      { name: "倒蹬", sets: "4组 12次×160kg · 间歇2分钟" },
      { name: "仰卧TRX腿弯举", sets: "4组 12次 · 重量未记录 · 需辅助抬臀 · 间歇2分钟" },
      { name: "哥本哈克撑", sets: "15 / 25 / 21秒 · 重量未记录 · 间歇90秒" },
      { name: "坐姿勾脚背", sets: "4组 15次×10kg · 间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "10.28",
    part: "胸",
    groups: "胸部＋肩部",
    intensity: 90,
    note: "胸肩力量＋爬楼梯30分钟 · 比较累",
    feeling: "比较累",
    tone: "coral",
    time: "19:00–20:00",
    cardioTime: null,
    mode: "力量训练 · 胸部＋肩部",
    sleep: "良好",
    warmup: "肩袖热身 · 胸椎灵活",
    calories: null,
    actions: [
      { name: "杠铃平板卧推", sets: "10次×20kg；8次×40kg；8次×50kg；4次×60kg（辅助） · 间歇3分钟" },
      { name: "哑铃上斜卧推", sets: "4组 12次×15kg×2 · 间歇2分钟" },
      { name: "Panatta下斜卧推", sets: "4组 12次×5kg · 间歇2分钟" },
      { name: "纽泰克下斜夹胸", sets: "3组 12次×20kg · 间歇90秒" },
      { name: "龙门架单肩侧飞鸟", sets: "4组 15次×5kg · 无间歇" },
    ],
    cardio: "爬楼梯 · 30分钟（力量训练结束后）",
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "10.30",
    part: "腿",
    groups: "腿部力量",
    intensity: 80,
    note: "腿部力量训练 · 比较累",
    feeling: "比较累",
    tone: "lime",
    time: "16:40–17:40",
    cardioTime: null,
    mode: "力量训练 · 下肢",
    sleep: "好",
    warmup: "筋膜松解 · 核心激活 · 动态伸展",
    calories: null,
    actions: [
      { name: "跪跳起", sets: "2组 10次 · 下肢爆发 · 间歇2分钟" },
      { name: "杠铃颈后深蹲", sets: "2组 12次×40kg · 预热" },
      { name: "杠铃颈后深蹲", sets: "3组 12次×60kg · 间歇2分钟" },
      { name: "单腿硬拉", sets: "3组 12次×15kg · 间歇2分钟" },
      { name: "杠铃弓步行走", sets: "3组 12次×30kg · 间歇2分钟" },
      { name: "杠铃相扑硬拉", sets: "10 / 10 / 10 / 8次×60kg · 骨盆底部容易翻转 · 间歇2分钟" },
      { name: "臀推", sets: "4组 12次×80kg · 间歇90秒" },
      { name: "倒蹬", sets: "4组 12次×160kg · 间歇90秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "11.01",
    part: "胸",
    groups: "胸部为主＋背部辅助",
    intensity: 75,
    note: "自主训练 · 胸部为主",
    tone: "coral",
    time: "时间未记录",
    cardioTime: null,
    mode: "自主力量训练 · 胸部为主",
    sleep: "一般",
    warmup: "未记录",
    calories: null,
    actions: [
      { name: "哑铃平板卧推", sets: "1组 12次×12.5kg；4组 12次×15kg" },
      { name: "哑铃上斜卧推", sets: "4组 12次×15kg" },
      { name: "哑铃下斜卧推", sets: "2组 12次×15kg；1组 10次×15kg；1组 12次×12.5kg" },
      { name: "蝴蝶机夹胸", sets: "3组 15次×27kg" },
      { name: "高位下拉", sets: "2组 12次×36kg；1组 10次×36kg；1组 12次×32kg" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "11.03",
    part: "背",
    groups: "背部力量",
    intensity: 60,
    note: "背部训练 · 自主完成握棍转绳",
    assessment: "自主完成握棍转绳",
    tone: "blue",
    time: "09:00–10:00",
    cardioTime: null,
    mode: "力量训练 · 背部",
    sleep: "时间短",
    warmup: "筋膜松解 · 猫牛式 · Y/T/W肩部激活",
    calories: null,
    actions: [
      { name: "TRX 肩飞机", sets: "3组 15次 · 重量未记录 · 间歇90秒" },
      { name: "弹力带引体", sets: "4组 8次 · 重量未记录 · 间歇2分钟" },
      { name: "单臂哑铃划船", sets: "3组 12次×12.5kg · 间歇90秒" },
      { name: "高位下拉", sets: "4组 12次×30kg · 间歇90秒" },
      { name: "坐姿划船", sets: "4组 15次×20kg · 间歇60秒" },
      { name: "握棍转绳", sets: "4组×1.25kg · 次数未记录" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "11.05",
    part: "腿",
    groups: "腿部力量",
    intensity: 90,
    note: "腿部训练 · 比较累",
    feeling: "比较累",
    tone: "lime",
    time: "11:00–12:00",
    cardioTime: null,
    mode: "力量训练 · 下肢",
    sleep: "良好",
    warmup: "筋膜松解 · 动态伸展",
    calories: null,
    actions: [
      { name: "跪跳起", sets: "3组 各10次 · 第1组原地；第2组转体90°；第3组转体180° · 间歇90秒" },
      { name: "杠铃相扑硬拉", sets: "10次×60kg；5次×80kg；5次×90kg · 间歇3分钟" },
      { name: "杠铃相扑硬拉", sets: "第1组 3次×100kg；第2组 3次×100kg，最后一次尝试未拉起（未计入完成次数） · 间歇3分钟" },
      { name: "杠铃深蹲", sets: "2组 12次×40kg · 间歇90秒" },
      { name: "杠铃深蹲", sets: "3组 12次×60kg · 间歇90秒" },
      { name: "杠铃罗马尼亚硬拉", sets: "12次×60kg；8次×60kg；12次×40kg；12次×40kg · 间歇2分钟" },
      { name: "保加利亚分腿蹲", sets: "3组 12次×7.5kg×2 · 间歇2分钟" },
      { name: "坐姿腿弯举", sets: "4组 15次×25kg · 间歇90秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "11.10",
    part: "胸",
    groups: "胸部力量＋腹部训练＋有氧",
    intensity: 80,
    note: "胸部训练＋自主完成腹部训练＋爬楼梯30分钟 · 比较累",
    feeling: "比较累",
    assessment: "自主完成腹部训练",
    tone: "coral",
    time: "14:00–15:00",
    cardioTime: "15:00–15:30",
    mode: "力量训练 · 胸部",
    sleep: "良好",
    warmup: "筋膜松解 · 胸椎灵活 · 前锯肌激活",
    calories: null,
    actions: [
      { name: "蝴蝶机夹胸", sets: "3组 12次×25kg · 间歇90秒" },
      { name: "杠铃平板卧推", sets: "3组 10次×50kg · 辅助完成 · 间歇2分钟" },
      { name: "Max上斜卧推", sets: "4组 12次×20kg · 间歇2分钟" },
      { name: "Panatta下斜分推", sets: "3组 12次×5kg · 间歇2分钟" },
      { name: "纽泰克坐姿推胸", sets: "3组 12次×37.5kg · 间歇2分钟" },
      { name: "卷腹机", sets: "空杆 · 3个方向各2组 · 次数未记录" },
    ],
    cardio: "爬楼梯 · 30分钟 · 强度档位3–4",
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "11.11",
    part: "背",
    groups: "背部力量",
    intensity: 70,
    note: "背部训练 · 适中",
    feeling: "适中",
    tone: "blue",
    time: "19:45–20:45",
    cardioTime: null,
    mode: "力量训练 · 背部",
    sleep: "良好",
    warmup: "筋膜松解 · 胸椎灵活",
    calories: null,
    actions: [
      { name: "TRX 肩飞机", sets: "3组 15次 · 重量未记录 · 间歇60秒" },
      { name: "TRX Y形肩", sets: "3组 15次 · 重量未记录 · 间歇60秒" },
      { name: "高位下拉", sets: "4组 12次×35kg · 间歇90秒" },
      { name: "坐姿划船", sets: "4组 12次×35kg · 间歇90秒" },
      { name: "托脚助力引体", sets: "4组 10次 · 助力重量未记录 · 间歇2分钟" },
      { name: "直臂下压", sets: "4组 12次×25kg · 间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "11.15",
    part: "腿",
    groups: "腿部力量",
    intensity: 80,
    note: "下肢力量训练 · 很累",
    feeling: "很累",
    tone: "lime",
    time: "14:20–15:20",
    cardioTime: null,
    mode: "力量训练 · 下肢",
    sleep: "良好",
    warmup: "自主热身：拉伸 · 跪跳起3组",
    calories: null,
    actions: [
      { name: "泽奇深蹲", sets: "10次×40kg；10次×40kg；10次×60kg · 间歇2分钟" },
      { name: "杠铃深蹲", sets: "10次×60kg；3组 8次×80kg · 间歇3分钟" },
      { name: "杠铃罗马尼亚硬拉", sets: "10次×60kg；10次×60kg；10次×40kg；10次×40kg · 间歇2分钟" },
      { name: "哑铃弓步行走", sets: "3组 12次×15kg×2 · 间歇2分钟" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "11.17",
    part: "胸",
    groups: "胸部力量",
    intensity: null,
    note: "公司健身房 · 胸部训练",
    tone: "coral",
    time: "时间未记录",
    cardioTime: null,
    mode: "力量训练 · 胸部（公司健身房）",
    sleep: "未记录",
    warmup: "筋膜松解 · 胸椎灵活",
    calories: null,
    actions: [
      { name: "器械夹胸", sets: "15次×25kg；3组 12次×30kg · 间歇1分钟" },
      { name: "杠铃平板卧推", sets: "第1–2组 各12次×30kg；第3组 12次×40kg；第4–5组 各10次×40kg · 间歇90秒，第4组注明间歇3分钟" },
      { name: "哑铃上斜卧推", sets: "10次×28kg；3组 12次×28kg · 间歇3分钟" },
      { name: "哑铃下斜卧推", sets: "8次×28kg；3组 12次×24kg · 间歇未记录" },
      { name: "器械推胸", sets: "第1–2组 每组5次×20kg＋5次×15kg；第3组 10次×15kg · 间歇90秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "11.18",
    part: "背",
    groups: "背部力量",
    intensity: null,
    note: "西安健身房 · 背部训练 · 练后疲惫程度一般",
    feeling: "练后疲惫程度一般",
    tone: "blue",
    time: "时间未记录",
    cardioTime: null,
    mode: "力量训练 · 背部（西安健身房）",
    sleep: "良好",
    warmup: "筋膜松解 · 胸椎灵活",
    calories: null,
    actions: [
      { name: "高位下拉", sets: "第1组 12次×32kg；第2–5组 各12次×36kg · 间歇90秒" },
      { name: "单臂哑铃划船", sets: "4组 12次×12.5kg · 间歇90秒" },
      { name: "坐姿划船", sets: "第1组 12次×36kg；第2–4组 各12次×32kg · 间歇90秒" },
      { name: "直臂下压", sets: "第1–3组 各12次×36kg；第4组 6次×36kg＋6次×32kg · 间歇90秒，第2、3组注明间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "11.22",
    part: "胸＋背",
    groups: "上肢 · 胸背超级组",
    intensity: 90,
    note: "上肢训练 · 四对超级组 · 很累",
    feeling: "很累",
    tone: "split-chest-back",
    time: "18:00–19:00",
    cardioTime: null,
    mode: "力量训练 · 上肢（胸背超级组）",
    sleep: "良好",
    warmup: "筋膜松解 · 胸椎灵活 · 肩袖热身",
    extraSession: "拉伸课 · 腿部拉伸1小时（具体时段未记录）",
    stretchSession: "拉伸课 · 腿部拉伸1小时（具体时段未记录）",
    calories: null,
    actions: [
      { name: "龙门架下斜夹胸", sets: "4组 12次×15kg · 与直臂下压组成超级组" },
      { name: "直臂下压", sets: "4组 12次×30kg · 与上个动作超级组" },
      { name: "哑铃上斜卧推", sets: "4组 12次×12.5kg×2 · 与俯身哑铃划船组成超级组" },
      { name: "俯身哑铃划船", sets: "4组 12次×12.5kg×2 · 与上个动作超级组" },
      { name: "哑铃平板卧推", sets: "4组 12次×12.5kg×2 · 与弹力带助力引体组成超级组" },
      { name: "弹力带助力引体", sets: "4组 12次 · 与上个动作超级组" },
      { name: "哑铃下斜卧推", sets: "4组 12次×12.5kg×2 · 与龙门架站姿划船组成超级组" },
      { name: "龙门架站姿划船", sets: "4组 12次×30kg · 与上个动作超级组" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "11.30",
    part: "背",
    groups: "背部力量",
    intensity: 70,
    note: "背部训练",
    tone: "blue",
    time: "18:00–19:00",
    cardioTime: null,
    mode: "力量训练 · 背部",
    sleep: "良好",
    warmup: "筋膜松解 · 肩袖热身",
    extraSession: "拉伸课 · 上肢拉伸1小时（具体时段未记录）",
    stretchSession: "拉伸课 · 上肢拉伸1小时（具体时段未记录）",
    calories: null,
    actions: [
      { name: "Panatta下拉", sets: "4组 12次；重量依次为70kg、70kg、70kg、40kg · 间歇90秒" },
      { name: "高位下拉", sets: "4组 12次×35kg · 间歇90秒" },
      { name: "Panatta划船", sets: "4组 12次×20kg · 间歇90秒" },
      { name: "坐姿分把划船", sets: "4组 12次；重量依次为13kg、9.5kg、9.5kg、9.5kg · 间歇90秒" },
      { name: "直臂下压", sets: "4组 12次×15kg · 间歇90秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "12.01",
    part: "胸＋肩",
    groups: "胸部＋肩部力量",
    intensity: 80,
    note: "胸肩训练",
    tone: "coral",
    time: "14:00–15:00",
    cardioTime: "16:10–16:40",
    mode: "力量训练 · 胸肩",
    sleep: "良好",
    warmup: "筋膜松解 · 胸椎灵活 · 四足爬行",
    extraSession: "15:00–16:00 拉伸课 · 全身拉伸1小时",
    stretchSession: "15:00–16:00 拉伸课 · 全身拉伸1小时",
    calories: null,
    actions: [
      { name: "俯卧撑", sets: "3组 12次×自重 · 间歇90秒" },
      { name: "杠铃平板卧推", sets: "3组 10次×50kg · 间歇2分钟，最后一组辅助" },
      { name: "哑铃上斜卧推", sets: "3组 10次×15kg · 间歇2分钟" },
      { name: "Panatta下斜分推", sets: "3组 12次×5kg · 间歇90秒" },
      { name: "Panatta下斜夹胸", sets: "3组 12次×40kg · 与Panatta侧飞鸟组成超级组" },
      { name: "Panatta侧飞鸟", sets: "3组 12次×25kg · 与上个动作组成超级组" },
      { name: "纽泰克坐姿推胸", sets: "3组 12次×45kg · 间歇90秒" },
    ],
    cardio: "爬楼机 · 30分钟 · 强度6 · 心率150",
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "12.04",
    part: "腿",
    groups: "下肢力量",
    intensity: 90,
    note: "下肢训练 · 比较累",
    feeling: "比较累",
    assessment: "肌肉酸痛：腰酸",
    tone: "lime",
    time: "08:00–09:00",
    cardioTime: null,
    mode: "力量训练 · 下肢",
    sleep: "良好",
    warmup: "筋膜松解 · 青蛙趴 · 动态伸展",
    calories: null,
    actions: [
      { name: "泽奇深蹲", sets: "3组 10次×50kg · 间歇2分钟" },
      { name: "杠铃深蹲", sets: "10次×50kg；3组 8次×80kg · 间歇2分钟" },
      { name: "杠铃罗马硬拉", sets: "12 / 12 / 10 / 10次×50kg · 间歇2分钟" },
      { name: "超位保加利亚", sets: "4组 12次×自重 · 间歇90秒" },
      { name: "倒蹬", sets: "4组 12次×170kg · 间歇90秒" },
      { name: "静蹲", sets: "60 / 50 / 60秒×自重 · 间歇90秒" },
      { name: "哥本哈克支撑", sets: "3组 20秒 · 间歇90秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
  {
    date: "12.07",
    part: "胸＋背",
    groups: "胸部＋背部＋核心",
    intensity: 90,
    note: "胸背超级组＋核心训练 · 比较累",
    feeling: "比较累",
    tone: "split-chest-back",
    time: "14:00–15:00",
    cardioTime: null,
    mode: "力量训练 · 胸背＋核心",
    sleep: "良好",
    warmup: "筋膜松解 · 脊柱灵活 · 肩袖热身",
    extraSession: "拉伸课30分钟 · 自主拉伸40分钟（共70分钟）",
    stretchSession: "拉伸课30分钟 · 自主拉伸40分钟（共70分钟）",
    calories: null,
    actions: [
      { name: "俯卧撑", sets: "4组 12次×自重" },
      { name: "助力引体", sets: "4组 12次×助力50kg · 与俯卧撑组成超级组" },
      { name: "Panatta坐姿划船", sets: "4组 12次×20kg" },
      { name: "Max上斜卧推", sets: "4组 12次×20kg · 与Panatta坐姿划船组成超级组" },
      { name: "Panatta下拉", sets: "4组 12次×40kg" },
      { name: "助力双杠臂屈伸", sets: "4组各12次，助力依次为59.38、53.13、50、50kg · 与Panatta下拉组成超级组" },
      { name: "蝴蝶机下拉", sets: "4组 12次×25kg" },
      { name: "Panatta下斜夹胸", sets: "1组 12次×25kg；3组 12次×30kg · 与蝴蝶机下拉组成超级组" },
      { name: "绳索直臂下压", sets: "4组 15次×25kg" },
      { name: "Panatta侧飞鸟", sets: "4组 15次×20kg · 与绳索直臂下压组成超级组" },
      { name: "固定对角卷腹", sets: "3组 12次×空杠 · 间歇60秒" },
      { name: "腹部臀冲", sets: "3组 12次 · 间歇60秒" },
    ],
    cardio: null,
    strengthCalories: null,
    cardioCalories: null,
  },
{
  "feeling": "比较累",
  "sleep": "良好",
  "cardio": null,
  "cardioTime": null,
  "calories": null,
  "strengthCalories": null,
  "cardioCalories": null,
  "date": "12.15",
  "part": "腿",
  "groups": "下肢＋核心",
  "mode": "力量训练 · 下肢＋核心",
  "note": "24常规课 · 比较累",
  "intensity": 80,
  "time": "09:00–10:00",
  "tone": "lime",
  "assessment": "肌肉酸痛：腰酸",
  "warmup": "爬坡 · 筋膜松解 · 脊柱灵活 · 核心激活 · 动态伸展",
  "actions": [
    {
      "name": "杠铃深蹲",
      "sets": "41.8kg×12次；61.8kg×10次；81.8kg×8次；61.8kg×10次 · 间歇2分钟"
    },
    {
      "name": "保加利亚箭步",
      "sets": "3组 12次×15kg · 间歇90秒"
    },
    {
      "name": "单腿硬拉",
      "sets": "3组 12次×10kg · 间歇90秒"
    },
    {
      "name": "杠铃臀推",
      "sets": "4组 12次×41.8kg · 间歇90秒"
    },
    {
      "name": "静蹲",
      "sets": "70 / 70 / 76秒 · 间歇90秒"
    },
    {
      "name": "哥本哈克支撑",
      "sets": "30 / 20 / 20秒 · 间歇60秒"
    },
    {
      "name": "波浪式山羊挺身",
      "sets": "3组 10次×自重 · 间歇60秒"
    },
    {
      "name": "平板支撑",
      "sets": "1组 2分钟"
    }
  ]
},
{
  "feeling": "比较累",
  "sleep": "良好",
  "cardio": null,
  "cardioTime": null,
  "calories": null,
  "strengthCalories": null,
  "cardioCalories": null,
  "date": "12.17",
  "part": "上肢",
  "groups": "上肢＋核心",
  "mode": "力量训练 · 上肢＋核心",
  "note": "CX常规 · 比较累",
  "intensity": 90,
  "time": "14:00–15:00",
  "tone": "split-chest-back",
  "warmup": "筋膜松解 · 脊柱灵活 · 核心激活 · 肩袖热身",
  "actions": [
    {
      "name": "斜面引体",
      "sets": "4组 12次"
    },
    {
      "name": "俯卧撑",
      "sets": "4组 12次 · 与斜面引体组成超级组"
    },
    {
      "name": "弹力带助力引体",
      "sets": "4组 12次"
    },
    {
      "name": "史密斯站姿推肩",
      "sets": "4组 12次×10kg · 与弹力带助力引体组成超级组"
    },
    {
      "name": "Panatta坐姿划船",
      "sets": "4组 12次×25kg"
    },
    {
      "name": "Max上斜卧推",
      "sets": "4组 12次×25kg · 与Panatta坐姿划船组成超级组"
    },
    {
      "name": "宽距高位下拉",
      "sets": "4组 12次×33kg"
    },
    {
      "name": "助力双杠臂屈伸",
      "sets": "4组 12次×助力50kg · 与宽距高位下拉组成超级组"
    },
    {
      "name": "坐姿分把划船",
      "sets": "4组 12次×9.5kg"
    },
    {
      "name": "纽泰克坐姿推胸",
      "sets": "4组 12次×37.5kg · 与坐姿分把划船组成超级组"
    },
    {
      "name": "Panatta侧飞鸟",
      "sets": "4组 15次×20kg"
    },
    {
      "name": "Panatta下斜夹胸",
      "sets": "4组 15次×35kg · 与Panatta侧飞鸟组成超级组"
    },
    {
      "name": "仰卧蹬车",
      "sets": "4组 15次"
    }
  ]
},
];

const trainingYear = 2026;
const trainingMonths = [...new Set(sessions.map((s) => Number(s.date.slice(0, 2))))].sort((a, b) => a - b);
const latestMonth = trainingMonths[trainingMonths.length - 1];

function sessionsForMonth(month: number, year = trainingYear) {
  return year === trainingYear ? sessions.filter((s) => Number(s.date.slice(0, 2)) === month) : [];
}

function latestDayForMonth(month: number, year = trainingYear) {
  return Math.max(1, ...sessionsForMonth(month, year).map((s) => Number(s.date.slice(3))));
}

function findSession(month: number, day: number, year = trainingYear) {
  if (year !== trainingYear) return undefined;
  const date = `${String(month).padStart(2, "0")}.${String(day).padStart(2, "0")}`;
  return sessions.find((s) => s.date === date);
}

function calendarDaysForMonth(month: number, year = trainingYear) {
  const start = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return Array.from({ length: Math.ceil((start + count) / 7) * 7 }, (_, i) =>
    i >= start && i < start + count ? i - start + 1 : null,
  );
}

const firstCalendarYear = 1900;
const lastCalendarYear = 2100;

function shiftMonth(year: number, month: number, offset: number) {
  const date = new Date(Date.UTC(year, month - 1 + offset, 1));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 };
}

function currentCalendarMonth(now = new Date()) {
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

function CalendarChevron({ direction }: { direction: "left" | "right" | "down" }) {
  return (
    <svg className={`calendar-chevron ${direction}`} viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <path d="m7.5 4.5 5.5 5.5-5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MonthNavigator({ year, month, onChange }: { year: number; month: number; onChange: (year: number, month: number) => void }) {
  const [pickerYear, setPickerYear] = useState(year);
  const container = useRef<HTMLDivElement>(null);
  const disclosure = useRef<HTMLDetailsElement>(null);
  const title = useRef<HTMLElement>(null);

  useEffect(() => {
    if (disclosure.current) disclosure.current.open = false;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !container.current?.contains(event.target) && disclosure.current) {
        disclosure.current.open = false;
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [year, month]);

  function selectMonth(nextYear: number, nextMonth: number) {
    if (disclosure.current) disclosure.current.open = false;
    onChange(nextYear, nextMonth);
    title.current?.focus();
  }

  function moveMonth(offset: number) {
    const next = shiftMonth(year, month, offset);
    onChange(next.year, next.month);
  }

  return (
    <div
      className="month-navigation"
      ref={container}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node) && disclosure.current) disclosure.current.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && disclosure.current?.open) {
          event.preventDefault();
          disclosure.current.open = false;
          title.current?.focus();
        }
      }}
    >
      <div className="month-stepper">
        <button type="button" className="month-arrow" aria-label="上个月" disabled={year === firstCalendarYear && month === 1} onClick={() => moveMonth(-1)}>
          <CalendarChevron direction="left" />
        </button>
        <details className="month-disclosure" ref={disclosure}>
          <summary className="month-title" ref={title} aria-label={`${year}年${month}月，选择年月`} onClick={() => setPickerYear(year)}>
            <span aria-live="polite" aria-atomic="true">{year}年{month}月</span>
            <CalendarChevron direction="down" />
          </summary>
          <div className="month-popover" role="group" aria-label="选择年月">
            <div className="month-year-controls">
              <button type="button" className="month-arrow" aria-label="上一年" disabled={pickerYear === firstCalendarYear} onClick={() => setPickerYear(pickerYear - 1)}>
                <CalendarChevron direction="left" />
              </button>
              <select aria-label="选择年份" value={pickerYear} onChange={(event) => setPickerYear(Number(event.target.value))}>
                {Array.from({ length: lastCalendarYear - firstCalendarYear + 1 }, (_, index) => firstCalendarYear + index).map((value) => (
                  <option key={value} value={value}>{value}年</option>
                ))}
              </select>
              <button type="button" className="month-arrow" aria-label="下一年" disabled={pickerYear === lastCalendarYear} onClick={() => setPickerYear(pickerYear + 1)}>
                <CalendarChevron direction="right" />
              </button>
            </div>
            <div className="month-options">
              {Array.from({ length: 12 }, (_, index) => index + 1).map((value) => (
                <button key={value} type="button" aria-label={`${pickerYear}年${value}月`} aria-pressed={pickerYear === year && value === month} onClick={() => selectMonth(pickerYear, value)}>
                  {value}月
                </button>
              ))}
            </div>
          </div>
        </details>
        <button type="button" className="month-arrow" aria-label="下个月" disabled={year === lastCalendarYear && month === 12} onClick={() => moveMonth(1)}>
          <CalendarChevron direction="right" />
        </button>
      </div>
      <button type="button" className="month-today" onClick={() => {
        const current = currentCalendarMonth();
        if (disclosure.current) disclosure.current.open = false;
        onChange(current.year, current.month);
      }}>回到本月</button>
    </div>
  );
}

function calendarTone(session: (typeof sessions)[number] | undefined) {
  if (!session) return "";
  const tone = session.tone === "split-chest-back" ? "split-chest-back" : session.tone;
  return `${tone}${session.cardio ? " cardio-session" : ""}${session.stretchSession ? " stretch-session" : ""}`;
}
const previousBodyAssessment = {
  date: "2026.09.04",
  time: "14:47",
  comparedWith: "2026.08.16",
  height: 178,
  age: 27,
  bodyScore: 69,
  bodyScoreChange: 0,
  postureScore: 83,
  postureScoreChange: -2,
  summary: "整体变化不大：体重下降0.2kg，肌肉量下降0.1kg，体脂率保持22.8%。",
  postureNote: "设备提示可能存在头前引、头侧歪、右圆肩、骨盆前移和身体倾斜。",
};
const previousComposition = [
  { name: "体重", value: "69.3", unit: "kg", status: "正常", change: "↓0.2" },
  { name: "BMI", value: "21.9", unit: "", status: "正常", change: "持平" },
  { name: "体脂率", value: "22.8", unit: "%", status: "略高", change: "持平" },
  { name: "体脂肪", value: "15.8", unit: "kg", status: "正常", change: "↓0.1" },
  { name: "肌肉量", value: "50.4", unit: "kg", status: "正常偏低", change: "↓0.1" },
  { name: "骨骼肌", value: "31.2", unit: "kg", status: "正常", change: "↓0.1" },
  { name: "去脂体重", value: "53.5", unit: "kg", status: "正常", change: "↓0.1" },
  { name: "总水分", value: "38.6", unit: "kg", status: "偏低", change: "↓0.2" },
  { name: "细胞内液", value: "24.2", unit: "kg", status: "正常下限", change: "持平" },
  { name: "细胞外液", value: "14.4", unit: "kg", status: "偏低", change: "↓0.2" },
  { name: "无机盐", value: "3.9", unit: "kg", status: "正常", change: "持平" },
  { name: "蛋白质", value: "11.0", unit: "kg", status: "正常", change: "持平" },
  { name: "内脏脂肪", value: "5.0", unit: "级", status: "正常", change: "持平" },
  { name: "基础代谢", value: "1567.5", unit: "kcal/d", status: "正常", change: "↓3.1" },
  { name: "腰臀比", value: "0.88", unit: "", status: "正常", change: "持平" },
];
const bodyAssessment = {
  date: "2026.10.28",
  comparedWith: "2026.09.04",
  summary: "较9月4日：体重增加1.6kg，肌肉量增加1.2kg，骨骼肌增加0.9kg，体脂率下降0.3个百分点。",
};
const composition = [
  { name: "体重", value: "70.9", unit: "kg", status: "正常", change: "↑1.6 kg" },
  { name: "BMI", value: "22.4", unit: "", status: "正常", change: "↑0.5" },
  { name: "体脂率", value: "22.5", unit: "%", status: "略高", change: "↓0.3 个百分点" },
  { name: "体脂肪", value: "15.9", unit: "kg", status: "正常", change: "↑0.1 kg" },
  { name: "肌肉量", value: "51.6", unit: "kg", status: "正常", change: "↑1.2 kg" },
  { name: "骨骼肌", value: "32.1", unit: "kg", status: "正常", change: "↑0.9 kg" },
  { name: "去脂体重", value: "55.0", unit: "kg", status: "正常", change: "↑1.5 kg" },
  { name: "总水分", value: "39.7", unit: "kg", status: "正常", change: "↑1.1 kg" },
  { name: "细胞内液", value: "24.9", unit: "kg", status: "正常", change: "↑0.7 kg" },
  { name: "细胞外液", value: "14.8", unit: "kg", status: "正常下限", change: "↑0.4 kg" },
  { name: "无机盐", value: "4.0", unit: "kg", status: "正常", change: "↑0.1 kg" },
  { name: "蛋白质", value: "11.3", unit: "kg", status: "正常", change: "↑0.3 kg" },
  { name: "内脏脂肪", value: "5.0", unit: "级", status: "正常", change: "变化未显示" },
  { name: "基础代谢", value: "—", unit: "kcal/d", status: "当前值未完整显示", change: "↑33.0 kcal/d" },
  { name: "腰臀比", value: "0.88", unit: "", status: "正常", change: "变化未显示" },
];
const segmentalFat = [
  ["右上肢", "0.8"],
  ["左上肢", "0.9"],
  ["躯干", "8.3"],
  ["右下肢", "2.4"],
  ["左下肢", "2.4"],
];
const circumference: [[string, number]] | [string, number][] = [
  ["胸围", 99.7],
  ["腰围", 97.6],
  ["臀围", 107.1],
  ["左上臂", 33.9],
  ["右上臂", 32.5],
  ["左大腿", 61.7],
  ["右大腿", 62.1],
  ["左小腿", 34.6],
  ["右小腿", 33.0],
];
function Ring({
  value,
  label,
  color,
}: {
  value: number;
  label: string;
  color: string;
}) {
  return (
    <div className="ring-wrap">
      <div
        className="ring"
        style={
          { "--p": `${value * 3.6}deg`, "--ring": color } as React.CSSProperties
        }
      >
        <span>
          {value}
          <small>%</small>
        </span>
      </div>
      <p>{label}</p>
    </div>
  );
}

function intensityTone(value: number | null) {
  if (!value) return "unrated";
  if (value >= 85) return "very-high";
  if (value >= 80) return "high";
  return "moderate";
}

function sleepTone(value: string) {
  if (value.includes("良好")) return "good";
  if (value.includes("较差") || value.includes("时间短")) return "poor";
  return "fair";
}

function exerciseKind(name: string) {
  if (name.includes("双杠") || name.includes("臂屈伸")) return "dip";
  if (name.includes("卧推") || name.includes("推胸") || name.includes("夹胸"))
    return "press";
  if (name.includes("引体") || name.includes("下拉")) return "pull";
  if (name.includes("划船")) return "row";
  if (name.includes("硬拉")) return "hinge";
  if (name.includes("腿弯举") || name.includes("腿屈伸")) return "leg-machine";
  if (name.includes("卷腹")) return "core";
  return "squat";
}

function ExerciseIcon({ name }: { name: string }) {
  const kind = exerciseKind(name);
  return (
    <span className={`exercise-icon ${kind}`} aria-hidden="true">
      <svg viewBox="0 0 36 28" fill="none">
        {kind === "press" && (
          <>
            <path d="M3 22h29M8 19h18v3M10 16l5-5 8 5M5 9h26M8 6v6M28 6v6" />
            <circle cx="8" cy="16" r="2.2" />
          </>
        )}
        {kind === "dip" && (
          <>
            <path d="M5 10h9M22 10h9M10 10l4 5M26 10l-4 5M18 9v10M18 19l-5 6M18 19l5 6" />
            <circle cx="18" cy="5.5" r="2.4" />
          </>
        )}
        {kind === "pull" && (
          <>
            <path d="M5 3h26M9 3l7 7M27 3l-7 7M18 10v9M18 19l-5 6M18 19l5 6" />
            <circle cx="18" cy="7.5" r="2.3" />
          </>
        )}
        {kind === "row" && (
          <>
            <path d="M4 22h27M10 19l7-8 6 7M17 11l9-3M25 6l3 4M17 18h11" />
            <circle cx="15" cy="8" r="2.3" />
          </>
        )}
        {kind === "squat" && (
          <>
            <path d="M5 9h26M9 6v6M27 6v6M18 9v8M18 17l-7 4 4 5M18 17l7 4-4 5M13 12h10" />
            <circle cx="18" cy="5" r="2.3" />
          </>
        )}
        {kind === "hinge" && (
          <>
            <path d="M4 23h28M8 20h20M18 12l8 6M18 12l-5 8M18 12l-8-3M13 20l-5 3M13 20l6 3" />
            <circle cx="9" cy="7" r="2.3" />
          </>
        )}
        {kind === "leg-machine" && (
          <>
            <path d="M7 22h8V12M7 12h9M16 12l5 5h8M21 17l-2 7M29 15v5M25 20h8" />
            <circle cx="13" cy="7.5" r="2.3" />
          </>
        )}
        {kind === "core" && (
          <>
            <path d="M3 22h30M8 20h8l6-8M22 12l6 6M9 18l5-7M14 11l5 2" />
            <circle cx="14" cy="8" r="2.3" />
          </>
        )}
      </svg>
    </span>
  );
}

export default function Home() {
  const [tab, setTab] = useState<"overview" | "training" | "body">("overview");
  const [selectedYear, setSelectedYear] = useState(trainingYear);
  const [selectedMonth, setSelectedMonth] = useState(latestMonth);
  const [selectedDay, setSelectedDay] = useState(latestDayForMonth(latestMonth));
  const selectedSession = findSession(selectedMonth, selectedDay, selectedYear);
  const monthSessions = sessionsForMonth(selectedMonth, selectedYear);
  const calendarDays = calendarDaysForMonth(selectedMonth, selectedYear);
  const monthAbbreviation = new Date(Date.UTC(selectedYear, selectedMonth - 1, 1))
    .toLocaleString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase();
  function changeMonth(year: number, month: number) {
    setSelectedYear(year);
    setSelectedMonth(month);
    setSelectedDay(latestDayForMonth(month, year));
  }
  return (
    <main>
      <header className="topbar">
        <div className="brand">
          <span className="mark">Y</span>
          <div>
            <b>个人健身档案</b>
            <small>FITNESS LOG · 2026</small>
          </div>
        </div>
        <div className="status">
          <span />
          持续更新
        </div>
      </header>
      <section className="home-calendar home-calendar-hero">
        <div className="home-calendar-title">
          <div>
            <p>TRAINING CALENDAR</p>
            <h2>{selectedMonth}月训练月历</h2>
          </div>
          <div className="calendar-controls">
            <MonthNavigator year={selectedYear} month={selectedMonth} onChange={changeMonth} />
            <span>点月份标题选年月 · 点日期看训练</span>
          </div>
        </div>
        <div className="home-calendar-body">
          <div className="mini-calendar">
            <div className="weekdays">
              {["日", "一", "二", "三", "四", "五", "六"].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="calendar-grid">
              {calendarDays.map((day, i) => {
                const workout = day ? findSession(selectedMonth, day, selectedYear) : undefined;
                return day ? (
                  <button
                    key={day}
                    className={`${workout ? `has-workout ${calendarTone(workout)}` : ""} ${selectedDay === day ? "selected" : ""}`}
                    onClick={() => setSelectedDay(day)}
                    aria-label={`${selectedYear}年${selectedMonth}月${day}日${workout ? `${workout.part}部训练，查看训练细节` : "无训练记录"}`}
                  >
                    <span>{day}</span>
                  </button>
                ) : (
                  <span className="calendar-blank" key={`home-blank-${i}`} />
                );
              })}
            </div>
          </div>
          <div className={`day-detail ${selectedSession?.tone || "rest"}`}>
            <div className="detail-heading">
              <div className="day-number">
                <small>{monthAbbreviation}</small>
                <strong>{String(selectedDay).padStart(2, "0")}</strong>
              </div>
              <div>
                {selectedSession ? (
                  <>
                    <p>训练详情</p>
                    <div className="detail-title-row">
                      <h3>
                        {selectedSession.groups || `${selectedSession.part}部力量`}
                        {selectedSession.cardio && selectedSession.part !== "有氧" && !selectedSession.groups?.includes("有氧") ? "＋有氧" : ""}
                      </h3>
                      <b className="detail-time">
                        {selectedSession.time}
                        {selectedSession.cardioTime && (
                          <small>{selectedSession.cardioTime} 有氧</small>
                        )}
                      </b>
                    </div>
                    {selectedSession.extraSession && <small className="extra-session">{selectedSession.extraSession}</small>}
                  </>
                ) : (
                  <>
                    <p>当日状态</p>
                    <h3>休息或未记录训练</h3>
                  </>
                )}
              </div>
            </div>
            {selectedSession ? (
              <>
                <div className="session-meta">
                  <span>
                    运动方式<b>{selectedSession.mode}</b>
                  </span>
                  <span
                    className={`intensity-card ${intensityTone(selectedSession.intensity)}`}
                  >
                    运动强度
                    <b>
                      {selectedSession.intensity
                        ? `${selectedSession.intensity}%`
                        : "未记录"}
                    </b>
                    <i className="intensity-track">
                      <i
                        style={{
                          width: `${selectedSession.intensity || 0}%`,
                        }}
                      />
                    </i>
                  </span>
                  <span className={`sleep-card ${sleepTone(selectedSession.sleep)}`}>
                    睡眠质量<b>{selectedSession.sleep}</b>
                    <i className="sleep-scale">
                      <i />
                      <i />
                      <i />
                    </i>
                  </span>
                </div>
                <div className="warmup-block">
                  <span>热身内容</span>
                  <b>{selectedSession.warmup}</b>
                </div>
                {selectedSession.feeling && (
                  <div className="warmup-block">
                    <span>训练感受</span>
                    <b>{selectedSession.feeling}</b>
                  </div>
                )}
                {selectedSession.assessment && (
                  <div className="warmup-block">
                    <span>训练评估</span>
                    <b>{selectedSession.assessment}</b>
                  </div>
                )}
                {selectedSession.diet && (
                  <div className="warmup-block">
                    <span>饮食情况</span>
                    <b>{selectedSession.diet}</b>
                  </div>
                )}
                {selectedSession.stretchSession && (
                  <div className="stretch-block">
                    <span>{selectedSession.stretchSession.includes("拉伸课") ? "拉伸课" : "拉伸记录"}</span>
                    <b>{selectedSession.stretchSession}</b>
                  </div>
                )}
                <div className="exercise-table">
                  {selectedSession.actions.map((a, index) => (
                    <div key={`${selectedSession.date}-${index}`}>
                      <ExerciseIcon name={a.name} />
                      <b>{a.name}</b>
                      <span>{a.sets}</span>
                    </div>
                  ))}
                </div>
                {selectedSession.cardio && (
                  <div className="cardio-block">
                    <span>独立有氧</span>
                    <b>
                      {selectedSession.cardio}
                      <small>{selectedSession.cardioTime}</small>
                      {selectedSession.cardioHeartRate && (
                        <small>平均心率 {selectedSession.cardioHeartRate} 次/分钟</small>
                      )}
                    </b>
                  </div>
                )}
                <div className="calorie-row">
                  <span>估算消耗</span>
                  <b>{selectedSession.calories ? `${selectedSession.calories} kcal` : "未估算"}</b>
                </div>
                {selectedSession.cardio && selectedSession.strengthCalories && selectedSession.cardioCalories && (
                  <div className="energy-breakdown">
                    力量 {selectedSession.strengthCalories} kcal · 有氧{" "}
                    {selectedSession.cardioCalories} kcal
                  </div>
                )}
                {selectedSession.calories && <p className="calorie-note">
                  消耗按69.5kg体重、训练类型及已有时间记录估算，仅作趋势参考。
                </p>}
              </>
            ) : (
              <p className="rest-note">保持恢复，为下一次训练做好准备。</p>
            )}
          </div>
        </div>
      </section>
      <nav className="tabs" aria-label="档案分类">
        <button
          className={tab === "overview" ? "active" : ""}
          onClick={() => setTab("overview")}
        >
          总览
        </button>
        <button
          className={tab === "training" ? "active" : ""}
          onClick={() => setTab("training")}
        >
          训练记录
        </button>
        <button
          className={tab === "body" ? "active" : ""}
          onClick={() => setTab("body")}
        >
          体测数据
        </button>
      </nav>
      {tab === "overview" && (
        <div className="content">
          <section className="section-head">
            <div>
              <p>AT A GLANCE</p>
              <h2>当前身体状态</h2>
            </div>
            <span>最新体测 · 10.28</span>
          </section>
          <div className="metric-grid">
            <article className="metric feature">
              <span>体脂率</span>
              <strong>
                22.5<small>%</small>
              </strong>
              <div className="meter">
                <i style={{ width: "75%" }} />
              </div>
              <p>设备标准略高 · 优先缓慢下降</p>
            </article>
            <article className="metric">
              <span>骨骼肌</span>
              <strong>
                32.1<small>kg</small>
              </strong>
              <p className="good">正常 · 有提升空间</p>
            </article>
            <article className="metric">
              <span>肌肉量</span>
              <strong>
                51.6<small>kg</small>
              </strong>
              <p>处于设备正常范围下端</p>
            </article>
            <article className="metric">
              <span>内脏脂肪</span>
              <strong>
                5<small>级</small>
              </strong>
              <p className="good">正常 · 风险较低</p>
            </article>
          </div>
          <div className="split">
            <article className="panel">
              <div className="panel-title">
                <div>
                  <p>TRAINING BALANCE</p>
                  <h3>训练分布</h3>
                </div>
                <b>均衡</b>
              </div>
              <div className="rings">
                <Ring value={33} label="胸" color="#3988d4" />
                <Ring value={33} label="背" color="#6caef0" />
                <Ring value={33} label="下肢" color="#9bcdf5" />
              </div>
              <p className="caption">累计完成{sessions.length}次训练，力量训练覆盖胸、背与下肢。</p>
            </article>
            <article className="panel focus">
              <div className="panel-title">
                <div>
                  <p>TRAINING PRIORITY</p>
                  <h3>当前训练顺序</h3>
                </div>
                <span>01</span>
              </div>
              <ol>
                <li>
                  <b>恢复肩部活动度</b>
                  <small>避免受限轨迹下硬顶重量</small>
                </li>
                <li>
                  <b>强化肩胛控制</b>
                  <small>前锯肌、斜方肌中下束</small>
                </li>
                <li>
                  <b>动作稳定后加重</b>
                  <small>以轨迹和控制作为前提</small>
                </li>
              </ol>
            </article>
          </div>
          <aside className="note">
            <b>肩部训练原则</b>
            <p>
              当前阶段以无痛活动范围、肩胛顺畅上回旋和稳定控制为判断标准。先把动作做稳，再增加训练重量；若出现疼痛、卡顿或明显代偿，应让教练重新评估动作。
            </p>
          </aside>
        </div>
      )}
      {tab === "training" && (
        <div className="content training-content">
          <section className="calendar-panel">
            <div className="calendar-top">
              <div>
                <p>TRAINING CALENDAR</p>
                <MonthNavigator year={selectedYear} month={selectedMonth} onChange={changeMonth} />
                <span>所选月{monthSessions.length}次</span>
              </div>
              <div className="calendar-legend">
                <span>
                  <i className="dot chest" />胸
                </span>
                <span>
                  <i className="dot back" />背
                </span>
                <span>
                  <i className="dot legs" />腿
                </span>
                        <span>
                  <i className="dot cardio" />有氧
                </span>
                <span>
                  <i className="dot stretch" />拉伸
                </span>
              </div>
            </div>
            <div className="calendar-layout">
              <div className="mini-calendar">
                <div className="weekdays">
                  {["日", "一", "二", "三", "四", "五", "六"].map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
                <div className="calendar-grid">
                  {calendarDays.map((day, i) => {
                    const workout = day ? findSession(selectedMonth, day, selectedYear) : undefined;
                    return day ? (
                      <button
                        key={day}
                        className={`${workout ? `has-workout ${calendarTone(workout)}` : ""} ${selectedDay === day ? "selected" : ""}`}
                        onClick={() => setSelectedDay(day)}
                        aria-label={`${selectedYear}年${selectedMonth}月${day}日${workout ? `${workout.part}部训练${workout.cardio ? "及有氧训练" : ""}` : "无训练记录"}`}
                      >
                        <span>{day}</span>
                      </button>
                    ) : (
                      <span className="calendar-blank" key={`blank-${i}`} />
                    );
                  })}
                </div>
                <p className="calendar-hint">点选有颜色的日期查看完整训练</p>
              </div>
              <div className={`day-detail ${selectedSession?.tone || "rest"}`}>
                <div className="detail-heading">
                  <div className="day-number">
                    <small>{monthAbbreviation}</small>
                    <strong>{String(selectedDay).padStart(2, "0")}</strong>
                  </div>
                  <div>
                    {selectedSession ? (
                      <>
                        <p>训练详情</p>
                        <div className="detail-title-row">
                          <h3>
                            {selectedSession.groups || `${selectedSession.part}部力量`}
                            {selectedSession.cardio && selectedSession.part !== "有氧" && !selectedSession.groups?.includes("有氧") ? "＋有氧" : ""}
                          </h3>
                          <b className="detail-time">
                            {selectedSession.time}
                            {selectedSession.cardioTime && (
                              <small>{selectedSession.cardioTime} 有氧</small>
                            )}
                          </b>
                        </div>
                        {selectedSession.extraSession && <small className="extra-session">{selectedSession.extraSession}</small>}
                      </>
                    ) : (
                      <>
                        <p>当日状态</p>
                        <h3>休息或未记录训练</h3>
                      </>
                    )}
                  </div>
                </div>
                {selectedSession ? (
                  <>
                    <div className="session-meta">
                      <span>
                        运动方式<b>{selectedSession.mode}</b>
                      </span>
                      <span
                        className={`intensity-card ${intensityTone(selectedSession.intensity)}`}
                      >
                        运动强度
                        <b>
                          {selectedSession.intensity
                            ? `${selectedSession.intensity}%`
                            : "未记录"}
                        </b>
                        <i className="intensity-track">
                          <i
                            style={{
                              width: `${selectedSession.intensity || 0}%`,
                            }}
                          />
                        </i>
                      </span>
                      <span className={`sleep-card ${sleepTone(selectedSession.sleep)}`}>
                        睡眠质量<b>{selectedSession.sleep}</b>
                        <i className="sleep-scale">
                          <i />
                          <i />
                          <i />
                        </i>
                      </span>
                    </div>
                        <div className="warmup-block">
                      <span>热身内容</span>
                      <b>{selectedSession.warmup}</b>
                    </div>
                    {selectedSession.feeling && (
                      <div className="warmup-block">
                        <span>训练感受</span>
                        <b>{selectedSession.feeling}</b>
                      </div>
                    )}
                    {selectedSession.assessment && (
                      <div className="warmup-block">
                        <span>训练评估</span>
                        <b>{selectedSession.assessment}</b>
                      </div>
                    )}
                    {selectedSession.diet && (
                      <div className="warmup-block">
                        <span>饮食情况</span>
                        <b>{selectedSession.diet}</b>
                      </div>
                    )}
                    <div className="exercise-table">
                      {selectedSession.actions.map((a, index) => (
                        <div key={`${selectedSession.date}-${index}`}>
                          <ExerciseIcon name={a.name} />
                          <b>{a.name}</b>
                          <span>{a.sets}</span>
                        </div>
                      ))}
                    </div>
                    {selectedSession.stretchSession && (
                      <div className="stretch-block">
                        <span>{selectedSession.stretchSession.includes("拉伸课") ? "拉伸课" : "拉伸记录"}</span>
                        <b>{selectedSession.stretchSession}</b>
                      </div>
                    )}
                    {selectedSession.cardio && (
                      <div className="cardio-block">
                        <span>独立有氧</span>
                        <b>
                          {selectedSession.cardio}
                          <small>{selectedSession.cardioTime}</small>
                        </b>
                      </div>
                    )}
                    <div className="calorie-row">
                      <span>估算消耗</span>
                      <b>{selectedSession.calories ? `${selectedSession.calories} kcal` : "未估算"}</b>
                    </div>
                    {selectedSession.cardio && selectedSession.strengthCalories && selectedSession.cardioCalories && (
                      <div className="energy-breakdown">
                        力量 {selectedSession.strengthCalories} kcal · 有氧{" "}
                        {selectedSession.cardioCalories} kcal
                      </div>
                    )}
                    {selectedSession.calories && <p className="calorie-note">
                      消耗按69.5kg体重、训练类型及已有时间记录估算，仅作趋势参考。
                    </p>}
                  </>
                ) : (
                  <p className="rest-note">保持恢复，为下一次训练做好准备。</p>
                )}
              </div>
            </div>
          </section>
          <section className="section-head timeline-head">
            <div>
              <p>TRAINING LOG</p>
              <h2>{sessions.length}次训练时间线</h2>
            </div>
            <span>{trainingYear}.{sessions[0].date}—{sessions[sessions.length - 1].date}</span>
          </section>
          <div className="session-list">
            {sessions.map((s, i) => (
              <article className="session" key={s.date}>
                <div className={`session-icon ${s.tone}`}>
                  {s.part.slice(0, 1)}
                </div>
                <div className="session-date">
                  <small>2026</small>
                  <b>{s.date}</b>
                </div>
                <div className="session-main">
                  <div>
                    <h3>
                      {s.part}部{s.cardio ? "＋有氧" : ""}训练 · {s.time}
                    </h3>
                    <p>{s.note}</p>
                  </div>
                  {s.intensity && (
                    <strong>
                      {s.intensity}
                      <small>%</small>
                    </strong>
                  )}
                </div>
                <span className="session-no">{String(i + 1).padStart(2, "0")}</span>
              </article>
            ))}
          </div>
          <div className="progress-callout">
            <div>
              <p>明确进步</p>
              <h3>助力引体：4×10 → 12 / 12 / 10 / 10</h3>
            </div>
            <span>↑</span>
          </div>
        </div>
      )}
      {tab === "body" && (
        <div className="content">
          <section className="section-head">
            <div>
              <p>BODY COMPOSITION</p>
              <h2>身体成分与围度</h2>
            </div>
            <span>Visbody · 10.28</span>
          </section>
          <section className="body-test-summary" aria-label="本次体测概览">
            <article>
              <span>体成分评分</span>
              <strong>—</strong>
              <p>本次截图未提供 · 09.04评分 {previousBodyAssessment.bodyScore}</p>
            </article>
            <article>
              <span>体态评分</span>
              <strong>—</strong>
              <p>本次截图未提供 · 09.04评分 {previousBodyAssessment.postureScore}</p>
            </article>
            <article className="body-test-note">
              <span>对比 {bodyAssessment.comparedWith.slice(5)}</span>
              <h3>本次体测变化</h3>
              <p>{bodyAssessment.summary}</p>
              <small>变化量按设备截图记录；基础代谢当前数值未完整显示。</small>
            </article>
          </section>
          <div className="composition-grid">
            {composition.map((item) => (
              <article key={item.name}>
                <span>{item.name}</span>
                <strong>
                  {item.value}
                  <small>{item.unit}</small>
                </strong>
                <div className="composition-meta">
                  <p className={item.status.includes("高") || item.status.includes("低") ? "warn" : ""}>{item.status}</p>
                  <em>{item.change}</em>
                </div>
              </article>
            ))}
          </div>
          <details className="panel body-history">
            <summary>查看09.04历史体测（对比08.16）</summary>
            <p>{previousBodyAssessment.summary}</p>
            <p>体成分评分 {previousBodyAssessment.bodyScore} · 体态评分 {previousBodyAssessment.postureScore} · {previousBodyAssessment.date} {previousBodyAssessment.time}</p>
            <p>{previousBodyAssessment.postureNote}</p>
            <div className="composition-grid">
              {previousComposition.map((item) => (
                <article key={item.name}>
                  <span>{item.name}</span>
                  <strong>{item.value}<small>{item.unit}</small></strong>
                  <div className="composition-meta"><p>{item.status}</p><em>{item.change}</em></div>
                </article>
              ))}
            </div>
          </details>
          <section className="panel segmental-fat">
            <div className="panel-title">
              <div>
                <p>SEGMENTAL FAT</p>
                <h3>09.04 节段脂肪记录</h3>
              </div>
              <b>本次未提供 · kg</b>
            </div>
            <div className="segmental-fat-grid">
              {segmentalFat.map(([name, value]) => (
                <div key={name}>
                  <span>{name}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </section>
          <section className="panel circumference">
            <div className="panel-title">
              <div>
                <p>CIRCUMFERENCE</p>
                <h3>08.16 围度基线</h3>
              </div>
              <b>本次未复测 · cm</b>
            </div>
            <div className="bar-list">
              {circumference.map(([n, v]) => (
                <div key={n}>
                  <span>{n}</span>
                  <div>
                    <i style={{ width: `${v / 1.15}%` }} />
                  </div>
                  <b>{v}</b>
                </div>
              ))}
            </div>
          </section>
          <div className="symmetry">
            <div>
              <p>09.04 节段脂肪记录</p>
              <h3>下肢左右均为 2.4 kg</h3>
              <span>左右一致</span>
            </div>
            <div>
              <p>待复测确认</p>
              <h3>左小腿围比右侧大 1.6 cm</h3>
              <span className="yellow">先观察</span>
            </div>
          </div>
        </div>
      )}
      <footer>
        <p>PERSONAL FITNESS ARCHIVE</p>
        <span>数据来自教练训练记录及 Visbody 体测</span>
      </footer>
    </main>
  );
}
