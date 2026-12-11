// Asset: banana_firewood_stack | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy tropical firewood rack stacked with curved banana-bark logs, twine lashings,
// optional banana-leaf rain canopy, camp lantern, and side chopping stump with hatchet.

export const meta = {
  id: 'banana_firewood_stack',
  name: 'Banana Firewood Stack',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'resource_pile', 'camp_light_source', 'customizable_colorway'],
  sceneTags: ['camping', 'firewood', 'banana', 'tropical', 'woodpile', 'outdoor', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the rack or banana-leaf roof for small camp props or birds',
    slot_1: 'Front-right kindling zone for placing extra tools, baskets, or fuel bundles',
    lantern_fx: 'Center of the suspended camp lantern for warm firelight or firefly VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ripe_cavendish',
      options: ['ripe_cavendish', 'roasted_plantain', 'tropical_green']
    },
    stackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    stackTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasLeafCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChoppingStump: {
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
      label: 'Ripe Banana Woodpile',
      values: {
        colorway: 'ripe_cavendish',
        stackWidth: 1.05,
        stackTiers: 3,
        hasLeafCanopy: true,
        hasChoppingStump: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Trail Bundle',
      values: {
        colorway: 'tropical_green',
        stackWidth: 0.80,
        stackTiers: 2,
        hasLeafCanopy: false,
        hasChoppingStump: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Camp Shelter Stack',
      values: {
        colorway: 'roasted_plantain',
        stackWidth: 1.35,
        stackTiers: 4,
        hasLeafCanopy: true,
        hasChoppingStump: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Lanternlit Night Stack',
      values: {
        colorway: 'roasted_plantain',
        stackWidth: 1.10,
        stackTiers: 3,
        hasLeafCanopy: true,
        hasChoppingStump: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Open-Air Tall Woodpile',
      values: {
        colorway: 'tropical_green',
        stackWidth: 1.20,
        stackTiers: 4,
        hasLeafCanopy: false,
        hasChoppingStump: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'tropical_campfire_ring',
    'bamboo_camp_lantern_post',
    'woven_kindling_basket',
    'camp_splitting_stump'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ripe_cavendish', 'roasted_plantain', 'tropical_green'], 'ripe_cavendish');
  const stackWidth = clamp(options.stackWidth, 0.80, 1.35, 1.05);
  const stackTiers = clampInt(options.stackTiers, 2, 4, 3);
  const hasLeafCanopy = options.hasLeafCanopy !== undefined ? Boolean(options.hasLeafCanopy) : true;
  const hasChoppingStump = options.hasChoppingStump !== undefined ? Boolean(options.hasChoppingStump) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, stackWidth, stackTiers, hasLeafCanopy, hasChoppingStump, nightMode, scale: scaleVal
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
    ripe_cavendish: {
      rackWood: '#8A5B36',
      bananaBark: '#E8B838',
      bananaCore: '#FFF1C9',
      stemDark: '#5A3A22',
      leaf: '#4E9A42',
      rope: '#C9A875',
      iron: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    roasted_plantain: {
      rackWood: '#6E4726',
      bananaBark: '#D48A2C',
      bananaCore: '#F5DFB0',
      stemDark: '#472B17',
      leaf: '#3B7A3A',
      rope: '#B89460',
      iron: '#343A42',
      brass: '#DFAA46',
      glow: '#FFB347'
    },
    tropical_green: {
      rackWood: '#9C6B3F',
      bananaBark: '#92B844',
      bananaCore: '#F4F2D0',
      stemDark: '#4E5B32',
      leaf: '#3B8C5A',
      rope: '#D2B484',
      iron: '#3E4650',
      brass: '#D8AC52',
      glow: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ripe_cavendish;

  const S = scaleVal;
  const rackW = stackWidth * S;
  const rackD = 0.62 * S;
  const skidH = 0.056 * S;
  const skidW = 0.072 * S;
  const postW = 0.064 * S;
  const crossH = 0.044 * S;
  const bedY = skidH + crossH;
  const innerW = rackW - postW * 2 - 0.024 * S;
  const baseCount = Math.max(4, Math.min(7, Math.round(innerW / (0.145 * S))));
  const rLog = Math.min(0.066 * S, (innerW / baseCount) * 0.475);
  const logPitchX = rLog * 2.04;
  const rowStepY = rLog * Math.sqrt(3) * 1.01;
  const logLen = rackD + 0.14 * S;
  const stackTopY = bedY + rLog * 2 + (stackTiers - 1) * rowStepY + 0.024 * S;
  const rearPostH = hasLeafCanopy ? Math.max(stackTopY + 0.22 * S, 0.86 * S) : Math.max(stackTopY + 0.07 * S, 0.56 * S);
  const frontPostH = hasLeafCanopy ? rearPostH + 0.13 * S : rearPostH;
  const rStump = 0.155 * S;
  const stumpH = 0.34 * S;
  const stumpX = rackW * 0.5 + rStump + 0.10 * S;
  const stumpZ = 0.05 * S;
  const lanternX = -rackW * 0.5 - 0.115 * S;
  const lanternY = Math.min(frontPostH - 0.14 * S, Math.max(0.46 * S, stackTopY * 0.88));
  const lanternZ = rackD * 0.5 - 0.04 * S;
  const rLantern = 0.058 * S;

  const L = strictLayout({
    S, rackW, rackD, skidH, skidW, postW, crossH, bedY, innerW,
    baseCount, rLog, logPitchX, rowStepY, logLen, stackTopY,
    rearPostH, frontPostH, rStump, stumpH, stumpX, stumpZ,
    lanternX, lanternY, lanternZ, rLantern
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matRackWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.rackWood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matBananaBark = makeMat('mat_banana_bark', 'primary_surface', {
    color: pal.bananaBark, roughness: 0.52, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
  });
  const matBananaCore = makeMat('mat_banana_core', 'secondary_trim', {
    color: pal.bananaCore, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matStemDark = makeMat('mat_stem_dark', 'wood_natural', {
    color: pal.stemDark, roughness: 0.86, metalness: 0.02, microKind: 'bark'
  });
  const matLeaf = makeMat('mat_leaf_canopy', 'cloth_accent', {
    color: pal.leaf, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_rope_twine', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ripe_cavendish;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.rackWood);
    if (matByName.mat_banana_bark) matByName.mat_banana_bark.color.set(p.bananaBark);
    if (matByName.mat_banana_core) matByName.mat_banana_core.color.set(p.bananaCore);
    if (matByName.mat_stem_dark) matByName.mat_stem_dark.color.set(p.stemDark);
    if (matByName.mat_leaf_canopy) matByName.mat_leaf_canopy.color.set(p.leaf);
    if (matByName.mat_rope_twine) matByName.mat_rope_twine.color.set(p.rope);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.65);
    }
  });

  const rackGroup = markNamedPart(new THREE.Group());
  rackGroup.name = 'firewood_rack_frame';
  animGroup.add(rackGroup);

  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.rackD + 0.12 * S, 0.012 * S, 2, smooth, 0.96);
  const crossGeo = makeRoundedBox(L.rackW + 0.04 * S, L.crossH, 0.068 * S, 0.010 * S, 2, smooth);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.062 * S, L.postW + 0.018 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'r' : 'l';
    const px = sx * (L.rackW * 0.5 - L.postW * 0.5);

    const skid = makeMesh(`rack_skid_${tagX}`, skidGeo, matRackWood);
    skid.position.set(px, L.skidH * 0.5, 0);
    rackGroup.add(skid);

    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const pz = sz * (L.rackD * 0.5 - L.postW * 0.5);
      const pH = sz > 0 ? L.frontPostH : L.rearPostH;

      const postGeo = makeRoundedBox(L.postW, pH, L.postW, 0.012 * S, 2, smooth, 0.94);
      const post = makeMesh(`rack_post_${tagX}_${tagZ}`, postGeo, matRackWood);
      post.position.set(px, L.skidH * 0.65 + pH * 0.5, pz);
      rackGroup.add(post);
      postGeo.dispose();

      const brk = makeMesh(`rack_bracket_${tagX}_${tagZ}`, bracketGeo, matIron);
      brk.position.set(px, L.bedY + 0.02 * S, pz);
      rackGroup.add(brk);

      const riv = makeMesh(`rack_rivet_${tagX}_${tagZ}`, rivetGeo, matBrass);
      riv.position.set(px + sx * (L.postW * 0.5 + 0.008 * S), L.bedY + 0.02 * S, pz + sz * 0.016 * S);
      rackGroup.add(riv);
    }

    makeStrutBetween(
      `rack_side_brace_${tagX}_1`,
      [px, L.bedY + 0.03 * S, -(L.rackD * 0.5 - L.postW * 0.5)],
      [px, Math.min(L.rearPostH, L.frontPostH) * 0.72, L.rackD * 0.5 - L.postW * 0.5],
      0.018 * S, matRackWood, { embed: 0.018 * S, radialSeg: 8, parent: rackGroup }
    );
    makeStrutBetween(
      `rack_side_brace_${tagX}_2`,
      [px, L.bedY + 0.03 * S, L.rackD * 0.5 - L.postW * 0.5],
      [px, Math.min(L.rearPostH, L.frontPostH) * 0.72, -(L.rackD * 0.5 - L.postW * 0.5)],
      0.016 * S, matRackWood, { embed: 0.018 * S, radialSeg: 8, parent: rackGroup }
    );
  }

  for (const sz of [-1, 1]) {
    const beam = makeMesh(`rack_crossbar_${sz > 0 ? 'f' : 'b'}`, crossGeo, matRackWood);
    beam.position.set(0, L.skidH + L.crossH * 0.5, sz * (L.rackD * 0.5 - L.postW * 0.5));
    rackGroup.add(beam);
  }

  makeStrutBetween(
    'rack_rear_tie_bar',
    [-(L.rackW * 0.5 - L.postW * 0.5), L.rearPostH * 0.58, -(L.rackD * 0.5 - L.postW * 0.5)],
    [L.rackW * 0.5 - L.postW * 0.5, L.rearPostH * 0.58, -(L.rackD * 0.5 - L.postW * 0.5)],
    0.020 * S, matRackWood, { embed: 0.02 * S, radialSeg: 8, parent: rackGroup }
  );

  skidGeo.dispose();
  crossGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  const logsGroup = markNamedPart(new THREE.Group());
  logsGroup.name = 'banana_logs_pile';
  animGroup.add(logsGroup);

  const stemNubGeo = makeLatheProfile([
    [0, 0],
    [L.rLog * 0.44, 0.002 * S],
    [L.rLog * 0.36, 0.022 * S],
    [L.rLog * 0.24, 0.038 * S],
    [0, 0.042 * S]
  ], 8);
  const coreCapGeo = makeLatheProfile([
    [0, 0],
    [L.rLog * 0.62, 0.001 * S],
    [L.rLog * 0.58, 0.009 * S],
    [0, 0.010 * S]
  ], 10);

  let logIdx = 0;
  for (let tier = 0; tier < stackTiers; tier++) {
    const rowCount = Math.max(1, L.baseCount - tier);
    const yRow = L.bedY + L.rLog + tier * L.rowStepY;
    const xStart = -((rowCount - 1) * L.logPitchX) * 0.5;

    for (let i = 0; i < rowCount; i++) {
      logIdx++;
      const lx = xStart + i * L.logPitchX;
      const zJitter = (rand() - 0.5) * 0.036 * S;
      const rollJitter = (rand() - 0.5) * 0.22;
      const bowY = 0.024 * S;
      const halfLen = L.logLen * 0.5;

      const pts = [
        [0, -bowY * 0.45, -halfLen],
        [0, bowY * 0.45, -halfLen * 0.5],
        [0, bowY, 0],
        [0, bowY * 0.45, halfLen * 0.5],
        [0, -bowY * 0.45, halfLen]
      ];
      const radii = [L.rLog * 0.56, L.rLog * 0.95, L.rLog * 1.0, L.rLog * 0.95, L.rLog * 0.56];
      const logGeo = makeTaperedTube(pts, radii, 10, 8, {
        profile: 'round', capEnds: true, normalHint: [0, 1, 0]
      });
      const logMesh = makeMesh(`banana_log_${logIdx}`, logGeo, matBananaBark);
      logMesh.position.set(lx, yRow, zJitter);
      logMesh.rotation.z = rollJitter;
      logsGroup.add(logMesh);
      logGeo.dispose();

      for (const sz of [-1, 1]) {
        const cap = makeMesh(`banana_core_${logIdx}_${sz > 0 ? 'f' : 'b'}`, coreCapGeo, matBananaCore, false);
        cap.position.set(lx, yRow - bowY * 0.45, zJitter + sz * (halfLen - 0.004 * S));
        cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        logsGroup.add(cap);

        const nub = makeMesh(`banana_stem_${logIdx}_${sz > 0 ? 'f' : 'b'}`, stemNubGeo, matStemDark, false);
        nub.position.set(lx, yRow - bowY * 0.45, zJitter + sz * (halfLen + 0.003 * S));
        nub.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        logsGroup.add(nub);
      }
    }
  }
  stemNubGeo.dispose();
  coreCapGeo.dispose();

  const strapHalfW = L.rackW * 0.5 + 0.012 * S;
  const strapBotY = L.bedY - 0.022 * S;
  const strapTopY = L.stackTopY + 0.014 * S;
  for (const [rIdx, rz] of [[-L.rackD * 0.24, -1], [L.rackD * 0.24, 1]].entries()) {
    const zPos = rz[0];
    const loopPts = [
      [-strapHalfW, strapBotY, zPos],
      [strapHalfW, strapBotY, zPos],
      [strapHalfW, strapBotY + (strapTopY - strapBotY) * 0.55, zPos],
      [strapHalfW * 0.62, strapTopY, zPos],
      [0, strapTopY + 0.018 * S, zPos],
      [-strapHalfW * 0.62, strapTopY, zPos],
      [-strapHalfW, strapBotY + (strapTopY - strapBotY) * 0.55, zPos]
    ];
    const ropeGeo = makeTaperedTube(loopPts, 0.014 * S, 24, 6, {
      closed: true, profile: 'strap', aspect: 0.65, normalHint: [0, 0, 1]
    });
    const ropeMesh = makeMesh(`stack_rope_lashing_${rIdx + 1}`, ropeGeo, matRope);
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  const signGeo = makeRoundedBox(0.34 * S, 0.115 * S, 0.024 * S, 0.008 * S, 2, 2.6);
  const signMesh = markNamedPart(makeMesh('rack_front_sign', signGeo, matRackWood));
  signMesh.position.set(0, L.skidH + L.crossH * 0.5 + 0.008 * S, L.rackD * 0.5 + 0.018 * S);
  animGroup.add(signMesh);
  signGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_banana_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B838';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.beginPath();
    ctx2d.arc(46, h * 0.52, 20, 0.35, Math.PI * 1.15, false);
    ctx2d.quadraticCurveTo(40, h * 0.58, 64, h * 0.56);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BANANA FUEL', 76, h * 0.52, w - 92);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.05 });

  mountSurfaceDecal('rack_sign_decal', signMesh, matSignDecal, [0.30 * S, 0.092 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasLeafCanopy) {
    const canopyGroup = markNamedPart(new THREE.Group());
    canopyGroup.name = 'banana_leaf_canopy';
    animGroup.add(canopyGroup);

    const roofFrontY = L.skidH * 0.65 + L.frontPostH;
    const roofRearY = L.skidH * 0.65 + L.rearPostH;
    const roofZFront = L.rackD * 0.5 - L.postW * 0.5;
    const roofZRear = -(L.rackD * 0.5 - L.postW * 0.5);
    const roofPitch = Math.atan2(roofFrontY - roofRearY, roofZFront - roofZRear);

    for (const [beamIdx, bx] of [-(L.rackW * 0.5 - L.postW * 0.5), L.rackW * 0.5 - L.postW * 0.5].entries()) {
      makeStrutBetween(
        `canopy_rafter_${beamIdx + 1}`,
        [bx, roofRearY - 0.015 * S, roofZRear - 0.09 * S],
        [bx, roofFrontY - 0.015 * S, roofZFront + 0.09 * S],
        0.022 * S, matRackWood, { embed: 0.015 * S, radialSeg: 8, parent: canopyGroup }
      );
    }

    makeStrutBetween(
      'canopy_purlin_front',
      [-(L.rackW * 0.5 + 0.06 * S), roofFrontY - 0.01 * S, roofZFront],
      [L.rackW * 0.5 + 0.06 * S, roofFrontY - 0.01 * S, roofZFront],
      0.020 * S, matRackWood, { embed: 0.015 * S, radialSeg: 8, parent: canopyGroup }
    );
    makeStrutBetween(
      'canopy_purlin_rear',
      [-(L.rackW * 0.5 + 0.06 * S), roofRearY - 0.01 * S, roofZRear],
      [L.rackW * 0.5 + 0.06 * S, roofRearY - 0.01 * S, roofZRear],
      0.020 * S, matRackWood, { embed: 0.015 * S, radialSeg: 8, parent: canopyGroup }
    );

    const leafCount = Math.max(3, Math.round((L.rackW / S) * 3.4));
    const canopySpanW = L.rackW + 0.24 * S;
    const leafW = (canopySpanW / leafCount) * 1.16;
    const leafLen = Math.hypot(roofFrontY - roofRearY, roofZFront - roofZRear) + 0.26 * S;
    const leafCenterY = (roofFrontY + roofRearY) * 0.5 + 0.024 * S;

    for (let li = 0; li < leafCount; li++) {
      const frac = leafCount === 1 ? 0 : (li / (leafCount - 1)) - 0.5;
      const lx = frac * (canopySpanW - leafW * 0.72);
      const yStep = (li % 2) * 0.012 * S;
      const leafGeo = makeSubdividedSheet(leafW, leafLen, 0.014 * S, {
        segX: 6, segY: 8,
        topWidthRatio: 0.86,
        bottomWidthRatio: 0.78,
        curveZ: 0.028 * S,
        wrapCurvX: 1.4,
        pleatAmp: 0.008 * S,
        pleatCount: 3,
        centered: true
      });
      const leafMesh = makeMesh(`canopy_banana_leaf_${li + 1}`, leafGeo, matLeaf);
      leafMesh.position.set(lx, leafCenterY + yStep, 0);
      leafMesh.rotation.set(Math.PI * 0.5 + roofPitch, (rand() - 0.5) * 0.04, 0);
      canopyGroup.add(leafMesh);
      leafGeo.dispose();

      const ribGeo = makeTaperedTube(
        [[0, -leafLen * 0.48, 0.010 * S], [0, 0, 0.016 * S], [0, leafLen * 0.48, 0.006 * S]],
        [0.011 * S, 0.010 * S, 0.005 * S], 6, 6, { capEnds: true }
      );
      const ribMesh = makeMesh(`canopy_leaf_rib_${li + 1}`, ribGeo, matStemDark, false);
      ribMesh.position.copy(leafMesh.position);
      ribMesh.rotation.copy(leafMesh.rotation);
      canopyGroup.add(ribMesh);
      ribGeo.dispose();
    }
  }

  const lanternGroup = markNamedPart(new THREE.Group());
  lanternGroup.name = 'camp_lantern_assembly';
  animGroup.add(lanternGroup);

  const postAttachX = -(L.rackW * 0.5 - L.postW * 0.5);
  makeStrutBetween(
    'lantern_hook_arm',
    [postAttachX, L.lanternY + 0.13 * S, L.lanternZ],
    [L.lanternX, L.lanternY + 0.13 * S, L.lanternZ],
    0.012 * S, matIron, { embedA: 0.025 * S, embedB: 0.005 * S, radialSeg: 8, parent: lanternGroup }
  );
  makeStrutBetween(
    'lantern_hook_brace',
    [postAttachX, L.lanternY + 0.03 * S, L.lanternZ],
    [L.lanternX + 0.04 * S, L.lanternY + 0.128 * S, L.lanternZ],
    0.009 * S, matIron, { embed: 0.018 * S, radialSeg: 6, parent: lanternGroup }
  );

  const hookRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12), matBrass);
  hookRing.position.set(L.lanternX, L.lanternY + 0.105 * S, L.lanternZ);
  lanternGroup.add(hookRing);

  const lanternCapGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 1.18, 0.004 * S],
    [L.rLantern * 0.92, 0.026 * S],
    [L.rLantern * 0.42, 0.048 * S],
    [0, 0.056 * S]
  ], 12);
  const lanternCap = makeMesh('lantern_brass_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(L.lanternX, L.lanternY + 0.042 * S, L.lanternZ);
  lanternGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.96, 0.002 * S],
    [L.rLantern * 1.06, 0.022 * S],
    [L.rLantern * 0.86, 0.042 * S],
    [0, 0.044 * S]
  ], 12);
  const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(L.lanternX, L.lanternY - 0.086 * S, L.lanternZ);
  lanternGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlobeGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.72, 0.004 * S],
    [L.rLantern * 0.95, 0.045 * S],
    [L.rLantern * 0.74, 0.088 * S],
    [0, 0.092 * S]
  ], 12);
  const lanternGlobe = makeMesh('lantern_glass_globe', lanternGlobeGeo, matGlass, false);
  lanternGlobe.position.set(L.lanternX, L.lanternY - 0.046 * S, L.lanternZ);
  lanternGroup.add(lanternGlobe);
  lanternGlobeGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.34, 0.012 * S],
    [L.rLantern * 0.28, 0.036 * S],
    [0, 0.056 * S]
  ], 10);
  const lanternCore = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
  lanternCore.position.set(L.lanternX, L.lanternY - 0.028 * S, L.lanternZ);
  lanternGroup.add(lanternCore);
  flameGeo.dispose();

  let stumpGroup = null;
  if (hasChoppingStump) {
    stumpGroup = markNamedPart(new THREE.Group());
    stumpGroup.name = 'chopping_stump_assembly';
    animGroup.add(stumpGroup);

    const stumpGeo = makeLatheProfile([
      [0, 0],
      [L.rStump * 1.18, 0.0],
      [L.rStump * 1.04, L.stumpH * 0.22],
      [L.rStump * 0.96, L.stumpH * 0.68],
      [L.rStump * 1.0, L.stumpH * 0.96],
      [0, L.stumpH]
    ], 14);
    const stumpMesh = makeMesh('chopping_stump_body', stumpGeo, matRackWood);
    stumpMesh.position.set(L.stumpX, 0, L.stumpZ);
    stumpGroup.add(stumpMesh);
    stumpGeo.dispose();

    const stumpTopGeo = makeLatheProfile([
      [0, 0],
      [L.rStump * 0.88, 0.002 * S],
      [L.rStump * 0.86, 0.010 * S],
      [0, 0.011 * S]
    ], 14);
    const stumpTop = makeMesh('chopping_stump_heartwood', stumpTopGeo, matBananaCore, false);
    stumpTop.position.set(L.stumpX, L.stumpH - 0.002 * S, L.stumpZ);
    stumpGroup.add(stumpTop);
    stumpTopGeo.dispose();

    const hatchetGroup = new THREE.Group();
    hatchetGroup.name = 'embedded_camp_hatchet';
    hatchetGroup.position.set(L.stumpX - 0.015 * S, L.stumpH + 0.008 * S, L.stumpZ);
    hatchetGroup.rotation.set(0.18, -0.45, -0.52);
    stumpGroup.add(hatchetGroup);

    const handleGeo = makeTaperedTube(
      [[0, -0.02 * S, 0], [0.008 * S, 0.14 * S, 0], [-0.012 * S, 0.30 * S, 0], [-0.026 * S, 0.40 * S, 0]],
      [0.017 * S, 0.016 * S, 0.018 * S, 0.022 * S], 10, 8, { profile: 'round', capEnds: true }
    );
    const handleMesh = makeMesh('hatchet_handle', handleGeo, matRackWood);
    hatchetGroup.add(handleMesh);
    handleGeo.dispose();

    const axeHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.035 * S, -0.028 * S],
      [0.068 * S, -0.048 * S],
      [0.092 * S, -0.005 * S],
      [0.072 * S, 0.044 * S],
      [-0.035 * S, 0.028 * S]
    ], 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const axeHead = makeMesh('hatchet_iron_head', axeHeadGeo, matIron);
    axeHead.position.set(-0.012 * S, 0.022 * S, 0);
    axeHead.rotation.z = -Math.PI * 0.5;
    hatchetGroup.add(axeHead);
    axeHeadGeo.dispose();

    const splitGeo = makeTaperedTube(
      [[0, 0, -0.14 * S], [0, 0.012 * S, 0], [0, 0, 0.14 * S]],
      [L.rLog * 0.45, L.rLog * 0.72, L.rLog * 0.45], 8, 8, { profile: 'd_trim', capEnds: true, normalHint: [0, 1, 0] }
    );
    const splitLog = makeMesh('split_banana_kindling', splitGeo, matBananaBark);
    splitLog.position.set(L.stumpX + 0.06 * S, L.rLog * 0.65, L.stumpZ + L.rStump + 0.05 * S);
    splitLog.rotation.set(0, 0.62, 0);
    stumpGroup.add(splitLog);
    splitGeo.dispose();
  }

  const topSocketY = hasLeafCanopy
    ? (L.skidH * 0.65 + (L.frontPostH + L.rearPostH) * 0.5 + 0.05 * S)
    : (L.stackTopY + 0.02 * S);

  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [hasChoppingStump ? L.stumpX : L.rackW * 0.35, hasChoppingStump ? L.stumpH + 0.01 * S : L.bedY, L.stumpZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('lantern_fx', lanternGroup, [L.lanternX, L.lanternY, L.lanternZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([rackGroup, logsGroup], {
    name: 'col_firewood_stack',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (stumpGroup) {
    addAutoCollider(stumpGroup, {
      name: 'col_chopping_stump',
      type: 'box',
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