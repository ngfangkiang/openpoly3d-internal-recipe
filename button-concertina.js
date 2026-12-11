// Asset: button_concertina | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted hexagonal English/Anglo button concertina with pleated bellows, pierced brass fretwork, pearl keys & optional cradle stand.

export const meta = {
  id: 'button_concertina',
  name: 'Button Concertina',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'expandable_bellows', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['music', 'instrument', 'concertina', 'accordion', 'folk', 'stage', 'wood', 'brass', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top flat facet of concertina bellows for musical note VFX or small stage props',
    slot_1: 'Left-hand leather strap grip anchor on the +X endplate',
    slot_2: 'Right-hand leather strap grip anchor moving with the -X endplate'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rosewood_brass',
      options: ['rosewood_brass', 'ebony_silver', 'emerald_folk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellowsFolds: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasCradleStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.80,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rosewood Heritage Concertina',
      values: { colorway: 'rosewood_brass', accentColor: '', bellowsFolds: 6, hasCradleStand: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Ebony',
      values: { colorway: 'ebony_silver', accentColor: '', bellowsFolds: 4, hasCradleStand: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Folk Expanded',
      values: { colorway: 'emerald_folk', accentColor: '', bellowsFolds: 8, hasCradleStand: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Stage Glow Concertina',
      values: { colorway: 'rosewood_brass', accentColor: '#FF9E2C', bellowsFolds: 6, hasCradleStand: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Silver Reed',
      values: { colorway: 'ebony_silver', accentColor: '#00E5FF', bellowsFolds: 7, hasCradleStand: false, openAmount: 0.65, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'acoustic_folk_guitar',
    'vintage_brass_trumpet',
    'wooden_music_stand',
    'stage_condenser_mic'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rosewood_brass', 'ebony_silver', 'emerald_folk'], 'rosewood_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellowsFolds = clampInt(options.bellowsFolds, 4, 8, 6);
  const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellowsFolds, hasCradleStand, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    rosewood_brass: {
      wood: '#7A3E26', trimWood: '#4E2616', brass: '#D4A24C', bellows: '#8B2635',
      leather: '#52301C', pearl: '#FFF6E5', velvet: '#6B1F2B', glow: '#FF9E2C'
    },
    ebony_silver: {
      wood: '#2B303A', trimWood: '#1B1E24', brass: '#C0CCD8', bellows: '#364152',
      leather: '#242228', pearl: '#F2F6FA', velvet: '#2E3B59', glow: '#00E5FF'
    },
    emerald_folk: {
      wood: '#2D6145', trimWood: '#1D402D', brass: '#E2B354', bellows: '#B58B4C',
      leather: '#5A3A22', pearl: '#FFF8EB', velvet: '#1F4B36', glow: '#FFE066'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rosewood_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rEnd = 0.175 * S;
  const hexHalfH = rEnd * 0.8660254;
  const endplateT = 0.044 * S;
  const frameRimT = 0.018 * S;
  const baseBellowsLen = (0.115 + bellowsFolds * 0.016) * S;
  const maxExpand = 0.165 * S;
  const expandDist = openAmount * maxExpand;
  const halfSpan = baseBellowsLen * 0.5 + endplateT * 0.5;
  const standBaseH = hasCradleStand ? 0.072 * S : 0.016 * S;
  const centerY = standBaseH + hexHalfH;
  const rBellowsPeak = rEnd * 0.91;
  const rBellowsValley = rEnd * 0.77;
  const rButton = 0.0135 * S;
  const rThumb = 0.015 * S;

  const L = strictLayout({
    S, rEnd, hexHalfH, endplateT, frameRimT, baseBellowsLen, maxExpand, expandDist,
    halfSpan, standBaseH, centerY, rBellowsPeak, rBellowsValley, rButton, rThumb,
    bellowsFolds, hasCradleStand
  });

  const matWood = makeMat('mat_concertina_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matTrimWood = makeMat('mat_concertina_trim_wood', 'wood_natural', {
    color: pal.trimWood, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_concertina_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBellows = makeMat('mat_concertina_bellows', 'cloth_accent', {
    color: pal.bellows, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_concertina_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matPearl = makeMat('mat_concertina_pearl', 'primary_surface', {
    color: pal.pearl, roughness: 0.16, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.14
  });
  const matVelvet = makeMat('mat_concertina_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_concertina_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rosewood_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_concertina_wood) matByName.mat_concertina_wood.color.set(p.wood);
    if (matByName.mat_concertina_trim_wood) matByName.mat_concertina_trim_wood.color.set(p.trimWood);
    if (matByName.mat_concertina_brass) matByName.mat_concertina_brass.color.set(p.brass);
    if (matByName.mat_concertina_bellows) matByName.mat_concertina_bellows.color.set(p.bellows);
    if (matByName.mat_concertina_leather) matByName.mat_concertina_leather.color.set(p.leather);
    if (matByName.mat_concertina_pearl) matByName.mat_concertina_pearl.color.set(p.pearl);
    if (matByName.mat_concertina_velvet) matByName.mat_concertina_velvet.color.set(p.velvet);
    if (matByName.mat_concertina_glow) {
      matByName.mat_concertina_glow.color.set(gHex);
      setDayEmissive(matByName.mat_concertina_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_concertina_glow, gHex, 1.45);
    }
  });

  const makeHexPts = (rad) => {
    const pts = [];
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const makeGrilleHoles = (rad) => {
    const holes = [];
    const rIn = rad * 0.30;
    const rOut = rad * 0.74;
    for (let k = 0; k < 6; k++) {
      const a0 = (k * Math.PI) / 3 + 0.14;
      const a1 = ((k + 1) * Math.PI) / 3 - 0.14;
      holes.push([
        [Math.cos(a0) * rIn, Math.sin(a0) * rIn],
        [Math.cos(a0) * rOut, Math.sin(a0) * rOut],
        [Math.cos(a1) * rOut, Math.sin(a1) * rOut],
        [Math.cos(a1) * rIn, Math.sin(a1) * rIn]
      ]);
    }
    return holes;
  };

  const endBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rEnd), L.endplateT, 0.008 * S, {
    axis: 'x', cornerRadius: 0.015 * S, cornerSegments: 2, bevelSegments: 2
  }));
  const rimCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rEnd * 0.96), L.frameRimT, 0.004 * S, {
    axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 1
  }));
  const backDiscGeo = makeBeveledExtrude(makeHexPts(L.rEnd * 0.83), 0.008 * S, 0.002 * S, {
    axis: 'x', cornerRadius: 0.010 * S, cornerSegments: 1, bevelSegments: 1
  });
  const glowRingGeo = makeBeveledExtrude(makeHexPts(L.rEnd * 0.64), 0.005 * S, 0.001 * S, {
    axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 1, bevelSegments: 1
  });
  const grilleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rEnd * 0.81), 0.010 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 1,
    holes: makeGrilleHoles(L.rEnd * 0.81)
  }));
  const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.008 * S], [0.014 * S, 0.015 * S], [0, 0.017 * S]
  ], 12));
  const buttonGeo = makeLatheProfile([
    [0, 0], [L.rButton * 0.82, 0], [L.rButton * 0.82, 0.014 * S],
    [L.rButton * 1.06, 0.016 * S], [L.rButton * 0.92, 0.024 * S], [0, 0.027 * S]
  ], 10);
  const bushingGeo = makeLatheProfile([
    [0, 0], [L.rButton * 1.18, 0], [L.rButton * 1.18, 0.007 * S], [0, 0.007 * S]
  ], 10);
  const thumbPostGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rThumb * 0.72, 0], [L.rThumb * 0.72, 0.022 * S],
    [L.rThumb * 1.18, 0.024 * S], [L.rThumb * 1.18, 0.036 * S], [L.rThumb * 0.55, 0.042 * S], [0, 0.043 * S]
  ], 12));

  const buttonCoords = [
    [-0.088, 0.068], [-0.030, 0.082], [0.030, 0.082], [0.088, 0.068],
    [-0.095, 0.018], [-0.035, 0.032], [0.035, 0.032], [0.095, 0.018],
    [-0.062, -0.026], [0.062, -0.026]
  ];

  const populateEndplate = (sideTag, sgn, hostGroup) => {
    const body = markNamedPart(makeMesh(`endplate_${sideTag}_body`, endBodyGeo, matWood));
    hostGroup.add(body);

    const rim = makeMesh(`endplate_${sideTag}_rim`, rimCollarGeo, matTrimWood);
    rim.position.set(-sgn * (L.endplateT * 0.5 + L.frameRimT * 0.35), 0, 0);
    hostGroup.add(rim);

    const outerFaceX = sgn * (L.endplateT * 0.5);

    const backing = makeMesh(`endplate_${sideTag}_backing`, backDiscGeo, matVelvet);
    backing.position.set(outerFaceX + sgn * 0.002 * S, 0, 0);
    hostGroup.add(backing);

    const glowRing = makeMesh(`endplate_${sideTag}_glow`, glowRingGeo, matGlow, false);
    glowRing.position.set(outerFaceX + sgn * 0.006 * S, 0, 0);
    hostGroup.add(glowRing);

    const grille = markNamedPart(makeMesh(`endplate_${sideTag}_grille`, grilleGeo, matBrass));
    grille.position.set(outerFaceX + sgn * 0.012 * S, 0, 0);
    hostGroup.add(grille);

    const rosette = makeMesh(`endplate_${sideTag}_rosette`, rosetteGeo, matBrass);
    rosette.position.set(outerFaceX + sgn * 0.016 * S, 0, 0);
    rosette.rotation.z = -sgn * Math.PI * 0.5;
    hostGroup.add(rosette);

    const btnBaseX = outerFaceX + sgn * 0.016 * S;
    for (let bi = 0; bi < buttonCoords.length; bi++) {
      const [bz, by] = buttonCoords[bi];
      const bush = makeMesh(`bushing_${sideTag}_${bi + 1}`, bushingGeo, matBrass);
      bush.position.set(btnBaseX, by * S, bz * S);
      bush.rotation.z = -sgn * Math.PI * 0.5;
      const btn = makeMesh(`button_${sideTag}_${bi + 1}`, buttonGeo, matPearl);
      btn.position.set(btnBaseX + sgn * 0.002 * S, by * S, bz * S);
      btn.rotation.z = -sgn * Math.PI * 0.5;
      hostGroup.add(bush, btn);
    }

    const strapZ = 0.098 * S;
    const strapY = -0.072 * S;
    const strapGeo = makeTaperedTube([
      [outerFaceX - sgn * 0.006 * S, strapY, -strapZ],
      [outerFaceX + sgn * 0.056 * S, strapY - 0.004 * S, -strapZ * 0.55],
      [outerFaceX + sgn * 0.072 * S, strapY - 0.008 * S, 0],
      [outerFaceX + sgn * 0.056 * S, strapY - 0.004 * S, strapZ * 0.55],
      [outerFaceX - sgn * 0.006 * S, strapY, strapZ]
    ], 0.018 * S, { profile: 'strap', aspect: 0.28, tubularSeg: 14, radialSeg: 8, normalHint: [sgn, 0, 0] });
    const strapMesh = markNamedPart(makeMesh(`hand_strap_${sideTag}`, strapGeo, matLeather));
    hostGroup.add(strapMesh);
    strapGeo.dispose();

    for (const [ti, sz] of [[1, -strapZ], [2, strapZ]]) {
      const post = makeMesh(`strap_post_${sideTag}_${ti}`, thumbPostGeo, matBrass);
      post.position.set(outerFaceX + sgn * 0.004 * S, strapY, sz);
      post.rotation.z = -sgn * Math.PI * 0.5;
      hostGroup.add(post);
    }

    const hookGeo = makeTaperedTube([
      [outerFaceX - sgn * 0.004 * S, 0.095 * S, 0.098 * S],
      [outerFaceX + sgn * 0.036 * S, 0.112 * S, 0.106 * S],
      [outerFaceX + sgn * 0.044 * S, 0.088 * S, 0.118 * S]
    ], [0.0065 * S, 0.0055 * S, 0.0045 * S], { tubularSeg: 10, radialSeg: 8 });
    const hook = makeMesh(`finger_rest_${sideTag}`, hookGeo, matBrass);
    hostGroup.add(hook);
    hookGeo.dispose();

    if (!L.hasCradleStand) {
      const footGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.015 * S, 0.012 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
      ], 10);
      for (const [fi, fz] of [[1, -0.058 * S], [2, 0.058 * S]]) {
        const foot = makeMesh(`bumper_foot_${sideTag}_${fi}`, footGeo, matBrass);
        foot.position.set(0, -L.hexHalfH - 0.016 * S, fz);
        hostGroup.add(foot);
      }
      footGeo.dispose();
    }
  };

  // Left (+X) anchored endplate assembly
  const leftEndGroup = makeGroup('endplate_l_group');
  leftEndGroup.position.set(L.halfSpan, L.centerY, 0);
  animGroup.add(leftEndGroup);
  populateEndplate('l', 1, leftEndGroup);

  // Right (-X) articulated prismatic-slide endplate assembly
  const bellowsRPivot = markNamedPart(mountPivotAtLocal('bellows_r_pivot', animGroup, [-L.halfSpan, L.centerY, 0], {
    role: 'bellows_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.maxExpand, 0] },
    defaultOpenRatio: openAmount
  }));
  const bellowsROffset = makeOffsetGroup(bellowsRPivot, 'bellows_r_offset', { pos: [-L.expandDist, 0, 0] });
  populateEndplate('r', -1, bellowsROffset);

  // Articulated brass air-valve lever on the right (-X) endplate
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', bellowsROffset, [
    -(L.endplateT * 0.5 + 0.010 * S), L.rEnd * 0.44, L.rEnd * 0.56
  ], {
    role: 'air_valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [0, 0, -openAmount * 0.36] });
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.072 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  const leverArm = markNamedPart(makeMesh('air_valve_arm', leverArmGeo, matBrass));
  leverArm.position.set(-0.008 * S, 0.028 * S, 0);
  const leverPadGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.016 * S, 0.008 * S], [0.010 * S, 0.013 * S], [0, 0.014 * S]
  ], 10);
  const leverPad = makeMesh('air_valve_pad', leverPadGeo, matPearl);
  leverPad.position.set(-0.014 * S, 0.062 * S, 0);
  leverPad.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverArm, leverPad);
  leverArmGeo.dispose(); leverPadGeo.dispose();

  // Pleated hexagonal bellows spanning dynamically from right endplate to left endplate
  const xRightInner = -L.halfSpan - L.expandDist + L.endplateT * 0.5 - 0.008 * S;
  const xLeftInner = L.halfSpan - L.endplateT * 0.5 + 0.008 * S;
  const bellowsSpan = xLeftInner - xRightInner;
  const steps = L.bellowsFolds * 2;
  const hexUnit = makeHexPts(1.0);
  const bellowsPath = [];
  const bellowsStations = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const isPeak = i % 2 === 1;
    const rad = isPeak ? L.rBellowsPeak : L.rBellowsValley;
    bellowsPath.push([xRightInner + t * bellowsSpan, L.centerY, 0]);
    bellowsStations.push({ t, profile: hexUnit, scaleX: rad, scaleY: rad });
  }
  const bellowsGeo = makeLoftSurface(bellowsPath, bellowsStations, {
    tubularSeg: steps, radialSeg: 6,
    normalHint: [0, 0, 1], binormalHint: [0, 1, 0],
    smoothStep: false, smoothCapNormals: false
  });
  const bellowsMesh = markNamedPart(makeMesh('bellows_pleats', bellowsGeo, matBellows));
  animGroup.add(bellowsMesh);
  bellowsGeo.dispose();

  // 6 zig-zag leather bellows corner-gusset binding strips following every fold peak & valley
  for (let k = 0; k < 6; k++) {
    const ang = (k * Math.PI) / 3;
    const cz = Math.cos(ang);
    const cy = Math.sin(ang);
    const gussetPts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const rad = (i % 2 === 1 ? L.rBellowsPeak : L.rBellowsValley) + 0.003 * S;
      gussetPts.push([xRightInner + t * bellowsSpan, L.centerY + cy * rad, cz * rad]);
    }
    const gussetGeo = makeTaperedTube(gussetPts, 0.0068 * S, {
      tubularSeg: steps * 2, radialSeg: 6, profile: 'round'
    });
    const gusset = makeMesh(`bellows_gusset_edge_${k + 1}`, gussetGeo, matLeather);
    animGroup.add(gusset);
    gussetGeo.dispose();
  }

  // Front (+Z) & rear (-Z) brass bellows clasps + top glowing tuning indicator jewel
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  for (const [cTag, sz] of [['front', 1], ['rear', -1]]) {
    const clasp = makeMesh(`bellows_clasp_${cTag}`, claspGeo, matBrass);
    clasp.position.set(L.halfSpan - L.endplateT * 0.15, L.centerY, sz * (L.rEnd + 0.004 * S));
    animGroup.add(clasp);
  }
  claspGeo.dispose();

  const claspGem = makeMesh('concertina_tuning_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0))), matGlow, false);
  claspGem.position.set(L.halfSpan - L.endplateT * 0.15, L.centerY, L.rEnd + 0.015 * S);
  animGroup.add(claspGem);

  // Optional sculpted hardwood & velvet display cradle stand with engraved brass maker plaque
  if (L.hasCradleStand) {
    const standW = (L.baseBellowsLen + L.expandDist + L.endplateT * 2.2) + 0.06 * S;
    const standCenterX = -L.expandDist * 0.5;
    const plinthH = 0.038 * S;
    const standD = L.rEnd * 1.42;

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(standW, plinthH, standD, 0.010 * S, 2, 2.5));
    const plinthMesh = markNamedPart(makeMesh('cradle_stand_plinth', plinthGeo, matTrimWood));
    plinthMesh.position.set(standCenterX, 0.016 * S + plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const cradleFootGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.020 * S, 0.010 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cf = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cradleFootGeo, matBrass);
        cf.position.set(standCenterX + sx * (standW * 0.5 - 0.036 * S), 0, sz * (standD * 0.5 - 0.036 * S));
        animGroup.add(cf);
      }
    }
    cradleFootGeo.dispose();

    const saddleY = 0.016 * S + plinthH;
    const saddleH = L.standBaseH - saddleY + 0.014 * S;
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, saddleH, L.rEnd * 1.06, 0.008 * S, 1, 2.6));
    const padGeo = makeRoundedBox(0.042 * S, 0.010 * S, L.rEnd * 0.96, 0.004 * S, 1, 2.6);
    for (const [sTag, sx] of [['l', L.halfSpan], ['r', -L.halfSpan - L.expandDist]]) {
      const saddle = makeMesh(`cradle_saddle_${sTag}`, saddleGeo, matWood);
      saddle.position.set(sx, saddleY + saddleH * 0.5 - 0.004 * S, 0);
      const pad = makeMesh(`cradle_velvet_pad_${sTag}`, padGeo, matVelvet);
      pad.position.set(sx, L.standBaseH - 0.001 * S, 0);
      animGroup.add(saddle, pad);
    }
    saddleGeo.dispose(); padGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.8));
    const plaqueMesh = markNamedPart(makeMesh('stand_maker_plaque', plaqueGeo, matBrass));
    mountOnBounds(plaqueMesh, plinthMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_concertina_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2614';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 20px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CONCERTINA NO. 30', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35 });
    mountSurfaceDecal('stand_maker_label', plaqueMesh, matPlaqueDecal, [0.128 * S, 0.018 * S], {
      face: '+z', surfaceOffset: 0.002 * S, parent: animGroup
    });
  }

  endBodyGeo.dispose(); rimCollarGeo.dispose(); backDiscGeo.dispose();
  glowRingGeo.dispose(); grilleGeo.dispose(); rosetteGeo.dispose();
  buttonGeo.dispose(); bushingGeo.dispose(); thumbPostGeo.dispose();

  addSocket('top_stack', animGroup, [-L.expandDist * 0.5, L.centerY + L.hexHalfH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', leftEndGroup, [L.endplateT * 0.5 + 0.045 * S, -0.072 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', bellowsROffset, [-(L.endplateT * 0.5 + 0.045 * S), -0.072 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_concertina_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bellowsROffset, {
    name: 'col_concertina_right_end',
    type: 'box',
    parentNode: bellowsROffset,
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