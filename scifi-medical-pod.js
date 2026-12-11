// Asset: scifi_medical_pod | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'scifi_medical_pod',
  name: 'Sci-Fi Medical Pod',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_canopy', 'medical_recovery', 'customizable_colorway'],
  sceneTags: ['scifi', 'medical', 'pod', 'cryopod', 'hospital', 'clinic', 'healing', 'bed', 'capsule'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Contoured patient cradle center for lying or recovering characters',
    interior_socket: 'Inside pod chamber for medical scanner drones, stasis props, or status VFX',
    top_stack: 'Top crown of hinged canopy shell for status beacons or holo projectors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'orbital_titanium', 'emergency_med']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podLength: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.80,
      max: 2.40,
      step: 0.10
    },
    hasBioMonitor: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Stasis Pod',
      values: { colorway: 'clinical_white', accentColor: '', podLength: 2.10, hasBioMonitor: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Pod',
      values: { colorway: 'orbital_titanium', accentColor: '', podLength: 1.80, hasBioMonitor: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Emergency Trauma Pod',
      values: { colorway: 'emergency_med', accentColor: '', podLength: 2.40, hasBioMonitor: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Cryo Active',
      values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', podLength: 2.10, hasBioMonitor: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Bio-Bed',
      values: { colorway: 'clinical_white', accentColor: '#3FB950', podLength: 2.20, hasBioMonitor: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'scifi_med_scanner_cart',
    'cryo_bio_canister_rack',
    'holographic_vital_monitor',
    'sterile_surgical_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'orbital_titanium', 'emergency_med'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podLength = clamp(options.podLength, 1.80, 2.40, 2.10);
  const hasBioMonitor = options.hasBioMonitor !== undefined ? Boolean(options.hasBioMonitor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, podLength, hasBioMonitor, openAmount, nightMode, scale: S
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
    clinical_white:   { shell: '#E9EFF5', frame: '#3C4654', steel: '#B8C4D0', pad: '#2C6E7A', rubber: '#282E36', glow: '#00E5FF' },
    orbital_titanium: { shell: '#6F7C8C', frame: '#2A313C', steel: '#C2CDD8', pad: '#384B66', rubber: '#1F242B', glow: '#38BDF8' },
    emergency_med:    { shell: '#EEF2F6', frame: '#B8333D', steel: '#C4CED8', pad: '#334155', rubber: '#262B33', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const podW = podLength * S;
  const podD = 1.04 * S;
  const footH = 0.06 * S;
  const baseH = 0.46 * S;
  const rimY = footH + baseH;
  const mattressTopY = footH + baseH * 0.86;
  const lidH = 0.19 * S;
  const archH = 0.24 * S;
  const lidHingeY = rimY;
  const lidHingeZ = -podD * 0.46;
  const drawerW = Math.min(0.62 * S, podW * 0.30);
  const drawerH = 0.14 * S;
  const drawerD = 0.46 * S;
  const drawerStroke = 0.28 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, podW, podD, footH, baseH, rimY, mattressTopY,
    lidH, archH, lidHingeY, lidHingeZ,
    drawerW, drawerH, drawerD, drawerStroke, smooth
  });

  const matShell = makeMat('mat_pod_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.36, metalness: 0.06, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_pod_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.48, metalness: 0.34, hdrMetalness: 0.65
  });
  const matSteel = makeMat('mat_pod_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPad = makeMat('mat_pod_mattress', 'cloth_accent', {
    color: pal.pad, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_pod_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: '#9EE2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'outer'
  });
  const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pod_shell) matByName.mat_pod_shell.color.set(p.shell);
    if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
    if (matByName.mat_pod_steel) matByName.mat_pod_steel.color.set(p.steel);
    if (matByName.mat_pod_mattress) matByName.mat_pod_mattress.color.set(p.pad);
    if (matByName.mat_pod_rubber) matByName.mat_pod_rubber.color.set(p.rubber);
    if (matByName.mat_pod_glow) {
      matByName.mat_pod_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pod_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_pod_glow, gHex, 1.45);
    }
  });

  const basePlinth = markNamedPart(makeMesh(
    'pod_floor_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.90, L.footH, L.podD * 0.88, 0.016 * S, 2, L.smooth, 0.96)),
    matFrame
  ));
  basePlinth.position.set(0, L.footH * 0.5, 0);
  animGroup.add(basePlinth);

  const padFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.footH * 0.92, 0.18 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const padFoot = makeMesh(`pod_stabilizer_${fTag}`, padFootGeo, matRubber);
      padFoot.position.set(sx * (L.podW * 0.42), L.footH * 0.46, sz * (L.podD * 0.42));
      animGroup.add(padFoot);
    }
  }
  padFootGeo.dispose();

  const tubGeo = makeRecessedPanel(L.podW, L.baseH, L.podD, 0.095 * S, L.baseH * 0.62, 0.024 * S, { upAxis: '+y' });
  const baseChassis = markNamedPart(makeMesh('pod_base_chassis', tubGeo, matShell));
  baseChassis.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseChassis);
  tubGeo.dispose();

  for (const sx of [-1, 1]) {
    const endCap = makeMesh(
      `pod_end_bumper_${sx > 0 ? 'foot' : 'head'}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.baseH * 0.72, L.podD * 0.80, 0.018 * S, 2, L.smooth)),
      matFrame
    );
    endCap.position.set(sx * (L.podW * 0.5 + 0.012 * S), L.footH + L.baseH * 0.46, 0);
    animGroup.add(endCap);
  }

  const coamingTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.96, 0.024 * S, 0.048 * S, 0.008 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`pod_rim_rail_${sz > 0 ? 'front' : 'rear'}`, coamingTrimGeo, matSteel);
    rail.position.set(0, L.rimY - 0.004 * S, sz * (L.podD * 0.5 - 0.042 * S));
    animGroup.add(rail);
  }
  coamingTrimGeo.dispose();

  const innerW = L.podW - 0.24 * S;
  const innerD = L.podD - 0.26 * S;
  const cradleFloorY = L.footH + L.baseH * 0.42;

  const torsoPad = markNamedPart(makeMesh(
    'pod_mattress_torso',
    makeRoundedBox(innerW * 0.50, 0.11 * S, innerD * 0.86, 0.032 * S, 2, 2.3),
    matPad
  ));
  torsoPad.position.set(-innerW * 0.06, cradleFloorY + 0.095 * S, 0);
  animGroup.add(torsoPad);

  const legPad = makeMesh(
    'pod_mattress_legs',
    makeRoundedBox(innerW * 0.34, 0.095 * S, innerD * 0.80, 0.028 * S, 2, 2.3),
    matPad
  );
  legPad.position.set(innerW * 0.31, cradleFloorY + 0.088 * S, 0);
  animGroup.add(legPad);

  const headPillow = markNamedPart(makeMesh(
    'pod_headrest_pillow',
    makeRoundedBox(innerW * 0.20, 0.125 * S, innerD * 0.62, 0.036 * S, 2, 2.2),
    matPad
  ));
  headPillow.position.set(-innerW * 0.38, cradleFloorY + 0.115 * S, 0);
  headPillow.rotation.z = -0.14;
  animGroup.add(headPillow);

  const bolsterGeo = makeRoundedBox(innerW * 0.62, 0.085 * S, 0.075 * S, 0.022 * S, 2, 2.3);
  for (const sz of [-1, 1]) {
    const bolster = makeMesh(`pod_side_bolster_${sz > 0 ? 'f' : 'b'}`, bolsterGeo, matFrame);
    bolster.position.set(0, cradleFloorY + 0.095 * S, sz * (innerD * 0.44));
    animGroup.add(bolster);
  }
  bolsterGeo.dispose();

  const scanArchPts = [];
  for (let i = 0; i <= 10; i++) {
    const ang = -Math.PI * 0.42 + (i / 10) * Math.PI * 0.84;
    scanArchPts.push([
      -innerW * 0.34,
      L.rimY - 0.02 * S + Math.cos(ang) * 0.22 * S,
      Math.sin(ang) * (innerD * 0.46)
    ]);
  }
  const cranialArch = markNamedPart(makeMesh(
    'pod_cranial_scanner_arch',
    makeTaperedTube(scanArchPts, 0.022 * S, 16, 8, { profile: 'd_trim', normalHint: [1, 0, 0] }),
    matSteel
  ));
  animGroup.add(cranialArch);

  const scannerNodeGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const [nIdx, ny, nz] of [[1, 0.19, 0], [2, 0.13, -0.22], [3, 0.13, 0.22]]) {
    const sNode = makeMesh(`pod_scanner_led_${nIdx}`, scannerNodeGeo, matGlow, false);
    sNode.position.set(-innerW * 0.32, L.rimY - 0.02 * S + ny * S, nz * S);
    animGroup.add(sNode);
  }
  scannerNodeGeo.dispose();

  const frontStatusStrip = makeMesh(
    'pod_front_status_led',
    makeRoundedBox(L.podW * 0.72, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.4),
    matGlow,
    false
  );
  frontStatusStrip.position.set(0, L.footH + L.baseH * 0.84, L.podD * 0.5 + 0.008 * S);
  animGroup.add(frontStatusStrip);

  const frontPanelBezel = markNamedPart(makeMesh(
    'pod_front_control_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.22 * S, 0.032 * S, 0.010 * S, 2, L.smooth)),
    matFrame
  ));
  frontPanelBezel.position.set(-L.podW * 0.22, L.footH + L.baseH * 0.42, L.podD * 0.5 + 0.012 * S);
  animGroup.add(frontPanelBezel);

  const matFrontDecal = makeCanvasDecal('mat_pod_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MED-POD MK.IV // STASIS', 24, 46, w - 48);
    ctx2d.strokeStyle = '#22C55E';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(24, 132);
    ctx2d.lineTo(118, 132);
    ctx2d.lineTo(142, 86);
    ctx2d.lineTo(168, 168);
    ctx2d.lineTo(192, 110);
    ctx2d.lineTo(212, 132);
    ctx2d.lineTo(340, 132);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('O2: 99%   HR: 72 BPM', 24, 212, w - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(365, 86, 118, 36);
    ctx2d.fillStyle = '#0B1220';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('READY', 386, 112, 92);
  }, {
    width: 512, height: 256, roughness: 0.20, metalness: 0.05, transparent: false,
    dayEmissive: '#1E3A5F', dayEmissiveIntensity: 0.25,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('pod_front_screen_decal', frontPanelBezel, matFrontDecal, [0.43 * S, 0.175 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [L.podW * 0.22, L.footH + L.baseH * 0.36, L.podD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount * 0.65
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    pos: [0, 0, openAmount * 0.65 * L.drawerStroke]
  });

  const drawerBox = markNamedPart(makeMesh(
    'pod_supply_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' }),
    matFrame
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh(
    'pod_supply_drawer_face',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.028 * S, 0.008 * S, 2, L.smooth)),
    matShell
  );
  drawerFace.position.set(0, 0, 0.014 * S);
  const drawerPull = makeMesh(
    'pod_supply_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.38, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
    matSteel
  );
  drawerPull.position.set(0, 0.012 * S, 0.036 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull);

  const vialGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.075 * S], [0.014 * S, 0.095 * S], [0, 0.095 * S]], 10);
  for (const [vIdx, vx] of [[1, -0.09], [2, 0.09]]) {
    const vial = makeMesh(`pod_med_vial_${vIdx}`, vialGeo, matGlow, false);
    vial.position.set(vx * S, -L.drawerH * 0.30, -L.drawerD * 0.45);
    drawerOff.add(vial);
  }
  vialGeo.dispose();

  const rearServiceBay = markNamedPart(makeMesh(
    'pod_rear_service_bay',
    makeRecessedPanel(L.podW * 0.68, L.baseH * 0.62, 0.055 * S, 0.032 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }),
    matFrame
  ));
  rearServiceBay.position.set(0, L.footH + L.baseH * 0.46, -L.podD * 0.5 - 0.008 * S);
  animGroup.add(rearServiceBay);

  const louverGeo = makeRoundedBox(L.podW * 0.36, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`pod_rear_louver_${i + 1}`, louverGeo, matSteel);
    slat.position.set(-L.podW * 0.12, L.footH + L.baseH * (0.31 + i * 0.095), -L.podD * 0.5 - 0.018 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const portGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.045 * S], [0.032 * S, 0.058 * S], [0, 0.058 * S]], 12);
  for (const [pIdx, px] of [[1, L.podW * 0.17], [2, L.podW * 0.25]]) {
    const port = makeMesh(`pod_rear_port_${pIdx}`, portGeo, matSteel);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(px, L.footH + L.baseH * 0.46, -L.podD * 0.5 - 0.006 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_pod_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F59E0B';
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CAUTION // CRYO MANIFOLD', 14, 18, w - 28);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('PRESSURE: 4.2 BAR', 16, 68, w - 32);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('SERVICE ACCESS ONLY', 16, 102, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12, transparent: false });
  mountSurfaceDecal('pod_rear_warning_decal', rearServiceBay, matRearDecal, [0.34 * S, 0.16 * S], {
    face: '-z',
    offsetUV: [L.podW * 0.20, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.25, 0, 0]
  });

  const canopyW = L.podW * 0.94;
  const canopyD = L.podD * 0.92;
  const canopyGlassGeo = makeVaultedChestBox(canopyW, canopyW * 0.90, L.lidH, canopyD, canopyD * 0.88, L.archH, {
    hollow: true, wallThickness: 0.022 * S
  });
  const canopyGlass = markNamedPart(makeMesh('pod_canopy_glass', canopyGlassGeo, matGlass, false));
  canopyGlass.position.set(0, L.lidH * 0.5, canopyD * 0.5);
  lidOffset.add(canopyGlass);
  canopyGlassGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.085 * S, 0.078 * S, L.lidH + 0.016 * S, canopyD + 0.028 * S, canopyD * 0.88 + 0.028 * S, L.archH + 0.016 * S, {
    hollow: true, wallThickness: 0.026 * S
  }));
  for (const [rIdx, rx] of [[1, -canopyW * 0.44], [2, -canopyW * 0.12], [3, canopyW * 0.44]]) {
    const rib = makeMesh(`pod_canopy_rib_${rIdx}`, ribGeo, matShell);
    rib.position.set(rx, L.lidH * 0.5, canopyD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const canopyLatch = markNamedPart(makeMesh(
    'pod_canopy_front_latch',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.044 * S, 0.042 * S, 0.010 * S, 2, L.smooth)),
    matSteel
  ));
  canopyLatch.position.set(0, 0.022 * S, canopyD + 0.016 * S);
  lidOffset.add(canopyLatch);

  const canopyHandleLed = makeMesh(
    'pod_canopy_latch_led',
    makeRoundedBox(0.18 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4),
    matGlow,
    false
  );
  canopyHandleLed.position.set(0, 0.022 * S, canopyD + 0.036 * S);
  lidOffset.add(canopyHandleLed);

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.056 * S, 0.068 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const hTag = sx > 0 ? 'l' : 'r';
    const knuckle = makeMesh(`pod_rear_hinge_${hTag}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(sx * (canopyW * 0.36), L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);

    buildTelescopingPiston(
      `canopy_piston_${hTag}`,
      animGroup,
      [sx * (canopyW * 0.45), L.footH + L.baseH * 0.68, L.lidHingeZ + 0.14 * S],
      lidOffset,
      [sx * (canopyW * 0.45), L.lidH * 0.46, 0.34 * S],
      [0.018 * S, 0.011 * S],
      { cylinder: matFrame, rod: matSteel },
      { embed: 0.016 * S, maxExtensionMeters: 0.62 * S, shadow: true }
    );
  }
  hingeKnuckleGeo.dispose();

  if (hasBioMonitor) {
    const colX = -L.podW * 0.5 - 0.11 * S;
    const colZ = -L.podD * 0.24;

    const standFoot = markNamedPart(makeMesh(
      'pod_monitor_stand_foot',
      bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.05 * S, 0.24 * S, 0.014 * S, 2, L.smooth)),
      matFrame
    ));
    standFoot.position.set(colX, 0.025 * S, colZ);
    animGroup.add(standFoot);

    makeStrutBetween('pod_monitor_column', [colX, 0.03 * S, colZ], [colX, 1.18 * S, colZ], [0.032 * S, 0.026 * S], matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('pod_monitor_tie_low', [colX, 0.24 * S, colZ], [-L.podW * 0.46, 0.24 * S, colZ], 0.020 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('pod_monitor_tie_high', [colX, 0.44 * S, colZ], [-L.podW * 0.46, 0.44 * S, colZ], 0.020 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('pod_monitor_boom', [colX, 1.16 * S, colZ], [colX + 0.06 * S, 1.24 * S, colZ + 0.22 * S], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

    const monitorHousing = markNamedPart(makeMesh(
      'pod_bio_monitor_housing',
      bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.30 * S, 0.044 * S, 0.014 * S, 2, L.smooth)),
      matFrame
    ));
    monitorHousing.position.set(colX + 0.06 * S, 1.26 * S, colZ + 0.25 * S);
    monitorHousing.rotation.set(-0.12, 0.42, 0);
    animGroup.add(monitorHousing);

    const matMonitorDecal = makeCanvasDecal('mat_pod_monitor_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#07131E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#0EA5E9';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#38BDF8';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('BIO-TELEMETRY // LIVE', 24, 48, w - 48);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(24, 150);
      ctx2d.lineTo(120, 150);
      ctx2d.lineTo(148, 86);
      ctx2d.lineTo(176, 206);
      ctx2d.lineTo(206, 120);
      ctx2d.lineTo(234, 150);
      ctx2d.lineTo(350, 150);
      ctx2d.stroke();
      ctx2d.fillStyle = '#22C55E';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText('NEURAL: NOMINAL', 24, 248, 280);
      ctx2d.fillStyle = '#F8FAFC';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText('TEMP: 36.6 C', 24, 286, 260);
      ctx2d.fillStyle = '#1E293B';
      ctx2d.fillRect(374, 82, 110, 200);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.fillRect(386, 128, 86, 142);
    }, {
      width: 512, height: 320, roughness: 0.16, metalness: 0.05, transparent: false,
      dayEmissive: '#0C4A6E', dayEmissiveIntensity: 0.30,
      nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('pod_bio_monitor_screen', monitorHousing, matMonitorDecal, [0.40 * S, 0.24 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const canRack = makeMesh(
      'pod_canister_bracket',
      bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.04 * S, 0.26 * S, 0.008 * S, 1, 2.5)),
      matSteel
    );
    canRack.position.set(colX, 0.72 * S, colZ + 0.02 * S);
    animGroup.add(canRack);

    const rCanister = 0.042 * S;
    const canGlassGeo = makeLatheProfile([[0, 0], [rCanister, 0], [rCanister, 0.24 * S], [rCanister * 0.72, 0.27 * S], [0, 0.27 * S]], 12);
    const canCoreGeo = makeLatheProfile([[0, 0.02 * S], [rCanister * 0.74, 0.02 * S], [rCanister * 0.74, 0.20 * S], [0, 0.20 * S]], 10);
    const canCapGeo = makeLatheProfile([[0, 0], [rCanister * 1.06, 0], [rCanister * 1.06, 0.032 * S], [0, 0.032 * S]], 12);

    for (const [cIdx, czOff] of [[1, -0.065], [2, 0.065]]) {
      const cz = colZ + 0.02 * S + czOff * S;
      const cGlass = makeMesh(`pod_bio_canister_${cIdx}`, canGlassGeo, matGlass, false);
      cGlass.position.set(colX, 0.73 * S, cz);
      const cCore = makeMesh(`pod_bio_fluid_${cIdx}`, canCoreGeo, matGlow, false);
      cCore.position.set(colX, 0.73 * S, cz);
      const cCap = makeMesh(`pod_bio_cap_${cIdx}`, canCapGeo, matSteel);
      cCap.position.set(colX, 0.99 * S, cz);
      animGroup.add(cGlass, cCore, cCap);
    }
    canGlassGeo.dispose(); canCoreGeo.dispose(); canCapGeo.dispose();

    const hosePts = [
      [colX, 0.72 * S, colZ + 0.02 * S],
      [colX + 0.02 * S, 0.56 * S, colZ + 0.08 * S],
      [-L.podW * 0.52, 0.42 * S, colZ + 0.14 * S],
      [-L.podW * 0.46, 0.42 * S, colZ + 0.14 * S]
    ];
    const bioHose = makeMesh(
      'pod_bio_supply_hose',
      makeTaperedTube(hosePts, 0.012 * S, 12, 8, { profile: 'round' }),
      matRubber
    );
    animGroup.add(bioHose);
  }

  addSocket('seat_point', animGroup, [0, L.mattressTopY, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.mattressTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, canopyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseChassis, {
    name: 'col_pod_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_pod_canopy',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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