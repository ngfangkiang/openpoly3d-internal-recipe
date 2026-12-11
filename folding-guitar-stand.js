// Asset: folding_guitar_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Pro Stage A-Frame Folding Guitar Stand with articulated rear frame, cam lock lever,
// optional telescoping neck yoke, side pick holder, foam cradle bumpers, and stage LED marker.

export const meta = {
  id: 'folding_guitar_stand',
  name: 'Folding Guitar Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_frame', 'instrument_cradle', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'guitar', 'stand', 'studio', 'instrument', 'folding'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Lower foam-padded cradle seat for resting an acoustic, electric, or bass guitar body',
    top_stack: 'Upper crown hub or neck yoke mount for clip-on tuners or instrument neck rest'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_stage',
      options: ['matte_stage', 'studio_walnut', 'chrome_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    hasNeckYoke: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Stage Stand',
      values: { colorway: 'matte_stage', accentColor: '', standWidth: 0.34, hasNeckYoke: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded A-Frame Compact',
      values: { colorway: 'matte_stage', accentColor: '', standWidth: 0.26, hasNeckYoke: false, foldAmount: 0.8, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Studio Walnut',
      values: { colorway: 'studio_walnut', accentColor: '', standWidth: 0.42, hasNeckYoke: true, foldAmount: 0.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Backstage Night Marker',
      values: { colorway: 'matte_stage', accentColor: '#00E5FF', standWidth: 0.36, hasNeckYoke: true, foldAmount: 0.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Vintage Chrome A-Frame',
      values: { colorway: 'chrome_vintage', accentColor: '#FF9E2C', standWidth: 0.38, hasNeckYoke: false, foldAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_guitar_amplifier',
    'studio_boom_mic_stand',
    'acoustic_guitar_case',
    'stage_pedalboard_rig'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_stage', 'studio_walnut', 'chrome_vintage'], 'matte_stage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.26, 0.42, 0.34);
  const hasNeckYoke = options.hasNeckYoke !== undefined ? Boolean(options.hasNeckYoke) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, standWidth, hasNeckYoke, foldAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    matte_stage: {
      frame: '#2E343E',
      rubber: '#1F2329',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      pickA: '#FF3B6B',
      pickB: '#2F6FD6',
      pickC: '#FF9E2C',
      glow: '#00E5FF',
      frameRough: 0.56,
      frameMetal: 0.22
    },
    studio_walnut: {
      frame: '#8A5A32',
      rubber: '#3C3028',
      metal: '#5A4B3E',
      brass: '#E2B455',
      pickA: '#FFF6E5',
      pickB: '#C93B4B',
      pickC: '#3B8C5A',
      glow: '#FF9E2C',
      frameRough: 0.72,
      frameMetal: 0.04
    },
    chrome_vintage: {
      frame: '#B8C4D0',
      rubber: '#8C2736',
      metal: '#3A414A',
      brass: '#E6B84C',
      pickA: '#2F6FD6',
      pickB: '#FFCA3A',
      pickC: '#FFF6E5',
      glow: '#FF9E2C',
      frameRough: 0.28,
      frameMetal: 0.54
    }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_stage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfWBot = standWidth * 0.5 * S;
  const halfWTop = standWidth * 0.33 * S;
  const footH = 0.036 * S;
  const hingeY = 0.44 * S;
  const frontFootZ = 0.145 * S;
  const hingeZ = -0.025 * S;
  const rearFootZ = -0.225 * S;
  const rTube = 0.0155 * S;
  const rFoam = 0.024 * S;
  const cradleT = 0.24;
  const cradleY = footH * 0.5 + (hingeY - footH * 0.5) * cradleT;
  const cradleX = halfWBot + (halfWTop - halfWBot) * cradleT;
  const cradleZ = frontFootZ + (hingeZ - frontFootZ) * cradleT;
  const cradleLen = 0.148 * S;
  const backBarT = 0.78;
  const backBarY = footH * 0.5 + (hingeY - footH * 0.5) * backBarT;
  const backBarX = halfWBot + (halfWTop - halfWBot) * backBarT;
  const backBarZ = frontFootZ + (hingeZ - frontFootZ) * backBarT;
  const maxFoldRad = 0.52;
  const neckYokeY = 0.78 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, halfWBot, halfWTop, footH, hingeY, frontFootZ, hingeZ, rearFootZ,
    rTube, rFoam, cradleT, cradleY, cradleX, cradleZ, cradleLen,
    backBarT, backBarY, backBarX, backBarZ, maxFoldRad, neckYokeY, smooth
  });

  const matFrame = makeMat('mat_stand_frame', colorway === 'studio_walnut' ? 'wood_natural' : 'primary_surface', {
    color: pal.frame,
    roughness: pal.frameRough,
    metalness: pal.frameMetal,
    hdrMetalness: colorway === 'chrome_vintage' ? 0.88 : 0.32
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPickA = makeMat('mat_stand_pick_a', 'cloth_accent', { color: pal.pickA, roughness: 0.36, metalness: 0.05 });
  const matPickB = makeMat('mat_stand_pick_b', 'cloth_accent', { color: pal.pickB, roughness: 0.36, metalness: 0.05 });
  const matPickC = makeMat('mat_stand_pick_c', 'cloth_accent', { color: pal.pickC, roughness: 0.36, metalness: 0.05 });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_stage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_frame) {
      matByName.mat_stand_frame.color.set(p.frame);
      setBasePbr(matByName.mat_stand_frame, {
        roughness: p.frameRough,
        metalness: p.frameMetal,
        hdrMetalness: applied.colorway === 'chrome_vintage' ? 0.88 : 0.32
      });
    }
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_pick_a) matByName.mat_stand_pick_a.color.set(p.pickA);
    if (matByName.mat_stand_pick_b) matByName.mat_stand_pick_b.color.set(p.pickB);
    if (matByName.mat_stand_pick_c) matByName.mat_stand_pick_c.color.set(p.pickC);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stand_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_stand_glow, gHex, 1.45);
    }
  });

  // Reusable watertight rubber foot cap & collar geometries
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.025 * S, 0.010 * S],
    [0.021 * S, L.footH],
    [0, L.footH]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.021 * S, -0.016 * S],
    [0.0225 * S, 0],
    [0.021 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 10);
  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rFoam * 0.96, 0],
    [L.rFoam * 0.96, 0.012 * S],
    [L.rFoam * 0.65, 0.022 * S],
    [0, 0.024 * S]
  ], 10);

  // 1. Front A-Frame Stationary Legs, Feet, and Cradle Arms
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    const foot = markNamedPart(makeMesh(`stand_foot_front_${tag}`, footGeo, matRubber));
    foot.position.set(sgn * L.halfWBot, 0, L.frontFootZ);
    animGroup.add(foot);

    const legPts = [
      [sgn * L.halfWBot, L.footH * 0.65, L.frontFootZ],
      [sgn * (L.halfWBot * 0.72 + L.halfWTop * 0.28), L.hingeY * 0.32, L.frontFootZ * 0.72 + L.hingeZ * 0.28],
      [sgn * (L.halfWBot * 0.30 + L.halfWTop * 0.70), L.hingeY * 0.72, L.frontFootZ * 0.30 + L.hingeZ * 0.70],
      [sgn * L.halfWTop, L.hingeY, L.hingeZ]
    ];
    const legGeo = makeTaperedTube(legPts, [L.rTube * 1.04, L.rTube, L.rTube * 0.96, L.rTube * 0.94], 14, 10, { capEnds: true });
    const legMesh = markNamedPart(makeMesh(`stand_front_leg_${tag}`, legGeo, matFrame));
    animGroup.add(legMesh);
    legGeo.dispose();

    const jointCollar = makeMesh(`stand_cradle_collar_${tag}`, collarGeo, matMetal);
    jointCollar.position.set(sgn * L.cradleX, L.cradleY, L.cradleZ);
    jointCollar.rotation.x = -0.34;
    animGroup.add(jointCollar);

    // Forward-projecting curved guitar cradle arm + upturned retention hook
    const cx = sgn * L.cradleX;
    const armPts = [
      [cx, L.cradleY, L.cradleZ - 0.010 * S],
      [cx, L.cradleY - 0.008 * S, L.cradleZ + L.cradleLen * 0.48],
      [cx, L.cradleY + 0.006 * S, L.cradleZ + L.cradleLen * 0.86],
      [cx, L.cradleY + 0.048 * S, L.cradleZ + L.cradleLen]
    ];
    const armGeo = makeTaperedTube(armPts, L.rTube * 0.86, 12, 10, { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`stand_cradle_arm_${tag}`, armGeo, matMetal));
    animGroup.add(armMesh);
    armGeo.dispose();

    // Thick neoprene foam sleeve wrapping cradle arm
    const foamPts = [
      [cx, L.cradleY - 0.004 * S, L.cradleZ + 0.022 * S],
      [cx, L.cradleY - 0.008 * S, L.cradleZ + L.cradleLen * 0.52],
      [cx, L.cradleY + 0.006 * S, L.cradleZ + L.cradleLen * 0.85],
      [cx, L.cradleY + 0.040 * S, L.cradleZ + L.cradleLen * 0.98]
    ];
    const foamGeo = makeTaperedTube(foamPts, [L.rFoam, L.rFoam * 1.04, L.rFoam, L.rFoam * 0.94], 12, 10, { capEnds: true });
    const foamMesh = markNamedPart(makeMesh(`stand_cradle_foam_${tag}`, foamGeo, matRubber));
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const tipCap = makeMesh(`stand_cradle_tip_${tag}`, capGeo, matBrass);
    tipCap.position.set(cx, L.cradleY + 0.042 * S, L.cradleZ + L.cradleLen * 0.98);
    tipCap.rotation.x = 0.28;
    animGroup.add(tipCap);
  }

  // Front lower structural crossbar & stage LED locator bar
  makeStrutBetween(
    'stand_front_crossbar',
    [-L.cradleX, L.cradleY, L.cradleZ],
    [L.cradleX, L.cradleY, L.cradleZ],
    L.rTube * 0.88,
    matFrame,
    { parent: animGroup, embed: 0.012 * S }
  );

  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleX * 0.72, 0.024 * S, 0.028 * S, 0.006 * S, 2, L.smooth));
  const ledHousing = makeMesh('stand_led_housing', ledHousingGeo, matMetal);
  ledHousing.position.set(0, L.cradleY, L.cradleZ + 0.008 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.cradleX * 0.56, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('stand_stage_led', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.cradleY, L.cradleZ + 0.022 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Upper front backrest bar + contoured soft foam cushion
  makeStrutBetween(
    'stand_backrest_bar',
    [-L.backBarX, L.backBarY, L.backBarZ],
    [L.backBarX, L.backBarY, L.backBarZ],
    L.rTube * 0.84,
    matFrame,
    { parent: animGroup, embed: 0.012 * S }
  );

  const backrestGeo = makeRoundedBox(L.backBarX * 1.48, 0.056 * S, 0.044 * S, 0.016 * S, 2, 2.25);
  const backrestPad = markNamedPart(makeMesh('stand_backrest_pad', backrestGeo, matRubber));
  backrestPad.position.set(0, L.backBarY, L.backBarZ + 0.014 * S);
  backrestPad.rotation.x = -0.34;
  animGroup.add(backrestPad);
  backrestGeo.dispose();

  // 2. Sculpted Top Crown Hinge Hub + Brand Badge Decal
  const crownW = L.halfWTop * 2.15;
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownW, 0.058 * S, 0.058 * S, 0.014 * S, 2, L.smooth));
  const crownHub = markNamedPart(makeMesh('stand_crown_hub', crownGeo, matMetal));
  crownHub.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(crownHub);
  crownGeo.dispose();

  const axleCapGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.010 * S],
    [0.020 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`stand_hinge_cap_${sgn > 0 ? 'l' : 'r'}`, axleCapGeo, matBrass);
    cap.position.set(sgn * (crownW * 0.5 - 0.002 * S), L.hingeY, L.hingeZ);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(cap);
  }
  axleCapGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_stand_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAGE PRO', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('stand_crown_badge', crownHub, matBadgeDecal, [crownW * 0.62, 0.030 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Rear Quick-Release Cam Lock Lever (`lever_pivot`) for Back 3/4 Detail & Hinge Rig
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY - 0.010 * S, L.hingeZ - 0.028 * S], {
    role: 'lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 0] },
    defaultOpenRatio: foldAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-foldAmount * 0.45, 0, 0] });
  const leverBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.044 * S, 0.006 * S, 2, L.smooth));
  const leverBody = makeMesh('stand_lock_lever', leverBodyGeo, matBrass);
  leverBody.position.set(0, 0, -0.018 * S);
  leverOff.add(leverBody);
  leverBodyGeo.dispose();

  // 4. Articulated Folding Rear A-Frame Leg Assembly (`rear_frame_pivot`)
  const rearFramePivot = markNamedPart(mountPivotAtLocal('rear_frame_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'fold_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-36, 0] },
    defaultOpenRatio: foldAmount
  }));
  const rearFrameOff = makeOffsetGroup(rearFramePivot, 'rear_frame_offset', {
    rot: [-foldAmount * L.maxFoldRad, 0, 0]
  });

  const rearRelZ = L.rearFootZ - L.hingeZ;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    // Hinge knuckle cheek connecting rear leg cleanly into crown hub
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.042 * S, 0.006 * S, 1, L.smooth));
    const cheek = makeMesh(`stand_rear_cheek_${tag}`, cheekGeo, matMetal);
    cheek.position.set(sgn * (L.halfWTop * 0.72), -0.012 * S, -0.010 * S);
    rearFrameOff.add(cheek);
    cheekGeo.dispose();

    const rearLegPts = [
      [sgn * (L.halfWTop * 0.72), -0.010 * S, -0.006 * S],
      [sgn * (L.halfWTop * 0.45 + L.halfWBot * 0.55), -L.hingeY * 0.52, rearRelZ * 0.52],
      [sgn * L.halfWBot, -L.hingeY + L.footH * 0.65, rearRelZ]
    ];
    const rearLegGeo = makeTaperedTube(rearLegPts, [L.rTube * 0.94, L.rTube, L.rTube * 1.04], 12, 10, { capEnds: true });
    const rearLeg = markNamedPart(makeMesh(`stand_rear_leg_${tag}`, rearLegGeo, matFrame));
    rearFrameOff.add(rearLeg);
    rearLegGeo.dispose();

    const rearFoot = markNamedPart(makeMesh(`stand_foot_rear_${tag}`, footGeo, matRubber));
    rearFoot.position.set(sgn * L.halfWBot, -L.hingeY, rearRelZ);
    rearFrameOff.add(rearFoot);
  }

  // Rear horizontal stabilizer bar & twin diagonal gusset stays
  const rearBarT = 0.52;
  const rearBarX = L.halfWTop * 0.72 * (1 - rearBarT) + L.halfWBot * rearBarT;
  const rearBarY = -L.hingeY * rearBarT;
  const rearBarZ = rearRelZ * rearBarT;
  makeStrutBetween(
    'stand_rear_crossbar',
    [-rearBarX, rearBarY, rearBarZ],
    [rearBarX, rearBarY, rearBarZ],
    L.rTube * 0.84,
    matFrame,
    { parent: rearFrameOff, embed: 0.012 * S }
  );
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `stand_rear_stay_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * rearBarX * 0.55, rearBarY, rearBarZ],
      [sgn * L.halfWTop * 0.45, -0.022 * S, -0.014 * S],
      L.rTube * 0.52,
      matMetal,
      { parent: rearFrameOff, embed: 0.010 * S }
    );
  }

  // 5. Asymmetric Stage Musician Detail: Side-Mounted Rubber Pick Holder + 3 Guitar Picks
  const pickT = 0.54;
  const pickX = L.halfWBot + (L.halfWTop - L.halfWBot) * pickT;
  const pickY = L.footH * 0.5 + (L.hingeY - L.footH * 0.5) * pickT;
  const pickZ = L.frontFootZ + (L.hingeZ - L.frontFootZ) * pickT;

  const holderGeo = makeRoundedBox(0.022 * S, 0.054 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  const pickHolder = markNamedPart(makeMesh('stand_pick_holder', holderGeo, matRubber));
  pickHolder.position.set(pickX + 0.016 * S, pickY, pickZ);
  pickHolder.rotation.x = -0.34;
  animGroup.add(pickHolder);
  holderGeo.dispose();

  const pickPts = [
    [0, -0.018 * S],
    [0.014 * S, 0.006 * S],
    [0.010 * S, 0.016 * S],
    [0, 0.018 * S],
    [-0.010 * S, 0.016 * S],
    [-0.014 * S, 0.006 * S]
  ];
  const pickGeo = makeBeveledExtrude(pickPts, 0.003 * S, 0.001 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const pickMats = [matPickA, matPickB, matPickC];
  for (let pi = 0; pi < 3; pi++) {
    const pMesh = makeMesh(`stand_guitar_pick_${pi + 1}`, pickGeo, pickMats[pi]);
    pMesh.position.set(pickX + 0.026 * S, pickY + (pi - 1) * 0.014 * S, pickZ + 0.004 * S);
    pMesh.rotation.set(-0.34, Math.PI * 0.5, -0.15 + pi * 0.14);
    animGroup.add(pMesh);
  }
  pickGeo.dispose();

  // 6. Optional Telescoping Neck Support Column & Foam-Padded Yoke (`hasNeckYoke`)
  if (hasNeckYoke) {
    const lowerTopY = L.hingeY + 0.16 * S;
    makeStrutBetween(
      'stand_neck_post_lower',
      [0, L.hingeY - 0.01 * S, L.hingeZ],
      [0, lowerTopY, L.hingeZ],
      L.rTube * 1.05,
      matFrame,
      { parent: animGroup, embed: 0.010 * S }
    );

    // Height-adjustment clutch collar + knurled tension knob on rear (-Z)
    const clutchGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.025 * S, 0.022 * S],
      [0.023 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 12);
    const clutch = markNamedPart(makeMesh('stand_neck_clutch', clutchGeo, matRubber));
    clutch.position.set(0, lowerTopY - 0.020 * S, L.hingeZ);
    animGroup.add(clutch);
    clutchGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0],
      [0.010 * S, 0.014 * S],
      [0.018 * S, 0.018 * S],
      [0.018 * S, 0.032 * S],
      [0, 0.034 * S]
    ], 10);
    const clutchKnob = makeMesh('stand_clutch_knob', knobGeo, matBrass);
    clutchKnob.position.set(0, lowerTopY + 0.002 * S, L.hingeZ - 0.018 * S);
    clutchKnob.rotation.x = -Math.PI * 0.5;
    animGroup.add(clutchKnob);
    knobGeo.dispose();

    makeStrutBetween(
      'stand_neck_post_upper',
      [0, lowerTopY + 0.010 * S, L.hingeZ],
      [0, L.neckYokeY, L.hingeZ],
      L.rTube * 0.78,
      matMetal,
      { parent: animGroup, embed: 0.010 * S }
    );

    const yokeHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.038 * S, 0.044 * S, 0.010 * S, 2, L.smooth));
    const yokeHub = markNamedPart(makeMesh('stand_neck_yoke_hub', yokeHubGeo, matMetal));
    yokeHub.position.set(0, L.neckYokeY, L.hingeZ + 0.008 * S);
    animGroup.add(yokeHub);
    yokeHubGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const yokePts = [
        [sgn * 0.014 * S, L.neckYokeY, L.hingeZ + 0.014 * S],
        [sgn * 0.040 * S, L.neckYokeY + 0.004 * S, L.hingeZ + 0.048 * S],
        [sgn * 0.042 * S, L.neckYokeY + 0.014 * S, L.hingeZ + 0.095 * S]
      ];
      const yokeGeo = makeTaperedTube(yokePts, L.rFoam * 0.68, 10, 10, { capEnds: true });
      const yokeArm = markNamedPart(makeMesh(`stand_neck_yoke_${tag}`, yokeGeo, matRubber));
      animGroup.add(yokeArm);
      yokeGeo.dispose();
    }

    // Flexible rubber safety retention strap spanning front of neck yoke
    const strapPts = [
      [-0.042 * S, L.neckYokeY + 0.014 * S, L.hingeZ + 0.092 * S],
      [0, L.neckYokeY + 0.016 * S, L.hingeZ + 0.106 * S],
      [0.042 * S, L.neckYokeY + 0.014 * S, L.hingeZ + 0.092 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.006 * S, 8, 8, { profile: 'strap', aspect: 1.5, capEnds: true });
    const safetyStrap = makeMesh('stand_neck_safety_strap', strapGeo, matBrass);
    animGroup.add(safetyStrap);
    strapGeo.dispose();
  }

  footGeo.dispose();
  collarGeo.dispose();
  capGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('slot_1', animGroup, [0, L.cradleY + 0.036 * S, L.cradleZ + L.cradleLen * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('top_stack', animGroup, [0, hasNeckYoke ? L.neckYokeY + 0.024 * S : L.hingeY + 0.032 * S, L.hingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_folding_guitar_stand',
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