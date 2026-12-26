import { Composition } from 'remotion';
import { Chapter1, CH1_FRAMES } from './chapters/Chapter1';
import { Chapter2, CH2_FRAMES } from './chapters/Chapter2';
import { Chapter3, CH3_FRAMES } from './chapters/Chapter3';
import { Chapter4, CH4_FRAMES } from './chapters/Chapter4';
import { Chapter5, CH5_FRAMES } from './chapters/Chapter5';
import { Chapter6, CH6_FRAMES } from './chapters/Chapter6';
import { Chapter7, CH7_FRAMES } from './chapters/Chapter7';
import { Chapter8, CH8_FRAMES } from './chapters/Chapter8';
import { Thumbnail } from './chapters/Thumbnail';
import { StyleA } from './styles/StyleA';
import { StyleB } from './styles/StyleB';
import { StyleC } from './styles/StyleC';
import { Charge1, CHARGE1_FRAMES } from './films/charge/Charge1';
import { Charge2, CHARGE2_FRAMES } from './films/charge/Charge2';
import { Charge3, CHARGE3_FRAMES } from './films/charge/Charge3';
import { Charge4, CHARGE4_FRAMES } from './films/charge/Charge4';
import { Charge5, CHARGE5_FRAMES } from './films/charge/Charge5';
import { Charge6, CHARGE6_FRAMES } from './films/charge/Charge6';
import { Charge7, CHARGE7_FRAMES } from './films/charge/Charge7';
import { Charge8, CHARGE8_FRAMES } from './films/charge/Charge8';
import { Charge9, CHARGE9_FRAMES } from './films/charge/Charge9';
import { ChargeThumb } from './films/charge/ChargeThumb';
import { Capac1, CAPAC1_FRAMES } from './films/capacitance/Capac1';
import { Capac2, CAPAC2_FRAMES } from './films/capacitance/Capac2';
import { Capac3, CAPAC3_FRAMES } from './films/capacitance/Capac3';
import { Capac4, CAPAC4_FRAMES } from './films/capacitance/Capac4';
import { Capac5, CAPAC5_FRAMES } from './films/capacitance/Capac5';
import { Capac6, CAPAC6_FRAMES } from './films/capacitance/Capac6';
import { Capac7, CAPAC7_FRAMES } from './films/capacitance/Capac7';
import { Capac8, CAPAC8_FRAMES } from './films/capacitance/Capac8';
import { Capac9, CAPAC9_FRAMES } from './films/capacitance/Capac9';
import { CapacThumb } from './films/capacitance/CapacThumb';
import { Mag1, MAG1_FRAMES } from './films/magnetism/Mag1';
import { Mag2, MAG2_FRAMES } from './films/magnetism/Mag2';
import { Mag3, MAG3_FRAMES } from './films/magnetism/Mag3';
import { Mag4, MAG4_FRAMES } from './films/magnetism/Mag4';
import { Mag5, MAG5_FRAMES } from './films/magnetism/Mag5';
import { Mag6, MAG6_FRAMES } from './films/magnetism/Mag6';
import { Mag7, MAG7_FRAMES } from './films/magnetism/Mag7';
import { Mag8, MAG8_FRAMES } from './films/magnetism/Mag8';
import { Mag9, MAG9_FRAMES } from './films/magnetism/Mag9';
import { Mag10, MAG10_FRAMES } from './films/magnetism/Mag10';
import { Ind1, IND1_FRAMES } from './films/inductance/Ind1';
import { Ind2, IND2_FRAMES } from './films/inductance/Ind2';
import { Ind3, IND3_FRAMES } from './films/inductance/Ind3';
import { Ind4, IND4_FRAMES } from './films/inductance/Ind4';
import { Ind5, IND5_FRAMES } from './films/inductance/Ind5';
import { Ind6, IND6_FRAMES } from './films/inductance/Ind6';
import { Ind7, IND7_FRAMES } from './films/inductance/Ind7';
import { Ind8, IND8_FRAMES } from './films/inductance/Ind8';
import { Ind9, IND9_FRAMES } from './films/inductance/Ind9';
import { F1, F1_FRAMES } from './films/fields/F1';
import { F2, F2_FRAMES } from './films/fields/F2';
import { F3, F3_FRAMES } from './films/fields/F3';
import { F4, F4_FRAMES } from './films/fields/F4';
import { F5, F5_FRAMES } from './films/fields/F5';
import { F6, F6_FRAMES } from './films/fields/F6';
import { F7, F7_FRAMES } from './films/fields/F7';
import { F8, F8_FRAMES } from './films/fields/F8';
import { F9, F9_FRAMES } from './films/fields/F9';
import { FThumb } from './films/fields/FThumb';
import { I1, I1_FRAMES } from './films/induction/I1';
import { I2, I2_FRAMES } from './films/induction/I2';
import { I3, I3_FRAMES } from './films/induction/I3';
import { I4, I4_FRAMES } from './films/induction/I4';
import { I5, I5_FRAMES } from './films/induction/I5';
import { I6, I6_FRAMES } from './films/induction/I6';
import { I7, I7_FRAMES } from './films/induction/I7';
import { I8, I8_FRAMES } from './films/induction/I8';
import { I9, I9_FRAMES } from './films/induction/I9';
import { I10, I10_FRAMES } from './films/induction/I10';
import { IThumb } from './films/induction/IThumb';
import { A1, A1_FRAMES } from './films/ac1/A1';
import { A2, A2_FRAMES } from './films/ac1/A2';
import { A3, A3_FRAMES } from './films/ac1/A3';
import { A4, A4_FRAMES } from './films/ac1/A4';
import { A5, A5_FRAMES } from './films/ac1/A5';
import { A6, A6_FRAMES } from './films/ac1/A6';
import { A7, A7_FRAMES } from './films/ac1/A7';
import { A8, A8_FRAMES } from './films/ac1/A8';
import { A9, A9_FRAMES } from './films/ac1/A9';
import { AThumb } from './films/ac1/AThumb';
import { B1, B1_FRAMES } from './films/ac2/B1';
import { B2, B2_FRAMES } from './films/ac2/B2';
import { B3, B3_FRAMES } from './films/ac2/B3';
import { B4, B4_FRAMES } from './films/ac2/B4';
import { B5, B5_FRAMES } from './films/ac2/B5';
import { B6, B6_FRAMES } from './films/ac2/B6';
import { B7, B7_FRAMES } from './films/ac2/B7';
import { B8, B8_FRAMES } from './films/ac2/B8';
import { B9, B9_FRAMES } from './films/ac2/B9';
import { BThumb } from './films/ac2/BThumb';
import { LookA, LookB, LookC } from './films/look/Look';
import { P1, P1_FRAMES } from './films/ac3/P1';
import { P2, P2_FRAMES } from './films/ac3/P2';
import { P3, P3_FRAMES } from './films/ac3/P3';
import { P4, P4_FRAMES } from './films/ac3/P4';
import { P5, P5_FRAMES } from './films/ac3/P5';
import { P6, P6_FRAMES } from './films/ac3/P6';
import { P7, P7_FRAMES } from './films/ac3/P7';
import { P8, P8_FRAMES } from './films/ac3/P8';
import { P9, P9_FRAMES } from './films/ac3/P9';
import { Res1, RES1_FRAMES } from './films/ac4/Res1';
import { Res2, RES2_FRAMES } from './films/ac4/Res2';
import { Res3, RES3_FRAMES } from './films/ac4/Res3';
import { Res4, RES4_FRAMES } from './films/ac4/Res4';
import { Res5, RES5_FRAMES } from './films/ac4/Res5';
import { Res6, RES6_FRAMES } from './films/ac4/Res6';
import { Res7, RES7_FRAMES } from './films/ac4/Res7';
import { Res8, RES8_FRAMES } from './films/ac4/Res8';
import { Res9, RES9_FRAMES } from './films/ac4/Res9';
import { ResThumb } from './films/ac4/ResThumb';
import { Pow1, POW1_FRAMES } from './films/ac5/Pow1';
import { Pow2, POW2_FRAMES } from './films/ac5/Pow2';
import { Pow3, POW3_FRAMES } from './films/ac5/Pow3';
import { Pow4, POW4_FRAMES } from './films/ac5/Pow4';
import { Pow5, POW5_FRAMES } from './films/ac5/Pow5';
import { Pow6, POW6_FRAMES } from './films/ac5/Pow6';
import { Pow7, POW7_FRAMES } from './films/ac5/Pow7';
import { Pow8, POW8_FRAMES } from './films/ac5/Pow8';
import { Pow9, POW9_FRAMES } from './films/ac5/Pow9';
import { PowThumb } from './films/ac5/PowThumb';
import { Tri1, TRI1_FRAMES } from './films/ac6/Tri1';
import { Tri2, TRI2_FRAMES } from './films/ac6/Tri2';
import { Tri3, TRI3_FRAMES } from './films/ac6/Tri3';
import { Tri4, TRI4_FRAMES } from './films/ac6/Tri4';
import { Tri5, TRI5_FRAMES } from './films/ac6/Tri5';
import { Tri6, TRI6_FRAMES } from './films/ac6/Tri6';
import { Tri7, TRI7_FRAMES } from './films/ac6/Tri7';
import { Tri8, TRI8_FRAMES } from './films/ac6/Tri8';
import { Tri9, TRI9_FRAMES } from './films/ac6/Tri9';
import { Trf1, TRF1_FRAMES } from './films/em1/Trf1';
import { Trf2, TRF2_FRAMES } from './films/em1/Trf2';
import { Trf3, TRF3_FRAMES } from './films/em1/Trf3';
import { Trf4, TRF4_FRAMES } from './films/em1/Trf4';
import { Trf5, TRF5_FRAMES } from './films/em1/Trf5';
import { Trf6, TRF6_FRAMES } from './films/em1/Trf6';
import { Trf7, TRF7_FRAMES } from './films/em1/Trf7';
import { Trf8, TRF8_FRAMES } from './films/em1/Trf8';
import { Trf9, TRF9_FRAMES } from './films/em1/Trf9';
import { Dcm1, DCM1_FRAMES } from './films/em2/Dcm1';
import { Dcm2, DCM2_FRAMES } from './films/em2/Dcm2';
import { Dcm3, DCM3_FRAMES } from './films/em2/Dcm3';
import { Dcm4, DCM4_FRAMES } from './films/em2/Dcm4';
import { Dcm5, DCM5_FRAMES } from './films/em2/Dcm5';
import { Dcm6, DCM6_FRAMES } from './films/em2/Dcm6';
import { Dcm7, DCM7_FRAMES } from './films/em2/Dcm7';
import { Dcm8, DCM8_FRAMES } from './films/em2/Dcm8';
import { Dcm9, DCM9_FRAMES } from './films/em2/Dcm9';
import { DcmThumb } from './films/em2/DcmThumb';
import { Imo1, IMO1_FRAMES } from './films/em3/Imo1';
import { Imo2, IMO2_FRAMES } from './films/em3/Imo2';
import { Imo3, IMO3_FRAMES } from './films/em3/Imo3';
import { Imo4, IMO4_FRAMES } from './films/em3/Imo4';
import { Imo5, IMO5_FRAMES } from './films/em3/Imo5';
import { Imo6, IMO6_FRAMES } from './films/em3/Imo6';
import { Imo7, IMO7_FRAMES } from './films/em3/Imo7';
import { Imo8, IMO8_FRAMES } from './films/em3/Imo8';
import { Imo9, IMO9_FRAMES } from './films/em3/Imo9';
import { ImoThumb } from './films/em3/ImoThumb';
import { Sgn1, SGN1_FRAMES } from './films/em4/Sgn1';
import { Sgn2, SGN2_FRAMES } from './films/em4/Sgn2';
import { Sgn3, SGN3_FRAMES } from './films/em4/Sgn3';
import { Sgn4, SGN4_FRAMES } from './films/em4/Sgn4';
import { Sgn5, SGN5_FRAMES } from './films/em4/Sgn5';
import { Sgn6, SGN6_FRAMES } from './films/em4/Sgn6';
import { Sgn7, SGN7_FRAMES } from './films/em4/Sgn7';
import { Sgn8, SGN8_FRAMES } from './films/em4/Sgn8';
import { Sgn9, SGN9_FRAMES } from './films/em4/Sgn9';
import { SgnThumb } from './films/em4/SgnThumb';
import { Syn1, SYN1_FRAMES } from './films/em5/Syn1';
import { Syn2, SYN2_FRAMES } from './films/em5/Syn2';
import { Syn3, SYN3_FRAMES } from './films/em5/Syn3';
import { Syn4, SYN4_FRAMES } from './films/em5/Syn4';
import { Syn5, SYN5_FRAMES } from './films/em5/Syn5';
import { Syn6, SYN6_FRAMES } from './films/em5/Syn6';
import { Syn7, SYN7_FRAMES } from './films/em5/Syn7';
import { Syn8, SYN8_FRAMES } from './films/em5/Syn8';
import { Syn9, SYN9_FRAMES } from './films/em5/Syn9';
import { SynThumb } from './films/em5/SynThumb';
import { Sml1, SML1_FRAMES } from './films/em6/Sml1';
import { Sml2, SML2_FRAMES } from './films/em6/Sml2';
import { Sml3, SML3_FRAMES } from './films/em6/Sml3';
import { Sml4, SML4_FRAMES } from './films/em6/Sml4';
import { Sml5, SML5_FRAMES } from './films/em6/Sml5';
import { Sml6, SML6_FRAMES } from './films/em6/Sml6';
import { Sml7, SML7_FRAMES } from './films/em6/Sml7';
import { Sml8, SML8_FRAMES } from './films/em6/Sml8';
import { Sml9, SML9_FRAMES } from './films/em6/Sml9';
import { SmlThumb } from './films/em6/SmlThumb';
import { TrfThumb } from './films/em1/TrfThumb';
import { TriThumb } from './films/ac6/TriThumb';
import { PThumb } from './films/ac3/PThumb';
import { S1, S1_FRAMES } from './films/shorts/S1';
import { S2, S2_FRAMES } from './films/shorts/S2';
import { S3, S3_FRAMES } from './films/shorts/S3';
import { S4, S4_FRAMES } from './films/shorts/S4';
import { S5, S5_FRAMES } from './films/shorts/S5';
import { S6, S6_FRAMES } from './films/shorts/S6';
import { S7, S7_FRAMES } from './films/shorts/S7';
import { S8, S8_FRAMES } from './films/shorts/S8';
import { S9, S9_FRAMES } from './films/shorts/S9';
import { S10, S10_FRAMES } from './films/shorts/S10';
import { S11, S11_FRAMES } from './films/shorts/S11';
import { S12, S12_FRAMES } from './films/shorts/S12';
import { S13, S13_FRAMES } from './films/shorts/S13';
// SHORTS-IMPORTS
import { StyleAC } from './films/ac/StyleAC';
import { IndThumb } from './films/inductance/IndThumb';
import { MagThumb } from './films/magnetism/MagThumb';
import { FPS, H, W } from './theme';

