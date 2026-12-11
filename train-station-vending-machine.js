// Asset: train_station_vending_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'train_station_vending_machine',
  name: 'Train Station Vending Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_kiosk', 'customizable_colorway'],
  sceneTags: ['train_station', 'vending_machine', 'commuter', 'retro_tech', 'beverage', 'prop', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed pickup chute for dispensed beverage cans, bottles, or commuter items',
    top_stack: 'Top roof deck for station signage, CCTV dome, or small rooftop props',
    slot_1: 'Left side rail mount for commuter poster frame or transit notice board'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_crimson',
      options: ['metro_crimson', 'commuter_blue', 'vintage_mint']
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.82,
      max: 1.24,
      step: 0.06
    },
    hasTopCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideRecycleBin: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Express Crimson',
      values: { colorway: 'metro_crimson', cabinetWidth: 1.02, hasTopCanopy: true, hasSideRecycleBin: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Platform Kiosk',
      values: { colorway: 'commuter_blue', cabinetWidth: 0.82, hasTopCanopy: false, hasSideRecycleBin: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Terminal Station Unit',
      values: { colorway: 'metro_crimson', cabinetWidth: 1.24, hasTopCanopy: true, hasSideRecycleBin: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late-Night Commuter Glow',
      values: { colorway: 'commuter_blue', cabinetWidth: 1.02, hasTopCanopy: true, hasSideRecycleBin: false, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Mint With Bin',
      values: { colorway: 'vintage_mint', cabinetWidth: 1.12, hasTopCanopy: false, hasSideRecycleBin: true, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'commuter_ticket_gate',
    'station_platform_bench',
    'metro_departure_board',
    'platform_trash_bin_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_crimson', 'commuter_blue', 'vintage_mint'], 'metro_crimson');
  const cabinetWidth = clamp(options.cabinetWidth, 0.82, 1.24, 1.02);
  const hasTopCanopy = options.hasTopCanopy !== undefined ? Boolean(options.hasTopCanopy) : true;
  const hasSideRecycleBin = options.hasSideRecycleBin !== undefined ? Boolean(options.hasSideRecycleBin) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, cabinetWidth, hasTopCanopy, hasSideRecycleBin, openAmount, nightMode, scale: scaleVal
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
    metro_crimson: {
      body: '#C93B4B',
      bodyAccent: '#FFF6E5',
      trim: '#2F3540',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      bin: '#3B6EA5',
      led: '#00E5FF',
      marquee: '#FF9E2C',
      canA: '#E54B4B',
      canB: '#2F6FD6',
      canC: '#56A846'
    },
    commuter_blue: {
      body: '#2F6FD6',
      bodyAccent: '#EEF5FB',
      trim: '#2A303A',
      metal: '#C2CDD8',
      brass: '#D9A74A',
      bin: '#3B8C5A',
      led: '#00E5FF',
      marquee: '#52D1FF',
      canA: '#FF9E2C',
      canB: '#C93B4B',
      canC: '#3B8C5A'
    },
    vintage_mint: {
      body: '#4FA68C',
      bodyAccent: '#FFF6E5',
      trim: '#3A414A',
      metal: '#C8D0D6',
      brass: '#D4A24C',
      bin: '#D97B43',
      led: '#FF9E2C',
      marquee: '#FFE08A',
      canA: '#C93B4B',
      canB: '#E2A83B',
      canC: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_crimson;

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.68 * S;
  const footH = 0.052 * S;
  const plinthH = 0.095 * S;
  const lowerH = 0.64 * S;
  const fasciaH = 0.22 * S;
  const upperH = 0.86 * S;
  const crownH = 0.055 * S;
  const lowerBaseY = footH + plinthH;
  const fasciaBaseY = lowerBaseY + lowerH;
  const upperBaseY = fasciaBaseY + fasciaH;
  const roofBaseY = upperBaseY + upperH;
  const roofTopY = roofBaseY + crownH;
  const displayBorder = 0.068 * S;
  const displayRecess = 0.28 * S;
  const chuteW = Math.min(cabW * 0.62, 0.64 * S);
  const chuteH = 0.27 * S;
  const chuteD = 0.24 * S;
  const chuteCenterY = lowerBaseY + lowerH * 0.44;
  const chuteHingeY = chuteCenterY + chuteH * 0.5 - 0.032 * S;
  const chuteFrontZ = cabD * 0.5 + 0.014 * S;
  const canopyH = hasTopCanopy ? 0.22 * S : 0;
  const binW = 0.34 * S;
  const binH = 0.78 * S;
  const binD = 0.40 * S;
  const binGap = 0.032 * S;
  const binCenterX = cabW * 0.5 + binGap + binW * 0.5;
  const rFoot = 0.036 * S;
  const rCan = 0.033 * S;
  const rBottle = 0.030 * S;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, lowerH, fasciaH, upperH, crownH,
    lowerBaseY, fasciaBaseY, upperBaseY, roofBaseY, roofTopY,
    displayBorder, displayRecess, chuteW, chuteH, chuteD,
    chuteCenterY, chuteHingeY, chuteFrontZ,
    canopyH, binW, binH, binD, binGap, binCenterX,
    rFoot, rCan, rBottle, hasTopCanopy, hasSideRecycleBin
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_vending_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25,
    weathering: 'subtle'
  });
  const matCream = makeMat('mat_vending_cream', 'primary_surface', {
    color: pal.bodyAccent, roughness: 0.44, metalness: 0.06
  });
  const matTrim = makeMat('mat_vending_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.3
  });
  const matMetal = makeMat('mat_vending_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_vending_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBin = makeMat('mat_recycle_bin', 'secondary_trim', {
    color: pal.bin, roughness: 0.52, metalness: 0.08
  });
  const matGlass = makeMat('mat_showcase_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_led_accent', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.45
  });
  const matMarqueeGlow = makeMat('mat_marquee_glow', 'emissive_core', {
    color: pal.marquee, roughness: 0.18, metalness: 0.05,
    emissive: pal.marquee, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: pal.marquee, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.marquee, nightEmissiveIntensity: 1.35
  });
  const matCanA = makeMat('mat_can_a', 'cloth_accent', { color: pal.canA, roughness: 0.42, metalness: 0.28 });
  const matCanB = makeMat('mat_can_b', 'cloth_accent', { color: pal.canB, roughness: 0.42, metalness: 0.28 });
  const matCanC = makeMat('mat_can_c', 'cloth_accent', { color: pal.canC, roughness: 0.42, metalness: 0.28 });
  const matLabel = makeMat('mat_product_label', 'wood_natural', { color: '#F5EFE2', roughness: 0.74, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_crimson;
    if (matByName.mat_vending_body) matByName.mat_vending_body.color.set(p.body);
    if (matByName.mat_vending_cream) matByName.mat_vending_cream.color.set(p.bodyAccent);
    if (matByName.mat_vending_trim) matByName.mat_vending_trim.color.set(p.trim);
    if (matByName.mat_vending_metal) matByName.mat_vending_metal.color.set(p.metal);
    if (matByName.mat_vending_brass) matByName.mat_vending_brass.color.set(p.brass);
    if (matByName.mat_recycle_bin) matByName.mat_recycle_bin.color.set(p.bin);
    if (matByName.mat_can_a) matByName.mat_can_a.color.set(p.canA);
    if (matByName.mat_can_b) matByName.mat_can_b.color.set(p.canB);
    if (matByName.mat_can_c) matByName.mat_can_c.color.set(p.canC);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(p.led);
      setDayEmissive(matByName.mat_led_accent, p.led, 0.22);
      setNightEmissive(matByName.mat_led_accent, p.led, 1.45);
    }
    if (matByName.mat_marquee_glow) {
      matByName.mat_marquee_glow.color.set(p.marquee);
      setDayEmissive(matByName.mat_marquee_glow, p.marquee, 0.24);
      setNightEmissive(matByName.mat_marquee_glow, p.marquee, 1.35);
    }
  });

  const mainColliderParts = [];

  // 1. Leveling feet & recessed kick-plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.06, L.footH * 0.38],
    [L.rFoot * 0.72, L.footH * 0.55], [L.rFoot * 0.72, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`vending_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.cabW * 0.5 - 0.085 * S), 0, sz * (L.cabD * 0.5 - 0.085 * S));
      animGroup.add(foot);
      mainColliderParts.push(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.cabW - 0.044 * S, L.plinthH + 0.016 * S, L.cabD - 0.044 * S, 0.014 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('vending_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  mainColliderParts.push(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower cabinet body + mid control fascia + upper recessed showcase bay
  const lowerGeo = makeRoundedBox(L.cabW, L.lowerH, L.cabD, 0.022 * S, 2, smooth);
  const lowerMesh = markNamedPart(makeMesh('vending_lower_body', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerBaseY + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  mainColliderParts.push(lowerMesh);
  lowerGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, L.fasciaH, L.cabD + 0.016 * S, 0.016 * S, 2, smooth));
  const fasciaMesh = markNamedPart(makeMesh('vending_control_fascia', fasciaGeo, matTrim));
  fasciaMesh.position.set(0, L.fasciaBaseY + L.fasciaH * 0.5, 0.004 * S);
  animGroup.add(fasciaMesh);
  mainColliderParts.push(fasciaMesh);
  fasciaGeo.dispose();

  const upperGeo = makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.displayBorder, L.displayRecess, 0.020 * S, { upAxis: '+z' });
  const upperMesh = markNamedPart(makeMesh('vending_showcase_cabinet', upperGeo, matBody));
  upperMesh.position.set(0, L.upperBaseY + L.upperH * 0.5, 0);
  animGroup.add(upperMesh);
  mainColliderParts.push(upperMesh);
  upperGeo.dispose();

  const innerBackGeo = makeRoundedBox(L.cabW - L.displayBorder * 2.15, L.upperH - L.displayBorder * 2.15, 0.018 * S, 0.006 * S, 1, 2.6);
  const innerBack = makeMesh('vending_showcase_liner', innerBackGeo, matCream);
  innerBack.position.set(0, L.upperBaseY + L.upperH * 0.5, L.cabD * 0.5 - L.displayRecess + 0.012 * S);
  animGroup.add(innerBack);
  innerBackGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.crownH, L.cabD + 0.024 * S, 0.016 * S, 2, smooth));
  const crownMesh = markNamedPart(makeMesh('vending_roof_crown', crownGeo, matTrim));
  crownMesh.position.set(0, L.roofBaseY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  mainColliderParts.push(crownMesh);
  crownGeo.dispose();

  // 3. Recessed pickup chute bay + hinged push flap (door_l_pivot) + dispensed can
  const chuteFrameGeo = makeRecessedPanel(L.chuteW, L.chuteH, L.chuteD, 0.028 * S, L.chuteD - 0.036 * S, 0.012 * S, { upAxis: '+z' });
  const chuteFrame = markNamedPart(makeMesh('vending_pickup_chute', chuteFrameGeo, matTrim));
  chuteFrame.position.set(-L.cabW * 0.07, L.chuteCenterY, L.chuteFrontZ - L.chuteD * 0.5 + 0.018 * S);
  animGroup.add(chuteFrame);
  chuteFrameGeo.dispose();

  const chuteHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW + 0.032 * S, 0.026 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const chuteHood = makeMesh('vending_chute_brow', chuteHoodGeo, matMetal);
  chuteHood.position.set(-L.cabW * 0.07, L.chuteCenterY + L.chuteH * 0.5 + 0.008 * S, L.chuteFrontZ + 0.012 * S);
  animGroup.add(chuteHood);
  chuteHoodGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.cabW * 0.07, L.chuteHingeY, L.chuteFrontZ - 0.004 * S], {
    role: 'chute_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const flapH = L.chuteH - 0.068 * S;
  const flapW = L.chuteW - 0.068 * S;
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW, flapH, 0.016 * S, 0.006 * S, 1, 2.8));
  const flapMesh = markNamedPart(makeMesh('vending_chute_flap', flapGeo, matMetal));
  flapMesh.position.set(0, -flapH * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const flapBarGeo = makeRoundedBox(flapW * 0.62, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.6);
  const flapBar = makeMesh('vending_chute_push_bar', flapBarGeo, matBrass);
  flapBar.position.set(0, -flapH * 0.72, 0.011 * S);
  flapOffset.add(flapBar);
  flapBarGeo.dispose();

  // Dispensed beverage can resting inside pickup chute tray
  const canGeo = makeLatheProfile([
    [0, 0], [L.rCan * 0.88, 0], [L.rCan, 0.010 * S],
    [L.rCan, 0.105 * S], [L.rCan * 0.86, 0.118 * S], [0, 0.118 * S]
  ], 12);
  const dispensedCan = makeMesh('vending_dispensed_can', canGeo, matCanA);
  dispensedCan.rotation.z = Math.PI * 0.5;
  dispensedCan.rotation.y = 0.24;
  dispensedCan.position.set(-L.cabW * 0.07 + 0.04 * S, L.chuteCenterY - L.chuteH * 0.5 + 0.028 * S + L.rCan, L.chuteFrontZ - 0.11 * S);
  animGroup.add(dispensedCan);

  // 4. Showcase interior shelves, LED light bar, products & front glass
  const innerW = L.cabW - L.displayBorder * 2.18;
  const shelfD = L.displayRecess - 0.062 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW, 0.020 * S, shelfD, 0.006 * S, 1, 2.8));
  const railGeo = makeRoundedBox(innerW - 0.016 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const bottleGeo = makeLatheProfile([
    [0, 0], [L.rBottle * 0.92, 0], [L.rBottle, 0.014 * S],
    [L.rBottle, 0.092 * S], [L.rBottle * 0.42, 0.132 * S],
    [L.rBottle * 0.44, 0.156 * S], [0, 0.156 * S]
  ], 12);
  const cartonGeo = makeRoundedBox(0.056 * S, 0.118 * S, 0.056 * S, 0.008 * S, 1, 2.8);

  const prodMats = [matCanA, matCanB, matCanC, matLabel];
  const cols = Math.max(4, Math.floor(innerW / (0.125 * S)));
  const shelfZ = L.cabD * 0.5 - L.displayRecess + shelfD * 0.5 + 0.024 * S;

  for (let row = 0; row < 3; row++) {
    const sy = L.upperBaseY + L.displayBorder + 0.04 * S + row * (L.upperH - L.displayBorder * 2.2) * 0.33;
    const shelf = makeMesh(`vending_shelf_${row + 1}`, shelfGeo, matMetal);
    shelf.position.set(0, sy, shelfZ);
    animGroup.add(shelf);

    const rail = makeMesh(`vending_price_rail_${row + 1}`, railGeo, matTrim);
    rail.position.set(0, sy - 0.008 * S, shelfZ + shelfD * 0.5 + 0.004 * S);
    animGroup.add(rail);

    for (let c = 0; c < cols; c++) {
      const frac = cols > 1 ? (c / (cols - 1)) - 0.5 : 0;
      const px = frac * (innerW - 0.12 * S);
      const pMat = prodMats[(row * 2 + c) % prodMats.length];
      const useGeo = row === 0 ? canGeo : (row === 1 ? bottleGeo : cartonGeo);
      const prod = makeMesh(`vending_item_${row + 1}_${c + 1}`, useGeo, pMat);
      const baseOffset = row === 2 ? 0.059 * S : 0;
      prod.position.set(px, sy + 0.010 * S + baseOffset, shelfZ + 0.016 * S);
      prod.rotation.y = (rand() - 0.5) * 0.28;
      animGroup.add(prod);
    }
  }
  canGeo.dispose(); bottleGeo.dispose(); cartonGeo.dispose(); shelfGeo.dispose(); railGeo.dispose();

  const ledBarGeo = makeRoundedBox(innerW - 0.04 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.6);
  const ledBar = markNamedPart(makeMesh('vending_showcase_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.upperBaseY + L.upperH - L.displayBorder - 0.018 * S, L.cabD * 0.5 - 0.075 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const glassGeo = makeRoundedBox(innerW + 0.012 * S, L.upperH - L.displayBorder * 2.02, 0.010 * S, 0.003 * S, 1, 3.0);
  const glassMesh = markNamedPart(makeMesh('vending_showcase_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.upperBaseY + L.upperH * 0.5, L.cabD * 0.5 - 0.022 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Front control fascia: tactile selection buttons, IC card pad, coin slot, return lever & LED screen
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.030 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const btnLedGeo = makeRoundedBox(0.032 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  const btnStartX = -L.cabW * 0.36;
  const btnStepX = Math.min(0.072 * S, (L.cabW * 0.48) / 5);
  const fasciaFrontZ = L.cabD * 0.5 + 0.016 * S;

  for (let i = 0; i < 6; i++) {
    const bx = btnStartX + i * btnStepX;
    const btn = makeMesh(`vending_select_btn_${i + 1}`, btnGeo, i % 2 === 0 ? matCream : matMetal);
    btn.position.set(bx, L.fasciaBaseY + L.fasciaH * 0.58, fasciaFrontZ + 0.006 * S);
    animGroup.add(btn);

    const bLed = makeMesh(`vending_select_led_${i + 1}`, btnLedGeo, i % 3 === 0 ? matMarqueeGlow : matLed, false);
    bLed.position.set(bx, L.fasciaBaseY + L.fasciaH * 0.28, fasciaFrontZ + 0.004 * S);
    animGroup.add(bLed);
  }
  btnGeo.dispose(); btnLedGeo.dispose();

  // Payment cluster on right side of fascia
  const payX = L.cabW * 0.27;
  const icPadGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.046 * S, 0.014 * S], [0.040 * S, 0.020 * S], [0, 0.020 * S]
  ], 16);
  const icPad = markNamedPart(makeMesh('vending_ic_card_pad', icPadGeo, matMetal));
  icPad.rotation.x = Math.PI * 0.5;
  icPad.position.set(payX, L.fasciaBaseY + L.fasciaH * 0.50, fasciaFrontZ);
  animGroup.add(icPad);
  icPadGeo.dispose();

  const matIcDecal = makeCanvasDecal('mat_ic_card_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2738';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IC', w * 0.5, h * 0.5, w * 0.58);
  }, {
    width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.12,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.15,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('vending_ic_decal', icPad, matIcDecal, [0.072 * S, 0.072 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Coin return lever (articulated lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.cabW * 0.40, L.fasciaBaseY + L.fasciaH * 0.56, fasciaFrontZ + 0.006 * S], {
    role: 'coin_return_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 35] }
  }));
  const leverStemGeo = makeRoundedBox(0.022 * S, 0.048 * S, 0.022 * S, 0.006 * S, 1, 2.8);
  const leverMesh = makeMesh('vending_coin_lever', leverStemGeo, matBrass);
  leverMesh.position.set(0, -0.016 * S, 0.008 * S);
  leverPivot.add(leverMesh);
  leverStemGeo.dispose();

  // Digital price / commuter status screen on lower-right front panel
  const screenBezelGeo = makeRecessedPanel(0.20 * S, 0.11 * S, 0.026 * S, 0.014 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('vending_status_bezel', screenBezelGeo, matTrim));
  screenBezel.position.set(L.cabW * 0.34, L.chuteCenterY + 0.055 * S, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_vending_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('¥140 READY', w * 0.5, h * 0.45, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('TAP IC / COIN', w * 0.5, h * 0.78, w - 28);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('vending_status_screen', screenBezel, matScreenDecal, [0.165 * S, 0.078 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 6. Optional Top Station Header Marquee Canopy + Roof Vent (structure knob)
  if (L.hasTopCanopy) {
    const marqueeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.04 * S, L.canopyH, L.cabD * 0.44, 0.018 * S, 2, smooth));
    const marqueeBox = markNamedPart(makeMesh('vending_top_marquee', marqueeBoxGeo, matTrim));
    marqueeBox.position.set(0, L.roofTopY + L.canopyH * 0.5 - 0.008 * S, L.cabD * 0.22);
    animGroup.add(marqueeBox);
    mainColliderParts.push(marqueeBox);
    marqueeBoxGeo.dispose();

    const visorPts = [
      [0, 0], [0.22 * S, 0], [0.18 * S, 0.055 * S], [0, 0.082 * S]
    ];
    const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorPts, L.cabW + 0.036 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const visorMesh = makeMesh('vending_rain_visor', visorGeo, matBody);
    visorMesh.position.set(0, L.roofTopY + L.canopyH - 0.042 * S, L.cabD * 0.40);
    animGroup.add(visorMesh);
    visorGeo.dispose();

    const matMarqueeDecal = makeCanvasDecal('mat_station_marquee_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C2330';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.fillRect(0, 0, w, 18);
      ctx2d.fillRect(0, h - 18, w, 18);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('METRO DRINKS · P4', w * 0.5, h * 0.52, w - 40);
    }, {
      width: 512, height: 128, transparent: false, roughness: 0.20, metalness: 0.06,
      dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.24,
      nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('vending_marquee_sign', marqueeBox, matMarqueeDecal, [L.cabW - 0.11 * S, L.canopyH * 0.68], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const roofVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.46, 0.095 * S, L.cabD * 0.34, 0.012 * S, 1, 2.8));
    const roofVent = makeMesh('vending_roof_condenser', roofVentGeo, matMetal);
    roofVent.position.set(0, L.roofTopY + 0.042 * S, -L.cabD * 0.22);
    animGroup.add(roofVent);
    roofVentGeo.dispose();
  }

  // 7. Side rub-rails, back-3/4 service panel, louvers & power conduit
  const railSideGeo = makeRoundedBox(0.022 * S, L.lowerH + L.upperH * 0.85, 0.044 * S, 0.008 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`vending_side_bumper_${sx > 0 ? 'l' : 'r'}`, railSideGeo, matTrim);
    sideRail.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.lowerBaseY + (L.lowerH + L.upperH) * 0.45, -L.cabD * 0.36);
    animGroup.add(sideRail);
  }
  railSideGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.72, L.upperH * 0.68, 0.036 * S, 0.028 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('vending_rear_service_panel', rearPanelGeo, matMetal));
  rearPanel.position.set(0, L.upperBaseY + L.upperH * 0.50, -L.cabD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const slatGeo = makeRoundedBox(L.cabW * 0.64, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.8);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`vending_rear_louver_${i + 1}`, slatGeo, matTrim);
    slat.position.set(0, L.lowerBaseY + 0.14 * S + i * 0.072 * S, -L.cabD * 0.5 - 0.008 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const junctionGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.048 * S, 0.008 * S, 1, 2.8);
  const junctionBox = makeMesh('vending_power_junction', junctionGeo, matTrim);
  junctionBox.position.set(-L.cabW * 0.32, L.lowerBaseY + 0.18 * S, -L.cabD * 0.5 - 0.016 * S);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-L.cabW * 0.32, L.lowerBaseY + 0.12 * S, -L.cabD * 0.5 - 0.026 * S],
    [-L.cabW * 0.34, L.lowerBaseY + 0.04 * S, -L.cabD * 0.5 - 0.055 * S],
    [-L.cabW * 0.22, L.footH + 0.03 * S, -L.cabD * 0.5 - 0.042 * S],
    [-L.cabW * 0.14, L.footH + 0.03 * S, -L.cabD * 0.5 + 0.02 * S]
  ], 0.011 * S, 12, 8);
  const cableMesh = makeMesh('vending_power_conduit', cableGeo, matTrim);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const matSideDecal = makeCanvasDecal('mat_side_route_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F3540';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LINE 04', w * 0.5, 24, w - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('COLD', w * 0.5, h * 0.56, w - 20);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('& HOT', w * 0.5, h * 0.84, w - 20);
  }, { width: 128, height: 160, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('vending_side_poster', upperMesh, matSideDecal, [0.30 * S, 0.38 * S], {
    face: '-x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 8. Optional Side-Mounted Bottle & Can Recycling Bin (structure knob)
  const binColliderParts = [];
  if (L.hasSideRecycleBin) {
    const binBodyGeo = makeRoundedBox(L.binW, L.binH, L.binD, 0.020 * S, 2, smooth);
    const binBody = markNamedPart(makeMesh('vending_recycle_bin', binBodyGeo, matBin));
    binBody.position.set(L.binCenterX, L.binH * 0.5, 0.04 * S);
    animGroup.add(binBody);
    binColliderParts.push(binBody);
    binBodyGeo.dispose();

    const binHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.016 * S, 0.14 * S, L.binD + 0.016 * S, 0.022 * S, 2, smooth));
    const binHood = makeMesh('vending_recycle_hood', binHoodGeo, matCream);
    binHood.position.set(L.binCenterX, L.binH + 0.062 * S, 0.04 * S);
    animGroup.add(binHood);
    binColliderParts.push(binHood);
    binHoodGeo.dispose();

    const portGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.056 * S, 0.022 * S], [0.044 * S, 0.022 * S], [0.044 * S, 0.006 * S], [0, 0.006 * S]
    ], 14);
    for (const [idx, ox] of [[-0.072 * S], [0.072 * S]].map((v, i) => [i + 1, v[0]])) {
      const port = makeMesh(`vending_recycle_port_${idx}`, portGeo, matTrim);
      port.rotation.x = Math.PI * 0.5;
      port.position.set(L.binCenterX + ox, L.binH + 0.062 * S, 0.04 * S + L.binD * 0.5 + 0.002 * S);
      animGroup.add(port);
    }
    portGeo.dispose();

    // Twin steel mounting brackets bridging cabinet and bin cleanly
    for (const [bi, by] of [[1, 0.24 * S], [2, 0.62 * S]]) {
      makeStrutBetween(
        `vending_bin_bracket_${bi}`,
        [L.cabW * 0.5 - 0.018 * S, by, 0.04 * S],
        [L.binCenterX - L.binW * 0.5 + 0.018 * S, by, 0.04 * S],
        0.018 * S, matMetal, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const matRecycleDecal = makeCanvasDecal('mat_recycle_bin_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3B8C5A';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#3B8C5A';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PET / CAN', w * 0.5, h * 0.45, w - 32);
      ctx2d.fillStyle = '#2F3540';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('RECYCLE', w * 0.5, h * 0.76, w - 32);
    }, { width: 192, height: 128, roughness: 0.46, metalness: 0.04 });
    mountSurfaceDecal('vending_recycle_sign', binBody, matRecycleDecal, [L.binW * 0.76, 0.16 * S], {
      face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [-L.cabW * 0.07, L.chuteCenterY - L.chuteH * 0.25, L.chuteFrontZ - 0.10 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY + (L.hasTopCanopy ? L.canopyH : 0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.cabW * 0.5 - 0.012 * S, L.upperBaseY + L.upperH * 0.5, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(mainColliderParts, {
    name: 'col_vending_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (binColliderParts.length > 0) {
    addAutoCollider(binColliderParts, {
      name: 'col_recycle_bin',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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