// Asset: harbor_ice_chest | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized marine-grade harbor ice chest with hollow cavity, vaulted lid, rope handles, cryo gauge & fresh catch

export const meta = {
  id: 'harbor_ice_chest',
  name: 'Harbor Ice Chest',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fishing_storage', 'customizable_colorway'],
  sceneTags: ['harbor', 'fishing', 'cooler', 'ice_chest', 'dock', 'cozy', 'maritime', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside insulated cooler cavity for fish, bait, or chilled supply pickups',
    top_stack: 'Top center of lid for stacking tackle boxes, lanterns, or dock props',
    slot_1: 'Left recessed cup-holder ring on cooler lid',
    slot_2: 'Right recessed cup-holder ring on cooler lid'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_blue',
      options: ['harbor_blue', 'seafoam_mint', 'rescue_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    hasIceAndCatch: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Blue Cooler',
      values: { colorway: 'harbor_blue', accentColor: '', chestWidth: 0.94, hasIceAndCatch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bait Box',
      values: { colorway: 'seafoam_mint', accentColor: '', chestWidth: 0.72, hasIceAndCatch: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Trawler Chest',
      values: { colorway: 'rescue_orange', accentColor: '', chestWidth: 1.22, hasIceAndCatch: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Dock Cryo Box',
      values: { colorway: 'harbor_blue', accentColor: '#00E5FF', chestWidth: 0.96, hasIceAndCatch: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Ice Box',
      values: { colorway: 'seafoam_mint', accentColor: '#FF9E2C', chestWidth: 1.12, hasIceAndCatch: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'harbor_tackle_box',
    'wooden_pier_bollard',
    'coiled_dock_rope',
    'brass_harbor_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_blue', 'seafoam_mint', 'rescue_orange'], 'harbor_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const hasIceAndCatch = options.hasIceAndCatch !== undefined ? Boolean(options.hasIceAndCatch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasIceAndCatch, openAmount, nightMode, scale: scaleVal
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
    harbor_blue:   { body: '#2F6FD6', lid: '#EEF5FB', rubber: '#2E343E', steel: '#B8C4D0', brass: '#D4A24C', rope: '#D8C39E', fish: '#3E7A9E', fishBelly: '#DCE8F0', glow: '#00E5FF' },
    seafoam_mint:  { body: '#4FA89B', lid: '#FFF6E5', rubber: '#333C42', steel: '#C0CCD6', brass: '#CFA049', rope: '#E0CBA6', fish: '#D96B4F', fishBelly: '#F6E8DE', glow: '#38F2C6' },
    rescue_orange: { body: '#E0622F', lid: '#F4F7FA', rubber: '#2B3038', steel: '#B2BECB', brass: '#D4A24C', rope: '#D6C098', fish: '#3A6B8C', fishBelly: '#E2ECF4', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.54 * S;
  const footH = 0.036 * S;
  const wallThick = 0.056 * S;
  const recessDepth = baseH * 0.76;
  const cavityFloorY = footH + baseH - recessDepth;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const lidW = baseW + 0.018 * S;
  const lidD = baseD + 0.018 * S;
  const lidH = 0.095 * S;
  const archH = 0.048 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const isWide = chestWidth >= 1.05;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, recessDepth, cavityFloorY,
    innerW, innerD, lidW, lidD, lidH, archH, lidHingeY, lidHingeZ, isWide, smooth
  });

  const matBody = makeMat('mat_cooler_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matLid = makeMat('mat_cooler_lid', 'primary_surface', {
    color: pal.lid, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_cooler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_cooler_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cooler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRope = makeMat('mat_cooler_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matIceBed = makeMat('mat_cooler_ice_bed', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.14, metalness: 0.08
  });
  const matIceCube = makeMat('mat_cooler_ice_cube', 'glass_clear', {
    color: '#E6F8FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.80, side: THREE.FrontSide, depthWrite: false
  });
  const matFish = makeMat('mat_harbor_fish', 'organic_skin', {
    color: pal.fish, roughness: 0.30, metalness: 0.14, microKind: 'scales'
  });
  const matFishBelly = makeMat('mat_harbor_fish_belly', 'secondary_trim', {
    color: pal.fishBelly, roughness: 0.34, metalness: 0.18
  });
  const matEye = makeMat('mat_fish_eye', 'glass_clear', {
    color: '#1A2028', roughness: 0.08, metalness: 0.15
  });
  const matGlow = makeMat('mat_cryo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cooler_body) matByName.mat_cooler_body.color.set(p.body);
    if (matByName.mat_cooler_lid) matByName.mat_cooler_lid.color.set(p.lid);
    if (matByName.mat_cooler_rubber) matByName.mat_cooler_rubber.color.set(p.rubber);
    if (matByName.mat_cooler_steel) matByName.mat_cooler_steel.color.set(p.steel);
    if (matByName.mat_cooler_brass) matByName.mat_cooler_brass.color.set(p.brass);
    if (matByName.mat_cooler_rope) matByName.mat_cooler_rope.color.set(p.rope);
    if (matByName.mat_harbor_fish) matByName.mat_harbor_fish.color.set(p.fish);
    if (matByName.mat_harbor_fish_belly) matByName.mat_harbor_fish_belly.color.set(p.fishBelly);
    if (matByName.mat_cryo_glow) {
      matByName.mat_cryo_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cryo_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_cryo_glow, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('cooler_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.008 * S, 0.115 * S, 0.014 * S, 2, L.smooth));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.84, 0.044 * S, 0.010 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.068 * S), L.footH * 0.5 + 0.004 * S, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const guard = makeMesh(`cooler_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matRubber);
      guard.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(guard);

      const rivet = makeMesh(`cooler_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.86, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, L.footH * 0.78, 0.042 * S, 0.008 * S, 1, 2.5));
  for (const [si, sz] of [[1, -L.baseD * 0.30], [2, L.baseD * 0.30]]) {
    const skid = makeMesh(`cooler_skid_${si}`, skidGeo, matRubber);
    skid.position.set(0, L.footH * 0.5 + 0.006 * S, sz);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const rimThick = 0.022 * S;
  const rimH = 0.028 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022 * S, rimH, rimThick, 0.006 * S, 1, 2.4));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH, L.baseD - rimThick * 1.1, 0.006 * S, 1, 2.4));
  for (const sz of [-1, 1]) {
    const rimFB = makeMesh(`cooler_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matRubber);
    rimFB.position.set(0, L.lidHingeY - rimH * 0.5 - 0.004 * S, sz * (L.baseD * 0.5 + 0.003 * S));
    animGroup.add(rimFB);
  }
  for (const sx of [-1, 1]) {
    const rimLR = makeMesh(`cooler_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matRubber);
    rimLR.position.set(sx * (L.baseW * 0.5 + 0.003 * S), L.lidHingeY - rimH * 0.5 - 0.004 * S, 0);
    animGroup.add(rimLR);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  const latchX = L.baseW * 0.30;
  const latchSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const latchPullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.024 * S], [0.032 * S, 0.024 * S], [0.020 * S, -0.044 * S], [-0.020 * S, -0.044 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchBarGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const slot = markNamedPart(makeMesh(`cooler_latch_base_${tag}`, latchSlotGeo, matSteel));
    slot.position.set(sx * latchX, L.lidHingeY - 0.085 * S, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(slot);

    const pull = makeMesh(`cooler_latch_strap_${tag}`, latchPullGeo, matRubber);
    pull.position.set(sx * latchX, L.lidHingeY - 0.058 * S, L.baseD * 0.5 + 0.020 * S);
    animGroup.add(pull);

    const bar = makeMesh(`cooler_latch_tbar_${tag}`, latchBarGeo, matRubber);
    bar.position.set(sx * latchX, L.lidHingeY - 0.104 * S, L.baseD * 0.5 + 0.026 * S);
    animGroup.add(bar);
  }
  latchSlotGeo.dispose();
  latchPullGeo.dispose();
  latchBarGeo.dispose();

  const rBezel = 0.044 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rBezel, 0], [rBezel, 0.016 * S], [rBezel * 0.86, 0.024 * S], [0, 0.024 * S]
  ], 18));
  const cryoBezel = markNamedPart(makeMesh('cooler_cryo_bezel', bezelGeo, matSteel));
  cryoBezel.rotation.x = Math.PI * 0.5;
  cryoBezel.position.set(0, L.lidHingeY - 0.088 * S, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(cryoBezel);
  bezelGeo.dispose();

  const cryoRingGeo = new THREE.TorusGeometry(rBezel * 0.92, 0.0065 * S, 8, 20);
  const cryoRing = markNamedPart(makeMesh('cooler_cryo_glow_ring', cryoRingGeo, matGlow, false));
  cryoRing.position.set(0, L.lidHingeY - 0.088 * S, L.baseD * 0.5 + 0.023 * S);
  animGroup.add(cryoRing);
  cryoRingGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_cryo_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#142230';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.82, Math.PI * 0.78, Math.PI * 1.92);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI * (0.8 + i * 0.23);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('-2°C', cx, cy + 28, w * 0.66);
    ctx2d.strokeStyle = '#FF6B4A';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - r * 0.46, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.10,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.55
  });
  mountSurfaceDecal('cooler_cryo_dial', cryoBezel, matDialDecal, [rBezel * 1.56, rBezel * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const matFrontBadge = makeCanvasDecal('mat_harbor_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2E45';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR ICE', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#7FD4FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MARINE GRADE · PIER 04', w * 0.5, h * 0.74, w - 40);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('cooler_front_badge', baseMesh, matFrontBadge, [0.28 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_harbor_back_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(20,30,42,0.82)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COLD CHAIN · 72H', w * 0.5, h * 0.42, w - 30);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DOCK CO-OP #14', w * 0.5, h * 0.74, w - 30);
  }, { width: 256, height: 96, roughness: 0.46, metalness: 0.08 });
  mountSurfaceDecal('cooler_back_stencil', baseMesh, matBackStencil, [0.30 * S, 0.10 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.046 * S, 0.007 * S, 1, 2.4));
  const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.068 * S], [0.017 * S, -0.068 * S], [0.022 * S, -0.048 * S],
    [0.022 * S, 0.048 * S], [0.017 * S, 0.068 * S], [0, 0.068 * S]
  ], 12));
  const handleY = L.footH + L.baseH * 0.68;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const cleat = makeMesh(`cooler_rope_cleat_${tag}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matRubber);
      cleat.position.set(sx * (L.baseW * 0.5 + 0.008 * S), handleY, sz * 0.115 * S);
      animGroup.add(cleat);
    }
    const ropePts = [
      [sx * (L.baseW * 0.5 + 0.012 * S), handleY, -0.115 * S],
      [sx * (L.baseW * 0.5 + 0.046 * S), handleY - 0.055 * S, -0.072 * S],
      [sx * (L.baseW * 0.5 + 0.056 * S), handleY - 0.082 * S, 0],
      [sx * (L.baseW * 0.5 + 0.046 * S), handleY - 0.055 * S, 0.072 * S],
      [sx * (L.baseW * 0.5 + 0.012 * S), handleY, 0.115 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, 0.0105 * S, 14, 8, { profile: 'round' });
    const rope = markNamedPart(makeMesh(`cooler_rope_handle_${tag}`, ropeGeo, matRope));
    animGroup.add(rope);
    ropeGeo.dispose();

    const grip = makeMesh(`cooler_handle_grip_${tag}`, gripGeo, matRubber);
    grip.rotation.x = Math.PI * 0.5;
    grip.position.set(sx * (L.baseW * 0.5 + 0.056 * S), handleY - 0.082 * S, 0);
    animGroup.add(grip);
  }
  cleatGeo.dispose();
  gripGeo.dispose();

  const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.016 * S], [0.018 * S, 0.020 * S],
    [0.024 * S, 0.036 * S], [0.018 * S, 0.044 * S], [0, 0.044 * S]
  ], 12));
  const drainPlug = markNamedPart(makeMesh('cooler_drain_plug', plugGeo, matBrass));
  drainPlug.rotation.z = Math.PI * 0.5;
  drainPlug.position.set(-(L.baseW * 0.5 - 0.004 * S), L.footH + 0.068 * S, L.baseD * 0.24);
  animGroup.add(drainPlug);
  plugGeo.dispose();

  const hingePositions = L.isWide ? [-L.baseW * 0.34, 0, L.baseW * 0.34] : [-L.baseW * 0.28, L.baseW * 0.28];
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const hingePinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.094 * S, 10);
  for (let hi = 0; hi < hingePositions.length; hi++) {
    const hx = hingePositions[hi];
    const leaf = makeMesh(`cooler_hinge_leaf_${hi + 1}`, hingeLeafGeo, matSteel);
    leaf.position.set(hx, L.lidHingeY - 0.026 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(leaf);

    const pin = makeMesh(`cooler_hinge_pin_${hi + 1}`, hingePinGeo, matSteel);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(pin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  if (hasIceAndCatch) {
    const iceMoundGeo = makeSmoothBlob(L.innerW * 0.31, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4,
      scaleX: 1.42, scaleY: 0.44, scaleZ: (L.innerD / L.innerW) * 1.15, seed: 19
    });
    const iceMound = markNamedPart(makeMesh('cooler_ice_bed', iceMoundGeo, matIceBed));
    iceMound.position.set(0, L.cavityFloorY + L.recessDepth * 0.64, 0);
    animGroup.add(iceMound);
    iceMoundGeo.dispose();

    const cubeBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.BoxGeometry(0.068 * S, 0.058 * S, 0.066 * S)));
    const cubeOffsets = [
      [-0.24, 0.03, 0.08], [0.22, 0.04, -0.06], [-0.08, 0.05, -0.10],
      [0.09, 0.04, 0.11], [-0.18, 0.03, -0.07]
    ];
    for (let ci = 0; ci < cubeOffsets.length; ci++) {
      const [cx, cy, cz] = cubeOffsets[ci];
      const cube = makeMesh(`cooler_ice_cube_${ci + 1}`, cubeBaseGeo, matIceCube, false);
      cube.position.set(cx * L.innerW * 0.95, L.cavityFloorY + L.recessDepth * 0.78 + cy * S, cz * L.innerD * 1.4);
      cube.rotation.set(0.28 + rand() * 0.5, 0.4 + rand() * 1.2, 0.22 + rand() * 0.5);
      animGroup.add(cube);
    }
    cubeBaseGeo.dispose();

    const fishLen = Math.min(0.36 * S, L.innerW * 0.56);
    const fishBodyGeo = makeLatheProfile([
      [0, -fishLen * 0.5], [0.014 * S, -fishLen * 0.40], [0.048 * S, -fishLen * 0.06],
      [0.054 * S, fishLen * 0.16], [0.038 * S, fishLen * 0.36], [0, fishLen * 0.5]
    ], 14, [0.58, 1.0, 1.0]);
    const tailFinGeo = makeBeveledExtrude(
      [[0, 0], [-0.058 * S, 0.046 * S], [-0.042 * S, 0], [-0.058 * S, -0.046 * S]],
      0.010 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    );
    const dorsalFinGeo = makeBeveledExtrude(
      [[-0.045 * S, 0], [0.038 * S, 0], [0.012 * S, 0.034 * S], [-0.032 * S, 0.024 * S]],
      0.009 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    );
    const fishEyeGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);

    const fishSpecs = [
      { tag: '1', pos: [-L.innerW * 0.13, L.lidHingeY - 0.016 * S, 0.03 * S], rot: [0.18, 0.36, -0.22] },
      { tag: '2', pos: [L.innerW * 0.14, L.lidHingeY - 0.010 * S, -0.04 * S], rot: [-0.14, -2.55, 0.18] }
    ];
    for (const fs of fishSpecs) {
      const fishGrp = new THREE.Group();
      fishGrp.name = `harbor_fish_${fs.tag}_grp`;
      fishGrp.position.set(fs.pos[0], fs.pos[1], fs.pos[2]);
      fishGrp.rotation.set(fs.rot[0], fs.rot[1], fs.rot[2]);

      const fBody = markNamedPart(makeMesh(`harbor_fish_${fs.tag}`, fishBodyGeo, matFish));
      fBody.rotation.z = -Math.PI * 0.5;
      fishGrp.add(fBody);

      const fTail = makeMesh(`harbor_fish_tail_${fs.tag}`, tailFinGeo, matFishBelly);
      fTail.position.set(-fishLen * 0.46, 0, 0);
      fishGrp.add(fTail);

      const fDorsal = makeMesh(`harbor_fish_dorsal_${fs.tag}`, dorsalFinGeo, matFishBelly);
      fDorsal.position.set(0.01 * S, 0.042 * S, 0);
      fishGrp.add(fDorsal);

      for (const ez of [-1, 1]) {
        const fEye = makeMesh(`harbor_fish_eye_${fs.tag}_${ez > 0 ? 'l' : 'r'}`, fishEyeGeo, matEye, false);
        fEye.position.set(fishLen * 0.30, 0.014 * S, ez * 0.025 * S);
        fishGrp.add(fEye);
      }
      animGroup.add(fishGrp);
    }
    fishBodyGeo.dispose();
    tailFinGeo.dispose();
    dorsalFinGeo.dispose();
    fishEyeGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.46, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.96, L.lidH, L.lidD, L.lidD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('cooler_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const rulerPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.58, 0.014 * S, 0.105 * S, 0.005 * S, 1, 2.5));
  const rulerPad = markNamedPart(makeMesh('cooler_lid_ruler_pad', rulerPadGeo, matRubber));
  rulerPad.position.set(0, L.lidH + L.archH - 0.004 * S, L.baseD * 0.5);
  lidOffset.add(rulerPad);
  rulerPadGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_lid_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    for (let i = 0; i <= 20; i++) {
      const tx = 24 + (i / 20) * (w - 48);
      const tickH = i % 5 === 0 ? 34 : 18;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 10);
      ctx2d.lineTo(tx, 10 + tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#7FD4FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CATCH RULER · 60 CM', w * 0.5, h * 0.72, w - 40);
  }, { width: 512, height: 128, roughness: 0.56, metalness: 0.05 });
  mountSurfaceDecal('cooler_lid_ruler_decal', rulerPad, matRulerDecal, [L.baseW * 0.54, 0.088 * S], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const cupRingGeo = new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, 18);
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const cupX = L.baseW * 0.36;
  const cupY = L.lidH + L.archH * 0.78;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cupRing = makeMesh(`cooler_cup_ring_${tag}`, cupRingGeo, matRubber);
    cupRing.rotation.x = Math.PI * 0.5;
    cupRing.position.set(sx * cupX, cupY, L.baseD * 0.5 + 0.05 * S);
    lidOffset.add(cupRing);

    const keeper = makeMesh(`cooler_lid_keeper_${tag}`, keeperGeo, matSteel);
    keeper.position.set(sx * latchX, 0.018 * S, L.baseD + 0.014 * S);
    lidOffset.add(keeper);
  }
  cupRingGeo.dispose();
  keeperGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.010 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [cupX, cupY + 0.004 * S, L.baseD * 0.5 + 0.05 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', lidOffset, [-cupX, cupY + 0.004 * S, L.baseD * 0.5 + 0.05 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ice_chest_body',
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