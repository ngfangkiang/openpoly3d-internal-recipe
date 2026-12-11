// Asset: post_apocalyptic_barrel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'post_apocalyptic_barrel',
  name: 'Post-Apocalyptic Hazard Barrel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_prop', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['post_apocalyptic', 'barrel', 'drum', 'hazard', 'wasteland', 'industrial', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow barrel cavity for glowing waste, scrap loot, or status VFX',
    top_stack: 'Top center of the hinged steel lid for stacking lanterns, tools, or small crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_hazard',
      options: ['rusted_hazard', 'toxic_sludge', 'oil_wasteland']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.74,
      max: 1.14,
      step: 0.04
    },
    hasScrapCage: {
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
      label: 'Rusted Hazard Drum',
      values: { colorway: 'rusted_hazard', accentColor: '', barrelHeight: 0.92, hasScrapCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Oil Drum',
      values: { colorway: 'oil_wasteland', accentColor: '', barrelHeight: 0.74, hasScrapCage: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Bio-Containment Drum',
      values: { colorway: 'toxic_sludge', accentColor: '', barrelHeight: 1.14, hasScrapCage: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Radioactive Night Drum',
      values: { colorway: 'toxic_sludge', accentColor: '#76FF03', barrelHeight: 0.96, hasScrapCage: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Salvage Fuel Drum',
      values: { colorway: 'oil_wasteland', accentColor: '#FF9E2C', barrelHeight: 1.06, hasScrapCage: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scrap_metal_barricade',
    'wasteland_supply_crate',
    'rusted_jerrycan_pickup',
    'makeshift_burn_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
    makeCurvedPatch, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_hazard', 'toxic_sludge', 'oil_wasteland'], 'rusted_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.74, 1.14, 0.92);
  const hasScrapCage = options.hasScrapCage !== undefined ? Boolean(options.hasScrapCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hasScrapCage, openAmount, nightMode, scale: scaleVal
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
    rusted_hazard: {
      body: '#C85328',
      rust: '#7A3B24',
      iron: '#3A414A',
      brass: '#D4A24C',
      rubber: '#2B2F36',
      glow: '#FF9E2C',
      stripe: '#F2B83B'
    },
    toxic_sludge: {
      body: '#4B6342',
      rust: '#5C4432',
      iron: '#323A42',
      brass: '#C49A48',
      rubber: '#262B30',
      glow: '#76FF03',
      stripe: '#D4E157'
    },
    oil_wasteland: {
      body: '#3D4856',
      rust: '#6E4228',
      iron: '#2E333B',
      brass: '#B88940',
      rubber: '#24272C',
      glow: '#FF5722',
      stripe: '#E09F3E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyH = barrelHeight * S;
  const rBody = 0.285 * S;
  const rRim = 0.302 * S;
  const rHoop = 0.310 * S;
  const rInner = 0.252 * S;
  const rCage = rRim + 0.030 * S;
  const innerFloorY = bodyH * 0.62;
  const lidThick = 0.028 * S;
  const lidHingeY = bodyH;
  const lidHingeZ = -rRim;
  const rLid = rRim + 0.008 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.7, 2.5);
  const weatheringPreset = roleProfile.weatheringPreset === 'none' ? 'subtle' : 'subtle';

  const L = strictLayout({
    S, bodyH, rBody, rRim, rHoop, rInner, rCage,
    innerFloorY, lidThick, lidHingeY, lidHingeZ, rLid,
    smoothness, hasScrapCage
  });

  const matBody = makeMat('mat_barrel_body', 'primary_surface', {
    color: pal.body, roughness: 0.64, metalness: 0.28, hdrMetalness: 0.52,
    microTexture: true, microKind: 'metal', weathering: weatheringPreset
  });
  const matRust = makeMat('mat_barrel_rust', 'secondary_trim', {
    color: pal.rust, roughness: 0.86, metalness: 0.14, hdrMetalness: 0.28,
    microTexture: true, microKind: 'stone', weathering: weatheringPreset
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: weatheringPreset
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_barrel_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSludge = makeMat('mat_barrel_sludge', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_barrel_glass', 'glass_clear', {
    color: '#A8D8EA', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.38, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_body) matByName.mat_barrel_body.color.set(p.body);
    if (matByName.mat_barrel_rust) matByName.mat_barrel_rust.color.set(p.rust);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_rubber) matByName.mat_barrel_rubber.color.set(p.rubber);
    if (matByName.mat_barrel_sludge) {
      matByName.mat_barrel_sludge.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_sludge, gHex, 0.22);
      setNightEmissive(matByName.mat_barrel_sludge, gHex, 1.45);
    }
  });

  // 1. Primary Watertight Hollow-Top Steel Drum Body
  const drumProfile = [
    [0, 0],
    [L.rBody * 0.94, 0],
    [L.rRim, 0.012 * S],
    [L.rRim, 0.032 * S],
    [L.rBody, 0.048 * S],
    [L.rBody, L.bodyH * 0.26],
    [L.rHoop, L.bodyH * 0.29],
    [L.rHoop, L.bodyH * 0.32],
    [L.rBody * 1.012, L.bodyH * 0.35],
    [L.rBody * 1.015, L.bodyH * 0.50],
    [L.rBody * 1.012, L.bodyH * 0.65],
    [L.rHoop, L.bodyH * 0.68],
    [L.rHoop, L.bodyH * 0.71],
    [L.rBody, L.bodyH * 0.74],
    [L.rBody, L.bodyH - 0.046 * S],
    [L.rRim, L.bodyH - 0.026 * S],
    [L.rRim, L.bodyH - 0.008 * S],
    [L.rRim - 0.014 * S, L.bodyH],
    [L.rInner, L.bodyH - 0.010 * S],
    [L.rInner - 0.006 * S, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const bodyGeo = makeLatheProfile(drumProfile, lodSeg(28, 18), null, 38);
  const bodyMesh = markNamedPart(makeMesh('barrel_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Rubber Rim Gasket seated inside top lip
  const gasketGeo = new THREE.TorusGeometry(L.rInner + 0.016 * S, 0.009 * S, 8, lodSeg(24, 16));
  const gasket = makeMesh('barrel_rim_gasket', gasketGeo, matRubber);
  gasket.rotation.x = Math.PI / 2;
  gasket.position.set(0, L.bodyH - 0.003 * S, 0);
  animGroup.add(gasket);
  gasketGeo.dispose();

  // 2. Interior Glowing Hazard Sludge, Bubbles & Submerged Scrap Cog
  const sludgeGeo = makeSmoothBlob(L.rInner * 0.90, {
    wSeg: 14, hSeg: 8, amp: 0.05, freq: 3.4, scaleX: 1.0, scaleY: 0.16, scaleZ: 1.0, seed: 19
  });
  const sludgeMesh = markNamedPart(makeMesh('barrel_sludge_pool', sludgeGeo, matSludge, false));
  sludgeMesh.position.set(0, L.innerFloorY + 0.042 * S, 0);
  animGroup.add(sludgeMesh);
  sludgeGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
  for (const [bi, bx, by, bz, bs] of [
    [1, -0.07, 0.068, 0.05, 1.05],
    [2, 0.08, 0.062, -0.04, 0.82],
    [3, 0.01, 0.072, 0.09, 0.68]
  ]) {
    const bub = makeMesh(`barrel_sludge_bubble_${bi}`, bubbleGeo, matSludge, false);
    bub.position.set(bx * S, L.innerFloorY + by * S, bz * S);
    bub.scale.set(bs, bs * 0.72, bs);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  const cogPts = makeCogPoints(8, 0.078 * S, 0.056 * S, 0.45);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
  const cogMesh = makeMesh('barrel_submerged_cog', cogGeo, matRust);
  cogMesh.position.set(-0.04 * S, L.innerFloorY + 0.058 * S, -0.04 * S);
  cogMesh.rotation.set(0.32, 0.4, -0.25);
  animGroup.add(cogMesh);
  cogGeo.dispose();

  // 3. Front Hazard Stencil Decal (+Z belly band between rolling hoops)
  const matHazardDecal = makeCanvasDecal('mat_barrel_hazard_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.stripe;
    for (let sx = -h; sx < w + h; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 10);
      ctx2d.lineTo(sx + 22, 10);
      ctx2d.lineTo(sx + 2, 42);
      ctx2d.lineTo(sx - 20, 42);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 42);
      ctx2d.lineTo(sx + 22, h - 42);
      ctx2d.lineTo(sx + 2, h - 10);
      ctx2d.lineTo(sx - 20, h - 10);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(10, 42, w - 20, h - 84);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    // Hazard trefoil icon on left
    const cx = 104;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.stripe;
    for (let k = 0; k < 3; k++) {
      const a0 = (k * 2 * Math.PI) / 3 - Math.PI / 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, 46, a0, a0 + Math.PI / 3);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2229';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.stripe;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx2d.fill();
    // Stencil text with explicit maxWidth
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HAZARD', 174, cy - 20, 304);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('SECTOR-09', 174, cy + 28, 304);
  }, { width: 512, height: 256, roughness: 0.56, metalness: 0.10 });

  const stencilH = Math.min(0.20 * S, L.bodyH * 0.24);
  mountSurfaceDecal('barrel_hazard_stencil', bodyMesh, matHazardDecal, [0.34 * S, stencilH], {
    face: '+z',
    offsetUV: [0, 0.0],
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Front Clamp Latch + Glowing Hazard Pressure Beacon (+Z Affordance)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.036 * S, 0.010 * S, 2, L.smoothness));
  const latchBase = markNamedPart(makeMesh('barrel_front_latch', latchGeo, matIron));
  latchBase.position.set(0, L.bodyH - 0.068 * S, L.rBody + 0.014 * S);
  animGroup.add(latchBase);
  latchGeo.dispose();

  const leverPts = [[-0.014 * S, 0.04 * S], [0.014 * S, 0.04 * S], [0.022 * S, -0.055 * S], [-0.022 * S, -0.055 * S]];
  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const latchLever = makeMesh('barrel_latch_lever', leverGeo, matBrass);
  latchLever.position.set(0, L.bodyH - 0.086 * S, L.rBody + 0.036 * S);
  latchLever.rotation.x = -0.18;
  animGroup.add(latchLever);
  leverGeo.dispose();

  const beaconRimGeo = new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.018 * S, 12);
  const beaconRim = makeMesh('barrel_beacon_housing', beaconRimGeo, matIron);
  beaconRim.rotation.x = Math.PI / 2;
  beaconRim.position.set(0.095 * S, L.bodyH - 0.068 * S, L.rBody + 0.006 * S);
  beaconRim.rotation.z = -0.32;
  animGroup.add(beaconRim);
  beaconRimGeo.dispose();

  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const beaconCore = markNamedPart(makeMesh('barrel_hazard_beacon', beaconCoreGeo, matSludge, false));
  beaconCore.position.set(0.099 * S, L.bodyH - 0.068 * S, L.rBody + 0.015 * S);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconGlassGeo = new THREE.SphereGeometry(0.021 * S, 10, 8);
  const beaconGlass = makeMesh('barrel_beacon_lens', beaconGlassGeo, matGlass, false);
  beaconGlass.position.set(0.099 * S, L.bodyH - 0.068 * S, L.rBody + 0.014 * S);
  beaconGlass.scale.set(1.0, 1.0, 0.55);
  animGroup.add(beaconGlass);
  beaconGlassGeo.dispose();

  // 5. Rear Welded Hinge Bracket & Serial Plate (-Z Back-3/4 Polish)
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.092 * S, 0.028 * S, 0.008 * S, 2, L.smoothness));
  const hingePlate = markNamedPart(makeMesh('barrel_rear_hinge_plate', hingePlateGeo, matIron));
  hingePlate.position.set(0, L.bodyH - 0.048 * S, -L.rBody - 0.008 * S);
  animGroup.add(hingePlate);
  hingePlateGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.036 * S, 10);
  for (const [ki, kx] of [[1, -0.046 * S], [2, 0.046 * S]]) {
    const kn = makeMesh(`barrel_hinge_knuckle_${ki}`, knuckleGeo, matIron);
    kn.rotation.z = Math.PI / 2;
    kn.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.148 * S, 8);
  const hingePin = makeMesh('barrel_hinge_pin', pinGeo, matBrass);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const backPlate = makeMesh('barrel_rear_id_plate', backPlateGeo, matRust);
  backPlate.position.set(0, L.bodyH * 0.50, -L.rBody - 0.005 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  // 6. Asymmetric Welded Scrap Armor Patch (-X side) + Chunky 1.5x Rivets
  const patchGeo = makeCurvedPatch(0.20 * S, 0.17 * S, 0.014 * S, 1 / (L.rBody * 1.04), 0, { segX: 8, segY: 4 });
  const scrapPatch = markNamedPart(makeMesh('barrel_scrap_patch', patchGeo, matRust));
  scrapPatch.position.set(-L.rBody - 0.005 * S, L.bodyH * 0.49, 0.035 * S);
  scrapPatch.rotation.set(0, -Math.PI * 0.45, 0.07);
  animGroup.add(scrapPatch);
  patchGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [ri, ry, rz] of [
    [1, L.bodyH * 0.49 + 0.062 * S, 0.105 * S],
    [2, L.bodyH * 0.49 + 0.056 * S, -0.035 * S],
    [3, L.bodyH * 0.49 - 0.056 * S, 0.095 * S],
    [4, L.bodyH * 0.49 - 0.062 * S, -0.045 * S]
  ]) {
    const rv = makeMesh(`barrel_patch_rivet_${ri}`, rivetGeo, matBrass);
    const rLen = Math.hypot(L.rBody, rz);
    const nx = -L.rBody / rLen;
    const nz = rz / rLen;
    rv.position.set(nx * (L.rBody + 0.011 * S), ry, nz * (L.rBody + 0.011 * S));
    animGroup.add(rv);
  }

  // Side Carry Handles (±X)
  const hBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.052 * S, 0.096 * S, 0.006 * S, 1, 2.8));
  const hRingGeo = new THREE.TorusGeometry(0.046 * S, 0.011 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const brk = makeMesh(`barrel_handle_mount_${tag}`, hBracketGeo, matIron);
    brk.position.set(sx * (L.rBody + 0.005 * S), L.bodyH * 0.78, 0);
    animGroup.add(brk);

    const ring = makeMesh(`barrel_side_handle_${tag}`, hRingGeo, matIron);
    ring.rotation.y = Math.PI / 2;
    ring.rotation.x = sx * 0.25;
    ring.position.set(sx * (L.rBody + 0.022 * S), L.bodyH * 0.74, 0);
    animGroup.add(ring);
  }
  hBracketGeo.dispose();
  hRingGeo.dispose();

  // 7. Structure Knob: Welded Scrap Guard Cage & Asymmetric Side Spigot Valve
  if (hasScrapCage) {
    const baseSkidGeo = new THREE.TorusGeometry(L.rCage, 0.016 * S, 8, lodSeg(24, 16));
    const baseSkid = markNamedPart(makeMesh('barrel_cage_base_ring', baseSkidGeo, matIron));
    baseSkid.rotation.x = Math.PI / 2;
    baseSkid.position.set(0, 0.016 * S, 0);
    animGroup.add(baseSkid);
    baseSkidGeo.dispose();

    const cageTopY = L.bodyH - 0.065 * S;
    const postAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    const postPts = [];
    for (let i = 0; i < postAngles.length; i++) {
      const a = postAngles[i];
      const px = Math.cos(a) * L.rCage;
      const pz = Math.sin(a) * L.rCage;
      postPts.push([px, pz, a]);
      makeStrutBetween(
        `barrel_cage_post_${i + 1}`,
        [px, 0.016 * S, pz],
        [px, cageTopY, pz],
        0.015 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
      for (const [si, sy] of [[1, L.bodyH * 0.16], [2, cageTopY - 0.025 * S]]) {
        makeStrutBetween(
          `barrel_cage_tie_${i + 1}_${si}`,
          [Math.cos(a) * (L.rBody - 0.012 * S), sy, Math.sin(a) * (L.rBody - 0.012 * S)],
          [px, sy, pz],
          0.011 * S,
          matRust,
          { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    // Cross-bracing rebar on left (-X) and rear (-Z) bays (leaves front stencil & hinge clear)
    for (const [bi, iA, iB] of [[1, 1, 2], [2, 2, 3]]) {
      const [xA, zA] = postPts[iA];
      const [xB, zB] = postPts[iB];
      makeStrutBetween(`barrel_rebar_x1_${bi}`, [xA, L.bodyH * 0.16, zA], [xB, cageTopY - 0.03 * S, zB], 0.009 * S, matRust, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
      makeStrutBetween(`barrel_rebar_x2_${bi}`, [xB, L.bodyH * 0.16, zB], [xA, cageTopY - 0.03 * S, zA], 0.009 * S, matRust, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
    }

    // Asymmetric Side Spigot Valve Assembly (+X lower flank)
    const valveY = L.bodyH * 0.22;
    makeStrutBetween(
      'barrel_valve_pipe',
      [L.rBody - 0.02 * S, valveY, 0.04 * S],
      [L.rBody + 0.088 * S, valveY, 0.04 * S],
      [0.022 * S, 0.018 * S],
      matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'barrel_valve_spout',
      [L.rBody + 0.084 * S, valveY + 0.006 * S, 0.04 * S],
      [L.rBody + 0.092 * S, valveY - 0.056 * S, 0.04 * S],
      [0.015 * S, 0.012 * S],
      matBrass,
      { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
    const wheelStem = makeStrutBetween(
      'barrel_valve_stem',
      [L.rBody + 0.056 * S, valveY, 0.04 * S],
      [L.rBody + 0.056 * S, valveY + 0.046 * S, 0.04 * S],
      0.009 * S,
      matIron,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
    void wheelStem;
    const wheelGeo = new THREE.TorusGeometry(0.038 * S, 0.008 * S, 8, 14);
    const valveWheel = markNamedPart(makeMesh('barrel_valve_wheel', wheelGeo, matBody));
    valveWheel.rotation.x = Math.PI / 2;
    valveWheel.position.set(L.rBody + 0.056 * S, valveY + 0.048 * S, 0.04 * S);
    animGroup.add(valveWheel);
    wheelGeo.dispose();

    const spokeGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.072 * S, 6);
    for (let si = 0; si < 2; si++) {
      const sp = makeMesh(`barrel_valve_spoke_${si + 1}`, spokeGeo, matBody);
      sp.rotation.z = Math.PI / 2;
      sp.rotation.y = si * (Math.PI / 2);
      sp.position.set(L.rBody + 0.056 * S, valveY + 0.048 * S, 0.04 * S);
      animGroup.add(sp);
    }
    spokeGeo.dispose();
  }
  rivetGeo.dispose();

  // 8. Hinged Clamped Steel Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-108, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidProfile = [
    [0, 0],
    [L.rLid - 0.012 * S, 0],
    [L.rLid, -0.012 * S],
    [L.rLid, L.lidThick * 0.72],
    [L.rLid - 0.014 * S, L.lidThick],
    [L.rLid * 0.78, L.lidThick],
    [L.rLid * 0.72, L.lidThick + 0.012 * S],
    [L.rLid * 0.56, L.lidThick + 0.012 * S],
    [L.rLid * 0.50, L.lidThick],
    [0, L.lidThick]
  ];
  const lidGeo = makeLatheProfile(lidProfile, lodSeg(26, 18), null, 38);
  const lidMesh = markNamedPart(makeMesh('barrel_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Threaded 2" and 3/4" Steel Bung Plugs on Lid Top
  const bungBigGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.044 * S, 0.014 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const bungBig = makeMesh('barrel_lid_bung_large', bungBigGeo, matBrass);
  bungBig.position.set(0.105 * S, L.lidThick - 0.002 * S, L.rRim + 0.072 * S);
  lidOffset.add(bungBig);
  bungBigGeo.dispose();

  const bungSmallGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.025 * S, 0.012 * S], [0.019 * S, 0.018 * S], [0, 0.018 * S]
  ], 8);
  const bungSmall = makeMesh('barrel_lid_bung_small', bungSmallGeo, matIron);
  bungSmall.position.set(-0.115 * S, L.lidThick - 0.002 * S, L.rRim - 0.065 * S);
  lidOffset.add(bungSmall);
  bungSmallGeo.dispose();

  // Lid Top Grab Bail Handle
  const bailGeo = makeTaperedTube([
    [-0.075 * S, L.lidThick - 0.004 * S, L.rRim + 0.145 * S],
    [-0.068 * S, L.lidThick + 0.042 * S, L.rRim + 0.145 * S],
    [0.068 * S, L.lidThick + 0.042 * S, L.rRim + 0.145 * S],
    [0.075 * S, L.lidThick - 0.004 * S, L.rRim + 0.145 * S]
  ], 0.010 * S, 12, 8);
  const lidBail = markNamedPart(makeMesh('barrel_lid_handle', bailGeo, matIron));
  lidOffset.add(lidBail);
  bailGeo.dispose();

  // Front Lid Latch Hasp Tongue
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const lidHasp = makeMesh('barrel_lid_hasp', haspGeo, matBrass);
  lidHasp.position.set(0, -0.014 * S, L.rRim * 2 + 0.016 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.012 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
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