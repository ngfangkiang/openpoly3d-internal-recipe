// Asset: laboratory_flask_stand | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Direction: vinyl_chibi / clinical_lab_pro
// Features: Cast-enamel retort base, brushed steel rod, bosshead clamps, 3 flask silhouettes, bubbling core_pivot, optional Bunsen burner & test-tube rack.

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
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['science', 'laboratory', 'chemistry', 'flask', 'stand', 'edu', 'clinical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the flask mouth and stand rod for floating formula badges or vapor VFX',
    slot_1: 'Right base deck rest point for an extra reagent bottle or sample pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_cobalt',
      options: ['clinical_cobalt', 'brass_alchemy', 'bio_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.90,
      max: 1.36,
      step: 0.06
    },
    flaskStyle: {
      type: 'select',
      group: 'structure',
      default: 'round_bottom',
      options: ['round_bottom', 'erlenmeyer', 'florence_dual']
    },
    hasBurnerAndRack: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Boiling Stand',
      values: { colorway: 'clinical_cobalt', accentColor: '', rodHeight: 1.12, flaskStyle: 'round_bottom', hasBurnerAndRack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Titration Stand',
      values: { colorway: 'bio_emerald', accentColor: '', rodHeight: 0.90, flaskStyle: 'erlenmeyer', hasBurnerAndRack: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Alchemical Condenser',
      values: { colorway: 'brass_alchemy', accentColor: '', rodHeight: 1.36, flaskStyle: 'florence_dual', hasBurnerAndRack: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Bioluminescent Lab',
      values: { colorway: 'clinical_cobalt', accentColor: '#00E5FF', rodHeight: 1.18, flaskStyle: 'round_bottom', hasBurnerAndRack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Brass Conical Heating Rig',
      values: { colorway: 'brass_alchemy', accentColor: '#FF9E2C', rodHeight: 1.06, flaskStyle: 'erlenmeyer', hasBurnerAndRack: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'lab_microscope_pro',
    'test_tube_centrifuge',
    'digital_analytical_balance',
    'periodic_table_holoboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_cobalt', 'brass_alchemy', 'bio_emerald'], 'clinical_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rodHeight = clamp(options.rodHeight, 0.90, 1.36, 1.12);
  const flaskStyle = pick(options.flaskStyle, ['round_bottom', 'erlenmeyer', 'florence_dual'], 'round_bottom');
  const hasBurnerAndRack = options.hasBurnerAndRack !== undefined ? Boolean(options.hasBurnerAndRack) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, rodHeight, flaskStyle, hasBurnerAndRack, nightMode, scale: S
  });

  const PALETTES = {
    clinical_cobalt: {
      enamel: '#E6EEF5',
      rubber: '#28303B',
      steel: '#BCC8D4',
      trim: '#2F6FD6',
      liquid: '#00D4FF',
      flame: '#FF9E2C'
    },
    brass_alchemy: {
      enamel: '#3B424D',
      rubber: '#2B2420',
      steel: '#A9B2BC',
      trim: '#D4A24C',
      liquid: '#FF3B6B',
      flame: '#FF9E2C'
    },
    bio_emerald: {
      enamel: '#E8F3EE',
      rubber: '#25332E',
      steel: '#B6C4C0',
      trim: '#3B8C5A',
      liquid: '#38E58C',
      flame: '#FFB03B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_cobalt;
  const liquidHex = resolveHex(accentColor, pal.liquid);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const footH = 0.028 * S;
  const baseW = 0.78 * S;
  const baseH = 0.094 * S;
  const baseD = 0.56 * S;
  const baseTopY = footH + baseH;
  const matH = 0.016 * S;
  const matTopY = baseTopY + matH - 0.004 * S;

  const rodX = -0.24 * S;
  const rodZ = -0.10 * S;
  const rRod = 0.022 * S;
  const rodTopY = baseTopY + rodHeight * S;

  const flaskX = 0.01 * S;
  const flaskZ = 0.02 * S;
  const rRing = 0.142 * S;
  const ringY = matTopY + (hasBurnerAndRack ? 0.255 * S : 0.165 * S);
  const flaskBotY = ringY + 0.016 * S;
  const flaskBellyH = (flaskStyle === 'erlenmeyer' ? 0.25 : 0.27) * S;
  const flaskNeckH = (flaskStyle === 'florence_dual' ? 0.24 : 0.19) * S;
  const flaskTopY = flaskBotY + flaskBellyH + flaskNeckH;
  const rFlaskBelly = (flaskStyle === 'erlenmeyer' ? 0.168 : 0.158) * S;
  const rFlaskNeck = 0.048 * S;
  const clampY = flaskBotY + flaskBellyH + flaskNeckH * 0.54;

  const rackX = 0.26 * S;
  const rackZ = -0.05 * S;
  const rTube = 0.024 * S;
  const rBurner = 0.088 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY, matH, matTopY,
    rodX, rodZ, rRod, rodTopY,
    flaskX, flaskZ, rRing, ringY, flaskBotY, flaskBellyH, flaskNeckH, flaskTopY,
    rFlaskBelly, rFlaskNeck, clampY,
    rackX, rackZ, rTube, rBurner
  });

  const matEnamel = makeMat('mat_lab_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.42,
    metalness: 0.08,
    hdrClearcoat: 0.55
  });
  const matRubber = makeMat('mat_lab_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_lab_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
    color: '#CBEFFF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    renderOrder: 6
  });
  const matLiquid = makeMat('mat_lab_liquid', 'emissive_core', {
    color: liquidHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: liquidHex,
    emissiveIntensity: nightMode ? 1.38 : 0.26,
    dayEmissive: liquidHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: liquidHex,
    nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lab_flame', 'emissive_core', {
    color: pal.flame,
    roughness: 0.12,
    metalness: 0.05,
    emissive: pal.flame,
    emissiveIntensity: nightMode ? 1.45 : 0.34,
    dayEmissive: pal.flame,
    dayEmissiveIntensity: 0.34,
    nightEmissive: pal.flame,
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_cobalt;
    const liq = rHex(applied.accentColor, p.liquid);
    if (matByName.mat_lab_enamel) matByName.mat_lab_enamel.color.set(p.enamel);
    if (matByName.mat_lab_rubber) matByName.mat_lab_rubber.color.set(p.rubber);
    if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
    if (matByName.mat_lab_trim) matByName.mat_lab_trim.color.set(p.trim);
    if (matByName.mat_lab_liquid) {
      matByName.mat_lab_liquid.color.set(liq);
      setDayEmissive(matByName.mat_lab_liquid, liq, 0.26);
      setNightEmissive(matByName.mat_lab_liquid, liq, 1.38);
    }
    if (matByName.mat_lab_flame) {
      matByName.mat_lab_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_lab_flame, p.flame, 0.34);
      setNightEmissive(matByName.mat_lab_flame, p.flame, 1.45);
    }
  });

  // 1. Cast-Enamel Retort Base, Leveling Feet, Rubber Pad & Front/Rear Consoles
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 3, roleProfile.smoothness);
  const baseMesh = markNamedPart(makeMesh('retort_base_plate', baseGeo, matEnamel));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, L.footH * 0.45],
    [0.038 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const matPadGeo = makeRoundedBox(L.baseW * 0.84, L.matH, L.baseD * 0.78, 0.010 * S, 2, 2.4);
  const matPad = markNamedPart(makeMesh('base_rubber_pad', matPadGeo, matRubber));
  matPad.position.set(0.02 * S, L.baseTopY + L.matH * 0.5 - 0.004 * S, 0.01 * S);
  animGroup.add(matPad);
  matPadGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.068 * S, 0.032 * S, 0.008 * S, 2, 2.5));
  const plaqueBezel = markNamedPart(makeMesh('base_telemetry_bezel', plaqueBezelGeo, matRubber));
  mountOnBounds(plaqueBezel, baseMesh, '+z', 0.010 * S, [0.04 * S, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matReadout = makeCanvasDecal('mat_lab_readout_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = liquidHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = liquidHex;
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('78.4 C   pH 6.8', 30, h * 0.50, w - 130);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w - 52, h * 0.50, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 140, transparent: false, roughness: 0.22, metalness: 0.06,
    dayEmissive: liquidHex, dayEmissiveIntensity: 0.28,
    nightEmissive: liquidHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('base_telemetry_screen', plaqueBezel, matReadout, [0.275 * S, 0.048 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Service Bay & Bolts (BACK 3/4 Detail)
  const rearBayGeo = makeRecessedPanel(0.28 * S, 0.056 * S, 0.026 * S, 0.012 * S, 0.014 * S, 0.004 * S);
  const rearBay = makeMesh('base_rear_service_bay', rearBayGeo, matRubber);
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0.05 * S, L.footH + L.baseH * 0.50, -L.baseD * 0.5 + 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    const rearBolt = makeMesh(`base_rear_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matTrim);
    rearBolt.rotation.x = Math.PI * 0.5;
    rearBolt.position.set(0.05 * S + sx * 0.175 * S, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(rearBolt);
  }

  // 2. Vertical Brushed Steel Retort Rod & Bolted Flange
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.088 * S, 0.022 * S],
    [0.056 * S, 0.036 * S], [0.046 * S, 0.068 * S],
    [0.032 * S, 0.076 * S], [0, 0.076 * S]
  ], 18);
  const flangeMesh = markNamedPart(makeMesh('rod_base_flange', flangeGeo, matTrim));
  flangeMesh.position.set(L.rodX, L.baseTopY - 0.008 * S, L.rodZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const fBolt = makeMesh(`flange_bolt_${i + 1}`, boltGeo, matSteel);
    fBolt.position.set(L.rodX + Math.cos(ang) * 0.068 * S, L.baseTopY + 0.018 * S, L.rodZ + Math.sin(ang) * 0.068 * S);
    animGroup.add(fBolt);
  }
  boltGeo.dispose();

  const rodGeo = makeLatheProfile([
    [0, 0], [L.rRod, 0], [L.rRod, L.rodTopY - L.baseTopY + 0.015 * S],
    [L.rRod * 0.72, L.rodTopY - L.baseTopY + 0.028 * S], [0, L.rodTopY - L.baseTopY + 0.028 * S]
  ], 16);
  const rodMesh = markNamedPart(makeMesh('retort_vertical_rod', rodGeo, matSteel));
  rodMesh.position.set(L.rodX, L.baseTopY - 0.015 * S, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const rodCapGeo = makeLatheProfile([
    [0, 0], [L.rRod * 1.28, 0], [L.rRod * 1.32, 0.026 * S],
    [L.rRod * 0.95, 0.042 * S], [0, 0.046 * S]
  ], 14);
  const rodCap = makeMesh('retort_rod_cap', rodCapGeo, matRubber);
  rodCap.position.set(L.rodX, L.rodTopY - 0.010 * S, L.rodZ);
  animGroup.add(rodCap);
  rodCapGeo.dispose();

  // 3. Lower Bosshead & Iron Ring Support with Wire-Gauze Pad
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.072 * S, 0.012 * S, 2, 2.5));
  const knobGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.042 * S],
    [0.026 * S, 0.046 * S], [0.028 * S, 0.066 * S],
    [0.020 * S, 0.072 * S], [0, 0.072 * S]
  ], 14);

  const lowerBoss = markNamedPart(makeMesh('ring_bosshead', bossGeo, matRubber));
  lowerBoss.position.set(L.rodX, L.ringY, L.rodZ);
  animGroup.add(lowerBoss);

  const lowerKnob = makeMesh('ring_bosshead_knob', knobGeo, matTrim);
  lowerKnob.rotation.z = Math.PI * 0.5;
  lowerKnob.position.set(L.rodX - 0.032 * S, L.ringY, L.rodZ);
  animGroup.add(lowerKnob);

  const ringAttachPt = [L.flaskX - L.rRing * 0.82, L.ringY, L.flaskZ - L.rRing * 0.45];
  makeStrutBetween('ring_support_arm', [L.rodX, L.ringY, L.rodZ], ringAttachPt, 0.013 * S, matSteel, {
    embed: 0.018 * S, radialSeg: 10, parent: animGroup
  });

  const ringTorusGeo = new THREE.TorusGeometry(L.rRing, 0.014 * S, 10, 28);
  const ringMesh = markNamedPart(makeMesh('retort_support_ring', ringTorusGeo, matSteel));
  ringMesh.rotation.x = Math.PI * 0.5;
  ringMesh.position.set(L.flaskX, L.ringY, L.flaskZ);
  animGroup.add(ringMesh);
  ringTorusGeo.dispose();

  const gauzeGeo = makeLatheProfile([
    [0, 0], [L.rRing * 0.90, 0], [L.rRing * 0.92, 0.012 * S],
    [L.rRing * 0.86, 0.016 * S], [0, 0.016 * S]
  ], 20);
  const gauzeMesh = makeMesh('retort_heating_gauze', gauzeGeo, matEnamel);
  gauzeMesh.position.set(L.flaskX, L.ringY + 0.002 * S, L.flaskZ);
  animGroup.add(gauzeMesh);
  gauzeGeo.dispose();

  // 4. Upper Bosshead & Dual-Jaw Rubber-Sleeved Utility Clamp
  const upperBoss = markNamedPart(makeMesh('clamp_bosshead', bossGeo, matRubber));
  upperBoss.position.set(L.rodX, L.clampY, L.rodZ);
  animGroup.add(upperBoss);

  const upperKnob = makeMesh('clamp_bosshead_knob', knobGeo, matTrim);
  upperKnob.rotation.z = Math.PI * 0.5;
  upperKnob.position.set(L.rodX - 0.032 * S, L.clampY, L.rodZ);
  animGroup.add(upperKnob);

  const yokePos = [L.flaskX - L.rFlaskNeck - 0.048 * S, L.clampY, L.flaskZ - 0.022 * S];
  makeStrutBetween('clamp_extension_arm', [L.rodX, L.clampY, L.rodZ], yokePos, 0.012 * S, matSteel, {
    embed: 0.018 * S, radialSeg: 10, parent: animGroup
  });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.056 * S, 0.008 * S, 2, 2.5));
  const clampYoke = markNamedPart(makeMesh('clamp_jaw_yoke', yokeGeo, matTrim));
  clampYoke.position.set(yokePos[0], yokePos[1], yokePos[2]);
  animGroup.add(clampYoke);
  yokeGeo.dispose();

  const rJaw = L.rFlaskNeck + 0.011 * S;
  for (const sz of [-1, 1]) {
    const jawPts = [
      [yokePos[0] + 0.006 * S, L.clampY, yokePos[2] + sz * 0.016 * S],
      [L.flaskX - rJaw * 0.72, L.clampY, L.flaskZ + sz * rJaw * 0.88],
      [L.flaskX + rJaw * 0.10, L.clampY, L.flaskZ + sz * rJaw * 1.04],
      [L.flaskX + rJaw * 0.84, L.clampY, L.flaskZ + sz * rJaw * 0.62]
    ];
    const jawGeo = makeTaperedTube(jawPts, [0.013 * S, 0.014 * S, 0.013 * S, 0.010 * S], 12, 8, {
      profile: 'strap', aspect: 1.55, widthHint: [0, 1, 0], capEnds: true
    });
    const jawMesh = makeMesh(`clamp_jaw_${sz > 0 ? 'f' : 'b'}`, jawGeo, matRubber);
    animGroup.add(jawMesh);
    jawGeo.dispose();
  }

  const jawScrew = makeMesh('clamp_tension_knob', knobGeo, matTrim);
  jawScrew.rotation.x = Math.PI * 0.5;
  jawScrew.position.set(yokePos[0], L.clampY, yokePos[2] + 0.014 * S);
  animGroup.add(jawScrew);
  bossGeo.dispose();
  knobGeo.dispose();

  // 5. Hero Borosilicate Flask, Swirling Reagent Core & Stopper Assembly
  let flaskProfile;
  let liquidProfile;
  if (flaskStyle === 'erlenmeyer') {
    flaskProfile = [
      [0, 0],
      [L.rFlaskBelly * 0.86, 0],
      [L.rFlaskBelly, 0.028 * S],
      [L.rFlaskBelly * 0.92, 0.075 * S],
      [L.rFlaskBelly * 0.58, L.flaskBellyH * 0.66],
      [L.rFlaskNeck, L.flaskBellyH],
      [L.rFlaskNeck, L.flaskBellyH + L.flaskNeckH - 0.022 * S],
      [L.rFlaskNeck * 1.24, L.flaskBellyH + L.flaskNeckH - 0.008 * S],
      [L.rFlaskNeck * 1.24, L.flaskBellyH + L.flaskNeckH],
      [0, L.flaskBellyH + L.flaskNeckH]
    ];
    liquidProfile = [
      [0, 0.016 * S],
      [L.rFlaskBelly * 0.78, 0.016 * S],
      [L.rFlaskBelly * 0.88, 0.036 * S],
      [L.rFlaskBelly * 0.68, L.flaskBellyH * 0.52],
      [0, L.flaskBellyH * 0.52]
    ];
  } else {
    flaskProfile = [
      [0, 0],
      [L.rFlaskBelly * 0.44, 0],
      [L.rFlaskBelly * 0.86, L.flaskBellyH * 0.22],
      [L.rFlaskBelly, L.flaskBellyH * 0.48],
      [L.rFlaskBelly * 0.88, L.flaskBellyH * 0.76],
      [L.rFlaskNeck * 1.15, L.flaskBellyH * 0.94],
      [L.rFlaskNeck, L.flaskBellyH + 0.02 * S],
      [L.rFlaskNeck, L.flaskBellyH + L.flaskNeckH - 0.022 * S],
      [L.rFlaskNeck * 1.25, L.flaskBellyH + L.flaskNeckH - 0.008 * S],
      [L.rFlaskNeck * 1.25, L.flaskBellyH + L.flaskNeckH],
      [0, L.flaskBellyH + L.flaskNeckH]
    ];
    liquidProfile = [
      [0, 0.016 * S],
      [L.rFlaskBelly * 0.40, 0.016 * S],
      [L.rFlaskBelly * 0.78, L.flaskBellyH * 0.24],
      [L.rFlaskBelly * 0.89, L.flaskBellyH * 0.48],
      [L.rFlaskBelly * 0.84, L.flaskBellyH * 0.60],
      [0, L.flaskBellyH * 0.60]
    ];
  }

  const flaskGeo = makeLatheProfile(flaskProfile, 24);
  const flaskMesh = markNamedPart(makeMesh('hero_glass_flask', flaskGeo, matGlass, false));
  flaskMesh.position.set(L.flaskX, L.flaskBotY, L.flaskZ);
  animGroup.add(flaskMesh);
  flaskGeo.dispose();

  // Energy Core Pivot: Swirling Glowing Reagent Liquid, Rising Bubbles & Magnetic Stir Bar
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.flaskX, L.flaskBotY, L.flaskZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.007 * S, bobHz: 0.9 }
  }));

  const liqGeo = makeLatheProfile(liquidProfile, 20);
  const liqMesh = markNamedPart(makeMesh('flask_reagent_liquid', liqGeo, matLiquid, false));
  corePivot.add(liqMesh);
  liqGeo.dispose();

  const bubbleGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, seed: 11 });
  const bubbleCoords = [
    [-0.036 * S, L.flaskBellyH * 0.66, 0.022 * S, 1.0],
    [0.032 * S, L.flaskBellyH * 0.76, -0.018 * S, 0.80],
    [0.004 * S, L.flaskBellyH * 0.88, 0.014 * S, 0.65]
  ];
  for (let bi = 0; bi < bubbleCoords.length; bi++) {
    const [bx, by, bz, bSc] = bubbleCoords[bi];
    const bub = makeMesh(`reagent_bubble_${bi + 1}`, bubbleGeo, matLiquid, false);
    bub.position.set(bx, by, bz);
    bub.scale.setScalar(bSc);
    corePivot.add(bub);
  }
  bubbleGeo.dispose();

  const stirBarGeo = makeRoundedBox(0.054 * S, 0.016 * S, 0.016 * S, 0.007 * S, 2, 2.2);
  const stirBar = makeMesh('magnetic_stir_bar', stirBarGeo, matEnamel, false);
  stirBar.position.set(0, 0.026 * S, 0);
  corePivot.add(stirBar);
  stirBarGeo.dispose();

  // Rubber Stopper & Thermometer Assembly
  const stopperGeo = makeLatheProfile([
    [0, 0], [L.rFlaskNeck * 0.78, 0], [L.rFlaskNeck * 0.98, 0.052 * S],
    [L.rFlaskNeck * 0.94, 0.058 * S], [0, 0.058 * S]
  ], 16);
  const stopperMesh = markNamedPart(makeMesh('flask_rubber_stopper', stopperGeo, matRubber));
  stopperMesh.position.set(L.flaskX, L.flaskTopY - 0.022 * S, L.flaskZ);
  animGroup.add(stopperMesh);
  stopperGeo.dispose();

  const thermPts = [
    [L.flaskX, L.flaskBotY + L.flaskBellyH * 0.42, L.flaskZ],
    [L.flaskX, L.flaskTopY + 0.155 * S, L.flaskZ]
  ];
  const thermTubeGeo = makeTaperedTube(thermPts, 0.008 * S, 10, 8, { capEnds: true });
  const thermTube = markNamedPart(makeMesh('flask_thermometer_stem', thermTubeGeo, matSteel));
  animGroup.add(thermTube);
  thermTubeGeo.dispose();

  const thermCapGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, 0.026 * S], [0.012 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const thermCap = makeMesh('flask_thermometer_cap', thermCapGeo, matTrim);
  thermCap.position.set(L.flaskX, L.flaskTopY + 0.145 * S, L.flaskZ);
  animGroup.add(thermCap);
  thermCapGeo.dispose();

  // Optional Side Distillation Condenser Arm (florence_dual)
  if (flaskStyle === 'florence_dual') {
    const condY = L.flaskBotY + L.flaskBellyH + L.flaskNeckH * 0.76;
    const condPts = [
      [L.flaskX + L.rFlaskNeck * 0.72, condY, L.flaskZ],
      [L.flaskX + 0.14 * S, condY + 0.035 * S, L.flaskZ],
      [L.flaskX + 0.24 * S, condY - 0.065 * S, L.flaskZ],
      [L.flaskX + 0.29 * S, condY - 0.175 * S, L.flaskZ]
    ];
    const condTubeGeo = makeTaperedTube(condPts, [0.012 * S, 0.012 * S, 0.011 * S, 0.009 * S], 14, 10, { capEnds: true });
    const condTube = markNamedPart(makeMesh('distillation_condenser_tube', condTubeGeo, matGlass, false));
    animGroup.add(condTube);
    condTubeGeo.dispose();

    const jacketPts = [condPts[1], condPts[2]];
    const jacketGeo = makeTaperedTube(jacketPts, 0.026 * S, 10, 12, { capEnds: true });
    const jacketMesh = makeMesh('distillation_cooling_jacket', jacketGeo, matGlass, false);
    animGroup.add(jacketMesh);
    jacketGeo.dispose();

    const clipGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.032 * S, 0.006 * S, 2, 2.4);
    const clipMesh = makeMesh('distillation_joint_clip', clipGeo, matTrim);
    clipMesh.position.set(L.flaskX + L.rFlaskNeck + 0.010 * S, condY + 0.006 * S, L.flaskZ);
    animGroup.add(clipMesh);
    clipGeo.dispose();
  }

  // 6. Optional Bunsen Spirit Burner & Side Test-Tube Mini-Rack
  if (hasBurnerAndRack) {
    const burnerBaseGeo = makeLatheProfile([
      [0, 0], [L.rBurner, 0], [L.rBurner * 0.96, 0.028 * S],
      [L.rBurner * 0.72, 0.048 * S], [L.rBurner * 0.42, 0.064 * S],
      [0, 0.064 * S]
    ], 18);
    const burnerBase = markNamedPart(makeMesh('bunsen_burner_base', burnerBaseGeo, matTrim));
    burnerBase.position.set(L.flaskX, L.matTopY - 0.004 * S, L.flaskZ);
    animGroup.add(burnerBase);
    burnerBaseGeo.dispose();

    const burnerTubeGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.032 * S, 0.028 * S],
      [0.022 * S, 0.036 * S], [0.020 * S, 0.125 * S],
      [0.024 * S, 0.132 * S], [0, 0.132 * S]
    ], 16);
    const burnerTube = markNamedPart(makeMesh('bunsen_burner_nozzle', burnerTubeGeo, matSteel));
    burnerTube.position.set(L.flaskX, L.matTopY + 0.054 * S, L.flaskZ);
    animGroup.add(burnerTube);
    burnerTubeGeo.dispose();

    const valveWheelGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
    const valveWheel = makeMesh('bunsen_valve_wheel', valveWheelGeo, matRubber);
    valveWheel.rotation.y = Math.PI * 0.5;
    valveWheel.position.set(L.flaskX + 0.056 * S, L.matTopY + 0.072 * S, L.flaskZ);
    animGroup.add(valveWheel);
    valveWheelGeo.dispose();

    makeStrutBetween('bunsen_valve_stem', [L.flaskX + 0.015 * S, L.matTopY + 0.072 * S, L.flaskZ], [L.flaskX + 0.056 * S, L.matTopY + 0.072 * S, L.flaskZ], 0.007 * S, matTrim, {
      embed: 0.006 * S, radialSeg: 8, parent: animGroup
    });

    const flameGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0.008 * S], [0.018 * S, 0.024 * S],
      [0.010 * S, 0.044 * S], [0, 0.058 * S]
    ], 14);
    const flameMesh = markNamedPart(makeMesh('bunsen_burner_flame', flameGeo, matFlame, false));
    flameMesh.position.set(L.flaskX, L.matTopY + 0.178 * S, L.flaskZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    // Side Test-Tube Mini-Rack (2 Vials)
    const rackW = 0.095 * S;
    const rackD = 0.21 * S;
    const rackH = 0.135 * S;
    const rackBotGeo = makeRoundedBox(rackW, 0.020 * S, rackD, 0.006 * S, 2, 2.4);
    const rackBot = markNamedPart(makeMesh('test_tube_rack_base', rackBotGeo, matEnamel));
    rackBot.position.set(L.rackX, L.matTopY + 0.008 * S, L.rackZ);
    animGroup.add(rackBot);

    const rackTop = makeMesh('test_tube_rack_collar', rackBotGeo, matEnamel);
    rackTop.position.set(L.rackX, L.matTopY + rackH, L.rackZ);
    animGroup.add(rackTop);
    rackBotGeo.dispose();

    for (const sz of [-1, 1]) {
      const pz = L.rackZ + sz * (rackD * 0.40);
      makeStrutBetween(`rack_post_${sz > 0 ? 'f' : 'b'}`, [L.rackX, L.matTopY + 0.008 * S, pz], [L.rackX, L.matTopY + rackH, pz], 0.008 * S, matSteel, {
        embed: 0.006 * S, radialSeg: 8, parent: animGroup
      });
    }

    const tubeGlassGeo = makeLatheProfile([
      [0, 0], [L.rTube * 0.72, 0.008 * S], [L.rTube, 0.024 * S],
      [L.rTube, 0.215 * S], [L.rTube * 1.18, 0.224 * S], [0, 0.224 * S]
    ], 14);
    const tubeLiqGeo = makeLatheProfile([
      [0, 0.014 * S], [L.rTube * 0.76, 0.022 * S], [L.rTube * 0.78, 0.105 * S], [0, 0.105 * S]
    ], 12);
    const tubeStopGeo = makeLatheProfile([
      [0, 0], [L.rTube * 0.78, 0], [L.rTube * 0.96, 0.026 * S], [0, 0.026 * S]
    ], 12);

    for (const [ti, tzOff] of [[1, -0.042 * S], [2, 0.042 * S]]) {
      const tz = L.rackZ + tzOff;
      const tGlass = makeMesh(`sample_test_tube_${ti}`, tubeGlassGeo, matGlass, false);
      tGlass.position.set(L.rackX, L.matTopY + 0.016 * S, tz);
      animGroup.add(tGlass);

      const tLiq = makeMesh(`sample_tube_liquid_${ti}`, tubeLiqGeo, matLiquid, false);
      tLiq.position.set(L.rackX, L.matTopY + 0.016 * S, tz);
      animGroup.add(tLiq);

      const tStop = makeMesh(`sample_tube_stopper_${ti}`, tubeStopGeo, matRubber);
      tStop.position.set(L.rackX, L.matTopY + 0.228 * S, tz);
      animGroup.add(tStop);
    }
    tubeGlassGeo.dispose();
    tubeLiqGeo.dispose();
    tubeStopGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [L.flaskX, L.flaskTopY + 0.24 * S, L.flaskZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rackX, L.matTopY + 0.012 * S, L.baseD * 0.26], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_laboratory_flask_stand',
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