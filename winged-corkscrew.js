// Asset: winged_corkscrew | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'winged_corkscrew',
  name: 'Winged Corkscrew',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'articulated_wings', 'rotary_handle', 'customizable_colorway'],
  sceneTags: ['kitchen', 'barware', 'corkscrew', 'wine', 'product', 'showcase', 'ecommerce', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top floating anchor above turning ring for product callout or telemetry badge'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chrome_sommelier',
      options: ['chrome_sommelier', 'vintage_brass', 'matte_barista']
    },
    wingSpanScale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGripInlays: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    wingLift: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Chrome Sommelier Showcase',
      values: { colorway: 'chrome_sommelier', wingSpanScale: 1.0, hasPedestal: true, hasGripInlays: true, wingLift: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Barista Corkscrew',
      values: { colorway: 'matte_barista', wingSpanScale: 0.85, hasPedestal: false, hasGripInlays: false, wingLift: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Vintage Brass Edition',
      values: { colorway: 'vintage_brass', wingSpanScale: 1.20, hasPedestal: true, hasGripInlays: true, wingLift: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Studio Barista Display',
      values: { colorway: 'matte_barista', wingSpanScale: 1.05, hasPedestal: true, hasGripInlays: true, wingLift: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Wings Standalone Brass',
      values: { colorway: 'vintage_brass', wingSpanScale: 1.10, hasPedestal: false, hasGripInlays: true, wingLift: 0.90, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'crystal_wine_decanter',
    'sommelier_foil_cutter',
    'oak_wine_bottle_rack',
    'stainless_cocktail_shaker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeCogPoints, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chrome_sommelier', 'vintage_brass', 'matte_barista'], 'chrome_sommelier');
  const wingSpanScale = clamp(options.wingSpanScale, 0.85, 1.20, 1.0);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const hasGripInlays = options.hasGripInlays !== undefined ? Boolean(options.hasGripInlays) : true;
  const wingLift = clamp(options.wingLift, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, wingSpanScale, hasPedestal, hasGripInlays, wingLift, nightMode, scale: S
  });

  const PALETTES = {
    chrome_sommelier: { body: '#C6D0DC', trim: '#8F9CAA', worm: '#DCE4EC', grip: '#2B303A', plinth: '#232730', accent: '#00E5FF', crest: '#D4A24C' },
    vintage_brass:    { body: '#D4A24C', trim: '#9C7030', worm: '#CFD8E2', grip: '#5A3A22', plinth: '#2B221C', accent: '#FF9E2C', crest: '#F2C96B' },
    matte_barista:    { body: '#3B424D', trim: '#B8C4D0', worm: '#DCE4EC', grip: '#C93B4B', plinth: '#1E222A', accent: '#FF3B6B', crest: '#E6B84C' }
  };
  const pal = PALETTES[colorway] || PALETTES.chrome_sommelier;

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const plinthH = hasPedestal ? 0.13 * S : 0;
  const plinthW = 0.62 * S;
  const plinthD = 0.48 * S;
  const baseY = hasPedestal ? plinthH + 0.016 * S : 0;
  const bellH = 0.34 * S;
  const rBellBot = 0.142 * S;
  const rBellTop = 0.088 * S;
  const neckH = 0.14 * S;
  const rNeck = 0.056 * S;
  const housingY = baseY + bellH + neckH + 0.072 * S;
  const housingW = 0.25 * S;
  const housingH = 0.145 * S;
  const housingHalfD = 0.044 * S;
  const wingPivotX = 0.104 * S;
  const wingPivotY = housingY;
  const wingLen = 0.44 * S * wingSpanScale;
  const rGearOuter = 0.068 * S;
  const rGearInner = 0.052 * S;
  const rackMinY = housingY + 0.065 * S;
  const rackTravel = 0.19 * S;
  const rackLift = wingLift * rackTravel;
  const rShaft = 0.026 * S;
  const handleOuterRx = 0.148 * S * wingSpanScale;
  const handleOuterRy = 0.108 * S;
  const handleInnerRx = 0.088 * S * wingSpanScale;
  const handleInnerRy = 0.054 * S;
  const handleDepth = 0.046 * S;

  const L = strictLayout({
    S, plinthH, plinthW, plinthD, baseY, bellH, rBellBot, rBellTop,
    neckH, rNeck, housingY, housingW, housingH, housingHalfD,
    wingPivotX, wingPivotY, wingLen, rGearOuter, rGearInner,
    rackMinY, rackTravel, rackLift, rShaft,
    handleOuterRx, handleOuterRy, handleInnerRx, handleInnerRy, handleDepth
  });

  const matBody = makeMat('mat_corkscrew_body', 'metal_hardware', {
    color: pal.body, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35
  });
  const matTrim = makeMat('mat_corkscrew_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86
  });
  const matWorm = makeMat('mat_corkscrew_worm', 'metal_hardware', {
    color: pal.worm, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGrip = makeMat('mat_corkscrew_grip', 'primary_surface', {
    color: pal.grip, roughness: 0.80, metalness: 0.04, microKind: colorway === 'vintage_brass' ? 'wood' : 'rubber'
  });
  const matPlinth = makeMat('mat_corkscrew_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'stone'
  });
  const matAccent = makeMat('mat_corkscrew_accent', 'emissive_core', {
    color: pal.accent, roughness: 0.14, metalness: 0.12,
    emissive: pal.accent, emissiveIntensity: nightMode ? 1.40 : 0.15,
    dayEmissive: pal.accent, dayEmissiveIntensity: 0.15,
    nightEmissive: pal.accent, nightEmissiveIntensity: 1.40,
    nightUseAccent: false
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chrome_sommelier;
    if (matByName.mat_corkscrew_body) matByName.mat_corkscrew_body.color.set(p.body);
    if (matByName.mat_corkscrew_trim) matByName.mat_corkscrew_trim.color.set(p.trim);
    if (matByName.mat_corkscrew_worm) matByName.mat_corkscrew_worm.color.set(p.worm);
    if (matByName.mat_corkscrew_grip) matByName.mat_corkscrew_grip.color.set(p.grip);
    if (matByName.mat_corkscrew_plinth) matByName.mat_corkscrew_plinth.color.set(p.plinth);
    if (matByName.mat_corkscrew_accent) {
      matByName.mat_corkscrew_accent.color.set(p.accent);
      setDayEmissive(matByName.mat_corkscrew_accent, p.accent, 0.15);
      setNightEmissive(matByName.mat_corkscrew_accent, p.accent, 1.40);
    }
  });

  // 1. Optional Showcase Pedestal
  if (hasPedestal) {
    const plinth = markNamedPart(makeMesh(
      'corkscrew_plinth',
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
      matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cradleGeo = makeLatheProfile([
      [0, 0],
      [L.rBellBot + 0.036 * S, 0],
      [L.rBellBot + 0.040 * S, 0.012 * S],
      [L.rBellBot + 0.024 * S, 0.026 * S],
      [L.rBellBot + 0.006 * S, 0.026 * S],
      [L.rBellBot + 0.004 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 28);
    const cradle = markNamedPart(makeMesh('plinth_cradle_ring', cradleGeo, matTrim));
    cradle.position.set(0, L.plinthH - 0.004 * S, 0);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const ledRing = makeMesh('plinth_led_ring', new THREE.TorusGeometry(L.rBellBot + 0.032 * S, 0.0065 * S, 8, 28), matAccent, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.plinthH + 0.014 * S, 0);
    animGroup.add(ledRing);

    const plaqueBezel = markNamedPart(makeMesh(
      'plinth_plaque_bezel',
      makeRoundedBox(0.30 * S, 0.078 * S, 0.032 * S, 0.010 * S, 2, roleProfile.smoothness),
      matTrim
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.008 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_corkscrew_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151922';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.crest;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.font = 'bold 38px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SOMMELIER V1', w * 0.5, h * 0.38, w - 48);
      ctx2d.fillStyle = pal.crest;
      ctx2d.font = '600 22px sans-serif';
      ctx2d.fillText('WINGED CORKSCREW', w * 0.5, h * 0.70, w - 56);
    }, {
      width: 512, height: 140, transparent: false, roughness: 0.28, metalness: 0.18,
      dayEmissive: pal.accent, dayEmissiveIntensity: 0.08,
      nightEmissive: pal.accent, nightEmissiveIntensity: 0.65
    });
    mountSurfaceDecal('plinth_plaque_face', plaqueBezel, matPlaque, [0.255 * S, 0.058 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 2. Sculpted Hollow Bell & Lower Bottle-Neck Collar
  const bellGeo = makeLatheProfile([
    [L.rBellBot - 0.022 * S, 0.004 * S],
    [L.rBellBot, 0.0],
    [L.rBellBot + 0.006 * S, 0.018 * S],
    [L.rBellBot - 0.008 * S, 0.048 * S],
    [L.rBellBot - 0.024 * S, L.bellH * 0.48],
    [L.rBellTop + 0.008 * S, L.bellH * 0.84],
    [L.rBellTop, L.bellH],
    [L.rNeck + 0.012 * S, L.bellH + 0.024 * S],
    [L.rNeck - 0.010 * S, L.bellH + 0.024 * S],
    [L.rBellTop - 0.020 * S, L.bellH - 0.016 * S],
    [L.rBellBot - 0.036 * S, L.bellH * 0.45],
    [L.rBellBot - 0.022 * S, 0.004 * S]
  ], 28);
  const bellMesh = markNamedPart(makeMesh('corkscrew_bell', bellGeo, matBody));
  bellMesh.position.set(0, L.baseY, 0);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const footRim = makeMesh('bell_lower_grip_rim', new THREE.TorusGeometry(L.rBellBot - 0.006 * S, 0.012 * S, 10, 28), matGrip);
  footRim.rotation.x = Math.PI * 0.5;
  footRim.position.set(0, L.baseY + 0.012 * S, 0);
  animGroup.add(footRim);

  const bellShoulderRing = makeMesh('bell_shoulder_collar', new THREE.TorusGeometry(L.rBellTop + 0.005 * S, 0.011 * S, 10, 24), matTrim);
  bellShoulderRing.rotation.x = Math.PI * 0.5;
  bellShoulderRing.position.set(0, L.baseY + L.bellH, 0);
  animGroup.add(bellShoulderRing);

  // Sculpted vertical ribs around the bell for tactile grip & 4-view silhouette
  const ribGeo = makeRoundedBox(0.016 * S, L.bellH * 0.62, 0.020 * S, 0.006 * S, 2, roleProfile.smoothness);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rMid = (L.rBellBot + L.rBellTop) * 0.5 - 0.006 * S;
    const rib = makeMesh(`bell_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(Math.cos(ang) * rMid, L.baseY + L.bellH * 0.46, Math.sin(ang) * rMid);
    rib.rotation.y = -ang + Math.PI * 0.5;
    rib.rotation.x = -0.14;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Neck Column & Twin-Cheek Gear Housing
  const neckGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck + 0.014 * S, 0],
    [L.rNeck, L.neckH * 0.25],
    [L.rNeck * 0.92, L.neckH * 0.72],
    [L.rNeck + 0.010 * S, L.neckH],
    [0, L.neckH]
  ], 20);
  const neckMesh = markNamedPart(makeMesh('corkscrew_neck', neckGeo, matBody));
  neckMesh.position.set(0, L.baseY + L.bellH + 0.012 * S, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  if (hasGripInlays) {
    const neckBand = makeMesh('neck_knurled_band', new THREE.TorusGeometry(L.rNeck + 0.005 * S, 0.010 * S, 10, 22), matGrip);
    neckBand.rotation.x = Math.PI * 0.5;
    neckBand.position.set(0, L.baseY + L.bellH + L.neckH * 0.52, 0);
    animGroup.add(neckBand);
  }

  const cheekPts = [
    [-L.housingW * 0.5, -L.housingH * 0.36],
    [-L.housingW * 0.36, -L.housingH * 0.5],
    [L.housingW * 0.36, -L.housingH * 0.5],
    [L.housingW * 0.5, -L.housingH * 0.36],
    [L.housingW * 0.5, L.housingH * 0.36],
    [L.housingW * 0.34, L.housingH * 0.5],
    [-L.housingW * 0.34, L.housingH * 0.5],
    [-L.housingW * 0.5, L.housingH * 0.36]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const cheekF = markNamedPart(makeMesh('gear_housing_front', cheekGeo, matBody));
  cheekF.position.set(0, L.housingY, L.housingHalfD);
  const cheekB = markNamedPart(makeMesh('gear_housing_back', cheekGeo, matBody));
  cheekB.position.set(0, L.housingY, -L.housingHalfD);
  animGroup.add(cheekF, cheekB);
  cheekGeo.dispose();

  const housingTopCap = makeMesh(
    'gear_housing_top_bridge',
    makeRoundedBox(L.housingW * 0.72, 0.030 * S, L.housingHalfD * 2.0 + 0.014 * S, 0.008 * S, 2, roleProfile.smoothness),
    matTrim
  );
  housingTopCap.position.set(0, L.housingY + L.housingH * 0.48, 0);
  const housingBotCap = makeMesh(
    'gear_housing_bot_bridge',
    makeRoundedBox(L.housingW * 0.68, 0.028 * S, L.housingHalfD * 2.0 + 0.012 * S, 0.008 * S, 2, roleProfile.smoothness),
    matTrim
  );
  housingBotCap.position.set(0, L.housingY - L.housingH * 0.48, 0);
  animGroup.add(housingTopCap, housingBotCap);

  const guideBushingGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft + 0.022 * S, 0],
    [L.rShaft + 0.018 * S, 0.036 * S],
    [L.rShaft + 0.010 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 18);
  const guideBushing = makeMesh('rack_guide_bushing', guideBushingGeo, matTrim);
  guideBushing.position.set(0, L.housingY + L.housingH * 0.5 + 0.006 * S, 0);
  animGroup.add(guideBushing);
  guideBushingGeo.dispose();

  // Housing pivot pins & front/back circular crest medallion
  const pinGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, L.housingHalfD * 2.0 + 0.036 * S, 14);
  pinGeo.rotateX(Math.PI * 0.5);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const pin = makeMesh(`wing_pivot_pin_${side}`, pinGeo, matTrim);
    pin.position.set(sx * L.wingPivotX, L.wingPivotY, 0);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  const crestDiskGeo = new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.014 * S, 20);
  crestDiskGeo.rotateX(Math.PI * 0.5);
  const crestF = makeMesh('housing_crest_front', crestDiskGeo, matTrim);
  crestF.position.set(0, L.housingY, L.housingHalfD + 0.014 * S);
  const crestB = makeMesh('housing_crest_back', crestDiskGeo, matTrim);
  crestB.position.set(0, L.housingY, -(L.housingHalfD + 0.014 * S));
  animGroup.add(crestF, crestB);
  crestDiskGeo.dispose();

  const matCrest = makeCanvasDecal('mat_housing_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.crest;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.crest;
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('V', w * 0.5, h * 0.52, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.35 });
  mountSurfaceDecal('housing_crest_front_face', crestF, matCrest, [0.064 * S, 0.064 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('housing_crest_back_face', crestB, matCrest, [0.064 * S, 0.064 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Twin Articulating Lever Wings (Zeroed Rest Pose + makeOffsetGroup preview)
  const wingLiftRad = wingLift * 1.92; // 0 deg (folded down) -> ~110 deg (raised V)
  const cogPts = makeCogPoints(10, L.rGearOuter, L.rGearInner, 0.46);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.028 * S, 0.004 * S, {
    axis: 'z', bevelSegments: 1
  }));

  const buildWingArmGeo = (sx) => {
    // Sculpted ergonomic lever arm curving outward to clear the bell at wingLift = 0
    const pts = [
      [sx * 0.008 * S, 0.030 * S],
      [sx * 0.056 * S, 0.018 * S],
      [sx * 0.088 * S, -L.wingLen * 0.28],
      [sx * 0.112 * S, -L.wingLen * 0.66],
      [sx * 0.128 * S, -L.wingLen * 0.92],
      [sx * 0.104 * S, -L.wingLen],
      [sx * 0.068 * S, -L.wingLen * 0.96],
      [sx * 0.058 * S, -L.wingLen * 0.68],
      [sx * 0.036 * S, -L.wingLen * 0.30],
      [sx * 0.008 * S, -0.042 * S]
    ];
    if (sx < 0) pts.reverse();
    return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.032 * S, 0.007 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
  };

  const buildWingInlayGeo = (sx) => {
    const pts = [
      [sx * 0.054 * S, -L.wingLen * 0.34],
      [sx * 0.098 * S, -L.wingLen * 0.38],
      [sx * 0.116 * S, -L.wingLen * 0.88],
      [sx * 0.096 * S, -L.wingLen * 0.95],
      [sx * 0.072 * S, -L.wingLen * 0.90],
      [sx * 0.048 * S, -L.wingLen * 0.38]
    ];
    if (sx < 0) pts.reverse();
    return makeBeveledExtrude(pts, 0.039 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    });
  };

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const wPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [sx * L.wingPivotX, L.wingPivotY, 0], {
      role: 'wing_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: side === 'l' ? { z: [0, 115] } : { z: [-115, 0] },
      defaultOpenRatio: wingLift
    }));
    const wOffset = makeOffsetGroup(wPivot, `wing_${side}_offset`, { rot: [0, 0, sx * wingLiftRad] });

    const gearMesh = markNamedPart(makeMesh(`wing_gear_${side}`, cogGeo, matTrim));
    wOffset.add(gearMesh);

    const armGeo = buildWingArmGeo(sx);
    const armMesh = markNamedPart(makeMesh(`wing_arm_${side}`, armGeo, matBody));
    wOffset.add(armMesh);
    armGeo.dispose();

    const tipPad = makeMesh(
      `wing_tip_pad_${side}`,
      makeRoundedBox(0.068 * S, 0.042 * S, 0.042 * S, 0.012 * S, 2, roleProfile.smoothness),
      matTrim
    );
    tipPad.position.set(sx * 0.096 * S, -L.wingLen * 0.94, 0);
    tipPad.rotation.z = sx * 0.12;
    wOffset.add(tipPad);

    if (hasGripInlays) {
      const inlayGeo = buildWingInlayGeo(sx);
      const inlayMesh = makeMesh(`wing_grip_inlay_${side}`, inlayGeo, matGrip);
      wOffset.add(inlayMesh);
      inlayGeo.dispose();

      const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
      for (const [rzTag, rz] of [['f', 0.022 * S], ['b', -0.022 * S]]) {
        const riv = makeMesh(`wing_rivet_${side}_${rzTag}`, rivetGeo, matTrim);
        riv.position.set(sx * 0.074 * S, -L.wingLen * 0.44, rz);
        wOffset.add(riv);
      }
      rivetGeo.dispose();
    }
  }
  cogGeo.dispose();

  // 5. Central Prismatic Rack Shaft, Helical Worm & Rotary Turning Handle
  const rackPivot = markNamedPart(mountPivotAtLocal('rack_pivot', animGroup, [0, L.rackMinY, 0], {
    role: 'rack_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.rackTravel] },
    defaultOpenRatio: wingLift
  }));
  const rackOffset = makeOffsetGroup(rackPivot, 'rack_slide_offset', { pos: [0, L.rackLift, 0] });

  // Rack shaft spans downward through the gear housing into the neck
  const shaftLen = 0.34 * S;
  const shaftMesh = markNamedPart(makeMesh(
    'corkscrew_rack_shaft',
    makeRoundedBox(L.rShaft * 2.0, shaftLen, L.rShaft * 1.55, 0.006 * S, 2, roleProfile.smoothness),
    matTrim
  ));
  shaftMesh.position.set(0, -shaftLen * 0.5 + 0.05 * S, 0);
  rackOffset.add(shaftMesh);

  // Horizontal rack teeth sculpted along both +X and -X flanks of the shaft
  const toothGeo = makeRoundedBox(L.rShaft * 2.38, 0.011 * S, L.rShaft * 1.15, 0.003 * S, 1, 2.8);
  for (let t = 0; t < 11; t++) {
    const ty = -0.025 * S - t * 0.023 * S;
    const tooth = makeMesh(`rack_tooth_${t + 1}`, toothGeo, matBody);
    tooth.position.set(0, ty, 0);
    rackOffset.add(tooth);
  }
  toothGeo.dispose();

  // Helical Spiral Worm (Auger) inside the hollow bell
  const wormStartY = -shaftLen + 0.045 * S;
  const wormLen = 0.25 * S;
  const rWormHelix = 0.026 * S;
  const wormTurns = 3.5;
  const wormSamples = 44;
  const wormPts = [];
  const wormRadii = [];
  for (let i = 0; i <= wormSamples; i++) {
    const u = i / wormSamples;
    const ang = u * wormTurns * Math.PI * 2;
    const env = u < 0.12 ? (u / 0.12) : (u > 0.82 ? Math.max(0.05, (1 - u) / 0.18) : 1.0);
    wormPts.push([
      Math.cos(ang) * rWormHelix * env,
      wormStartY - u * wormLen,
      Math.sin(ang) * rWormHelix * env
    ]);
    wormRadii.push((0.0095 * (1 - u * 0.62)) * S);
  }
  const wormGeo = makeTaperedTube(wormPts, wormRadii, { tubularSeg: 44, radialSeg: 8, capEnds: true });
  const wormMesh = markNamedPart(makeMesh('corkscrew_spiral_worm', wormGeo, matWorm));
  rackOffset.add(wormMesh);
  wormGeo.dispose();

  const wormCollar = makeMesh('worm_root_collar', new THREE.CylinderGeometry(0.024 * S, 0.020 * S, 0.024 * S, 14), matBody);
  wormCollar.position.set(0, wormStartY + 0.008 * S, 0);
  rackOffset.add(wormCollar);

  // Rotary Bottle-Opener T-Ring Handle
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', rackOffset, [0, 0.055 * S, 0], {
    role: 'spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const handleNeckGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.044 * S, 0.018 * S],
    [0.034 * S, 0.046 * S],
    [0, 0.046 * S]
  ], 18);
  const handleNeck = makeMesh('handle_stem_collar', handleNeckGeo, matTrim);
  handlePivot.add(handleNeck);
  handleNeckGeo.dispose();

  const handleAccentRing = makeMesh('handle_accent_ring', new THREE.TorusGeometry(0.041 * S, 0.0055 * S, 8, 22), matAccent, false);
  handleAccentRing.rotation.x = Math.PI * 0.5;
  handleAccentRing.position.set(0, 0.020 * S, 0);
  handlePivot.add(handleAccentRing);

  // Sculpted Oval Bottle-Opener Ring (Outer Contour CCW, Inner Hole CW)
  const ringSegs = 24;
  const outerRingPts = [];
  const innerRingPts = [];
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    outerRingPts.push([Math.cos(a) * L.handleOuterRx, Math.sin(a) * L.handleOuterRy]);
  }
  for (let i = ringSegs - 1; i >= 0; i--) {
    const a = (i / ringSegs) * Math.PI * 2;
    innerRingPts.push([Math.cos(a) * L.handleInnerRx, Math.sin(a) * L.handleInnerRy]);
  }
  const ringCenterY = 0.036 * S + L.handleOuterRy;
  const handleRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRingPts, L.handleDepth, 0.009 * S, {
    axis: 'z', bevelSegments: 2, holes: [innerRingPts]
  }));
  const handleRing = markNamedPart(makeMesh('corkscrew_turning_ring', handleRingGeo, matBody));
  handleRing.position.set(0, ringCenterY, 0);
  handlePivot.add(handleRing);
  handleRingGeo.dispose();

  // Internal bottle-opener crown-cap catch lip
  const openerLip = makeMesh(
    'bottle_opener_catch_lip',
    makeRoundedBox(0.056 * S, 0.018 * S, L.handleDepth * 0.65, 0.005 * S, 2, roleProfile.smoothness),
    matTrim
  );
  openerLip.position.set(0, ringCenterY - L.handleInnerRy + 0.006 * S, 0);
  handlePivot.add(openerLip);

  if (hasGripInlays) {
    const lobeGeo = makeRoundedBox(0.032 * S, 0.088 * S, L.handleDepth + 0.010 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const lobe = makeMesh(`handle_grip_lobe_${side}`, lobeGeo, matGrip);
      lobe.position.set(sx * (L.handleOuterRx - 0.010 * S), ringCenterY, 0);
      handlePivot.add(lobe);
    }
    lobeGeo.dispose();
  }

  // 6. Standard Socket & Analytical Collider
  const topAnchorY = L.rackMinY + L.rackLift + 0.055 * S + ringCenterY + L.handleOuterRy + 0.10 * S;
  addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_winged_corkscrew',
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