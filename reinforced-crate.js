// Asset: reinforced_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'reinforced_crate',
  name: 'Reinforced Crate',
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
  affordances: ['placeable_floor', 'openable_container', 'destructible_cover', 'loot_source', 'customizable_colorway'],
  sceneTags: ['crate', 'reinforced', 'industrial', 'cargo', 'supply', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate bay for supply drops, canisters, or loot pickups',
    top_stack: 'Top center of reinforced lid for stacking crates, lamps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_oak',
      options: ['industrial_oak', 'tactical_olive', 'hazard_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasSupplyCargo: {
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
      label: 'Industrial Oak Crate',
      values: { colorway: 'industrial_oak', accentColor: '', crateWidth: 1.0, hasSupplyCargo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ammo Box',
      values: { colorway: 'tactical_olive', accentColor: '', crateWidth: 0.75, hasSupplyCargo: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Freight Container',
      values: { colorway: 'hazard_steel', accentColor: '', crateWidth: 1.30, hasSupplyCargo: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Supply Crate',
      values: { colorway: 'hazard_steel', accentColor: '#00E5FF', crateWidth: 1.05, hasSupplyCargo: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Tactical Crate',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', crateWidth: 1.20, hasSupplyCargo: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'explosive_hazard_barrel',
    'wooden_shipping_pallet',
    'heavy_crowbar_tool',
    'industrial_floodlight_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_oak', 'tactical_olive', 'hazard_steel'], 'industrial_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.75, 1.30, 1.0);
  const hasSupplyCargo = options.hasSupplyCargo !== undefined ? Boolean(options.hasSupplyCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasSupplyCargo, openAmount, nightMode, scale: scaleVal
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
    industrial_oak: { body: '#9C6B3F', steel: '#525964', iron: '#343B44', trim: '#D4A24C', strap: '#4A3626', canister: '#3B8C5A', beacon: '#FF9E2C' },
    tactical_olive: { body: '#556347', steel: '#3E464D', iron: '#282E34', trim: '#B89D5A', strap: '#3A342B', canister: '#7A828E', beacon: '#3FB950' },
    hazard_steel:   { body: '#4D5560', steel: '#8A96A3', iron: '#2A3038', trim: '#E5A924', strap: '#3D352E', canister: '#C93B4B', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_oak;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseD = 0.84 * S;
  const skidH = 0.064 * S;
  const baseH = 0.70 * S;
  const wallT = 0.056 * S;
  const recessD = baseH * 0.78;
  const lidH = 0.112 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const floorY = skidH + baseH - recessD;
  const smoothness = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.65, 2.55) : 2.55;
  const L = strictLayout({
    S, baseW, baseD, skidH, baseH, wallT, recessD, lidH, lidHingeY, lidHingeZ, floorY, smoothness
  });

  const isSteelBody = colorway === 'hazard_steel';
  const matBody = makeMat('mat_crate_body', isSteelBody ? 'primary_surface' : 'wood_natural', {
    color: pal.body,
    roughness: isSteelBody ? 0.56 : 0.76,
    metalness: isSteelBody ? 0.24 : 0.02,
    microTexture: true,
    microKind: isSteelBody ? 'panel_lines' : 'wood',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_crate_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.14
  });
  const matStrap = makeMat('mat_crate_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matCanister = makeMat('mat_crate_canister', 'primary_surface', {
    color: pal.canister,
    roughness: 0.38,
    metalness: 0.34,
    hdrMetalness: 0.68
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_oak;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_steel) matByName.mat_crate_steel.color.set(p.steel);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_crate_strap) matByName.mat_crate_strap.color.set(p.strap);
    if (matByName.mat_crate_canister) matByName.mat_crate_canister.color.set(p.canister);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crate_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_crate_beacon, bHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matBody));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidW = 0.115 * S;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidW, L.skidH + 0.014 * S, L.baseD * 0.94, 0.012 * S, 1, L.smoothness));
  const skidTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - skidW * 2.1, L.skidH * 0.52, 0.068 * S, 0.008 * S, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matIron));
    skid.position.set(sx * (L.baseW * 0.5 - skidW * 0.62), (L.skidH + 0.014 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  for (const sz of [-1, 1]) {
    const tie = makeMesh(`crate_skid_tie_${sz > 0 ? 'f' : 'b'}`, skidTieGeo, matIron);
    tie.position.set(0, L.skidH * 0.66, sz * (L.baseD * 0.32));
    animGroup.add(tie);
  }
  skidGeo.dispose();
  skidTieGeo.dispose();

  const cornerW = 0.072 * S;
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(cornerW, L.baseH + 0.012 * S, cornerW, 0.010 * S, 1, L.smoothness));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.baseW * 0.5 - cornerW * 0.34);
      const cz = sz * (L.baseD * 0.5 - cornerW * 0.34);
      const post = markNamedPart(makeMesh(`crate_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matSteel));
      post.position.set(cx, L.skidH + L.baseH * 0.5, cz);
      animGroup.add(post);

      for (const [rIdx, ryFrac] of [[1, 0.16], [2, 0.84]]) {
        const riv = makeMesh(`crate_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matTrim);
        riv.position.set(cx, L.skidH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.018 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerPostGeo.dispose();
  rivetGeo.dispose();

  const railH = 0.052 * S;
  const railThick = 0.024 * S;
  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - cornerW * 1.4, railH, railThick, 0.008 * S, 1, L.smoothness));
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, railH, L.baseD - cornerW * 1.4, 0.008 * S, 1, L.smoothness));
  for (const sz of [-1, 1]) {
    for (const [rIdx, ry] of [[1, L.skidH + railH * 0.72], [2, L.skidH + L.baseH - railH * 0.72]]) {
      const rfb = makeMesh(`crate_rail_${sz > 0 ? 'f' : 'b'}_${rIdx}`, railFBGeo, matSteel);
      rfb.position.set(0, ry, sz * (L.baseD * 0.5 + railThick * 0.28));
      animGroup.add(rfb);
    }
  }
  for (const sx of [-1, 1]) {
    for (const [rIdx, ry] of [[1, L.skidH + railH * 0.72], [2, L.skidH + L.baseH - railH * 0.72]]) {
      const rlr = makeMesh(`crate_rail_${sx > 0 ? 'l' : 'r'}_${rIdx}`, railLRGeo, matSteel);
      rlr.position.set(sx * (L.baseW * 0.5 + railThick * 0.28), ry, 0);
      animGroup.add(rlr);
    }
  }
  railFBGeo.dispose();
  railLRGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH - railH * 2.2, 0.022 * S, 0.006 * S, 1, L.smoothness));
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`crate_rib_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, ribGeo, matSteel);
      rib.position.set(sx * (L.baseW * 0.28), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const yBraceBot = L.skidH + railH * 1.1;
  const yBraceTop = L.skidH + L.baseH - railH * 1.1;
  const zBraceSpan = L.baseD * 0.5 - cornerW * 0.78;
  for (const sx of [-1, 1]) {
    const bx = sx * (L.baseW * 0.5 + 0.008 * S);
    const sideTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`crate_brace_${sideTag}_a`, [bx, yBraceBot, -zBraceSpan], [bx, yBraceTop, zBraceSpan], [0.020 * S, 0.020 * S], matSteel, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween(`crate_brace_${sideTag}_b`, [bx + sx * 0.008 * S, yBraceBot, zBraceSpan], [bx + sx * 0.008 * S, yBraceTop, -zBraceSpan], [0.020 * S, 0.020 * S], matIron, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
  }

  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.088 * S, 0.16 * S, 0.006 * S, 1, L.smoothness));
  const rHandle = 0.056 * S;
  const handleBarGeo = new THREE.TorusGeometry(rHandle, 0.012 * S, 8, 16, Math.PI);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`crate_handle_plate_${sTag}`, handlePlateGeo, matIron);
    plate.position.set(sx * (L.baseW * 0.5 + 0.012 * S), L.skidH + L.baseH * 0.56, 0);
    animGroup.add(plate);

    const handle = markNamedPart(makeMesh(`crate_handle_${sTag}`, handleBarGeo, matTrim));
    handle.rotation.set(Math.PI, Math.PI * 0.5, 0);
    handle.position.set(sx * (L.baseW * 0.5 + 0.026 * S), L.skidH + L.baseH * 0.54, 0);
    animGroup.add(handle);
  }
  handlePlateGeo.dispose();
  handleBarGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.044 * S, 0.010 * S, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`crate_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matIron);
    hinge.position.set(sx * (L.baseW * 0.28), L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(hinge);
  }
  hingeKnuckleGeo.dispose();

  const latchPts = [
    [-0.075 * S, 0.06 * S],
    [0.075 * S, 0.06 * S],
    [0.062 * S, -0.075 * S],
    [0, -0.105 * S],
    [-0.062 * S, -0.075 * S]
  ];
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(latchPts, 0.032 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const latchMesh = markNamedPart(makeMesh('crate_front_latch', latchGeo, matIron));
  latchMesh.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.2));
  const ledMesh = markNamedPart(makeMesh('crate_latch_beacon', ledGeo, matBeacon, false));
  ledMesh.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_crate_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 14, 0);
      ctx2d.lineTo(i - 6, 22);
      ctx2d.lineTo(i - 20, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 28, w - 16, h - 36);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARGO-04', w * 0.5, h * 0.56, w - 36);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('REINFORCED // 120KG', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  const stencilW = Math.min(L.baseW * 0.42, 0.40 * S);
  const stencilH = stencilW * 0.50;
  mountSurfaceDecal('crate_front_stencil', baseMesh, matStencilDecal, [stencilW, stencilH], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('crate_back_stencil', baseMesh, matStencilDecal, [stencilW, stencilH], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasSupplyCargo) {
    const innerW = L.baseW - L.wallT * 2.2;
    const innerD = L.baseD - L.wallT * 2.2;
    const foamH = 0.045 * S;
    const foamGeo = makeRoundedBox(innerW * 0.96, foamH, innerD * 0.94, 0.008 * S, 1, 2.4);
    const foamMesh = markNamedPart(makeMesh('crate_foam_liner', foamGeo, matStrap));
    foamMesh.position.set(0, L.floorY + foamH * 0.5, 0);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const rCanister = Math.min(innerW / 7.4, 0.092 * S);
    const canLen = innerD * 0.78;
    const canProfile = [
      [0, -canLen * 0.5],
      [rCanister * 0.78, -canLen * 0.5],
      [rCanister, -canLen * 0.42],
      [rCanister, canLen * 0.42],
      [rCanister * 0.78, canLen * 0.5],
      [0, canLen * 0.5]
    ];
    const canGeo = makeLatheProfile(canProfile, 14);
    const canRingGeo = new THREE.TorusGeometry(rCanister * 1.02, 0.009 * S, 6, 14);
    const spacingX = Math.max(rCanister * 2.25, innerW * 0.29);
    const canY = L.floorY + foamH + rCanister * 0.96;

    for (const [cIdx, cx] of [[1, -spacingX], [2, 0], [3, spacingX]]) {
      const can = markNamedPart(makeMesh(`crate_canister_${cIdx}`, canGeo, matCanister));
      can.rotation.x = Math.PI * 0.5;
      can.position.set(cx, canY, 0);
      animGroup.add(can);

      const ring = makeMesh(`crate_canister_ring_${cIdx}`, canRingGeo, cIdx === 2 ? matBeacon : matTrim, false);
      ring.position.set(cx, canY, canLen * 0.18);
      animGroup.add(ring);
    }
    canGeo.dispose();
    canRingGeo.dispose();

    const strapSpanX = spacingX + rCanister * 1.05;
    const strapTopY = canY + rCanister * 1.02;
    const strapPts = [
      [-strapSpanX, L.floorY + foamH, 0],
      [-strapSpanX, strapTopY, 0],
      [0, strapTopY + 0.012 * S, 0],
      [strapSpanX, strapTopY, 0],
      [strapSpanX, L.floorY + foamH, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 16, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1] });
    for (const [sIdx, sz] of [[1, -canLen * 0.24], [2, canLen * 0.24]]) {
      const strap = makeMesh(`crate_cargo_strap_${sIdx}`, strapGeo, matStrap);
      strap.position.set(0, 0, sz);
      animGroup.add(strap);
    }
    strapGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidW = L.baseW + 0.028 * S;
  const lidD = L.baseD + 0.028 * S;
  const lidGeo = makeRoundedBox(lidW, L.lidH, lidD, 0.016 * S, 2, L.smoothness);
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, L.lidH + 0.018 * S, lidD + 0.018 * S, 0.009 * S, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    const strap = markNamedPart(makeMesh(`crate_lid_strap_${sx > 0 ? 'l' : 'r'}`, lidStrapGeo, matSteel));
    strap.position.set(sx * (L.baseW * 0.28), L.lidH * 0.5 + 0.004 * S, L.baseD * 0.5);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.lidH + 0.022 * S, 0.088 * S, 0.010 * S, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`crate_lid_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCapGeo, matIron);
      cap.position.set(sx * (lidW * 0.5 - 0.032 * S), L.lidH * 0.5 + 0.004 * S, L.baseD * 0.5 + sz * (lidD * 0.5 - 0.032 * S));
      lidOffset.add(cap);
    }
  }
  lidCapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.092 * S, 0.028 * S, 0.008 * S, 1, L.smoothness));
  const haspMesh = makeMesh('crate_lid_hasp', haspGeo, matTrim);
  haspMesh.position.set(0, -0.010 * S, L.baseD + 0.020 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_crate_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STACK MAX 3', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('LOCKED ACCESS', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.10 });
  mountSurfaceDecal('crate_top_stencil', lidMesh, matTopDecal, [Math.min(L.baseW * 0.38, 0.36 * S), 0.18 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.skidH + L.baseH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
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