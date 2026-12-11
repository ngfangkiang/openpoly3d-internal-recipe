// Asset: dungeon_wooden_stocks | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized medieval wooden stocks/pillory with semicircular neck & wrist cutouts, hinged upper beam, forged-iron padlock, notice plaque, and optional hanging dungeon lantern + shackle chains.

export const meta = {
  id: 'dungeon_wooden_stocks',
  name: 'Dungeon Wooden Stocks',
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
  affordances: ['placeable_floor', 'openable_restraint', 'dungeon_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'stocks', 'pillory', 'wood', 'iron', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center neck restraint aperture for status VFX or prisoner props',
    top_stack: 'Top center of hinged upper stock beam for placing candles, notices, or small props',
    slot_1: 'Left wrist restraint aperture for cuff VFX or props',
    slot_2: 'Right wrist restraint aperture for cuff VFX or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_iron',
      options: ['oak_iron', 'crypt_ebony', 'royal_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 1.00,
      max: 1.50,
      step: 0.05
    },
    hasChainsAndLantern: {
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
      label: 'Oak & Iron Dungeon Stocks',
      values: { colorway: 'oak_iron', accentColor: '', frameWidth: 1.24, hasChainsAndLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Pillory',
      values: { colorway: 'crypt_ebony', accentColor: '', frameWidth: 1.00, hasChainsAndLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Garrison Stocks',
      values: { colorway: 'royal_brass', accentColor: '', frameWidth: 1.50, hasChainsAndLantern: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Torchlit Crypt Stocks',
      values: { colorway: 'crypt_ebony', accentColor: '#FF9E2C', frameWidth: 1.28, hasChainsAndLantern: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Square Stocks',
      values: { colorway: 'royal_brass', accentColor: '#00E5FF', frameWidth: 1.38, hasChainsAndLantern: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_shackles',
    'wall_mounted_torch',
    'wooden_dungeon_cage',
    'medieval_execution_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_iron', 'crypt_ebony', 'royal_brass'], 'oak_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 1.00, 1.50, 1.24);
  const hasChainsAndLantern = options.hasChainsAndLantern !== undefined ? Boolean(options.hasChainsAndLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasChainsAndLantern, openAmount, nightMode, scale: scaleVal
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
    oak_iron:    { wood: '#8B5A32', woodDark: '#5E3B1E', iron: '#3A414A', brass: '#C9963E', glow: '#FF9E2C', parchment: '#DFC79C' },
    crypt_ebony: { wood: '#4D3D33', woodDark: '#332822', iron: '#2B313B', brass: '#8E99A8', glow: '#00E5FF', parchment: '#C8BDA8' },
    royal_brass: { wood: '#7A4728', woodDark: '#4F2D18', iron: '#3F444F', brass: '#E2B44B', glow: '#FF9E2C', parchment: '#ECE0C6' }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const postW = 0.125 * S;
  const postD = 0.135 * S;
  const totalW = frameWidth * S;
  const postX = totalW * 0.5 - postW * 0.5;
  const innerSpan = totalW - postW * 2;
  const beamW = innerSpan - 0.024 * S;
  const beamHalfH = 0.178 * S;
  const beamD = 0.088 * S;
  const footH = 0.095 * S;
  const footW = 0.185 * S;
  const footD = 0.76 * S;
  const hingeY = 1.06 * S;
  const hingeZ = -beamD * 0.5;
  const postTopY = hingeY + beamHalfH + 0.13 * S;
  const rNeck = 0.105 * S;
  const rWrist = 0.052 * S;
  const wristX = Math.min(beamW * 0.30, rNeck + rWrist + 0.145 * S);
  const seamGap = 0.004 * S;

  const L = strictLayout({
    S, postW, postD, totalW, postX, innerSpan,
    beamW, beamHalfH, beamD, footH, footW, footD,
    hingeY, hingeZ, postTopY, rNeck, rWrist, wristX, seamGap,
    hasChainsAndLantern
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matWood = makeMat('mat_stocks_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_stocks_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_stocks_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_stocks_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_stocks_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_stocks_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stocks_wood) matByName.mat_stocks_wood.color.set(p.wood);
    if (matByName.mat_stocks_wood_dark) matByName.mat_stocks_wood_dark.color.set(p.woodDark);
    if (matByName.mat_stocks_iron) matByName.mat_stocks_iron.color.set(p.iron);
    if (matByName.mat_stocks_brass) matByName.mat_stocks_brass.color.set(p.brass);
    if (matByName.mat_stocks_glow) {
      matByName.mat_stocks_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stocks_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_stocks_glow, gHex, 1.55);
    }
  });

  // 1. Skid Feet, Lower Stretcher, Raised Front Step & Twin Upright Posts
  const footGeo = makeRoundedBox(L.footW, L.footH, L.footD, 0.018 * S, 2, smooth, 0.92);
  const postGeo = makeRoundedBox(L.postW, L.postTopY - L.footH * 0.5, L.postD, 0.016 * S, 2, smooth, 0.96);
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.044 * S, L.postD + 0.026 * S, 0.010 * S, 1, 2.8, 0.88));
  const footStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.016 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const foot = markNamedPart(makeMesh(`base_foot_${tag}`, footGeo, matWoodDark));
    foot.position.set(px, L.footH * 0.5, 0);
    animGroup.add(foot);

    const postH = L.postTopY - L.footH * 0.5;
    const post = markNamedPart(makeMesh(`stanchion_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.footH * 0.5 + postH * 0.5, 0);
    animGroup.add(post);

    const postCap = makeMesh(`post_cap_${tag}`, postCapGeo, matIron);
    postCap.position.set(px, L.postTopY + 0.012 * S, 0);
    animGroup.add(postCap);

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const finial = makeMesh(`post_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(px, L.postTopY + 0.048 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const strap = makeMesh(`foot_strap_${tag}_${fTag}`, footStrapGeo, matIron);
      strap.position.set(px, L.footH - 0.004 * S, sz * (L.footD * 0.34));
      animGroup.add(strap);

      const brace = makeStrutBetween(
        `knee_brace_${tag}_${fTag}`,
        [px, L.footH * 0.72, sz * (L.footD * 0.36)],
        [px, L.footH + 0.36 * S, sz * (L.postD * 0.35)],
        [0.032 * S, 0.028 * S],
        matWoodDark,
        { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
      );
      brace.rotation.z += (rand() - 0.5) * 0.02;

      const rivet = makeMesh(`cap_rivet_${tag}_${fTag}`, rivetGeo, matBrass);
      rivet.position.set(px, L.postTopY + 0.012 * S, sz * (L.postD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  postGeo.dispose();
  postCapGeo.dispose();
  footStrapGeo.dispose();

  const stretcherGeo = makeRoundedBox(L.innerSpan + 0.04 * S, 0.088 * S, 0.095 * S, 0.014 * S, 2, smooth);
  const stretcher = markNamedPart(makeMesh('lower_stretcher', stretcherGeo, matWoodDark));
  stretcher.position.set(0, L.footH + 0.16 * S, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  const stepGeo = makeRoundedBox(L.innerSpan + 0.12 * S, 0.052 * S, 0.24 * S, 0.012 * S, 2, smooth, 0.96);
  const frontStep = markNamedPart(makeMesh('front_step_plank', stepGeo, matWood));
  frontStep.position.set(0, L.footH + 0.020 * S, L.footD * 0.24);
  frontStep.rotation.y = (rand() - 0.5) * 0.02;
  animGroup.add(frontStep);
  stepGeo.dispose();

  // 2. Sculpted Lower Fixed Stock Beam (True Semicircular Neck & Wrist Cutouts)
  const arcSegs = lodSeg(12, 8);
  const halfBW = L.beamW * 0.5;
  const lowTopY = -L.seamGap * 0.5;
  const lowBotY = -L.beamHalfH;
  const lowerPts = [[-halfBW, lowBotY], [halfBW, lowBotY], [halfBW, lowTopY]];
  for (const [cx, rad] of [[L.wristX, L.rWrist], [0, L.rNeck], [-L.wristX, L.rWrist]]) {
    for (let i = 0; i <= arcSegs; i++) {
      const a = (i / arcSegs) * Math.PI;
      lowerPts.push([cx + Math.cos(a) * rad, lowTopY - Math.sin(a) * rad]);
    }
  }
  lowerPts.push([-halfBW, lowTopY]);

  const lowerBeamGeo = makeBeveledExtrude(lowerPts, L.beamD, 0.010 * S, {
    axis: 'z',
    bevelSegments: 2,
    smoothBevel: true,
    bevelHighlight: 0.12
  });
  const lowerBeam = markNamedPart(makeMesh('lower_stock_beam', lowerBeamGeo, matWood));
  lowerBeam.position.set(0, L.hingeY, 0);
  animGroup.add(lowerBeam);
  lowerBeamGeo.dispose();

  // Tenon Collar Brackets anchoring lower beam to left & right posts
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.beamHalfH + 0.02 * S, L.beamD + 0.028 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`beam_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matIron);
    collar.position.set(sx * (halfBW + 0.014 * S), L.hingeY - L.beamHalfH * 0.5, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 3. Hinged Upper Stock Beam (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const upBotY = L.seamGap * 0.5;
  const upTopY = L.beamHalfH;
  const upperPts = [[-halfBW, upBotY]];
  for (const [cx, rad] of [[-L.wristX, L.rWrist], [0, L.rNeck], [L.wristX, L.rWrist]]) {
    for (let i = 0; i <= arcSegs; i++) {
      const a = Math.PI - (i / arcSegs) * Math.PI;
      upperPts.push([cx + Math.cos(a) * rad, upBotY + Math.sin(a) * rad]);
    }
  }
  upperPts.push([halfBW, upBotY], [halfBW, upTopY], [-halfBW, upTopY]);

  const upperBeamGeo = makeBeveledExtrude(upperPts, L.beamD, 0.010 * S, {
    axis: 'z',
    bevelSegments: 2,
    smoothBevel: true,
    bevelHighlight: 0.12
  });
  const upperBeam = markNamedPart(makeMesh('upper_stock_beam', upperBeamGeo, matWood));
  upperBeam.position.set(0, 0, L.beamD * 0.5);
  lidOffset.add(upperBeam);
  upperBeamGeo.dispose();

  // Upper Beam Iron End-Caps
  const upCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.beamHalfH - 0.008 * S, L.beamD + 0.016 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const upCap = makeMesh(`upper_beam_cap_${sx > 0 ? 'l' : 'r'}`, upCapGeo, matIron);
    upCap.position.set(sx * (halfBW - 0.012 * S), L.beamHalfH * 0.5, L.beamD * 0.5);
    lidOffset.add(upCap);
  }
  upCapGeo.dispose();

  // 4. Twin Rear Forged-Iron Strap Hinges (Back-3/4 Polish)
  const hingeXs = [-L.beamW * 0.36, L.beamW * 0.36];
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.068 * S, lodSeg(10, 8));
  knuckleGeo.rotateZ(Math.PI * 0.5);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.115 * S, 0.016 * S, 0.005 * S, 1, 2.8));

  for (const [hIdx, hx] of hingeXs.entries()) {
    const hTag = hIdx === 0 ? 'r' : 'l';
    const knuckle = makeMesh(`hinge_knuckle_${hTag}`, knuckleGeo, matIron);
    knuckle.position.set(hx, L.hingeY, L.hingeZ - 0.010 * S);
    animGroup.add(knuckle);

    const lowStrap = makeMesh(`hinge_strap_lower_${hTag}`, strapGeo, matIron);
    lowStrap.position.set(hx, L.hingeY - 0.065 * S, L.hingeZ - 0.008 * S);
    animGroup.add(lowStrap);

    const upStrap = makeMesh(`hinge_strap_upper_${hTag}`, strapGeo, matIron);
    upStrap.position.set(hx, 0.065 * S, -0.008 * S);
    lidOffset.add(upStrap);

    const revLow = makeMesh(`hinge_rivet_low_${hTag}`, rivetGeo, matBrass);
    revLow.position.set(hx, L.hingeY - 0.095 * S, L.hingeZ - 0.018 * S);
    animGroup.add(revLow);

    const revUp = makeMesh(`hinge_rivet_up_${hTag}`, rivetGeo, matBrass);
    revUp.position.set(hx, 0.095 * S, -0.018 * S);
    lidOffset.add(revUp);
  }
  knuckleGeo.dispose();
  strapGeo.dispose();

  // 5. Front Iron Locking Clasp, Padlock & High-Contrast Arcane Seal Affordance
  const lockX = halfBW - 0.068 * S;
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.032 * S], [0.036 * S, 0.032 * S], [0.028 * S, -0.046 * S], [0, -0.062 * S], [-0.028 * S, -0.046 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('lock_escutcheon', lockPlateGeo, matBrass));
  lockPlate.position.set(lockX, L.hingeY - 0.056 * S, L.beamD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.088 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const lidHasp = markNamedPart(makeMesh('lid_lock_hasp', haspGeo, matBrass));
  lidHasp.position.set(lockX, 0.018 * S, L.beamD + 0.014 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.072 * S, 0.030 * S, 0.010 * S, 2, 2.6, 0.92));
  const padlockBody = markNamedPart(makeMesh('iron_padlock_body', padlockBodyGeo, matIron));
  padlockBody.position.set(lockX, L.hingeY - 0.082 * S, L.beamD * 0.5 + 0.032 * S);
  animGroup.add(padlockBody);
  padlockBodyGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 12, Math.PI);
  const padlockShackle = makeMesh('iron_padlock_shackle', shackleGeo, matBrass);
  padlockShackle.position.set(lockX, L.hingeY - 0.046 * S, L.beamD * 0.5 + 0.032 * S);
  animGroup.add(padlockShackle);
  shackleGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const sealGem = makeMesh('padlock_rune_gem', sealGemGeo, matGlow, false);
  sealGem.position.set(lockX, L.hingeY - 0.082 * S, L.beamD * 0.5 + 0.050 * S);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  // 6. Carved Wooden Notice Plaque & Canvas Decree Decal (Front Focal Detail)
  const plaqueW = Math.min(0.46 * S, L.beamW * 0.44);
  const plaqueH = 0.145 * S;
  const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, 0.026 * S, 0.008 * S, 1, 2.8);
  const plaqueMesh = markNamedPart(makeMesh('crime_notice_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, L.footH + 0.16 * S, 0.060 * S);
  plaqueMesh.rotation.z = 0.025;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matDecreeDecal = makeCanvasDecal('mat_stocks_decree_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.parchment;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A2F1B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9E342A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#3B2314';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BY ROYAL DECREE', w * 0.5, h * 0.36, w - 56);
    ctx2d.fillStyle = '#8F241E';
    ctx2d.font = 'bold 34px serif';
    ctx2d.fillText('DUNGEON STOCKS', w * 0.5, h * 0.70, w - 56);
  }, { width: 512, height: 192, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('crime_notice_decal', plaqueMesh, matDecreeDecal, [plaqueW * 0.86, plaqueH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Structure Knob: Hanging Dungeon Lantern (Left Post Outer Side) + Shackle Chains (Right Post)
  if (L.hasChainsAndLantern) {
    const bracketX = L.postX + L.postW * 0.5;
    const bracketY = L.postTopY - 0.12 * S;
    const lanX = bracketX + 0.20 * S;

    makeStrutBetween(
      'lantern_arm_top',
      [bracketX - 0.02 * S, bracketY, 0],
      [lanX + 0.02 * S, bracketY, 0],
      0.015 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_arm_brace',
      [bracketX - 0.02 * S, bracketY - 0.18 * S, 0],
      [lanX - 0.04 * S, bracketY, 0],
      0.012 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );

    const lanRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const lanRing = makeMesh('lantern_hang_ring', lanRingGeo, matBrass);
    lanRing.position.set(lanX, bracketY - 0.028 * S, 0);
    animGroup.add(lanRing);
    lanRingGeo.dispose();

    const rLantern = 0.072 * S;
    const lanY = bracketY - 0.155 * S;
    const capProfile = [
      [0, 0.055 * S], [0.024 * S, 0.048 * S], [rLantern * 1.05, 0.008 * S],
      [rLantern * 1.12, 0], [0, 0]
    ];
    const lanCapGeo = makeLatheProfile(capProfile, lodSeg(10, 6));
    const lanCap = markNamedPart(makeMesh('lantern_hood', lanCapGeo, matIron));
    lanCap.position.set(lanX, lanY + 0.068 * S, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeRoundedBox(rLantern * 1.8, 0.028 * S, rLantern * 1.8, 0.006 * S, 1, 2.8);
    const lanBase = makeMesh('lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lanX, lanY - 0.068 * S, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeRoundedBox(rLantern * 1.48, 0.125 * S, rLantern * 1.48, 0.014 * S, 1, 2.4);
    const lanGlass = makeMesh('lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanY, 0);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 1));
    flameGeo.scale(0.85, 1.35, 0.85);
    const lanFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    lanFlame.position.set(lanX, lanY - 0.008 * S, 0);
    animGroup.add(lanFlame);
    flameGeo.dispose();

    for (const cx of [-1, 1]) {
      for (const cz of [-1, 1]) {
        makeStrutBetween(
          `lantern_bar_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
          [lanX + cx * rLantern * 0.78, lanY - 0.065 * S, cz * rLantern * 0.78],
          [lanX + cx * rLantern * 0.78, lanY + 0.072 * S, cz * rLantern * 0.78],
          0.006 * S,
          matBrass,
          { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }

    // Right Post Forged-Iron Chain & Ankle Shackle Cuffs
    const chainAnchorX = -L.postX - L.postW * 0.5;
    const anchorRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 12);
    const anchorRing = makeMesh('chain_anchor_ring', anchorRingGeo, matIron);
    anchorRing.rotation.y = Math.PI * 0.5;
    anchorRing.position.set(chainAnchorX - 0.012 * S, L.hingeY - 0.24 * S, 0.02 * S);
    animGroup.add(anchorRing);
    anchorRingGeo.dispose();

    const chainPts = [
      [chainAnchorX - 0.012 * S, L.hingeY - 0.26 * S, 0.02 * S],
      [chainAnchorX - 0.08 * S, L.hingeY - 0.48 * S, 0.08 * S],
      [chainAnchorX - 0.05 * S, L.footH + 0.22 * S, 0.14 * S],
      [-L.postX + 0.04 * S, L.footH + 0.042 * S, L.footD * 0.22]
    ];
    const chainGeo = makeTaperedTube(chainPts, 0.014 * S, lodSeg(16, 10), 8, { profile: 'round' });
    const chainMesh = markNamedPart(makeMesh('iron_shackle_chain', chainGeo, matIron));
    animGroup.add(chainMesh);
    chainGeo.dispose();

    const rShackle = 0.044 * S;
    const cuffGeo = new THREE.TorusGeometry(rShackle, 0.011 * S, 8, 14);
    cuffGeo.rotateX(Math.PI * 0.5);
    const cuffA = makeMesh('ankle_shackle_1', cuffGeo, matIron);
    cuffA.position.set(-L.postX + 0.05 * S, L.footH + 0.016 * S, L.footD * 0.24);
    animGroup.add(cuffA);
    const cuffB = makeMesh('ankle_shackle_2', cuffGeo, matIron);
    cuffB.position.set(-L.postX + 0.14 * S, L.footH + 0.016 * S, L.footD * 0.20);
    cuffB.rotation.z = 0.12;
    animGroup.add(cuffB);
    cuffGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.hingeY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.beamHalfH, L.beamD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.wristX, L.hingeY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.wristX, L.hingeY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_stocks_frame',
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