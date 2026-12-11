// Asset: veterancy_upgrade_crate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical RTS veterancy upgrade crate with hollow armored cavity, hinged vaulted lid, and glowing rank core.

export const meta = {
  id: 'veterancy_upgrade_crate',
  name: 'Veterancy Upgrade Crate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'powerup_trigger', 'customizable_colorway'],
  sceneTags: ['rts', 'military', 'veterancy', 'upgrade', 'crate', 'supply', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for veterancy cores, modules, or glowing pickup VFX',
    top_stack: 'Top crown of the armored lid for stacking beacons, ammo packs, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_tactical',
      options: ['olive_tactical', 'elite_gold', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.68,
      max: 1.10,
      step: 0.04
    },
    hasUpgradeCore: {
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
      label: 'Tactical Olive Crate',
      values: { colorway: 'olive_tactical', accentColor: '', crateWidth: 0.84, hasUpgradeCore: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Case',
      values: { colorway: 'olive_tactical', accentColor: '', crateWidth: 0.68, hasUpgradeCore: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Command Elite Coffer',
      values: { colorway: 'elite_gold', accentColor: '', crateWidth: 1.10, hasUpgradeCore: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Drop',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', crateWidth: 0.88, hasUpgradeCore: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Reserve Supply',
      values: { colorway: 'elite_gold', accentColor: '#FF9E2C', crateWidth: 1.00, hasUpgradeCore: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'field_repair_supply_crate',
    'tactical_beacon_pylon',
    'ammo_resupply_locker',
    'airdrop_parachute_pod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_tactical', 'elite_gold', 'cyber_cobalt'], 'olive_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.68, 1.10, 0.84);
  const hasUpgradeCore = options.hasUpgradeCore !== undefined ? Boolean(options.hasUpgradeCore) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasUpgradeCore, openAmount, nightMode, scale: scaleVal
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
    olive_tactical: { primary: '#4D5F3E', frame: '#323942', brass: '#E0AC44', liner: '#262B32', core: '#FF9E2C', decalBg: '#2A3323' },
    elite_gold:     { primary: '#3A4352', frame: '#232830', brass: '#F0BC46', liner: '#3A2329', core: '#FFD147', decalBg: '#1E242E' },
    cyber_cobalt:   { primary: '#2D4E78', frame: '#232B38', brass: '#C4D2E0', liner: '#1C222D', core: '#00E5FF', decalBg: '#1A2B42' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_tactical;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.58 * S;
  const wallT = 0.052 * S;
  const skidH = 0.044 * S;
  const lidH = 0.115 * S;
  const archH = 0.075 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityDepth = baseH * 0.76;
  const cavityFloorY = skidH + baseH - cavityDepth;
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const rBolt = 0.011 * S;
  const rCanister = 0.036 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, skidH, lidH, archH,
    lidHingeY, lidHingeZ, cavityDepth, cavityFloorY, smoothVal, rBolt, rCanister
  });

  const matCase = makeMat('mat_vet_case', 'primary_surface', {
    color: pal.primary,
    roughness: 0.74,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_vet_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.44,
    metalness: 0.46,
    hdrMetalness: 0.80,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_vet_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matLiner = makeMat('mat_vet_liner', 'cloth_accent', {
    color: pal.liner,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCore = makeMat('mat_vet_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_vet_glass', 'glass_clear', {
    color: '#AEE6FF',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_vet_case) matByName.mat_vet_case.color.set(p.primary);
    if (matByName.mat_vet_frame) matByName.mat_vet_frame.color.set(p.frame);
    if (matByName.mat_vet_brass) matByName.mat_vet_brass.color.set(p.brass);
    if (matByName.mat_vet_liner) matByName.mat_vet_liner.color.set(p.liner);
    if (matByName.mat_vet_core) {
      matByName.mat_vet_core.color.set(cHex);
      setDayEmissive(matByName.mat_vet_core, cHex, 0.28);
      setNightEmissive(matByName.mat_vet_core, cHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matCase));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.skidH + 0.012 * S, L.baseD + 0.024 * S, 0.012 * S, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matFrame);
    skid.position.set(sx * (L.baseW * 0.5 - 0.085 * S), L.skidH * 0.5 + 0.004 * S, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const ribFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const rib = makeMesh(`crate_rib_${sz > 0 ? 'f' : 'b'}`, ribFrontGeo, matFrame);
    rib.position.set(0, L.skidH + L.baseH * 0.24, sz * (L.baseD * 0.5 + 0.006 * S));
    animGroup.add(rib);
  }
  ribFrontGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.016 * S, 0.068 * S, 0.012 * S, 2, L.smoothVal));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`crate_corner_${tag}`, cornerGeo, matFrame);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(bumper);

      for (const [bIdx, byFrac] of [[1, 0.22], [2, 0.78]]) {
        const bolt = makeMesh(`crate_bolt_${tag}_${bIdx}`, boltGeo, matBrass);
        bolt.position.set(
          sx * (L.baseW * 0.5 - 0.014 * S),
          L.skidH + L.baseH * byFrac,
          sz * (L.baseD * 0.5 + 0.016 * S)
        );
        animGroup.add(bolt);
      }
    }

    const sideSign = sx > 0 ? 'l' : 'r';
    const gripPts = [
      [sx * (L.baseW * 0.5 - 0.006 * S), L.skidH + L.baseH * 0.62, -0.09 * S],
      [sx * (L.baseW * 0.5 + 0.036 * S), L.skidH + L.baseH * 0.62, -0.08 * S],
      [sx * (L.baseW * 0.5 + 0.044 * S), L.skidH + L.baseH * 0.44, -0.06 * S],
      [sx * (L.baseW * 0.5 + 0.044 * S), L.skidH + L.baseH * 0.44, 0.06 * S],
      [sx * (L.baseW * 0.5 + 0.036 * S), L.skidH + L.baseH * 0.62, 0.08 * S],
      [sx * (L.baseW * 0.5 - 0.006 * S), L.skidH + L.baseH * 0.62, 0.09 * S]
    ];
    const handleGeo = makeTaperedTube(gripPts, 0.013 * S, 16, 8, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`crate_handle_${sideSign}`, handleGeo, matFrame));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  cornerGeo.dispose();
  boltGeo.dispose();

  const claspBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.105 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const clasp = markNamedPart(makeMesh(`crate_clasp_${sx > 0 ? 'l' : 'r'}`, claspBaseGeo, matBrass));
    clasp.position.set(sx * (L.baseW * 0.28), L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(clasp);
  }
  claspBaseGeo.dispose();

  const shieldPts = [
    [-0.072 * S, 0.052 * S],
    [0.072 * S, 0.052 * S],
    [0.062 * S, -0.035 * S],
    [0, -0.074 * S],
    [-0.062 * S, -0.035 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const frontShield = markNamedPart(makeMesh('crate_front_emblem', shieldGeo, matBrass));
  frontShield.position.set(0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(frontShield);
  shieldGeo.dispose();

  const ledGeo = makeRoundedBox(0.076 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const statusLed = markNamedPart(makeMesh('crate_status_led', ledGeo, matCore, false));
  statusLed.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.095 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const barrel = makeMesh(`crate_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass);
    barrel.position.set(sx * (L.baseW * 0.28), L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const diagPortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const diagPort = makeMesh('crate_rear_port', diagPortGeo, matFrame);
  diagPort.position.set(0, L.skidH + L.baseH * 0.56, L.lidHingeZ - 0.008 * S);
  animGroup.add(diagPort);
  diagPortGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_vet_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AC44';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E0AC44';
    for (let i = 0; i < 3; i++) {
      const yOff = 26 + i * 16;
      ctx2d.beginPath();
      ctx2d.moveTo(22, yOff + 10);
      ctx2d.lineTo(42, yOff);
      ctx2d.lineTo(62, yOff + 10);
      ctx2d.lineTo(62, yOff + 18);
      ctx2d.lineTo(42, yOff + 8);
      ctx2d.lineTo(22, yOff + 18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('VET-UPG III', 76, h * 0.38, w - 92);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#E0AC44';
    ctx2d.fillText('RANK BOOST', 76, h * 0.68, w - 92);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [0.24 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_vet_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E0AC44';
    ctx2d.fillRect(14, 14, w - 28, 14);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('SPEC // V-03', w * 0.5, h * 0.64, w - 28);
  }, { width: 256, height: 96, roughness: 0.48, metalness: 0.20 });

  mountSurfaceDecal('crate_rear_stencil', baseMesh, matRearPlate, [0.22 * S, 0.075 * S], {
    face: '-z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const foamW = L.baseW - L.wallT * 2 - 0.016 * S;
  const foamD = L.baseD - L.wallT * 2 - 0.016 * S;
  const foamH = 0.042 * S;
  const foamGeo = makeRoundedBox(foamW, foamH, foamD, 0.008 * S, 1, 2.4);
  const foamMesh = markNamedPart(makeMesh('crate_foam_liner', foamGeo, matLiner));
  foamMesh.position.set(0, L.cavityFloorY + foamH * 0.5, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  if (hasUpgradeCore) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cavityFloorY + foamH + 0.075 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
    }));

    const cradleGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.105 * S, 0.018 * S],
      [0.088 * S, 0.042 * S],
      [0.062 * S, 0.048 * S],
      [0, 0.048 * S]
    ], 16);
    const cradleMesh = markNamedPart(makeMesh('crate_core_cradle', cradleGeo, matFrame));
    cradleMesh.position.set(0, L.cavityFloorY + foamH - 0.008 * S, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
      const rad = i % 2 === 0 ? 0.095 * S : 0.046 * S;
      starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.036 * S, 0.008 * S, {
      axis: 'z', bevelSegments: 1
    }));
    const starCore = markNamedPart(makeMesh('veterancy_star_core', starGeo, matCore, false));
    starCore.position.set(0, 0.038 * S, 0);
    corePivot.add(starCore);
    starGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.102 * S, 0.011 * S, 8, 20);
    const coreRing = makeMesh('veterancy_core_ring', ringGeo, matBrass);
    coreRing.rotation.x = Math.PI * 0.5;
    coreRing.position.set(0, -0.012 * S, 0);
    corePivot.add(coreRing);
    ringGeo.dispose();

    const canisterGeo = makeLatheProfile([
      [0, 0],
      [L.rCanister, 0],
      [L.rCanister, 0.145 * S],
      [L.rCanister * 0.72, 0.165 * S],
      [0, 0.165 * S]
    ], 12);
    const capBandGeo = new THREE.CylinderGeometry(L.rCanister * 1.06, L.rCanister * 1.06, 0.022 * S, 12);
    for (const sx of [-1, 1]) {
      const cx = sx * Math.min(foamW * 0.34, 0.24 * S);
      const canister = makeMesh(`crate_boost_canister_${sx > 0 ? 'l' : 'r'}`, canisterGeo, matBrass);
      canister.rotation.x = Math.PI * 0.5;
      canister.position.set(cx, L.cavityFloorY + foamH + L.rCanister * 0.78, -0.082 * S);
      animGroup.add(canister);

      const band = makeMesh(`crate_canister_glow_${sx > 0 ? 'l' : 'r'}`, capBandGeo, matCore, false);
      band.rotation.x = Math.PI * 0.5;
      band.position.set(cx, L.cavityFloorY + foamH + L.rCanister * 0.78, 0);
      animGroup.add(band);
    }
    canisterGeo.dispose();
    capBandGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.94, L.archH, {
    hollow: true,
    wallThickness: 0.034 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matCase));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S, L.baseD + 0.022 * S, L.baseD * 0.94 + 0.022 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const strap = makeMesh(`crate_lid_strap_${bIdx}`, lidStrapGeo, matFrame);
    strap.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const lidCatch = makeMesh(`crate_lid_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matBrass);
    lidCatch.position.set(sx * (L.baseW * 0.28), 0.028 * S, L.baseD + 0.012 * S);
    lidOffset.add(lidCatch);
  }
  catchGeo.dispose();

  const chevPts = [
    [-0.115 * S, -0.022 * S],
    [0, 0.044 * S],
    [0.115 * S, -0.022 * S],
    [0.115 * S, -0.056 * S],
    [0, 0.010 * S],
    [-0.115 * S, -0.056 * S]
  ];
  const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPts, 0.018 * S, 0.004 * S, {
    axis: 'y', bevelSegments: 1
  }));
  const lidCrownY = L.lidH + L.archH;
  for (const [cIdx, czOff] of [[1, -0.055 * S], [2, 0.010 * S], [3, 0.075 * S]]) {
    const chev = markNamedPart(makeMesh(`lid_chevron_${cIdx}`, chevGeo, matBrass));
    chev.position.set(0, lidCrownY + 0.002 * S, L.baseD * 0.5 + czOff);
    lidOffset.add(chev);
  }
  chevGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.048 * S, 0.018 * S],
    [0.036 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 14);
  const beaconBase = markNamedPart(makeMesh('lid_beacon_base', beaconBaseGeo, matFrame));
  beaconBase.position.set(0, lidCrownY - 0.006 * S, L.baseD * 0.5 - 0.145 * S);
  lidOffset.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconGlowGeo = new THREE.CylinderGeometry(0.030 * S, 0.032 * S, 0.016 * S, 12);
  const beaconGlow = makeMesh('lid_beacon_core', beaconGlowGeo, matCore, false);
  beaconGlow.position.set(0, lidCrownY + 0.020 * S, L.baseD * 0.5 - 0.145 * S);
  lidOffset.add(beaconGlow);
  beaconGlowGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(0.038 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const beaconDome = makeMesh('lid_beacon_lens', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, lidCrownY + 0.014 * S, L.baseD * 0.5 - 0.145 * S);
  lidOffset.add(beaconDome);
  beaconDomeGeo.dispose();

  const tieRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tie = makeMesh(`lid_tie_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tieRingGeo, matBrass);
      tie.rotation.x = Math.PI * 0.5;
      tie.position.set(sx * (L.baseW * 0.39), L.lidH + L.archH * 0.42, L.baseD * 0.5 + sz * (L.baseD * 0.34));
      lidOffset.add(tie);
    }
  }
  tieRingGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + foamH + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidCrownY + 0.018 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_veterancy_crate_body',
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