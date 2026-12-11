// Asset: wooden_belaying_pins | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Nautical timber fife rail with lathe-turned wooden belaying pins, coiled hemp rigging, brass cleat, and deck lantern.
export const meta = {
  id: 'wooden_belaying_pins',
  name: 'Wooden Belaying Pins',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'interactive_prop', 'nautical_rigging', 'customizable_colorway'],
  sceneTags: ['nautical', 'ship', 'belaying_pins', 'pinrail', 'rigging', 'wood', 'harbor', 'pirate', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Above the central pinrail deck for mounting lanterns, compasses, or nautical props',
    slot_1: 'Top pommel anchor on the pullable center belaying pin for status markers or rigging VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'teak_brass',
      options: ['teak_brass', 'weathered_oak', 'dark_mahogany']
    },
    railWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.82,
      max: 1.48,
      step: 0.06
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    pinCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasRiggingCoils: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pinLift: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Teak Ship Pinrail',
      values: { colorway: 'teak_brass', railWidth: 1.12, scale: 1.0, pinCount: 5, hasRiggingCoils: true, pinLift: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Skiff Rail',
      values: { colorway: 'weathered_oak', railWidth: 0.82, scale: 0.8, pinCount: 3, hasRiggingCoils: false, pinLift: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Galleon Main Fife Rail',
      values: { colorway: 'dark_mahogany', railWidth: 1.48, scale: 1.2, pinCount: 7, hasRiggingCoils: true, pinLift: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Lantern Rail',
      values: { colorway: 'dark_mahogany', railWidth: 1.18, scale: 1.0, pinCount: 5, hasRiggingCoils: true, pinLift: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Weathered Pin Rack',
      values: { colorway: 'weathered_oak', railWidth: 1.30, scale: 1.0, pinCount: 6, hasRiggingCoils: false, pinLift: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_ship_wheel',
    'coiled_anchor_rope',
    'brass_nautical_lantern',
    'wooden_dock_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['teak_brass', 'weathered_oak', 'dark_mahogany'], 'teak_brass');
  const railWidth = clamp(options.railWidth, 0.82, 1.48, 1.12);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);
  const pinCount = clampInt(options.pinCount, 3, 7, 5);
  const hasRiggingCoils = options.hasRiggingCoils !== undefined ? Boolean(options.hasRiggingCoils) : true;
  const pinLift = clamp(options.pinLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, railWidth, scale: scaleVal, pinCount, hasRiggingCoils, pinLift, nightMode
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
    teak_brass:    { railWood: '#8F5B34', pinWood: '#C68B4B', darkWood: '#5D391F', brass: '#D6A449', iron: '#3A424C', rope: '#D8BE8F', glow: '#FF9E2C' },
    weathered_oak: { railWood: '#8A7A68', pinWood: '#B59B79', darkWood: '#5B5146', brass: '#BFA05E', iron: '#434A54', rope: '#CFC2A6', glow: '#FFB84D' },
    dark_mahogany: { railWood: '#5E3224', pinWood: '#A85E3B', darkWood: '#3D1E16', brass: '#E2B24E', iron: '#2E343D', rope: '#C9AE82', glow: '#FF8A2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.teak_brass;

  const S = scaleVal;
  const railW = railWidth * S;
  const railH = 0.108 * S;
  const railD = 0.165 * S;
  const railY = 0.78 * S;
  const railTopY = railY + railH * 0.5;
  const railBotY = railY - railH * 0.5;
  const plinthH = 0.056 * S;
  const plinthW = 0.18 * S;
  const plinthD = 0.27 * S;
  const stanchionW = 0.088 * S;
  const stanchionD = 0.128 * S;
  const stanchionX = railW * 0.37;
  const tieRailY = 0.26 * S;
  const tieRailH = 0.064 * S;
  const tieRailD = 0.082 * S;
  const pinSpanHalf = Math.max(0.14 * S, stanchionX - stanchionW * 0.5 - 0.055 * S);
  const heroPinIdx = Math.floor(pinCount / 2);
  const rGrommet = 0.029 * S;
  const rRope = 0.013 * S;
  const rDeckCoil = 0.125 * S;
  const rLantern = 0.062 * S;
  const rBolt = 0.010 * S;
  const maxLift = 0.22 * S;

  const L = strictLayout({
    S, railW, railH, railD, railY, railTopY, railBotY,
    plinthH, plinthW, plinthD, stanchionW, stanchionD, stanchionX,
    tieRailY, tieRailH, tieRailD, pinSpanHalf, heroPinIdx,
    rGrommet, rRope, rDeckCoil, rLantern, rBolt, maxLift,
    pinCount, hasRiggingCoils
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matRailWood = makeMat('mat_pinrail_wood', 'wood_natural', {
    color: pal.railWood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matPinWood = makeMat('mat_belaying_pin_wood', 'wood_natural', {
    color: pal.pinWood, roughness: 0.56, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_pinrail_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_pinrail_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_pinrail_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRope = makeMat('mat_rigging_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.50
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.teak_brass;
    if (matByName.mat_pinrail_wood) matByName.mat_pinrail_wood.color.set(p.railWood);
    if (matByName.mat_belaying_pin_wood) matByName.mat_belaying_pin_wood.color.set(p.pinWood);
    if (matByName.mat_pinrail_dark_wood) matByName.mat_pinrail_dark_wood.color.set(p.darkWood);
    if (matByName.mat_pinrail_brass) matByName.mat_pinrail_brass.color.set(p.brass);
    if (matByName.mat_pinrail_iron) matByName.mat_pinrail_iron.color.set(p.iron);
    if (matByName.mat_rigging_rope) matByName.mat_rigging_rope.color.set(p.rope);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_core, p.glow, 0.16);
      setNightEmissive(matByName.mat_lantern_core, p.glow, 1.50);
    }
  });

  // 1. Primary Fife Rail Beam & Molded Trim
  const railGeo = makeRoundedBox(L.railW, L.railH, L.railD, 0.016 * S, 2, smooth);
  const railMesh = markNamedPart(makeMesh('pinrail_beam', railGeo, matRailWood));
  railMesh.position.set(0, L.railY, 0);
  animGroup.add(railMesh);
  railGeo.dispose();

  const trimLipGeo = makeRoundedBox(L.railW - 0.036 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5);
  for (const [zTag, sz] of [['front', 1], ['back', -1]]) {
    const lip = makeMesh(`pinrail_trim_${zTag}`, trimLipGeo, matDarkWood);
    lip.position.set(0, L.railBotY + 0.018 * S, sz * (L.railD * 0.5 + 0.006 * S));
    animGroup.add(lip);
  }
  trimLipGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.railH + 0.014 * S, L.railD + 0.014 * S, 0.009 * S, 2, 2.6));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const cap = markNamedPart(makeMesh(`pinrail_endcap_${sTag}`, endCapGeo, matBrass));
    cap.position.set(sx * (L.railW * 0.5 - 0.006 * S), L.railY, 0);
    animGroup.add(cap);

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const bolt = makeMesh(`endcap_bolt_${sTag}_${zTag}`, boltGeo, matIron);
      bolt.position.set(sx * (L.railW * 0.5 - 0.006 * S), L.railY, sz * (L.railD * 0.5 + 0.009 * S));
      animGroup.add(bolt);
    }
  }
  endCapGeo.dispose();

  // 2. Stanchions, Plinths, Lower Tie Rail & Knee Braces
  const stanchionH = L.railBotY - L.plinthH + 0.030 * S;
  const stanchionGeo = makeRoundedBox(L.stanchionW, stanchionH, L.stanchionD, 0.014 * S, 2, smooth, 0.92);
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.5, 0.88);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionW + 0.022 * S, 0.036 * S, L.stanchionD + 0.022 * S, 0.008 * S, 1, 2.6));
  const bracePts = [
    [0, 0],
    [0.14 * S, 0],
    [0.14 * S, -0.032 * S],
    [0.036 * S, -0.14 * S],
    [0, -0.14 * S]
  ];
  const braceGeo = makeBeveledExtrude(bracePts, 0.044 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });

  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const xPos = sx * L.stanchionX;
    const plinth = markNamedPart(makeMesh(`base_plinth_${sTag}`, plinthGeo, matDarkWood));
    plinth.position.set(xPos, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const st = markNamedPart(makeMesh(`stanchion_${sTag}`, stanchionGeo, matRailWood));
    st.position.set(xPos, L.plinthH + stanchionH * 0.5 - 0.015 * S, 0);
    animGroup.add(st);

    const botCollar = makeMesh(`stanchion_collar_${sTag}`, collarGeo, matIron);
    botCollar.position.set(xPos, L.plinthH + 0.018 * S, 0);
    animGroup.add(botCollar);

    const brace = makeMesh(`knee_brace_${sTag}`, braceGeo, matDarkWood);
    brace.position.set(xPos - sx * (L.stanchionW * 0.5 - 0.010 * S), L.railBotY + 0.010 * S, 0);
    if (sx > 0) brace.rotation.y = Math.PI;
    animGroup.add(brace);

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const pBolt = makeMesh(`plinth_bolt_${sTag}_${zTag}`, boltGeo, matIron);
      pBolt.position.set(xPos, L.plinthH + 0.003 * S, sz * (L.plinthD * 0.36));
      animGroup.add(pBolt);
    }
  }
  stanchionGeo.dispose();
  plinthGeo.dispose();
  collarGeo.dispose();
  braceGeo.dispose();

  const tieRailW = Math.max(0.24 * S, L.stanchionX * 2 - L.stanchionW * 0.6);
  const tieRailGeo = makeRoundedBox(tieRailW, L.tieRailH, L.tieRailD, 0.010 * S, 2, smooth);
  const tieRailMesh = markNamedPart(makeMesh('lower_tie_rail', tieRailGeo, matDarkWood));
  tieRailMesh.position.set(0, L.tieRailY, 0);
  animGroup.add(tieRailMesh);
  tieRailGeo.dispose();

  // 3. Front Brass Nameplate Decal
  const matNameplate = makeCanvasDecal('mat_pinrail_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2613';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6A449';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAIN HALYARD', w * 0.5, h * 0.5, w - 34);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('pinrail_nameplate', railMesh, matNameplate, [0.24 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Turned Wooden Belaying Pins + Brass Grommets (Hero Center Pin Pullable)
  const pinProfile = [
    [0, -0.205 * S],
    [0.011 * S, -0.200 * S],
    [0.015 * S, -0.115 * S],
    [0.018 * S, -0.008 * S],
    [0.030 * S, 0.004 * S],
    [0.030 * S, 0.022 * S],
    [0.020 * S, 0.038 * S],
    [0.017 * S, 0.072 * S],
    [0.027 * S, 0.132 * S],
    [0.028 * S, 0.168 * S],
    [0.019 * S, 0.200 * S],
    [0.024 * S, 0.220 * S],
    [0.018 * S, 0.238 * S],
    [0, 0.246 * S]
  ];
  const pinGeo = makeLatheProfile(pinProfile, 14, null, 45);
  const grommetProfile = [
    [0, -0.008 * S],
    [L.rGrommet * 1.12, -0.008 * S],
    [L.rGrommet * 1.18, 0.006 * S],
    [L.rGrommet * 1.02, 0.014 * S],
    [L.rGrommet * 0.62, 0.014 * S],
    [0, 0.010 * S]
  ];
  const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile(grommetProfile, 12, null, 35));

  const heroPinPivot = markNamedPart(mountPivotAtLocal('hero_pin_pivot', animGroup, [0, L.railTopY + 0.008 * S, 0], {
    role: 'pin_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.maxLift] },
    defaultOpenRatio: pinLift
  }));
  const heroPinOffset = makeOffsetGroup(heroPinPivot, 'hero_pin_offset', { pos: [0, pinLift * L.maxLift, 0] });

  const pinXList = [];
  for (let i = 0; i < L.pinCount; i++) {
    const frac = L.pinCount === 1 ? 0 : (i / (L.pinCount - 1)) * 2 - 1;
    const px = frac * L.pinSpanHalf;
    pinXList.push(px);

    const grommet = makeMesh(`pin_grommet_${i + 1}`, grommetGeo, matBrass);
    grommet.position.set(px, L.railTopY + 0.002 * S, 0);
    animGroup.add(grommet);

    if (i === L.heroPinIdx) {
      heroPinPivot.position.set(px, L.railTopY + 0.008 * S, 0);
      const heroPin = markNamedPart(makeMesh(`belaying_pin_${i + 1}`, pinGeo, matPinWood));
      heroPin.position.set(0, 0, 0);
      heroPinOffset.add(heroPin);

      const heroBand = makeMesh('hero_pin_brass_band', new THREE.TorusGeometry(0.022 * S, 0.004 * S, 6, 12), matBrass);
      heroBand.rotation.x = Math.PI * 0.5;
      heroBand.position.set(0, 0.200 * S, 0);
      heroPinOffset.add(heroBand);
    } else {
      const pinMesh = markNamedPart(makeMesh(`belaying_pin_${i + 1}`, pinGeo, matPinWood));
      pinMesh.position.set(px, L.railTopY + 0.008 * S, 0);
      const microTiltX = (rand() - 0.5) * 0.045;
      const microTiltZ = (rand() - 0.5) * 0.045;
      pinMesh.rotation.set(microTiltX, rand() * Math.PI * 2, microTiltZ);
      animGroup.add(pinMesh);
    }
  }
  pinGeo.dispose();
  grommetGeo.dispose();

  // 5. Optional Belayed Hemp Rigging Wraps & Hanging/Deck Coils
  if (L.hasRiggingCoils) {
    const wrapIndices = [0, L.pinCount - 1];
    if (L.pinCount >= 5) wrapIndices.push(1);
    for (const idx of wrapIndices) {
      if (idx === L.heroPinIdx) continue;
      const px = pinXList[idx];

      // Upper spiral wrap around pin handle
      const upperWrapGeo = wrapRibbonOnSurface(
        (y) => 0.026 * S + 0.004 * S * Math.sin(y * 20),
        0.028 * S, 0.115 * S,
        { turns: 2.5, samples: 28, thickness: L.rRope * 1.45, width: L.rRope * 1.45, profile: 'round' }
      );
      const upperWrap = makeMesh(`pin_rope_wrap_top_${idx + 1}`, upperWrapGeo, matRope);
      upperWrap.position.set(px, L.railTopY + 0.010 * S, 0);
      animGroup.add(upperWrap);
      upperWrapGeo.dispose();

      // Lower belay wrap around protruding bottom shank
      const lowerWrapGeo = wrapRibbonOnSurface(
        0.022 * S,
        -0.145 * S, -0.068 * S,
        { turns: 2.0, samples: 22, thickness: L.rRope * 1.35, width: L.rRope * 1.35, profile: 'round' }
      );
      const lowerWrap = makeMesh(`pin_rope_wrap_bot_${idx + 1}`, lowerWrapGeo, matRope);
      lowerWrap.position.set(px, L.railTopY + 0.008 * S, 0);
      animGroup.add(lowerWrap);
      lowerWrapGeo.dispose();

      // Draped hanging coil in front of rail
      const zFront = L.railD * 0.5 + L.rRope * 1.35;
      const loopPts = [
        [px - 0.020 * S, L.railTopY + 0.095 * S, 0.020 * S],
        [px - 0.048 * S, L.railY - 0.02 * S, zFront],
        [px - 0.038 * S, L.railY - 0.25 * S, zFront + 0.014 * S],
        [px,             L.railY - 0.30 * S, zFront + 0.018 * S],
        [px + 0.038 * S, L.railY - 0.25 * S, zFront + 0.012 * S],
        [px + 0.046 * S, L.railY - 0.02 * S, zFront],
        [px + 0.020 * S, L.railTopY + 0.095 * S, 0.020 * S]
      ];
      const loopGeo = makeTaperedTube(loopPts, L.rRope, 22, 8, { closed: true });
      const loopMesh = markNamedPart(makeMesh(`hanging_rope_coil_${idx + 1}`, loopGeo, matRope));
      animGroup.add(loopMesh);
      loopGeo.dispose();
    }

    // Flemished Spiral Deck Coil resting flush on floor beside right stanchion
    const coilCenterX = -L.stanchionX - L.plinthW * 0.5 - L.rDeckCoil - 0.025 * S;
    const coilCenterZ = 0.04 * S;
    const spiralPts = [];
    const totalTurns = 3.2;
    const steps = 42;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const ang = t * Math.PI * 2 * totalTurns;
      const rCur = (0.042 + t * (L.rDeckCoil / S - 0.042)) * S;
      const yCur = L.rRope + (t > 0.65 ? (t - 0.65) * 0.035 * S : 0);
      spiralPts.push([coilCenterX + Math.cos(ang) * rCur, yCur, coilCenterZ + Math.sin(ang) * rCur]);
    }
    const deckCoilGeo = makeTaperedTube(spiralPts, L.rRope * 1.15, 36, 8, { capEnds: true });
    const deckCoilMesh = markNamedPart(makeMesh('deck_rope_coil', deckCoilGeo, matRope));
    animGroup.add(deckCoilMesh);
    deckCoilGeo.dispose();
  }

  // 6. Asymmetric Nautical Hardware: Left Brass Deck Lantern & Right Brass Horn Cleat
  const lanternX = L.stanchionX + L.stanchionW * 0.5 + 0.115 * S;
  const lanternHookY = L.railBotY - 0.055 * S;
  const lanternTopY = lanternHookY - 0.045 * S;
  const hookBracket = makeStrutBetween(
    'lantern_bracket',
    [L.stanchionX + L.stanchionW * 0.35, lanternHookY - 0.04 * S, 0],
    [lanternX, lanternHookY, 0],
    [0.011 * S, 0.009 * S],
    matIron,
    { embedA: 0.018 * S, embedB: 0.006 * S, parent: animGroup }
  );
  markNamedPart(hookBracket);

  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.068 * S],
    [0.024 * S, 0.062 * S],
    [0.032 * S, 0.042 * S],
    [L.rLantern * 1.18, 0.012 * S],
    [L.rLantern * 1.05, 0],
    [0, 0]
  ], 12, null, 35));
  const lanternCap = markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternTopY - 0.065 * S, 0);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternH = 0.125 * S;
  const lanternBotY = lanternTopY - 0.065 * S - lanternH;
  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.038 * S],
    [L.rLantern * 0.92, -0.036 * S],
    [L.rLantern * 1.14, -0.014 * S],
    [L.rLantern * 1.02, 0.004 * S],
    [0, 0.004 * S]
  ], 12, null, 35));
  const lanternBase = markNamedPart(makeMesh('lantern_base', lanternBaseGeo, matBrass));
  lanternBase.position.set(lanternX, lanternBotY, 0);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.86, 0],
    [L.rLantern * 0.92, lanternH * 0.5],
    [L.rLantern * 0.86, lanternH],
    [0, lanternH]
  ], 12, null, 35);
  const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternBotY, 0);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, 0.014 * S],
    [0.022 * S, 0.032 * S],
    [0.026 * S, 0.056 * S],
    [0.014 * S, 0.088 * S],
    [0, 0.104 * S]
  ], 10, null, 45);
  const lanternCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matLanternCore, false));
  lanternCore.position.set(lanternX, lanternBotY, 0);
  animGroup.add(lanternCore);
  coreGeo.dispose();

  for (let g = 0; g < 3; g++) {
    const ang = (g / 3) * Math.PI * 2 + 0.4;
    const gx = lanternX + Math.cos(ang) * L.rLantern * 1.02;
    const gz = Math.sin(ang) * L.rLantern * 1.02;
    makeStrutBetween(`lantern_guard_${g + 1}`, [gx, lanternBotY, gz], [gx, lanternBotY + lanternH, gz], 0.0045 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
  }

  // Right Stanchion Brass Horn Cleat
  const cleatX = -L.stanchionX - L.stanchionW * 0.5;
  const cleatY = L.railY - 0.24 * S;
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.085 * S, 0.042 * S, 0.006 * S, 1, 2.5));
  const cleatBase = markNamedPart(makeMesh('brass_cleat_base', cleatBaseGeo, matBrass));
  cleatBase.position.set(cleatX - 0.008 * S, cleatY, 0);
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatHornPts = [
    [cleatX - 0.036 * S, cleatY - 0.095 * S, 0],
    [cleatX - 0.032 * S, cleatY - 0.032 * S, 0],
    [cleatX - 0.032 * S, cleatY + 0.032 * S, 0],
    [cleatX - 0.036 * S, cleatY + 0.095 * S, 0]
  ];
  const cleatHornGeo = bakeConvexEdgeHighlight(makeTaperedTube(cleatHornPts, [0.007 * S, 0.015 * S, 0.015 * S, 0.007 * S], 12, 8, { capEnds: true }));
  const cleatHorn = makeMesh('brass_cleat_horn', cleatHornGeo, matBrass);
  animGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  boltGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.railTopY + 0.25 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', heroPinOffset, [0, 0.246 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_pinrail_body',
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