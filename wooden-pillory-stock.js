// Asset: wooden_pillory_stock | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_pillory_stock',
  name: 'Wooden Pillory Stock',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_yoke', 'medieval_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'pillory', 'stocks', 'wood', 'iron', 'prop', 'town_square'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center neck opening between lower and upper wooden yoke beams',
    top_stack: 'Top center crest of the hinged upper yoke beam for placing props or notices',
    slot_1: 'Left wrist opening in the wooden yoke beam',
    slot_2: 'Right wrist opening in the wooden yoke beam'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'dark_dungeon', 'royal_square']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 1.05,
      max: 1.50,
      step: 0.05
    },
    hasPlatformAndLantern: {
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
      label: 'Town Square Pillory',
      values: { colorway: 'weathered_oak', accentColor: '', beamWidth: 1.24, hasPlatformAndLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dungeon Cell Stocks',
      values: { colorway: 'dark_dungeon', accentColor: '', beamWidth: 1.05, hasPlatformAndLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Plaza Pillory',
      values: { colorway: 'royal_square', accentColor: '', beamWidth: 1.50, hasPlatformAndLantern: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern Watch Pillory',
      values: { colorway: 'dark_dungeon', accentColor: '#FF9E2C', beamWidth: 1.30, hasPlatformAndLantern: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Wide Yoke',
      values: { colorway: 'royal_square', accentColor: '#00E5FF', beamWidth: 1.40, hasPlatformAndLantern: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_dungeon_shackles',
    'wooden_notice_board',
    'medieval_guard_lantern',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'dark_dungeon', 'royal_square'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamWidth = clamp(options.beamWidth, 1.05, 1.50, 1.24);
  const hasPlatformAndLantern = options.hasPlatformAndLantern !== undefined ? Boolean(options.hasPlatformAndLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamWidth, hasPlatformAndLantern, openAmount, nightMode, scale: scaleVal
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
    weathered_oak: { wood: '#96663C', woodDark: '#6A4425', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', parchment: '#EFE2C6' },
    dark_dungeon:  { wood: '#664832', woodDark: '#473020', iron: '#2C323B', brass: '#B68A45', glow: '#FF9E2C', parchment: '#DDD0B4' },
    royal_square:  { wood: '#8B542E', woodDark: '#5B341B', iron: '#3F4854', brass: '#E3B452', glow: '#FFB74D', parchment: '#F7ECD5' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const beamW = beamWidth * S;
  const beamD = 0.092 * S;
  const postW = 0.112 * S;
  const postD = 0.118 * S;
  const postX = beamW * 0.44;
  const upperHalfW = postX - postW * 0.5 - 0.012 * S;
  const platH = hasPlatformAndLantern ? 0.12 * S : 0.0;
  const platW = beamW + 0.38 * S;
  const platD = 0.94 * S;
  const baseTopY = hasPlatformAndLantern ? platH - 0.008 * S : 0.0;
  const skidH = 0.105 * S;
  const skidW = 0.155 * S;
  const skidD = 0.78 * S;
  const postH = 1.44 * S;
  const postBaseY = baseTopY + skidH * 0.65;
  const postTopY = postBaseY + postH;
  const yokeHalfH = 0.195 * S;
  const yokeSplitY = baseTopY + 1.08 * S;
  const rNeck = 0.095 * S;
  const rWrist = 0.052 * S;
  const wristX = Math.min(upperHalfW - rWrist - 0.062 * S, 0.255 * S);
  const rRivet = 0.011 * S;
  const rHinge = 0.022 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, beamW, beamD, postW, postD, postX, upperHalfW,
    platH, platW, platD, baseTopY, skidH, skidW, skidD,
    postH, postBaseY, postTopY, yokeHalfH, yokeSplitY,
    rNeck, rWrist, wristX, rRivet, rHinge, smoothVal,
    hasPlatformAndLantern
  });

  const matWood = makeMat('mat_pillory_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pillory_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_pillory_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_pillory_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_pillory_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_pillory_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pillory_wood) matByName.mat_pillory_wood.color.set(p.wood);
    if (matByName.mat_pillory_wood_dark) matByName.mat_pillory_wood_dark.color.set(p.woodDark);
    if (matByName.mat_pillory_iron) matByName.mat_pillory_iron.color.set(p.iron);
    if (matByName.mat_pillory_brass) matByName.mat_pillory_brass.color.set(p.brass);
    if (matByName.mat_pillory_glow) {
      matByName.mat_pillory_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pillory_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pillory_glow, gHex, 1.55);
    }
  });

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  if (L.hasPlatformAndLantern) {
    const sleeperGeo = makeRoundedBox(L.platW - 0.10 * S, L.platH * 0.56, 0.12 * S, 0.014 * S, 2, L.smoothVal);
    for (const [si, sz] of [[-1, -L.platD * 0.34], [1, L.platD * 0.34]]) {
      const sleeper = makeMesh(`platform_sleeper_${si > 0 ? 'f' : 'b'}`, sleeperGeo, matWoodDark);
      sleeper.position.set(0, L.platH * 0.28, sz);
      animGroup.add(sleeper);
    }
    sleeperGeo.dispose();

    const plankCount = 5;
    const plankGap = 0.010 * S;
    const plankD = (L.platD - plankGap * (plankCount - 1)) / plankCount;
    const plankH = L.platH * 0.48;
    const plankGeo = makeRoundedBox(L.platW, plankH, plankD, 0.012 * S, 2, L.smoothVal);
    for (let i = 0; i < plankCount; i++) {
      const pz = -L.platD * 0.5 + plankD * 0.5 + i * (plankD + plankGap);
      const plank = makeMesh(`platform_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
      plank.position.set((rand() - 0.5) * 0.010 * S, L.platH - plankH * 0.5, pz);
      plank.rotation.y = (rand() - 0.5) * 0.014;
      animGroup.add(plank);
    }
    plankGeo.dispose();

    const stepGeo = makeRoundedBox(L.platW * 0.54, L.platH * 0.50, 0.22 * S, 0.014 * S, 2, L.smoothVal);
    const stepMesh = markNamedPart(makeMesh('platform_front_step', stepGeo, matWood));
    stepMesh.position.set(0, L.platH * 0.25, L.platD * 0.5 + 0.095 * S);
    animGroup.add(stepMesh);
    stepGeo.dispose();

    const trimCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.platH * 0.56, 0.068 * S, 0.010 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tc = makeMesh(`platform_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trimCornerGeo, matIron);
        tc.position.set(sx * (L.platW * 0.5 - 0.022 * S), L.platH - plankH * 0.5, sz * (L.platD * 0.5 - 0.022 * S));
        animGroup.add(tc);
      }
    }
    trimCornerGeo.dispose();
  }

  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.018 * S, 2, L.smoothVal);
  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, L.skidH * 0.72, 0.052 * S, 0.008 * S, 1, 3.0));
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.016 * S, 2, L.smoothVal, 0.96);
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.048 * S, L.postD + 0.036 * S, 0.012 * S, 2, L.smoothVal, 0.86));
  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.020 * S, 0.054 * S, L.postD + 0.020 * S, 0.009 * S, 1, 3.0));
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.72, 0.14 * S, 0.018 * S, 0.005 * S, 1, 3.0));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const skid = markNamedPart(makeMesh(`pillory_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(px, L.baseTopY + L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`skid_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, skidCapGeo, matIron);
      cap.position.set(px, L.baseTopY + L.skidH * 0.5, sz * (L.skidD * 0.5 - 0.032 * S));
      animGroup.add(cap);

      const brace = makeStrutBetween(
        `pillory_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.baseTopY + L.skidH * 0.72, sz * (L.skidD * 0.39)],
        [px, L.baseTopY + 0.58 * S, sz * (L.postD * 0.25)],
        [0.036 * S, 0.032 * S],
        matWoodDark,
        { embed: 0.026 * S, radialSeg: 8, parent: animGroup }
      );
      brace.rotation.z += (rand() - 0.5) * 0.015;
    }

    const post = markNamedPart(makeMesh(`pillory_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.postBaseY + L.postH * 0.5, 0);
    animGroup.add(post);

    const pCap = makeMesh(`pillory_post_cap_${tag}`, postCapGeo, matWoodDark);
    pCap.position.set(px, L.postTopY + 0.016 * S, 0);
    animGroup.add(pCap);

    for (const [ci, cy] of [[1, L.postBaseY + 0.16 * S], [2, L.yokeSplitY - L.yokeHalfH - 0.028 * S], [3, L.postTopY - 0.075 * S]]) {
      const collar = makeMesh(`post_collar_${tag}_${ci}`, postCollarGeo, matIron);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`post_rivet_${tag}_${ci}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(px, cy, sz * (L.postD * 0.5 + 0.012 * S));
        animGroup.add(rv);
      }
    }

    const rearPlate = makeMesh(`post_rear_plate_${tag}`, rearPlateGeo, matIron);
    rearPlate.position.set(px, L.yokeSplitY - 0.06 * S, -L.postD * 0.5 - 0.008 * S);
    animGroup.add(rearPlate);
  }
  skidGeo.dispose(); skidCapGeo.dispose(); postGeo.dispose(); postCapGeo.dispose(); postCollarGeo.dispose(); rearPlateGeo.dispose();

  const sillGeo = makeRoundedBox(L.postX * 2 - L.postW * 0.4, 0.076 * S, 0.115 * S, 0.014 * S, 2, L.smoothVal);
  const sillMesh = markNamedPart(makeMesh('pillory_sill_beam', sillGeo, matWood));
  sillMesh.position.set(0, L.baseTopY + L.skidH * 0.52, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const rearRailGeo = makeRoundedBox(L.postX * 2 - L.postW * 0.35, 0.072 * S, 0.056 * S, 0.012 * S, 2, L.smoothVal);
  const rearRail = makeMesh('pillory_rear_rail', rearRailGeo, matWoodDark);
  rearRail.position.set(0, L.baseTopY + 0.48 * S, -L.postD * 0.32);
  animGroup.add(rearRail);
  rearRailGeo.dispose();

  const lowerHalfW = L.beamW * 0.5;
  const lowerPts = [[-lowerHalfW, -L.yokeHalfH], [lowerHalfW, -L.yokeHalfH], [lowerHalfW, 0]];
  const wristSegs = 10;
  const neckSegs = 14;
  for (let i = 0; i <= wristSegs; i++) {
    const a = (i / wristSegs) * Math.PI;
    lowerPts.push([L.wristX + Math.cos(a) * L.rWrist, -Math.sin(a) * L.rWrist]);
  }
  for (let i = 0; i <= neckSegs; i++) {
    const a = (i / neckSegs) * Math.PI;
    lowerPts.push([Math.cos(a) * L.rNeck, -Math.sin(a) * L.rNeck]);
  }
  for (let i = 0; i <= wristSegs; i++) {
    const a = (i / wristSegs) * Math.PI;
    lowerPts.push([-L.wristX + Math.cos(a) * L.rWrist, -Math.sin(a) * L.rWrist]);
  }
  lowerPts.push([-lowerHalfW, 0]);

  const lowerYokeGeo = makeBeveledExtrude(lowerPts, L.beamD, 0.010 * S, { axis: 'z', bevelSegments: 2 });
  const lowerYokeMesh = markNamedPart(makeMesh('pillory_yoke_lower', lowerYokeGeo, matWood));
  lowerYokeMesh.position.set(0, L.yokeSplitY, 0);
  animGroup.add(lowerYokeMesh);
  lowerYokeGeo.dispose();

  const strapXList = [-L.wristX * 0.56 - L.rNeck * 0.42, L.wristX * 0.56 + L.rNeck * 0.42];
  const lowerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.yokeHalfH + 0.010 * S, L.beamD + 0.018 * S, 0.006 * S, 1, 3.0));
  for (const [si, sx] of strapXList.entries()) {
    const strap = makeMesh(`yoke_lower_strap_${si + 1}`, lowerStrapGeo, matIron);
    strap.position.set(sx, L.yokeSplitY - L.yokeHalfH * 0.5, 0);
    animGroup.add(strap);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`yoke_lower_rivet_${si + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx, L.yokeSplitY - L.yokeHalfH * 0.65, sz * (L.beamD * 0.5 + 0.011 * S));
      animGroup.add(rv);
    }
  }
  lowerStrapGeo.dispose();

  const stapleGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);
  const lockX = -L.upperHalfW + 0.048 * S;
  const stapleMesh = makeMesh('pillory_lock_staple', stapleGeo, matIron);
  stapleMesh.rotation.y = Math.PI * 0.5;
  stapleMesh.position.set(lockX, L.yokeSplitY - 0.042 * S, L.beamD * 0.5 + 0.014 * S);
  animGroup.add(stapleMesh);
  stapleGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.076 * S, 0.032 * S, 0.010 * S, 2, 2.5));
  const padlockBody = markNamedPart(makeMesh('pillory_padlock_body', padlockBodyGeo, matIron));
  padlockBody.position.set(lockX, L.yokeSplitY - 0.098 * S, L.beamD * 0.5 + 0.024 * S);
  animGroup.add(padlockBody);
  padlockBodyGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.020 * S, 0.0065 * S, 8, 12, Math.PI);
  const shackleMesh = makeMesh('pillory_padlock_shackle', shackleGeo, matBrass);
  shackleMesh.position.set(lockX, L.yokeSplitY - 0.060 * S, L.beamD * 0.5 + 0.024 * S);
  animGroup.add(shackleMesh);
  shackleGeo.dispose();

  const lockSealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const lockSeal = makeMesh('pillory_padlock_seal', lockSealGeo, matGlow, false);
  lockSeal.position.set(lockX, L.yokeSplitY - 0.098 * S, L.beamD * 0.5 + 0.042 * S);
  animGroup.add(lockSeal);
  lockSealGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile(
    [[0, -0.038 * S], [L.rHinge, -0.038 * S], [L.rHinge, 0.038 * S], [0, 0.038 * S]],
    12
  );
  const hingeXList = [-L.upperHalfW + 0.085 * S, L.upperHalfW - 0.085 * S];
  for (const [hi, hx] of hingeXList.entries()) {
    const barrel = makeMesh(`pillory_hinge_barrel_${hi + 1}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.yokeSplitY + 0.002 * S, -L.beamD * 0.5 - 0.010 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.yokeSplitY + 0.002 * S, -L.beamD * 0.5], {
    role: 'yoke_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const upperPts = [[-L.upperHalfW, 0]];
  for (let i = wristSegs; i >= 0; i--) {
    const a = (i / wristSegs) * Math.PI;
    upperPts.push([-L.wristX + Math.cos(a) * L.rWrist, Math.sin(a) * L.rWrist]);
  }
  for (let i = neckSegs; i >= 0; i--) {
    const a = (i / neckSegs) * Math.PI;
    upperPts.push([Math.cos(a) * L.rNeck, Math.sin(a) * L.rNeck]);
  }
  for (let i = wristSegs; i >= 0; i--) {
    const a = (i / wristSegs) * Math.PI;
    upperPts.push([L.wristX + Math.cos(a) * L.rWrist, Math.sin(a) * L.rWrist]);
  }
  upperPts.push([L.upperHalfW, 0], [L.upperHalfW, L.yokeHalfH], [0, L.yokeHalfH + 0.024 * S], [-L.upperHalfW, L.yokeHalfH]);

  const upperYokeGeo = makeBeveledExtrude(upperPts, L.beamD, 0.010 * S, { axis: 'z', bevelSegments: 2 });
  const upperYokeMesh = markNamedPart(makeMesh('pillory_yoke_upper', upperYokeGeo, matWood));
  upperYokeMesh.position.set(0, 0.004 * S, L.beamD * 0.5);
  lidOffset.add(upperYokeMesh);
  upperYokeGeo.dispose();

  const upperStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.yokeHalfH + 0.012 * S, L.beamD + 0.018 * S, 0.006 * S, 1, 3.0));
  for (const [si, sx] of strapXList.entries()) {
    const strap = makeMesh(`yoke_upper_strap_${si + 1}`, upperStrapGeo, matIron);
    strap.position.set(sx, L.yokeHalfH * 0.5 + 0.006 * S, L.beamD * 0.5);
    lidOffset.add(strap);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`yoke_upper_rivet_${si + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx, L.yokeHalfH * 0.68 + 0.004 * S, L.beamD * 0.5 + sz * (L.beamD * 0.5 + 0.011 * S));
      lidOffset.add(rv);
    }
  }
  upperStrapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.092 * S, 0.016 * S, 0.005 * S, 1, 3.0));
  const haspMesh = markNamedPart(makeMesh('pillory_lock_hasp', haspGeo, matBrass));
  haspMesh.position.set(lockX, 0.018 * S, L.beamD + 0.010 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  const liftHandleGeo = new THREE.TorusGeometry(0.036 * S, 0.0085 * S, 8, 12, Math.PI);
  const liftHandle = makeMesh('pillory_lift_handle', liftHandleGeo, matBrass);
  liftHandle.position.set(0, L.yokeHalfH + 0.020 * S, L.beamD * 0.5);
  lidOffset.add(liftHandle);
  liftHandleGeo.dispose();

  if (L.hasPlatformAndLantern) {
    const armX0 = L.postX + L.postW * 0.35;
    const armX1 = L.postX + 0.25 * S;
    const armY = L.postTopY - 0.14 * S;
    makeStrutBetween('lantern_bracket_arm', [armX0, armY, 0], [armX1, armY, 0], [0.016 * S, 0.014 * S], matIron, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('lantern_bracket_brace', [armX0, armY - 0.18 * S, 0], [armX1 - 0.05 * S, armY, 0], [0.013 * S, 0.012 * S], matIron, { embed: 0.020 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('lantern_hang_link', [armX1 - 0.02 * S, armY, 0], [armX1 - 0.02 * S, armY - 0.09 * S, 0], [0.009 * S, 0.009 * S], matBrass, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });

    const lanX = armX1 - 0.02 * S;
    const lanTopY = armY - 0.09 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0.058 * S], [0.022 * S, 0.048 * S], [0.072 * S, 0.012 * S], [0.076 * S, 0], [0, 0]
    ], 8);
    const lanCap = markNamedPart(makeMesh('guard_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(lanX, lanTopY - 0.045 * S, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.064 * S, 0], [0.052 * S, -0.024 * S], [0, -0.030 * S]
    ], 8);
    const lanBase = makeMesh('guard_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lanX, lanTopY - 0.185 * S, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeRoundedBox(0.096 * S, 0.132 * S, 0.096 * S, 0.012 * S, 1, 2.5);
    const lanGlass = makeMesh('guard_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanTopY - 0.115 * S, 0);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0.042 * S], [0.016 * S, 0.022 * S], [0.022 * S, 0.0], [0.014 * S, -0.028 * S], [0, -0.032 * S]
    ], 8);
    const lanCore = makeMesh('guard_lantern_flame', lanCoreGeo, matGlow, false);
    lanCore.position.set(lanX, lanTopY - 0.122 * S, 0);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const boardW = 0.25 * S;
    const boardH = 0.30 * S;
    const boardD = 0.028 * S;
    const boardX = -L.postX - L.postW * 0.5 - boardW * 0.44;
    const boardY = L.yokeSplitY - 0.32 * S;
    const boardGeo = makeRoundedBox(boardW, boardH, boardD, 0.008 * S, 2, L.smoothVal);
    const boardMesh = markNamedPart(makeMesh('proclamation_board', boardGeo, matWoodDark));
    boardMesh.position.set(boardX, boardY, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    makeStrutBetween('board_mount_top', [-L.postX - L.postW * 0.35, boardY + 0.08 * S, 0], [boardX + boardW * 0.42, boardY + 0.08 * S, 0], 0.012 * S, matIron, { embed: 0.022 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('board_mount_bot', [-L.postX - L.postW * 0.35, boardY - 0.08 * S, 0], [boardX + boardW * 0.42, boardY - 0.08 * S, 0], 0.012 * S, matIron, { embed: 0.022 * S, radialSeg: 6, parent: animGroup });

    const matNoticeDecal = makeCanvasDecal('mat_pillory_notice_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.parchment;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#3B2514';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('DECREE', w * 0.5, 68, w - 56);
      ctx2d.fillRect(42, 84, w - 84, 5);
      ctx2d.font = 'bold 20px Georgia, serif';
      ctx2d.fillText('TOWN WATCH', w * 0.5, 122, w - 56);
      ctx2d.fillStyle = '#5C4028';
      for (let li = 0; li < 3; li++) {
        ctx2d.fillRect(46, 144 + li * 22, w - 92 - (li === 2 ? 42 : 0), 7);
      }
      ctx2d.fillStyle = '#B82E3A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.72, h - 52, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E3B452';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.02 });

    mountSurfaceDecal('proclamation_parchment', boardMesh, matNoticeDecal, [boardW * 0.84, boardH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.yokeSplitY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.yokeHalfH + 0.026 * S, L.beamD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.wristX, L.yokeSplitY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.wristX, L.yokeSplitY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pillory_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(upperYokeMesh, {
    name: 'col_pillory_yoke_upper',
    type: 'box',
    parentNode: lidOffset,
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