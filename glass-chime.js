// Asset: glass_chime | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama (hybrid sway + skinned tassel)
// Proportions: Artisan tabletop/veranda wooden arch stand + hand-blown glass furin bell + wish card

export const meta = {
  id: 'glass_chime',
  name: 'Artisan Glass Wind Chime',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_prop', 'wind_reactive', 'customizable_colorway'],
  sceneTags: ['holiday', 'summer', 'chime', 'furin', 'glass', 'cozy', 'garden', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front wooden plinth deck for placing a small incense holder, charm, or teacup',
    slot_1: 'Center of the glass chime clapper for attaching acoustic ring or firefly sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'summer_aqua',
      options: ['summer_aqua', 'sakura_blush', 'indigo_night']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.21,
      min: 0.16,
      max: 0.28,
      step: 0.01
    },
    hasSideBells: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    breezeSway: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Summer Aqua Furin',
      values: { colorway: 'summer_aqua', accentColor: '', bellWidth: 0.21, hasSideBells: true, breezeSway: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Sakura Chime',
      values: { colorway: 'sakura_blush', accentColor: '', bellWidth: 0.16, hasSideBells: false, breezeSway: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Festival Chime',
      values: { colorway: 'summer_aqua', accentColor: '#FF9E2C', bellWidth: 0.28, hasSideBells: true, breezeSway: 0.45, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Starlight Indigo Chime',
      values: { colorway: 'indigo_night', accentColor: '#00E5FF', bellWidth: 0.22, hasSideBells: true, breezeSway: 0.30, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Breezy Wide Sakura Bell',
      values: { colorway: 'sakura_blush', accentColor: '#FF3B6B', bellWidth: 0.25, hasSideBells: false, breezeSway: 0.65, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'paper_festival_lantern',
    'bamboo_garden_fountain',
    'ceramic_incense_burner',
    'wooden_wish_plaque'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeSkinnedTube,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['summer_aqua', 'sakura_blush', 'indigo_night'], 'summer_aqua');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellWidth = clamp(options.bellWidth, 0.16, 0.28, 0.21);
  const hasSideBells = options.hasSideBells !== undefined ? Boolean(options.hasSideBells) : true;
  const breezeSway = clamp(options.breezeSway, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellWidth, hasSideBells, breezeSway, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    summer_aqua:  { wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', glass: '#7FD8F5', cord: '#C93B4B', paper: '#FFF6E5', motif: '#1E88E5', glow: '#FF9E2C' },
    sakura_blush: { wood: '#B8895C', woodDark: '#7D5434', brass: '#E0AE72', glass: '#FFB3C6', cord: '#D64B7A', paper: '#FFF2F6', motif: '#E85D88', glow: '#FF6B9D' },
    indigo_night: { wood: '#5E4230', woodDark: '#3A281E', brass: '#C2CDD8', glass: '#5C8CE6', cord: '#D4A24C', paper: '#F2F5FA', motif: '#2C498D', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.summer_aqua;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBell = bellWidth * 0.5 * S;
  const bellH = bellWidth * 0.90 * S;
  const wallT = 0.008 * S;
  const rMiniBell = 0.044 * S;
  const miniBellH = 0.088 * S;
  const sideOffsetX = rBell + rMiniBell + 0.055 * S;

  const footH = 0.024 * S;
  const plinthH = 0.042 * S;
  const inlayH = 0.010 * S;
  const plinthTopY = footH + plinthH + inlayH;
  const baseW = hasSideBells ? Math.max(0.42 * S, (sideOffsetX + rMiniBell + 0.04 * S) * 2) : Math.max(0.34 * S, rBell * 2 + 0.16 * S);
  const baseD = 0.30 * S;

  const postZ = -baseD * 0.30;
  const hookZ = 0.025 * S;
  const hookRingY = 0.77 * S;
  const armPeakY = 0.835 * S;
  const rArmBase = 0.024 * S;
  const rArmTip = 0.015 * S;
  const crossbarY = hookRingY + 0.032 * S;
  const crossbarHalfW = sideOffsetX + 0.028 * S;

  const bellTopLocalY = -0.064 * S;
  const clapperLocalY = -bellH * 0.72;
  const cardTopLocalY = -bellH - 0.056 * S;
  const cardW = 0.064 * S;
  const cardH = 0.175 * S;
  const cardT = 0.006 * S;
  const cardBotLocalY = cardTopLocalY - cardH;
  const tasselLen = 0.105 * S;

  const L = strictLayout({
    S, rBell, bellH, wallT, rMiniBell, miniBellH, sideOffsetX,
    footH, plinthH, inlayH, plinthTopY, baseW, baseD,
    postZ, hookZ, hookRingY, armPeakY, rArmBase, rArmTip, crossbarY, crossbarHalfW,
    bellTopLocalY, clapperLocalY, cardTopLocalY, cardW, cardH, cardT, cardBotLocalY, tasselLen
  });

  const matWood = makeMat('mat_chime_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_chime_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_chime_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_chime_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false,
    clearcoat: 1.0, clearcoatRoughness: 0.08,
    renderOrder: 6, transparentLayer: 'outer'
  });
  const matCord = makeMat('mat_chime_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_chime_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.82, metalness: 0.02
  });
  const matClapperCore = makeMat('mat_chime_clapper_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPebble = makeMat('mat_chime_pebble', 'stone_mineral', {
    color: '#7A828E', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.summer_aqua;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chime_wood) matByName.mat_chime_wood.color.set(p.wood);
    if (matByName.mat_chime_wood_dark) matByName.mat_chime_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chime_brass) matByName.mat_chime_brass.color.set(p.brass);
    if (matByName.mat_chime_glass) matByName.mat_chime_glass.color.set(p.glass);
    if (matByName.mat_chime_cord) matByName.mat_chime_cord.color.set(p.cord);
    if (matByName.mat_chime_paper) matByName.mat_chime_paper.color.set(p.paper);
    if (matByName.mat_chime_clapper_core) {
      matByName.mat_chime_clapper_core.color.set(gHex);
      setDayEmissive(matByName.mat_chime_clapper_core, gHex, 0.16);
      setNightEmissive(matByName.mat_chime_clapper_core, gHex, 1.45);
    }
  });

  // --- 1. Sculpted Wooden Plinth & Artisan Feet ---
  const plinthGeo = makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.012 * S, { segments: 2, smoothness: 2.4, taper: 0.96 });
  const plinthMesh = markNamedPart(makeMesh('chime_stand_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const inlayGeo = makeRoundedBox(L.baseW - 0.036 * S, L.inlayH, L.baseD - 0.036 * S, 0.004 * S, { segments: 1, smoothness: 2.6 });
  const inlayMesh = makeMesh('chime_stand_inlay', inlayGeo, matWoodDark);
  inlayMesh.position.set(0, L.footH + L.plinthH + L.inlayH * 0.5, 0);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, 0.068 * S, 0.008 * S, { segments: 1, smoothness: 2.5, taper: 1.08 }));
  const footCapGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.052 * S);
      const fz = sz * (L.baseD * 0.5 - 0.048 * S);
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWoodDark);
      foot.position.set(fx, L.footH * 0.5, fz);
      animGroup.add(foot);

      const stud = makeMesh(`stand_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matBrass);
      stud.position.set(fx, L.footH + L.plinthH * 0.52, sz * (L.baseD * 0.5 - 0.003 * S));
      animGroup.add(stud);
    }
  }
  footGeo.dispose();
  footCapGeo.dispose();

  const deckRingGeo = new THREE.TorusGeometry(0.068 * S, 0.005 * S, 8, lodSeg(20, 12));
  const deckRing = makeMesh('stand_deck_ring', deckRingGeo, matBrass);
  deckRing.rotation.x = Math.PI * 0.5;
  deckRing.position.set(0, L.plinthTopY + 0.002 * S, L.hookZ);
  animGroup.add(deckRing);
  deckRingGeo.dispose();

  for (const [pi, px, pz, pr] of [[1, -0.032, 0.012, 0.017], [2, 0.024, 0.022, 0.014]]) {
    const pebGeo = makeSmoothBlob(pr * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.05, seed: 11 + pi });
    const peb = makeMesh(`stand_pebble_${pi}`, pebGeo, matPebble);
    peb.position.set(px * S, L.plinthTopY + pr * 0.42 * S, L.hookZ + pz * S);
    peb.rotation.y = pi * 1.1;
    animGroup.add(peb);
    pebGeo.dispose();
  }

  // --- 2. Curved Wooden Arch Arm, Rear Brace & Brass Hardware ---
  const armPts = [
    [0, L.plinthTopY - 0.014 * S, L.postZ],
    [0, L.plinthTopY + 0.24 * S, L.postZ - 0.012 * S],
    [0, L.plinthTopY + 0.52 * S, L.postZ - 0.008 * S],
    [0, L.armPeakY - 0.04 * S, L.postZ * 0.42],
    [0, L.armPeakY, (L.postZ + L.hookZ) * 0.22],
    [0, L.hookRingY + 0.036 * S, L.hookZ + 0.022 * S]
  ];
  const armRadii = [L.rArmBase, L.rArmBase * 0.94, L.rArmBase * 0.86, L.rArmBase * 0.78, L.rArmTip * 1.08, L.rArmTip];
  const armGeo = makeTaperedTube(armPts, armRadii, lodSeg(22, 14), lodSeg(12, 8), { profile: 'round', capEnds: true });
  const armMesh = markNamedPart(makeMesh('chime_stand_arm', armGeo, matWood));
  animGroup.add(armMesh);
  armGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rArmBase * 1.48, 0], [L.rArmBase * 1.42, 0.014 * S],
    [L.rArmBase * 1.18, 0.026 * S], [L.rArmBase * 1.08, 0.038 * S], [0, 0.038 * S]
  ], lodSeg(16, 10));
  const baseCollar = makeMesh('stand_base_collar', collarGeo, matBrass);
  baseCollar.position.set(0, L.plinthTopY - 0.004 * S, L.postZ);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const rearBrace = makeStrutBetween(
    'stand_rear_brace',
    [0, L.plinthTopY + 0.006 * S, L.postZ - 0.042 * S],
    [0, L.plinthTopY + 0.145 * S, L.postZ - 0.004 * S],
    [0.010 * S, 0.008 * S],
    matBrass,
    { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );
  rearBrace.castShadow = true;

  const finialGeo = makeLatheProfile([
    [0, 0], [L.rArmTip * 1.15, 0], [L.rArmTip * 1.24, 0.012 * S],
    [L.rArmTip * 0.72, 0.028 * S], [L.rArmTip * 0.92, 0.038 * S], [0, 0.048 * S]
  ], lodSeg(14, 10));
  const armFinial = makeMesh('stand_arm_finial', finialGeo, matBrass);
  armFinial.rotation.x = Math.PI * 0.56;
  armFinial.position.set(0, L.hookRingY + 0.035 * S, L.hookZ + 0.018 * S);
  animGroup.add(armFinial);
  finialGeo.dispose();

  const hookMountGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 14);
  const hookRing = makeMesh('stand_hook_ring', hookMountGeo, matBrass);
  hookRing.position.set(0, L.hookRingY + 0.012 * S, L.hookZ);
  animGroup.add(hookRing);
  hookMountGeo.dispose();

  // --- 3. Main Hanging Glass Bell Assembly (Zeroed Sway Pivot) ---
  const chimePivot = markNamedPart(mountPivotAtLocal('chime_pivot', animGroup, [0, L.hookRingY, L.hookZ], {
    role: 'chime_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-24, 24], z: [-24, 24] },
    idleMotion: { swayAmpDeg: 6.5, swayHz: 0.65 }
  }));
  const chimeOffset = makeOffsetGroup(chimePivot, 'chime_sway_offset', {
    rot: [breezeSway * 0.11, 0, breezeSway * 0.24]
  });

  makeStrutBetween('chime_top_cord', [0, 0.010 * S, 0], [0, L.bellTopLocalY - 0.008 * S, 0], 0.0032 * S, matCord, {
    embed: 0.004 * S, radialSeg: 8, parent: chimeOffset
  });

  const knotGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0.004 * S], [0.013 * S, 0.012 * S],
    [0.009 * S, 0.020 * S], [0, 0.024 * S]
  ], 12);
  const topKnot = makeMesh('chime_silk_knot', knotGeo, matCord);
  topKnot.position.set(0, L.bellTopLocalY + 0.020 * S, 0);
  chimeOffset.add(topKnot);
  knotGeo.dispose();

  const crownCapGeo = makeLatheProfile([
    [0, 0], [L.rBell * 0.34, 0], [L.rBell * 0.32, 0.010 * S],
    [L.rBell * 0.20, 0.018 * S], [0, 0.022 * S]
  ], lodSeg(18, 12));
  const crownCap = makeMesh('chime_crown_cap', crownCapGeo, matBrass);
  crownCap.position.set(0, L.bellTopLocalY - 0.002 * S, 0);
  chimeOffset.add(crownCap);
  crownCapGeo.dispose();

  const crownBeadGeo = new THREE.TorusGeometry(L.rBell * 0.35, 0.0042 * S, 8, lodSeg(18, 12));
  const crownBead = makeMesh('chime_crown_ring', crownBeadGeo, matBrass);
  crownBead.rotation.x = Math.PI * 0.5;
  crownBead.position.set(0, L.bellTopLocalY - 0.003 * S, 0);
  chimeOffset.add(crownBead);
  crownBeadGeo.dispose();

  // Double-walled watertight FrontSide hand-blown glass dome
  const bellPts = [
    [0, -L.wallT],
    [L.rBell * 0.36 - L.wallT * 0.5, -L.wallT * 1.4],
    [L.rBell * 0.72 - L.wallT, -L.bellH * 0.24],
    [L.rBell * 0.96 - L.wallT, -L.bellH * 0.58],
    [L.rBell * 0.92 - L.wallT, -L.bellH * 0.88],
    [L.rBell * 0.98 - L.wallT * 0.5, -L.bellH],
    [L.rBell * 1.01, -L.bellH - L.wallT * 0.35],
    [L.rBell * 1.04, -L.bellH + L.wallT * 0.25],
    [L.rBell * 0.96, -L.bellH * 0.84],
    [L.rBell * 1.00, -L.bellH * 0.54],
    [L.rBell * 0.76, -L.bellH * 0.20],
    [L.rBell * 0.38, -L.wallT * 0.5],
    [0, 0]
  ];
  const bellGeo = makeLatheProfile(bellPts, lodSeg(28, 18));
  const bellMesh = markNamedPart(makeMesh('chime_glass_bell', bellGeo, matGlass, false));
  bellMesh.position.set(0, L.bellTopLocalY, 0);
  chimeOffset.add(bellMesh);
  bellGeo.dispose();

  const matBellMotif = makeCanvasDecal('mat_chime_bell_motif', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.motif;
    ctx2d.lineWidth = 8;
    for (let row = 0; row < 2; row++) {
      const cy = h * (0.58 + row * 0.16);
      ctx2d.beginPath();
      for (let x = 16; x <= w - 16; x += 4) {
        const y = cy + Math.sin((x / w) * Math.PI * 4) * 14;
        if (x === 16) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.brass;
    for (const [cx, cy, r] of [[w * 0.30, h * 0.32, 16], [w * 0.68, h * 0.28, 12], [w * 0.50, h * 0.42, 10]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 256, roughness: 0.16, metalness: 0.20, renderOrder: 7 });

  mountSurfaceDecal('chime_bell_motif_front', bellMesh, matBellMotif, [L.rBell * 1.15, L.bellH * 0.56], {
    face: '+z',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: chimeOffset
  });

  // --- 4. Internal Clapper, Wish-Card (Tanzaku) & Skinned Silk Tassel ---
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', chimeOffset, [0, L.bellTopLocalY - L.wallT, 0], {
    role: 'clapper_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-28, 28], z: [-28, 28] },
    idleMotion: { swayAmpDeg: 11.0, swayHz: 1.05 }
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_sway_offset', {
    rot: [breezeSway * 0.09, 0, breezeSway * 0.20]
  });

  makeStrutBetween('clapper_upper_cord', [0, 0.004 * S, 0], [0, L.clapperLocalY, 0], 0.0024 * S, matCord, {
    embed: 0.004 * S, radialSeg: 6, parent: clapperOffset
  });

  const clapperGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 1)));
  const clapperCore = markNamedPart(makeMesh('chime_clapper_core', clapperGeo, matClapperCore, false));
  clapperCore.position.set(0, L.clapperLocalY, 0);
  clapperOffset.add(clapperCore);
  clapperGeo.dispose();

  const clapperCapGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [ci, dy] of [[1, 0.022 * S], [2, -0.022 * S]]) {
    const cap = makeMesh(`clapper_bead_${ci}`, clapperCapGeo, matBrass);
    cap.position.set(0, L.clapperLocalY + dy, 0);
    clapperOffset.add(cap);
  }
  clapperCapGeo.dispose();

  makeStrutBetween('clapper_lower_cord', [0, L.clapperLocalY - 0.020 * S, 0], [0, L.cardTopLocalY + 0.006 * S, 0], 0.0024 * S, matCord, {
    embed: 0.004 * S, radialSeg: 6, parent: clapperOffset
  });

  const cardClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, 0.012 * S, 0.003 * S, { segments: 1, smoothness: 2.5 }));
  const cardClip = makeMesh('tanzaku_brass_clip', cardClipGeo, matBrass);
  cardClip.position.set(0, L.cardTopLocalY + 0.004 * S, 0);
  clapperOffset.add(cardClip);
  cardClipGeo.dispose();

  const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardT, 0.002 * S, { segments: 1, smoothness: 2.6, taper: 0.96 });
  const cardMesh = markNamedPart(makeMesh('chime_tanzaku_card', cardGeo, matPaper));
  cardMesh.position.set(0, L.cardTopLocalY - L.cardH * 0.5, 0);
  clapperOffset.add(cardMesh);
  cardGeo.dispose();

  const matTanzakuDecal = makeCanvasDecal('mat_tanzaku_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.motif;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.22, 30, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.woodDark;
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WIND', w * 0.5, h * 0.48, w - 48);
    ctx2d.fillText('CHIME', w * 0.5, h * 0.62, w - 48);
    ctx2d.strokeStyle = pal.cord;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.72, w * 0.72, h * 0.78);
    ctx2d.stroke();
  }, { width: 256, height: 512, roughness: 0.78, metalness: 0.04, transparent: false });

  mountSurfaceDecal('tanzaku_art_front', cardMesh, matTanzakuDecal, [L.cardW * 0.92, L.cardH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0022 * S,
    parent: clapperOffset
  });
  mountSurfaceDecal('tanzaku_art_back', cardMesh, matTanzakuDecal, [L.cardW * 0.92, L.cardH * 0.94], {
    face: '-z',
    surfaceOffset: 0.0022 * S,
    parent: clapperOffset
  });

  const tasselKnotGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const tasselKnot = makeMesh('tanzaku_tassel_knot', tasselKnotGeo, matBrass);
  tasselKnot.position.set(0, L.cardBotLocalY - 0.004 * S, 0);
  clapperOffset.add(tasselKnot);
  tasselKnotGeo.dispose();

  const tasselPts = [
    [0, 0, 0],
    [0, -L.tasselLen * 0.34, -0.004 * S],
    [0, -L.tasselLen * 0.70, -0.010 * S],
    [0, -L.tasselLen, -0.014 * S]
  ];
  const tasselRadii = [0.006 * S, 0.011 * S, 0.013 * S, 0.008 * S];
  const tasselRig = makeSkinnedTube('chime_silk_tassel', tasselPts, tasselRadii, matCord, {
    boneCount: 3,
    bonePrefix: 'tassel',
    pinRoot: true,
    parent: clapperOffset,
    tubularSeg: lodSeg(12, 8),
    radialSeg: lodSeg(10, 6)
  });
  tasselRig.group.position.set(0, L.cardBotLocalY - 0.006 * S, 0);
  if (tasselRig.bones[0]) {
    registerJoint(tasselRig.bones[0], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-26, 26], z: [-26, 26] }
    });
  }

  // --- 5. Optional Flanking Mini Glass Chime Bells (Structure Knob) ---
  if (hasSideBells) {
    const barGeo = makeRoundedBox(L.crossbarHalfW * 2, 0.020 * S, 0.022 * S, 0.005 * S, { segments: 1, smoothness: 2.4 });
    const crossbar = markNamedPart(makeMesh('chime_side_crossbar', barGeo, matWoodDark));
    crossbar.position.set(0, L.crossbarY, L.hookZ);
    animGroup.add(crossbar);
    barGeo.dispose();

    const endCapGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.015 * S, 0.010 * S], [0.010 * S, 0.020 * S], [0, 0.024 * S]
    ], 12);
    const miniWall = 0.005 * S;
    const miniBellGeo = makeLatheProfile([
      [0, -miniWall],
      [L.rMiniBell * 0.42 - miniWall * 0.5, -miniWall * 1.4],
      [L.rMiniBell * 0.92 - miniWall, -L.miniBellH * 0.56],
      [L.rMiniBell * 0.96 - miniWall * 0.5, -L.miniBellH],
      [L.rMiniBell * 1.03, -L.miniBellH - miniWall * 0.3],
      [L.rMiniBell * 1.02, -L.miniBellH * 0.54],
      [L.rMiniBell * 0.46, -miniWall * 0.5],
      [0, 0]
    ], lodSeg(18, 12));
    const miniCapGeo = new THREE.SphereGeometry(L.rMiniBell * 0.34, 10, 8);
    const miniDropGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const xPos = sx * L.sideOffsetX;

      const cap = makeMesh(`crossbar_cap_${tag}`, endCapGeo, matBrass);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sx * L.crossbarHalfW, L.crossbarY, L.hookZ);
      animGroup.add(cap);

      const sidePivot = markNamedPart(mountPivotAtLocal(`side_chime_${tag}_pivot`, animGroup, [xPos, L.crossbarY - 0.010 * S, L.hookZ], {
        role: 'chime_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-22, 22], z: [-22, 22] },
        idleMotion: { swayAmpDeg: 8.0, swayHz: 0.85 }
      }));
      const sideOffset = makeOffsetGroup(sidePivot, `side_chime_${tag}_offset`, {
        rot: [breezeSway * 0.09, 0, breezeSway * 0.20]
      });

      const miniTopY = -0.088 * S;
      makeStrutBetween(`side_cord_top_${tag}`, [0, 0.008 * S, 0], [0, miniTopY - 0.004 * S, 0], 0.0022 * S, matCord, {
        embed: 0.004 * S, radialSeg: 6, parent: sideOffset
      });

      const miniCap = makeMesh(`side_bell_cap_${tag}`, miniCapGeo, matBrass);
      miniCap.position.set(0, miniTopY + 0.003 * S, 0);
      sideOffset.add(miniCap);

      const miniBell = makeMesh(`side_glass_bell_${tag}`, miniBellGeo, matGlass, false);
      miniBell.position.set(0, miniTopY, 0);
      sideOffset.add(miniBell);

      const dropY = miniTopY - L.miniBellH - 0.036 * S;
      makeStrutBetween(`side_cord_drop_${tag}`, [0, miniTopY - 0.004 * S, 0], [0, dropY, 0], 0.0020 * S, matCord, {
        embed: 0.004 * S, radialSeg: 6, parent: sideOffset
      });

      const miniDrop = makeMesh(`side_crystal_drop_${tag}`, miniDropGeo, matClapperCore, false);
      miniDrop.position.set(0, dropY, 0);
      sideOffset.add(miniDrop);
    }

    endCapGeo.dispose();
    miniBellGeo.dispose();
    miniCapGeo.dispose();
    miniDropGeo.dispose();
  }

  // --- 6. Sockets & Analytical Collider ---
  addSocket('top_stack', animGroup, [0, L.plinthTopY, L.hookZ + 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', clapperOffset, [0, L.clapperLocalY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_glass_chime_stand',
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