// Film 2: The Invisible Push (charge and the electric field).
const charge = [
  { id: 'Charge1', component: Charge1, frames: CHARGE1_FRAMES },
  { id: 'Charge2', component: Charge2, frames: CHARGE2_FRAMES },
  { id: 'Charge3', component: Charge3, frames: CHARGE3_FRAMES },
  { id: 'Charge4', component: Charge4, frames: CHARGE4_FRAMES },
  { id: 'Charge5', component: Charge5, frames: CHARGE5_FRAMES },
  { id: 'Charge6', component: Charge6, frames: CHARGE6_FRAMES },
  { id: 'Charge7', component: Charge7, frames: CHARGE7_FRAMES },
  { id: 'Charge8', component: Charge8, frames: CHARGE8_FRAMES },
  { id: 'Charge9', component: Charge9, frames: CHARGE9_FRAMES },
];

// Film 3: The Space Between (capacitance).
const capacitance = [
  { id: 'Capac1', component: Capac1, frames: CAPAC1_FRAMES },
  { id: 'Capac2', component: Capac2, frames: CAPAC2_FRAMES },
  { id: 'Capac3', component: Capac3, frames: CAPAC3_FRAMES },
  { id: 'Capac4', component: Capac4, frames: CAPAC4_FRAMES },
  { id: 'Capac5', component: Capac5, frames: CAPAC5_FRAMES },
  { id: 'Capac6', component: Capac6, frames: CAPAC6_FRAMES },
  { id: 'Capac7', component: Capac7, frames: CAPAC7_FRAMES },
  { id: 'Capac8', component: Capac8, frames: CAPAC8_FRAMES },
  { id: 'Capac9', component: Capac9, frames: CAPAC9_FRAMES },
];

