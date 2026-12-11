// Asset: laboratory_flask_stand | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Retort flask stand with clamped borosilicate boiling flask, ceramic heater & condenser arm.
export const meta = {
  id: 'laboratory_flask_stand',
  name: 'Laboratory Flask Stand',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'science_apparatus', 'customizable_colorway'],
  sceneTags: ['science', 'laboratory', 'chemistry', 'flask', 'stand', 'education', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above retort rod crown for floating educational callouts or formula labels',
    slot_1: 'Right drip-tray deck pad for placing an auxiliary sample vial or reagent bottle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_lab',
      options: ['clinical_lab', 'vintage_brass', 'bio_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasCondenserArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHeaterUnit: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Distillation Rig',
      values: { colorway: 'clinical_lab', accentColor: '', standHeight: 1.05, hasCondenserArm: true, hasHeaterUnit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Titration Stand',
      values: { colorway: 'bio_emerald', accentColor: '', standHeight: 0.85, hasCondenserArm: false, hasHeaterUnit: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Alembic Rig',
      values: { colorway: 'vintage_brass', accentColor: '', standHeight: 1.30, hasCondenserArm: true, hasHeaterUnit: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Reaction Glow',
      values: { colorway: 'clinical_lab', accentColor: '#00E5FF', standHeight: 1.10, hasCondenserArm: true, hasHeaterUnit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Warm Heated Boiling Flask',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', standHeight: 0.95, hasCondenserArm: false, hasHeaterUnit: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'compound_lab_microscope',
    'test_tube_rack_set',
    'digital_analytical_balance',
    'glass_beaker_trio'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_lab', 'vintage_brass', 'bio_emerald'], 'clinical_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.85, 1.30, 1.05);
  const hasCondenserArm = options.hasCondenserArm !== undefined ? Boolean(options.hasCondenserArm) : true;
  const hasHeaterUnit = options.hasHeaterUnit !== undefined ? Boolean(options.hasHeaterUnit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasCondenserArm, hasHeaterUnit, nightMode, scale: scaleVal
  });

  const PALETTES = {
    clinical_lab:  { base: '#2B333E', enamel: '#ECF2F7', steel: '#C2CDD8', brass: '#D4A24C', cork: '#6E4F3A', liquid: '#00E5FF', heater: '#FF6B35' },
    vintage_brass: { base: '#382B22', enamel: '#F2E7D3', steel: '#C9A255', brass: '#E2B659', cork: '#7A5236', liquid: '#FF9E2C', heater: '#FF5722' },
    bio_emerald:   { base: '#242D2B', enamel: '#DCEBE5', steel: '#9FB0BA', brass: '#D89A48', cork: '#5C4433', liquid: '#3FB950', heater: '#FF8A3D' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_lab;
  const liquidHex = resolveHex(accentColor, pal.liquid);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.024 * S;
  const baseW = 0.72 * S;
  const baseH = 0.088 * S;
  const baseD = 0.50 * S;
  const baseTopY = footH + baseH;
  const rodH = standHeight * S;
  const rodX = -0.25 * S;
  const rodZ = -0.12 * S;
  const rRod = 0.020 * S;
  const rodTopY = baseTopY + rodH;

  const flaskX = -0.04 * S;
  const flaskZ = 0.02 * S;
  const rFlaskBelly = 0.142 * S;
  const rFlaskNeck = 0.042 * S;
  const rRing = 0.105 * S;
  const rHeater = 0.132 * S;
  const heaterH = 0.125 * S;
  const ringY = baseTopY + (hasHeaterUnit ? 0.255 : 0.195) * S;
  const flaskBotY = ringY + 0.010 * S;
  const flaskBellyY = flaskBotY + 0.145 * S;
  const flaskNeckBaseY = flaskBotY + 0.275 * S;
  const flaskTopY = flaskBotY + 0.455 * S;
  const neckClampY = flaskNeckBaseY + 0.095 * S;

  const beakerX = 0.22 * S;
  const beakerZ = 0.04 * S;
  const rBeaker = 0.070 * S;
  const beakerH = 0.175 * S;
  const beakerBotY = baseTopY + 0.014 * S;
  const beakerTopY = beakerBotY + beakerH;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY, rodH, rodX, rodZ, rRod, rodTopY,
    flaskX, flaskZ, rFlaskBelly, rFlaskNeck, rRing, rHeater, heaterH,
    ringY, flaskBotY, flaskBellyY, flaskNeckBaseY, flaskTopY, neckClampY,
    beakerX, beakerZ, rBeaker, beakerH, beakerBotY, beakerTopY
  });

  const matBase = makeMat('mat_lab_base', 'secondary_trim', {
    color: pal.base, roughness: 0.84, metalness: 0.06, microKind: 'rubber'
  });
  const matEnamel = makeMat('mat_lab_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.40, metalness: 0.05, hdrClearcoat: 0.55
  });
  const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_lab_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_lab_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.78, metalness: 0.02, microKind: 'cork'
  });
  const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLiquid = makeMat('mat_lab_liquid', 'emissive_core', {
    color: liquidHex, roughness: 0.14, metalness: 0.08,
    emissive: liquidHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: liquidHex, dayEmissiveIntensity: 0.32,
    nightEmissive: liquidHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHeaterGlow = makeMat('mat_lab_heater_glow', 'emissive_core', {
    color: pal.heater, roughness: 0.18, metalness: 0.06,
    emissive: pal.heater, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: pal.heater, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.heater, nightEmissiveIntensity: 1.35
  });

  const matTelemetryDecal = makeCanvasDecal('mat_lab_telemetry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = liquidHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#8FA4B8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('TEMP', 28, 48, 120);
    ctx2d.fillText('pH', 215, 48, 80);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('84.5C', 28, 108, 165);
    ctx2d.fillStyle = liquidHex;
    ctx2d.fillText('7.2', 215, 108, 105);
    ctx2d.strokeStyle = liquidHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(335, 108);
    ctx2d.lineTo(368, 72);
    ctx2d.lineTo(400, 92);
    ctx2d.lineTo(436, 46);
    ctx2d.lineTo(476, 62);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.heater;
    ctx2d.fillRect(28, 128, 140, 12);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: liquidHex, dayEmissiveIntensity: 0.25,
    nightEmissive: liquidHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  const matGradDecal = makeCanvasDecal('mat_lab_grad_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 5; i++) {
      const yy = 46 + i * 40;
      const len = i % 2 === 0 ? 78 : 44;
      ctx2d.beginPath();
      ctx2d.moveTo(48, yy);
      ctx2d.lineTo(48 + len, yy);
      ctx2d.stroke();
    }
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('500mL', 136, 56, 104);
    ctx2d.fillText('250mL', 136, 136, 104);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BORO 3.3', 56, 232, 160);
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_lab;
    const liq = rHex(applied.accentColor, p.liquid);
    if (matByName.mat_lab_base) matByName.mat_lab_base.color.set(p.base);
    if (matByName.mat_lab_enamel) matByName.mat_lab_enamel.color.set(p.enamel);
    if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
    if (matByName.mat_lab_brass) matByName.mat_lab_brass.color.set(p.brass);
    if (matByName.mat_lab_cork) matByName.mat_lab_cork.color.set(p.cork);
    if (matByName.mat_lab_liquid) {
      matByName.mat_lab_liquid.color.set(liq);
      setDayEmissive(matByName.mat_lab_liquid, liq, 0.32);
      setNightEmissive(matByName.mat_lab_liquid, liq, 1.45);
    }
    if (matByName.mat_lab_heater_glow) {
      matByName.mat_lab_heater_glow.color.set(p.heater);
      setDayEmissive(matByName.mat_lab_heater_glow, p.heater, 0.28);
      setNightEmissive(matByName.mat_lab_heater_glow, p.heater, 1.35);
    }
    if (matByName.mat_lab_telemetry_decal) {
      setDayEmissive(matByName.mat_lab_telemetry_decal, liq, 0.25);
      setNightEmissive(matByName.mat_lab_telemetry_decal, liq, 1.25);
    }
  });

  // 1. Base Plinth, Leveling Feet, Drip Tray & Rear Power Module
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 3, roleProfile.smoothness);
  const baseMesh = markNamedPart(makeMesh('stand_base_plinth', baseGeo, matBase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const dripTrayGeo = makeRecessedPanel(L.baseW * 0.86, 0.024 * S, L.baseD * 0.80, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
  const dripTray = markNamedPart(makeMesh('stand_drip_tray', dripTrayGeo, matEnamel));
  dripTray.position.set(0, L.baseTopY + 0.006 * S, 0.015 * S);
  animGroup.add(dripTray);
  dripTrayGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.008 * S], [0.036 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Rear junction housing & rating plate (Back-3/4 visual polish)
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.048 * S, 0.010 * S, 2, roleProfile.smoothness));
  const rearBox = makeMesh('stand_rear_junction', rearBoxGeo, matSteel);
  mountOnBounds(rearBox, baseMesh, '-z', 0.012 * S, [0.12 * S, 0, 0], animGroup);
  rearBoxGeo.dispose();

  const cordGrommetGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.014 * S, 0.038 * S], [0, 0.038 * S]], 12);
  const cordGrommet = makeMesh('stand_rear_grommet', cordGrommetGeo, matCork);
  cordGrommet.rotation.x = -Math.PI * 0.5;
  cordGrommet.position.set(0.12 * S, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.030 * S);
  animGroup.add(cordGrommet);
  cordGrommetGeo.dispose();

  // Front telemetry console & control knobs
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.068 * S, 0.044 * S, 0.010 * S, 2, roleProfile.smoothness));
  const consoleHousing = markNamedPart(makeMesh('stand_telemetry_console', consoleGeo, matEnamel));
  mountOnBounds(consoleHousing, baseMesh, '+z', 0.012 * S, [0, 0, 0], animGroup);
  consoleGeo.dispose();

  mountSurfaceDecal('stand_telemetry_screen', consoleHousing, matTelemetryDecal, [0.24 * S, 0.050 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const dialGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.017 * S, 0.024 * S], [0, 0.024 * S]], 14);
  for (const [idx, sx] of [[-1, -1], [1, 1]].entries()) {
    const dial = makeMesh(`stand_control_dial_${idx + 1}`, dialGeo, matBrass);
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(sx[0] * 0.215 * S, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.002 * S);
    animGroup.add(dial);
  }
  dialGeo.dispose();

  // 2. Retort Vertical Rod, Socket Flange & Crown Finial
  const collarGeo = makeLatheProfile([
    [0, 0], [0.054 * S, 0], [0.054 * S, 0.018 * S], [0.038 * S, 0.026 * S],
    [0.034 * S, 0.068 * S], [0, 0.068 * S]
  ], 18);
  const rodCollar = markNamedPart(makeMesh('retort_rod_collar', collarGeo, matSteel));
  rodCollar.position.set(L.rodX, L.baseTopY - 0.006 * S, L.rodZ);
  animGroup.add(rodCollar);
  collarGeo.dispose();

  const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`retort_collar_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(L.rodX + Math.cos(ang) * 0.042 * S, L.baseTopY + 0.014 * S, L.rodZ + Math.sin(ang) * 0.042 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const rodGeo = makeLatheProfile([[0, 0], [L.rRod, 0], [L.rRod, L.rodH + 0.015 * S], [0, L.rodH + 0.015 * S]], 16);
  const rodMesh = markNamedPart(makeMesh('retort_vertical_rod', rodGeo, matSteel));
  rodMesh.position.set(L.rodX, L.baseTopY - 0.015 * S, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [L.rRod * 1.32, 0], [L.rRod * 1.38, 0.016 * S],
    [L.rRod * 1.05, 0.034 * S], [0.004 * S, 0.042 * S], [0, 0.044 * S]
  ], 16);
  const finial = makeMesh('retort_rod_finial', finialGeo, matBrass);
  finial.position.set(L.rodX, L.rodTopY - 0.006 * S, L.rodZ);
  animGroup.add(finial);
  finialGeo.dispose();

  // 3. Precision Ceramic Heating Mantle (when hasHeaterUnit)
  if (hasHeaterUnit) {
    const heaterBodyGeo = makeLatheProfile([
      [0, 0], [L.rHeater, 0], [L.rHeater * 1.04, 0.022 * S], [L.rHeater * 0.94, L.heaterH - 0.018 * S],
      [L.rHeater * 0.86, L.heaterH], [0, L.heaterH]
    ], 22);
    const heaterBody = markNamedPart(makeMesh('lab_heater_body', heaterBodyGeo, matEnamel));
    heaterBody.position.set(L.flaskX, L.baseTopY + 0.012 * S, L.flaskZ);
    animGroup.add(heaterBody);
    heaterBodyGeo.dispose();

    const heaterTrimGeo = new THREE.TorusGeometry(L.rHeater * 0.94, 0.010 * S, 8, 24);
    const heaterTrim = makeMesh('lab_heater_trim_ring', heaterTrimGeo, matBrass);
    heaterTrim.rotation.x = Math.PI * 0.5;
    heaterTrim.position.set(L.flaskX, L.baseTopY + 0.012 * S + L.heaterH * 0.52, L.flaskZ);
    animGroup.add(heaterTrim);
    heaterTrimGeo.dispose();

    const heaterCoreGeo = makeLatheProfile([
      [0, 0], [L.rHeater * 0.64, 0], [L.rHeater * 0.62, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const heaterCore = makeMesh('lab_heater_coil_glow', heaterCoreGeo, matHeaterGlow, false);
    heaterCore.position.set(L.flaskX, L.baseTopY + 0.012 * S + L.heaterH - 0.004 * S, L.flaskZ);
    animGroup.add(heaterCore);
    heaterCoreGeo.dispose();
  }

  // 4. Lower Support Ring, Bosshead & Wire Gauze Cradle
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.064 * S, 0.012 * S, 2, roleProfile.smoothness));
  const thumbGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.032 * S],
    [0.024 * S, 0.036 * S], [0.024 * S, 0.052 * S], [0, 0.052 * S]
  ], 14);

  const lowerBoss = markNamedPart(makeMesh('clamp_ring_bosshead', bossGeo, matSteel));
  lowerBoss.position.set(L.rodX, L.ringY, L.rodZ);
  animGroup.add(lowerBoss);

  const lowerThumb = makeMesh('clamp_ring_thumbscrew', thumbGeo, matBrass);
  lowerThumb.rotation.z = Math.PI * 0.5;
  lowerThumb.position.set(L.rodX - 0.026 * S, L.ringY, L.rodZ);
  animGroup.add(lowerThumb);

  makeStrutBetween('clamp_ring_arm', [L.rodX, L.ringY, L.rodZ], [L.flaskX - L.rRing * 0.78, L.ringY, L.flaskZ - L.rRing * 0.54], 0.011 * S, matSteel, {
    embed: 0.014 * S, radialSeg: 10, parent: animGroup
  });

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012 * S, 10, 28);
  const supportRing = markNamedPart(makeMesh('clamp_support_ring', ringGeo, matSteel));
  supportRing.rotation.x = Math.PI * 0.5;
  supportRing.position.set(L.flaskX, L.ringY, L.flaskZ);
  animGroup.add(supportRing);
  ringGeo.dispose();

  const gauzeGeo = makeLatheProfile([[0, 0], [L.rRing * 0.96, 0], [L.rRing * 0.96, 0.012 * S], [0, 0.012 * S]], 20);
  const gauzePad = makeMesh('clamp_wire_gauze', gauzeGeo, matEnamel);
  gauzePad.position.set(L.flaskX, L.ringY + 0.002 * S, L.flaskZ);
  animGroup.add(gauzePad);
  gauzeGeo.dispose();

  // 5. Hero Borosilicate Boiling Flask, Glowing Reagent Core & Graduation Scale
  const flaskPts = [
    [0, 0],
    [L.rFlaskBelly * 0.52, 0],
    [L.rFlaskBelly * 0.84, 0.036 * S],
    [L.rFlaskBelly, 0.112 * S],
    [L.rFlaskBelly * 0.96, 0.175 * S],
    [L.rFlaskBelly * 0.66, 0.238 * S],
    [L.rFlaskNeck, 0.285 * S],
    [L.rFlaskNeck, 0.435 * S],
    [L.rFlaskNeck * 1.28, 0.448 * S],
    [L.rFlaskNeck * 1.22, 0.458 * S],
    [0, 0.458 * S]
  ];
  const flaskGeo = makeLatheProfile(flaskPts, 28);
  const flaskMesh = markNamedPart(makeMesh('hero_boiling_flask', flaskGeo, matGlass, false));
  flaskMesh.position.set(L.flaskX, L.flaskBotY, L.flaskZ);
  animGroup.add(flaskMesh);
  flaskGeo.dispose();

  mountSurfaceDecal('flask_graduation_scale', flaskMesh, matGradDecal, [0.11 * S, 0.11 * S], {
    face: '+z', offsetUV: [0, -0.08 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });

  const liquidPts = [
    [0, 0.012 * S],
    [L.rFlaskBelly * 0.48, 0.012 * S],
    [L.rFlaskBelly * 0.78, 0.044 * S],
    [L.rFlaskBelly * 0.89, 0.110 * S],
    [L.rFlaskBelly * 0.84, 0.160 * S],
    [0, 0.164 * S]
  ];
  const liquidGeo = makeLatheProfile(liquidPts, 24);
  const liquidMesh = markNamedPart(makeMesh('flask_reagent_liquid', liquidGeo, matLiquid, false));
  liquidMesh.position.set(L.flaskX, L.flaskBotY, L.flaskZ);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  // Animated effervescent reaction core inside the boiling flask
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.flaskX, L.flaskBellyY + 0.04 * S, L.flaskZ], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
  }));
  const bubbleGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const bubbleSpecs = [
    [0.032, 0.005, 0.022, 1.0],
    [-0.036, 0.030, -0.018, 0.85],
    [0.012, 0.056, -0.026, 0.72],
    [-0.016, -0.018, 0.030, 0.90]
  ];
  for (let i = 0; i < bubbleSpecs.length; i++) {
    const [bx, by, bz, bs] = bubbleSpecs[i];
    const bMesh = makeMesh(`flask_bubble_${i + 1}`, bubbleGeo, matLiquid, false);
    bMesh.position.set(bx * S, by * S, bz * S);
    bMesh.scale.setScalar(bs);
    bMesh.userData.allowFloat = true;
    corePivot.add(bMesh);
  }
  bubbleGeo.dispose();

  const stopperGeo = makeLatheProfile([
    [0, 0], [L.rFlaskNeck * 0.78, 0], [L.rFlaskNeck * 1.04, 0.056 * S], [0, 0.056 * S]
  ], 16);
  const stopperMesh = markNamedPart(makeMesh('flask_rubber_stopper', stopperGeo, matCork));
  stopperMesh.position.set(L.flaskX, L.flaskTopY - 0.022 * S, L.flaskZ);
  animGroup.add(stopperMesh);
  stopperGeo.dispose();

  // 6. Upper Neck Clamp Bosshead, Arm & Curved Jaws
  const upperBoss = markNamedPart(makeMesh('clamp_neck_bosshead', bossGeo, matSteel));
  upperBoss.position.set(L.rodX, L.neckClampY, L.rodZ);
  animGroup.add(upperBoss);

  const upperThumb = makeMesh('clamp_neck_thumbscrew', thumbGeo, matBrass);
  upperThumb.rotation.z = Math.PI * 0.5;
  upperThumb.position.set(L.rodX - 0.026 * S, L.neckClampY, L.rodZ);
  animGroup.add(upperThumb);

  const yokeX = L.flaskX - 0.068 * S;
  const yokeZ = L.flaskZ - 0.038 * S;
  makeStrutBetween('clamp_neck_arm', [L.rodX, L.neckClampY, L.rodZ], [yokeX, L.neckClampY, yokeZ], 0.011 * S, matSteel, {
    embed: 0.014 * S, radialSeg: 10, parent: animGroup
  });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.036 * S, 0.008 * S, 2, roleProfile.smoothness));
  const yokeMesh = makeMesh('clamp_neck_yoke', yokeGeo, matBrass);
  yokeMesh.position.set(yokeX, L.neckClampY, yokeZ);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const jawR = L.rFlaskNeck + 0.008 * S;
  const jawLGeo = makeTaperedTube([
    [yokeX, L.neckClampY, yokeZ],
    [L.flaskX - jawR * 0.85, L.neckClampY, L.flaskZ + jawR * 0.65],
    [L.flaskX + jawR * 0.15, L.neckClampY, L.flaskZ + jawR * 1.05],
    [L.flaskX + jawR * 0.88, L.neckClampY, L.flaskZ + jawR * 0.42]
  ], [0.009 * S, 0.009 * S, 0.008 * S, 0.007 * S], 14, 8, { profile: 'strap', widthHint: [0, 1, 0] });
  const jawRGeo = makeTaperedTube([
    [yokeX, L.neckClampY, yokeZ],
    [L.flaskX + jawR * 0.20, L.neckClampY, L.flaskZ - jawR * 1.04],
    [L.flaskX + jawR * 0.94, L.neckClampY, L.flaskZ - jawR * 0.42]
  ], [0.009 * S, 0.008 * S, 0.007 * S], 12, 8, { profile: 'strap', widthHint: [0, 1, 0] });
  animGroup.add(makeMesh('clamp_jaw_front', jawLGeo, matCork));
  animGroup.add(makeMesh('clamp_jaw_rear', jawRGeo, matCork));
  jawLGeo.dispose();
  jawRGeo.dispose();

  // 7. Optional Distillation Condenser Arm & Collection Beaker
  if (hasCondenserArm) {
    const tubePts = [
      [L.flaskX, L.flaskTopY + 0.018 * S, L.flaskZ],
      [L.flaskX, L.flaskTopY + 0.115 * S, L.flaskZ],
      [L.flaskX + 0.075 * S, L.flaskTopY + 0.132 * S, L.flaskZ + 0.008 * S],
      [L.beakerX - 0.032 * S, L.beakerTopY + 0.088 * S, L.beakerZ],
      [L.beakerX, L.beakerTopY + 0.025 * S, L.beakerZ],
      [L.beakerX, L.beakerTopY - 0.048 * S, L.beakerZ]
    ];
    const vaporTubeGeo = makeTaperedTube(tubePts, 0.011 * S, 24, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('condenser_vapor_tube', vaporTubeGeo, matGlass, false)));
    vaporTubeGeo.dispose();

    const jacketStart = [L.flaskX + 0.072 * S, L.flaskTopY + 0.110 * S, L.flaskZ + 0.008 * S];
    const jacketEnd = [L.beakerX - 0.038 * S, L.beakerTopY + 0.100 * S, L.beakerZ - 0.002 * S];
    const jacketGeo = makeTaperedTube([jacketStart, jacketEnd], 0.028 * S, 10, 14, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('condenser_cooling_jacket', jacketGeo, matGlass, false)));
    jacketGeo.dispose();

    const braceY = Math.min(L.rodTopY - 0.10 * S, L.flaskTopY + 0.10 * S);
    const topBoss = makeMesh('clamp_condenser_bosshead', bossGeo, matSteel);
    topBoss.position.set(L.rodX, braceY, L.rodZ);
    animGroup.add(topBoss);

    const topThumb = makeMesh('clamp_condenser_thumbscrew', thumbGeo, matBrass);
    topThumb.rotation.z = Math.PI * 0.5;
    topThumb.position.set(L.rodX - 0.026 * S, braceY, L.rodZ);
    animGroup.add(topThumb);

    const midJacket = [
      (jacketStart[0] + jacketEnd[0]) * 0.5,
      (jacketStart[1] + jacketEnd[1]) * 0.5,
      (jacketStart[2] + jacketEnd[2]) * 0.5
    ];
    makeStrutBetween('condenser_support_strut', [L.rodX, braceY, L.rodZ], midJacket, 0.009 * S, matSteel, {
      embed: 0.012 * S, radialSeg: 10, parent: animGroup
    });

    const jacketCollarGeo = new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 16);
    const jacketCollar = makeMesh('condenser_clamp_collar', jacketCollarGeo, matBrass);
    jacketCollar.position.set(midJacket[0], midJacket[1], midJacket[2]);
    jacketCollar.rotation.y = Math.PI * 0.25;
    animGroup.add(jacketCollar);
    jacketCollarGeo.dispose();

    const coasterGeo = makeLatheProfile([[0, 0], [L.rBeaker * 1.12, 0], [L.rBeaker * 1.12, 0.014 * S], [0, 0.014 * S]], 18);
    const coaster = makeMesh('beaker_brass_coaster', coasterGeo, matBrass);
    coaster.position.set(L.beakerX, L.baseTopY + 0.004 * S, L.beakerZ);
    animGroup.add(coaster);
    coasterGeo.dispose();

    const beakerGeo = makeLatheProfile([
      [0, 0], [L.rBeaker, 0], [L.rBeaker, L.beakerH - 0.012 * S],
      [L.rBeaker * 1.09, L.beakerH], [0, L.beakerH]
    ], 22);
    const beakerMesh = markNamedPart(makeMesh('collection_beaker', beakerGeo, matGlass, false));
    beakerMesh.position.set(L.beakerX, L.beakerBotY, L.beakerZ);
    animGroup.add(beakerMesh);
    beakerGeo.dispose();

    const distillateGeo = makeLatheProfile([
      [0, 0.008 * S], [L.rBeaker * 0.88, 0.008 * S], [L.rBeaker * 0.88, L.beakerH * 0.42], [0, L.beakerH * 0.42]
    ], 18);
    const distillate = makeMesh('collection_distillate_liquid', distillateGeo, matLiquid, false);
    distillate.position.set(L.beakerX, L.beakerBotY, L.beakerZ);
    animGroup.add(distillate);
    distillateGeo.dispose();
  }

  bossGeo.dispose();
  thumbGeo.dispose();

  addSocket('label_anchor', animGroup, [0, L.rodTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [L.beakerX, L.baseTopY + 0.014 * S, L.beakerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_flask_stand_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}