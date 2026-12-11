// Asset: wooden_bucket_yoke | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted shoulder carrying yoke with twin staved water buckets, iron hoops, rope slings & camp lantern.
// Zeroed bucket swing pivots, hollow lathe vessels, day/night decoupled lantern glow & 3 analytical colliders.

export const meta = {
  id: 'wooden_bucket_yoke',
  name: 'Wooden Bucket Yoke',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'resource_carrier', 'water_vessel', 'customizable_colorway'],
  sceneTags: ['wood', 'bucket', 'yoke', 'water', 'farm', 'village', 'crafting', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Center saddle crest of the wooden yoke for small props or draped cloth',
    slot_1: 'Interior cavity of the left wooden bucket for water, fish, or resource pickups',
    slot_2: 'Interior cavity of the right wooden bucket for water, produce, or resource pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'weathered_cedar', 'ironwood_dark']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    yokeSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.04,
      max: 1.62,
      step: 0.04
    },
    hasWaterAndAccessories: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swayAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Warm Oak Water Yoke',
      values: { colorway: 'warm_oak', accentColor: '', yokeSpan: 1.32, hasWaterAndAccessories: true, swayAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Yoke',
      values: { colorway: 'weathered_cedar', accentColor: '', yokeSpan: 1.04, hasWaterAndAccessories: false, swayAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Hauler Yoke',
      values: { colorway: 'warm_oak', accentColor: '', yokeSpan: 1.62, hasWaterAndAccessories: true, swayAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Yoke',
      values: { colorway: 'ironwood_dark', accentColor: '#FF9E2C', yokeSpan: 1.36, hasWaterAndAccessories: true, swayAmount: -0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Swaying Timber Yoke',
      values: { colorway: 'ironwood_dark', accentColor: '#00E5FF', yokeSpan: 1.48, hasWaterAndAccessories: false, swayAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stone_village_well',
    'wooden_water_trough',
    'oak_harvest_barrel',
    'wrought_iron_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'weathered_cedar', 'ironwood_dark'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const yokeSpan = clamp(options.yokeSpan, 1.04, 1.62, 1.32);
  const hasWaterAndAccessories = options.hasWaterAndAccessories !== undefined ? Boolean(options.hasWaterAndAccessories) : true;
  const swayAmount = clamp(options.swayAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, yokeSpan, hasWaterAndAccessories, swayAmount, nightMode, scale: scaleVal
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
    warm_oak:        { yoke: '#9C6B3F', bucket: '#875832', leather: '#5C3A22', rope: '#C8AE7D', iron: '#3A414A', brass: '#D4A24C', water: '#3E8EB8', glow: '#FF9E2C' },
    weathered_cedar: { yoke: '#8E694C', bucket: '#7B5940', leather: '#4F3828', rope: '#BFA988', iron: '#454D57', brass: '#C49A52', water: '#4A96B0', glow: '#FFB347' },
    ironwood_dark:   { yoke: '#5F412C', bucket: '#4F3624', leather: '#3B281B', rope: '#B49A70', iron: '#2E343D', brass: '#E0AE4E', water: '#2F789E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const span = yokeSpan * S;
  const halfSpan = span * 0.5;
  const hookX = halfSpan - 0.115 * S;
  const bucketH = 0.34 * S;
  const rBot = 0.132 * S;
  const rTop = 0.172 * S;
  const wallT = 0.018 * S;
  const ropeLen = 0.27 * S;
  const bailApexH = 0.165 * S;
  const swayRad = swayAmount * 0.22;
  const swayLift = rBot * Math.sin(Math.abs(swayRad));
  const hookY = ropeLen + bailApexH + bucketH + swayLift;
  const yokeEndY = hookY + 0.044 * S;
  const yokeCenterY = hookY + 0.112 * S;
  const centerZ = -0.024 * S;
  const yRimLocal = -ropeLen - bailApexH;
  const yBotLocal = yRimLocal - bucketH;

  const L = strictLayout({
    S, span, halfSpan, hookX, bucketH, rBot, rTop, wallT,
    ropeLen, bailApexH, swayRad, swayLift, hookY, yokeEndY, yokeCenterY,
    centerZ, yRimLocal, yBotLocal, hasWaterAndAccessories
  });

  const makeSuperEllipse = (rx, rz, segs = 12, p = 2.5) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      pts.push([
        Math.sign(ca) * Math.pow(Math.abs(ca), 2 / p) * rx,
        Math.sign(sa) * Math.pow(Math.abs(sa), 2 / p) * rz
      ]);
    }
    return pts;
  };

  const matYokeWood = makeMat('mat_yoke_wood', 'wood_natural', {
    color: pal.yoke,
    roughness: roleProfile.roughnessLadder ? clamp(roleProfile.roughnessLadder.fabricOrWood, 0.70, 0.78, 0.73) : 0.73,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matBucketWood = makeMat('mat_bucket_wood', 'wood_natural', {
    color: pal.bucket,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matLeather = makeMat('mat_leather_pad', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matRope = makeMat('mat_rope_hemp', 'secondary_trim', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_iron_hoop', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWater = makeMat('mat_water_fill', 'primary_surface', {
    color: pal.water,
    roughness: 0.12,
    metalness: 0.18
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_yoke_wood) matByName.mat_yoke_wood.color.set(p.yoke);
    if (matByName.mat_bucket_wood) matByName.mat_bucket_wood.color.set(p.bucket);
    if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_iron_hoop) matByName.mat_iron_hoop.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_water_fill) matByName.mat_water_fill.color.set(p.water);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // 1. Primary Carved Wooden Shoulder Yoke Beam
  const yokeGroup = markNamedPart(makeGroup('yoke_assembly'));
  animGroup.add(yokeGroup);

  const evalYokeCenterY = (x) => {
    const u = Math.min(1, Math.abs(x) / L.halfSpan);
    const arch = Math.cos(u * Math.PI * 0.5);
    return L.yokeEndY + (L.yokeCenterY - L.yokeEndY) * Math.pow(arch, 1.35);
  };
  const evalYokeCenterZ = (x) => {
    const u = Math.min(1, Math.abs(x) / (L.halfSpan * 0.42));
    if (u >= 1) return 0;
    return L.centerZ * Math.pow(Math.cos(u * Math.PI * 0.5), 1.6);
  };

  const yokePath = [];
  const yokeStations = [];
  const stationFracs = [0.0, 0.04, 0.085, 0.14, 0.26, 0.38, 0.50, 0.62, 0.74, 0.86, 0.915, 0.96, 1.0];
  for (const t of stationFracs) {
    const x = -L.halfSpan + t * L.span;
    const y = evalYokeCenterY(x);
    const z = evalYokeCenterZ(x);
    yokePath.push([x, y, z]);

    const distEdge = Math.min(t, 1 - t);
    let ry = 0.032 * S;
    let rz = 0.048 * S;
    if (distEdge <= 0.005) {
      ry = 0.016 * S;
      rz = 0.018 * S;
    } else if (distEdge <= 0.05) {
      ry = 0.036 * S;
      rz = 0.038 * S;
    } else if (distEdge <= 0.095) {
      ry = 0.025 * S;
      rz = 0.028 * S;
    } else if (distEdge <= 0.16) {
      ry = 0.031 * S;
      rz = 0.038 * S;
    } else {
      const midFactor = Math.sin(t * Math.PI);
      ry = (0.032 + 0.007 * midFactor) * S;
      rz = (0.040 + 0.028 * Math.pow(midFactor, 1.4)) * S;
    }
    yokeStations.push({ t, profile: makeSuperEllipse(ry, rz, 12, 2.6), scale: 1.0 });
  }

  const yokeBeamGeo = makeLoftSurface(yokePath, yokeStations, {
    tubularSeg: lodSeg(34, 18),
    radialSeg: 12,
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const yokeBeamMesh = markNamedPart(makeMesh('yoke_beam', yokeBeamGeo, matYokeWood));
  yokeGroup.add(yokeBeamMesh);
  yokeBeamGeo.dispose();

  // Padded leather shoulder cushion + twin straps + brass studs
  const padPath = [];
  const padStations = [];
  const padHalfW = 0.17 * S;
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    const x = -padHalfW + t * padHalfW * 2;
    padPath.push([x, evalYokeCenterY(x) - 0.006 * S, evalYokeCenterZ(x)]);
    const edgePinch = Math.sin(t * Math.PI);
    const ry = (0.038 + 0.008 * edgePinch) * S;
    const rz = (0.064 + 0.012 * edgePinch) * S;
    padStations.push({ t, profile: makeSuperEllipse(ry, rz, 12, 2.4), scale: 1.0 });
  }
  const padGeo = makeLoftSurface(padPath, padStations, {
    tubularSeg: lodSeg(14, 8),
    radialSeg: 12,
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const padMesh = markNamedPart(makeMesh('yoke_shoulder_pad', padGeo, matLeather));
  yokeGroup.add(padMesh);
  padGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const strapX = sx * 0.135 * S;
    const sy = evalYokeCenterY(strapX);
    const sz = evalYokeCenterZ(strapX);
    const strapLoop = [];
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      strapLoop.push([strapX, sy + Math.sin(a) * 0.046 * S, sz + Math.cos(a) * 0.074 * S]);
    }
    const strapGeo = makeTaperedTube(strapLoop, 0.011 * S, 16, 6, {
      closed: true,
      profile: 'strap',
      aspect: 0.42,
      normalHint: [1, 0, 0]
    });
    const strapMesh = makeMesh(`yoke_pad_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
    yokeGroup.add(strapMesh);
    strapGeo.dispose();

    for (const szSide of [-1, 1]) {
      const stud = makeMesh(`yoke_pad_stud_${sx > 0 ? 'l' : 'r'}_${szSide > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      stud.position.set(sx * 0.085 * S, sy + 0.008 * S, sz + szSide * 0.072 * S);
      yokeGroup.add(stud);
    }
  }

  // Carved wooden badge + branded village crest decal on front center of yoke
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.018 * S, 0.007 * S, 1, 2.8));
  const badgeMesh = markNamedPart(makeMesh('yoke_front_badge', badgeGeo, matYokeWood));
  badgeMesh.position.set(0, L.yokeCenterY - 0.004 * S, L.centerZ + 0.076 * S);
  yokeGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_yoke_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#52341C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C374';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPRING WELL', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.15 });
  mountSurfaceDecal('yoke_crest_decal', badgeMesh, matCrestDecal, [0.098 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: yokeGroup
  });

  // Yoke end iron ferrules, hemp rope collar lashings, and forged eyelets
  const ferruleGeo = makeLatheProfile([
    [0.027 * S, -0.022 * S],
    [0.036 * S, -0.018 * S],
    [0.038 * S, 0.0],
    [0.034 * S, 0.018 * S],
    [0.024 * S, 0.022 * S]
  ], lodSeg(14, 10));
  const eyeletGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 14);
  const ropeCollarGeo = new THREE.TorusGeometry(0.034 * S, 0.011 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const fx = sx * (L.halfSpan - 0.055 * S);
    const fy = evalYokeCenterY(fx);
    const ferrule = makeMesh(`yoke_ferrule_${side}`, ferruleGeo, matIron);
    ferrule.position.set(fx, fy, 0);
    ferrule.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    yokeGroup.add(ferrule);

    const hx = sx * L.hookX;
    const hy = evalYokeCenterY(hx);
    const ropeCollar = makeMesh(`yoke_rope_lashing_${side}`, ropeCollarGeo, matRope);
    ropeCollar.position.set(hx, hy, 0);
    ropeCollar.rotation.y = Math.PI * 0.5;
    yokeGroup.add(ropeCollar);

    const eyelet = makeMesh(`yoke_eyelet_${side}`, eyeletGeo, matIron);
    eyelet.position.set(hx, L.hookY + 0.008 * S, 0);
    yokeGroup.add(eyelet);
  }
  ferruleGeo.dispose();
  eyeletGeo.dispose();
  ropeCollarGeo.dispose();

  // 2. Twin Hollow Staved Wooden Buckets (Shared Geometries)
  const bucketProfile = [
    [0, 0.014 * S],
    [L.rBot - 0.012 * S, 0.014 * S],
    [L.rBot - 0.008 * S, 0.0],
    [L.rBot, 0.0],
    [L.rBot + (L.rTop - L.rBot) * 0.5, L.bucketH * 0.5],
    [L.rTop, L.bucketH - 0.008 * S],
    [L.rTop - 0.004 * S, L.bucketH],
    [L.rTop - L.wallT, L.bucketH],
    [L.rTop - L.wallT - 0.003 * S, L.bucketH - 0.010 * S],
    [L.rBot - L.wallT, 0.032 * S],
    [0, 0.032 * S]
  ];
  const bucketGeo = makeLatheProfile(bucketProfile, lodSeg(18, 12));

  const makeHoopGeo = (yFrac) => {
    const rAtY = L.rBot + (L.rTop - L.rBot) * yFrac;
    const hHalf = 0.017 * S;
    const thick = 0.009 * S;
    return makeLatheProfile([
      [rAtY - 0.002 * S, -hHalf],
      [rAtY + thick, -hHalf + 0.003 * S],
      [rAtY + thick, hHalf - 0.003 * S],
      [rAtY - 0.002 * S, hHalf]
    ], lodSeg(18, 12));
  };
  const hoopLowGeo = bakeConvexEdgeHighlight(makeHoopGeo(0.24));
  const hoopHighGeo = bakeConvexEdgeHighlight(makeHoopGeo(0.76));
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.082 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.040 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const bailGripGeo = makeLatheProfile([
    [0.012 * S, -0.044 * S],
    [0.019 * S, -0.032 * S],
    [0.022 * S, 0.0],
    [0.019 * S, 0.032 * S],
    [0.012 * S, 0.044 * S]
  ], lodSeg(12, 8));

  const bailPts = [];
  for (let i = 0; i <= 12; i++) {
    const a = -Math.PI * 0.5 + (i / 12) * Math.PI;
    bailPts.push([0, L.yRimLocal + 0.014 * S + Math.cos(a) * (L.bailApexH - 0.014 * S), Math.sin(a) * (L.rTop + 0.008 * S)]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, lodSeg(18, 12), 8);

  const sHookGeo = makeTaperedTube([
    [0, 0.008 * S, 0],
    [0.014 * S, -0.012 * S, 0],
    [0, -0.034 * S, 0],
    [-0.014 * S, -0.056 * S, 0],
    [0, -0.074 * S, 0]
  ], 0.0065 * S, 14, 7);

  const waterY = L.yBotLocal + L.bucketH * 0.78;
  const rWater = L.rBot + (L.rTop - L.rBot) * 0.78 - L.wallT + 0.004 * S;
  const waterGeo = makeLatheProfile([
    [0, -0.014 * S],
    [rWater, -0.014 * S],
    [rWater, 0.0],
    [rWater * 0.72, 0.003 * S],
    [rWater * 0.36, -0.001 * S],
    [0, 0.002 * S]
  ], lodSeg(16, 10));
  const rippleGeo = new THREE.TorusGeometry(rWater * 0.48, 0.0035 * S, 6, 16);

  const buildBucketAssembly = (side, sx) => {
    const pivotName = `bucket_${side}_pivot`;
    const bucketPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * L.hookX, L.hookY, 0], {
      role: 'bucket_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-14, 14] }
    }));
    const swingAngle = side === 'l' ? L.swayRad : -L.swayRad * 0.85;
    const bucketOffset = makeOffsetGroup(bucketPivot, `bucket_${side}_offset`, { rot: [swingAngle, 0, 0] });

    const sHook = makeMesh(`bucket_${side}_shook`, sHookGeo, matIron);
    bucketOffset.add(sHook);

    // Twin braided hemp rope strands bridging S-hook to bail handle apex
    for (const rzSign of [-1, 1]) {
      const ropePts = [
        [0, -0.062 * S, rzSign * 0.006 * S],
        [rzSign * 0.007 * S, -L.ropeLen * 0.52, rzSign * 0.011 * S],
        [0, -L.ropeLen - 0.010 * S, rzSign * 0.006 * S]
      ];
      const ropeGeo = makeTaperedTube(ropePts, 0.0085 * S, 10, 7);
      const ropeStrand = makeMesh(`bucket_${side}_rope_${rzSign > 0 ? 'f' : 'b'}`, ropeGeo, matRope);
      bucketOffset.add(ropeStrand);
      ropeGeo.dispose();
    }

    const bail = markNamedPart(makeMesh(`bucket_${side}_bail`, bailGeo, matIron));
    bucketOffset.add(bail);

    const bailGrip = makeMesh(`bucket_${side}_bail_grip`, bailGripGeo, matYokeWood);
    bailGrip.position.set(0, -L.ropeLen - 0.002 * S, 0);
    bailGrip.rotation.x = Math.PI * 0.5;
    bucketOffset.add(bailGrip);

    const body = markNamedPart(makeMesh(`bucket_${side}_body`, bucketGeo, matBucketWood));
    body.position.set(0, L.yBotLocal, 0);
    bucketOffset.add(body);

    const hoopLow = makeMesh(`bucket_${side}_hoop_low`, hoopLowGeo, matIron);
    hoopLow.position.set(0, L.yBotLocal + L.bucketH * 0.24, 0);
    bucketOffset.add(hoopLow);

    const hoopHigh = makeMesh(`bucket_${side}_hoop_high`, hoopHighGeo, matIron);
    hoopHigh.position.set(0, L.yBotLocal + L.bucketH * 0.76, 0);
    bucketOffset.add(hoopHigh);

    // Iron bail ears + hoop clasp plates & brass rivets (front & back)
    for (const sz of [-1, 1]) {
      const ear = makeMesh(`bucket_${side}_ear_${sz > 0 ? 'f' : 'b'}`, earGeo, matIron);
      ear.position.set(0, L.yRimLocal - 0.012 * S, sz * (L.rTop + 0.004 * S));
      bucketOffset.add(ear);

      const earRivet = makeMesh(`bucket_${side}_ear_rivet_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      earRivet.position.set(0, L.yRimLocal - 0.032 * S, sz * (L.rTop + 0.012 * S));
      bucketOffset.add(earRivet);

      const clasp = makeMesh(`bucket_${side}_hoop_clasp_${sz > 0 ? 'f' : 'b'}`, claspGeo, matIron);
      clasp.position.set(0, L.yBotLocal + L.bucketH * 0.76, sz * (L.rBot + (L.rTop - L.rBot) * 0.76 + 0.008 * S));
      bucketOffset.add(clasp);

      const claspRivet = makeMesh(`bucket_${side}_clasp_rivet_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      claspRivet.position.set(0, L.yBotLocal + L.bucketH * 0.76, sz * (L.rBot + (L.rTop - L.rBot) * 0.76 + 0.015 * S));
      bucketOffset.add(claspRivet);
    }

    if (L.hasWaterAndAccessories) {
      const waterMesh = markNamedPart(makeMesh(`bucket_${side}_water`, waterGeo, matWater, false));
      waterMesh.position.set(0, waterY, 0);
      bucketOffset.add(waterMesh);

      const ripple = makeMesh(`bucket_${side}_ripple`, rippleGeo, matGlass, false);
      ripple.position.set(0, waterY + 0.002 * S, 0);
      ripple.rotation.x = Math.PI * 0.5;
      bucketOffset.add(ripple);
    }

    return bucketOffset;
  };

  const bucketLOffset = buildBucketAssembly('l', 1);
  const bucketROffset = buildBucketAssembly('r', -1);

  bucketGeo.dispose();
  hoopLowGeo.dispose();
  hoopHighGeo.dispose();
  earGeo.dispose();
  claspGeo.dispose();
  bailGripGeo.dispose();
  bailGeo.dispose();
  sHookGeo.dispose();
  waterGeo.dispose();
  rippleGeo.dispose();

  // 3. Asymmetric Storytelling Accessories (Wooden Water Dipper + Hanging Brass Camp Lantern)
  if (L.hasWaterAndAccessories) {
    // Wooden dipper resting across the left bucket rim
    const dipperGroup = markNamedPart(makeGroup('wooden_dipper'));
    dipperGroup.position.set(0.02 * S, L.yRimLocal + 0.006 * S, 0.01 * S);
    dipperGroup.rotation.set(0.14, 0.42, -0.18);
    bucketLOffset.add(dipperGroup);

    const cupGeo = makeLatheProfile([
      [0, -0.044 * S],
      [0.036 * S, -0.044 * S],
      [0.046 * S, -0.010 * S],
      [0.048 * S, 0.0],
      [0.040 * S, 0.0],
      [0.030 * S, -0.036 * S],
      [0, -0.036 * S]
    ], lodSeg(12, 8));
    const cupMesh = makeMesh('dipper_cup', cupGeo, matYokeWood);
    dipperGroup.add(cupMesh);
    cupGeo.dispose();

    const handleGeo = makeTaperedTube([
      [0.036 * S, -0.008 * S, 0],
      [0.14 * S, 0.016 * S, 0],
      [0.24 * S, 0.036 * S, 0]
    ], [0.010 * S, 0.011 * S, 0.014 * S], 10, 7);
    const handleMesh = makeMesh('dipper_handle', handleGeo, matYokeWood);
    dipperGroup.add(handleMesh);
    handleGeo.dispose();

    // Hanging Brass Camp Lantern on right-front yoke shoulder (asymmetric focal accent + night glow)
    const lx = -0.235 * S;
    const ly = evalYokeCenterY(lx);
    const lz = evalYokeCenterZ(lx) + 0.042 * S;

    const lanternHookGeo = makeTaperedTube([
      [lx, ly, lz - 0.042 * S],
      [lx, ly - 0.010 * S, lz + 0.024 * S],
      [lx, ly - 0.044 * S, lz + 0.032 * S],
      [lx, ly - 0.056 * S, lz + 0.018 * S]
    ], 0.006 * S, 12, 6);
    const lanternHook = makeMesh('yoke_lantern_hook', lanternHookGeo, matIron);
    yokeGroup.add(lanternHook);
    lanternHookGeo.dispose();

    const lanternGroup = markNamedPart(makeGroup('hanging_camp_lantern'));
    lanternGroup.position.set(lx, ly - 0.056 * S, lz + 0.024 * S);
    yokeGroup.add(lanternGroup);

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.012 * S],
      [0.016 * S, 0.008 * S],
      [0.026 * S, -0.008 * S],
      [0.052 * S, -0.032 * S],
      [0.046 * S, -0.040 * S],
      [0, -0.040 * S]
    ], lodSeg(14, 10)));
    const lanternCap = makeMesh('lantern_cap', capGeo, matBrass);
    lanternGroup.add(lanternCap);
    capGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, -0.038 * S],
      [0.034 * S, -0.038 * S],
      [0.038 * S, -0.088 * S],
      [0.032 * S, -0.132 * S],
      [0, -0.132 * S]
    ], lodSeg(14, 10));
    const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
    const lanternCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matLanternCore, false));
    lanternCore.position.set(0, -0.088 * S, 0);
    lanternCore.scale.set(0.85, 1.35, 0.85);
    lanternGroup.add(lanternCore);
    coreGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.130 * S],
      [0.042 * S, -0.130 * S],
      [0.048 * S, -0.148 * S],
      [0.040 * S, -0.162 * S],
      [0, -0.162 * S]
    ], lodSeg(14, 10)));
    const lanternBase = makeMesh('lantern_base', baseGeo, matBrass);
    lanternGroup.add(lanternBase);
    baseGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ca = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = Math.cos(ca) * 0.040 * S;
      const gz = Math.sin(ca) * 0.040 * S;
      makeStrutBetween(`lantern_cage_bar_${ci + 1}`, [gx, -0.036 * S, gz], [gx, -0.136 * S, gz], 0.004 * S, matIron, {
        embed: 0.006 * S,
        radialSeg: 6,
        parent: lanternGroup
      });
    }
  }
  studGeo.dispose();

  // 4. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.yokeCenterY + 0.042 * S, L.centerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', bucketLOffset, [0, L.yBotLocal + L.bucketH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', bucketROffset, [0, L.yBotLocal + L.bucketH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(yokeGroup, {
    name: 'col_yoke_beam',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bucketLOffset, {
    name: 'col_bucket_l',
    type: 'capsule',
    parentNode: bucketLOffset,
    layer: 'prop'
  });
  addAutoCollider(bucketROffset, {
    name: 'col_bucket_r',
    type: 'capsule',
    parentNode: bucketROffset,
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