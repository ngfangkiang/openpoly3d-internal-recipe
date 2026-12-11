// Asset: coiled_wire_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'coiled_wire_barrier',
  name: 'Coiled Wire Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'perimeter_barrier', 'tactical_cover', 'customizable_colorway'],
  sceneTags: ['barrier', 'wire', 'concertina', 'fence', 'security', 'modular', 'military', 'perimeter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular grid snap connector for seamless perimeter chaining',
    snap_right: 'Right 2m modular grid snap connector for seamless perimeter chaining',
    front_entry: 'Front center tactical approach reference point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_steel',
      options: ['tactical_steel', 'hazard_industrial', 'rust_outpost']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.10
    },
    coilTurns: {
      type: 'number',
      group: 'proportion',
      default: 7,
      min: 5,
      max: 10,
      step: 1
    },
    hasTopCoilTier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Triple-Coil Barrier',
      values: { colorway: 'tactical_steel', accentColor: '', barrierHeight: 1.15, coilTurns: 7, hasTopCoilTier: true, hasWarningBeacon: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Twin-Coil Strip',
      values: { colorway: 'tactical_steel', accentColor: '', barrierHeight: 0.85, coilTurns: 5, hasTopCoilTier: false, hasWarningBeacon: false, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Industrial Barricade',
      values: { colorway: 'hazard_industrial', accentColor: '', barrierHeight: 1.45, coilTurns: 10, hasTopCoilTier: true, hasWarningBeacon: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Perimeter Strobe',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', barrierHeight: 1.25, coilTurns: 8, hasTopCoilTier: true, hasWarningBeacon: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Rust Outpost Watch Line',
      values: { colorway: 'rust_outpost', accentColor: '#FF3B6B', barrierHeight: 1.05, coilTurns: 6, hasTopCoilTier: false, hasWarningBeacon: true, nightMode: false }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'chainlink_security_fence',
    'security_checkpoint_gate',
    'wooden_watch_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_steel', 'hazard_industrial', 'rust_outpost'], 'tactical_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 0.85, 1.45, 1.15);
  const coilTurns = clampInt(options.coilTurns, 5, 10, 7);
  const hasTopCoilTier = options.hasTopCoilTier !== undefined ? Boolean(options.hasTopCoilTier) : true;
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, coilTurns, hasTopCoilTier, hasWarningBeacon, nightMode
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
    tactical_steel:    { concrete: '#78808A', concreteTrim: '#5C646E', frame: '#4A5D4E', wire: '#B8C4D0', hardware: '#383F48', hazard: '#D4A24C', glow: '#FF9E2C' },
    hazard_industrial: { concrete: '#6E747E', concreteTrim: '#4E545E', frame: '#3C434D', wire: '#C2CCD6', hardware: '#2D333B', hazard: '#E8A830', glow: '#FF9E2C' },
    rust_outpost:      { concrete: '#8A8176', concreteTrim: '#6A6158', frame: '#6E4A36', wire: '#9E8F82', hardware: '#443730', hazard: '#C94B3B', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const spanW = 2.0;
  const plinthH = clamp(barrierHeight * 0.24, 0.20, 0.34, 0.28);
  const plinthD = 0.68;
  const saddleH = 0.095;
  const deckY = plinthH + saddleH;
  const rCoil = clamp((barrierHeight - deckY) * (hasTopCoilTier ? 0.30 : 0.44), 0.17, 0.28, 0.23);
  const coilSpanHalfX = 0.935;
  const lowerCoilY = deckY + rCoil * 0.88;
  const lowerCoilZ = rCoil * 0.68;
  const topCoilY = lowerCoilY + rCoil * 1.24;
  const frameTopY = hasTopCoilTier ? topCoilY + rCoil * 0.58 : lowerCoilY + rCoil * 0.62;
  const totalH = Math.max(barrierHeight, frameTopY + 0.14);

  const L = strictLayout({
    spanW,
    plinthH,
    plinthD,
    saddleH,
    deckY,
    rCoil,
    coilSpanHalfX,
    lowerCoilY,
    lowerCoilZ,
    topCoilY,
    frameTopY,
    totalH,
    rWire: 0.0135,
    rPost: 0.024,
    rSpine: 0.017,
    stanchionX: 0.84
  });

  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH], weathering: roleProfile.weatheringPreset
  });
  const matConcreteTrim = makeMat('mat_barrier_concrete_trim', 'stone_mineral', {
    color: pal.concreteTrim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.totalH]
  });
  const matFrame = makeMat('mat_barrier_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matWire = makeMat('mat_barrier_wire', 'metal_hardware', {
    color: pal.wire, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matHardware = makeMat('mat_barrier_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matHazard = makeMat('mat_barrier_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.42, metalness: 0.16
  });
  const matEmissive = makeMat('mat_barrier_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBeaconGlass = makeMat('mat_barrier_beacon_glass', 'glass_clear', {
    color: '#FFE6B8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
    if (matByName.mat_barrier_concrete_trim) matByName.mat_barrier_concrete_trim.color.set(p.concreteTrim);
    if (matByName.mat_barrier_frame) matByName.mat_barrier_frame.color.set(p.frame);
    if (matByName.mat_barrier_wire) matByName.mat_barrier_wire.color.set(p.wire);
    if (matByName.mat_barrier_hardware) matByName.mat_barrier_hardware.color.set(p.hardware);
    if (matByName.mat_barrier_hazard) matByName.mat_barrier_hazard.color.set(p.hazard);
    if (matByName.mat_barrier_emissive) {
      matByName.mat_barrier_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_barrier_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_barrier_emissive, gHex, 1.55);
    }
  });

  // 1. Primary Concrete Ballast Plinth (exact 2.000m flat mating faces at x = +-1.000)
  const plinthGeo = makeRoundedBox(L.spanW, L.plinthH, L.plinthD, 0.018, {
    segments: 2, smoothness: 2.5, flatAxes: ['x']
  });
  const plinthMesh = markNamedPart(makeMesh('barrier_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - 0.012, L.saddleH + 0.012, L.plinthD - 0.10, 0.016, {
    segments: 2, smoothness: 2.4, taper: 0.90, flatAxes: ['x']
  }));
  const saddleMesh = markNamedPart(makeMesh('barrier_concrete_saddle', saddleGeo, matConcreteTrim));
  saddleMesh.position.set(0, L.plinthH + L.saddleH * 0.5 - 0.006, 0);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  // Forklift & drainage recessed pockets on front and rear plinth faces
  const pocketGeo = makeRecessedPanel(0.26, L.plinthH * 0.44, 0.038, 0.032, 0.024, 0.008, { upAxis: '+z' });
  for (const px of [-0.52, 0.52]) {
    const pFront = makeMesh(`plinth_pocket_f_${px > 0 ? 'l' : 'r'}`, pocketGeo, matConcreteTrim);
    pFront.position.set(px, L.plinthH * 0.42, L.plinthD * 0.5 + 0.006);
    animGroup.add(pFront);

    const pBack = makeMesh(`plinth_pocket_b_${px > 0 ? 'l' : 'r'}`, pocketGeo, matConcreteTrim);
    pBack.rotation.y = Math.PI;
    pBack.position.set(px, L.plinthH * 0.42, -(L.plinthD * 0.5 + 0.006));
    animGroup.add(pBack);
  }
  pocketGeo.dispose();

  // Modular steel interlocking coupler flanges near x = +-0.992
  const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, L.plinthH * 0.62, L.plinthD * 0.72, 0.006, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const coupler = makeMesh(`barrier_end_coupler_${sgn > 0 ? 'l' : 'r'}`, couplerGeo, matHardware);
    coupler.position.set(sgn * 0.988, L.plinthH * 0.52, 0);
    animGroup.add(coupler);
  }
  couplerGeo.dispose();

  // Lifting eye-rings embedded into plinth shoulders
  const liftRingGeo = new THREE.TorusGeometry(0.034, 0.010, 6, 12);
  for (const lx of [-0.46, 0.46]) {
    for (const sz of [-1, 1]) {
      const ring = makeMesh(`plinth_lift_ring_${lx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, liftRingGeo, matHardware);
      ring.position.set(lx, L.plinthH + 0.010, sz * (L.plinthD * 0.5 - 0.032));
      animGroup.add(ring);
    }
  }
  liftRingGeo.dispose();

  // 2. Heavy Steel X-Stanchion Frames (3 modular frames at x = -0.84, 0, +0.84)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.026, L.plinthD - 0.14, 0.008, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.022, 6);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.06, -0.05], [0.06, -0.05], [0.035, 0.055], [-0.035, 0.055]],
    0.034, 0.006, { axis: 'x', cornerRadius: 0.006, bevelSegments: 1 }
  ));

  const stanchionXs = [-L.stanchionX, 0, L.stanchionX];
  for (let si = 0; si < stanchionXs.length; si++) {
    const sx = stanchionXs[si];
    const tag = si === 0 ? 'r' : si === 1 ? 'c' : 'l';

    const basePlate = markNamedPart(makeMesh(`stanchion_plate_${tag}`, plateGeo, matHardware));
    basePlate.position.set(sx, L.deckY + 0.004, 0);
    animGroup.add(basePlate);

    for (const bx of [-0.044, 0.044]) {
      for (const bz of [-0.20, 0.20]) {
        const bolt = makeMesh(`stanchion_bolt_${tag}_${bx > 0 ? '1' : '0'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matWire);
        bolt.position.set(sx + bx, L.deckY + 0.020, bz);
        animGroup.add(bolt);
      }
    }

    // Crossed X-frame steel legs anchored into baseplate
    const legFootZ = 0.21;
    const legTopZ = hasTopCoilTier ? 0.23 : 0.27;
    const legA = makeStrutBetween(
      `stanchion_leg_a_${tag}`,
      [sx, L.deckY, -legFootZ],
      [sx, L.frameTopY, legTopZ],
      L.rPost, matFrame, { embed: 0.018, radialSeg: 8, parent: animGroup }
    );
    const legB = makeStrutBetween(
      `stanchion_leg_b_${tag}`,
      [sx, L.deckY, legFootZ],
      [sx, L.frameTopY, -legTopZ],
      L.rPost, matFrame, { embed: 0.018, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(legA);
    markNamedPart(legB);

    // Central X-junction gusset clamp
    const crossY = (L.deckY + L.frameTopY) * 0.5;
    const gusset = makeMesh(`stanchion_gusset_${tag}`, gussetGeo, matHardware);
    gusset.position.set(sx, crossY, 0);
    animGroup.add(gusset);

    // Protective rubber/steel end caps on X-stanchion tips
    const capGeo = new THREE.SphereGeometry(L.rPost * 1.25, 8, 6);
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`stanchion_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, capGeo, matHazard);
      cap.position.set(sx, L.frameTopY, sz * legTopZ);
      animGroup.add(cap);
    }
    capGeo.dispose();
  }
  plateGeo.dispose();
  boltGeo.dispose();
  gussetGeo.dispose();

  // Longitudinal tension spine rails spanning exact 2.000m for modular chaining
  const spineGeo = makeRoundedBox(L.spanW, L.rSpine * 2.0, L.rSpine * 2.0, 0.005, {
    segments: 1, smoothness: 2.6, flatAxes: ['x']
  });
  const spinePositions = [
    ['spine_front_low', L.lowerCoilY - L.rCoil * 0.45, L.lowerCoilZ + L.rCoil * 0.28],
    ['spine_rear_low', L.lowerCoilY - L.rCoil * 0.45, -(L.lowerCoilZ + L.rCoil * 0.28)],
    ['spine_center_mid', (L.deckY + L.frameTopY) * 0.5, 0]
  ];
  for (const [sName, sy, sz] of spinePositions) {
    const spine = markNamedPart(makeMesh(sName, spineGeo, matFrame));
    spine.position.set(0, sy, sz);
    animGroup.add(spine);
  }
  spineGeo.dispose();

  // 3. Concertina Coiled Wire Assembly (2 lower coils + optional 3rd upper crown coil)
  const coilSpecs = [
    { id: 'front', cy: L.lowerCoilY, cz: L.lowerCoilZ, phase: 0.0 },
    { id: 'rear', cy: L.lowerCoilY, cz: -L.lowerCoilZ, phase: Math.PI * 0.65 }
  ];
  if (hasTopCoilTier) {
    coilSpecs.push({ id: 'top', cy: L.topCoilY, cz: 0, phase: Math.PI * 0.35 });
  }

  const barbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028, 0)));
  barbGeo.scale(0.45, 1.35, 0.85);
  const tieClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.044, 0.044, 0.008, 1, 2.8));

  for (let ci = 0; ci < coilSpecs.length; ci++) {
    const spec = coilSpecs[ci];
    const pts = [];
    const samples = coilTurns * 10;
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const x = -L.coilSpanHalfX + u * (L.coilSpanHalfX * 2.0);
      const ang = u * coilTurns * Math.PI * 2.0 + spec.phase;
      const wobble = Math.sin(u * Math.PI * 5.0 + ci * 1.7) * 0.012;
      const rLoop = L.rCoil + wobble;
      const y = spec.cy + Math.sin(ang) * rLoop;
      const z = spec.cz + Math.cos(ang) * rLoop;
      pts.push([x, y, z]);
    }

    const coilGeo = makeTaperedTube(pts, L.rWire, samples, 6, { profile: 'round', capEnds: true });
    const coilMesh = markNamedPart(makeMesh(`concertina_coil_${spec.id}`, coilGeo, matWire));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Stylized razor-barb diamond blades embedded directly on outer coil crests
    for (let t = 0; t < coilTurns; t++) {
      const u = (t + 0.5) / coilTurns;
      const idx = Math.min(samples - 1, Math.max(1, Math.round(u * samples)));
      const pCur = pts[idx];
      const barb = makeMesh(`coil_barb_${spec.id}_${t + 1}`, barbGeo, matWire);
      barb.position.set(pCur[0], pCur[1], pCur[2]);
      barb.rotation.set(t * 0.9 + ci, 0.45 * (t % 2 === 0 ? 1 : -1), 0.35);
      animGroup.add(barb);
    }

    // Steel tie-down binder clips anchoring coil to each stanchion
    for (let si = 0; si < stanchionXs.length; si++) {
      const clip = makeMesh(`coil_tie_clip_${spec.id}_${si + 1}`, tieClipGeo, matHardware);
      clip.position.set(stanchionXs[si], spec.cy - L.rCoil * 0.88, spec.cz);
      animGroup.add(clip);
    }
  }
  barbGeo.dispose();
  tieClipGeo.dispose();

  // 4. Tertiary Front & Rear Signage Decals + Optional Asymmetric Warning Beacon
  const matHazardDecal = makeCanvasDecal('mat_barrier_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A830';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i - h + 18, h);
      ctx2d.lineTo(i - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.strokeStyle = '#E8A830';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESTRICTED', w * 0.5, h * 0.52, w * 0.60);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('barrier_front_hazard_strip', plinthMesh, matHazardDecal, [0.62, L.plinthH * 0.62], {
    face: '+z',
    offsetUV: [0, 0.01],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matRearPlateDecal = makeCanvasDecal('mat_barrier_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#303640';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B2';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-2M-04', w * 0.5, h * 0.52, w * 0.80);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.22 });

  mountSurfaceDecal('barrier_rear_serial_plate', plinthMesh, matRearPlateDecal, [0.46, L.plinthH * 0.52], {
    face: '-z',
    offsetUV: [0, 0.01],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Reflective night marker strips along front saddle edge
  const reflGeo = makeRoundedBox(0.18, 0.026, 0.016, 0.004, 1, 2.6);
  for (const rx of [-0.66, 0.66]) {
    const refl = makeMesh(`barrier_night_reflector_${rx > 0 ? 'l' : 'r'}`, reflGeo, matEmissive, false);
    refl.position.set(rx, L.plinthH + L.saddleH * 0.52, (L.plinthD - 0.10) * 0.5 + 0.004);
    animGroup.add(refl);
  }
  reflGeo.dispose();

  if (hasWarningBeacon) {
    // Asymmetric warning strobe beacon mounted on right-side stanchion (-X)
    const beaconX = -L.stanchionX;
    const beaconY = L.frameTopY + 0.02;
    const beaconZ = hasTopCoilTier ? 0.23 : 0.27;

    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.056, 0], [0.058, 0.028], [0.048, 0.046], [0, 0.046]
    ], 12);
    const beaconBase = markNamedPart(makeMesh('warning_beacon_base', beaconBaseGeo, matHardware));
    beaconBase.position.set(beaconX, beaconY, beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
      [0, 0], [0.030, 0.004], [0.032, 0.058], [0.018, 0.078], [0, 0.082]
    ], 10);
    const beaconCore = markNamedPart(makeMesh('warning_beacon_core', beaconCoreGeo, matEmissive, false));
    beaconCore.position.set(beaconX, beaconY + 0.040, beaconZ);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [0.046, 0], [0.048, 0.068], [0.036, 0.098], [0.016, 0.110], [0, 0.114]
    ], 12);
    const beaconDome = markNamedPart(makeMesh('warning_beacon_dome', beaconDomeGeo, matBeaconGlass, false));
    beaconDome.position.set(beaconX, beaconY + 0.042, beaconZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    // Power conduit running from beacon down to plinth junction box
    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.09, 0.075, 0.010, 1, 2.8));
    const jBox = makeMesh('beacon_junction_box', jBoxGeo, matHardware);
    jBox.position.set(beaconX + 0.10, L.deckY + 0.042, 0.18);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const cablePts = [
      [beaconX, beaconY + 0.01, beaconZ],
      [beaconX + 0.03, (beaconY + L.deckY) * 0.62, beaconZ * 0.72],
      [beaconX + 0.08, L.deckY + 0.14, 0.21],
      [beaconX + 0.10, L.deckY + 0.05, 0.18]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.010, 12, 6, { profile: 'round', capEnds: true });
    const cableMesh = makeMesh('beacon_power_conduit', cableGeo, matHardware);
    animGroup.add(cableMesh);
    cableGeo.dispose();

    // Asymmetric angled metal diamond warning sign on the opposite front side (+X)
    const signX = 0.42;
    const signY = L.lowerCoilY + 0.04;
    const signZ = L.lowerCoilZ + L.rCoil + 0.025;
    const signPost = makeStrutBetween(
      'warning_sign_post',
      [signX, L.deckY - 0.01, L.plinthD * 0.34],
      [signX, signY, signZ - 0.015],
      0.014, matHardware, { embed: 0.015, radialSeg: 6, parent: animGroup }
    );
    markNamedPart(signPost);

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.018, 0.010, 1, 2.8));
    const signBoard = markNamedPart(makeMesh('warning_diamond_sign', signGeo, matHazard));
    signBoard.position.set(signX, signY, signZ);
    signBoard.rotation.z = Math.PI * 0.25;
    animGroup.add(signBoard);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_barrier_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8A830';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E232A';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#1E232A';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('!', w * 0.5, h * 0.54, w * 0.60);
    }, { width: 128, height: 128, roughness: 0.35, metalness: 0.10 });

    mountSurfaceDecal('warning_diamond_decal', signBoard, matSignDecal, [0.20, 0.20], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: signBoard
    });
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.08], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrier_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}