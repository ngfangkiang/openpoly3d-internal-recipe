// Asset: alien_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'alien_crate',
  name: 'Alien Containment Crate',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway', 'emissive_signifier'],
  sceneTags: ['alien', 'scifi', 'crate', 'container', 'xenotech', 'prop', 'loot', 'exoplanet'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside alien crate containment bay for xeno-cores, crystals, or loot pickups',
    top_stack: 'Top center of closed lid for stacking smaller crates, scanners, or canisters',
    slot_1: 'Front-left containment cradle inside the crate cavity'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xeno_chitin',
      options: ['xeno_chitin', 'nebula_alloy', 'bio_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.76,
      max: 1.24,
      step: 0.06
    },
    hasSpecimenCore: {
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
      label: 'Xeno Chitin Crate',
      values: { colorway: 'xeno_chitin', accentColor: '', crateWidth: 0.98, hasSpecimenCore: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Pod',
      values: { colorway: 'nebula_alloy', accentColor: '', crateWidth: 0.76, hasSpecimenCore: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Bio-Obsidian Vault',
      values: { colorway: 'bio_obsidian', accentColor: '', crateWidth: 1.24, hasSpecimenCore: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Xeno-Core Night',
      values: { colorway: 'bio_obsidian', accentColor: '#00E5FF', crateWidth: 1.02, hasSpecimenCore: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Nebula Supply Crate',
      values: { colorway: 'nebula_alloy', accentColor: '#FF3B6B', crateWidth: 1.14, hasSpecimenCore: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'xeno_crystal_cluster',
    'alien_bio_canister',
    'exoplanet_beacon_pylon',
    'scifi_specimen_scanner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xeno_chitin', 'nebula_alloy', 'bio_obsidian'], 'xeno_chitin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.24, 0.98);
  const hasSpecimenCore = options.hasSpecimenCore !== undefined ? Boolean(options.hasSpecimenCore) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasSpecimenCore, openAmount, nightMode, scale: scaleVal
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
    xeno_chitin:  { shell: '#3B5B63', trim: '#8FA89B', metal: '#B8A27A', dark: '#2B323A', core: '#00E5FF', glass: '#8FD3F4' },
    nebula_alloy: { shell: '#4B4A73', trim: '#A3A8C8', metal: '#B8C4D0', dark: '#2A2D3B', core: '#FF3B6B', glass: '#9CE2FF' },
    bio_obsidian: { shell: '#363D47', trim: '#5E7A63', metal: '#D4A24C', dark: '#22272E', core: '#FF9E2C', glass: '#A8F0D8' }
  };
  const pal = PALETTES[colorway] || PALETTES.xeno_chitin;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.62 * S;
  const footH = 0.048 * S;
  const lidH = 0.12 * S;
  const archH = 0.13 * S;
  const wallT = 0.066 * S;
  const cavityDepth = baseH * 0.76;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothK = roleProfile.smoothness || 2.35;
  const rBolt = 0.012 * S;
  const rCell = 0.036 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, archH, wallT,
    cavityDepth, cavityFloorY, lidHingeY, lidHingeZ, smoothK, rBolt, rCell
  });

  const matShell = makeMat('mat_alien_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_alien_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'scales', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_alien_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_alien_gasket', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_alien_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_alien_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xeno_chitin;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_alien_shell) matByName.mat_alien_shell.color.set(p.shell);
    if (matByName.mat_alien_trim) matByName.mat_alien_trim.color.set(p.trim);
    if (matByName.mat_alien_metal) matByName.mat_alien_metal.color.set(p.metal);
    if (matByName.mat_alien_gasket) matByName.mat_alien_gasket.color.set(p.dark);
    if (matByName.mat_alien_glass) matByName.mat_alien_glass.color.set(p.glass);
    if (matByName.mat_alien_core) {
      matByName.mat_alien_core.color.set(cHex);
      setDayEmissive(matByName.mat_alien_core, cHex, 0.22);
      setNightEmissive(matByName.mat_alien_core, cHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, 0.026 * S, L.baseD * 0.82, 0.008 * S, 2, L.smoothK));
  const skidMesh = makeMesh('crate_under_skid', skidGeo, matDark);
  skidMesh.position.set(0, L.footH - 0.004 * S, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.footH, 0.13 * S, 0.014 * S, 2, L.smoothK, 0.86));
  const padGeo = makeRoundedBox(0.142 * S, 0.014 * S, 0.142 * S, 0.005 * S, 1, 2.8);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.016 * S, 0.068 * S, 0.014 * S, 2, L.smoothK, 0.94));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`crate_foot_${tag}`, footGeo, matMetal);
      foot.position.set(sx * (L.baseW * 0.5 - 0.068 * S), L.footH * 0.5 + 0.006 * S, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const pad = makeMesh(`crate_pad_${tag}`, padGeo, matDark);
      pad.position.set(sx * (L.baseW * 0.5 - 0.068 * S), 0.007 * S, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(pad);

      const corner = makeMesh(`crate_corner_${tag}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(corner);

      const boltTop = makeMesh(`crate_bolt_t_${tag}`, boltGeo, matMetal);
      boltTop.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.018 * S));
      animGroup.add(boltTop);

      const boltBot = makeMesh(`crate_bolt_b_${tag}`, boltGeo, matMetal);
      boltBot.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.18, sz * (L.baseD * 0.5 + 0.018 * S));
      animGroup.add(boltBot);
    }
  }
  footGeo.dispose(); padGeo.dispose(); cornerGeo.dispose(); boltGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH * 0.94, 0.026 * S, 0.009 * S, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`crate_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matTrim);
      rib.position.set(sx * L.baseW * 0.28, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const gasketFBGeo = makeRoundedBox(L.baseW - 0.02 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.8);
  const gasketLRGeo = makeRoundedBox(0.024 * S, 0.018 * S, L.baseD - 0.068 * S, 0.005 * S, 1, 2.8);
  for (const sz of [-1, 1]) {
    const g = makeMesh(`crate_gasket_${sz > 0 ? 'f' : 'b'}`, gasketFBGeo, matDark);
    g.position.set(0, L.lidHingeY + 0.004 * S, sz * (L.baseD * 0.5 - 0.028 * S));
    animGroup.add(g);
  }
  for (const sx of [-1, 1]) {
    const g = makeMesh(`crate_gasket_${sx > 0 ? 'l' : 'r'}`, gasketLRGeo, matDark);
    g.position.set(sx * (L.baseW * 0.5 - 0.028 * S), L.lidHingeY + 0.004 * S, 0);
    animGroup.add(g);
  }
  gasketFBGeo.dispose(); gasketLRGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const handlePts = [
    [0, 0, -0.095 * S],
    [0.052 * S, -0.012 * S, -0.082 * S],
    [0.058 * S, -0.018 * S, 0],
    [0.052 * S, -0.012 * S, 0.082 * S],
    [0, 0, 0.095 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 14, 8, { profile: 'round', capEnds: true });
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const ventGeo = makeRecessedPanel(0.024 * S, 0.11 * S, 0.22 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' });
    const vent = makeMesh(`crate_vent_${sideTag}`, ventGeo, matDark);
    vent.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.34, 0);
    animGroup.add(vent);
    ventGeo.dispose();

    for (const sz of [-1, 1]) {
      const boss = makeMesh(`crate_hboss_${sideTag}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matMetal);
      boss.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.72, sz * 0.095 * S);
      animGroup.add(boss);
    }

    const handle = markNamedPart(makeMesh(`crate_handle_${sideTag}`, handleGeo, matMetal));
    handle.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.72, 0);
    if (sx < 0) handle.rotation.y = Math.PI;
    animGroup.add(handle);
  }
  bossGeo.dispose(); handleGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.054 * S, 0.044 * S, 0.012 * S, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    const hk = makeMesh(`crate_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    hk.position.set(sx * L.baseW * 0.28, L.lidHingeY - 0.010 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(hk);
  }
  hingeKnuckleGeo.dispose();

  const cellProfile = [
    [0, 0], [L.rCell * 0.85, 0], [L.rCell, 0.016 * S],
    [L.rCell, 0.115 * S], [L.rCell * 0.82, 0.135 * S], [0, 0.135 * S]
  ];
  const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile(cellProfile, 12));
  const cellGlowGeo = makeLatheProfile([
    [0, 0.032 * S], [L.rCell * 1.04, 0.032 * S], [L.rCell * 1.04, 0.096 * S], [0, 0.096 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * 0.088 * S;
    const cy = L.footH + L.baseH * 0.24;
    const cz = L.lidHingeZ - L.rCell * 0.72;
    const cell = makeMesh(`crate_rear_cell_${tag}`, cellGeo, matMetal);
    cell.position.set(cx, cy, cz);
    animGroup.add(cell);

    const glow = makeMesh(`crate_rear_cell_glow_${tag}`, cellGlowGeo, matCore, false);
    glow.position.set(cx, cy, cz);
    animGroup.add(glow);

    makeStrutBetween(
      `crate_rear_pipe_${tag}`,
      [cx, cy + 0.068 * S, cz + 0.010 * S],
      [cx, cy + 0.068 * S, L.lidHingeZ + 0.022 * S],
      0.012 * S, matDark, { parent: animGroup }
    );
  }
  cellGeo.dispose(); cellGlowGeo.dispose();

  const lockPts = [
    [-0.082 * S, 0.056 * S], [0.082 * S, 0.056 * S],
    [0.096 * S, 0.0], [0.064 * S, -0.072 * S],
    [0, -0.096 * S], [-0.064 * S, -0.072 * S], [-0.096 * S, 0.0]
  ];
  const lockHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockPts, 0.028 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const lockHousing = markNamedPart(makeMesh('crate_bio_lock', lockHousingGeo, matMetal));
  lockHousing.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('crate_lock_core', lockGemGeo, matCore, false));
  lockGem.position.set(0, L.lidHingeY - 0.040 * S, L.baseD * 0.5 + 0.028 * S);
  lockGem.scale.set(1.15, 0.85, 0.65);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matGlyphDecal = makeCanvasDecal('mat_alien_glyph_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C252C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FA89B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.5);
    ctx2d.lineTo(w * 0.28, h * 0.26);
    ctx2d.lineTo(w * 0.38, h * 0.5);
    ctx2d.lineTo(w * 0.28, h * 0.74);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XENO-09', w * 0.44, h * 0.44, w * 0.46);
    ctx2d.fillStyle = '#8FA89B';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('BIO-CLASS IV', w * 0.44, h * 0.70, w * 0.46);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('crate_front_glyph', baseMesh, matGlyphDecal, [0.30 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (hasSpecimenCore) {
    const trayW = L.baseW - L.wallT * 2.25;
    const trayD = L.baseD - L.wallT * 2.25;
    const trayGeo = makeRoundedBox(trayW, 0.036 * S, trayD, 0.008 * S, 1, 2.6);
    const tray = markNamedPart(makeMesh('crate_containment_tray', trayGeo, matDark));
    tray.position.set(0, L.cavityFloorY + 0.018 * S, 0);
    animGroup.add(tray);
    trayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cavityFloorY + 0.036 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-180, 180] }
    }));

    const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.115 * S, 0.018 * S, 8, 18));
    const coreRing = makeMesh('crate_core_ring', ringGeo, matMetal);
    coreRing.rotation.x = Math.PI * 0.5;
    coreRing.position.set(0, 0.022 * S, 0);
    corePivot.add(coreRing);
    ringGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const spires = [
      [0, 0.135 * S, 0, 0.85, 2.15, 0.85, 0.06, 0.2, -0.05],
      [-0.072 * S, 0.095 * S, 0.036 * S, 0.62, 1.48, 0.62, 0.28, 0.8, 0.32],
      [0.074 * S, 0.090 * S, -0.032 * S, 0.58, 1.42, 0.58, -0.24, 1.4, -0.30]
    ];
    for (const [idx, sp] of spires.entries()) {
      const crystal = makeMesh(`crate_xeno_crystal_${idx + 1}`, spireGeo, matCore, false);
      crystal.position.set(sp[0], sp[1], sp[2]);
      crystal.scale.set(sp[3], sp[4], sp[5]);
      crystal.rotation.set(sp[6], sp[7], sp[8]);
      corePivot.add(crystal);
    }
    spireGeo.dispose();

    const vialCapGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.038 * S, 0.018 * S], [0.032 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const vialGlassGeo = makeLatheProfile([
      [0, 0.028 * S], [0.030 * S, 0.028 * S], [0.030 * S, 0.128 * S], [0, 0.128 * S]
    ], 12);
    const vialCoreGeo = makeLatheProfile([
      [0, 0.038 * S], [0.018 * S, 0.038 * S], [0.018 * S, 0.118 * S], [0, 0.118 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const vx = sx * Math.min(trayW * 0.34, 0.26 * S);
      const vz = 0.02 * S;
      const capB = makeMesh(`crate_vial_cap_b_${tag}`, vialCapGeo, matMetal);
      capB.position.set(vx, L.cavityFloorY + 0.034 * S, vz);
      animGroup.add(capB);

      const capT = makeMesh(`crate_vial_cap_t_${tag}`, vialCapGeo, matMetal);
      capT.position.set(vx, L.cavityFloorY + 0.156 * S, vz);
      animGroup.add(capT);

      const vCore = makeMesh(`crate_vial_core_${tag}`, vialCoreGeo, matCore, false);
      vCore.position.set(vx, L.cavityFloorY + 0.034 * S, vz);
      animGroup.add(vCore);

      const vGlass = makeMesh(`crate_vial_glass_${tag}`, vialGlassGeo, matGlass, false);
      vGlass.position.set(vx, L.cavityFloorY + 0.034 * S, vz);
      animGroup.add(vGlass);
    }
    vialCapGeo.dispose(); vialGlassGeo.dispose(); vialCoreGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.072 * S, L.lidH + 0.016 * S,
    L.baseD + 0.024 * S, L.baseD * 0.96 + 0.026 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const band = makeMesh(`crate_lid_band_${bIdx + 1}`, lidBandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const skylightW = Math.min(L.baseW * 0.38, 0.38 * S);
  const skylightD = L.baseD * 0.34;
  const skylightFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    skylightW, 0.036 * S, skylightD, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }
  ));
  const skylightFrame = markNamedPart(makeMesh('crate_lid_viewport_frame', skylightFrameGeo, matMetal));
  skylightFrame.position.set(0, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(skylightFrame);
  skylightFrameGeo.dispose();

  const skylightGlassGeo = makeRoundedBox(skylightW - 0.056 * S, 0.010 * S, skylightD - 0.056 * S, 0.003 * S, 1, 2.4);
  const skylightGlass = makeMesh('crate_lid_viewport_glass', skylightGlassGeo, matGlass, false);
  skylightGlass.position.set(0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(skylightGlass);
  skylightGlassGeo.dispose();

  const stripGeo = makeRoundedBox(0.018 * S, 0.012 * S, skylightD * 0.72, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`crate_lid_glow_${sx > 0 ? 'l' : 'r'}`, stripGeo, matCore, false);
    strip.position.set(sx * (skylightW * 0.5 + 0.026 * S), L.lidH + L.archH - 0.010 * S, L.baseD * 0.5);
    lidOffset.add(strip);
  }
  stripGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.092 * S, 0.028 * S, 0.009 * S, 2, L.smoothK));
  const hasp = markNamedPart(makeMesh('crate_lid_clasp', haspGeo, matMetal));
  hasp.position.set(0, 0.002 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.cavityFloorY + 0.055 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_alien_crate_body',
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