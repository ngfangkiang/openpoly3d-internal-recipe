// Asset: precision_bow_compass | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center
// Articulated precision bow compass with geared head, center wheel, extension beam & drafting plinth.

export const meta = {
  id: 'precision_bow_compass',
  name: 'Precision Bow Compass',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'precision_instrument', 'customizable_colorway'],
  sceneTags: ['science', 'education', 'drafting', 'geometry', 'compass', 'architecture', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top knurled handle for floating callout tags or telemetry labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'swiss_steel',
      options: ['swiss_steel', 'vintage_brass', 'architect_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spreadAngleDeg: {
      type: 'number',
      group: 'proportion',
      default: 34,
      min: 18,
      max: 52,
      step: 2
    },
    hasExtensionBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Swiss Steel Drafting Compass',
      values: { colorway: 'swiss_steel', accentColor: '', spreadAngleDeg: 34, hasExtensionBar: true, hasPedestal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Divider',
      values: { colorway: 'architect_obsidian', accentColor: '', spreadAngleDeg: 20, hasExtensionBar: false, hasPedestal: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Vintage Brass Master',
      values: { colorway: 'vintage_brass', accentColor: '', spreadAngleDeg: 48, hasExtensionBar: true, hasPedestal: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Calibration Mode',
      values: { colorway: 'swiss_steel', accentColor: '#00E5FF', spreadAngleDeg: 36, hasExtensionBar: true, hasPedestal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide-Span Brass Plinth',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', spreadAngleDeg: 42, hasExtensionBar: false, hasPedestal: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_drafting_protractor',
    'vernier_depth_caliper',
    'architect_triangular_scale',
    'precision_ruling_pen_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['swiss_steel', 'vintage_brass', 'architect_obsidian'], 'swiss_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spreadAngleDeg = clamp(options.spreadAngleDeg, 18, 52, 34);
  const hasExtensionBar = options.hasExtensionBar !== undefined ? Boolean(options.hasExtensionBar) : true;
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spreadAngleDeg, hasExtensionBar, hasPedestal, nightMode, scale: S
  });

  const PALETTES = {
    swiss_steel:        { steel: '#C2CDD8', brass: '#D4A24C', enamel: '#2F6FD6', plinth: '#262C36', glow: '#00E5FF' },
    vintage_brass:      { steel: '#5B6470', brass: '#D9A74A', enamel: '#2E6F40', plinth: '#3A281E', glow: '#FF9E2C' },
    architect_obsidian: { steel: '#3B424D', brass: '#DFB45A', enamel: '#C93B4B', plinth: '#22262E', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.swiss_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const halfSpreadRad = (spreadAngleDeg * 0.5) * Math.PI / 180;
  const footH = 0.024 * S;
  const plinthH = 0.125 * S;
  const deckH = 0.024 * S;
  const tipBaseY = hasPedestal ? (footH + plinthH + deckH - 0.004 * S) : 0.0;

  const knuckleX = 0.044 * S;
  const upperLegLen = 0.50 * S;
  const lowerLegLen = 0.24 * S;
  const tipLen = 0.14 * S;
  const legTotalLen = upperLegLen + lowerLegLen + tipLen;

  const headY = tipBaseY + legTotalLen * Math.cos(halfSpreadRad);
  const tipSpanX = knuckleX + legTotalLen * Math.sin(halfSpreadRad);
  const dSpindle = 0.30 * S;
  const spindleX = knuckleX + dSpindle * Math.sin(halfSpreadRad);
  const spindleY = headY - dSpindle * Math.cos(halfSpreadRad);

  const rBow = 0.088 * S;
  const bowCenterY = headY + 0.092 * S;
  const handleBaseY = bowCenterY + rBow - 0.012 * S;
  const handleH = 0.21 * S;
  const rWheel = 0.068 * S;
  const rDeck = Math.max(0.32 * S, tipSpanX + 0.075 * S);
  const plinthW = Math.max(0.86 * S, (rDeck + 0.08 * S) * 2.0);
  const plinthD = Math.max(0.68 * S, rDeck * 2.08);

  const L = strictLayout({
    S, halfSpreadRad, footH, plinthH, deckH, tipBaseY,
    knuckleX, upperLegLen, lowerLegLen, tipLen, legTotalLen,
    headY, tipSpanX, dSpindle, spindleX, spindleY,
    rBow, bowCenterY, handleBaseY, handleH, rWheel, rDeck, plinthW, plinthD
  });

  const matSteel = makeMat('mat_compass_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_compass_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKnurl = makeMat('mat_compass_knurl', 'metal_hardware', {
    color: pal.brass, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, microKind: 'knurled_grip'
  });
  const matEnamel = makeMat('mat_compass_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.38, metalness: 0.14, hdrClearcoat: 0.65
  });
  const matPlinth = makeMat('mat_compass_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matGraphite = makeMat('mat_compass_graphite', 'stone_mineral', {
    color: '#2B3038', roughness: 0.72, metalness: 0.12
  });
  const matGlow = makeMat('mat_compass_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.swiss_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_compass_steel) matByName.mat_compass_steel.color.set(p.steel);
    if (matByName.mat_compass_brass) matByName.mat_compass_brass.color.set(p.brass);
    if (matByName.mat_compass_knurl) matByName.mat_compass_knurl.color.set(p.brass);
    if (matByName.mat_compass_enamel) matByName.mat_compass_enamel.color.set(p.enamel);
    if (matByName.mat_compass_plinth) matByName.mat_compass_plinth.color.set(p.plinth);
    if (matByName.mat_compass_glow) {
      matByName.mat_compass_glow.color.set(gHex);
      setDayEmissive(matByName.mat_compass_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_compass_glow, gHex, 1.45);
    }
  });

  if (hasPedestal) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness);
    const plinthMesh = markNamedPart(makeMesh('compass_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.10 * S, L.footH + 0.008 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`compass_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.39));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const deckGeo = makeLatheProfile([
      [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.72],
      [L.rDeck * 0.96, L.deckH], [0, L.deckH]
    ], 28);
    const deckMesh = markNamedPart(makeMesh('compass_drafting_deck', deckGeo, matSteel));
    deckMesh.position.set(0, L.footH + L.plinthH - 0.004 * S, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const matProtractor = makeCanvasDecal('mat_compass_protractor_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rOuter = w * 0.47;
      ctx2d.fillStyle = '#18202B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.45)';
      ctx2d.lineWidth = 2;
      for (const frac of [0.32, 0.56, 0.78]) {
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * frac, 0, Math.PI * 2);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - rOuter * 0.92, cy);
      ctx2d.lineTo(cx + rOuter * 0.92, cy);
      ctx2d.moveTo(cx, cy - rOuter * 0.92);
      ctx2d.lineTo(cx, cy + rOuter * 0.92);
      ctx2d.stroke();
      for (let deg = 0; deg < 360; deg += 10) {
        const rad = deg * Math.PI / 180;
        const inner = deg % 30 === 0 ? rOuter * 0.84 : rOuter * 0.91;
        ctx2d.strokeStyle = deg % 30 === 0 ? '#EEF5FB' : 'rgba(238, 245, 251, 0.55)';
        ctx2d.lineWidth = deg % 30 === 0 ? 3 : 1.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner);
        ctx2d.lineTo(cx + Math.cos(rad) * (rOuter - 4), cy + Math.sin(rad) * (rOuter - 4));
        ctx2d.stroke();
      }
    }, {
      width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.18,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const dialDiam = L.rDeck * 1.76;
    mountSurfaceDecal('compass_protractor_dial', deckMesh, matProtractor, [dialDiam, dialDiam], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const padGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.024 * S, 0.010 * S], [0.012 * S, 0.010 * S], [0, 0.005 * S]
    ], 14);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const tipPad = makeMesh(`compass_tip_pad_${sideTag}`, padGeo, matBrass);
      tipPad.position.set(sx * L.tipSpanX, L.tipBaseY - 0.004 * S, 0);
      animGroup.add(tipPad);
    }
    padGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
      'compass_plaque_bezel',
      makeRoundedBox(0.36 * S, 0.082 * S, 0.032 * S, 0.009 * S, 2, roleProfile.smoothness),
      matBrass
    ));
    mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_compass_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121720';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BOW COMPASS', w * 0.5, h * 0.38, w - 48);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = '600 22px monospace';
      ctx2d.fillText('PRECISION 0.05 MM', w * 0.5, h * 0.72, w - 48);
    }, {
      width: 512, height: 144, transparent: false, roughness: 0.30, metalness: 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('compass_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.062 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBay = makeMesh(
      'compass_plinth_rear_bay',
      makeRecessedPanel(L.plinthW * 0.54, L.plinthH * 0.58, 0.028 * S, 0.016 * S, 0.014 * S, 0.005 * S),
      matSteel
    );
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(rearBay);
  }

  const bowPts = [];
  const bowSegs = 22;
  for (let i = 0; i <= bowSegs; i++) {
    const a = (-0.28 + (i / bowSegs) * 1.56) * Math.PI;
    bowPts.push([Math.cos(a) * L.rBow, L.bowCenterY + Math.sin(a) * L.rBow, 0]);
  }
  const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, 0.014 * S, 24, 10, {
    profile: 'strap', aspect: 2.35, widthHint: [0, 0, 1], capEnds: true
  }));
  const bowArch = markNamedPart(makeMesh('compass_spring_bow', bowGeo, matSteel));
  animGroup.add(bowArch);
  bowGeo.dispose();

  const yokePts = [
    [-0.082 * S, 0.044 * S], [0.082 * S, 0.044 * S],
    [0.094 * S, 0.0], [0.068 * S, -0.044 * S],
    [-0.068 * S, -0.044 * S], [-0.094 * S, 0.0]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.016 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (const [zTag, sz] of [['front', 1], ['rear', -1]]) {
    const yoke = markNamedPart(makeMesh(`compass_yoke_${zTag}`, yokeGeo, matEnamel));
    yoke.position.set(0, L.headY, sz * 0.032 * S);
    animGroup.add(yoke);
  }
  yokeGeo.dispose();

  const screwGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.010 * S], [0.014 * S, 0.015 * S], [0, 0.015 * S]
  ], 14);
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const screw = makeMesh(`compass_yoke_screw_${xTag}_${zTag}`, screwGeo, matBrass);
      screw.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      screw.position.set(sx * L.knuckleX, L.headY, sz * 0.038 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.022 * S], [0.016 * S, 0.036 * S],
    [0.016 * S, 0.068 * S], [0.025 * S, 0.080 * S], [0.027 * S, 0.168 * S],
    [0.022 * S, 0.194 * S], [0.011 * S, L.handleH], [0, L.handleH]
  ], 18);
  const handleMesh = markNamedPart(makeMesh('compass_knurled_handle', handleGeo, matKnurl));
  handleMesh.position.set(0, L.handleBaseY, 0);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const handleCollar = makeMesh(
    'compass_handle_collar',
    makeLatheProfile([[0, 0], [0.031 * S, 0], [0.031 * S, 0.020 * S], [0.026 * S, 0.024 * S], [0, 0.024 * S]], 16),
    matSteel
  );
  handleCollar.position.set(0, L.handleBaseY - 0.004 * S, 0);
  animGroup.add(handleCollar);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bowCenterY, 0], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreGem = makeMesh('compass_optical_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matGlow, false);
  const coreBezel = makeMesh('compass_optical_bezel', new THREE.TorusGeometry(0.044 * S, 0.007 * S, 8, 18), matBrass);
  corePivot.add(coreGem, coreBezel);

  const spindleHalfLen = L.spindleX + 0.055 * S;
  const spindleGeo = makeLatheProfile([
    [0, -spindleHalfLen], [0.011 * S, -spindleHalfLen],
    [0.011 * S, spindleHalfLen], [0, spindleHalfLen]
  ], 14);
  const spindleMesh = markNamedPart(makeMesh('compass_threaded_spindle', spindleGeo, matSteel));
  spindleMesh.rotation.z = -Math.PI * 0.5;
  spindleMesh.position.set(0, L.spindleY, 0);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.017 * S, 0.016 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`compass_spindle_cap_${sideTag}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (spindleHalfLen - 0.004 * S), L.spindleY, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const wheelPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.spindleY, 0], {
    role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));
  const wheelCogPts = makeCogPoints(18, L.rWheel, L.rWheel * 0.87, 0.5);
  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wheelCogPts, 0.034 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const wheelMesh = markNamedPart(makeMesh('compass_adjust_wheel', wheelGeo, matKnurl));
  wheelPivot.add(wheelMesh);
  wheelGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.024 * S], [0.032 * S, -0.024 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const wheelHub = makeMesh('compass_wheel_hub', hubGeo, matSteel);
  wheelHub.rotation.z = -Math.PI * 0.5;
  wheelPivot.add(wheelHub);
  hubGeo.dispose();

  const indexDot = makeMesh('compass_wheel_index', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
  indexDot.position.set(0, L.rWheel * 0.72, 0.018 * S);
  wheelPivot.add(indexDot);

  const upperShankPts = [
    [-0.028 * S, 0.022 * S], [0.028 * S, 0.022 * S],
    [0.024 * S, -L.upperLegLen], [-0.024 * S, -L.upperLegLen]
  ];
  const upperShankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperShankPts, 0.034 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const inlayGeo = makeRoundedBox(0.022 * S, L.upperLegLen * 0.62, 0.044 * S, 0.004 * S, 2, roleProfile.smoothness);
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.068 * S, 0.052 * S, 0.010 * S, 2, roleProfile.smoothness));
  const kneeKnobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.016 * S], [0.026 * S, 0.020 * S],
    [0.026 * S, 0.042 * S], [0.020 * S, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.042 * S, 0.046 * S, 0.008 * S, 2, roleProfile.smoothness));
  const lowerShankGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, -L.lowerLegLen * 0.65],
    [0.017 * S, -L.lowerLegLen], [0, -L.lowerLegLen]
  ], 16);
  const thumbScrewGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S], [0.022 * S, 0.018 * S],
    [0.022 * S, 0.036 * S], [0.016 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);

  const legConfigs = [
    { side: 'l', sgn: 1, rotZ: L.halfSpreadRad, isLead: true },
    { side: 'r', sgn: -1, rotZ: -L.halfSpreadRad, isLead: false }
  ];

  for (const cfg of legConfigs) {
    const legPivot = markNamedPart(mountPivotAtLocal(`leg_${cfg.side}_pivot`, animGroup, [cfg.sgn * L.knuckleX, L.headY, 0], {
      role: 'compass_leg_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
      limitsDeg: { z: cfg.sgn > 0 ? [5, 35] : [-35, -5] }
    }));
    const legOffset = makeOffsetGroup(legPivot, `leg_${cfg.side}_spread_offset`, { rot: [0, 0, cfg.rotZ] });

    const upperMesh = markNamedPart(makeMesh(`compass_upper_leg_${cfg.side}`, upperShankGeo, matSteel));
    legOffset.add(upperMesh);

    const inlay = makeMesh(`compass_leg_inlay_${cfg.side}`, inlayGeo, matEnamel);
    inlay.position.set(0, -L.upperLegLen * 0.48, 0);
    legOffset.add(inlay);

    const trunnion = makeMesh(`compass_trunnion_${cfg.side}`, trunnionGeo, matBrass);
    trunnion.position.set(-cfg.sgn * 0.018 * S, -L.dSpindle, 0);
    legOffset.add(trunnion);

    const clevis = makeMesh(`compass_knee_clevis_${cfg.side}`, clevisGeo, matSteel);
    clevis.position.set(0, -L.upperLegLen, 0);
    legOffset.add(clevis);

    const kneeKnob = makeMesh(`compass_knee_knob_${cfg.side}`, kneeKnobGeo, matKnurl);
    kneeKnob.rotation.z = cfg.sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    kneeKnob.position.set(cfg.sgn * 0.024 * S, -L.upperLegLen, 0);
    legOffset.add(kneeKnob);

    const lowerMesh = makeMesh(`compass_lower_leg_${cfg.side}`, lowerShankGeo, matSteel);
    lowerMesh.position.set(0, -L.upperLegLen - 0.012 * S, 0);
    legOffset.add(lowerMesh);

    const chuckY = -(L.upperLegLen + L.lowerLegLen);
    const chuckGeo = makeLatheProfile([
      [0, 0.018 * S], [0.024 * S, 0.018 * S], [0.024 * S, -0.022 * S],
      [0.016 * S, -0.044 * S], [0, -0.044 * S]
    ], 14);
    const chuckMesh = makeMesh(`compass_chuck_${cfg.side}`, chuckGeo, matBrass);
    chuckMesh.position.set(0, chuckY, 0);
    legOffset.add(chuckMesh);
    chuckGeo.dispose();

    const clampScrew = makeMesh(`compass_clamp_screw_${cfg.side}`, thumbScrewGeo, matKnurl);
    clampScrew.rotation.z = cfg.sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    clampScrew.position.set(cfg.sgn * 0.016 * S, chuckY - 0.008 * S, 0);
    legOffset.add(clampScrew);

    if (cfg.isLead) {
      const leadGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, -L.tipLen * 0.72], [0, -L.tipLen]
      ], 12);
      const leadMesh = markNamedPart(makeMesh('compass_graphite_lead', leadGeo, matGraphite));
      leadMesh.position.set(0, chuckY, 0);
      legOffset.add(leadMesh);
      leadGeo.dispose();

      if (hasExtensionBar) {
        const extCollar = makeMesh(
          'compass_ext_clamp_collar',
          bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.062 * S, 0.008 * S, 2, roleProfile.smoothness)),
          matBrass
        );
        extCollar.position.set(0.036 * S, -L.upperLegLen * 0.64, 0);
        legOffset.add(extCollar);

        const extScrew = makeMesh('compass_ext_clamp_screw', thumbScrewGeo, matKnurl);
        extScrew.rotation.x = Math.PI * 0.5;
        extScrew.position.set(0.036 * S, -L.upperLegLen * 0.64, 0.024 * S);
        legOffset.add(extScrew);

        const extBarMesh = markNamedPart(makeMesh(
          'compass_extension_beam',
          bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.34 * S, 0.030 * S, 0.005 * S, 2, roleProfile.smoothness)),
          matSteel
        ));
        extBarMesh.position.set(0.048 * S, -L.upperLegLen * 0.56, 0);
        legOffset.add(extBarMesh);

        const extCapGeo = makeLatheProfile([
          [0, 0], [0.018 * S, 0], [0.018 * S, 0.032 * S], [0.011 * S, 0.044 * S], [0, 0.044 * S]
        ], 12);
        const extCapTop = makeMesh('compass_ext_cap_top', extCapGeo, matBrass);
        extCapTop.position.set(0.048 * S, -L.upperLegLen * 0.56 + 0.165 * S, 0);
        legOffset.add(extCapTop);
        extCapGeo.dispose();

        const extIndicator = makeMesh('compass_ext_index', makeRoundedBox(0.030 * S, 0.016 * S, 0.034 * S, 0.003 * S, 1, 2.5), matGlow, false);
        extIndicator.position.set(0.048 * S, -L.upperLegLen * 0.56 + 0.095 * S, 0);
        legOffset.add(extIndicator);
      }
    } else {
      const needleGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, -L.tipLen * 0.68],
        [0.013 * S, -L.tipLen * 0.72], [0.005 * S, -L.tipLen * 0.76], [0, -L.tipLen]
      ], 14);
      const needleMesh = markNamedPart(makeMesh('compass_steel_needle', needleGeo, matSteel));
      needleMesh.position.set(0, chuckY, 0);
      legOffset.add(needleMesh);
      needleGeo.dispose();
    }
  }

  upperShankGeo.dispose();
  inlayGeo.dispose();
  clevisGeo.dispose();
  kneeKnobGeo.dispose();
  trunnionGeo.dispose();
  lowerShankGeo.dispose();
  thumbScrewGeo.dispose();

  addSocket('label_anchor', animGroup, [0, L.handleBaseY + L.handleH + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_compass_main',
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