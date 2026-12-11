// Asset: trebuchet_sling_pouch | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted leather trebuchet sling pouch seated on an oak siege loading cradle with braided hemp cords, forged iron rings, hinged release toggle, and optional loaded siege boulder.
// Rig: hinge_mechanism (lever_pivot) | Alignment: bottom-only | Grounded at y = 0.

export const meta = {
  id: 'trebuchet_sling_pouch',
  name: 'Trebuchet Sling Pouch',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'siege_component', 'toggle_release', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'trebuchet', 'sling', 'leather', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the cupped leather sling pouch for seating siege stones or pitch pots',
    top_stack: 'Above the sling cradle for stacking tools, ammo markers, or status VFX',
    slot_1: 'Tip of the hinged forged-iron release toggle pin for trigger VFX or lanyard hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_siege',
      options: ['royal_siege', 'iron_barrage', 'ember_pitch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pouchWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hasPayload: {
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
      label: 'Loaded Royal Sling Pouch',
      values: { colorway: 'royal_siege', accentColor: '', pouchWidth: 0.72, hasPayload: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Field Sling',
      values: { colorway: 'iron_barrage', accentColor: '', pouchWidth: 0.56, hasPayload: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Heavy Siege Sling',
      values: { colorway: 'ember_pitch', accentColor: '', pouchWidth: 0.92, hasPayload: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Heated Pitch Night Shot',
      values: { colorway: 'ember_pitch', accentColor: '#FF9E2C', pouchWidth: 0.76, hasPayload: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Released Iron Sling',
      values: { colorway: 'iron_barrage', accentColor: '#00E5FF', pouchWidth: 0.84, hasPayload: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'trebuchet_counterweight_box',
    'siege_stone_ammo_rack',
    'medieval_winch_crank',
    'flaming_pitch_pot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLoftSurface,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_siege', 'iron_barrage', 'ember_pitch'], 'royal_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pouchWidth = clamp(options.pouchWidth, 0.56, 0.92, 0.72);
  const hasPayload = options.hasPayload !== undefined ? Boolean(options.hasPayload) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pouchWidth, hasPayload, openAmount, nightMode, scale: scaleVal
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
    royal_siege: {
      leather: '#6A3E24', trim: '#4A2B18', wood: '#946239', rope: '#C8AE7D',
      iron: '#3C434E', brass: '#D4A24C', stone: '#7C838E', grip: '#B83942', ember: '#FF9E2C'
    },
    iron_barrage: {
      leather: '#4E3B30', trim: '#342822', wood: '#6E4C32', rope: '#B5A486',
      iron: '#333A44', brass: '#A6B0BC', stone: '#68707C', grip: '#2F6FD6', ember: '#00E5FF'
    },
    ember_pitch: {
      leather: '#532F1E', trim: '#351D13', wood: '#754628', rope: '#BDA070',
      iron: '#2C313A', brass: '#D99B38', stone: '#5B5E66', grip: '#C94A2A', ember: '#FF6B2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_siege;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const pouchW = pouchWidth * S;
  const pouchHalfW = pouchW * 0.5;
  const cradleW = pouchW + 0.42 * S;
  const cradleD = 0.56 * S;
  const skidH = 0.068 * S;
  const skidW = 0.095 * S;
  const troughH = 0.14 * S;
  const troughW = pouchW + 0.14 * S;
  const troughD = 0.42 * S;
  const troughY = skidH + troughH * 0.5 - 0.010 * S;
  const cavityFloorY = troughY + troughH * 0.5 - troughH * 0.62;
  const pouchBaseY = cavityFloorY + 0.044 * S;
  const eyeletY = pouchBaseY + 0.115 * S;
  const rRope = 0.017 * S;
  const rGrommet = 0.030 * S;
  const rRing = 0.052 * S;
  const rRivet = 0.010 * S;
  const rBoulder = Math.min(pouchW * 0.24, 0.165 * S);
  const rCoil = 0.072 * S;
  const postX = cradleW * 0.5 - 0.068 * S;
  const postZ = 0.06 * S;
  const postH = 0.26 * S;
  const leverPivotY = skidH + postH - 0.024 * S;
  const cleatX = -cradleW * 0.5 + 0.075 * S;
  const cleatZ = 0.04 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, pouchW, pouchHalfW, cradleW, cradleD, skidH, skidW,
    troughH, troughW, troughD, troughY, cavityFloorY, pouchBaseY, eyeletY,
    rRope, rGrommet, rRing, rRivet, rBoulder, rCoil,
    postX, postZ, postH, leverPivotY, cleatX, cleatZ, smoothness, hasPayload
  });

  const matLeather = makeMat('mat_sling_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matTrim = makeMat('mat_sling_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.05, microTexture: true, microKind: 'leather', normalScale: 0.45
  });
  const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket', normalScale: 0.72
  });
  const matGrip = makeMat('mat_lever_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_siege_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_siege;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_sling_leather) matByName.mat_sling_leather.color.set(p.leather);
    if (matByName.mat_sling_trim) matByName.mat_sling_trim.color.set(p.trim);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(p.grip);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_siege_stone) matByName.mat_siege_stone.color.set(p.stone);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.18);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.40);
    }
  });

  const skidGeo = makeRoundedBox(L.cradleW, L.skidH, L.skidW, 0.014 * S, 2, L.smoothness);
  for (const [idx, sz] of [[-1, -L.cradleD * 0.5 + L.skidW * 0.5], [1, L.cradleD * 0.5 - L.skidW * 0.5]]) {
    const skid = markNamedPart(makeMesh(`cradle_skid_${idx > 0 ? 'f' : 'b'}`, skidGeo, matWood));
    skid.position.set(0, L.skidH * 0.5, sz);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const sleeperGeo = makeRoundedBox(0.088 * S, L.skidH * 0.86, L.cradleD - 0.04 * S, 0.012 * S, 2, L.smoothness);
  for (const [idx, sx] of [[-1, -L.cradleW * 0.5 + 0.075 * S], [1, L.cradleW * 0.5 - 0.075 * S]]) {
    const sleeper = makeMesh(`cradle_sleeper_${idx > 0 ? 'r' : 'l'}`, sleeperGeo, matWood);
    sleeper.position.set(sx, L.skidH * 0.55, 0);
    animGroup.add(sleeper);
  }
  sleeperGeo.dispose();

  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.046 * S, L.troughH * 0.62, 0.014 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('cradle_trough', troughGeo, matWood));
  troughMesh.position.set(0, L.troughY, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.troughH + 0.010 * S, 0.046 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const bracket = makeMesh(`cradle_bracket_${tag}`, bracketGeo, matIron);
      bracket.position.set(sx * (L.troughW * 0.5 - 0.014 * S), L.troughY, sz * (L.troughD * 0.5 - 0.014 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`cradle_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.troughW * 0.5 - 0.014 * S), L.troughY + L.troughH * 0.28, sz * (L.troughD * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }
  }
  bracketGeo.dispose();

  const matArmoryDecal = makeCanvasDecal('mat_siege_armory_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2414';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2C15A';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIEGE MK-IV', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('cradle_front_plaque', troughMesh, matArmoryDecal, [0.24 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cupProfile = [
    [-0.048 * S, 0.000],
    [-0.040 * S, 0.088 * S],
    [-0.012 * S, 0.152 * S],
    [0.036 * S, 0.182 * S],
    [0.068 * S, 0.188 * S],
    [0.072 * S, 0.164 * S],
    [0.034 * S, 0.152 * S],
    [-0.008 * S, 0.118 * S],
    [-0.022 * S, 0.000],
    [-0.008 * S, -0.118 * S],
    [0.034 * S, -0.152 * S],
    [0.072 * S, -0.164 * S],
    [0.068 * S, -0.188 * S],
    [0.036 * S, -0.182 * S],
    [-0.012 * S, -0.152 * S],
    [-0.040 * S, -0.088 * S]
  ];
  const pouchPath = [
    [-L.pouchHalfW, L.eyeletY, 0],
    [-L.pouchHalfW * 0.58, L.pouchBaseY + 0.026 * S, 0],
    [0, L.pouchBaseY, 0],
    [L.pouchHalfW * 0.58, L.pouchBaseY + 0.026 * S, 0],
    [L.pouchHalfW, L.eyeletY, 0]
  ];
  const pouchStations = [
    { t: 0.00, profile: cupProfile, scaleX: 0.42, scaleY: 0.34 },
    { t: 0.22, profile: cupProfile, scaleX: 0.86, scaleY: 0.80 },
    { t: 0.50, profile: cupProfile, scaleX: 1.00, scaleY: 1.00 },
    { t: 0.78, profile: cupProfile, scaleX: 0.86, scaleY: 0.80 },
    { t: 1.00, profile: cupProfile, scaleX: 0.42, scaleY: 0.34 }
  ];
  const pouchGeo = makeLoftSurface(pouchPath, pouchStations, {
    tubularSeg: 22, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const pouchMesh = markNamedPart(makeMesh('sling_pouch_body', pouchGeo, matLeather));
  animGroup.add(pouchMesh);
  pouchGeo.dispose();

  for (const [sIdx, sx] of [[1, -L.pouchHalfW * 0.36], [2, L.pouchHalfW * 0.36]]) {
    const strapPts = [
      [sx, L.pouchBaseY + 0.068 * S, -0.168 * S],
      [sx, L.pouchBaseY - 0.018 * S, -0.118 * S],
      [sx, L.pouchBaseY - 0.046 * S, 0],
      [sx, L.pouchBaseY - 0.018 * S, 0.118 * S],
      [sx, L.pouchBaseY + 0.068 * S, 0.168 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 16, 8, {
      profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true
    });
    const strapMesh = makeMesh(`pouch_cinch_strap_${sIdx}`, strapGeo, matTrim);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    for (const sz of [-1, 1]) {
      const stud = makeMesh(`pouch_strap_stud_${sIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      stud.position.set(sx, L.pouchBaseY + 0.056 * S, sz * 0.168 * S);
      animGroup.add(stud);
    }
  }

  for (const sz of [-1, 1]) {
    for (const [stIdx, sx] of [[1, -L.pouchHalfW * 0.62], [2, 0], [3, L.pouchHalfW * 0.62]]) {
      const zRim = stIdx === 2 ? 0.184 * S : 0.148 * S;
      const yRim = stIdx === 2 ? L.pouchBaseY + 0.064 * S : L.pouchBaseY + 0.078 * S;
      const stud = makeMesh(`pouch_rim_stud_${stIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      stud.position.set(sx, yRim, sz * zRim);
      animGroup.add(stud);
    }
  }

  const eyeletPadGeo = makeRoundedBox(0.088 * S, 0.046 * S, 0.125 * S, 0.012 * S, 2, 2.4);
  const grommetGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rGrommet, 0.011 * S, 10, 18));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'r' : 'l';
    const pad = markNamedPart(makeMesh(`pouch_eyelet_pad_${side}`, eyeletPadGeo, matTrim));
    pad.position.set(sx * (L.pouchHalfW - 0.012 * S), L.eyeletY + 0.004 * S, 0);
    pad.rotation.z = sx * 0.24;
    animGroup.add(pad);

    const grommet = markNamedPart(makeMesh(`pouch_grommet_${side}`, grommetGeo, matBrass));
    grommet.position.set(sx * (L.pouchHalfW + 0.008 * S), L.eyeletY + 0.010 * S, 0);
    grommet.rotation.x = Math.PI * 0.5;
    grommet.rotation.y = -sx * 0.24;
    animGroup.add(grommet);
  }
  eyeletPadGeo.dispose();
  grommetGeo.dispose();

  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.14 * S, 0.010 * S, 1, 2.8));
  const cleatBase = markNamedPart(makeMesh('fixed_anchor_cleat', cleatBaseGeo, matIron));
  cleatBase.position.set(L.cleatX, L.skidH + 0.020 * S, L.cleatZ);
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatBridge = makeStrutBetween(
    'fixed_anchor_pin',
    [L.cleatX, L.skidH + 0.032 * S, L.cleatZ - 0.045 * S],
    [L.cleatX, L.skidH + 0.032 * S, L.cleatZ + 0.045 * S],
    0.012 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );
  cleatBridge.visible = true;

  const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, 0.014 * S, 10, 20));
  const fixedRing = markNamedPart(makeMesh('sling_fixed_ring', ringGeo, matIron));
  fixedRing.position.set(L.cleatX + 0.025 * S, L.skidH + 0.048 * S, L.cleatZ);
  fixedRing.rotation.x = Math.PI * 0.42;
  fixedRing.rotation.y = 0.28;
  animGroup.add(fixedRing);

  const leftRopePts = [
    [-L.pouchHalfW - 0.006 * S, L.eyeletY + 0.012 * S, 0],
    [-L.pouchHalfW - 0.078 * S, L.eyeletY + 0.018 * S, 0.024 * S],
    [-L.pouchHalfW - 0.128 * S, L.skidH + 0.115 * S, 0.045 * S],
    [L.cleatX + 0.068 * S, L.skidH + 0.056 * S, L.cleatZ + 0.018 * S],
    [L.cleatX + 0.032 * S, L.skidH + 0.050 * S, L.cleatZ]
  ];
  const leftRopeGeo = makeTaperedTube(leftRopePts, [L.rRope * 0.92, L.rRope, L.rRope, L.rRope * 1.04, L.rRope * 0.95], 20, 10, {
    profile: 'round', capEnds: true
  });
  const leftRopeMesh = markNamedPart(makeMesh('sling_rope_fixed', leftRopeGeo, matRope));
  animGroup.add(leftRopeMesh);
  leftRopeGeo.dispose();

  const whipGeo = makeRoundedBox(0.036 * S, 0.042 * S, 0.042 * S, 0.012 * S, 2, 2.2);
  const whipL = makeMesh('rope_whipping_l', whipGeo, matTrim);
  whipL.position.set(-L.pouchHalfW - 0.046 * S, L.eyeletY + 0.018 * S, 0.012 * S);
  whipL.rotation.z = 0.15;
  animGroup.add(whipL);

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.postH, 0.088 * S, 0.012 * S, 2, 2.6));
  const pinPost = markNamedPart(makeMesh('release_pin_post', postGeo, matWood));
  pinPost.position.set(L.postX, L.skidH + L.postH * 0.5 - 0.014 * S, L.postZ);
  animGroup.add(pinPost);
  postGeo.dispose();

  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.094 * S, 0.052 * S, 0.100 * S, 0.010 * S, 1, 2.8));
  const postCollar = makeMesh('release_post_collar', postCollarGeo, matIron);
  postCollar.position.set(L.postX, L.leverPivotY - 0.018 * S, L.postZ);
  animGroup.add(postCollar);
  postCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.postX, L.leverPivotY, L.postZ], {
    role: 'release_toggle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.022 * S], [0.018 * S, -0.022 * S], [0.014 * S, 0.165 * S], [0, 0.188 * S], [-0.014 * S, 0.165 * S]],
    0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const leverArm = markNamedPart(makeMesh('release_lever_arm', leverArmGeo, matIron));
  leverArm.position.set(0, 0, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeRoundedBox(0.044 * S, 0.072 * S, 0.044 * S, 0.012 * S, 2, 2.2);
  const leverGrip = makeMesh('release_lever_grip', leverGripGeo, matGrip);
  leverGrip.position.set(0, 0.125 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const leverCapGem = markNamedPart(makeMesh(
    'release_lever_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))),
    matEmber,
    false
  ));
  leverCapGem.position.set(0, 0.184 * S, 0);
  leverOffset.add(leverCapGem);

  const releaseRing = markNamedPart(makeMesh('sling_release_ring', ringGeo, matBrass));
  releaseRing.position.set(L.postX - 0.044 * S, L.leverPivotY + 0.036 * S, L.postZ);
  releaseRing.rotation.x = Math.PI * 0.44;
  releaseRing.rotation.y = -0.32;
  animGroup.add(releaseRing);
  ringGeo.dispose();

  const rightRopePts = [
    [L.pouchHalfW + 0.006 * S, L.eyeletY + 0.012 * S, 0],
    [L.pouchHalfW + 0.068 * S, L.eyeletY + 0.022 * S, 0.028 * S],
    [L.postX - 0.088 * S, L.leverPivotY + 0.018 * S, L.postZ - 0.010 * S],
    [L.postX - 0.052 * S, L.leverPivotY + 0.036 * S, L.postZ]
  ];
  const rightRopeGeo = makeTaperedTube(rightRopePts, [L.rRope * 0.92, L.rRope, L.rRope * 1.02, L.rRope * 0.94], 18, 10, {
    profile: 'round', capEnds: true
  });
  const rightRopeMesh = markNamedPart(makeMesh('sling_rope_release', rightRopeGeo, matRope));
  animGroup.add(rightRopeMesh);
  rightRopeGeo.dispose();

  const whipR = makeMesh('rope_whipping_r', whipGeo, matTrim);
  whipR.position.set(L.pouchHalfW + 0.044 * S, L.eyeletY + 0.020 * S, 0.014 * S);
  whipR.rotation.z = -0.15;
  animGroup.add(whipR);
  whipGeo.dispose();

  const coilX = -L.cradleW * 0.5 + 0.11 * S;
  const coilZ = -L.cradleD * 0.5 + 0.12 * S;
  const coilGeo = new THREE.TorusGeometry(L.rCoil, 0.022 * S, 10, 22);
  const coilBottom = markNamedPart(makeMesh('spare_rope_coil_base', coilGeo, matRope));
  coilBottom.rotation.x = Math.PI * 0.5;
  coilBottom.position.set(coilX, L.skidH + 0.018 * S, coilZ);
  animGroup.add(coilBottom);

  const coilTop = makeMesh('spare_rope_coil_top', coilGeo, matRope);
  coilTop.rotation.x = Math.PI * 0.5;
  coilTop.rotation.y = 0.25 + (rand() - 0.5) * 0.08;
  coilTop.scale.set(0.92, 0.92, 0.92);
  coilTop.position.set(coilX + 0.004 * S, L.skidH + 0.050 * S, coilZ - 0.003 * S);
  animGroup.add(coilTop);
  coilGeo.dispose();

  const tieGeo = makeRoundedBox(0.024 * S, 0.068 * S, 0.046 * S, 0.006 * S, 1, 2.4);
  for (const [tIdx, ang] of [[1, 0.4], [2, 3.55]]) {
    const tie = makeMesh(`spare_coil_tie_${tIdx}`, tieGeo, matTrim);
    tie.position.set(coilX + Math.cos(ang) * L.rCoil, L.skidH + 0.034 * S, coilZ + Math.sin(ang) * L.rCoil);
    tie.rotation.y = -ang;
    animGroup.add(tie);
  }
  tieGeo.dispose();

  if (L.hasPayload) {
    const boulderY = L.pouchBaseY + L.rBoulder * 0.88;
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, {
      wSeg: 12, hSeg: 10, amp: 0.11, freq: 2.6, scaleX: 1.08, scaleY: 0.96, scaleZ: 1.02, seed: 19
    })));
    const boulderMesh = markNamedPart(makeMesh('siege_boulder_payload', boulderGeo, matStone));
    boulderMesh.position.set(0, boulderY, 0);
    boulderMesh.rotation.set(0.12, 0.38, -0.08);
    animGroup.add(boulderMesh);
    boulderGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBoulder * 0.99, 0.011 * S, 8, 22));
    for (const [bIdx, rotY] of [[1, 0.35], [2, -0.95]]) {
      const band = makeMesh(`boulder_iron_band_${bIdx}`, bandGeo, matIron);
      band.position.set(0, boulderY, 0);
      band.rotation.set(Math.PI * 0.5 + 0.14 * bIdx, rotY, 0.18 * bIdx);
      animGroup.add(band);
    }
    bandGeo.dispose();

    const emberStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    for (const [eIdx, ex, ey, ez] of [
      [1, 0.0, L.rBoulder * 0.92, 0.03 * S],
      [2, -L.rBoulder * 0.56, L.rBoulder * 0.58, L.rBoulder * 0.52],
      [3, L.rBoulder * 0.52, L.rBoulder * 0.54, -L.rBoulder * 0.56]
    ]) {
      const emberStud = makeMesh(`boulder_ember_plug_${eIdx}`, emberStudGeo, matEmber, false);
      emberStud.position.set(ex, boulderY + ey, ez);
      emberStud.rotation.set(0.4 * eIdx, 0.8 * eIdx, 0.2 * eIdx);
      animGroup.add(emberStud);
    }
    emberStudGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.pouchBaseY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['projectile', 'pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.pouchBaseY + (L.hasPayload ? L.rBoulder * 1.85 : 0.12 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0, 0.188 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_trebuchet_sling_cradle',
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