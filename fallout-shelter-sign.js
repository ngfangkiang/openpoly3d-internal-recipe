// Asset: fallout_shelter_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Role: Post-mounted Civil Defense fallout shelter signboard with directional arrow and night beacon
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'fallout_shelter_sign',
  name: 'Fallout Shelter Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['signage', 'fallout', 'shelter', 'civil_defense', 'industrial', 'hazard', 'post_apocalyptic', 'bunker'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground approach anchor directly in front of the shelter sign (+Z)',
    top_stack: 'Post cap mounting point for sirens, antennas, or status markers',
    wall_mount: 'Front signboard face anchor for overlays or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civil_yellow',
      options: ['civil_yellow', 'bunker_rust', 'vault_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.10,
      max: 3.20,
      step: 0.10
    },
    hasDirectionArrow: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeaconLamp: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Civil Defense Hero',
      values: { colorway: 'civil_yellow', accentColor: '', postHeight: 2.55, hasDirectionArrow: true, hasBeaconLamp: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Shelter Marker',
      values: { colorway: 'bunker_rust', accentColor: '', postHeight: 2.10, hasDirectionArrow: false, hasBeaconLamp: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Bunker Waypoint',
      values: { colorway: 'vault_cobalt', accentColor: '', postHeight: 3.20, hasDirectionArrow: true, hasBeaconLamp: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Emergency Night Beacon',
      values: { colorway: 'civil_yellow', accentColor: '#FF9E2C', postHeight: 2.65, hasDirectionArrow: true, hasBeaconLamp: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unlit Arrow Post',
      values: { colorway: 'bunker_rust', accentColor: '#00E5FF', postHeight: 2.40, hasDirectionArrow: true, hasBeaconLamp: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bunker_blast_hatch',
    'civil_defense_siren_pole',
    'radiation_hazard_barrel',
    'emergency_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civil_yellow', 'bunker_rust', 'vault_cobalt'], 'civil_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.10, 3.20, 2.55);
  const hasDirectionArrow = options.hasDirectionArrow !== undefined ? Boolean(options.hasDirectionArrow) : true;
  const hasBeaconLamp = options.hasBeaconLamp !== undefined ? Boolean(options.hasBeaconLamp) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasDirectionArrow, hasBeaconLamp, nightMode, scale: scaleVal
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
    civil_yellow: {
      frame: '#2B313A',
      plate: '#1E232A',
      signYellow: '#F2B83B',
      steel: '#8A95A3',
      concrete: '#7B8189',
      brass: '#D4A24C',
      lampShade: '#3D4852',
      beacon: '#FF9E2C'
    },
    bunker_rust: {
      frame: '#4D3629',
      plate: '#241E1A',
      signYellow: '#E0A43B',
      steel: '#7A6B60',
      concrete: '#76746E',
      brass: '#B88446',
      lampShade: '#5A3E2E',
      beacon: '#FF7B29'
    },
    vault_cobalt: {
      frame: '#263B59',
      plate: '#1B283C',
      signYellow: '#F4C948',
      steel: '#9AA8B8',
      concrete: '#7F8894',
      brass: '#D8B258',
      lampShade: '#2E496E',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.civil_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const plinthW = 0.56 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.56 * S;
  const basePlateW = 0.34 * S;
  const basePlateH = 0.036 * S;
  const postH = postHeight * S;
  const rPost = 0.056 * S;
  const signW = 0.74 * S;
  const signH = 0.96 * S;
  const signD = 0.068 * S;
  const signY = postH - 0.64 * S;
  const signZ = rPost + signD * 0.5 + 0.024 * S;
  const arrowW = 0.66 * S;
  const arrowH = 0.24 * S;
  const arrowD = 0.054 * S;
  const arrowY = signY - signH * 0.5 - arrowH * 0.5 - 0.095 * S;
  const arrowZ = rPost + arrowD * 0.5 + 0.024 * S;
  const lampY = postH + 0.06 * S;
  const lampZ = signZ + 0.26 * S;
  const jboxY = Math.max(plinthH + 0.52 * S, arrowY - 0.30 * S);
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, basePlateW, basePlateH,
    postH, rPost, signW, signH, signD, signY, signZ,
    arrowW, arrowH, arrowD, arrowY, arrowZ, lampY, lampZ, jboxY,
    hasDirectionArrow, hasBeaconLamp
  });

  const matConcrete = makeMat('mat_shelter_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_shelter_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.54,
    metalness: 0.30,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matPlate = makeMat('mat_shelter_plate', 'primary_surface', {
    color: pal.plate,
    roughness: 0.42,
    metalness: 0.16,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_shelter_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_shelter_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLampShade = makeMat('mat_shelter_shade', 'secondary_trim', {
    color: pal.lampShade,
    roughness: 0.40,
    metalness: 0.36
  });
  const matGlass = makeMat('mat_shelter_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_shelter_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civil_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_shelter_concrete) matByName.mat_shelter_concrete.color.set(p.concrete);
    if (matByName.mat_shelter_frame) matByName.mat_shelter_frame.color.set(p.frame);
    if (matByName.mat_shelter_plate) matByName.mat_shelter_plate.color.set(p.plate);
    if (matByName.mat_shelter_steel) matByName.mat_shelter_steel.color.set(p.steel);
    if (matByName.mat_shelter_brass) matByName.mat_shelter_brass.color.set(p.brass);
    if (matByName.mat_shelter_shade) matByName.mat_shelter_shade.color.set(p.lampShade);
    if (matByName.mat_shelter_beacon) {
      matByName.mat_shelter_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_shelter_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_shelter_beacon, bHex, 1.65);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, smooth, 0.90));
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.80, 0.042 * S, L.plinthD * 0.80, 0.014 * S, 2, smooth, 0.96));
  const collarMesh = makeMesh('plinth_collar', collarGeo, matConcrete);
  collarMesh.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateW, 0.010 * S, 2, smooth));
  const basePlate = markNamedPart(makeMesh('base_plate', plateGeo, matFrame));
  basePlate.position.set(0, L.plinthH + 0.032 * S + L.basePlateH * 0.5 - 0.008 * S, 0);
  animGroup.add(basePlate);
  plateGeo.dispose();

  const rAnchorBolt = 0.018 * S;
  const anchorBoltGeo = new THREE.CylinderGeometry(rAnchorBolt, rAnchorBolt * 1.15, 0.036 * S, 6);
  let boltIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`anchor_bolt_${boltIdx++}`, anchorBoltGeo, matBrass);
      bolt.position.set(sx * (L.basePlateW * 0.36), L.plinthH + 0.044 * S + 0.014 * S, sz * (L.basePlateW * 0.36));
      bolt.rotation.y = (rand() - 0.5) * 0.6;
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.11 * S, 0], [0.02 * S, 0.16 * S], [0, 0.16 * S]],
    0.024 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const gusset = makeMesh(`base_gusset_${side}`, gussetGeo, matFrame);
    gusset.position.set(sx * (L.rPost * 0.85), L.plinthH + 0.050 * S, 0);
    if (sx < 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const postBotY = L.plinthH + 0.02 * S;
  const postProfile = [
    [0, postBotY],
    [L.rPost * 1.28, postBotY],
    [L.rPost * 1.24, postBotY + 0.09 * S],
    [L.rPost * 1.04, postBotY + 0.14 * S],
    [L.rPost, postBotY + 0.20 * S],
    [L.rPost, L.postH - 0.04 * S],
    [L.rPost * 1.14, L.postH - 0.015 * S],
    [L.rPost * 1.10, L.postH],
    [0, L.postH]
  ];
  const postGeo = bakeConvexEdgeHighlight(makeLatheProfile(postProfile, 14));
  const mainPost = markNamedPart(makeMesh('main_post', postGeo, matSteel));
  animGroup.add(mainPost);
  postGeo.dispose();

  const capProfile = [
    [0, 0],
    [L.rPost * 1.24, 0],
    [L.rPost * 1.24, 0.022 * S],
    [L.rPost * 0.96, 0.052 * S],
    [L.rPost * 0.42, 0.068 * S],
    [0, 0.072 * S]
  ];
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 14));
  const postCap = markNamedPart(makeMesh('post_cap', capGeo, matFrame));
  postCap.position.set(0, L.postH - 0.010 * S, 0);
  animGroup.add(postCap);
  capGeo.dispose();

  const signFrameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.signW, L.signH, L.signD, 0.044 * S, 0.022 * S, 0.012 * S, { face: '+z' })
  );
  const signFrame = markNamedPart(makeMesh('sign_frame', signFrameGeo, matFrame));
  signFrame.position.set(0, L.signY, L.signZ);
  animGroup.add(signFrame);
  signFrameGeo.dispose();

  const signPlateW = L.signW - 0.096 * S;
  const signPlateH = L.signH - 0.096 * S;
  const signPlateD = 0.014 * S;
  const signPlateGeo = makeRoundedBox(signPlateW, signPlateH, signPlateD, 0.005 * S, 1, 2.4);
  const signFacePlate = markNamedPart(makeMesh('sign_face_plate', signPlateGeo, matPlate));
  signFacePlate.position.set(0, L.signY, L.signZ + L.signD * 0.5 - 0.014 * S);
  animGroup.add(signFacePlate);
  signPlateGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_fallout_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.signYellow;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.strokeStyle = '#38404A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    const cx = w * 0.5;
    const cy = h * 0.44;
    const rOuter = w * 0.31;

    ctx2d.fillStyle = pal.signYellow;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#181C22';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
    ctx2d.fill();

    const triAngles = [-Math.PI / 6, -5 * Math.PI / 6, Math.PI / 2];
    const rTriOuter = rOuter * 0.84;
    const rTriInner = rOuter * 0.10;
    ctx2d.fillStyle = pal.signYellow;
    for (const a of triAngles) {
      const a1 = a - Math.PI / 6;
      const a2 = a + Math.PI / 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rTriInner, cy + Math.sin(a) * rTriInner);
      ctx2d.lineTo(cx + Math.cos(a1) * rTriOuter, cy + Math.sin(a1) * rTriOuter);
      ctx2d.lineTo(cx + Math.cos(a2) * rTriOuter, cy + Math.sin(a2) * rTriOuter);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.signYellow;
    ctx2d.font = '900 58px Arial, sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FALLOUT', cx, h * 0.145, w - 92);
    ctx2d.fillText('SHELTER', cx, h * 0.815, w - 92);

    ctx2d.fillStyle = '#B8C2CC';
    ctx2d.font = '700 22px monospace';
    ctx2d.fillText('CIVIL DEFENSE  ·  SECTOR 07', cx, h * 0.905, w - 96);
  }, { width: 384, height: 512, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('sign_front_decal', signFacePlate, matSignDecal, [signPlateW * 0.95, signPlateH * 0.95], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_fallout_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7884';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C9D1D9';
    ctx2d.font = '700 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GOVT PROPERTY', w * 0.5, h * 0.30, w - 36);
    ctx2d.fillStyle = pal.signYellow;
    ctx2d.font = '900 30px monospace';
    ctx2d.fillText('CD-042-B', w * 0.5, h * 0.56, w - 36);
    ctx2d.fillStyle = '#9BA6B2';
    ctx2d.font = '700 18px monospace';
    ctx2d.fillText('INSP. 1968', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 192, roughness: 0.52, metalness: 0.22 });

  mountSurfaceDecal('sign_rear_decal', signFrame, matRearDecal, [L.signW * 0.58, L.signH * 0.28], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rCornerBolt = 0.014 * S;
  const cornerBoltGeo = new THREE.CylinderGeometry(rCornerBolt, rCornerBolt, 0.020 * S, 6);
  let sbIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const sb = makeMesh(`sign_corner_bolt_${sbIdx++}`, cornerBoltGeo, matBrass);
      sb.rotation.x = Math.PI * 0.5;
      sb.position.set(
        sx * (L.signW * 0.5 - 0.022 * S),
        L.signY + sy * (L.signH * 0.5 - 0.022 * S),
        L.signZ + L.signD * 0.5 + 0.004 * S
      );
      animGroup.add(sb);
    }
  }
  cornerBoltGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.68, 0.056 * S, 0.044 * S, 0.008 * S, 1, smooth));
  const clampProfile = [
    [0, -0.032 * S],
    [L.rPost * 1.32, -0.032 * S],
    [L.rPost * 1.32, 0.032 * S],
    [0, 0.032 * S]
  ];
  const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile(clampProfile, 12));
  for (const [bName, dy] of [['top', L.signH * 0.30], ['bot', -L.signH * 0.30]]) {
    const bracket = makeMesh(`back_bracket_${bName}`, bracketGeo, matSteel);
    bracket.position.set(0, L.signY + dy, L.signZ - L.signD * 0.5 - 0.012 * S);
    animGroup.add(bracket);

    const clampRing = makeMesh(`post_clamp_${bName}`, clampGeo, matFrame);
    clampRing.position.set(0, L.signY + dy, 0);
    animGroup.add(clampRing);
  }
  bracketGeo.dispose();

  if (L.hasDirectionArrow) {
    const arrowTiltZ = (rand() - 0.5) * 0.045;
    const arrowFrameGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(L.arrowW, L.arrowH, L.arrowD, 0.028 * S, 0.016 * S, 0.009 * S, { face: '+z' })
    );
    const arrowFrame = markNamedPart(makeMesh('arrow_frame', arrowFrameGeo, matFrame));
    arrowFrame.position.set(0, L.arrowY, L.arrowZ);
    arrowFrame.rotation.z = arrowTiltZ;
    animGroup.add(arrowFrame);
    arrowFrameGeo.dispose();

    const aPlateW = L.arrowW - 0.064 * S;
    const aPlateH = L.arrowH - 0.064 * S;
    const arrowPlateGeo = makeRoundedBox(aPlateW, aPlateH, 0.012 * S, 0.004 * S, 1, 2.4);
    const arrowPlate = makeMesh('arrow_face_plate', arrowPlateGeo, matPlate);
    arrowPlate.position.set(0, L.arrowY, L.arrowZ + L.arrowD * 0.5 - 0.011 * S);
    arrowPlate.rotation.z = arrowTiltZ;
    animGroup.add(arrowPlate);
    arrowPlateGeo.dispose();

    const matArrowDecal = makeCanvasDecal('mat_fallout_arrow_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signYellow;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#181C22';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);

      ctx2d.fillStyle = '#181C22';
      ctx2d.font = '900 44px Arial, sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAP. 250', 32, h * 0.52, w * 0.54);

      const ax = w * 0.64;
      const ay = h * 0.50;
      ctx2d.beginPath();
      ctx2d.moveTo(ax, ay - 16);
      ctx2d.lineTo(ax + 68, ay - 16);
      ctx2d.lineTo(ax + 68, ay - 36);
      ctx2d.lineTo(ax + 126, ay);
      ctx2d.lineTo(ax + 68, ay + 36);
      ctx2d.lineTo(ax + 68, ay + 16);
      ctx2d.lineTo(ax, ay + 16);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 384, height: 128, roughness: 0.44, metalness: 0.14 });

    mountSurfaceDecal('arrow_front_decal', arrowPlate, matArrowDecal, [aPlateW * 0.94, aPlateH * 0.92], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const aBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.arrowW * 0.56, 0.048 * S, 0.040 * S, 0.007 * S, 1, smooth));
    const aBracket = makeMesh('arrow_bracket', aBracketGeo, matSteel);
    aBracket.position.set(0, L.arrowY, L.arrowZ - L.arrowD * 0.5 - 0.010 * S);
    animGroup.add(aBracket);
    aBracketGeo.dispose();

    const aClamp = makeMesh('arrow_clamp', clampGeo, matFrame);
    aClamp.position.set(0, L.arrowY, 0);
    animGroup.add(aClamp);

    const aBoltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const ab = makeMesh(`arrow_bolt_${side}`, aBoltGeo, matBrass);
      ab.rotation.x = Math.PI * 0.5;
      ab.position.set(sx * (L.arrowW * 0.5 - 0.018 * S), L.arrowY, L.arrowZ + L.arrowD * 0.5 + 0.003 * S);
      animGroup.add(ab);
    }
    aBoltGeo.dispose();
  }
  clampGeo.dispose();

  if (L.hasBeaconLamp) {
    const rPipe = 0.018 * S;
    const armPts = [
      [0, L.postH - 0.13 * S, 0],
      [0, L.postH - 0.02 * S, 0.08 * S],
      [0, L.lampY + 0.16 * S, L.lampZ * 0.55],
      [0, L.lampY + 0.14 * S, L.lampZ],
      [0, L.lampY + 0.05 * S, L.lampZ]
    ];
    const armGeo = makeTaperedTube(armPts, rPipe, 18, 10, { capEnds: true });
    const lampArm = markNamedPart(makeMesh('lamp_arm', armGeo, matSteel));
    animGroup.add(lampArm);
    armGeo.dispose();

    const lampCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.024 * S],
      [L.rPost * 1.28, -0.024 * S],
      [L.rPost * 1.28, 0.024 * S],
      [0, 0.024 * S]
    ], 12));
    const lampCollar = makeMesh('lamp_collar', lampCollarGeo, matFrame);
    lampCollar.position.set(0, L.postH - 0.13 * S, 0);
    animGroup.add(lampCollar);
    lampCollarGeo.dispose();

    const shadeProfile = [
      [0, 0.070 * S],
      [0.036 * S, 0.070 * S],
      [0.044 * S, 0.042 * S],
      [0.115 * S, 0.008 * S],
      [0.145 * S, -0.034 * S],
      [0.132 * S, -0.038 * S],
      [0.088 * S, 0.004 * S],
      [0, 0.014 * S]
    ];
    const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile(shadeProfile, 16));
    const lampShade = markNamedPart(makeMesh('lamp_shade', shadeGeo, matLampShade));
    lampShade.position.set(0, L.lampY, L.lampZ);
    lampShade.rotation.x = 0.24;
    animGroup.add(lampShade);
    shadeGeo.dispose();

    const rBulb = 0.042 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 12, 10);
    const lampBulb = markNamedPart(makeMesh('lamp_bulb_core', bulbGeo, matBeacon, false));
    lampBulb.position.set(0, L.lampY - 0.028 * S, L.lampZ - 0.008 * S);
    animGroup.add(lampBulb);
    bulbGeo.dispose();

    const globeGeo = new THREE.SphereGeometry(rBulb * 1.48, 12, 10);
    const lampGlobe = makeMesh('lamp_glass_globe', globeGeo, matGlass, false);
    lampGlobe.position.set(0, L.lampY - 0.032 * S, L.lampZ - 0.008 * S);
    animGroup.add(lampGlobe);
    globeGeo.dispose();

    const rCage = rBulb * 1.66;
    const cageGeo = new THREE.TorusGeometry(rCage, 0.006 * S, 6, 16);
    for (const [ci, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
      const cage = makeMesh(`lamp_cage_ring_${ci}`, cageGeo, matBrass);
      cage.position.set(0, L.lampY - 0.032 * S, L.lampZ - 0.008 * S);
      cage.rotation.y = rotY;
      animGroup.add(cage);
    }
    cageGeo.dispose();

    const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.095 * S, 0.012 * S, 1, smooth));
    const jbox = markNamedPart(makeMesh('junction_box', jboxGeo, matFrame));
    jbox.position.set(-L.rPost - 0.045 * S, L.jboxY, 0);
    animGroup.add(jbox);
    jboxGeo.dispose();

    const rLed = 0.014 * S;
    const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
    const jLed = makeMesh('junction_led', ledGeo, matBeacon, false);
    jLed.position.set(-L.rPost - 0.045 * S, L.jboxY + 0.036 * S, 0.046 * S);
    animGroup.add(jLed);
    ledGeo.dispose();

    const condX = -L.rPost - 0.024 * S;
    const conduitPts = [
      [condX, L.jboxY + 0.06 * S, 0],
      [condX, L.signY, 0],
      [condX, L.postH - 0.16 * S, 0],
      [0, L.postH - 0.13 * S, 0]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.012 * S, 14, 8, { capEnds: true });
    const conduitPipe = makeMesh('conduit_pipe', conduitGeo, matSteel);
    animGroup.add(conduitPipe);
    conduitGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.042 * S, 0.005 * S, 1, smooth));
    for (const [si, sy] of [[1, L.jboxY + 0.28 * S], [2, L.signY + 0.18 * S]]) {
      const strap = makeMesh(`conduit_strap_${si}`, strapGeo, matBrass);
      strap.position.set(-L.rPost - 0.010 * S, sy, 0);
      animGroup.add(strap);
    }
    strapGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.postH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.signY, L.signZ + L.signD * 0.5 + 0.01 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mainPost, signFrame], {
    name: 'col_post_sign',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}