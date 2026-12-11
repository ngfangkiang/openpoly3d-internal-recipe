// Asset: spinning_fishing_reel | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted cozy-precision spinning fishing reel with hinged bail arm, rotating rotor & crank, oscillating CNC spool, and optional walnut display cradle.
export const meta = {
  id: 'spinning_fishing_reel',
  name: 'Spinning Fishing Reel',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'fishing_gear', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'reel', 'tackle', 'outdoor', 'prop', 'craft'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the rod-seat mounting foot for attaching a fishing rod blank or small prop',
    slot_1: 'Front line-roller exit point for attaching fishing line or water-spray VFX trails',
    interior_socket: 'Display cradle dock beside the reel base for placing a small lure or bobber pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_brass',
      options: ['emerald_brass', 'cobalt_titanium', 'sunset_cork']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoolSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasDisplayStand: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Brass Angler',
      values: { colorway: 'emerald_brass', accentColor: '', spoolSize: 1.0, hasDisplayStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Stream Reel',
      values: { colorway: 'cobalt_titanium', accentColor: '', spoolSize: 0.80, hasDisplayStand: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Deep-Sea Trophy Reel',
      values: { colorway: 'sunset_cork', accentColor: '', spoolSize: 1.25, hasDisplayStand: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Bite-Alarm Cast',
      values: { colorway: 'cobalt_titanium', accentColor: '#00E5FF', spoolSize: 1.05, hasDisplayStand: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Bail Field Reel',
      values: { colorway: 'sunset_cork', accentColor: '#FF9E2C', spoolSize: 1.15, hasDisplayStand: false, openAmount: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bamboo_fishing_rod',
    'wooden_tackle_box',
    'painted_fishing_bobber',
    'woven_fish_creel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeStrutBetween, makeCogPoints,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_brass', 'cobalt_titanium', 'sunset_cork'], 'emerald_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoolSize = clamp(options.spoolSize, 0.80, 1.25, 1.0);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoolSize, hasDisplayStand, openAmount, nightMode, scale: scaleVal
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
    emerald_brass: {
      body: '#2C6B54', spool: '#D4A24C', brass: '#D9A74A', steel: '#C2CCD6',
      line: '#58A89A', wood: '#8B5A32', cork: '#C89B6E', rubber: '#333A42', glow: '#FF9E2C'
    },
    cobalt_titanium: {
      body: '#2D5996', spool: '#B8C4D0', brass: '#D4A24C', steel: '#CFD8E2',
      line: '#4A9EE8', wood: '#6E4A30', cork: '#B98C62', rubber: '#2C323B', glow: '#00E5FF'
    },
    sunset_cork: {
      body: '#B84A39', spool: '#E2B454', brass: '#DFAA46', steel: '#C8D0D8',
      line: '#E5B85B', wood: '#7D4B28', cork: '#D2A678', rubber: '#383432', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const sp = spoolSize;
  const plinthW = 0.44 * S;
  const plinthH = hasDisplayStand ? 0.068 * S : 0;
  const plinthD = 0.56 * S;
  const standLift = hasDisplayStand ? 0.135 * S : 0;
  const bodyCenterY = plinthH + standLift + 0.21 * S;
  const bodyHalfW = 0.088 * S;
  const bodyLen = 0.32 * S;
  const bodyFrontZ = 0.085 * S;
  const bodyRearZ = -0.235 * S;
  const shaftY = bodyCenterY + 0.036 * S;
  const rSpool = 0.108 * sp * S;
  const spoolLen = 0.148 * sp * S;
  const rotorZ = bodyFrontZ + 0.026 * S;
  const rRotor = rSpool + 0.038 * S;
  const spoolCenterZ = rotorZ + 0.064 * S + spoolLen * 0.46;
  const bailHingeZ = 0.064 * S + spoolLen * 0.84;
  const rBail = rSpool + 0.044 * S;
  const stemTopY = bodyCenterY + 0.305 * S;
  const footLen = 0.26 * S;
  const crankX = bodyHalfW + 0.016 * S;
  const crankY = bodyCenterY - 0.008 * S;
  const crankZ = -0.028 * S;

  const L = strictLayout({
    S, sp, hasDisplayStand, plinthW, plinthH, plinthD, standLift,
    bodyCenterY, bodyHalfW, bodyLen, bodyFrontZ, bodyRearZ,
    shaftY, rSpool, spoolLen, rotorZ, rRotor, spoolCenterZ,
    bailHingeZ, rBail, stemTopY, footLen, crankX, crankY, crankZ
  });

  const matBody = makeMat('mat_reel_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.78,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35, weathering: roleProfile.weatheringPreset
  });
  const matSpool = makeMat('mat_reel_spool', 'metal_hardware', {
    color: pal.spool, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.30
  });
  const matBrass = makeMat('mat_reel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_reel_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLine = makeMat('mat_reel_line', 'cloth_accent', {
    color: pal.line, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.55
  });
  const matWood = makeMat('mat_reel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.45
  });
  const matCork = makeMat('mat_reel_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cork', normalScale: 0.55
  });
  const matRubber = makeMat('mat_reel_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.40
  });
  const matGlow = makeMat('mat_reel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_reel_body) matByName.mat_reel_body.color.set(p.body);
    if (matByName.mat_reel_spool) matByName.mat_reel_spool.color.set(p.spool);
    if (matByName.mat_reel_brass) matByName.mat_reel_brass.color.set(p.brass);
    if (matByName.mat_reel_steel) matByName.mat_reel_steel.color.set(p.steel);
    if (matByName.mat_reel_line) matByName.mat_reel_line.color.set(p.line);
    if (matByName.mat_reel_wood) matByName.mat_reel_wood.color.set(p.wood);
    if (matByName.mat_reel_cork) matByName.mat_reel_cork.color.set(p.cork);
    if (matByName.mat_reel_rubber) matByName.mat_reel_rubber.color.set(p.rubber);
    if (matByName.mat_reel_glow) {
      matByName.mat_reel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_reel_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_reel_glow, gHex, 1.35);
    }
  });

  // 1. Optional Cozy Walnut & Brass Tackle Display Cradle
  let plinthMesh = null;
  if (L.hasDisplayStand) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, {
      segments: 2, smoothness: 2.35, taper: 0.94
    });
    plinthMesh = markNamedPart(makeMesh('reel_display_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0.02 * S);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW - 0.036 * S, 0.012 * S, L.plinthD - 0.036 * S, 0.004 * S, { segments: 1, smoothness: 2.5 }
    ));
    const plinthTrim = makeMesh('reel_plinth_trim', plinthTrimGeo, matBrass);
    plinthTrim.position.set(0, L.plinthH + 0.004 * S, 0.02 * S);
    animGroup.add(plinthTrim);
    plinthTrimGeo.dispose();

    // Front and rear cradle posts supporting the reel belly & tail
    const cradlePts = [
      [0, L.plinthH - 0.008 * S, 0.02 * S],
      [0, L.bodyCenterY - 0.088 * S, 0.005 * S]
    ];
    makeStrutBetween('reel_stand_post_front', cradlePts[0], cradlePts[1], [0.024 * S, 0.018 * S], matBrass, {
      embed: 0.014 * S, radialSeg: 10, parent: animGroup
    });
    makeStrutBetween('reel_stand_post_rear', [0, L.plinthH - 0.008 * S, -0.155 * S], [0, L.bodyCenterY - 0.068 * S, -0.165 * S], [0.022 * S, 0.016 * S], matBrass, {
      embed: 0.014 * S, radialSeg: 10, parent: animGroup
    });

    const cradleSaddleGeo = makeRoundedBox(0.115 * S, 0.026 * S, 0.22 * S, 0.008 * S, { segments: 2, smoothness: 2.3 });
    const cradleSaddle = makeMesh('reel_stand_saddle', cradleSaddleGeo, matRubber);
    cradleSaddle.position.set(0, L.bodyCenterY - 0.095 * S, -0.075 * S);
    animGroup.add(cradleSaddle);
    cradleSaddleGeo.dispose();

    const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.044 * S, 0.018 * S, 0.005 * S, { segments: 1, smoothness: 2.5 }));
    const plaqueHousing = markNamedPart(makeMesh('reel_spec_plaque_housing', plaqueHousingGeo, matBrass));
    mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.008 * S, [0, 0, 0], animGroup);
    plaqueHousingGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_reel_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2218';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D9A74A';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F5DFAA';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('COZY CASTER 3000', w * 0.5, h * 0.44, w - 34);
      ctx2d.fillStyle = '#C8A86B';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('GEAR 5.2:1  •  8 BB', w * 0.5, h * 0.76, w - 34);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });
    mountSurfaceDecal('reel_spec_plaque_decal', plaqueHousing, matPlaqueDecal, [0.185 * S, 0.034 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    const skidPadGeo = makeRoundedBox(0.115 * S, 0.028 * S, 0.19 * S, 0.010 * S, { segments: 2, smoothness: 2.4 });
    const skidPad = makeMesh('reel_bottom_skid_pad', skidPadGeo, matRubber);
    skidPad.position.set(0, L.bodyCenterY - 0.105 * S, -0.065 * S);
    animGroup.add(skidPad);
    skidPadGeo.dispose();
  }

  // 2. Primary Sculpted Teardrop Gear Housing
  const bodyLoftPts = [
    [0, L.bodyCenterY - 0.032 * S, L.bodyRearZ],
    [0, L.bodyCenterY - 0.020 * S, -0.155 * S],
    [0, L.bodyCenterY + 0.002 * S, -0.045 * S],
    [0, L.shaftY, 0.035 * S],
    [0, L.shaftY, L.bodyFrontZ]
  ];
  const bodyStations = [
    { t: 0.00, profile: 'circle', scaleX: 0.048 * S, scaleY: 0.056 * S },
    { t: 0.26, profile: 'circle', scaleX: 0.078 * S, scaleY: 0.092 * S },
    { t: 0.60, profile: 'circle', scaleX: L.bodyHalfW, scaleY: 0.108 * S },
    { t: 0.84, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.076 * S },
    { t: 1.00, profile: 'circle', scaleX: 0.048 * S, scaleY: 0.048 * S }
  ];
  const bodyGeo = makeLoftSurface(bodyLoftPts, bodyStations, {
    tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('reel_gear_housing', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Contoured side gear cover plates + chunky 1.5x hex screws
  const sidePlatePts = [
    [-0.145 * S, -0.045 * S], [-0.04 * S, -0.082 * S], [0.075 * S, -0.062 * S],
    [0.095 * S, 0.015 * S], [0.025 * S, 0.078 * S], [-0.115 * S, 0.048 * S]
  ];
  const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePlatePts, 0.018 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const screwGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.010 * S, 6);
  screwGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const sidePlate = markNamedPart(makeMesh(`reel_side_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matSteel));
    sidePlate.position.set(sx * (L.bodyHalfW - 0.006 * S), L.bodyCenterY - 0.006 * S, -0.045 * S);
    animGroup.add(sidePlate);
    for (const [si, sy, sz] of [[1, 0.045, -0.095], [2, -0.048, -0.095], [3, -0.038, 0.012]]) {
      const screw = makeMesh(`reel_side_screw_${sx > 0 ? 'l' : 'r'}_${si}`, screwGeo, matBrass);
      screw.position.set(sx * (L.bodyHalfW + 0.005 * S), L.bodyCenterY + sy * S, sz * S);
      animGroup.add(screw);
    }
  }
  sidePlateGeo.dispose();
  screwGeo.dispose();

  // Left (-X) machined balance cap (asymmetric counterpart to +X crank handle)
  const capLathe = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.014 * S], [0.026 * S, 0.026 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  capLathe.rotateZ(Math.PI * 0.5);
  const sideCap = markNamedPart(makeMesh('reel_balance_cap_r', capLathe, matBrass));
  sideCap.position.set(-L.bodyHalfW - 0.004 * S, L.crankY, L.crankZ);
  animGroup.add(sideCap);
  capLathe.dispose();

  // Rear tail butt cap, anti-reverse switch & night bite-alarm LED bezel (Back 3/4 focal detail)
  const tailCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.052 * S, 0.024 * S], [0.038 * S, 0.052 * S], [0.020 * S, 0.062 * S], [0, 0.064 * S]
  ], 14));
  tailCapGeo.rotateX(-Math.PI * 0.5);
  const tailCap = markNamedPart(makeMesh('reel_rear_tail_cap', tailCapGeo, matBrass));
  tailCap.position.set(0, L.bodyCenterY - 0.032 * S, L.bodyRearZ + 0.014 * S);
  animGroup.add(tailCap);
  tailCapGeo.dispose();

  const alarmRingGeo = new THREE.TorusGeometry(0.028 * S, 0.0065 * S, 8, 16);
  const alarmRing = markNamedPart(makeMesh('reel_bite_alarm_ring', alarmRingGeo, matGlow, false));
  alarmRing.position.set(0, L.bodyCenterY - 0.032 * S, L.bodyRearZ - 0.038 * S);
  animGroup.add(alarmRing);
  alarmRingGeo.dispose();

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.044 * S, 0.005 * S, { segments: 1, smoothness: 2.4 }));
  const antiRevSwitch = markNamedPart(makeMesh('reel_antireverse_switch', switchGeo, matRubber));
  antiRevSwitch.position.set(0, L.bodyCenterY - 0.092 * S, -0.155 * S);
  antiRevSwitch.rotation.x = 0.28;
  animGroup.add(antiRevSwitch);
  switchGeo.dispose();

  // 3. Swept Top Stem & Tapered Rod-Seat Foot (Top-Down focal detail)
  const stemPts = [
    [0, L.bodyCenterY + 0.065 * S, -0.055 * S],
    [0, L.bodyCenterY + 0.145 * S, -0.042 * S],
    [0, L.bodyCenterY + 0.235 * S, -0.022 * S],
    [0, L.stemTopY - 0.010 * S, -0.008 * S]
  ];
  const stemGeo = makeTaperedTube(stemPts, [0.036 * S, 0.028 * S, 0.022 * S, 0.026 * S], 14, 10, {
    profile: 'strap', aspect: 0.65, widthHint: [0, 0, 1]
  });
  const stemMesh = markNamedPart(makeMesh('reel_mounting_stem', stemGeo, matBody));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.footLen * 0.5, -0.006 * S], [-L.footLen * 0.36, -0.016 * S], [L.footLen * 0.36, -0.016 * S],
    [L.footLen * 0.5, -0.006 * S], [L.footLen * 0.42, 0.014 * S], [-L.footLen * 0.42, 0.014 * S]
  ], 0.048 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const footMesh = markNamedPart(makeMesh('reel_rod_foot', footGeo, matSteel));
  footMesh.position.set(0, L.stemTopY, -0.008 * S);
  animGroup.add(footMesh);
  footGeo.dispose();

  const footClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.032 * S, 0.005 * S, { segments: 1, smoothness: 2.5 }));
  for (const [ci, cz] of [[1, -0.072 * S], [2, 0.056 * S]]) {
    const clampRing = makeMesh(`reel_foot_collar_${ci}`, footClampGeo, matBrass);
    clampRing.position.set(0, L.stemTopY + 0.003 * S, cz);
    animGroup.add(clampRing);
  }
  footClampGeo.dispose();

  // Central stainless main shaft bridging body -> rotor -> spool
  makeStrutBetween('reel_main_shaft', [0, L.shaftY, 0.02 * S], [0, L.shaftY, L.spoolCenterZ + L.spoolLen * 0.45], 0.014 * S, matSteel, {
    embed: 0.018 * S, radialSeg: 10, parent: animGroup
  });

  // 4. Rotary Rotor Assembly + Hinged Bail Arm (lever_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.shaftY, L.rotorZ], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'z' }
  }));

  const rotorCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S], [0.046 * S, -0.012 * S], [0.056 * S, 0.006 * S],
    [L.rRotor * 0.86, 0.028 * S], [L.rRotor * 0.94, 0.058 * S],
    [L.rRotor * 0.82, 0.062 * S], [L.rRotor * 0.72, 0.032 * S], [0, 0.022 * S]
  ], 20));
  rotorCupGeo.rotateX(Math.PI * 0.5);
  const rotorCup = markNamedPart(makeMesh('reel_rotor_cup', rotorCupGeo, matBody));
  rotorPivot.add(rotorCup);
  rotorCupGeo.dispose();

  const rotorTrimGeo = new THREE.TorusGeometry(L.rRotor * 0.91, 0.007 * S, 8, 22);
  const rotorTrim = makeMesh('reel_rotor_trim_ring', rotorTrimGeo, matBrass);
  rotorTrim.position.set(0, 0, 0.046 * S);
  rotorPivot.add(rotorTrim);
  rotorTrimGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.042 * S, 0.048 * S, 0.007 * S, { segments: 1, smoothness: 2.4 }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * (L.rRotor * 0.84), 0, 0.040 * S],
      [sx * (L.rRotor * 1.02), 0, 0.048 * S + L.spoolLen * 0.36],
      [sx * (L.rRotor * 0.99), 0, L.bailHingeZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.020 * S, 0.017 * S, 0.016 * S], 12, 8, {
      profile: 'strap', aspect: 0.65, widthHint: [0, 1, 0]
    });
    const armMesh = markNamedPart(makeMesh(`reel_rotor_arm_${tag}`, armGeo, matBody));
    rotorPivot.add(armMesh);
    armGeo.dispose();

    const boss = makeMesh(`reel_bail_boss_${tag}`, bossGeo, matSteel);
    boss.position.set(sx * L.rRotor, 0, L.bailHingeZ);
    rotorPivot.add(boss);
  }
  bossGeo.dispose();

  // Golden brass grooved line roller on +X bail arm
  const rollerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S], [0.017 * S, -0.014 * S], [0.012 * S, 0], [0.017 * S, 0.014 * S], [0, 0.014 * S]
  ], 14));
  rollerGeo.rotateZ(-Math.PI * 0.5);
  const lineRoller = markNamedPart(makeMesh('reel_line_roller', rollerGeo, matBrass));
  lineRoller.position.set(L.rRotor - 0.018 * S, 0.012 * S, L.bailHingeZ + 0.010 * S);
  rotorPivot.add(lineRoller);
  rollerGeo.dispose();

  // Mandatory hinge_mechanism joint: hinged bail arm (lever_pivot)
  const bailPivot = markNamedPart(mountPivotAtLocal('lever_pivot', rotorPivot, [0, 0, L.bailHingeZ], {
    role: 'bail_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'bail_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const bailPts = [];
  const bailSteps = 12;
  for (let i = 0; i <= bailSteps; i++) {
    const u = i / bailSteps;
    const ang = Math.PI * (1 - u);
    const bx = Math.cos(ang) * L.rRotor;
    const by = Math.sin(ang) * L.rBail;
    const bz = Math.sin(ang) * (0.026 * S);
    bailPts.push([bx, by, bz]);
  }
  const bailWireGeo = makeTaperedTube(bailPts, 0.0075 * S, 18, 8, { profile: 'round' });
  const bailWire = markNamedPart(makeMesh('reel_bail_wire', bailWireGeo, matSteel));
  bailOffset.add(bailWire);
  bailWireGeo.dispose();

  // 5. Oscillating CNC Machined Spool & Wound Braided Line (prismatic_slide)
  const spoolPivot = markNamedPart(mountPivotAtLocal('spool_pivot', animGroup, [0, L.shaftY, L.spoolCenterZ], {
    role: 'spool_oscillate',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.022 * S, 0.022 * S] },
    defaultOpenRatio: openAmount
  }));
  const spoolOffset = makeOffsetGroup(spoolPivot, 'spool_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * 0.018 * S]
  });

  const halfSL = L.spoolLen * 0.5;
  const spoolGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -halfSL],
    [L.rSpool * 0.98, -halfSL],
    [L.rSpool * 1.02, -halfSL + 0.012 * S],
    [L.rSpool * 0.96, -halfSL + 0.022 * S],
    [L.rSpool * 0.72, -halfSL + 0.026 * S],
    [L.rSpool * 0.72, halfSL - 0.024 * S],
    [L.rSpool * 1.04, halfSL - 0.016 * S],
    [L.rSpool * 0.96, halfSL],
    [L.rSpool * 0.54, halfSL],
    [L.rSpool * 0.48, halfSL - 0.018 * S],
    [0, halfSL - 0.018 * S]
  ], 24));
  spoolGeo.rotateX(Math.PI * 0.5);
  const spoolMesh = markNamedPart(makeMesh('reel_cnc_spool', spoolGeo, matSpool));
  spoolOffset.add(spoolMesh);
  spoolGeo.dispose();

  // Wound braided fishing line pack nestled cleanly inside spool flanges
  const lineGeo = makeLatheProfile([
    [0, -halfSL + 0.026 * S],
    [L.rSpool * 0.89, -halfSL + 0.026 * S],
    [L.rSpool * 0.92, 0],
    [L.rSpool * 0.89, halfSL - 0.024 * S],
    [0, halfSL - 0.024 * S]
  ], 22);
  lineGeo.rotateX(Math.PI * 0.5);
  const linePack = markNamedPart(makeMesh('reel_braided_line', lineGeo, matLine));
  spoolOffset.add(linePack);
  lineGeo.dispose();

  // Spool accent rings & line keeper clip
  const spoolLipGeo = new THREE.TorusGeometry(L.rSpool * 1.00, 0.0055 * S, 8, 24);
  const spoolLipFront = makeMesh('reel_spool_lip_ring', spoolLipGeo, matSteel);
  spoolLipFront.position.set(0, 0, halfSL - 0.008 * S);
  spoolOffset.add(spoolLipFront);
  spoolLipGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.012 * S, 0.003 * S, { segments: 1, smoothness: 2.4 }));
  const lineClip = makeMesh('reel_line_keeper_clip', clipGeo, matBrass);
  lineClip.position.set(0, L.rSpool * 0.96, -halfSL + 0.010 * S);
  spoolOffset.add(lineClip);
  clipGeo.dispose();

  // Sculpted front drag adjustment knob + circular dial decal
  const rDrag = L.rSpool * 0.48;
  const dragKnobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(6, rDrag, rDrag * 0.78, 0.48),
    0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }
  ));
  const dragKnob = markNamedPart(makeMesh('reel_front_drag_knob', dragKnobGeo, matRubber));
  dragKnob.position.set(0, 0, halfSL + 0.004 * S);
  spoolOffset.add(dragKnob);
  dragKnobGeo.dispose();

  const dragCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rDrag * 0.68, 0], [rDrag * 0.64, 0.012 * S], [0, 0.012 * S]
  ], 18));
  dragCapGeo.rotateX(Math.PI * 0.5);
  const dragCap = markNamedPart(makeMesh('reel_drag_cap', dragCapGeo, matBrass));
  dragCap.position.set(0, 0, halfSL + 0.016 * S);
  spoolOffset.add(dragCap);
  dragCapGeo.dispose();

  const matDragDial = makeCanvasDecal('mat_reel_drag_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E6EEF8';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * h * 0.28);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.37, cy + Math.sin(a) * h * 0.37);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F5DFAA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DRAG', cx, cy + 12, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('reel_drag_dial_decal', dragCap, matDragDial, [rDrag * 1.15, rDrag * 1.15], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: spoolOffset
  });

  const dragPipGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const dragPip = makeMesh('reel_drag_glow_pip', dragPipGeo, matGlow, false);
  dragPip.position.set(0, rDrag * 0.80, halfSL + 0.018 * S);
  spoolOffset.add(dragPip);
  dragPipGeo.dispose();

  // 6. Side Crank Handle Assembly (crank_pivot — spins around X)
  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.crankX, L.crankY, L.crankZ], {
    role: 'crank_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'x' }
  }));

  const crankHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [0.028 * S, -0.022 * S], [0.028 * S, 0.016 * S], [0.020 * S, 0.032 * S], [0, 0.032 * S]
  ], 14));
  crankHubGeo.rotateZ(-Math.PI * 0.5);
  const crankHub = markNamedPart(makeMesh('reel_crank_hub', crankHubGeo, matSteel));
  crankPivot.add(crankHub);
  crankHubGeo.dispose();

  // Swept CNC crank arm angled up-rearward so it never clips ground or plinth
  const crankArmPts = [
    [0.018 * S, 0, 0],
    [0.052 * S, 0.058 * S, -0.048 * S],
    [0.064 * S, 0.128 * S, -0.102 * S]
  ];
  const crankArmGeo = makeTaperedTube(crankArmPts, [0.016 * S, 0.014 * S, 0.013 * S], 12, 8, {
    profile: 'strap', aspect: 0.55, widthHint: [0, 0, 1]
  });
  const crankArm = markNamedPart(makeMesh('reel_crank_arm', crankArmGeo, matSteel));
  crankPivot.add(crankArm);
  crankArmGeo.dispose();

  // Sculpted cork barrel knob with brass end cap
  const knobLathe = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.024 * S, 0.014 * S], [0.028 * S, 0.042 * S],
    [0.025 * S, 0.078 * S], [0.018 * S, 0.092 * S], [0, 0.094 * S]
  ], 16);
  knobLathe.rotateZ(-Math.PI * 0.5);
  const crankKnob = markNamedPart(makeMesh('reel_cork_handle_knob', knobLathe, matCork));
  crankKnob.position.set(0.056 * S, 0.128 * S, -0.102 * S);
  crankPivot.add(crankKnob);
  knobLathe.dispose();

  const knobCollarGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.014 * S, 12));
  knobCollarGeo.rotateZ(-Math.PI * 0.5);
  const knobCollar = makeMesh('reel_knob_brass_collar', knobCollarGeo, matBrass);
  knobCollar.position.set(0.062 * S, 0.128 * S, -0.102 * S);
  crankPivot.add(knobCollar);
  const knobCap = makeMesh('reel_knob_brass_cap', knobCollarGeo, matBrass);
  knobCap.position.set(0.148 * S, 0.128 * S, -0.102 * S);
  crankPivot.add(knobCap);
  knobCollarGeo.dispose();

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.stemTopY + 0.015 * S, -0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', rotorPivot, [L.rRotor - 0.018 * S, 0.012 * S, L.bailHingeZ + 0.024 * S], [0, 0, 0], {
    accepts: ['vfx_trail', 'pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [
    L.hasDisplayStand ? -0.145 * S : 0,
    L.hasDisplayStand ? L.plinthH + 0.012 * S : L.bodyCenterY - 0.09 * S,
    L.hasDisplayStand ? 0.16 * S : -0.05 * S
  ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_spinning_reel_body',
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