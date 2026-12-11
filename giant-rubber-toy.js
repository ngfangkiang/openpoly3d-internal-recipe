// Asset: giant_rubber_toy | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Giant Squeaky Rubber Duck Toy (vinyl_chibi interactive prop, articulated head & wings)
// Rig: static_diorama + autonomous head_pivot, wing_l/r_pivot, core_pivot

export const meta = {
  id: 'giant_rubber_toy',
  name: 'Giant Rubber Duck Toy',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bouncy_obstacle', 'squeaky_trigger', 'customizable_colorway'],
  sceneTags: ['toy', 'rubber', 'duck', 'giant', 'minigame', 'casual', 'prop', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the rubber duck head for stacking hats, crowns, or small props',
    slot_1: 'Sculpted back saddle perch on the giant rubber toy for riders or pickups',
    slot_2: 'Front chest squeaker anchor for status VFX or game triggers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow',
      options: ['classic_yellow', 'bubblegum_pink', 'mint_splash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyChubbiness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasSwimRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrownAccessory: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Bath Duck',
      values: { colorway: 'classic_yellow', accentColor: '', bodyChubbiness: 1.0, hasSwimRing: true, hasCrownAccessory: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Squeaker',
      values: { colorway: 'mint_splash', accentColor: '', bodyChubbiness: 0.85, hasSwimRing: false, hasCrownAccessory: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Pool Champion',
      values: { colorway: 'classic_yellow', accentColor: '', bodyChubbiness: 1.2, hasSwimRing: true, hasCrownAccessory: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Neon Arcade Duck',
      values: { colorway: 'bubblegum_pink', accentColor: '#00E5FF', bodyChubbiness: 1.05, hasSwimRing: true, hasCrownAccessory: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bubblegum Crowned Toy',
      values: { colorway: 'bubblegum_pink', accentColor: '#FF9E2C', bodyChubbiness: 1.15, hasSwimRing: false, hasCrownAccessory: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_beach_ball_prop',
    'inflatable_bumper_ring',
    'toy_squeaker_mallet',
    'arcade_foam_block_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeVinylHead, evalVinylHeadPoint, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow', 'bubblegum_pink', 'mint_splash'], 'classic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyChubbiness = clamp(options.bodyChubbiness, 0.85, 1.25, 1.0);
  const hasSwimRing = options.hasSwimRing !== undefined ? Boolean(options.hasSwimRing) : true;
  const hasCrownAccessory = options.hasCrownAccessory !== undefined ? Boolean(options.hasCrownAccessory) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyChubbiness, hasSwimRing, hasCrownAccessory, nightMode, scale: scaleVal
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
    classic_yellow: {
      body: '#FFD23F',
      beak: '#FF7B29',
      ring: '#E84855',
      pad: '#3B6E9C',
      blush: '#FF8A80',
      iris: '#233044',
      core: '#00E5FF'
    },
    bubblegum_pink: {
      body: '#FF85B3',
      beak: '#FFB830',
      ring: '#3FA7D6',
      pad: '#564787',
      blush: '#FF5C8A',
      iris: '#2D2440',
      core: '#FF3B6B'
    },
    mint_splash: {
      body: '#6EE2B8',
      beak: '#FF8C42',
      ring: '#FF5E7E',
      pad: '#2C5E6B',
      blush: '#FF9E9E',
      iris: '#1F3A3D',
      core: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yellow;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const chub = bodyChubbiness;
  const padH = 0.08 * S;
  const padW = 1.42 * chub * S;
  const padD = 1.62 * S;
  const bodyHalfL = 0.82 * S;
  const bodyRx = 0.62 * chub * S;
  const bodyRy = 0.48 * S;
  const bodyMidY = padH + bodyRy * 0.94;
  const neckZ = 0.34 * S;
  const neckBaseY = padH + bodyRy * 1.62;
  const neckH = 0.16 * S;
  const headH = 0.86 * S;
  const headPivotY = neckBaseY + neckH * 0.72;
  const headPivotZ = neckZ + 0.04 * S;
  const rRingMajor = 0.76 * chub * S;
  const rRingTube = 0.175 * S;
  const ringY = padH + bodyRy * 0.74;
  const L = strictLayout({
    S, chub, padH, padW, padD, bodyHalfL, bodyRx, bodyRy, bodyMidY,
    neckZ, neckBaseY, neckH, headH, headPivotY, headPivotZ,
    rRingMajor, rRingTube, ringY
  });

  const matBody = makeMat('mat_rubber_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.16,
    aoMode: 'warm'
  });
  const matBeak = makeMat('mat_rubber_beak', 'secondary_trim', {
    color: pal.beak,
    roughness: 0.36,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.12,
    aoMode: 'warm'
  });
  const matRing = makeMat('mat_swim_ring', 'cloth_accent', {
    color: pal.ring,
    roughness: 0.54,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matCream = makeMat('mat_ring_stripe', 'secondary_trim', {
    color: '#FFF6E5',
    roughness: 0.48,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matPad = makeMat('mat_plinth_base', 'stone_mineral', {
    color: pal.pad,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.24,
    aoMode: 'cool'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBlush = makeMat('mat_rubber_blush', 'organic_skin', {
    color: pal.blush,
    roughness: 0.48,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matBubble = makeMat('mat_bubble_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.50,
    depthWrite: false
  });
  const matCore = makeMat('mat_squeak_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_rubber_body) matByName.mat_rubber_body.color.set(p.body);
    if (matByName.mat_rubber_beak) matByName.mat_rubber_beak.color.set(p.beak);
    if (matByName.mat_swim_ring) matByName.mat_swim_ring.color.set(p.ring);
    if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.pad);
    if (matByName.mat_rubber_blush) matByName.mat_rubber_blush.color.set(p.blush);
    if (matByName.mat_squeak_core) {
      matByName.mat_squeak_core.color.set(cHex);
      setDayEmissive(matByName.mat_squeak_core, cHex, 0.18);
      setNightEmissive(matByName.mat_squeak_core, cHex, 1.45);
    }
  });

  // 1. Non-slip rubber bath-mat base pad
  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.036 * S, { segments: 2, smoothness: 2.4, taper: 0.96 });
  const padMesh = markNamedPart(makeMesh('toy_base_pad', padGeo, matPad));
  padMesh.position.set(0, L.padH * 0.5, -0.02 * S);
  animGroup.add(padMesh);
  padGeo.dispose();

  const padRimGeo = makeRoundedBox(L.padW * 0.90, 0.022 * S, L.padD * 0.90, 0.012 * S, 1, 2.5);
  const padRim = makeMesh('toy_base_rim', padRimGeo, matCream);
  padRim.position.set(0, L.padH + 0.004 * S, -0.02 * S);
  animGroup.add(padRim);
  padRimGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.105 * S, 0.025 * S], [0.088 * S, 0.055 * S], [0, 0.060 * S]
  ], 12);
  for (const [bi, bx, bz] of [
    [1, -L.padW * 0.38, L.padD * 0.36],
    [2, L.padW * 0.38, L.padD * 0.36],
    [3, -L.padW * 0.38, -L.padD * 0.38],
    [4, L.padW * 0.38, -L.padD * 0.38]
  ]) {
    const bumper = makeMesh(`base_bumper_${bi}`, bumperGeo, matBeak);
    bumper.position.set(bx, L.padH * 0.35, bz);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 2. Primary sculpted rubber duck body (loft along +Z)
  const bodyPath = [
    [0, L.padH + L.bodyRy * 1.48, -L.bodyHalfL * 1.06],
    [0, L.padH + L.bodyRy * 1.12, -L.bodyHalfL * 0.72],
    [0, L.padH + L.bodyRy * 0.92, -L.bodyHalfL * 0.25],
    [0, L.padH + L.bodyRy * 0.92, L.bodyHalfL * 0.22],
    [0, L.padH + L.bodyRy * 1.02, L.bodyHalfL * 0.68],
    [0, L.padH + L.bodyRy * 1.08, L.bodyHalfL * 0.98]
  ];
  const bodyStations = [
    { t: 0.00, profile: 'circle', scaleX: 0.09 * chub * S, scaleY: 0.07 * S },
    { t: 0.14, profile: 'circle', scaleX: 0.32 * chub * S, scaleY: 0.26 * S },
    { t: 0.36, profile: 'circle', scaleX: L.bodyRx * 0.94, scaleY: L.bodyRy * 0.92 },
    { t: 0.58, profile: 'circle', scaleX: L.bodyRx * 1.02, scaleY: L.bodyRy * 0.98 },
    { t: 0.82, profile: 'circle', scaleX: L.bodyRx * 0.84, scaleY: L.bodyRy * 0.86 },
    { t: 0.94, profile: 'circle', scaleX: L.bodyRx * 0.48, scaleY: L.bodyRy * 0.52 },
    { t: 1.00, profile: 'circle', scaleX: 0.06 * chub * S, scaleY: 0.06 * S }
  ];
  const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
    tubularSeg: 22,
    radialSeg: 20,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('duck_rubber_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Upturned sculpted tail-feather curl for back_34 & top_down silhouette
  const tailTuftGeo = makeTaperedTube([
    [0, L.padH + L.bodyRy * 1.24, -L.bodyHalfL * 0.72],
    [0, L.padH + L.bodyRy * 1.56, -L.bodyHalfL * 1.02],
    [0, L.padH + L.bodyRy * 1.82, -L.bodyHalfL * 1.12]
  ], [0.22 * chub * S, 0.13 * chub * S, 0.035 * S], 10, 10, {
    profile: 'round',
    capEnds: true
  });
  const tailTuft = markNamedPart(makeMesh('duck_tail_curl', tailTuftGeo, matBody));
  animGroup.add(tailTuft);
  tailTuftGeo.dispose();

  // Subtle molded vinyl parting seam along spine
  const seamGeo = makeTaperedTube([
    [0, L.padH + L.bodyRy * 1.72, -L.bodyHalfL * 0.92],
    [0, L.padH + L.bodyRy * 1.76, -L.bodyHalfL * 0.35],
    [0, L.padH + L.bodyRy * 1.78, L.neckZ - 0.14 * S]
  ], [0.012 * S, 0.014 * S, 0.012 * S], 10, 6, { profile: 'round', capEnds: true });
  animGroup.add(makeMesh('duck_mold_seam', seamGeo, matBody, false));
  seamGeo.dispose();

  // 3. Chest medallion boss + circular arcade badge decal + squeaker core
  const chestBossGeo = makeLatheProfile([
    [0, 0], [0.165 * S, 0], [0.175 * S, 0.016 * S], [0.155 * S, 0.036 * S], [0, 0.038 * S]
  ], 18);
  const chestBoss = markNamedPart(makeMesh('chest_badge_boss', chestBossGeo, matCream));
  chestBoss.rotation.x = Math.PI / 2 - 0.18;
  chestBoss.position.set(0, L.padH + L.bodyRy * 1.02, L.bodyHalfL * 0.84);
  animGroup.add(chestBoss);
  chestBossGeo.dispose();

  const matChestDecal = makeCanvasDecal('mat_duck_chest_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = Math.min(w, h) * 0.45;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FF7B29';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E84855';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? rad * 0.62 : rad * 0.28;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01', cx, cy + 4, rad * 0.9);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.05 });

  mountSurfaceDecal('chest_star_decal', chestBoss, matChestDecal, [0.27 * S, 0.27 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: chestBoss
  });

  // Rear brass/rubber air-squeaker valve + core_pivot (back_34 focal detail)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.padH + L.bodyRy * 0.72, -L.bodyHalfL * 0.74], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const valveRingGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.125 * S, 0.025 * S], [0.105 * S, 0.055 * S], [0, 0.058 * S]
  ], 16);
  const valveRing = markNamedPart(makeMesh('rear_squeaker_valve', valveRingGeo, matBrass));
  valveRing.rotation.x = -Math.PI / 2 - 0.14;
  corePivot.add(valveRing);
  valveRingGeo.dispose();

  const squeakGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const squeakGem = makeMesh('squeaker_core_gem', squeakGemGeo, matCore, false);
  squeakGem.position.set(0, -0.01 * S, -0.055 * S);
  corePivot.add(squeakGem);
  squeakGemGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_duck_rear_stamp', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = Math.min(w, h) * 0.44;
    ctx2d.fillStyle = '#3B6E9C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFD23F';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SQUEAK', cx, cy, rad * 1.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.40, metalness: 0.08 });

  const rearPlateGeo = makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.115 * S, 0.012 * S], [0.10 * S, 0.022 * S], [0, 0.024 * S]
  ], 14);
  const rearPlate = makeMesh('rear_maker_stamp', rearPlateGeo, matCream);
  rearPlate.rotation.x = -Math.PI / 2;
  rearPlate.position.set(0.24 * chub * S, L.padH + L.bodyRy * 0.52, -L.bodyHalfL * 0.62);
  rearPlate.rotation.y = -0.35;
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('rear_stamp_decal', rearPlate, matRearDecal, [0.175 * S, 0.175 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: rearPlate
  });

  // 4. Articulated flapping rubber wings (wing_l_pivot, wing_r_pivot)
  const wingPts = [
    [0.24 * S, 0.14 * S],
    [0.06 * S, 0.22 * S],
    [-0.22 * S, 0.16 * S],
    [-0.36 * S, 0.02 * S],
    [-0.26 * S, -0.14 * S],
    [0.06 * S, -0.16 * S],
    [0.26 * S, -0.04 * S]
  ];
  const wingGeo = makeBeveledExtrude(wingPts, 0.11 * S, 0.032 * S, {
    axis: 'x',
    cornerRadius: 0.045 * S,
    bevelSegments: 2
  });
  const wingRibGeo = makeRoundedBox(0.035 * S, 0.048 * S, 0.24 * S, 0.014 * S, 1, 2.4);

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [
      sgn * (L.bodyRx * 0.88),
      L.bodyMidY + 0.08 * S,
      -0.02 * S
    ], {
      role: 'wing_flap',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z', 'y'],
      limitsDeg: side === 'l' ? { z: [-10, 42], y: [-18, 18] } : { z: [-42, 10], y: [-18, 18] }
    }));
    const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
      rot: [0.06, sgn * 0.12, sgn * 0.14]
    });

    const wingMesh = makeMesh(`duck_wing_${side}`, wingGeo, matBody);
    wingMesh.position.set(sgn * 0.02 * S, -0.03 * S, -0.05 * S);
    wingOffset.add(wingMesh);

    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const rib = makeMesh(`duck_wing_${side}_rib_${rIdx + 1}`, wingRibGeo, matBody);
      rib.position.set(sgn * (0.068 * S), (0.045 - rIdx * 0.058) * S, (-0.11 - rIdx * 0.032) * S);
      rib.rotation.x = 0.10 - rIdx * 0.08;
      wingOffset.add(rib);
    }
  }
  wingGeo.dispose();
  wingRibGeo.dispose();

  // 5. Sculpted neck collar + articulated head_pivot
  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.27 * chub * S, 0],
    [0.24 * chub * S, L.neckH * 0.45],
    [0.22 * S, L.neckH * 0.95],
    [0, L.neckH]
  ], 18);
  const neckMesh = markNamedPart(makeMesh('duck_neck_collar', neckGeo, matBody));
  neckMesh.position.set(0, L.neckBaseY - 0.04 * S, L.neckZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.headPivotY, L.headPivotZ], {
    role: 'head_bob',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_rest_offset', { rot: [0.04, 0, 0] });

  const headCenterY = L.headH * 0.44;
  const headGeo = makeVinylHead(L.headH, 20);
  const headMesh = markNamedPart(makeMesh('duck_rubber_head', headGeo, matBody));
  headMesh.position.set(0, headCenterY, 0);
  headOffset.add(headMesh);
  headGeo.dispose();

  // Wide sculpted upper & lower rubber duck bill
  const upperBillGeo = makeLoftSurface([
    [0, headCenterY - 0.05 * S, 0.24 * S],
    [0, headCenterY - 0.065 * S, 0.44 * S],
    [0, headCenterY - 0.052 * S, 0.62 * S],
    [0, headCenterY - 0.032 * S, 0.72 * S]
  ], [
    { t: 0.0, profile: 'circle', scaleX: 0.19 * S, scaleY: 0.088 * S },
    { t: 0.45, profile: 'circle', scaleX: 0.23 * S, scaleY: 0.072 * S },
    { t: 0.82, profile: 'circle', scaleX: 0.19 * S, scaleY: 0.050 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.05 * S, scaleY: 0.022 * S }
  ], {
    tubularSeg: 14,
    radialSeg: 14,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const upperBill = markNamedPart(makeMesh('duck_upper_bill', upperBillGeo, matBeak));
  headOffset.add(upperBill);
  upperBillGeo.dispose();

  const lowerBillGeo = makeLoftSurface([
    [0, headCenterY - 0.125 * S, 0.22 * S],
    [0, headCenterY - 0.135 * S, 0.42 * S],
    [0, headCenterY - 0.112 * S, 0.58 * S]
  ], [
    { t: 0.0, profile: 'circle', scaleX: 0.15 * S, scaleY: 0.052 * S },
    { t: 0.6, profile: 'circle', scaleX: 0.165 * S, scaleY: 0.042 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.045 * S, scaleY: 0.018 * S }
  ], {
    tubularSeg: 10,
    radialSeg: 12,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const lowerBill = markNamedPart(makeMesh('duck_lower_bill', lowerBillGeo, matBeak));
  headOffset.add(lowerBill);
  lowerBillGeo.dispose();

  // Glossy vinyl eyes, rosy cheeks & expressive eyebrows
  const rEye = 0.088 * S;
  const blushGeo = makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.3, scaleY: 0.72, scaleZ: 0.45, seed: 3 });
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const eyePos = evalVinylHeadPoint(L.headH, sgn * 32, 9, -0.010 * S);
    const eye = buildStylizedEye(`duck_eye_${side}`, {
      radius: rEye,
      irisColor: pal.iris,
      scleraColor: '#FFFFFF',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: true
    });
    eye.group.position.set(eyePos[0], headCenterY + eyePos[1], eyePos[2]);
    eye.group.rotation.y = sgn * 0.48;
    headOffset.add(eye.group);

    const blushPos = evalVinylHeadPoint(L.headH, sgn * 48, -11, -0.006 * S);
    const blush = makeMesh(`duck_cheek_${side}`, blushGeo, matBlush, false);
    blush.position.set(blushPos[0], headCenterY + blushPos[1], blushPos[2]);
    blush.rotation.y = sgn * 0.72;
    headOffset.add(blush);

    const b0 = evalVinylHeadPoint(L.headH, sgn * 22, 26, 0.008 * S);
    const b1 = evalVinylHeadPoint(L.headH, sgn * 34, 29, 0.008 * S);
    const b2 = evalVinylHeadPoint(L.headH, sgn * 44, 24, 0.008 * S);
    const browGeo = makeTaperedTube([
      [b0[0], headCenterY + b0[1], b0[2]],
      [b1[0], headCenterY + b1[1], b1[2]],
      [b2[0], headCenterY + b2[1], b2[2]]
    ], [0.018 * S, 0.022 * S, 0.014 * S], 8, 6, { capEnds: true });
    headOffset.add(makeMesh(`duck_brow_${side}`, browGeo, matBeak, false));
    browGeo.dispose();
  }
  blushGeo.dispose();

  // Sculpted 3-lock rubber crown cowlick tuft (high crown elevation >= 68 deg)
  for (const [ti, az, leanX, tuftH] of [[1, 180, 0.0, 0.16], [2, 145, 0.05, 0.13], [3, -145, -0.05, 0.12]]) {
    const rootPt = evalVinylHeadPoint(L.headH, az, 72, -0.02 * S);
    const tuftGeo = makeTaperedTube([
      [rootPt[0], headCenterY + rootPt[1], rootPt[2]],
      [rootPt[0] + leanX * S, headCenterY + rootPt[1] + tuftH * 0.65 * S, rootPt[2] - 0.06 * S],
      [rootPt[0] + leanX * 1.4 * S, headCenterY + rootPt[1] + tuftH * S, rootPt[2] - 0.14 * S]
    ], [0.048 * S, 0.036 * S, 0.014 * S], 8, 8, { capEnds: true });
    headOffset.add(makeMesh(`duck_crown_tuft_${ti}`, tuftGeo, matBody));
    tuftGeo.dispose();
  }

  // 6. Structure Knob 1: Striped inflatable swim ring + valve stem + side handles
  if (hasSwimRing) {
    const ringGeo = new THREE.TorusGeometry(L.rRingMajor, L.rRingTube, 14, 32);
    const ringMesh = markNamedPart(makeMesh('duck_swim_ring', ringGeo, matRing));
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.set(0, L.ringY, -0.02 * S);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const stripeGeo = new THREE.TorusGeometry(L.rRingTube + 0.008 * S, 0.028 * S, 8, 16);
    for (let si = 0; si < 6; si++) {
      const ang = (si * Math.PI * 2) / 6 + Math.PI / 6;
      const stripe = makeMesh(`swim_ring_stripe_${si + 1}`, stripeGeo, matCream);
      stripe.position.set(
        Math.cos(ang) * L.rRingMajor,
        L.ringY,
        -0.02 * S + Math.sin(ang) * L.rRingMajor
      );
      stripe.rotation.y = -ang;
      animGroup.add(stripe);
    }
    stripeGeo.dispose();

    const handleGeo = makeTaperedTube([
      [0, 0.0, -0.10 * S],
      [0.065 * S, 0.035 * S, -0.05 * S],
      [0.065 * S, 0.035 * S, 0.05 * S],
      [0, 0.0, 0.10 * S]
    ], [0.022 * S, 0.024 * S, 0.024 * S, 0.022 * S], 10, 8, { capEnds: true });
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const handle = makeMesh(`swim_ring_handle_${side}`, handleGeo, matCream);
      handle.position.set(sgn * (L.rRingMajor + L.rRingTube * 0.76), L.ringY + 0.06 * S, 0.02 * S);
      handle.rotation.y = sgn > 0 ? 0 : Math.PI;
      animGroup.add(handle);
    }
    handleGeo.dispose();

    const plugGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.032 * S], [0.044 * S, 0.045 * S], [0, 0.050 * S]
    ], 10);
    const plug = makeMesh('swim_ring_air_plug', plugGeo, matBrass);
    plug.position.set(-L.rRingMajor * 0.72, L.ringY + L.rRingTube * 0.85, -L.rRingMajor * 0.68);
    plug.rotation.set(-0.25, 0, 0.22);
    animGroup.add(plug);
    plugGeo.dispose();
  }

  // 7. Structure Knob 2: Asymmetric jaunty toy crown + bath bubble cluster
  if (hasCrownAccessory) {
    const crownBase = evalVinylHeadPoint(L.headH, 32, 64, -0.025 * S);
    const crownGroup = makeOffsetGroup(headOffset, 'toy_crown_offset', {
      pos: [crownBase[0], headCenterY + crownBase[1], crownBase[2]],
      rot: [0.14, 0.22, -0.26]
    });

    const crownBandGeo = makeLatheProfile([
      [0, 0], [0.155 * S, 0], [0.165 * S, 0.035 * S], [0.185 * S, 0.105 * S], [0.165 * S, 0.112 * S], [0, 0.085 * S]
    ], 16);
    const crownBand = markNamedPart(makeMesh('toy_crown_band', crownBandGeo, matBrass));
    crownGroup.add(crownBand);
    crownBandGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.022 * S, 0.095 * S], [0, 0.105 * S]
    ], 8));
    const pearlGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    for (let ci = 0; ci < 5; ci++) {
      const a = (ci * Math.PI * 2) / 5;
      const sx = Math.cos(a) * 0.158 * S;
      const sz = Math.sin(a) * 0.158 * S;
      const spike = makeMesh(`crown_spike_${ci + 1}`, spikeGeo, matBrass);
      spike.position.set(sx, 0.095 * S, sz);
      crownGroup.add(spike);

      const pearl = makeMesh(`crown_pearl_${ci + 1}`, pearlGeo, matCream);
      pearl.position.set(sx, 0.205 * S, sz);
      crownGroup.add(pearl);
    }
    spikeGeo.dispose();
    pearlGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    const crownGem = makeMesh('crown_front_gem', crownGemGeo, matCore, false);
    crownGem.position.set(0, 0.072 * S, 0.175 * S);
    crownGroup.add(crownGem);
    crownGemGeo.dispose();

    // Embedded glossy bath bubble cluster on rear-right base pad
    for (const [bi, bx, by, bz, rBub] of [
      [1, -L.padW * 0.34, L.padH + 0.085 * S, -L.padD * 0.24, 0.115 * S],
      [2, -L.padW * 0.24, L.padH + 0.055 * S, -L.padD * 0.32, 0.082 * S],
      [3, -L.padW * 0.32, L.padH + 0.175 * S, -L.padD * 0.28, 0.068 * S]
    ]) {
      const bubGeo = makeSmoothBlob(rBub, { wSeg: 12, hSeg: 10, amp: 0.02, seed: 10 + bi });
      const bub = makeMesh(`bath_bubble_${bi}`, bubGeo, matBubble, false);
      bub.position.set(bx, by, bz);
      bub.rotation.set((rand() - 0.5) * 0.1, (rand() - 0.5) * 0.1, 0);
      animGroup.add(bub);
      bubGeo.dispose();
    }
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', headOffset, [0, headCenterY + L.headH * 0.52, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.padH + L.bodyRy * 1.76, -0.18 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.padH + L.bodyRy * 1.04, L.bodyHalfL * 0.96], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([padMesh, bodyMesh], {
    name: 'col_rubber_toy_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headMesh, {
    name: 'col_rubber_toy_head',
    type: 'sphere',
    parentNode: headPivot,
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