// Film 4: The Second Field (magnetism).
const inductance = [
  { id: 'Ind1', component: Ind1, frames: IND1_FRAMES },
  { id: 'Ind2', component: Ind2, frames: IND2_FRAMES },
  { id: 'Ind3', component: Ind3, frames: IND3_FRAMES },
  { id: 'Ind4', component: Ind4, frames: IND4_FRAMES },
  { id: 'Ind5', component: Ind5, frames: IND5_FRAMES },
  { id: 'Ind6', component: Ind6, frames: IND6_FRAMES },
  { id: 'Ind7', component: Ind7, frames: IND7_FRAMES },
  { id: 'Ind8', component: Ind8, frames: IND8_FRAMES },
  { id: 'Ind9', component: Ind9, frames: IND9_FRAMES },
];
const fields = [
  { id: 'F1', component: F1, frames: F1_FRAMES },
  { id: 'F2', component: F2, frames: F2_FRAMES },
  { id: 'F3', component: F3, frames: F3_FRAMES },
  { id: 'F4', component: F4, frames: F4_FRAMES },
  { id: 'F5', component: F5, frames: F5_FRAMES },
  { id: 'F6', component: F6, frames: F6_FRAMES },
  { id: 'F7', component: F7, frames: F7_FRAMES },
  { id: 'F8', component: F8, frames: F8_FRAMES },
  { id: 'F9', component: F9, frames: F9_FRAMES },
];
const induction = [
  { id: 'I1', component: I1, frames: I1_FRAMES },
  { id: 'I2', component: I2, frames: I2_FRAMES },
  { id: 'I3', component: I3, frames: I3_FRAMES },
  { id: 'I4', component: I4, frames: I4_FRAMES },
  { id: 'I5', component: I5, frames: I5_FRAMES },
  { id: 'I6', component: I6, frames: I6_FRAMES },
  { id: 'I7', component: I7, frames: I7_FRAMES },
  { id: 'I8', component: I8, frames: I8_FRAMES },
  { id: 'I9', component: I9, frames: I9_FRAMES },
  { id: 'I10', component: I10, frames: I10_FRAMES },
];
const ac4 = [
  { id: 'Res1', component: Res1, frames: RES1_FRAMES },
  { id: 'Res2', component: Res2, frames: RES2_FRAMES },
  { id: 'Res3', component: Res3, frames: RES3_FRAMES },
  { id: 'Res4', component: Res4, frames: RES4_FRAMES },
  { id: 'Res5', component: Res5, frames: RES5_FRAMES },
  { id: 'Res6', component: Res6, frames: RES6_FRAMES },
  { id: 'Res7', component: Res7, frames: RES7_FRAMES },
  { id: 'Res8', component: Res8, frames: RES8_FRAMES },
  { id: 'Res9', component: Res9, frames: RES9_FRAMES },
];
const ac5 = [
  { id: 'Pow1', component: Pow1, frames: POW1_FRAMES },
  { id: 'Pow2', component: Pow2, frames: POW2_FRAMES },
  { id: 'Pow3', component: Pow3, frames: POW3_FRAMES },
  { id: 'Pow4', component: Pow4, frames: POW4_FRAMES },
  { id: 'Pow5', component: Pow5, frames: POW5_FRAMES },
  { id: 'Pow6', component: Pow6, frames: POW6_FRAMES },
  { id: 'Pow7', component: Pow7, frames: POW7_FRAMES },
  { id: 'Pow8', component: Pow8, frames: POW8_FRAMES },
  { id: 'Pow9', component: Pow9, frames: POW9_FRAMES },
];
const ac6 = [
  { id: 'Tri1', component: Tri1, frames: TRI1_FRAMES },
  { id: 'Tri2', component: Tri2, frames: TRI2_FRAMES },
  { id: 'Tri3', component: Tri3, frames: TRI3_FRAMES },
  { id: 'Tri4', component: Tri4, frames: TRI4_FRAMES },
  { id: 'Tri5', component: Tri5, frames: TRI5_FRAMES },
  { id: 'Tri6', component: Tri6, frames: TRI6_FRAMES },
  { id: 'Tri7', component: Tri7, frames: TRI7_FRAMES },
  { id: 'Tri8', component: Tri8, frames: TRI8_FRAMES },
  { id: 'Tri9', component: Tri9, frames: TRI9_FRAMES },
  { id: 'Trf1', component: Trf1, frames: TRF1_FRAMES },
  { id: 'Trf2', component: Trf2, frames: TRF2_FRAMES },
  { id: 'Trf3', component: Trf3, frames: TRF3_FRAMES },
  { id: 'Trf4', component: Trf4, frames: TRF4_FRAMES },
  { id: 'Trf5', component: Trf5, frames: TRF5_FRAMES },
  { id: 'Trf6', component: Trf6, frames: TRF6_FRAMES },
  { id: 'Trf7', component: Trf7, frames: TRF7_FRAMES },
  { id: 'Trf8', component: Trf8, frames: TRF8_FRAMES },
  { id: 'Trf9', component: Trf9, frames: TRF9_FRAMES },
  { id: 'Dcm1', component: Dcm1, frames: DCM1_FRAMES },
  { id: 'Dcm2', component: Dcm2, frames: DCM2_FRAMES },
  { id: 'Dcm3', component: Dcm3, frames: DCM3_FRAMES },
  { id: 'Dcm4', component: Dcm4, frames: DCM4_FRAMES },
  { id: 'Dcm5', component: Dcm5, frames: DCM5_FRAMES },
  { id: 'Dcm6', component: Dcm6, frames: DCM6_FRAMES },
  { id: 'Dcm7', component: Dcm7, frames: DCM7_FRAMES },
  { id: 'Dcm8', component: Dcm8, frames: DCM8_FRAMES },
  { id: 'Dcm9', component: Dcm9, frames: DCM9_FRAMES },
  { id: 'Imo1', component: Imo1, frames: IMO1_FRAMES },
  { id: 'Imo2', component: Imo2, frames: IMO2_FRAMES },
  { id: 'Imo3', component: Imo3, frames: IMO3_FRAMES },
  { id: 'Imo4', component: Imo4, frames: IMO4_FRAMES },
  { id: 'Imo5', component: Imo5, frames: IMO5_FRAMES },
  { id: 'Imo6', component: Imo6, frames: IMO6_FRAMES },
  { id: 'Imo7', component: Imo7, frames: IMO7_FRAMES },
  { id: 'Imo8', component: Imo8, frames: IMO8_FRAMES },
  { id: 'Imo9', component: Imo9, frames: IMO9_FRAMES },
  { id: 'Sgn1', component: Sgn1, frames: SGN1_FRAMES },
  { id: 'Sgn2', component: Sgn2, frames: SGN2_FRAMES },
  { id: 'Sgn3', component: Sgn3, frames: SGN3_FRAMES },
  { id: 'Sgn4', component: Sgn4, frames: SGN4_FRAMES },
  { id: 'Sgn5', component: Sgn5, frames: SGN5_FRAMES },
  { id: 'Sgn6', component: Sgn6, frames: SGN6_FRAMES },
  { id: 'Sgn7', component: Sgn7, frames: SGN7_FRAMES },
  { id: 'Sgn8', component: Sgn8, frames: SGN8_FRAMES },
  { id: 'Sgn9', component: Sgn9, frames: SGN9_FRAMES },
  { id: 'Syn1', component: Syn1, frames: SYN1_FRAMES },
  { id: 'Syn2', component: Syn2, frames: SYN2_FRAMES },
  { id: 'Syn3', component: Syn3, frames: SYN3_FRAMES },
  { id: 'Syn4', component: Syn4, frames: SYN4_FRAMES },
  { id: 'Syn5', component: Syn5, frames: SYN5_FRAMES },
  { id: 'Syn6', component: Syn6, frames: SYN6_FRAMES },
  { id: 'Syn7', component: Syn7, frames: SYN7_FRAMES },
  { id: 'Syn8', component: Syn8, frames: SYN8_FRAMES },
  { id: 'Syn9', component: Syn9, frames: SYN9_FRAMES },
  { id: 'Sml1', component: Sml1, frames: SML1_FRAMES },
  { id: 'Sml2', component: Sml2, frames: SML2_FRAMES },
  { id: 'Sml3', component: Sml3, frames: SML3_FRAMES },
  { id: 'Sml4', component: Sml4, frames: SML4_FRAMES },
  { id: 'Sml5', component: Sml5, frames: SML5_FRAMES },
  { id: 'Sml6', component: Sml6, frames: SML6_FRAMES },
  { id: 'Sml7', component: Sml7, frames: SML7_FRAMES },
  { id: 'Sml8', component: Sml8, frames: SML8_FRAMES },
  { id: 'Sml9', component: Sml9, frames: SML9_FRAMES },
];
const ac3 = [
  { id: 'P1', component: P1, frames: P1_FRAMES },
  { id: 'P2', component: P2, frames: P2_FRAMES },
  { id: 'P3', component: P3, frames: P3_FRAMES },
  { id: 'P4', component: P4, frames: P4_FRAMES },
  { id: 'P5', component: P5, frames: P5_FRAMES },
  { id: 'P6', component: P6, frames: P6_FRAMES },
  { id: 'P7', component: P7, frames: P7_FRAMES },
  { id: 'P8', component: P8, frames: P8_FRAMES },
  { id: 'P9', component: P9, frames: P9_FRAMES },
];
const ac2 = [
  { id: 'B1', component: B1, frames: B1_FRAMES },
  { id: 'B2', component: B2, frames: B2_FRAMES },
  { id: 'B3', component: B3, frames: B3_FRAMES },
  { id: 'B4', component: B4, frames: B4_FRAMES },
  { id: 'B5', component: B5, frames: B5_FRAMES },
  { id: 'B6', component: B6, frames: B6_FRAMES },
  { id: 'B7', component: B7, frames: B7_FRAMES },
  { id: 'B8', component: B8, frames: B8_FRAMES },
  { id: 'B9', component: B9, frames: B9_FRAMES },
];
const ac1 = [
  { id: 'A1', component: A1, frames: A1_FRAMES },
  { id: 'A2', component: A2, frames: A2_FRAMES },
  { id: 'A3', component: A3, frames: A3_FRAMES },
  { id: 'A4', component: A4, frames: A4_FRAMES },
  { id: 'A5', component: A5, frames: A5_FRAMES },
  { id: 'A6', component: A6, frames: A6_FRAMES },
  { id: 'A7', component: A7, frames: A7_FRAMES },
  { id: 'A8', component: A8, frames: A8_FRAMES },
  { id: 'A9', component: A9, frames: A9_FRAMES },
];
const magnetism = [
  { id: 'Mag1', component: Mag1, frames: MAG1_FRAMES },
  { id: 'Mag2', component: Mag2, frames: MAG2_FRAMES },
  { id: 'Mag3', component: Mag3, frames: MAG3_FRAMES },
  { id: 'Mag4', component: Mag4, frames: MAG4_FRAMES },
  { id: 'Mag5', component: Mag5, frames: MAG5_FRAMES },
  { id: 'Mag6', component: Mag6, frames: MAG6_FRAMES },
  { id: 'Mag7', component: Mag7, frames: MAG7_FRAMES },
  { id: 'Mag8', component: Mag8, frames: MAG8_FRAMES },
  { id: 'Mag9', component: Mag9, frames: MAG9_FRAMES },
  { id: 'Mag10', component: Mag10, frames: MAG10_FRAMES },
];

