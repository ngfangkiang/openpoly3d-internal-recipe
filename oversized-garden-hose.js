// Asset: oversized_garden_hose | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Oversized stylized coiled garden hose with articulated brass spray nozzle and optional cast-iron spigot post.
// Primary rig: hinge_mechanism (lever_pivot on nozzle trigger, optional valve_pivot on spigot handwheel).

export const meta = {
  id: 'oversized_garden_hose',
  name: 'Oversized Garden Hose',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'water_emitter', 'customizable_colorway'],
  sceneTags: ['garden', 'hose', 'backyard', 'outdoor', 'water', 'oversized', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of coiled hose bundle for stacking garden tools or small props',
    vfx_muzzle: 'Front tip of brass spray nozzle rosette for water jet or mist VFX',
    port_a: 'Rear water supply intake port at coupling or spigot connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_emerald',
      options: ['classic_emerald', 'sunburst_vinyl', 'industrial_cobalt']
    },
    coilDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 2.00,
      step: 0.05
    },
    coilLoops: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasSpigotPost: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerPull: {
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
      label: 'Classic Backyard Hose & Spigot',
      values: { colorway: 'classic_emerald', coilDiameter: 1.55, coilLoops: 4, hasSpigotPost: true, triggerPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sunburst Coil',
      values: { colorway: 'sunburst_vinyl', coilDiameter: 1.20, coilLoops: 2, hasSpigotPost: false, triggerPull: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Cobalt 5-Loop Rig',
      values: { colorway: 'industrial_cobalt', coilDiameter: 2.00, coilLoops: 5, hasSpigotPost: true, triggerPull: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Pressurized Spray',
      values: { colorway: 'classic_emerald', coilDiameter: 1.60, coilLoops: 4, hasSpigotPost: true, triggerPull: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Loose Sunburst 3-Loop Hose',
      values: { colorway: 'sunburst_vinyl', coilDiameter: 1.75, coilLoops: 3, hasSpigotPost: false, triggerPull: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_galvanized_watering_can',
    'chunky_garden_trowel_set',
    'backyard_wooden_planter_box',
    'stylized_lawn_sprinkler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, smooth01, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_emerald', 'sunburst_vinyl', 'industrial_cobalt'], 'classic_emerald');
  const coilDiameter = clamp(options.coilDiameter, 1.20, 2.00, 1.55);
  const coilLoops = clampInt(options.coilLoops, 2, 5, 4);
  const hasSpigotPost = options.hasSpigotPost !== undefined ? Boolean(options.hasSpigotPost) : true;
  const triggerPull = clamp(options.triggerPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, coilDiameter, coilLoops, hasSpigotPost, triggerPull, nightMode, scale: scaleVal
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
    classic_emerald:   { hose: '#2FA858', valve: '#C93B4B', brass: '#D4A24C', strap: '#7A502E', water: '#00E5FF' },
    sunburst_vinyl:    { hose: '#E5A324', valve: '#2E6F40', brass: '#D9A84E', strap: '#5A3A22', water: '#38E8FF' },
    industrial_cobalt: { hose: '#2F6FD6', valve: '#E05A2B', brass: '#C8A055', strap: '#4A3C31', water: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_emerald;

  const S = scaleVal;
  const rHose = 0.092 * S;
  const rCoilBase = coilDiameter * 0.5 * S;
  const loopRise = rHose * 1.84;
  const coilTaperTotal = Math.min(rCoilBase * 0.24, rHose * 0.34 * (coilLoops - 1));
  const rCoilTop = rCoilBase - coilTaperTotal;
  const coilTopCenterY = rHose + (coilLoops - 1) * loopRise;
  const coilTopY = coilTopCenterY + rHose;

  const nozzleY = 0.35 * S;
  const nozzleZ = rCoilBase + 0.36 * S;
  const nozzleBodyLen = 0.24 * S;
  const nozzleBodyH = 0.14 * S;
  const nozzleBodyW = 0.12 * S;
  const nozzleCouplingZ = nozzleZ - nozzleBodyLen * 0.5 - 0.065 * S;
  const nozzleTipZ = nozzleZ + nozzleBodyLen * 0.5 + 0.175 * S;
  const leverPivotY = nozzleY - nozzleBodyH * 0.44;
  const leverPivotZ = nozzleZ + 0.032 * S;

  const spigotZ = -rCoilBase - 0.44 * S;
  const spigotPipeH = 0.72 * S;
  const rPipe = 0.068 * S;
  const bibcockY = 0.55 * S;
  const bibcockOutZ = spigotZ + 0.19 * S;
  const valvePivotY = bibcockY + 0.105 * S;
  const valvePivotZ = spigotZ + 0.115 * S;
  const rearPortY = hasSpigotPost ? bibcockY - 0.055 * S : rHose;
  const rearPortZ = hasSpigotPost ? bibcockOutZ : -rCoilBase - 0.36 * S;

  const L = strictLayout({
    S, rHose, rCoilBase, loopRise, coilTaperTotal, rCoilTop, coilTopCenterY, coilTopY,
    nozzleY, nozzleZ, nozzleBodyLen, nozzleBodyH, nozzleBodyW, nozzleCouplingZ, nozzleTipZ,
    leverPivotY, leverPivotZ, spigotZ, spigotPipeH, rPipe, bibcockY, bibcockOutZ,
    valvePivotY, valvePivotZ, rearPortY, rearPortZ
  });

  const matHose = makeMat('mat_hose_primary', 'primary_surface', {
    color: pal.hose, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
    color: '#2D323A', roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.5
  });
  const matStrap = makeMat('mat_strap_leather', 'cloth_accent', {
    color: pal.strap, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'leather', normalScale: 0.45
  });
  const matIron = makeMat('mat_spigot_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_clamp', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matValve = makeMat('mat_valve_enamel', 'secondary_trim', {
    color: pal.valve, roughness: 0.32, metalness: 0.08
  });
  const matWaterCore = makeMat('mat_water_core', 'emissive_core', {
    color: pal.water, roughness: 0.10, metalness: 0.12,
    emissive: pal.water, emissiveIntensity: nightMode ? 1.35 : (0.16 + triggerPull * 0.35),
    dayEmissive: pal.water, dayEmissiveIntensity: 0.16 + triggerPull * 0.35,
    nightEmissive: pal.water, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_emerald;
    const pull = clamp(applied.triggerPull, 0, 1, 0);
    if (matByName.mat_hose_primary) matByName.mat_hose_primary.color.set(p.hose);
    if (matByName.mat_valve_enamel) matByName.mat_valve_enamel.color.set(p.valve);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.strap);
    if (matByName.mat_water_core) {
      matByName.mat_water_core.color.set(p.water);
      setDayEmissive(matByName.mat_water_core, p.water, 0.16 + pull * 0.35);
      setNightEmissive(matByName.mat_water_core, p.water, 1.35);
    }
  });

  // ---- 1. Continuous Oversized Coiled Garden Hose ----
  const hosePts = [];
  if (hasSpigotPost) {
    hosePts.push([0, L.bibcockY - 0.045 * S, L.bibcockOutZ - 0.015 * S]);
    hosePts.push([0, L.bibcockY - 0.16 * S, L.bibcockOutZ + 0.065 * S]);
    hosePts.push([0, L.rHose * 1.45, -L.rCoilBase - 0.14 * S]);
  } else {
    hosePts.push([0, L.rHose, L.rearPortZ + 0.015 * S]);
    hosePts.push([0, L.rHose, -L.rCoilBase - 0.18 * S]);
  }

  const totalTurns = coilLoops - 0.5;
  const coilSamples = coilLoops * 20;
  for (let i = 0; i <= coilSamples; i++) {
    const u = i / coilSamples;
    const turn = u * totalTurns;
    const theta = -Math.PI * 0.5 + turn * Math.PI * 2;
    const rCurr = L.rCoilBase - u * L.coilTaperTotal;
    let yCurr = L.rHose;
    if (turn > 0.72) {
      const climbTurns = turn - 0.72;
      const easeIn = smooth01(climbTurns / 0.28);
      yCurr = L.rHose + (climbTurns * L.loopRise) * (0.45 + 0.55 * easeIn);
    }
    const maxY = L.coilTopCenterY;
    yCurr = Math.min(yCurr, maxY);
    hosePts.push([Math.cos(theta) * rCurr, yCurr, Math.sin(theta) * rCurr]);
  }

  // Front lead-out arching smoothly from top-front coil into the brass nozzle coupling
  hosePts.push([0, Math.max(L.rHose * 1.6, L.coilTopCenterY * 0.78), L.rCoilBase + 0.08 * S]);
  hosePts.push([0, L.nozzleY - 0.028 * S, L.nozzleCouplingZ - 0.11 * S]);
  hosePts.push([0, L.nozzleY, L.nozzleCouplingZ + 0.025 * S]);

  const hoseGeo = makeTaperedTube(hosePts, L.rHose, {
    tubularSeg: lodSeg(coilLoops * 26 + 24, 36),
    radialSeg: lodSeg(12, 8),
    profile: 'round'
  });
  const hoseMesh = markNamedPart(makeMesh('hose_coil_body', hoseGeo, matHose));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // ---- 2. Left & Right Leather Cinch Straps + Brass Buckles ----
  const rInnerBand = L.rCoilTop - L.rHose - 0.010 * S;
  const rOuterBand = L.rCoilBase + L.rHose + 0.010 * S;
  const yBotBand = 0.012 * S;
  const yTopBand = L.coilTopY + 0.012 * S;
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.115 * S, 0.008 * S, 1, 2.5));

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const xIn = sgn * rInnerBand;
    const xOut = sgn * rOuterBand;
    const xMid = (xIn + xOut) * 0.5;
    const yMid = (yBotBand + yTopBand) * 0.5;
    const strapPts = [
      [xMid, yTopBand, 0],
      [xOut, yTopBand - 0.018 * S, 0],
      [xOut, yMid, 0],
      [xOut, yBotBand + 0.018 * S, 0],
      [xMid, yBotBand, 0],
      [xIn, yBotBand + 0.018 * S, 0],
      [xIn, yMid, 0],
      [xIn, yTopBand - 0.018 * S, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.026 * S, {
      tubularSeg: lodSeg(24, 14),
      radialSeg: 6,
      profile: 'strap',
      aspect: 0.42,
      closed: true,
      widthHint: [0, 0, 1]
    });
    const strapMesh = makeMesh(`hose_strap_${sideTag}`, strapGeo, matStrap);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckle = makeMesh(`hose_strap_buckle_${sideTag}`, buckleGeo, matBrass);
    buckle.position.set(xMid, yTopBand + 0.010 * S, 0);
    animGroup.add(buckle);
  }
  buckleGeo.dispose();

  // ---- 3. Front Brass Swivel Coupling & Stainless Hose Clamp ----
  const couplingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S], [L.rHose * 1.12, -0.055 * S], [L.rHose * 1.16, -0.042 * S],
    [L.rHose * 1.16, -0.015 * S], [L.rHose * 1.24, -0.010 * S], [L.rHose * 1.24, 0.024 * S],
    [L.rHose * 1.02, 0.028 * S], [L.rHose * 1.02, 0.058 * S], [0, 0.058 * S]
  ], lodSeg(14, 10)));
  const frontCoupling = markNamedPart(makeMesh('hose_front_coupling', couplingGeo, matBrass));
  frontCoupling.rotation.x = Math.PI * 0.5;
  frontCoupling.position.set(0, L.nozzleY, L.nozzleCouplingZ);
  animGroup.add(frontCoupling);

  const clampRingGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rHose * 1.09, -0.018 * S], [L.rHose * 1.09, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(14, 10));
  const frontClamp = makeMesh('hose_front_clamp', clampRingGeo, matSteel);
  frontClamp.rotation.x = Math.PI * 0.5;
  frontClamp.position.set(0, L.nozzleY - 0.004 * S, L.nozzleCouplingZ - 0.068 * S);
  animGroup.add(frontClamp);

  const screwHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.4));
  const frontClampScrew = makeMesh('hose_front_clamp_screw', screwHousingGeo, matSteel);
  frontClampScrew.position.set(L.rHose * 1.06, L.nozzleY + 0.022 * S, L.nozzleCouplingZ - 0.068 * S);
  animGroup.add(frontClampScrew);

  // ---- 4. Oversized Pistol-Grip Brass Spray Nozzle (Hero Foreground +Z) ----
  const nozzleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.nozzleBodyW, L.nozzleBodyH, L.nozzleBodyLen, 0.024 * S, 2, 2.4
  ));
  const nozzleBody = markNamedPart(makeMesh('nozzle_body', nozzleBodyGeo, matBrass));
  nozzleBody.position.set(0, L.nozzleY, L.nozzleZ);
  animGroup.add(nozzleBody);
  nozzleBodyGeo.dispose();

  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.054 * S, 0], [0.056 * S, 0.06 * S], [0.046 * S, 0.11 * S],
    [0.068 * S, 0.145 * S], [0.068 * S, 0.175 * S], [0, 0.175 * S]
  ], lodSeg(16, 10)));
  const nozzleBarrel = markNamedPart(makeMesh('nozzle_barrel', barrelGeo, matBrass));
  nozzleBarrel.rotation.x = Math.PI * 0.5;
  nozzleBarrel.position.set(0, L.nozzleY + 0.008 * S, L.nozzleZ + L.nozzleBodyLen * 0.5 - 0.015 * S);
  animGroup.add(nozzleBarrel);
  barrelGeo.dispose();

  const bumperGeo = new THREE.TorusGeometry(0.072 * S, 0.018 * S, 8, lodSeg(16, 10));
  const nozzleBumper = makeMesh('nozzle_bumper_ring', bumperGeo, matRubber);
  nozzleBumper.position.set(0, L.nozzleY + 0.008 * S, L.nozzleTipZ - 0.016 * S);
  animGroup.add(nozzleBumper);
  bumperGeo.dispose();

  const waterCoreGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
  const waterCore = markNamedPart(makeMesh('nozzle_water_core', waterCoreGeo, matWaterCore, false));
  waterCore.scale.set(1.0, 1.0, 0.55 + triggerPull * 0.65);
  waterCore.position.set(0, L.nozzleY + 0.008 * S, L.nozzleTipZ + 0.004 * S);
  animGroup.add(waterCore);
  waterCoreGeo.dispose();

  // Front circular rosette decal on nozzle tip
  const matRosetteDecal = makeCanvasDecal('mat_nozzle_rosette_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#B8893A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A2A14';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E242B';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * w * 0.26, cy + Math.sin(a) * h * 0.26, w * 0.055, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('nozzle_rosette_decal', nozzleBarrel, matRosetteDecal, [0.115 * S, 0.115 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side brand plaque decal on nozzle body
  const matNozzleBadge = makeCanvasDecal('mat_nozzle_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HYDRO-MAX', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('nozzle_brand_badge_l', nozzleBody, matNozzleBadge, [0.155 * S, 0.056 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Sculpted grounded pistol grip + rubber rest foot (zero floating!)
  const gripPts = [
    [0, L.nozzleY - 0.03 * S, L.nozzleZ - 0.038 * S],
    [0, L.nozzleY * 0.52, L.nozzleZ - 0.068 * S],
    [0, 0.022 * S, L.nozzleZ - 0.082 * S]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.050 * S, 0.046 * S, 0.056 * S], {
    tubularSeg: 10, radialSeg: 10, profile: 'round'
  });
  const pistolGrip = markNamedPart(makeMesh('nozzle_pistol_grip', gripGeo, matRubber));
  animGroup.add(pistolGrip);
  gripGeo.dispose();

  const gripFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.038 * S, 0.155 * S, 0.012 * S, 1, 2.4));
  const gripFoot = makeMesh('nozzle_grip_foot', gripFootGeo, matRubber);
  gripFoot.position.set(0, 0.019 * S, L.nozzleZ - 0.082 * S);
  animGroup.add(gripFoot);
  gripFootGeo.dispose();

  // Protective trigger guard bow
  const guardPts = [
    [0, L.nozzleY - 0.045 * S, L.nozzleZ + 0.095 * S],
    [0, L.nozzleY - 0.195 * S, L.nozzleZ + 0.092 * S],
    [0, L.nozzleY - 0.225 * S, L.nozzleZ + 0.010 * S],
    [0, L.nozzleY - 0.205 * S, L.nozzleZ - 0.068 * S]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.014 * S, { tubularSeg: 14, radialSeg: 8 });
  const triggerGuard = makeMesh('nozzle_trigger_guard', guardGeo, matBrass);
  animGroup.add(triggerGuard);
  guardGeo.dispose();

  // Top-rear thumb flow dial
  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.038 * S, 0.030 * S], [0.038 * S, 0.052 * S], [0, 0.052 * S]
  ], 12));
  const flowDial = makeMesh('nozzle_flow_dial', dialGeo, matValve);
  flowDial.position.set(0, L.nozzleY + L.nozzleBodyH * 0.5 - 0.012 * S, L.nozzleZ - 0.055 * S);
  animGroup.add(flowDial);
  dialGeo.dispose();

  // ---- 5. Articulated Trigger Lever (Mandatory hinge_mechanism lever_pivot) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverPivotY, L.leverPivotZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: triggerPull
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [triggerPull * 0.48, 0, 0] });

  const triggerPts2D = [
    [-0.018 * S, 0.015 * S],
    [0.024 * S, 0.015 * S],
    [0.034 * S, -0.055 * S],
    [0.026 * S, -0.145 * S],
    [0.002 * S, -0.155 * S],
    [-0.008 * S, -0.075 * S]
  ];
  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triggerPts2D, 0.036 * S, 0.007 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const triggerMesh = markNamedPart(makeMesh('nozzle_trigger_lever', triggerGeo, matValve));
  triggerMesh.position.set(0, 0, 0);
  leverOffset.add(triggerMesh);
  triggerGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  const triggerClip = makeMesh('nozzle_trigger_clip', clipGeo, matSteel);
  triggerClip.position.set(0, -0.115 * S, -0.016 * S);
  leverOffset.add(triggerClip);
  clipGeo.dispose();

  // ---- 6. Rear Supply Coupling OR Oversized Cast-Iron Spigot Post (-Z) ----
  let spigotPipeMesh = null;
  if (hasSpigotPost) {
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.165 * S, 0], [0.165 * S, 0.034 * S], [0.140 * S, 0.052 * S],
      [L.rPipe * 1.32, 0.056 * S], [L.rPipe * 1.15, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(16, 10)));
    const spigotFlange = markNamedPart(makeMesh('spigot_base_flange', flangeGeo, matIron));
    spigotFlange.position.set(0, 0, L.spigotZ);
    animGroup.add(spigotFlange);
    flangeGeo.dispose();

    const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 6));
    for (let b = 0; b < 4; b++) {
      const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
      const bolt = makeMesh(`spigot_base_bolt_${b + 1}`, boltGeo, matSteel);
      bolt.position.set(Math.cos(ang) * 0.125 * S, 0.042 * S, L.spigotZ + Math.sin(ang) * 0.125 * S);
      animGroup.add(bolt);
    }
    boltGeo.dispose();

    const pipeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.03 * S], [L.rPipe, 0.03 * S], [L.rPipe, L.spigotPipeH * 0.52],
      [L.rPipe * 1.18, L.spigotPipeH * 0.54], [L.rPipe * 1.18, L.spigotPipeH * 0.60],
      [L.rPipe, L.spigotPipeH * 0.62], [L.rPipe, L.spigotPipeH - 0.04 * S],
      [L.rPipe * 1.15, L.spigotPipeH - 0.02 * S], [L.rPipe * 0.72, L.spigotPipeH + 0.025 * S],
      [0, L.spigotPipeH + 0.035 * S]
    ], lodSeg(16, 10)));
    spigotPipeMesh = markNamedPart(makeMesh('spigot_standpipe', pipeGeo, matIron));
    spigotPipeMesh.position.set(0, 0, L.spigotZ);
    animGroup.add(spigotPipeMesh);
    pipeGeo.dispose();

    // Brass bibcock faucet body bridging standpipe to rear hose coupling
    const bibcockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.21 * S, 0.022 * S, 2, 2.4));
    const bibcockMesh = markNamedPart(makeMesh('spigot_bibcock_body', bibcockGeo, matBrass));
    bibcockMesh.position.set(0, L.bibcockY, L.spigotZ + 0.105 * S);
    animGroup.add(bibcockMesh);
    bibcockGeo.dispose();

    const rearCoupling = makeMesh('hose_rear_coupling', couplingGeo, matBrass);
    rearCoupling.rotation.x = Math.PI * 0.72;
    rearCoupling.position.set(0, L.bibcockY - 0.055 * S, L.bibcockOutZ);
    animGroup.add(rearCoupling);

    const rearClamp = makeMesh('hose_rear_clamp', clampRingGeo, matSteel);
    rearClamp.rotation.x = Math.PI * 0.72;
    rearClamp.position.set(0, L.bibcockY - 0.115 * S, L.bibcockOutZ + 0.042 * S);
    animGroup.add(rearClamp);

    // Side-mounted brass pressure gauge with circular PSI dial decal
    const rGauge = 0.062 * S;
    const gaugeX = L.rPipe + 0.055 * S;
    const gaugeY = L.bibcockY + 0.045 * S;
    makeStrutBetween('spigot_gauge_stem', [L.rPipe * 0.7, gaugeY, L.spigotZ], [gaugeX, gaugeY, L.spigotZ], 0.020 * S, matBrass, {
      embed: 0.015 * S, parent: animGroup
    });
    const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.030 * S], [rGauge, -0.030 * S], [rGauge * 1.06, -0.016 * S],
      [rGauge * 1.06, 0.022 * S], [rGauge, 0.030 * S], [0, 0.030 * S]
    ], lodSeg(16, 10)));
    const gaugeMesh = markNamedPart(makeMesh('spigot_pressure_gauge', gaugeGeo, matBrass));
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(gaugeX, gaugeY, L.spigotZ);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_spigot_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2E333B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let t = 0; t <= 8; t++) {
        const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
        ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2E333B';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * h * 0.28);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.37, cy + Math.sin(a) * h * 0.37);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.22, cy - h * 0.16);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2E333B';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PSI', cx, cy + h * 0.26, w * 0.4);
    }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.08 });
    mountSurfaceDecal('spigot_gauge_face', gaugeMesh, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Articulated red cast-iron handwheel valve (valve_pivot)
    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0, L.valvePivotY, L.valvePivotZ], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));
    const valveOffset = makeOffsetGroup(valvePivot, 'valve_turn_offset', { rot: [0, triggerPull * 1.45, 0] });

    const stemGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.095 * S, 10);
    const valveStem = makeMesh('valve_stem', stemGeo, matBrass);
    valveStem.position.set(0, -0.025 * S, 0);
    valveOffset.add(valveStem);
    stemGeo.dispose();

    const rWheel = 0.112 * S;
    const wheelRimGeo = new THREE.TorusGeometry(rWheel, 0.020 * S, 8, lodSeg(18, 12));
    const wheelRim = markNamedPart(makeMesh('valve_wheel_rim', wheelRimGeo, matValve));
    wheelRim.rotation.x = Math.PI * 0.5;
    wheelRim.position.set(0, 0.022 * S, 0);
    valveOffset.add(wheelRim);
    wheelRimGeo.dispose();

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(rWheel * 1.92, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.4));
    for (const [sIdx, sRot] of [[1, 0], [2, Math.PI * 0.5]]) {
      const spoke = makeMesh(`valve_wheel_spoke_${sIdx}`, spokeGeo, matValve);
      spoke.rotation.y = sRot;
      spoke.position.set(0, 0.022 * S, 0);
      valveOffset.add(spoke);
    }
    spokeGeo.dispose();

    const nutGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.022 * S, 6));
    const wheelNut = makeMesh('valve_wheel_nut', nutGeo, matBrass);
    wheelNut.position.set(0, 0.038 * S, 0);
    valveOffset.add(wheelNut);
    nutGeo.dispose();
  } else {
    // Ground-resting rear brass female coupling + internal dark rubber washer
    const rearCoupling = markNamedPart(makeMesh('hose_rear_coupling', couplingGeo, matBrass));
    rearCoupling.rotation.x = -Math.PI * 0.5;
    rearCoupling.position.set(0, L.rHose, L.rearPortZ);
    animGroup.add(rearCoupling);

    const washerGeo = new THREE.TorusGeometry(L.rHose * 0.68, 0.018 * S, 8, 14);
    const rearWasher = makeMesh('hose_rear_washer', washerGeo, matRubber);
    rearWasher.position.set(0, L.rHose, L.rearPortZ - 0.050 * S);
    animGroup.add(rearWasher);
    washerGeo.dispose();

    const rearClamp = makeMesh('hose_rear_clamp', clampRingGeo, matSteel);
    rearClamp.rotation.x = Math.PI * 0.5;
    rearClamp.position.set(0, L.rHose, L.rearPortZ + 0.068 * S);
    animGroup.add(rearClamp);

    const rearClampScrew = makeMesh('hose_rear_clamp_screw', screwHousingGeo, matSteel);
    rearClampScrew.position.set(-L.rHose * 1.06, L.rHose + 0.022 * S, L.rearPortZ + 0.068 * S);
    animGroup.add(rearClampScrew);
  }

  couplingGeo.dispose();
  clampRingGeo.dispose();
  screwHousingGeo.dispose();

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.coilTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_muzzle', animGroup, [0, L.nozzleY + 0.008 * S, L.nozzleTipZ + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('port_a', animGroup, [0, L.rearPortY, L.rearPortZ], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(hoseMesh, {
    name: 'col_hose_coil',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(nozzleBody, {
    name: 'col_spray_nozzle',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (spigotPipeMesh) {
    addAutoCollider(spigotPipeMesh, {
      name: 'col_spigot_post',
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