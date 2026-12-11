// Asset: arena_archery_stand | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arena_archery_stand',
  name: 'Arena Archery Stand',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'target_range', 'hinged_recoil', 'customizable_colorway'],
  sceneTags: ['arena', 'archery', 'target', 'minigame', 'tournament', 'prop', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Bullseye center on hinged straw target for arrow impacts or VFX markers',
    slot_2: 'Right base deck slot for spare quiver, bow rack, or small arena props',
    top_stack: 'Upper crossbeam crest mount for trophies, lanterns, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_tourney',
      options: ['royal_tourney', 'forest_ranger', 'crimson_arena']
    },
    targetDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.05
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasQuiverAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPennantBanner: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    recoilAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Tourney Stand',
      values: {
        colorway: 'royal_tourney',
        targetDiameter: 0.96,
        scale: 1.0,
        hasQuiverAndLantern: true,
        hasPennantBanner: true,
        recoilAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Practice Field Stand',
      values: {
        colorway: 'forest_ranger',
        targetDiameter: 0.78,
        scale: 0.80,
        hasQuiverAndLantern: false,
        hasPennantBanner: false,
        recoilAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Champion Stand',
      values: {
        colorway: 'crimson_arena',
        targetDiameter: 1.18,
        scale: 1.20,
        hasQuiverAndLantern: true,
        hasPennantBanner: true,
        recoilAmount: 0.0,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Arena Recoil',
      values: {
        colorway: 'royal_tourney',
        targetDiameter: 1.02,
        scale: 1.0,
        hasQuiverAndLantern: true,
        hasPennantBanner: true,
        recoilAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Stripped Ranger Target',
      values: {
        colorway: 'forest_ranger',
        targetDiameter: 1.08,
        scale: 1.05,
        hasQuiverAndLantern: false,
        hasPennantBanner: true,
        recoilAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'tournament_score_board',
    'wooden_arrow_bundle',
    'arena_wooden_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_tourney', 'forest_ranger', 'crimson_arena'], 'royal_tourney');
  const targetDiameter = clamp(options.targetDiameter, 0.78, 1.18, 0.96);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);
  const hasQuiverAndLantern = options.hasQuiverAndLantern !== undefined ? Boolean(options.hasQuiverAndLantern) : true;
  const hasPennantBanner = options.hasPennantBanner !== undefined ? Boolean(options.hasPennantBanner) : true;
  const recoilAmount = clamp(options.recoilAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    targetDiameter,
    scale: scaleVal,
    hasQuiverAndLantern,
    hasPennantBanner,
    recoilAmount,
    nightMode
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
    royal_tourney: {
      wood: '#946239',
      darkWood: '#633F22',
      straw: '#DFBE74',
      cloth: '#2F6FD6',
      accent: '#C93B4B',
      leather: '#5E3B23',
      iron: '#3B424D',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    forest_ranger: {
      wood: '#825B38',
      darkWood: '#523820',
      straw: '#D8BA70',
      cloth: '#3B8C5A',
      accent: '#D4A24C',
      leather: '#4E3320',
      iron: '#384047',
      brass: '#C99644',
      glow: '#FFB347'
    },
    crimson_arena: {
      wood: '#7A492B',
      darkWood: '#4C2B18',
      straw: '#E4C57D',
      cloth: '#C93B4B',
      accent: '#F2B83B',
      leather: '#4A2C1D',
      iron: '#323842',
      brass: '#E2B04A',
      glow: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_tourney;

  const S = scaleVal;
  const rTarget = (targetDiameter * 0.5) * S;
  const targetThick = 0.14 * S;
  const targetCenterY = 1.24 * S;
  const postW = 0.095 * S;
  const postD = 0.095 * S;
  const postHalfX = rTarget + 0.18 * S;
  const skidW = 0.15 * S;
  const skidH = 0.085 * S;
  const skidLen = 1.04 * S;
  const skidCenterZ = -0.14 * S;
  const topBeamY = targetCenterY + rTarget + 0.16 * S;
  const postH = topBeamY + 0.16 * S;
  const lowBeamY = 0.42 * S;
  const hingeY = topBeamY - 0.075 * S;
  const hingeZ = 0.015 * S;
  const targetDropY = targetCenterY - hingeY;
  const rQuiver = 0.115 * S;
  const quiverX = -(postHalfX + skidW * 0.5 + rQuiver + 0.055 * S);
  const quiverZ = 0.08 * S;
  const quiverH = 0.48 * S;
  const leverY = 1.02 * S;
  const leverX = -(postHalfX + postW * 0.5 + 0.024 * S);
  const mastTopY = postH + 0.68 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, rTarget, targetThick, targetCenterY, postW, postD, postHalfX,
    skidW, skidH, skidLen, skidCenterZ, topBeamY, postH, lowBeamY,
    hingeY, hingeZ, targetDropY, rQuiver, quiverX, quiverZ, quiverH,
    leverY, leverX, mastTopY, sm
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_stand_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStraw = makeMat('mat_target_straw', 'primary_surface', {
    color: pal.straw, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matFletch = makeMat('mat_arrow_fletch', 'cloth_accent', {
    color: pal.accent, roughness: 0.76, metalness: 0.02, side: THREE.DoubleSide
  });
  const matLeather = makeMat('mat_quiver_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFE7B3', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.16, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_tourney;
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_dark_wood) matByName.mat_stand_dark_wood.color.set(p.darkWood);
    if (matByName.mat_target_straw) matByName.mat_target_straw.color.set(p.straw);
    if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
    if (matByName.mat_arrow_fletch) matByName.mat_arrow_fletch.color.set(p.accent);
    if (matByName.mat_quiver_leather) matByName.mat_quiver_leather.color.set(p.leather);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_arena_glow) {
      matByName.mat_arena_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_arena_glow, p.glow, 0.18);
      setNightEmissive(matByName.mat_arena_glow, p.glow, 1.45);
    }
  });

  // ---- Primary Timber A-Frame Stand ----
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidLen, 0.014 * S, 2, L.sm));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - L.skidH * 0.5, L.postD, 0.014 * S, 2, L.sm));
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.042 * S, L.postD + 0.022 * S, 0.010 * S, 2, 2.6));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.018 * S, 0.056 * S, 0.11 * S, 0.009 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfX;

    const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matDarkWood));
    skid.position.set(px, L.skidH * 0.5, L.skidCenterZ);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`stand_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(px, L.skidH * 0.42, L.skidCenterZ + sz * (L.skidLen * 0.5 - 0.065 * S));
      animGroup.add(shoe);
    }

    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.skidH * 0.5 + (L.postH - L.skidH * 0.5) * 0.5, 0);
    animGroup.add(post);

    const postCap = makeMesh(`stand_post_cap_${tag}`, postCapGeo, matBrass);
    postCap.position.set(px, L.postH + 0.014 * S, 0);
    animGroup.add(postCap);

    // Rear diagonal support brace embedded into skid and post
    makeStrutBetween(
      `stand_rear_brace_${tag}`,
      [px, L.skidH * 0.65, L.skidCenterZ - L.skidLen * 0.42],
      [px, L.topBeamY - 0.14 * S, -L.postD * 0.32],
      [0.036 * S, 0.032 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    // Front short gusset strut
    makeStrutBetween(
      `stand_front_gusset_${tag}`,
      [px, L.skidH * 0.72, L.skidCenterZ + L.skidLen * 0.40],
      [px, L.lowBeamY + 0.08 * S, L.postD * 0.30],
      [0.030 * S, 0.028 * S],
      matDarkWood,
      { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
    );

    // Iron bracket collar at top beam joint
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.14 * S, L.postD + 0.026 * S, 0.010 * S, 1, 2.8));
    const collar = makeMesh(`stand_top_collar_${tag}`, collarGeo, matIron);
    collar.position.set(px, L.topBeamY, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    for (const ry of [-0.038 * S, 0.038 * S]) {
      const riv = makeMesh(`stand_collar_rivet_${tag}_${ry > 0 ? 'u' : 'd'}`, rivetGeo, matBrass);
      riv.position.set(px, L.topBeamY + ry, L.postD * 0.5 + 0.016 * S);
      animGroup.add(riv);
    }
  }
  skidGeo.dispose(); postGeo.dispose(); postCapGeo.dispose(); shoeGeo.dispose();

  // Horizontal upper crossbeam & lower tie beam
  const topBeamW = L.postHalfX * 2 + 0.36 * S;
  const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(topBeamW, 0.11 * S, L.postD + 0.018 * S, 0.014 * S, 2, L.sm));
  const topBeam = markNamedPart(makeMesh('stand_top_beam', topBeamGeo, matWood));
  topBeam.position.set(0, L.topBeamY, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  const lowBeamW = L.postHalfX * 2 - L.postW * 0.6;
  const lowBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(lowBeamW, 0.085 * S, L.postD * 0.76, 0.012 * S, 2, L.sm));
  const lowBeam = markNamedPart(makeMesh('stand_lower_beam', lowBeamGeo, matDarkWood));
  lowBeam.position.set(0, L.lowBeamY, -0.016 * S);
  animGroup.add(lowBeam);
  lowBeamGeo.dispose();

  // Rear tie rod between the two rear skids for rock-solid stance
  makeStrutBetween(
    'stand_rear_tie_bar',
    [-L.postHalfX, L.skidH * 0.58, L.skidCenterZ - L.skidLen * 0.36],
    [L.postHalfX, L.skidH * 0.58, L.skidCenterZ - L.skidLen * 0.36],
    0.028 * S,
    matIron,
    { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );

  // Twin forged-iron hinge clevis hangers on upper beam
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.11 * S, 0.072 * S, 0.009 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const clevis = makeMesh(`target_hanger_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matIron);
    clevis.position.set(sx * L.rTarget * 0.44, L.hingeY + 0.025 * S, L.hingeZ);
    animGroup.add(clevis);
  }
  clevisGeo.dispose();

  // ---- Hinged Bullseye Target Assembly (Zeroed Rest Pose) ----
  const targetPivot = markNamedPart(mountPivotAtLocal('target_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'target_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-10, 32] },
    defaultOpenRatio: recoilAmount
  }));
  const targetOffset = makeOffsetGroup(targetPivot, 'target_recoil_offset', { rot: [recoilAmount * 0.44, 0, 0] });

  // Hanging iron straps connecting pivot down into target backing
  const strapH = Math.abs(L.targetDropY) - L.rTarget * 0.62;
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, strapH + 0.12 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`target_hanger_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * L.rTarget * 0.44, -strapH * 0.5 - 0.02 * S, -L.targetThick * 0.5 - 0.006 * S);
    targetOffset.add(strap);
  }
  strapGeo.dispose();

  // Sculpted 24-sided circular straw target boss (native +Z/-Z caps)
  const discPts = [];
  const discSegs = 24;
  for (let i = 0; i < discSegs; i++) {
    const a = (i / discSegs) * Math.PI * 2;
    discPts.push([Math.cos(a) * L.rTarget, Math.sin(a) * L.rTarget]);
  }
  const bossGeo = makeBeveledExtrude(discPts, L.targetThick, 0.024 * S, {
    axis: 'z',
    bevelSegments: 2,
    smoothBevel: true,
    bevelHighlight: 0.08
  });
  const bossMesh = markNamedPart(makeMesh('target_straw_boss', bossGeo, matStraw));
  bossMesh.position.set(0, L.targetDropY, 0);
  targetOffset.add(bossMesh);
  bossGeo.dispose();

  // Perimeter coiled rope binding rings around straw boss
  const ropeGeo = new THREE.TorusGeometry(L.rTarget + 0.006 * S, 0.015 * S, 8, 28);
  for (const [ri, rz] of [[1, -L.targetThick * 0.24], [2, L.targetThick * 0.24]]) {
    const rope = makeMesh(`target_rope_band_${ri}`, ropeGeo, matLeather);
    rope.position.set(0, L.targetDropY, rz);
    targetOffset.add(rope);
  }
  ropeGeo.dispose();

  // Wooden backing disc + crossed iron reinforcement bars on -Z (back-3/4 detail)
  const backPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    backPts.push([Math.cos(a) * L.rTarget * 0.90, Math.sin(a) * L.rTarget * 0.90]);
  }
  const backBoardGeo = makeBeveledExtrude(backPts, 0.026 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 });
  const backBoard = markNamedPart(makeMesh('target_back_board', backBoardGeo, matDarkWood));
  backBoard.position.set(0, L.targetDropY, -L.targetThick * 0.5 - 0.014 * S);
  targetOffset.add(backBoard);
  backBoardGeo.dispose();

  const xBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTarget * 1.48, 0.052 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const [bi, ang] of [[1, Math.PI * 0.25], [2, -Math.PI * 0.25]]) {
    const bar = makeMesh(`target_back_brace_${bi}`, xBarGeo, matIron);
    bar.position.set(0, L.targetDropY, -L.targetThick * 0.5 - 0.032 * S - (bi - 1) * 0.007 * S);
    bar.rotation.z = ang;
    targetOffset.add(bar);
  }
  xBarGeo.dispose();

  const backHub = makeMesh('target_back_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.028 * S, 0.012 * S, 1, 2.8)), matBrass);
  backHub.position.set(0, L.targetDropY, -L.targetThick * 0.5 - 0.044 * S);
  targetOffset.add(backHub);

  // 512x512 Circular Bullseye Canvas Decal mounted flush on +Z
  const matTargetDecal = makeCanvasDecal('mat_target_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = Math.min(w, h) * 0.48;
    const rings = [
      { r: 1.00, fill: '#F7F2E4', stroke: '#3B352E' },
      { r: 0.80, fill: '#2B313B', stroke: '#1B1F26' },
      { r: 0.60, fill: '#2F6FD6', stroke: '#1D4C99' },
      { r: 0.40, fill: '#D93B48', stroke: '#96222D' },
      { r: 0.20, fill: '#F6C23E', stroke: '#B58316' }
    ];
    for (const rg of rings) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, maxR * rg.r, 0, Math.PI * 2);
      ctx2d.fillStyle = rg.fill;
      ctx2d.fill();
      ctx2d.lineWidth = 4;
      ctx2d.strokeStyle = rg.stroke;
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR * 0.06, 0, Math.PI * 2);
    ctx2d.fillStyle = '#FFF6D6';
    ctx2d.fill();
    ctx2d.strokeStyle = 'rgba(70, 50, 20, 0.18)';
    ctx2d.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * maxR * 0.22, cy + Math.sin(ang) * maxR * 0.22);
      ctx2d.lineTo(cx + Math.cos(ang) * maxR * 0.96, cy + Math.sin(ang) * maxR * 0.96);
      ctx2d.stroke();
    }
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.02 });

  const decalDiam = L.rTarget * 1.72;
  mountSurfaceDecal('target_bullseye_face', bossMesh, matTargetDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: targetOffset
  });

  // Glowing bullseye score-ring accent (subtle in day, crisp beacon in nightMode)
  const bullRingGeo = new THREE.TorusGeometry(L.rTarget * 0.175, 0.008 * S, 8, 20);
  const bullRing = makeMesh('target_bullseye_glow_ring', bullRingGeo, matGlow, false);
  bullRing.position.set(0, L.targetDropY, L.targetThick * 0.5 + 0.008 * S);
  targetOffset.add(bullRing);
  bullRingGeo.dispose();

  // ---- Stuck Tournament Arrows Embedded in Target Face ----
  const arrowLen = 0.52 * S;
  const rShaft = 0.0085 * S;
  const arrowShaftGeo = makeLatheProfile([
    [0, 0],
    [rShaft * 0.7, 0.02 * S],
    [rShaft, 0.08 * S],
    [rShaft * 0.92, arrowLen - 0.04 * S],
    [rShaft * 1.25, arrowLen - 0.015 * S],
    [0, arrowLen]
  ], 8);
  const vaneGeo = makeBeveledExtrude(
    [[0, 0], [0.026 * S, 0.018 * S], [0.022 * S, 0.085 * S], [0, 0.095 * S]],
    0.004 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }
  );
  const arrowPlacements = [
    { x: 0.035 * S, y: 0.028 * S, rx: 0.06, ry: -0.08 },
    { x: -L.rTarget * 0.32, y: L.rTarget * 0.24, rx: -0.08, ry: 0.10 },
    { x: L.rTarget * 0.44, y: -L.rTarget * 0.28, rx: 0.11, ry: -0.06 }
  ];
  for (const [ai, ap] of arrowPlacements.entries()) {
    const aGroup = new THREE.Group();
    aGroup.name = `stuck_arrow_${ai + 1}`;
    aGroup.position.set(ap.x, L.targetDropY + ap.y, L.targetThick * 0.5 - 0.045 * S);
    aGroup.rotation.set(Math.PI * 0.5 + ap.rx + (rand() - 0.5) * 0.05, ap.ry + (rand() - 0.5) * 0.05, rand() * Math.PI);
    const shaft = makeMesh(`stuck_arrow_shaft_${ai + 1}`, arrowShaftGeo, matWood);
    aGroup.add(shaft);
    const nock = makeMesh(`stuck_arrow_nock_${ai + 1}`, rivetGeo, matBrass);
    nock.position.set(0, arrowLen - 0.006 * S, 0);
    aGroup.add(nock);
    for (let vi = 0; vi < 3; vi++) {
      const vane = makeMesh(`stuck_arrow_vane_${ai + 1}_${vi + 1}`, vaneGeo, vi === 0 ? matCloth : matFletch);
      vane.position.set(0, arrowLen - 0.115 * S, 0);
      vane.rotation.y = (vi / 3) * Math.PI * 2;
      aGroup.add(vane);
    }
    targetOffset.add(aGroup);
  }

  // ---- Right-Side Reset Lever (Mandatory Hinge Mechanism Pivot) ----
  const leverPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.16 * S, 0.11 * S, 0.008 * S, 1, 2.8));
  const leverPlate = makeMesh('reset_lever_plate', leverPlateGeo, matIron);
  leverPlate.position.set(L.leverX + 0.014 * S, L.leverY, 0);
  animGroup.add(leverPlate);
  leverPlateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, 0], {
    role: 'reset_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 25] },
    defaultOpenRatio: recoilAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-0.32 + recoilAmount * 0.78, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.30 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const leverArm = markNamedPart(makeMesh('reset_lever_arm', leverArmGeo, matIron));
  leverArm.position.set(-0.020 * S, 0.13 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, seed: 11 });
  const leverKnob = makeMesh('reset_lever_knob', leverKnobGeo, matFletch);
  leverKnob.position.set(-0.020 * S, 0.29 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // ---- Optional Side Quiver Basket & Hanging Arena Lantern ----
  if (hasQuiverAndLantern) {
    // Grounded quiver plinth + flared leather quiver bucket
    const qBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rQuiver * 2.25, 0.048 * S, L.rQuiver * 2.25, 0.010 * S, 2, L.sm));
    const qBase = markNamedPart(makeMesh('quiver_base_plinth', qBaseGeo, matDarkWood));
    qBase.position.set(L.quiverX, 0.024 * S, L.quiverZ);
    animGroup.add(qBase);
    qBaseGeo.dispose();

    const qBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rQuiver * 0.86, 0],
      [L.rQuiver * 0.94, L.quiverH * 0.45],
      [L.rQuiver * 1.04, L.quiverH * 0.92],
      [L.rQuiver * 1.10, L.quiverH],
      [L.rQuiver * 0.88, L.quiverH],
      [L.rQuiver * 0.80, L.quiverH * 0.20],
      [0, L.quiverH * 0.16]
    ], 16);
    const qBody = markNamedPart(makeMesh('arena_quiver_bucket', qBodyGeo, matLeather));
    qBody.position.set(L.quiverX, 0.042 * S, L.quiverZ);
    animGroup.add(qBody);
    qBodyGeo.dispose();

    const qHoopGeo = new THREE.TorusGeometry(L.rQuiver * 0.98, 0.011 * S, 8, 18);
    for (const [hi, hy] of [[1, 0.18 * S], [2, L.quiverH - 0.04 * S]]) {
      const hoop = makeMesh(`quiver_brass_hoop_${hi}`, qHoopGeo, matBrass);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.quiverX, 0.042 * S + hy, L.quiverZ);
      animGroup.add(hoop);
    }
    qHoopGeo.dispose();

    // Spare arrows resting cleanly inside quiver
    for (let si = 0; si < 3; si++) {
      const ang = (si / 3) * Math.PI * 2 + 0.4;
      const spGroup = new THREE.Group();
      spGroup.name = `quiver_spare_arrow_${si + 1}`;
      spGroup.position.set(
        L.quiverX + Math.cos(ang) * L.rQuiver * 0.34,
        0.16 * S,
        L.quiverZ + Math.sin(ang) * L.rQuiver * 0.34
      );
      spGroup.rotation.set((si - 1) * 0.07, ang, (si % 2 === 0 ? 1 : -1) * 0.06);
      const spShaft = makeMesh(`quiver_arrow_shaft_${si + 1}`, arrowShaftGeo, matWood);
      spGroup.add(spShaft);
      for (let vi = 0; vi < 3; vi++) {
        const spVane = makeMesh(`quiver_arrow_vane_${si + 1}_${vi + 1}`, vaneGeo, matFletch);
        spVane.position.set(0, arrowLen - 0.115 * S, 0);
        spVane.rotation.y = (vi / 3) * Math.PI * 2;
        spGroup.add(spVane);
      }
      animGroup.add(spGroup);
    }

    // Hanging Brass Arena Lantern on upper-left post (+X)
    const lanX = L.postHalfX + 0.27 * S;
    const lanTopY = L.topBeamY - 0.06 * S;
    makeStrutBetween(
      'lantern_bracket_arm',
      [L.postHalfX, L.topBeamY + 0.03 * S, 0],
      [lanX + 0.03 * S, L.topBeamY + 0.03 * S, 0],
      0.016 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_bracket_brace',
      [L.postHalfX, L.topBeamY - 0.22 * S, 0],
      [lanX - 0.06 * S, L.topBeamY + 0.02 * S, 0],
      0.013 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_chain_link',
      [lanX, L.topBeamY + 0.02 * S, 0],
      [lanX, lanTopY - 0.10 * S, 0],
      0.009 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const lanY = lanTopY - 0.24 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [0.092 * S, 0],
      [0.072 * S, 0.045 * S],
      [0.026 * S, 0.088 * S],
      [0, 0.102 * S]
    ], 8);
    const lanCap = markNamedPart(makeMesh('arena_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanY + 0.075 * S, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [0.048 * S, 0.015 * S],
      [0.086 * S, 0.048 * S],
      [0, 0.048 * S]
    ], 8);
    const lanBase = makeMesh('arena_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanY - 0.115 * S, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [0.064 * S, 0],
      [0.072 * S, 0.145 * S],
      [0, 0.145 * S]
    ], 8);
    const lanGlass = makeMesh('arena_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanY - 0.068 * S, 0);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleY: 1.45, seed: 5 });
    const lanCore = markNamedPart(makeMesh('arena_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lanX, lanY + 0.005 * S, 0);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();
  }
  arrowShaftGeo.dispose(); vaneGeo.dispose(); rivetGeo.dispose();

  // ---- Optional Heraldic Pennant Flag & Top Range Plaque ----
  if (hasPennantBanner) {
    const plaqueW = Math.min(L.postHalfX * 1.45, 0.88 * S);
    const plaqueH = 0.21 * S;
    const plaqueY = L.topBeamY + 0.055 * S + plaqueH * 0.5 + 0.012 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.046 * S, 0.010 * S, 2, L.sm));
    const plaqueMesh = markNamedPart(makeMesh('arena_header_plaque', plaqueGeo, matDarkWood));
    plaqueMesh.position.set(0, plaqueY, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2514';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 52px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARENA RANGE', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.12 });

    mountSurfaceDecal('arena_plaque_sign', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Asymmetric heraldic pennant mast on upper-left post (+X)
    makeStrutBetween(
      'pennant_flag_mast',
      [L.postHalfX, L.postH - 0.04 * S, 0],
      [L.postHalfX, L.mastTopY, 0],
      [0.022 * S, 0.016 * S],
      matDarkWood,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0.028 * S],
      [0.014 * S, 0.068 * S],
      [0, 0.095 * S]
    ], 8);
    const finial = makeMesh('pennant_mast_finial', finialGeo, matBrass);
    finial.position.set(L.postHalfX, L.mastTopY - 0.006 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const flagW = 0.52 * S;
    const flagH = 0.24 * S;
    const flagGeo = makeSubdividedSheet(flagW, flagH, 0.008 * S, {
      segX: 8,
      segY: 4,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.58,
      curveZ: 0.028 * S,
      pleatAmp: 0.012 * S,
      pleatCount: 2,
      centered: true
    });
    flagGeo.translate(flagW * 0.5, 0, 0);
    const flagRig = bindAutoSkinByAxis('arena_pennant_flag', flagGeo, matCloth, {
      boneCount: 3,
      bonePrefix: 'flag',
      axis: 'x',
      pinRoot: true,
      parent: animGroup,
      ignoreGroundAlign: true
    });
    flagGeo.dispose();
    if (flagRig && flagRig.group) {
      flagRig.group.position.set(L.postHalfX + 0.016 * S, L.mastTopY - flagH * 0.55, 0);
      if (flagRig.mesh) flagRig.mesh.receiveShadow = false;
    }
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('slot_1', targetOffset, [0, L.targetDropY, L.targetThick * 0.5 + 0.01 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact']
  });
  addSocket('slot_2', animGroup, [L.quiverX, 0.05 * S, L.quiverZ], [0, 0, 0], {
    accepts: ['ammo_quiver', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topBeamY + (hasPennantBanner ? 0.28 * S : 0.06 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_archery_stand_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(targetOffset, {
    name: 'col_archery_target_boss',
    type: 'box',
    parentNode: targetOffset,
    layer: 'mechanism'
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