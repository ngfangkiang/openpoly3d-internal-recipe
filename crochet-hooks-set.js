// Asset: crochet_hooks_set | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan hinged wooden crochet hook organizer with graduated ergonomic hooks & yarn companion
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'crochet_hooks_set',
  name: 'Artisan Crochet Hooks Set',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crochet', 'crafting', 'hooks', 'yarn', 'artisan', 'wood', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside felt-lined crochet case tray for extra needles or small crafting tools',
    top_stack: 'Top center of closed lid for stacking patterns, pincushions, or small props',
    slot_1: 'Side workspace spot beside the case for a yarn bowl or accessory tin'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'pastel_atelier', 'midnight_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    },
    hookCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasYarnCompanion: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut Set',
      values: { colorway: 'artisan_walnut', accentColor: '', scale: 1.0, hookCount: 5, hasYarnCompanion: true, openAmount: 0.85, nightMode: false }
    },
    compact_min: {
      label: 'Compact Travel Case',
      values: { colorway: 'pastel_atelier', accentColor: '', scale: 0.75, hookCount: 3, hasYarnCompanion: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Master 7-Hook Atelier',
      values: { colorway: 'artisan_walnut', accentColor: '#FF9E2C', scale: 1.25, hookCount: 7, hasYarnCompanion: true, openAmount: 0.95, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Studio Lamp',
      values: { colorway: 'midnight_indigo', accentColor: '#00E5FF', scale: 1.05, hookCount: 5, hasYarnCompanion: true, openAmount: 0.80, nightMode: true }
    },
    alt_silhouette: {
      label: 'Pastel 7-Hook Box Only',
      values: { colorway: 'pastel_atelier', accentColor: '#FF3B6B', scale: 1.0, hookCount: 7, hasYarnCompanion: false, openAmount: 0.65, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_yarn_bowl',
    'tailor_brass_scissors',
    'stitch_marker_pincushion',
    'knitting_needle_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'pastel_atelier', 'midnight_indigo'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);
  const hookCount = clampInt(options.hookCount, 3, 7, 5);
  const hasYarnCompanion = options.hasYarnCompanion !== undefined ? Boolean(options.hasYarnCompanion) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, hookCount, hasYarnCompanion, openAmount, nightMode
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
    artisan_walnut: {
      wood: '#8C5B34', woodDark: '#633E22', felt: '#4E6B58', brass: '#D4A24C', metal: '#C2CCD6',
      gripA: '#C94B4B', gripB: '#3B8C6E', gripC: '#E09F3E', yarn: '#E8C496', yarnAlt: '#C94B4B', glow: '#FF9E2C'
    },
    pastel_atelier: {
      wood: '#C8A27A', woodDark: '#A37B54', felt: '#EED6D3', brass: '#DFB668', metal: '#CBD4DE',
      gripA: '#E57A96', gripB: '#6EB5C0', gripC: '#A98BD1', yarn: '#F29CB0', yarnAlt: '#7CC6C2', glow: '#FF6B9A'
    },
    midnight_indigo: {
      wood: '#3E4658', woodDark: '#2B3140', felt: '#243B4A', brass: '#C79B4B', metal: '#B8C4D0',
      gripA: '#2F6FD6', gripB: '#3FB98A', gripC: '#D65A7A', yarn: '#5E8EC8', yarnAlt: '#00C4D4', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 0.68 * S;
  const baseH = 0.135 * S;
  const baseD = 0.46 * S;
  const footH = 0.022 * S;
  const wallT = 0.036 * S;
  const recessD = baseH * 0.72;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const cavityFloorY = footH + (baseH - recessD);
  const feltH = 0.012 * S;
  const railH = 0.024 * S;
  const hookCenterY = cavityFloorY + feltH + railH + 0.014 * S;
  const lidH = 0.056 * S;
  const archH = 0.044 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rYarn = 0.115 * S;
  const rDish = 0.068 * S;
  const yarnX = baseW * 0.5 + rYarn + 0.048 * S;
  const yarnZ = -0.02 * S;
  const dishX = yarnX - 0.015 * S;
  const dishZ = yarnZ + rYarn + rDish + 0.028 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, innerW, innerD,
    cavityFloorY, feltH, railH, hookCenterY, lidH, archH, lidHingeY, lidHingeZ,
    rYarn, rDish, yarnX, yarnZ, dishX, dishZ,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matWood = makeMat('mat_case_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matWoodDark = makeMat('mat_case_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
  const matFelt = makeMat('mat_tray_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold' });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
  const matMetal = makeMat('mat_hook_metal', 'metal_hardware', { color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
  const matGripA = makeMat('mat_grip_a', 'primary_surface', { color: pal.gripA, roughness: 0.44, metalness: 0.03, microTexture: true, microKind: 'rubber' });
  const matGripB = makeMat('mat_grip_b', 'primary_surface', { color: pal.gripB, roughness: 0.44, metalness: 0.03, microTexture: true, microKind: 'rubber' });
  const matGripC = makeMat('mat_grip_c', 'primary_surface', { color: pal.gripC, roughness: 0.44, metalness: 0.03, microTexture: true, microKind: 'rubber' });
  const matYarn = makeMat('mat_yarn_main', 'cloth_accent', { color: pal.yarn, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket' });
  const matYarnAlt = makeMat('mat_yarn_alt', 'cloth_accent', { color: pal.yarnAlt, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold' });
  const matGlow = makeMat('mat_hook_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_case_wood_dark) matByName.mat_case_wood_dark.color.set(p.woodDark);
    if (matByName.mat_tray_felt) matByName.mat_tray_felt.color.set(p.felt);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_hook_metal) matByName.mat_hook_metal.color.set(p.metal);
    if (matByName.mat_grip_a) matByName.mat_grip_a.color.set(p.gripA);
    if (matByName.mat_grip_b) matByName.mat_grip_b.color.set(p.gripB);
    if (matByName.mat_grip_c) matByName.mat_grip_c.color.set(p.gripC);
    if (matByName.mat_yarn_main) matByName.mat_yarn_main.color.set(p.yarn);
    if (matByName.mat_yarn_alt) matByName.mat_yarn_alt.color.set(p.yarnAlt);
    if (matByName.mat_hook_glow) {
      matByName.mat_hook_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hook_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_hook_glow, gHex, 1.35);
    }
  });

  // Helper to assemble one complete ergonomic crochet hook aligned along -Z (handle +Z, hook head -Z)
  const buildCrochetHook = (prefix, gripMat, sizeScale, totalLen) => {
    const hookGrp = makeGroup(prefix);
    const gripLen = totalLen * 0.56;
    const ferruleLen = totalLen * 0.06;
    const shaftLen = totalLen * 0.30;
    const rGrip = 0.0155 * S * sizeScale;
    const rNeck = 0.0095 * S * sizeScale;
    const rShaft = 0.0052 * S * sizeScale;

    const handleGeo = makeLatheProfile([
      [0, -gripLen * 0.5],
      [rGrip * 0.62, -gripLen * 0.48],
      [rGrip * 0.96, -gripLen * 0.32],
      [rGrip * 1.06, -gripLen * 0.05],
      [rGrip * 0.88, gripLen * 0.24],
      [rNeck * 1.02, gripLen * 0.46],
      [0, gripLen * 0.5]
    ], 10);
    const handleMesh = makeMesh(`${prefix}_handle`, handleGeo, gripMat);
    handleMesh.rotation.x = -Math.PI * 0.5;
    handleMesh.position.set(0, 0, totalLen * 0.18);
    hookGrp.add(handleMesh);
    handleGeo.dispose();

    const thumbGeo = makeRoundedBox(rGrip * 1.38, rGrip * 0.42, gripLen * 0.30, rGrip * 0.18, 1, 2.5);
    const thumbMesh = makeMesh(`${prefix}_thumb_pad`, thumbGeo, matWoodDark);
    thumbMesh.position.set(0, rGrip * 0.78, totalLen * 0.06);
    hookGrp.add(thumbMesh);
    thumbGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, -ferruleLen * 0.5],
      [rNeck * 1.08, -ferruleLen * 0.45],
      [rNeck * 1.12, 0],
      [rShaft * 1.32, ferruleLen * 0.48],
      [0, ferruleLen * 0.5]
    ], 8);
    const ferruleMesh = makeMesh(`${prefix}_ferrule`, ferruleGeo, matBrass);
    ferruleMesh.rotation.x = -Math.PI * 0.5;
    ferruleMesh.position.set(0, 0, totalLen * 0.18 - gripLen * 0.5 - ferruleLen * 0.45);
    hookGrp.add(ferruleMesh);
    ferruleGeo.dispose();

    const shaftStartZ = totalLen * 0.18 - gripLen * 0.5 - ferruleLen * 0.85;
    const shaftGeo = makeLatheProfile([
      [0, 0],
      [rShaft * 1.18, 0.002 * S],
      [rShaft * 0.96, shaftLen * 0.55],
      [rShaft * 0.82, shaftLen],
      [0, shaftLen + 0.002 * S]
    ], 8);
    const shaftMesh = makeMesh(`${prefix}_shaft`, shaftGeo, matMetal);
    shaftMesh.rotation.x = -Math.PI * 0.5;
    shaftMesh.position.set(0, 0, shaftStartZ);
    hookGrp.add(shaftMesh);
    shaftGeo.dispose();

    const tipZ = shaftStartZ - shaftLen;
    const rHook = rShaft * 0.86;
    const hookPts = [
      [0, 0, tipZ + 0.006 * S],
      [0, -rHook * 0.35, tipZ - rHook * 1.5],
      [0, rHook * 0.45, tipZ - rHook * 3.1],
      [0, rHook * 1.65, tipZ - rHook * 3.5],
      [0, rHook * 2.15, tipZ - rHook * 2.2],
      [0, rHook * 1.55, tipZ - rHook * 0.7]
    ];
    const hookRadii = [rHook * 0.95, rHook * 0.72, rHook * 0.84, rHook * 0.90, rHook * 0.72, rHook * 0.48];
    const headGeo = makeTaperedTube(hookPts, hookRadii, 10, 6, { capEnds: true });
    const headMesh = makeMesh(`${prefix}_head`, headGeo, matMetal);
    hookGrp.add(headMesh);
    headGeo.dispose();

    return hookGrp;
  };

  // ---- Primary Case Base (True Hollow Cavity) ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('hook_case_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Velvet/Felt Tray Liner & Dual Hook Cradle Rails
  const feltGeo = makeRoundedBox(L.innerW - 0.010 * S, L.feltH, L.innerD - 0.010 * S, 0.004 * S, 1, 2.5);
  const feltMesh = markNamedPart(makeMesh('case_felt_liner', feltGeo, matFelt));
  feltMesh.position.set(0, L.cavityFloorY + L.feltH * 0.5 + 0.002 * S, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.018 * S, L.railH, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const [rIdx, rz] of [[1, -0.105 * S], [2, 0.105 * S]]) {
    const rail = makeMesh(`case_cradle_rail_${rIdx}`, railGeo, matWoodDark);
    rail.position.set(0, L.cavityFloorY + L.feltH + L.railH * 0.5, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // Chunky Brass Feet, Corner Guards & Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, 0.068 * S, 0.008 * S, 1, 3.0));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH + 0.006 * S, 0.036 * S, 0.007 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const corner = makeMesh(`case_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`case_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear Brass Hinge Knuckles (Back-3/4 Polish)
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.028 * S], [0.011 * S, -0.026 * S], [0.011 * S, 0.026 * S], [0, 0.028 * S]
  ], 8);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.038 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const barrel = makeMesh(`case_hinge_barrel_${hIdx}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`case_hinge_leaf_${hIdx}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.024 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose();
  hingeLeafGeo.dispose();

  // Front Brass Clasp Plate & Glowing Gem Affordance
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.028 * S], [0.048 * S, 0.028 * S], [0.038 * S, -0.036 * S], [0, -0.052 * S], [-0.038 * S, -0.036 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('case_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const claspGem = makeMesh('case_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0))), matGlow, false);
  claspGem.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(claspGem);

  // Front Brand Plaque Decal
  const matFrontPlaque = makeCanvasDecal('mat_case_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CROCHET ATELIER', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('case_front_plaque', baseMesh, matFrontPlaque, [0.22 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, -0.036 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Graduated Crochet Hooks Array (hookCount: 3..7) ----
  const gripMats = [matGripA, matGripB, matGripC];
  const hooksGroup = markNamedPart(makeGroup('crochet_hooks_tray'));
  animGroup.add(hooksGroup);
  const traySpanX = L.innerW - 0.088 * S;
  const hookLen = L.innerD * 0.88;

  for (let i = 0; i < hookCount; i++) {
    const t = hookCount > 1 ? i / (hookCount - 1) : 0.5;
    const hx = -traySpanX * 0.5 + t * traySpanX;
    const sizeScale = 0.78 + t * 0.40;
    const gripMat = gripMats[i % gripMats.length];
    const hookObj = buildCrochetHook(`crochet_hook_${i + 1}`, gripMat, sizeScale, hookLen);
    hookObj.position.set(hx, L.hookCenterY, 0.015 * S);
    hookObj.rotation.set(0, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.05);
    hooksGroup.add(hookObj);
  }

  // ---- Articulated Hollow Vaulted Lid (Zeroed Rest Pose) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.lidH + 0.010 * S, L.baseD + 0.016 * S, L.baseD + 0.018 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const band = makeMesh(`case_lid_band_${bIdx}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Top Brass Carry Handle (Top-Down & Back-3/4 Focal Hardware)
  const carryPts = [
    [-0.085 * S, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5],
    [-0.072 * S, L.lidH + L.archH + 0.038 * S, L.baseD * 0.5],
    [0, L.lidH + L.archH + 0.048 * S, L.baseD * 0.5],
    [0.072 * S, L.lidH + L.archH + 0.038 * S, L.baseD * 0.5],
    [0.085 * S, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5]
  ];
  const carryGeo = makeTaperedTube(carryPts, 0.009 * S, 12, 8, { capEnds: true });
  const carryHandle = markNamedPart(makeMesh('case_top_handle', carryGeo, matBrass));
  lidOffset.add(carryHandle);
  carryGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const haspMesh = makeMesh('case_lid_hasp', haspGeo, matBrass);
  haspMesh.position.set(0, -0.008 * S, L.baseD + 0.010 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Inside Lid: Hook Size Chart Board & Studio LED Light Strip
  const chartBoardGeo = makeRoundedBox(L.innerW * 0.78, 0.012 * S, L.innerD * 0.48, 0.004 * S, 1, 2.4);
  const chartBoard = makeMesh('lid_gauge_board', chartBoardGeo, matWoodDark);
  chartBoard.position.set(0, L.lidH + L.archH * 0.42, L.baseD * 0.5);
  lidOffset.add(chartBoard);
  chartBoardGeo.dispose();

  const matSizeChart = makeCanvasDecal('mat_lid_size_chart', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8C5B34';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3B2818';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRIC HOOK GAUGE', w * 0.5, 48, w - 32);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('2.5  3.5  4.5  5.5  6.5 mm', w * 0.5, 96, w - 32);
    for (let k = 0; k < 5; k++) {
      ctx2d.fillStyle = ['#C94B4B', '#3B8C6E', '#E09F3E', '#2F6FD6', '#A98BD1'][k];
      ctx2d.beginPath();
      ctx2d.arc(64 + k * 96, 146, 10 + k * 2.5, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 192, roughness: 0.48, metalness: 0.05 });
  mountSurfaceDecal('lid_size_chart_decal', chartBoard, matSizeChart, [L.innerW * 0.72, L.innerD * 0.42], {
    face: '-y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const ledBarGeo = makeRoundedBox(L.innerW * 0.68, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('lid_studio_led_bar', ledBarGeo, matGlow, false));
  ledBar.position.set(0, L.lidH * 0.46, L.baseD - 0.044 * S);
  lidOffset.add(ledBar);
  ledBarGeo.dispose();

  // ---- Optional Yarn Companion Cluster (Sum-of-Radii Spaced on +X) ----
  let yarnCluster = null;
  if (hasYarnCompanion) {
    yarnCluster = markNamedPart(makeGroup('yarn_companion_cluster'));
    animGroup.add(yarnCluster);

    const yarnGeo = makeSmoothBlob(L.rYarn, {
      wSeg: 14, hSeg: 10, amp: 0.045, freq: 4.5, scaleX: 1.04, scaleY: 0.88, scaleZ: 1.04, seed: 23
    });
    const yarnBall = markNamedPart(makeMesh('companion_yarn_ball', yarnGeo, matYarn));
    yarnBall.position.set(L.yarnX, L.rYarn * 0.86, L.yarnZ);
    yarnCluster.add(yarnBall);
    yarnGeo.dispose();

    // Wound Yarn Strands wrapping the skein
    for (let wIdx = 0; wIdx < 3; wIdx++) {
      const ang = (wIdx * Math.PI) / 3 + 0.35;
      const ringPts = [];
      for (let p = 0; p < 14; p++) {
        const th = (p / 14) * Math.PI * 2;
        const rx = Math.cos(th) * L.rYarn * 1.01;
        const ry = Math.sin(th) * L.rYarn * 0.88;
        ringPts.push([
          L.yarnX + rx * Math.cos(ang),
          L.rYarn * 0.86 + ry,
          L.yarnZ + rx * Math.sin(ang)
        ]);
      }
      const strandGeo = makeTaperedTube(ringPts, 0.011 * S, 14, 6, { closed: true });
      const strandMesh = makeMesh(`yarn_wrap_band_${wIdx + 1}`, strandGeo, wIdx === 1 ? matYarnAlt : matYarn);
      yarnCluster.add(strandMesh);
      strandGeo.dispose();
    }

    // Trailing Yarn Tail resting along floor
    const tailPts = [
      [L.yarnX - L.rYarn * 0.65, 0.016 * S, L.yarnZ + L.rYarn * 0.45],
      [L.yarnX - L.rYarn * 0.95, 0.009 * S, L.yarnZ + L.rYarn * 1.05],
      [L.yarnX - L.rYarn * 0.55, 0.009 * S, L.yarnZ + L.rYarn * 1.55],
      [L.yarnX - L.rYarn * 0.92, 0.008 * S, L.yarnZ + L.rYarn * 2.02]
    ];
    const tailGeo = makeTaperedTube(tailPts, 0.0075 * S, 12, 6, { capEnds: true });
    const tailMesh = makeMesh('yarn_trailing_strand', tailGeo, matYarnAlt);
    yarnCluster.add(tailMesh);
    tailGeo.dispose();

    // Hero Crochet Hook Tucked Diagonally into the Yarn Ball
    const heroHook = buildCrochetHook('hero_tucked_hook', matGripA, 1.18, 0.36 * S);
    heroHook.position.set(L.yarnX + 0.018 * S, L.rYarn * 1.28, L.yarnZ - 0.012 * S);
    heroHook.rotation.set(0.58, -0.42, -0.22);
    yarnCluster.add(heroHook);

    // Brass Stitch-Marker Dish & Colorful Markers
    const dishGeo = makeLatheProfile([
      [0, 0],
      [L.rDish * 0.72, 0],
      [L.rDish, 0.024 * S],
      [L.rDish * 0.88, 0.028 * S],
      [L.rDish * 0.68, 0.010 * S],
      [0, 0.008 * S]
    ], 14);
    const dishMesh = markNamedPart(makeMesh('stitch_marker_dish', dishGeo, matBrass));
    dishMesh.position.set(L.dishX, 0, L.dishZ);
    yarnCluster.add(dishMesh);
    dishGeo.dispose();

    const markerGeo = new THREE.TorusGeometry(0.013 * S, 0.004 * S, 6, 12);
    const markerOffsets = [[-0.018, 0.014, -0.010], [0.016, 0.014, -0.004], [0.0, 0.016, 0.016]];
    for (let m = 0; m < markerOffsets.length; m++) {
      const [mx, my, mz] = markerOffsets[m];
      const mk = makeMesh(`stitch_marker_${m + 1}`, markerGeo, gripMats[m % gripMats.length]);
      mk.position.set(L.dishX + mx * S, my * S, L.dishZ + mz * S);
      mk.rotation.set(Math.PI * 0.42, 0.5 * m, 0.25 * m);
      yarnCluster.add(mk);
    }
    markerGeo.dispose();
  }

  // ---- Standard Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [0, L.hookCenterY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.048 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.yarnX, 0.02 * S, L.yarnZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_crochet_case',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (yarnCluster) {
    addAutoCollider(yarnCluster, {
      name: 'col_yarn_companion',
      type: 'sphere',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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