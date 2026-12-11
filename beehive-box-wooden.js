// Asset: beehive_box_wooden | Pack: farm | OpenPoly3D V1.0 Recipe
// Description: Stylized handcrafted wooden beehive box with a removable hollow roof lid, brass corner brackets, a copper landing board, and glowing amber honey-dripping active state.

export const meta = {
  id: 'beehive_box_wooden',
  name: 'Beehive Box Wooden',
  pack: 'farm',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'agricultural_producer', 'customizable_colorway'],
  sceneTags: ['farm', 'beekeeping', 'beehive', 'wood', 'outdoor', 'harvest'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top flat ridge of the roof for stacking jars, smoking devices, or small props',
    landing_pad: 'Front landing board area for spawning bee particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rustic_cedar',
      options: ['rustic_cedar', 'painted_teal', 'aged_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hiveHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.65,
      max: 1.15,
      step: 0.05
    },
    hasHoneyDrips: {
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
      label: 'Rustic Cedar Beehive',
      values: { colorway: 'rustic_cedar', accentColor: '', hiveHeight: 0.85, hasHoneyDrips: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Teal Honeybox',
      values: { colorway: 'painted_teal', accentColor: '', hiveHeight: 0.65, hasHoneyDrips: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Aged Oak Apiary',
      values: { colorway: 'aged_oak', accentColor: '', hiveHeight: 1.10, hasHoneyDrips: true, openAmount: 0.4, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Glowing Harvest Hive',
      values: { colorway: 'rustic_cedar', accentColor: '#FF9E2C', hiveHeight: 0.90, hasHoneyDrips: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Multi-Tier Hive',
      values: { colorway: 'painted_teal', accentColor: '#00E5FF', hiveHeight: 1.15, hasHoneyDrips: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'honey_jar_glass',
    'apiary_smoker_steel',
    'honeycomb_rack_wooden',
    'beekeeping_veil_hat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rustic_cedar', 'painted_teal', 'aged_oak'], 'rustic_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hiveHeight = clamp(options.hiveHeight, 0.65, 1.15, 0.85);
  const hasHoneyDrips = options.hasHoneyDrips !== undefined ? Boolean(options.hasHoneyDrips) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hiveHeight, hasHoneyDrips, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    rustic_cedar: { wood: '#C18252', trim: '#D4A24C', copper: '#B26247', glow: '#FF9E2C', roof: '#7A4B2C' },
    painted_teal: { wood: '#2C8E9B', trim: '#D9C59A', copper: '#5C646D', glow: '#00E5FF', roof: '#444A54' },
    aged_oak:     { wood: '#6B543D', trim: '#9EAA96', copper: '#7E4334', glow: '#FFCC33', roof: '#443325' }
  };
  const pal = PALETTES[colorway] || PALETTES.rustic_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 0.58 * S;
  const baseD = 0.58 * S;
  const standH = 0.12 * S;
  const bodyH = hiveHeight * S;
  const roofH = 0.16 * S;
  const archH = 0.06 * S;
  const lidHingeY = standH + bodyH;
  const lidHingeZ = -baseD * 0.5;

  const L = strictLayout({ S, baseW, baseD, standH, bodyH, roofH, archH, lidHingeY, lidHingeZ });

  const matWood = makeMat('mat_hive_wood', 'wood_natural', { color: pal.wood, roughness: 0.78, metalness: 0.03 });
  const matRoof = makeMat('mat_hive_roof', 'wood_natural', { color: pal.roof, roughness: 0.84, metalness: 0.02 });
  const matTrim = makeMat('mat_hive_trim', 'metal_hardware', { color: pal.trim, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.90 });
  const matCopper = makeMat('mat_hive_copper', 'metal_hardware', { color: pal.copper, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92 });
  const matGlow = makeMat('mat_hive_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rustic_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hive_wood) matByName.mat_hive_wood.color.set(p.wood);
    if (matByName.mat_hive_roof) matByName.mat_hive_roof.color.set(p.roof);
    if (matByName.mat_hive_trim) matByName.mat_hive_trim.color.set(p.trim);
    if (matByName.mat_hive_copper) matByName.mat_hive_copper.color.set(p.copper);
    if (matByName.mat_hive_glow) {
      matByName.mat_hive_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hive_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_hive_glow, gHex, 1.45);
    }
  });

  // Base stand & solid legs
  const standGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 1.04, L.standH * 0.4, L.baseD * 1.04, 0.012 * S, 1, 3.2));
  const stand = makeMesh('hive_stand', standGeo, matRoof);
  stand.position.set(0, L.standH * 0.8, 0);
  animGroup.add(stand);
  standGeo.dispose();

  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.standH, 0.08 * S, 0.010 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = makeMesh(`hive_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matRoof);
      leg.position.set(sx * (L.baseW * 0.5 - 0.04 * S), L.standH * 0.5, sz * (L.baseD * 0.5 - 0.04 * S));
      leg.rotation.z = sx * -0.06;
      leg.rotation.x = sz * 0.06;
      animGroup.add(leg);
    }
  }
  legGeo.dispose();

  // Multi-tiered hive body boxes
  const tierCount = L.bodyH > 0.85 * S ? 3 : 2;
  const tierH = L.bodyH / tierCount;

  for (let i = 0; i < tierCount; i++) {
    const boxGeo = makeRecessedPanel(L.baseW, tierH - 0.008 * S, L.baseD, 0.038 * S, tierH * 0.65, 0.014 * S, { upAxis: '+y' });
    const tierMesh = markNamedPart(makeMesh(`hive_body_tier_${i}`, boxGeo, matWood));
    tierMesh.position.set(0, L.standH + tierH * i + tierH * 0.5, 0);
    animGroup.add(tierMesh);
    boxGeo.dispose();

    // Side wooden handles for each tier
    for (const sx of [-1, 1]) {
      const handleGeo = makeRoundedBox(0.024 * S, 0.032 * S, L.baseD * 0.4, 0.006 * S, 1, 3.0);
      const handle = makeMesh(`hive_handle_tier_${i}_${sx > 0 ? 'l' : 'r'}`, handleGeo, matWood);
      handle.position.set(sx * (L.baseW * 0.5 + 0.012 * S), L.standH + tierH * i + tierH * 0.5, 0);
      animGroup.add(handle);
      handleGeo.dispose();
    }
  }

  // Brass Corner Protection brackets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.bodyH, 0.022 * S, 0.004 * S, 1, 3.2));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cornerBracket = makeMesh(`hive_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matTrim);
      cornerBracket.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.standH + L.bodyH * 0.5, sz * (L.baseD * 0.5 - 0.006 * S));
      animGroup.add(cornerBracket);
    }
  }
  bracketGeo.dispose();

  // Landing Pad & Entry Slot at the bottom tier
  const entrySlotGeo = makeRoundedBox(L.baseW * 0.45, 0.018 * S, 0.05 * S, 0.004 * S, 1, 3.0);
  const entrySlot = makeMesh('hive_entry_slot', entrySlotGeo, matRoof);
  entrySlot.position.set(0, L.standH + 0.022 * S, L.baseD * 0.5);
  animGroup.add(entrySlot);
  entrySlotGeo.dispose();

  const landingPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.5, 0.016 * S, 0.12 * S, 0.006 * S, 1, 3.2));
  const landingPad = makeMesh('hive_landing_pad', landingPadGeo, matCopper);
  landingPad.position.set(0, L.standH + 0.008 * S, L.baseD * 0.5 + 0.05 * S);
  landingPad.rotation.x = 0.08; // slightly tilted downwards
  animGroup.add(landingPad);
  landingPadGeo.dispose();

  // Glowing Entry Void
  const entryGlowGeo = makeRoundedBox(L.baseW * 0.38, 0.008 * S, 0.004 * S, 0.002 * S, 1, 2.0);
  const entryGlow = makeMesh('hive_entry_glow', entryGlowGeo, matGlow);
  entryGlow.position.set(0, L.standH + 0.022 * S, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(entryGlow);
  entryGlowGeo.dispose();

  // Decorative Decal - Vintage Bee Stamp on the middle tier
  const matStampDecal = makeCanvasDecal('mat_hive_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A3319';
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    // Draw minimalist honeycomb cell
    ctx2d.beginPath();
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = 16;
    for (let j = 0; j < 6; j++) {
      const angle = (Math.PI / 3) * j;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      if (j === 0) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.closePath();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fill();
    ctx2d.stroke();
  }, { width: 128, height: 128, roughness: 0.65, metalness: 0.1 });

  const middleTierY = L.standH + (tierH * (tierCount > 2 ? 1 : 0)) + tierH * 0.5;
  const decGroup = makeOffsetGroup(animGroup, 'stamp_decal_offset');
  decGroup.position.set(0, middleTierY, 0);
  
  mountSurfaceDecal('hive_stamp_crest', decGroup, matStampDecal, [0.18 * S, 0.18 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Honey Drips structure
  if (hasHoneyDrips) {
    const dripGeo = makeSmoothBlob(L.baseW * 0.12, {
      wSeg: 10, hSeg: 6, amp: 0.04, freq: 4.0, scaleX: 1.1, scaleY: 0.24, scaleZ: 0.45, seed: 15
    });
    const frontDrip = markNamedPart(makeMesh('hive_honey_drip_front', dripGeo, matGlow));
    frontDrip.position.set(-0.06 * S, L.standH + tierH * 0.94, L.baseD * 0.5 + 0.002 * S);
    animGroup.add(frontDrip);
    dripGeo.dispose();
  }

  // Removable Roof Lid - Hinged at the back
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  // Slanted Roof using vaulted chest builder to prevent clipping with contents
  const lidGeo = makeVaultedChestBox(
    L.baseW * 1.12, L.baseW * 1.16, L.roofH, L.baseD * 1.12, L.baseD * 1.16, L.archH, {
      hollow: true, wallThickness: 0.035 * S
    }
  );
  const lidMesh = markNamedPart(makeMesh('hive_roof_lid', lidGeo, matRoof));
  lidMesh.position.set(0, L.roofH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Roof ridge capping (top protective metal sheet)
  const cappingGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(L.baseW * 0.4, L.baseW * 0.42, 0.016 * S, L.baseD * 1.18, L.baseD * 1.22, 0.01 * S, { hollow: true, wallThickness: 0.008 * S }));
  const capping = makeMesh('hive_roof_capping', cappingGeo, matCopper);
  capping.position.set(0, L.roofH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(capping);
  cappingGeo.dispose();

  // Sockets & Colliders
  addSocket('top_stack', lidOffset, [0, L.roofH + L.archH * 0.8, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addSocket('landing_pad', animGroup, [0, L.standH + 0.018 * S, L.baseD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_hive_body',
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