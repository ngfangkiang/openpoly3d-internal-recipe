// Asset: station_wall_clock | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Grand railway station wall clock with recessed backlit dial, 3D rotary hands, gooseneck lamp & platform plaque.
export const meta = {
  id: 'station_wall_clock',
  name: 'Station Wall Clock',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'time_display', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['station', 'railway', 'clock', 'wall', 'signage', 'vintage', 'transit'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear mounting plane flush against wall surface (+Z outward normal)',
    top_stack: 'Top crown anchor above clock drum or lamp hood for small props or pigeons',
    vfx_status: 'Front dial center anchor for chime rings or glowing status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_brass',
      options: ['grand_brass', 'metro_slate', 'heritage_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.48,
      max: 0.86,
      step: 0.02
    },
    hasTopLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStationPlaque: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Grand Central Brass',
      values: { colorway: 'grand_brass', accentColor: '', dialDiameter: 0.64, hasTopLantern: true, hasStationPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro Dial',
      values: { colorway: 'metro_slate', accentColor: '', dialDiameter: 0.48, hasTopLantern: false, hasStationPlaque: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Concourse Master',
      values: { colorway: 'heritage_green', accentColor: '', dialDiameter: 0.84, hasTopLantern: true, hasStationPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Platform Lamp',
      values: { colorway: 'metro_slate', accentColor: '#FF9E2C', dialDiameter: 0.68, hasTopLantern: true, hasStationPlaque: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Plaque Clock',
      values: { colorway: 'heritage_green', accentColor: '#00E5FF', dialDiameter: 0.60, hasTopLantern: false, hasStationPlaque: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'railway_platform_bench',
    'station_departure_board',
    'vintage_ticket_booth',
    'cast_iron_platform_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_brass', 'metro_slate', 'heritage_green'], 'grand_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialDiameter = clamp(options.dialDiameter, 0.48, 0.86, 0.64);
  const hasTopLantern = options.hasTopLantern !== undefined ? Boolean(options.hasTopLantern) : true;
  const hasStationPlaque = options.hasStationPlaque !== undefined ? Boolean(options.hasStationPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dialDiameter, hasTopLantern, hasStationPlaque, nightMode, scale: scaleVal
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
    grand_brass:    { casing: '#343A44', brass: '#D4A24C', iron: '#2A3038', plinth: '#6E4726', secHand: '#C93B4B', bulb: '#FF9E2C', dialGlow: '#FFE3B0' },
    metro_slate:    { casing: '#475261', brass: '#B8C4D0', iron: '#282E36', plinth: '#3B424D', secHand: '#E04353', bulb: '#FFD08A', dialGlow: '#D8F1FF' },
    heritage_green: { casing: '#295744', brass: '#DCAA4E', iron: '#26332D', plinth: '#5C3A21', secHand: '#C93B4B', bulb: '#FFAE42', dialGlow: '#FFE8BA' }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_brass;
  const bulbHex = resolveHex(accentColor, pal.bulb);
  const dialGlowHex = resolveHex(accentColor, pal.dialGlow);

  const S = scaleVal;
  const rDial = dialDiameter * 0.5 * S;
  const rDrum = rDial + 0.048 * S;
  const plinthD = 0.036 * S;
  const plinthW = rDrum * 1.18;
  const plinthH = rDrum * 1.46;
  const bracketSpanZ = 0.074 * S;
  const drumBackZ = plinthD + bracketSpanZ;
  const drumDepth = 0.148 * S;
  const drumFrontZ = drumBackZ + drumDepth;
  const dialFloorZ = drumBackZ + drumDepth * 0.70;
  const dialBackingThick = 0.008 * S;
  const dialFaceZ = dialFloorZ + dialBackingThick;
  const hourHandZ = dialFaceZ + 0.011 * S;
  const minuteHandZ = dialFaceZ + 0.019 * S;
  const secondHandZ = dialFaceZ + 0.026 * S;
  const plaqueW = rDrum * 1.44;
  const plaqueH = 0.165 * S;
  const plaqueD = 0.042 * S;
  const plaqueCenterY = -rDrum - 0.068 * S - plaqueH * 0.5;
  const plaqueCenterZ = drumBackZ + drumDepth * 0.52;

  const L = strictLayout({
    S, rDial, rDrum, plinthD, plinthW, plinthH, bracketSpanZ,
    drumBackZ, drumDepth, drumFrontZ, dialFloorZ, dialBackingThick, dialFaceZ,
    hourHandZ, minuteHandZ, secondHandZ,
    plaqueW, plaqueH, plaqueD, plaqueCenterY, plaqueCenterZ,
    hasTopLantern, hasStationPlaque
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matCasing = makeMat('mat_clock_casing', 'primary_surface', {
    color: pal.casing, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.40,
    aoAxis: 'radial_y', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.18
  });
  const matIron = makeMat('mat_clock_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.56, metalness: 0.46, hdrMetalness: 0.76,
    microTexture: true, microKind: 'metal', normalScale: 0.24
  });
  const matPlinth = makeMat('mat_clock_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.30
  });
  const matSecHand = makeMat('mat_clock_hand_sec', 'cloth_accent', {
    color: pal.secHand, roughness: 0.34, metalness: 0.08
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_clock_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.06,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.18,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rOuter * 0.08, cx, cy, rOuter);
    grad.addColorStop(0, '#FFFBF0');
    grad.addColorStop(0.84, '#F5EBD6');
    grad.addColorStop(1, '#DFCFAF');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#232830';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const isQuarter = i % 15 === 0;
      const r0 = isHour ? rOuter * (isQuarter ? 0.67 : 0.72) : rOuter * 0.85;
      const r1 = rOuter * 0.92;
      ctx2d.strokeStyle = '#1E232B';
      ctx2d.lineWidth = isQuarter ? 12 : isHour ? 8 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#252B33';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('GRAND STATION', cx, cy - rOuter * 0.34, rOuter * 1.05);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#7A5B2A';
    ctx2d.fillText('CENTRAL CHRONO', cx, cy + rOuter * 0.42, rOuter * 0.95);

    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.30, metalness: 0.04,
    emissive: dialGlowHex, emissiveIntensity: nightMode ? 0.62 : 0.04,
    dayEmissive: dialGlowHex, dayEmissiveIntensity: 0.04,
    nightEmissive: dialGlowHex, nightEmissiveIntensity: 0.62,
    nightUseAccent: false
  });

  const matPlaqueDecal = makeCanvasDecal('mat_clock_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('PLATFORM 1', w * 0.5, h * 0.52, w - 36);
  }, {
    width: 256, height: 96, transparent: false,
    roughness: 0.38, metalness: 0.06,
    emissive: dialGlowHex, emissiveIntensity: nightMode ? 0.42 : 0.03,
    dayEmissive: dialGlowHex, dayEmissiveIntensity: 0.03,
    nightEmissive: dialGlowHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_brass;
    const bHex = rHex(applied.accentColor, p.bulb);
    const dHex = rHex(applied.accentColor, p.dialGlow);
    if (matByName.mat_clock_casing) matByName.mat_clock_casing.color.set(p.casing);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_plinth) matByName.mat_clock_plinth.color.set(p.plinth);
    if (matByName.mat_clock_hand_sec) matByName.mat_clock_hand_sec.color.set(p.secHand);
    if (matByName.mat_clock_bulb) {
      matByName.mat_clock_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_clock_bulb, bHex, 0.18);
      setNightEmissive(matByName.mat_clock_bulb, bHex, 1.55);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, dHex, 0.04);
      setNightEmissive(matByName.mat_clock_dial_decal, dHex, 0.62);
    }
    if (matByName.mat_clock_plaque_decal) {
      setDayEmissive(matByName.mat_clock_plaque_decal, dHex, 0.03);
      setNightEmissive(matByName.mat_clock_plaque_decal, dHex, 0.42);
    }
  });

  // 1. Wall mounting backplate, stepped iron frame, bolts & standoff struts
  const wallFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.036 * S, L.plinthH + 0.036 * S, L.plinthD * 0.62, 0.014 * S, 2, smoothVal));
  const wallFrame = markNamedPart(makeMesh('clock_wall_frame', wallFrameGeo, matIron));
  wallFrame.position.set(0, 0, L.plinthD * 0.31);
  animGroup.add(wallFrame);
  wallFrameGeo.dispose();

  const wallPlinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, smoothVal);
  const wallPlinth = markNamedPart(makeMesh('clock_wall_plinth', wallPlinthGeo, matPlinth));
  wallPlinth.position.set(0, 0, L.plinthD * 0.5);
  animGroup.add(wallPlinth);
  wallPlinthGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.39), sy * (L.plinthH * 0.41), L.plinthD + 0.004 * S);
      bolt.scale.set(1, 1, 0.65);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.082 * S, 0.022 * S],
    [0.060 * S, 0.038 * S],
    [0.056 * S, L.bracketSpanZ + 0.016 * S],
    [0.078 * S, L.bracketSpanZ + 0.028 * S],
    [0, L.bracketSpanZ + 0.028 * S]
  ], lodSeg(18, 12));
  const hubMesh = markNamedPart(makeMesh('clock_mount_hub', hubGeo, matIron));
  hubMesh.rotation.x = Math.PI * 0.5;
  hubMesh.position.set(0, 0, L.plinthD - 0.008 * S);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const strutOff = L.rDrum * 0.52;
  for (const [tag, x0, y0, x1, y1] of [
    ['t', 0, strutOff * 1.12, 0, strutOff * 0.92],
    ['b', 0, -strutOff * 1.12, 0, -strutOff * 0.92],
    ['l', strutOff * 0.88, 0, strutOff * 0.78, 0],
    ['r', -strutOff * 0.88, 0, -strutOff * 0.78, 0]
  ]) {
    makeStrutBetween(
      `clock_standoff_${tag}`,
      [x0, y0, L.plinthD * 0.6],
      [x1, y1, L.drumBackZ + 0.016 * S],
      [0.018 * S, 0.014 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
    );
  }

  for (const sy of [-1, 1]) {
    const scrollGeo = makeTaperedTube([
      [0, sy * (L.plinthH * 0.42), L.plinthD * 0.65],
      [0, sy * (L.rDrum * 0.94), L.plinthD + L.bracketSpanZ * 0.58],
      [0, sy * (L.rDrum * 0.84), L.drumBackZ + 0.024 * S]
    ], [0.016 * S, 0.013 * S, 0.011 * S], 12, 8, { profile: 'rect', aspect: 1.4, normalHint: [1, 0, 0] });
    const scrollMesh = makeMesh(`clock_scroll_brace_${sy > 0 ? 't' : 'b'}`, scrollGeo, matBrass);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }

  // Asymmetric braided power conduit (upper-left rear detail)
  const conduitGeo = makeTaperedTube([
    [L.plinthW * 0.34, L.plinthH * 0.28, L.plinthD * 0.65],
    [L.rDrum * 0.56, L.rDrum * 0.44, L.plinthD + L.bracketSpanZ * 0.62],
    [L.rDrum * 0.48, L.rDrum * 0.32, L.drumBackZ + 0.018 * S]
  ], 0.011 * S, 12, 8);
  const conduitMesh = makeMesh('clock_power_conduit', conduitGeo, matIron);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 2. Main watertight clock drum with recessed dial cavity & brass bezel
  const drumGeo = makeLatheProfile([
    [0, 0],
    [L.rDrum * 0.85, 0],
    [L.rDrum * 0.95, L.drumDepth * 0.09],
    [L.rDrum, L.drumDepth * 0.22],
    [L.rDrum, L.drumDepth * 0.78],
    [L.rDrum * 1.032, L.drumDepth * 0.88],
    [L.rDrum * 1.032, L.drumDepth * 0.97],
    [L.rDial * 0.995, L.drumDepth],
    [L.rDial * 0.965, L.drumDepth * 0.70],
    [0, L.drumDepth * 0.70]
  ], lodSeg(36, 20));
  const drumMesh = markNamedPart(makeMesh('clock_drum_body', drumGeo, matCasing));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, 0, L.drumBackZ);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const eqBandGeo = new THREE.TorusGeometry(L.rDrum + 0.004 * S, 0.011 * S, 8, lodSeg(36, 20));
  const eqBand = markNamedPart(makeMesh('clock_equatorial_band', eqBandGeo, matBrass));
  eqBand.position.set(0, 0, L.drumBackZ + L.drumDepth * 0.48);
  animGroup.add(eqBand);
  eqBandGeo.dispose();

  const bezelRingGeo = new THREE.TorusGeometry(L.rDial + 0.032 * S, 0.019 * S, 10, lodSeg(36, 20));
  const bezelRing = markNamedPart(makeMesh('clock_front_bezel', bezelRingGeo, matBrass));
  bezelRing.position.set(0, 0, L.drumFrontZ - 0.008 * S);
  animGroup.add(bezelRing);
  bezelRingGeo.dispose();

  const bezelRivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rPos = L.rDial + 0.032 * S;
    const rv = makeMesh(`bezel_rivet_${i + 1}`, bezelRivetGeo, matIron);
    rv.position.set(Math.cos(ang) * rPos, Math.sin(ang) * rPos, L.drumFrontZ + 0.006 * S);
    animGroup.add(rv);
  }
  bezelRivetGeo.dispose();

  // Rear service hatch (back_34 detail) + right-side brass sync crown (asymmetric focal accent)
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDrum * 0.52, L.rDrum * 0.42, 0.020 * S, 0.008 * S, 1, 2.8));
  const hatchMesh = markNamedPart(makeMesh('clock_rear_hatch', hatchGeo, matBrass));
  hatchMesh.position.set(0, -L.rDrum * 0.14, L.drumBackZ - 0.006 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.016 * S],
    [0.014 * S, 0.020 * S],
    [0.014 * S, 0.034 * S],
    [0.028 * S, 0.038 * S],
    [0.028 * S, 0.056 * S],
    [0.018 * S, 0.062 * S],
    [0, 0.062 * S]
  ], lodSeg(14, 10));
  const crownMesh = markNamedPart(makeMesh('clock_sync_crown', crownGeo, matBrass));
  crownMesh.rotation.z = -Math.PI * 0.5;
  crownMesh.position.set(L.rDrum - 0.012 * S, 0, L.drumBackZ + L.drumDepth * 0.48);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // 3. Recessed dial backing disc & 512px circular dial decal
  const rDialBacking = L.rDial * 0.955;
  const dialBackingGeo = makeLatheProfile([
    [0, 0],
    [rDialBacking, 0],
    [rDialBacking, L.dialBackingThick],
    [0, L.dialBackingThick]
  ], lodSeg(32, 18));
  const dialBacking = markNamedPart(makeMesh('clock_dial_backing', dialBackingGeo, matPlinth));
  dialBacking.rotation.x = Math.PI * 0.5;
  dialBacking.position.set(0, 0, L.dialFloorZ);
  animGroup.add(dialBacking);
  dialBackingGeo.dispose();

  const dialDecalSize = rDialBacking * 1.82;
  mountSurfaceDecal('clock_dial_face_decal', dialBacking, matDialDecal, [dialDecalSize, dialDecalSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Zeroed rotary clock hand pivots (10:10:25 horological hero pose sunk in offset groups)
  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, 0, L.hourHandZ], {
    role: 'clock_hand_hour',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, 0.96] });
  const hourLen = L.rDial * 0.54;
  const hourGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016 * S, -0.055 * S],
    [0.016 * S, -0.055 * S],
    [0.020 * S, hourLen * 0.72],
    [0, hourLen],
    [-0.020 * S, hourLen * 0.72]
  ], 0.005 * S, 0.0014 * S, { axis: 'z', bevelSegments: 1 }));
  const hourMesh = markNamedPart(makeMesh('clock_hand_hour', hourGeo, matIron, false));
  hourOffset.add(hourMesh);
  hourGeo.dispose();

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, 0, L.minuteHandZ], {
    role: 'clock_hand_minute',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, -1.047] });
  const minLen = L.rDial * 0.78;
  const minGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.012 * S, -0.068 * S],
    [0.012 * S, -0.068 * S],
    [0.014 * S, minLen * 0.80],
    [0, minLen],
    [-0.014 * S, minLen * 0.80]
  ], 0.0045 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }));
  const minMesh = markNamedPart(makeMesh('clock_hand_minute', minGeo, matIron, false));
  minuteOffset.add(minMesh);
  minGeo.dispose();

  const secondPivot = markNamedPart(mountPivotAtLocal('second_hand_pivot', animGroup, [0, 0, L.secondHandZ], {
    role: 'clock_hand_second',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 1.0, spinAxis: 'z' }
  }));
  const secondOffset = makeOffsetGroup(secondPivot, 'second_hand_offset', { rot: [0, 0, -2.618] });
  const secLen = L.rDial * 0.72;
  const secNeedleGeo = makeRoundedBox(0.007 * S, secLen + 0.085 * S, 0.0035 * S, 0.0015 * S, 1, 2.4);
  const secNeedle = markNamedPart(makeMesh('clock_hand_second', secNeedleGeo, matSecHand, false));
  secNeedle.position.set(0, (secLen - 0.085 * S) * 0.5, 0);
  secondOffset.add(secNeedle);
  secNeedleGeo.dispose();

  const secPaddleGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.004 * S], [0, 0.004 * S]
  ], 14);
  const secPaddle = makeMesh('clock_hand_second_paddle', secPaddleGeo, matSecHand, false);
  secPaddle.rotation.x = Math.PI * 0.5;
  secPaddle.position.set(0, secLen - 0.012 * S, -0.002 * S);
  secondOffset.add(secPaddle);
  secPaddleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.015 * S, 0.028 * S], [0, 0.031 * S]
  ], 14);
  const centerCap = markNamedPart(makeMesh('clock_center_cap', capGeo, matBrass, false));
  centerCap.rotation.x = Math.PI * 0.5;
  centerCap.position.set(0, 0, L.dialFaceZ + 0.002 * S);
  animGroup.add(centerCap);
  capGeo.dispose();

  // Protective domed glass lens
  const rLens = L.rDial * 0.985;
  const lensGeo = makeLatheProfile([
    [0, 0.017 * S],
    [rLens * 0.45, 0.014 * S],
    [rLens * 0.80, 0.007 * S],
    [rLens, 0],
    [rLens, -0.004 * S],
    [rLens * 0.80, 0.003 * S],
    [rLens * 0.45, 0.010 * S],
    [0, 0.013 * S]
  ], lodSeg(32, 18));
  const glassLens = markNamedPart(makeMesh('clock_glass_lens', lensGeo, matGlass, false));
  glassLens.rotation.x = Math.PI * 0.5;
  glassLens.position.set(0, 0, L.drumFrontZ - 0.003 * S);
  animGroup.add(glassLens);
  lensGeo.dispose();

  // 5. Optional Top Gooseneck Station Lantern (structure knob 1)
  let topSocketY = L.rDrum + 0.015 * S;
  let topSocketZ = L.drumBackZ + L.drumDepth * 0.5;
  if (L.hasTopLantern) {
    const neckStartY = L.plinthH * 0.42;
    const neckPeakY = L.rDrum + 0.165 * S;
    const shadeZ = L.drumFrontZ + 0.125 * S;
    const shadeTopY = L.rDrum + 0.105 * S;
    topSocketY = neckPeakY + 0.022 * S;
    topSocketZ = L.drumBackZ + L.drumDepth * 0.65;

    const neckCollarGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.026 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const neckCollar = makeMesh('lantern_wall_collar', neckCollarGeo, matBrass);
    neckCollar.rotation.x = Math.PI * 0.5;
    neckCollar.position.set(0, neckStartY, L.plinthD - 0.006 * S);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const gooseGeo = makeTaperedTube([
      [0, neckStartY, L.plinthD * 0.6],
      [0, L.rDrum + 0.11 * S, L.plinthD + L.bracketSpanZ * 0.7],
      [0, neckPeakY, L.drumBackZ + L.drumDepth * 0.58],
      [0, neckPeakY - 0.015 * S, shadeZ - 0.02 * S],
      [0, shadeTopY - 0.010 * S, shadeZ]
    ], [0.018 * S, 0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S], 18, 10);
    const gooseMesh = markNamedPart(makeMesh('clock_lantern_neck', gooseGeo, matIron));
    animGroup.add(gooseMesh);
    gooseGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, 0.072 * S],
      [0.024 * S, 0.072 * S],
      [0.032 * S, 0.052 * S],
      [0.095 * S, 0.014 * S],
      [0.108 * S, 0],
      [0.096 * S, 0],
      [0.082 * S, 0.014 * S],
      [0.022 * S, 0.048 * S],
      [0, 0.048 * S]
    ], lodSeg(22, 14));
    const shadeMesh = markNamedPart(makeMesh('clock_lantern_shade', shadeGeo, matCasing));
    shadeMesh.position.set(0, shadeTopY - 0.062 * S, shadeZ);
    shadeMesh.rotation.x = 0.28;
    animGroup.add(shadeMesh);
    shadeGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.030 * S, 12, 10);
    const bulbMesh = markNamedPart(makeMesh('clock_lantern_bulb', bulbGeo, matBulb, false));
    bulbMesh.position.set(0, shadeTopY - 0.056 * S, shadeZ - 0.008 * S);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();
  }

  // 6. Optional Suspended Station Platform Plaque (structure knob 2)
  if (L.hasStationPlaque) {
    const plaqueGeo = makeRecessedPanel(L.plaqueW, L.plaqueH, L.plaqueD, 0.018 * S, 0.012 * S, 0.007 * S, { face: '+z' });
    const plaqueMesh = markNamedPart(makeMesh('clock_station_plaque', plaqueGeo, matCasing));
    plaqueMesh.position.set(0, L.plaqueCenterY, L.plaqueCenterZ);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('clock_plaque_text_decal', plaqueMesh, matPlaqueDecal, [L.plaqueW - 0.044 * S, L.plaqueH - 0.042 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.012 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const plaqueTopY = L.plaqueCenterY + L.plaqueH * 0.5;
    const collarGeo = new THREE.TorusGeometry(0.014 * S, 0.005 * S, 8, 12);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const rx = sx * L.plaqueW * 0.34;
      makeStrutBetween(
        `plaque_hanger_${side}`,
        [rx, -L.rDrum * 0.88, L.plaqueCenterZ],
        [rx, plaqueTopY - 0.010 * S, L.plaqueCenterZ],
        0.009 * S,
        matBrass,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
      const cTop = makeMesh(`plaque_collar_top_${side}`, collarGeo, matBrass);
      cTop.rotation.x = Math.PI * 0.5;
      cTop.position.set(rx, -L.rDrum + 0.004 * S, L.plaqueCenterZ);
      animGroup.add(cTop);

      const cBot = makeMesh(`plaque_collar_bot_${side}`, collarGeo, matBrass);
      cBot.rotation.x = Math.PI * 0.5;
      cBot.position.set(rx, plaqueTopY + 0.004 * S, L.plaqueCenterZ);
      animGroup.add(cBot);
    }
    collarGeo.dispose();

    const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.42, L.plaqueH * 0.44, 0.010 * S, 0.003 * S, 1, 2.6));
    const rearBadge = makeMesh('plaque_rear_badge', rearBadgeGeo, matBrass);
    rearBadge.position.set(0, L.plaqueCenterY, L.plaqueCenterZ - L.plaqueD * 0.5 - 0.002 * S);
    animGroup.add(rearBadge);
    rearBadgeGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, topSocketY, topSocketZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_status', animGroup, [0, 0, L.drumFrontZ + 0.022 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_station_wall_clock',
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