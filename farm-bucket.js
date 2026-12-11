// Asset: farm_bucket | Pack: farm | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Coopered Wooden Farm Bucket with Swinging Bail Handle, Optional Fill & Dipper

export const meta = {
  id: 'farm_bucket',
  name: 'Stylized Farm Bucket',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_handle', 'fillable_container', 'customizable_colorway'],
  sceneTags: ['farm', 'bucket', 'pail', 'water', 'milk', 'wooden', 'prop', 'village', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bucket cavity for water, milk, grain, or small harvest pickups',
    handle_grip: 'Top center of wooden bail grip for carrying or hanging on a well hook',
    top_stack: 'Top rim plane for resting lids, cloths, or small farm props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_barn',
      options: ['cedar_barn', 'galvanized_dairy', 'aged_well_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.28,
      max: 0.50,
      step: 0.02
    },
    fillContent: {
      type: 'select',
      group: 'structure',
      default: 'clear_water',
      options: ['empty', 'clear_water', 'fresh_milk', 'golden_grain']
    },
    hasWoodenDipper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    handleAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.1
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Well Bucket',
      values: { colorway: 'cedar_barn', accentColor: '', bucketHeight: 0.38, fillContent: 'clear_water', hasWoodenDipper: true, handleAngle: 0.0, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Empty Barn Pail',
      values: { colorway: 'aged_well_oak', accentColor: '', bucketHeight: 0.28, fillContent: 'empty', hasWoodenDipper: false, handleAngle: -0.8, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Harvest Grain Pail',
      values: { colorway: 'cedar_barn', accentColor: '#E8A838', bucketHeight: 0.50, fillContent: 'golden_grain', hasWoodenDipper: true, handleAngle: 0.2, scale: 1.35 }
    },
    night_or_state: {
      label: 'Fresh Dairy Milk Pail',
      values: { colorway: 'galvanized_dairy', accentColor: '#7FD4FF', bucketHeight: 0.40, fillContent: 'fresh_milk', hasWoodenDipper: true, handleAngle: 0.7, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Water Bucket',
      values: { colorway: 'aged_well_oak', accentColor: '#4BA3E3', bucketHeight: 0.32, fillContent: 'clear_water', hasWoodenDipper: false, handleAngle: -0.5, scale: 1.15 }
    }
  },
  relatedAssets: [
    'wooden_farm_well',
    'milk_can_steel',
    'hay_bale_bundle',
    'wooden_wheelbarrow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_barn', 'galvanized_dairy', 'aged_well_oak'], 'cedar_barn');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketHeight = clamp(options.bucketHeight, 0.28, 0.50, 0.38);
  const fillContent = pick(options.fillContent, ['empty', 'clear_water', 'fresh_milk', 'golden_grain'], 'clear_water');
  const hasWoodenDipper = options.hasWoodenDipper !== undefined ? Boolean(options.hasWoodenDipper) : true;
  const handleAngle = clamp(options.handleAngle, -1.0, 1.0, 0.0);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketHeight, fillContent, hasWoodenDipper, handleAngle, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cedar_barn:       { wood: '#A46D3E', woodAlt: '#8B5930', iron: '#3E4550', brass: '#D4A24C', rope: '#CBB183', dipper: '#B9834F', water: '#3A9BD9', grain: '#E2B44B', badgeBg: '#4E311B', label: 'FARM' },
    galvanized_dairy: { wood: '#9AA7B5', woodAlt: '#8592A1', iron: '#4B5563', brass: '#E0B256', rope: '#D5C39C', dipper: '#B88450', water: '#48A9E6', grain: '#E8BC52', badgeBg: '#2B3A4A', label: 'DAIRY' },
    aged_well_oak:    { wood: '#745134', woodAlt: '#5D3F26', iron: '#32373F', brass: '#B88A44', rope: '#B59B72', dipper: '#9A6C42', water: '#2D85BF', grain: '#D6A640', badgeBg: '#3A2618', label: 'WELL' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_barn;
  const waterHex = resolveHex(accentColor, pal.water);
  const brassHex = resolveHex(accentColor, pal.brass);
  const isMetalBody = colorway === 'galvanized_dairy';

  const S = scaleVal;
  const bucketH = bucketHeight * S;
  const rBot = 0.132 * S;
  const rTop = 0.184 * S;
  const wallThick = 0.018 * S;
  const floorY = 0.030 * S;
  const chimeY = 0.014 * S;
  const staveCount = 12;
  const rLug = rTop + 0.015 * S;
  const handlePivotY = bucketH + 0.016 * S;
  const handleArchH = 0.205 * S;
  const rBail = rTop + 0.024 * S;
  const fillY = bucketH * 0.77;
  const hasMidHoop = bucketHeight >= 0.42;

  const L = strictLayout({
    S, bucketH, rBot, rTop, wallThick, floorY, chimeY, staveCount,
    rLug, handlePivotY, handleArchH, rBail, fillY
  });

  const evalOuterR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.bucketH));
    const swell = Math.sin(t * Math.PI) * 0.007 * L.S;
    return L.rBot + (L.rTop - L.rBot) * t + swell;
  };
  const evalInnerR = (y) => Math.max(0.02 * L.S, evalOuterR(y) - L.wallThick);

  const matWoodMain = makeMat('mat_bucket_wood_main', isMetalBody ? 'primary_surface' : 'wood_natural', {
    color: pal.wood,
    roughness: isMetalBody ? 0.40 : 0.74,
    metalness: isMetalBody ? 0.48 : 0.02,
    hdrMetalness: isMetalBody ? 0.80 : 0.04,
    microTexture: true,
    microKind: isMetalBody ? 'metal' : 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodAlt = makeMat('mat_bucket_wood_alt', isMetalBody ? 'secondary_trim' : 'wood_natural', {
    color: pal.woodAlt,
    roughness: isMetalBody ? 0.44 : 0.78,
    metalness: isMetalBody ? 0.44 : 0.02,
    hdrMetalness: isMetalBody ? 0.76 : 0.04,
    microTexture: true,
    microKind: isMetalBody ? 'metal' : 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_bucket_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bucket_brass', 'metal_hardware', {
    color: brassHex, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matDipper = makeMat('mat_bucket_dipper', 'wood_natural', {
    color: pal.dipper, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRope = makeMat('mat_bucket_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matWater = makeMat('mat_bucket_water', 'glass_clear', {
    color: waterHex, roughness: 0.10, metalness: 0.16, clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const matMilk = makeMat('mat_bucket_milk', 'primary_surface', {
    color: '#FFF7E8', roughness: 0.16, metalness: 0.02, clearcoat: 0.45, clearcoatRoughness: 0.14
  });
  const matGrain = makeMat('mat_bucket_grain', 'secondary_trim', {
    color: pal.grain, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_barn;
    const wHex = rHex(applied.accentColor, p.water);
    const bHex = rHex(applied.accentColor, p.brass);
    if (matByName.mat_bucket_wood_main) matByName.mat_bucket_wood_main.color.set(p.wood);
    if (matByName.mat_bucket_wood_alt) matByName.mat_bucket_wood_alt.color.set(p.woodAlt);
    if (matByName.mat_bucket_iron) matByName.mat_bucket_iron.color.set(p.iron);
    if (matByName.mat_bucket_brass) matByName.mat_bucket_brass.color.set(bHex);
    if (matByName.mat_bucket_dipper) matByName.mat_bucket_dipper.color.set(p.dipper);
    if (matByName.mat_bucket_rope) matByName.mat_bucket_rope.color.set(p.rope);
    if (matByName.mat_bucket_water) matByName.mat_bucket_water.color.set(wHex);
    if (matByName.mat_bucket_grain) matByName.mat_bucket_grain.color.set(p.grain);
  });

  // 1. Hollow Watertight Bucket Shell (Core Body)
  const coreShrink = 0.004 * L.S;
  const shellPts = [
    [0, L.chimeY],
    [L.rBot - 0.018 * L.S, L.chimeY],
    [L.rBot - 0.012 * L.S, 0],
    [L.rBot - coreShrink, 0],
    [evalOuterR(L.bucketH * 0.25) - coreShrink, L.bucketH * 0.25],
    [evalOuterR(L.bucketH * 0.55) - coreShrink, L.bucketH * 0.55],
    [evalOuterR(L.bucketH * 0.85) - coreShrink, L.bucketH * 0.85],
    [L.rTop - 0.002 * L.S, L.bucketH - 0.006 * L.S],
    [L.rTop - L.wallThick * 0.35, L.bucketH],
    [L.rTop - L.wallThick * 0.72, L.bucketH],
    [L.rTop - L.wallThick, L.bucketH - 0.008 * L.S],
    [evalInnerR(L.bucketH * 0.55), L.bucketH * 0.55],
    [evalInnerR(L.floorY + 0.012 * L.S), L.floorY + 0.012 * L.S],
    [evalInnerR(L.floorY) - 0.010 * L.S, L.floorY],
    [0, L.floorY]
  ];
  const shellGeo = makeLatheProfile(shellPts, 28, null, 34);
  const bucketShell = markNamedPart(makeMesh('bucket_shell_core', shellGeo, matWoodMain));
  bucketShell.userData._isConcave = true;
  animGroup.add(bucketShell);
  shellGeo.dispose();

  // 2. Sculpted Exterior Cooperage Staves (12 Staves with Bevel Seams)
  const staveSlope = Math.atan2(L.rTop - L.rBot, L.bucketH);
  const staveLen = Math.hypot(L.rTop - L.rBot, L.bucketH) - 0.008 * L.S;
  const rMid = evalOuterR(L.bucketH * 0.5);
  const staveW = (2 * Math.PI * rMid / L.staveCount) * 0.90;
  const staveThick = 0.013 * L.S;
  const staveGeo = makeRoundedBox(staveW, staveLen, staveThick, 0.0038 * L.S, {
    segments: 2, smoothness: 2.4, taper: L.rTop / L.rBot, taperAnchor: 'bottom'
  });

  for (let i = 0; i < L.staveCount; i++) {
    const ang = (i / L.staveCount) * Math.PI * 2 + Math.PI / L.staveCount;
    const microTilt = (rand() - 0.5) * 0.014;
    const matStave = i % 2 === 0 ? matWoodMain : matWoodAlt;
    const stave = makeMesh(`bucket_stave_${i + 1}`, staveGeo, matStave);
    const rPos = rMid - 0.001 * L.S;
    stave.position.set(Math.sin(ang) * rPos, L.bucketH * 0.5, Math.cos(ang) * rPos);
    stave.rotation.order = 'YXZ';
    stave.rotation.y = ang;
    stave.rotation.x = -staveSlope + microTilt;
    animGroup.add(stave);
  }
  staveGeo.dispose();

  // 3. Forged Iron Hoops, Lap Clasps & Chunky 1.5x Brass Rivets
  const hoopFracs = hasMidHoop ? [0.19, 0.50, 0.80] : [0.20, 0.80];
  const hoopH = 0.032 * L.S;
  const rivetGeo = new THREE.SphereGeometry(0.0078 * L.S, 8, 6);

  for (const [hIdx, frac] of hoopFracs.entries()) {
    const yC = L.bucketH * frac;
    const y0 = yC - hoopH * 0.5;
    const y1 = yC + hoopH * 0.5;
    const rIn0 = evalOuterR(y0) - 0.004 * L.S;
    const rIn1 = evalOuterR(y1) - 0.004 * L.S;
    const rOut0 = evalOuterR(y0) + 0.010 * L.S;
    const rOut1 = evalOuterR(y1) + 0.010 * L.S;
    const bevelY = 0.004 * L.S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rIn0, y0],
      [rOut0 - 0.002 * L.S, y0],
      [rOut0, y0 + bevelY],
      [rOut1, y1 - bevelY],
      [rOut1 - 0.002 * L.S, y1],
      [rIn1, y1],
      [rIn0, y0]
    ], 32, null, 28));
    const hoop = markNamedPart(makeMesh(`bucket_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoop);
    hoopGeo.dispose();

    const rClasp = evalOuterR(yC) + 0.011 * L.S;
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * L.S, hoopH + 0.006 * L.S, 0.012 * L.S, 0.003 * L.S, 1, 2.8));
    for (const [szIdx, sz] of [1, -1].entries()) {
      const clasp = makeMesh(`bucket_hoop_${hIdx + 1}_clasp_${szIdx + 1}`, claspGeo, matIron);
      clasp.position.set(0, yC, sz * rClasp);
      clasp.rotation.x = sz > 0 ? -staveSlope : staveSlope;
      animGroup.add(clasp);

      for (const rx of [-0.013 * L.S, 0.013 * L.S]) {
        const riv = makeMesh(`bucket_hoop_${hIdx + 1}_rivet_${szIdx}_${rx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        riv.position.set(rx, yC, sz * (rClasp + 0.005 * L.S));
        animGroup.add(riv);
      }
    }
    claspGeo.dispose();
  }

  // 4. Forged Ear Lugs (+X Left / -X Right)
  const lugStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * L.S, 0.118 * L.S, 0.036 * L.S, 0.004 * L.S, 1, 2.8));
  const lugEyeGeo = new THREE.TorusGeometry(0.019 * L.S, 0.0075 * L.S, 8, 16);
  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = markNamedPart(makeMesh(`bucket_ear_strap_${tag}`, lugStrapGeo, matIron));
    strap.position.set(sx * (L.rTop + 0.007 * L.S), L.bucketH - 0.036 * L.S, 0);
    strap.rotation.z = sx * staveSlope;
    animGroup.add(strap);

    const eye = makeMesh(`bucket_ear_eye_${tag}`, lugEyeGeo, matIron);
    eye.position.set(sx * L.rLug, L.handlePivotY, 0);
    eye.rotation.y = Math.PI * 0.5;
    animGroup.add(eye);

    for (const ry of [L.bucketH - 0.022 * L.S, L.bucketH - 0.068 * L.S]) {
      const rRiv = evalOuterR(ry) + 0.015 * L.S;
      const lugRiv = makeMesh(`bucket_ear_rivet_${tag}_${ry > L.bucketH - 0.04 * L.S ? 't' : 'b'}`, rivetGeo, matBrass);
      lugRiv.position.set(sx * rRiv, ry, 0);
      animGroup.add(lugRiv);
    }
  }
  lugStrapGeo.dispose();
  lugEyeGeo.dispose();
  rivetGeo.dispose();

  // 5. Articulated Swinging Bail Handle (Zeroed Pivot + Offset Sink)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handlePivotY, 0], {
    role: 'bail_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 105] },
    defaultOpenRatio: 0
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_tilt_offset', { rot: [handleAngle * 1.45, 0, 0] });

  const bailPts = [];
  const bailSegs = 22;
  bailPts.push([-L.rLug, 0, 0]);
  bailPts.push([-L.rBail, 0.010 * L.S, 0]);
  for (let i = 1; i < bailSegs; i++) {
    const t = i / bailSegs;
    const theta = Math.PI * (1 - t);
    const bx = Math.cos(theta) * L.rBail;
    const by = Math.sin(theta) * L.handleArchH;
    bailPts.push([bx, by, 0]);
  }
  bailPts.push([L.rBail, 0.010 * L.S, 0]);
  bailPts.push([L.rLug, 0, 0]);

  const bailGeo = makeTaperedTube(bailPts, 0.0068 * L.S, 28, 10, { profile: 'round', capEnds: true });
  const bailMesh = markNamedPart(makeMesh('bucket_bail_wire', bailGeo, matIron));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripHalfLen = 0.068 * L.S;
  const gripGeo = makeLatheProfile([
    [0, -gripHalfLen],
    [0.014 * L.S, -gripHalfLen],
    [0.018 * L.S, -gripHalfLen * 0.65],
    [0.022 * L.S, 0],
    [0.018 * L.S, gripHalfLen * 0.65],
    [0.014 * L.S, gripHalfLen],
    [0, gripHalfLen]
  ], 18, null, 30);
  const gripMesh = markNamedPart(makeMesh('bucket_handle_grip', gripGeo, matDipper));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(0, L.handleArchH, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.011 * L.S],
    [0.0155 * L.S, -0.011 * L.S],
    [0.0165 * L.S, 0],
    [0.0155 * L.S, 0.011 * L.S],
    [0, 0.011 * L.S]
  ], 14, null, 28));
  for (const sx of [-1, 1]) {
    const fer = makeMesh(`bucket_grip_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    fer.rotation.z = -Math.PI * 0.5;
    fer.position.set(sx * (gripHalfLen + 0.004 * L.S), L.handleArchH, 0);
    handleOffset.add(fer);
  }
  ferruleGeo.dispose();

  // 6. Front Farm Brand Plaque + 256px Stencil Decal (+Z Face)
  const plaqueY = L.bucketH * 0.50;
  const plaqueW = 0.132 * L.S;
  const plaqueH = 0.072 * L.S;
  const plaqueD = 0.014 * L.S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-plaqueW * 0.44, plaqueH * 0.5],
    [plaqueW * 0.44, plaqueH * 0.5],
    [plaqueW * 0.5, plaqueH * 0.24],
    [plaqueW * 0.5, -plaqueH * 0.24],
    [plaqueW * 0.44, -plaqueH * 0.5],
    [-plaqueW * 0.44, -plaqueH * 0.5],
    [-plaqueW * 0.5, -plaqueH * 0.24],
    [-plaqueW * 0.5, plaqueH * 0.24]
  ], plaqueD, 0.003 * L.S, { axis: 'z', cornerRadius: 0.008 * L.S, bevelSegments: 1 }));
  const plaqueMesh = markNamedPart(makeMesh('bucket_front_plaque', plaqueGeo, matWoodAlt));
  plaqueMesh.position.set(0, plaqueY, evalOuterR(plaqueY) + 0.007 * L.S);
  plaqueMesh.rotation.x = -staveSlope;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_bucket_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = brassHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.52, w - 44);
    ctx2d.fillStyle = brassHex;
    ctx2d.beginPath();
    ctx2d.arc(32, h * 0.5, 7, 0, Math.PI * 2);
    ctx2d.arc(w - 32, h * 0.5, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.14 });
  mountSurfaceDecal('bucket_front_brand_decal', plaqueMesh, matBrandDecal, [plaqueW * 0.84, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  // 7. Side Asymmetric Knotted Hemp Rope & Hanging Tag (-X Right Ear Lug)
  const ropeLoopPts = [
    [-L.rLug, L.handlePivotY - 0.012 * L.S, 0.006 * L.S],
    [-L.rLug - 0.022 * L.S, L.handlePivotY - 0.048 * L.S, 0.018 * L.S],
    [-L.rLug - 0.026 * L.S, L.handlePivotY - 0.098 * L.S, 0.004 * L.S],
    [-L.rLug - 0.014 * L.S, L.handlePivotY - 0.118 * L.S, -0.014 * L.S],
    [-L.rLug - 0.018 * L.S, L.handlePivotY - 0.062 * L.S, -0.016 * L.S],
    [-L.rLug, L.handlePivotY - 0.012 * L.S, -0.004 * L.S]
  ];
  const ropeLoopGeo = makeTaperedTube(ropeLoopPts, 0.0052 * L.S, 20, 8, { profile: 'round', capEnds: true });
  const ropeLoop = markNamedPart(makeMesh('bucket_side_rope_loop', ropeLoopGeo, matRope));
  animGroup.add(ropeLoop);
  ropeLoopGeo.dispose();

  const tagGeo = makeRoundedBox(0.010 * L.S, 0.048 * L.S, 0.032 * L.S, 0.003 * L.S, 1, 2.6);
  const tagMesh = makeMesh('bucket_side_wood_tag', tagGeo, matDipper);
  tagMesh.position.set(-L.rLug - 0.018 * L.S, L.handlePivotY - 0.128 * L.S, -0.004 * L.S);
  tagMesh.rotation.set(0.08, 0.18, -0.14);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  // 8. Interior Fill Content (Water / Fresh Milk / Golden Grain)
  const rFill = evalInnerR(L.fillY) + 0.004 * L.S;
  if (fillContent === 'clear_water' || fillContent === 'fresh_milk') {
    const isMilk = fillContent === 'fresh_milk';
    const liqGeo = makeLatheProfile([
      [0, L.fillY - 0.016 * L.S],
      [rFill, L.fillY - 0.016 * L.S],
      [rFill, L.fillY + 0.004 * L.S],
      [rFill * 0.72, L.fillY + 0.001 * L.S],
      [rFill * 0.42, L.fillY + 0.0045 * L.S],
      [rFill * 0.16, L.fillY + 0.0015 * L.S],
      [0, L.fillY + 0.0035 * L.S]
    ], 28, null, 45);
    const liqMesh = markNamedPart(makeMesh('bucket_liquid_surface', liqGeo, isMilk ? matMilk : matWater));
    animGroup.add(liqMesh);
    liqGeo.dispose();

    const foamPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rf = rFill * 0.88;
      foamPts.push([Math.cos(a) * rf, L.fillY + 0.004 * L.S, Math.sin(a) * rf]);
    }
    const foamGeo = makeTaperedTube(foamPts, isMilk ? 0.0085 * L.S : 0.0045 * L.S, 24, 8, { closed: true, profile: 'round' });
    const foamMesh = makeMesh('bucket_liquid_meniscus', foamGeo, matMilk);
    animGroup.add(foamMesh);
    foamGeo.dispose();
  } else if (fillContent === 'golden_grain') {
    const grainGeo = makeSmoothBlob(rFill * 0.96, {
      wSeg: 14, hSeg: 10, amp: 0.055, freq: 3.4, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 19
    });
    const grainMound = markNamedPart(makeMesh('bucket_grain_mound', grainGeo, matGrain));
    grainMound.position.set(0, L.fillY - 0.012 * L.S, 0);
    animGroup.add(grainMound);
    grainGeo.dispose();

    const sheafGeo = makeSmoothBlob(0.026 * L.S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 4.0, scaleX: 0.65, scaleY: 0.55, scaleZ: 1.6, seed: 31
    });
    for (const [gi, gx, gz, gyRot] of [[1, -0.045, 0.032, 0.5], [2, 0.052, 0.018, -0.7], [3, -0.012, -0.048, 1.1]]) {
      const tuft = makeMesh(`bucket_grain_cluster_${gi}`, sheafGeo, matGrain);
      tuft.position.set(gx * L.S, L.fillY + 0.026 * L.S, gz * L.S);
      tuft.rotation.set(0.18, gyRot, 0.12);
      animGroup.add(tuft);
    }
    sheafGeo.dispose();
  }

  // 9. Optional Sculpted Wooden Farm Dipper / Ladle (Hero Asymmetric Accent)
  if (hasWoodenDipper) {
    const dipperGroup = markNamedPart(makeGroup('bucket_wooden_dipper'));
    const cupY = fillContent === 'empty' ? L.floorY + 0.028 * L.S : L.fillY - 0.014 * L.S;
    const rCup = 0.052 * L.S;
    const cupH = 0.058 * L.S;
    const cupGeo = makeLatheProfile([
      [0, 0],
      [rCup * 0.72, 0],
      [rCup, cupH * 0.85],
      [rCup * 0.96, cupH],
      [rCup * 0.80, cupH],
      [rCup * 0.76, cupH * 0.24],
      [0, cupH * 0.20]
    ], 18, null, 32);
    const cupMesh = makeMesh('dipper_cup_bowl', cupGeo, matDipper);
    cupMesh.position.set(0, 0, 0);
    dipperGroup.add(cupMesh);
    cupGeo.dispose();

    const ladlePts = [
      [0, cupH * 0.68, -rCup * 0.82],
      [0, cupH * 1.15, -rCup * 1.65],
      [0, cupH * 2.15, -rCup * 3.15],
      [0, cupH * 2.75, -rCup * 4.25],
      [0, cupH * 2.55, -rCup * 4.60]
    ];
    const ladleHandleGeo = makeTaperedTube(ladlePts, [0.011 * L.S, 0.010 * L.S, 0.011 * L.S, 0.013 * L.S, 0.008 * L.S], 16, 8, {
      profile: 'strap', aspect: 0.45, capEnds: true
    });
    const ladleHandle = makeMesh('dipper_handle_shaft', ladleHandleGeo, matDipper);
    dipperGroup.add(ladleHandle);
    ladleHandleGeo.dispose();

    const dipperBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rCup * 0.94, cupH * 0.64],
      [rCup * 1.04, cupH * 0.64],
      [rCup * 1.04, cupH * 0.78],
      [rCup * 0.94, cupH * 0.78],
      [rCup * 0.94, cupH * 0.64]
    ], 18, null, 28));
    const dipperBand = makeMesh('dipper_cup_band', dipperBandGeo, matBrass);
    dipperGroup.add(dipperBand);
    dipperBandGeo.dispose();

    dipperGroup.position.set(0.036 * L.S, cupY, -0.022 * L.S);
    dipperGroup.rotation.set(0.18, -0.58, -0.08);
    animGroup.add(dipperGroup);
  }

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.floorY + (L.bucketH - L.floorY) * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('handle_grip', handleOffset, [0, L.handleArchH, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bucketH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_farm_bucket',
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