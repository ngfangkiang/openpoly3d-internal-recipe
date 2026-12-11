// Asset: airport_runway_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Elevated bidirectional aviation runway edge/taxiway light with frangible coupling, armored Fresnel dome, guard cage, and directional glare hood.

export const meta = {
  id: 'airport_runway_light',
  name: 'Airport Runway Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_emitter', 'aviation_beacon', 'customizable_colorway'],
  sceneTags: ['airport', 'runway', 'aviation', 'light', 'beacon', 'industrial', 'tarmac'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Optical Fresnel core center for runway strobe or beacon VFX attachment',
    top_stack: 'Top crown of dome or guard cage for status markers or weather sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aviation_yellow',
      options: ['aviation_yellow', 'tarmac_orange', 'military_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.38,
      max: 1.10,
      step: 0.04
    },
    hasGuardCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGlareHood: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Runway Edge Light',
      values: { colorway: 'aviation_yellow', accentColor: '', mastHeight: 0.68, hasGuardCage: true, hasGlareHood: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Taxiway Stub',
      values: { colorway: 'tarmac_orange', accentColor: '', mastHeight: 0.38, hasGuardCage: false, hasGlareHood: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Approach Beacon',
      values: { colorway: 'aviation_yellow', accentColor: '', mastHeight: 1.08, hasGuardCage: true, hasGlareHood: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Active Night Taxiway',
      values: { colorway: 'tarmac_orange', accentColor: '#00E5FF', mastHeight: 0.72, hasGuardCage: true, hasGlareHood: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hooded Threshold Light',
      values: { colorway: 'military_olive', accentColor: '#2EE87A', mastHeight: 0.84, hasGuardCage: false, hasGlareHood: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'airport_windsock_mast',
    'tarmac_guidance_sign',
    'runway_papi_light_bar',
    'airport_ground_power_unit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aviation_yellow', 'tarmac_orange', 'military_olive'], 'aviation_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 0.38, 1.10, 0.68);
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const hasGlareHood = options.hasGlareHood !== undefined ? Boolean(options.hasGlareHood) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasGuardCage, hasGlareHood, nightMode, scale: scaleVal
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
    aviation_yellow: { body: '#E8B024', iron: '#353C46', steel: '#B4C0CC', brass: '#D4A24C', pad: '#58606B', glass: '#B8E4FF', beam: '#FFAE2B' },
    tarmac_orange:   { body: '#E0622C', iron: '#2F3640', steel: '#B8C4D0', brass: '#C99846', pad: '#525A66', glass: '#9CE0FF', beam: '#00C8FF' },
    military_olive:  { body: '#5D6E48', iron: '#343A34', steel: '#9CA6A0', brass: '#B89444', pad: '#555A54', glass: '#A8F0C8', beam: '#2EE87A' }
  };
  const pal = PALETTES[colorway] || PALETTES.aviation_yellow;
  const beamHex = resolveHex(accentColor, pal.beam);

  const S = scaleVal;
  const padH = 0.052 * S;
  const rPad = 0.255 * S;
  const flangeH = 0.038 * S;
  const rFlange = 0.195 * S;
  const boxW = 0.215 * S;
  const boxH = 0.145 * S;
  const boxD = 0.195 * S;
  const boxBaseY = padH + flangeH - 0.008 * S;
  const boxCenterY = boxBaseY + boxH * 0.5;
  const couplingBaseY = boxBaseY + boxH - 0.006 * S;
  const couplingH = 0.088 * S;
  const mastBaseY = couplingBaseY + couplingH - 0.010 * S;
  const mastH = mastHeight * S;
  const rMast = 0.042 * S;
  const cupBaseY = mastBaseY + mastH - 0.012 * S;
  const cupH = 0.138 * S;
  const rCup = 0.132 * S;
  const clampY = cupBaseY + cupH;
  const clampH = 0.044 * S;
  const domeBaseY = clampY + clampH - 0.014 * S;
  const domeH = 0.235 * S;
  const rDome = 0.106 * S;
  const rCage = rDome + 0.024 * S;
  const cageTopY = domeBaseY + domeH + 0.026 * S;
  const totalTopY = hasGuardCage ? cageTopY + 0.018 * S : domeBaseY + domeH;

  const L = strictLayout({
    S, padH, rPad, flangeH, rFlange,
    boxW, boxH, boxD, boxBaseY, boxCenterY,
    couplingBaseY, couplingH, mastBaseY, mastH, rMast,
    cupBaseY, cupH, rCup, clampY, clampH,
    domeBaseY, domeH, rDome, rCage, cageTopY, totalTopY
  });

  const matPad = makeMat('mat_tarmac_pad', 'stone_mineral', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_runway_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_runway_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_runway_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_runway_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_runway_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_runway_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matBeam = makeMat('mat_runway_beam', 'emissive_core', {
    color: beamHex, roughness: 0.14, metalness: 0.12,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aviation_yellow;
    const bHex = rHex(applied.accentColor, p.beam);
    if (matByName.mat_tarmac_pad) matByName.mat_tarmac_pad.color.set(p.pad);
    if (matByName.mat_runway_body) matByName.mat_runway_body.color.set(p.body);
    if (matByName.mat_runway_iron) matByName.mat_runway_iron.color.set(p.iron);
    if (matByName.mat_runway_steel) matByName.mat_runway_steel.color.set(p.steel);
    if (matByName.mat_runway_brass) matByName.mat_runway_brass.color.set(p.brass);
    if (matByName.mat_runway_glass) matByName.mat_runway_glass.color.set(p.glass);
    if (matByName.mat_runway_beam) {
      matByName.mat_runway_beam.color.set(bHex);
      setDayEmissive(matByName.mat_runway_beam, bHex, 0.28);
      setNightEmissive(matByName.mat_runway_beam, bHex, 1.85);
    }
  });

  // 1. Tarmac Mounting Pad & Bolted Cast-Iron Flange
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rPad, 0],
    [L.rPad, L.padH * 0.62],
    [L.rPad * 0.91, L.padH],
    [0, L.padH]
  ], 16, null, 35);
  const padMesh = markNamedPart(makeMesh('base_tarmac_pad', padGeo, matPad));
  animGroup.add(padMesh);
  padGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.padH - 0.008 * S],
    [L.rFlange, L.padH - 0.008 * S],
    [L.rFlange, L.padH + L.flangeH * 0.58],
    [L.rFlange * 0.88, L.padH + L.flangeH],
    [0, L.padH + L.flangeH]
  ], 18, null, 32));
  const flangeMesh = markNamedPart(makeMesh('base_iron_flange', flangeGeo, matIron));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const washerGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.008 * S, 8);
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 6)));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rRing = L.rFlange * 0.80;
    const bx = Math.cos(ang) * rRing;
    const bz = Math.sin(ang) * rRing;
    const washer = makeMesh(`base_washer_${i + 1}`, washerGeo, matRubber);
    washer.position.set(bx, L.padH + L.flangeH + 0.002 * S, bz);
    animGroup.add(washer);

    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(bx, L.padH + L.flangeH + 0.013 * S, bz);
    bolt.rotation.y = ang;
    animGroup.add(bolt);
  }
  washerGeo.dispose();
  boltGeo.dispose();

  // 2. Transformer Junction Box, Rear Service Recess, Front Spec Decal & Asymmetric Conduit
  const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.018 * S, 2, 2.4, 0.94));
  const boxMesh = markNamedPart(makeMesh('junction_housing', boxGeo, matIron));
  boxMesh.position.set(0, L.boxCenterY, 0);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.boxW * 0.68, L.boxH * 0.64, 0.026 * S, 0.016 * S, 0.014 * S, 0.005 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('junction_rear_service_plate', rearPanelGeo, matSteel));
  rearPanel.position.set(0, L.boxCenterY, -L.boxD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.boxH * 0.66, 0.018 * S, 0.004 * S, 1, 2.6));
  for (const [idx, sx] of [-1, 1].entries()) {
    const rib = makeMesh(`junction_side_rib_${idx + 1}`, ribGeo, matBody);
    rib.position.set(sx * (L.boxW * 0.5 + 0.002 * S), L.boxCenterY, -0.028 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_runway_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B024';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 26, h - 22);
      ctx2d.lineTo(x + 12, h - 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E8B024';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F6F8FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RWY 09L', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#E8B024';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('FAA L-861 · 6.6A', w * 0.5, h * 0.64, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18 });

  mountSurfaceDecal('junction_front_spec_decal', boxMesh, matSpecDecal, [L.boxW * 0.72, L.boxH * 0.56], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const ledBezel = makeMesh('status_led_bezel', new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.014 * S, 10), matSteel);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.boxW * 0.36, L.boxCenterY + L.boxH * 0.28, L.boxD * 0.5 + 0.002 * S);
  animGroup.add(ledBezel);

  const ledLens = makeMesh('status_led_core', new THREE.SphereGeometry(0.010 * S, 10, 8), matBeam, false);
  ledLens.position.set(L.boxW * 0.36, L.boxCenterY + L.boxH * 0.28, L.boxD * 0.5 + 0.009 * S);
  animGroup.add(ledLens);

  // Asymmetric +X Armored Power Conduit
  const conduitPts = [
    [L.boxW * 0.45, L.boxCenterY - 0.015 * S, 0.015 * S],
    [L.boxW * 0.74, L.boxCenterY - 0.022 * S, 0.018 * S],
    [L.boxW * 0.86, L.padH + L.flangeH + 0.032 * S, 0.020 * S],
    [L.boxW * 0.88, L.padH * 0.55, 0.020 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, [0.020 * S, 0.019 * S, 0.019 * S, 0.022 * S], 14, 10);
  const conduitMesh = markNamedPart(makeMesh('power_conduit_cable', conduitGeo, matRubber));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const glandNut = makeMesh('conduit_gland_nut', bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.024 * S, 6))), matBrass);
  glandNut.rotation.z = Math.PI * 0.5;
  glandNut.position.set(L.boxW * 0.51, L.boxCenterY - 0.015 * S, 0.015 * S);
  animGroup.add(glandNut);

  const floorGland = makeMesh('conduit_floor_socket', bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.029 * S, 0.033 * S, 0.024 * S, 6))), matBrass);
  floorGland.position.set(L.boxW * 0.88, L.padH + 0.006 * S, 0.020 * S);
  animGroup.add(floorGland);

  // 3. Frangible Shear Coupling & Aviation Mast
  const couplingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.couplingBaseY],
    [0.068 * S, L.couplingBaseY],
    [0.068 * S, L.couplingBaseY + L.couplingH * 0.28],
    [0.050 * S, L.couplingBaseY + L.couplingH * 0.44],
    [0.036 * S, L.couplingBaseY + L.couplingH * 0.54],
    [0.056 * S, L.couplingBaseY + L.couplingH * 0.72],
    [0.058 * S, L.couplingBaseY + L.couplingH],
    [0, L.couplingBaseY + L.couplingH]
  ], 16, null, 28));
  const couplingMesh = markNamedPart(makeMesh('frangible_coupling', couplingGeo, matSteel));
  animGroup.add(couplingMesh);
  couplingGeo.dispose();

  const mastGeo = makeLatheProfile([
    [0, L.mastBaseY],
    [L.rMast * 1.18, L.mastBaseY],
    [L.rMast * 1.18, L.mastBaseY + 0.045 * S],
    [L.rMast * 1.02, L.mastBaseY + 0.065 * S],
    [L.rMast * 0.94, L.mastBaseY + L.mastH - 0.055 * S],
    [L.rMast * 1.32, L.mastBaseY + L.mastH - 0.015 * S],
    [L.rMast * 1.32, L.mastBaseY + L.mastH],
    [0, L.mastBaseY + L.mastH]
  ], 18, null, 35);
  const mastMesh = markNamedPart(makeMesh('aviation_mast_column', mastGeo, matBody));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, 0],
    [L.rMast * 1.10, 0],
    [L.rMast * 1.10, 0.068 * S],
    [0, 0.068 * S]
  ], 18, null, 35);
  const mastBand = markNamedPart(makeMesh('mast_contrast_band', bandGeo, matIron));
  mastBand.position.set(0, L.mastBaseY + L.mastH * 0.50 - 0.034 * S, 0);
  animGroup.add(mastBand);
  bandGeo.dispose();

  // 4. Ribbed Lamp Head Chassis, Clamping Ring & Side Quick-Release Latches
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.cupBaseY],
    [L.rMast * 1.25, L.cupBaseY],
    [L.rCup * 0.84, L.cupBaseY + L.cupH * 0.24],
    [L.rCup * 0.96, L.cupBaseY + L.cupH * 0.34],
    [L.rCup * 0.88, L.cupBaseY + L.cupH * 0.44],
    [L.rCup * 0.99, L.cupBaseY + L.cupH * 0.56],
    [L.rCup * 0.91, L.cupBaseY + L.cupH * 0.68],
    [L.rCup, L.cupBaseY + L.cupH * 0.82],
    [L.rCup, L.cupBaseY + L.cupH],
    [0, L.cupBaseY + L.cupH]
  ], 22, null, 28));
  const cupMesh = markNamedPart(makeMesh('lamp_head_housing', cupGeo, matBody));
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.clampY - 0.008 * S],
    [L.rCup * 1.07, L.clampY - 0.008 * S],
    [L.rCup * 1.07, L.clampY + L.clampH * 0.72],
    [L.rCup * 0.96, L.clampY + L.clampH],
    [0, L.clampY + L.clampH]
  ], 22, null, 28));
  const clampMesh = markNamedPart(makeMesh('lamp_clamp_collar', clampGeo, matIron));
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.056 * S, 0.034 * S, 0.006 * S, 1, 2.6));
  const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.044 * S, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clasp = makeMesh(`lamp_clasp_${tag}`, claspGeo, matBrass);
    clasp.position.set(sx * (L.rCup * 1.07 + 0.006 * S), L.clampY + L.clampH * 0.25, 0);
    animGroup.add(clasp);

    const pin = makeMesh(`lamp_clasp_pin_${tag}`, pinGeo, matSteel);
    pin.rotation.x = Math.PI * 0.5;
    pin.position.set(sx * (L.rCup * 1.07 + 0.012 * S), L.clampY + L.clampH * 0.55, 0);
    animGroup.add(pin);
  }
  claspGeo.dispose();
  pinGeo.dispose();

  const sightTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.032 * S, 0.005 * S, 1, 2.6));
  const sightTab = makeMesh('lamp_rear_alignment_sight', sightTabGeo, matSteel);
  sightTab.position.set(0, L.clampY + L.clampH * 0.45, -L.rCup * 1.04);
  animGroup.add(sightTab);
  sightTabGeo.dispose();

  // 5. Internal Reflector, Fresnel Emissive Core & Armored Glass Dome
  const reflectorGeo = makeLatheProfile([
    [0, L.domeBaseY],
    [L.rDome * 0.80, L.domeBaseY],
    [L.rDome * 0.86, L.domeBaseY + 0.034 * S],
    [L.rDome * 0.52, L.domeBaseY + 0.022 * S],
    [0, L.domeBaseY + 0.022 * S]
  ], 18, null, 30);
  const reflectorMesh = markNamedPart(makeMesh('lamp_reflector_dish', reflectorGeo, matSteel));
  animGroup.add(reflectorMesh);
  reflectorGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, L.domeBaseY + 0.018 * S],
    [L.rDome * 0.42, L.domeBaseY + 0.018 * S],
    [L.rDome * 0.54, L.domeBaseY + 0.065 * S],
    [L.rDome * 0.48, L.domeBaseY + 0.112 * S],
    [L.rDome * 0.52, L.domeBaseY + 0.148 * S],
    [L.rDome * 0.36, L.domeBaseY + 0.182 * S],
    [0, L.domeBaseY + 0.194 * S]
  ], 18, null, 24);
  const coreMesh = markNamedPart(makeMesh('fresnel_beacon_core', coreGeo, matBeam, false));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const lensRingGeo = new THREE.TorusGeometry(L.rDome * 0.62, 0.007 * S, 8, 18);
  for (const [idx, yFrac] of [0.28, 0.52, 0.74].entries()) {
    const ring = makeMesh(`fresnel_prism_ring_${idx + 1}`, lensRingGeo, matSteel, false);
    ring.rotation.x = Math.PI * 0.5;
    ring.scale.setScalar(idx === 2 ? 0.82 : 1.0);
    ring.position.set(0, L.domeBaseY + L.domeH * yFrac, 0);
    animGroup.add(ring);
  }
  lensRingGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, L.domeBaseY],
    [L.rDome, L.domeBaseY],
    [L.rDome * 1.02, L.domeBaseY + L.domeH * 0.34],
    [L.rDome * 0.96, L.domeBaseY + L.domeH * 0.62],
    [L.rDome * 0.76, L.domeBaseY + L.domeH * 0.84],
    [L.rDome * 0.42, L.domeBaseY + L.domeH * 0.96],
    [0, L.domeBaseY + L.domeH]
  ], 22, null, 55);
  const domeMesh = markNamedPart(makeMesh('fresnel_glass_dome', domeGeo, matGlass, false));
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 6. Structure Option A: 4-Bar Armored Protective Guard Cage
  if (hasGuardCage) {
    const cageRibAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < cageRibAngles.length; i++) {
      const ang = cageRibAngles[i];
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const pts = [
        [ca * (L.rCup * 0.95), L.clampY + L.clampH * 0.55, sa * (L.rCup * 0.95)],
        [ca * L.rCage, L.domeBaseY + L.domeH * 0.36, sa * L.rCage],
        [ca * (L.rCage * 0.94), L.domeBaseY + L.domeH * 0.74, sa * (L.rCage * 0.94)],
        [ca * (L.rCage * 0.52), L.cageTopY - 0.012 * S, sa * (L.rCage * 0.52)],
        [0, L.cageTopY, 0]
      ];
      const ribTube = makeTaperedTube(pts, 0.0085 * S, 12, 8);
      const ribMesh = makeMesh(`guard_cage_rib_${i + 1}`, ribTube, matSteel);
      animGroup.add(ribMesh);
      ribTube.dispose();
    }

    const midHalo = markNamedPart(makeMesh('guard_cage_mid_ring', new THREE.TorusGeometry(L.rCage, 0.008 * S, 8, 22), matSteel));
    midHalo.rotation.x = Math.PI * 0.5;
    midHalo.position.set(0, L.domeBaseY + L.domeH * 0.44, 0);
    animGroup.add(midHalo);

    const crownBoss = markNamedPart(makeMesh('guard_cage_crown_cap', bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.028 * S, 0.032 * S, 0.018 * S, 8))), matIron));
    crownBoss.position.set(0, L.cageTopY + 0.004 * S, 0);
    animGroup.add(crownBoss);
  }

  // 7. Structure Option B: Directional Aviation Glare Hood
  if (hasGlareHood) {
    const hoodRadius = hasGuardCage ? L.rCage + 0.022 * S : L.rDome + 0.024 * S;
    const hoodBackGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
      hoodRadius * 2.15, L.domeH * 0.88, 0.014 * S, 2.2 / S, 0.35 / S, { segX: 12, segY: 8, oval: 0.08 }
    ));
    const hoodBack = markNamedPart(makeMesh('glare_hood_shroud', hoodBackGeo, matIron));
    hoodBack.rotation.y = Math.PI;
    hoodBack.position.set(0, L.domeBaseY + L.domeH * 0.50, -hoodRadius * 0.96);
    animGroup.add(hoodBack);
    hoodBackGeo.dispose();

    const hoodBrowGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
      hoodRadius * 2.10, hoodRadius * 1.45, 0.014 * S, 1.9 / S, 0.65 / S, { segX: 12, segY: 8, oval: 0.18 }
    ));
    const hoodBrow = markNamedPart(makeMesh('glare_hood_visor', hoodBrowGeo, matBody));
    hoodBrow.rotation.set(-Math.PI * 0.44, 0, 0);
    hoodBrow.position.set(0, L.domeBaseY + L.domeH + (hasGuardCage ? 0.044 * S : 0.026 * S), 0.012 * S);
    animGroup.add(hoodBrow);
    hoodBrowGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const arm = makeStrutBetween(
        `glare_hood_bracket_${tag}`,
        [sx * (L.rCup * 0.98), L.clampY + L.clampH * 0.55, -0.025 * S],
        [sx * (hoodRadius * 0.96), L.domeBaseY + L.domeH * 0.52, -hoodRadius * 0.42],
        [0.012 * S, 0.010 * S],
        matSteel,
        { embed: 0.014 * S, parent: animGroup }
      );
      markNamedPart(arm);
    }
  }

  // 8. Sockets & Analytical Collider
  addSocket('slot_1', animGroup, [0, L.domeBaseY + L.domeH * 0.45, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalTopY + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_runway_light_body',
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