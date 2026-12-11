// Asset: disposable_missile_rack | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'disposable_missile_rack',
  name: 'Disposable Missile Rack',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'ordnance_pod', 'customizable_colorway'],
  sceneTags: ['missile', 'rack', 'ordnance', 'hazard', 'industrial', 'military', 'disposable', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed launch bay for ordnance pickups or status VFX',
    top_stack: 'Top center of blast cover lid for stacking gear or tactical markers',
    slot_1: 'Rear umbilical data/power coupling port for external field cables or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_tactical',
      options: ['olive_tactical', 'hazard_desert', 'cyber_specops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cellColumns: {
      type: 'number',
      group: 'proportion',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasLoadedMissiles: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical 4-Cell Pod',
      values: { colorway: 'olive_tactical', accentColor: '', cellColumns: 2, hasLoadedMissiles: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Spent Compact Rack',
      values: { colorway: 'hazard_desert', accentColor: '', cellColumns: 2, hasLoadedMissiles: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy 6-Cell Salvo Pod',
      values: { colorway: 'cyber_specops', accentColor: '', cellColumns: 3, hasLoadedMissiles: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Night Launcher',
      values: { colorway: 'cyber_specops', accentColor: '#00E5FF', cellColumns: 2, hasLoadedMissiles: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Expended 6-Cell Desert Rack',
      values: { colorway: 'hazard_desert', accentColor: '#FF9E2C', cellColumns: 3, hasLoadedMissiles: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'field_detonator_box',
    'spent_ordnance_canister',
    'hazard_barricade_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_tactical', 'hazard_desert', 'cyber_specops'], 'olive_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cellColumns = clampInt(options.cellColumns, 2, 3, 2);
  const hasLoadedMissiles = options.hasLoadedMissiles !== undefined ? Boolean(options.hasLoadedMissiles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cellColumns, hasLoadedMissiles, openAmount, nightMode, scale: scaleVal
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
    olive_tactical: { armor: '#4E5D46', frame: '#323842', hardware: '#D99B26', rubber: '#262A30', warhead: '#C93B4B', nose: '#EAE6DC', glow: '#FF9E2C' },
    hazard_desert:  { armor: '#B5986B', frame: '#383D46', hardware: '#E6B830', rubber: '#2B2926', warhead: '#C93B4B', nose: '#F2EFE6', glow: '#FF3B6B' },
    cyber_specops:  { armor: '#3B4A5E', frame: '#262B34', hardware: '#B8C4D0', rubber: '#1F2329', warhead: '#E66A2C', nose: '#DCE4EC', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_tactical;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const podW = (cellColumns === 3 ? 1.08 : 0.78) * S;
  const podH = 0.56 * S;
  const podD = 0.66 * S;
  const padH = 0.036 * S;
  const skidRailH = 0.064 * S;
  const skidH = padH + skidRailH;
  const wallT = 0.055 * S;
  const cavityD = podH * 0.78;
  const cavityFloorY = skidH + podH - cavityD;
  const lidH = 0.11 * S;
  const archH = 0.075 * S;
  const lidHingeY = skidH + podH;
  const lidHingeZ = -podD * 0.5;
  const innerW = podW - wallT * 2;
  const innerD = podD - wallT * 2;
  const rTube = 0.105 * S;
  const rTubeIn = 0.084 * S;
  const rMissile = 0.068 * S;
  const rBeacon = 0.034 * S;

  const L = strictLayout({
    S, cellColumns, podW, podH, podD, padH, skidRailH, skidH,
    wallT, cavityD, cavityFloorY, lidH, archH, lidHingeY, lidHingeZ,
    innerW, innerD, rTube, rTubeIn, rMissile, rBeacon
  });

  const smooth = roleProfile.smoothness || 2.55;
  const matArmor = makeMat('mat_rack_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.52, metalness: 0.24, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_rack_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matHardware = makeMat('mat_rack_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matWarhead = makeMat('mat_rack_warhead', 'cloth_accent', {
    color: pal.warhead, roughness: 0.34, metalness: 0.14
  });
  const matNose = makeMat('mat_rack_nose', 'secondary_trim', {
    color: pal.nose, roughness: 0.42, metalness: 0.08
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_armor) matByName.mat_rack_armor.color.set(p.armor);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_hardware) matByName.mat_rack_hardware.color.set(p.hardware);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_warhead) matByName.mat_rack_warhead.color.set(p.warhead);
    if (matByName.mat_rack_nose) matByName.mat_rack_nose.color.set(p.nose);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.60);
    }
  });

  const padGeo = makeRoundedBox(0.14 * S, L.padH, 0.14 * S, 0.012 * S, 1, 2.5);
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.skidRailH, L.podD + 0.08 * S, 0.014 * S, 2, smooth));
  const boltGeo = makeRoundedBox(0.032 * S, 0.020 * S, 0.032 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const railX = sx * (L.podW * 0.5 - 0.075 * S);
    const rail = markNamedPart(makeMesh(`rack_skid_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matFrame));
    rail.position.set(railX, L.padH + L.skidRailH * 0.5, 0);
    animGroup.add(rail);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_rubber_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
      foot.position.set(railX, L.padH * 0.5, sz * (L.podD * 0.5 - 0.04 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`rack_skid_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(railX, L.skidH + 0.004 * S, sz * (L.podD * 0.5 + 0.022 * S));
      animGroup.add(bolt);
    }
  }
  padGeo.dispose(); railGeo.dispose(); boltGeo.dispose();

  const crossGeo = makeRoundedBox(L.podW - 0.16 * S, L.skidRailH * 0.72, 0.075 * S, 0.010 * S, 1, smooth);
  for (const sz of [-1, 1]) {
    const cross = makeMesh(`rack_skid_cross_${sz > 0 ? 'f' : 'b'}`, crossGeo, matFrame);
    cross.position.set(0, L.padH + L.skidRailH * 0.5, sz * (L.podD * 0.34));
    animGroup.add(cross);
  }
  crossGeo.dispose();

  const podGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.podW, L.podH, L.podD, L.wallT, L.cavityD, 0.018 * S, { upAxis: '+y' }));
  const podMesh = markNamedPart(makeMesh('rack_pod_housing', podGeo, matArmor));
  podMesh.position.set(0, L.skidH + L.podH * 0.5, 0);
  animGroup.add(podMesh);
  podGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.podH + 0.016 * S, 0.068 * S, 0.012 * S, 1, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`rack_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matFrame);
      bumper.position.set(sx * (L.podW * 0.5 - 0.016 * S), L.skidH + L.podH * 0.5, sz * (L.podD * 0.5 - 0.016 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`rack_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.podW * 0.5 - 0.012 * S), L.skidH + L.podH * 0.84, sz * (L.podD * 0.5 + 0.016 * S));
      animGroup.add(rivet);
    }

    const handlePts = [
      [sx * (L.podW * 0.5 - 0.012 * S), L.skidH + L.podH * 0.48, -0.14 * S],
      [sx * (L.podW * 0.5 + 0.048 * S), L.skidH + L.podH * 0.48, -0.12 * S],
      [sx * (L.podW * 0.5 + 0.048 * S), L.skidH + L.podH * 0.48,  0.12 * S],
      [sx * (L.podW * 0.5 - 0.012 * S), L.skidH + L.podH * 0.48,  0.14 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.015 * S, 14, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh(`rack_carry_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matFrame)));
    handleGeo.dispose();
  }
  bumperGeo.dispose(); rivetGeo.dispose();

  const tubeH = L.lidHingeY - L.cavityFloorY - 0.012 * S;
  const tubeGeo = makeLatheProfile([
    [L.rTubeIn, 0],
    [L.rTube, 0],
    [L.rTube, tubeH - 0.024 * S],
    [L.rTube * 1.07, tubeH - 0.020 * S],
    [L.rTube * 1.07, tubeH],
    [L.rTubeIn, tubeH],
    [L.rTubeIn, 0.015 * S],
    [0, 0.015 * S],
    [0, 0]
  ], 16);

  const missileBodyH = tubeH + 0.056 * S;
  const missileGeo = makeLatheProfile([
    [0, 0.02 * S],
    [L.rMissile, 0.02 * S],
    [L.rMissile, missileBodyH - 0.11 * S],
    [L.rMissile * 0.94, missileBodyH - 0.095 * S],
    [L.rMissile * 0.88, missileBodyH - 0.070 * S],
    [L.rMissile * 0.56, missileBodyH - 0.024 * S],
    [L.rMissile * 0.24, missileBodyH - 0.004 * S],
    [0, missileBodyH]
  ], 14);
  const warheadBandGeo = makeLatheProfile([
    [L.rMissile * 0.89, missileBodyH - 0.072 * S],
    [L.rMissile * 1.03, missileBodyH - 0.072 * S],
    [L.rMissile * 1.03, missileBodyH - 0.112 * S],
    [L.rMissile * 0.90, missileBodyH - 0.112 * S]
  ], 14);
  const seekerGeo = new THREE.SphereGeometry(L.rMissile * 0.26, 10, 8);

  const pitchX = L.innerW / L.cellColumns;
  const pitchZ = L.innerD / 2;
  let cellIdx = 0;
  for (let cx = 0; cx < L.cellColumns; cx++) {
    for (let cz = 0; cz < 2; cz++) {
      cellIdx++;
      const cellX = -L.innerW * 0.5 + pitchX * (cx + 0.5);
      const cellZ = -L.innerD * 0.5 + pitchZ * (cz + 0.5);

      const tube = makeMesh(`rack_launch_tube_${cellIdx}`, tubeGeo, matFrame);
      tube.position.set(cellX, L.cavityFloorY, cellZ);
      animGroup.add(tube);

      if (hasLoadedMissiles) {
        const body = makeMesh(`rack_missile_body_${cellIdx}`, missileGeo, matNose);
        body.position.set(cellX, L.cavityFloorY, cellZ);
        const band = makeMesh(`rack_missile_warhead_${cellIdx}`, warheadBandGeo, matWarhead);
        band.position.set(cellX, L.cavityFloorY, cellZ);
        const seeker = makeMesh(`rack_missile_seeker_${cellIdx}`, seekerGeo, matGlow, false);
        seeker.position.set(cellX, L.cavityFloorY + missileBodyH - 0.006 * S, cellZ);
        animGroup.add(body, band, seeker);
      }
    }
  }
  tubeGeo.dispose(); missileGeo.dispose(); warheadBandGeo.dispose(); seekerGeo.dispose();

  const panelW = 0.28 * S;
  const panelH = 0.16 * S;
  const panelD = 0.044 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('rack_status_panel', panelGeo, matFrame));
  frontPanel.position.set(0, L.skidH + L.podH * 0.68, L.podD * 0.5 + panelD * 0.5 + 0.006 * S);
  animGroup.add(frontPanel);
  panelGeo.dispose();

  const ledBarGeo = makeRoundedBox(panelW * 0.68, 0.032 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('rack_arming_led', ledBarGeo, matGlow, false));
  ledBar.position.set(0, L.skidH + L.podH * 0.68, L.podD * 0.5 + 0.036 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const glassGeo = makeRoundedBox(panelW * 0.78, panelH * 0.64, 0.008 * S, 0.003 * S, 1, 2.4);
  const panelGlass = makeMesh('rack_status_glass', glassGeo, matGlass, false);
  panelGlass.position.set(0, L.skidH + L.podH * 0.68, L.podD * 0.5 + panelD + 0.003 * S);
  animGroup.add(panelGlass);
  glassGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.062 * S, 0.045 * S], [0.062 * S, 0.045 * S], [0.050 * S, -0.055 * S], [-0.050 * S, -0.055 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const frontClamp = markNamedPart(makeMesh('rack_front_latch_base', clampGeo, matHardware));
  frontClamp.position.set(0, L.lidHingeY - 0.042 * S, L.podD * 0.5 + 0.014 * S);
  animGroup.add(frontClamp);
  clampGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_rack_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2128';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B830';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 24 - 28, 38); ctx2d.lineTo(x - 28, 38);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6B830';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 44, w - 16, h - 52);
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(cellColumns === 3 ? 'DISP-M6 // JETTISON' : 'DISP-M4 // JETTISON', w * 0.5, h * 0.66, w - 36);
  }, { width: 512, height: 160, roughness: 0.44, metalness: 0.12 });
  mountSurfaceDecal('rack_front_hazard_stencil', podMesh, matHazardDecal, [L.podW * 0.68, 0.16 * S], {
    face: '+z',
    offsetUV: [0, -0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.64, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.5));
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`rack_rear_louver_${i + 1}`, louverGeo, matFrame);
    louver.position.set(0, L.skidH + 0.16 * S + i * 0.105 * S, -L.podD * 0.5 - 0.018 * S);
    louver.rotation.x = 0.42;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const portGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.036 * S], [0.040 * S, 0.042 * S], [0.040 * S, 0.068 * S], [0, 0.068 * S]
  ], 12);
  portGeo.rotateX(-Math.PI * 0.5);
  const rearPort = markNamedPart(makeMesh('rack_umbilical_port', portGeo, matHardware));
  rearPort.position.set(-L.podW * 0.24, L.skidH + 0.14 * S, -L.podD * 0.5);
  animGroup.add(rearPort);
  portGeo.dispose();

  const cablePts = [
    [-L.podW * 0.24, L.skidH + 0.14 * S, -L.podD * 0.5 - 0.045 * S],
    [-L.podW * 0.12, L.skidH + 0.09 * S, -L.podD * 0.5 - 0.068 * S],
    [ L.podW * 0.14, L.skidH + 0.11 * S, -L.podD * 0.5 - 0.055 * S],
    [ L.podW * 0.26, L.skidH + 0.16 * S, -L.podD * 0.5 + 0.010 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.016 * S, 12, 8, { capEnds: true });
  animGroup.add(makeMesh('rack_rear_conduit', cableGeo, matRubber));
  cableGeo.dispose();

  const hingeGeo = makeLatheProfile([[0, -0.055 * S], [0.026 * S, -0.055 * S], [0.026 * S, 0.055 * S], [0, 0.055 * S]], 10);
  hingeGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rack_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matHardware);
    knuckle.position.set(sx * L.podW * 0.28, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  const beaconBracketX = L.podW * 0.5 + 0.048 * S;
  const bracketGeo = makeRoundedBox(0.088 * S, 0.052 * S, 0.082 * S, 0.008 * S, 1, 2.5);
  const beaconBracket = makeMesh('rack_beacon_bracket', bracketGeo, matFrame);
  beaconBracket.position.set(L.podW * 0.5 + 0.028 * S, L.skidH + L.podH * 0.80, -0.14 * S);
  animGroup.add(beaconBracket);
  bracketGeo.dispose();

  const mast = makeStrutBetween(
    'rack_beacon_mast',
    [beaconBracketX, L.skidH + L.podH * 0.80, -0.14 * S],
    [beaconBracketX, L.lidHingeY + 0.16 * S, -0.14 * S],
    [0.016 * S, 0.012 * S],
    matFrame,
    { embed: 0.012 * S, parent: animGroup }
  );
  markNamedPart(mast);

  const beaconDome = markNamedPart(makeMesh('rack_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
  beaconDome.position.set(beaconBracketX, L.lidHingeY + 0.175 * S, -0.14 * S);
  animGroup.add(beaconDome);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.podW * 0.5 - 0.020 * S, L.skidH + L.podH * 0.62, 0.10 * S], {
    role: 'jettison_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.78, 0, 0] });
  const bossGeo = makeLatheProfile([[0, -0.026 * S], [0.034 * S, -0.026 * S], [0.034 * S, 0.026 * S], [0, 0.026 * S]], 10);
  bossGeo.rotateZ(Math.PI * 0.5);
  leverOffset.add(makeMesh('rack_lever_boss', bossGeo, matFrame));
  bossGeo.dispose();

  const leverArmGeo = makeRoundedBox(0.024 * S, 0.16 * S, 0.028 * S, 0.006 * S, 1, 2.5);
  const leverArm = makeMesh('rack_lever_arm', leverArmGeo, matHardware);
  leverArm.position.set(-0.022 * S, 0.075 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = makeRoundedBox(0.044 * S, 0.042 * S, 0.095 * S, 0.012 * S, 1, 2.4);
  const leverGrip = markNamedPart(makeMesh('rack_jettison_handle', gripGeo, matWarhead));
  leverGrip.position.set(-0.028 * S, 0.165 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(L.podW, L.podW * 0.96, L.lidH, L.podD, L.podD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.034 * S
  }));
  const lidMesh = markNamedPart(makeMesh('rack_blast_cover_lid', lidGeo, matArmor));
  lidMesh.position.set(0, L.lidH * 0.5, L.podD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064 * S, 0.068 * S, L.lidH + 0.016 * S, L.podD + 0.022 * S, L.podD + 0.024 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.podW * 0.28], [2, L.podW * 0.28]]) {
    const band = makeMesh(`rack_lid_rib_${bIdx}`, bandGeo, matFrame);
    band.position.set(bx, L.lidH * 0.5, L.podD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const lidHasp = makeMesh('rack_lid_hasp', haspGeo, matHardware);
  lidHasp.position.set(0, -0.010 * S, L.podD + 0.018 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const lugGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`rack_lid_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matHardware);
      lug.position.set(sx * (L.podW * 0.38), L.lidH + L.archH * 0.55, L.podD * 0.5 + sz * (L.podD * 0.34));
      lug.rotation.y = Math.PI * 0.5;
      lidOffset.add(lug);
    }
  }
  lugGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_rack_top_warning', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B830';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E6B830';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLAST COVER', w * 0.5, h * 0.36, w - 48);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('DISPOSABLE POD', w * 0.5, h * 0.70, w - 48);
  }, { width: 512, height: 224, roughness: 0.46, metalness: 0.10 });
  mountSurfaceDecal('rack_lid_top_stencil', lidMesh, matTopDecal, [L.podW * 0.42, L.podD * 0.36], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityD * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'projectile', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.podD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.podW * 0.24, L.skidH + 0.14 * S, -L.podD * 0.5 - 0.072 * S], [0, Math.PI, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_body',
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