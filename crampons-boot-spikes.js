// Asset: crampons_boot_spikes | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Matched pair of articulated alpine crampons with serrated chromoly spikes,
// hinged rear heel-lock levers, elastomer anti-balling plates, and webbing straps.

export const meta = {
  id: 'crampons_boot_spikes',
  name: 'Crampons Boot Spikes',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'outdoor_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'mountaineering', 'crampons', 'ice_climbing', 'outdoor', 'boot_spikes', 'alpine', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center boot-bed cradle on the right crampon for mounting an alpine boot or gear prop',
    top_stack: 'Top strap crown anchor for hanging tags, carabiners, or status VFX',
    slot_1: 'Rear heel-strap carabiner loop for small climbing pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_orange',
      options: ['alpine_orange', 'glacier_cobalt', 'summit_stealth']
    },
    bootLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    spikeCount: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 10,
      max: 14,
      step: 2
    },
    hasAntiBallingPlates: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine 12-Point Pair',
      values: { colorway: 'alpine_orange', bootLength: 0.34, spikeCount: 12, hasAntiBallingPlates: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight 10-Point',
      values: { colorway: 'glacier_cobalt', bootLength: 0.28, spikeCount: 10, hasAntiBallingPlates: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Technical 14-Point Ice',
      values: { colorway: 'alpine_orange', bootLength: 0.42, spikeCount: 14, hasAntiBallingPlates: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Summit Open',
      values: { colorway: 'glacier_cobalt', bootLength: 0.36, spikeCount: 12, hasAntiBallingPlates: true, openAmount: 0.9, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Stealth Bare-Frame',
      values: { colorway: 'summit_stealth', bootLength: 0.38, spikeCount: 14, hasAntiBallingPlates: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'alpine_ice_axe',
    'climbing_rope_coil',
    'insulated_thermos_flask',
    'expedition_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_orange', 'glacier_cobalt', 'summit_stealth'], 'alpine_orange');
  const bootLength = clamp(options.bootLength, 0.28, 0.42, 0.34);
  const spikeCount = clampInt(options.spikeCount, 10, 14, 12);
  const hasAntiBallingPlates = options.hasAntiBallingPlates !== undefined ? Boolean(options.hasAntiBallingPlates) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, bootLength, spikeCount, hasAntiBallingPlates, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    alpine_orange:  { steel: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', polymer: '#E85D22', webbing: '#2E343D', glow: '#FF9E2C' },
    glacier_cobalt: { steel: '#C4D0DC', iron: '#353D47', brass: '#D9A74A', polymer: '#2F6FD6', webbing: '#26303F', glow: '#00E5FF' },
    summit_stealth: { steel: '#636B78', iron: '#2A3038', brass: '#C69745', polymer: '#3B8C5A', webbing: '#22262C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_orange;

  const S = scaleVal;
  const soleLen = bootLength * S;
  const halfLen = soleLen * 0.5;
  const frontW = 0.118 * S;
  const heelW = 0.092 * S;
  const spikeH = 0.044 * S;
  const frameThick = 0.012 * S;
  const frameY = spikeH;
  const frameTopY = frameY + frameThick;
  const frontCenterZ = halfLen * 0.44;
  const rearCenterZ = -halfLen * 0.50;
  const pairOffsetX = 0.108 * S;
  const leverH = 0.108 * S;
  const strapApexY = frameTopY + 0.135 * S;

  const L = strictLayout({
    S, soleLen, halfLen, frontW, heelW, spikeH, frameThick, frameY, frameTopY,
    frontCenterZ, rearCenterZ, pairOffsetX, leverH, strapApexY,
    spikeCount, hasAntiBallingPlates
  });

  const matSteel = makeMat('mat_crampon_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_crampon_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_crampon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPolymer = makeMat('mat_crampon_polymer', 'primary_surface', {
    color: pal.polymer, roughness: 0.50, metalness: 0.04, microKind: 'rubber'
  });
  const matWebbing = makeMat('mat_crampon_webbing', 'cloth_accent', {
    color: pal.webbing, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matReflector = makeMat('mat_crampon_reflector', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_crampon_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`ALPINE-${spikeCount}`, w * 0.5, h * 0.38, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CR-MO STEEL', w * 0.5, h * 0.72, w - 24);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_orange;
    if (matByName.mat_crampon_steel) matByName.mat_crampon_steel.color.set(p.steel);
    if (matByName.mat_crampon_iron) matByName.mat_crampon_iron.color.set(p.iron);
    if (matByName.mat_crampon_brass) matByName.mat_crampon_brass.color.set(p.brass);
    if (matByName.mat_crampon_polymer) matByName.mat_crampon_polymer.color.set(p.polymer);
    if (matByName.mat_crampon_webbing) matByName.mat_crampon_webbing.color.set(p.webbing);
    if (matByName.mat_crampon_reflector) {
      matByName.mat_crampon_reflector.color.set(p.glow);
      setDayEmissive(matByName.mat_crampon_reflector, p.glow, 0.18);
      setNightEmissive(matByName.mat_crampon_reflector, p.glow, 1.35);
    }
  });

  // Shared sculpted geometries
  const fHalfW = L.frontW * 0.5;
  const fLen = L.soleLen * 0.44;
  const frontOuterPts = [
    [-fHalfW * 0.72, -fLen * 0.50],
    [fHalfW * 0.72, -fLen * 0.50],
    [fHalfW, -fLen * 0.10],
    [fHalfW * 0.92, fLen * 0.36],
    [fHalfW * 0.52, fLen * 0.54],
    [-fHalfW * 0.52, fLen * 0.54],
    [-fHalfW * 0.92, fLen * 0.36],
    [-fHalfW, -fLen * 0.10]
  ];
  const frontHolePts = [
    [-fHalfW * 0.42, -fLen * 0.24],
    [fHalfW * 0.42, -fLen * 0.24],
    [fHalfW * 0.52, fLen * 0.20],
    [-fHalfW * 0.52, fLen * 0.20]
  ];
  const frontFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontOuterPts, L.frameThick, 0.003 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1, holes: [frontHolePts]
  }));

  const hHalfW = L.heelW * 0.5;
  const hLen = L.soleLen * 0.36;
  const heelOuterPts = [
    [-hHalfW * 0.74, -hLen * 0.52],
    [hHalfW * 0.74, -hLen * 0.52],
    [hHalfW, -hLen * 0.05],
    [hHalfW * 0.86, hLen * 0.48],
    [-hHalfW * 0.86, hLen * 0.48],
    [-hHalfW, -hLen * 0.05]
  ];
  const heelHolePts = [
    [-hHalfW * 0.40, -hLen * 0.22],
    [hHalfW * 0.40, -hLen * 0.22],
    [hHalfW * 0.44, hLen * 0.20],
    [-hHalfW * 0.44, hLen * 0.20]
  ];
  const heelFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heelOuterPts, L.frameThick, 0.003 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1, holes: [heelHolePts]
  }));

  // Downward serrated spike blade (origin at base top, tip at y = -(L.spikeH + 0.008 * S))
  const spikeTotalH = L.spikeH + 0.008 * S;
  const downSpikePts = [
    [-0.011 * S, 0],
    [0.011 * S, 0],
    [0.009 * S, -spikeTotalH * 0.48],
    [0.0022 * S, -spikeTotalH],
    [-0.0022 * S, -spikeTotalH],
    [-0.009 * S, -spikeTotalH * 0.48]
  ];
  const downSpikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(downSpikePts, 0.007 * S, 0.0018 * S, {
    axis: 'x', cornerRadius: 0.0015 * S, bevelSegments: 1
  }));

  // Forward-projecting horizontal/serrated front ice point
  const frontPointLen = 0.048 * S;
  const frontPointPts = [
    [-0.012 * S, 0.006 * S],
    [frontPointLen * 0.52, 0.003 * S],
    [frontPointLen, -0.010 * S],
    [frontPointLen * 0.62, -0.016 * S],
    [frontPointLen * 0.36, -0.011 * S],
    [-0.012 * S, -0.016 * S]
  ];
  const frontPointGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontPointPts, 0.008 * S, 0.002 * S, {
    axis: 'x', cornerRadius: 0.0015 * S, bevelSegments: 1
  }));

  const linkBarLen = L.frontCenterZ - L.rearCenterZ + 0.036 * S;
  const linkBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.009 * S, linkBarLen, 0.003 * S, 1, 2.8));
  const sideTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, 0.030 * S, 0.003 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const thumbWheelGeo = makeLatheProfile([
    [0, -0.009 * S], [0.012 * S, -0.009 * S], [0.014 * S, -0.004 * S],
    [0.014 * S, 0.004 * S], [0.012 * S, 0.009 * S], [0, 0.009 * S]
  ], 12);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.020 * S, 0.008 * S, 0.003 * S, 1, 2.6));

  const frontAbpGeo = makeRoundedBox(L.frontW * 0.78, 0.008 * S, fLen * 0.76, 0.003 * S, 2, 2.4);
  const rearAbpGeo = makeRoundedBox(L.heelW * 0.76, 0.008 * S, hLen * 0.76, 0.003 * S, 2, 2.4);
  const abpDomeGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.056 * S, 0.005 * S, 2, 2.3);

  const leverTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.leverH * 0.56, 0.018 * S, 0.006 * S, 2, 2.4));
  const leverReflectGeo = makeRoundedBox(0.034 * S, 0.016 * S, 0.005 * S, 0.002 * S, 1, 2.6);

  let primaryLeverOffset = null;
  const cramponGroups = [];

  for (const [idx, side] of ['r', 'l'].entries()) {
    const sgn = side === 'r' ? -1 : 1;
    const tag = side;
    const isHero = side === 'r';
    const unitGroup = markNamedPart(makeGroup(`crampon_${tag}_unit`));
    unitGroup.position.set(sgn * L.pairOffsetX, 0, isHero ? 0.012 * S : -0.012 * S);
    unitGroup.rotation.y = isHero ? -0.11 : 0.13;
    animGroup.add(unitGroup);
    cramponGroups.push(unitGroup);

    // Front & rear forged steel sole plates
    const frontFrame = markNamedPart(makeMesh(`crampon_front_frame_${tag}`, frontFrameGeo, matSteel));
    frontFrame.position.set(0, L.frameY + L.frameThick * 0.5, L.frontCenterZ);
    unitGroup.add(frontFrame);

    const heelFrame = markNamedPart(makeMesh(`crampon_heel_frame_${tag}`, heelFrameGeo, matSteel));
    heelFrame.position.set(0, L.frameY + L.frameThick * 0.5, L.rearCenterZ);
    unitGroup.add(heelFrame);

    // Center flex linking bar & brass spring-clip adjuster
    const linkBar = markNamedPart(makeMesh(`crampon_link_bar_${tag}`, linkBarGeo, matIron));
    linkBar.position.set(0, L.frameTopY + 0.003 * S, (L.frontCenterZ + L.rearCenterZ) * 0.5);
    unitGroup.add(linkBar);

    const clipPin = makeMesh(`crampon_size_clip_${tag}`, makeRoundedBox(0.034 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.6), matBrass);
    clipPin.position.set(0, L.frameTopY + 0.010 * S, (L.frontCenterZ + L.rearCenterZ) * 0.5 - 0.018 * S);
    unitGroup.add(clipPin);

    for (let hIdx = 0; hIdx < 3; hIdx++) {
      const holeRivet = makeMesh(`crampon_bar_pin_${tag}_${hIdx}`, rivetGeo, matBrass);
      holeRivet.position.set(0, L.frameTopY + 0.007 * S, (L.frontCenterZ + L.rearCenterZ) * 0.5 + (hIdx - 1) * 0.022 * S);
      unitGroup.add(holeRivet);
    }

    if (isHero) {
      mountSurfaceDecal('crampon_spec_badge', linkBar, matSpecDecal, [0.024 * S, 0.062 * S], {
        face: '+y',
        offsetUV: [0, -0.010 * S],
        surfaceOffset: 0.0035 * S,
        parent: unitGroup
      });
    }

    // Twin forward-projecting horizontal front ice points
    for (const [fpIdx, fx] of [-0.026 * S, 0.026 * S].entries()) {
      const fPoint = makeMesh(`crampon_front_point_${tag}_${fpIdx}`, frontPointGeo, matSteel);
      fPoint.position.set(fx, L.frameY + 0.002 * S, L.frontCenterZ + fLen * 0.44);
      unitGroup.add(fPoint);
    }

    // Downward spikes (all tips land cleanly at y = 0, tops embedded 0.008 * S inside steel frame)
    const spikeCoords = [
      // Forefoot pair 1 (front-side aggressive points)
      [-fHalfW * 0.78, L.frontCenterZ + fLen * 0.30, 0.14],
      [fHalfW * 0.78, L.frontCenterZ + fLen * 0.30, 0.14],
      // Forefoot pair 2 (lateral forefoot)
      [-fHalfW * 0.90, L.frontCenterZ - fLen * 0.06, 0.0],
      [fHalfW * 0.90, L.frontCenterZ - fLen * 0.06, 0.0],
      // Heel pair 1 (front-heel braking points)
      [-hHalfW * 0.80, L.rearCenterZ + hLen * 0.32, -0.10],
      [hHalfW * 0.80, L.rearCenterZ + hLen * 0.32, -0.10],
      // Heel pair 2 (rear-heel points)
      [-hHalfW * 0.72, L.rearCenterZ - hLen * 0.34, -0.06],
      [hHalfW * 0.72, L.rearCenterZ - hLen * 0.34, -0.06]
    ];
    if (L.spikeCount >= 12) {
      spikeCoords.push(
        [-fHalfW * 0.72, L.frontCenterZ - fLen * 0.36, 0.0],
        [fHalfW * 0.72, L.frontCenterZ - fLen * 0.36, 0.0]
      );
    }
    if (L.spikeCount >= 14) {
      spikeCoords.push(
        [-hHalfW * 0.56, (L.frontCenterZ + L.rearCenterZ) * 0.5 - 0.012 * S, 0.0],
        [hHalfW * 0.56, (L.frontCenterZ + L.rearCenterZ) * 0.5 - 0.012 * S, 0.0]
      );
    }

    for (let spIdx = 0; spIdx < spikeCoords.length; spIdx++) {
      const [sx, sz, tiltZ] = spikeCoords[spIdx];
      const sp = makeMesh(`crampon_spike_${tag}_${spIdx}`, downSpikeGeo, matSteel);
      sp.position.set(sx, L.frameY + 0.008 * S, sz);
      sp.rotation.y = tiltZ;
      unitGroup.add(sp);
    }

    // Optional elastomer anti-balling snow plates
    if (L.hasAntiBallingPlates) {
      const fAbp = makeMesh(`crampon_abp_front_${tag}`, frontAbpGeo, matPolymer);
      fAbp.position.set(0, L.frameY - 0.003 * S, L.frontCenterZ);
      const fDome = makeMesh(`crampon_abp_dome_f_${tag}`, abpDomeGeo, matPolymer);
      fDome.position.set(0, L.frameY - 0.009 * S, L.frontCenterZ);

      const rAbp = makeMesh(`crampon_abp_rear_${tag}`, rearAbpGeo, matPolymer);
      rAbp.position.set(0, L.frameY - 0.003 * S, L.rearCenterZ);
      const rDome = makeMesh(`crampon_abp_dome_r_${tag}`, abpDomeGeo, matPolymer);
      rDome.position.set(0, L.frameY - 0.009 * S, L.rearCenterZ);

      unitGroup.add(fAbp, fDome, rAbp, rDome);
    }

    // Raised lateral boot-retention tabs
    for (const sx of [-1, 1]) {
      const fTab = makeMesh(`crampon_front_tab_${tag}_${sx > 0 ? 'l' : 'r'}`, sideTabGeo, matSteel);
      fTab.position.set(sx * (fHalfW - 0.004 * S), L.frameTopY + 0.010 * S, L.frontCenterZ + fLen * 0.08);
      unitGroup.add(fTab);

      const hTab = makeMesh(`crampon_heel_tab_${tag}_${sx > 0 ? 'l' : 'r'}`, sideTabGeo, matSteel);
      hTab.position.set(sx * (hHalfW - 0.004 * S), L.frameTopY + 0.010 * S, L.rearCenterZ - hLen * 0.14);
      unitGroup.add(hTab);
    }

    // Molded polymer toe-basket cage + stainless wire front bail
    const toeArchPts = [
      [-fHalfW * 0.88, L.frameTopY + 0.006 * S, L.frontCenterZ + fLen * 0.16],
      [-fHalfW * 0.84, L.frameTopY + 0.052 * S, L.frontCenterZ + fLen * 0.34],
      [-fHalfW * 0.36, L.frameTopY + 0.072 * S, L.frontCenterZ + fLen * 0.42],
      [0, L.frameTopY + 0.076 * S, L.frontCenterZ + fLen * 0.44],
      [fHalfW * 0.36, L.frameTopY + 0.072 * S, L.frontCenterZ + fLen * 0.42],
      [fHalfW * 0.84, L.frameTopY + 0.052 * S, L.frontCenterZ + fLen * 0.34],
      [fHalfW * 0.88, L.frameTopY + 0.006 * S, L.frontCenterZ + fLen * 0.16]
    ];
    const toeBasketGeo = makeTaperedTube(toeArchPts, [0.012 * S, 0.014 * S, 0.016 * S, 0.016 * S, 0.016 * S, 0.014 * S, 0.012 * S], 18, 8, {
      profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0]
    });
    const toeBasket = markNamedPart(makeMesh(`crampon_toe_basket_${tag}`, toeBasketGeo, matPolymer));
    unitGroup.add(toeBasket);
    toeBasketGeo.dispose();

    const frontBailPts = [
      [-fHalfW * 0.90, L.frameTopY + 0.004 * S, L.frontCenterZ + fLen * 0.06],
      [-fHalfW * 0.82, L.frameTopY + 0.044 * S, L.frontCenterZ + fLen * 0.24],
      [0, L.frameTopY + 0.056 * S, L.frontCenterZ + fLen * 0.34],
      [fHalfW * 0.82, L.frameTopY + 0.044 * S, L.frontCenterZ + fLen * 0.24],
      [fHalfW * 0.90, L.frameTopY + 0.004 * S, L.frontCenterZ + fLen * 0.06]
    ];
    const frontBailGeo = makeTaperedTube(frontBailPts, 0.0048 * S, 16, 8);
    unitGroup.add(makeMesh(`crampon_front_bail_${tag}`, frontBailGeo, matSteel));
    frontBailGeo.dispose();

    // Articulated Rear Heel-Lock Lever (hinge_mechanism contract)
    const leverPivotName = isHero ? 'lever_pivot' : 'lever_l_pivot';
    const heelHingeZ = L.rearCenterZ - hLen * 0.38;
    const leverPivot = markNamedPart(mountPivotAtLocal(leverPivotName, unitGroup, [0, L.frameTopY + 0.012 * S, heelHingeZ], {
      role: 'heel_lock_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 0] },
      defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, `${leverPivotName}_offset`, {
      rot: [-openAmount * 1.42, 0, 0]
    });
    if (isHero) primaryLeverOffset = leverOffset;

    const heelWirePts = [
      [-hHalfW * 0.82, -0.004 * S, 0.016 * S],
      [-hHalfW * 0.72, L.leverH * 0.52, -0.006 * S],
      [-hHalfW * 0.44, L.leverH * 0.88, -0.010 * S],
      [hHalfW * 0.44, L.leverH * 0.88, -0.010 * S],
      [hHalfW * 0.72, L.leverH * 0.52, -0.006 * S],
      [hHalfW * 0.82, -0.004 * S, 0.016 * S]
    ];
    const heelWireGeo = makeTaperedTube(heelWirePts, 0.0048 * S, 16, 8);
    leverOffset.add(makeMesh(`crampon_heel_bail_${tag}`, heelWireGeo, matIron));
    heelWireGeo.dispose();

    const leverBody = markNamedPart(makeMesh(`crampon_heel_lever_${tag}`, leverTabGeo, matPolymer));
    leverBody.position.set(0, L.leverH * 0.62, -0.012 * S);
    leverOffset.add(leverBody);

    const adjustWheel = makeMesh(`crampon_heel_wheel_${tag}`, thumbWheelGeo, matBrass);
    adjustWheel.position.set(0, L.leverH * 0.28, -0.006 * S);
    leverOffset.add(adjustWheel);

    // Localized reflective hi-vis safety marker on rear face of heel lever
    const reflectTab = makeMesh(`crampon_reflect_tab_${tag}`, leverReflectGeo, matReflector, false);
    reflectTab.position.set(0, L.leverH * 0.68, -0.022 * S);
    leverOffset.add(reflectTab);

    // Sculpted woven nylon ankle webbing strap + twin metal D-buckles
    const strapLoopPts = [
      [-fHalfW * 0.66, L.frameTopY + 0.062 * S, L.frontCenterZ + fLen * 0.30],
      [-fHalfW * 0.60, L.strapApexY * 0.86, L.frontCenterZ - 0.010 * S],
      [-hHalfW * 0.68, L.strapApexY, (L.frontCenterZ + L.rearCenterZ) * 0.5 - 0.015 * S],
      [0, L.strapApexY + 0.010 * S, L.rearCenterZ - hLen * 0.24],
      [hHalfW * 0.68, L.strapApexY, (L.frontCenterZ + L.rearCenterZ) * 0.5 - 0.015 * S],
      [fHalfW * 0.60, L.strapApexY * 0.86, L.frontCenterZ - 0.010 * S],
      [fHalfW * 0.66, L.frameTopY + 0.062 * S, L.frontCenterZ + fLen * 0.30]
    ];
    const strapGeo = makeTaperedTube(strapLoopPts, 0.011 * S, 24, 8, {
      profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0]
    });
    const strapMesh = markNamedPart(makeMesh(`crampon_ankle_strap_${tag}`, strapGeo, matWebbing));
    unitGroup.add(strapMesh);
    strapGeo.dispose();

    // Instep cross-strap & dual metal buckles
    const instepPts = [
      [-fHalfW * 0.72, L.frameTopY + 0.056 * S, L.frontCenterZ + fLen * 0.22],
      [0, L.frameTopY + 0.098 * S, L.frontCenterZ + fLen * 0.14],
      [fHalfW * 0.72, L.frameTopY + 0.056 * S, L.frontCenterZ + fLen * 0.22]
    ];
    const instepGeo = makeTaperedTube(instepPts, 0.010 * S, 14, 8, {
      profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0]
    });
    unitGroup.add(makeMesh(`crampon_instep_strap_${tag}`, instepGeo, matWebbing));
    instepGeo.dispose();

    const buckleA = makeMesh(`crampon_buckle_a_${tag}`, buckleGeo, matSteel);
    buckleA.position.set(sgn * (hHalfW * 0.68), L.strapApexY - 0.008 * S, (L.frontCenterZ + L.rearCenterZ) * 0.5 - 0.010 * S);
    buckleA.rotation.set(0.18, sgn * 0.35, 0.15);
    const buckleB = makeMesh(`crampon_buckle_b_${tag}`, buckleGeo, matIron);
    buckleB.position.set(sgn * (hHalfW * 0.68), L.strapApexY - 0.022 * S, (L.frontCenterZ + L.rearCenterZ) * 0.5 - 0.004 * S);
    buckleB.rotation.set(0.18, sgn * 0.35, 0.15);
    unitGroup.add(buckleA, buckleB);

    // Hero asymmetric detail: Alpine screwgate carabiner clipped to right crampon rear strap
    if (isHero) {
      const binerPts = [
        [0, 0, 0],
        [0.018 * S, -0.010 * S, -0.012 * S],
        [0.022 * S, -0.036 * S, -0.014 * S],
        [0.006 * S, -0.054 * S, -0.006 * S],
        [-0.012 * S, -0.044 * S, 0.004 * S],
        [-0.010 * S, -0.014 * S, 0.004 * S],
        [0, 0, 0]
      ];
      const binerGeo = makeTaperedTube(binerPts, 0.0042 * S, 18, 8, { closed: true });
      const binerMesh = markNamedPart(makeMesh('crampon_gear_carabiner', binerGeo, matPolymer));
      binerMesh.position.set(-hHalfW * 0.22, L.strapApexY + 0.002 * S, L.rearCenterZ - hLen * 0.26);
      unitGroup.add(binerMesh);
      binerGeo.dispose();

      const gateSleeve = makeMesh('crampon_carabiner_gate', makeRoundedBox(0.011 * S, 0.020 * S, 0.011 * S, 0.004 * S, 1, 2.4), matBrass);
      gateSleeve.position.set(-hHalfW * 0.22 + 0.020 * S, L.strapApexY - 0.024 * S, L.rearCenterZ - hLen * 0.26 - 0.013 * S);
      unitGroup.add(gateSleeve);
    }

    addAutoCollider(unitGroup, {
      name: `col_crampon_${tag}`,
      type: 'box',
      parentNode: unitGroup,
      layer: 'prop'
    });
    void idx;
  }

  frontFrameGeo.dispose();
  heelFrameGeo.dispose();
  downSpikeGeo.dispose();
  frontPointGeo.dispose();
  linkBarGeo.dispose();
  sideTabGeo.dispose();
  rivetGeo.dispose();
  thumbWheelGeo.dispose();
  buckleGeo.dispose();
  frontAbpGeo.dispose();
  rearAbpGeo.dispose();
  abpDomeGeo.dispose();
  leverTabGeo.dispose();
  leverReflectGeo.dispose();

  addSocket('interior_socket', animGroup, [-L.pairOffsetX, L.frameTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', primaryLeverOffset || animGroup, [0, L.leverH * 0.92, -0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.pairOffsetX - L.heelW * 0.25, L.strapApexY - 0.045 * S, L.rearCenterZ - L.soleLen * 0.12], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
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