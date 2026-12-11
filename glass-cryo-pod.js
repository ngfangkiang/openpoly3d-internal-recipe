// Asset: glass_cryo_pod | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted horizontal sci-fi stasis chamber with hollow vaulted glass canopy, telescoping lift pistons,
// rear cryo-coolant manifold, and angled diagnostic vitals console.

export const meta = {
  id: 'glass_cryo_pod',
  name: 'Glass Cryo Pod',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'openable_container', 'stasis_chamber', 'customizable_colorway'],
  sceneTags: ['scifi', 'cryo', 'pod', 'glass', 'stasis', 'lab', 'trigger', 'capsule'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside stasis cradle cavity for resting characters, relics, or cryo mist VFX',
    top_stack: 'Top center spine of the closed glass canopy for small sensors or status beacons',
    slot_1: 'Diagnostic console deck mount for datapads, sample vials, or handheld scanners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_lab',
      options: ['arctic_lab', 'orbital_amber', 'bio_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podLength: {
      type: 'number',
      group: 'proportion',
      default: 1.76,
      min: 1.45,
      max: 2.05,
      step: 0.05
    },
    hasCoolantTanks: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arctic Stasis Pod',
      values: { colorway: 'arctic_lab', accentColor: '', podLength: 1.76, hasCoolantTanks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Escape Pod',
      values: { colorway: 'orbital_amber', accentColor: '', podLength: 1.45, hasCoolantTanks: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Deep-Space Cryo Bay',
      values: { colorway: 'arctic_lab', accentColor: '', podLength: 2.05, hasCoolantTanks: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Stasis Awakening',
      values: { colorway: 'bio_vault', accentColor: '#00E5FF', podLength: 1.80, hasCoolantTanks: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Med-Bay Pod',
      values: { colorway: 'orbital_amber', accentColor: '#FF9E2C', podLength: 1.65, hasCoolantTanks: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cryo_coolant_canister',
    'lab_vitals_terminal',
    'bio_sample_containment_case',
    'airlock_status_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_lab', 'orbital_amber', 'bio_vault'], 'arctic_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podLength = clamp(options.podLength, 1.45, 2.05, 1.76);
  const hasCoolantTanks = options.hasCoolantTanks !== undefined ? Boolean(options.hasCoolantTanks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, podLength, hasCoolantTanks, openAmount, nightMode, scale: scaleVal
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
    arctic_lab:    { hull: '#DDE5EE', trim: '#3D4856', metal: '#B8C4D0', pad: '#2E526B', glass: '#8FD3F4', core: '#00E5FF', tank: '#6488A6' },
    orbital_amber: { hull: '#D8CFC2', trim: '#3B3F47', metal: '#C9A86A', pad: '#4C3D32', glass: '#A7D8E8', core: '#FF9E2C', tank: '#8E6D45' },
    bio_vault:     { hull: '#CBD6D0', trim: '#2E3B39', metal: '#9EB2AD', pad: '#26493E', glass: '#7EE0D2', core: '#38F2A6', tank: '#4A7568' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_lab;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const bedW = podLength * S;
  const bedD = 0.86 * S;
  const footH = 0.065 * S;
  const plinthH = 0.14 * S;
  const tubH = 0.38 * S;
  const tubBaseY = footH + plinthH;
  const lidHingeY = tubBaseY + tubH;
  const lidHingeZ = -bedD * 0.48;
  const canopyWallH = 0.16 * S;
  const canopyArchH = 0.28 * S;
  const canopyW = bedW - 0.07 * S;
  const canopyD = bedD - 0.04 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const L = strictLayout({
    S, bedW, bedD, footH, plinthH, tubH, tubBaseY, lidHingeY, lidHingeZ,
    canopyWallH, canopyArchH, canopyW, canopyD, smooth
  });

  const matHull = makeMat('mat_pod_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.42, metalness: 0.06, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.18
  });
  const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPad = makeMat('mat_pod_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matRubber = makeMat('mat_pod_rubber', 'secondary_trim', {
    color: '#262B33', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matTank = makeMat('mat_pod_tank', 'metal_hardware', {
    color: pal.tank, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, transparentLayer: 'outer'
  });
  const matCore = makeMat('mat_pod_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.26,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_lab;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
    if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
    if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
    if (matByName.mat_pod_pad) matByName.mat_pod_pad.color.set(p.pad);
    if (matByName.mat_pod_tank) matByName.mat_pod_tank.color.set(p.tank);
    if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
    if (matByName.mat_pod_core) {
      matByName.mat_pod_core.color.set(cHex);
      setDayEmissive(matByName.mat_pod_core, cHex, 0.26);
      setNightEmissive(matByName.mat_pod_core, cHex, 1.45);
    }
    if (matByName.mat_pod_display) {
      setDayEmissive(matByName.mat_pod_display, cHex, 0.22);
      setNightEmissive(matByName.mat_pod_display, cHex, 1.15);
    }
  });

  // --- Primary Base Plinth, Leveling Feet & Hollow Stasis Tub ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.08 * S, L.plinthH, L.bedD + 0.08 * S, 0.024 * S, 2, L.smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('pod_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.076 * S, 0.022 * S], [0.056 * S, 0.042 * S],
    [0.056 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
  ], lodSeg(12, 8));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.tubH * 0.72, 0.09 * S, 0.018 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`pod_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.bedW * 0.44), 0, sz * (L.bedD * 0.42));
      animGroup.add(foot);

      const bumper = makeMesh(`pod_bumper_${fTag}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.bedW * 0.5 - 0.015 * S), L.tubBaseY + L.tubH * 0.42, sz * (L.bedD * 0.5 - 0.015 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  const tubGeo = makeRecessedPanel(L.bedW, L.tubH, L.bedD, 0.082 * S, L.tubH * 0.72, 0.020 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('pod_stasis_tub', tubGeo, matHull));
  tubMesh.position.set(0, L.tubBaseY + L.tubH * 0.5, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  // Side accent trim rails & recessed cooling vents
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.76, 0.044 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`pod_hull_rail_${sz > 0 ? 'f' : 'b'}`, sideRailGeo, matMetal);
    rail.position.set(0, L.tubBaseY + L.tubH * 0.24, sz * (L.bedD * 0.5 + 0.008 * S));
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const endVentGeo = makeRecessedPanel(0.036 * S, 0.16 * S, L.bedD * 0.56, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+x' });
  const endVentL = makeMesh('pod_end_vent_l', endVentGeo, matTrim);
  endVentL.position.set(L.bedW * 0.5 + 0.004 * S, L.tubBaseY + L.tubH * 0.52, 0);
  animGroup.add(endVentL);
  endVentGeo.dispose();

  const endVentRGeo = makeRecessedPanel(0.036 * S, 0.16 * S, L.bedD * 0.56, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '-x' });
  const endVentR = makeMesh('pod_end_vent_r', endVentRGeo, matTrim);
  endVentR.position.set(-L.bedW * 0.5 - 0.004 * S, L.tubBaseY + L.tubH * 0.52, 0);
  animGroup.add(endVentR);
  endVentRGeo.dispose();

  // --- Interior Stasis Cradle, Mattress, Headrest & Cryo Frost Strips ---
  const innerFloorY = L.tubBaseY + L.tubH * 0.28;
  const innerW = L.bedW - 0.22 * S;
  const innerD = L.bedD - 0.22 * S;

  const mattressGeo = makeRoundedBox(innerW * 0.90, 0.095 * S, innerD * 0.86, 0.032 * S, 2, 2.2);
  const mattressMesh = markNamedPart(makeMesh('pod_cradle_mattress', mattressGeo, matPad));
  mattressMesh.position.set(-0.02 * S, innerFloorY + 0.044 * S, 0);
  animGroup.add(mattressMesh);
  mattressGeo.dispose();

  const headrestGeo = makeRoundedBox(0.28 * S, 0.12 * S, innerD * 0.62, 0.036 * S, 2, 2.2, 0.92);
  const headrestMesh = markNamedPart(makeMesh('pod_headrest', headrestGeo, matPad));
  headrestMesh.position.set(-innerW * 0.34, innerFloorY + 0.105 * S, 0);
  headrestMesh.rotation.z = -0.22;
  animGroup.add(headrestMesh);
  headrestGeo.dispose();

  const bolsterGeo = makeRoundedBox(0.18 * S, 0.075 * S, innerD * 0.72, 0.026 * S, 2, 2.2);
  const bolsterMesh = makeMesh('pod_knee_bolster', bolsterGeo, matPad);
  bolsterMesh.position.set(innerW * 0.16, innerFloorY + 0.088 * S, 0);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const footplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.16 * S, innerD * 0.66, 0.012 * S, 1, 2.8));
  const footplateMesh = makeMesh('pod_footplate', footplateGeo, matTrim);
  footplateMesh.position.set(innerW * 0.43, innerFloorY + 0.09 * S, 0);
  footplateMesh.rotation.z = 0.18;
  animGroup.add(footplateMesh);
  footplateGeo.dispose();

  const frostStripGeo = makeRoundedBox(innerW * 0.82, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const strip = makeMesh(`pod_frost_strip_${sz > 0 ? 'f' : 'b'}`, frostStripGeo, matCore, false);
    strip.position.set(0, innerFloorY + 0.115 * S, sz * (innerD * 0.47));
    animGroup.add(strip);
  }
  frostStripGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.045 * S, 0], [0.045 * S, 0], [0.032 * S, 0.11 * S], [-0.032 * S, 0.11 * S]],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const sz of [-1, 1]) {
    const clampMesh = makeMesh(`pod_restraint_${sz > 0 ? 'f' : 'b'}`, clampGeo, matMetal);
    clampMesh.position.set(-innerW * 0.14, innerFloorY + 0.065 * S, sz * (innerD * 0.36));
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // --- Front Cryo Energy Core & Stencil Decal ---
  const coreBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.036 * S, 0.012 * S, 1, 2.8));
  const coreBezel = makeMesh('pod_core_bezel', coreBezelGeo, matTrim);
  coreBezel.position.set(-L.bedW * 0.24, L.tubBaseY + L.tubH * 0.62, L.bedD * 0.5 + 0.010 * S);
  animGroup.add(coreBezel);
  coreBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-L.bedW * 0.24, L.tubBaseY + L.tubH * 0.62, L.bedD * 0.5 + 0.026 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coreGem = markNamedPart(makeMesh('pod_cryo_core', coreGemGeo, matCore, false));
  coreGem.scale.set(1.6, 0.85, 0.55);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const matStencil = makeCanvasDecal('mat_pod_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3440';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let i = -h; i < w; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, h);
      ctx2d.lineTo(i + 14, h);
      ctx2d.lineTo(i + 28, h - 22);
      ctx2d.lineTo(i + 14, h - 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9BB0C4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CRYO-04 // -196C', w * 0.5, h * 0.48, w - 24);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('pod_front_stencil', tubMesh, matStencil, [0.34 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0.06 * S, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Asymmetric Front-Right Diagnostic Telemetry Console & Emergency Release Lever ---
  const consoleX = L.bedW * 0.34;
  const consoleZ = L.bedD * 0.5 + 0.11 * S;
  const consoleH = L.tubBaseY + L.tubH * 0.78;
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, consoleH, 0.18 * S, 0.020 * S, 2, L.smooth, 0.90));
  const pedMesh = markNamedPart(makeMesh('pod_console_pedestal', pedGeo, matTrim));
  pedMesh.position.set(consoleX, consoleH * 0.5, consoleZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const consoleBridgeGeo = makeRoundedBox(0.18 * S, 0.16 * S, 0.12 * S, 0.014 * S, 1, 2.6);
  const consoleBridge = makeMesh('pod_console_bridge', consoleBridgeGeo, matMetal);
  consoleBridge.position.set(consoleX, L.tubBaseY + L.tubH * 0.42, L.bedD * 0.5 + 0.03 * S);
  animGroup.add(consoleBridge);
  consoleBridgeGeo.dispose();

  const headGeo = makeRecessedPanel(0.32 * S, 0.22 * S, 0.075 * S, 0.024 * S, 0.024 * S, 0.012 * S, { upAxis: '+z' });
  const headMesh = markNamedPart(makeMesh('pod_console_screen_housing', headGeo, matHull));
  headMesh.position.set(consoleX, consoleH + 0.04 * S, consoleZ + 0.03 * S);
  headMesh.rotation.x = -0.42;
  animGroup.add(headMesh);
  headGeo.dispose();

  const matDisplay = makeCanvasDecal('mat_pod_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1C3F5A';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(18, h * 0.58);
    ctx2d.lineTo(72, h * 0.58);
    ctx2d.lineTo(94, h * 0.26);
    ctx2d.lineTo(116, h * 0.78);
    ctx2d.lineTo(138, h * 0.50);
    ctx2d.lineTo(220, h * 0.50);
    ctx2d.lineTo(240, h * 0.28);
    ctx2d.lineTo(260, h * 0.72);
    ctx2d.lineTo(282, h * 0.55);
    ctx2d.lineTo(w - 18, h * 0.55);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2F6FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('STASIS: NOMINAL', 20, 44, w - 40);
    ctx2d.fillStyle = coreHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('-196.4 C', 20, h - 22, 200);
    ctx2d.fillStyle = '#8FAEC4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('O2 99%', w - 20, h - 24, 140);
  }, {
    width: 384, height: 224, roughness: 0.14, metalness: 0.05, transparent: false,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('pod_vitals_screen', headMesh, matDisplay, [0.255 * S, 0.155 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.020 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [consoleX + 0.125 * S, consoleH * 0.72, consoleZ], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 30] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-openAmount * 0.68, 0, 0] });
  const leverArmGeo = makeRoundedBox(0.020 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const leverArm = makeMesh('pod_lever_arm', leverArmGeo, matMetal);
  leverArm.position.set(0.012 * S, 0.065 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.028 * S, 0.010 * S, 1, 2.4);
  const leverGrip = makeMesh('pod_lever_grip', leverGripGeo, matCore, false);
  leverGrip.position.set(0.022 * S, 0.135 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // --- Rear Cryo-Coolant Manifold, Twin Frosted Canisters, Gauge & Insulated Hoses ---
  if (hasCoolantTanks) {
    const manifoldZ = -L.bedD * 0.5 - 0.10 * S;
    const manifoldH = L.tubH * 0.76;
    const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.58, manifoldH, 0.16 * S, 0.020 * S, 2, L.smooth));
    const manifoldMesh = markNamedPart(makeMesh('pod_coolant_manifold', manifoldGeo, matTrim));
    manifoldMesh.position.set(0, L.tubBaseY + manifoldH * 0.5, manifoldZ);
    animGroup.add(manifoldMesh);
    manifoldGeo.dispose();

    const rTank = 0.082 * S;
    const tankH = L.plinthH + L.tubH * 0.74;
    const tankGeo = makeLatheProfile([
      [0, 0], [rTank * 0.85, 0], [rTank, 0.03 * S], [rTank, tankH - 0.065 * S],
      [rTank * 0.78, tankH - 0.022 * S], [rTank * 0.42, tankH - 0.012 * S],
      [rTank * 0.42, tankH], [0, tankH]
    ], lodSeg(16, 10));
    const collarGeo = makeLatheProfile([
      [rTank * 0.98, 0], [rTank * 1.12, 0], [rTank * 1.12, 0.032 * S], [rTank * 0.98, 0.032 * S]
    ], lodSeg(16, 10));
    const tankBandGeo = makeRoundedBox(0.026 * S, tankH * 0.42, 0.018 * S, 0.006 * S, 1, 2.4);

    for (const [ti, sx] of [[1, -1], [2, 1]]) {
      const tx = sx * (L.bedW * 0.18);
      const tz = manifoldZ - 0.105 * S;
      const tank = markNamedPart(makeMesh(`pod_coolant_tank_${ti}`, tankGeo, matTank));
      tank.position.set(tx, L.footH + 0.015 * S, tz);
      animGroup.add(tank);

      for (const cy of [0.14 * S, tankH * 0.64]) {
        const collar = makeMesh(`pod_tank_collar_${ti}_${cy > 0.2 * S ? 't' : 'b'}`, collarGeo, matMetal);
        collar.position.set(tx, L.footH + 0.015 * S + cy, tz);
        animGroup.add(collar);
      }

      const levelGlow = makeMesh(`pod_tank_level_${ti}`, tankBandGeo, matCore, false);
      levelGlow.position.set(tx, L.footH + tankH * 0.52, tz - rTank - 0.004 * S);
      animGroup.add(levelGlow);

      const hoseGeo = makeTaperedTube([
        [tx, L.footH + tankH - 0.01 * S, tz],
        [tx, L.footH + tankH + 0.055 * S, tz + 0.055 * S],
        [tx * 0.88, L.tubBaseY + L.tubH * 0.72, -L.bedD * 0.48]
      ], 0.022 * S, lodSeg(12, 8), lodSeg(8, 6));
      const hose = makeMesh(`pod_cryo_hose_${ti}`, hoseGeo, matRubber);
      animGroup.add(hose);
      hoseGeo.dispose();
    }
    tankGeo.dispose();
    collarGeo.dispose();
    tankBandGeo.dispose();

    // Circular rear pressure dial gauge
    const rGauge = 0.068 * S;
    const gaugeBodyGeo = makeLatheProfile([
      [0, 0], [rGauge, 0], [rGauge, 0.036 * S], [rGauge * 0.88, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(16, 10));
    const gaugeBody = markNamedPart(makeMesh('pod_pressure_gauge', gaugeBodyGeo, matMetal));
    gaugeBody.rotation.x = -Math.PI * 0.5;
    gaugeBody.position.set(0, L.tubBaseY + manifoldH * 0.62, manifoldZ - 0.072 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_pod_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.44;
      ctx2d.fillStyle = '#0F1A24';
      ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
      ctx2d.strokeStyle = '#9BB0C4';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
      ctx2d.strokeStyle = coreHex;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.8, Math.PI * 1.9); ctx2d.stroke();
      ctx2d.strokeStyle = '#FF5252';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.36); ctx2d.stroke();
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', cx, cy + rad * 0.48, w * 0.55);
    }, { width: 192, height: 192, roughness: 0.16, metalness: 0.08, clipCircle: true });
    mountSurfaceDecal('pod_pressure_dial', gaugeBody, matGaugeDecal, [rGauge * 1.65, rGauge * 1.65], {
      face: '-z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // --- Rear Hinge Knuckles & Articulated Glass Canopy (`lid_pivot`) ---
  const knuckleGeo = makeLatheProfile([
    [0, -0.055 * S], [0.036 * S, -0.055 * S], [0.036 * S, 0.055 * S], [0, 0.055 * S]
  ], lodSeg(12, 8));
  for (const [ki, kx] of [[1, -L.bedW * 0.34], [2, L.bedW * 0.34]]) {
    const knuckle = makeMesh(`pod_hinge_knuckle_${ki}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  // Hollow curved glass canopy shell
  const glassGeo = makeVaultedChestBox(L.canopyW, L.canopyW * 0.96, L.canopyWallH, L.canopyD, L.canopyD * 0.96, L.canopyArchH, {
    hollow: true, wallThickness: 0.018 * S
  });
  const glassMesh = markNamedPart(makeMesh('pod_glass_canopy', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.canopyWallH * 0.5, L.bedD * 0.48);
  lidOffset.add(glassMesh);
  glassGeo.dispose();

  // Proud vaulted structural end-caps and reinforcement ribs (stepped outward to prevent Z-fighting)
  const endCapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.16 * S, 0.14 * S, L.canopyWallH + 0.022 * S, L.canopyD + 0.036 * S, L.canopyD + 0.024 * S, L.canopyArchH + 0.022 * S,
    { hollow: true, wallThickness: 0.036 * S }
  ));
  for (const [ei, sx] of [[1, -1], [2, 1]]) {
    const endCap = markNamedPart(makeMesh(`pod_canopy_cap_${ei}`, endCapGeo, matHull));
    endCap.position.set(sx * (L.canopyW * 0.5 - 0.055 * S), L.canopyWallH * 0.5, L.bedD * 0.48);
    lidOffset.add(endCap);
  }
  endCapGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.058 * S, 0.054 * S, L.canopyWallH + 0.028 * S, L.canopyD + 0.044 * S, L.canopyD + 0.034 * S, L.canopyArchH + 0.028 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [ri, rx] of [[1, -L.canopyW * 0.20], [2, L.canopyW * 0.20]]) {
    const rib = makeMesh(`pod_canopy_rib_${ri}`, ribGeo, matTrim);
    rib.position.set(rx, L.canopyWallH * 0.5, L.bedD * 0.48);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Top canopy spine bar, rubber seal lip & twin front magnetic latches
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW * 0.88, 0.034 * S, 0.095 * S, 0.010 * S, 1, 2.6));
  const spineMesh = markNamedPart(makeMesh('pod_canopy_spine', spineGeo, matMetal));
  spineMesh.position.set(0, L.canopyWallH + L.canopyArchH + 0.016 * S, L.bedD * 0.48);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  const sealGeo = makeRoundedBox(L.canopyW + 0.02 * S, 0.024 * S, 0.032 * S, 0.008 * S, 1, 2.4);
  const frontSeal = makeMesh('pod_canopy_seal_f', sealGeo, matRubber);
  frontSeal.position.set(0, 0.010 * S, L.bedD * 0.96);
  lidOffset.add(frontSeal);
  sealGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.095 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  for (const [li, lx] of [[1, -L.canopyW * 0.20], [2, L.canopyW * 0.20]]) {
    const latch = makeMesh(`pod_canopy_latch_${li}`, latchGeo, matMetal);
    latch.position.set(lx, 0.026 * S, L.bedD * 0.975);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  // Twin coupled telescoping hydraulic lift pistons bridging tub to canopy
  for (const [pi, sx] of [['l', 1], ['r', -1]]) {
    buildTelescopingPiston(
      `pod_lift_piston_${pi}`,
      animGroup,
      [sx * (L.bedW * 0.5 - 0.042 * S), L.tubBaseY + L.tubH * 0.48, -L.bedD * 0.02],
      lidOffset,
      [sx * (L.bedW * 0.5 - 0.042 * S), L.canopyWallH * 0.65, L.bedD * 0.52],
      [0.020 * S, 0.012 * S],
      { cylinder: matTrim, rod: matMetal },
      { embed: 0.015 * S, maxStrokeRatio: 2.3 }
    );
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, innerFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.canopyWallH + L.canopyArchH + 0.035 * S, L.bedD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [consoleX, consoleH + 0.02 * S, consoleZ - 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider([plinthMesh, tubMesh, glassMesh], {
    name: 'col_pod_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pedMesh, headMesh], {
    name: 'col_pod_console',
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