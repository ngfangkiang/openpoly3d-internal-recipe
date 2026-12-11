// Asset: paper_carp_windsock | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional festival Koinobori bamboo pole with spinning brass yaguruma pinwheel,
// glowing chochin paper lantern, 5-color fukinagashi streamer, and skinned paper carp windsocks.

export const meta = {
  id: 'paper_carp_windsock',
  name: 'Paper Carp Windsock',
  pack: 'holiday',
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
  affordances: ['placeable_floor', 'wind_reactive', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['holiday', 'festival', 'koinobori', 'windsock', 'carp', 'lantern', 'japanese', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the golden kaitenkyu finial orb for weather or festival status VFX',
    slot_1: 'Corner ledge of the stone plinth for small festival offerings or handheld lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'festival_classic',
      options: ['festival_classic', 'sakura_spring', 'imperial_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.95,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    carpCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasStreamer: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Festival Koinobori Trio',
      values: { colorway: 'festival_classic', accentColor: '', poleHeight: 2.95, carpCount: 3, hasStreamer: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Garden Carp',
      values: { colorway: 'sakura_spring', accentColor: '', poleHeight: 2.40, carpCount: 1, hasStreamer: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Imperial Pole',
      values: { colorway: 'imperial_gold', accentColor: '', poleHeight: 3.60, carpCount: 3, hasStreamer: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Lantern Festival',
      values: { colorway: 'festival_classic', accentColor: '#FF9E2C', poleHeight: 3.10, carpCount: 2, hasStreamer: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Sakura Streamers',
      values: { colorway: 'sakura_spring', accentColor: '#FF6B9D', poleHeight: 2.70, carpCount: 2, hasStreamer: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'festival_paper_lantern_arch',
    'wooden_festival_taiko_drum',
    'painted_wooden_ema_rack',
    'bamboo_garden_fountain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    bindAutoSkinByAxis, registerJoint, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['festival_classic', 'sakura_spring', 'imperial_gold'], 'festival_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.40, 3.60, 2.95);
  const carpCount = clampInt(options.carpCount, 1, 3, 3);
  const hasStreamer = options.hasStreamer !== undefined ? Boolean(options.hasStreamer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, carpCount, hasStreamer, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    festival_classic: {
      carp1: '#263652',
      carp2: '#D93B3B',
      carp3: '#2E86C1',
      paperCream: '#FFF4DF',
      bamboo: '#C2954E',
      woodDark: '#5C3822',
      stone: '#7A828E',
      brass: '#E0AE42',
      rope: '#D9C29C',
      lantern: '#E54B3C',
      glow: '#FF9E2C'
    },
    sakura_spring: {
      carp1: '#5B3256',
      carp2: '#E86F88',
      carp3: '#48A886',
      paperCream: '#FFF5F7',
      bamboo: '#D2B274',
      woodDark: '#6E3F2E',
      stone: '#8D949E',
      brass: '#DFA36C',
      rope: '#E2D0BA',
      lantern: '#F27C96',
      glow: '#FFB085'
    },
    imperial_gold: {
      carp1: '#A8242E',
      carp2: '#E39C2B',
      carp3: '#267A6E',
      paperCream: '#FCF2D9',
      bamboo: '#A67638',
      woodDark: '#362824',
      stone: '#5E6570',
      brass: '#F0C04A',
      rope: '#D4B98C',
      lantern: '#C93232',
      glow: '#FFB833'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.festival_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const poleH = poleHeight * S;
  const plinthW = 0.56 * S;
  const plinthH = 0.20 * S;
  const plinthStepH = 0.08 * S;
  const rPoleBot = 0.044 * S;
  const rPoleTop = 0.025 * S;
  const poleTopY = plinthH + poleH;
  const rOrb = 0.082 * S;
  const orbY = poleTopY + 0.14 * S;
  const pinwheelY = poleTopY - 0.06 * S;
  const pinwheelZ = 0.115 * S;
  const rPinwheel = 0.185 * S;
  const lanternArmY = plinthH + poleH * 0.44;
  const lanternArmX = -0.34 * S;
  const rLantern = 0.115 * S;
  const lanternH = 0.25 * S;
  const vanePivotY = poleTopY - 0.22 * S;

  const L = strictLayout({
    S, poleH, plinthW, plinthH, plinthStepH,
    rPoleBot, rPoleTop, poleTopY, rOrb, orbY,
    pinwheelY, pinwheelZ, rPinwheel,
    lanternArmY, lanternArmX, rLantern, lanternH,
    vanePivotY, carpCount, hasStreamer
  });

  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03
  });
  const matBamboo = makeMat('mat_bamboo_pole', 'wood_natural', {
    color: pal.bamboo, roughness: 0.64, metalness: 0.03, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_rope_cord', 'secondary_trim', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matCarp1 = makeMat('mat_carp_1', 'cloth_accent', {
    color: pal.carp1, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCarp2 = makeMat('mat_carp_2', 'cloth_accent', {
    color: pal.carp2, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCarp3 = makeMat('mat_carp_3', 'cloth_accent', {
    color: pal.carp3, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPaperCream = makeMat('mat_paper_cream', 'cloth_accent', {
    color: pal.paperCream, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matThroatDark = makeMat('mat_throat_dark', 'secondary_trim', {
    color: '#1E1B24', roughness: 0.90, metalness: 0.0
  });
  const matEyeWhite = makeMat('mat_eye_white', 'organic_skin', {
    color: '#FFFDF8', roughness: 0.16, metalness: 0.04
  });
  const matEyePupil = makeMat('mat_eye_pupil', 'organic_skin', {
    color: '#14171F', roughness: 0.10, metalness: 0.12
  });
  const matLanternPaper = makeMat('mat_lantern_paper', 'emissive_core', {
    color: pal.lantern, roughness: 0.42, metalness: 0.02,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.24, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.festival_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_wood_dark) matByName.mat_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bamboo_pole) matByName.mat_bamboo_pole.color.set(p.bamboo);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_rope_cord) matByName.mat_rope_cord.color.set(p.rope);
    if (matByName.mat_carp_1) matByName.mat_carp_1.color.set(p.carp1);
    if (matByName.mat_carp_2) matByName.mat_carp_2.color.set(p.carp2);
    if (matByName.mat_carp_3) matByName.mat_carp_3.color.set(p.carp3);
    if (matByName.mat_paper_cream) matByName.mat_paper_cream.color.set(p.paperCream);
    if (matByName.mat_lantern_paper) {
      matByName.mat_lantern_paper.color.set(p.lantern);
      setDayEmissive(matByName.mat_lantern_paper, gHex, 0.12);
      setNightEmissive(matByName.mat_lantern_paper, gHex, 1.15);
    }
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // 1. Stone Plinth & Timber Anchor Base
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.028 * S, 2, 2.35, 0.92));
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.62, L.plinthStepH, L.plinthW * 0.62, 0.018 * S, 2, 2.4, 0.90));
  const collarMesh = markNamedPart(makeMesh('plinth_collar', collarGeo, matWoodDark));
  collarMesh.position.set(0, L.plinthH + L.plinthStepH * 0.5 - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.02 * S, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.05 * S, 0.22 * S], [0.02 * S, 0.22 * S]],
    0.042 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let bi = 0; bi < 4; bi++) {
    const ang = bi * Math.PI * 0.5;
    const brace = makeMesh(`pole_brace_${bi + 1}`, braceGeo, matWoodDark);
    brace.position.set(0, L.plinthH + L.plinthStepH - 0.014 * S, 0);
    brace.rotation.y = ang;
    animGroup.add(brace);

    const rDist = L.plinthW * 0.26;
    const rivet = makeMesh(`collar_rivet_${bi + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang + Math.PI * 0.25) * rDist, L.plinthH + L.plinthStepH * 0.48, Math.sin(ang + Math.PI * 0.25) * rDist);
    animGroup.add(rivet);
  }
  braceGeo.dispose();
  rivetGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_festival_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2B18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AE42';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = 'rgba(224,174,66,0.45)';
    ctx2d.lineWidth = 2;
    for (let wi = 0; wi < 5; wi++) {
      ctx2d.beginPath();
      ctx2d.arc(36 + wi * 46, h - 18, 22, Math.PI, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF4DF';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KOINOBORI', w * 0.5, h * 0.44, w - 40);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.18 });
  mountSurfaceDecal('plinth_festival_plaque', plinthMesh, matPlaqueDecal, [0.28 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Segmented Bamboo Pole with Sculpted Nodes & Brass Ferrules
  const polePts = [[0, 0.06 * S], [L.rPoleBot, 0.06 * S]];
  const segCount = 6;
  for (let si = 1; si <= segCount; si++) {
    const t = si / segCount;
    const ySeg = L.plinthH + L.poleH * t;
    const rHere = L.rPoleBot + (L.rPoleTop - L.rPoleBot) * t;
    polePts.push([rHere, ySeg - 0.016 * S]);
    polePts.push([rHere * 1.18, ySeg]);
    polePts.push([rHere * 0.98, ySeg + 0.014 * S]);
  }
  polePts.push([L.rPoleTop, L.poleTopY + 0.04 * S]);
  polePts.push([0, L.poleTopY + 0.04 * S]);
  const poleGeo = makeLatheProfile(polePts, lodSeg(14, 10));
  const poleMesh = markNamedPart(makeMesh('bamboo_pole', poleGeo, matBamboo));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0], [L.rPoleBot * 1.24, 0], [L.rPoleBot * 1.28, 0.04 * S],
    [L.rPoleBot * 1.18, 0.12 * S], [0, 0.12 * S]
  ], lodSeg(14, 10));
  const baseFerrule = makeMesh('pole_base_ferrule', ferruleGeo, matBrass);
  baseFerrule.position.set(0, L.plinthH + L.plinthStepH - 0.012 * S, 0);
  animGroup.add(baseFerrule);
  ferruleGeo.dispose();

  // 3. Apex Finial (Golden Kaitenkyu Orb + Spinning Yaguruma Brass Pinwheel)
  const capGeo = makeLatheProfile([
    [0, 0], [L.rPoleTop * 1.38, 0], [L.rPoleTop * 1.48, 0.03 * S],
    [L.rPoleTop * 1.15, 0.09 * S], [0, 0.09 * S]
  ], lodSeg(14, 10));
  const topCap = makeMesh('pole_top_ferrule', capGeo, matBrass);
  topCap.position.set(0, L.poleTopY - 0.02 * S, 0);
  animGroup.add(topCap);
  capGeo.dispose();

  makeStrutBetween('finial_stem', [0, L.poleTopY + 0.02 * S, 0], [0, L.orbY, 0], [0.012 * S, 0.010 * S], matBrass, {
    embed: 0.015 * S, parent: animGroup
  });

  const orbCoreGeo = new THREE.SphereGeometry(L.rOrb * 0.56, lodSeg(12, 8), lodSeg(10, 6));
  const orbCore = markNamedPart(makeMesh('finial_orb_core', orbCoreGeo, matLanternCore, false));
  orbCore.position.set(0, L.orbY, 0);
  animGroup.add(orbCore);
  orbCoreGeo.dispose();

  const orbRingGeo = new THREE.TorusGeometry(L.rOrb, 0.011 * S, 8, lodSeg(20, 14));
  for (let ri = 0; ri < 3; ri++) {
    const ring = makeMesh(`finial_orb_ring_${ri + 1}`, orbRingGeo, matBrass);
    ring.position.set(0, L.orbY, 0);
    if (ri === 0) ring.rotation.x = Math.PI * 0.5;
    else ring.rotation.y = (ri - 1) * Math.PI * 0.5;
    animGroup.add(ring);
  }
  orbRingGeo.dispose();

  makeStrutBetween('pinwheel_spindle', [0, L.pinwheelY, 0], [0, L.pinwheelY, L.pinwheelZ], [0.012 * S, 0.010 * S], matBrass, {
    embed: 0.018 * S, parent: animGroup
  });

  const pinwheelPivot = markNamedPart(mountPivotAtLocal('pinwheel_pivot', animGroup, [0, L.pinwheelY, L.pinwheelZ], {
    role: 'wind_pinwheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 26, spinAxis: 'z' }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.024 * S], [0.032 * S, -0.020 * S], [0.036 * S, 0], [0.024 * S, 0.028 * S], [0, 0.032 * S]
  ], 12);
  const pinwheelHub = makeMesh('pinwheel_hub', hubGeo, matBrass);
  pinwheelHub.rotation.x = Math.PI * 0.5;
  pinwheelPivot.add(pinwheelHub);
  hubGeo.dispose();

  const pinwheelRim = makeMesh('pinwheel_rim', new THREE.TorusGeometry(L.rPinwheel * 0.78, 0.008 * S, 8, lodSeg(22, 14)), matBrass);
  pinwheelPivot.add(pinwheelRim);

  const arrowBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.010 * S, 0.02 * S], [0.010 * S, 0.02 * S], [0.012 * S, L.rPinwheel * 0.72], [0.034 * S, L.rPinwheel * 0.68],
     [0, L.rPinwheel], [-0.034 * S, L.rPinwheel * 0.68], [-0.012 * S, L.rPinwheel * 0.72]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  for (let ai = 0; ai < 6; ai++) {
    const spoke = makeMesh(`pinwheel_vane_${ai + 1}`, arrowBladeGeo, matBrass);
    spoke.rotation.z = (ai / 6) * Math.PI * 2;
    pinwheelPivot.add(spoke);
  }
  arrowBladeGeo.dispose();

  // 4. Asymmetric Side-Mounted Glowing Chochin Paper Lantern
  const armPts = [
    [0.01 * S, L.lanternArmY, 0],
    [L.lanternArmX * 0.45, L.lanternArmY + 0.05 * S, 0.02 * S],
    [L.lanternArmX, L.lanternArmY + 0.03 * S, 0.03 * S]
  ];
  const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.018 * S, 0.014 * S], 10, 8, { capEnds: true });
  const lanternArm = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matWoodDark));
  animGroup.add(lanternArm);
  armGeo.dispose();

  makeStrutBetween('lantern_bracket_strut', [0, L.lanternArmY - 0.16 * S, 0], [L.lanternArmX * 0.56, L.lanternArmY + 0.03 * S, 0.02 * S], [0.012 * S, 0.011 * S], matWoodDark, {
    embed: 0.016 * S, parent: animGroup
  });

  const lanternTopY = L.lanternArmY - 0.055 * S;
  const lanternCenterY = lanternTopY - L.lanternH * 0.5;
  makeStrutBetween('lantern_hanger', [L.lanternArmX, L.lanternArmY + 0.03 * S, 0.03 * S], [L.lanternArmX, lanternTopY, 0.03 * S], 0.007 * S, matBrass, {
    embed: 0.014 * S, parent: animGroup
  });

  const lPts = [[0, -L.lanternH * 0.5]];
  const lRibs = 12;
  for (let li = 0; li <= lRibs; li++) {
    const t = li / lRibs;
    const yL = (t - 0.5) * L.lanternH;
    const env = Math.sin(t * Math.PI);
    const ribWave = 1.0 + 0.05 * Math.sin(t * Math.PI * 10);
    const rL = Math.max(L.rLantern * 0.42, L.rLantern * (0.42 + 0.58 * Math.pow(env, 0.65)) * ribWave);
    lPts.push([rL, yL]);
  }
  lPts.push([0, L.lanternH * 0.5]);
  const lanternGeo = makeLatheProfile(lPts, lodSeg(16, 12));
  const lanternBody = markNamedPart(makeMesh('chochin_lantern', lanternGeo, matLanternPaper));
  lanternBody.position.set(L.lanternArmX, lanternCenterY, 0.03 * S);
  lanternBody.rotation.z = (rand() - 0.5) * 0.05;
  animGroup.add(lanternBody);
  lanternGeo.dispose();

  const lCapGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.52, 0], [L.rLantern * 0.56, 0.022 * S], [0, 0.026 * S]
  ], 12);
  const lCapTop = makeMesh('lantern_cap_top', lCapGeo, matWoodDark);
  lCapTop.position.set(L.lanternArmX, lanternTopY - 0.008 * S, 0.03 * S);
  animGroup.add(lCapTop);
  const lCapBot = makeMesh('lantern_cap_bot', lCapGeo, matWoodDark);
  lCapBot.position.set(L.lanternArmX, lanternCenterY - L.lanternH * 0.5 - 0.016 * S, 0.03 * S);
  animGroup.add(lCapBot);
  lCapGeo.dispose();

  const tasselGeo = makeTaperedTube(
    [[0, 0, 0], [0.012 * S, -0.055 * S, 0], [0.024 * S, -0.11 * S, 0]],
    [0.010 * S, 0.016 * S, 0.006 * S], 8, 8, { capEnds: true }
  );
  const lanternTassel = makeMesh('lantern_tassel', tasselGeo, matBrass);
  lanternTassel.position.set(L.lanternArmX, lanternCenterY - L.lanternH * 0.5 - 0.012 * S, 0.03 * S);
  animGroup.add(lanternTassel);
  tasselGeo.dispose();

  // 5. Wind-Swivel Assembly (`vane_yaw_pivot` -> Streamer + 1..3 Paper Carps)
  const vanePivot = markNamedPart(mountPivotAtLocal('vane_yaw_pivot', animGroup, [0, L.vanePivotY, 0], {
    role: 'wind_vane',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const vaneOffset = makeOffsetGroup(vanePivot, 'vane_breeze_offset', { rot: [0, -0.18, 0] });

  const halyardLen = (L.hasStreamer ? 0.36 : 0.14) * S + L.carpCount * 0.44 * S;
  makeStrutBetween('halyard_line', [L.rPoleTop + 0.012 * S, 0.06 * S, 0], [L.rPoleBot + 0.016 * S, -halyardLen, 0], 0.006 * S, matRope, {
    embed: 0.010 * S, parent: vaneOffset
  });

  // Helper inside buildAsset: Sculpt a complete Paper Carp Windsock
  const buildPaperCarp = (idx, yLocal, carpLen, rMouth, matBody, isSkinnedHero) => {
    const swRing = makeMesh(`carp_${idx}_swivel_ring`, new THREE.TorusGeometry(L.rPoleTop * 1.45, 0.008 * S, 8, 14), matBrass);
    swRing.rotation.x = Math.PI * 0.5;
    swRing.position.set(0, yLocal, 0);
    vaneOffset.add(swRing);

    const startX = 0.15 * S;
    const carpAnchor = makeGroup(`carp_${idx}_anchor`);
    carpAnchor.position.set(startX, yLocal, 0);
    vaneOffset.add(carpAnchor);

    makeStrutBetween(`carp_${idx}_bridle_top`, [L.rPoleTop * 1.35, yLocal, 0], [startX, yLocal + rMouth * 0.92, 0], 0.005 * S, matRope, {
      embed: 0.014 * S, parent: vaneOffset
    });
    makeStrutBetween(`carp_${idx}_bridle_bot`, [L.rPoleTop * 1.35, yLocal, 0], [startX, yLocal - rMouth * 0.92, 0], 0.005 * S, matRope, {
      embed: 0.014 * S, parent: vaneOffset
    });

    const waveAmp = 0.048 * S * (idx % 2 === 0 ? -1 : 1);
    const droop = -0.095 * S;
    const pathPts = [];
    const nPts = 7;
    for (let pi = 0; pi < nPts; pi++) {
      const u = pi / (nPts - 1);
      const px = u * carpLen;
      const py = droop * u * u + Math.sin(u * Math.PI * 1.4) * 0.022 * S;
      const pz = Math.sin(u * Math.PI * 1.8) * waveAmp * u;
      pathPts.push([px, py, pz]);
    }

    const stations = [
      { t: 0.00, profile: 'circle', scaleX: rMouth * 1.04, scaleY: rMouth * 0.92 },
      { t: 0.16, profile: 'circle', scaleX: rMouth * 1.26, scaleY: rMouth * 1.02 },
      { t: 0.38, profile: 'circle', scaleX: rMouth * 1.20, scaleY: rMouth * 0.94 },
      { t: 0.68, profile: 'circle', scaleX: rMouth * 0.84, scaleY: rMouth * 0.64 },
      { t: 0.90, profile: 'circle', scaleX: rMouth * 0.48, scaleY: rMouth * 0.34 },
      { t: 1.00, profile: 'circle', scaleX: rMouth * 0.34, scaleY: rMouth * 0.22 }
    ];

    const bodyGeo = makeLoftSurface(pathPts, stations, {
      tubularSeg: lodSeg(16, 10),
      radialSeg: lodSeg(14, 10),
      normalHint: [0, 1, 0],
      binormalHint: [0, 0, 1],
      smoothCapNormals: true
    });

    const evalPath = (u) => {
      const px = u * carpLen;
      const py = droop * u * u + Math.sin(u * Math.PI * 1.4) * 0.022 * S;
      const pz = Math.sin(u * Math.PI * 1.8) * waveAmp * u;
      return [px, py, pz];
    };

    let headHost = carpAnchor;
    let midHost = carpAnchor;
    let tailHost = carpAnchor;
    let headOff = [0, 0, 0];
    let midOff = [0, 0, 0];
    let tailOff = [0, 0, 0];

    if (isSkinnedHero) {
      const rig = bindAutoSkinByAxis('carp_hero_body', bodyGeo, matBody, {
        boneCount: 3,
        bonePrefix: 'carp_hero',
        axis: 'x',
        pinRoot: true,
        parent: carpAnchor
      });
      markNamedPart(rig.mesh);
      const boneOrigins = [];
      let cx = 0; let cy = 0; let cz = 0;
      for (let bi = 0; bi < rig.bones.length; bi++) {
        const b = rig.bones[bi];
        cx += b.position.x; cy += b.position.y; cz += b.position.z;
        boneOrigins.push([cx, cy, cz]);
        registerJoint(b, {
          role: 'cloth_chain',
          kind: 'skinned_bone',
          order: 'XYZ',
          axes: ['y', 'z'],
          limitsDeg: { y: [-24, 24], z: [-14, 14] }
        });
      }
      headHost = rig.bones[0];
      headOff = boneOrigins[0];
      midHost = rig.bones[1];
      midOff = boneOrigins[1];
      tailHost = rig.bones[2];
      tailOff = boneOrigins[2];
    } else {
      const bodyMesh = markNamedPart(makeMesh(`carp_${idx}_body`, bodyGeo, matBody));
      carpAnchor.add(bodyMesh);
    }
    bodyGeo.dispose();

    const mountOn = (host, off, mesh, pos) => {
      mesh.position.set(pos[0] - off[0], pos[1] - off[1], pos[2] - off[2]);
      host.add(mesh);
      return mesh;
    };

    // Mouth Hoop + Dark Recessed Throat
    const mouthHoop = makeMesh(`carp_${idx}_mouth_hoop`, new THREE.TorusGeometry(rMouth, 0.011 * S, 8, lodSeg(16, 12)), matPaperCream);
    mouthHoop.rotation.y = Math.PI * 0.5;
    mountOn(headHost, headOff, mouthHoop, [0, 0, 0]);

    const throatDisk = makeMesh(`carp_${idx}_throat`, new THREE.CylinderGeometry(rMouth * 0.90, rMouth * 0.90, 0.012 * S, 12), matThroatDark, false);
    throatDisk.rotation.z = Math.PI * 0.5;
    mountOn(headHost, headOff, throatDisk, [0.008 * S, 0, 0]);

    // Gill Collar & Scalloped Cream Scale Bands
    for (const [bIdx, uBand, bRadiusScale, bMat] of [
      [1, 0.20, 1.08, matPaperCream],
      [2, 0.42, 1.02, matPaperCream],
      [3, 0.64, 0.78, matBrass]
    ]) {
      const bp = evalPath(uBand);
      const bandRing = makeMesh(`carp_${idx}_band_${bIdx}`, new THREE.TorusGeometry(rMouth * bRadiusScale, 0.009 * S, 8, lodSeg(16, 12)), bMat);
      bandRing.rotation.y = Math.PI * 0.5;
      bandRing.scale.set(0.86, 1.12, 1.0);
      mountOn(bIdx === 1 ? headHost : midHost, bIdx === 1 ? headOff : midOff, bandRing, bp);
    }

    // Expressive Chunky Vinyl-Paper Eyes (Both Flanks +Z and -Z)
    const eyePos = evalPath(0.11);
    const rEye = rMouth * 0.34;
    const eyeScleraGeo = new THREE.SphereGeometry(rEye, 10, 8);
    const eyePupilGeo = new THREE.SphereGeometry(rEye * 0.56, 8, 6);
    for (const sz of [-1, 1]) {
      const zSide = eyePos[2] + sz * (rMouth * 0.88);
      const sclera = makeMesh(`carp_${idx}_eye_w_${sz > 0 ? 'f' : 'b'}`, eyeScleraGeo, matEyeWhite);
      sclera.scale.set(1.0, 1.0, 0.48);
      mountOn(headHost, headOff, sclera, [eyePos[0], eyePos[1] + rMouth * 0.24, zSide]);

      const pupil = makeMesh(`carp_${idx}_eye_p_${sz > 0 ? 'f' : 'b'}`, eyePupilGeo, matEyePupil, false);
      pupil.scale.set(1.0, 1.0, 0.42);
      mountOn(headHost, headOff, pupil, [eyePos[0] - rEye * 0.14, eyePos[1] + rMouth * 0.24, zSide + sz * rEye * 0.38]);
    }
    eyeScleraGeo.dispose();
    eyePupilGeo.dispose();

    // Dorsal Fin
    const dPos = evalPath(0.42);
    const dorsalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-carpLen * 0.16, -0.015 * S], [carpLen * 0.18, -0.015 * S], [carpLen * 0.24, rMouth * 0.78], [-carpLen * 0.08, rMouth * 0.88]],
      0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const dorsalFin = makeMesh(`carp_${idx}_dorsal_fin`, dorsalGeo, matPaperCream);
    mountOn(midHost, midOff, dorsalFin, [dPos[0], dPos[1] + rMouth * 1.04, dPos[2]]);
    dorsalGeo.dispose();

    // Paired Pectoral Fins (+Z and -Z)
    const pPos = evalPath(0.28);
    const pecGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [carpLen * 0.18, 0.02 * S], [carpLen * 0.14, rMouth * 0.95], [-0.02 * S, rMouth * 0.55]],
      0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    for (const sz of [-1, 1]) {
      const pec = makeMesh(`carp_${idx}_pec_${sz > 0 ? 'f' : 'b'}`, pecGeo, matPaperCream);
      pec.rotation.x = sz * 0.45;
      if (sz < 0) pec.rotation.z = 0.08;
      else pec.rotation.z = -0.08;
      pec.scale.set(1, 1, sz);
      mountOn(headHost, headOff, pec, [pPos[0], pPos[1] - rMouth * 0.45, pPos[2] + sz * rMouth * 0.76]);
    }
    pecGeo.dispose();

    // Forked Swallowtail Caudal Fin
    const tPos = evalPath(0.98);
    const tailLen = carpLen * 0.28;
    const tailH = rMouth * 1.38;
    const tailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.02 * S, -rMouth * 0.34], [tailLen, -tailH], [tailLen * 0.52, 0], [tailLen, tailH], [-0.02 * S, rMouth * 0.34]],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const tailFin = makeMesh(`carp_${idx}_tail_fin`, tailGeo, matBody);
    mountOn(tailHost, tailOff, tailFin, [tPos[0], tPos[1], tPos[2]]);
    tailGeo.dispose();
  };

  let curY = 0;

  // Optional 5-Color Fukinagashi Festival Streamer at Top
  if (L.hasStreamer) {
    const stRing = makeMesh('streamer_swivel_ring', new THREE.TorusGeometry(L.rPoleTop * 1.42, 0.008 * S, 8, 14), matBrass);
    stRing.rotation.x = Math.PI * 0.5;
    stRing.position.set(0, curY, 0);
    vaneOffset.add(stRing);

    const stStartX = 0.14 * S;
    const rStMouth = 0.075 * S;
    makeStrutBetween('streamer_bridle_top', [L.rPoleTop * 1.35, curY, 0], [stStartX, curY + rStMouth * 0.9, 0], 0.0045 * S, matRope, {
      embed: 0.012 * S, parent: vaneOffset
    });
    makeStrutBetween('streamer_bridle_bot', [L.rPoleTop * 1.35, curY, 0], [stStartX, curY - rStMouth * 0.9, 0], 0.0045 * S, matRope, {
      embed: 0.012 * S, parent: vaneOffset
    });

    const stHoop = makeMesh('streamer_mouth_hoop', new THREE.TorusGeometry(rStMouth, 0.009 * S, 8, 14), matBrass);
    stHoop.rotation.y = Math.PI * 0.5;
    stHoop.position.set(stStartX, curY, 0);
    vaneOffset.add(stHoop);

    const stSleeveGeo = makeLoftSurface(
      [[stStartX, curY, 0], [stStartX + 0.16 * S, curY - 0.015 * S, 0.01 * S], [stStartX + 0.34 * S, curY - 0.045 * S, -0.01 * S]],
      [
        { t: 0, profile: 'circle', scaleX: rStMouth * 1.02, scaleY: rStMouth * 0.96 },
        { t: 0.5, profile: 'circle', scaleX: rStMouth * 0.92, scaleY: rStMouth * 0.86 },
        { t: 1, profile: 'circle', scaleX: rStMouth * 0.78, scaleY: rStMouth * 0.72 }
      ],
      { tubularSeg: 10, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const stSleeve = markNamedPart(makeMesh('fukinagashi_sleeve', stSleeveGeo, matPaperCream));
    vaneOffset.add(stSleeve);
    stSleeveGeo.dispose();

    const ribbonMats = [matCarp1, matCarp2, matCarp3, matBrass];
    for (let ri = 0; ri < 4; ri++) {
      const ang = (ri / 4) * Math.PI * 2 + 0.4;
      const ry0 = curY - 0.042 * S + Math.sin(ang) * rStMouth * 0.65;
      const rz0 = -0.01 * S + Math.cos(ang) * rStMouth * 0.65;
      const rPts = [
        [stStartX + 0.32 * S, ry0, rz0],
        [stStartX + 0.58 * S, ry0 - 0.04 * S, rz0 + 0.03 * S * (ri % 2 === 0 ? 1 : -1)],
        [stStartX + 0.86 * S, ry0 - 0.11 * S, rz0 - 0.02 * S * (ri % 2 === 0 ? 1 : -1)]
      ];
      const rGeo = makeTaperedTube(rPts, [0.018 * S, 0.016 * S, 0.008 * S], 10, 6, {
        profile: 'ribbon', aspect: 0.35, capEnds: true
      });
      const rMesh = makeMesh(`streamer_tail_${ri + 1}`, rGeo, ribbonMats[ri]);
      vaneOffset.add(rMesh);
      rGeo.dispose();
    }
    curY -= 0.34 * S;
  }

  // Build 1 to 3 Paper Carp Windsocks (Largest Magoi on top, descending sizes below)
  const carpSpecs = [
    { len: 1.06 * S, rMouth: 0.135 * S, mat: matCarp1, stepY: 0.48 * S },
    { len: 0.88 * S, rMouth: 0.112 * S, mat: matCarp2, stepY: 0.42 * S },
    { len: 0.72 * S, rMouth: 0.092 * S, mat: matCarp3, stepY: 0.36 * S }
  ];
  for (let ci = 0; ci < L.carpCount; ci++) {
    const spec = carpSpecs[ci];
    buildPaperCarp(ci + 1, curY, spec.len, spec.rMouth, spec.mat, ci === 0);
    curY -= spec.stepY;
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.orbY + L.rOrb, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.30, L.plinthH, L.plinthW * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, poleMesh, lanternBody], {
    name: 'col_windsock_pole',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(vaneOffset, {
    name: 'col_carp_streamers',
    type: 'box',
    parentNode: vanePivot,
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