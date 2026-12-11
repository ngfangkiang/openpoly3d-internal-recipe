// Asset: bath_towel_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Freestanding spa bath towel rack with stepped drying rails, pull-out slatted linen tray, and draped towels.
// Rig: hinge_mechanism (prismatic_slide linen tray) | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'bath_towel_rack',
  name: 'Spa Bath Towel Rack',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['bathroom', 'towel_rack', 'spa', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pull-out linen tray for spa bottles, soaps, or folded hand towels',
    top_stack: 'Top rear drying rail anchor for hanging accessories or draped textiles',
    slot_1: 'Front lower towel bar anchor for hand towels or bath robes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_teak',
      options: ['warm_teak', 'nordic_birch', 'matte_obsidian']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.56,
      max: 0.96,
      step: 0.08
    },
    barTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasDrapedTowels: {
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
      step: 0.2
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Teak Spa Rack',
      values: { colorway: 'warm_teak', rackWidth: 0.74, barTiers: 3, hasDrapedTowels: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch 2-Tier',
      values: { colorway: 'nordic_birch', rackWidth: 0.56, barTiers: 2, hasDrapedTowels: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian 4-Tier',
      values: { colorway: 'matte_obsidian', rackWidth: 0.96, barTiers: 4, hasDrapedTowels: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Heated Spa Night Mode',
      values: { colorway: 'matte_obsidian', rackWidth: 0.78, barTiers: 3, hasDrapedTowels: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Empty Birch Rack',
      values: { colorway: 'nordic_birch', rackWidth: 0.84, barTiers: 4, hasDrapedTowels: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bath_vanity_cabinet',
    'ceramic_freestanding_tub',
    'wooden_bath_stool',
    'wall_mirror_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_teak', 'nordic_birch', 'matte_obsidian'], 'warm_teak');
  const rackWidth = clamp(options.rackWidth, 0.56, 0.96, 0.74);
  const barTiers = clampInt(options.barTiers, 2, 4, 3);
  const hasDrapedTowels = options.hasDrapedTowels !== undefined ? Boolean(options.hasDrapedTowels) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, rackWidth, barTiers, hasDrapedTowels, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    warm_teak: {
      wood: '#8C5A34', hardware: '#D4A24C', frameDark: '#3E332A',
      towelA: '#F4EDE1', towelB: '#C87858', ceramic: '#E8F0F2', glow: '#FF9E2C'
    },
    nordic_birch: {
      wood: '#D8BA8E', hardware: '#B8C4D0', frameDark: '#4A5260',
      towelA: '#EEF4F0', towelB: '#6E9482', ceramic: '#DCE8EE', glow: '#FFF0A8'
    },
    matte_obsidian: {
      wood: '#3A3F47', hardware: '#CFA668', frameDark: '#23272E',
      towelA: '#E6E2DA', towelB: '#4E6B82', ceramic: '#C8D6DF', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_teak;

  const rackW = rackWidth * S;
  const rackD = 0.40 * S;
  const rackH = (0.86 + (barTiers - 2) * 0.08) * S;
  const footH = 0.032 * S;
  const sledH = 0.044 * S;
  const sledW = 0.048 * S;
  const halfPostX = rackW * 0.5 - sledW * 0.5;
  const rBar = 0.015 * S;
  const rPost = 0.016 * S;
  const barBaseY = 0.64 * S;
  const barTopY = rackH - 0.035 * S;
  const barFrontZ = rackD * 0.5 - 0.065 * S;
  const barBackZ = -rackD * 0.5 + 0.065 * S;
  const trayW = rackW - sledW * 2 - 0.024 * S;
  const trayH = 0.105 * S;
  const trayD = rackD - 0.075 * S;
  const trayY = footH + sledH + trayH * 0.5 + 0.028 * S;
  const trayFrontZ = rackD * 0.5 - 0.036 * S;
  const drawerStroke = 0.22 * S;

  const L = strictLayout({
    S, rackW, rackD, rackH, footH, sledH, sledW, halfPostX,
    rBar, rPost, barBaseY, barTopY, barFrontZ, barBackZ,
    trayW, trayH, trayD, trayY, trayFrontZ, drawerStroke,
    barTiers, hasDrapedTowels
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_rack_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFrameDark = makeMat('mat_rack_frame_dark', 'metal_hardware', {
    color: pal.frameDark, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
  });
  const matTowelA = makeMat('mat_rack_towel_a', 'cloth_accent', {
    color: pal.towelA, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTowelB = makeMat('mat_rack_towel_b', 'cloth_accent', {
    color: pal.towelB, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_rack_ceramic', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.06
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.12, metalness: 0.08,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_teak;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_hardware) matByName.mat_rack_hardware.color.set(p.hardware);
    if (matByName.mat_rack_frame_dark) matByName.mat_rack_frame_dark.color.set(p.frameDark);
    if (matByName.mat_rack_towel_a) matByName.mat_rack_towel_a.color.set(p.towelA);
    if (matByName.mat_rack_towel_b) matByName.mat_rack_towel_b.color.set(p.towelB);
    if (matByName.mat_rack_ceramic) matByName.mat_rack_ceramic.color.set(p.ceramic);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_rack_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_rack_glow, p.glow, 1.45);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.022 * S, 0.008 * S],
    [0.015 * S, L.footH * 0.72],
    [0.018 * S, L.footH],
    [0, L.footH]
  ], 10);
  const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW, L.sledH, L.rackD, 0.012 * S, 2, 2.4));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sledX = sgn * L.halfPostX;
    const sled = markNamedPart(makeMesh(`rack_sled_${tag}`, sledGeo, matWood));
    sled.position.set(sledX, L.footH + L.sledH * 0.5, 0);
    animGroup.add(sled);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`rack_foot_${tag}_${fTag}`, footGeo, matHardware);
      foot.position.set(sledX, 0, sz * (L.rackD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();
  sledGeo.dispose();

  const stretcherGeo = makeRoundedBox(L.rackW - L.sledW * 1.4, 0.032 * S, 0.032 * S, 0.008 * S, 2, 2.5);
  const frontStretcher = makeMesh('rack_stretcher_front', stretcherGeo, matWood);
  frontStretcher.position.set(0, L.footH + L.sledH * 0.5, L.rackD * 0.5 - 0.048 * S);
  const rearStretcher = makeMesh('rack_stretcher_rear', stretcherGeo, matWood);
  rearStretcher.position.set(0, L.footH + L.sledH * 0.5, -L.rackD * 0.5 + 0.048 * S);
  animGroup.add(frontStretcher, rearStretcher);
  stretcherGeo.dispose();

  const rearPanelH = L.trayH + 0.04 * S;
  const rearPanel = markNamedPart(makeMesh(
    'rack_rear_backboard',
    makeRecessedPanel(L.rackW - L.sledW * 1.5, rearPanelH, 0.024 * S, 0.022 * S, 0.012 * S, 0.005 * S),
    matWood
  ));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.trayY, -L.rackD * 0.5 + 0.028 * S);
  animGroup.add(rearPanel);

  const railGuideGeo = makeRoundedBox(0.014 * S, 0.020 * S, L.trayD - 0.02 * S, 0.004 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const guide = makeMesh(`rack_drawer_rail_${sgn > 0 ? 'l' : 'r'}`, railGuideGeo, matFrameDark);
    guide.position.set(sgn * (L.halfPostX - L.sledW * 0.5 - 0.004 * S), L.trayY - 0.01 * S, 0.01 * S);
    animGroup.add(guide);
  }
  railGuideGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rBar * 1.48, 0],
    [L.rBar * 1.56, 0.012 * S],
    [L.rBar * 1.32, 0.026 * S],
    [0, 0.026 * S]
  ], 12);
  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rBar * 1.38, 0],
    [L.rBar * 1.38, 0.012 * S],
    [L.rBar * 1.05, 0.024 * S],
    [0, 0.028 * S]
  ], 12);
  const barGeo = makeLatheProfile([
    [0, -L.halfPostX],
    [L.rBar, -L.halfPostX],
    [L.rBar, L.halfPostX],
    [0, L.halfPostX]
  ], 14);

  const tierPoints = [];
  for (let i = 0; i < L.barTiers; i++) {
    const t = L.barTiers > 1 ? i / (L.barTiers - 1) : 0.5;
    const barY = L.barBaseY + t * (L.barTopY - L.barBaseY);
    const barZ = L.barFrontZ + t * (L.barBackZ - L.barFrontZ);
    tierPoints.push({ y: barY, z: barZ });

    const bar = markNamedPart(makeMesh(`rack_towel_bar_${i + 1}`, barGeo, matHardware));
    bar.rotation.z = -Math.PI * 0.5;
    bar.position.set(0, barY, barZ);
    animGroup.add(bar);

    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const postX = sgn * L.halfPostX;
      makeStrutBetween(
        `rack_upright_${side}_${i + 1}`,
        [postX, L.footH + L.sledH * 0.72, barZ],
        [postX, barY, barZ],
        [L.rPost * 1.15, L.rPost * 0.92],
        matWood,
        { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
      );

      const collar = makeMesh(`rack_bar_collar_${side}_${i + 1}`, collarGeo, matHardware);
      collar.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      collar.position.set(postX - sgn * 0.008 * S, barY, barZ);
      animGroup.add(collar);

      const finial = makeMesh(`rack_bar_finial_${side}_${i + 1}`, finialGeo, matHardware);
      finial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      finial.position.set(postX + sgn * 0.008 * S, barY, barZ);
      animGroup.add(finial);
    }
  }
  barGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();

  const firstTier = tierPoints[0];
  const lastTier = tierPoints[tierPoints.length - 1];
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const postX = sgn * L.halfPostX;
    makeStrutBetween(
      `rack_side_crown_rail_${side}`,
      [postX, firstTier.y - 0.03 * S, firstTier.z],
      [postX, lastTier.y - 0.03 * S, lastTier.z],
      0.013 * S,
      matWood,
      { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      `rack_side_mid_brace_${side}`,
      [postX, L.trayY + L.trayH * 0.65, firstTier.z],
      [postX, L.trayY + L.trayH * 0.65, lastTier.z],
      0.011 * S,
      matFrameDark,
      { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );
  }

  const podX = -L.halfPostX;
  const podY = firstTier.y - 0.14 * S;
  const podZ = firstTier.z + 0.014 * S;
  const thermoPod = markNamedPart(makeMesh(
    'rack_heater_pod',
    bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.034 * S, 0.008 * S, 2, 2.5)),
    matFrameDark
  ));
  thermoPod.position.set(podX, podY, podZ);
  animGroup.add(thermoPod);

  const ledStrip = makeMesh(
    'rack_heater_led',
    makeRoundedBox(0.034 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4),
    matGlow,
    false
  );
  ledStrip.position.set(podX, podY - 0.028 * S, podZ + 0.016 * S);
  animGroup.add(ledStrip);

  const matDisplayDecal = makeCanvasDecal('mat_rack_thermo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#526070';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('45°C', w * 0.5, h * 0.42, w - 24);
    ctx2d.fillStyle = '#C8D4E0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('WARM', w * 0.5, h * 0.78, w - 24);
  }, {
    width: 128, height: 128, roughness: 0.18, metalness: 0.10, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.15,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('rack_thermo_screen', thermoPod, matDisplayDecal, [0.038 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_linen_pivot', animGroup, [0, L.trayY, L.trayFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_linen_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const trayBoxGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.020 * S, L.trayH * 0.74, 0.007 * S, { upAxis: '+y' });
  const trayBox = markNamedPart(makeMesh('rack_linen_tray_box', trayBoxGeo, matWood));
  trayBox.position.set(0, 0, -L.trayD * 0.5);
  trayBoxGeo.dispose();

  const trayFront = makeMesh(
    'rack_linen_tray_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.014 * S, L.trayH + 0.008 * S, 0.020 * S, 0.007 * S, 2, 2.5)),
    matWood
  );
  trayFront.position.set(0, 0, 0.006 * S);

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const trayPull = makeMesh('rack_linen_tray_pull', pullGeo, matHardware);
  trayPull.position.set(0, 0.004 * S, 0.024 * S);
  pullGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const rivet = makeMesh(`rack_tray_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
    rivet.position.set(sgn * 0.042 * S, 0.004 * S, 0.016 * S);
    drawerOff.add(rivet);
  }
  rivetGeo.dispose();
  drawerOff.add(trayBox, trayFront, trayPull);

  if (L.hasDrapedTowels) {
    const buildDrapedTowelGeo = (towelW, frontDrop, backDrop) => {
      const rIn = L.rBar + 0.004 * S;
      const tThick = 0.015 * S;
      const rOut = rIn + tThick;
      const pts = [];
      pts.push([rIn + 0.006 * S, -frontDrop]);
      pts.push([rIn + 0.003 * S, -frontDrop * 0.5]);
      const arcSteps = 6;
      for (let k = 0; k <= arcSteps; k++) {
        const ang = (k / arcSteps) * Math.PI;
        pts.push([rIn * Math.cos(ang), rIn * Math.sin(ang)]);
      }
      pts.push([-rIn - 0.003 * S, -backDrop * 0.5]);
      pts.push([-rIn - 0.005 * S, -backDrop]);
      pts.push([-rOut - 0.005 * S, -backDrop]);
      pts.push([-rOut - 0.003 * S, -backDrop * 0.5]);
      for (let k = arcSteps; k >= 0; k--) {
        const ang = (k / arcSteps) * Math.PI;
        pts.push([rOut * Math.cos(ang), rOut * Math.sin(ang)]);
      }
      pts.push([rOut + 0.004 * S, -frontDrop * 0.5]);
      pts.push([rOut + 0.007 * S, -frontDrop]);
      return makeBeveledExtrude(pts, towelW, 0.005 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
      });
    };

    const topTier = tierPoints[tierPoints.length - 1];
    const largeW = L.rackW * 0.54;
    const largeFront = 0.36 * S;
    const largeBack = 0.32 * S;
    const largeX = -L.rackW * 0.06;
    const largeGeo = buildDrapedTowelGeo(largeW, largeFront, largeBack);
    const largeTowel = markNamedPart(makeMesh('rack_draped_bath_sheet', largeGeo, matTowelA));
    largeTowel.position.set(largeX, topTier.y, topTier.z);
    animGroup.add(largeTowel);
    largeGeo.dispose();

    const stripeLargeGeo = makeRoundedBox(largeW + 0.008 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    const stripeLargeF = makeMesh('rack_towel_stripe_large_f', stripeLargeGeo, matTowelB);
    stripeLargeF.position.set(largeX, topTier.y - largeFront + 0.042 * S, topTier.z + L.rBar + 0.017 * S);
    const stripeLargeB = makeMesh('rack_towel_stripe_large_b', stripeLargeGeo, matTowelB);
    stripeLargeB.position.set(largeX, topTier.y - largeBack + 0.042 * S, topTier.z - L.rBar - 0.016 * S);
    animGroup.add(stripeLargeF, stripeLargeB);
    stripeLargeGeo.dispose();

    const frontTier = tierPoints[0];
    const handW = L.rackW * 0.34;
    const handFront = 0.25 * S;
    const handBack = 0.22 * S;
    const handX = L.rackW * 0.14;
    const handGeo = buildDrapedTowelGeo(handW, handFront, handBack);
    const handTowel = markNamedPart(makeMesh('rack_draped_hand_towel', handGeo, matTowelB));
    handTowel.position.set(handX, frontTier.y, frontTier.z);
    animGroup.add(handTowel);
    handGeo.dispose();

    const stripeHandGeo = makeRoundedBox(handW + 0.008 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    const stripeHandF = makeMesh('rack_towel_stripe_hand_f', stripeHandGeo, matTowelA);
    stripeHandF.position.set(handX, frontTier.y - handFront + 0.034 * S, frontTier.z + L.rBar + 0.017 * S);
    animGroup.add(stripeHandF);
    stripeHandGeo.dispose();

    const trayFloorY = -L.trayH * 0.5 + 0.026 * S;
    const rRoll = 0.036 * S;
    const rollLen = Math.min(L.trayD * 0.68, 0.20 * S);
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5],
      [rRoll * 0.85, -rollLen * 0.5],
      [rRoll, -rollLen * 0.42],
      [rRoll, rollLen * 0.42],
      [rRoll * 0.85, rollLen * 0.5],
      [0, rollLen * 0.5]
    ], 12);

    for (let rIdx = 0; rIdx < 2; rIdx++) {
      const roll = makeMesh(`rack_rolled_towel_${rIdx + 1}`, rollGeo, rIdx === 0 ? matTowelA : matTowelB);
      roll.rotation.x = Math.PI * 0.5;
      roll.rotation.z = (rand() - 0.5) * 0.05;
      roll.position.set(-L.trayW * 0.24 + rIdx * (rRoll * 2.18), trayFloorY + rRoll, -L.trayD * 0.5);
      drawerOff.add(roll);
    }
    rollGeo.dispose();

    const bottleGeo = makeLatheProfile([
      [0, 0],
      [0.030 * S, 0],
      [0.034 * S, 0.016 * S],
      [0.032 * S, 0.088 * S],
      [0.014 * S, 0.112 * S],
      [0.014 * S, 0.128 * S],
      [0, 0.128 * S]
    ], 12);
    const bottle = markNamedPart(makeMesh('rack_spa_bottle', bottleGeo, matCeramic));
    bottle.position.set(L.trayW * 0.24, trayFloorY, -L.trayD * 0.5 + 0.01 * S);
    bottle.rotation.y = (rand() - 0.5) * 0.4;
    const pumpCap = makeMesh(
      'rack_spa_bottle_cap',
      makeRoundedBox(0.022 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.4),
      matHardware
    );
    pumpCap.position.set(L.trayW * 0.24, trayFloorY + 0.136 * S, -L.trayD * 0.5 + 0.01 * S);
    drawerOff.add(bottle, pumpCap);
    bottleGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, lastTier.y + L.rBar, lastTier.z], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, firstTier.y + L.rBar, firstTier.z], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -L.trayH * 0.15, -L.trayD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_towel_rack_main',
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