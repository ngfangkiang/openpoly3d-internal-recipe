// Asset: tactical_gun_safe_locker | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_gun_safe_locker',
  name: 'Tactical Gun Safe Locker',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'weapon_storage', 'customizable_colorway'],
  sceneTags: ['tactical', 'safe', 'locker', 'armory', 'military', 'security', 'weapon_rack', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Main armored interior cavity anchor for tactical gear or loot drops',
    slot_1: 'Left vertical rifle rack bay inside the safe cavity',
    slot_2: 'Right vertical rifle rack bay inside the safe cavity',
    slot_3: 'Upper tactical ammo shelf bay inside the safe cavity',
    top_stack: 'Armored top roof deck for stacking ammo crates, radios, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'stealth_graphite', 'desert_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lockerHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.68,
      min: 1.45,
      max: 1.95,
      step: 0.05
    },
    hasInternalLoadout: {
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
      label: 'Olive Drab Armory Safe',
      values: { colorway: 'olive_drab', accentColor: '', lockerHeight: 1.68, hasInternalLoadout: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Vault',
      values: { colorway: 'stealth_graphite', accentColor: '', lockerHeight: 1.45, hasInternalLoadout: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Desert Heavy Armory',
      values: { colorway: 'desert_tan', accentColor: '', lockerHeight: 1.95, hasInternalLoadout: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ops Biometric Vault',
      values: { colorway: 'stealth_graphite', accentColor: '#00E5FF', lockerHeight: 1.75, hasInternalLoadout: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Empty Recon Locker',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', lockerHeight: 1.60, hasInternalLoadout: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'biometric_keycard_terminal',
    'armory_weapon_workbench',
    'heavy_padlock_chain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'stealth_graphite', 'desert_tan'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lockerHeight = clamp(options.lockerHeight, 1.45, 1.95, 1.68);
  const hasInternalLoadout = options.hasInternalLoadout !== undefined ? Boolean(options.hasInternalLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, lockerHeight, hasInternalLoadout, openAmount, nightMode, scale: scaleVal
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
    olive_drab:       { body: '#4A5745', trim: '#2A2F33', steel: '#9AA6B2', brass: '#D4A24C', felt: '#333A36', stock: '#5C4330', glow: '#38E87A' },
    stealth_graphite: { body: '#3B424D', trim: '#22262C', steel: '#B0BCC8', brass: '#C99A48', felt: '#2C313A', stock: '#453830', glow: '#00E5FF' },
    desert_tan:       { body: '#9B8767', trim: '#3A352E', steel: '#A8B2BC', brass: '#DFAA4A', felt: '#463F36', stock: '#66482D', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = 0.86 * S;
  const bodyH = lockerHeight * S;
  const bodyD = 0.62 * S;
  const plinthH = 0.085 * S;
  const footH = 0.028 * S;
  const wallThick = 0.068 * S;
  const recessDepth = bodyD - wallThick;
  const innerW = bodyW - wallThick * 2;
  const innerH = bodyH - wallThick * 2;
  const doorW = bodyW - 0.076 * S;
  const doorH = bodyH - 0.084 * S;
  const doorThick = 0.064 * S;
  const doorCenterY = plinthH + bodyH * 0.5;
  const doorHingeX = -doorW * 0.5 - 0.016 * S;
  const doorHingeZ = bodyD * 0.5 + 0.005 * S;
  const topDeckY = plinthH + bodyH + 0.024 * S;
  const drawerH = 0.17 * S;
  const drawerW = innerW - 0.024 * S;
  const drawerD = recessDepth - 0.055 * S;
  const drawerY = plinthH + wallThick + drawerH * 0.5 + 0.008 * S;
  const shelfY = plinthH + bodyH * 0.74;
  const rackRailY = plinthH + bodyH * 0.50;
  const sm = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, plinthH, footH, wallThick, recessDepth,
    innerW, innerH, doorW, doorH, doorThick, doorCenterY, doorHingeX, doorHingeZ,
    topDeckY, drawerH, drawerW, drawerD, drawerY, shelfY, rackRailY, sm
  });

  const matBody = makeMat('mat_safe_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.56,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_safe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_safe_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_safe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFelt = makeMat('mat_safe_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matStock = makeMat('mat_safe_stock', 'wood_natural', {
    color: pal.stock, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_safe_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matGlow = makeMat('mat_safe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matKeypadDecal = makeCanvasDecal('mat_safe_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14191F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4856';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#0D2622';
    ctx2d.fillRect(20, 18, w - 40, 54);
    ctx2d.fillStyle = '#38E87A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMED // OK', w * 0.5, 45, w - 56);
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        const bx = 26 + col * 72;
        const by = 88 + row * 38;
        ctx2d.fillStyle = row === 3 && col === 2 ? '#C93B4B' : '#2C3540';
        ctx2d.fillRect(bx, by, 58, 28);
        ctx2d.strokeStyle = '#5D6B7A';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(bx, by, 58, 28);
        ctx2d.fillStyle = '#DDE6EE';
        ctx2d.font = 'bold 16px sans-serif';
        const lbl = row < 3 ? String(row * 3 + col + 1) : (col === 0 ? '*' : col === 1 ? '0' : '#');
        ctx2d.fillText(lbl, bx + 29, by + 15, 48);
      }
    }
  }, {
    width: 256, height: 256, roughness: 0.24, metalness: 0.12, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_safe_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0B43B';
    for (let i = 0; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(12 + i * 42, 8);
      ctx2d.lineTo(32 + i * 42, 8);
      ctx2d.lineTo(22 + i * 42, 26);
      ctx2d.lineTo(2 + i * 42, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#DDE6EE';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 34, w - 16, h - 42);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY // SEC-04', w * 0.5, 68, w - 36);
    ctx2d.fillStyle = '#E0B43B';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CLASS IV BALLISTIC VAULT', w * 0.5, 102, w - 36);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_safe_body) matByName.mat_safe_body.color.set(p.body);
    if (matByName.mat_safe_trim) matByName.mat_safe_trim.color.set(p.trim);
    if (matByName.mat_safe_steel) matByName.mat_safe_steel.color.set(p.steel);
    if (matByName.mat_safe_brass) matByName.mat_safe_brass.color.set(p.brass);
    if (matByName.mat_safe_felt) matByName.mat_safe_felt.color.set(p.felt);
    if (matByName.mat_safe_stock) matByName.mat_safe_stock.color.set(p.stock);
    if (matByName.mat_safe_glow) {
      matByName.mat_safe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_safe_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_safe_glow, gHex, 1.45);
    }
    if (matByName.mat_safe_keypad_decal) {
      setDayEmissive(matByName.mat_safe_keypad_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_safe_keypad_decal, gHex, 0.55);
    }
  });

  // 1. Primary Plinth, Anchor Feet & Hollow Armored Cabinet Body
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036 * S, L.plinthH - L.footH * 0.4, L.bodyD + 0.036 * S, 0.016 * S, 2, L.sm));
  const plinthMesh = markNamedPart(makeMesh('safe_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH * 0.5 + (L.plinthH - L.footH * 0.4) * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.008 * S, 1, 2.8));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.bodyH - 0.03 * S, 0.058 * S, 0.014 * S, 2, L.sm));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`safe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const guard = makeMesh(`safe_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matTrim);
      guard.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.plinthH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.012 * S));
      animGroup.add(guard);

      for (const ry of [0.16, 0.50, 0.84]) {
        const riv = makeMesh(`safe_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${Math.round(ry * 100)}`, rivetGeo, matSteel);
        riv.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), L.plinthH + L.bodyH * ry, sz * (L.bodyD * 0.5 - 0.014 * S));
        animGroup.add(riv);
      }
    }
  }
  footGeo.dispose(); cornerGuardGeo.dispose(); rivetGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.recessDepth, 0.020 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('safe_cabinet_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.plinthH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Top Armored Cap, Tie-Down Lugs, Security Beacon & Stub Antenna
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.05 * S, 0.030 * S, L.bodyD - 0.05 * S, 0.012 * S, 2, L.sm));
  const topCap = markNamedPart(makeMesh('safe_top_cap', topCapGeo, matTrim));
  topCap.position.set(0, L.plinthH + L.bodyH + 0.010 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const lugGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 12, Math.PI);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`safe_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matSteel);
    lug.position.set(sx * (L.bodyW * 0.36), L.topDeckY - 0.004 * S, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.048 * S, 0.024 * S], [0.038 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  const beaconBase = markNamedPart(makeMesh('safe_beacon_base', beaconBaseGeo, matTrim));
  beaconBase.position.set(L.bodyW * 0.27, L.topDeckY - 0.004 * S, -L.bodyD * 0.22);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.044 * S, 10);
  const beaconCore = makeMesh('safe_beacon_core', beaconCoreGeo, matGlow, false);
  beaconCore.position.set(L.bodyW * 0.27, L.topDeckY + 0.044 * S, -L.bodyD * 0.22);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0.036 * S, 0], [0.035 * S, 0.038 * S], [0.026 * S, 0.062 * S], [0.012 * S, 0.072 * S], [0, 0.074 * S]
  ], 12);
  const beaconDome = makeMesh('safe_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(L.bodyW * 0.27, L.topDeckY + 0.022 * S, -L.bodyD * 0.22);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const antMountGeo = new THREE.CylinderGeometry(0.022 * S, 0.028 * S, 0.036 * S, 10);
  const antMount = makeMesh('safe_antenna_mount', antMountGeo, matSteel);
  antMount.position.set(-L.bodyW * 0.30, L.topDeckY + 0.012 * S, -L.bodyD * 0.24);
  animGroup.add(antMount);
  antMountGeo.dispose();

  const antMastGeo = new THREE.CylinderGeometry(0.005 * S, 0.011 * S, 0.24 * S, 8);
  const antMast = markNamedPart(makeMesh('safe_comm_antenna', antMastGeo, matTrim));
  antMast.position.set(-L.bodyW * 0.30, L.topDeckY + 0.14 * S, -L.bodyD * 0.24);
  animGroup.add(antMast);
  antMastGeo.dispose();

  // Side Armor Ribs & Recessed Side Grab Handles
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.bodyH * 0.62, L.bodyD * 0.56, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sPlate = makeMesh(`safe_side_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matBody);
    sPlate.position.set(sx * (L.bodyW * 0.5 + 0.005 * S), L.plinthH + L.bodyH * 0.52, 0);
    animGroup.add(sPlate);

    const handlePts = [
      [sx * (L.bodyW * 0.5 + 0.006 * S), L.plinthH + L.bodyH * 0.66, -0.095 * S],
      [sx * (L.bodyW * 0.5 + 0.044 * S), L.plinthH + L.bodyH * 0.66, -0.082 * S],
      [sx * (L.bodyW * 0.5 + 0.044 * S), L.plinthH + L.bodyH * 0.66, 0.082 * S],
      [sx * (L.bodyW * 0.5 + 0.006 * S), L.plinthH + L.bodyH * 0.66, 0.095 * S]
    ];
    const sideHandleGeo = makeTaperedTube(handlePts, 0.011 * S, 10, 8, { profile: 'round' });
    const sideHandle = makeMesh(`safe_side_handle_${sx > 0 ? 'l' : 'r'}`, sideHandleGeo, matSteel);
    animGroup.add(sideHandle);
    sideHandleGeo.dispose();
  }
  sidePlateGeo.dispose();

  // Rear (-Z) Back-3/4 Polish: Armored Service Hatch, Louvers, Conduit Box & Cable
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.66, L.bodyH * 0.42, 0.022 * S, 0.010 * S, 1, 2.8));
  const rearHatch = markNamedPart(makeMesh('safe_rear_service_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.plinthH + L.bodyH * 0.34, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.bodyH * 0.84, 0.024 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rRib = makeMesh(`safe_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matBody);
    rRib.position.set(sx * L.bodyW * 0.36, L.plinthH + L.bodyH * 0.5, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.48, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`safe_rear_louver_${i + 1}`, louverGeo, matSteel);
    lv.position.set(0, L.plinthH + L.bodyH * (0.70 + i * 0.048), -L.bodyD * 0.5 - 0.008 * S);
    lv.rotation.x = 0.28;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.045 * S, 0.008 * S, 1, 2.8));
  const jBox = makeMesh('safe_rear_conduit_box', jBoxGeo, matSteel);
  jBox.position.set(-L.bodyW * 0.18, L.plinthH + L.bodyH * 0.28, -L.bodyD * 0.5 - 0.024 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-L.bodyW * 0.18, L.plinthH + L.bodyH * 0.22, -L.bodyD * 0.5 - 0.032 * S],
    [-L.bodyW * 0.14, L.plinthH + L.bodyH * 0.12, -L.bodyD * 0.5 - 0.056 * S],
    [-L.bodyW * 0.04, L.plinthH + L.bodyH * 0.08, -L.bodyD * 0.5 - 0.036 * S],
    [0.02 * S, L.plinthH + L.bodyH * 0.08, -L.bodyD * 0.5 + 0.005 * S]
  ], 0.010 * S, 10, 8, { profile: 'round' });
  const cableMesh = makeMesh('safe_rear_power_cable', cableGeo, matTrim);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 2. Interior Felt Lining, Upper Ammo Shelf, Rifle Rack & Overhead LED Strip
  const backFeltGeo = makeRoundedBox(L.innerW - 0.016 * S, L.innerH - 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const backFelt = makeMesh('safe_interior_felt', backFeltGeo, matFelt);
  backFelt.position.set(0, L.plinthH + L.bodyH * 0.5, -L.bodyD * 0.5 + L.wallThick + 0.012 * S);
  animGroup.add(backFelt);
  backFeltGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012 * S, 0.028 * S, L.recessDepth - 0.045 * S, 0.006 * S, 1, 2.8));
  const shelfMesh = markNamedPart(makeMesh('safe_upper_shelf', shelfGeo, matTrim));
  shelfMesh.position.set(0, L.shelfY, -L.bodyD * 0.5 + L.wallThick + (L.recessDepth - 0.045 * S) * 0.5 + 0.012 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const rackRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.018 * S, 0.046 * S, 0.085 * S, 0.008 * S, 1, 2.5));
  const rackRail = makeMesh('safe_rifle_rack_rail', rackRailGeo, matFelt);
  rackRail.position.set(0, L.rackRailY, -L.bodyD * 0.5 + L.wallThick + 0.056 * S);
  animGroup.add(rackRail);
  rackRailGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.innerW * 0.72, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  const ledStrip = makeMesh('safe_interior_led', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, L.plinthH + L.bodyH - L.wallThick - 0.010 * S, L.bodyD * 0.5 - 0.085 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 3. Lower Sliding Tactical Drawer (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ammo_pivot', animGroup, [0, L.drawerY, 0.02 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.28 * S] },
    defaultOpenRatio: openAmount * 0.5
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * 0.14 * S] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('safe_lower_drawer', drawerBoxGeo, matTrim));
  drawerBox.position.set(0, 0, -L.bodyD * 0.5 + L.wallThick + L.drawerD * 0.5 + 0.005 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const drawerPull = makeMesh('safe_drawer_pull', drawerPullGeo, matSteel);
  drawerPull.position.set(0, 0.012 * S, -L.bodyD * 0.5 + L.wallThick + L.drawerD + 0.018 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  // 4. Optional Internal Loadout (Rifles, Ammo Boxes & Sidearm)
  if (hasInternalLoadout) {
    const rifleBaseY = L.drawerY + L.drawerH * 0.5 + 0.012 * S;
    const rifleZ = -L.bodyD * 0.5 + L.wallThick + 0.115 * S;
    const rifleSpanH = Math.min(0.86 * S, L.shelfY - rifleBaseY - 0.06 * S);

    for (const [rIdx, rx] of [[1, -L.innerW * 0.26], [2, L.innerW * 0.26]]) {
      const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, rifleSpanH * 0.28, 0.095 * S, 0.010 * S, 1, 2.6));
      const stock = makeMesh(`safe_rifle_${rIdx}_stock`, stockGeo, matStock);
      stock.position.set(rx, rifleBaseY + rifleSpanH * 0.14, rifleZ);
      animGroup.add(stock);
      stockGeo.dispose();

      const recvGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, rifleSpanH * 0.30, 0.088 * S, 0.009 * S, 1, 2.8));
      const recv = markNamedPart(makeMesh(`safe_rifle_${rIdx}_receiver`, recvGeo, matTrim));
      recv.position.set(rx, rifleBaseY + rifleSpanH * 0.41, rifleZ + 0.006 * S);
      animGroup.add(recv);
      recvGeo.dispose();

      const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.13 * S, 0.056 * S, 0.007 * S, 1, 2.6));
      const mag = makeMesh(`safe_rifle_${rIdx}_mag`, magGeo, matSteel);
      mag.position.set(rx, rifleBaseY + rifleSpanH * 0.44, rifleZ + 0.072 * S);
      mag.rotation.x = 0.26;
      animGroup.add(mag);
      magGeo.dispose();

      const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, rifleSpanH * 0.26, 0.054 * S, 0.008 * S, 1, 2.6));
      const hg = makeMesh(`safe_rifle_${rIdx}_handguard`, hgGeo, matBody);
      hg.position.set(rx, rifleBaseY + rifleSpanH * 0.67, rifleZ + 0.004 * S);
      animGroup.add(hg);
      hgGeo.dispose();

      const barrelGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, rifleSpanH * 0.34, 8);
      const barrel = makeMesh(`safe_rifle_${rIdx}_barrel`, barrelGeo, matSteel);
      barrel.position.set(rx, rifleBaseY + rifleSpanH * 0.85, rifleZ + 0.004 * S);
      animGroup.add(barrel);
      barrelGeo.dispose();

      const opticGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.14 * S, 8);
      const optic = makeMesh(`safe_rifle_${rIdx}_optic`, opticGeo, matBrass);
      optic.position.set(rx, rifleBaseY + rifleSpanH * 0.44, rifleZ - 0.054 * S);
      animGroup.add(optic);
      opticGeo.dispose();
    }

    const ammoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.15 * S, 0.16 * S, 0.010 * S, 1, 2.8));
    const ammoLatchGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.018 * S, 0.004 * S, 1, 2.8);
    for (const [aIdx, ax, az] of [[1, -L.innerW * 0.24, 0.0], [2, L.innerW * 0.22, -0.02 * S]]) {
      const boxYaw = (rand() - 0.5) * 0.14;
      const aBox = markNamedPart(makeMesh(`safe_ammo_box_${aIdx}`, ammoGeo, aIdx === 1 ? matBody : matStock));
      aBox.position.set(ax, L.shelfY + 0.088 * S, az);
      aBox.rotation.y = boxYaw;
      animGroup.add(aBox);

      const aLatch = makeMesh(`safe_ammo_latch_${aIdx}`, ammoLatchGeo, matBrass);
      aLatch.position.set(ax, L.shelfY + 0.105 * S, az + 0.082 * S);
      aLatch.rotation.y = boxYaw;
      animGroup.add(aLatch);
    }
    ammoGeo.dispose(); ammoLatchGeo.dispose();

    const pistolSlideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.036 * S, 0.030 * S, 0.006 * S, 1, 2.8));
    const pistolSlide = makeMesh('safe_drawer_sidearm', pistolSlideGeo, matSteel);
    pistolSlide.position.set(-0.06 * S, -0.02 * S, -L.bodyD * 0.5 + L.wallThick + L.drawerD * 0.52);
    pistolSlide.rotation.y = 0.22;
    drawerOffset.add(pistolSlide);
    pistolSlideGeo.dispose();
  }

  // 5. Armored Vault Door (door_l_pivot) + 3-Spoke Wheel (wheel_handle_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.75, 0] });

  const doorCenterX = L.doorW * 0.5 + 0.016 * S;
  const doorCenterZ = L.doorThick * 0.5;
  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.018 * S, 2, L.sm));
  const doorSlab = markNamedPart(makeMesh('safe_vault_door', doorSlabGeo, matBody));
  doorSlab.position.set(doorCenterX, 0, doorCenterZ);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  const innerSealGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.022 * S, L.innerH - 0.022 * S, 0.026 * S, 0.010 * S, 1, 2.8));
  const innerSeal = makeMesh('safe_door_fire_seal', innerSealGeo, matTrim);
  innerSeal.position.set(doorCenterX, 0, -0.012 * S);
  doorOffset.add(innerSeal);
  innerSealGeo.dispose();

  const doorBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.11 * S, L.doorH - 0.13 * S, 0.016 * S, 0.012 * S, 2, L.sm));
  const doorBezel = makeMesh('safe_door_armor_plate', doorBezelGeo, matTrim);
  doorBezel.position.set(doorCenterX, 0, L.doorThick + 0.004 * S);
  doorOffset.add(doorBezel);
  doorBezelGeo.dispose();

  // External Heavy Barrel Hinges & Locking Bolts
  const hingeGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.11 * S, 10);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.044 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  for (const [hIdx, hy] of [[1, L.doorH * 0.34], [2, 0], [3, -L.doorH * 0.34]]) {
    const knuckle = makeMesh(`safe_hinge_knuckle_${hIdx}`, hingeGeo, matSteel);
    knuckle.position.set(0, hy, 0.004 * S);
    doorOffset.add(knuckle);

    const strap = makeMesh(`safe_hinge_strap_${hIdx}`, hingeStrapGeo, matSteel);
    strap.position.set(0.044 * S, hy, L.doorThick + 0.006 * S);
    doorOffset.add(strap);
  }
  hingeGeo.dispose(); hingeStrapGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.056 * S, 10);
  for (const [bIdx, by] of [[1, L.doorH * 0.28], [2, 0], [3, -L.doorH * 0.28]]) {
    const bolt = makeMesh(`safe_locking_bolt_${bIdx}`, boltGeo, matSteel);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.position.set(doorCenterX + L.doorW * 0.5 + 0.018 * S, by, 0.010 * S);
    doorOffset.add(bolt);
  }
  boltGeo.dispose();

  // Inner Door MOLLE Organizer Pouches
  const pouchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.18 * S, 0.048 * S, 0.010 * S, 1, 2.5));
  for (const [pIdx, px] of [[1, -0.11 * S], [2, 0.11 * S]]) {
    const pouch = makeMesh(`safe_door_pouch_${pIdx}`, pouchGeo, matFelt);
    pouch.position.set(doorCenterX + px, -L.doorH * 0.14, -0.042 * S);
    doorOffset.add(pouch);
  }
  pouchGeo.dispose();

  // Electronic Biometric Keypad Housing + LCD Decal + Status LED
  const kpBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.22 * S, 0.036 * S, 0.010 * S, 1, 2.8));
  const kpBox = markNamedPart(makeMesh('safe_biometric_keypad', kpBoxGeo, matSteel));
  kpBox.position.set(doorCenterX + 0.02 * S, L.doorH * 0.22, L.doorThick + 0.024 * S);
  doorOffset.add(kpBox);
  kpBoxGeo.dispose();

  mountSurfaceDecal('safe_keypad_screen_decal', kpBox, matKeypadDecal, [0.155 * S, 0.175 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  const statusLedGeo = makeRoundedBox(0.15 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const statusLed = makeMesh('safe_door_status_led', statusLedGeo, matGlow, false);
  statusLed.position.set(doorCenterX + 0.02 * S, L.doorH * 0.22 + 0.125 * S, L.doorThick + 0.022 * S);
  doorOffset.add(statusLed);
  statusLedGeo.dispose();

  mountSurfaceDecal('safe_door_stencil_decal', doorBezel, matStencilDecal, [0.42 * S, 0.18 * S], {
    face: '+z',
    offsetUV: [0, -L.doorH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 3-Spoke Vault Locking Wheel (wheel_handle_pivot)
  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_handle_pivot', doorOffset, [doorCenterX + 0.02 * S, -L.doorH * 0.02, L.doorThick + 0.036 * S], {
    role: 'vault_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] },
    defaultOpenRatio: openAmount
  }));
  const wheelOffset = makeOffsetGroup(wheelPivot, 'wheel_turn_offset', { rot: [0, 0, openAmount * 1.25] });

  const hubGeo = makeLatheProfile([
    [0, -0.026 * S], [0.056 * S, -0.026 * S], [0.062 * S, 0.010 * S],
    [0.048 * S, 0.036 * S], [0.032 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const hubMesh = markNamedPart(makeMesh('safe_vault_wheel_hub', hubGeo, matSteel));
  hubMesh.rotation.x = Math.PI * 0.5;
  wheelOffset.add(hubMesh);
  hubGeo.dispose();

  const hubCapGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.012 * S, 12);
  const hubCap = makeMesh('safe_vault_wheel_cap', hubCapGeo, matBrass);
  hubCap.rotation.x = Math.PI * 0.5;
  hubCap.position.set(0, 0, 0.044 * S);
  wheelOffset.add(hubCap);
  hubCapGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
    const sx = Math.cos(ang) * 0.145 * S;
    const sy = Math.sin(ang) * 0.145 * S;
    makeStrutBetween(`safe_wheel_spoke_${i + 1}`, [0, 0, 0.018 * S], [sx, sy, 0.032 * S], [0.013 * S, 0.011 * S], matSteel, {
      embed: 0.012 * S, radialSeg: 8, parent: wheelOffset
    });
    const knob = makeMesh(`safe_wheel_knob_${i + 1}`, knobGeo, matTrim);
    knob.position.set(sx, sy, 0.032 * S);
    wheelOffset.add(knob);
  }
  knobGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.bodyH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.26, L.rackRailY, -0.06 * S], [0, 0, 0], {
    accepts: ['weapon_ranged', 'weapon_melee', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.26, L.rackRailY, -0.06 * S], [0, 0, 0], {
    accepts: ['weapon_ranged', 'weapon_melee', 'prop_small']
  });
  addSocket('slot_3', animGroup, [0, L.shelfY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_safe_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_safe_door',
    type: 'box',
    parentNode: doorOffset,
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