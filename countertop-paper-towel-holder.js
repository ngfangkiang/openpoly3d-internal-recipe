// Asset: countertop_paper_towel_holder | Pack: interior | OpenPoly3D V1.0 Recipe
// Standing kitchen paper towel holder with turned plinth base, rotating quilted roll, and spring-loaded tension tear arm.

export const meta = {
  id: 'countertop_paper_towel_holder',
  name: 'Countertop Paper Towel Holder',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.14,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'rotatable_roll', 'articulated_tear_arm', 'customizable_colorway'],
  sceneTags: ['kitchen', 'interior', 'countertop', 'paper_towel', 'holder', 'wood', 'brass', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the spindle finial for stacking small kitchen charms or clips',
    slot_1: 'Center spindle roll mount for paper towel roll replacement or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_birch', 'matte_espresso']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollFullness: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.35,
      max: 1.0,
      step: 0.05
    },
    hasTopCarryRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Full Roll',
      values: { colorway: 'walnut_brass', accentColor: '', rollFullness: 0.85, hasTopCarryRing: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Nordic Low Roll',
      values: { colorway: 'nordic_birch', accentColor: '', rollFullness: 0.40, hasTopCarryRing: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Jumbo Kitchen Roll Open',
      values: { colorway: 'walnut_brass', accentColor: '', rollFullness: 1.0, hasTopCarryRing: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Espresso Night Counter',
      values: { colorway: 'matte_espresso', accentColor: '#FF9E2C', rollFullness: 0.75, hasTopCarryRing: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Finial Birch',
      values: { colorway: 'nordic_birch', accentColor: '#00E5FF', rollFullness: 0.90, hasTopCarryRing: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_wooden_knife_block',
    'ceramic_kitchen_utensil_crock',
    'countertop_spice_rack',
    'pour_over_coffee_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_birch', 'matte_espresso'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollFullness = clamp(options.rollFullness, 0.35, 1.0, 0.85);
  const hasTopCarryRing = options.hasTopCarryRing !== undefined ? Boolean(options.hasTopCarryRing) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollFullness, hasTopCarryRing, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_brass:   { wood: '#8B5A32', trim: '#D4A24C', darkMetal: '#3E4652', rubber: '#2E333B', paper: '#FFF6E5', kraft: '#B08456', glow: '#FF9E2C' },
    nordic_birch:   { wood: '#D8B98E', trim: '#B8C4D0', darkMetal: '#4A5260', rubber: '#3A414A', paper: '#F6F9FC', kraft: '#BA9164', glow: '#00E5FF' },
    matte_espresso: { wood: '#523624', trim: '#C99A5B', darkMetal: '#323842', rubber: '#262A32', paper: '#F5EAD6', kraft: '#9C7248', glow: '#FF7A45' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPad = 0.080 * S;
  const padH = 0.007 * S;
  const rBase = 0.088 * S;
  const baseTopY = 0.032 * S;
  const rSpindle = 0.0125 * S;
  const rCollar = 0.025 * S;
  const washerH = 0.004 * S;
  const rollBottomY = baseTopY + washerH;
  const rollH = 0.272 * S;
  const rollTopY = rollBottomY + rollH;
  const rCoreInner = 0.019 * S;
  const rCoreOuter = 0.0225 * S;
  const rRoll = (0.034 + 0.032 * rollFullness) * S;
  const spindleTopY = rollTopY + 0.028 * S;
  const finialTopY = hasTopCarryRing ? spindleTopY + 0.044 * S : spindleTopY + 0.018 * S;
  const armHingeX = rBase - 0.013 * S;
  const armHingeY = baseTopY + 0.012 * S;
  const armHingeZ = 0.020 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rPad, padH, rBase, baseTopY, rSpindle, rCollar, washerH,
    rollBottomY, rollH, rollTopY, rCoreInner, rCoreOuter, rRoll,
    spindleTopY, finialTopY, armHingeX, armHingeY, armHingeZ, smoothVal
  });

  const matWood = makeMat('mat_holder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_holder_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_holder_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_holder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_holder_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matKraft = makeMat('mat_holder_kraft', 'secondary_trim', {
    color: pal.kraft, roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matGlow = makeMat('mat_holder_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_holder_wood) matByName.mat_holder_wood.color.set(p.wood);
    if (matByName.mat_holder_trim) matByName.mat_holder_trim.color.set(p.trim);
    if (matByName.mat_holder_dark_metal) matByName.mat_holder_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_holder_rubber) matByName.mat_holder_rubber.color.set(p.rubber);
    if (matByName.mat_holder_paper) matByName.mat_holder_paper.color.set(p.paper);
    if (matByName.mat_holder_kraft) matByName.mat_holder_kraft.color.set(p.kraft);
    if (matByName.mat_holder_glow) {
      matByName.mat_holder_glow.color.set(g);
      setDayEmissive(matByName.mat_holder_glow, g, 0.14);
      setNightEmissive(matByName.mat_holder_glow, g, 1.35);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Weighted Countertop Plinth Base
  const padGeo = makeLatheProfile([
    [0, 0], [L.rPad, 0], [L.rPad + 0.002 * S, L.padH * 0.55], [L.rPad, L.padH], [0, L.padH]
  ], radialSeg);
  const padMesh = markNamedPart(makeMesh('holder_base_pad', padGeo, matRubber));
  animGroup.add(padMesh);
  padGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rPad + 0.003 * S, 0.0024 * S, 8, radialSeg);
  const glowRing = makeMesh('holder_base_glow_ring', glowRingGeo, matGlow, false);
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.padH + 0.0015 * S, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.padH],
    [L.rBase - 0.005 * S, L.padH],
    [L.rBase, L.padH + 0.005 * S],
    [L.rBase, L.baseTopY - 0.006 * S],
    [L.rBase - 0.006 * S, L.baseTopY],
    [L.rBase - 0.013 * S, L.baseTopY],
    [L.rBase - 0.016 * S, L.baseTopY - 0.0028 * S],
    [0, L.baseTopY - 0.0028 * S]
  ], radialSeg);
  const basePlinth = markNamedPart(makeMesh('holder_base_plinth', plinthGeo, matWood));
  animGroup.add(basePlinth);
  plinthGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [L.rBase - 0.002 * S, L.padH + 0.005 * S],
    [L.rBase + 0.0025 * S, L.padH + 0.007 * S],
    [L.rBase + 0.0025 * S, L.padH + 0.013 * S],
    [L.rBase - 0.002 * S, L.padH + 0.015 * S],
    [L.rBase - 0.002 * S, L.padH + 0.005 * S]
  ], radialSeg);
  const bezelMesh = markNamedPart(makeMesh('holder_base_bezel', bezelGeo, matTrim));
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  for (const [si, deg] of [[1, 45], [2, 135], [3, 225], [4, 315]]) {
    const rad = (deg * Math.PI) / 180;
    const stud = makeMesh(`holder_base_stud_${si}`, studGeo, matTrim);
    stud.position.set(Math.sin(rad) * (L.rBase + 0.0025 * S), L.padH + 0.010 * S, Math.cos(rad) * (L.rBase + 0.0025 * S));
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Front Maker's Plaque + 256px Decal (+Z) & Rear Counterweight Plate (-Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.007 * S, 0.0025 * S, 2, 2.5));
  const frontPlaque = markNamedPart(makeMesh('holder_front_plaque', plaqueGeo, matTrim));
  frontPlaque.position.set(0, L.padH + 0.012 * S, L.rBase + 0.002 * S);
  animGroup.add(frontPlaque);

  const rearPlate = markNamedPart(makeMesh('holder_rear_plate', plaqueGeo, matDarkMetal));
  rearPlate.position.set(0, L.padH + 0.012 * S, -(L.rBase + 0.0018 * S));
  animGroup.add(rearPlate);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_holder_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.28 });
  mountSurfaceDecal('holder_front_decal', frontPlaque, matPlaqueDecal, [0.036 * S, 0.010 * S], {
    face: '+z', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  // Low-Friction Turntable Washer under the Roll
  const washerGeo = makeLatheProfile([
    [0, L.baseTopY - 0.003 * S],
    [L.rBase - 0.018 * S, L.baseTopY - 0.003 * S],
    [L.rBase - 0.020 * S, L.rollBottomY],
    [0, L.rollBottomY]
  ], radialSeg);
  const washerMesh = markNamedPart(makeMesh('holder_roll_washer', washerGeo, matDarkMetal));
  animGroup.add(washerMesh);
  washerGeo.dispose();

  // 2. Center Spindle & Top Finial / Carry Ring
  const collarGeo = makeLatheProfile([
    [0, L.baseTopY - 0.004 * S],
    [L.rCollar, L.baseTopY - 0.004 * S],
    [L.rCollar * 0.88, L.baseTopY + 0.008 * S],
    [L.rSpindle + 0.004 * S, L.baseTopY + 0.018 * S],
    [0, L.baseTopY + 0.018 * S]
  ], lodSeg(16, 10));
  const spindleCollar = markNamedPart(makeMesh('holder_spindle_collar', collarGeo, matTrim));
  animGroup.add(spindleCollar);
  collarGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, L.baseTopY],
    [L.rSpindle, L.baseTopY],
    [L.rSpindle, L.rollTopY + 0.004 * S],
    [L.rSpindle * 0.92, L.spindleTopY],
    [0, L.spindleTopY]
  ], lodSeg(16, 10));
  const spindlePost = markNamedPart(makeMesh('holder_spindle_post', spindleGeo, matWood));
  animGroup.add(spindlePost);
  spindleGeo.dispose();

  const topCollarGeo = makeLatheProfile([
    [0, L.rollTopY + 0.005 * S],
    [L.rSpindle + 0.007 * S, L.rollTopY + 0.005 * S],
    [L.rSpindle + 0.009 * S, L.rollTopY + 0.011 * S],
    [L.rSpindle + 0.005 * S, L.rollTopY + 0.018 * S],
    [0, L.rollTopY + 0.018 * S]
  ], lodSeg(16, 10));
  const topCollar = markNamedPart(makeMesh('holder_top_collar', topCollarGeo, matTrim));
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.rollTopY + 0.016 * S],
    [L.rSpindle + 0.006 * S, L.rollTopY + 0.018 * S],
    [L.rSpindle + 0.011 * S, L.rollTopY + 0.028 * S],
    [L.rSpindle + 0.007 * S, L.rollTopY + 0.039 * S],
    [0.004 * S, L.rollTopY + 0.045 * S],
    [0, L.rollTopY + 0.046 * S]
  ], lodSeg(16, 10));
  const topFinial = markNamedPart(makeMesh('holder_top_finial', finialGeo, matTrim));
  animGroup.add(topFinial);
  finialGeo.dispose();

  if (hasTopCarryRing) {
    const loopPts = [];
    const loopR = 0.018 * S;
    const loopCY = L.rollTopY + 0.056 * S;
    for (let i = 0; i <= 12; i++) {
      const a = -Math.PI * 0.42 + (i / 12) * Math.PI * 1.84;
      loopPts.push([Math.cos(a) * loopR, loopCY + Math.sin(a) * loopR, 0]);
    }
    const carryLoopGeo = makeTaperedTube(loopPts, 0.0042 * S, lodSeg(16, 10), 8, { profile: 'round' });
    const carryLoop = markNamedPart(makeMesh('holder_carry_loop', carryLoopGeo, matTrim));
    animGroup.add(carryLoop);
    carryLoopGeo.dispose();

    const crownGemGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
    const crownGem = makeMesh('holder_crown_accent', crownGemGeo, matGlow, false);
    crownGem.position.set(0, L.rollTopY + 0.044 * S, 0);
    animGroup.add(crownGem);
    crownGemGeo.dispose();
  }

  // 3. Rotating Quilted Paper Towel Roll + Unrolling Sheet
  const rollPivot = markNamedPart(mountPivotAtLocal('roll_pivot', animGroup, [0, L.rollBottomY, 0], {
    role: 'roll_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const rollSpinOff = makeOffsetGroup(rollPivot, 'roll_spin_offset', { rot: [0, -openAmount * 0.45, 0] });

  const coreGeo = makeLatheProfile([
    [L.rCoreInner, 0],
    [L.rCoreOuter, 0],
    [L.rCoreOuter, L.rollH + 0.0025 * S],
    [L.rCoreInner, L.rollH + 0.0025 * S],
    [L.rCoreInner, 0]
  ], radialSeg);
  const coreMesh = markNamedPart(makeMesh('paper_roll_core', coreGeo, matKraft));
  rollSpinOff.add(coreMesh);
  coreGeo.dispose();

  const rollGeo = makeLatheProfile([
    [L.rCoreOuter, 0.001 * S],
    [L.rRoll - 0.004 * S, 0.001 * S],
    [L.rRoll, 0.006 * S],
    [L.rRoll, L.rollH - 0.006 * S],
    [L.rRoll - 0.004 * S, L.rollH],
    [L.rCoreOuter, L.rollH],
    [L.rCoreOuter, 0.001 * S]
  ], radialSeg);
  const rollMesh = markNamedPart(makeMesh('paper_roll_body', rollGeo, matPaper));
  rollSpinOff.add(rollMesh);
  rollGeo.dispose();

  // Concentric Paper Layer Rings on Top Face for Top-Down Detail
  for (const [ri, frac] of [[1, 0.28], [2, 0.56], [3, 0.82]]) {
    const rSpiral = L.rCoreOuter + (L.rRoll - L.rCoreOuter - 0.004 * S) * frac;
    const spiralGeo = new THREE.TorusGeometry(rSpiral, 0.0009 * S, 6, radialSeg);
    const spiral = makeMesh(`paper_roll_spiral_${ri}`, spiralGeo, matKraft, false);
    spiral.rotation.x = Math.PI * 0.5;
    spiral.position.set(0, L.rollH + 0.0006 * S, 0);
    rollSpinOff.add(spiral);
    spiralGeo.dispose();
  }

  // Sculpted Unrolling Paper Sheet Flap (Tangential Peel from Roll Surface)
  const peelLen = (0.036 + openAmount * 0.024) * S;
  const sheetThick = 0.0024 * S;
  const rStart = L.rRoll + 0.0016 * S;
  const outerCurve = [];
  const innerCurve = [];
  for (let i = 0; i <= 7; i++) {
    const u = i / 7;
    const ang = -0.35 + u * 0.65;
    const extraR = u * u * peelLen;
    const wave = Math.sin(u * Math.PI * 1.4) * 0.004 * S * u;
    const px = Math.cos(ang) * (rStart + extraR) + wave;
    const pz = Math.sin(ang) * (rStart + extraR) + u * 0.014 * S;
    outerCurve.push([px, pz]);
    innerCurve.unshift([px - Math.cos(ang) * sheetThick, pz - Math.sin(ang) * sheetThick]);
  }
  const sheetProfile = [...outerCurve, ...innerCurve];
  const sheetGeo = makeLoftSurface(
    [[0, 0.005 * S, 0], [0, L.rollH * 0.5, 0], [0, L.rollH - 0.005 * S, 0]],
    [
      { t: 0.0, profile: sheetProfile, scaleX: 1.0, scaleY: 1.0 },
      { t: 0.5, profile: sheetProfile, scaleX: 1.015, scaleY: 1.01 },
      { t: 1.0, profile: sheetProfile, scaleX: 0.995, scaleY: 1.0 }
    ],
    { tubularSeg: 8, radialSeg: sheetProfile.length, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  );
  const sheetFlap = markNamedPart(makeMesh('paper_sheet_flap', sheetGeo, matPaper));
  rollSpinOff.add(sheetFlap);
  sheetGeo.dispose();

  // 4. Articulated Spring-Loaded Tension Tear Arm (lever_pivot)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.026 * S, 0.004 * S, 2, L.smoothVal));
  const armBracket = markNamedPart(makeMesh('tear_arm_bracket', bracketGeo, matDarkMetal));
  armBracket.position.set(L.armHingeX, L.baseTopY + 0.005 * S, L.armHingeZ);
  animGroup.add(armBracket);
  bracketGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.5));
  for (const [ci, cz] of [['f', 0.011 * S], ['b', -0.011 * S]]) {
    const clevis = makeMesh(`tear_arm_clevis_${ci}`, clevisGeo, matTrim);
    clevis.position.set(L.armHingeX, L.armHingeY, L.armHingeZ + cz);
    animGroup.add(clevis);
  }
  clevisGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.015 * S], [0.0042 * S, -0.015 * S], [0.0042 * S, 0.015 * S], [0, 0.015 * S]
  ], 10);
  const hingePin = makeMesh('tear_arm_pin', pinGeo, matTrim);
  hingePin.rotation.x = Math.PI * 0.5;
  hingePin.position.set(L.armHingeX, L.armHingeY, L.armHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.armHingeX, L.armHingeY, L.armHingeZ], {
    role: 'tension_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-38, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -openAmount * 0.54] });

  const springHubGeo = makeLatheProfile([
    [0, -0.008 * S], [0.009 * S, -0.008 * S], [0.009 * S, 0.008 * S], [0, 0.008 * S]
  ], 12);
  const springHub = markNamedPart(makeMesh('tear_arm_spring_hub', springHubGeo, matDarkMetal));
  springHub.rotation.x = Math.PI * 0.5;
  leverOff.add(springHub);
  springHubGeo.dispose();

  const barInX = (L.rRoll + 0.008 * S) - L.armHingeX;
  const barTopY = L.rollTopY - L.armHingeY - 0.022 * S;
  const armPts = [
    [0, 0, 0],
    [barInX * 0.45, 0.026 * S, 0],
    [barInX, 0.056 * S, 0],
    [barInX, barTopY * 0.55, 0],
    [barInX, barTopY - 0.024 * S, 0],
    [barInX + 0.012 * S, barTopY, 0]
  ];
  const armBarGeo = makeTaperedTube(armPts, [0.0062 * S, 0.0056 * S, 0.0054 * S, 0.0052 * S, 0.0050 * S, 0.0046 * S], lodSeg(20, 12), 10, {
    profile: 'round'
  });
  const armBar = markNamedPart(makeMesh('tear_arm_bar', armBarGeo, matTrim));
  leverOff.add(armBar);
  armBarGeo.dispose();

  const padHBar = barTopY - 0.088 * S;
  const rubberPadGeo = makeRoundedBox(0.008 * S, padHBar, 0.014 * S, 0.003 * S, 2, 2.4);
  const rubberPad = markNamedPart(makeMesh('tear_arm_rubber_pad', rubberPadGeo, matRubber));
  rubberPad.position.set(barInX - 0.004 * S, 0.056 * S + padHBar * 0.5, 0);
  leverOff.add(rubberPad);
  rubberPadGeo.dispose();

  const bladeTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, padHBar + 0.012 * S, 0.006 * S, 0.0018 * S, 1, 2.6));
  const bladeTrim = makeMesh('tear_arm_blade_trim', bladeTrimGeo, matDarkMetal);
  bladeTrim.position.set(barInX + 0.004 * S, 0.056 * S + padHBar * 0.5, 0.004 * S);
  leverOff.add(bladeTrim);
  bladeTrimGeo.dispose();

  const thumbTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.5));
  const thumbTip = markNamedPart(makeMesh('tear_arm_thumb_tip', thumbTipGeo, matWood));
  thumbTip.position.set(barInX + 0.015 * S, barTopY + 0.006 * S, 0);
  thumbTip.rotation.z = -0.35;
  leverOff.add(thumbTip);
  thumbTipGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', rollSpinOff, [0, L.rollH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_holder_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(basePlinth, {
    name: 'col_holder_base',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}