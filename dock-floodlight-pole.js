// Asset: dock_floodlight_pole | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Maritime industrial dock floodlight pole with bolted concrete plinth, marine junction box,
// articulated multi-lamp crossbar head, rear heatsink fins, and day/night decoupled emissives.

export const meta = {
  id: 'dock_floodlight_pole',
  name: 'Dock Floodlight Pole',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_light_source', 'harbor_landmark', 'customizable_colorway'],
  sceneTags: ['dock', 'harbor', 'port', 'floodlight', 'lamp', 'industrial', 'lighting', 'maritime'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Front center of floodlight array for volumetric beam cone or harbor moth VFX',
    wall_mount: 'Lower mast mounting bracket for life rings, dock signage, or intercom units',
    top_stack: 'Top apex finial mount for additional warning beacons or wind sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_navy',
      options: ['harbor_navy', 'hazard_yellow', 'weathered_galvanized']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    lampCount: {
      type: 'select',
      group: 'structure',
      default: 'dual',
      options: ['single', 'dual', 'triple']
    },
    hasGuardCage: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Navy Dual Floodlight',
      values: { colorway: 'harbor_navy', accentColor: '', poleHeight: 3.4, lampCount: 'dual', hasGuardCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Galvanized Pier Lamp',
      values: { colorway: 'weathered_galvanized', accentColor: '', poleHeight: 2.6, lampCount: 'single', hasGuardCage: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Hazard Triple Mast',
      values: { colorway: 'hazard_yellow', accentColor: '', poleHeight: 4.2, lampCount: 'triple', hasGuardCage: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Watch Harbor Beacon',
      values: { colorway: 'harbor_navy', accentColor: '#FF9E2C', poleHeight: 3.6, lampCount: 'dual', hasGuardCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Triple Dock Mast',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', poleHeight: 3.2, lampCount: 'triple', hasGuardCage: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'dock_life_ring_post',
    'port_cargo_crate',
    'pier_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_navy', 'hazard_yellow', 'weathered_galvanized'], 'harbor_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.6, 4.2, 3.4);
  const lampCount = pick(options.lampCount, ['single', 'dual', 'triple'], 'dual');
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, lampCount, hasGuardCage, nightMode, scale: scaleVal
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
    harbor_navy: {
      pole: '#354F6B',
      trim: '#E5A835',
      iron: '#343B44',
      brass: '#D4A24C',
      concrete: '#7D848D',
      rubber: '#2B3038',
      lampGlow: '#FFE1A8',
      beacon: '#FF3B4B'
    },
    hazard_yellow: {
      pole: '#D99B26',
      trim: '#2D343E',
      iron: '#383F49',
      brass: '#C99642',
      concrete: '#767D85',
      rubber: '#262B32',
      lampGlow: '#FFF0C4',
      beacon: '#FF453A'
    },
    weathered_galvanized: {
      pole: '#8E9AA8',
      trim: '#C94B3B',
      iron: '#3C444F',
      brass: '#C49A48',
      concrete: '#848B94',
      rubber: '#2D323A',
      lampGlow: '#E8F7FF',
      beacon: '#FF3B4B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_navy;
  const lampGlowHex = resolveHex(accentColor, pal.lampGlow);

  const S = scaleVal;
  const totalH = poleHeight * S;
  const plinthH = 0.42 * S;
  const rPlinthBot = 0.34 * S;
  const rPlinthTop = 0.28 * S;
  const flangeH = 0.048 * S;
  const rFlange = 0.21 * S;
  const mastBaseY = plinthH + flangeH - 0.008 * S;
  const mastTopY = totalH - 0.22 * S;
  const mastH = mastTopY - mastBaseY;
  const rPoleBot = 0.105 * S;
  const rPoleMid = 0.086 * S;
  const rPoleTop = 0.064 * S;
  const rCollar = 0.118 * S;
  const mastLowerH = mastH * 0.34;
  const jBoxY = plinthH + 0.88 * S;
  const jBoxW = 0.24 * S;
  const jBoxH = 0.34 * S;
  const jBoxD = 0.16 * S;
  const jBoxX = rPoleBot + jBoxW * 0.44;
  const jBoxZ = 0.03 * S;
  const lampNum = lampCount === 'triple' ? 3 : (lampCount === 'dual' ? 2 : 1);
  const lampW = 0.38 * S;
  const lampH = 0.26 * S;
  const lampD = 0.20 * S;
  const crossBarW = lampNum === 3 ? 1.38 * S : (lampNum === 2 ? 0.94 * S : 0.44 * S);
  const crossBarY = mastTopY - 0.06 * S;
  const crossBarZ = 0.24 * S;
  const rPipe = 0.018 * S;
  const rBolt = 0.018 * S;
  const rBeacon = 0.056 * S;
  const smoothEdge = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop, flangeH, rFlange,
    mastBaseY, mastTopY, mastH, rPoleBot, rPoleMid, rPoleTop, rCollar, mastLowerH,
    jBoxY, jBoxW, jBoxH, jBoxD, jBoxX, jBoxZ,
    lampNum, lampW, lampH, lampD, crossBarW, crossBarY, crossBarZ,
    rPipe, rBolt, rBeacon, smoothEdge
  });

  const matConcrete = makeMat('mat_concrete_base', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matPole = makeMat('mat_pole_body', 'primary_surface', {
    color: pal.pole, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.68,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_hazard_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.14, hdrMetalness: 0.32,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_fitting', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_cable', 'secondary_trim', {
    color: pal.rubber, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#D6F0FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLampCore = makeMat('mat_lamp_core', 'emissive_core', {
    color: lampGlowHex, roughness: 0.16, metalness: 0.10,
    emissive: lampGlowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampGlowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampGlowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: pal.beacon, roughness: 0.14, metalness: 0.10,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_navy;
    const gHex = rHex(applied.accentColor, p.lampGlow);
    if (matByName.mat_concrete_base) matByName.mat_concrete_base.color.set(p.concrete);
    if (matByName.mat_pole_body) matByName.mat_pole_body.color.set(p.pole);
    if (matByName.mat_hazard_trim) matByName.mat_hazard_trim.color.set(p.trim);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_brass_fitting) matByName.mat_brass_fitting.color.set(p.brass);
    if (matByName.mat_rubber_cable) matByName.mat_rubber_cable.color.set(p.rubber);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_core, gHex, 0.16);
      setNightEmissive(matByName.mat_lamp_core, gHex, 1.45);
    }
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(p.beacon);
      setDayEmissive(matByName.mat_beacon_core, p.beacon, 0.18);
      setNightEmissive(matByName.mat_beacon_core, p.beacon, 1.25);
    }
  });

  // 1. Concrete Plinth, Bolted Steel Base Flange & Gusset Fins
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.72],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthBandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot + 0.012 * S, 0],
    [L.rPlinthBot + 0.012 * S, 0.065 * S],
    [L.rPlinthBot + 0.004 * S, 0.08 * S],
    [0, 0.08 * S]
  ], 8)));
  const plinthBand = makeMesh('plinth_bumper_band', plinthBandGeo, matTrim);
  plinthBand.position.y = L.plinthH * 0.42;
  plinthBand.rotation.y = Math.PI / 8;
  animGroup.add(plinthBand);
  plinthBandGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.78],
    [L.rFlange * 0.92, L.flangeH],
    [0, L.flangeH]
  ], 8));
  const flangeMesh = markNamedPart(makeMesh('base_steel_flange', flangeGeo, matIron));
  flangeMesh.position.y = L.plinthH - 0.008 * S;
  flangeMesh.rotation.y = Math.PI / 8;
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.11 * S, 0], [0.02 * S, 0.22 * S], [0, 0.22 * S]
  ], 0.024 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.036 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const gusset = makeMesh(`base_gusset_${i + 1}`, gussetGeo, matPole);
    gusset.position.set(
      Math.cos(ang) * (L.rPoleBot * 0.82),
      L.mastBaseY + 0.006 * S,
      Math.sin(ang) * (L.rPoleBot * 0.82)
    );
    gusset.rotation.y = -ang;
    animGroup.add(gusset);
  }
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + Math.PI / 8;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(
      Math.cos(ang) * (L.rFlange * 0.80),
      L.plinthH + L.flangeH + 0.004 * S,
      Math.sin(ang) * (L.rFlange * 0.80)
    );
    animGroup.add(bolt);
  }
  gussetGeo.dispose();
  boltGeo.dispose();

  // 2. Stepped Tapered Steel Mast & Collars
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot, 0],
    [L.rPoleBot * 0.96, L.mastLowerH],
    [L.rCollar, L.mastLowerH + 0.015 * S],
    [L.rCollar, L.mastLowerH + 0.095 * S],
    [L.rPoleMid, L.mastLowerH + 0.11 * S],
    [L.rPoleTop, L.mastH],
    [0, L.mastH]
  ], 14);
  const mastMesh = markNamedPart(makeMesh('main_mast_pole', mastGeo, matPole));
  mastMesh.position.y = L.mastBaseY;
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const stripeGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot + 0.008 * S, 0],
    [L.rPoleBot + 0.008 * S, 0.16 * S],
    [0, 0.16 * S]
  ], 14);
  const stripeMesh = makeMesh('mast_hazard_collar', stripeGeo, matTrim);
  stripeMesh.position.y = L.mastBaseY + 0.24 * S;
  animGroup.add(stripeMesh);
  stripeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    const r = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
    r.position.set(
      Math.cos(ang) * (L.rCollar + 0.004 * S),
      L.mastBaseY + L.mastLowerH + 0.055 * S,
      Math.sin(ang) * (L.rCollar + 0.004 * S)
    );
    animGroup.add(r);
  }
  rivetGeo.dispose();

  // 3. Optional Heavy Maritime Safety Bumper Guard & Climbing Pegs
  if (hasGuardCage) {
    const guardR = L.rPlinthBot + 0.09 * S;
    const guardH = L.plinthH + 0.44 * S;
    for (let i = 0; i < 4; i++) {
      const a0 = (i * Math.PI) / 2 + 0.28;
      const a1 = (i * Math.PI) / 2 + Math.PI / 2 - 0.28;
      const p0 = [Math.cos(a0) * guardR, 0, Math.sin(a0) * guardR];
      const p1 = [Math.cos(a0) * guardR, guardH, Math.sin(a0) * guardR];
      const p2 = [Math.cos(a1) * guardR, guardH, Math.sin(a1) * guardR];
      const p3 = [Math.cos(a1) * guardR, 0, Math.sin(a1) * guardR];
      const railGeo = makeTaperedTube([p0, p1, p2, p3], 0.024 * S, 18, 8);
      const rail = markNamedPart(makeMesh(`guard_bumper_rail_${i + 1}`, railGeo, matTrim));
      animGroup.add(rail);
      railGeo.dispose();

      makeStrutBetween(`guard_brace_${i + 1}`,
        [Math.cos(a0) * (L.rPlinthTop * 0.92), L.plinthH * 0.78, Math.sin(a0) * (L.rPlinthTop * 0.92)],
        [Math.cos(a0) * guardR, L.plinthH * 0.78, Math.sin(a0) * guardR],
        0.016 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.028 * S, 0.007 * S, 1, 2.4));
    const pegCount = 5;
    for (let i = 0; i < pegCount; i++) {
      const t = (i + 0.6) / (pegCount + 0.8);
      const py = L.mastBaseY + L.mastLowerH + 0.22 * S + t * (L.mastH - L.mastLowerH - 0.56 * S);
      const side = i % 2 === 0 ? 1 : -1;
      const rAtY = L.rPoleMid + (L.rPoleTop - L.rPoleMid) * t;
      const peg = makeMesh(`mast_climb_peg_${i + 1}`, pegGeo, matIron);
      peg.position.set(side * (rAtY + 0.042 * S), py, -(rAtY * 0.62));
      animGroup.add(peg);
    }
    pegGeo.dispose();
  }

  // 4. Waterproof Marine Breaker / Junction Box + Hazard Stencil Decal
  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jBoxW, L.jBoxH, L.jBoxD, 0.016 * S, 2, L.smoothEdge));
  const jBoxMesh = markNamedPart(makeMesh('marine_junction_box', jBoxGeo, matPole));
  jBoxMesh.position.set(L.jBoxX, L.jBoxY, L.jBoxZ);
  animGroup.add(jBoxMesh);
  jBoxGeo.dispose();

  const jDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jBoxW * 0.86, L.jBoxH * 0.86, 0.024 * S, 0.008 * S, 1, 2.4));
  const jDoorMesh = makeMesh('junction_box_door', jDoorGeo, matIron);
  jDoorMesh.position.set(L.jBoxX, L.jBoxY, L.jBoxZ + L.jBoxD * 0.5 + 0.006 * S);
  animGroup.add(jDoorMesh);
  jDoorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.026 * S, 0.006 * S, 1, 2.4));
  const latchMesh = makeMesh('junction_box_latch', latchGeo, matBrass);
  latchMesh.position.set(L.jBoxX + L.jBoxW * 0.36, L.jBoxY, L.jBoxZ + L.jBoxD * 0.5 + 0.016 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_junction_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(14, 14, w - 28, 52);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DOCK 04', w * 0.5, 42, w - 44);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, 86);
    ctx2d.lineTo(w * 0.36, 150);
    ctx2d.lineTo(w * 0.52, 150);
    ctx2d.lineTo(w * 0.44, 210);
    ctx2d.lineTo(w * 0.66, 134);
    ctx2d.lineTo(w * 0.50, 134);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 232, w - 36);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.08 });
  mountSurfaceDecal('junction_hazard_plate', jDoorMesh, matHazardDecal, [L.jBoxW * 0.62, L.jBoxW * 0.62], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // External Armored Electrical Conduit Pipe + Clamps
  const conduitPts = [
    [-L.rPoleBot - 0.022 * S, L.plinthH * 0.85, -0.02 * S],
    [-L.rPoleBot - 0.022 * S, L.jBoxY - 0.06 * S, -0.02 * S],
    [-L.rPoleMid - 0.022 * S, L.mastBaseY + L.mastLowerH + 0.14 * S, -0.02 * S],
    [-L.rPoleTop - 0.022 * S, L.crossBarY - 0.04 * S, -0.01 * S],
    [-L.rPoleTop * 0.5, L.crossBarY, L.crossBarZ * 0.65]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rPipe, 22, 8);
  const conduitMesh = markNamedPart(makeMesh('armored_conduit_pipe', conduitGeo, matIron));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const boxCablePts = [
    [L.jBoxX, L.jBoxY + L.jBoxH * 0.46, L.jBoxZ],
    [L.jBoxX, L.jBoxY + L.jBoxH * 0.62, L.jBoxZ - 0.04 * S],
    [L.rPoleBot * 0.6, L.jBoxY + L.jBoxH * 0.68, -0.02 * S]
  ];
  const boxCableGeo = makeTaperedTube(boxCablePts, L.rPipe * 0.85, 10, 8);
  const boxCable = makeMesh('junction_box_conduit', boxCableGeo, matRubber);
  animGroup.add(boxCable);
  boxCableGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.028 * S, 0.065 * S, 0.006 * S, 1, 2.4));
  for (let i = 0; i < 3; i++) {
    const t = 0.22 + i * 0.28;
    const cy = L.mastBaseY + L.mastH * t;
    const rx = (t < 0.34 ? L.rPoleBot : (L.rPoleMid + (L.rPoleTop - L.rPoleMid) * ((t - 0.34) / 0.66)));
    const cl = makeMesh(`conduit_clamp_${i + 1}`, clampGeo, matBrass);
    cl.position.set(-rx - 0.016 * S, cy, -0.018 * S);
    animGroup.add(cl);
  }
  clampGeo.dispose();

  // 5. Top Mast Cap, Cantilever Crossbar & Bracing Struts
  const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleTop + 0.024 * S, 0],
    [L.rPoleTop + 0.024 * S, 0.055 * S],
    [L.rPoleTop * 0.72, 0.11 * S],
    [0, 0.11 * S]
  ], 12));
  const topCap = markNamedPart(makeMesh('mast_top_cap', topCapGeo, matIron));
  topCap.position.y = L.mastTopY - 0.01 * S;
  animGroup.add(topCap);
  topCapGeo.dispose();

  // Top Maritime Obstruction Beacon
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.05, 0], [L.rBeacon * 0.92, 0.045 * S], [0, 0.045 * S]
  ], 10);
  const beaconBase = makeMesh('top_beacon_base', beaconBaseGeo, matIron);
  beaconBase.position.y = L.mastTopY + 0.095 * S;
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.84, 0], [L.rBeacon * 0.82, 0.055 * S], [L.rBeacon * 0.45, 0.098 * S], [0, 0.112 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('beacon_core', beaconDomeGeo, matBeacon, false));
  beaconCore.position.y = L.mastTopY + 0.138 * S;
  animGroup.add(beaconCore);
  beaconDomeGeo.dispose();

  // Forward Cantilever Arm & Horizontal Crossbar
  makeStrutBetween('cantilever_main_arm',
    [0, L.crossBarY, 0],
    [0, L.crossBarY, L.crossBarZ],
    0.036 * S, matPole, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );
  makeStrutBetween('cantilever_diag_brace',
    [0, L.crossBarY - 0.28 * S, L.rPoleTop * 0.6],
    [0, L.crossBarY - 0.02 * S, L.crossBarZ - 0.02 * S],
    0.022 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossBarW, 0.072 * S, 0.078 * S, 0.012 * S, 2, L.smoothEdge));
  const crossBarMesh = markNamedPart(makeMesh('floodlight_crossbar', crossBarGeo, matPole));
  crossBarMesh.position.set(0, L.crossBarY, L.crossBarZ);
  animGroup.add(crossBarMesh);
  crossBarGeo.dispose();

  if (L.lampNum >= 2) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(`crossbar_gusset_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.04 * S, L.crossBarY - 0.22 * S, 0.02 * S],
        [sx * (L.crossBarW * 0.36), L.crossBarY - 0.02 * S, L.crossBarZ],
        0.018 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 6. Articulated Floodlight Head Assembly (Zeroed Rest Pose Pivot + Tilted Offset)
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, [0, L.crossBarY + 0.045 * S, L.crossBarZ], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 55] }
  }));
  const lampHeadOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [0.34, 0, 0] });

  const lampXList = L.lampNum === 3
    ? [-0.46 * S, 0, 0.46 * S]
    : (L.lampNum === 2 ? [-0.26 * S, 0.26 * S] : [0]);

  const housingGeo = makeRecessedPanel(L.lampW, L.lampH, L.lampD, 0.036 * S, 0.088 * S, 0.012 * S, { upAxis: '+z' });
  const ledPlateGeo = makeRoundedBox(L.lampW - 0.086 * S, L.lampH - 0.086 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const glassGeo = makeRoundedBox(L.lampW - 0.076 * S, L.lampH - 0.076 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lampW + 0.024 * S, 0.024 * S, 0.14 * S, 0.006 * S, 1, 2.4));
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.lampH * 0.78, 0.048 * S, 0.004 * S, 1, 2.2));
  const knobGeo = new THREE.CylinderGeometry(0.024 * S, 0.022 * S, 8);

  for (const [idx, lx] of lampXList.entries()) {
    const tag = idx + 1;
    const ly = 0.15 * S;

    // U-Yoke Bracket anchored to crossbar
    const yokeHalf = L.lampW * 0.5 + 0.024 * S;
    const yokeGeo = makeTaperedTube([
      [lx - yokeHalf, ly, 0],
      [lx - yokeHalf, 0.01 * S, 0],
      [lx + yokeHalf, 0.01 * S, 0],
      [lx + yokeHalf, ly, 0]
    ], 0.016 * S, 12, 8);
    const yoke = makeMesh(`floodlight_yoke_${tag}`, yokeGeo, matIron);
    lampHeadOffset.add(yoke);
    yokeGeo.dispose();

    // Recessed Floodlight Housing
    const housing = markNamedPart(makeMesh(`floodlight_housing_${tag}`, housingGeo, matPole));
    housing.position.set(lx, ly, 0.02 * S);
    lampHeadOffset.add(housing);

    // Side Brass Tilt Knobs
    for (const sx of [-1, 1]) {
      const knob = makeMesh(`floodlight_knob_${tag}_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
      knob.rotation.z = Math.PI / 2;
      knob.position.set(lx + sx * (yokeHalf + 0.014 * S), ly, 0);
      lampHeadOffset.add(knob);
    }

    // Inner Emissive LED Reflector Core
    const ledCore = markNamedPart(makeMesh(`floodlight_emitter_${tag}`, ledPlateGeo, matLampCore, false));
    ledCore.position.set(lx, ly, 0.02 * S + L.lampD * 0.5 - 0.072 * S);
    lampHeadOffset.add(ledCore);

    // Tempered Front Glass Lens
    const lens = makeMesh(`floodlight_lens_${tag}`, glassGeo, matGlass, false);
    lens.position.set(lx, ly, 0.02 * S + L.lampD * 0.5 - 0.016 * S);
    lampHeadOffset.add(lens);

    // Upper Glare Shield Visor
    const visor = makeMesh(`floodlight_visor_${tag}`, visorGeo, matTrim);
    visor.position.set(lx, ly + L.lampH * 0.5 + 0.008 * S, 0.02 * S + L.lampD * 0.5 + 0.045 * S);
    visor.rotation.x = 0.14;
    lampHeadOffset.add(visor);

    // Rear Cooling Heatsink Fins (back_34 & top_down detail)
    for (let f = -2; f <= 2; f++) {
      const fin = makeMesh(`floodlight_fin_${tag}_${f + 3}`, finGeo, matIron);
      fin.position.set(lx + f * (L.lampW * 0.16), ly, 0.02 * S - L.lampD * 0.5 - 0.02 * S);
      lampHeadOffset.add(fin);
    }

    // Rear Looped Power Lead into Crossbar
    const leadGeo = makeTaperedTube([
      [lx, ly - 0.04 * S, 0.02 * S - L.lampD * 0.5],
      [lx, ly - 0.10 * S, -0.14 * S],
      [lx, -0.02 * S, -0.04 * S]
    ], 0.011 * S, 10, 6);
    const lead = makeMesh(`floodlight_lead_${tag}`, leadGeo, matRubber);
    lampHeadOffset.add(lead);
    leadGeo.dispose();
  }
  housingGeo.dispose();
  ledPlateGeo.dispose();
  glassGeo.dispose();
  visorGeo.dispose();
  finGeo.dispose();
  knobGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('vfx_emitter', lampHeadOffset, [0, 0.15 * S, 0.02 * S + L.lampD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.plinthH + 1.05 * S, L.rPoleBot + 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.mastTopY + 0.25 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_pole_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_pole_mast',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.mastBaseY + L.mastH * 0.5, 0],
    radius: L.rPoleBot * 1.25,
    height: L.mastH,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_floodlight_head',
    type: 'box',
    parentNode: lampHeadPivot,
    center: [0, 0.14 * S, 0.04 * S],
    halfExtents: [L.crossBarW * 0.52, L.lampH * 0.65, L.lampD * 0.85],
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