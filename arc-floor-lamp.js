// Asset: arc_floor_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted cantilevered arc floor lamp with marble plinth, telescoping brass arch, spun dome shade & optional reading tier.

export const meta = {
  id: 'arc_floor_lamp',
  name: 'Arc Floor Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['floor_luminaire', 'night_illumination', 'adjustable_shade', 'customizable_colorway'],
  sceneTags: ['lamp', 'lighting', 'floor_lamp', 'arc', 'interior', 'modern', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Small resting surface on the side reading tray (or marble plinth ledge) for a mug, book, or small prop',
    interior_socket: 'Inside the domed shade diffuser for attaching light-cone or dust-mote VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carrara_brass',
      options: ['carrara_brass', 'obsidian_chrome', 'terracotta_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.85,
      max: 2.75,
      step: 0.10
    },
    arcReach: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.70,
      max: 1.25,
      step: 0.05
    },
    hasReadingTier: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carrara & Brass Arc',
      values: { colorway: 'carrara_brass', accentColor: '', lampHeight: 2.35, arcReach: 0.95, hasReadingTier: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Lounge',
      values: { colorway: 'obsidian_chrome', accentColor: '', lampHeight: 1.85, arcReach: 0.70, hasReadingTier: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Gallery Terracotta',
      values: { colorway: 'terracotta_walnut', accentColor: '', lampHeight: 2.75, arcReach: 1.25, hasReadingTier: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Warm Evening Reading',
      values: { colorway: 'carrara_brass', accentColor: '#FF9E2C', lampHeight: 2.45, arcReach: 1.00, hasReadingTier: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Chrome Sweep',
      values: { colorway: 'obsidian_chrome', accentColor: '#00E5FF', lampHeight: 2.25, arcReach: 1.10, hasReadingTier: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_bankers_desk_lamp',
    'midcentury_lounge_armchair',
    'brass_tripod_spotlight',
    'ceramic_table_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carrara_brass', 'obsidian_chrome', 'terracotta_walnut'], 'carrara_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 1.85, 2.75, 2.35);
  const arcReach = clamp(options.arcReach, 0.70, 1.25, 0.95);
  const hasReadingTier = options.hasReadingTier !== undefined ? Boolean(options.hasReadingTier) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, lampHeight, arcReach, hasReadingTier, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    carrara_brass:     { plinth: '#EAE6DF', shade: '#F4EFE6', metal: '#D4A24C', wood: '#8C5B34', rubber: '#2E333B', glow: '#FF9E2C' },
    obsidian_chrome:   { plinth: '#343A44', shade: '#2A303A', metal: '#C2CDD8', wood: '#525964', rubber: '#1F2329', glow: '#FFF2C6' },
    terracotta_walnut: { plinth: '#C77A58', shade: '#D67C56', metal: '#C99646', wood: '#6E4726', rubber: '#332C28', glow: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.carrara_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 0.28 * S;
  const baseH = 0.44 * S;
  const baseD = 0.30 * S;
  const padH = 0.022 * S;
  const baseZ = -arcReach * 0.34 * S;
  const stemTopStraightY = lampHeight * 0.56 * S;
  const archPeakY = lampHeight * S;
  const tipZ = baseZ + arcReach * S;
  const tipY = archPeakY - 0.16 * S;
  const rStemBase = 0.024 * S;
  const rStemTip = 0.015 * S;
  const rShade = 0.215 * S;
  const shadeH = 0.24 * S;
  const trayY = 0.78 * S;
  const rTray = 0.145 * S;
  const switchZ = baseZ - baseD * 0.5 - 0.19 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, padH, baseZ,
    stemTopStraightY, archPeakY, tipZ, tipY,
    rStemBase, rStemTip, rShade, shadeH,
    trayY, rTray, switchZ, hasReadingTier
  });

  const matPlinth = makeMat('mat_lamp_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.78, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
    color: pal.shade, roughness: 0.34, metalness: 0.40, hdrMetalness: 0.78
  });
  const matMetal = makeMat('mat_lamp_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#FFF8EC', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carrara_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_plinth) matByName.mat_lamp_plinth.color.set(p.plinth);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_lamp_metal) matByName.mat_lamp_metal.color.set(p.metal);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(g);
      setDayEmissive(matByName.mat_lamp_glow, g, 0.28);
      setNightEmissive(matByName.mat_lamp_glow, g, 1.85);
    }
  });

  const basePad = markNamedPart(makeMesh('lamp_base_pad', makeRoundedBox(L.baseW * 0.94, L.padH, L.baseD * 0.94, 0.008 * S, 2, 2.5), matRubber));
  basePad.position.set(0, L.padH * 0.5, L.baseZ);
  animGroup.add(basePad);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, 2.35, 0.96));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth_body', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.padH + L.baseH * 0.5 - 0.006 * S, L.baseZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTopY = L.padH + L.baseH - 0.006 * S;
  const plinthMidY = L.padH + L.baseH * 0.52;

  const carryBar = makeMesh('lamp_plinth_carry_bar', makeLatheProfile([
    [0, -L.baseW * 0.53], [0.024 * S, -L.baseW * 0.53], [0.028 * S, -L.baseW * 0.50],
    [0.022 * S, -L.baseW * 0.48], [0.022 * S, L.baseW * 0.48], [0.028 * S, L.baseW * 0.50],
    [0.024 * S, L.baseW * 0.53], [0, L.baseW * 0.53]
  ], 12), matMetal);
  carryBar.rotation.z = Math.PI * 0.5;
  carryBar.position.set(0, plinthMidY, L.baseZ);
  animGroup.add(carryBar);

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.082 * S, 0], [0.082 * S, 0.016 * S], [0.068 * S, 0.028 * S],
    [0.044 * S, 0.032 * S], [0.038 * S, 0.068 * S], [0.030 * S, 0.076 * S], [0, 0.076 * S]
  ], 14);
  const baseFlange = markNamedPart(makeMesh('lamp_base_flange', flangeGeo, matMetal));
  baseFlange.position.set(0, plinthTopY - 0.008 * S, L.baseZ - 0.02 * S);
  animGroup.add(baseFlange);
  flangeGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0.006 * S, 0.013 * S], [0, 0.013 * S]], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`lamp_base_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(ang) * 0.058 * S, plinthTopY + 0.006 * S, L.baseZ - 0.02 * S + Math.sin(ang) * 0.058 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const plaquePlate = makeMesh('lamp_plaque_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.010 * S, 0.003 * S, 1, 2.6)), matMetal);
  mountOnBounds(plaquePlate, plinthMesh, '+z', 0.002 * S, [0, -0.09 * S, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5E6C4';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER ARC', w * 0.5, h * 0.38, w - 34);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO. 01 · MILANO', w * 0.5, h * 0.72, w - 34);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('lamp_maker_plaque', plaquePlate, matPlaqueDecal, [0.096 * S, 0.038 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  const rearGrommet = makeMesh('lamp_rear_grommet', makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]
  ], 10), matMetal);
  rearGrommet.rotation.x = -Math.PI * 0.5;
  rearGrommet.position.set(0, 0.08 * S, L.baseZ - L.baseD * 0.5 + 0.008 * S);
  animGroup.add(rearGrommet);

  const cordPts = [
    [0, 0.08 * S, L.baseZ - L.baseD * 0.5 - 0.005 * S],
    [0.012 * S, 0.045 * S, L.baseZ - L.baseD * 0.5 - 0.065 * S],
    [0.028 * S, 0.014 * S, L.baseZ - L.baseD * 0.5 - 0.125 * S],
    [0.042 * S, 0.014 * S, L.switchZ + 0.03 * S]
  ];
  const powerCord = makeMesh('lamp_power_cord', makeTaperedTube(cordPts, 0.0075 * S, 12, 8), matRubber);
  animGroup.add(powerCord);

  const footSwitchBody = markNamedPart(makeMesh('lamp_foot_switch', makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.058 * S, 0.016 * S], [0.050 * S, 0.030 * S], [0, 0.030 * S]
  ], 14), matRubber));
  footSwitchBody.position.set(0.045 * S, 0, L.switchZ);
  const footSwitchBtn = makeMesh('lamp_foot_button', makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.024 * S, 0.014 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
  ], 12), matMetal);
  footSwitchBtn.position.set(0.045 * S, 0.026 * S, L.switchZ);
  animGroup.add(footSwitchBody, footSwitchBtn);

  const stemZ = L.baseZ - 0.02 * S;
  const stemStartY = plinthTopY + 0.03 * S;
  const archPts = [];
  const archRadii = [];
  const segRise = 4;
  for (let i = 0; i <= segRise; i++) {
    const t = i / segRise;
    const y = stemStartY + (L.stemTopStraightY - stemStartY) * t;
    archPts.push([0, y, stemZ]);
    archRadii.push(L.rStemBase - 0.002 * S * t);
  }
  const segArc = 14;
  const p0Y = L.stemTopStraightY, p0Z = stemZ;
  const p1Y = L.archPeakY + 0.24 * S, p1Z = stemZ + (L.tipZ - stemZ) * 0.24;
  const p2Y = L.archPeakY + 0.14 * S, p2Z = stemZ + (L.tipZ - stemZ) * 0.86;
  const p3Y = L.tipY, p3Z = L.tipZ;
  for (let i = 1; i <= segArc; i++) {
    const t = i / segArc;
    const u = 1 - t;
    const y = u * u * u * p0Y + 3 * u * u * t * p1Y + 3 * u * t * t * p2Y + t * t * t * p3Y;
    const z = u * u * u * p0Z + 3 * u * u * t * p1Z + 3 * u * t * t * p2Z + t * t * t * p3Z;
    archPts.push([0, y, z]);
    archRadii.push(L.rStemBase - 0.002 * S - (L.rStemBase - L.rStemTip - 0.002 * S) * t);
  }

  const archStem = markNamedPart(makeMesh('lamp_arch_stem', makeTaperedTube(archPts, archRadii, 28, 12), matMetal));
  animGroup.add(archStem);

  const collarGeo = makeLatheProfile([
    [0, -0.026 * S], [0.032 * S, -0.026 * S], [0.035 * S, -0.018 * S],
    [0.035 * S, 0.018 * S], [0.032 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const knobGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.014 * S, 0.014 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]], 8);
  const collarIndices = [3, 8, 13];
  for (let ci = 0; ci < collarIndices.length; ci++) {
    const idx = collarIndices[ci];
    const pPrev = archPts[Math.max(0, idx - 1)];
    const pCurr = archPts[idx];
    const pNext = archPts[Math.min(archPts.length - 1, idx + 1)];
    const tan = new THREE.Vector3(pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);

    const collar = makeMesh(`lamp_arch_collar_${ci + 1}`, collarGeo, matMetal);
    collar.position.set(pCurr[0], pCurr[1], pCurr[2]);
    collar.quaternion.copy(quat);
    const scaleC = 1.0 - ci * 0.14;
    collar.scale.set(scaleC, 1, scaleC);
    animGroup.add(collar);

    const thumb = makeMesh(`lamp_collar_knob_${ci + 1}`, knobGeo, matRubber);
    thumb.position.set(pCurr[0] + 0.028 * S * scaleC, pCurr[1], pCurr[2]);
    thumb.rotation.z = -Math.PI * 0.5;
    animGroup.add(thumb);
  }
  collarGeo.dispose(); knobGeo.dispose();

  const tipFinial = markNamedPart(makeMesh('lamp_tip_finial', makeLatheProfile([
    [0, -0.032 * S], [0.024 * S, -0.032 * S], [0.030 * S, -0.014 * S],
    [0.030 * S, 0.014 * S], [0.022 * S, 0.028 * S], [0, 0.032 * S]
  ], 12), matMetal));
  tipFinial.position.set(0, L.tipY, L.tipZ);
  animGroup.add(tipFinial);

  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', animGroup, [0, L.tipY - 0.022 * S, L.tipZ], {
    role: 'shade_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const shadeOff = makeOffsetGroup(shadePivot, 'shade_tilt_offset', { rot: [0.08, 0, 0] });

  const swivelNeck = makeMesh('lamp_shade_swivel_neck', makeLatheProfile([
    [0, -0.055 * S], [0.022 * S, -0.055 * S], [0.028 * S, -0.020 * S],
    [0.022 * S, 0.016 * S], [0, 0.018 * S]
  ], 12), matMetal);
  shadeOff.add(swivelNeck);

  const shadeCrown = markNamedPart(makeMesh('lamp_shade_crown', makeLatheProfile([
    [0, -0.095 * S], [0.085 * S, -0.095 * S], [0.085 * S, -0.052 * S],
    [0.072 * S, -0.038 * S], [0.044 * S, -0.034 * S], [0, -0.034 * S]
  ], 16), matMetal));
  shadeOff.add(shadeCrown);

  const ventRing = makeMesh('lamp_shade_vent_ring', makeLatheProfile([
    [0, -0.068 * S], [0.089 * S, -0.068 * S], [0.089 * S, -0.058 * S], [0, -0.058 * S]
  ], 16), matRubber);
  shadeOff.add(ventRing);

  const domeTopY = -0.078 * S;
  const domeBotY = domeTopY - L.shadeH;
  const domeGeo = makeLatheProfile([
    [0, domeTopY],
    [L.rShade * 0.36, domeTopY],
    [L.rShade * 0.68, domeTopY - L.shadeH * 0.16],
    [L.rShade * 0.92, domeTopY - L.shadeH * 0.48],
    [L.rShade, domeBotY + 0.022 * S],
    [L.rShade * 0.99, domeBotY],
    [L.rShade * 0.94, domeBotY],
    [L.rShade * 0.93, domeBotY + 0.024 * S],
    [L.rShade * 0.85, domeTopY - L.shadeH * 0.48],
    [L.rShade * 0.62, domeTopY - L.shadeH * 0.20],
    [L.rShade * 0.30, domeTopY - 0.014 * S],
    [0, domeTopY - 0.014 * S]
  ], 22);
  const domeMesh = markNamedPart(makeMesh('lamp_shade_dome', domeGeo, matShade));
  shadeOff.add(domeMesh);
  domeGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rShade * 0.975, 0.011 * S, 8, 24);
  const shadeRim = makeMesh('lamp_shade_rim', rimGeo, matMetal);
  shadeRim.rotation.x = Math.PI * 0.5;
  shadeRim.position.set(0, domeBotY + 0.004 * S, 0);
  shadeOff.add(shadeRim);
  rimGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shadeOff, [0, domeTopY - L.shadeH * 0.56, 0], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y']
  }));

  const bulbSocket = makeMesh('lamp_bulb_socket', makeLatheProfile([
    [0, 0.04 * S], [0.032 * S, 0.04 * S], [0.032 * S, 0.11 * S], [0, 0.11 * S]
  ], 10), matMetal);
  const bulbCore = markNamedPart(makeMesh('lamp_bulb_core', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false));
  const diffuserGlobe = markNamedPart(makeMesh('lamp_diffuser_globe', new THREE.SphereGeometry(0.098 * S, 14, 12), matGlass, false));
  corePivot.add(bulbSocket, bulbCore, diffuserGlobe);

  if (L.hasReadingTier) {
    const tierClamp = markNamedPart(makeMesh('lamp_tier_clamp', makeLatheProfile([
      [0, -0.045 * S], [0.038 * S, -0.045 * S], [0.042 * S, -0.030 * S],
      [0.042 * S, 0.030 * S], [0.038 * S, 0.045 * S], [0, 0.045 * S]
    ], 12), matMetal));
    tierClamp.position.set(0, L.trayY, stemZ);
    animGroup.add(tierClamp);

    const trayZ = stemZ + 0.24 * S;
    makeStrutBetween('lamp_tray_arm', [0, L.trayY - 0.015 * S, stemZ], [0, L.trayY + 0.035 * S, trayZ], 0.013 * S, matMetal, {
      parent: animGroup, embed: 0.016 * S
    });

    const trayMesh = markNamedPart(makeMesh('lamp_tray_top', makeLatheProfile([
      [0, 0], [L.rTray * 0.45, 0], [L.rTray * 0.96, 0.014 * S], [L.rTray, 0.032 * S],
      [L.rTray * 0.92, 0.034 * S], [L.rTray * 0.90, 0.022 * S], [0, 0.022 * S]
    ], 18), matWood));
    trayMesh.position.set(0, L.trayY + 0.025 * S, trayZ);
    animGroup.add(trayMesh);

    const trayRim = makeMesh('lamp_tray_rim', new THREE.TorusGeometry(L.rTray * 0.97, 0.006 * S, 8, 22), matMetal);
    trayRim.rotation.x = Math.PI * 0.5;
    trayRim.position.set(0, L.trayY + 0.056 * S, trayZ);
    animGroup.add(trayRim);

    const miniArmPts = [
      [0.025 * S, L.trayY + 0.015 * S, stemZ],
      [0.14 * S, L.trayY + 0.16 * S, stemZ + 0.05 * S],
      [0.24 * S, L.trayY + 0.27 * S, stemZ + 0.15 * S],
      [0.26 * S, L.trayY + 0.23 * S, stemZ + 0.20 * S]
    ];
    const miniArm = makeMesh('lamp_mini_arm', makeTaperedTube(miniArmPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.008 * S], 14, 8), matMetal);
    animGroup.add(miniArm);

    const miniShadeGeo = makeLatheProfile([
      [0, 0.045 * S], [0.024 * S, 0.045 * S], [0.068 * S, -0.052 * S],
      [0.060 * S, -0.052 * S], [0.020 * S, 0.035 * S], [0, 0.035 * S]
    ], 14);
    const miniShade = markNamedPart(makeMesh('lamp_mini_shade', miniShadeGeo, matShade));
    miniShade.position.set(0.265 * S, L.trayY + 0.20 * S, stemZ + 0.215 * S);
    miniShade.rotation.set(0.36, 0, 0.24);
    const miniBulb = makeMesh('lamp_mini_bulb', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
    miniBulb.position.set(0.270 * S, L.trayY + 0.185 * S, stemZ + 0.228 * S);
    animGroup.add(miniShade, miniBulb);
    miniShadeGeo.dispose();

    addSocket('top_stack', animGroup, [0, L.trayY + 0.048 * S, trayZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  } else {
    addSocket('top_stack', animGroup, [0, plinthTopY, L.baseZ + 0.075 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addSocket('interior_socket', corePivot, [0, -0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([basePad, plinthMesh, baseFlange], {
    name: 'col_lamp_base', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider([domeMesh, shadeCrown], {
    name: 'col_lamp_shade', type: 'sphere', parentNode: shadePivot, layer: 'prop'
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