// Asset: park_trash_bin | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Slatted timber & cast-iron park trash bin with hinged rain-hood/flat lid, hollow liner cavity, side disposal canister, and solar night beacon.

export const meta = {
  id: 'park_trash_bin',
  name: 'Park Trash Bin',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['park', 'outdoor', 'trash_bin', 'recycling', 'street_furniture', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bin liner cavity for small trash items or pickups',
    top_stack: 'Top center of the hinged lid for small props or park flyers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_green',
      options: ['heritage_green', 'cedar_bronze', 'civic_blue']
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.04
    },
    hasTopRainHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideCanister: {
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
      label: 'Heritage Park Bin',
      values: { colorway: 'heritage_green', binHeight: 0.96, hasTopRainHood: true, hasSideCanister: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flat-Lid Bin',
      values: { colorway: 'cedar_bronze', binHeight: 0.78, hasTopRainHood: false, hasSideCanister: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Civic Recycling Bin',
      values: { colorway: 'civic_blue', binHeight: 1.18, hasTopRainHood: true, hasSideCanister: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Solar Night-Beacon Bin',
      values: { colorway: 'civic_blue', binHeight: 1.00, hasTopRainHood: true, hasSideCanister: false, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Timber Basket',
      values: { colorway: 'cedar_bronze', binHeight: 0.90, hasTopRainHood: false, hasSideCanister: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'park_wooden_bench',
    'cast_iron_park_lamp',
    'wooden_trail_signpost',
    'picnic_camp_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_green', 'cedar_bronze', 'civic_blue'], 'heritage_green');
  const binHeight = clamp(options.binHeight, 0.78, 1.18, 0.96);
  const hasTopRainHood = options.hasTopRainHood !== undefined ? Boolean(options.hasTopRainHood) : true;
  const hasSideCanister = options.hasSideCanister !== undefined ? Boolean(options.hasSideCanister) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, binHeight, hasTopRainHood, hasSideCanister, openAmount, nightMode, scale: scaleVal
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
    heritage_green: { wood: '#9C6B3F', paint: '#2E6F40', iron: '#3A414A', brass: '#D4A24C', stone: '#7A828E', liner: '#2B3038', beacon: '#FF9E2C' },
    cedar_bronze:   { wood: '#8A522C', paint: '#5A3A22', iron: '#3E3630', brass: '#E0AE52', stone: '#847E76', liner: '#2F2C2A', beacon: '#FF9E2C' },
    civic_blue:     { wood: '#A87D52', paint: '#2F6FD6', iron: '#363E4A', brass: '#C8D2DC', stone: '#757E8A', liner: '#262C36', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_green;

  const S = scaleVal;
  const totalH = binHeight * S;
  const plinthH = 0.055 * S;
  const lidShare = hasTopRainHood ? 0.27 : 0.11;
  const bodyH = totalH * (1.0 - lidShare) - plinthH;
  const innerW = 0.42 * S;
  const innerD = 0.42 * S;
  const slatThick = 0.026 * S;
  const slatW = 0.105 * S;
  const slatOuter = innerW * 0.5 + slatThick - 0.005 * S;
  const bandThick = 0.014 * S;
  const bandH = 0.044 * S;
  const cornerW = 0.048 * S;
  const lidW = (slatOuter + 0.026 * S) * 2.0;
  const lidD = (slatOuter + 0.026 * S) * 2.0;
  const hoodH = (hasTopRainHood ? 0.19 : 0.055) * S;
  const hoodArchH = (hasTopRainHood ? 0.085 : 0.032) * S;
  const lidHingeY = plinthH + bodyH + 0.006 * S;
  const lidHingeZ = -slatOuter - 0.016 * S;
  const lidCenterZ = -lidHingeZ;
  const rCanister = 0.068 * S;
  const canisterH = Math.min(bodyH * 0.56, 0.36 * S);
  const rRivet = 0.009 * S;
  const rBolt = 0.012 * S;
  const rBeacon = 0.038 * S;

  const L = strictLayout({
    S, totalH, plinthH, bodyH, innerW, innerD, slatThick, slatW, slatOuter,
    bandThick, bandH, cornerW, lidW, lidD, hoodH, hoodArchH,
    lidHingeY, lidHingeZ, lidCenterZ, rCanister, canisterH, rRivet, rBolt, rBeacon
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_bin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matPaint = makeMat('mat_bin_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.28, weathering: 'subtle'
  });
  const matIron = makeMat('mat_bin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bin_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_bin_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matLiner = makeMat('mat_bin_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.54, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_bin_debris', 'cloth_accent', {
    color: '#EFE8D8', roughness: 0.84, metalness: 0.0
  });
  const matBeacon = makeMat('mat_bin_beacon', 'emissive_core', {
    color: pal.beacon, roughness: 0.14, metalness: 0.12,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_green;
    if (matByName.mat_bin_wood) matByName.mat_bin_wood.color.set(p.wood);
    if (matByName.mat_bin_paint) matByName.mat_bin_paint.color.set(p.paint);
    if (matByName.mat_bin_iron) matByName.mat_bin_iron.color.set(p.iron);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_bin_stone) matByName.mat_bin_stone.color.set(p.stone);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_beacon) {
      matByName.mat_bin_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_bin_beacon, p.beacon, 0.16);
      setNightEmissive(matByName.mat_bin_beacon, p.beacon, 1.35);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.slatOuter * 2.0 + 0.095 * S, L.plinthH, L.slatOuter * 2.0 + 0.095 * S,
    0.016 * S, { segments: 2, smoothness: smoothVal, taper: 0.94 }
  ));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
  const footOffset = L.slatOuter + 0.016 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`bin_anchor_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * footOffset, L.plinthH + 0.008 * S, sz * footOffset);
      animGroup.add(foot);

      const bolt = makeMesh(`bin_anchor_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (footOffset + 0.008 * S), L.plinthH + 0.024 * S, sz * (footOffset + 0.008 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const innerGeo = makeRecessedPanel(L.innerW, L.bodyH + 0.012 * S, L.innerD, 0.028 * S, L.bodyH * 0.84, 0.010 * S, { upAxis: '+y' });
  const innerMesh = markNamedPart(makeMesh('bin_inner_liner', innerGeo, matLiner));
  innerMesh.position.set(0, L.plinthH + L.bodyH * 0.5 - 0.004 * S, 0);
  animGroup.add(innerMesh);
  innerGeo.dispose();

  const debrisGeoA = makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.4, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.95, seed: 11 });
  const debrisA = makeMesh('bin_interior_paper_1', debrisGeoA, matPaper);
  debrisA.position.set(-0.065 * S, L.plinthH + L.bodyH * 0.24, 0.045 * S);
  animGroup.add(debrisA);
  debrisGeoA.dispose();

  const debrisGeoB = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.8, scaleX: 0.95, scaleY: 0.90, scaleZ: 1.10, seed: 23 });
  const debrisB = makeMesh('bin_interior_paper_2', debrisGeoB, matPaper);
  debrisB.position.set(0.062 * S, L.plinthH + L.bodyH * 0.23, -0.048 * S);
  animGroup.add(debrisB);
  debrisGeoB.dispose();

  const slatGeo = makeRoundedBox(L.slatW, L.bodyH - 0.014 * S, L.slatThick, 0.008 * S, { segments: 2, smoothness: smoothVal });
  const slatCenters = [-0.125 * S, 0, 0.125 * S];
  const slatMidY = L.plinthH + L.bodyH * 0.5;
  const slatPosDist = L.innerW * 0.5 + L.slatThick * 0.5 - 0.005 * S;

  for (const [si, offsetVal] of slatCenters.entries()) {
    const tiltA = (rand() - 0.5) * 0.032;
    const tiltB = (rand() - 0.5) * 0.032;

    const slatF = makeMesh(`bin_slat_front_${si + 1}`, slatGeo, matWood);
    slatF.position.set(offsetVal, slatMidY, slatPosDist);
    slatF.rotation.z = tiltA;
    animGroup.add(slatF);

    const slatB = makeMesh(`bin_slat_back_${si + 1}`, slatGeo, matWood);
    slatB.position.set(offsetVal, slatMidY, -slatPosDist);
    slatB.rotation.z = tiltB;
    animGroup.add(slatB);

    const slatL = makeMesh(`bin_slat_left_${si + 1}`, slatGeo, matWood);
    slatL.position.set(slatPosDist, slatMidY, offsetVal);
    slatL.rotation.set(tiltA, Math.PI * 0.5, 0);
    animGroup.add(slatL);

    const slatR = makeMesh(`bin_slat_right_${si + 1}`, slatGeo, matWood);
    slatR.position.set(-slatPosDist, slatMidY, offsetVal);
    slatR.rotation.set(tiltB, Math.PI * 0.5, 0);
    animGroup.add(slatR);
  }
  slatGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerW, L.bodyH + 0.010 * S, L.cornerW, 0.010 * S, 1, 2.8));
  const cornerDist = L.slatOuter - 0.006 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`bin_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      post.position.set(sx * cornerDist, slatMidY, sz * cornerDist);
      animGroup.add(post);
    }
  }
  cornerGeo.dispose();

  const strapSpan = L.slatOuter * 2.0 - L.cornerW * 0.65;
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapSpan, L.bandH, L.bandThick, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const bandYs = [L.plinthH + L.bodyH * 0.17, L.plinthH + L.bodyH * 0.85];
  const strapDist = L.slatOuter + L.bandThick * 0.5 - 0.003 * S;

  for (const [bi, by] of bandYs.entries()) {
    const bTag = bi === 0 ? 'bot' : 'top';
    for (const sz of [-1, 1]) {
      const strapFB = makeMesh(`bin_strap_${bTag}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matIron);
      strapFB.position.set(0, by, sz * strapDist);
      animGroup.add(strapFB);

      for (const rx of [-0.125 * S, 0.125 * S]) {
        const riv = makeMesh(`bin_rivet_${bTag}_${sz > 0 ? 'f' : 'b'}_${rx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        riv.position.set(rx, by, sz * (strapDist + L.bandThick * 0.5 + 0.002 * S));
        animGroup.add(riv);
      }
    }
    for (const sx of [-1, 1]) {
      const strapLR = makeMesh(`bin_strap_${bTag}_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
      strapLR.position.set(sx * strapDist, by, 0);
      strapLR.rotation.y = Math.PI * 0.5;
      animGroup.add(strapLR);

      for (const rz of [-0.125 * S, 0.125 * S]) {
        const riv = makeMesh(`bin_rivet_${bTag}_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (strapDist + L.bandThick * 0.5 + 0.002 * S), by, rz);
        animGroup.add(riv);
      }
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('bin_front_plaque', plaqueGeo, matPaint));
  plaqueMesh.position.set(0, L.plinthH + L.bodyH * 0.52, L.slatOuter + 0.009 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matRecycleDecal = makeCanvasDecal('mat_bin_recycle_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F6F2E7';
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.strokeStyle = '#2E6F40';
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.24);
    ctx2d.lineTo(w * 0.70, h * 0.58);
    ctx2d.lineTo(w * 0.30, h * 0.58);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#2A313A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARK BIN', w * 0.5, h * 0.78, w * 0.76);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.06 });
  mountSurfaceDecal('bin_front_emblem_decal', plaqueMesh, matRecycleDecal, [0.18 * S, 0.18 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const catchMesh = markNamedPart(makeMesh('bin_front_latch_catch', catchGeo, matBrass));
  catchMesh.position.set(0, L.lidHingeY - 0.032 * S, L.slatOuter + 0.012 * S);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`bin_rear_hinge_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
    knuckle.position.set(sx * 0.125 * S, L.lidHingeY - 0.010 * S, L.lidHingeZ + 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.31 * S, 10);
  const hingePin = markNamedPart(makeMesh('bin_rear_hinge_pin', hingePinGeo, matBrass));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  if (hasSideCanister) {
    const canX = L.slatOuter + L.rCanister + 0.042 * S;
    const canBotY = L.plinthH + L.bodyH * 0.34;
    const canGeo = makeLatheProfile([
      [0, 0],
      [L.rCanister * 0.78, 0],
      [L.rCanister, 0.032 * S],
      [L.rCanister, L.canisterH - 0.025 * S],
      [L.rCanister * 1.10, L.canisterH - 0.010 * S],
      [L.rCanister * 1.04, L.canisterH],
      [0, L.canisterH]
    ], 16);
    const canMesh = markNamedPart(makeMesh('bin_side_canister', canGeo, matPaint));
    canMesh.position.set(canX, canBotY, 0);
    animGroup.add(canMesh);
    canGeo.dispose();

    const canCapGeo = makeLatheProfile([
      [0, 0],
      [L.rCanister * 0.96, 0],
      [L.rCanister * 0.88, 0.022 * S],
      [L.rCanister * 0.45, 0.032 * S],
      [0, 0.032 * S]
    ], 14);
    const canCap = makeMesh('bin_side_canister_cap', canCapGeo, matBrass);
    canCap.position.set(canX, canBotY + L.canisterH - 0.004 * S, 0);
    animGroup.add(canCap);
    canCapGeo.dispose();

    for (const [ci, cyFrac] of [[1, 0.24], [2, 0.76]]) {
      const cy = canBotY + L.canisterH * cyFrac;
      makeStrutBetween(
        `bin_canister_bracket_${ci}`,
        [L.slatOuter - 0.012 * S, cy, 0],
        [canX - L.rCanister * 0.65, cy, 0],
        [0.015 * S, 0.014 * S],
        matIron,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidShellGeo = makeVaultedChestBox(
    L.lidW,
    L.lidW * (hasTopRainHood ? 0.86 : 0.94),
    L.hoodH,
    L.lidD,
    L.lidD * (hasTopRainHood ? 0.86 : 0.94),
    L.hoodArchH,
    { hollow: true, wallThickness: 0.032 * S }
  );
  const lidMesh = markNamedPart(makeMesh('bin_lid_shell', lidShellGeo, matPaint));
  lidMesh.position.set(0, L.hoodH * 0.5, L.lidCenterZ);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const lidLatch = makeMesh('bin_lid_front_latch', lidLatchGeo, matBrass);
  lidLatch.position.set(0, 0.004 * S, L.lidCenterZ + L.lidD * 0.5 + 0.006 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  const topCrownY = L.hoodH + L.hoodArchH;
  if (hasTopRainHood) {
    const chuteW = L.lidW * 0.58;
    const chuteH = L.hoodH * 0.64;
    const chuteGeo = makeRecessedPanel(chuteW, chuteH, 0.052 * S, 0.020 * S, 0.034 * S, 0.008 * S, { upAxis: '+z' });
    const chuteMesh = markNamedPart(makeMesh('bin_hood_chute_frame', chuteGeo, matIron));
    chuteMesh.position.set(0, L.hoodH * 0.56, L.lidCenterZ + L.lidD * 0.455);
    lidOffset.add(chuteMesh);
    chuteGeo.dispose();

    const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(chuteW - 0.052 * S, chuteH - 0.050 * S, 0.016 * S, 0.005 * S, 1, 2.8));
    const flapMesh = markNamedPart(makeMesh('bin_hood_push_flap', flapGeo, matBrass));
    flapMesh.position.set(0, L.hoodH * 0.56, L.lidCenterZ + L.lidD * 0.462);
    flapMesh.rotation.x = 0.08;
    lidOffset.add(flapMesh);
    flapGeo.dispose();

    const matPushDecal = makeCanvasDecal('mat_bin_push_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#2A313A';
      ctx2d.fillRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#E0AE52';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PUSH', w * 0.5, h * 0.52, w * 0.74);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.18 });
    mountSurfaceDecal('bin_push_flap_decal', flapMesh, matPushDecal, [chuteW - 0.08 * S, chuteH - 0.075 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: lidOffset
    });
  } else {
    const handleY = topCrownY + 0.044 * S;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `bin_lid_handle_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.085 * S, topCrownY - 0.014 * S, L.lidCenterZ],
        [sx * 0.085 * S, handleY, L.lidCenterZ],
        0.012 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 8, parent: lidOffset }
      );
    }
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.8));
    const barMesh = markNamedPart(makeMesh('bin_lid_handle_bar', barGeo, matBrass));
    barMesh.position.set(0, handleY, L.lidCenterZ);
    lidOffset.add(barMesh);
    barGeo.dispose();
  }

  const beaconBaseY = hasTopRainHood ? topCrownY - 0.010 * S : topCrownY - 0.008 * S;
  const beaconZ = hasTopRainHood ? L.lidCenterZ : L.lidCenterZ + 0.105 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.18, 0],
    [L.rBeacon * 1.08, 0.016 * S],
    [L.rBeacon * 0.86, 0.024 * S],
    [0, 0.024 * S]
  ], 14);
  const beaconBase = makeMesh('bin_solar_cap', beaconBaseGeo, matIron);
  beaconBase.position.set(0, beaconBaseY, beaconZ);
  lidOffset.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconGlowGeo = new THREE.TorusGeometry(L.rBeacon * 0.92, 0.007 * S, 8, 16);
  const beaconGlow = markNamedPart(makeMesh('bin_solar_beacon_ring', beaconGlowGeo, matBeacon, false));
  beaconGlow.rotation.x = Math.PI * 0.5;
  beaconGlow.position.set(0, beaconBaseY + 0.016 * S, beaconZ);
  lidOffset.add(beaconGlow);
  beaconGlowGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.plinthH + L.bodyH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, topCrownY + (hasTopRainHood ? 0.022 * S : 0.056 * S), L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_park_trash_bin',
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