import {applyAut103,AUT103_HISTORY} from './editorial/autorais-2e4/aut-103.js';
import {applyAut102,AUT102_HISTORY} from './editorial/autorais-2e4/aut-102.js';
import {applyAut101,AUT101_HISTORY} from './editorial/autorais-2e4/aut-101.js';
import {applyAut100,AUT100_HISTORY} from './editorial/autorais-2e4/aut-100.js';
import {applyAut033,AUT033_HISTORY} from './editorial/autorais-2e4/aut-033.js';
import {applyAut019,AUT019_HISTORY} from './editorial/autorais-2e4/aut-019.js';
import {applyAut018,AUT018_HISTORY} from './editorial/autorais-2e4/aut-018.js';
import {applyAut017,AUT017_HISTORY} from './editorial/autorais-2e4/aut-017.js';
import {applyAut016,AUT016_HISTORY} from './editorial/autorais-2e4/aut-016.js';
import {applyAut015,AUT015_HISTORY} from './editorial/autorais-2e4/aut-015.js';
import {applyAut014,AUT014_HISTORY} from './editorial/autorais-2e4/aut-014.js';
import {applyAut013,AUT013_HISTORY} from './editorial/autorais-2e4/aut-013.js';
import {applyAut012,AUT012_HISTORY} from './editorial/autorais-2e4/aut-012.js';
import { DIF_015_QUESTIONS } from './expansao-2f/dif-015.js';
import { DIF_014_QUESTIONS } from './expansao-2f/dif-014.js';
import { DIF_013_QUESTIONS } from './expansao-2f/dif-013.js';
import { DIF_012_QUESTIONS } from './expansao-2f/dif-012.js';
import { DIF_011_QUESTIONS } from './expansao-2f/dif-011.js';
import { DIF_010_QUESTIONS } from './expansao-2f/dif-010.js';
import { DIF_009_QUESTIONS } from './expansao-2f/dif-009.js';
import { DIF_008_QUESTIONS } from './expansao-2f/dif-008.js';
import { DIF_007_QUESTIONS } from './expansao-2f/dif-007.js';
import { DIF_006_QUESTIONS } from './expansao-2f/dif-006.js';
import { DIF_005_QUESTIONS } from './expansao-2f/dif-005.js';
import { DIF_004_QUESTIONS } from './expansao-2f/dif-004.js';
import { DIF_003_QUESTIONS } from './expansao-2f/dif-003.js';
import { DIF_002_QUESTIONS } from './expansao-2f/dif-002.js';
import { DIF_001_QUESTIONS } from './expansao-2f/dif-001.js';
import { applyEditorialADM } from './editorial/adm-editorial.js';
// Questões autorais preservadas e lotes reais adicionados separadamente.
import { ADM_01_QUESTIONS } from "./administracao/adm-01-questions.js";
import { ADM_02_QUESTIONS } from "./administracao/adm-02-questions.js";
import { ADM_03_QUESTIONS } from "./administracao/adm-03-questions.js";
import { ADM_04_QUESTIONS } from "./administracao/adm-04-questions.js";
import { ADM_05_QUESTIONS } from "./administracao/adm-05-questions.js";
import { ADM_06_QUESTIONS } from "./administracao/adm-06-questions.js";
import { ADM_07_QUESTIONS } from "./administracao/adm-07-questions.js";
import { ADM_08_QUESTIONS } from "./administracao/adm-08-questions.js";
import { ADM_09_QUESTIONS } from "./administracao/adm-09-questions.js";
import { ADM_10_QUESTIONS } from "./administracao/adm-10-questions.js";
import { ADM_11_QUESTIONS } from "./administracao/adm-11-questions.js";
import { ADM_12_QUESTIONS } from "./administracao/adm-12-questions.js";
import { AP_13_QUESTIONS } from "./administracao/ap-13-questions.js";
import { AP_14_QUESTIONS } from "./administracao/ap-14-questions.js";
import { DA_15_QUESTIONS } from "./administracao/da-15-questions.js";
import { DA_16_QUESTIONS } from "./administracao/da-16-questions.js";
import { DA_17_QUESTIONS } from "./administracao/da-17-questions.js";
import { DA_18_QUESTIONS } from "./administracao/da-18-questions.js";
import { DA_19_QUESTIONS } from "./administracao/da-19-questions.js";
import { DA_20_QUESTIONS } from "./administracao/da-20-questions.js";
import { DA_21_QUESTIONS } from "./administracao/da-21-questions.js";
import { DA_22_QUESTIONS } from "./administracao/da-22-questions.js";
import { DA_23_QUESTIONS } from "./administracao/da-23-questions.js";
import { DA_24_QUESTIONS } from "./administracao/da-24-questions.js";
import { DA_25_QUESTIONS } from "./administracao/da-25-questions.js";
import { DA_26_QUESTIONS } from "./administracao/da-26-questions.js";
import { DA_27_QUESTIONS } from "./administracao/da-27-questions.js";
import { REAL_LOTE_01 } from "./administracao/questoes-reais-lote01.js";
import { REAL_LOTE_02 } from "./administracao/questoes-reais-lote02.js";
import { REAL_LOTE_03 } from "./administracao/questoes-reais-lote03.js";
import { REAL_LOTE_04 } from "./administracao/questoes-reais-lote04.js";
import { REAL_LOTE_05 } from "./administracao/questoes-reais-lote05.js";
import { REAL_LOTE_06 } from "./administracao/questoes-reais-lote06.js";
import { REAL_LOTE_07 } from "./administracao/questoes-reais-lote07.js";
import { REAL_LOTE_08 } from "./administracao/questoes-reais-lote08.js";
import { REAL_LOTE_09 } from "./administracao/questoes-reais-lote09.js";
export const ORIGINAL_QUESTIONS = [
  ...ADM_01_QUESTIONS,
  ...ADM_02_QUESTIONS,
  ...ADM_03_QUESTIONS,
  ...ADM_04_QUESTIONS,
  ...ADM_05_QUESTIONS,
  ...ADM_06_QUESTIONS,
  ...ADM_07_QUESTIONS,
  ...ADM_08_QUESTIONS,
  ...ADM_09_QUESTIONS,
  ...ADM_10_QUESTIONS,
  ...ADM_11_QUESTIONS,
  ...ADM_12_QUESTIONS,
  ...AP_13_QUESTIONS,
  ...AP_14_QUESTIONS,
  ...DA_15_QUESTIONS,
  ...DA_16_QUESTIONS,
  ...DA_17_QUESTIONS,
  ...DA_18_QUESTIONS,
  ...DA_19_QUESTIONS,
  ...DA_20_QUESTIONS,
  ...DA_21_QUESTIONS,
  ...DA_22_QUESTIONS,
  ...DA_23_QUESTIONS,
  ...DA_24_QUESTIONS,
  ...DA_25_QUESTIONS,
  ...DA_26_QUESTIONS,
  ...DA_27_QUESTIONS,
  ...REAL_LOTE_01,
  ...REAL_LOTE_02,
  ...REAL_LOTE_03,
  ...REAL_LOTE_04,
  ...REAL_LOTE_05,
  ...REAL_LOTE_06,
  ...REAL_LOTE_07,
  ...REAL_LOTE_08,
  ...REAL_LOTE_09,
];
export const AUTHORIAL_EDITORIAL_HISTORY=Object.freeze([...AUT012_HISTORY,...AUT013_HISTORY,...AUT014_HISTORY,...AUT015_HISTORY,...AUT016_HISTORY,...AUT017_HISTORY,...AUT018_HISTORY,...AUT019_HISTORY,...AUT033_HISTORY,...AUT100_HISTORY,...AUT101_HISTORY,...AUT102_HISTORY,...AUT103_HISTORY]);
export const QUESTIONS = [...applyAut103(applyAut102(applyAut101(applyAut100(applyAut033(applyAut019(applyAut018(applyAut017(applyAut016(applyAut015(applyAut014(applyAut013(applyAut012(applyEditorialADM(ORIGINAL_QUESTIONS)))))))))))))), ...DIF_001_QUESTIONS, ...DIF_002_QUESTIONS, ...DIF_003_QUESTIONS, ...DIF_004_QUESTIONS, ...DIF_005_QUESTIONS, ...DIF_006_QUESTIONS, ...DIF_007_QUESTIONS, ...DIF_008_QUESTIONS, ...DIF_009_QUESTIONS, ...DIF_010_QUESTIONS, ...DIF_011_QUESTIONS, ...DIF_012_QUESTIONS, ...DIF_013_QUESTIONS, ...DIF_014_QUESTIONS, ...DIF_015_QUESTIONS];
export const questionsForModule = id => QUESTIONS.filter(q=>q.moduleId===id);
