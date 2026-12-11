// Asset: corkscrew_wine_opener | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade Winged Corkscrew Wine Opener with articulated rack-and-pinion wings,
// helical steel worm, turning bottle-opener loop, and optional sommelier display plinth.

export const meta = {
  id: 'corkscrew_wine_opener',
  name: 'Winged Corkscrew Wine Opener',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'handheld_tool', 'articulated_wings', 'customizable_colorway'],
  sceneTags: ['corkscrew', 'wine', 'opener', 'kitchen', 'sommelier', 'product', 'ecommerce'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top turning handle for product callout tags or status badges',
    grip: 'Central collar grip anchor for handheld tool attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'antique_brass', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasDisplayPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armLift: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Sommelier',
      values: { colorway: 'brushed_steel', accentColor: '', bodyHeight: 1.05, hasDisplayPlinth: true, armLift: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Tool',
      values: { colorway: 'matte_obsidian', accentColor: '', bodyHeight: 0.85, hasDisplayPlinth: false, armLift: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Antique Brass Reserve',
      values: { colorway: 'antique_brass', accentColor: '', bodyHeight: 1.25, hasDisplayPlinth: true, armLift: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Cellar Showcase Night',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', bodyHeight: 1.05, hasDisplayPlinth: true, armLift: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide-Wing Brass Standalone',
      values: { colorway: 'antique_brass', accentColor: '#C93B4B', bodyHeight: 1.15, hasDisplayPlinth: false, armLift: 0.90, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_wine_bottle',
    'crystal_wine_decanter',
    'foil_cutter_tool',
    'oak_wine_barrel_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'antique_brass', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.85, 1.25, 1.05);
  const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
  const armLift = clamp(options.armLift, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasDisplayPlinth, armLift, nightMode, scale: S
  });

  const PALETTES = {
    brushed_steel: {
      body: '#B8C4D0',
      chrome: '#DDE5EE',
      trim: '#D4A24C',
      grip: '#6E4726',
      rubber: '#2B3038',
      plinth: '#4A3121',
      glow: '#00E5FF',
      cork: '#C9A472'
    },
    antique_brass: {
      body: '#C89B4B',
      chrome: '#D2D8E0',
      trim: '#8A5D28',
      grip: '#4D2C1B',
      rubber: '#2E2622',
      plinth: '#3B2318',
      glow: '#FF9E2C',
      cork: '#C69F6B'
    },
    matte_obsidian: {
      body: '#363C46',
      chrome: '#C4CED8',
      trim: '#C93B4B',
      grip: '#262A32',
      rubber: '#1C2026',
      plinth: '#232730',
      glow: '#FF3B6B',
      cork: '#CCA776'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const H = bodyHeight * S;
  const plinthW = 0.72 * S;
  const plinthH = 0.13 * S;
  const plinthD = 0.56 * S;
  const footH = 0.022 * S;
  const plinthTopY = footH + plinthH;
  const baseY = hasDisplayPlinth ? (plinthTopY + 0.012 * S) : 0;

  const bellH = H * 0.44;
  const neckH = H * 0.19;
  const rBellBotOut = 0.145 * S;
  const rBellBotIn = 0.118 * S;
  const rBellMidOut = 0.122 * S;
  const rBellMidIn = 0.098 * S;
  const rBellTopOut = 0.095 * S;
  const rBellTopIn = 0.072 * S;
  const rCollarOut = 0.068 * S;

  const collarCenterY = baseY + bellH + neckH * 0.52;
  const collarW = 0.205 * S;
  const collarH = neckH * 0.92;
  const collarD = 0.142 * S;

  const hingeX = 0.088 * S;
  const hingeY = collarCenterY;
  const rGearOuter = 0.056 * S;
  const rGearInner = 0.039 * S;
  const wingLen = H * 0.42;
  const liftRad = 0.24 + armLift * 1.42;

  const rShaft = 0.020 * S;
  const rWormHelix = 0.032 * S;
  const screwTopRestY = baseY + bellH + neckH + H * 0.23;
  const screwLiftY = (0.45 - armLift) * (H * 0.11);

  const L = strictLayout({
    S, H, plinthW, plinthH, plinthD, footH, plinthTopY, baseY,
    bellH, neckH, rBellBotOut, rBellBotIn, rBellMidOut, rBellMidIn,
    rBellTopOut, rBellTopIn, rCollarOut, collarCenterY, collarW, collarH, collarD,
    hingeX, hingeY, rGearOuter, rGearInner, wingLen, liftRad,
    rShaft, rWormHelix, screwTopRestY, screwLiftY
  });

  const matBody = makeMat('mat_cs_body', 'metal_hardware', {
    color: pal.body, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
  });
  const matChrome = makeMat('mat_cs_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
  });
  const matTrim = makeMat('mat_cs_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGrip = makeMat('mat_cs_grip', 'wood_natural', {
    color: pal.grip, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matRubber = makeMat('mat_cs_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPlinth = makeMat('mat_cs_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.76, metalness: 0.02
  });
  const matCork = makeMat('mat_cs_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microKind: 'cork'
  });
  const matGlow = makeMat('mat_cs_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cs_body) matByName.mat_cs_body.color.set(p.body);
    if (matByName.mat_cs_chrome) matByName.mat_cs_chrome.color.set(p.chrome);
    if (matByName.mat_cs_trim) matByName.mat_cs_trim.color.set(p.trim);
    if (matByName.mat_cs_grip) matByName.mat_cs_grip.color.set(p.grip);
    if (matByName.mat_cs_rubber) matByName.mat_cs_rubber.color.set(p.rubber);
    if (matByName.mat_cs_plinth) matByName.mat_cs_plinth.color.set(p.plinth);
    if (matByName.mat_cs_cork) matByName.mat_cs_cork.color.set(p.cork);
    if (matByName.mat_cs_glow) {
      matByName.mat_cs_glow.color.set(g);
      setDayEmissive(matByName.mat_cs_glow, g, 0.22);
      setNightEmissive(matByName.mat_cs_glow, g, 1.45);
    }
  });

  // 1. Optional Sommelier Display Plinth, Spec Plaque & Companion Wine Cork
  if (hasDisplayPlinth) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness);
    const plinthMesh = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.009 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const rPad = 0.195 * S;
    const padGeo = makeLatheProfile([
      [0, 0],
      [rPad, 0],
      [rPad, 0.012 * S],
      [rPad - 0.010 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 28);
    const padMesh = markNamedPart(makeMesh('plinth_turntable_pad', padGeo, matTrim));
    padMesh.position.set(0, L.plinthTopY - 0.006 * S, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(rPad + 0.005 * S, 0.0065 * S, 8, 32);
    const glowRing = makeMesh('plinth_accent_ring', glowRingGeo, matGlow, false);
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(0, L.plinthTopY + 0.005 * S, 0);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.084 * S, 0.036 * S, 0.009 * S, 2, 2.6));
    const plaqueHousing = markNamedPart(makeMesh('plinth_spec_bezel', plaqueHousingGeo, matTrim));
    mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueHousingGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_cs_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151820';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 7;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F7F3EA';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SOMMELIER RESERVE', w * 0.5, h * 0.39, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = '600 24px sans-serif';
      ctx2d.fillText('WINGED CORKSCREW · NO. 01', w * 0.5, h * 0.72, w - 64);
    }, {
      width: 512,
      height: 160,
      transparent: false,
      roughness: 0.28,
      metalness: 0.15,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.16,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.10,
      nightUseAccent: true
    });
    mountSurfaceDecal('plinth_spec_face', plaqueHousing, matPlaque, [0.295 * S, 0.062 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rCork = 0.048 * S;
    const corkH = 0.125 * S;
    const corkGeo = makeLatheProfile([
      [0, 0],
      [rCork * 0.94, 0],
      [rCork, 0.014 * S],
      [rCork * 0.98, corkH * 0.50],
      [rCork * 1.01, corkH - 0.014 * S],
      [rCork * 0.92, corkH],
      [0, corkH]
    ], 18);
    const corkMesh = markNamedPart(makeMesh('companion_wine_cork', corkGeo, matCork));
    corkMesh.position.set(0.245 * S, L.plinthTopY - 0.004 * S, 0.145 * S);
    corkMesh.rotation.y = 0.42;
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const corkBandGeo = new THREE.TorusGeometry(rCork * 0.99, 0.0055 * S, 6, 18);
    const corkBand = makeMesh('companion_cork_band', corkBandGeo, matTrim);
    corkBand.rotation.x = Math.PI * 0.5;
    corkBand.position.set(0.245 * S, L.plinthTopY + corkH * 0.52, 0.145 * S);
    animGroup.add(corkBand);
    corkBandGeo.dispose();
  }

  // 2. Sculpted Hollow Bell Housing (Bottle-Neck Skirt) & Base Gasket
  const bellGeo = makeLatheProfile([
    [0, L.bellH * 0.80],
    [L.rBellTopIn, L.bellH * 0.80],
    [L.rBellMidIn, L.bellH * 0.42],
    [L.rBellBotIn, 0.018 * S],
    [L.rBellBotIn, 0],
    [L.rBellBotOut, 0],
    [L.rBellBotOut + 0.008 * S, 0.022 * S],
    [L.rBellMidOut, L.bellH * 0.44],
    [L.rBellTopOut, L.bellH * 0.86],
    [L.rCollarOut, L.bellH],
    [L.rCollarOut, L.bellH + L.neckH - 0.014 * S],
    [L.rCollarOut - 0.012 * S, L.bellH + L.neckH],
    [0, L.bellH + L.neckH]
  ], 28);
  const bellMesh = markNamedPart(makeMesh('corkscrew_bell_housing', bellGeo, matBody));
  bellMesh.position.set(0, L.baseY, 0);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rBellBotOut + 0.002 * S, 0.013 * S, 10, 28);
  const gasketMesh = markNamedPart(makeMesh('bell_grip_gasket', gasketGeo, matRubber));
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, L.baseY + 0.013 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const shoulderRingGeo = new THREE.TorusGeometry(L.rBellTopOut + 0.004 * S, 0.011 * S, 8, 26);
  const shoulderRing = makeMesh('bell_shoulder_ring', shoulderRingGeo, matTrim);
  shoulderRing.rotation.x = Math.PI * 0.5;
  shoulderRing.position.set(0, L.baseY + L.bellH * 0.88, 0);
  animGroup.add(shoulderRing);
  shoulderRingGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bellH * 0.68, 0.026 * S, 0.007 * S, 2, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const rRib = L.rBellMidOut + 0.004 * S;
    const rib = makeMesh(`bell_flute_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(Math.cos(ang) * rRib, L.baseY + L.bellH * 0.44, Math.sin(ang) * rRib);
    rib.rotation.y = -ang;
    rib.rotation.z = 0.11;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Front & Back Sculpted Bell Medallion Plates (4-View Detail)
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.145 * S, 0.022 * S, 0.010 * S, 2, 2.5));
  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const plate = makeMesh(`bell_medallion_${tag}`, badgePlateGeo, matTrim);
    plate.position.set(0, L.baseY + L.bellH * 0.46, sz * (L.rBellMidOut + 0.005 * S));
    plate.rotation.x = -sz * 0.10;
    animGroup.add(plate);
  }
  badgePlateGeo.dispose();

  // 3. Central Rack-and-Pinion Gear Collar Housing
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.022 * S, 2, roleProfile.smoothness));
  const collarMesh = markNamedPart(makeMesh('gear_collar_housing', collarGeo, matBody));
  collarMesh.position.set(0, L.collarCenterY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const frontWindow = makeMesh(
    'collar_front_window',
    makeRecessedPanel(L.collarW * 0.56, L.collarH * 0.58, 0.028 * S, 0.016 * S, 0.016 * S, 0.005 * S),
    matRubber
  );
  frontWindow.position.set(0, L.collarCenterY, L.collarD * 0.5 - 0.006 * S);
  animGroup.add(frontWindow);

  const rearPlate = makeMesh(
    'collar_rear_service_plate',
    makeRecessedPanel(L.collarW * 0.56, L.collarH * 0.58, 0.028 * S, 0.016 * S, 0.016 * S, 0.005 * S),
    matRubber
  );
  rearPlate.rotation.y = Math.PI;
  rearPlate.position.set(0, L.collarCenterY, -L.collarD * 0.5 + 0.006 * S);
  animGroup.add(rearPlate);

  const collarTopCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCollarOut * 0.92, 0],
    [L.rCollarOut * 0.88, 0.022 * S],
    [L.rShaft + 0.018 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 22);
  const collarTopCap = makeMesh('collar_top_bushing', collarTopCapGeo, matTrim);
  collarTopCap.position.set(0, L.baseY + L.bellH + L.neckH - 0.008 * S, 0);
  animGroup.add(collarTopCap);
  collarTopCapGeo.dispose();

  const statusGemGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const statusGem = makeMesh('collar_status_jewel', statusGemGeo, matGlow, false);
  statusGem.position.set(0, L.collarCenterY, L.collarD * 0.5 + 0.008 * S);
  animGroup.add(statusGem);
  statusGemGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, L.collarD + 0.026 * S, 8);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`collar_axle_pin_${sx > 0 ? 'l' : 'r'}`, boltGeo, matChrome);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(sx * L.hingeX, L.hingeY, 0);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 4. Articulated Twin Winged Levers (wing_l_pivot & wing_r_pivot — Zeroed Rest Pose!)
  const gearPts = makeCogPoints(10, L.rGearOuter, L.rGearInner, 0.44);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.044 * S, 0.004 * S, {
    axis: 'z',
    bevelSegments: 1
  }));
  const rivetCapGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [sgn * L.hingeX, L.hingeY, 0], {
      role: `lever_wing_${side}`,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: side === 'l' ? [-10, 110] : [-110, 10] },
      defaultOpenRatio: armLift
    }));
    const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_lift_offset`, {
      rot: [0, 0, sgn * L.liftRad]
    });

    const gearMesh = markNamedPart(makeMesh(`wing_pinion_gear_${side}`, gearGeo, matChrome));
    gearMesh.position.set(0, 0, 0);
    wingOffset.add(gearMesh);

    const armPts = [
      [-sgn * 0.024 * S, 0.015 * S],
      [sgn * 0.030 * S, 0.015 * S],
      [sgn * 0.056 * S, -L.wingLen * 0.34],
      [sgn * 0.068 * S, -L.wingLen * 0.78],
      [sgn * 0.058 * S, -L.wingLen],
      [sgn * 0.008 * S, -L.wingLen * 0.98],
      [sgn * 0.010 * S, -L.wingLen * 0.50],
      [-sgn * 0.018 * S, -L.wingLen * 0.14]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.036 * S, 0.008 * S, {
      axis: 'z',
      cornerRadius: 0.010 * S,
      bevelSegments: 2
    }));
    const armMesh = markNamedPart(makeMesh(`wing_lever_arm_${side}`, armGeo, matBody));
    wingOffset.add(armMesh);
    armGeo.dispose();

    const gripPadGeo = makeRoundedBox(0.036 * S, L.wingLen * 0.56, 0.014 * S, 0.006 * S, 2, 2.4);
    for (const sz of [1, -1]) {
      const pad = makeMesh(`wing_grip_inlay_${side}_${sz > 0 ? 'f' : 'b'}`, gripPadGeo, matGrip);
      pad.position.set(sgn * 0.038 * S, -L.wingLen * 0.58, sz * 0.021 * S);
      pad.rotation.z = sgn * 0.05;
      wingOffset.add(pad);
    }
    gripPadGeo.dispose();

    const thumbKnobGeo = makeRoundedBox(0.068 * S, 0.048 * S, 0.052 * S, 0.014 * S, 2, 2.5);
    const thumbKnob = makeMesh(`wing_paddle_tip_${side}`, thumbKnobGeo, matTrim);
    thumbKnob.position.set(sgn * 0.034 * S, -L.wingLen + 0.012 * S, 0);
    wingOffset.add(thumbKnob);
    thumbKnobGeo.dispose();

    for (const sz of [1, -1]) {
      const cap = makeMesh(`wing_pivot_cap_${side}_${sz > 0 ? 'f' : 'b'}`, rivetCapGeo, matTrim);
      cap.position.set(0, 0, sz * (L.collarD * 0.5 + 0.006 * S));
      wingOffset.add(cap);
    }
  }
  gearGeo.dispose();
  rivetCapGeo.dispose();

  // 5. Rotating Central Rack Shaft, Helical Corkscrew Worm & Top Turning Handle
  const screwPivot = markNamedPart(mountPivotAtLocal('screw_handle_pivot', animGroup, [0, L.baseY + L.bellH + L.neckH, 0], {
    role: 'knob_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const screwOffset = makeOffsetGroup(screwPivot, 'screw_travel_offset', {
    pos: [0, L.screwLiftY, 0]
  });

  const shaftBotLocalY = -L.neckH - L.bellH * 0.16;
  const shaftTopLocalY = L.H * 0.22;
  const shaftGeo = makeLatheProfile([
    [0, shaftBotLocalY],
    [L.rShaft, shaftBotLocalY],
    [L.rShaft, shaftTopLocalY],
    [L.rShaft * 1.45, shaftTopLocalY + 0.022 * S],
    [L.rShaft * 1.35, shaftTopLocalY + 0.048 * S],
    [0, shaftTopLocalY + 0.048 * S]
  ], 18);
  const shaftMesh = markNamedPart(makeMesh('central_rack_shaft', shaftGeo, matChrome));
  screwOffset.add(shaftMesh);
  shaftGeo.dispose();

  const rackToothGeo = new THREE.TorusGeometry(L.rShaft + 0.004 * S, 0.0055 * S, 6, 16);
  for (let i = 0; i < 7; i++) {
    const ty = -L.neckH * 0.85 + i * (L.neckH * 0.25);
    const tooth = makeMesh(`rack_collar_tooth_${i + 1}`, rackToothGeo, matTrim);
    tooth.rotation.x = Math.PI * 0.5;
    tooth.position.set(0, ty, 0);
    screwOffset.add(tooth);
  }
  rackToothGeo.dispose();

  // Helical Steel Corkscrew Worm (4.5 turns descending inside the hollow bell)
  const wormTopY = shaftBotLocalY + 0.010 * S;
  const wormLen = L.bellH * 0.62;
  const wormPts = [];
  const wormRadii = [];
  const wormSamples = 48;
  const turns = 4.25;
  for (let i = 0; i <= wormSamples; i++) {
    const t = i / wormSamples;
    const ang = t * turns * Math.PI * 2;
    const envIn = Math.min(1, t * 6.5);
    const envOut = Math.min(1, (1 - t) * 5.0);
    const r = L.rWormHelix * envIn * envOut;
    const y = wormTopY - t * wormLen;
    wormPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
    const wireR = (0.0085 - 0.0055 * Math.pow(t, 2.2)) * S;
    wormRadii.push(Math.max(0.0028 * S, wireR));
  }
  const wormGeo = makeTaperedTube(wormPts, wormRadii, {
    tubularSeg: 52,
    radialSeg: 8,
    profile: 'round'
  });
  const wormMesh = markNamedPart(makeMesh('helical_steel_worm', wormGeo, matChrome));
  screwOffset.add(wormMesh);
  wormGeo.dispose();

  // Top Oval Turning Handle / Bottle-Opener Ring (widthHint: [0, 0, 1] keeps strap wide in Z)
  const handleCenterY = shaftTopLocalY + 0.115 * S;
  const loopRx = 0.145 * S;
  const loopRy = 0.078 * S;
  const loopPts = [];
  const loopSegs = 28;
  for (let i = 0; i < loopSegs; i++) {
    const a = (i / loopSegs) * Math.PI * 2;
    loopPts.push([Math.cos(a) * loopRx, handleCenterY + Math.sin(a) * loopRy, 0]);
  }
  const handleLoopGeo = makeTaperedTube(loopPts, 0.022 * S, {
    tubularSeg: 36,
    radialSeg: 10,
    closed: true,
    profile: 'strap',
    aspect: 1.45,
    widthHint: [0, 0, 1]
  });
  const handleLoopMesh = markNamedPart(makeMesh('turning_handle_ring', handleLoopGeo, matBody));
  screwOffset.add(handleLoopMesh);
  handleLoopGeo.dispose();

  const handleBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.044 * S, 0.010 * S, 2, 2.4));
  const handleBridge = makeMesh('handle_opener_lip', handleBridgeGeo, matTrim);
  handleBridge.position.set(0, handleCenterY - loopRy + 0.006 * S, 0);
  screwOffset.add(handleBridge);
  handleBridgeGeo.dispose();

  const handleCrownGeo = makeRoundedBox(0.110 * S, 0.030 * S, 0.046 * S, 0.010 * S, 2, 2.5);
  const handleCrown = makeMesh('handle_crown_cap', handleCrownGeo, matGrip);
  handleCrown.position.set(0, handleCenterY + loopRy + 0.002 * S, 0);
  screwOffset.add(handleCrown);
  handleCrownGeo.dispose();

  const crownStudGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const crownStud = makeMesh('handle_crown_stud', crownStudGeo, matTrim);
  crownStud.position.set(0, handleCenterY + loopRy + 0.016 * S, 0);
  screwOffset.add(crownStud);
  crownStudGeo.dispose();

  // 6. Standard Sockets & Colliders
  const labelY = L.baseY + L.bellH + L.neckH + handleCenterY + loopRy + 0.14 * S;
  addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', animGroup, [0, L.collarCenterY, 0], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_corkscrew_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}