// Each chapter renders on its own; scripts/assemble.mjs joins them.
const chapters = [
  { id: 'Chapter1', component: Chapter1, frames: CH1_FRAMES },
  { id: 'Chapter2', component: Chapter2, frames: CH2_FRAMES },
  { id: 'Chapter3', component: Chapter3, frames: CH3_FRAMES },
  { id: 'Chapter4', component: Chapter4, frames: CH4_FRAMES },
  { id: 'Chapter5', component: Chapter5, frames: CH5_FRAMES },
  { id: 'Chapter6', component: Chapter6, frames: CH6_FRAMES },
  { id: 'Chapter7', component: Chapter7, frames: CH7_FRAMES },
  { id: 'Chapter8', component: Chapter8, frames: CH8_FRAMES },
];

export const Root = () => (
  <>
    {[...chapters, ...charge, ...capacitance, ...magnetism, ...inductance, ...fields, ...induction, ...ac1, ...ac2, ...ac3, ...ac4, ...ac5, ...ac6].map((c) => (
      <Composition key={c.id} id={c.id} component={c.component} durationInFrames={c.frames} fps={FPS} width={W} height={H} />
    ))}
    {/* style options for the rest of the series */}
    <Composition id="StyleA" component={StyleA} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="StyleB" component={StyleB} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="StyleC" component={StyleC} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="FThumb" component={FThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="AcStyleA" component={StyleAC} defaultProps={{ look: 'A' as const }} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="AcStyleB" component={StyleAC} defaultProps={{ look: 'B' as const }} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="AcStyleC" component={StyleAC} defaultProps={{ look: 'C' as const }} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="S1" component={S1} durationInFrames={S1_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="S2" component={S2} durationInFrames={S2_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="S3" component={S3} durationInFrames={S3_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="S4" component={S4} durationInFrames={S4_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="S5" component={S5} durationInFrames={S5_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="S6" component={S6} durationInFrames={S6_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="S7" component={S7} durationInFrames={S7_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="S8" component={S8} durationInFrames={S8_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="S9" component={S9} durationInFrames={S9_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="S10" component={S10} durationInFrames={S10_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="S11" component={S11} durationInFrames={S11_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="S12" component={S12} durationInFrames={S12_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="S13" component={S13} durationInFrames={S13_FRAMES} fps={FPS} width={1080} height={1920} />
    {/* SHORTS */}
    <Composition id="LookA" component={LookA} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="LookB" component={LookB} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="LookC" component={LookC} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="PThumb" component={PThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="TriThumb" component={TriThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="TrfThumb" component={TrfThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="DcmThumb" component={DcmThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="ImoThumb" component={ImoThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="SgnThumb" component={SgnThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="SynThumb" component={SynThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="SmlThumb" component={SmlThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="PowThumb" component={PowThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="ResThumb" component={ResThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="BThumb" component={BThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="AThumb" component={AThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="IThumb" component={IThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="IndThumb" component={IndThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="MagThumb" component={MagThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="CapacThumb" component={CapacThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="ChargeThumb" component={ChargeThumb} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumbnail" component={Thumbnail} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
);
