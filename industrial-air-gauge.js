// Asset: industrial_air_gauge | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (rotor_pivot needle + gear_pivot regulator wheel)
// Features: 512px PSI/BAR circular dial decal, balanced needle, optional rubber bumper boot & regulator valve, dual pipe ports.

export const meta = {
  id: 'industrial_air_gauge',
  name: 'Industrial Air Pressure Gauge',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'pressure_readout', 'customizable_colorway'],
  sceneTags: ['air_gauge', 'pressure_gauge', 'pneumatic', 'factory', 'machinery', 'industrial', 'valve'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Right-side (-X) flanged pneumatic inlet pipe port',
    port_b: 'Left-side (+X) flanged pneumatic outlet pipe port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_workshop',
      options: ['brass_workshop', 'hazard_yellow', 'clean_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasRubberBoot: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRegulatorValve: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressureLevel: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Workshop Brass Gauge',
      values: { colorway: 'brass_workshop', accentColor: '', scale: 1.0, hasRubberBoot: true, hasRegulatorValve: true, pressureLevel: 0.45, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Steel Gauge',
      values: { colorway: 'clean_steel', accentColor: '', scale: 0.80, hasRubberBoot: false, hasRegulatorValve: false, pressureLevel: 0.15, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Hazard Overpressure',
      values: { colorway: 'hazard_yellow', accentColor: '', scale: 1.25, hasRubberBoot: true, hasRegulatorValve: true, pressureLevel: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Night Redline Backlit',
      values: { colorway: 'brass_workshop', accentColor: '#00E5FF', scale: 1.05, hasRubberBoot: true, hasRegulatorValve: true, pressureLevel: 0.92, nightMode: true }
    },
    alt_silhouette: {
      label: 'Unbooted Valve Manifold',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', scale: 1.0, hasRubberBoot: false, hasRegulatorValve: true, pressureLevel: 0.60, nightMode: false }
    }
  },
  relatedAssets: [
    'pneumatic_air_compressor',
    'industrial_shutoff_valve',
    'flanged_pressure_pipe',
    'factory_control_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_workshop', 'hazard_yellow', 'clean_steel'], 'brass_workshop');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const S = clamp(options.scale, 0.80, 1.25, 1.0);
  const hasRubberBoot = options.hasRubberBoot !== undefined ? Boolean(options.hasRubberBoot) : true;
  const hasRegulatorValve = options.hasRegulatorValve !== undefined ? Boolean(options.hasRegulatorValve) : true;
  const pressureLevel = clamp(options.pressureLevel, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: S, hasRubberBoot, hasRegulatorValve, pressureLevel, nightMode
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    brass_workshop: {
      housing: '#3A434E',
      brass: '#D4A24C',
      rubber: '#262A30',
      valve: '#C93B4B',
      base: '#2B3038',
      glow: '#FF9E2C',
      dialBg: '#F6EFE0',
      dialInk: '#1E242B'
    },
    hazard_yellow: {
      housing: '#D99B26',
      brass: '#525A66',
      rubber: '#20242A',
      valve: '#C93B4B',
      base: '#282C34',
      glow: '#FF3B6B',
      dialBg: '#FFF8E8',
      dialInk: '#1A1E24'
    },
    clean_steel: {
      housing: '#6E7B8B',
      brass: '#B8C4D0',
      rubber: '#303640',
      valve: '#2F6FD6',
      base: '#262B32',
      glow: '#00E5FF',
      dialBg: '#EEF4FA',
      dialInk: '#1A222C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_workshop;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 0.68 * S;
  const baseH = 0.095 * S;
  const baseD = 0.42 * S;
  const manifoldW = 0.44 * S;
  const manifoldH = 0.24 * S;
  const manifoldD = 0.26 * S;
  const portY = baseH + manifoldH * 0.5 - 0.012 * S;
  const manifoldTopY = baseH + manifoldH - 0.012 * S;
  const stemH = 0.14 * S;
  const rDial = 0.34 * S;
  const rBoot = 0.375 * S;
  const drumD = 0.18 * S;
  const dialY = manifoldTopY + stemH + rDial;
  const dialFaceZ = drumD * 0.5 + 0.004 * S;
  const needleZ = dialFaceZ + 0.015 * S;
  const glassBaseZ = dialFaceZ + 0.023 * S;
  const portOutX = manifoldW * 0.5 + 0.14 * S;
  const valvePivotY = dialY + (hasRubberBoot ? rBoot : rDial) + 0.135 * S;
  const rWheel = 0.135 * S;
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, baseW, baseH, baseD, manifoldW, manifoldH, manifoldD,
    portY, manifoldTopY, stemH, rDial, rBoot, drumD, dialY,
    dialFaceZ, needleZ, glassBaseZ, portOutX, valvePivotY, rWheel,
    hasRubberBoot, hasRegulatorValve, pressureLevel
  });

  const matBase = makeMat('mat_gauge_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04
  });
  const matHousing = makeMat('mat_gauge_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_gauge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_gauge_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matValve = makeMat('mat_gauge_valve', 'metal_hardware', {
    color: pal.valve, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.76, aoAxis: 'radial_y'
  });
  const matNeedle = makeMat('mat_gauge_needle', 'metal_hardware', {
    color: '#D63838', roughness: 0.32, metalness: 0.28, hdrMetalness: 0.52, aoAxis: 'radial_z'
  });
  const matDialPlate = makeMat('mat_gauge_dial_plate', 'secondary_trim', {
    color: pal.dialBg, roughness: 0.52, metalness: 0.02
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#CFEAF7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_gauge_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    const startA = Math.PI * 0.78;
    const sweepA = Math.PI * 1.44;
    const drawZone = (f0, f1, col) => {
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = 18;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.80, startA + sweepA * f0, startA + sweepA * f1);
      ctx2d.stroke();
    };
    drawZone(0.0, 0.55, '#3B9E5A');
    drawZone(0.55, 0.78, '#E6A12E');
    drawZone(0.78, 1.0, '#D63838');

    for (let i = 0; i <= 32; i++) {
      const f = i / 32;
      const a = startA + sweepA * f;
      const isMajor = i % 4 === 0;
      const r0 = r * (isMajor ? 0.68 : 0.76);
      const r1 = r * 0.88;
      ctx2d.strokeStyle = f >= 0.78 ? '#B52626' : pal.dialInk;
      ctx2d.lineWidth = isMajor ? 7 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();

      if (isMajor) {
        const val = String(i * 5);
        const rt = r * 0.55;
        ctx2d.fillStyle = f >= 0.78 ? '#B52626' : pal.dialInk;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(val, cx + Math.cos(a) * rt, cy + Math.sin(a) * rt, 56);
      }
    }

    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.42, startA, startA + sweepA);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AIR PRESSURE', cx, cy + r * 0.34, w * 0.46);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('PSI / BAR', cx, cy + r * 0.48, w * 0.38);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.44, metalness: 0.04,
    dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.78,
    nightUseAccent: true
  });

  const matNameplate = makeCanvasDecal('mat_gauge_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222730';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C15A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX 160 PSI', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OP-3D PNEUMATIC', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_workshop;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gauge_base) matByName.mat_gauge_base.color.set(p.base);
    if (matByName.mat_gauge_housing) matByName.mat_gauge_housing.color.set(p.housing);
    if (matByName.mat_gauge_brass) matByName.mat_gauge_brass.color.set(p.brass);
    if (matByName.mat_gauge_rubber) matByName.mat_gauge_rubber.color.set(p.rubber);
    if (matByName.mat_gauge_valve) matByName.mat_gauge_valve.color.set(p.valve);
    if (matByName.mat_gauge_dial_plate) matByName.mat_gauge_dial_plate.color.set(p.dialBg);
    if (matByName.mat_gauge_beacon) {
      matByName.mat_gauge_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_gauge_beacon, gHex, 0.22);
      setNightEmissive(matByName.mat_gauge_beacon, gHex, 1.55);
    }
    if (matByName.mat_gauge_dial_decal) {
      setDayEmissive(matByName.mat_gauge_dial_decal, '#FFF4DC', 0.06);
      setNightEmissive(matByName.mat_gauge_dial_decal, gHex, 0.78);
    }
  });

  const basePlinth = markNamedPart(makeMesh(
    'gauge_base_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, smooth)),
    matBase
  ));
  basePlinth.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(basePlinth);

  const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`gauge_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.40), L.baseH - 0.004 * S, sz * (L.baseD * 0.34));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const manifold = markNamedPart(makeMesh(
    'gauge_manifold_block',
    bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.026 * S, 2, smooth)),
    matHousing
  ));
  manifold.position.set(0, L.portY, 0);
  animGroup.add(manifold);

  mountSurfaceDecal('gauge_nameplate_decal', manifold, matNameplate, [0.24 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const flangeGeo = makeLatheProfile([
    [0, -0.02 * S], [0.072 * S, -0.02 * S], [0.072 * S, 0.075 * S],
    [0.105 * S, 0.075 * S], [0.105 * S, 0.112 * S], [0.082 * S, 0.112 * S],
    [0.082 * S, 0.14 * S], [0, 0.14 * S]
  ], 14);
  const flangeBoltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const port = markNamedPart(makeMesh(`gauge_port_${tag}`, flangeGeo, matBrass));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.manifoldW * 0.5), L.portY, 0);
    animGroup.add(port);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const fb = makeMesh(`gauge_port_bolt_${tag}_${bi + 1}`, flangeBoltGeo, matHousing);
      fb.position.set(
        sgn * (L.manifoldW * 0.5 + 0.114 * S),
        L.portY + Math.sin(ang) * 0.088 * S,
        Math.cos(ang) * 0.088 * S
      );
      animGroup.add(fb);
    }
  }
  flangeGeo.dispose();
  flangeBoltGeo.dispose();

  const drainPlugGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.035 * S], [0.026 * S, 0.052 * S], [0, 0.052 * S]], 6);
  const rearPlug = makeMesh('gauge_rear_bleed_plug', drainPlugGeo, matBrass);
  rearPlug.rotation.x = -Math.PI * 0.5;
  rearPlug.position.set(0, L.portY, -(L.manifoldD * 0.5 - 0.01 * S));
  animGroup.add(rearPlug);
  drainPlugGeo.dispose();

  const stemHexGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.055 * S], [0.086 * S, 0.062 * S], [0, 0.062 * S]], 6);
  const stemHex = markNamedPart(makeMesh('gauge_stem_hex', stemHexGeo, matBrass));
  stemHex.position.set(0, L.manifoldTopY - 0.012 * S, 0);
  animGroup.add(stemHex);
  stemHexGeo.dispose();

  const stemCollarGeo = makeLatheProfile([
    [0, 0], [0.066 * S, 0], [0.066 * S, 0.04 * S], [0.078 * S, 0.055 * S],
    [0.064 * S, 0.075 * S], [0.064 * S, L.stemH + 0.03 * S], [0, L.stemH + 0.03 * S]
  ], 14);
  const stemCollar = markNamedPart(makeMesh('gauge_stem_collar', stemCollarGeo, matBrass));
  stemCollar.position.set(0, L.manifoldTopY + 0.03 * S, 0);
  animGroup.add(stemCollar);
  stemCollarGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0], [0.08 * S, 0], [0.055 * S, L.stemH + 0.14 * S], [-0.055 * S, L.stemH + 0.14 * S]],
    0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rearGusset = markNamedPart(makeMesh('gauge_rear_gusset', gussetGeo, matHousing));
  rearGusset.position.set(0, L.manifoldTopY - 0.01 * S, -(L.drumD * 0.42));
  animGroup.add(rearGusset);
  gussetGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, -L.drumD * 0.5],
    [L.rDial * 0.92, -L.drumD * 0.5],
    [L.rDial, -L.drumD * 0.36],
    [L.rDial, L.drumD * 0.42],
    [L.rDial * 0.95, L.drumD * 0.5],
    [0, L.drumD * 0.5]
  ], 24);
  const drumMesh = markNamedPart(makeMesh('gauge_drum_body', drumGeo, matHousing));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, L.dialY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const rearCalPlateGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.48, 0], [L.rDial * 0.48, 0.018 * S], [L.rDial * 0.42, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const rearCalPlate = makeMesh('gauge_rear_cal_plate', rearCalPlateGeo, matBrass);
  rearCalPlate.rotation.x = -Math.PI * 0.5;
  rearCalPlate.position.set(0, L.dialY, -(L.drumD * 0.5 - 0.004 * S));
  animGroup.add(rearCalPlate);
  rearCalPlateGeo.dispose();

  const rBezelIn = L.rDial * 0.85;
  const rBezelOut = L.rDial * 1.035;
  const bezelGeo = makeLatheProfile([
    [rBezelIn, L.drumD * 0.34],
    [rBezelOut, L.drumD * 0.34],
    [rBezelOut, L.drumD * 0.62],
    [L.rDial * 0.96, L.drumD * 0.74],
    [rBezelIn, L.drumD * 0.72],
    [rBezelIn, L.drumD * 0.34]
  ], 24);
  const bezelMesh = markNamedPart(makeMesh('gauge_bezel_ring', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.dialY, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const rScrewRing = L.rDial * 0.955;
  for (let si = 0; si < 8; si++) {
    const a = (si / 8) * Math.PI * 2 + Math.PI / 8;
    const sc = makeMesh(`gauge_bezel_screw_${si + 1}`, screwGeo, matHousing);
    sc.position.set(Math.cos(a) * rScrewRing, L.dialY + Math.sin(a) * rScrewRing, L.drumD * 0.71);
    animGroup.add(sc);
  }
  screwGeo.dispose();

  if (L.hasRubberBoot) {
    const bootGeo = makeLatheProfile([
      [L.rDial * 0.96, -L.drumD * 0.56],
      [L.rBoot, -L.drumD * 0.44],
      [L.rBoot, L.drumD * 0.44],
      [L.rDial * 1.01, L.drumD * 0.54],
      [L.rDial * 0.96, L.drumD * 0.54],
      [L.rDial * 0.96, -L.drumD * 0.56]
    ], 24);
    const bootMesh = markNamedPart(makeMesh('gauge_rubber_boot', bootGeo, matRubber));
    bootMesh.rotation.x = Math.PI * 0.5;
    bootMesh.position.set(0, L.dialY, 0);
    animGroup.add(bootMesh);
    bootGeo.dispose();

    const ribGeo = makeRoundedBox(0.036 * S, 0.022 * S, L.drumD * 0.84, 0.006 * S, 1, 2.4);
    for (let ri = 0; ri < 12; ri++) {
      const a = (ri / 12) * Math.PI * 2;
      const rib = makeMesh(`gauge_boot_rib_${ri + 1}`, ribGeo, matRubber);
      rib.position.set(Math.cos(a) * (L.rBoot - 0.004 * S), L.dialY + Math.sin(a) * (L.rBoot - 0.004 * S), 0);
      rib.rotation.z = a + Math.PI * 0.5;
      animGroup.add(rib);
    }
    ribGeo.dispose();
  }

  const rDialCap = L.rDial * 0.86;
  const dialPlateGeo = makeLatheProfile([
    [0, L.dialFaceZ - 0.014 * S],
    [rDialCap, L.dialFaceZ - 0.014 * S],
    [rDialCap, L.dialFaceZ],
    [0, L.dialFaceZ]
  ], 24);
  const dialPlate = markNamedPart(makeMesh('gauge_dial_plate', dialPlateGeo, matDialPlate));
  dialPlate.rotation.x = Math.PI * 0.5;
  dialPlate.position.set(0, L.dialY, 0);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const dialDiam = rDialCap * 2 * 0.92;
  mountSurfaceDecal('gauge_dial_decal', dialPlate, matDialDecal, [dialDiam, dialDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.dialY, L.needleZ], {
    role: 'gauge_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-130, 130] }
  }));
  const needleRotZ = (0.5 - L.pressureLevel) * (250 * Math.PI / 180);
  const needleOffset = makeOffsetGroup(rotorPivot, 'needle_pressure_offset', { rot: [0, 0, needleRotZ] });

  const needleCapGeo = makeLatheProfile([[0, -0.006 * S], [0.036 * S, -0.006 * S], [0.036 * S, 0.008 * S], [0.022 * S, 0.014 * S], [0, 0.014 * S]], 14);
  const needleCap = makeMesh('gauge_needle_cap', needleCapGeo, matBrass);
  needleCap.rotation.x = Math.PI * 0.5;
  needleOffset.add(needleCap);
  needleCapGeo.dispose();

  const needleBladeGeo = makeBeveledExtrude(
    [[-0.014 * S, 0], [0.014 * S, 0], [0.004 * S, L.rDial * 0.68], [-0.004 * S, L.rDial * 0.68]],
    0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  );
  const needleBlade = markNamedPart(makeMesh('gauge_needle_blade', needleBladeGeo, matNeedle));
  needleOffset.add(needleBlade);
  needleBladeGeo.dispose();

  const needleTailGeo = makeBeveledExtrude(
    [[-0.020 * S, -L.rDial * 0.24], [0.020 * S, -L.rDial * 0.24], [0.014 * S, 0], [-0.014 * S, 0]],
    0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const needleTail = makeMesh('gauge_needle_tail', needleTailGeo, matNeedle);
  needleOffset.add(needleTail);
  needleTailGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, L.glassBaseZ + 0.022 * S],
    [rDialCap * 0.48, L.glassBaseZ + 0.018 * S],
    [rDialCap * 0.82, L.glassBaseZ + 0.009 * S],
    [rDialCap * 0.99, L.glassBaseZ],
    [rDialCap * 0.99, L.glassBaseZ - 0.006 * S],
    [0, L.glassBaseZ - 0.006 * S]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('gauge_glass_lens', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(0, L.dialY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const reliefAng = -Math.PI * 0.26;
  const rShoulder = L.hasRubberBoot ? L.rBoot : L.rDial;
  const relX = Math.sin(reliefAng) * (rShoulder - 0.015 * S);
  const relY = L.dialY + Math.cos(reliefAng) * (rShoulder - 0.015 * S);
  const reliefStemGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.065 * S], [0.022 * S, 0.08 * S], [0, 0.08 * S]], 10);
  const reliefStem = markNamedPart(makeMesh('gauge_relief_stem', reliefStemGeo, matBrass));
  reliefStem.position.set(relX, relY, 0);
  reliefStem.rotation.z = -reliefAng;
  animGroup.add(reliefStem);
  reliefStemGeo.dispose();

  const reliefRing = makeMesh('gauge_relief_ring', new THREE.TorusGeometry(0.034 * S, 0.007 * S, 8, 14), matBrass);
  reliefRing.position.set(
    Math.sin(reliefAng) * (rShoulder + 0.072 * S),
    L.dialY + Math.cos(reliefAng) * (rShoulder + 0.072 * S),
    0
  );
  reliefRing.rotation.z = -reliefAng;
  animGroup.add(reliefRing);

  const beaconAng = Math.PI * 0.26;
  const bx = Math.sin(beaconAng) * (rShoulder - 0.012 * S);
  const by = L.dialY + Math.cos(beaconAng) * (rShoulder - 0.012 * S);
  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.035 * S], [0.034 * S, 0.045 * S], [0, 0.045 * S]], 12);
  const beaconBase = makeMesh('gauge_beacon_base', beaconBaseGeo, matHousing);
  beaconBase.position.set(bx, by, 0);
  beaconBase.rotation.z = -beaconAng;
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDome = markNamedPart(makeMesh('gauge_status_beacon', new THREE.SphereGeometry(0.036 * S, 12, 8), matBeacon, false));
  beaconDome.position.set(
    Math.sin(beaconAng) * (rShoulder + 0.042 * S),
    L.dialY + Math.cos(beaconAng) * (rShoulder + 0.042 * S),
    0
  );
  animGroup.add(beaconDome);

  if (L.hasRegulatorValve) {
    const bonnetGeo = makeLatheProfile([
      [0, -0.02 * S], [0.052 * S, -0.02 * S], [0.052 * S, 0.045 * S],
      [0.038 * S, 0.065 * S], [0.038 * S, 0.135 * S], [0, 0.135 * S]
    ], 12);
    const bonnet = markNamedPart(makeMesh('gauge_valve_bonnet', bonnetGeo, matBrass));
    bonnet.position.set(0, L.dialY + rShoulder - 0.012 * S, 0);
    animGroup.add(bonnet);
    bonnetGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.valvePivotY, 0], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));

    const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 8, 18);
    rimGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('gauge_valve_rim', rimGeo, matValve)));
    rimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    const sp1 = makeMesh('gauge_valve_spoke_1', spokeGeo, matValve);
    const sp2 = makeMesh('gauge_valve_spoke_2', spokeGeo, matValve);
    sp2.rotation.y = Math.PI * 0.5;
    gearPivot.add(sp1, sp2);
    spokeGeo.dispose();

    const hubCapGeo = makeLatheProfile([[0, -0.018 * S], [0.036 * S, -0.018 * S], [0.036 * S, 0.024 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]], 6);
    gearPivot.add(makeMesh('gauge_valve_hub', hubCapGeo, matBrass));
    hubCapGeo.dispose();
  } else {
    const capGeo = makeLatheProfile([[0, -0.015 * S], [0.048 * S, -0.015 * S], [0.048 * S, 0.028 * S], [0.036 * S, 0.038 * S], [0, 0.038 * S]], 6);
    const topCap = makeMesh('gauge_top_plug_cap', capGeo, matBrass);
    topCap.position.set(0, L.dialY + rShoulder - 0.01 * S, 0);
    animGroup.add(topCap);
    capGeo.dispose();
  }

  addSocket('port_a', animGroup, [-L.portOutX, L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portOutX, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_air_gauge_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}