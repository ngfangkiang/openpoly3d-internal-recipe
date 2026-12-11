// Asset: fiber_optic_cable_bundle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Coiled industrial fiber-optic cable bundle with duplex coupler, splice pod, and rugged cradle.

export const meta = {
  id: 'fiber_optic_cable_bundle',
  name: 'Fiber Optic Cable Bundle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable', 'resource_bundle', 'customizable_colorway'],
  sceneTags: ['fiber', 'optic', 'cable', 'telecom', 'industrial', 'tech', 'crafting', 'resource'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center hub cap for stacking additional cable spools or diagnostic tools',
    front_port: 'Front duplex optical coupler port for patching into server racks or conduits',
    rear_port: 'Rear splice pod strain-relief port for daisy-chaining trunk lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aqua_om4',
      options: ['aqua_om4', 'industrial_yellow', 'tactical_dark']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bundleDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    coilCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasCradleTray: {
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
      label: 'OM4 Aqua Trunk Bundle',
      values: { colorway: 'aqua_om4', accentColor: '', bundleDiameter: 0.78, coilCount: 4, hasCradleTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Coil',
      values: { colorway: 'industrial_yellow', accentColor: '', bundleDiameter: 0.58, coilCount: 3, hasCradleTray: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Backbone Spool',
      values: { colorway: 'industrial_yellow', accentColor: '#FF9E2C', bundleDiameter: 1.04, coilCount: 6, hasCradleTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Live Dark-Fiber Pulse',
      values: { colorway: 'tactical_dark', accentColor: '#00E5FF', bundleDiameter: 0.82, coilCount: 5, hasCradleTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unmounted Tactical Coil',
      values: { colorway: 'tactical_dark', accentColor: '#FF3B6B', bundleDiameter: 0.90, coilCount: 4, hasCradleTray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'fiber_splice_enclosure',
    'network_patch_panel',
    'industrial_cable_reel',
    'portable_otdr_tester'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aqua_om4', 'industrial_yellow', 'tactical_dark'], 'aqua_om4');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bundleDiameter = clamp(options.bundleDiameter, 0.58, 1.04, 0.78);
  const coilCount = clampInt(options.coilCount, 3, 6, 4);
  const hasCradleTray = options.hasCradleTray !== undefined ? Boolean(options.hasCradleTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bundleDiameter, coilCount, hasCradleTray, nightMode, scale: scaleVal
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
    aqua_om4:          { jacket: '#1EA6B8', armor: '#384352', rubber: '#262B33', metal: '#B8C4D0', core: '#00E5FF', led: '#3FB950', tagBg: '#1C2633' },
    industrial_yellow: { jacket: '#E3A92B', armor: '#3C424A', rubber: '#282B30', metal: '#A8B3C0', core: '#FF9E2C', led: '#00E5FF', tagBg: '#2C261A' },
    tactical_dark:     { jacket: '#3D4858', armor: '#2A303B', rubber: '#1F2329', metal: '#8F9AA8', core: '#FF3B6B', led: '#00E5FF', tagBg: '#1F232B' }
  };
  const pal = PALETTES[colorway] || PALETTES.aqua_om4;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rBundle = bundleDiameter * 0.5 * S;
  const rCable = 0.036 * S;
  const trayFootH = hasCradleTray ? 0.024 * S : 0.0;
  const trayH = hasCradleTray ? 0.058 * S : 0.0;
  const trayTopY = trayFootH + trayH;
  const trayW = (rBundle + rCable * 2.15) * 2.0;
  const trayD = (rBundle + rCable * 2.05) * 2.0;
  const coilPitchY = rCable * 1.76;
  const coilStartY = hasCradleTray ? (trayTopY + rCable * 0.78) : (rCable * 1.12);
  const coilTopY = coilStartY + (coilCount - 1) * coilPitchY + rCable;
  const rHub = Math.max(0.085 * S, rBundle * 0.34);
  const hubH = Math.max(0.10 * S, (coilTopY - trayTopY) * 0.76);
  const couplerW = 0.21 * S;
  const couplerH = 0.115 * S;
  const couplerD = 0.145 * S;
  const couplerZ = rBundle + rCable * 1.28;
  const couplerY = Math.max(trayTopY, 0.014 * S) + couplerH * 0.5;
  const podW = 0.175 * S;
  const podH = 0.098 * S;
  const podD = 0.115 * S;
  const podZ = -(rBundle + rCable * 1.12);
  const podY = Math.max(trayTopY, 0.014 * S) + podH * 0.5;

  const L = strictLayout({
    S, rBundle, rCable, trayFootH, trayH, trayTopY, trayW, trayD,
    coilCount, hasCradleTray, coilPitchY, coilStartY, coilTopY,
    rHub, hubH, couplerW, couplerH, couplerD, couplerZ, couplerY,
    podW, podH, podD, podZ, podY
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matJacket = makeMat('mat_cable_jacket', 'primary_surface', {
    color: pal.jacket, roughness: 0.58, metalness: 0.04, microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matArmor = makeMat('mat_cable_armor', 'secondary_trim', {
    color: pal.armor, roughness: 0.74, metalness: 0.06, microTexture: true, microKind: 'carbon_weave', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rubber_boot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_metal_clamp', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_glass_lens', 'glass_clear', {
    color: '#B8ECFF', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matCore = makeMat('mat_fiber_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: pal.led, roughness: 0.16, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.30 : 0.18,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.30,
    nightUseAccent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aqua_om4;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_cable_jacket) matByName.mat_cable_jacket.color.set(p.jacket);
    if (matByName.mat_cable_armor) matByName.mat_cable_armor.color.set(p.armor);
    if (matByName.mat_rubber_boot) matByName.mat_rubber_boot.color.set(p.rubber);
    if (matByName.mat_metal_clamp) matByName.mat_metal_clamp.color.set(p.metal);
    if (matByName.mat_fiber_core) {
      matByName.mat_fiber_core.color.set(cHex);
      setDayEmissive(matByName.mat_fiber_core, cHex, 0.22);
      setNightEmissive(matByName.mat_fiber_core, cHex, 1.45);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(p.led);
      setDayEmissive(matByName.mat_status_led, p.led, 0.18);
      setNightEmissive(matByName.mat_status_led, p.led, 1.30);
    }
  });

  const bodyParts = [];

  // 1. Ruggedized Cradle Tray or Low-Profile Rubber Cleats
  if (L.hasCradleTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.068 * S, 0.018 * S, 0.014 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('cradle_tray_base', trayGeo, matArmor));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    bodyParts.push(trayMesh);
    trayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.trayFootH + 0.01 * S, 0.11 * S, 0.012 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.5 - 0.075 * S), L.trayFootH * 0.5 + 0.004 * S, sz * (L.trayD * 0.5 - 0.075 * S));
        animGroup.add(foot);
      }
      const handlePts = [
        [sx * (L.trayW * 0.5 - 0.012 * S), L.trayTopY - 0.012 * S, -0.095 * S],
        [sx * (L.trayW * 0.5 + 0.042 * S), L.trayTopY - 0.006 * S, -0.078 * S],
        [sx * (L.trayW * 0.5 + 0.046 * S), L.trayTopY - 0.006 * S, 0.078 * S],
        [sx * (L.trayW * 0.5 - 0.012 * S), L.trayTopY - 0.012 * S, 0.095 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.012 * S, { tubularSeg: 14, radialSeg: 8, capEnds: true });
      const handle = markNamedPart(makeMesh(`cradle_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matMetal));
      animGroup.add(handle);
      handleGeo.dispose();
    }
    footGeo.dispose();
  } else {
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.rCable * 0.95, 0.11 * S, 0.012 * S, 2, 2.4));
    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
      const cleat = makeMesh(`floor_cleat_${ci + 1}`, cleatGeo, matRubber);
      cleat.position.set(Math.cos(ang) * L.rBundle, L.rCable * 0.48, Math.sin(ang) * L.rBundle);
      cleat.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(cleat);
    }
    cleatGeo.dispose();
  }

  // 2. Coiled Fiber Optic Trunk Loops
  const loopSegCount = 24;
  for (let i = 0; i < L.coilCount; i++) {
    const rLoop = L.rBundle + ((i % 2 === 0) ? 0.0 : -L.rCable * 0.38);
    const yBase = L.coilStartY + i * L.coilPitchY;
    const pts = [];
    for (let k = 0; k < loopSegCount; k++) {
      const th = (k / loopSegCount) * Math.PI * 2;
      const waveY = Math.sin(th * 2.0 + i * 1.45) * L.rCable * 0.10;
      const radVar = 1.0 + Math.cos(th * 3.0 - i * 0.9) * 0.016;
      pts.push([Math.cos(th) * rLoop * radVar, yBase + waveY, Math.sin(th) * rLoop * radVar]);
    }
    const coilGeo = makeTaperedTube(pts, L.rCable, { closed: true, tubularSeg: 32, radialSeg: 10, profile: 'round' });
    const coilMat = (i === L.coilCount - 1 && L.coilCount >= 5) ? matArmor : matJacket;
    const coilMesh = markNamedPart(makeMesh(`fiber_coil_${i + 1}`, coilGeo, coilMat));
    coilMesh.rotation.z = (rand() - 0.5) * 0.025;
    animGroup.add(coilMesh);
    bodyParts.push(coilMesh);
    coilGeo.dispose();
  }

  // 3. Central Spool Hub Pillar + Radial Braces (Top-Down Hero Detail)
  const hubBaseY = L.hasCradleTray ? (L.trayTopY - 0.014 * S) : (L.coilStartY - L.rCable * 0.65);
  const hubProfile = [
    [0, 0],
    [L.rHub * 1.08, 0],
    [L.rHub * 1.08, 0.022 * S],
    [L.rHub * 0.92, 0.032 * S],
    [L.rHub * 0.88, L.hubH - 0.024 * S],
    [L.rHub * 1.02, L.hubH - 0.014 * S],
    [L.rHub * 0.96, L.hubH],
    [0, L.hubH]
  ];
  const hubGeo = makeLatheProfile(hubProfile, 20);
  const hubMesh = markNamedPart(makeMesh('center_spool_hub', hubGeo, matArmor));
  hubMesh.position.set(0, hubBaseY, 0);
  animGroup.add(hubMesh);
  bodyParts.push(hubMesh);
  hubGeo.dispose();

  const spokeY = hubBaseY + L.hubH * 0.45;
  for (let si = 0; si < 3; si++) {
    const ang = (si / 3) * Math.PI * 2 + Math.PI * 0.16;
    const pA = [Math.cos(ang) * L.rHub * 0.78, spokeY, Math.sin(ang) * L.rHub * 0.78];
    const pB = [Math.cos(ang) * (L.rBundle - L.rCable * 0.55), L.coilStartY + L.coilPitchY * 0.5, Math.sin(ang) * (L.rBundle - L.rCable * 0.55)];
    makeStrutBetween(`hub_brace_${si + 1}`, pA, pB, [0.016 * S, 0.013 * S], matMetal, { embed: 0.016 * S, parent: animGroup });
  }

  // Top-Down Circular Spec Medallion on Center Hub Cap
  const matHubCapDecal = makeCanvasDecal('mat_hub_cap_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.tagBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OM4', cx, cy - 22, w * 0.65);
    ctx2d.fillStyle = coreHex;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('100G FIBER', cx, cy + 28, w * 0.68);
  }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.20 });

  const capDecalD = Math.min(L.rHub * 1.62, 0.24 * S);
  mountSurfaceDecal('hub_spec_medallion', hubMesh, matHubCapDecal, [capDecalD, capDecalD], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Four Heavy-Duty Radial Cinch Straps + Cam Buckles + Rivets
  const strapAngles = [Math.PI * 0.14, Math.PI * 0.86, -Math.PI * 0.14, -Math.PI * 0.86];
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.044 * S, 0.006 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const stackBotY = L.coilStartY - L.rCable * 1.12;
  const stackTopY = L.coilTopY + L.rCable * 0.14;
  const stackMidY = (stackBotY + stackTopY) * 0.5;
  const rInnerStrap = L.rBundle - L.rCable * 1.56;
  const rOuterStrap = L.rBundle + L.rCable * 1.18;

  for (let bi = 0; bi < strapAngles.length; bi++) {
    const a = strapAngles[bi];
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const strapPts = [
      [ca * rInnerStrap, stackBotY, sa * rInnerStrap],
      [ca * rOuterStrap, stackBotY, sa * rOuterStrap],
      [ca * (rOuterStrap + 0.008 * S), stackMidY, sa * (rOuterStrap + 0.008 * S)],
      [ca * rOuterStrap, stackTopY, sa * rOuterStrap],
      [ca * rInnerStrap, stackTopY, sa * rInnerStrap],
      [ca * (rInnerStrap - 0.008 * S), stackMidY, sa * (rInnerStrap - 0.008 * S)]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, { closed: true, profile: 'strap', aspect: 1.8, tubularSeg: 20, radialSeg: 6 });
    const strapMesh = markNamedPart(makeMesh(`cinch_strap_${bi + 1}`, strapGeo, matRubber));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const rBuckle = (rInnerStrap + rOuterStrap) * 0.5;
    const buckle = makeMesh(`strap_buckle_${bi + 1}`, buckleGeo, matMetal);
    buckle.position.set(ca * rBuckle, stackTopY + 0.010 * S, sa * rBuckle);
    buckle.rotation.y = -a;
    animGroup.add(buckle);

    for (const rSign of [-1, 1]) {
      const riv = makeMesh(`strap_rivet_${bi + 1}_${rSign > 0 ? 'a' : 'b'}`, rivetGeo, matMetal);
      riv.position.set(ca * (rBuckle + rSign * 0.016 * S), stackTopY + 0.022 * S, sa * (rBuckle + rSign * 0.016 * S));
      animGroup.add(riv);
    }
  }
  buckleGeo.dispose();
  rivetGeo.dispose();

  // 5. Front Hero Duplex Optical Coupler Housing + Breakout Boot + 3 Glowing Leads
  const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.couplerW, L.couplerH, L.couplerD, 0.016 * S, 2, smoothVal));
  const couplerMesh = markNamedPart(makeMesh('duplex_coupler_housing', couplerGeo, matArmor));
  couplerMesh.position.set(0, L.couplerY, L.couplerZ);
  animGroup.add(couplerMesh);
  bodyParts.push(couplerMesh);
  couplerGeo.dispose();

  const portBayGeo = makeRecessedPanel(L.couplerW * 0.80, L.couplerH * 0.62, 0.026 * S, 0.016 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
  const portBay = markNamedPart(makeMesh('coupler_port_bay', portBayGeo, matRubber));
  portBay.position.set(0, L.couplerY - 0.004 * S, L.couplerZ + L.couplerD * 0.5 + 0.004 * S);
  animGroup.add(portBay);
  portBayGeo.dispose();

  // Side Locking Latches on Coupler
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.064 * S, 0.006 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`coupler_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matMetal);
    latch.position.set(sx * (L.couplerW * 0.5 + 0.008 * S), L.couplerY, L.couplerZ + 0.01 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  // Core Pivot for Glowing Optical Ferrules + Glass Lens Shroud
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.couplerY - 0.004 * S, L.couplerZ + L.couplerD * 0.5 + 0.010 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const ferruleProfile = [
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.018 * S],
    [0.012 * S, 0.024 * S],
    [0.012 * S, 0.030 * S],
    [0, 0.030 * S]
  ];
  const ferruleCollarGeo = makeLatheProfile(ferruleProfile, 12);
  const coreTipGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  for (const [fi, fx] of [[1, -0.044 * S], [2, 0], [3, 0.044 * S]]) {
    const collar = makeMesh(`optical_ferrule_${fi}`, ferruleCollarGeo, matMetal);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(fx, 0, -0.012 * S);
    corePivot.add(collar);

    const tip = makeMesh(`optical_core_tip_${fi}`, coreTipGeo, matCore, false);
    tip.position.set(fx, 0, 0.018 * S);
    corePivot.add(tip);
  }
  ferruleCollarGeo.dispose();
  coreTipGeo.dispose();

  const lensGeo = makeRoundedBox(L.couplerW * 0.72, L.couplerH * 0.48, 0.014 * S, 0.004 * S, 1, 2.2);
  const lensMesh = makeMesh('coupler_glass_shroud', lensGeo, matGlass, false);
  lensMesh.position.set(0, 0, 0.022 * S);
  corePivot.add(lensMesh);
  lensGeo.dispose();

  // Armored Breakout Boot + 3 Glowing Sub-Fiber Leads Connecting Coil to Coupler
  const bootProfile = [
    [0, 0],
    [0.038 * S, 0],
    [0.034 * S, 0.026 * S],
    [0.028 * S, 0.032 * S],
    [0.031 * S, 0.056 * S],
    [0.024 * S, 0.072 * S],
    [0, 0.072 * S]
  ];
  const bootGeo = makeLatheProfile(bootProfile, 14);
  const frontBoot = markNamedPart(makeMesh('front_breakout_boot', bootGeo, matRubber));
  frontBoot.position.set(-0.075 * S, L.coilStartY + L.coilPitchY * 0.4, L.rBundle * 0.94);
  frontBoot.rotation.x = Math.PI * 0.48;
  frontBoot.rotation.z = -0.32;
  animGroup.add(frontBoot);

  for (let li = 0; li < 3; li++) {
    const offX = (li - 1) * 0.038 * S;
    const leadPts = [
      [-0.055 * S + offX * 0.35, L.coilStartY + L.coilPitchY * 0.4, L.rBundle * 0.95],
      [-0.025 * S + offX * 0.75, L.couplerY + 0.026 * S + li * 0.005 * S, L.rBundle + L.rCable * 0.58],
      [offX, L.couplerY + 0.006 * S, L.couplerZ - L.couplerD * 0.42]
    ];
    const leadGeo = makeTaperedTube(leadPts, 0.0105 * S, { tubularSeg: 14, radialSeg: 8, capEnds: true });
    const leadMesh = makeMesh(`optical_lead_${li + 1}`, leadGeo, li === 1 ? matCore : matJacket);
    animGroup.add(leadMesh);
    leadGeo.dispose();
  }

  // Front Coupler Top Spec Tag Decal
  const matSpecDecal = makeCanvasDecal('mat_coupler_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.tagBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(64, 42);
    ctx2d.lineTo(96, 102);
    ctx2d.lineTo(32, 102);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', 64, 82, 40);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FIBER TRUNK', 118, 62, w - 138);
    ctx2d.fillStyle = coreHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CLASS 1M · DUPLEX', 118, 104, w - 138);
  }, { width: 384, height: 144, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('coupler_spec_plate', couplerMesh, matSpecDecal, [L.couplerW * 0.82, L.couplerD * 0.68], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Rear Splice Junction Pod + Diagnostic LEDs + Slack Pigtail (Back-3/4 Polish)
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.014 * S, 2, smoothVal));
  const podMesh = markNamedPart(makeMesh('rear_splice_pod', podGeo, matArmor));
  podMesh.position.set(0, L.podY, L.podZ);
  animGroup.add(podMesh);
  bodyParts.push(podMesh);
  podGeo.dispose();

  const rearBoot = makeMesh('rear_strain_boot', bootGeo, matRubber);
  rearBoot.position.set(0.055 * S, L.coilStartY + L.coilPitchY * 0.35, -L.rBundle * 0.92);
  rearBoot.rotation.x = -Math.PI * 0.48;
  rearBoot.rotation.z = 0.28;
  animGroup.add(rearBoot);
  bootGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.podW * 0.76, L.podH * 0.52, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = makeMesh('rear_led_bay', rearBayGeo, matRubber);
  rearBay.position.set(0, L.podY, L.podZ - L.podD * 0.5 - 0.003 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [di, dx] of [[1, -0.036 * S], [2, 0], [3, 0.036 * S]]) {
    const led = makeMesh(`rear_status_led_${di}`, ledGeo, di === 2 ? matCore : matLed, false);
    led.position.set(dx, L.podY, L.podZ - L.podD * 0.5 - 0.008 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const pigtailPts = [
    [0.048 * S, L.coilStartY + L.coilPitchY * 0.35, -L.rBundle * 0.94],
    [0.032 * S, L.podY + 0.032 * S, -(L.rBundle + L.rCable * 0.65)],
    [0.0, L.podY + 0.008 * S, L.podZ + L.podD * 0.40]
  ];
  const pigtailGeo = makeTaperedTube(pigtailPts, 0.013 * S, { tubularSeg: 14, radialSeg: 8, capEnds: true });
  const pigtailMesh = makeMesh('rear_splice_pigtail', pigtailGeo, matJacket);
  animGroup.add(pigtailMesh);
  pigtailGeo.dispose();

  // 7. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, Math.max(hubBaseY + L.hubH, L.coilTopY), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_port', animGroup, [0, L.couplerY, L.couplerZ + L.couplerD * 0.5 + 0.025 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status'],
    provides: 'pipe_port'
  });
  addSocket('rear_port', animGroup, [0, L.podY, L.podZ - L.podD * 0.5 - 0.018 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });

  addAutoCollider(bodyParts, {
    name: 'col_bundle_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(couplerMesh, {
    name: 'col_coupler_front',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}