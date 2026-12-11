// Asset: overhead_tangled_wires | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
// Twin concrete utility poles bridged by multi-tier sagging tangled power & telecom cables,
// pole-mounted transformer, junction cabinet, and optional overhanging street lamp & neon sign.

export const meta = {
  id: 'overhead_tangled_wires',
  name: 'Overhead Tangled Wires',
  pack: 'cyberpunk_district',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.8,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['street_archway', 'night_luminaire', 'urban_infrastructure', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'wires', 'cables', 'utility_pole', 'alley', 'urban', 'street', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level center passage beneath the overhead wire span',
    roof_mount: 'Top apex of the left utility pole for antennas, beacons, or birds',
    vfx_emitter: 'Mid-span tangled cable junction for electric spark or short-circuit VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_alley',
      options: ['neon_alley', 'weathered_concrete', 'rust_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 4.2,
      min: 3.2,
      max: 5.4,
      step: 0.2
    },
    tangleDensity: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasLampAndSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Alley Span',
      values: { colorway: 'neon_alley', accentColor: '', spanWidth: 4.2, tangleDensity: 2, hasLampAndSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Narrow Utility Lines',
      values: { colorway: 'weathered_concrete', accentColor: '', spanWidth: 3.2, tangleDensity: 1, hasLampAndSign: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Dense Megacity Web',
      values: { colorway: 'neon_alley', accentColor: '#FF3B6B', spanWidth: 5.4, tangleDensity: 3, hasLampAndSign: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Neon Alley',
      values: { colorway: 'neon_alley', accentColor: '#00E5FF', spanWidth: 4.4, tangleDensity: 3, hasLampAndSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rust Industrial Span',
      values: { colorway: 'rust_industrial', accentColor: '#FF9E2C', spanWidth: 4.8, tangleDensity: 2, hasLampAndSign: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cyber_alley_vending_kiosk',
    'wall_mounted_ac_unit_cluster',
    'street_neon_signboard',
    'urban_junction_box_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_alley', 'weathered_concrete', 'rust_industrial'], 'neon_alley');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 3.2, 5.4, 4.2);
  const tangleDensity = clampInt(options.tangleDensity, 1, 3, 2);
  const hasLampAndSign = options.hasLampAndSign !== undefined ? Boolean(options.hasLampAndSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, spanWidth, tangleDensity, hasLampAndSign, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    neon_alley:         { concrete: '#77808C', steel: '#8B97A6', iron: '#353C47', cableDark: '#262B33', cableAlt: '#3F4B5C', ceramic: '#A8DCEB', signBg: '#1C2230', glow: '#00E5FF', lamp: '#FF9E2C' },
    weathered_concrete: { concrete: '#8A8C88', steel: '#7D878E', iron: '#3C4045', cableDark: '#2B2D30', cableAlt: '#4A4E54', ceramic: '#CFE2DF', signBg: '#262C33', glow: '#FF9E2C', lamp: '#FFE0A3' },
    rust_industrial:    { concrete: '#7D746B', steel: '#8E6248', iron: '#3F342E', cableDark: '#2A2624', cableAlt: '#5C4438', ceramic: '#86B8B0', signBg: '#2B1F1B', glow: '#FF9E2C', lamp: '#FF8A3D' }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_alley;
  const glowHex = resolveHex(accentColor, pal.glow);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const halfSpan = spanWidth * 0.5 * S;
  const poleH = 4.35 * S;
  const plinthH = 0.28 * S;
  const plinthW = 0.62 * S;
  const rPoleBot = 0.145 * S;
  const rPoleTop = 0.095 * S;
  const crossY1 = 3.92 * S;
  const crossY2 = 3.36 * S;
  const crossLen = 1.18 * S;
  const rTrans = 0.22 * S;
  const transH = 0.72 * S;
  const transY = 2.74 * S;
  const boxW = 0.42 * S;
  const boxH = 0.58 * S;
  const boxD = 0.24 * S;
  const boxY = 1.68 * S;
  const rWireMain = 0.024 * S;
  const rWireSub = 0.014 * S;

  const L = strictLayout({
    S, halfSpan, poleH, plinthH, plinthW, rPoleBot, rPoleTop,
    crossY1, crossY2, crossLen, rTrans, transH, transY,
    boxW, boxH, boxD, boxY, rWireMain, rWireSub, tangleDensity
  });

  const matConcrete = makeMat('mat_pole_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_galv_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCableDark = makeMat('mat_cable_dark', 'primary_surface', {
    color: pal.cableDark, roughness: 0.68, metalness: 0.04, microKind: 'rubber'
  });
  const matCableAlt = makeMat('mat_cable_alt', 'secondary_trim', {
    color: pal.cableAlt, roughness: 0.62, metalness: 0.06, microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_ceramic_insulator', 'glass_clear', {
    color: pal.ceramic, roughness: 0.14, metalness: 0.12
  });
  const matSignFrame = makeMat('mat_sign_housing', 'secondary_trim', {
    color: pal.signBg, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.65
  });
  const matGlow = makeMat('mat_neon_accent', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLamp = makeMat('mat_lamp_lens', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.18,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_alley;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_pole_concrete) matByName.mat_pole_concrete.color.set(p.concrete);
    if (matByName.mat_galv_steel) matByName.mat_galv_steel.color.set(p.steel);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_cable_dark) matByName.mat_cable_dark.color.set(p.cableDark);
    if (matByName.mat_cable_alt) matByName.mat_cable_alt.color.set(p.cableAlt);
    if (matByName.mat_ceramic_insulator) matByName.mat_ceramic_insulator.color.set(p.ceramic);
    if (matByName.mat_sign_housing) matByName.mat_sign_housing.color.set(p.signBg);
    if (matByName.mat_neon_accent) {
      matByName.mat_neon_accent.color.set(gHex);
      setDayEmissive(matByName.mat_neon_accent, gHex, 0.22);
      setNightEmissive(matByName.mat_neon_accent, gHex, 1.55);
    }
    if (matByName.mat_lamp_lens) {
      matByName.mat_lamp_lens.color.set(lHex);
      setDayEmissive(matByName.mat_lamp_lens, lHex, 0.18);
      setNightEmissive(matByName.mat_lamp_lens, lHex, 1.65);
    }
  });

  const makeCatenaryPts = (pA, pB, sagY, driftZ, segs = 12) => {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const arch = 4 * t * (1 - t);
      const x = pA[0] + (pB[0] - pA[0]) * t;
      const y = pA[1] + (pB[1] - pA[1]) * t - sagY * arch;
      const z = pA[2] + (pB[2] - pA[2]) * t + driftZ * Math.sin(t * Math.PI);
      pts.push([x, y, z]);
    }
    return pts;
  };

  const makeCoilLoopPts = (cx, cy, cz, rLoop, tiltY, segs = 16) => {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const lx = Math.cos(a) * rLoop;
      const ly = -rLoop + Math.sin(a) * rLoop;
      const lz = Math.sin(a * 2) * rLoop * 0.18;
      pts.push([
        cx + lx * Math.cos(tiltY) - lz * Math.sin(tiltY),
        cy + ly,
        cz + lx * Math.sin(tiltY) + lz * Math.cos(tiltY)
      ]);
    }
    return pts;
  };

  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 1.18, 0],
    [L.rPoleBot * 1.12, 0.18 * S],
    [L.rPoleBot, 0.36 * S],
    [L.rPoleBot * 0.84, L.poleH * 0.55],
    [L.rPoleTop, L.poleH - 0.08 * S],
    [L.rPoleTop * 1.12, L.poleH - 0.04 * S],
    [L.rPoleTop * 0.72, L.poleH + 0.04 * S],
    [0, L.poleH + 0.06 * S]
  ], 12);
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.05 * S, 2, 2.45, 0.90);
  const collarGeo = makeRoundedBox(L.plinthW * 0.68, 0.14 * S, L.plinthW * 0.68, 0.03 * S, 2, 2.5, 0.92);
  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, L.crossLen, 0.02 * S, 2, 2.5));
  const insGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.052 * S, 0.025 * S], [0.032 * S, 0.045 * S],
    [0.055 * S, 0.072 * S], [0.030 * S, 0.095 * S], [0.046 * S, 0.118 * S],
    [0.026 * S, 0.135 * S], [0, 0.142 * S]
  ], 10);
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPoleBot * 2.12, 0.048 * S, L.rPoleBot * 2.12, 0.015 * S, 1, 2.5));
  const rungGeo = makeRoundedBox(0.15 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6);

  const poleXs = [-L.halfSpan, L.halfSpan];
  const insZSlots = [-L.crossLen * 0.42, -L.crossLen * 0.18, L.crossLen * 0.18, L.crossLen * 0.42];

  for (const [pIdx, px] of poleXs.entries()) {
    const tag = pIdx === 0 ? 'l' : 'r';
    const leanZ = (pIdx === 0 ? 1 : -1) * (0.018 + rand() * 0.012);

    const plinth = markNamedPart(makeMesh(`pole_plinth_${tag}`, plinthGeo, matConcrete));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collar = makeMesh(`pole_collar_${tag}`, collarGeo, matIron);
    collar.position.set(px, L.plinthH + 0.055 * S, 0);
    animGroup.add(collar);

    const pole = markNamedPart(makeMesh(`utility_pole_${tag}`, poleGeo, matConcrete));
    pole.position.set(px, L.plinthH - 0.04 * S, 0);
    pole.rotation.z = leanZ;
    animGroup.add(pole);

    for (const [tierIdx, cy] of [L.crossY1, L.crossY2].entries()) {
      const arm = markNamedPart(makeMesh(`crossarm_${tag}_${tierIdx + 1}`, crossGeo, matSteel));
      arm.position.set(px, cy, 0);
      animGroup.add(arm);

      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `cross_brace_${tag}_${tierIdx + 1}_${sz > 0 ? 'f' : 'b'}`,
          [px, cy - 0.34 * S, sz * 0.07 * S],
          [px, cy - 0.02 * S, sz * L.crossLen * 0.34],
          0.018 * S, matSteel, { parent: animGroup, embed: 0.025 * S }
        );
      }

      for (const [izIdx, iz] of insZSlots.entries()) {
        const ins = makeMesh(`insulator_${tag}_${tierIdx + 1}_${izIdx + 1}`, insGeo, matCeramic);
        ins.position.set(px, cy + 0.04 * S, iz);
        animGroup.add(ins);
      }
    }

    for (const [bIdx, by] of [1.25 * S, 2.25 * S, 3.05 * S].entries()) {
      const band = makeMesh(`pole_band_${tag}_${bIdx + 1}`, bandGeo, matIron);
      band.position.set(px, by, 0);
      band.scale.set(0.88 - bIdx * 0.06, 1, 0.88 - bIdx * 0.06);
      animGroup.add(band);
    }

    for (let rIdx = 0; rIdx < 5; rIdx++) {
      const ry = 1.15 * S + rIdx * 0.44 * S;
      const sideSign = (rIdx % 2 === 0 ? 1 : -1) * (pIdx === 0 ? -1 : 1);
      const rung = makeMesh(`pole_rung_${tag}_${rIdx + 1}`, rungGeo, matIron);
      rung.position.set(px + sideSign * (L.rPoleBot * 0.96), ry, 0);
      animGroup.add(rung);
    }
  }
  poleGeo.dispose(); plinthGeo.dispose(); collarGeo.dispose(); crossGeo.dispose(); insGeo.dispose(); bandGeo.dispose(); rungGeo.dispose();

  // Left Pole Hero Accent: Step-down Transformer Drum + Cooling Fins + HV Bushings + Hazard Decal
  const transX = -L.halfSpan + L.rPoleBot + L.rTrans + 0.05 * S;
  const transDrumGeo = makeLatheProfile([
    [0, -L.transH * 0.5],
    [L.rTrans * 0.96, -L.transH * 0.5],
    [L.rTrans, -L.transH * 0.44],
    [L.rTrans, L.transH * 0.42],
    [L.rTrans * 1.08, L.transH * 0.45],
    [L.rTrans * 1.08, L.transH * 0.5],
    [L.rTrans * 0.92, L.transH * 0.52],
    [0, L.transH * 0.52]
  ], 14);
  const transMesh = markNamedPart(makeMesh('pole_transformer_drum', transDrumGeo, matSteel));
  transMesh.position.set(transX, L.transY, 0);
  animGroup.add(transMesh);
  transDrumGeo.dispose();

  for (const byOff of [-L.transH * 0.28, L.transH * 0.28]) {
    makeStrutBetween(
      `trans_bracket_${byOff > 0 ? 'top' : 'bot'}`,
      [-L.halfSpan, L.transY + byOff, 0],
      [transX - L.rTrans * 0.85, L.transY + byOff, 0],
      0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S }
    );
  }

  const finGeo = makeRoundedBox(0.06 * S, L.transH * 0.68, 0.022 * S, 0.006 * S, 1, 2.6);
  for (let fi = 0; fi < 6; fi++) {
    const fa = (fi / 6) * Math.PI * 2 + 0.42;
    const fin = makeMesh(`trans_fin_${fi + 1}`, finGeo, matIron);
    fin.position.set(transX + Math.cos(fa) * (L.rTrans + 0.015 * S), L.transY, Math.sin(fa) * (L.rTrans + 0.015 * S));
    fin.rotation.y = -fa;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const bushGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.038 * S, 0.04 * S], [0.024 * S, 0.08 * S],
    [0.036 * S, 0.12 * S], [0.020 * S, 0.16 * S], [0, 0.17 * S]
  ], 8);
  const bushAnchors = [];
  for (const [bi, bz] of [-0.09 * S, 0.09 * S].entries()) {
    const bPos = [transX + 0.04 * S, L.transY + L.transH * 0.50, bz];
    const bush = makeMesh(`trans_bushing_${bi + 1}`, bushGeo, matCeramic);
    bush.position.set(bPos[0], bPos[1], bPos[2]);
    animGroup.add(bush);
    bushAnchors.push([bPos[0], bPos[1] + 0.14 * S, bPos[2]]);
  }
  bushGeo.dispose();

  // Transformer Front Hazard Stencil Plaque
  const transPlate = makeMesh('trans_hazard_plate', makeRoundedBox(0.24 * S, 0.24 * S, 0.025 * S, 0.008 * S, 1, 2.5), matIron);
  transPlate.position.set(transX, L.transY + 0.02 * S, L.rTrans + 0.008 * S);
  animGroup.add(transPlate);

  const matHazardDecal = makeCanvasDecal('mat_hv_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B838';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1C1F24';
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#1C1F24';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.16);
    ctx2d.lineTo(w * 0.34, h * 0.52);
    ctx2d.lineTo(w * 0.50, h * 0.52);
    ctx2d.lineTo(w * 0.44, h * 0.84);
    ctx2d.lineTo(w * 0.68, h * 0.44);
    ctx2d.lineTo(w * 0.52, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HV-440V', w * 0.5, h * 0.94, w - 56);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('trans_hazard_decal', transPlate, matHazardDecal, [0.20 * S, 0.20 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Right Pole Hero Accent: Recessed Utility Junction Cabinet + Conduits + Status LED
  const boxX = L.halfSpan - L.rPoleBot - L.boxW * 0.44;
  const junctionBox = markNamedPart(makeMesh(
    'pole_junction_cabinet',
    makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.045 * S, 0.045 * S, 0.014 * S),
    matSteel
  ));
  junctionBox.position.set(boxX, L.boxY, L.rPoleBot * 0.35);
  animGroup.add(junctionBox);

  const matCyberPlate = makeCanvasDecal('mat_junction_cyber_plate', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
      bgColor: pal.signBg, primaryColor: pal.steel, accentColor: glowHex
    });
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('junction_id_decal', junctionBox, matCyberPlate, [L.boxW * 0.72, L.boxH * 0.68], {
    face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
  });

  const statusLed = makeMesh('junction_status_led', makeRoundedBox(0.08 * S, 0.036 * S, 0.025 * S, 0.008 * S, 1, 2.6), matGlow, false);
  statusLed.position.set(boxX + L.boxW * 0.22, L.boxY + L.boxH * 0.38, L.rPoleBot * 0.35 + L.boxD * 0.5 + 0.006 * S);
  animGroup.add(statusLed);

  for (const [ci, czOff] of [-0.06 * S, 0.06 * S].entries()) {
    const condPts = [
      [boxX + L.boxW * 0.18, L.boxY + L.boxH * 0.46, L.rPoleBot * 0.35 + czOff],
      [L.halfSpan - L.rPoleBot * 0.92, L.boxY + L.boxH * 0.72, czOff],
      [L.halfSpan - L.rPoleBot * 0.86, L.crossY2 - 0.04 * S, czOff * 1.8]
    ];
    const cond = makeMesh(`pole_conduit_up_${ci + 1}`, makeTaperedTube(condPts, 0.020 * S, 10, 6), matIron);
    animGroup.add(cond);
  }
  const downCondPts = [
    [boxX + L.boxW * 0.12, L.boxY - L.boxH * 0.46, L.rPoleBot * 0.35],
    [L.halfSpan - L.rPoleBot * 0.96, L.boxY - L.boxH * 0.65, 0.05 * S],
    [L.halfSpan - L.rPoleBot * 0.98, L.plinthH * 0.75, 0.05 * S]
  ];
  animGroup.add(makeMesh('pole_conduit_ground', makeTaperedTube(downCondPts, 0.024 * S, 10, 6), matIron));

  // Primary Overhead Power Lines + Multi-Tier Tangled Telecom Web
  const wireConfigs = [
    // Tier 1: High-voltage top crossarm lines
    { pA: [-L.halfSpan, L.crossY1 + 0.13 * S, insZSlots[0]], pB: [L.halfSpan, L.crossY1 + 0.13 * S, insZSlots[0]], sag: 0.36 * S, drift: -0.05 * S, r: L.rWireMain, mat: matCableDark },
    { pA: [-L.halfSpan, L.crossY1 + 0.13 * S, insZSlots[1]], pB: [L.halfSpan, L.crossY1 + 0.13 * S, insZSlots[1]], sag: 0.42 * S, drift: 0.06 * S, r: L.rWireMain, mat: matCableDark },
    { pA: [-L.halfSpan, L.crossY1 + 0.13 * S, insZSlots[2]], pB: [L.halfSpan, L.crossY1 + 0.13 * S, insZSlots[2]], sag: 0.38 * S, drift: -0.04 * S, r: L.rWireMain, mat: matCableAlt },
    { pA: [-L.halfSpan, L.crossY1 + 0.13 * S, insZSlots[3]], pB: [L.halfSpan, L.crossY1 + 0.13 * S, insZSlots[3]], sag: 0.46 * S, drift: 0.08 * S, r: L.rWireMain, mat: matCableDark },
    // Tier 2: Lower telecom trunk lines (heavier sag)
    { pA: [-L.halfSpan, L.crossY2 + 0.13 * S, insZSlots[0]], pB: [L.halfSpan, L.crossY2 + 0.13 * S, insZSlots[1]], sag: 0.62 * S, drift: 0.12 * S, r: L.rWireMain * 1.15, mat: matCableDark },
    { pA: [-L.halfSpan, L.crossY2 + 0.13 * S, insZSlots[3]], pB: [L.halfSpan, L.crossY2 + 0.13 * S, insZSlots[2]], sag: 0.58 * S, drift: -0.10 * S, r: L.rWireMain * 1.1, mat: matCableAlt }
  ];

  if (L.tangleDensity >= 2) {
    wireConfigs.push(
      { pA: [-L.halfSpan, L.crossY2 + 0.13 * S, insZSlots[1]], pB: [L.halfSpan, L.crossY2 + 0.13 * S, insZSlots[3]], sag: 0.78 * S, drift: 0.16 * S, r: L.rWireSub, mat: matCableDark },
      { pA: [-L.halfSpan, L.crossY2 + 0.13 * S, insZSlots[2]], pB: [L.halfSpan, L.crossY2 + 0.13 * S, insZSlots[0]], sag: 0.72 * S, drift: -0.14 * S, r: L.rWireSub, mat: matCableAlt },
      { pA: [-L.halfSpan, L.crossY1 + 0.04 * S, insZSlots[2]], pB: [L.halfSpan, L.crossY2 + 0.08 * S, insZSlots[1]], sag: 0.66 * S, drift: 0.09 * S, r: L.rWireSub, mat: matCableDark },
      { pA: [-L.halfSpan, L.crossY2 - 0.04 * S, 0.02 * S],     pB: [L.halfSpan, L.crossY2 - 0.06 * S, -0.04 * S],    sag: 0.88 * S, drift: 0.11 * S, r: L.rWireMain * 1.25, mat: matCableDark }
    );
  }
  if (L.tangleDensity >= 3) {
    wireConfigs.push(
      { pA: [-L.halfSpan, L.crossY1 + 0.12 * S, insZSlots[0]], pB: [L.halfSpan, L.crossY2 + 0.12 * S, insZSlots[3]], sag: 0.84 * S, drift: -0.18 * S, r: L.rWireSub, mat: matCableAlt },
      { pA: [-L.halfSpan, L.crossY2 + 0.10 * S, insZSlots[3]], pB: [L.halfSpan, L.crossY1 + 0.08 * S, insZSlots[1]], sag: 0.76 * S, drift: 0.19 * S, r: L.rWireSub, mat: matCableDark },
      { pA: [-L.halfSpan, L.crossY2 - 0.14 * S, -0.06 * S],    pB: [L.halfSpan, L.crossY2 - 0.10 * S, 0.08 * S],     sag: 0.98 * S, drift: -0.15 * S, r: L.rWireSub * 0.92, mat: matCableDark },
      { pA: [-L.halfSpan, L.crossY2 - 0.08 * S, 0.14 * S],     pB: [L.halfSpan, L.crossY2 - 0.18 * S, -0.12 * S],    sag: 0.92 * S, drift: 0.14 * S, r: L.rWireSub * 0.95, mat: matCableAlt }
    );
  }

  for (const [wi, cfg] of wireConfigs.entries()) {
    const pts = makeCatenaryPts(cfg.pA, cfg.pB, cfg.sag, cfg.drift, 14);
    const wire = makeMesh(`overhead_wire_${wi + 1}`, makeTaperedTube(pts, cfg.r, 16, 6), cfg.mat);
    if (wi === 0) markNamedPart(wire);
    animGroup.add(wire);
  }

  // Transformer HV Jumper Leads from Upper Crossarm to Bushings
  for (const [ji, bAnchor] of bushAnchors.entries()) {
    const jumperPts = [
      [-L.halfSpan, L.crossY2 + 0.12 * S, insZSlots[ji + 1]],
      [transX - 0.06 * S, L.crossY2 - 0.06 * S, bAnchor[2] * 1.4],
      bAnchor
    ];
    animGroup.add(makeMesh(`trans_jumper_${ji + 1}`, makeTaperedTube(jumperPts, L.rWireSub, 10, 6), matCableDark));
  }

  // Mid-Span Splice Boxes & Slack Service Coils
  const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.14 * S, 0.025 * S, 2, 2.5));
  const splicePositions = L.tangleDensity >= 2
    ? [[-L.halfSpan * 0.34, L.crossY2 - 0.54 * S, 0.06 * S], [L.halfSpan * 0.28, L.crossY2 - 0.56 * S, -0.05 * S]]
    : [[0, L.crossY2 - 0.58 * S, 0.02 * S]];

  for (const [si, sp] of splicePositions.entries()) {
    const splice = markNamedPart(makeMesh(`cable_splice_box_${si + 1}`, spliceGeo, matIron));
    splice.position.set(sp[0], sp[1], sp[2]);
    splice.rotation.z = (si === 0 ? -0.14 : 0.12);
    animGroup.add(splice);
  }
  spliceGeo.dispose();

  if (L.tangleDensity >= 2) {
    const coilSpecs = [
      { x: -L.halfSpan + 0.26 * S, y: L.crossY2 - 0.08 * S, z: 0.14 * S, r: 0.18 * S, ty: 0.35 },
      { x: L.halfSpan - 0.28 * S,  y: L.crossY2 - 0.10 * S, z: -0.12 * S, r: 0.17 * S, ty: -0.40 }
    ];
    if (L.tangleDensity >= 3) {
      coilSpecs.push({ x: -L.halfSpan * 0.12, y: L.crossY2 - 0.72 * S, z: 0.08 * S, r: 0.15 * S, ty: 0.15 });
    }
    for (const [ci, cs] of coilSpecs.entries()) {
      const cPts = makeCoilLoopPts(cs.x, cs.y, cs.z, cs.r, cs.ty, 16);
      animGroup.add(makeMesh(`slack_wire_coil_${ci + 1}`, makeTaperedTube(cPts, L.rWireSub * 1.15, 18, 6), ci % 2 === 0 ? matCableDark : matCableAlt));
    }
  }

  // Optional Overhanging Street Lamp & Mid-Span Hanging Neon Sign
  if (hasLampAndSign) {
    const lampArmPts = [
      [L.halfSpan - L.rPoleTop * 0.4, L.crossY1 - 0.26 * S, 0],
      [L.halfSpan - 0.42 * S, L.crossY1 - 0.04 * S, 0.16 * S],
      [L.halfSpan - 0.88 * S, L.crossY1 + 0.06 * S, 0.28 * S]
    ];
    animGroup.add(makeMesh('street_lamp_arm', makeTaperedTube(lampArmPts, [0.026 * S, 0.022 * S, 0.018 * S], 12, 8), matSteel));

    const hoodX = L.halfSpan - 0.94 * S;
    const hoodY = L.crossY1 + 0.03 * S;
    const hoodZ = 0.29 * S;
    const lampHood = markNamedPart(makeMesh('street_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.11 * S, 0.24 * S, 0.03 * S, 2, 2.4, 0.85)), matIron));
    lampHood.position.set(hoodX, hoodY, hoodZ);
    lampHood.rotation.z = 0.12;
    animGroup.add(lampHood);

    const lampLens = makeMesh('street_lamp_lens', makeRoundedBox(0.32 * S, 0.045 * S, 0.16 * S, 0.015 * S, 1, 2.6), matLamp, false);
    lampLens.position.set(hoodX, hoodY - 0.048 * S, hoodZ);
    lampLens.rotation.z = 0.12;
    animGroup.add(lampLens);

    // Mid-span hanging neon street sign bridged to upper messenger wire with twin hanger rods
    const signX = -0.22 * S;
    const wireAnchorY = L.crossY1 + 0.13 * S - 0.42 * S;
    const signW = 0.96 * S;
    const signH = 0.42 * S;
    const signD = 0.09 * S;
    const signY = wireAnchorY - 0.44 * S;
    const signZ = 0.08 * S;

    const signBoard = markNamedPart(makeMesh('hanging_neon_sign', bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.02 * S, 2, 2.5)), matSignFrame));
    signBoard.position.set(signX, signY, signZ);
    animGroup.add(signBoard);

    for (const sx of [-signW * 0.34, signW * 0.34]) {
      makeStrutBetween(
        `sign_hanger_${sx > 0 ? 'r' : 'l'}`,
        [signX + sx, wireAnchorY + 0.04 * S, signZ],
        [signX + sx, signY + signH * 0.48, signZ],
        0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S }
      );
    }

    const neonTrimTop = makeMesh('sign_neon_trim_top', makeRoundedBox(signW * 0.94, 0.028 * S, signD + 0.012 * S, 0.008 * S, 1, 2.6), matGlow, false);
    neonTrimTop.position.set(signX, signY + signH * 0.46, signZ);
    animGroup.add(neonTrimTop);

    const matSignDecal = makeCanvasDecal('mat_neon_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 84px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SECTOR 09', w * 0.5, h * 0.44, w - 72);
      ctx2d.fillStyle = '#E8EEF5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('HIGH VOLTAGE // NET', w * 0.5, h * 0.78, w - 72);
    }, {
      width: 512, height: 256, roughness: 0.22, metalness: 0.10,
      emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
      nightUseAccent: true
    });
    mountSurfaceDecal('sign_face_front', signBoard, matSignDecal, [signW * 0.88, signH * 0.80], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('sign_face_back', signBoard, matSignDecal, [signW * 0.88, signH * 0.80], {
      face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });
  }

  addSocket('front_entry', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [-L.halfSpan, L.plinthH + L.poleH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', animGroup, [0, L.crossY2 - 0.58 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addCollider({
    name: 'col_pole_left',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan, L.poleH * 0.5, 0],
    halfExtents: [L.plinthW * 0.52, L.poleH * 0.52, L.plinthW * 0.52],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pole_right',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, L.poleH * 0.5, 0],
    halfExtents: [L.plinthW * 0.52, L.poleH * 0.52, L.plinthW * 0.52],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_overhead_wire_span',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.crossY2 + 0.12 * S, 0],
    halfExtents: [L.halfSpan, 0.85 * S, L.crossLen * 0.52],
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}