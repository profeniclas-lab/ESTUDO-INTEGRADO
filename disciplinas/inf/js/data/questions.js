import {applyResidual,RESIDUAL_HISTORY} from './editorial/autorais-2e4/encerramento.js';
import {applyAut110,AUT110_HISTORY} from './editorial/autorais-2e4/aut-110.js';
import {applyAut111,AUT111_HISTORY} from './editorial/autorais-2e4/aut-111.js';
import {applyAut108,AUT108_HISTORY} from './editorial/autorais-2e4/aut-108.js';
import {applyAut109,AUT109_HISTORY} from './editorial/autorais-2e4/aut-109.js';
import {applyAut106,AUT106_HISTORY} from './editorial/autorais-2e4/aut-106.js';
import {applyAut107,AUT107_HISTORY} from './editorial/autorais-2e4/aut-107.js';
import {applyAut104,AUT104_HISTORY} from './editorial/autorais-2e4/aut-104.js';
import {applyAut105,AUT105_HISTORY} from './editorial/autorais-2e4/aut-105.js';
import { DIF_040_QUESTIONS } from './expansao-2f/dif-040.js';
import { DIF_041_QUESTIONS } from './expansao-2f/dif-041.js';
import { DIF_042_QUESTIONS } from './expansao-2f/dif-042.js';
import { DIF_038_QUESTIONS } from './expansao-2f/dif-038.js';
import { DIF_039_QUESTIONS } from './expansao-2f/dif-039.js';
import { DIF_036_QUESTIONS } from './expansao-2f/dif-036.js';
import { DIF_037_QUESTIONS } from './expansao-2f/dif-037.js';
import { DIF_034_QUESTIONS } from './expansao-2f/dif-034.js';
import { DIF_035_QUESTIONS } from './expansao-2f/dif-035.js';
import { DIF_032_QUESTIONS } from './expansao-2f/dif-032.js';
import { DIF_033_QUESTIONS } from './expansao-2f/dif-033.js';
import { DIF_030_QUESTIONS } from './expansao-2f/dif-030.js';
import { DIF_031_QUESTIONS } from './expansao-2f/dif-031.js';
import {applyFundamentos2E3} from '../../../../js/data/editorial/fundamentos-2e3.js';
/** INFO-ESTUDO — questões apenas dos módulos publicados de Informática.
 * Origem REAL/AUTORAL permanece vinculada ao item, com IDs estáveis e metadados.
 */
import { INF_01_QUESTIONS } from './informatica/inf-01-questions.js';
import { INF_02_QUESTIONS } from './informatica/inf-02-questions.js';
import { INF_03_QUESTIONS } from './informatica/inf-03-questions.js';
import { INF_04_QUESTIONS } from './informatica/inf-04-questions.js';
import { INF_05_QUESTIONS } from './informatica/inf-05-questions.js';
import { INF_06_QUESTIONS } from './informatica/inf-06-questions.js';
import { INF_07_QUESTIONS } from './informatica/inf-07-questions.js';
import { INF_08_QUESTIONS } from './informatica/inf-08-questions.js';
import { INF_09_QUESTIONS } from './informatica/inf-09-questions.js';

import { INF_10_QUESTIONS } from './informatica/inf-10-questions.js';
import { INF_11_QUESTIONS } from './informatica/inf-11-questions.js';
import { INF_12_QUESTIONS } from './informatica/inf-12-questions.js';
import { INF_13_QUESTIONS } from './informatica/inf-13-questions.js';

import { INF_14_QUESTIONS } from './informatica/inf-14-questions.js';
import { INF_15_QUESTIONS } from './informatica/inf-15-questions.js';
import { INF_16_QUESTIONS } from './informatica/inf-16-questions.js';
import { INF_17_QUESTIONS } from './informatica/inf-17-questions.js';
import { INF_18_QUESTIONS } from './informatica/inf-18-questions.js';
import { INF_19_QUESTIONS } from './informatica/inf-19-questions.js';
import { INF_20_QUESTIONS } from './informatica/inf-20-questions.js';
import { INF_21_QUESTIONS } from './informatica/inf-21-questions.js';
import { INF_22_QUESTIONS } from './informatica/inf-22-questions.js';
import { INF_23_QUESTIONS } from './informatica/inf-23-questions.js';
import { INF_24_QUESTIONS } from './informatica/inf-24-questions.js';
import { INF_25_QUESTIONS } from './informatica/inf-25-questions.js';
import { INF_26_QUESTIONS } from './informatica/inf-26-questions.js';

