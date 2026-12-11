// Asset: space_cargo_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'space_cargo_crate',
  name: 'Space Cargo Crate',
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
  sceneTags: ['space', 'sci-fi', 'cargo', 'crate', 'container', 'industrial', 'hazard', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow cargo bay for energy cores, supply packs, or loot pickups',
    top_stack: 'Top crown deck of the lid for stacking secondary crates or beacons',
    slot_1: 'Left interior bay slot for modular cargo canisters',
    slot_2: 'Right interior bay slot for modular cargo canisters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'hazard_amber', 'void_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    hasCargoCells: {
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
      label: 'Orbital Freight Crate',
      values: { colorway: 'orbital_white', accentColor: '', crateWidth: 1.04, hasCargoCells: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Pod',
      values: { colorway: 'void_titanium', accentColor: '', crateWidth: 0.78, hasCargoCells: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Hazard Container',
      values: { colorway: 'hazard_amber', accentColor: '', crateWidth: 1.32, hasCargoCells: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Cryo-Cell Crate',
      values: { colorway: 'void_titanium', accentColor: '#00E5FF', crateWidth: 1.08, hasCargoCells: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Supply Case',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', crateWidth: 1.18, hasCargoCells: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'plasma_power_cell',
    'orbital_hazard_barrel',
    'airlock_control_panel',
    'cargo_hover_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'hazard_amber', 'void_titanium'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.78, 1.32, 1.04);
  const hasCargoCells = options.hasCargoCells !== undefined ? Boolean(options.hasCargoCells) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasCargoCells, openAmount, nightMode, scale: scaleVal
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
    orbital_white: { hull: '#DCE3EC', frame: '#3A4350', rubber: '#262C35', metal: '#B4C0CE', stripe: '#F2A922', glow: '#00E5FF' },
    hazard_amber:  { hull: '#D98B26', frame: '#333A44', rubber: '#232830', metal: '#B8C4D0', stripe: '#F5C842', glow: '#FF9E2C' },
    void_titanium: { hull: '#4D5768', frame: '#2A303A', rubber: '#1D222A', metal: '#9AA7B8', stripe: '#E05A47', glow: '#38E8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.64 * S;
  const skidH = 0.058 * S;
  const wallT = 0.062 * S;
  const cavityDepth = baseH * 0.76;
  const cavityFloorY = skidH + baseH - cavityDepth;
  const foamH = 0.032 * S;
  const lidH = 0.125 * S;
  const archH = 0.055 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rHinge = 0.022 * S;
  const rRivet = 0.011 * S;
  const rCell = 0.072 * S;
  const rBar = 0.013 * S;
  const cellCount = crateWidth >= 1.12 ? 3 : 2;
  const smoothK = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, cavityDepth, cavityFloorY,
    foamH, lidH, archH, lidHingeY, lidHingeZ, rHinge, rRivet, rCell, rBar,
    cellCount, smoothK
  });

  const matHull = makeMat('mat_crate_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_crate_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.60, metalness: 0.24, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_crate_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_crate_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStripe = makeMat('mat_crate_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.48, metalness: 0.08
  });
  const matFoam = makeMat('mat_crate_foam', 'cloth_accent', {
    color: '#2B313B', roughness: 0.86, metalness: 0.02
  });
  const matGlow = makeMat('mat_crate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_crate_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_hull) matByName.mat_crate_hull.color.set(p.hull);
    if (matByName.mat_crate_frame) matByName.mat_crate_frame.color.set(p.frame);
    if (matByName.mat_crate_rubber) matByName.mat_crate_rubber.color.set(p.rubber);
    if (matByName.mat_crate_metal) matByName.mat_crate_metal.color.set(p.metal);
    if (matByName.mat_crate_stripe) matByName.mat_crate_stripe.color.set(p.stripe);
    if (matByName.mat_crate_glow) {
      matByName.mat_crate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crate_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_crate_glow, gHex, 1.45);
    }
  });

  // Primary: Hollow Cargo Tub + Forklift Base Skids
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matHull));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.skidH + 0.014 * S, L.baseD * 0.94, 0.014 * S, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matRubber));
    skid.position.set(sx * (L.baseW * 0.5 - 0.095 * S), (L.skidH + 0.014 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossSkidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.66, L.skidH * 0.58, 0.075 * S, 0.010 * S, 1, L.smoothK));
  for (const sz of [-1, 1]) {
    const brace = makeMesh(`crate_skid_brace_${sz > 0 ? 'f' : 'b'}`, crossSkidGeo, matFrame);
    brace.position.set(0, L.skidH * 0.72, sz * (L.baseD * 0.5 - 0.11 * S));
    animGroup.add(brace);
  }
  crossSkidGeo.dispose();

  // Secondary: Corner Exo-Frame Bumpers, Side Ribbing & Grab Handles
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.baseH + 0.018 * S, 0.082 * S, 0.016 * S, 2, L.smoothK));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.042 * S, 0.096 * S, 0.010 * S, 1, L.smoothK));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`crate_corner_bumper_${tag}`, bumperGeo, matFrame);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(bumper);

      const footPad = makeMesh(`crate_corner_shoe_${tag}`, footPadGeo, matRubber);
      footPad.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.skidH + 0.022 * S, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(footPad);

      for (const [rIdx, ry] of [[1, 0.24], [2, 0.78]]) {
        const rivet = makeMesh(`crate_rivet_${tag}_${rIdx}`, rivetGeo, matMetal);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.skidH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.016 * S));
        animGroup.add(rivet);
      }
    }

    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.baseH * 0.54, L.baseD * 0.56, 0.008 * S, 1, L.smoothK));
    const sidePlate = makeMesh(`crate_side_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matFrame);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.skidH + L.baseH * 0.54, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const handlePts = [
      [sx * (L.baseW * 0.5 - 0.004 * S), L.skidH + L.baseH * 0.54, -0.11 * S],
      [sx * (L.baseW * 0.5 + 0.048 * S), L.skidH + L.baseH * 0.54, -0.095 * S],
      [sx * (L.baseW * 0.5 + 0.048 * S), L.skidH + L.baseH * 0.54, 0.095 * S],
      [sx * (L.baseW * 0.5 - 0.004 * S), L.skidH + L.baseH * 0.54, 0.11 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rBar, { tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(8, 6), capEnds: true });
    const handle = markNamedPart(makeMesh(`crate_side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matMetal));
    animGroup.add(handle);
    handleGeo.dispose();
  }
  bumperGeo.dispose(); rivetGeo.dispose(); footPadGeo.dispose();

  // Back-3/4 Detail: Rear Exhaust Louvres & Diagnostic Port Bay
  const rearBayGeo = makeRecessedPanel(L.baseW * 0.52, L.baseH * 0.44, 0.036 * S, 0.024 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('crate_rear_service_bay', rearBayGeo, matFrame));
  rearBay.position.set(0, L.skidH + L.baseH * 0.48, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.36, 0.016 * S, 0.022 * S, 0.004 * S, 1, L.smoothK));
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`crate_rear_louver_${li + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.skidH + L.baseH * (0.38 + li * 0.10), -L.baseD * 0.5 - 0.012 * S);
    louver.rotation.x = 0.24;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Front Mag-Lock Console, Energy Core Pivot & Telemetry Lens
  const lockHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.125 * S, 0.078 * S], [0.125 * S, 0.078 * S], [0.102 * S, -0.088 * S], [-0.102 * S, -0.088 * S]],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const lockHousing = markNamedPart(makeMesh('crate_maglock_console', lockHousingGeo, matFrame));
  lockHousing.position.set(0, L.lidHingeY - 0.088 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.072 * S, L.baseD * 0.5 + 0.032 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const statusBarGeo = makeRoundedBox(0.115 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.2);
  const statusBar = makeMesh('crate_status_led', statusBarGeo, matGlow, false);
  corePivot.add(statusBar);
  statusBarGeo.dispose();

  const lensGeo = makeRoundedBox(0.132 * S, 0.042 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const lensMesh = makeMesh('crate_status_lens', lensGeo, matGlass, false);
  lensMesh.position.set(0, 0, 0.010 * S);
  corePivot.add(lensMesh);
  lensGeo.dispose();

  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.68, 0.028 * S, 0.018 * S, 0.005 * S, 1, L.smoothK));
  const frontTrim = makeMesh('crate_front_trim_bar', trimStripGeo, matStripe);
  frontTrim.position.set(0, L.skidH + 0.068 * S, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(frontTrim);
  trimStripGeo.dispose();

  // Tertiary Decals: Front Hazard Manifest & Rear Spec Stencil
  const matFrontDecal = makeCanvasDecal('mat_crate_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2A922';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 22 - 26, 36);
      ctx2d.lineTo(x - 26, 36);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#8A96A8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EEF8';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ORBITAL-09', 26, 108, w - 52);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('PRESSURIZED CARGO // SEC-4', 26, 152, w - 52);
    ctx2d.fillStyle = '#CBD5E1';
    for (let i = 0; i < 16; i++) {
      const bw = i % 3 === 0 ? 12 : 6;
      ctx2d.fillRect(28 + i * 24, 178, bw, 46);
    }
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.14 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontDecal, [L.baseW * 0.44, 0.125 * S], {
    face: '+z',
    offsetUV: [0, -0.075 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior Protective Foam Liner & Optional Pressurized Energy Cargo Cells
  const innerW = L.baseW - L.wallT * 2 - 0.016 * S;
  const innerD = L.baseD - L.wallT * 2 - 0.016 * S;
  const foamGeo = makeRoundedBox(innerW, L.foamH, innerD, 0.008 * S, 1, 2.2);
  const foamFloor = makeMesh('crate_foam_liner', foamGeo, matFoam);
  foamFloor.position.set(0, L.cavityFloorY + L.foamH * 0.5, 0);
  animGroup.add(foamFloor);
  foamGeo.dispose();

  if (hasCargoCells) {
    const cellLen = innerD * 0.78;
    const cellHalfL = cellLen * 0.5;
    const cellProfile = [
      [0, -cellHalfL],
      [L.rCell * 0.76, -cellHalfL],
      [L.rCell, -cellHalfL + 0.022 * S],
      [L.rCell, -cellHalfL * 0.42],
      [L.rCell * 0.84, -cellHalfL * 0.36],
      [L.rCell * 0.84, cellHalfL * 0.36],
      [L.rCell, cellHalfL * 0.42],
      [L.rCell, cellHalfL - 0.022 * S],
      [L.rCell * 0.76, cellHalfL],
      [0, cellHalfL]
    ];
    const cellGeo = makeLatheProfile(cellProfile, lodSeg(16, 10));
    const coreBandGeo = new THREE.CylinderGeometry(L.rCell * 0.90, L.rCell * 0.90, cellLen * 0.30, lodSeg(14, 10));
    const cellSpacing = innerW / (L.cellCount + 0.35);
    const cellY = L.cavityFloorY + L.foamH + L.rCell * 0.92;

    for (let ci = 0; ci < L.cellCount; ci++) {
      const cx = (ci - (L.cellCount - 1) * 0.5) * cellSpacing;
      const cellMesh = markNamedPart(makeMesh(`crate_cargo_cell_${ci + 1}`, cellGeo, matMetal));
      cellMesh.rotation.x = Math.PI * 0.5;
      cellMesh.position.set(cx, cellY, 0);
      animGroup.add(cellMesh);

      const glowBand = makeMesh(`crate_cell_core_${ci + 1}`, coreBandGeo, matGlow, false);
      glowBand.rotation.x = Math.PI * 0.5;
      glowBand.position.set(cx, cellY, 0);
      animGroup.add(glowBand);
    }
    cellGeo.dispose();
    coreBandGeo.dispose();

    const cradleBar = makeStrutBetween(
      'crate_cell_retainer_bar',
      [-innerW * 0.44, cellY + L.rCell * 0.65, 0],
      [innerW * 0.44, cellY + L.rCell * 0.65, 0],
      0.012 * S,
      matStripe,
      { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(cradleBar);
  }

  // Articulated Zeroed Lid Pivot & Hollow Vaulted Sci-Fi Lid
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW * 1.01, L.baseW * 0.88, L.lidH,
    L.baseD * 1.01, L.baseD * 0.88, L.archH,
    { hollow: true, wallThickness: 0.036 * S }
  );
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.068 * S, L.lidH + 0.014 * S,
    L.baseD * 1.03, L.baseD * 0.90, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`crate_lid_rib_${bIdx}`, lidBandGeo, matFrame);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Top-Down Polish: Crown Stacking Deck, Alignment Lugs, Tie-Down Rails & Stencil
  const topDeckY = L.lidH + L.archH * 0.88;
  const crownDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.50, 0.024 * S, L.baseD * 0.54, 0.008 * S, 1, L.smoothK));
  const crownDeck = markNamedPart(makeMesh('crate_lid_crown_deck', crownDeckGeo, matFrame));
  crownDeck.position.set(0, topDeckY, L.baseD * 0.5);
  lidOffset.add(crownDeck);
  crownDeckGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.008 * S, 1, L.smoothK));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`crate_stack_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matRubber);
      lug.position.set(sx * (L.baseW * 0.36), L.lidH + L.archH * 0.62, L.baseD * 0.5 + sz * (L.baseD * 0.32));
      lidOffset.add(lug);
    }
    makeStrutBetween(
      `crate_lid_rail_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.baseW * 0.22), topDeckY + 0.026 * S, L.baseD * 0.28],
      [sx * (L.baseW * 0.22), topDeckY + 0.026 * S, L.baseD * 0.72],
      0.009 * S,
      matMetal,
      { embed: 0.006 * S, radialSeg: 8, parent: lidOffset }
    );
    for (const pz of [0.30, 0.70]) {
      makeStrutBetween(
        `crate_lid_rail_post_${sx > 0 ? 'l' : 'r'}_${pz > 0.5 ? 'f' : 'b'}`,
        [sx * (L.baseW * 0.22), topDeckY - 0.006 * S, L.baseD * pz],
        [sx * (L.baseW * 0.22), topDeckY + 0.026 * S, L.baseD * pz],
        0.009 * S,
        matMetal,
        { embed: 0.004 * S, radialSeg: 8, parent: lidOffset }
      );
    }
  }
  lugGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_crate_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2A922';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2A922';
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STACK MAX 4', w * 0.5, h * 0.44, w - 40);
    ctx2d.fillStyle = '#DCE3EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('FWD  ▲', w * 0.5, h * 0.76, w - 40);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('crate_top_stencil', crownDeck, matTopDecal, [L.baseW * 0.36, L.baseD * 0.38], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Rear Heavy Hinge Knuckles & Front Lid Latch Claws
  const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.095 * S, lodSeg(10, 8));
  const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.028 * S, 0.006 * S, 1, L.smoothK));
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`crate_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * (L.baseW * 0.30), L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(hinge);

    const claw = makeMesh(`crate_lid_latch_${sx > 0 ? 'l' : 'r'}`, clawGeo, matMetal);
    claw.position.set(sx * 0.068 * S, -0.016 * S, L.baseD + 0.016 * S);
    lidOffset.add(claw);
  }
  hingeGeo.dispose();
  clawGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.foamH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.25, L.cavityFloorY + L.foamH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [innerW * 0.25, L.cavityFloorY + L.foamH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, topDeckY + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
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