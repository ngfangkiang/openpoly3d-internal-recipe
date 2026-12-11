// Asset: industrial_wall_gauge | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted analog pressure gauge with articulated needle, front shutoff lever, siphon loop & optional warning beacon.
// Hierarchy: anim_root -> needle_pivot (Z), lever_pivot (Z); Sockets: port_a, port_b, top_stack.

export const meta = {
  id: 'industrial_wall_gauge',
  name: 'Industrial Wall Gauge',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_valve', 'pressure_readout', 'customizable_colorway'],
  sceneTags: ['gauge', 'wall', 'pressure', 'valve', 'industrial', 'retro_tech', 'dial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left manifold pipe intake flange (-X outward)',
    port_b: 'Right manifold pipe outlet flange (+X outward)',
    top_stack: 'Top center mount on gauge crown for status VFX or auxiliary indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_brass',
      options: ['industrial_brass', 'steel_hazard', 'clinical_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gaugeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.30,
      max: 0.56,
      step: 0.02
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressureLevel: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brass Boiler Gauge',
      values: { colorway: 'industrial_brass', accentColor: '', gaugeDiameter: 0.42, hasWarningBeacon: true, pressureLevel: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Dial',
      values: { colorway: 'clinical_white', accentColor: '', gaugeDiameter: 0.32, hasWarningBeacon: false, pressureLevel: 0.20, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Hazard Monitor',
      values: { colorway: 'steel_hazard', accentColor: '', gaugeDiameter: 0.54, hasWarningBeacon: true, pressureLevel: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overpressure Redline Alert',
      values: { colorway: 'steel_hazard', accentColor: '#FF3B6B', gaugeDiameter: 0.44, hasWarningBeacon: true, pressureLevel: 0.92, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Brass Utility Gauge',
      values: { colorway: 'industrial_brass', accentColor: '#00E5FF', gaugeDiameter: 0.48, hasWarningBeacon: false, pressureLevel: 0.62, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wall_junction_box',
    'industrial_pipe_valve',
    'retro_breaker_switch',
    'factory_warning_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_brass', 'steel_hazard', 'clinical_white'], 'industrial_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gaugeDiameter = clamp(options.gaugeDiameter, 0.30, 0.56, 0.42);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const pressureLevel = clamp(options.pressureLevel, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, gaugeDiameter, hasWarningBeacon, pressureLevel, nightMode, scale: scaleVal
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
    industrial_brass: {
      casing: '#3E4652',
      backplate: '#4B535F',
      bezel: '#D4A24C',
      steel: '#A8B4C2',
      copper: '#B86B3E',
      rubber: '#282C33',
      grip: '#C93B4B',
      beacon: '#FF9E2C',
      dialGlow: '#FFE6B0'
    },
    steel_hazard: {
      casing: '#343B44',
      backplate: '#525964',
      bezel: '#E2A92C',
      steel: '#B8C4D0',
      copper: '#7D8794',
      rubber: '#23272E',
      grip: '#D93B3B',
      beacon: '#FF3B6B',
      dialGlow: '#00E5FF'
    },
    clinical_white: {
      casing: '#DDE4EC',
      backplate: '#8E99A8',
      bezel: '#9AA8B8',
      steel: '#C4CFD9',
      copper: '#7B8C9E',
      rubber: '#363D47',
      grip: '#2F6FD6',
      beacon: '#00E5FF',
      dialGlow: '#D8F6FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_brass;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const dialGlowHex = resolveHex(accentColor, pal.dialGlow);

  const S = scaleVal;
  const rDrum = (gaugeDiameter * 0.5) * S;
  const rBezelOuter = rDrum * 1.06;
  const rDial = rDrum * 0.85;
  const rGlass = rDial * 0.97;
  const gasketD = 0.012 * S;
  const bpD = 0.024 * S;
  const bpFrontZ = gasketD + bpD - 0.003 * S;
  const drumBackZ = bpFrontZ - 0.010 * S;
  const drumD = 0.115 * S;
  const drumFrontZ = drumBackZ + drumD;
  const dialFaceZ = drumFrontZ - 0.004 * S;
  const needleZ = drumFrontZ + 0.012 * S;
  const glassZ = drumFrontZ + 0.024 * S;

  const manifoldW = 0.135 * S;
  const manifoldH = 0.078 * S;
  const manifoldD = 0.084 * S;
  const valveZ = drumBackZ + drumD * 0.46;
  const stemLen = 0.085 * S;
  const dialY = 0.095 * S;
  const valveY = dialY - rDrum - stemLen - manifoldH * 0.35;

  const bpW = Math.max(rDrum * 2.15, manifoldW + 0.18 * S);
  const bpTopY = dialY + rDrum * 0.94;
  const bpBotY = valveY - manifoldH * 0.72;
  const bpH = bpTopY - bpBotY;
  const bpCenterY = (bpTopY + bpBotY) * 0.5;

  const rStem = 0.024 * S;
  const rFlange = 0.038 * S;
  const flangeOutX = manifoldW * 0.5 + 0.032 * S;
  const rBeacon = 0.034 * S;
  const beaconBaseY = dialY + rDrum - 0.006 * S;
  const topSocketY = hasWarningBeacon ? beaconBaseY + 0.115 * S : dialY + rBezelOuter;
  const rBolt = 0.014 * S;
  const rRivet = 0.0095 * S;

  const L = strictLayout({
    S, rDrum, rBezelOuter, rDial, rGlass,
    gasketD, bpD, bpFrontZ, drumBackZ, drumD, drumFrontZ, dialFaceZ, needleZ, glassZ,
    manifoldW, manifoldH, manifoldD, valveZ, stemLen, dialY, valveY,
    bpW, bpH, bpTopY, bpBotY, bpCenterY,
    rStem, rFlange, flangeOutX, rBeacon, beaconBaseY, topSocketY, rBolt, rRivet,
    hasWarningBeacon
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matCasing = makeMat('mat_gauge_casing', 'primary_surface', {
    color: pal.casing, roughness: 0.46, metalness: 0.24, hdrMetalness: 0.42,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matBackplate = makeMat('mat_gauge_backplate', 'secondary_trim', {
    color: pal.backplate, roughness: 0.56, metalness: 0.32, hdrMetalness: 0.55,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBezel = makeMat('mat_gauge_bezel', 'metal_hardware', {
    color: pal.bezel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_gauge_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matCopper = makeMat('mat_gauge_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_gauge_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_gauge_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.42, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matDialBacking = makeMat('mat_gauge_dial_back', 'primary_surface', {
    color: '#F4EFE4', roughness: 0.62, metalness: 0.02
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_gauge_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;

    ctx2d.fillStyle = '#FAF5E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B313A';
    ctx2d.lineWidth = w * 0.022;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    const startDeg = 145;
    const sweepDeg = 250;
    const toRad = (deg) => (deg * Math.PI) / 180;

    ctx2d.lineWidth = w * 0.045;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.78, toRad(startDeg), toRad(startDeg + sweepDeg * 0.52));
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E6A22E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.78, toRad(startDeg + sweepDeg * 0.52), toRad(startDeg + sweepDeg * 0.78));
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.78, toRad(startDeg + sweepDeg * 0.78), toRad(startDeg + sweepDeg));
    ctx2d.stroke();

    for (let i = 0; i <= 20; i++) {
      const frac = i / 20;
      const ang = toRad(startDeg + frac * sweepDeg);
      const isMajor = i % 2 === 0;
      const r0 = rOuter * (isMajor ? 0.68 : 0.74);
      const r1 = rOuter * 0.86;
      ctx2d.strokeStyle = frac >= 0.78 ? '#B52424' : '#1F252D';
      ctx2d.lineWidth = isMajor ? w * 0.012 : w * 0.006;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();

      if (isMajor) {
        const val = i * 5;
        const rTxt = rOuter * 0.55;
        ctx2d.fillStyle = '#1E242B';
        ctx2d.font = `bold ${Math.round(w * 0.062)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(String(val), cx + Math.cos(ang) * rTxt, cy + Math.sin(ang) * rTxt, w * 0.14);
      }
    }

    ctx2d.fillStyle = '#2E3540';
    ctx2d.font = `bold ${Math.round(w * 0.072)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR / PSI', cx, cy + rOuter * 0.36, w * 0.42);

    ctx2d.fillStyle = '#6A7380';
    ctx2d.font = `bold ${Math.round(w * 0.044)}px sans-serif`;
    ctx2d.fillText('CLASS 1.0', cx, cy - rOuter * 0.24, w * 0.36);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.48,
    metalness: 0.02,
    emissive: dialGlowHex,
    emissiveIntensity: nightMode ? 0.45 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: dialGlowHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_gauge_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRESSURE MAX 100', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MK-IV VALVE UNIT', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_brass;
    const bHex = rHex(applied.accentColor, p.beacon);
    const dHex = rHex(applied.accentColor, p.dialGlow);
    if (matByName.mat_gauge_casing) matByName.mat_gauge_casing.color.set(p.casing);
    if (matByName.mat_gauge_backplate) matByName.mat_gauge_backplate.color.set(p.backplate);
    if (matByName.mat_gauge_bezel) matByName.mat_gauge_bezel.color.set(p.bezel);
    if (matByName.mat_gauge_steel) matByName.mat_gauge_steel.color.set(p.steel);
    if (matByName.mat_gauge_copper) matByName.mat_gauge_copper.color.set(p.copper);
    if (matByName.mat_gauge_rubber) matByName.mat_gauge_rubber.color.set(p.rubber);
    if (matByName.mat_gauge_grip) matByName.mat_gauge_grip.color.set(p.grip);
    if (matByName.mat_gauge_beacon) {
      matByName.mat_gauge_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_gauge_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_gauge_beacon, bHex, 1.45);
    }
    if (matByName.mat_gauge_dial_decal) {
      setDayEmissive(matByName.mat_gauge_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_gauge_dial_decal, dHex, 0.45);
    }
  });

  // 1. Wall mounting gasket & beveled steel backplate
  const gasketGeo = makeRoundedBox(L.bpW, L.bpH, L.gasketD, 0.022 * S, 2, smoothVal);
  const gasketMesh = markNamedPart(makeMesh('wall_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, L.bpCenterY, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const bpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bpW - 0.018 * S, L.bpH - 0.018 * S, L.bpD, 0.018 * S, 2, smoothVal));
  const bpMesh = markNamedPart(makeMesh('wall_backplate', bpGeo, matBackplate));
  bpMesh.position.set(0, L.bpCenterY, L.gasketD + L.bpD * 0.5 - 0.003 * S);
  animGroup.add(bpMesh);
  bpGeo.dispose();

  // Rear conduit boss for clean back-3/4 silhouette detail
  const rearBossGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.008 * S], [0.036 * S, 0.014 * S], [0, 0.014 * S]
  ], 16);
  const rearBoss = makeMesh('rear_conduit_boss', rearBossGeo, matSteel);
  rearBoss.rotation.x = Math.PI * 0.5;
  rearBoss.position.set(0, L.dialY, 0.001 * S);
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  // 4 chunky corner mounting bolts + washers
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBolt * 1.35, 0], [L.rBolt * 1.35, 0.006 * S],
    [L.rBolt, 0.006 * S], [L.rBolt, 0.020 * S], [L.rBolt * 0.78, 0.024 * S], [0, 0.024 * S]
  ], 6));
  const boltOffX = L.bpW * 0.5 - 0.042 * S;
  const boltOffY = L.bpH * 0.5 - 0.042 * S;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * boltOffX, L.bpCenterY + sy * boltOffY, L.bpFrontZ - 0.003 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main pressure gauge drum casing + side cooling ribs
  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDrum * 0.90, 0],
    [L.rDrum * 0.98, 0.016 * S],
    [L.rDrum, 0.030 * S],
    [L.rDrum, L.drumD * 0.84],
    [L.rDrum * 0.96, L.drumD],
    [0, L.drumD]
  ], 32));
  const drumMesh = markNamedPart(makeMesh('gauge_drum_body', drumGeo, matCasing));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, L.dialY, L.drumBackZ);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.075 * S, L.drumD * 0.68, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`drum_side_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matBezel);
    rib.position.set(sx * (L.rDrum - 0.002 * S), L.dialY, L.drumBackZ + L.drumD * 0.48);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Recessed dial backing plate & 512px circular dial decal
  const dialPlateGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.018 * S], [0, 0.018 * S]
  ], 32);
  const dialPlateMesh = markNamedPart(makeMesh('gauge_dial_plate', dialPlateGeo, matDialBacking));
  dialPlateMesh.rotation.x = Math.PI * 0.5;
  dialPlateMesh.position.set(0, L.dialY, L.dialFaceZ - 0.018 * S);
  animGroup.add(dialPlateMesh);
  dialPlateGeo.dispose();

  const dialDecalSize = L.rDial * 2 * 0.90;
  mountSurfaceDecal('gauge_dial_face', dialPlateMesh, matDialDecal, [dialDecalSize, dialDecalSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Stepped annular brass bezel ring + 6 perimeter rivets
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDial * 0.94, 0],
    [L.rBezelOuter, 0],
    [L.rBezelOuter, 0.022 * S],
    [L.rBezelOuter * 0.96, 0.036 * S],
    [L.rDial * 0.98, 0.044 * S],
    [L.rDial * 0.94, 0.042 * S],
    [L.rDial * 0.94, 0]
  ], 32));
  const bezelMesh = markNamedPart(makeMesh('gauge_bezel_ring', bezelGeo, matBezel));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.dialY, L.drumFrontZ - 0.014 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetRingR = (L.rBezelOuter + L.rDial) * 0.51;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rivet = makeMesh(`bezel_rivet_${i + 1}`, rivetGeo, matSteel);
    rivet.position.set(
      Math.cos(ang) * rivetRingR,
      L.dialY + Math.sin(ang) * rivetRingR,
      L.drumFrontZ + 0.026 * S
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 5. Articulated pressure needle pivot (Zeroed Rest Pose)
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.dialY, L.needleZ], {
    role: 'gauge_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-128, 128] },
    defaultOpenRatio: pressureLevel
  }));
  const needleAngleRad = (0.5 - pressureLevel) * 2.18 * 2;
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_angle_offset', { rot: [0, 0, needleAngleRad] });

  const needleHubGeo = makeLatheProfile([
    [0, -0.004 * S], [0.022 * S, -0.004 * S], [0.020 * S, 0.007 * S], [0.010 * S, 0.011 * S], [0, 0.011 * S]
  ], 16);
  const needleHub = makeMesh('gauge_needle_hub', needleHubGeo, matBezel);
  needleHub.rotation.x = Math.PI * 0.5;
  needleOffset.add(needleHub);
  needleHubGeo.dispose();

  const needleLen = L.rDial * 0.78;
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.013 * S, -needleLen * 0.28],
    [0.013 * S, -needleLen * 0.28],
    [0.010 * S, 0.0],
    [0.003 * S, needleLen],
    [-0.003 * S, needleLen],
    [-0.010 * S, 0.0]
  ], 0.005 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }));
  const needleMesh = markNamedPart(makeMesh('gauge_needle_pointer', needleGeo, matGrip, false));
  needleOffset.add(needleMesh);
  needleGeo.dispose();

  // 6. Protective convex glass lens seated inside bezel
  const glassGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rGlass * 0.45, 0.012 * S],
    [L.rGlass * 0.82, 0.006 * S],
    [L.rGlass, 0.0]
  ], 28);
  const glassMesh = markNamedPart(makeMesh('gauge_glass_lens', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(0, L.dialY, L.glassZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 7. Lower pipe stem, hex union nut & valve manifold block
  const stemYTop = L.dialY - L.rDrum + 0.018 * S;
  const stemYBot = L.valveY + L.manifoldH * 0.35;
  const stemMesh = makeStrutBetween('pipe_vertical_stem', [0, stemYBot, L.valveZ], [0, stemYTop, L.valveZ], L.rStem, matBezel, {
    embed: 0.014 * S, radialSeg: 14, parent: animGroup
  });
  markNamedPart(stemMesh);

  const hexNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rStem * 1.65, 0], [L.rStem * 1.65, 0.032 * S], [0, 0.032 * S]
  ], 6));
  const hexNut = makeMesh('pipe_hex_nut', hexNutGeo, matSteel);
  hexNut.position.set(0, (stemYTop + stemYBot) * 0.5 - 0.016 * S, L.valveZ);
  animGroup.add(hexNut);
  hexNutGeo.dispose();

  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.012 * S, 2, smoothVal));
  const manifoldMesh = markNamedPart(makeMesh('valve_manifold', manifoldGeo, matCasing));
  manifoldMesh.position.set(0, L.valveY, L.valveZ);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  const bracketBridge = makeStrutBetween(
    'manifold_wall_bracket',
    [0, L.valveY, L.bpFrontZ - 0.008 * S],
    [0, L.valveY, L.valveZ],
    0.026 * S,
    matBackplate,
    { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(bracketBridge);

  // Left & Right pipe port flanges
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rStem * 1.12, 0], [L.rStem * 1.12, 0.020 * S],
    [L.rFlange, 0.020 * S], [L.rFlange, 0.036 * S], [L.rStem * 0.86, 0.036 * S], [0, 0.036 * S]
  ], 18));
  for (const sx of [-1, 1]) {
    const fl = markNamedPart(makeMesh(`pipe_flange_${sx > 0 ? 'r' : 'l'}`, flangeGeo, matBezel));
    fl.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fl.position.set(sx * (L.manifoldW * 0.5 - 0.004 * S), L.valveY, L.valveZ);
    animGroup.add(fl);
  }
  flangeGeo.dispose();

  // 8. Articulated front shutoff valve lever (Zeroed Rest Pose)
  const leverPivotZ = L.valveZ + L.manifoldD * 0.5 + 0.016 * S;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.valveY, leverPivotZ], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-85, 10] },
    defaultOpenRatio: pressureLevel
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -pressureLevel * 1.35] });

  const valveCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.020 * S], [0.022 * S, -0.020 * S], [0.022 * S, 0.006 * S],
    [0.016 * S, 0.014 * S], [0, 0.014 * S]
  ], 14));
  const valveCollar = makeMesh('valve_stem_collar', valveCollarGeo, matBezel);
  valveCollar.rotation.x = Math.PI * 0.5;
  leverOffset.add(valveCollar);
  valveCollarGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.014 * S, -0.014 * S],
    [0.088 * S, -0.011 * S],
    [0.088 * S, 0.011 * S],
    [-0.014 * S, 0.014 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const leverArm = makeMesh('valve_lever_arm', leverArmGeo, matSteel);
  leverArm.position.set(0, 0, 0.006 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.018 * S, 0.014 * S],
    [0.017 * S, 0.072 * S], [0.013 * S, 0.082 * S], [0, 0.082 * S]
  ], 14);
  const leverGrip = markNamedPart(makeMesh('valve_lever_grip', leverGripGeo, matGrip));
  leverGrip.rotation.z = -Math.PI * 0.5;
  leverGrip.position.set(0.078 * S, 0, 0.008 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 9. Asymmetric left-side copper siphon coil tube (hero silhouette asymmetry)
  const siphonPts = [
    [-L.manifoldW * 0.40, L.valveY + L.manifoldH * 0.30, L.valveZ],
    [-L.rDrum * 0.92, L.valveY + L.manifoldH * 0.72, L.valveZ + 0.012 * S],
    [-L.rDrum * 1.18, L.dialY - L.rDrum * 0.34, L.valveZ + 0.022 * S],
    [-L.rDrum * 1.14, L.dialY + L.rDrum * 0.02, L.valveZ + 0.008 * S],
    [-L.rDrum * 0.90, L.dialY + L.rDrum * 0.06, L.valveZ]
  ];
  const siphonGeo = makeTaperedTube(siphonPts, 0.0125 * S, 24, 10, { profile: 'round' });
  const siphonMesh = markNamedPart(makeMesh('siphon_coil_tube', siphonGeo, matCopper));
  animGroup.add(siphonMesh);
  siphonGeo.dispose();

  // 10. Spec nameplate + decal on lower-right backplate
  const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const specPlate = makeMesh('gauge_spec_plate', specPlateGeo, matBezel);
  specPlate.position.set(L.bpW * 0.28, L.valveY - 0.002 * S, L.bpFrontZ + 0.004 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('gauge_spec_decal', specPlate, matSpecDecal, [0.102 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 11. Optional top overpressure warning beacon + protective cage (structure knob)
  if (L.hasWarningBeacon) {
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBeacon * 1.38, 0], [L.rBeacon * 1.28, 0.022 * S],
      [L.rBeacon * 1.06, 0.032 * S], [0, 0.032 * S]
    ], 18));
    const beaconBase = markNamedPart(makeMesh('beacon_pedestal', beaconBaseGeo, matCasing));
    beaconBase.position.set(0, L.beaconBaseY, L.valveZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.94, 0], [L.rBeacon * 0.96, 0.034 * S],
      [L.rBeacon * 0.78, 0.062 * S], [L.rBeacon * 0.42, 0.076 * S], [0, 0.080 * S]
    ], 20);
    const beaconDome = markNamedPart(makeMesh('beacon_glow_dome', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(0, L.beaconBaseY + 0.026 * S, L.valveZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const cageArchPtsA = [
      [-L.rBeacon * 1.18, L.beaconBaseY + 0.014 * S, L.valveZ],
      [-L.rBeacon * 1.16, L.beaconBaseY + 0.086 * S, L.valveZ],
      [0, L.beaconBaseY + 0.118 * S, L.valveZ],
      [L.rBeacon * 1.16, L.beaconBaseY + 0.086 * S, L.valveZ],
      [L.rBeacon * 1.18, L.beaconBaseY + 0.014 * S, L.valveZ]
    ];
    const cageGeoA = makeTaperedTube(cageArchPtsA, 0.0055 * S, 16, 8, { profile: 'round' });
    const cageA = makeMesh('beacon_cage_arch_x', cageGeoA, matSteel);
    animGroup.add(cageA);
    cageGeoA.dispose();

    const cageArchPtsB = [
      [0, L.beaconBaseY + 0.014 * S, L.valveZ - L.rBeacon * 1.18],
      [0, L.beaconBaseY + 0.086 * S, L.valveZ - L.rBeacon * 1.16],
      [0, L.beaconBaseY + 0.118 * S, L.valveZ],
      [0, L.beaconBaseY + 0.086 * S, L.valveZ + L.rBeacon * 1.16],
      [0, L.beaconBaseY + 0.014 * S, L.valveZ + L.rBeacon * 1.18]
    ];
    const cageGeoB = makeTaperedTube(cageArchPtsB, 0.0055 * S, 16, 8, { profile: 'round' });
    const cageB = makeMesh('beacon_cage_arch_z', cageGeoB, matSteel);
    animGroup.add(cageB);
    cageGeoB.dispose();
  }

  // Sockets & Analytical Collider
  addSocket('port_a', animGroup, [-L.flangeOutX, L.valveY, L.valveZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.flangeOutX, L.valveY, L.valveZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, L.valveZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wall_gauge_body',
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