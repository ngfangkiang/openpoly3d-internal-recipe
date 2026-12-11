// Asset: siege_archery_target | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Heavy timber A-frame siege archery target with recoil hinge, coiled straw boss,
// iron rim straps, sandbag ballast, range lantern, quiver bucket, and embedded arrows.

export const meta = {
  id: 'siege_archery_target',
  name: 'Siege Archery Target',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hit_target', 'recoil_hinge', 'customizable_colorway'],
  sceneTags: ['siege', 'archery', 'target', 'medieval', 'training', 'gameplay', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front bullseye center on the swinging target boss for projectile impact VFX or stuck arrows',
    slot_2: 'Side base slot next to the frame for spare quivers or weapon racks',
    top_stack: 'Top center of the timber siege mantlet hood for stacking pennants or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_siege',
      options: ['royal_siege', 'ironwood_bastion', 'ranger_camp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    embeddedArrows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 5,
      step: 1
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
      label: 'Royal Siege Target',
      values: { colorway: 'royal_siege', accentColor: '', targetRadius: 0.44, embeddedArrows: 3, recoilAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Fresh Practice Target',
      values: { colorway: 'ranger_camp', accentColor: '', targetRadius: 0.34, embeddedArrows: 0, recoilAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Bastion Boss',
      values: { colorway: 'ironwood_bastion', accentColor: '', targetRadius: 0.54, embeddedArrows: 5, recoilAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Range Impact',
      values: { colorway: 'ironwood_bastion', accentColor: '#FF9E2C', targetRadius: 0.46, embeddedArrows: 4, recoilAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ranger Camp Target',
      values: { colorway: 'ranger_camp', accentColor: '#00E5FF', targetRadius: 0.50, embeddedArrows: 2, recoilAmount: 0.4, nightMode: false, scale: 0.90 }
    }
  },
  relatedAssets: [
    'siege_arrow_quiver_rack',
    'medieval_wooden_mantlet',
    'iron_range_brazier',
    'training_sword_dummy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_siege', 'ironwood_bastion', 'ranger_camp'], 'royal_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetRadius = clamp(options.targetRadius, 0.34, 0.54, 0.44);
  const embeddedArrows = clampInt(options.embeddedArrows, 0, 5, 3);
  const recoilAmount = clamp(options.recoilAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, targetRadius, embeddedArrows, recoilAmount, nightMode, scale: scaleVal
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
    royal_siege: {
      wood: '#8F5E36', darkWood: '#5D3B20', straw: '#D8B464', cloth: '#C2B193',
      fletch: '#C93B4B', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C',
      ringOuter: '#FFF6E5', ringMid: '#2F5DA8', ringInner: '#C93B4B', ringBull: '#F2B83B',
      glow: '#FF9E2C'
    },
    ironwood_bastion: {
      wood: '#5E4635', darkWood: '#3D2D22', straw: '#C8A35A', cloth: '#9E9382',
      fletch: '#D97B29', leather: '#432D1E', iron: '#2D333B', brass: '#B88940',
      ringOuter: '#EFE6D5', ringMid: '#4A5568', ringInner: '#B83232', ringBull: '#FF9E2C',
      glow: '#FF9E2C'
    },
    ranger_camp: {
      wood: '#9C6F44', darkWood: '#6B4828', straw: '#E0C070', cloth: '#B5A88D',
      fletch: '#3B8C5A', leather: '#634126', iron: '#464F59', brass: '#D9AD52',
      ringOuter: '#FFF8EB', ringMid: '#3B8C5A', ringInner: '#C93B4B', ringBull: '#F4C44E',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_siege;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rTarget = targetRadius * S;
  const bossThick = 0.16 * S;
  const skidW = 0.105 * S;
  const skidH = 0.092 * S;
  const skidLen = 1.04 * S;
  const skidX = rTarget + 0.16 * S;
  const topBarX = rTarget + 0.14 * S;
  const legSpreadZFront = 0.18 * S;
  const legSpreadZRear = -0.44 * S;
  const hangDrop = rTarget + 0.16 * S;
  const targetCenterY = 0.44 * S + rTarget;
  const hingeY = targetCenterY + hangDrop;
  const topBarH = 0.105 * S;
  const topBarD = 0.115 * S;
  const topBarY = hingeY + topBarH * 0.5;
  const topBarW = topBarX * 2 + 0.34 * S;
  const hoodY = topBarY + topBarH * 0.5 + 0.052 * S;
  const rQuiver = 0.105 * S;
  const quiverH = 0.42 * S;
  const quiverX = -(skidX + skidW * 0.5 + rQuiver + 0.03 * S);
  const quiverZ = 0.14 * S;
  const lanternX = topBarX + 0.21 * S;
  const lanternTopY = topBarY - 0.02 * S;
  const rLantern = 0.078 * S;

  const L = strictLayout({
    S, rTarget, bossThick, skidW, skidH, skidLen, skidX, topBarX,
    legSpreadZFront, legSpreadZRear, hangDrop, targetCenterY, hingeY,
    topBarH, topBarD, topBarY, topBarW, hoodY,
    rQuiver, quiverH, quiverX, quiverZ, lanternX, lanternTopY, rLantern
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_target_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_target_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matStraw = makeMat('mat_target_straw', 'primary_surface', {
    color: pal.straw, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket', weathering: 'subtle'
  });
  const matCloth = makeMat('mat_target_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFletch = makeMat('mat_arrow_fletch', 'cloth_accent', {
    color: pal.fletch, roughness: 0.72, metalness: 0.02, microKind: 'cloth'
  });
  const matLeather = makeMat('mat_target_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matIron = makeMat('mat_target_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_target_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_siege;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_target_wood) matByName.mat_target_wood.color.set(p.wood);
    if (matByName.mat_target_dark_wood) matByName.mat_target_dark_wood.color.set(p.darkWood);
    if (matByName.mat_target_straw) matByName.mat_target_straw.color.set(p.straw);
    if (matByName.mat_target_cloth) matByName.mat_target_cloth.color.set(p.cloth);
    if (matByName.mat_arrow_fletch) matByName.mat_arrow_fletch.color.set(p.fletch);
    if (matByName.mat_target_leather) matByName.mat_target_leather.color.set(p.leather);
    if (matByName.mat_target_iron) matByName.mat_target_iron.color.set(p.iron);
    if (matByName.mat_target_brass) matByName.mat_target_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // 1. Ground Skids, Tie Beams, Iron Stakes & Rear Ballast Sandbags
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidLen, 0.016 * S, 2, smooth, 0.95);
  const stakeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.008 * S, 0.02 * S], [0.018 * S, 0.16 * S],
    [0.026 * S, 0.18 * S], [0.024 * S, 0.21 * S], [0, 0.215 * S]
  ], 8));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.024 * S, L.skidH + 0.014 * S, 0.068 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`base_skid_${tag}`, skidGeo, matWood));
    skid.position.set(sx * L.skidX, L.skidH * 0.5, -0.06 * S);
    animGroup.add(skid);

    for (const [endTag, zEnd] of [['f', 0.36 * S], ['b', -0.46 * S]]) {
      const clampBracket = makeMesh(`skid_clamp_${tag}_${endTag}`, clampGeo, matIron);
      clampBracket.position.set(sx * L.skidX, L.skidH * 0.52, zEnd);
      animGroup.add(clampBracket);

      const stake = makeMesh(`ground_stake_${tag}_${endTag}`, stakeGeo, matIron);
      stake.position.set(sx * (L.skidX + L.skidW * 0.56), 0, zEnd);
      stake.rotation.z = sx * -0.14;
      animGroup.add(stake);

      const rv = makeMesh(`skid_rivet_${tag}_${endTag}`, rivetGeo, matBrass);
      rv.position.set(sx * L.skidX, L.skidH + 0.008 * S, zEnd);
      animGroup.add(rv);
    }

    // Front upright leg + rear diagonal A-frame strut
    makeStrutBetween(
      `frame_leg_front_${tag}`,
      [sx * L.skidX, L.skidH * 0.55, L.legSpreadZFront],
      [sx * L.topBarX, L.topBarY - 0.01 * S, 0],
      [0.056 * S, 0.048 * S],
      matWood,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `frame_strut_rear_${tag}`,
      [sx * L.skidX, L.skidH * 0.55, L.legSpreadZRear],
      [sx * L.topBarX, L.topBarY - 0.03 * S, -0.01 * S],
      [0.046 * S, 0.040 * S],
      matDarkWood,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    // Side knee brace connecting front leg to rear strut
    makeStrutBetween(
      `frame_side_brace_${tag}`,
      [sx * (L.skidX - 0.01 * S), L.skidH + 0.34 * S, 0.12 * S],
      [sx * (L.skidX - 0.01 * S), L.skidH + 0.34 * S, -0.32 * S],
      [0.028 * S, 0.028 * S],
      matDarkWood,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  skidGeo.dispose(); stakeGeo.dispose(); clampGeo.dispose();

  // Rear & Front Cross-Tie Beams (stepped below skid top to avoid coplanar Z-fighting)
  const rearTieGeo = makeRoundedBox(L.skidX * 2 - L.skidW * 0.72, L.skidH - 0.014 * S, 0.095 * S, 0.014 * S, 2, smooth);
  const rearTie = markNamedPart(makeMesh('base_rear_tie', rearTieGeo, matDarkWood));
  rearTie.position.set(0, (L.skidH - 0.014 * S) * 0.5, -0.42 * S);
  animGroup.add(rearTie);
  rearTieGeo.dispose();

  const frontTieGeo = makeRoundedBox(L.skidX * 2 - L.skidW * 0.72, L.skidH * 0.68, 0.072 * S, 0.012 * S, 2, smooth);
  const frontTie = makeMesh('base_front_tie', frontTieGeo, matDarkWood);
  frontTie.position.set(0, (L.skidH * 0.68) * 0.5, 0.30 * S);
  animGroup.add(frontTie);
  frontTieGeo.dispose();

  // Twin Ballast Sandbags on Rear Tie Beam (Back-3/4 & Top-Down Detail)
  const bagGeo = makeSmoothBlob(0.16 * S, {
    wSeg: 12, hSeg: 9, amp: 0.06, freq: 2.6, scaleX: 1.45, scaleY: 0.56, scaleZ: 0.88, seed: 19
  });
  const bagStrapGeo = makeTaperedTube([
    [0, -0.075 * S, -0.125 * S], [0, 0.082 * S, -0.115 * S],
    [0, 0.088 * S, 0.115 * S], [0, -0.075 * S, 0.125 * S]
  ], 0.012 * S, 16, 6, { closed: true, profile: 'strap', aspect: 0.45 });

  for (const [bIdx, bx] of [[1, -0.22 * S], [2, 0.22 * S]]) {
    const bag = makeMesh(`ballast_sandbag_${bIdx}`, bagGeo, matCloth);
    bag.position.set(bx, L.skidH + 0.048 * S, -0.42 * S);
    bag.rotation.set(0.03 * (rand() - 0.5), 0.12 * (bIdx === 1 ? 1 : -1), 0.04 * (rand() - 0.5));
    animGroup.add(bag);

    const strap = makeMesh(`ballast_strap_${bIdx}`, bagStrapGeo, matLeather);
    strap.position.set(bx, L.skidH + 0.046 * S, -0.42 * S);
    animGroup.add(strap);
  }
  bagGeo.dispose(); bagStrapGeo.dispose();

  // 2. Top Siege Crossbeam, Iron End-Caps & Slanted Mantlet Rain Hood
  const topBarGeo = makeRoundedBox(L.topBarW, L.topBarH, L.topBarD, 0.018 * S, 2, smooth);
  const topBar = markNamedPart(makeMesh('frame_top_crossbeam', topBarGeo, matWood));
  topBar.position.set(0, L.topBarY, 0);
  animGroup.add(topBar);
  topBarGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.topBarH + 0.018 * S, L.topBarD + 0.018 * S, 0.010 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`top_beam_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matIron);
    cap.position.set(sx * (L.topBarW * 0.5 - 0.032 * S), L.topBarY, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const hoodGeo = makeRoundedBox(L.topBarW * 0.94, 0.044 * S, 0.28 * S, 0.012 * S, 2, smooth);
  const hoodMesh = markNamedPart(makeMesh('siege_mantlet_hood', hoodGeo, matDarkWood));
  hoodMesh.position.set(0, L.hoodY, 0.01 * S);
  hoodMesh.rotation.x = 0.16;
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const hoodTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.296 * S, 0.008 * S, 1, 3.0));
  for (const [hIdx, hx] of [[1, -L.topBarX * 0.68], [2, 0], [3, L.topBarX * 0.68]]) {
    const hTrim = makeMesh(`hood_iron_strap_${hIdx}`, hoodTrimGeo, matIron);
    hTrim.position.set(hx, L.hoodY, 0.01 * S);
    hTrim.rotation.x = 0.16;
    animGroup.add(hTrim);
  }
  hoodTrimGeo.dispose();

  // 3. Hero Asymmetry A: Left Cantilever Brass Range Lantern (+X)
  makeStrutBetween(
    'lantern_arm_main',
    [L.topBarX + 0.04 * S, L.topBarY, 0],
    [L.lanternX + 0.04 * S, L.topBarY + 0.01 * S, 0],
    [0.016 * S, 0.013 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_arm_brace',
    [L.topBarX + 0.02 * S, L.topBarY - 0.18 * S, 0.01 * S],
    [L.lanternX - 0.02 * S, L.topBarY, 0],
    [0.011 * S, 0.011 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );

  const lanternGroup = makeOffsetGroup(animGroup, 'range_lantern_group', {
    pos: [L.lanternX, L.lanternTopY - 0.16 * S, 0]
  });
  const lanternHook = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 6, 12), matIron);
  lanternHook.position.set(0, 0.145 * S, 0);
  lanternGroup.add(lanternHook);

  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.125 * S], [0.028 * S, 0.115 * S], [L.rLantern * 1.15, 0.072 * S],
    [L.rLantern * 1.15, 0.058 * S], [L.rLantern * 0.85, 0.058 * S], [0, 0.058 * S]
  ], 10));
  lanternGroup.add(markNamedPart(makeMesh('lantern_brass_cap', lanternCapGeo, matBrass)));
  lanternCapGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.105 * S], [0.036 * S, -0.095 * S], [L.rLantern * 1.05, -0.072 * S],
    [L.rLantern * 1.05, -0.056 * S], [0, -0.056 * S]
  ], 10));
  lanternGroup.add(makeMesh('lantern_brass_base', lanternBaseGeo, matBrass));
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.88, L.rLantern * 0.78, 0.116 * S, 10);
  lanternGroup.add(makeMesh('lantern_glass_body', lanternGlassGeo, matGlass, false));
  lanternGlassGeo.dispose();

  const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.44, 0));
  const lanternCore = markNamedPart(makeMesh('lantern_flame_core', lanternCoreGeo, matLanternCore, false));
  lanternCore.scale.set(0.85, 1.35, 0.85);
  lanternGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  for (let ci = 0; ci < 4; ci++) {
    const a = (ci * Math.PI) / 2 + Math.PI / 4;
    const rx = Math.cos(a) * L.rLantern * 0.94;
    const rz = Math.sin(a) * L.rLantern * 0.94;
    makeStrutBetween(
      `lantern_cage_rib_${ci + 1}`,
      [rx, -0.062 * S, rz],
      [rx, 0.062 * S, rz],
      0.006 * S,
      matIron,
      { embed: 0.006 * S, radialSeg: 6, parent: lanternGroup }
    );
  }

  // 4. Hero Asymmetry B: Right Side Ground Quiver Bucket (-X) with Spare Arrows
  const quiverGeo = makeLatheProfile([
    [0, 0], [L.rQuiver * 0.86, 0], [L.rQuiver * 0.92, 0.03 * S],
    [L.rQuiver, L.quiverH], [L.rQuiver * 0.82, L.quiverH],
    [L.rQuiver * 0.74, 0.06 * S], [0, 0.06 * S]
  ], 12);
  const quiverMesh = markNamedPart(makeMesh('spare_quiver_bucket', quiverGeo, matDarkWood));
  quiverMesh.position.set(L.quiverX, 0, L.quiverZ);
  animGroup.add(quiverMesh);
  quiverGeo.dispose();

  for (const [qIdx, qy, qr] of [[1, 0.09 * S, L.rQuiver * 0.96], [2, L.quiverH - 0.06 * S, L.rQuiver * 1.02]]) {
    const hoop = makeMesh(`quiver_hoop_${qIdx}`, new THREE.TorusGeometry(qr, 0.009 * S, 6, 14), matIron);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.set(L.quiverX, qy, L.quiverZ);
    animGroup.add(hoop);
  }

  const spareShaftGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.52 * S, 6);
  const spareFletchGeo = makeRoundedBox(0.005 * S, 0.075 * S, 0.026 * S, 0.0015 * S, 1, 2.2);
  for (const [sIdx, ox, oz, rx, rz] of [
    [1, -0.022 * S, 0.015 * S, 0.14, 0.18],
    [2, 0.024 * S, -0.018 * S, -0.12, -0.14],
    [3, 0.004 * S, 0.022 * S, 0.16, -0.08]
  ]) {
    const spareGroup = makeOffsetGroup(animGroup, `spare_arrow_${sIdx}`, {
      pos: [L.quiverX + ox, 0.32 * S, L.quiverZ + oz],
      rot: [rx, 0, rz]
    });
    spareGroup.add(makeMesh(`spare_arrow_shaft_${sIdx}`, spareShaftGeo, matWood));
    for (let fi = 0; fi < 3; fi++) {
      const vane = makeMesh(`spare_arrow_vane_${sIdx}_${fi + 1}`, spareFletchGeo, matFletch);
      const ang = (fi * Math.PI * 2) / 3;
      vane.position.set(Math.sin(ang) * 0.012 * S, 0.21 * S, Math.cos(ang) * 0.012 * S);
      vane.rotation.y = ang;
      spareGroup.add(vane);
    }
  }
  spareShaftGeo.dispose(); spareFletchGeo.dispose();

  // 5. Hinged Recoil Target Assembly (Zeroed lever_pivot -> target_recoil_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'target_recoil_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-10, 48] },
    defaultOpenRatio: recoilAmount
  }));
  const targetOffset = makeOffsetGroup(leverPivot, 'target_recoil_offset', {
    rot: [recoilAmount * 0.68, 0, 0]
  });

  // Twin Iron Hanger Rings & Straps
  const hangerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.hangDrop - L.rTarget * 0.72, 0.016 * S, 0.005 * S, 1, 3.0));
  const hangerRingGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const hx = sx * L.rTarget * 0.48;
    const hTag = sx > 0 ? 'l' : 'r';
    const ring = makeMesh(`hanger_ring_${hTag}`, hangerRingGeo, matIron);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(hx, 0.012 * S, 0);
    targetOffset.add(ring);

    const strap = makeMesh(`hanger_strap_${hTag}`, hangerStrapGeo, matIron);
    strap.position.set(hx, -(L.hangDrop - L.rTarget * 0.72) * 0.5, 0);
    targetOffset.add(strap);
  }
  hangerStrapGeo.dispose(); hangerRingGeo.dispose();

  // Coiled Straw Target Boss Disc (Watertight Lathe Profile, rotated to face +Z)
  const halfT = L.bossThick * 0.5;
  const bossGeo = makeLatheProfile([
    [0, -halfT],
    [L.rTarget * 0.94, -halfT],
    [L.rTarget, -halfT * 0.72],
    [L.rTarget * 1.02, 0],
    [L.rTarget, halfT * 0.72],
    [L.rTarget * 0.94, halfT],
    [0, halfT]
  ], 24);
  bossGeo.rotateX(Math.PI / 2);
  const bossMesh = markNamedPart(makeMesh('target_straw_boss', bossGeo, matStraw));
  bossMesh.position.set(0, -L.hangDrop, 0);
  targetOffset.add(bossMesh);
  bossGeo.dispose();

  // Forged Iron Rim Hoop & 6 Perimeter Rivet Clamps
  const rimHoopGeo = new THREE.TorusGeometry(L.rTarget * 1.015, 0.022 * S, 10, 28);
  const rimHoop = markNamedPart(makeMesh('target_iron_rim', rimHoopGeo, matIron));
  rimHoop.position.set(0, -L.hangDrop, 0);
  targetOffset.add(rimHoop);
  rimHoopGeo.dispose();

  const rimClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.068 * S, L.bossThick + 0.026 * S, 0.008 * S, 1, 3.0));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + Math.PI / 6;
    const cx = Math.cos(ang) * (L.rTarget * 0.99);
    const cy = -L.hangDrop + Math.sin(ang) * (L.rTarget * 0.99);
    const rClamp = makeMesh(`rim_clamp_${i + 1}`, rimClampGeo, matIron);
    rClamp.position.set(cx, cy, 0);
    rClamp.rotation.z = ang + Math.PI / 2;
    targetOffset.add(rClamp);

    const rv = makeMesh(`rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * (L.rTarget * 0.95), -L.hangDrop + Math.sin(ang) * (L.rTarget * 0.95), halfT + 0.012 * S);
    targetOffset.add(rv);
  }
  rimClampGeo.dispose(); rivetGeo.dispose();

  // Rear Oak Backing Cross-Battens (Back-3/4 Polish, offset in Z for zero Z-fighting)
  const battenHGeo = makeRoundedBox(L.rTarget * 1.62, 0.088 * S, 0.028 * S, 0.008 * S, 1, smooth);
  const battenH = makeMesh('target_back_batten_h', battenHGeo, matDarkWood);
  battenH.position.set(0, -L.hangDrop, -(halfT + 0.012 * S));
  targetOffset.add(battenH);
  battenHGeo.dispose();

  const battenVGeo = makeRoundedBox(0.088 * S, L.rTarget * 1.62, 0.028 * S, 0.008 * S, 1, smooth);
  const battenV = makeMesh('target_back_batten_v', battenVGeo, matWood);
  battenV.position.set(0, -L.hangDrop, -(halfT + 0.022 * S));
  targetOffset.add(battenV);
  battenVGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.135 * S, 0.020 * S, 0.010 * S, 1, 3.0));
  const backPlate = makeMesh('target_back_boss_plate', backPlateGeo, matIron);
  backPlate.position.set(0, -L.hangDrop, -(halfT + 0.036 * S));
  targetOffset.add(backPlate);
  backPlateGeo.dispose();

  // 6. Circular Painted Bullseye Decal (512px, clipCircle + shape: 'circle')
  const matTargetDecal = makeCanvasDecal('mat_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = w * 0.48;
    const rings = [
      { r: 1.00, fill: pal.ringOuter },
      { r: 0.94, fill: '#2B2620' },
      { r: 0.90, fill: pal.ringOuter },
      { r: 0.72, fill: pal.ringMid },
      { r: 0.52, fill: pal.ringOuter },
      { r: 0.36, fill: pal.ringInner },
      { r: 0.17, fill: pal.ringBull }
    ];
    for (const ring of rings) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, maxR * ring.r, 0, Math.PI * 2);
      ctx2d.fillStyle = ring.fill;
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(40, 28, 16, 0.28)';
    ctx2d.lineWidth = 4;
    for (let k = 0; k < 12; k++) {
      const a = (k * Math.PI) / 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * maxR * 0.74, cy + Math.sin(a) * maxR * 0.74);
      ctx2d.lineTo(cx + Math.cos(a) * maxR * 0.88, cy + Math.sin(a) * maxR * 0.88);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR * 0.05, 0, Math.PI * 2);
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.fill();
  }, { width: 512, height: 512, roughness: 0.74, metalness: 0.02, clipCircle: true });

  const decalDiam = L.rTarget * 1.80;
  mountSurfaceDecal('target_bullseye_face', bossMesh, matTargetDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: targetOffset
  });

  // 7. Embedded Siege Arrows (0..5 structure knob, parented to targetOffset)
  if (embeddedArrows > 0) {
    const arrowSpecs = [
      { ux: 0.02, uy: 0.03, pitch: 0.06, yaw: -0.05 },
      { ux: -0.24, uy: 0.22, pitch: 0.12, yaw: 0.10 },
      { ux: 0.30, uy: -0.18, pitch: -0.08, yaw: -0.14 },
      { ux: -0.44, uy: -0.34, pitch: -0.14, yaw: 0.12 },
      { ux: 0.16, uy: 0.52, pitch: 0.16, yaw: -0.08 }
    ];
    const shaftGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0075 * S, 0.54 * S, 7);
    shaftGeo.rotateX(Math.PI / 2);
    const ferruleGeo = new THREE.CylinderGeometry(0.011 * S, 0.010 * S, 0.028 * S, 7);
    ferruleGeo.rotateX(Math.PI / 2);
    const nockGeo = new THREE.SphereGeometry(0.009 * S, 6, 6);
    const vaneGeo = makeRoundedBox(0.005 * S, 0.026 * S, 0.082 * S, 0.0015 * S, 1, 2.2);

    for (let ai = 0; ai < embeddedArrows; ai++) {
      const sp = arrowSpecs[ai];
      const ax = sp.ux * L.rTarget * 0.85;
      const ay = -L.hangDrop + sp.uy * L.rTarget * 0.85;
      const arrowGroup = makeOffsetGroup(targetOffset, `embedded_arrow_${ai + 1}`, {
        pos: [ax, ay, halfT],
        rot: [sp.pitch, sp.yaw, 0]
      });

      const shaft = makeMesh(`arrow_shaft_${ai + 1}`, shaftGeo, matWood);
      shaft.position.set(0, 0, 0.20 * S);
      arrowGroup.add(shaft);

      const ferrule = makeMesh(`arrow_ferrule_${ai + 1}`, ferruleGeo, matIron);
      ferrule.position.set(0, 0, 0.008 * S);
      arrowGroup.add(ferrule);

      const nock = makeMesh(`arrow_nock_${ai + 1}`, nockGeo, matBrass);
      nock.position.set(0, 0, 0.47 * S);
      arrowGroup.add(nock);

      for (let fi = 0; fi < 3; fi++) {
        const ang = (fi * Math.PI * 2) / 3 + ai * 0.5;
        const vane = makeMesh(`arrow_vane_${ai + 1}_${fi + 1}`, vaneGeo, matFletch);
        vane.position.set(Math.cos(ang) * 0.014 * S, Math.sin(ang) * 0.014 * S, 0.41 * S);
        vane.rotation.z = ang + Math.PI / 2;
        arrowGroup.add(vane);
      }
    }
    shaftGeo.dispose(); ferruleGeo.dispose(); nockGeo.dispose(); vaneGeo.dispose();
  }

  // 8. Sockets & Colliders
  addSocket('slot_1', targetOffset, [0, -L.hangDrop, halfT + 0.012 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.quiverX, L.quiverH + 0.02 * S, L.quiverZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hoodY + 0.028 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([topBar, rearTie, hoodMesh], {
    name: 'col_target_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bossMesh, {
    name: 'col_target_boss',
    type: 'box',
    parentNode: targetOffset,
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