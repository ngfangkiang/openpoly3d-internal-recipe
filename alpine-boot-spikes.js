// Asset: alpine_boot_spikes | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Pair of alpine mountaineering boot spikes (crampons) with hinged quick-lock heel levers,
// anti-balling snow plates, woven ankle harness straps, and detachable ice-climbing front points.

export const meta = {
  id: 'alpine_boot_spikes',
  name: 'Alpine Boot Spikes',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hinged_lever', 'climbing_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'climbing', 'crampons', 'boot_spikes', 'alpine', 'gear'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left crampon footbed center for boot alignment or small gear placement',
    slot_2: 'Right crampon footbed center for boot alignment or small gear placement',
    top_stack: 'Top center clearance anchor above the crampon pair'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_orange',
      options: ['alpine_orange', 'glacier_cobalt', 'summit_stealth']
    },
    frameLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    hasFrontPoints: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSnowPlates: {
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Pro 12-Point',
      values: { colorway: 'alpine_orange', frameLength: 0.34, hasFrontPoints: true, hasSnowPlates: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Trail 10-Point',
      values: { colorway: 'glacier_cobalt', frameLength: 0.28, hasFrontPoints: false, hasSnowPlates: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Expedition Ice Rig',
      values: { colorway: 'alpine_orange', frameLength: 0.42, hasFrontPoints: true, hasSnowPlates: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Rescue Beacon',
      values: { colorway: 'summit_stealth', frameLength: 0.36, hasFrontPoints: true, hasSnowPlates: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Glacier Walker Pair',
      values: { colorway: 'glacier_cobalt', frameLength: 0.32, hasFrontPoints: false, hasSnowPlates: true, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alpine_ice_axe',
    'insulated_hiking_boots',
    'climbing_rope_coil',
    'expedition_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_orange', 'glacier_cobalt', 'summit_stealth'], 'alpine_orange');
  const frameLength = clamp(options.frameLength, 0.28, 0.42, 0.34);
  const hasFrontPoints = options.hasFrontPoints !== undefined ? Boolean(options.hasFrontPoints) : true;
  const hasSnowPlates = options.hasSnowPlates !== undefined ? Boolean(options.hasSnowPlates) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, frameLength, hasFrontPoints, hasSnowPlates, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    alpine_orange:  { steel: '#B8C4D0', darkSteel: '#3A414A', accent: '#E8642C', strap: '#2E333B', rubber: '#262B32', beacon: '#FF9E2C' },
    glacier_cobalt: { steel: '#C2CEDB', darkSteel: '#343D4A', accent: '#2F6FD6', strap: '#2A3342', rubber: '#232830', beacon: '#00E5FF' },
    summit_stealth: { steel: '#6E7784', darkSteel: '#2B3038', accent: '#D4A24C', strap: '#3A322C', rubber: '#1F2329', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_orange;

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const totalL = frameLength * S;
  const halfL = totalL * 0.5;
  const foreW = 0.125 * S;
  const heelW = 0.102 * S;
  const foreLen = totalL * 0.46;
  const heelLen = totalL * 0.34;
  const spikeH = 0.044 * S;
  const plateT = 0.011 * S;
  const plateY = spikeH + plateT * 0.5;
  const foreCenterZ = halfL - foreLen * 0.5;
  const heelCenterZ = -halfL + heelLen * 0.5;
  const pairOffsetX = foreW * 0.78 + 0.022 * S;
  const rWire = 0.0055 * S;
  const rRivet = 0.0052 * S;
  const leverHingeY = plateY + 0.048 * S;
  const leverHingeZ = -halfL - 0.008 * S;

  const L = strictLayout({
    S, totalL, halfL, foreW, heelW, foreLen, heelLen,
    spikeH, plateT, plateY, foreCenterZ, heelCenterZ,
    pairOffsetX, rWire, rRivet, leverHingeY, leverHingeZ,
    hasFrontPoints, hasSnowPlates
  });

  const matSteel = makeMat('mat_spike_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matDarkSteel = makeMat('mat_spike_dark_steel', 'secondary_trim', {
    color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
  });
  const matAccent = makeMat('mat_spike_accent', 'primary_surface', {
    color: pal.accent, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.76
  });
  const matRubber = makeMat('mat_spike_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_spike_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_spike_beacon', 'emissive_core', {
    color: pal.beacon, roughness: 0.14, metalness: 0.12,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_orange;
    if (matByName.mat_spike_steel) matByName.mat_spike_steel.color.set(p.steel);
    if (matByName.mat_spike_dark_steel) matByName.mat_spike_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_spike_accent) matByName.mat_spike_accent.color.set(p.accent);
    if (matByName.mat_spike_rubber) matByName.mat_spike_rubber.color.set(p.rubber);
    if (matByName.mat_spike_strap) matByName.mat_spike_strap.color.set(p.strap);
    if (matByName.mat_spike_beacon) {
      matByName.mat_spike_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_spike_beacon, p.beacon, 0.22);
      setNightEmissive(matByName.mat_spike_beacon, p.beacon, 1.45);
    }
  });

  const matSpecDecal = makeCanvasDecal('mat_spike_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8642C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(L.hasFrontPoints ? 'ALPINE 12PT' : 'TRAIL 10PT', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.20 });

  const forePts = [
    [-L.foreW * 0.34, L.foreLen * 0.50],
    [L.foreW * 0.34, L.foreLen * 0.50],
    [L.foreW * 0.50, L.foreLen * 0.14],
    [L.foreW * 0.44, -L.foreLen * 0.50],
    [-L.foreW * 0.44, -L.foreLen * 0.50],
    [-L.foreW * 0.50, L.foreLen * 0.14]
  ];
  const foreFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forePts, L.plateT, 0.0025 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));

  const heelPts = [
    [-L.heelW * 0.44, L.heelLen * 0.50],
    [L.heelW * 0.44, L.heelLen * 0.50],
    [L.heelW * 0.50, -L.heelLen * 0.10],
    [L.heelW * 0.36, -L.heelLen * 0.50],
    [-L.heelW * 0.36, -L.heelLen * 0.50],
    [-L.heelW * 0.50, -L.heelLen * 0.10]
  ];
  const heelFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heelPts, L.plateT, 0.0025 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));

  const downFangPts = [
    [-0.011 * S, 0.010 * S],
    [0.011 * S, 0.010 * S],
    [0.006 * S, -L.spikeH * 0.48],
    [0.0, -(L.spikeH - 0.0022 * S)],
    [-0.006 * S, -L.spikeH * 0.48]
  ];
  const downFangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(downFangPts, 0.0065 * S, 0.0018 * S, {
    axis: 'x', cornerRadius: 0.0015 * S, bevelSegments: 1
  }));

  const frontFangPts = [
    [-0.012 * S, 0.010 * S],
    [0.048 * S, -0.004 * S],
    [0.026 * S, -0.015 * S],
    [0.012 * S, -0.010 * S],
    [-0.012 * S, -0.012 * S]
  ];
  const frontFangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontFangPts, 0.007 * S, 0.0018 * S, {
    axis: 'x', cornerRadius: 0.0015 * S, bevelSegments: 1
  }));

  const linkBarLen = L.foreCenterZ - L.heelCenterZ + 0.028 * S;
  const linkBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.plateT * 0.92, linkBarLen, 0.003 * S, 2, 2.6));
  const sizeClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.024 * S, 0.004 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.010 * S, 0.034 * S, 0.003 * S, 2, 2.6));

  const snowForeGeo = makeRoundedBox(L.foreW * 0.72, 0.012 * S, L.foreLen * 0.72, 0.004 * S, 2, 2.4);
  const snowHeelGeo = makeRoundedBox(L.heelW * 0.72, 0.012 * S, L.heelLen * 0.72, 0.004 * S, 2, 2.4);

  const leverTabPts = [
    [-0.028 * S, 0.0],
    [0.028 * S, 0.0],
    [0.034 * S, 0.068 * S],
    [0.018 * S, 0.088 * S],
    [-0.018 * S, 0.088 * S],
    [-0.034 * S, 0.068 * S]
  ];
  const leverTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverTabPts, 0.012 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const beaconTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.008 * S, 0.003 * S, 2, 2.4));

  for (const cfg of [
    { side: 'l', xPos: -L.pairOffsetX, yaw: 0.07, pivotName: 'lever_l_pivot', addCarabiner: false },
    { side: 'r', xPos: L.pairOffsetX, yaw: -0.09, pivotName: 'lever_pivot', addCarabiner: true }
  ]) {
    const unit = markNamedPart(makeGroup(`crampon_${cfg.side}`));
    unit.position.set(cfg.xPos, 0, 0);
    unit.rotation.y = cfg.yaw;
    animGroup.add(unit);

    const forePlate = markNamedPart(makeMesh(`fore_plate_${cfg.side}`, foreFrameGeo, matSteel));
    forePlate.position.set(0, L.plateY, L.foreCenterZ);
    unit.add(forePlate);

    const heelPlate = markNamedPart(makeMesh(`heel_plate_${cfg.side}`, heelFrameGeo, matSteel));
    heelPlate.position.set(0, L.plateY, L.heelCenterZ);
    unit.add(heelPlate);

    const linkBar = markNamedPart(makeMesh(`link_bar_${cfg.side}`, linkBarGeo, matDarkSteel));
    linkBar.position.set(0, L.plateY + 0.005 * S, (L.foreCenterZ + L.heelCenterZ) * 0.5);
    unit.add(linkBar);

    mountSurfaceDecal(`spec_badge_${cfg.side}`, linkBar, matSpecDecal, [0.022 * S, 0.072 * S], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      rollDeg: 90,
      parent: unit
    });

    const sizeClip = makeMesh(`size_clip_${cfg.side}`, sizeClipGeo, matAccent);
    sizeClip.position.set(0, L.plateY + 0.008 * S, L.heelCenterZ + L.heelLen * 0.36);
    unit.add(sizeClip);

    const spikeCoords = [
      [-L.foreW * 0.42, L.foreCenterZ + L.foreLen * 0.34, 0.14],
      [L.foreW * 0.42, L.foreCenterZ + L.foreLen * 0.34, -0.14],
      [-L.foreW * 0.45, L.foreCenterZ - L.foreLen * 0.06, 0.06],
      [L.foreW * 0.45, L.foreCenterZ - L.foreLen * 0.06, -0.06],
      [-L.foreW * 0.38, L.foreCenterZ - L.foreLen * 0.42, -0.08],
      [L.foreW * 0.38, L.foreCenterZ - L.foreLen * 0.42, 0.08],
      [-L.heelW * 0.42, L.heelCenterZ + L.heelLen * 0.28, 0.08],
      [L.heelW * 0.42, L.heelCenterZ + L.heelLen * 0.28, -0.08],
      [-L.heelW * 0.36, L.heelCenterZ - L.heelLen * 0.34, -0.12],
      [L.heelW * 0.36, L.heelCenterZ - L.heelLen * 0.34, 0.12]
    ];
    for (const [idx, [sx, sz, sYaw]] of spikeCoords.entries()) {
      const fang = makeMesh(`down_spike_${cfg.side}_${idx + 1}`, downFangGeo, matSteel);
      fang.position.set(sx, L.spikeH, sz);
      fang.rotation.y = sYaw;
      unit.add(fang);
    }

    if (L.hasFrontPoints) {
      for (const [fIdx, fx] of [-0.026 * S, 0.026 * S].entries()) {
        const fFang = makeMesh(`front_point_${cfg.side}_${fIdx + 1}`, frontFangGeo, matSteel);
        fFang.position.set(fx, L.plateY + 0.002 * S, L.foreCenterZ + L.foreLen * 0.48);
        unit.add(fFang);
      }
      const frontGusset = makeMesh(`front_gusset_${cfg.side}`, makeRoundedBox(L.foreW * 0.56, 0.015 * S, 0.022 * S, 0.004 * S, 2, 2.5), matAccent);
      frontGusset.position.set(0, L.plateY + 0.008 * S, L.foreCenterZ + L.foreLen * 0.42);
      unit.add(frontGusset);
    }

    if (L.hasSnowPlates) {
      const snowFore = markNamedPart(makeMesh(`snow_plate_fore_${cfg.side}`, snowForeGeo, matRubber));
      snowFore.position.set(0, L.plateY - L.plateT * 0.5 - 0.008 * S, L.foreCenterZ);
      unit.add(snowFore);

      const snowHeel = makeMesh(`snow_plate_heel_${cfg.side}`, snowHeelGeo, matRubber);
      snowHeel.position.set(0, L.plateY - L.plateT * 0.5 - 0.008 * S, L.heelCenterZ);
      unit.add(snowHeel);
    }

    const toeBailPts = [
      [-L.foreW * 0.44, L.plateY + 0.002 * S, L.foreCenterZ + L.foreLen * 0.18],
      [-L.foreW * 0.42, L.plateY + 0.052 * S, L.foreCenterZ + L.foreLen * 0.36],
      [-L.foreW * 0.22, L.plateY + 0.072 * S, L.foreCenterZ + L.foreLen * 0.46],
      [0, L.plateY + 0.078 * S, L.foreCenterZ + L.foreLen * 0.48],
      [L.foreW * 0.22, L.plateY + 0.072 * S, L.foreCenterZ + L.foreLen * 0.46],
      [L.foreW * 0.42, L.plateY + 0.052 * S, L.foreCenterZ + L.foreLen * 0.36],
      [L.foreW * 0.44, L.plateY + 0.002 * S, L.foreCenterZ + L.foreLen * 0.18]
    ];
    const toeBail = markNamedPart(makeMesh(`toe_bail_${cfg.side}`, makeTaperedTube(toeBailPts, L.rWire, 14, 8), matDarkSteel));
    unit.add(toeBail);

    const toeCuffPts = [
      [-L.foreW * 0.40, L.plateY + 0.044 * S, L.foreCenterZ + L.foreLen * 0.26],
      [-L.foreW * 0.24, L.plateY + 0.076 * S, L.foreCenterZ + L.foreLen * 0.34],
      [0, L.plateY + 0.084 * S, L.foreCenterZ + L.foreLen * 0.36],
      [L.foreW * 0.24, L.plateY + 0.076 * S, L.foreCenterZ + L.foreLen * 0.34],
      [L.foreW * 0.40, L.plateY + 0.044 * S, L.foreCenterZ + L.foreLen * 0.26]
    ];
    const toeCuff = makeMesh(`toe_cuff_${cfg.side}`, makeTaperedTube(toeCuffPts, 0.014 * S, 12, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }), matAccent);
    unit.add(toeCuff);

    for (const sx of [-1, 1]) {
      const heelPostTop = [sx * L.heelW * 0.42, L.leverHingeY, L.leverHingeZ + 0.012 * S];
      const heelPostBot = [sx * L.heelW * 0.42, L.plateY, L.heelCenterZ - L.heelLen * 0.36];
      makeStrutBetween(`heel_post_${cfg.side}_${sx > 0 ? 'l' : 'r'}`, heelPostBot, heelPostTop, L.rWire * 1.1, matDarkSteel, { embed: 0.008 * S, parent: unit });

      const rivet = makeMesh(`heel_rivet_${cfg.side}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matAccent);
      rivet.position.set(sx * (L.heelW * 0.46), L.plateY + 0.006 * S, L.heelCenterZ - L.heelLen * 0.34);
      unit.add(rivet);
    }

    const leverPivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, unit, [0, L.leverHingeY, L.leverHingeZ], {
      role: 'heel_bail_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 0] },
      defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, `${cfg.pivotName}_offset`, { rot: [-openAmount * 1.15, 0, 0] });

    const hingeBar = makeMesh(`heel_hinge_bar_${cfg.side}`, makeRoundedBox(L.heelW * 0.94, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.5), matDarkSteel);
    leverOffset.add(hingeBar);

    const leverTab = markNamedPart(makeMesh(`heel_lever_tab_${cfg.side}`, leverTabGeo, matAccent));
    leverTab.position.set(0, 0.004 * S, -0.006 * S);
    leverOffset.add(leverTab);

    const beaconTab = makeMesh(`heel_beacon_${cfg.side}`, beaconTabGeo, matBeacon, false);
    beaconTab.position.set(0, 0.058 * S, -0.012 * S);
    leverOffset.add(beaconTab);

    const strapPts = [
      [-L.foreW * 0.42, L.plateY + 0.018 * S, L.foreCenterZ + L.foreLen * 0.14],
      [-L.foreW * 0.40, L.plateY + 0.112 * S, L.foreCenterZ - L.foreLen * 0.18],
      [-L.heelW * 0.36, L.plateY + 0.132 * S, L.heelCenterZ + L.heelLen * 0.10],
      [0, L.plateY + 0.138 * S, L.heelCenterZ - L.heelLen * 0.16],
      [L.heelW * 0.36, L.plateY + 0.132 * S, L.heelCenterZ + L.heelLen * 0.10],
      [L.foreW * 0.40, L.plateY + 0.112 * S, L.foreCenterZ - L.foreLen * 0.18],
      [L.foreW * 0.42, L.plateY + 0.018 * S, L.foreCenterZ + L.foreLen * 0.14]
    ];
    const ankleStrap = markNamedPart(makeMesh(`ankle_strap_${cfg.side}`, makeTaperedTube(strapPts, 0.013 * S, 18, 8, { profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0] }), matStrap));
    unit.add(ankleStrap);

    const buckle = makeMesh(`ankle_buckle_${cfg.side}`, buckleGeo, matSteel);
    buckle.position.set(L.foreW * 0.38, L.plateY + 0.114 * S, L.foreCenterZ - L.foreLen * 0.18);
    buckle.rotation.z = -0.35;
    unit.add(buckle);

    if (cfg.addCarabiner) {
      const binerPts = [
        [0, 0, 0],
        [0.018 * S, -0.012 * S, -0.014 * S],
        [0.016 * S, -0.044 * S, -0.022 * S],
        [-0.008 * S, -0.046 * S, -0.018 * S],
        [-0.012 * S, -0.012 * S, -0.006 * S],
        [0, 0, 0]
      ];
      const biner = markNamedPart(makeMesh('gear_carabiner_r', makeTaperedTube(binerPts, 0.0045 * S, 14, 8, { closed: true }), matAccent));
      biner.position.set(L.heelW * 0.42, L.leverHingeY - 0.004 * S, L.leverHingeZ - 0.004 * S);
      unit.add(biner);
    }
  }

  foreFrameGeo.dispose();
  heelFrameGeo.dispose();
  downFangGeo.dispose();
  frontFangGeo.dispose();
  linkBarGeo.dispose();
  sizeClipGeo.dispose();
  rivetGeo.dispose();
  buckleGeo.dispose();
  snowForeGeo.dispose();
  snowHeelGeo.dispose();
  leverTabGeo.dispose();
  beaconTabGeo.dispose();

  addSocket('slot_1', animGroup, [-L.pairOffsetX, L.plateY + L.plateT * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.pairOffsetX, L.plateY + L.plateT * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.plateY + 0.15 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_boot_spikes_pair',
    type: 'box',
    parentNode: animGroup,
    layer: 'equipment'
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