// Asset: brass_armillary_sphere | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | License: MIT
export const meta = {
  id: 'brass_armillary_sphere',
  name: 'Brass Armillary Sphere',
  pack: 'steampunk',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'celestial_instrument', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['armillary', 'sphere', 'brass', 'astronomy', 'steampunk', 'orrery', 'celestial', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left plinth brass conduit port for steampunk power or regulator piping',
    port_b: 'Right plinth brass conduit port for steampunk power or regulator piping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'royal_observatory', 'obsidian_clockwork']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sphereRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.58,
      step: 0.02
    },
    ringCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasZodiacBand: {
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
      label: 'Antique Brass Armillary',
      values: { colorway: 'antique_brass', accentColor: '', sphereRadius: 0.48, ringCount: 4, hasZodiacBand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scholar Sphere',
      values: { colorway: 'obsidian_clockwork', accentColor: '', sphereRadius: 0.38, ringCount: 2, hasZodiacBand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Observatory',
      values: { colorway: 'royal_observatory', accentColor: '', sphereRadius: 0.58, ringCount: 5, hasZodiacBand: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Astral Orrery',
      values: { colorway: 'royal_observatory', accentColor: '#00E5FF', sphereRadius: 0.50, ringCount: 4, hasZodiacBand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clockwork Meridian Frame',
      values: { colorway: 'obsidian_clockwork', accentColor: '#FF9E2C', sphereRadius: 0.44, ringCount: 3, hasZodiacBand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'steampunk_orrery_clock',
    'brass_observatory_telescope',
    'clockwork_astrolabe_pedestal',
    'steam_pressure_regulator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'royal_observatory', 'obsidian_clockwork'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sphereRadius = clamp(options.sphereRadius, 0.38, 0.58, 0.48);
  const ringCount = clampInt(options.ringCount, 2, 5, 4);
  const hasZodiacBand = options.hasZodiacBand !== undefined ? Boolean(options.hasZodiacBand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, sphereRadius, ringCount, hasZodiacBand, nightMode, scale: scaleVal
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
    antique_brass:      { brass: '#D4A24C', ring: '#E2B65C', iron: '#3A414A', wood: '#6E4726', stone: '#4B525C', glow: '#FF9E2C' },
    royal_observatory:  { brass: '#DFB158', ring: '#F0CA74', iron: '#2A3548', wood: '#5A3222', stone: '#3C4654', glow: '#00E5FF' },
    obsidian_clockwork: { brass: '#B88940', ring: '#C99B4E', iron: '#272C34', wood: '#473326', stone: '#31363E', glow: '#FF6B3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rSphere = sphereRadius * S;
  const rPlinth = Math.max(0.42 * S, rSphere * 0.88);
  const plinthH = 0.085 * S;
  const rDrum = rPlinth * 0.78;
  const drumH = 0.24 * S;
  const drumTopY = plinthH + drumH;
  const portY = plinthH + drumH * 0.50;
  const stemH = 0.34 * S;
  const cradleY = drumTopY + stemH;
  const rHorizonIn = rSphere + 0.036 * S;
  const rHorizonOut = rSphere + 0.105 * S;
  const rCradle = rSphere + 0.068 * S;
  const sphereY = cradleY + rCradle + 0.015 * S;
  const rInner = rSphere * 0.54;
  const rCore = rSphere * 0.21;

  const L = strictLayout({
    S, rSphere, rPlinth, plinthH, rDrum, drumH, drumTopY, portY,
    stemH, cradleY, rHorizonIn, rHorizonOut, rCradle, sphereY, rInner, rCore,
    ringCount, hasZodiacBand
  });

  const matStone = makeMat('mat_armillary_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03
  });
  const matWood = makeMat('mat_armillary_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03
  });
  const matIron = makeMat('mat_armillary_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_armillary_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matRingY = makeMat('mat_armillary_ring_y', 'metal_hardware', {
    color: pal.ring, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matRingZ = makeMat('mat_armillary_ring_z', 'metal_hardware', {
    color: pal.ring, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matCore = makeMat('mat_armillary_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_armillary_glass', 'glass_clear', {
    color: '#B8E4F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_armillary_stone) matByName.mat_armillary_stone.color.set(p.stone);
    if (matByName.mat_armillary_wood) matByName.mat_armillary_wood.color.set(p.wood);
    if (matByName.mat_armillary_iron) matByName.mat_armillary_iron.color.set(p.iron);
    if (matByName.mat_armillary_brass) matByName.mat_armillary_brass.color.set(p.brass);
    if (matByName.mat_armillary_ring_y) matByName.mat_armillary_ring_y.color.set(p.ring);
    if (matByName.mat_armillary_ring_z) matByName.mat_armillary_ring_z.color.set(p.ring);
    if (matByName.mat_armillary_core) {
      matByName.mat_armillary_core.color.set(g);
      setDayEmissive(matByName.mat_armillary_core, g, 0.35);
      setNightEmissive(matByName.mat_armillary_core, g, 1.60);
    }
  });

  // 1. Octagonal Stone Plinth & Walnut Pedestal Drum
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('armillary_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const drumProfile = [
    [0, 0],
    [L.rDrum * 1.05, 0],
    [L.rDrum * 1.05, 0.03 * S],
    [L.rDrum * 0.96, 0.055 * S],
    [L.rDrum * 0.96, L.drumH - 0.045 * S],
    [L.rDrum * 1.03, L.drumH - 0.02 * S],
    [L.rDrum * 0.88, L.drumH],
    [0, L.drumH]
  ];
  const drumGeo = makeLatheProfile(drumProfile, 24);
  const drumMesh = markNamedPart(makeMesh('armillary_wood_drum', drumGeo, matWood));
  drumMesh.position.set(0, L.plinthH - 0.008 * S, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const drumTrimGeo = makeLatheProfile([
    [L.rDrum * 0.95, 0], [L.rDrum * 1.04, 0], [L.rDrum * 1.04, 0.022 * S],
    [L.rDrum * 0.95, 0.022 * S], [L.rDrum * 0.95, 0]
  ], 24);
  const drumTrimBot = makeMesh('armillary_drum_trim_bot', drumTrimGeo, matBrass);
  drumTrimBot.position.set(0, L.plinthH + 0.032 * S, 0);
  const drumTrimTop = makeMesh('armillary_drum_trim_top', drumTrimGeo, matBrass);
  drumTrimTop.position.set(0, L.drumTopY - 0.048 * S, 0);
  animGroup.add(drumTrimBot, drumTrimTop);
  drumTrimGeo.dispose();

  // 4 Diagonal Brass Claw Feet & Corner Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.14 * S, 0.016 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const fx = Math.cos(a) * (L.rPlinth * 0.88);
    const fz = Math.sin(a) * (L.rPlinth * 0.88);
    const foot = makeMesh(`armillary_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(fx, 0.034 * S, fz);
    foot.rotation.y = -a + Math.PI * 0.5;
    animGroup.add(foot);

    const rivet = makeMesh(`armillary_plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(a) * (L.rPlinth * 0.78), L.plinthH + 0.008 * S, Math.sin(a) * (L.rPlinth * 0.78));
    animGroup.add(rivet);
  }
  footGeo.dispose();

  // Left & Right Brass Conduit Ports (Pipe Port Sockets)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.065 * S, 0], [0.065 * S, 0.024 * S], [0.048 * S, 0.024 * S],
    [0.048 * S, 0.10 * S], [0.068 * S, 0.10 * S], [0.068 * S, 0.122 * S],
    [0.042 * S, 0.122 * S], [0, 0.122 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`armillary_port_${sgn < 0 ? 'a' : 'b'}`, flangeGeo, matIron));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rDrum * 0.92), L.portY, 0);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // Front Plinth Compass Dial (+Z) & Rear Maker's Nameplate (-Z)
  const dialR = 0.072 * S;
  const dialBezelGeo = makeLatheProfile([
    [0, 0], [dialR * 1.12, 0], [dialR * 1.12, 0.036 * S], [dialR * 0.94, 0.044 * S],
    [dialR * 0.94, 0.026 * S], [0, 0.026 * S]
  ], 18);
  dialBezelGeo.rotateX(Math.PI * 0.5);
  const dialBezel = markNamedPart(makeMesh('armillary_compass_bezel', dialBezelGeo, matBrass));
  dialBezel.position.set(0, L.portY, L.rDrum * 0.93);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_armillary_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#F5E8CE';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#3A2A16';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2); ctx2d.stroke();
    for (let t = 0; t < 16; t++) {
      const ang = (t / 16) * Math.PI * 2;
      const r0 = t % 4 === 0 ? r * 0.66 : r * 0.78;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r * 0.90, cy + Math.sin(ang) * r * 0.90);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#B8322A';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.62);
    ctx2d.lineTo(cx + r * 0.14, cy);
    ctx2d.lineTo(cx - r * 0.14, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2B3A4E';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + r * 0.62);
    ctx2d.lineTo(cx + r * 0.14, cy);
    ctx2d.lineTo(cx - r * 0.14, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2A1D0E';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - r * 0.72, w * 0.22);
    ctx2d.fillText('S', cx, cy + r * 0.74, w * 0.22);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('armillary_compass_face', dialBezel, matCompassDecal, [dialR * 1.72, dialR * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const lensGeo = new THREE.SphereGeometry(dialR * 0.92, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
  lensGeo.rotateX(Math.PI * 0.5);
  const dialLens = makeMesh('armillary_compass_glass', lensGeo, matGlass, false);
  dialLens.position.set(0, L.portY, L.rDrum * 0.93 + 0.022 * S);
  animGroup.add(dialLens);
  lensGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.092 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const rearPlaque = markNamedPart(makeMesh('armillary_rear_plaque', plaqueGeo, matBrass));
  rearPlaque.position.set(0, L.portY, -L.rDrum * 0.95);
  animGroup.add(rearPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_armillary_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2114';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB158';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2CF78';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPHAERA MUNDI', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = '20px Georgia, serif';
    ctx2d.fillText('ANNO MDCCCLXXXIV', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('armillary_rear_plaque_text', rearPlaque, matPlaqueDecal, [0.155 * S, 0.072 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Turned Brass Baluster Stem & 4 Curved Support Arms
  const stemProfile = [
    [0, 0],
    [0.145 * S, 0],
    [0.145 * S, 0.028 * S],
    [0.095 * S, 0.055 * S],
    [0.058 * S, 0.11 * S],
    [0.092 * S, 0.175 * S],
    [0.052 * S, 0.245 * S],
    [0.078 * S, 0.295 * S],
    [0.098 * S, L.stemH],
    [0, L.stemH]
  ];
  const stemGeo = makeLatheProfile(stemProfile, 20);
  const stemMesh = markNamedPart(makeMesh('armillary_baluster_stem', stemGeo, matBrass));
  stemMesh.position.set(0, L.drumTopY - 0.015 * S, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const armY0 = L.drumTopY + L.stemH * 0.66;
  const armY1 = L.sphereY - 0.012 * S;
  const armRMid = (L.rHorizonIn + L.rHorizonOut) * 0.5;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const pts = [
      [ca * 0.055 * S, armY0, sa * 0.055 * S],
      [ca * (armRMid * 0.56), armY0 + (armY1 - armY0) * 0.14, sa * (armRMid * 0.56)],
      [ca * (armRMid * 0.96), armY0 + (armY1 - armY0) * 0.58, sa * (armRMid * 0.96)],
      [ca * armRMid, armY1 + 0.012 * S, sa * armRMid]
    ];
    const armGeo = makeTaperedTube(pts, [0.022 * S, 0.020 * S, 0.018 * S, 0.018 * S], 18, 8, {
      profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0]
    });
    const armMesh = makeMesh(`armillary_support_arm_${i + 1}`, armGeo, matBrass);
    animGroup.add(armMesh);
    armGeo.dispose();
  }

  // 3. Static Horizontal Horizon Ring, Cardinal Lugs, Meridian Cradle & Sighting Arm
  const horizHalfH = 0.018 * S;
  const horizonGeo = makeLatheProfile([
    [L.rHorizonIn, -horizHalfH],
    [L.rHorizonOut, -horizHalfH],
    [L.rHorizonOut + 0.008 * S, 0],
    [L.rHorizonOut, horizHalfH],
    [L.rHorizonIn, horizHalfH],
    [L.rHorizonIn - 0.006 * S, 0],
    [L.rHorizonIn, -horizHalfH]
  ], 40);
  const horizonMesh = markNamedPart(makeMesh('armillary_horizon_ring', horizonGeo, matBrass));
  horizonMesh.position.set(0, L.sphereY, 0);
  animGroup.add(horizonMesh);
  horizonGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.072 * S, 0.008 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const lug = makeMesh(`armillary_cardinal_lug_${i + 1}`, lugGeo, matIron);
    lug.position.set(Math.sin(a) * armRMid, L.sphereY + horizHalfH + 0.006 * S, Math.cos(a) * armRMid);
    lug.rotation.y = a;
    animGroup.add(lug);

    const lugRivet = makeMesh(`armillary_cardinal_rivet_${i + 1}`, rivetGeo, matBrass);
    lugRivet.position.set(Math.sin(a) * armRMid, L.sphereY + horizHalfH + 0.020 * S, Math.cos(a) * armRMid);
    animGroup.add(lugRivet);
  }
  lugGeo.dispose();
  rivetGeo.dispose();

  // Outer Vertical Meridian Cradle Ring (YZ plane, outside sphere sweep)
  const cradlePts = [];
  const cradleSegs = 36;
  for (let i = 0; i <= cradleSegs; i++) {
    const a = (i / cradleSegs) * Math.PI * 2;
    cradlePts.push([0, L.sphereY - Math.cos(a) * L.rCradle, Math.sin(a) * L.rCradle]);
  }
  const cradleGeo = makeTaperedTube(cradlePts, 0.017 * S, 36, 8, {
    profile: 'rect', aspect: 1.45, closed: true, normalHint: [1, 0, 0]
  });
  const cradleMesh = markNamedPart(makeMesh('armillary_meridian_cradle', cradleGeo, matIron));
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  // North Polar Finial & Jewel atop Meridian Cradle
  const finialY = L.sphereY + L.rCradle + 0.008 * S;
  const finialGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S], [0.020 * S, 0.038 * S],
    [0.030 * S, 0.068 * S], [0.012 * S, 0.115 * S], [0, 0.145 * S]
  ], 14);
  const finialMesh = markNamedPart(makeMesh('armillary_north_finial', finialGeo, matBrass));
  finialMesh.position.set(0, finialY, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const finialJewel = makeMesh('armillary_finial_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matCore, false);
  finialJewel.position.set(0, finialY + 0.068 * S, 0);
  animGroup.add(finialJewel);

  // Asymmetric Brass Vernier Sighting Loupe clamped to left-rear Horizon Ring (outside sweep)
  const vAng = Math.PI * 0.72;
  const vx = Math.cos(vAng) * (L.rHorizonOut - 0.012 * S);
  const vz = Math.sin(vAng) * (L.rHorizonOut - 0.012 * S);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.056 * S, 0.010 * S, 1, 2.5));
  const vernierClamp = markNamedPart(makeMesh('armillary_vernier_clamp', clampGeo, matIron));
  vernierClamp.position.set(vx, L.sphereY + 0.012 * S, vz);
  vernierClamp.rotation.y = -vAng;
  animGroup.add(vernierClamp);
  clampGeo.dispose();

  const loupePostEnd = [vx * 1.08, L.sphereY + 0.15 * S, vz * 1.08];
  makeStrutBetween('armillary_vernier_post', [vx, L.sphereY + 0.02 * S, vz], loupePostEnd, 0.012 * S, matBrass, { embed: 0.012 * S, parent: animGroup });
  const loupeRingGeo = new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, 16);
  const loupeRing = makeMesh('armillary_vernier_loupe', loupeRingGeo, matBrass);
  loupeRing.position.set(loupePostEnd[0], loupePostEnd[1] + 0.036 * S, loupePostEnd[2]);
  loupeRing.rotation.y = -vAng + Math.PI * 0.5;
  animGroup.add(loupeRing);
  loupeRingGeo.dispose();

  // 4. Outer Rotary Sphere Assembly (ring_outer_pivot -> Y spin)
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.sphereY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  // Polar Axle Rod bridging into the static cradle north/south bearings
  makeStrutBetween(
    'armillary_polar_axle',
    [0, -L.rCradle + 0.008 * S, 0],
    [0, L.rCradle - 0.008 * S, 0],
    0.013 * S,
    matIron,
    { embed: 0.018 * S, parent: ringOuterPivot }
  );

  // Equinoctial Colure (XY plane) & Solstitial Colure (YZ plane, stepped radially)
  const colureA = new THREE.TorusGeometry(L.rSphere, 0.013 * S, 10, 36);
  ringOuterPivot.add(markNamedPart(makeMesh('armillary_colure_equinoctial', colureA, matRingY)));
  colureA.dispose();

  const colureB = new THREE.TorusGeometry(L.rSphere - 0.016 * S, 0.012 * S, 10, 36);
  colureB.rotateY(Math.PI * 0.5);
  ringOuterPivot.add(markNamedPart(makeMesh('armillary_colure_solstitial', colureB, matRingY)));
  colureB.dispose();

  if (L.ringCount >= 3) {
    const eqGeo = new THREE.TorusGeometry(L.rSphere - 0.030 * S, 0.012 * S, 10, 36);
    eqGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('armillary_equator_ring', eqGeo, matRingY)));
    eqGeo.dispose();
  }

  if (L.ringCount >= 4) {
    const tropicY = L.rSphere * 0.39;
    const tropicR = Math.sqrt(Math.max(0.01, (L.rSphere - 0.022 * S) ** 2 - tropicY * tropicY));
    const tropicGeo = new THREE.TorusGeometry(tropicR, 0.010 * S, 8, 32);
    tropicGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
      const tMesh = makeMesh(`armillary_tropic_${sgn > 0 ? 'cancer' : 'capricorn'}`, tropicGeo, matRingY);
      tMesh.position.y = sgn * tropicY;
      ringOuterPivot.add(tMesh);
    }
    tropicGeo.dispose();
  }

  if (L.ringCount >= 5) {
    const polarY = L.rSphere * 0.76;
    const polarR = Math.sqrt(Math.max(0.01, (L.rSphere - 0.020 * S) ** 2 - polarY * polarY));
    const polarGeo = new THREE.TorusGeometry(polarR, 0.009 * S, 8, 24);
    polarGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
      const pMesh = makeMesh(`armillary_polar_circle_${sgn > 0 ? 'n' : 's'}`, polarGeo, matRingY);
      pMesh.position.y = sgn * polarY;
      ringOuterPivot.add(pMesh);
    }
    polarGeo.dispose();
  }

  // Optional Wide Tilted Ecliptic Zodiac Band (23.44 deg obliquity) + 12 Constellation Studs
  if (L.hasZodiacBand) {
    const zodiacOffset = makeOffsetGroup(ringOuterPivot, 'zodiac_tilt_offset', { rot: [0.409, 0, 0] });
    const rZodIn = L.rSphere - 0.056 * S;
    const rZodOut = L.rSphere - 0.042 * S;
    const zodHalfH = 0.052 * S;
    const zodiacGeo = makeLatheProfile([
      [rZodIn, -zodHalfH],
      [rZodOut, -zodHalfH],
      [rZodOut + 0.004 * S, 0],
      [rZodOut, zodHalfH],
      [rZodIn, zodHalfH],
      [rZodIn, -zodHalfH]
    ], 36);
    zodiacOffset.add(markNamedPart(makeMesh('armillary_zodiac_band', zodiacGeo, matRingY)));
    zodiacGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    for (let zIdx = 0; zIdx < 12; zIdx++) {
      const za = (zIdx / 12) * Math.PI * 2;
      const stud = makeMesh(`armillary_zodiac_stud_${zIdx + 1}`, studGeo, matBrass);
      stud.position.set(Math.cos(za) * (rZodOut + 0.006 * S), 0, Math.sin(za) * (rZodOut + 0.006 * S));
      zodiacOffset.add(stud);
    }
    studGeo.dispose();
  }

  // 5. Inner Rotary Gimbal & Planetary Clockwork (ring_inner_pivot -> Z spin)
  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const innerRingGeo = new THREE.TorusGeometry(L.rInner, 0.012 * S, 10, 32);
  ringInnerPivot.add(markNamedPart(makeMesh('armillary_inner_gimbal', innerRingGeo, matRingZ)));
  innerRingGeo.dispose();

  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rInner * 0.34, L.rInner * 0.25, 0.45),
    0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const innerGear = markNamedPart(makeMesh('armillary_clockwork_gear', gearGeo, matRingZ));
  innerGear.position.set(0, -L.rInner * 0.68, 0);
  ringInnerPivot.add(innerGear);
  gearGeo.dispose();

  makeStrutBetween(
    'armillary_planet_arm',
    [-L.rInner * 0.96, 0, 0],
    [L.rInner * 0.96, 0, 0],
    0.009 * S,
    matIron,
    { embed: 0.012 * S, parent: ringInnerPivot }
  );

  const planetGeo = new THREE.SphereGeometry(0.032 * S, 12, 10);
  const planetMesh = markNamedPart(makeMesh('armillary_orbital_planet', planetGeo, matRingZ));
  planetMesh.position.set(L.rInner * 0.64, 0, 0);
  ringInnerPivot.add(planetMesh);
  planetGeo.dispose();

  const counterGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const counterMesh = makeMesh('armillary_counterweight', counterGeo, matIron);
  counterMesh.position.set(-L.rInner * 0.64, 0, 0);
  ringInnerPivot.add(counterMesh);
  counterGeo.dispose();

  // 6. Central Celestial Sun Core (core_pivot -> Y spin)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ringInnerPivot, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)));
  corePivot.add(markNamedPart(makeMesh('armillary_sun_core', coreGeo, matCore, false)));
  coreGeo.dispose();

  const coreCageGeo = new THREE.TorusGeometry(L.rCore * 1.24, 0.008 * S, 8, 24);
  coreCageGeo.rotateX(Math.PI * 0.5);
  corePivot.add(makeMesh('armillary_core_cage', coreCageGeo, matRingY));
  coreCageGeo.dispose();

  const rayGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.008 * S, 0.032 * S], [0, 0.056 * S]], 8);
  for (let rIdx = 0; rIdx < 4; rIdx++) {
    const ra = (rIdx / 4) * Math.PI * 2;
    const ray = makeMesh(`armillary_core_ray_${rIdx + 1}`, rayGeo, matRingY);
    ray.position.set(Math.cos(ra) * (L.rCore * 0.88), 0, Math.sin(ra) * (L.rCore * 0.88));
    ray.rotation.z = -Math.PI * 0.5;
    ray.rotation.y = -ra;
    corePivot.add(ray);
  }
  rayGeo.dispose();

  // 7. Sockets & Analytical Colliders
  const portTipX = L.rDrum * 0.92 + 0.122 * S;
  addSocket('port_a', animGroup, [-portTipX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('port_b', animGroup, [portTipX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

  addAutoCollider([plinthMesh, drumMesh, stemMesh], {
    name: 'col_armillary_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([horizonMesh, cradleMesh], {
    name: 'col_armillary_sphere',
    type: 'sphere',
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