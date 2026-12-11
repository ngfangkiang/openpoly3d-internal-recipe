// Asset: rocket_fairing_half | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Ogive composite payload fairing half in mobile cleanroom cradle with rotary alignment beacon & handwheel.

export const meta = {
  id: 'rocket_fairing_half',
  name: 'Rocket Fairing Half',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.9,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_prop', 'customizable_colorway'],
  sceneTags: ['rocket', 'fairing', 'space', 'aerospace', 'launch', 'machinery', 'cradle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Primary GN2 purge umbilical flange on side manifold',
    port_b: 'Secondary payload air-conditioning umbilical flange on side manifold',
    interior_socket: 'Center payload bay cavity for satellite or instrument mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'reentry_char', 'mission_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fairingLength: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.4,
      step: 0.2
    },
    hasAcousticLining: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRecoveryPod: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital White Fairing',
      values: { colorway: 'orbital_white', accentColor: '', fairingLength: 3.4, hasAcousticLining: true, hasRecoveryPod: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stripped Shell',
      values: { colorway: 'reentry_char', accentColor: '', fairingLength: 2.6, hasAcousticLining: false, hasRecoveryPod: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy-Lift Gold Fairing',
      values: { colorway: 'mission_gold', accentColor: '', fairingLength: 4.4, hasAcousticLining: true, hasRecoveryPod: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Cleanroom Active',
      values: { colorway: 'orbital_white', accentColor: '#00E5FF', fairingLength: 3.6, hasAcousticLining: true, hasRecoveryPod: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Reentry Charred Shell',
      values: { colorway: 'reentry_char', accentColor: '#FF9E2C', fairingLength: 3.2, hasAcousticLining: true, hasRecoveryPod: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'rocket_engine_bell',
    'orbital_satellite_bus',
    'launch_gantry_umbilical',
    'cleanroom_payload_crane'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'reentry_char', 'mission_gold'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fairingLength = clamp(options.fairingLength, 2.6, 4.4, 3.4);
  const hasAcousticLining = options.hasAcousticLining !== undefined ? Boolean(options.hasAcousticLining) : true;
  const hasRecoveryPod = options.hasRecoveryPod !== undefined ? Boolean(options.hasRecoveryPod) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, fairingLength, hasAcousticLining, hasRecoveryPod, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    orbital_white: { shell: '#E9EEF4', cradle: '#3A424E', titanium: '#B8C4D0', carbon: '#2E343E', foam: '#D8B979', stripe: '#2F6FD6', glow: '#00E5FF' },
    reentry_char:  { shell: '#8A8F99', cradle: '#2E333B', titanium: '#9BA6B2', carbon: '#22262E', foam: '#B89B62', stripe: '#C93B4B', glow: '#FF9E2C' },
    mission_gold:  { shell: '#F2ECE0', cradle: '#333B48', titanium: '#D4A24C', carbon: '#2B313B', foam: '#E2C285', stripe: '#D4A24C', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalL = fairingLength * S;
  const halfL = totalL * 0.5;
  const rFairing = 0.78 * S;
  const wallT = 0.075 * S;
  const footH = 0.05 * S;
  const skidH = 0.12 * S;
  const skidW = 0.14 * S;
  const cradleHalfW = rFairing * 0.86;
  const cradleLen = totalL * 0.72;
  const shellAxisY = footH + skidH + rFairing + 0.18 * S;
  const zAftSaddle = -totalL * 0.30;
  const zFwdSaddle = totalL * 0.16;
  const rGear = 0.14 * S;
  const rBeacon = 0.058 * S;

  const L = strictLayout({
    S, totalL, halfL, rFairing, wallT, footH, skidH, skidW,
    cradleHalfW, cradleLen, shellAxisY, zAftSaddle, zFwdSaddle, rGear, rBeacon
  });

  const evalOgiveR = (u) => {
    if (u <= 0.36) return L.rFairing;
    const t = Math.min(1, Math.max(0, (u - 0.36) / 0.64));
    return L.rFairing * (0.14 + 0.86 * Math.pow(Math.cos(t * Math.PI * 0.5), 0.78));
  };

  const zFromU = (u) => -L.halfL + u * L.totalL;

  const makeCArcProfile = (rOut, rIn, segs = 12) => {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = Math.PI - (i / segs) * Math.PI;
      pts.push([Math.cos(a) * rOut, -Math.sin(a) * rOut]);
    }
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI;
      pts.push([Math.cos(a) * rIn, -Math.sin(a) * rIn]);
    }
    return pts;
  };

  const matShell = makeMat('mat_fairing_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matCradle = makeMat('mat_fairing_cradle', 'secondary_trim', {
    color: pal.cradle, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matTitanium = makeMat('mat_fairing_titanium', 'metal_hardware', {
    color: pal.titanium, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCarbon = makeMat('mat_fairing_carbon', 'secondary_trim', {
    color: pal.carbon, roughness: 0.52, metalness: 0.14, microKind: 'carbon_weave'
  });
  const matFoam = makeMat('mat_fairing_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matRubber = makeMat('mat_fairing_rubber', 'stone_mineral', {
    color: '#252930', roughness: 0.88, metalness: 0.03, microKind: 'rubber'
  });
  const matGear = makeMat('mat_fairing_gear', 'metal_hardware', {
    color: pal.titanium, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matRotor = makeMat('mat_fairing_rotor', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matBeacon = makeMat('mat_fairing_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGauge = makeCanvasDecal('mat_fairing_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#161B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 9; i++) {
      const ang = -Math.PI * 0.8 + (i / 8) * Math.PI * 1.6;
      ctx2d.strokeStyle = i >= 7 ? '#FF3B6B' : '#9BA6B2';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.28, h * 0.5 + Math.sin(ang) * h * 0.28);
      ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.36, h * 0.5 + Math.sin(ang) * h * 0.36);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GN2 PSI', w * 0.5, h * 0.78, w * 0.55);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matStencil = makeCanvasDecal('mat_fairing_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PLF-04 HALF', 24, h * 0.62, w - 48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('COMPOSITE // LIFT HERE', 24, h * 0.86, w - 48);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fairing_shell) matByName.mat_fairing_shell.color.set(p.shell);
    if (matByName.mat_fairing_cradle) matByName.mat_fairing_cradle.color.set(p.cradle);
    if (matByName.mat_fairing_titanium) matByName.mat_fairing_titanium.color.set(p.titanium);
    if (matByName.mat_fairing_carbon) matByName.mat_fairing_carbon.color.set(p.carbon);
    if (matByName.mat_fairing_foam) matByName.mat_fairing_foam.color.set(p.foam);
    if (matByName.mat_fairing_gear) matByName.mat_fairing_gear.color.set(p.titanium);
    if (matByName.mat_fairing_beacon) {
      matByName.mat_fairing_beacon.color.set(g);
      setDayEmissive(matByName.mat_fairing_beacon, g, 0.28);
      setNightEmissive(matByName.mat_fairing_beacon, g, 1.55);
    }
    if (matByName.mat_fairing_gauge) {
      setDayEmissive(matByName.mat_fairing_gauge, g, 0.20);
      setNightEmissive(matByName.mat_fairing_gauge, g, 1.15);
    }
  });

  // ---- 1. Mobile Cleanroom Transport Cradle ----
  const cradleGroup = animGroup;
  const cradleCenterZ = (L.zAftSaddle + L.zFwdSaddle) * 0.5;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.cradleLen, 0.018 * S, 2, 2.5));
  const footGeo = makeRoundedBox(0.20 * S, L.footH, 0.22 * S, 0.014 * S, 1, 2.5);
  let skidMeshLeft = null;

  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`cradle_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matCradle));
    skid.position.set(sx * L.cradleHalfW, L.footH + L.skidH * 0.5, cradleCenterZ);
    cradleGroup.add(skid);
    if (sx > 0) skidMeshLeft = skid;

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * L.cradleHalfW, L.footH * 0.5, cradleCenterZ + sz * (L.cradleLen * 0.42));
      cradleGroup.add(foot);
    }
  }
  skidGeo.dispose();
  footGeo.dispose();

  const crossGeo = makeRoundedBox(L.cradleHalfW * 2.0 - L.skidW * 0.6, L.skidH * 0.78, 0.11 * S, 0.014 * S, 1, 2.5);
  for (const [ci, cz] of [[1, L.zAftSaddle], [2, cradleCenterZ], [3, L.zFwdSaddle]]) {
    const beam = makeMesh(`cradle_crossbeam_${ci}`, crossGeo, matCradle);
    beam.position.set(0, L.footH + L.skidH * 0.48, cz);
    cradleGroup.add(beam);
  }
  crossGeo.dispose();

  const buildCradleSaddle = (name, zPos, uStation) => {
    const rAtZ = evalOgiveR(uStation);
    const botY = L.footH + L.skidH - 0.015 * S;
    const rCut = rAtZ - 0.018 * S;
    const spanAngle = 1.02;
    const topX = Math.min(L.cradleHalfW + 0.05 * S, Math.sin(spanAngle) * rCut + 0.14 * S);
    const arcY = (a) => L.shellAxisY - Math.cos(a) * rCut;
    const pts = [
      [-L.cradleHalfW - 0.04 * S, botY],
      [L.cradleHalfW + 0.04 * S, botY],
      [topX, arcY(spanAngle)]
    ];
    const arcSegs = 10;
    for (let i = 0; i <= arcSegs; i++) {
      const a = spanAngle - (i / arcSegs) * (spanAngle * 2);
      pts.push([Math.sin(a) * rCut, arcY(a)]);
    }
    pts.push([-topX, arcY(spanAngle)]);
    const geo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.16 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
    const mesh = markNamedPart(makeMesh(name, geo, matCradle));
    mesh.position.set(0, 0, zPos);
    cradleGroup.add(mesh);
    geo.dispose();

    const padPts = makeCArcProfile(rCut + 0.032 * S, rCut - 0.008 * S, 10).map(([px, py]) => [px, L.shellAxisY + py]);
    const padArcPts = [];
    for (let i = 0; i <= 8; i++) {
      const a = -spanAngle + (i / 8) * (spanAngle * 2);
      padArcPts.push([Math.sin(a) * (rCut + 0.028 * S), L.shellAxisY - Math.cos(a) * (rCut + 0.028 * S)]);
    }
    for (let i = 8; i >= 0; i--) {
      const a = -spanAngle + (i / 8) * (spanAngle * 2);
      padArcPts.push([Math.sin(a) * (rCut - 0.008 * S), L.shellAxisY - Math.cos(a) * (rCut - 0.008 * S)]);
    }
    const padGeo = makeBeveledExtrude(padArcPts, 0.18 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    const padMesh = makeMesh(`${name}_pad`, padGeo, matRubber);
    padMesh.position.set(0, 0, zPos);
    cradleGroup.add(padMesh);
    padGeo.dispose();
    void padPts;
  };

  buildCradleSaddle('cradle_saddle_aft', L.zAftSaddle, (L.zAftSaddle + L.halfL) / L.totalL);
  buildCradleSaddle('cradle_saddle_fwd', L.zFwdSaddle, (L.zFwdSaddle + L.halfL) / L.totalL);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cradle_brace_aft_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.cradleHalfW, L.footH + L.skidH * 0.7, L.zAftSaddle + 0.42 * S],
      [sx * (L.cradleHalfW * 0.92), L.shellAxisY - L.rFairing * 0.56, L.zAftSaddle],
      0.028 * S, matCradle, { embed: 0.02 * S, parent: cradleGroup }
    );
    makeStrutBetween(
      `cradle_brace_fwd_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.cradleHalfW, L.footH + L.skidH * 0.7, L.zFwdSaddle - 0.42 * S],
      [sx * (L.cradleHalfW * 0.88), L.shellAxisY - L.rFairing * 0.54, L.zFwdSaddle],
      0.028 * S, matCradle, { embed: 0.02 * S, parent: cradleGroup }
    );
  }

  if (skidMeshLeft) {
    mountSurfaceDecal('cradle_side_stencil', skidMeshLeft, matStencil, [0.84 * S, 0.105 * S], {
      face: '+x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: cradleGroup
    });
  }

  // ---- 2. Primary Hero: Half-Ogive Composite Fairing Shell ----
  const shellUStops = [0.0, 0.12, 0.24, 0.36, 0.48, 0.60, 0.72, 0.82, 0.89];
  const shellPath = shellUStops.map((u) => [0, L.shellAxisY, zFromU(u)]);
  const shellStations = shellUStops.map((u, idx) => {
    const rOut = evalOgiveR(u);
    const rIn = Math.max(0.06 * S, rOut - L.wallT);
    return { t: idx / (shellUStops.length - 1), profile: makeCArcProfile(rOut, rIn, 12), scale: 1.0 };
  });
  const shellGeo = makeLoftSurface(shellPath, shellStations, {
    tubularSeg: 16, radialSeg: 26, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
  });
  const shellMesh = markNamedPart(makeMesh('fairing_ogive_shell', shellGeo, matShell));
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // ---- 3. Titanium Thermal Nose Cap ----
  const capUStops = [0.875, 0.915, 0.955, 0.985, 1.0];
  const capPath = capUStops.map((u) => [0, L.shellAxisY, zFromU(u)]);
  const capStations = capUStops.map((u, idx) => {
    const rBase = evalOgiveR(u) + (idx === 0 ? 0.008 * S : 0.004 * S);
    const rOut = idx === capUStops.length - 1 ? 0.045 * S : rBase;
    const rIn = idx === capUStops.length - 1 ? 0.015 * S : Math.max(0.02 * S, rOut - L.wallT * 0.82);
    return { t: idx / (capUStops.length - 1), profile: makeCArcProfile(rOut, rIn, 10), scale: 1.0 };
  });
  const capGeo = bakeConvexEdgeHighlight(makeLoftSurface(capPath, capStations, {
    tubularSeg: 8, radialSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
  }));
  const capMesh = markNamedPart(makeMesh('fairing_nose_cap', capGeo, matTitanium));
  animGroup.add(capMesh);
  capGeo.dispose();

  // ---- 4. Aft Interstage Flange & Separation Bolts ----
  const aftFlangePts = makeCArcProfile(L.rFairing + 0.045 * S, L.rFairing - L.wallT - 0.025 * S, 14);
  const aftFlangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(aftFlangePts, 0.068 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
  const aftFlange = markNamedPart(makeMesh('fairing_aft_flange', aftFlangeGeo, matTitanium));
  aftFlange.position.set(0, L.shellAxisY, -L.halfL + 0.025 * S);
  animGroup.add(aftFlange);
  aftFlangeGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 6);
  boltGeo.rotateX(Math.PI * 0.5);
  for (let bi = 0; bi < 7; bi++) {
    const a = 0.16 + (bi / 6) * (Math.PI - 0.32);
    const rBolt = L.rFairing + 0.014 * S;
    const bolt = makeMesh(`fairing_aft_bolt_${bi + 1}`, boltGeo, matCradle);
    bolt.position.set(Math.cos(a) * rBolt, L.shellAxisY - Math.sin(a) * rBolt, -L.halfL - 0.015 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // ---- 5. Twin Longitudinal Separation Rails & Pneumatic Latches ----
  const railUStops = [0.01, 0.20, 0.36, 0.52, 0.68, 0.82, 0.90];
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, 0.16 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const railPts = railUStops.map((u) => {
      const rEdge = evalOgiveR(u) - L.wallT * 0.45;
      return [sx * rEdge, L.shellAxisY + 0.012 * S, zFromU(u)];
    });
    const railGeo = makeTaperedTube(railPts, 0.044 * S, 16, 8, { profile: 'rect', aspect: 0.62, normalHint: [0, 1, 0] });
    const railMesh = markNamedPart(makeMesh(`fairing_split_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTitanium));
    animGroup.add(railMesh);
    railGeo.dispose();

    for (const [li, lu] of [[1, 0.16], [2, 0.46], [3, 0.74]]) {
      const rEdge = evalOgiveR(lu) - L.wallT * 0.35;
      const latch = makeMesh(`fairing_sep_latch_${sx > 0 ? 'l' : 'r'}_${li}`, latchGeo, matCradle);
      latch.position.set(sx * (rEdge + 0.018 * S), L.shellAxisY + 0.028 * S, zFromU(lu));
      animGroup.add(latch);
    }
  }
  latchGeo.dispose();

  // ---- 6. Internal Carbon-Fiber Ring Frames & Keel Stringer ----
  const ribUList = [0.18, 0.38, 0.58, 0.76];
  for (let ri = 0; ri < ribUList.length; ri++) {
    const u = ribUList[ri];
    const rIn = evalOgiveR(u) - L.wallT + 0.012 * S;
    const ribPts = makeCArcProfile(rIn, rIn - 0.058 * S, 12);
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.048 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    const ribMesh = markNamedPart(makeMesh(`fairing_carbon_rib_${ri + 1}`, ribGeo, matCarbon));
    ribMesh.position.set(0, L.shellAxisY, zFromU(u));
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const keelPts = railUStops.map((u) => [0, L.shellAxisY - (evalOgiveR(u) - L.wallT - 0.018 * S), zFromU(u)]);
  const keelGeo = makeTaperedTube(keelPts, 0.032 * S, 14, 8, { profile: 'rect', aspect: 0.7, normalHint: [0, 1, 0] });
  animGroup.add(makeMesh('fairing_keel_stringer', keelGeo, matCarbon));
  keelGeo.dispose();

  // ---- 7. Interior Quilted Acoustic Blankets (Structure Knob: hasAcousticLining) ----
  if (hasAcousticLining) {
    const bayPairs = [[0.04, 0.155], [0.205, 0.355], [0.405, 0.555], [0.605, 0.735]];
    for (let bi = 0; bi < bayPairs.length; bi++) {
      const [u0, u1] = bayPairs[bi];
      const uMid = (u0 + u1) * 0.5;
      const bStops = [u0, uMid, u1];
      const bPath = bStops.map((u) => [0, L.shellAxisY, zFromU(u)]);
      const bStations = bStops.map((u, idx) => {
        const rIn = evalOgiveR(u) - L.wallT + 0.006 * S;
        const rInnerFoam = Math.max(0.08 * S, rIn - 0.036 * S);
        return { t: idx / 2, profile: makeCArcProfile(rIn, rInnerFoam, 10), scale: 1.0 };
      });
      const foamGeo = makeLoftSurface(bPath, bStations, {
        tubularSeg: 4, radialSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
      });
      const foamMesh = markNamedPart(makeMesh(`fairing_acoustic_bay_${bi + 1}`, foamGeo, matFoam));
      animGroup.add(foamMesh);
      foamGeo.dispose();
    }

    const sensorBox = makeMesh('fairing_env_sensor_box', makeRoundedBox(0.24 * S, 0.10 * S, 0.18 * S, 0.016 * S, 1, 2.5), matTitanium);
    sensorBox.position.set(0, L.shellAxisY - L.rFairing + L.wallT + 0.075 * S, zFromU(0.10));
    animGroup.add(sensorBox);
  }

  // ---- 8. Asymmetric Recovery Pod & Cold-Gas Thruster Pack (Structure Knob: hasRecoveryPod) ----
  if (hasRecoveryPod) {
    const uPod = 0.74;
    const rPodShell = evalOgiveR(uPod);
    const podAngle = 0.52;
    const podX = Math.cos(podAngle) * (rPodShell + 0.015 * S);
    const podY = L.shellAxisY - Math.sin(podAngle) * (rPodShell + 0.015 * S);
    const podZ = zFromU(uPod);

    const podBody = markNamedPart(makeMesh(
      'fairing_recovery_thruster_pod',
      bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.34 * S, 0.032 * S, 2, 2.4)),
      matCarbon
    ));
    podBody.position.set(podX, podY, podZ);
    podBody.rotation.z = -podAngle * 0.75;
    animGroup.add(podBody);

    const nozzleGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.042 * S, 0.095 * S], [0.032 * S, 0.095 * S], [0.014 * S, 0.02 * S], [0, 0.02 * S]], 10);
    for (const [ni, nzOff, nRotX] of [[1, -0.09 * S, -Math.PI * 0.5], [2, 0.09 * S, Math.PI * 0.5]]) {
      const noz = makeMesh(`fairing_rcs_nozzle_${ni}`, nozzleGeo, matTitanium);
      noz.rotation.x = nRotX;
      noz.position.set(podX + 0.045 * S, podY - 0.02 * S, podZ + nzOff);
      animGroup.add(noz);
    }
    nozzleGeo.dispose();

    const paraBay = markNamedPart(makeMesh(
      'fairing_parafoil_hatch',
      bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.075 * S, 0.30 * S, 0.018 * S, 1, 2.5)),
      matTitanium
    ));
    paraBay.position.set(0, L.shellAxisY - evalOgiveR(0.82) + L.wallT + 0.045 * S, zFromU(0.82));
    animGroup.add(paraBay);

    makeStrutBetween(
      'fairing_vhf_antenna_mast',
      [evalOgiveR(0.68) - L.wallT * 0.5, L.shellAxisY + 0.02 * S, zFromU(0.68)],
      [evalOgiveR(0.68) + 0.12 * S, L.shellAxisY + 0.34 * S, zFromU(0.68) - 0.08 * S],
      [0.016 * S, 0.008 * S], matTitanium, { embed: 0.015 * S, parent: animGroup }
    );
  }

  // ---- 9. Asymmetric Telemetry & Umbilical Manifold (-X Side of Cradle) ----
  const consoleX = -L.cradleHalfW - 0.16 * S;
  const consoleY = L.footH + L.skidH + 0.24 * S;
  const consoleZ = cradleCenterZ;
  const consoleGeo = makeRecessedPanel(0.24 * S, 0.42 * S, 0.48 * S, 0.036 * S, 0.04 * S, 0.014 * S, { upAxis: '-x' });
  const consoleMesh = markNamedPart(makeMesh('cradle_umbilical_console', consoleGeo, matCradle));
  consoleMesh.position.set(consoleX, consoleY, consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  makeStrutBetween(
    'cradle_console_mount',
    [-L.cradleHalfW, L.footH + L.skidH * 0.5, consoleZ],
    [consoleX + 0.06 * S, consoleY - 0.12 * S, consoleZ],
    0.036 * S, matCradle, { embed: 0.02 * S, parent: animGroup }
  );

  const dialBezelGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0.085 * S, 0.038 * S], [0, 0.038 * S]], 16);
  dialBezelGeo.rotateZ(Math.PI * 0.5);
  const dialBezel = makeMesh('cradle_gauge_bezel', dialBezelGeo, matTitanium);
  dialBezel.position.set(consoleX - 0.105 * S, consoleY + 0.06 * S, consoleZ + 0.08 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  mountSurfaceDecal('cradle_pressure_gauge_face', dialBezel, matGauge, [0.155 * S, 0.155 * S], {
    face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
  });

  const flangeGeo = makeLatheProfile([[0.045 * S, 0], [0.082 * S, 0], [0.082 * S, 0.028 * S], [0.062 * S, 0.028 * S], [0.062 * S, 0.11 * S], [0.045 * S, 0.11 * S]], 12);
  for (const [pi, pz] of [[1, consoleZ - 0.11 * S], [2, consoleZ - 0.01 * S]]) {
    const flange = makeMesh(`cradle_umbilical_port_${pi}`, flangeGeo, matTitanium);
    flange.rotation.z = Math.PI * 0.5;
    flange.position.set(consoleX - 0.11 * S, consoleY - 0.11 * S, pz);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  // ---- 10. Rotary Mechanism Joints: Optical Alignment Beacon (rotor_pivot) & Handwheel Gear (gear_pivot) ----
  const mastX = L.cradleHalfW + 0.16 * S;
  const mastZ = L.zAftSaddle - 0.16 * S;
  const mastTopY = L.shellAxisY + 0.24 * S;
  makeStrutBetween(
    'cradle_beacon_stanchion',
    [L.cradleHalfW, L.footH + L.skidH * 0.5, L.zAftSaddle],
    [mastX, mastTopY, mastZ],
    0.030 * S, matCradle, { embed: 0.02 * S, parent: animGroup }
  );

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [mastX, mastTopY + 0.02 * S, mastZ], {
    role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const rotorBaseGeo = makeLatheProfile([[0, -0.02 * S], [0.072 * S, -0.02 * S], [0.072 * S, 0.03 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 12);
  rotorPivot.add(makeMesh('beacon_rotor_collar', rotorBaseGeo, matRotor));
  rotorBaseGeo.dispose();
  const rotorLens = makeMesh('beacon_rotor_lens', new THREE.SphereGeometry(L.rBeacon, 12, 8), matBeacon, false);
  rotorLens.position.set(0, 0.075 * S, 0);
  rotorPivot.add(rotorLens);
  const rotorHoodGeo = makeRoundedBox(0.088 * S, 0.042 * S, 0.034 * S, 0.008 * S, 1, 2.5);
  const rotorHood = makeMesh('beacon_optical_hood', rotorHoodGeo, matRotor);
  rotorHood.position.set(0, 0.075 * S, 0.048 * S);
  rotorPivot.add(rotorHood);
  rotorHoodGeo.dispose();

  const gearX = -L.cradleHalfW - 0.02 * S;
  const gearY = L.footH + L.skidH + 0.20 * S;
  const gearZ = L.zAftSaddle - 0.14 * S;
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [gearX, gearY, gearZ], {
    role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.45), 0.052 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
  gearPivot.add(markNamedPart(makeMesh('cradle_trim_gear', cogGeo, matGear)));
  cogGeo.dispose();
  const gearHubGeo = makeLatheProfile([[0, -0.045 * S], [0.052 * S, -0.045 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 10);
  gearHubGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('cradle_trim_gear_hub', gearHubGeo, matCradle));
  gearHubGeo.dispose();

  // ---- 11. Sockets & Analytical Colliders ----
  addSocket('port_a', animGroup, [consoleX - 0.22 * S, consoleY - 0.11 * S, consoleZ - 0.11 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [consoleX - 0.22 * S, consoleY - 0.11 * S, consoleZ - 0.01 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('interior_socket', animGroup, [0, L.shellAxisY - L.rFairing * 0.35, -L.halfL * 0.15], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(shellMesh, { name: 'col_fairing_shell', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(animGroup, { name: 'col_fairing_cradle_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}