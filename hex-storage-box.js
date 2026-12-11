// Asset: hex_storage_box | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'hex_storage_box',
  name: 'Stylized Hex Storage Box',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['hex', 'box', 'container', 'storage', 'crafting', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow hex cavity for resource pickups, relics, or status VFX',
    top_stack: 'Top center of the hexagonal lid for stacking small props or canisters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forge_slate',
      options: ['forge_slate', 'artisan_oak', 'arcane_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasInteriorCells: {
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
      label: 'Forge Slate Hex Box',
      values: { colorway: 'forge_slate', accentColor: '', boxRadius: 0.48, hasInteriorCells: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Hex Case',
      values: { colorway: 'artisan_oak', accentColor: '', boxRadius: 0.36, hasInteriorCells: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Arcane Hex Coffer',
      values: { colorway: 'arcane_brass', accentColor: '', boxRadius: 0.62, hasInteriorCells: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Core Hex Box',
      values: { colorway: 'forge_slate', accentColor: '#00E5FF', boxRadius: 0.50, hasInteriorCells: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Artisan Crate',
      values: { colorway: 'artisan_oak', accentColor: '#FF9E2C', boxRadius: 0.56, hasInteriorCells: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hex_energy_cell',
    'modular_supply_crate',
    'artisan_workbench_table',
    'brass_padlock_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forge_slate', 'artisan_oak', 'arcane_brass'], 'forge_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxRadius = clamp(options.boxRadius, 0.36, 0.62, 0.48);
  const hasInteriorCells = options.hasInteriorCells !== undefined ? Boolean(options.hasInteriorCells) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxRadius, hasInteriorCells, openAmount, nightMode, scale: scaleVal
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
    forge_slate:  { body: '#4A5564', trim: '#D4A24C', hardware: '#363D47', liner: '#5A3A22', cell: '#7C8A9A', core: '#00E5FF' },
    artisan_oak:  { body: '#9C6B3F', trim: '#D4A24C', hardware: '#3E4652', liner: '#6E3B2B', cell: '#B8C4D0', core: '#FF9E2C' },
    arcane_brass: { body: '#2F4858', trim: '#E0B24C', hardware: '#4A3D32', liner: '#4B2E52', cell: '#9AA8B8', core: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.forge_slate;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rOuter = boxRadius * S;
  const wallThick = Math.max(0.052 * S, rOuter * 0.13);
  const rInner = rOuter - wallThick;
  const apothem = rOuter * Math.sqrt(3) * 0.5;
  const innerApothem = rInner * Math.sqrt(3) * 0.5;
  const footH = 0.042 * S;
  const floorH = 0.056 * S;
  const wallH = 0.34 * S;
  const linerH = 0.022 * S;
  const lidRimH = 0.092 * S;
  const lidCapH = 0.054 * S;
  const emblemH = 0.024 * S;
  const rEmblem = rOuter * 0.34;
  const lidHingeY = footH + floorH + wallH;
  const lidHingeZ = -apothem;

  const L = strictLayout({
    S, rOuter, wallThick, rInner, apothem, innerApothem,
    footH, floorH, wallH, linerH, lidRimH, lidCapH, emblemH, rEmblem,
    lidHingeY, lidHingeZ
  });

  const matBody = makeMat('mat_hex_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'artisan_oak' ? 0.74 : 0.54,
    metalness: colorway === 'artisan_oak' ? 0.03 : 0.12,
    microTexture: true,
    microKind: colorway === 'artisan_oak' ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_hex_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_hex_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matLiner = makeMat('mat_hex_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matCell = makeMat('mat_hex_cell', 'metal_hardware', {
    color: pal.cell, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCore = makeMat('mat_hex_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.16,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forge_slate;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_hex_body) matByName.mat_hex_body.color.set(p.body);
    if (matByName.mat_hex_trim) matByName.mat_hex_trim.color.set(p.trim);
    if (matByName.mat_hex_hardware) matByName.mat_hex_hardware.color.set(p.hardware);
    if (matByName.mat_hex_liner) matByName.mat_hex_liner.color.set(p.liner);
    if (matByName.mat_hex_cell) matByName.mat_hex_cell.color.set(p.cell);
    if (matByName.mat_hex_core) {
      matByName.mat_hex_core.color.set(cHex);
      setDayEmissive(matByName.mat_hex_core, cHex, 0.22);
      setNightEmissive(matByName.mat_hex_core, cHex, 1.40);
    }
  });

  const makeHexPts = (rad, reverse = false) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return reverse ? pts.reverse() : pts;
  };

  // Primary Base Floor + Hollow Hex Wall + Interior Liner
  const floorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPts(L.rOuter - 0.008 * S), L.floorH, 0.012 * S,
    { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const floorMesh = markNamedPart(makeMesh('hex_base_floor', floorGeo, matHardware));
  floorMesh.position.set(0, L.footH + L.floorH * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const wallGeo = makeBeveledExtrude(
    makeHexPts(L.rOuter), L.wallH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [makeHexPts(L.rInner, true)] }
  );
  const wallMesh = markNamedPart(makeMesh('hex_base_wall', wallGeo, matBody));
  wallMesh.position.set(0, L.footH + L.floorH + L.wallH * 0.5, 0);
  wallMesh.userData.aoOccluder = false;
  animGroup.add(wallMesh);
  wallGeo.dispose();

  const linerGeo = makeBeveledExtrude(
    makeHexPts(L.rInner - 0.008 * S), L.linerH, 0.006 * S,
    { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1 }
  );
  const linerMesh = markNamedPart(makeMesh('hex_interior_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.footH + L.floorH + L.linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 6 Corner Feet, Armor Bumper Ribs & Chunky 1.5x Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.012 * S, 2, 2.4));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.wallH + 0.018 * S, 0.056 * S, 0.011 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const cx = Math.cos(a);
    const cz = Math.sin(a);

    const foot = makeMesh(`hex_foot_${i + 1}`, footGeo, matHardware);
    foot.position.set(cx * (L.rOuter - 0.068 * S), L.footH * 0.5, cz * (L.rOuter - 0.068 * S));
    foot.rotation.y = -a;
    animGroup.add(foot);

    const rib = makeMesh(`hex_corner_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(cx * (L.rOuter - 0.006 * S), L.footH + L.floorH + L.wallH * 0.5, cz * (L.rOuter - 0.006 * S));
    rib.rotation.y = -a;
    animGroup.add(rib);

    const rivet = makeMesh(`hex_rivet_${i + 1}`, rivetGeo, matHardware);
    rivet.position.set(cx * (L.rOuter + 0.016 * S), L.footH + L.floorH + L.wallH * 0.80, cz * (L.rOuter + 0.016 * S));
    animGroup.add(rivet);
  }
  footGeo.dispose();
  ribGeo.dispose();
  rivetGeo.dispose();

  // Side Carry Handles on Angled Left/Right Facets
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.044 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const handleRingGeo = new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 16);
  for (const [sideTag, facetAng] of [['l', Math.PI / 6], ['r', (5 * Math.PI) / 6]]) {
    const nx = Math.cos(facetAng);
    const nz = Math.sin(facetAng);
    const mount = makeMesh(`hex_handle_mount_${sideTag}`, handleMountGeo, matHardware);
    mount.position.set(nx * (L.apothem + 0.006 * S), L.footH + L.floorH + L.wallH * 0.56, nz * (L.apothem + 0.006 * S));
    mount.rotation.y = Math.atan2(nx, nz);
    animGroup.add(mount);

    const ring = makeMesh(`hex_handle_ring_${sideTag}`, handleRingGeo, matTrim);
    ring.position.set(nx * (L.apothem + 0.022 * S), L.footH + L.floorH + L.wallH * 0.44, nz * (L.apothem + 0.022 * S));
    ring.rotation.y = Math.atan2(nx, nz);
    animGroup.add(ring);
  }
  handleMountGeo.dispose();
  handleRingGeo.dispose();

  // Asymmetric Macro Focal Accent: Side Telemetry Tag on Rear-Right Facet
  const tagAng = -(5 * Math.PI) / 6;
  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const tagMesh = markNamedPart(makeMesh('hex_side_tag', tagGeo, matTrim));
  tagMesh.position.set(Math.cos(tagAng) * (L.apothem + 0.008 * S), L.footH + L.floorH + L.wallH * 0.54, Math.sin(tagAng) * (L.apothem + 0.008 * S));
  tagMesh.rotation.y = Math.atan2(Math.cos(tagAng), Math.sin(tagAng));
  animGroup.add(tagMesh);
  tagGeo.dispose();

  // Front Latch Escutcheon, Energy Core Pivot & Stencil Badge (+Z Flat Face)
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.068 * S], [0.085 * S, 0.068 * S], [0.068 * S, -0.072 * S], [0, -0.105 * S], [-0.068 * S, -0.072 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const latchPlate = markNamedPart(makeMesh('hex_latch_plate', latchPlateGeo, matTrim));
  latchPlate.position.set(0, L.lidHingeY - 0.062 * S, L.apothem + 0.008 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.062 * S, L.apothem + 0.022 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const coreGem = makeMesh('hex_core_gem', coreGemGeo, matCore, false);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const badgeW = L.rOuter * 0.56;
  const badgeH = 0.076 * S;
  const frontBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.016 * S, 0.005 * S, 1, 2.8));
  const frontBadge = makeMesh('hex_front_badge', frontBadgeGeo, matHardware);
  frontBadge.position.set(0, L.footH + L.floorH + L.wallH * 0.24, L.apothem + 0.004 * S);
  animGroup.add(frontBadge);
  frontBadgeGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_hex_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEX-06', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('hex_front_stencil', frontBadge, matFrontDecal, [badgeW * 0.88, badgeH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Hinge Knuckles & Back Serial Plate (-Z Flat Face for back_34 polish)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.044 * S, 0.036 * S, 0.009 * S, 1, 2.6));
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rOuter * 0.54, 0.11 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  for (const [hTag, hx] of [['l', L.rOuter * 0.24], ['r', -L.rOuter * 0.24]]) {
    const kn = makeMesh(`hex_rear_hinge_${hTag}`, knuckleGeo, matHardware);
    kn.position.set(hx, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(kn);
  }
  const rearPlate = makeMesh('hex_rear_plate', rearPlateGeo, matTrim);
  rearPlate.position.set(0, L.footH + L.floorH + L.wallH * 0.44, L.lidHingeZ - 0.005 * S);
  animGroup.add(rearPlate);
  knuckleGeo.dispose();
  rearPlateGeo.dispose();

  // Modular Interior Resource Cells (Structure Knob)
  if (hasInteriorCells) {
    const rCell = Math.min(L.rInner * 0.28, 0.11 * S);
    const cellH = L.wallH * 0.68;
    const cellBaseY = L.footH + L.floorH + L.linerH;
    const rRingDist = L.rInner * 0.44;

    const hubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeHexPts(rCell * 0.52), cellH * 0.55, 0.008 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const hubMesh = markNamedPart(makeMesh('hex_tray_hub', hubGeo, matHardware));
    hubMesh.position.set(0, cellBaseY + cellH * 0.275, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const cellBodyGeo = makeLatheProfile([
      [0, 0], [rCell * 0.86, 0], [rCell, cellH * 0.10], [rCell, cellH * 0.78],
      [rCell * 0.84, cellH * 0.88], [0, cellH * 0.88]
    ], 12);
    const cellCapGeo = makeLatheProfile([
      [0, 0], [rCell * 0.78, 0], [rCell * 0.78, cellH * 0.14], [rCell * 0.52, cellH * 0.20], [0, cellH * 0.20]
    ], 12);
    const cellRingGeo = new THREE.TorusGeometry(rCell * 0.86, 0.011 * S, 8, 16);

    for (let ci = 0; ci < 3; ci++) {
      const ca = (ci * Math.PI * 2) / 3 + Math.PI / 6;
      const cx = Math.cos(ca) * rRingDist;
      const cz = Math.sin(ca) * rRingDist;

      const cBody = makeMesh(`hex_cell_body_${ci + 1}`, cellBodyGeo, matCell);
      cBody.position.set(cx, cellBaseY, cz);
      animGroup.add(cBody);

      const cCap = makeMesh(`hex_cell_cap_${ci + 1}`, cellCapGeo, matTrim);
      cCap.position.set(cx, cellBaseY + cellH * 0.84, cz);
      animGroup.add(cCap);

      const cGlow = makeMesh(`hex_cell_glow_${ci + 1}`, cellRingGeo, matCore, false);
      cGlow.rotation.x = Math.PI / 2;
      cGlow.position.set(cx, cellBaseY + cellH * 0.62, cz);
      animGroup.add(cGlow);
    }
    cellBodyGeo.dispose();
    cellCapGeo.dispose();
    cellRingGeo.dispose();
  }

  // Zeroed Rest Pose Hinged Lid Assembly
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidRimGeo = makeBeveledExtrude(
    makeHexPts(L.rOuter + 0.010 * S), L.lidRimH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [makeHexPts(L.rInner, true)] }
  );
  const lidRimMesh = markNamedPart(makeMesh('hex_lid_rim', lidRimGeo, matBody));
  lidRimMesh.position.set(0, L.lidRimH * 0.5 + 0.002 * S, L.apothem);
  lidRimMesh.userData.aoOccluder = false;
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  const lidCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPts(L.rOuter - 0.022 * S), L.lidCapH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2 }
  ));
  const lidCapMesh = markNamedPart(makeMesh('hex_lid_cap', lidCapGeo, matBody));
  lidCapMesh.position.set(0, L.lidRimH + L.lidCapH * 0.5, L.apothem);
  lidOffset.add(lidCapMesh);
  lidCapGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rOuter * 1.62, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.6));
  for (let ri = 0; ri < 3; ri++) {
    const lRib = makeMesh(`hex_lid_rib_${ri + 1}`, lidRibGeo, matTrim);
    lRib.position.set(0, L.lidRimH + L.lidCapH + 0.004 * S + ri * 0.001 * S, L.apothem);
    lRib.rotation.y = (ri * Math.PI) / 3;
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  const emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPts(L.rEmblem), L.emblemH, 0.006 * S,
    { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const emblemMesh = markNamedPart(makeMesh('hex_lid_emblem', emblemGeo, matHardware));
  emblemMesh.position.set(0, L.lidRimH + L.lidCapH + L.emblemH * 0.5 + 0.006 * S, L.apothem);
  lidOffset.add(emblemMesh);
  emblemGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_hex_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323D';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const px = w * 0.5 + Math.cos(a) * w * 0.24;
      const py = h * 0.5 + Math.sin(a) * h * 0.24;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.28 });
  const topDecalDiam = L.rEmblem * 1.48;
  mountSurfaceDecal('hex_top_emblem_decal', emblemMesh, matTopDecal, [topDecalDiam, topDecalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.088 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const claspMesh = makeMesh('hex_lid_clasp', claspGeo, matTrim);
  claspMesh.position.set(0, 0.012 * S, L.apothem * 2 + 0.018 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.092 * S, 0.007 * S, 1, 2.6));
  for (const [sTag, sx] of [['l', L.rOuter * 0.24], ['r', -L.rOuter * 0.24]]) {
    const strap = makeMesh(`hex_lid_hinge_strap_${sTag}`, strapGeo, matTrim);
    strap.position.set(sx, L.lidRimH * 0.55, 0.036 * S);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.floorH + L.linerH + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidRimH + L.lidCapH + L.emblemH + 0.008 * S, L.apothem], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_hex_box_body',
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