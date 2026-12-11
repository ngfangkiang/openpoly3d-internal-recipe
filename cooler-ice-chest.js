// Asset: cooler_ice_chest | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'cooler_ice_chest',
  name: 'Cooler Ice Chest',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.60,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'cooler', 'prop', 'food', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cooler box cavity for storing food, canned drinks, or fish loot',
    top_stack: 'Top center of closed lid for placing cups, fishing tools, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'glacier_blue',
      options: ['glacier_blue', 'hazard_orange', 'forest_ranger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coolerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.65,
      max: 1.15,
      step: 0.05
    },
    hasBeverageHoard: {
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
      label: 'Glacier Blue Cooler',
      values: { colorway: 'glacier_blue', accentColor: '', coolerWidth: 0.86, hasBeverageHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Ranger Cooler Box',
      values: { colorway: 'forest_ranger', accentColor: '', coolerWidth: 0.65, hasBeverageHoard: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Hazard Ice Chest',
      values: { colorway: 'hazard_orange', accentColor: '', coolerWidth: 1.15, hasBeverageHoard: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Glowing Campsite Cooler',
      values: { colorway: 'glacier_blue', accentColor: '#00E5FF', coolerWidth: 0.90, hasBeverageHoard: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Ranger Food Chest',
      values: { colorway: 'forest_ranger', accentColor: '#FF9E2C', coolerWidth: 1.05, hasBeverageHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_folding_chair',
    'camp_fire_pit',
    'carbonated_soda_can',
    'fishing_tackle_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['glacier_blue', 'hazard_orange', 'forest_ranger'], 'glacier_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coolerWidth = clamp(options.coolerWidth, 0.65, 1.15, 0.86);
  const hasBeverageHoard = options.hasBeverageHoard !== undefined ? Boolean(options.hasBeverageHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, coolerWidth, hasBeverageHoard, openAmount, nightMode, scale: scaleVal
  });

  // 60-30-10 Colorway Palette (Primary Vinyl, Secondary Structural Trim, Hardware/Clasps, Internal Ice/Gems)
  const PALETTES = {
    glacier_blue:  { primary: '#2F6FD6', trim: '#EEF5FB', hardware: '#B8C4D0', glow: '#00E5FF', ice: '#8FD3F4' },
    hazard_orange: { primary: '#C93B4B', trim: '#FFF6E5', hardware: '#3A414A', glow: '#FF9E2C', ice: '#EEF5FB' },
    forest_ranger: { primary: '#2E6F40', trim: '#E2C285', hardware: '#5A3A22', glow: '#FF3B6B', ice: '#8FD3F4' }
  };
  const pal = PALETTES[colorway] || PALETTES.glacier_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = coolerWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.52 * S;
  const bottomFeetY = 0.024 * S;
  const lidH = 0.09 * S;
  const lidHingeY = bottomFeetY + baseH;
  const lidHingeZ = -baseD * 0.5;
  const L = strictLayout({ S, baseW, baseH, baseD, bottomFeetY, lidH, lidHingeY, lidHingeZ });

  // PBR Roughness & Materials setup
  const matPrimary = makeMat('mat_cooler_body', 'primary_surface', { color: pal.primary, roughness: 0.44, metalness: 0.05 }); // Stylized glossy vinyl
  const matTrim = makeMat('mat_cooler_trim', 'secondary_trim', { color: pal.trim, roughness: 0.40, metalness: 0.03 });       // Soft textured plastics
  const matMetal = makeMat('mat_cooler_metal', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90 }); // Polished steel or composite metal
  const matIce = makeMat('mat_cooler_ice', 'glass_clear', { color: pal.ice, roughness: 0.12, metalness: 0.32, transparent: true, opacity: 0.85 });
  const matGlow = makeMat('mat_cooler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.glacier_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cooler_body) matByName.mat_cooler_body.color.set(p.primary);
    if (matByName.mat_cooler_trim) matByName.mat_cooler_trim.color.set(p.trim);
    if (matByName.mat_cooler_metal) matByName.mat_cooler_metal.color.set(p.hardware);
    if (matByName.mat_cooler_ice) matByName.mat_cooler_ice.color.set(p.ice);
    if (matByName.mat_cooler_glow) {
      matByName.mat_cooler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cooler_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_cooler_glow, gHex, 1.40);
    }
  });

  // Base Cooler Shell - true hollow interior cavity with upward-facing panel bevel
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.048 * S, L.baseH * 0.76, 0.015 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('cooler_base', baseGeo, matPrimary));
  baseMesh.position.set(0, L.bottomFeetY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rubberized Feet Corners
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.bottomFeetY, 0.09 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.baseW * 0.5 - 0.06 * S), L.bottomFeetY * 0.5, sz * (L.baseD * 0.5 - 0.06 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Structural Side Carrying Handles (Ropes & Knurled Grips)
  for (const sx of [-1, 1]) {
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.12 * S, 0.038 * S, 0.008 * S, 1, 2.2));
    const handleGrip = makeMesh(`cooler_handle_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matMetal);
    handleGrip.rotation.x = Math.PI / 2;
    handleGrip.position.set(sx * (L.baseW * 0.5 + 0.045 * S), L.bottomFeetY + L.baseH * 0.62, 0);
    animGroup.add(handleGrip);
    gripGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.048 * S, 0.056 * S, 0.006 * S, 1, 2.2));
    const handleBracket = makeMesh(`cooler_handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matTrim);
    handleBracket.position.set(sx * (L.baseW * 0.5 + 0.012 * S), L.bottomFeetY + L.baseH * 0.62, 0);
    animGroup.add(handleBracket);
    bracketGeo.dispose();
  }

  // Large Front Drain Cap & Emblem Decal
  const drainGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.042 * S, 0.024 * S, 0.008 * S, 1, 2.2));
  const drainCap = makeMesh('cooler_drain_cap', drainGeo, matMetal);
  drainCap.position.set(L.baseW * 0.35, L.bottomFeetY + 0.08 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(drainCap);
  drainGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_cooler_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GLACIER 3D', w * 0.5, h * 0.5, w - 16);
  }, { width: 128, height: 64, roughness: 0.32, metalness: 0.12 });
  mountSurfaceDecal('cooler_brand_decal', baseMesh, matBrandDecal, [0.18 * S, 0.075 * S], {
    face: '+z',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Glowing Indicator Emblem or Temp Gauge (Focal Affordance)
  const tempGaugeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.012 * S, 0.016 * S, 1, 2.5));
  const tempGauge = makeMesh('cooler_temp_gauge', tempGaugeGeo, matTrim);
  tempGauge.position.set(0, L.bottomFeetY + L.baseH * 0.72, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(tempGauge);
  tempGaugeGeo.dispose();

  const tempGlowScreenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.046 * S, 0.015 * S, 0.012 * S, 1, 2.5));
  const tempGlowScreen = makeMesh('cooler_temp_glow', tempGlowScreenGeo, matGlow);
  tempGlowScreen.position.set(0, L.bottomFeetY + L.baseH * 0.72, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(tempGlowScreen);
  tempGlowScreenGeo.dispose();

  // Internal Beverage Loot Hoard (Ice Blocks & Stylized Soda Cans)
  if (hasBeverageHoard) {
    const iceMoundGeo = makeSmoothBlob(L.baseW * 0.26, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 3.5, scaleX: 1.38, scaleY: 0.36, scaleZ: 0.76, seed: 15
    });
    const iceMound = markNamedPart(makeMesh('cooler_ice_mound', iceMoundGeo, matIce));
    iceMound.position.set(0, L.bottomFeetY + L.baseH * 0.52, 0);
    animGroup.add(iceMound);
    iceMoundGeo.dispose();

    // Cylindrical Soda Cans poking through the ice surface
    const canGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.088 * S, 0.042 * S, 0.008 * S, 1, 2.2));
    for (const [ci, cx, cy, cz, rx, ry] of [
      [1, -0.16, 0.04, 0.06, 0.3, 0.7],
      [2, 0.14, 0.05, -0.05, -0.4, 1.1],
      [3, 0.02, 0.06, 0.03, 0.1, -0.5]
    ]) {
      const can = makeMesh(`cooler_can_${ci}`, canGeo, matMetal);
      can.position.set(cx * S, L.bottomFeetY + L.baseH * 0.58 + cy * S, cz * S);
      can.rotation.set(rx, ry, 0.2 * ci);
      animGroup.add(can);
    }
    canGeo.dispose();
  }

  // Upper Lid Hinge Assembly & Offset group
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.54, 0, 0] });

  // Vacuum Sealed Lid Outer Shell (Slightly larger footprint to overhang the base gasket sealing line)
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 1.03, L.lidH, L.baseD * 1.03, 0.022 * S, 1, 2.5));
  const lidMesh = markNamedPart(makeMesh('cooler_lid', lidGeo, matPrimary));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Integrated Top Lid Handle Grips
  const lidRecessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.baseW * 0.65, L.lidH * 0.65, 0.035 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '-y' }));
  const lidRecess = makeMesh('cooler_lid_recess_top', lidRecessGeo, matTrim);
  lidRecess.position.set(0, L.lidH, L.baseD * 0.5);
  lidOffset.add(lidRecess);
  lidRecessGeo.dispose();

  // Heavy Rubberized Latches/Clasps
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.09 * S, 0.022 * S, 0.006 * S, 1, 2.2));
  for (const lx of [-L.baseW * 0.28, L.baseW * 0.28]) {
    const latch = makeMesh(`cooler_latch_${lx > 0 ? 'l' : 'r'}`, latchGeo, matTrim);
    latch.position.set(lx, L.lidH * 0.32, L.baseD * 0.5 + 0.014 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  // Standard Sockets
  addSocket('interior_socket', animGroup, [0, L.bottomFeetY + L.baseH * 0.52, 0], [0, 0, 0], {
    accepts: ['food_item', 'beverage_can', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'camping_cup']
  });

  // Body Collider Box (Unified bounds covering feet, handle structures and lid)
  addAutoCollider(animGroup, {
    name: 'col_cooler_body',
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