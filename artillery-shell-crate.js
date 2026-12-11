// Asset: artillery_shell_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted military ordnance crate with hinged lid, cradle racks, brass-cased shells & stencils.

export const meta = {
  id: 'artillery_shell_crate',
  name: 'Artillery Shell Crate',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['military', 'crate', 'artillery', 'ammo', 'ordnance', 'hazard', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside crate cavity for ordnance pickups, fuses, or glowing status effects',
    slot_1: 'Primary cradle slot inside crate for swappable artillery shells or supply items',
    top_stack: 'Top center of lid for stacking additional ammo boxes, helmets, or field tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_sand', 'naval_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    shellCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Olive Drab 155mm Crate',
      values: { colorway: 'olive_drab', accentColor: '', crateWidth: 1.10, shellCount: 3, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crate',
      values: { colorway: 'naval_slate', accentColor: '', crateWidth: 0.85, shellCount: 0, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy 4-Shell Desert Crate',
      values: { colorway: 'desert_sand', accentColor: '', crateWidth: 1.35, shellCount: 4, openAmount: 0.70, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Depot Armed Crate',
      values: { colorway: 'naval_slate', accentColor: '#FF9E2C', crateWidth: 1.15, shellCount: 3, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sealed Twin-Shell Crate',
      values: { colorway: 'desert_sand', accentColor: '#00E5FF', crateWidth: 1.25, shellCount: 2, openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'field_artillery_shell_155mm',
    'steel_ammo_canister',
    'sandbag_barricade_wall',
    'tactical_fuel_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'naval_slate'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.85, 1.35, 1.10);
  const shellCount = clampInt(options.shellCount, 0, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, shellCount, openAmount, nightMode, scale: scaleVal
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
    olive_drab:  { wood: '#556242', batten: '#424D33', iron: '#353C45', brass: '#D8A84E', warhead: '#3F4B36', accent: '#F2B830', stencil: '#E9DFB8' },
    desert_sand: { wood: '#B0956B', batten: '#8C734E', iron: '#433E38', brass: '#DEB052', warhead: '#585345', accent: '#E85D2A', stencil: '#2D2720' },
    naval_slate: { wood: '#5A6775', batten: '#444F5C', iron: '#2C333D', brass: '#CFA24E', warhead: '#333D4A', accent: '#FF9E2C', stencil: '#E6EEF5' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.58 * S;
  const skidH = 0.044 * S;
  const wallT = 0.046 * S;
  const cavityDepth = baseH * 0.78;
  const cavityFloorY = skidH + baseH - cavityDepth;
  const innerW = baseW - 2 * wallT;
  const innerD = baseD - 2 * wallT;
  const lidH = 0.056 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const battenH = 0.044 * S;
  const battenThick = 0.022 * S;
  const cleatX = baseW * 0.28;
  const rShell = 0.044 * S;
  const shellLen = Math.min(innerW - 0.08 * S, 0.86 * S);
  const cradleH = 0.058 * S;
  const shellCenterY = cavityFloorY + cradleH + rShell * 0.68;
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, cavityDepth, cavityFloorY,
    innerW, innerD, lidH, lidHingeY, lidHingeZ, battenH, battenThick,
    cleatX, rShell, shellLen, cradleH, shellCenterY, smoothVal
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matBatten = makeMat('mat_crate_batten', 'secondary_trim', {
    color: pal.batten, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_shell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWarhead = makeMat('mat_shell_warhead', 'primary_surface', {
    color: pal.warhead, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.55
  });
  const matAccent = makeMat('mat_hazard_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.46, metalness: 0.08
  });
  const matBeacon = makeMat('mat_status_beacon', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_batten) matByName.mat_crate_batten.color.set(p.batten);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_shell_brass) matByName.mat_shell_brass.color.set(p.brass);
    if (matByName.mat_shell_warhead) matByName.mat_shell_warhead.color.set(p.warhead);
    if (matByName.mat_hazard_accent) matByName.mat_hazard_accent.color.set(aHex);
    if (matByName.mat_status_beacon) {
      matByName.mat_status_beacon.color.set(aHex);
      setDayEmissive(matByName.mat_status_beacon, aHex, 0.18);
      setNightEmissive(matByName.mat_status_beacon, aHex, 1.35);
    }
  });

  // 1. Forklift Skids (Bottom Runners)
  const skidGeo = makeRoundedBox(0.082 * S, L.skidH + 0.006 * S, L.baseD - 0.024 * S, 0.008 * S, 2, L.smoothVal);
  for (const [sTag, sx] of [['l', -L.baseW * 0.38], ['mid', 0], ['r', L.baseW * 0.38]]) {
    const skid = makeMesh(`crate_skid_${sTag}`, skidGeo, matBatten);
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Main Hollow Crate Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Exterior Reinforcement Battens & Cleats (Front, Back & Sides)
  const hBattenGeo = makeRoundedBox(L.baseW - 0.064 * S, L.battenH, L.battenThick, 0.006 * S, 2, L.smoothVal);
  const vCleatH = L.baseH - 2 * L.battenH - 0.006 * S;
  const vCleatGeo = makeRoundedBox(0.048 * S, vCleatH, L.battenThick, 0.006 * S, 2, L.smoothVal);
  const sideCleatGeo = makeRoundedBox(L.battenThick, L.battenH, L.baseD - 0.064 * S, 0.006 * S, 2, L.smoothVal);

  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    const zFace = sz * (L.baseD * 0.5 + 0.003 * S);
    for (const [yTag, yPos] of [['top', L.skidH + L.baseH - L.battenH * 0.5 - 0.004 * S], ['bot', L.skidH + L.battenH * 0.5 + 0.004 * S]]) {
      const hb = makeMesh(`crate_batten_${zTag}_${yTag}`, hBattenGeo, matBatten);
      hb.position.set(0, yPos, zFace);
      animGroup.add(hb);
    }
    for (const sx of [-1, 1]) {
      const vc = makeMesh(`crate_cleat_${zTag}_${sx > 0 ? 'l' : 'r'}`, vCleatGeo, matBatten);
      vc.position.set(sx * L.cleatX, L.skidH + L.baseH * 0.5, zFace);
      animGroup.add(vc);
    }
  }
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    const xFace = sx * (L.baseW * 0.5 + 0.003 * S);
    for (const [yTag, yPos] of [['top', L.skidH + L.baseH - L.battenH * 0.5 - 0.004 * S], ['bot', L.skidH + L.battenH * 0.5 + 0.004 * S]]) {
      const sc = makeMesh(`crate_side_batten_${xTag}_${yTag}`, sideCleatGeo, matBatten);
      sc.position.set(xFace, yPos, 0);
      animGroup.add(sc);
    }
  }
  hBattenGeo.dispose(); vCleatGeo.dispose(); sideCleatGeo.dispose();

  // 4. Forged Corner Brackets, Rivets & Side Carry Handles
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH + 0.008 * S, 0.044 * S, 0.008 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.16 * S, 0.005 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`crate_corner_${cTag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(corner);

      for (const [rTag, ry] of [['hi', L.skidH + L.baseH * 0.80], ['lo', L.skidH + L.baseH * 0.20]]) {
        const riv = makeMesh(`crate_rivet_${cTag}_${rTag}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.baseW * 0.5 - 0.006 * S), ry, sz * (L.baseD * 0.5 + 0.015 * S));
        animGroup.add(riv);
      }
    }

    const xTag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`crate_handle_plate_${xTag}`, handlePlateGeo, matIron));
    plate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.skidH + L.baseH * 0.52, 0);
    animGroup.add(plate);

    const bailGeo = makeTaperedTube(
      [
        [sx * (L.baseW * 0.5 + 0.002 * S), L.skidH + L.baseH * 0.54, -0.055 * S],
        [sx * (L.baseW * 0.5 + 0.036 * S), L.skidH + L.baseH * 0.44, -0.052 * S],
        [sx * (L.baseW * 0.5 + 0.038 * S), L.skidH + L.baseH * 0.42, 0],
        [sx * (L.baseW * 0.5 + 0.036 * S), L.skidH + L.baseH * 0.44, 0.052 * S],
        [sx * (L.baseW * 0.5 + 0.002 * S), L.skidH + L.baseH * 0.54, 0.055 * S]
      ],
      0.009 * S, 16, 8
    );
    const bail = makeMesh(`crate_handle_bail_${xTag}`, bailGeo, matIron);
    animGroup.add(bail);
    bailGeo.dispose();
  }
  cornerGeo.dispose(); rivetGeo.dispose(); handlePlateGeo.dispose();

  // 5. Front Toggle Latches, Rear Barrel Hinges & Moisture/Armed Status Beacon
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.074 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.034 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.072 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const latchBase = markNamedPart(makeMesh(`crate_latch_${sideTag}`, latchBaseGeo, matIron));
    latchBase.position.set(sx * L.cleatX, L.lidHingeY - 0.038 * S, L.baseD * 0.5 + 0.018 * S);
    animGroup.add(latchBase);

    const latchTab = makeMesh(`crate_latch_tab_${sideTag}`, latchTabGeo, matAccent);
    latchTab.position.set(sx * L.cleatX, L.lidHingeY - 0.058 * S, L.baseD * 0.5 + 0.028 * S);
    animGroup.add(latchTab);

    const hinge = markNamedPart(makeMesh(`crate_hinge_${sideTag}`, hingeKnuckleGeo, matIron));
    hinge.position.set(sx * L.cleatX, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(hinge);
  }
  latchBaseGeo.dispose(); latchTabGeo.dispose(); hingeKnuckleGeo.dispose();

  const beaconBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.034 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const beaconBezel = markNamedPart(makeMesh('crate_status_bezel', beaconBezelGeo, matIron));
  beaconBezel.position.set(0, L.skidH + L.baseH - L.battenH * 0.5 - 0.004 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(beaconBezel);
  beaconBezelGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.012 * S, 8)));
  beaconLensGeo.rotateX(Math.PI * 0.5);
  const beaconLens = makeMesh('crate_status_lens', beaconLensGeo, matBeacon, false);
  beaconLens.position.set(0, L.skidH + L.baseH - L.battenH * 0.5 - 0.004 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 6. Front Military Stencil Decal
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(20, 20, w - 40, 18);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('155MM HE-M107', w * 0.5, h * 0.52, w - 56);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('ORDNANCE // LOT 04-88', w * 0.5, h * 0.80, w - 56);
  }, { width: 512, height: 192, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.42, L.baseH * 0.48], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Interior Wooden Cradle Racks & Artillery Shells
  const cradleGeo = makeRoundedBox(0.036 * S, L.cradleH, L.innerD - 0.012 * S, 0.006 * S, 1, 2.4);
  for (const [cTag, cx] of [['l', -L.shellLen * 0.28], ['r', L.shellLen * 0.28]]) {
    const cradle = makeMesh(`crate_cradle_${cTag}`, cradleGeo, matBatten);
    cradle.position.set(cx, L.cavityFloorY + L.cradleH * 0.5 - 0.004 * S, 0);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  if (shellCount > 0) {
    const halfLen = L.shellLen * 0.5;
    const casingEnd = halfLen * 0.16;
    const casingGeo = makeLatheProfile([
      [0, -halfLen],
      [L.rShell * 1.08, -halfLen],
      [L.rShell * 1.08, -halfLen + 0.016 * S],
      [L.rShell * 0.96, -halfLen + 0.022 * S],
      [L.rShell * 0.98, casingEnd - 0.02 * S],
      [L.rShell * 0.90, casingEnd],
      [0, casingEnd]
    ], 16);
    casingGeo.rotateZ(-Math.PI * 0.5);

    const warheadGeo = makeLatheProfile([
      [0, casingEnd - 0.008 * S],
      [L.rShell * 0.92, casingEnd - 0.008 * S],
      [L.rShell * 0.92, halfLen * 0.56],
      [L.rShell * 0.72, halfLen * 0.76],
      [L.rShell * 0.36, halfLen * 0.92],
      [L.rShell * 0.18, halfLen * 0.98],
      [0, halfLen]
    ], 16);
    warheadGeo.rotateZ(-Math.PI * 0.5);

    const bandGeo = new THREE.CylinderGeometry(L.rShell * 0.945, L.rShell * 0.945, 0.036 * S, 16);
    bandGeo.rotateZ(-Math.PI * 0.5);

    const fuseGeo = makeLatheProfile([
      [0, halfLen * 0.86],
      [L.rShell * 0.34, halfLen * 0.86],
      [L.rShell * 0.22, halfLen * 0.97],
      [L.rShell * 0.08, halfLen + 0.016 * S],
      [0, halfLen + 0.018 * S]
    ], 12);
    fuseGeo.rotateZ(-Math.PI * 0.5);

    const spacingZ = shellCount > 1 ? Math.min(0.112 * S, (L.innerD - 2 * L.rShell - 0.028 * S) / (shellCount - 1)) : 0;
    const startZ = -spacingZ * (shellCount - 1) * 0.5;

    for (let i = 0; i < shellCount; i++) {
      const szPos = startZ + i * spacingZ;
      const casing = markNamedPart(makeMesh(`artillery_shell_casing_${i + 1}`, casingGeo, matBrass));
      casing.position.set(0, L.shellCenterY, szPos);
      animGroup.add(casing);

      const warhead = makeMesh(`artillery_shell_warhead_${i + 1}`, warheadGeo, matWarhead);
      warhead.position.set(0, L.shellCenterY, szPos);
      animGroup.add(warhead);

      const band = makeMesh(`artillery_shell_band_${i + 1}`, bandGeo, matAccent);
      band.position.set(halfLen * 0.38, L.shellCenterY, szPos);
      animGroup.add(band);

      const fuse = makeMesh(`artillery_shell_fuse_${i + 1}`, fuseGeo, matBrass);
      fuse.position.set(0, L.shellCenterY, szPos);
      animGroup.add(fuse);
    }

    casingGeo.dispose(); warheadGeo.dispose(); bandGeo.dispose(); fuseGeo.dispose();
  }

  // 8. Hinged Crate Lid Assembly (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidW = L.baseW + 0.016 * S;
  const lidD = L.baseD + 0.016 * S;
  const lidGeo = makeRoundedBox(lidW, L.lidH, lidD, 0.010 * S, 2, L.smoothVal);
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidEdgeRailGeo = makeRoundedBox(lidW - 0.068 * S, 0.020 * S, 0.044 * S, 0.005 * S, 1, L.smoothVal);
  const lidCrossBarGeo = makeRoundedBox(0.052 * S, 0.020 * S, lidD - 0.104 * S, 0.005 * S, 1, L.smoothVal);
  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.lidH + 0.012 * S, 0.046 * S, 0.007 * S, 1, 2.8));
  const lidStrikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.042 * S, 0.022 * S, 0.005 * S, 1, 2.8));

  for (const [rTag, rz] of [['f', L.baseD - 0.026 * S], ['b', 0.026 * S]]) {
    const rail = makeMesh(`lid_rail_${rTag}`, lidEdgeRailGeo, matBatten);
    rail.position.set(0, L.lidH + 0.006 * S, rz);
    lidOffset.add(rail);
  }
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const cross = makeMesh(`lid_cross_batten_${sideTag}`, lidCrossBarGeo, matBatten);
    cross.position.set(sx * L.cleatX, L.lidH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(cross);

    const strike = makeMesh(`lid_latch_strike_${sideTag}`, lidStrikeGeo, matIron);
    strike.position.set(sx * L.cleatX, L.lidH * 0.45, L.baseD + 0.015 * S);
    lidOffset.add(strike);

    for (const [zTag, lz] of [['f', L.baseD - 0.008 * S], ['b', 0.008 * S]]) {
      const lCorner = makeMesh(`lid_corner_${sideTag}_${zTag}`, lidCornerGeo, matIron);
      lCorner.position.set(sx * (lidW * 0.5 - 0.018 * S), L.lidH * 0.5 + 0.002 * S, lz);
      lidOffset.add(lCorner);
    }
  }
  lidEdgeRailGeo.dispose(); lidCrossBarGeo.dispose(); lidCornerGeo.dispose(); lidStrikeGeo.dispose();

  const matLidStencil = makeCanvasDecal('mat_crate_lid_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.34);
    ctx2d.lineTo(w * 0.66, h * 0.34);
    ctx2d.lineTo(w * 0.78, h * 0.42);
    ctx2d.lineTo(w * 0.66, h * 0.50);
    ctx2d.lineTo(w * 0.22, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXPLOSIVE - 68 KG', w * 0.5, h * 0.74, w - 56);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('crate_lid_stencil', lidMesh, matLidStencil, [L.baseW * 0.42, L.baseD * 0.56], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cradleH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shellCenterY, 0], [0, 0, 0], {
    accepts: ['projectile', 'pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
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