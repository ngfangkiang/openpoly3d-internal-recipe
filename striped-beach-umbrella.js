// Asset: striped_beach_umbrella | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted 8-gore striped beach parasol with mechanical tilt knuckle, scalloped valances,
// sandstone anchor base, optional clamp-on beach tray, and hanging solar lantern.

export const meta = {
  id: 'striped_beach_umbrella',
  name: 'Striped Beach Umbrella',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tiltable_canopy', 'shade_shelter', 'customizable_colorway'],
  sceneTags: ['beach', 'umbrella', 'summer', 'coastal', 'camping', 'outdoor', 'prop', 'shade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Clamp-on pole side tray mount for drinks, sunglasses, or small beach props',
    slot_2: 'Sandstone anchor base edge slot for coiled rope, sandals, or beach totes',
    top_stack: 'Apex finial tip of the tilting umbrella canopy for pennants or birds'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_cream',
      options: ['coral_cream', 'azure_white', 'sunset_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopyRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasSideTrayAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Coral Resort Umbrella',
      values: {
        colorway: 'coral_cream',
        accentColor: '',
        canopyRadius: 1.05,
        hasSideTrayAndLantern: true,
        tiltAmount: 0.2,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Beach Shade',
      values: {
        colorway: 'azure_white',
        accentColor: '',
        canopyRadius: 0.85,
        hasSideTrayAndLantern: false,
        tiltAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Cabana Parasol',
      values: {
        colorway: 'sunset_gold',
        accentColor: '',
        canopyRadius: 1.30,
        hasSideTrayAndLantern: true,
        tiltAmount: 0.5,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Twilight Beach Lantern',
      values: {
        colorway: 'azure_white',
        accentColor: '#FF9E2C',
        canopyRadius: 1.10,
        hasSideTrayAndLantern: true,
        tiltAmount: 0.3,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bare Tilted Parasol',
      values: {
        colorway: 'sunset_gold',
        accentColor: '#00E5FF',
        canopyRadius: 1.20,
        hasSideTrayAndLantern: false,
        tiltAmount: 0.8,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'striped_beach_lounger',
    'retro_picnic_cooler',
    'woven_beach_towel_roll',
    'coastal_surfboard_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_cream', 'azure_white', 'sunset_gold'], 'coral_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopyRadius = clamp(options.canopyRadius, 0.85, 1.30, 1.05);
  const hasSideTrayAndLantern = options.hasSideTrayAndLantern !== undefined ? Boolean(options.hasSideTrayAndLantern) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    canopyRadius,
    hasSideTrayAndLantern,
    tiltAmount,
    nightMode,
    scale: scaleVal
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
    coral_cream: {
      stripe: '#D94B43',
      cream: '#FFF5E1',
      wood: '#9C6B3F',
      stone: '#DFC79A',
      brass: '#D4A24C',
      trim: '#2F8F9D',
      glow: '#FF9E2C'
    },
    azure_white: {
      stripe: '#2B6FD6',
      cream: '#F5F9FC',
      wood: '#8A5D36',
      stone: '#D6C8AF',
      brass: '#D8AB54',
      trim: '#E86A58',
      glow: '#FFAD42'
    },
    sunset_gold: {
      stripe: '#E39A2B',
      cream: '#FFF7E6',
      wood: '#7A4E2D',
      stone: '#D8BE90',
      brass: '#C9963E',
      trim: '#367A6E',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCanopy = canopyRadius * S;
  const rBase = 0.34 * S;
  const baseH = 0.14 * S;
  const rPole = 0.028 * S;
  const tiltHingeY = 1.44 * S;
  const upperPoleH = 0.96 * S;
  const canopyApexY = upperPoleH - 0.06 * S;
  const canopyDrop = 0.34 * S * (0.85 + 0.15 * (canopyRadius / 1.05));
  const canopyRimY = canopyApexY - canopyDrop;
  const runnerY = canopyRimY - 0.16 * S;
  const valanceDrop = 0.125 * S;
  const trayY = 0.78 * S;
  const rTray = 0.21 * S;
  const tiltRad = tiltAmount * (30 * Math.PI / 180);

  const L = strictLayout({
    S,
    rCanopy,
    rBase,
    baseH,
    rPole,
    tiltHingeY,
    upperPoleH,
    canopyApexY,
    canopyDrop,
    canopyRimY,
    runnerY,
    valanceDrop,
    trayY,
    rTray,
    tiltRad,
    hasSideTrayAndLantern
  });

  const matStripe = makeMat('mat_canopy_stripe', 'primary_surface', {
    color: pal.stripe,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35,
    aoMode: 'warm'
  });
  const matCream = makeMat('mat_canopy_cream', 'cloth_accent', {
    color: pal.cream,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.32,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_pole_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_base_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matRope = makeMat('mat_base_rope', 'cloth_accent', {
    color: '#C7A977',
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.45
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_accent_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.42,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FA',
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canopy_stripe) matByName.mat_canopy_stripe.color.set(p.stripe);
    if (matByName.mat_canopy_cream) matByName.mat_canopy_cream.color.set(p.cream);
    if (matByName.mat_pole_wood) matByName.mat_pole_wood.color.set(p.wood);
    if (matByName.mat_base_stone) matByName.mat_base_stone.color.set(p.stone);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_accent_trim) matByName.mat_accent_trim.color.set(p.trim);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.14);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // ---- 1. Weighted Sandstone Anchor Base & Brass Locking Collar ----
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase * 1.01, L.baseH * 0.22],
    [L.rBase * 0.94, L.baseH * 0.45],
    [L.rBase * 0.86, L.baseH * 0.56],
    [L.rBase * 0.62, L.baseH * 0.84],
    [L.rBase * 0.34, L.baseH * 0.96],
    [L.rBase * 0.26, L.baseH],
    [0, L.baseH]
  ], 24, null, 38);
  const baseMesh = markNamedPart(makeMesh('umbrella_anchor_base', baseGeo, matStone));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.baseH - 0.015 * S],
    [0.095 * S, L.baseH - 0.015 * S],
    [0.095 * S, L.baseH + 0.022 * S],
    [0.056 * S, L.baseH + 0.036 * S],
    [0.048 * S, L.baseH + 0.17 * S],
    [0.054 * S, L.baseH + 0.195 * S],
    [0.044 * S, L.baseH + 0.21 * S],
    [0, L.baseH + 0.21 * S]
  ], 16, null, 35);
  const collarMesh = markNamedPart(makeMesh('base_locking_collar', collarGeo, matBrass));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const thumbStem = makeMesh('base_thumb_stem', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matBrass);
  thumbStem.position.set(0.062 * S, L.baseH + 0.125 * S, 0);
  animGroup.add(thumbStem);

  const thumbKnob = makeMesh('base_thumb_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.052 * S, 0.036 * S, 0.007 * S, 1, 2.6)), matTrim);
  thumbKnob.position.set(0.092 * S, L.baseH + 0.125 * S, 0);
  animGroup.add(thumbKnob);

  const ribBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, L.rBase * 0.56, 0.010 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rib = makeMesh(`base_stabilizer_rib_${i + 1}`, ribBaseGeo, matBrass);
    rib.position.set(Math.sin(ang) * L.rBase * 0.52, L.baseH * 0.56, Math.cos(ang) * L.rBase * 0.52);
    rib.rotation.y = ang;
    rib.rotation.x = 0.24;
    animGroup.add(rib);

    const rv = makeMesh(`base_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.sin(ang) * L.rBase * 0.78, L.baseH * 0.48, Math.cos(ang) * L.rBase * 0.78);
    animGroup.add(rv);
  }
  ribBaseGeo.dispose();
  rivetGeo.dispose();

  const ropePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = 0.112 * S + Math.sin(a * 3) * 0.005 * S;
    ropePts.push([Math.cos(a) * r, L.baseH + 0.016 * S, Math.sin(a) * r]);
  }
  const ropeGeo = makeTaperedTube(ropePts, 0.018 * S, 24, 8, { closed: true });
  const ropeMesh = markNamedPart(makeMesh('base_coiled_rope', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // ---- 2. Lower Turned Wood Pole & Mechanical Tilt Knuckle ----
  const lowerPoleGeo = makeLatheProfile([
    [0, L.baseH * 0.45],
    [L.rPole * 1.06, L.baseH * 0.45],
    [L.rPole * 1.04, L.baseH + 0.22 * S],
    [L.rPole, L.baseH + 0.28 * S],
    [L.rPole * 1.12, L.tiltHingeY - 0.12 * S],
    [L.rPole, L.tiltHingeY - 0.09 * S],
    [L.rPole * 1.05, L.tiltHingeY - 0.03 * S],
    [0, L.tiltHingeY - 0.03 * S]
  ], 14, null, 35);
  const lowerPoleMesh = markNamedPart(makeMesh('pole_lower', lowerPoleGeo, matWood));
  animGroup.add(lowerPoleMesh);
  lowerPoleGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.125 * S, 0.072 * S, 0.014 * S, 2, 2.4));
  const knuckleMesh = markNamedPart(makeMesh('tilt_knuckle_housing', knuckleGeo, matBrass));
  knuckleMesh.position.set(0, L.tiltHingeY - 0.015 * S, 0);
  animGroup.add(knuckleMesh);
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.090 * S, 10);
  pinGeo.rotateZ(Math.PI / 2);
  const pinMesh = makeMesh('tilt_hinge_pin', pinGeo, matBrass);
  pinMesh.position.set(0, L.tiltHingeY, 0);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const buttonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  const tiltButton = markNamedPart(makeMesh('tilt_release_button', buttonGeo, matTrim));
  tiltButton.position.set(0.042 * S, L.tiltHingeY - 0.012 * S, 0);
  animGroup.add(tiltButton);
  buttonGeo.dispose();

  // ---- 3. Interactive Tilt Pivot (Zeroed Rest Pose) & Upper Canopy Assembly ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.tiltHingeY, 0], {
    role: 'canopy_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: tiltAmount
  }));
  const canopyTiltOffset = makeOffsetGroup(leverPivot, 'canopy_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const upperPoleGeo = makeLatheProfile([
    [0, -0.025 * S],
    [L.rPole * 1.15, -0.025 * S],
    [L.rPole * 1.15, 0.045 * S],
    [L.rPole * 0.96, 0.075 * S],
    [L.rPole * 0.92, L.upperPoleH],
    [0, L.upperPoleH]
  ], 14, null, 35);
  const upperPoleMesh = markNamedPart(makeMesh('pole_upper', upperPoleGeo, matWood));
  canopyTiltOffset.add(upperPoleMesh);
  upperPoleGeo.dispose();

  const runnerGeo = makeLatheProfile([
    [0, L.runnerY - 0.055 * S],
    [0.052 * S, L.runnerY - 0.055 * S],
    [0.058 * S, L.runnerY - 0.025 * S],
    [0.050 * S, L.runnerY + 0.035 * S],
    [0.056 * S, L.runnerY + 0.055 * S],
    [0.042 * S, L.runnerY + 0.068 * S],
    [0, L.runnerY + 0.068 * S]
  ], 16, null, 35);
  const runnerMesh = markNamedPart(makeMesh('canopy_runner_hub', runnerGeo, matBrass));
  canopyTiltOffset.add(runnerMesh);
  runnerGeo.dispose();

  const runnerRingGlow = makeMesh('runner_solar_ring', new THREE.TorusGeometry(0.053 * S, 0.008 * S, 8, 16), matGlow, false);
  runnerRingGlow.rotation.x = Math.PI / 2;
  runnerRingGlow.position.set(0, L.runnerY - 0.032 * S, 0);
  canopyTiltOffset.add(runnerRingGlow);

  // Sculpted 8-Gore Alternating Striped Canopy + Scalloped Valances + Ribs + Stretchers
  const goreCount = 8;
  const evalCanopyY = (u) => L.canopyApexY - L.canopyDrop * (u * u * 0.70 + u * 0.30);

  const gorePath = [];
  const goreStations = [];
  const goreSamples = 7;
  const rStart = 0.032 * S;
  const halfAngle = Math.PI / goreCount;
  const goreHalfTan = Math.tan(halfAngle) * 0.985;

  for (let i = 0; i <= goreSamples; i++) {
    const u = i / goreSamples;
    const r = rStart + (L.rCanopy - rStart) * u;
    const y = evalCanopyY(u);
    gorePath.push([0, y, r]);
    const hw = Math.max(0.012 * S, r * goreHalfTan);
    const thick = (0.016 + 0.006 * Math.sin(u * Math.PI)) * S;
    const puff = 0.024 * S * Math.sin(u * Math.PI);
    const profile = [
      [-hw, 0],
      [-hw * 0.55, thick * 0.68 + puff],
      [0, thick + puff * 1.15],
      [hw * 0.55, thick * 0.68 + puff],
      [hw, 0],
      [hw * 0.52, -thick * 0.35 + puff * 0.45],
      [0, -thick * 0.42 + puff * 0.55],
      [-hw * 0.52, -thick * 0.35 + puff * 0.45]
    ];
    goreStations.push({ t: u, profile, scaleX: 1, scaleY: 1 });
  }
  const goreGeo = makeLoftSurface(gorePath, goreStations, {
    tubularSeg: 8,
    radialSeg: 8,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });

  const valHalfW = L.rCanopy * Math.tan(halfAngle) * 0.975;
  const valancePts = [
    [-valHalfW, 0],
    [valHalfW, 0],
    [valHalfW * 0.96, -L.valanceDrop * 0.58],
    [valHalfW * 0.64, -L.valanceDrop * 0.92],
    [0, -L.valanceDrop],
    [-valHalfW * 0.64, -L.valanceDrop * 0.92],
    [-valHalfW * 0.96, -L.valanceDrop * 0.58]
  ];
  const valanceGeo = makeBeveledExtrude(valancePts, 0.016 * S, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 1
  });

  const ribPts = [];
  for (let i = 0; i <= 6; i++) {
    const u = i / 6;
    const r = 0.026 * S + (L.rCanopy * 1.015 - 0.026 * S) * u;
    ribPts.push([0, evalCanopyY(u) - 0.008 * S, r]);
  }
  const ribGeo = makeTaperedTube(ribPts, [0.013 * S, 0.011 * S, 0.009 * S], 8, 6);

  const tasselGeo = makeLatheProfile([
    [0, -0.048 * S],
    [0.014 * S, -0.042 * S],
    [0.018 * S, -0.022 * S],
    [0.010 * S, -0.006 * S],
    [0.015 * S, 0.006 * S],
    [0, 0.014 * S]
  ], 8, null, 35);

  const canopyGroup = makeGroup('canopy_assembly');
  canopyTiltOffset.add(canopyGroup);

  const stretcherU = 0.48;
  const stretcherR = rStart + (L.rCanopy - rStart) * stretcherU;
  const stretcherY = evalCanopyY(stretcherU) - 0.012 * S;

  for (let i = 0; i < goreCount; i++) {
    const goreAng = (i + 0.5) * (Math.PI * 2 / goreCount);
    const ribAng = i * (Math.PI * 2 / goreCount);
    const isStripe = i % 2 === 0;
    const panelMat = isStripe ? matStripe : matCream;

    const goreMesh = makeMesh(`canopy_gore_${i + 1}`, goreGeo, panelMat);
    goreMesh.rotation.y = goreAng;
    canopyGroup.add(goreMesh);

    const valMesh = makeMesh(`canopy_valance_${i + 1}`, valanceGeo, panelMat);
    const valR = L.rCanopy * Math.cos(halfAngle) + 0.006 * S;
    valMesh.position.set(Math.sin(goreAng) * valR, L.canopyRimY + 0.008 * S, Math.cos(goreAng) * valR);
    valMesh.rotation.order = 'YXZ';
    valMesh.rotation.y = goreAng;
    valMesh.rotation.x = -0.10;
    canopyGroup.add(valMesh);

    const ribMesh = makeMesh(`canopy_rib_${i + 1}`, ribGeo, matWood);
    ribMesh.rotation.y = ribAng;
    canopyGroup.add(ribMesh);

    const pHub = [Math.sin(ribAng) * 0.044 * S, L.runnerY + 0.010 * S, Math.cos(ribAng) * 0.044 * S];
    const pRib = [Math.sin(ribAng) * stretcherR, stretcherY, Math.cos(ribAng) * stretcherR];
    makeStrutBetween(`canopy_stretcher_${i + 1}`, pHub, pRib, [0.009 * S, 0.008 * S], matBrass, {
      embed: 0.014 * S,
      radialSeg: 6,
      parent: canopyGroup
    });

    const tassel = makeMesh(`canopy_tassel_${i + 1}`, tasselGeo, isStripe ? matCream : matBrass);
    tassel.position.set(
      Math.sin(ribAng) * (L.rCanopy * 1.008),
      L.canopyRimY - 0.016 * S,
      Math.cos(ribAng) * (L.rCanopy * 1.008)
    );
    tassel.rotation.z = (rand() - 0.5) * 0.08;
    canopyGroup.add(tassel);
  }
  goreGeo.dispose();
  valanceGeo.dispose();
  ribGeo.dispose();
  tasselGeo.dispose();

  // Wind-Vent Mini Pagoda Cap & Turned Wood/Brass Finial
  const ventCapGeo = makeLatheProfile([
    [0, L.canopyApexY + 0.082 * S],
    [0.065 * S, L.canopyApexY + 0.072 * S],
    [0.195 * S, L.canopyApexY + 0.036 * S],
    [0.265 * S, L.canopyApexY + 0.002 * S],
    [0.250 * S, L.canopyApexY - 0.012 * S],
    [0.055 * S, L.canopyApexY + 0.042 * S],
    [0, L.canopyApexY + 0.042 * S]
  ], 8, null, 28);
  const ventCap = markNamedPart(makeMesh('canopy_wind_vent_cap', ventCapGeo, matStripe));
  canopyTiltOffset.add(ventCap);
  ventCapGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.canopyApexY + 0.055 * S],
    [0.052 * S, L.canopyApexY + 0.055 * S],
    [0.058 * S, L.canopyApexY + 0.078 * S],
    [0.032 * S, L.canopyApexY + 0.105 * S],
    [0.044 * S, L.canopyApexY + 0.145 * S],
    [0.022 * S, L.canopyApexY + 0.185 * S],
    [0.008 * S, L.canopyApexY + 0.215 * S],
    [0, L.canopyApexY + 0.222 * S]
  ], 14, null, 35);
  const finialMesh = markNamedPart(makeMesh('umbrella_top_finial', finialGeo, matBrass));
  canopyTiltOffset.add(finialMesh);
  finialGeo.dispose();

  // ---- 4. Optional Structure: Clamp-On Beach Drink Tray & Hanging Solar Lantern ----
  if (L.hasSideTrayAndLantern) {
    const trayGeo = makeLatheProfile([
      [0, L.trayY - 0.030 * S],
      [0.056 * S, L.trayY - 0.030 * S],
      [0.064 * S, L.trayY - 0.012 * S],
      [L.rTray * 0.94, L.trayY - 0.006 * S],
      [L.rTray, L.trayY + 0.014 * S],
      [L.rTray * 0.98, L.trayY + 0.032 * S],
      [L.rTray * 0.92, L.trayY + 0.032 * S],
      [L.rTray * 0.90, L.trayY + 0.008 * S],
      [0.042 * S, L.trayY + 0.008 * S],
      [0, L.trayY + 0.008 * S]
    ], 20, null, 35);
    const trayMesh = markNamedPart(makeMesh('pole_beach_tray', trayGeo, matWood));
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayClampGeo = makeLatheProfile([
      [0, L.trayY - 0.062 * S],
      [0.046 * S, L.trayY - 0.062 * S],
      [0.048 * S, L.trayY - 0.022 * S],
      [0, L.trayY - 0.022 * S]
    ], 12, null, 35);
    const trayClamp = makeMesh('pole_tray_clamp', trayClampGeo, matBrass);
    animGroup.add(trayClamp);
    trayClampGeo.dispose();

    const matCoasterDecal = makeCanvasDecal('mat_resort_coaster_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF5E1';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2F8F9D';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D94B43';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.46, w * 0.16, Math.PI, 0);
      ctx2d.fill();
      ctx2d.fillStyle = '#2F8F9D';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SOL BAY', w * 0.5, h * 0.74, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.02 });
    mountSurfaceDecal('tray_resort_coaster', trayMesh, matCoasterDecal, [0.10 * S, 0.10 * S], {
      face: '+y',
      shape: 'circle',
      offsetUV: [0, -0.115 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Tropical Drink Tumbler & Bent Straw on +X of Tray
    const cupX = 0.118 * S;
    const cupZ = 0.032 * S;
    const cupBaseY = L.trayY + 0.005 * S;
    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.044 * S, 0.118 * S],
      [0.047 * S, 0.128 * S],
      [0.041 * S, 0.132 * S],
      [0, 0.132 * S]
    ], 14, null, 35);
    const cupMesh = markNamedPart(makeMesh('tray_tropical_cup', cupGeo, matTrim));
    cupMesh.position.set(cupX, cupBaseY, cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const strawGeo = makeTaperedTube([
      [cupX, cupBaseY + 0.095 * S, cupZ],
      [cupX + 0.008 * S, cupBaseY + 0.168 * S, cupZ + 0.004 * S],
      [cupX + 0.042 * S, cupBaseY + 0.192 * S, cupZ + 0.016 * S]
    ], 0.0055 * S, 8, 6);
    const strawMesh = makeMesh('tray_cup_straw', strawGeo, matCream);
    animGroup.add(strawMesh);
    strawGeo.dispose();

    // Retro Beach Sunglasses resting on -X of Tray
    const glassGroup = makeGroup('tray_sunglasses');
    glassGroup.position.set(-0.112 * S, L.trayY + 0.020 * S, 0.036 * S);
    glassGroup.rotation.y = 0.52;
    animGroup.add(glassGroup);

    const lensFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.012 * S, 0.008 * S, 1, 2.6));
    for (const [si, sx] of [[-1, -0.026 * S], [1, 0.026 * S]]) {
      const frame = makeMesh(`sunglass_lens_${si < 0 ? 'r' : 'l'}`, lensFrameGeo, matStripe);
      frame.position.set(sx, 0, 0.024 * S);
      glassGroup.add(frame);

      const temple = makeMesh(`sunglass_arm_${si < 0 ? 'r' : 'l'}`, makeRoundedBox(0.009 * S, 0.010 * S, 0.068 * S, 0.003 * S, 1, 2.4), matStripe);
      temple.position.set(sx * 1.65, 0, -0.012 * S);
      glassGroup.add(temple);
    }
    lensFrameGeo.dispose();

    const bridge = makeMesh('sunglass_bridge', makeRoundedBox(0.022 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4), matBrass);
    bridge.position.set(0, 0.004 * S, 0.024 * S);
    glassGroup.add(bridge);

    // Hanging Brass Solar Lantern suspended from under-canopy rib
    const lanX = 0.36 * S;
    const lanZ = 0.36 * S;
    const lanAttachY = evalCanopyY(0.46) - 0.014 * S;
    const lanTopY = lanAttachY - 0.14 * S;
    const lanH = 0.18 * S;

    makeStrutBetween('lantern_hang_rod', [lanX, lanAttachY + 0.01 * S, lanZ], [lanX, lanTopY - 0.01 * S, lanZ], 0.007 * S, matBrass, {
      embed: 0.012 * S,
      radialSeg: 6,
      parent: canopyTiltOffset
    });

    const lanGroup = markNamedPart(makeGroup('hanging_solar_lantern'));
    lanGroup.position.set(lanX, lanTopY, lanZ);
    canopyTiltOffset.add(lanGroup);

    const lanCapGeo = makeLatheProfile([
      [0, 0.024 * S],
      [0.024 * S, 0.016 * S],
      [0.068 * S, -0.014 * S],
      [0.062 * S, -0.024 * S],
      [0, -0.024 * S]
    ], 12, null, 35);
    lanGroup.add(makeMesh('lantern_cap', lanCapGeo, matBrass));
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, -lanH],
      [0.058 * S, -lanH],
      [0.064 * S, -lanH + 0.022 * S],
      [0.052 * S, -lanH + 0.032 * S],
      [0, -lanH + 0.032 * S]
    ], 12, null, 35);
    lanGroup.add(makeMesh('lantern_base', lanBaseGeo, matBrass));
    lanBaseGeo.dispose();

    const lanGlassGeo = new THREE.CylinderGeometry(0.048 * S, 0.044 * S, lanH - 0.042 * S, 14);
    const lanGlass = makeMesh('lantern_glass_globe', lanGlassGeo, matGlass, false);
    lanGlass.position.set(0, -lanH * 0.5, 0);
    lanGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = new THREE.OctahedronGeometry(0.024 * S, 1);
    const lanCore = markNamedPart(makeMesh('lantern_filament_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(0, -lanH * 0.5, 0);
    lanGroup.add(lanCore);
    lanCoreGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const gx = Math.cos(a) * 0.054 * S;
      const gz = Math.sin(a) * 0.054 * S;
      makeStrutBetween(`lantern_guard_${i + 1}`, [gx, -0.018 * S, gz], [gx, -lanH + 0.024 * S, gz], 0.005 * S, matBrass, {
        embed: 0.008 * S,
        radialSeg: 6,
        parent: lanGroup
      });
    }
  }

  // ---- 5. Standard Hardware Sockets & Analytical Colliders ----
  addSocket('slot_1', animGroup, [0, L.trayY + 0.016 * S, 0.12 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.baseH * 0.72, L.rBase * 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', canopyTiltOffset, [0, L.canopyApexY + 0.222 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([baseMesh, lowerPoleMesh], {
    name: 'col_umbrella_base_pole',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(canopyGroup, {
    name: 'col_umbrella_canopy',
    type: 'box',
    parentNode: canopyTiltOffset,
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