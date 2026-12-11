// Asset: ship_clock | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Nautical brass porthole bulkhead ship's clock with hinged glass bezel, articulated hands, optional mahogany plaque & ship's bell.

export const meta = {
  id: 'ship_clock',
  name: 'Nautical Brass Ship Clock',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_bezel', 'timepiece', 'customizable_colorway'],
  sceneTags: ['maritime', 'nautical', 'ship', 'clock', 'porthole', 'brass', 'cabin', 'harbor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed porthole chamber for winding key or subtle status VFX',
    top_stack: 'Top crown of clock housing or bell bracket for small nautical trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polished_brass',
      options: ['polished_brass', 'weathered_bronze', 'admiral_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clockDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.28,
      max: 0.60,
      step: 0.02
    },
    hasWallPlaque: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopBell: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Captain Brass Ship Clock',
      values: {
        colorway: 'polished_brass',
        accentColor: '',
        clockDiameter: 0.42,
        hasWallPlaque: true,
        hasTopBell: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Bulkhead Porthole',
      values: {
        colorway: 'admiral_chrome',
        accentColor: '',
        clockDiameter: 0.28,
        hasWallPlaque: false,
        hasTopBell: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Bridge Chronometer',
      values: {
        colorway: 'polished_brass',
        accentColor: '',
        clockDiameter: 0.60,
        hasWallPlaque: true,
        hasTopBell: true,
        openAmount: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Watch Luminous Clock',
      values: {
        colorway: 'weathered_bronze',
        accentColor: '#FF9E2C',
        clockDiameter: 0.44,
        hasWallPlaque: true,
        hasTopBell: false,
        openAmount: 0.3,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open Brass Bell Porthole',
      values: {
        colorway: 'weathered_bronze',
        accentColor: '#00E5FF',
        clockDiameter: 0.48,
        hasWallPlaque: false,
        hasTopBell: true,
        openAmount: 0.7,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'brass_ship_barometer',
    'nautical_oil_lantern',
    'harbor_rope_cleat',
    'ship_wheel_helm'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polished_brass', 'weathered_bronze', 'admiral_chrome'], 'polished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clockDiameter = clamp(options.clockDiameter, 0.28, 0.60, 0.42);
  const hasWallPlaque = options.hasWallPlaque !== undefined ? Boolean(options.hasWallPlaque) : true;
  const hasTopBell = options.hasTopBell !== undefined ? Boolean(options.hasTopBell) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, clockDiameter, hasWallPlaque, hasTopBell, openAmount, nightMode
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
    polished_brass:   { wood: '#6E3F24', metal: '#D4A24C', dark: '#3A322A', dial: '#FAF2E1', rope: '#C8A97E', glow: '#FF9E2C' },
    weathered_bronze: { wood: '#4D3222', metal: '#9E7848', dark: '#2F2C29', dial: '#EFE4CC', rope: '#A68B64', glow: '#FFB84D' },
    admiral_chrome:   { wood: '#3D2E2A', metal: '#BCC6D1', dark: '#2B333E', dial: '#F3F7FB', rope: '#B5A894', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.polished_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = clockDiameter / 0.42;
  const rFlange = clockDiameter * 0.50;
  const rDrumBack = clockDiameter * 0.455;
  const rDrumFront = clockDiameter * 0.395;
  const rChamber = rDrumFront - 0.022 * S;
  const rDial = rChamber - 0.005 * S;
  const rPlaque = clockDiameter * 0.635;
  const plaqueD = hasWallPlaque ? 0.036 * S : 0;
  const zDrumBase = hasWallPlaque ? plaqueD - 0.008 * S : 0.006 * S;
  const flangeThick = 0.018 * S;
  const drumD = 0.114 * S;
  const zDrumFront = zDrumBase + drumD;
  const dialFloorZ = zDrumBase + 0.056 * S;
  const zDialFront = dialFloorZ + 0.006 * S;
  const zHour = zDialFront + 0.013 * S;
  const zMinute = zDialFront + 0.021 * S;
  const rBezelOuter = rDrumFront + 0.016 * S;
  const rBezelInner = rChamber - 0.004 * S;
  const bezelD = 0.028 * S;
  const hingeX = -(rBezelOuter + 0.007 * S);
  const hingeZ = zDrumFront;
  const rGlass = rBezelInner + 0.006 * S;
  const bellCrownY = rDrumFront + 0.148 * S;
  const bellTopY = bellCrownY + 0.022 * S;

  const L = strictLayout({
    S, clockDiameter, rFlange, rDrumBack, rDrumFront, rChamber, rDial,
    rPlaque, plaqueD, zDrumBase, flangeThick, drumD, zDrumFront,
    dialFloorZ, zDialFront, zHour, zMinute,
    rBezelOuter, rBezelInner, bezelD, hingeX, hingeZ, rGlass,
    bellCrownY, bellTopY, hasWallPlaque, hasTopBell
  });

  const matWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matDarkMetal = makeMat('mat_clock_dark_metal', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matDialBase = makeMat('mat_clock_dial_base', 'primary_surface', {
    color: pal.dial,
    roughness: 0.44,
    metalness: 0.04
  });
  const matRope = makeMat('mat_clock_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D4EEFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;

    ctx2d.fillStyle = pal.dial;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B241C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = rad * (isHour ? 0.84 : 0.88);
      const r1 = rad * 0.935;
      ctx2d.strokeStyle = isHour ? '#1E1A15' : '#52493D';
      ctx2d.lineWidth = isHour ? 4.5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#1E1A15';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nx = cx + Math.cos(ang) * rad * 0.72;
      const ny = cy + Math.sin(ang) * rad * 0.72;
      ctx2d.fillText(numerals[i], nx, ny, 62);
    }

    ctx2d.strokeStyle = '#B87E2E';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.52, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const tipR = i % 2 === 0 ? rad * 0.34 : rad * 0.22;
      const sideR = rad * 0.08;
      ctx2d.fillStyle = i % 2 === 0 ? '#9E3229' : '#2F4858';
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * tipR, cy + Math.sin(ang) * tipR);
      ctx2d.lineTo(cx + Math.cos(ang + 0.35) * sideR, cy + Math.sin(ang + 0.35) * sideR);
      ctx2d.lineTo(cx, cy);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#3B3024';
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('SHIP BELL', cx, cy - rad * 0.36, 130);
    ctx2d.font = 'bold 14px Georgia, serif';
    ctx2d.fillText('CHRONOMETER', cx, cy + rad * 0.39, 140);

    for (const wx of [-0.26, 0.26]) {
      ctx2d.fillStyle = '#2B241C';
      ctx2d.beginPath();
      ctx2d.arc(cx + wx * rad, cy + 0.16 * rad, 8, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#C9973E';
      ctx2d.lineWidth = 2.5;
      ctx2d.stroke();
    }
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.38,
    metalness: 0.05,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.metal);
    if (matByName.mat_clock_dark_metal) matByName.mat_clock_dark_metal.color.set(p.dark);
    if (matByName.mat_clock_dial_base) matByName.mat_clock_dial_base.color.set(p.dial);
    if (matByName.mat_clock_rope) matByName.mat_clock_rope.color.set(p.rope);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clock_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_clock_glow, gHex, 1.4);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_clock_dial_decal, gHex, 0.55);
    }
  });

  const segMain = lodSeg(32, 18);
  const segSmall = lodSeg(14, 8);

  if (L.hasWallPlaque) {
    const plaqueGeo = makeLatheProfile([
      [0, 0],
      [L.rPlaque, 0],
      [L.rPlaque, L.plaqueD * 0.42],
      [L.rPlaque - 0.012 * S, L.plaqueD * 0.65],
      [L.rPlaque - 0.018 * S, L.plaqueD * 0.88],
      [L.rPlaque - 0.028 * S, L.plaqueD],
      [0, L.plaqueD]
    ], segMain, null, 38);
    const plaqueMesh = markNamedPart(makeMesh('clock_wall_plaque', plaqueGeo, matWood));
    plaqueMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const screwGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0],
      [0.011 * S, 0.008 * S],
      [0.006 * S, 0.013 * S],
      [0, 0.014 * S]
    ], segSmall);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const rScr = L.rPlaque - 0.038 * S;
      const scr = makeMesh(`clock_plaque_screw_${i + 1}`, screwGeo, matBrass);
      scr.rotation.x = Math.PI * 0.5;
      scr.position.set(Math.cos(ang) * rScr, Math.sin(ang) * rScr, L.plaqueD - 0.004 * S);
      animGroup.add(scr);
    }
    screwGeo.dispose();

    const plateW = 0.13 * S;
    const plateH = 0.032 * S;
    const plateD = 0.010 * S;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.004 * S, 1, 2.8));
    const plateMesh = markNamedPart(makeMesh('clock_nameplate_frame', plateGeo, matBrass));
    plateMesh.position.set(0, -(L.rFlange + (L.rPlaque - L.rFlange) * 0.42), L.plaqueD + plateD * 0.35);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const matPlateDecal = makeCanvasDecal('mat_clock_nameplate_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3A2814';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#F5D68E';
      ctx2d.font = 'bold 24px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('S.S. MARINER 1894', w * 0.5, h * 0.5, w - 28);
    }, { width: 256, height: 64, roughness: 0.32, metalness: 0.30 });
    mountSurfaceDecal('clock_nameplate_decal', plateMesh, matPlateDecal, [plateW * 0.86, plateH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  const drumGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeThick * 0.82],
    [L.rFlange - 0.006 * S, L.flangeThick],
    [L.rDrumBack, L.flangeThick],
    [L.rDrumFront + 0.008 * S, L.drumD - 0.014 * S],
    [L.rDrumFront, L.drumD],
    [L.rChamber, L.drumD],
    [L.rChamber, L.dialFloorZ - L.zDrumBase],
    [0, L.dialFloorZ - L.zDrumBase]
  ], segMain, null, 36);
  const drumMesh = markNamedPart(makeMesh('clock_drum_case', drumGeo, matBrass));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, 0, L.zDrumBase);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.012 * S, 0.005 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('clock_rear_plate', rearPlateGeo, matDarkMetal));
  rearPlate.position.set(0, 0, 0.005 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.010 * S],
    [0.007 * S, 0.015 * S],
    [0, 0.016 * S]
  ], 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rBolt = (L.rFlange + L.rDrumBack) * 0.5;
    const bolt = makeMesh(`clock_flange_bolt_${i + 1}`, boltGeo, matDarkMetal);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(Math.cos(ang) * rBolt, Math.sin(ang) * rBolt, L.zDrumBase + L.flangeThick - 0.004 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const dialDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.010 * S],
    [0, 0.010 * S]
  ], segMain);
  const dialDiscMesh = markNamedPart(makeMesh('clock_dial_disc', dialDiscGeo, matDialBase));
  dialDiscMesh.rotation.x = Math.PI * 0.5;
  dialDiscMesh.position.set(0, 0, L.dialFloorZ - 0.004 * S);
  animGroup.add(dialDiscMesh);
  dialDiscGeo.dispose();

  mountSurfaceDecal('clock_dial_decal', dialDiscMesh, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, 0, L.zHour], {
    role: 'clock_hand_hour',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, 0.96] });
  const hourLen = L.rDial * 0.56;
  const hourGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.009 * S, -0.022 * S],
    [0.009 * S, -0.022 * S],
    [0.007 * S, hourLen * 0.58],
    [0.016 * S, hourLen * 0.72],
    [0, hourLen],
    [-0.016 * S, hourLen * 0.72],
    [-0.007 * S, hourLen * 0.58]
  ], 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  const hourMesh = markNamedPart(makeMesh('clock_hour_hand', hourGeo, matDarkMetal));
  hourOffset.add(hourMesh);
  hourGeo.dispose();

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, 0, L.zMinute], {
    role: 'clock_hand_minute',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, -1.04] });
  const minLen = L.rDial * 0.79;
  const minGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.007 * S, -0.032 * S],
    [0.007 * S, -0.032 * S],
    [0.0055 * S, minLen * 0.72],
    [0.012 * S, minLen * 0.82],
    [0, minLen],
    [-0.012 * S, minLen * 0.82],
    [-0.0055 * S, minLen * 0.72]
  ], 0.0045 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }));
  const minMesh = markNamedPart(makeMesh('clock_minute_hand', minGeo, matDarkMetal));
  minuteOffset.add(minMesh);
  minGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.022 * S],
    [0.017 * S, 0.026 * S],
    [0.011 * S, 0.033 * S],
    [0, 0.035 * S]
  ], segSmall);
  const capMesh = markNamedPart(makeMesh('clock_center_cap', capGeo, matBrass));
  capMesh.rotation.x = Math.PI * 0.5;
  capMesh.position.set(0, 0, L.zDialFront - 0.004 * S);
  animGroup.add(capMesh);
  capGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.022 * S],
    [0, 0.022 * S]
  ], segSmall);
  for (const [kTag, ky] of [['top', 0.024 * S], ['bot', -0.046 * S]]) {
    const kn = makeMesh(`clock_hinge_knuckle_${kTag}`, knuckleGeo, matBrass);
    kn.position.set(L.hingeX, ky, L.hingeZ - 0.004 * S);
    animGroup.add(kn);
  }
  const hingePinGeo = makeLatheProfile([
    [0, 0],
    [0.008 * S, 0],
    [0.008 * S, 0.106 * S],
    [0.012 * S, 0.112 * S],
    [0, 0.116 * S]
  ], segSmall);
  const hingePin = makeMesh('clock_hinge_pin', hingePinGeo, matDarkMetal);
  hingePin.position.set(L.hingeX, -0.056 * S, L.hingeZ - 0.004 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, 0, L.hingeZ], {
    role: 'bezel_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const midKnuckle = makeMesh('clock_hinge_knuckle_mid', knuckleGeo, matBrass);
  midKnuckle.position.set(0, -0.011 * S, -0.004 * S);
  doorOffset.add(midKnuckle);
  knuckleGeo.dispose();

  const bezelCenterX = -L.hingeX;
  const bezelGeo = makeLatheProfile([
    [L.rBezelInner, 0],
    [L.rBezelOuter, 0],
    [L.rBezelOuter, L.bezelD * 0.55],
    [L.rBezelOuter - 0.010 * S, L.bezelD],
    [L.rBezelInner + 0.008 * S, L.bezelD],
    [L.rBezelInner, L.bezelD * 0.72],
    [L.rBezelInner, 0]
  ], segMain, null, 34);
  const bezelMesh = markNamedPart(makeMesh('clock_bezel_ring', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(bezelCenterX, 0, -0.004 * S);
  doorOffset.add(bezelMesh);
  bezelGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rGlass, 0.006 * S],
    [L.rGlass, 0.014 * S],
    [L.rGlass * 0.65, 0.022 * S],
    [0, 0.026 * S]
  ], segMain);
  const glassMesh = markNamedPart(makeMesh('clock_glass_lens', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(bezelCenterX, 0, 0.002 * S);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  const lugDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const lugDoor = makeMesh('clock_latch_lug_door', lugDoorGeo, matBrass);
  lugDoor.position.set(bezelCenterX + L.rBezelOuter + 0.008 * S, 0, L.bezelD * 0.42);
  doorOffset.add(lugDoor);
  lugDoorGeo.dispose();

  const lugDrumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.048 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const lugDrum = makeMesh('clock_latch_lug_drum', lugDrumGeo, matBrass);
  lugDrum.position.set(L.rBezelOuter + 0.008 * S, 0, L.zDrumFront - 0.016 * S);
  animGroup.add(lugDrum);
  lugDrumGeo.dispose();

  const thumbGeo = makeLatheProfile([
    [0, 0],
    [0.008 * S, 0],
    [0.008 * S, 0.022 * S],
    [0.020 * S, 0.024 * S],
    [0.020 * S, 0.036 * S],
    [0.014 * S, 0.040 * S],
    [0, 0.041 * S]
  ], segSmall);
  const thumbScrew = markNamedPart(makeMesh('clock_latch_thumbscrew', thumbGeo, matDarkMetal));
  thumbScrew.rotation.x = Math.PI * 0.5;
  thumbScrew.position.set(L.rBezelOuter + 0.014 * S, 0, L.zDrumFront - 0.010 * S);
  animGroup.add(thumbScrew);
  thumbGeo.dispose();

  const indBezelGeo = makeLatheProfile([
    [0, 0],
    [0.019 * S, 0],
    [0.019 * S, 0.012 * S],
    [0.013 * S, 0.016 * S],
    [0, 0.016 * S]
  ], segSmall);
  const indBezel = makeMesh('clock_indicator_bezel', indBezelGeo, matBrass);
  indBezel.rotation.x = Math.PI * 0.5;
  indBezel.position.set(bezelCenterX, -(L.rBezelInner + (L.rBezelOuter - L.rBezelInner) * 0.5), L.bezelD - 0.006 * S);
  doorOffset.add(indBezel);
  indBezelGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const jewelMesh = markNamedPart(makeMesh('clock_indicator_jewel', jewelGeo, matGlow, false));
  jewelMesh.position.set(bezelCenterX, -(L.rBezelInner + (L.rBezelOuter - L.rBezelInner) * 0.5), L.bezelD + 0.012 * S);
  doorOffset.add(jewelMesh);
  jewelGeo.dispose();

  if (L.hasTopBell) {
    const zBell = L.zDrumBase + L.drumD * 0.46;
    for (const sx of [-1, 1]) {
      const archGeo = makeTaperedTube([
        [sx * 0.068 * S, L.rDrumFront - 0.014 * S, zBell],
        [sx * 0.072 * S, L.rDrumFront + 0.062 * S, zBell],
        [sx * 0.042 * S, L.bellCrownY - 0.006 * S, zBell],
        [0, L.bellCrownY, zBell]
      ], [0.012 * S, 0.010 * S, 0.010 * S, 0.012 * S], 14, 8);
      const archMesh = makeMesh(`clock_bell_bracket_${sx > 0 ? 'l' : 'r'}`, archGeo, matDarkMetal);
      animGroup.add(archMesh);
      archGeo.dispose();
    }

    const crownGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.024 * S, 0.016 * S],
      [0.012 * S, 0.024 * S],
      [0, 0.026 * S]
    ], segSmall);
    const crownMesh = makeMesh('clock_bell_crown', crownGeo, matBrass);
    crownMesh.position.set(0, L.bellCrownY - 0.004 * S, zBell);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const bellH = 0.095 * S;
    const bellGeo = makeLatheProfile([
      [0, bellH],
      [0.024 * S, bellH],
      [0.032 * S, bellH * 0.72],
      [0.044 * S, bellH * 0.34],
      [0.062 * S, 0.008 * S],
      [0.066 * S, 0],
      [0.056 * S, 0],
      [0.038 * S, bellH * 0.36],
      [0.020 * S, bellH * 0.80],
      [0, bellH * 0.84]
    ], segMain, null, 34);
    const bellMesh = markNamedPart(makeMesh('clock_bell_body', bellGeo, matBrass));
    bellMesh.position.set(0, L.bellCrownY - bellH - 0.004 * S, zBell);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const clapperGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0.012 * S],
      [0.014 * S, 0.022 * S],
      [0.005 * S, 0.032 * S],
      [0.005 * S, 0.072 * S],
      [0, 0.074 * S]
    ], segSmall);
    const clapperMesh = makeMesh('clock_bell_clapper', clapperGeo, matDarkMetal);
    clapperMesh.position.set(0, L.bellCrownY - bellH - 0.022 * S, zBell);
    animGroup.add(clapperMesh);
    clapperGeo.dispose();

    const lanyardGeo = makeTaperedTube([
      [0, L.bellCrownY - bellH - 0.016 * S, zBell],
      [0.018 * S, L.bellCrownY - bellH - 0.032 * S, zBell + 0.022 * S],
      [0.038 * S, L.bellCrownY - bellH - 0.052 * S, zBell + 0.034 * S]
    ], [0.005 * S, 0.006 * S, 0.011 * S], 10, 7);
    const lanyardMesh = makeMesh('clock_bell_lanyard', lanyardGeo, matRope);
    animGroup.add(lanyardMesh);
    lanyardGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, 0, L.zDialFront + 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasTopBell ? L.bellTopY : L.rDrumFront, L.zDrumBase + L.drumD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_ship_clock_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}