import { INF_REAL_LOTE_01_QUESTIONS } from './informatica/questoes-reais-lote-01.js';
import { INF_REAL_LOTE_02_QUESTIONS } from './informatica/questoes-reais-lote-02.js';
import { INF_REAL_LOTE_03_QUESTIONS } from './informatica/questoes-reais-lote-03.js';
import { INF_REAL_LOTE_04_QUESTIONS } from './informatica/questoes-reais-lote-04.js';
import { INF_REAL_LOTE_05_QUESTIONS } from './informatica/questoes-reais-lote-05.js';
import { INF_REAL_LOTE_06_QUESTIONS } from './informatica/questoes-reais-lote-06.js';
import { INF_REAL_LOTE_07_QUESTIONS } from './informatica/questoes-reais-lote-07.js';
import { INF_REAL_LOTE_08_QUESTIONS } from './informatica/questoes-reais-lote-08.js';
import { INF_REAL_LOTE_09_QUESTIONS } from './informatica/questoes-reais-lote-09.js';
import {applyEditorialRealInfo} from './editorial/real-editorial-2e2.js';

export const ORIGINAL_QUESTIONS = Object.freeze([...INF_01_QUESTIONS, ...INF_02_QUESTIONS, ...INF_03_QUESTIONS, ...INF_04_QUESTIONS, ...INF_05_QUESTIONS, ...INF_06_QUESTIONS, ...INF_07_QUESTIONS, ...INF_08_QUESTIONS, ...INF_09_QUESTIONS, ...INF_10_QUESTIONS, ...INF_11_QUESTIONS, ...INF_12_QUESTIONS, ...INF_13_QUESTIONS, ...INF_14_QUESTIONS, ...INF_15_QUESTIONS, ...INF_16_QUESTIONS, ...INF_17_QUESTIONS, ...INF_18_QUESTIONS, ...INF_19_QUESTIONS, ...INF_20_QUESTIONS, ...INF_21_QUESTIONS, ...INF_22_QUESTIONS, ...INF_23_QUESTIONS, ...INF_24_QUESTIONS, ...INF_25_QUESTIONS, ...INF_26_QUESTIONS, ...INF_REAL_LOTE_01_QUESTIONS, ...INF_REAL_LOTE_02_QUESTIONS, ...INF_REAL_LOTE_03_QUESTIONS, ...INF_REAL_LOTE_04_QUESTIONS, ...INF_REAL_LOTE_05_QUESTIONS, ...INF_REAL_LOTE_06_QUESTIONS, ...INF_REAL_LOTE_07_QUESTIONS, ...INF_REAL_LOTE_08_QUESTIONS, ...INF_REAL_LOTE_09_QUESTIONS]);
export const PRE_2E3_QUESTIONS = applyEditorialRealInfo(ORIGINAL_QUESTIONS);
export const AUTHORIAL_EDITORIAL_HISTORY=Object.freeze([...AUT104_HISTORY,...AUT105_HISTORY,...AUT106_HISTORY,...AUT107_HISTORY,...AUT108_HISTORY,...AUT109_HISTORY,...AUT110_HISTORY,...AUT111_HISTORY,...RESIDUAL_HISTORY]);
export const QUESTIONS = applyResidual([...applyAut111(applyAut110(applyAut109(applyAut108(applyAut107(applyAut106(applyAut105(applyAut104(applyFundamentos2E3("inf",PRE_2E3_QUESTIONS))))))))), ...DIF_030_QUESTIONS, ...DIF_031_QUESTIONS, ...DIF_032_QUESTIONS, ...DIF_033_QUESTIONS, ...DIF_034_QUESTIONS, ...DIF_035_QUESTIONS, ...DIF_036_QUESTIONS, ...DIF_037_QUESTIONS, ...DIF_038_QUESTIONS, ...DIF_039_QUESTIONS, ...DIF_040_QUESTIONS, ...DIF_041_QUESTIONS, ...DIF_042_QUESTIONS ]);
export const questionsForModule = id => QUESTIONS.filter(q => q.moduleId === id);
