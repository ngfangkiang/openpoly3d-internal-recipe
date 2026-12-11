// Asset: metal_scifi_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial sci-fi metal cargo crate with hollow recessed hull, vaulted hinged lid,
// biometric mag-lock, hazard stencils, side grab handles, and removable energy cells.

export const meta = {
  id: 'metal_scifi_crate',
  name: 'Metal Sci-Fi Crate',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['scifi', 'crate', 'metal', 'cargo', 'industrial', 'container', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate bay for energy cells, loot pickups, or status VFX',
    top_stack: 'Top center of hinged lid for stacking smaller crates, canisters, or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'titanium_hazard',
      options: ['titanium_hazard', 'orbital_white', 'stealth_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.80,
      max: 1.30,
      step: 0.05
    },
    hasEnergyCells: {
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
      label: 'Titanium Hazard Crate',
      values: { colorway: 'titanium_hazard', accentColor: '', crateWidth: 1.00, hasEnergyCells: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Locker',
      values: { colorway: 'stealth_carbon', accentColor: '', crateWidth: 0.80, hasEnergyCells: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Orbital Supply',
      values: { colorway: 'orbital_white', accentColor: '', crateWidth: 1.30, hasEnergyCells: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Powered Stealth Vault',
      values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', crateWidth: 1.05, hasEnergyCells: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Cargo Case',
      values: { colorway: 'orbital_white', accentColor: '#FF9E2C', crateWidth: 1.15, hasEnergyCells: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'scifi_energy_canister',
    'industrial_hazard_barrel',
    'magnetic_cargo_pallet',
    'wall_mounted_scifi_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['titanium_hazard', 'orbital_white', 'stealth_carbon'], 'titanium_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.80, 1.30, 1.00);
  const hasEnergyCells = options.hasEnergyCells !== undefined ? Boolean(options.hasEnergyCells) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasEnergyCells, openAmount, nightMode, scale: scaleVal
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
    titanium_hazard: {
      hull: '#5A6573',
      bumper: '#2B3038',
      steel: '#AEB9C6',
      hazard: '#E6A82E',
      foam: '#252930',
      glow: '#00E5FF'
    },
    orbital_white: {
      hull: '#D4DCE4',
      bumper: '#39424E',
      steel: '#9AA6B4',
      hazard: '#E56B24',
      foam: '#2C323B',
      glow: '#38BDF8'
    },
    stealth_carbon: {
      hull: '#353C46',
      bumper: '#1E2228',
      steel: '#7B8796',
      hazard: '#D99B26',
      foam: '#1B1E24',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.titanium_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.68 * S;
  const footH = 0.045 * S;
  const wallThick = 0.056 * S;
  const lidH = 0.135 * S;
  const lidArchH = 0.052 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rBolt = 0.013 * S;
  const rPin = 0.018 * S;
  const rCell = 0.062 * S;
  const smoothK = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, lidH, lidArchH,
    lidHingeY, lidHingeZ, rBolt, rPin, rCell, smoothK, hasEnergyCells
  });

  const matHull = makeMat('mat_crate_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.42,
    metalness: 0.44,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matBumper = makeMat('mat_crate_bumper', 'secondary_trim', {
    color: pal.bumper,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_crate_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matHazard = makeMat('mat_crate_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.48,
    metalness: 0.18,
    hdrMetalness: 0.35
  });
  const matFoam = makeMat('mat_crate_foam', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_crate_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_crate_glass', 'glass_clear', {
    color: '#A8E4FF',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.titanium_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_hull) matByName.mat_crate_hull.color.set(p.hull);
    if (matByName.mat_crate_bumper) matByName.mat_crate_bumper.color.set(p.bumper);
    if (matByName.mat_crate_steel) matByName.mat_crate_steel.color.set(p.steel);
    if (matByName.mat_crate_hazard) matByName.mat_crate_hazard.color.set(p.hazard);
    if (matByName.mat_crate_foam) matByName.mat_crate_foam.color.set(p.foam);
    if (matByName.mat_crate_glow) {
      matByName.mat_crate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crate_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_crate_glow, gHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(
    L.baseW, L.baseH, L.baseD,
    L.wallThick, L.baseH * 0.76, 0.018 * S,
    { upAxis: '+y' }
  );
  const baseMesh = markNamedPart(makeMesh('crate_base_hull', baseGeo, matHull));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.012 * S, L.baseD * 0.92, 0.012 * S, 2, L.smoothK));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${side}`, skidGeo, matBumper));
    skid.position.set(sx * (L.baseW * 0.5 - 0.11 * S), L.footH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.baseH + 0.022 * S, 0.082 * S, 0.014 * S, 2, L.smoothK));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`crate_corner_${tag}`, cornerGeo, matBumper);
      corner.position.set(
        sx * (L.baseW * 0.5 - 0.024 * S),
        L.footH + L.baseH * 0.5,
        sz * (L.baseD * 0.5 - 0.024 * S)
      );
      animGroup.add(corner);

      for (const [bi, yFrac] of [[1, 0.24], [2, 0.78]]) {
        const bolt = makeMesh(`crate_bolt_${tag}_${bi}`, boltGeo, matSteel);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(
          sx * (L.baseW * 0.5 - 0.024 * S),
          L.footH + L.baseH * yFrac,
          sz * (L.baseD * 0.5 + 0.018 * S)
        );
        animGroup.add(bolt);
      }
    }
  }
  cornerGeo.dispose();
  boltGeo.dispose();

  const sideBayGeoL = makeRecessedPanel(0.036 * S, L.baseH * 0.56, L.baseD * 0.54, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' });
  const sideBayGeoR = makeRecessedPanel(0.036 * S, L.baseH * 0.56, L.baseD * 0.54, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '-x' });
  const handleGeoL = makeTaperedTube([
    [-0.014 * S, 0, -0.11 * S],
    [0.024 * S, 0, -0.095 * S],
    [0.028 * S, 0, 0],
    [0.024 * S, 0, 0.095 * S],
    [-0.014 * S, 0, 0.11 * S]
  ], 0.014 * S, 14, 8);
  const handleGeoR = makeTaperedTube([
    [0.014 * S, 0, -0.11 * S],
    [-0.024 * S, 0, -0.095 * S],
    [-0.028 * S, 0, 0],
    [-0.024 * S, 0, 0.095 * S],
    [0.014 * S, 0, 0.11 * S]
  ], 0.014 * S, 14, 8);

  const bayL = makeMesh('crate_side_bay_l', sideBayGeoL, matSteel);
  bayL.position.set(L.baseW * 0.5 + 0.008 * S, L.footH + L.baseH * 0.52, 0);
  animGroup.add(bayL);
  const gripL = markNamedPart(makeMesh('crate_handle_l', handleGeoL, matHazard));
  gripL.position.set(L.baseW * 0.5 + 0.012 * S, L.footH + L.baseH * 0.52, 0);
  animGroup.add(gripL);

  const bayR = makeMesh('crate_side_bay_r', sideBayGeoR, matSteel);
  bayR.position.set(-L.baseW * 0.5 - 0.008 * S, L.footH + L.baseH * 0.52, 0);
  animGroup.add(bayR);
  const gripR = markNamedPart(makeMesh('crate_handle_r', handleGeoR, matHazard));
  gripR.position.set(-L.baseW * 0.5 - 0.012 * S, L.footH + L.baseH * 0.52, 0);
  animGroup.add(gripR);

  sideBayGeoL.dispose(); sideBayGeoR.dispose();
  handleGeoL.dispose(); handleGeoR.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.105 * S, 0.068 * S], [0.105 * S, 0.068 * S],
    [0.125 * S, 0.024 * S], [0.105 * S, -0.068 * S],
    [-0.105 * S, -0.068 * S], [-0.125 * S, 0.024 * S]
  ], 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const lockBezel = markNamedPart(makeMesh('crate_maglock_bezel', lockBezelGeo, matSteel));
  lockBezel.position.set(0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.026 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const statusBarGeo = makeRoundedBox(0.135 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.4);
  const statusBar = makeMesh('crate_status_core', statusBarGeo, matGlow, false);
  corePivot.add(statusBar);
  statusBarGeo.dispose();

  const lensGeo = makeRoundedBox(0.148 * S, 0.044 * S, 0.012 * S, 0.005 * S, 2, 2.4);
  const statusLens = makeMesh('crate_status_lens', lensGeo, matGlass, false);
  statusLens.position.set(0, 0, 0.008 * S);
  corePivot.add(statusLens);
  lensGeo.dispose();

  const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.105 * S, 0.032 * S, 0.009 * S, 2, L.smoothK));
  const latchTipGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.036 * S, 0.006 * S, 2, 2.4);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lx = sx * (L.baseW * 0.27);
    const latch = markNamedPart(makeMesh(`crate_latch_${side}`, latchBodyGeo, matSteel));
    latch.position.set(lx, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.014 * S);
    animGroup.add(latch);

    const tip = makeMesh(`crate_latch_tip_${side}`, latchTipGeo, matHazard);
    tip.position.set(lx, L.lidHingeY - 0.088 * S, L.baseD * 0.5 + 0.018 * S);
    animGroup.add(tip);
  }
  latchBodyGeo.dispose();
  latchTipGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.baseH * 0.72, 0.030 * S, 0.008 * S, 2, L.smoothK));
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.046 * S, 0.010 * S, 2, 2.6));
  const hingePinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.088 * S, 10);
  for (const [hi, hx] of [[1, -L.baseW * 0.30], [2, 0], [3, L.baseW * 0.30]]) {
    const knuckle = makeMesh(`crate_hinge_knuckle_${hi}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(hx, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`crate_hinge_pin_${hi}`, hingePinGeo, matBumper);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(pin);

    if (hi !== 2) {
      const rRib = makeMesh(`crate_rear_rib_${hi}`, rearRibGeo, matBumper);
      rRib.position.set(hx, L.footH + L.baseH * 0.44, L.lidHingeZ - 0.010 * S);
      animGroup.add(rRib);
    }
  }
  rearRibGeo.dispose(); hingeKnuckleGeo.dispose(); hingePinGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, h);
      ctx2d.lineTo(i + 14, h);
      ctx2d.lineTo(i + 14 + h * 0.38, h * 0.68);
      ctx2d.lineTo(i + h * 0.38, h * 0.68);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h * 0.66);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-09 // CARGO', w * 0.5, h * 0.35, w - 28);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.18 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.34, 0.12 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_crate_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7C8896';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.fillRect(16, 16, 42, 18);
    ctx2d.fillStyle = '#D4DCE4';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT MK-IV', 70, 26, w - 84);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('PRESSURIZED BAY', 16, 66, w - 32);
    ctx2d.fillText('MAX LOAD 450KG', 16, 96, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.22 });

  mountSurfaceDecal('crate_rear_plate', baseMesh, matRearPlate, [L.baseW * 0.28, 0.13 * S], {
    face: '-z',
    offsetUV: [0, -0.03 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const foamTrayGeo = makeRoundedBox(L.baseW - L.wallThick * 2.25, 0.068 * S, L.baseD - L.wallThick * 2.25, 0.012 * S, 2, 2.4);
  const foamTray = markNamedPart(makeMesh('crate_foam_tray', foamTrayGeo, matFoam));
  foamTray.position.set(0, L.footH + L.baseH * 0.24 + 0.034 * S, 0);
  animGroup.add(foamTray);
  foamTrayGeo.dispose();

  if (L.hasEnergyCells) {
    const cellLen = (L.baseW - L.wallThick * 3.1) * 0.88;
    const halfLen = cellLen * 0.5;
    const capGeo = makeLatheProfile([
      [0, -halfLen],
      [L.rCell * 0.82, -halfLen],
      [L.rCell, -halfLen + 0.018 * S],
      [L.rCell, -halfLen + 0.072 * S],
      [L.rCell * 0.78, -halfLen + 0.080 * S],
      [0, -halfLen + 0.080 * S]
    ], 14);
    const coreGeo = new THREE.CylinderGeometry(L.rCell * 0.62, L.rCell * 0.62, cellLen - 0.14 * S, 12);
    const tubeGlassGeo = new THREE.CylinderGeometry(L.rCell * 0.84, L.rCell * 0.84, cellLen - 0.145 * S, 12);
    const strapGeo = makeRoundedBox(0.032 * S, L.rCell * 1.45, L.rCell * 2.15, 0.006 * S, 2, 2.4);

    const cellY = L.footH + L.baseH * 0.24 + 0.064 * S + L.rCell;
    const zSpacing = Math.min(L.rCell * 2.35, (L.baseD - L.wallThick * 2.8) * 0.34);

    for (const [ci, cz] of [[1, -zSpacing], [2, 0], [3, zSpacing]]) {
      const capL = makeMesh(`crate_cell_cap_l_${ci}`, capGeo, matSteel);
      capL.rotation.z = -Math.PI * 0.5;
      capL.position.set(0, cellY, cz);
      animGroup.add(capL);

      const capR = makeMesh(`crate_cell_cap_r_${ci}`, capGeo, matSteel);
      capR.rotation.z = Math.PI * 0.5;
      capR.position.set(0, cellY, cz);
      animGroup.add(capR);

      const core = makeMesh(`crate_cell_core_${ci}`, coreGeo, matGlow, false);
      core.rotation.z = Math.PI * 0.5;
      core.position.set(0, cellY, cz);
      animGroup.add(core);

      const sleeve = makeMesh(`crate_cell_glass_${ci}`, tubeGlassGeo, matGlass, false);
      sleeve.rotation.z = Math.PI * 0.5;
      sleeve.position.set(0, cellY, cz);
      animGroup.add(sleeve);
    }

    for (const [si, sx] of [[1, -cellLen * 0.26], [2, cellLen * 0.26]]) {
      const clampStrap = makeMesh(`crate_cell_clamp_${si}`, strapGeo, matBumper);
      clampStrap.position.set(sx, cellY - L.rCell * 0.18, 0);
      animGroup.add(clampStrap);
    }

    capGeo.dispose();
    coreGeo.dispose();
    tubeGlassGeo.dispose();
    strapGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW, L.baseW * 0.94, L.lidH,
    L.baseD, L.baseD * 0.92, L.lidArchH,
    { hollow: true, wallThickness: 0.036 * S }
  );
  const lidMesh = markNamedPart(makeMesh('crate_lid_shell', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.068 * S, L.lidH + 0.016 * S,
    L.baseD + 0.022 * S, L.baseD * 0.94 + 0.022 * S, L.lidArchH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bi, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const band = makeMesh(`crate_lid_rib_${bi}`, lidBandGeo, matBumper);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const stackPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.006 * S, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`crate_stack_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stackPadGeo, matSteel);
      pad.position.set(
        sx * (L.baseW * 0.36),
        L.lidH + L.lidArchH - 0.008 * S,
        L.baseD * 0.5 + sz * (L.baseD * 0.30)
      );
      lidOffset.add(pad);
    }
  }
  stackPadGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, L.smoothK));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const catchPlate = makeMesh(`crate_lid_catch_${side}`, lidLatchGeo, matSteel);
    catchPlate.position.set(sx * (L.baseW * 0.27), 0.018 * S, L.baseD + 0.012 * S);
    lidOffset.add(catchPlate);
  }
  lidLatchGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARGO // 09', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#C8D2DC';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MAG-LOCK SEALED', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.20 });

  mountSurfaceDecal('crate_top_stencil', lidMesh, matTopStencil, [L.baseW * 0.36, L.baseD * 0.32], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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