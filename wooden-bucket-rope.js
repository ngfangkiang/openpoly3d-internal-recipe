// Asset: wooden_bucket_rope | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Coopered wooden well bucket with forged iron hoops, articulated rope bail, and optional coiled hemp rope & water fill.
// Archetype: interactive_prop | Rig: hinge_mechanism (lever_pivot bail hinge) | Palette: cozy_artisan_wood

export const meta = {
  id: 'wooden_bucket_rope',
  name: 'Wooden Bucket & Rope',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_handle', 'liquid_container', 'customizable_colorway'],
  sceneTags: ['camp', 'well', 'bucket', 'rope', 'wood', 'water', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow bucket cavity for liquid VFX, fish, or small pickups',
    top_stack: 'Apex of the rope bail handle for hanging from a well hook or pulley'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'weathered_cedar', 'mossy_well']
    },
    bucketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasCoiledRope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaterFill: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Oak Well Bucket',
      values: { colorway: 'warm_oak', bucketHeight: 0.42, hasCoiledRope: true, hasWaterFill: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Cedar Pail',
      values: { colorway: 'weathered_cedar', bucketHeight: 0.34, hasCoiledRope: false, hasWaterFill: false, openAmount: 0.8, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Well Bucket & Coil',
      values: { colorway: 'warm_oak', bucketHeight: 0.54, hasCoiledRope: true, hasWaterFill: true, openAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Mossy Spring Bucket',
      values: { colorway: 'mossy_well', bucketHeight: 0.44, hasCoiledRope: true, hasWaterFill: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Cedar Water Pail',
      values: { colorway: 'weathered_cedar', bucketHeight: 0.48, hasCoiledRope: false, hasWaterFill: true, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stone_village_well',
    'wooden_water_dipper',
    'camp_iron_lantern',
    'coiled_hemp_rope_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'weathered_cedar', 'mossy_well'], 'warm_oak');
  const bucketHeight = clamp(options.bucketHeight, 0.34, 0.54, 0.42);
  const hasCoiledRope = options.hasCoiledRope !== undefined ? Boolean(options.hasCoiledRope) : true;
  const hasWaterFill = options.hasWaterFill !== undefined ? Boolean(options.hasWaterFill) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, bucketHeight, hasCoiledRope, hasWaterFill, openAmount, nightMode, scale: scaleVal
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
    warm_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#C9A875',
      leather: '#5A3A22',
      water: '#4FA8C8',
      glow: '#FF9E2C'
    },
    weathered_cedar: {
      wood: '#7E5A42',
      woodDark: '#523828',
      iron: '#454C56',
      brass: '#C49448',
      rope: '#B89B72',
      leather: '#4B3220',
      water: '#569DB8',
      glow: '#FF9E2C'
    },
    mossy_well: {
      wood: '#6B5C43',
      woodDark: '#474B34',
      iron: '#343C42',
      brass: '#B89A52',
      rope: '#A99C78',
      leather: '#463827',
      water: '#3EA89C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;

  const S = scaleVal;
  const bucketH = bucketHeight * S;
  const rBot = 0.142 * S;
  const rTop = 0.186 * S;
  const staveThick = 0.022 * S;
  const rInnerBot = rBot - staveThick * 0.72;
  const rInnerTop = rTop - staveThick * 0.72;
  const rCoreBot = rBot - staveThick * 0.18;
  const rCoreTop = rTop - staveThick * 0.18;
  const floorBotY = 0.022 * S;
  const floorTopY = 0.044 * S;
  const flareAng = Math.atan2(rTop - rBot, bucketH);
  const staveCount = 12;
  const lugOut = 0.022 * S;
  const lugX = rTop + staveThick * 0.5 + lugOut;
  const lugEyeY = bucketH + 0.026 * S;
  const rRope = 0.0145 * S;
  const bailArchH = rTop + 0.11 * S;
  const rRopeGrip = 0.024 * S;
  const waterY = floorTopY + (bucketH - floorTopY) * 0.74;
  const rCoilCenter = 0.072 * S;
  const coilOuterR = rCoilCenter + rRope * 3.1;
  const coilX = -(rTop + staveThick + coilOuterR + 0.026 * S);
  const coilZ = 0.038 * S;

  const L = strictLayout({
    S, bucketH, rBot, rTop, staveThick, rInnerBot, rInnerTop, rCoreBot, rCoreTop,
    floorBotY, floorTopY, flareAng, staveCount, lugOut, lugX, lugEyeY, rRope,
    bailArchH, rRopeGrip, waterY, rCoilCenter, coilOuterR, coilX, coilZ
  });

  const evalOuterR = (y) => L.rBot + (L.rTop - L.rBot) * (y / L.bucketH);

  const matWood = makeMat('mat_bucket_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.70, roleProfile.roughnessLadder.fabricOrWood || 0.74),
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_bucket_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.68,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_bucket_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_bucket_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_bucket_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.65
  });
  const matLeather = makeMat('mat_bucket_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.66,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.45
  });
  const matWater = makeMat('mat_bucket_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 0.22 : 0.0,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.0,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 0.22
  });
  const matCharmGlow = makeMat('mat_bucket_charm_glow', 'emissive_core', {
    color: pal.glow,
    roughness: 0.14,
    metalness: 0.15,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    if (matByName.mat_bucket_wood) matByName.mat_bucket_wood.color.set(p.wood);
    if (matByName.mat_bucket_wood_dark) matByName.mat_bucket_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bucket_iron) matByName.mat_bucket_iron.color.set(p.iron);
    if (matByName.mat_bucket_brass) matByName.mat_bucket_brass.color.set(p.brass);
    if (matByName.mat_bucket_rope) matByName.mat_bucket_rope.color.set(p.rope);
    if (matByName.mat_bucket_leather) matByName.mat_bucket_leather.color.set(p.leather);
    if (matByName.mat_bucket_water) {
      matByName.mat_bucket_water.color.set(p.water);
      setDayEmissive(matByName.mat_bucket_water, p.water, 0.0);
      setNightEmissive(matByName.mat_bucket_water, p.glow, 0.22);
    }
    if (matByName.mat_bucket_charm_glow) {
      matByName.mat_bucket_charm_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_bucket_charm_glow, p.glow, 0.16);
      setNightEmissive(matByName.mat_bucket_charm_glow, p.glow, 1.45);
    }
  });

  // 1. Hollow Watertight Coopered Inner Core & Floor
  const coreGeo = makeLatheProfile([
    [0, L.floorBotY],
    [L.rCoreBot, L.floorBotY],
    [L.rCoreTop, L.bucketH - 0.008 * S],
    [L.rInnerTop, L.bucketH - 0.006 * S],
    [L.rInnerTop - 0.004 * S, L.bucketH - 0.012 * S],
    [L.rInnerBot, L.floorTopY],
    [0, L.floorTopY]
  ], lodSeg(24, 14), null, 38);
  const coreMesh = markNamedPart(makeMesh('bucket_inner_shell', coreGeo, matWoodDark));
  coreMesh.userData.aoOccluder = false;
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. 12 Individual Sculpted Wooden Staves
  const staveSlantH = Math.hypot(L.bucketH, L.rTop - L.rBot);
  const staveBotW = (2 * Math.PI * L.rBot) / L.staveCount * 0.94;
  const staveTaper = L.rTop / L.rBot;
  const staveGeo = makeRoundedBox(
    staveBotW, staveSlantH, L.staveThick,
    0.005 * S,
    { segments: 2, smoothness: roleProfile.smoothness || 2.35, taper: staveTaper, taperAnchor: 'bottom' }
  );
  const staveGroup = makeGroup('bucket_staves_group');
  animGroup.add(staveGroup);

  for (let i = 0; i < L.staveCount; i++) {
    const theta = (i / L.staveCount) * Math.PI * 2;
    const midR = (L.rBot + L.rTop) * 0.5;
    const hJitter = (rand() - 0.5) * 0.006 * S;
    const tiltJitter = (rand() - 0.5) * 0.022;
    const staveMat = i % 3 === 0 ? matWoodDark : matWood;
    const stave = makeMesh(`bucket_stave_${i + 1}`, staveGeo, staveMat);
    const holder = makeGroup(`stave_holder_${i + 1}`);
    holder.rotation.y = theta;
    stave.position.set(0, L.bucketH * 0.5 + hJitter, midR);
    stave.rotation.set(-L.flareAng + tiltJitter, 0, (rand() - 0.5) * 0.015);
    holder.add(stave);
    staveGroup.add(holder);
  }
  staveGeo.dispose();

  // 3. Twin Forged Iron Hoops with Overlap Seam Plates & Oversized Rivets
  const hoopSpecs = [
    { name: 'lower', yFrac: 0.24, bandH: 0.038 * S },
    { name: 'upper', yFrac: 0.78, bandH: 0.042 * S }
  ];
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const lapPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.6));

  for (const hSpec of hoopSpecs) {
    const yMid = L.bucketH * hSpec.yFrac;
    const y0 = yMid - hSpec.bandH * 0.5;
    const y1 = yMid + hSpec.bandH * 0.5;
    const rIn0 = evalOuterR(y0) + L.staveThick * 0.28;
    const rOut0 = evalOuterR(y0) + L.staveThick * 0.5 + 0.009 * S;
    const rIn1 = evalOuterR(y1) + L.staveThick * 0.28;
    const rOut1 = evalOuterR(y1) + L.staveThick * 0.5 + 0.009 * S;

    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rIn0, y0],
      [rOut0 - 0.002 * S, y0],
      [rOut0, y0 + 0.004 * S],
      [rOut1, y1 - 0.004 * S],
      [rOut1 - 0.002 * S, y1],
      [rIn1, y1],
      [rIn0, y0]
    ], lodSeg(28, 16), null, 35));
    const hoop = markNamedPart(makeMesh(`bucket_hoop_${hSpec.name}`, hoopGeo, matIron));
    animGroup.add(hoop);
    hoopGeo.dispose();

    const rMidOut = (rOut0 + rOut1) * 0.5;
    for (let ri = 0; ri < 6; ri++) {
      const rAng = (ri / 6) * Math.PI * 2 + Math.PI / 6;
      const rv = makeMesh(`hoop_${hSpec.name}_rivet_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(rAng) * (rMidOut + 0.002 * S), yMid, Math.cos(rAng) * (rMidOut + 0.002 * S));
      animGroup.add(rv);
    }

    const lapPlate = makeMesh(`hoop_${hSpec.name}_seam_plate`, lapPlateGeo, matIron);
    lapPlate.position.set(0, yMid, -(rMidOut + 0.002 * S));
    lapPlate.rotation.x = L.flareAng;
    animGroup.add(lapPlate);
  }
  lapPlateGeo.dispose();

  // 4. Front Cooper's Brand Plaque + Surface Decal
  const plaqueY = L.bucketH * 0.52;
  const plaqueZ = evalOuterR(plaqueY) + L.staveThick * 0.5 + 0.006 * S;
  const plaqueGroup = makeGroup('bucket_plaque_group');
  plaqueGroup.position.set(0, plaqueY, plaqueZ);
  plaqueGroup.rotation.x = -L.flareAng;
  animGroup.add(plaqueGroup);

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('bucket_brand_plaque', plaqueGeo, matBrass));
  plaqueGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_bucket_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2616';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E0B45A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.20, h * 0.30);
    ctx2d.quadraticCurveTo(w * 0.27, h * 0.52, w * 0.20, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.13, h * 0.52, w * 0.20, h * 0.30);
    ctx2d.fill();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WELL 04', w * 0.32, h * 0.52, w * 0.58);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.20 });
  mountSurfaceDecal('bucket_brand_decal', plaqueMesh, matBrandDecal, [0.104 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plaqueGroup
  });

  // 5. Twin Forged Iron Ear Lugs (±X) + Eyelets
  const lugPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.024 * S, -0.058 * S],
      [0.024 * S, -0.058 * S],
      [0.020 * S, 0.018 * S],
      [0.014 * S, 0.036 * S],
      [-0.014 * S, 0.036 * S],
      [-0.020 * S, 0.018 * S]
    ],
    0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const lugEyeGeo = new THREE.TorusGeometry(0.019 * S, 0.0065 * S, 8, 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lugXBase = sx * (L.rTop + L.staveThick * 0.48);
    const lug = markNamedPart(makeMesh(`bucket_ear_lug_${tag}`, lugPlateGeo, matIron));
    lug.position.set(lugXBase, L.bucketH - 0.008 * S, 0);
    lug.rotation.z = -sx * L.flareAng;
    animGroup.add(lug);

    const eye = makeMesh(`bucket_lug_eye_${tag}`, lugEyeGeo, matIron);
    eye.rotation.y = Math.PI * 0.5;
    eye.position.set(sx * L.lugX, L.lugEyeY, 0);
    animGroup.add(eye);

    for (const [ri, ryOff] of [[1, -0.022 * S], [2, -0.044 * S]]) {
      const rv = makeMesh(`lug_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(sx * (evalOuterR(L.bucketH + ryOff) + L.staveThick * 0.5 + 0.012 * S), L.bucketH + ryOff, 0);
      animGroup.add(rv);
    }
  }
  lugPlateGeo.dispose();
  lugEyeGeo.dispose();
  rivetGeo.dispose();

  // 6. Articulated Swinging Rope Bail & Wooden Handgrip (lever_pivot -> lever_open_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.lugEyeY, 0], {
    role: 'bail_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 1.48, 0, 0] });

  const bailPts = [];
  const bailSegs = 18;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const ang = Math.PI * (1 - t);
    const bx = Math.cos(ang) * L.lugX;
    const by = Math.sin(ang) * L.bailArchH;
    bailPts.push([bx, by, 0]);
  }
  const bailRopeGeo = makeTaperedTube(bailPts, L.rRope, lodSeg(26, 16), lodSeg(10, 7), {
    profile: 'round',
    capEnds: true
  });
  const bailRopeMesh = markNamedPart(makeMesh('bucket_rope_bail', bailRopeGeo, matRope));
  leverOffset.add(bailRopeMesh);
  bailRopeGeo.dispose();

  // Sculpted wooden handle grip sleeve + brass ferrules at bail apex
  const gripLen = 0.11 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [L.rRope * 1.15, -gripLen * 0.5],
    [L.rRopeGrip * 0.88, -gripLen * 0.36],
    [L.rRopeGrip, 0],
    [L.rRopeGrip * 0.88, gripLen * 0.36],
    [L.rRope * 1.15, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], lodSeg(16, 10));
  const gripMesh = markNamedPart(makeMesh('bucket_bail_grip', gripGeo, matWoodDark));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, L.bailArchH, 0);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = new THREE.TorusGeometry(L.rRope * 1.24, 0.0055 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const ferrule = makeMesh(`bail_grip_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    ferrule.rotation.y = Math.PI * 0.5;
    ferrule.position.set(sx * (gripLen * 0.48), L.bailArchH, 0);
    leverOffset.add(ferrule);
  }
  ferruleGeo.dispose();

  // Whipped rope anchor knots & forged shackle collars at both lugs
  const knotGeo = new THREE.TorusGeometry(L.rRope * 1.28, L.rRope * 0.46, 8, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knot = makeMesh(`bail_anchor_knot_${tag}`, knotGeo, matRope);
    knot.position.set(sx * L.lugX, 0.022 * S, 0);
    knot.rotation.x = Math.PI * 0.5;
    leverOffset.add(knot);

    const wrap = makeMesh(`bail_leather_whip_${tag}`, knotGeo, matLeather);
    wrap.scale.set(0.92, 0.92, 0.92);
    wrap.position.set(sx * L.lugX, 0.036 * S, 0);
    wrap.rotation.x = Math.PI * 0.5;
    leverOffset.add(wrap);
  }
  knotGeo.dispose();

  // Asymmetric hanging rune/well charm on +X bail shoulder (night focal affordance)
  const charmCordGeo = makeTaperedTube([
    [L.lugX * 0.92, 0.055 * S, 0.004 * S],
    [L.lugX * 0.96, 0.022 * S, 0.014 * S],
    [L.lugX * 0.98, -0.008 * S, 0.018 * S]
  ], 0.0038 * S, 6, 6);
  const charmCord = makeMesh('bail_charm_cord', charmCordGeo, matLeather);
  leverOffset.add(charmCord);
  charmCordGeo.dispose();

  const charmBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, 0.010 * S, 0.004 * S, 1, 2.4));
  const charmBezel = makeMesh('bail_charm_bezel', charmBezelGeo, matBrass);
  charmBezel.position.set(L.lugX * 0.98, -0.022 * S, 0.018 * S);
  charmBezel.rotation.y = 0.25;
  leverOffset.add(charmBezel);
  charmBezelGeo.dispose();

  const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const charmGem = markNamedPart(makeMesh('bail_charm_gem', charmGemGeo, matCharmGlow, false));
  charmGem.position.set(L.lugX * 0.98, -0.022 * S, 0.024 * S);
  leverOffset.add(charmGem);
  charmGemGeo.dispose();

  // 7. Optional Water Fill & Resting Wooden Dipper
  if (hasWaterFill) {
    const rWater = L.rInnerBot + (L.rInnerTop - L.rInnerBot) * ((L.waterY - L.floorTopY) / (L.bucketH - L.floorTopY)) + 0.004 * S;
    const waterGeo = makeLatheProfile([
      [0, L.waterY - 0.012 * S],
      [rWater, L.waterY - 0.012 * S],
      [rWater, L.waterY],
      [rWater * 0.72, L.waterY + 0.003 * S],
      [rWater * 0.44, L.waterY - 0.001 * S],
      [rWater * 0.22, L.waterY + 0.004 * S],
      [0, L.waterY + 0.001 * S]
    ], lodSeg(24, 14));
    const waterMesh = markNamedPart(makeMesh('bucket_water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);
    waterGeo.dispose();

    // Carved wooden dipper resting inside the water & leaning on the rear-right rim
    const dipperGroup = makeGroup('bucket_wooden_dipper');
    dipperGroup.position.set(-0.025 * S, L.waterY + 0.004 * S, -0.02 * S);
    dipperGroup.rotation.set(-0.42, 0.55, 0.22);
    animGroup.add(dipperGroup);

    const bowlGeo = makeLatheProfile([
      [0, -0.028 * S],
      [0.036 * S, -0.024 * S],
      [0.048 * S, 0.016 * S],
      [0.041 * S, 0.018 * S],
      [0.031 * S, -0.016 * S],
      [0, -0.019 * S]
    ], lodSeg(14, 10));
    const bowlMesh = markNamedPart(makeMesh('dipper_bowl', bowlGeo, matWood));
    dipperGroup.add(bowlMesh);
    bowlGeo.dispose();

    const handleGeo = makeTaperedTube([
      [0, 0.008 * S, -0.040 * S],
      [0, 0.024 * S, -0.115 * S],
      [0, 0.052 * S, -0.195 * S]
    ], [0.009 * S, 0.008 * S, 0.011 * S], 10, 8, { profile: 'strap', aspect: 0.65 });
    const handleMesh = makeMesh('dipper_handle', handleGeo, matWoodDark);
    dipperGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // 8. Optional Coiled Hemp Well Rope & Lead Tether (Sum-of-Radii Spaced on -X)
  let coilGroup = null;
  if (hasCoiledRope) {
    coilGroup = makeGroup('bucket_rope_coil_group');
    coilGroup.position.set(L.coilX, 0, L.coilZ);
    animGroup.add(coilGroup);

    const coilPts = [];
    const totalTurns = 3.25;
    const coilSamples = 48;
    for (let i = 0; i <= coilSamples; i++) {
      const t = i / coilSamples;
      const ang = t * Math.PI * 2 * totalTurns;
      const layer = Math.floor(t * 3.0);
      const rLayer = L.rCoilCenter + (layer === 1 ? L.rRope * 1.15 : layer === 2 ? -L.rRope * 0.45 : 0);
      const yVal = L.rRope + t * L.rRope * 4.4;
      coilPts.push([
        Math.cos(ang) * rLayer,
        yVal,
        Math.sin(ang) * rLayer
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rRope * 0.96, lodSeg(48, 28), lodSeg(9, 6), {
      profile: 'round',
      capEnds: true
    });
    const coilMesh = markNamedPart(makeMesh('coiled_well_rope', coilGeo, matRope));
    coilGroup.add(coilMesh);
    coilGeo.dispose();

    // Leather cinch band keeping the spare coil tidy
    const cinchGeo = new THREE.TorusGeometry(L.rRope * 2.55, 0.006 * S, 8, 14);
    const cinch = makeMesh('rope_coil_cinch', cinchGeo, matLeather);
    cinch.position.set(L.rCoilCenter * 0.95, L.rRope * 3.1, 0);
    cinch.rotation.y = Math.PI * 0.5;
    coilGroup.add(cinch);
    cinchGeo.dispose();

    // Lead rope sweeping cleanly from coil top to the static -X ear lug eyelet
    const topCoilPt = coilPts[coilPts.length - 1];
    const leadStart = [L.coilX + topCoilPt[0], topCoilPt[1], L.coilZ + topCoilPt[2]];
    const leadMid1 = [L.coilX + L.coilOuterR * 0.55, L.bucketH * 0.36, L.coilZ * 0.65];
    const leadMid2 = [-(L.lugX + 0.045 * S), L.bucketH * 0.78, L.coilZ * 0.25];
    const leadEnd = [-L.lugX, L.lugEyeY - 0.006 * S, 0];
    const leadGeo = makeTaperedTube([leadStart, leadMid1, leadMid2, leadEnd], L.rRope * 0.92, lodSeg(18, 12), lodSeg(8, 6), {
      profile: 'round',
      capEnds: true
    });
    const leadMesh = markNamedPart(makeMesh('bucket_tether_rope', leadGeo, matRope));
    animGroup.add(leadMesh);
    leadGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, hasWaterFill ? L.waterY + 0.01 * S : L.floorTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, L.bailArchH + L.rRopeGrip, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([coreMesh, staveGroup], {
    name: 'col_bucket_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (coilGroup) {
    addAutoCollider(coilGroup, {
      name: 'col_rope_coil',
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