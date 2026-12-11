// Asset: broken_chariot_wheel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized broken ancient chariot wheel with shattered felloe arc, radial spokes, bronze hub & debris

export const meta = {
  id: 'broken_chariot_wheel',
  name: 'Broken Chariot Wheel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_debris', 'environmental_cover', 'customizable_colorway'],
  sceneTags: ['debris', 'chariot', 'wheel', 'broken', 'battlefield', 'roman', 'ruins', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    hub_mount: 'Upper bronze hub finial center for mounting broken axle relics, spears, or status markers',
    top_stack: 'Upper intact felloe rim surface for resting small props, lanterns, or battlefield loot',
    debris_slot_1: 'Ground scatter slot beside the shattered rim gap for fallen helmets, shields, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'roman_bronze',
      options: ['roman_bronze', 'weathered_iron', 'gilded_imperial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    spokeCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasAxleAndSplinters: {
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
      label: 'Roman Bronze Wreck',
      values: { colorway: 'roman_bronze', accentColor: '', wheelDiameter: 1.12, spokeCount: 8, hasAxleAndSplinters: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Skirmish Wheel',
      values: { colorway: 'weathered_iron', accentColor: '', wheelDiameter: 0.85, spokeCount: 6, hasAxleAndSplinters: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Imperial War Chariot Wheel',
      values: { colorway: 'gilded_imperial', accentColor: '', wheelDiameter: 1.45, spokeCount: 10, hasAxleAndSplinters: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Smoldering Battlefield Wreck',
      values: { colorway: 'weathered_iron', accentColor: '#FF6A1A', wheelDiameter: 1.15, spokeCount: 8, hasAxleAndSplinters: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Ten-Spoke Rim',
      values: { colorway: 'gilded_imperial', accentColor: '#00E5FF', wheelDiameter: 1.25, spokeCount: 10, hasAxleAndSplinters: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'shattered_chariot_chassis',
    'broken_wooden_spear',
    'dented_bronze_shield',
    'battlefield_arrow_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['roman_bronze', 'weathered_iron', 'gilded_imperial'], 'roman_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelDiameter = clamp(options.wheelDiameter, 0.85, 1.45, 1.12);
  const spokeCount = clampInt(options.spokeCount, 6, 10, 8);
  const hasAxleAndSplinters = options.hasAxleAndSplinters !== undefined ? Boolean(options.hasAxleAndSplinters) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelDiameter, spokeCount, hasAxleAndSplinters, nightMode, scale: scaleVal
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
    roman_bronze:    { wood: '#8E5B34', splinter: '#C69362', metal: '#C89242', iron: '#3E454F', earth: '#7C6D5A', ember: '#FF8C2A' },
    weathered_iron:  { wood: '#694932', splinter: '#A47C57', metal: '#8A939E', iron: '#2F353D', earth: '#6A655D', ember: '#FF6A1A' },
    gilded_imperial: { wood: '#753F25', splinter: '#BA8552', metal: '#E0B24C', iron: '#453A32', earth: '#86745C', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.roman_bronze;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rOuter = wheelDiameter * 0.5 * S;
  const rimThick = 0.068 * S;
  const rimDepth = 0.088 * S;
  const rMid = rOuter - rimThick * 0.5;
  const rInner = rOuter - rimThick;
  const rTire = rOuter + 0.011 * S;
  const tireDepth = rimDepth - 0.014 * S;
  const rHub = Math.max(0.115 * S, rOuter * 0.22);
  const hubH = 0.22 * S;
  const rAxle = rHub * 0.48;
  const axleLen = 0.36 * S;
  const gapStart = -0.34;
  const gapEnd = 0.96;
  const arcStart = gapEnd;
  const arcEnd = gapStart + Math.PI * 2;
  const tiltX = 0.29;
  const tiltZ = -0.09;
  const yawY = 0.18;
  const rimDropY = rOuter * Math.hypot(Math.sin(tiltX), Math.sin(tiltZ)) + rimDepth * 0.5 * Math.cos(tiltX) * Math.cos(tiltZ);
  const wheelCenterY = rimDropY + 0.018 * S;

  const L = strictLayout({
    S, rOuter, rimThick, rimDepth, rMid, rInner, rTire, tireDepth,
    rHub, hubH, rAxle, axleLen, gapStart, gapEnd, arcStart, arcEnd,
    tiltX, tiltZ, yawY, wheelCenterY, spokeCount
  });

  const matWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matSplinter = makeMat('mat_wood_splinter', 'wood_natural', {
    color: pal.splinter, roughness: 0.84, metalness: 0.02,
    microKind: 'wood'
  });
  const matBronze = makeMat('mat_chariot_bronze', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matEarth = makeMat('mat_earth_rubble', 'stone_mineral', {
    color: pal.earth, roughness: 0.90, metalness: 0.02,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.15,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.roman_bronze;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_wood_splinter) matByName.mat_wood_splinter.color.set(p.splinter);
    if (matByName.mat_chariot_bronze) matByName.mat_chariot_bronze.color.set(p.metal);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_earth_rubble) matByName.mat_earth_rubble.color.set(p.earth);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.15);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.45);
    }
  });

  const moundGeo = makeSmoothBlob(L.rOuter * 0.72, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(8, 6), amp: 0.09, freq: 2.8,
    scaleX: 1.15, scaleY: 0.12, scaleZ: 1.05, seed: 19
  });
  const moundMesh = markNamedPart(makeMesh('ground_rubble_bed', moundGeo, matEarth));
  moundMesh.position.set(-0.04 * S, 0.048 * S, 0.10 * S);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  for (const [ci, cx, cz, cr, sy] of [
    [1, -L.rOuter * 0.42, L.rOuter * 0.62, 0.075 * S, 0.52],
    [2, L.rOuter * 0.24, L.rOuter * 0.68, 0.062 * S, 0.48]
  ]) {
    const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(cr, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 1.25, scaleY: sy, scaleZ: 1.0, seed: 30 + ci
    })));
    const cobble = makeMesh(`base_cobble_${ci}`, cobbleGeo, matEarth);
    cobble.position.set(cx, cr * sy * 0.78, cz);
    cobble.rotation.y = ci * 1.1;
    animGroup.add(cobble);
    cobbleGeo.dispose();
  }

  const wheelAssembly = markNamedPart(makeGroup('wheel_assembly'));
  animGroup.add(wheelAssembly);

  const rimPts = [];
  const tirePts = [];
  const arcSteps = lodSeg(24, 14);
  for (let i = 0; i <= arcSteps; i++) {
    const t = i / arcSteps;
    const ang = L.arcStart + (L.arcEnd - L.arcStart) * t;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    rimPts.push([ca * L.rMid, 0, sa * L.rMid]);
    tirePts.push([ca * L.rTire, 0, sa * L.rTire]);
  }

  const felloeGeo = makeTaperedTube(rimPts, L.rimThick * 0.52, {
    tubularSeg: arcSteps, radialSeg: 8, profile: 'rect',
    aspect: L.rimDepth / L.rimThick, squareness: 0.68,
    normalHint: [0, 1, 0], capEnds: true
  });
  const felloeMesh = markNamedPart(makeMesh('wheel_wooden_felloe', felloeGeo, matWood));
  wheelAssembly.add(felloeMesh);
  felloeGeo.dispose();

  const tireGeo = bakeConvexEdgeHighlight(makeTaperedTube(tirePts, 0.015 * S, {
    tubularSeg: arcSteps, radialSeg: 6, profile: 'rect',
    aspect: L.tireDepth / (0.030 * S), squareness: 0.75,
    normalHint: [0, 1, 0], capEnds: true
  }));
  const tireMesh = markNamedPart(makeMesh('wheel_bronze_tire', tireGeo, matBronze));
  wheelAssembly.add(tireMesh);
  tireGeo.dispose();

  const peelPts = [];
  for (let i = 0; i <= 5; i++) {
    const u = i / 5;
    const ang = L.arcStart - u * 0.24;
    const rCurl = L.rTire + u * u * 0.095 * S;
    const yLift = u * 0.042 * S;
    peelPts.push([Math.cos(ang) * rCurl, yLift, Math.sin(ang) * rCurl]);
  }
  const peelGeo = bakeConvexEdgeHighlight(makeTaperedTube(peelPts, [0.014 * S, 0.013 * S, 0.011 * S, 0.008 * S], {
    tubularSeg: 8, radialSeg: 6, profile: 'strap', aspect: 2.4, normalHint: [0, 1, 0], capEnds: true
  }));
  const peelMesh = markNamedPart(makeMesh('wheel_peeled_tire_strip', peelGeo, matIron));
  wheelAssembly.add(peelMesh);
  peelGeo.dispose();

  for (const [bi, bAng, dir] of [[1, L.arcStart, -1], [2, L.arcEnd, 1]]) {
    const tx = -Math.sin(bAng) * dir;
    const tz = Math.cos(bAng) * dir;
    const cx = Math.cos(bAng) * L.rMid;
    const cz = Math.sin(bAng) * L.rMid;
    const jagGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
      L.rimThick * 0.76, L.rimDepth * 0.78, 0.085 * S, 0.008 * S, 1, 2.2, 0.35
    )));
    const jag = makeMesh(`felloe_break_splinter_${bi}`, jagGeo, matSplinter);
    jag.position.set(cx + tx * 0.025 * S, (rand() - 0.5) * 0.012 * S, cz + tz * 0.025 * S);
    jag.rotation.set(0, Math.atan2(tx, tz), (bi === 1 ? 0.14 : -0.12));
    wheelAssembly.add(jag);
    jagGeo.dispose();
  }

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rimThick + 0.024 * S, L.rimDepth + 0.016 * S, 0.036 * S, 0.006 * S, 1, 2.8
  ));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const clampCount = 5;
  for (let i = 0; i < clampCount; i++) {
    const t = (i + 0.5) / clampCount;
    const ang = L.arcStart + (L.arcEnd - L.arcStart) * t;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const clampMesh = makeMesh(`felloe_clamp_${i + 1}`, clampGeo, matBronze);
    clampMesh.position.set(ca * (L.rMid + 0.004 * S), 0, sa * (L.rMid + 0.004 * S));
    clampMesh.rotation.y = -ang;
    wheelAssembly.add(clampMesh);

    for (const sy of [-1, 1]) {
      const riv = makeMesh(`felloe_rivet_${i + 1}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      riv.position.set(ca * (L.rMid + 0.004 * S), sy * (L.rimDepth * 0.5 + 0.010 * S), sa * (L.rMid + 0.004 * S));
      wheelAssembly.add(riv);
    }
  }
  clampGeo.dispose();

  const hubProfile = [
    [0, -L.hubH * 0.5],
    [L.rHub * 0.72, -L.hubH * 0.5],
    [L.rHub * 0.82, -L.hubH * 0.36],
    [L.rHub * 1.02, -L.hubH * 0.16],
    [L.rHub * 1.05, 0],
    [L.rHub * 1.02, L.hubH * 0.16],
    [L.rHub * 0.82, L.hubH * 0.36],
    [L.rHub * 0.74, L.hubH * 0.5],
    [0, L.hubH * 0.5]
  ];
  const hubGeo = makeLatheProfile(hubProfile, lodSeg(20, 12));
  const hubMesh = markNamedPart(makeMesh('wheel_wooden_hub', hubGeo, matWood));
  wheelAssembly.add(hubMesh);
  hubGeo.dispose();

  const collarProfile = [
    [0, -0.022 * S],
    [L.rHub * 0.92, -0.022 * S],
    [L.rHub * 0.96, 0],
    [L.rHub * 0.88, 0.022 * S],
    [0, 0.022 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, lodSeg(18, 12)));
  for (const [ci, cy] of [['top', L.hubH * 0.34], ['bot', -L.hubH * 0.34]]) {
    const collar = markNamedPart(makeMesh(`hub_bronze_collar_${ci}`, collarGeo, matBronze));
    collar.position.set(0, cy, 0);
    wheelAssembly.add(collar);
  }
  collarGeo.dispose();

  const capProfile = [
    [0, 0],
    [L.rHub * 0.78, 0],
    [L.rHub * 0.74, 0.028 * S],
    [L.rHub * 0.58, 0.046 * S],
    [0, 0.046 * S]
  ];
  const hubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, lodSeg(18, 12)));
  const hubCapMesh = markNamedPart(makeMesh('hub_bronze_cap', hubCapGeo, matBronze));
  hubCapMesh.position.set(0, L.hubH * 0.5 - 0.008 * S, 0);
  wheelAssembly.add(hubCapMesh);
  hubCapGeo.dispose();

  const emberRingGeo = new THREE.TorusGeometry(L.rHub * 0.86, 0.011 * S, 8, lodSeg(20, 12));
  emberRingGeo.rotateX(Math.PI / 2);
  const emberRing = markNamedPart(makeMesh('hub_ember_seam_ring', emberRingGeo, matEmber, false));
  emberRing.position.set(0, L.hubH * 0.24, 0);
  wheelAssembly.add(emberRing);
  emberRingGeo.dispose();

  for (let b = 0; b < 6; b++) {
    const ba = (b / 6) * Math.PI * 2;
    const bolt = makeMesh(`hub_cap_rivet_${b + 1}`, rivetGeo, matIron);
    bolt.position.set(Math.cos(ba) * L.rHub * 0.68, L.hubH * 0.5 + 0.018 * S, Math.sin(ba) * L.rHub * 0.68);
    wheelAssembly.add(bolt);
  }
  rivetGeo.dispose();

  const matHubDecal = makeCanvasDecal('mat_hub_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#3B2614';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E0B24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C14E';
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -r * 0.22);
      ctx2d.lineTo(r * 0.09, -r * 0.68);
      ctx2d.lineTo(-r * 0.09, -r * 0.68);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.fillStyle = '#E0B24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  const rCapFlat = L.rHub * 0.58;
  mountSurfaceDecal('hub_emblem_decal', hubCapMesh, matHubDecal, [rCapFlat * 1.72, rCapFlat * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: wheelAssembly
  });

  const spokeCollarGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.029 * S, 0.032 * S, 0.030 * S, 8));
  for (let i = 0; i < L.spokeCount; i++) {
    let ang = (i / L.spokeCount) * Math.PI * 2 + 0.14;
    const normAng = ((ang + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    const isBrokenSpoke = normAng >= L.gapStart - 0.04 && normAng <= L.gapEnd + 0.04;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rStart = L.rHub * 0.88;

    const sCollar = makeMesh(`spoke_hub_collar_${i + 1}`, spokeCollarGeo, matBronze);
    sCollar.position.set(ca * (L.rHub * 1.02), 0, sa * (L.rHub * 1.02));
    sCollar.rotation.set(0, -ang, Math.PI / 2);
    wheelAssembly.add(sCollar);

    if (!isBrokenSpoke) {
      const rEnd = L.rInner + 0.018 * S;
      const spoke = makeStrutBetween(
        `wheel_spoke_${i + 1}`,
        [ca * rStart, 0, sa * rStart],
        [ca * rEnd, (rand() - 0.5) * 0.006 * S, sa * rEnd],
        [0.022 * S, 0.017 * S],
        matWood,
        { embed: 0.016 * S, radialSeg: 8, parent: wheelAssembly }
      );
      if (i === 0) markNamedPart(spoke);
    } else {
      const stubLen = (L.rInner - rStart) * (0.36 + (i % 2) * 0.18);
      const rStubEnd = rStart + stubLen;
      const stub = makeStrutBetween(
        `broken_spoke_stub_${i + 1}`,
        [ca * rStart, 0, sa * rStart],
        [ca * rStubEnd, 0.010 * S, sa * rStubEnd],
        [0.022 * S, 0.018 * S],
        matWood,
        { embedA: 0.016 * S, embedB: 0.004 * S, radialSeg: 8, parent: wheelAssembly }
      );
      markNamedPart(stub);

      const tipGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.032 * S, 0.032 * S, 0.068 * S, 0.005 * S, 1, 2.0, 0.25)));
      const tip = makeMesh(`broken_spoke_splinter_${i + 1}`, tipGeo, matSplinter);
      tip.position.set(ca * (rStubEnd + 0.022 * S), 0.012 * S, sa * (rStubEnd + 0.022 * S));
      tip.rotation.set(0, Math.atan2(ca, sa), 0.25);
      wheelAssembly.add(tip);
      tipGeo.dispose();
    }
  }
  spokeCollarGeo.dispose();

  if (hasAxleAndSplinters) {
    const axleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rAxle * 1.9, L.axleLen, L.rAxle * 1.9, 0.014 * S, 1, 2.6, 0.92));
    const axleMesh = markNamedPart(makeMesh('broken_axle_stub', axleGeo, matWood));
    axleMesh.position.set(0, L.hubH * 0.48 + L.axleLen * 0.42, 0);
    wheelAssembly.add(axleMesh);
    axleGeo.dispose();

    const axleBreakGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.rAxle * 1.65, 0.095 * S, L.rAxle * 1.65, 0.010 * S, 1, 2.0, 0.32)));
    const axleBreak = makeMesh('axle_splinter_tip', axleBreakGeo, matSplinter);
    axleBreak.position.set(0.008 * S, L.hubH * 0.48 + L.axleLen * 0.88, -0.006 * S);
    axleBreak.rotation.set(0.14, 0.42, -0.18);
    wheelAssembly.add(axleBreak);
    axleBreakGeo.dispose();

    const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, L.rAxle * 3.1, 0.006 * S, 1, 2.8));
    const linchpin = markNamedPart(makeMesh('bronze_linchpin', pinGeo, matBronze));
    linchpin.position.set(0, L.hubH * 0.5 + 0.072 * S, 0);
    linchpin.rotation.y = 0.35;
    wheelAssembly.add(linchpin);
    pinGeo.dispose();

    const pinRing = makeMesh('linchpin_ring', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12), matIron);
    pinRing.position.set(Math.sin(0.35) * L.rAxle * 1.65, L.hubH * 0.5 + 0.072 * S, Math.cos(0.35) * L.rAxle * 1.65);
    pinRing.rotation.y = 0.35;
    wheelAssembly.add(pinRing);
  }

  addSocket('hub_mount', wheelAssembly, [0, L.hubH * 0.5 + (hasAxleAndSplinters ? L.axleLen * 0.92 : 0.048 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'weapon_melee', 'vfx_status']
  });
  addSocket('top_stack', wheelAssembly, [0, L.rimDepth * 0.5 + 0.008 * S, -L.rMid], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  wheelAssembly.position.set(-0.04 * S, L.wheelCenterY, -0.04 * S);
  wheelAssembly.rotation.set(L.tiltX, L.yawY, L.tiltZ);

  if (hasAxleAndSplinters) {
    const detachedGroup = markNamedPart(makeGroup('detached_rim_fragment'));
    animGroup.add(detachedGroup);

    const fragPts = [];
    const fragTirePts = [];
    const fragSteps = 8;
    const fStart = -0.52;
    const fEnd = 0.52;
    for (let i = 0; i <= fragSteps; i++) {
      const ang = fStart + (fEnd - fStart) * (i / fragSteps);
      fragPts.push([Math.cos(ang) * L.rMid, 0, Math.sin(ang) * L.rMid]);
      fragTirePts.push([Math.cos(ang) * L.rTire, 0, Math.sin(ang) * L.rTire]);
    }
    const fragWoodGeo = makeTaperedTube(fragPts, L.rimThick * 0.50, {
      tubularSeg: fragSteps, radialSeg: 8, profile: 'rect',
      aspect: L.rimDepth / L.rimThick, squareness: 0.68,
      normalHint: [0, 1, 0], capEnds: true
    });
    const fragWood = makeMesh('detached_felloe_wood', fragWoodGeo, matWood);
    detachedGroup.add(fragWood);
    fragWoodGeo.dispose();

    const fragTireGeo = bakeConvexEdgeHighlight(makeTaperedTube(fragTirePts, 0.014 * S, {
      tubularSeg: fragSteps, radialSeg: 6, profile: 'rect',
      aspect: L.tireDepth / (0.028 * S), squareness: 0.75,
      normalHint: [0, 1, 0], capEnds: true
    }));
    const fragTire = makeMesh('detached_felloe_tire', fragTireGeo, matBronze);
    detachedGroup.add(fragTire);
    fragTireGeo.dispose();

    const fragSpoke = makeStrutBetween(
      'detached_spoke_shard',
      [L.rInner + 0.015 * S, 0, 0],
      [L.rInner - 0.17 * S, 0.008 * S, 0.02 * S],
      [0.018 * S, 0.013 * S],
      matSplinter,
      { embedA: 0.015 * S, embedB: 0.004 * S, radialSeg: 8, parent: detachedGroup }
    );
    markNamedPart(fragSpoke);

    detachedGroup.position.set(L.rOuter * 0.34, L.rimDepth * 0.5 + 0.006 * S, L.rOuter * 0.24);
    detachedGroup.rotation.set(0, 0.26, 0);

    for (const [si, sx, sz, sLen, sYaw] of [
      [1, L.rOuter * 0.58, L.rOuter * 0.54, 0.22 * S, 0.65],
      [2, L.rOuter * 0.72, -L.rOuter * 0.14, 0.17 * S, -0.45],
      [3, -L.rOuter * 0.64, L.rOuter * 0.46, 0.19 * S, 1.15]
    ]) {
      const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.032 * S, 0.022 * S, sLen, 0.004 * S, 1, 2.0, 0.38)));
      const shard = makeMesh(`scattered_splinter_${si}`, shGeo, si % 2 === 1 ? matSplinter : matWood);
      shard.position.set(sx, 0.014 * S, sz);
      shard.rotation.set(0, sYaw, 0.06 * (si - 2));
      animGroup.add(shard);
      shGeo.dispose();
    }

    addAutoCollider(detachedGroup, {
      name: 'col_detached_rim',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('debris_slot_1', animGroup, [L.rOuter * 0.78, 0.02 * S, L.rOuter * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(wheelAssembly, {
    name: 'col_wheel_main',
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