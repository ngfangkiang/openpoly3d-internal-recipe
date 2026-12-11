// Asset: minefield_warning_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Stylized Industrial Hazard
// Features: Chamfered hazard board + 512px skull/mine decal, rear steel rails, solar strobe beacon, sandbag ballast

export const meta = {
  id: 'minefield_warning_sign',
  name: 'Minefield Warning Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['signage', 'warning', 'minefield', 'military', 'hazard', 'tactical', 'beacon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of beacon cage or rain cap for status VFX or lightweight attachments',
    slot_1: 'Front plinth ledge for small ground markers, flares, or tactical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'military_red', 'arctic_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.65,
      max: 2.85,
      step: 0.10
    },
    hasBeaconAndSandbags: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSecondaryPlacard: {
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
      label: 'Perimeter Minefield Sign',
      values: { colorway: 'hazard_yellow', accentColor: '', postHeight: 2.15, hasBeaconAndSandbags: true, hasSecondaryPlacard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Field Trail Marker',
      values: { colorway: 'military_red', accentColor: '', postHeight: 1.65, hasBeaconAndSandbags: false, hasSecondaryPlacard: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Fortified Sector Beacon',
      values: { colorway: 'hazard_yellow', accentColor: '#FF5522', postHeight: 2.85, hasBeaconAndSandbags: true, hasSecondaryPlacard: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Strobe Perimeter',
      values: { colorway: 'military_red', accentColor: '#FF3B3B', postHeight: 2.25, hasBeaconAndSandbags: true, hasSecondaryPlacard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arctic Outpost Sign',
      values: { colorway: 'arctic_olive', accentColor: '#FF9E2C', postHeight: 2.45, hasBeaconAndSandbags: false, hasSecondaryPlacard: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'barbed_wire_barricade',
    'sandbag_bunker_wall',
    'anti_tank_czech_hedgehog',
    'portable_radar_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeSubdividedSheet, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'military_red', 'arctic_olive'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.65, 2.85, 2.15);
  const hasBeaconAndSandbags = options.hasBeaconAndSandbags !== undefined ? Boolean(options.hasBeaconAndSandbags) : true;
  const hasSecondaryPlacard = options.hasSecondaryPlacard !== undefined ? Boolean(options.hasSecondaryPlacard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasBeaconAndSandbags, hasSecondaryPlacard, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hazard_yellow: {
      signBg: '#E6B422', signTrim: '#2A2F36', post: '#434B54', hardware: '#B8C2CC',
      concrete: '#7D848C', bag: '#A18E6D', pennant: '#D94436', beacon: '#FF9E2C',
      glass: '#FFB85C', decalFg: '#1D2126', decalAccent: '#C9322B'
    },
    military_red: {
      signBg: '#C63632', signTrim: '#262A30', post: '#3B4249', hardware: '#C4A052',
      concrete: '#747B82', bag: '#8F8267', pennant: '#E8B422', beacon: '#FF3B3B',
      glass: '#FF7066', decalFg: '#F8F2E4', decalAccent: '#F2C12E'
    },
    arctic_olive: {
      signBg: '#6B7A5C', signTrim: '#2D3338', post: '#4C545B', hardware: '#B5BFC7',
      concrete: '#8F98A0', bag: '#B6B1A2', pennant: '#E0642A', beacon: '#FF8C24',
      glass: '#FFAA55', decalFg: '#F4F1E8', decalAccent: '#E04832'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const plinthW = 0.56 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.52 * S;
  const postH = postHeight * S;
  const postW = 0.088 * S;
  const postD = 0.088 * S;
  const signW = 0.68 * S;
  const signH = 0.56 * S;
  const signD = 0.036 * S;
  const signY = postH - 0.36 * S;
  const signZ = postD * 0.5 + 0.044 * S;
  const placardW = 0.54 * S;
  const placardH = 0.22 * S;
  const placardD = 0.028 * S;
  const placardY = signY - signH * 0.5 - 0.055 * S - placardH * 0.5;
  const placardZ = postD * 0.5 + 0.038 * S;
  const rBeacon = 0.078 * S;
  const beaconBaseY = postH;
  const beaconH = 0.21 * S;
  const rBag = 0.145 * S;
  const rBolt = 0.013 * S;
  const solarW = 0.24 * S;
  const solarH = 0.024 * S;
  const solarD = 0.18 * S;
  const L = strictLayout({
    S, plinthW, plinthH, plinthD, postH, postW, postD,
    signW, signH, signD, signY, signZ,
    placardW, placardH, placardD, placardY, placardZ,
    rBeacon, beaconBaseY, beaconH, rBag, rBolt,
    solarW, solarH, solarD, hasBeaconAndSandbags, hasSecondaryPlacard
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.45;
  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matPost = makeMat('mat_sign_post', 'metal_hardware', {
    color: pal.post, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSignBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.signBg, roughness: 0.44, metalness: 0.14, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.signTrim, roughness: 0.50, metalness: 0.24, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_sign_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSandbag = makeMat('mat_sign_sandbag', 'cloth_accent', {
    color: pal.bag, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matPennant = makeMat('mat_sign_pennant', 'cloth_accent', {
    color: pal.pennant, roughness: 0.76, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.25,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_post) matByName.mat_sign_post.color.set(p.post);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.signBg);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.signTrim);
    if (matByName.mat_sign_hardware) matByName.mat_sign_hardware.color.set(p.hardware);
    if (matByName.mat_sign_sandbag) matByName.mat_sign_sandbag.color.set(p.bag);
    if (matByName.mat_sign_pennant) matByName.mat_sign_pennant.color.set(p.pennant);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(p.glass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.25);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.85);
    }
  });

  // 1. Concrete Foundation Plinth, Base Flange & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smoothVal, 0.88));
  const plinthMesh = markNamedPart(makeMesh('sign_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.145 * S, 0.024 * S],
    [0.105 * S, 0.036 * S],
    [0.088 * S, 0.115 * S],
    [0.072 * S, 0.135 * S],
    [0, 0.135 * S]
  ], 12));
  const flangeMesh = markNamedPart(makeMesh('post_base_flange', flangeGeo, matTrim));
  flangeMesh.position.set(0, L.plinthH - 0.012 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const hexBoltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hexBoltGeo, matHardware);
      bolt.position.set(sx * (L.plinthW * 0.34), L.plinthH + 0.004 * S, sz * (L.plinthD * 0.34));
      animGroup.add(bolt);
    }
  }

  // 2. Main Structural Steel Post, Rear Spine Rib & Diagonal Brace
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - L.plinthH * 0.5, L.postD, 0.014 * S, 2, smoothVal, 0.94));
  const postMesh = markNamedPart(makeMesh('sign_main_post', postGeo, matPost));
  postMesh.position.set(0, L.plinthH * 0.5 + (L.postH - L.plinthH * 0.5) * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.46, L.postH * 0.72, 0.028 * S, 0.006 * S, 1, 2.6));
  const spineMesh = makeMesh('post_rear_spine', spineGeo, matTrim);
  spineMesh.position.set(0, L.plinthH + L.postH * 0.38, -L.postD * 0.5 - 0.008 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.11 * S, L.postD + 0.022 * S, 0.010 * S, 1, 2.5));
  const midCollar = makeMesh('post_hazard_collar', collarGeo, matSignBody);
  midCollar.position.set(0, L.plinthH + L.postH * 0.28, 0);
  animGroup.add(midCollar);
  collarGeo.dispose();

  const rearBrace = markNamedPart(makeStrutBetween(
    'post_rear_brace',
    [0, L.plinthH - 0.01 * S, -L.plinthD * 0.36],
    [0, L.plinthH + L.postH * 0.32, -L.postD * 0.45],
    [0.022 * S, 0.018 * S],
    matTrim,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  ));

  // 3. Hero Warning Signboard, Crown Chevron, Corner Gussets & Rear Brackets
  const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.020 * S, 2, smoothVal));
  const signPlateMesh = markNamedPart(makeMesh('hero_warning_board', signPlateGeo, matSignBody));
  signPlateMesh.position.set(0, L.signY, L.signZ);
  animGroup.add(signPlateMesh);
  signPlateGeo.dispose();

  const crownPts = [
    [-0.14 * S, 0],
    [0.14 * S, 0],
    [0.09 * S, 0.072 * S],
    [0, 0.115 * S],
    [-0.09 * S, 0.072 * S]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.signD * 0.78, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const crownMesh = makeMesh('sign_top_chevron_crest', crownGeo, matTrim);
  crownMesh.position.set(0, L.signY + L.signH * 0.5 - 0.012 * S, L.signZ);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, L.signD + 0.014 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const gx = sx * (L.signW * 0.5 - 0.026 * S);
      const gy = L.signY + sy * (L.signH * 0.5 - 0.026 * S);
      const gusset = makeMesh(`sign_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, gussetGeo, matTrim);
      gusset.position.set(gx, gy, L.signZ);
      animGroup.add(gusset);

      const rivetF = makeMesh(`sign_rivet_f_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matHardware);
      rivetF.position.set(gx, gy, L.signZ + L.signD * 0.5 + 0.008 * S);
      animGroup.add(rivetF);
    }
  }
  gussetGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.82, 0.044 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.056 * S, L.postD + 0.042 * S, 0.008 * S, 1, 2.5));
  for (const [rIdx, ryOff] of [[1, L.signH * 0.25], [2, -L.signH * 0.25]]) {
    const rail = makeMesh(`sign_rear_rail_${rIdx}`, railGeo, matTrim);
    rail.position.set(0, L.signY + ryOff, L.signZ - L.signD * 0.5 - 0.010 * S);
    animGroup.add(rail);

    const clamp = makeMesh(`sign_post_clamp_${rIdx}`, clampGeo, matHardware);
    clamp.position.set(0, L.signY + ryOff, 0);
    animGroup.add(clamp);

    for (const sx of [-1, 1]) {
      const clampBolt = makeMesh(`sign_clamp_bolt_${rIdx}_${sx > 0 ? 'l' : 'r'}`, hexBoltGeo, matHardware);
      clampBolt.rotation.x = Math.PI * 0.5;
      clampBolt.position.set(sx * (L.postW * 0.5 + 0.008 * S), L.signY + ryOff, -L.postD * 0.5 - 0.022 * S);
      animGroup.add(clampBolt);
    }
  }
  railGeo.dispose();
  clampGeo.dispose();

  // 4. Front 512px Minefield Hazard Decal & Rear Inspection Plate Decal
  const matFrontDecal = makeCanvasDecal('mat_minefield_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);

    // Outer double border
    ctx2d.strokeStyle = pal.decalFg;
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    // Top hazard header band
    ctx2d.fillStyle = pal.decalAccent;
    ctx2d.fillRect(36, 36, w - 72, 92);
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DANGER', w * 0.5, 84, w - 104);

    // Central warning triangle
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 146);
    ctx2d.lineTo(w * 0.79, 368);
    ctx2d.lineTo(w * 0.21, 368);
    ctx2d.closePath();
    ctx2d.fillStyle = pal.decalAccent;
    ctx2d.fill();
    ctx2d.lineWidth = 12;
    ctx2d.strokeStyle = pal.decalFg;
    ctx2d.stroke();

    // Inner bright triangle
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 174);
    ctx2d.lineTo(w * 0.74, 352);
    ctx2d.lineTo(w * 0.26, 352);
    ctx2d.closePath();
    ctx2d.fillStyle = '#F7D24B';
    ctx2d.fill();

    // Stylized skull & crossbones / blast icon inside triangle
    ctx2d.strokeStyle = '#1B1F24';
    ctx2d.lineWidth = 11;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.41, 304);
    ctx2d.lineTo(w * 0.59, 338);
    ctx2d.moveTo(w * 0.59, 304);
    ctx2d.lineTo(w * 0.41, 338);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1B1F24';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 266, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.5 - 18, 286, 36, 20);

    ctx2d.fillStyle = '#F7D24B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 - 12, 264, 8, 0, Math.PI * 2);
    ctx2d.arc(w * 0.5 + 12, 264, 8, 0, Math.PI * 2);
    ctx2d.fill();

    // Bottom bold "MINES" typography
    ctx2d.fillStyle = pal.decalFg;
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.fillText('MINES', w * 0.5, 428, w - 96);
  }, {
    width: 512, height: 512, roughness: 0.40, metalness: 0.08, transparent: false
  });
  mountSurfaceDecal('sign_front_graphic', signPlateMesh, matFrontDecal, [L.signW * 0.84, L.signH * 0.82], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_minefield_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#30363E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA8B3';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D6DCE2';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 04-B', w * 0.5, h * 0.36, w - 40);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillStyle = '#E6B422';
    ctx2d.fillText('MOD-11 PERIMETER', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.25, transparent: false });
  mountSurfaceDecal('sign_rear_plate', signPlateMesh, matRearDecal, [L.signW * 0.42, L.signH * 0.24], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Optional Secondary Lower Placard & Asymmetric Side Warning Pennant
  if (L.hasSecondaryPlacard) {
    const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.placardW, L.placardH, L.placardD, 0.012 * S, 2, smoothVal));
    const placardMesh = markNamedPart(makeMesh('secondary_warning_placard', placardGeo, matTrim));
    placardMesh.position.set(0, L.placardY, L.placardZ);
    animGroup.add(placardMesh);
    placardGeo.dispose();

    const pClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.030 * S, 0.046 * S, L.postD + 0.036 * S, 0.007 * S, 1, 2.5));
    const pClamp = makeMesh('placard_post_clamp', pClampGeo, matHardware);
    pClamp.position.set(0, L.placardY, 0);
    animGroup.add(pClamp);
    pClampGeo.dispose();

    const matPlacardDecal = makeCanvasDecal('mat_placard_keepout_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(0, 0, w, h);
      // Top & bottom hazard stripe bars
      ctx2d.fillStyle = '#E8B422';
      ctx2d.fillRect(0, 0, w, 34);
      ctx2d.fillRect(0, h - 34, w, 34);
      ctx2d.fillStyle = '#1E2228';
      for (let sx = -40; sx < w + 40; sx += 44) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + 20, 0);
        ctx2d.lineTo(sx + 4, 34);
        ctx2d.lineTo(sx - 16, 34);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(sx, h - 34);
        ctx2d.lineTo(sx + 20, h - 34);
        ctx2d.lineTo(sx + 4, h);
        ctx2d.lineTo(sx - 16, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#FFF5E1';
      ctx2d.font = 'bold 62px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('KEEP OUT', w * 0.5, h * 0.44, w - 48);
      ctx2d.fillStyle = '#FF6448';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('LIVE ORDNANCE AREA', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: false });
    mountSurfaceDecal('placard_front_graphic', placardMesh, matPlacardDecal, [L.placardW * 0.90, L.placardH * 0.84], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric side warning pennant on +X arm
    const armY = L.placardY - 0.14 * S;
    makeStrutBetween('pennant_arm', [L.postW * 0.4, armY, 0], [L.postW * 0.5 + 0.24 * S, armY, 0], 0.012 * S, matHardware, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
    const pennantGeo = makeSubdividedSheet(0.20 * S, 0.24 * S, 0.006 * S, {
      segX: 5, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.14,
      curveZ: 0.028 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
    });
    const pennantMesh = markNamedPart(makeMesh('side_warning_pennant', pennantGeo, matPennant));
    pennantMesh.position.set(L.postW * 0.5 + 0.13 * S, armY - 0.004 * S, 0);
    pennantMesh.receiveShadow = false;
    animGroup.add(pennantMesh);
    pennantGeo.dispose();
  }

  // 6. Top Solar Strobe Beacon Cage + Sandbag Ballast Cluster (OR Clean Rain Cap)
  let topSocketY = L.postH + 0.06 * S;
  if (L.hasBeaconAndSandbags) {
    const capBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.18, 0],
      [L.rBeacon * 1.18, 0.036 * S],
      [L.rBeacon * 1.04, 0.052 * S],
      [L.rBeacon * 0.96, 0.072 * S],
      [0, 0.072 * S]
    ], 14));
    const capBase = markNamedPart(makeMesh('beacon_housing_base', capBaseGeo, matTrim));
    capBase.position.set(0, L.beaconBaseY - 0.014 * S, 0);
    animGroup.add(capBase);
    capBaseGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.56, 1)));
    const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(0, L.beaconBaseY + 0.115 * S, 0);
    beaconCore.scale.set(0.88, 1.25, 0.88);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.90, 0],
      [L.rBeacon * 0.92, 0.065 * S],
      [L.rBeacon * 0.82, 0.125 * S],
      [L.rBeacon * 0.52, 0.162 * S],
      [0, 0.172 * S]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('beacon_polycarbonate_dome', domeGeo, matBeaconGlass, false));
    domeMesh.position.set(0, L.beaconBaseY + 0.048 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    // Wire guard cage (top ring + 4 vertical guard struts)
    const cageTopY = L.beaconBaseY + L.beaconH + 0.022 * S;
    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 0.82, 0.008 * S, 8, 16);
    const cageRing = makeMesh('beacon_cage_ring', cageRingGeo, matHardware);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, cageTopY, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      makeStrutBetween(
        `beacon_cage_rib_${i + 1}`,
        [cx * L.rBeacon * 1.06, L.beaconBaseY + 0.036 * S, cz * L.rBeacon * 1.06],
        [cx * L.rBeacon * 0.82, cageTopY, cz * L.rBeacon * 0.82],
        0.008 * S,
        matHardware,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
    topSocketY = cageTopY + 0.012 * S;

    // Rear-angled Solar Charging Panel
    const solarPivotPos = [0, L.beaconBaseY - 0.04 * S, -L.postD * 0.5 - 0.13 * S];
    makeStrutBetween('solar_mount_arm', [0, L.beaconBaseY - 0.07 * S, -L.postD * 0.35], solarPivotPos, 0.014 * S, matTrim, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
    const solarGroup = makeGroup('solar_panel_assembly');
    solarGroup.position.set(solarPivotPos[0], solarPivotPos[1], solarPivotPos[2]);
    solarGroup.rotation.x = -0.36;
    animGroup.add(solarGroup);

    const solarBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.solarW, L.solarH, L.solarD, 0.006 * S, 1, 2.5));
    const solarBodyMesh = markNamedPart(makeMesh('solar_panel_frame', solarBodyGeo, matTrim));
    solarGroup.add(solarBodyMesh);
    solarBodyGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_solar_cells_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#182A44';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6A8EB8';
      ctx2d.lineWidth = 4;
      for (let gx = 1; gx < 4; gx++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w / 4) * gx, 0);
        ctx2d.lineTo((w / 4) * gx, h);
        ctx2d.stroke();
      }
      for (let gy = 1; gy < 3; gy++) {
        ctx2d.beginPath();
        ctx2d.moveTo(0, (h / 3) * gy);
        ctx2d.lineTo(w, (h / 3) * gy);
        ctx2d.stroke();
      }
    }, { width: 256, height: 192, roughness: 0.18, metalness: 0.35, transparent: false });
    mountSurfaceDecal('solar_panel_cells', solarBodyMesh, matSolarDecal, [L.solarW * 0.86, L.solarD * 0.84], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: solarGroup
    });

    // Sandbag Ballast Cluster at Base (flush on y = 0, sum-of-radii spaced around plinth)
    const bagSpecs = [
      { id: 'bag_1', x: -L.plinthW * 0.44, z: L.plinthD * 0.34, yaw: 0.42, seed: 11 },
      { id: 'bag_2', x: L.plinthW * 0.46, z: L.plinthD * 0.24, yaw: -0.58, seed: 23 },
      { id: 'bag_3', x: -L.plinthW * 0.14, z: -L.plinthD * 0.48, yaw: 1.48, seed: 37 }
    ];
    for (const bs of bagSpecs) {
      const bagGeo = makeSmoothBlob(L.rBag, {
        wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 1.42, scaleY: 0.52, scaleZ: 0.86, seed: bs.seed
      });
      const bagMesh = makeMesh(`base_sandbag_${bs.id}`, bagGeo, matSandbag);
      bagMesh.position.set(bs.x, L.rBag * 0.54, bs.z);
      bagMesh.rotation.y = bs.yaw + (rand() - 0.5) * 0.08;
      animGroup.add(bagMesh);
      bagGeo.dispose();
    }

    // Coiled warning wire around base flange
    const wirePts = [];
    for (let wi = 0; wi <= 18; wi++) {
      const t = wi / 18;
      const ang = t * Math.PI * 4.0;
      const rW = 0.118 * S + Math.sin(t * Math.PI) * 0.018 * S;
      wirePts.push([Math.cos(ang) * rW, L.plinthH + 0.025 * S + t * 0.14 * S, Math.sin(ang) * rW]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.009 * S, 24, 6);
    const wireMesh = makeMesh('base_barbed_coil', wireGeo, matHardware);
    animGroup.add(wireMesh);
    wireGeo.dispose();
  } else {
    const rainCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.postW * 0.74, 0],
      [L.postW * 0.74, 0.024 * S],
      [L.postW * 0.56, 0.052 * S],
      [0, 0.060 * S]
    ], 10));
    const rainCap = markNamedPart(makeMesh('post_rain_cap', rainCapGeo, matTrim));
    rainCap.position.set(0, L.postH - 0.010 * S, 0);
    animGroup.add(rainCap);
    rainCapGeo.dispose();
  }

  hexBoltGeo.dispose();
  rivetGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.plinthD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, flangeMesh], {
    name: 'col_sign_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, signPlateMesh, rearBrace], {
    name: 'col_sign_structure',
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