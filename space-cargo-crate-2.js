// Asset: space_cargo_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Space Cargo Crate

export const meta = {
  id: 'space_cargo_crate',
  name: 'Space Cargo Crate',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'stackable', 'customizable_colorway'],
  sceneTags: ['space', 'scifi', 'cargo', 'crate', 'container', 'prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cargo bay for energy cells, supplies, or pickup drops',
    top_stack: 'Top interlocking deck of lid for stacking crates or small gear',
    slot_1: 'Front-left interior canister bay',
    slot_2: 'Front-right interior canister bay'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'hazard_amber', 'deep_navy']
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
      min: 0.80,
      max: 1.32,
      step: 0.04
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital White Cargo Crate',
      values: { colorway: 'orbital_white', accentColor: '', crateWidth: 1.04, hasCargoCells: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Supply Box',
      values: { colorway: 'deep_navy', accentColor: '', crateWidth: 0.80, hasCargoCells: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Hazard Cargo Vault',
      values: { colorway: 'hazard_amber', accentColor: '', crateWidth: 1.32, hasCargoCells: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Cryo-Cell Crate',
      values: { colorway: 'deep_navy', accentColor: '#00E5FF', crateWidth: 1.08, hasCargoCells: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Industrial Crate',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', crateWidth: 1.20, hasCargoCells: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scifi_energy_canister',
    'orbital_pallet_jack',
    'space_station_barrel',
    'hologram_cargo_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'hazard_amber', 'deep_navy'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.80, 1.32, 1.04);
  const hasCargoCells = options.hasCargoCells !== undefined ? Boolean(options.hasCargoCells) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasCargoCells, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    orbital_white: { hull: '#DCE3EC', frame: '#3A4352', trim: '#B8C4D0', pad: '#2A303A', cell: '#526072', glow: '#00E5FF', stripe: '#E89B2D' },
    hazard_amber:  { hull: '#D98E2B', frame: '#343A44', trim: '#B8C4D0', pad: '#262B33', cell: '#4A5564', glow: '#FF9E2C', stripe: '#2A303A' },
    deep_navy:     { hull: '#3B5278', frame: '#28303E', trim: '#9AA8BC', pad: '#232730', cell: '#526582', glow: '#38BDF8', stripe: '#F2B83B' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.66 * S;
  const skidH = 0.055 * S;
  const wallBorder = 0.058 * S;
  const recessDepth = baseH * 0.78;
  const cavityFloorY = skidH + baseH - recessDepth;
  const lidH = 0.14 * S;
  const archH = 0.062 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rCell = 0.056 * S;
  const cellLen = baseW * 0.64;
  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallBorder, recessDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, rCell, cellLen
  });

  const matHull = makeMat('mat_crate_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.48, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_crate_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matTrim = makeMat('mat_crate_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPad = makeMat('mat_crate_pad', 'stone_mineral', {
    color: pal.pad, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matCellBody = makeMat('mat_cell_body', 'metal_hardware', {
    color: pal.cell, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.85
  });
  const matGlass = makeMat('mat_crate_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_crate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matCellCore = makeMat('mat_cell_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_hull) matByName.mat_crate_hull.color.set(p.hull);
    if (matByName.mat_crate_frame) matByName.mat_crate_frame.color.set(p.frame);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_crate_pad) matByName.mat_crate_pad.color.set(p.pad);
    if (matByName.mat_cell_body) matByName.mat_cell_body.color.set(p.cell);
    if (matByName.mat_crate_glow) {
      matByName.mat_crate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crate_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_crate_glow, gHex, 1.40);
    }
    if (matByName.mat_cell_core) {
      matByName.mat_cell_core.color.set(gHex);
      setDayEmissive(matByName.mat_cell_core, gHex, 0.35);
      setNightEmissive(matByName.mat_cell_core, gHex, 1.55);
    }
  });

  // 1. Hollow Recessed Cargo Bay Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallBorder, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matHull));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Twin Forklift / Zero-G Docking Skids & Rubber Pads
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.skidH, L.baseD * 0.94, 0.014 * S, 2, 2.4));
  const padGeo = makeRoundedBox(0.11 * S, 0.016 * S, 0.14 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skidX = sx * (L.baseW * 0.5 - 0.11 * S);
    const skid = markNamedPart(makeMesh(`crate_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(skidX, L.skidH * 0.5 + 0.006 * S, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`crate_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matPad);
      pad.position.set(skidX, 0.008 * S, sz * (L.baseD * 0.34));
      animGroup.add(pad);
    }
  }
  skidGeo.dispose(); padGeo.dispose();

  const skidBrace = makeStrutBetween(
    'crate_skid_brace',
    [-(L.baseW * 0.5 - 0.11 * S), L.skidH * 0.58, 0],
    [+(L.baseW * 0.5 - 0.11 * S), L.skidH * 0.58, 0],
    0.016 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(skidBrace);

  // 3. Corner Armor Bumpers, Vertical Ribs & Domed Rivets
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.baseH + 0.016 * S, 0.088 * S, 0.016 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`crate_bumper_${tag}`, bumperGeo, matFrame);
      bumper.position.set(
        sx * (L.baseW * 0.5 - 0.028 * S),
        L.skidH + L.baseH * 0.5,
        sz * (L.baseD * 0.5 - 0.028 * S)
      );
      animGroup.add(bumper);

      for (const ry of [0.18, 0.82]) {
        const rivet = makeMesh(`crate_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matTrim);
        rivet.position.set(
          sx * (L.baseW * 0.5 - 0.024 * S),
          L.skidH + L.baseH * ry,
          sz * (L.baseD * 0.5 + 0.017 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  bumperGeo.dispose(); rivetGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.88, 0.026 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rx = sx * L.baseW * 0.27;
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`crate_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matFrame);
      rib.position.set(rx, L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 4. Side Recessed Grab Handle Bays (+X / -X) with Alloy Grip Bars
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const handleBayGeo = makeRecessedPanel(0.036 * S, 0.14 * S, 0.26 * S, 0.024 * S, 0.022 * S, 0.006 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const handleBay = markNamedPart(makeMesh(`crate_handle_bay_${tag}`, handleBayGeo, matFrame));
    handleBay.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.skidH + L.baseH * 0.56, 0);
    animGroup.add(handleBay);
    handleBayGeo.dispose();

    makeStrutBetween(
      `crate_handle_bar_${tag}`,
      [sx * (L.baseW * 0.5 + 0.018 * S), L.skidH + L.baseH * 0.56, -0.10 * S],
      [sx * (L.baseW * 0.5 + 0.018 * S), L.skidH + L.baseH * 0.56, +0.10 * S],
      0.011 * S, matTrim, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 5. Rear Industrial Hinge Knuckles (Back-3/4 Polish)
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.068 * S, 0.044 * S, 0.010 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`crate_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matTrim);
    hinge.position.set(sx * L.baseW * 0.27, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 6. Front Magnetic Lock Console & Status LED
  const lockHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.11 * S, 0.065 * S], [0.11 * S, 0.065 * S], [0.088 * S, -0.055 * S], [-0.088 * S, -0.055 * S]],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const lockHousing = markNamedPart(makeMesh('crate_lock_console', lockHousingGeo, matFrame));
  lockHousing.position.set(0, L.lidHingeY - 0.055 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const ledGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.2);
  const statusLed = markNamedPart(makeMesh('crate_status_led', ledGeo, matGlow, false));
  statusLed.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.034 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // 7. Asymmetric Telemetry Transponder Pod (+X Front Shoulder)
  const commPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.11 * S, 0.095 * S, 0.010 * S, 1, 2.4));
  const commPod = markNamedPart(makeMesh('crate_comm_pod', commPodGeo, matFrame));
  commPod.position.set(L.baseW * 0.5 + 0.010 * S, L.skidH + L.baseH * 0.72, L.baseD * 0.22);
  animGroup.add(commPod);
  commPodGeo.dispose();

  const beaconGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.028 * S, 0.005 * S, 1, 2.2);
  const beaconLed = makeMesh('crate_beacon_led', beaconGeo, matGlow, false);
  beaconLed.position.set(L.baseW * 0.5 + 0.028 * S, L.skidH + L.baseH * 0.74, L.baseD * 0.22);
  animGroup.add(beaconLed);
  beaconGeo.dispose();

  makeStrutBetween(
    'crate_comm_antenna',
    [L.baseW * 0.5 + 0.016 * S, L.skidH + L.baseH * 0.76, L.baseD * 0.24],
    [L.baseW * 0.5 + 0.016 * S, L.skidH + L.baseH * 0.94, L.baseD * 0.24],
    [0.007 * S, 0.004 * S], matTrim, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  // 8. Front Cargo Stencil Decal
  const matFrontDecal = makeCanvasDecal('mat_crate_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    for (let x = -h; x < w; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 22);
      ctx2d.lineTo(x + 18, h - 22);
      ctx2d.lineTo(x + 30, h);
      ctx2d.lineTo(x + 12, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9AA8BC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ORBITAL CARGO // SEC-04', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('PRESSURIZED CONTAINMENT', w * 0.5, 78, w - 36);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('crate_front_decal', baseMesh, matFrontDecal, [L.baseW * 0.42, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.10 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 9. Interior Foam Liner & Optional Energy Cargo Canisters
  const linerGeo = makeRoundedBox(L.baseW - L.wallBorder * 2.1, 0.024 * S, L.baseD - L.wallBorder * 2.1, 0.008 * S, 1, 2.2);
  const linerMesh = markNamedPart(makeMesh('crate_inner_liner', linerGeo, matPad));
  linerMesh.position.set(0, L.cavityFloorY + 0.010 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  if (hasCargoCells) {
    const cradleGeo = makeRoundedBox(0.032 * S, 0.048 * S, L.baseD - L.wallBorder * 2.4, 0.008 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      const cradle = makeMesh(`crate_cell_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matFrame);
      cradle.position.set(sx * L.cellLen * 0.34, L.cavityFloorY + 0.032 * S, 0);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const halfC = L.cellLen * 0.5;
    const cellShellGeo = makeLatheProfile([
      [0, -halfC],
      [L.rCell * 0.85, -halfC],
      [L.rCell, -halfC * 0.86],
      [L.rCell, -halfC * 0.55],
      [L.rCell * 0.82, -halfC * 0.48],
      [L.rCell * 0.82, +halfC * 0.48],
      [L.rCell, +halfC * 0.55],
      [L.rCell, +halfC * 0.86],
      [L.rCell * 0.85, +halfC],
      [0, +halfC]
    ], 14);
    const cellCoreGeo = makeLatheProfile([
      [0, -halfC * 0.46],
      [L.rCell * 0.72, -halfC * 0.46],
      [L.rCell * 0.72, +halfC * 0.46],
      [0, +halfC * 0.46]
    ], 12);
    const cellGlassGeo = makeLatheProfile([
      [0, -halfC * 0.48],
      [L.rCell * 0.94, -halfC * 0.48],
      [L.rCell * 0.94, +halfC * 0.48],
      [0, +halfC * 0.48]
    ], 14);

    const cellY = L.cavityFloorY + 0.044 * S + L.rCell;
    const zSlots = [-0.145 * S, 0, 0.145 * S];
    for (const [ci, cz] of zSlots.entries()) {
      const shell = makeMesh(`cargo_cell_${ci + 1}`, cellShellGeo, matCellBody);
      shell.rotation.z = -Math.PI * 0.5;
      shell.position.set(0, cellY, cz);
      animGroup.add(shell);

      const core = makeMesh(`cargo_cell_core_${ci + 1}`, cellCoreGeo, matCellCore, false);
      core.rotation.z = -Math.PI * 0.5;
      core.position.set(0, cellY, cz);
      animGroup.add(core);

      const sleeve = makeMesh(`cargo_cell_glass_${ci + 1}`, cellGlassGeo, matGlass, false);
      sleeve.rotation.z = -Math.PI * 0.5;
      sleeve.position.set(0, cellY, cz);
      animGroup.add(sleeve);
    }
    cellShellGeo.dispose(); cellCoreGeo.dispose(); cellGlassGeo.dispose();
  }

  // 10. Zeroed Hinged Lid Assembly (Hollow Vaulted Lid + Top Stacking Rails + Clasp)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.034 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.070 * S, L.lidH + 0.014 * S, L.baseD + 0.022 * S, L.baseD * 0.96 + 0.022 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[-L.baseW * 0.27], [L.baseW * 0.27]].entries()) {
    const band = makeMesh(`crate_lid_band_${bIdx + 1}`, lidBandGeo, matFrame);
    band.position.set(bx[0], L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Top Stacking Interlock Rails & Corner Stops (Top-Down Polish)
  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.028 * S, L.baseD * 0.72, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`crate_top_rail_${sx > 0 ? 'l' : 'r'}`, topRailGeo, matTrim);
    rail.position.set(sx * L.baseW * 0.38, L.lidH + L.archH * 0.86, L.baseD * 0.5);
    lidOffset.add(rail);
  }
  topRailGeo.dispose();

  // Front Lid Magnetic Clasp
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.088 * S, 0.032 * S, 0.010 * S, 1, 2.4));
  const lidClasp = markNamedPart(makeMesh('crate_lid_clasp', claspGeo, matTrim));
  lidClasp.position.set(0, 0.024 * S, L.baseD + 0.018 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  // Top Lid Stencil Decal
  const matTopDecal = makeCanvasDecal('mat_crate_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242C38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLASS-A CARGO', w * 0.5, 76, w - 48);
    ctx2d.fillStyle = '#9AA8BC';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MAX STACK: 4 UNITS', w * 0.5, 118, w - 48);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h - 32);
    ctx2d.lineTo(w * 0.5 - 26, h - 68);
    ctx2d.lineTo(w * 0.5 + 26, h - 68);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 512, height: 256, roughness: 0.38, metalness: 0.14 });
  mountSurfaceDecal('crate_top_decal', lidMesh, matTopDecal, [L.baseW * 0.42, L.baseD * 0.38], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 11. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.22, L.cavityFloorY + 0.08 * S, 0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.22, L.cavityFloorY + 0.08 * S, 0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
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