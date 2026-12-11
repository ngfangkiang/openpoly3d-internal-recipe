// Asset: coat_hook_wall | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'coat_hook_wall',
  name: 'Wall Coat Hook Rack',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'garment_hanging', 'shelf_storage', 'customizable_colorway'],
  sceneTags: ['interior', 'coat_hook', 'wall_rack', 'entryway', 'furniture', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Hook 1 saddle for hanging coats, hats, scarves, or bags',
    slot_2: 'Hook 2 saddle for hanging coats, hats, scarves, or bags',
    slot_3: 'Hook 3 saddle for hanging coats, hats, scarves, or bags',
    slot_4: 'Hook 4 saddle for hanging coats, hats, scarves, or bags',
    top_stack: 'Center of entryway top shelf for small decor, mail, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_oak', 'matte_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hookCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasTopShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingScarf: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Entryway Rack',
      values: { colorway: 'walnut_brass', accentColor: '', hookCount: 4, hasTopShelf: true, hasHangingScarf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Hook Nordic Rail',
      values: { colorway: 'nordic_oak', accentColor: '', hookCount: 3, hasTopShelf: false, hasHangingScarf: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 6-Hook Hallway Shelf',
      values: { colorway: 'walnut_brass', accentColor: '', hookCount: 6, hasTopShelf: true, hasHangingScarf: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Slate Night-Cove Coat Rack',
      values: { colorway: 'matte_slate', accentColor: '#FF9E2C', hookCount: 5, hasTopShelf: true, hasHangingScarf: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Nordic Rail with Scarf',
      values: { colorway: 'nordic_oak', accentColor: '#00E5FF', hookCount: 5, hasTopShelf: false, hasHangingScarf: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'entryway_shoe_bench',
    'wall_key_organizer',
    'hallway_mirror_round',
    'umbrella_stand_ceramic'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, makeGroundFoliageClump,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'matte_slate'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hookCount = clampInt(options.hookCount, 3, 6, 4);
  const hasTopShelf = options.hasTopShelf !== undefined ? Boolean(options.hasTopShelf) : true;
  const hasHangingScarf = options.hasHangingScarf !== undefined ? Boolean(options.hasHangingScarf) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, hookCount, hasTopShelf, hasHangingScarf, nightMode, scale: scaleVal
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
    walnut_brass: {
      wood: '#7A4F2B', woodDark: '#5A371C', metal: '#D4A24C', iron: '#353C46',
      ceramic: '#F5EFE2', cloth: '#C93B4B', foliage: '#3B8C5A', glow: '#FF9E2C'
    },
    nordic_oak: {
      wood: '#D6B68A', woodDark: '#B38E5D', metal: '#3C434E', iron: '#2A2F38',
      ceramic: '#E8F0F2', cloth: '#2F6FD6', foliage: '#4E9A51', glow: '#FFF2A6'
    },
    matte_slate: {
      wood: '#454C58', woodDark: '#2E343E', metal: '#B8C4D0', iron: '#232830',
      ceramic: '#E6DDD0', cloth: '#D97B38', foliage: '#3B8C5A', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hookPitch = 0.145 * S;
  const rackW = (hookCount * 0.145 + 0.14) * S;
  const boardH = 0.148 * S;
  const boardD = 0.030 * S;
  const backPadD = 0.004 * S;
  const boardZ = backPadD + boardD * 0.5;
  const recessDepth = 0.008 * S;
  const recessFloorZ = boardZ + boardD * 0.5 - recessDepth;
  const boardFrontZ = boardZ + boardD * 0.5;
  const hookY = -0.008 * S;
  const shelfThick = 0.024 * S;
  const shelfD = 0.145 * S;
  const shelfY = boardH * 0.5 + shelfThick * 0.5 - 0.004 * S;
  const shelfTopY = shelfY + shelfThick * 0.5;
  const rTipUpper = 0.013 * S;
  const rTipLower = 0.010 * S;
  const rScrew = 0.0055 * S;

  const L = strictLayout({
    S, hookCount, hookPitch, rackW, boardH, boardD, backPadD, boardZ,
    recessDepth, recessFloorZ, boardFrontZ, hookY,
    shelfThick, shelfD, shelfY, shelfTopY,
    rTipUpper, rTipLower, rScrew
  });

  const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.4;

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCeramic = makeMat('mat_rack_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matCloth = makeMat('mat_rack_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matFoliage = makeMat('mat_rack_foliage', 'organic_skin', {
    color: pal.foliage, roughness: 0.62, metalness: 0.02
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_ceramic) matByName.mat_rack_ceramic.color.set(p.ceramic);
    if (matByName.mat_rack_cloth) matByName.mat_rack_cloth.color.set(p.cloth);
    if (matByName.mat_rack_foliage) matByName.mat_rack_foliage.color.set(p.foliage);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(g);
      setDayEmissive(matByName.mat_rack_led, g, 0.14);
      setNightEmissive(matByName.mat_rack_led, g, 1.45);
    }
  });

  // Main recessed wooden wall backplate
  const boardGeo = makeRecessedPanel(L.rackW, L.boardH, L.boardD, 0.022 * S, L.recessDepth, 0.006 * S, { upAxis: '+z' });
  const boardMesh = markNamedPart(makeMesh('rack_backplate', boardGeo, matWood));
  boardMesh.position.set(0, 0, L.boardZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Horizontal dark wood inlay strip inside recessed channel
  const inlayGeo = makeRoundedBox(L.rackW - 0.056 * S, 0.018 * S, 0.008 * S, 0.002 * S, 1, smoothVal);
  const inlayMesh = markNamedPart(makeMesh('rack_center_inlay', inlayGeo, matWoodDark));
  inlayMesh.position.set(0, L.hookY, L.recessFloorZ + 0.001 * S);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  // Left & right brass end-cap trim bands + wall-mount screw escutcheons
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.boardH + 0.006 * S, L.boardD + 0.004 * S, 0.005 * S, 2, smoothVal));
  const anchorEscGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.005 * S], [0.009 * S, 0.009 * S], [0, 0.010 * S]], 12);
  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.064 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  const feltPadGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.005 * S], [0, 0.005 * S]], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const endCap = markNamedPart(makeMesh(`rack_endcap_${tag}`, capGeo, matMetal));
    endCap.position.set(sgn * (L.rackW * 0.5 - 0.004 * S), 0, L.boardZ);
    animGroup.add(endCap);

    const escX = sgn * (L.rackW * 0.5 - 0.044 * S);
    const esc = makeMesh(`rack_wall_bolt_${tag}`, anchorEscGeo, matMetal);
    esc.rotation.x = Math.PI * 0.5;
    esc.position.set(escX, L.boardH * 0.36, L.boardFrontZ - 0.002 * S);
    animGroup.add(esc);

    // Rear keyhole bracket & felt wall bumper (BACK 3/4 detail, flush at z = 0)
    const keyhole = markNamedPart(makeMesh(`rack_rear_keyhole_${tag}`, keyholeGeo, matIron));
    keyhole.position.set(sgn * (L.rackW * 0.34), 0.012 * S, 0.004 * S);
    animGroup.add(keyhole);

    const felt = makeMesh(`rack_rear_bumper_${tag}`, feltPadGeo, matWoodDark);
    felt.rotation.x = -Math.PI * 0.5;
    felt.position.set(sgn * (L.rackW * 0.40), -L.boardH * 0.34, 0.005 * S);
    animGroup.add(felt);
  }
  capGeo.dispose(); anchorEscGeo.dispose(); keyholeGeo.dispose(); feltPadGeo.dispose();

  // Top-center brass maker's nameplate with crisp decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.018 * S, 0.008 * S, 0.0025 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('rack_maker_plaque', plaqueGeo, matMetal));
  plaqueMesh.position.set(0, L.boardH * 0.5 - 0.011 * S, L.boardFrontZ + 0.003 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5E4B8';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER 24', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('rack_maker_decal', plaqueMesh, matPlaqueDecal, [0.082 * S, 0.014 * S], {
    face: '+z',
    surfaceOffset: 0.0022 * S,
    parent: animGroup
  });

  // Under-rail recessed LED cove strip (localized <= 8% emissive)
  const ledW = L.rackW - 0.08 * S;
  const ledHousingGeo = makeRoundedBox(ledW, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const ledHousing = markNamedPart(makeMesh('rack_led_housing', ledHousingGeo, matIron));
  ledHousing.position.set(0, -L.boardH * 0.5 - 0.002 * S, L.boardZ);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledLensGeo = makeRoundedBox(ledW - 0.016 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const ledLens = markNamedPart(makeMesh('rack_led_strip', ledLensGeo, matLed, false));
  ledLens.position.set(0, -L.boardH * 0.5 - 0.007 * S, L.boardZ);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Sculpted double-prong coat hooks
  const rosettePts = [
    [0, 0.036 * S], [0.018 * S, 0.022 * S], [0.022 * S, 0.0],
    [0.017 * S, -0.026 * S], [0, -0.038 * S],
    [-0.017 * S, -0.026 * S], [-0.022 * S, 0.0], [-0.018 * S, 0.022 * S]
  ];
  const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rosettePts, 0.012 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
  }));

  const upperProngGeo = makeTaperedTube([
    [0, 0.004 * S, -0.004 * S],
    [0, 0.010 * S, 0.026 * S],
    [0, 0.034 * S, 0.056 * S],
    [0, 0.068 * S, 0.078 * S],
    [0, 0.088 * S, 0.072 * S]
  ], [0.0085 * S, 0.0075 * S, 0.0068 * S, 0.0060 * S, 0.0055 * S], 14, 10);

  const lowerProngGeo = makeTaperedTube([
    [0, -0.010 * S, -0.004 * S],
    [0, -0.024 * S, 0.020 * S],
    [0, -0.042 * S, 0.042 * S],
    [0, -0.036 * S, 0.056 * S],
    [0, -0.022 * S, 0.052 * S]
  ], [0.0075 * S, 0.0068 * S, 0.0060 * S, 0.0052 * S, 0.0048 * S], 12, 10);

  const tipUpperGeo = new THREE.SphereGeometry(L.rTipUpper, 10, 8);
  const tipLowerGeo = new THREE.SphereGeometry(L.rTipLower, 10, 8);
  const screwGeo = new THREE.SphereGeometry(L.rScrew, 8, 6);

  const hookXs = [];
  const startX = -((L.hookCount - 1) * L.hookPitch) * 0.5;
  for (let i = 0; i < L.hookCount; i++) {
    const idx = i + 1;
    const hx = startX + i * L.hookPitch;
    hookXs.push(hx);

    const ros = markNamedPart(makeMesh(`hook_rosette_${idx}`, rosetteGeo, matMetal));
    ros.position.set(hx, L.hookY, L.recessFloorZ + 0.004 * S);
    animGroup.add(ros);

    const screwTop = makeMesh(`hook_screw_top_${idx}`, screwGeo, matIron);
    screwTop.position.set(hx, L.hookY + 0.023 * S, L.recessFloorZ + 0.011 * S);
    const screwBot = makeMesh(`hook_screw_bot_${idx}`, screwGeo, matIron);
    screwBot.position.set(hx, L.hookY - 0.025 * S, L.recessFloorZ + 0.011 * S);
    animGroup.add(screwTop, screwBot);

    const upArm = markNamedPart(makeMesh(`hook_upper_arm_${idx}`, upperProngGeo, matMetal));
    upArm.position.set(hx, L.hookY, L.recessFloorZ + 0.010 * S);
    animGroup.add(upArm);

    const upTip = makeMesh(`hook_upper_tip_${idx}`, tipUpperGeo, matCeramic);
    upTip.position.set(hx, L.hookY + 0.088 * S, L.recessFloorZ + 0.082 * S);
    animGroup.add(upTip);

    const lowArm = makeMesh(`hook_lower_arm_${idx}`, lowerProngGeo, matMetal);
    lowArm.position.set(hx, L.hookY, L.recessFloorZ + 0.010 * S);
    animGroup.add(lowArm);

    const lowTip = makeMesh(`hook_lower_tip_${idx}`, tipLowerGeo, matCeramic);
    lowTip.position.set(hx, L.hookY - 0.022 * S, L.recessFloorZ + 0.062 * S);
    animGroup.add(lowTip);

    addSocket(`slot_${idx}`, animGroup, [hx, L.hookY + 0.066 * S, L.recessFloorZ + 0.072 * S], [0, 0, 0], {
      accepts: ['cape_gear', 'backpack', 'hat', 'prop_small']
    });
  }
  rosetteGeo.dispose(); upperProngGeo.dispose(); lowerProngGeo.dispose();
  tipUpperGeo.dispose(); tipLowerGeo.dispose(); screwGeo.dispose();

  // Optional cantilevered entryway top shelf with corbels, gallery rail & tabletop accents
  if (hasTopShelf) {
    const shelfGeo = makeRoundedBox(L.rackW + 0.024 * S, L.shelfThick, L.shelfD, 0.008 * S, 2, smoothVal);
    const shelfMesh = markNamedPart(makeMesh('rack_top_shelf', shelfGeo, matWood));
    shelfMesh.position.set(0, L.shelfY, L.backPadD + L.shelfD * 0.5);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const corbelPts = [
      [0, 0], [0.095 * S, 0], [0.082 * S, -0.024 * S],
      [0.044 * S, -0.042 * S], [0.024 * S, -0.078 * S], [0, -0.088 * S]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.022 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const corbelOffsetX = Math.max(L.rackW * 0.32, L.rackW * 0.5 - 0.065 * S);
    for (const sgn of [-1, 1]) {
      const corbel = markNamedPart(makeMesh(`rack_shelf_corbel_${sgn > 0 ? 'l' : 'r'}`, corbelGeo, matWoodDark));
      corbel.position.set(sgn * corbelOffsetX, L.shelfY - L.shelfThick * 0.5 + 0.003 * S, L.boardFrontZ - 0.006 * S);
      animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Brass gallery guard rail along shelf front
    const railY = L.shelfTopY + 0.036 * S;
    const railZ = L.backPadD + L.shelfD - 0.016 * S;
    const railHalfW = L.rackW * 0.5 - 0.012 * S;
    makeStrutBetween('shelf_rail_front', [-railHalfW, railY, railZ], [railHalfW, railY, railZ], 0.0048 * S, matMetal, { parent: animGroup, embed: 0.004 * S });
    for (const [si, sx] of [-railHalfW, 0, railHalfW].entries()) {
      makeStrutBetween(`shelf_rail_post_${si + 1}`, [sx, L.shelfTopY - 0.003 * S, railZ], [sx, railY, railZ], 0.0042 * S, matMetal, { parent: animGroup, embed: 0.003 * S });
    }
    for (const sgn of [-1, 1]) {
      makeStrutBetween(`shelf_rail_return_${sgn > 0 ? 'l' : 'r'}`, [sgn * railHalfW, railY, railZ], [sgn * railHalfW, railY, L.backPadD + 0.016 * S], 0.0044 * S, matMetal, { parent: animGroup, embed: 0.004 * S });
      makeStrutBetween(`shelf_rail_backpost_${sgn > 0 ? 'l' : 'r'}`, [sgn * railHalfW, L.shelfTopY - 0.003 * S, L.backPadD + 0.016 * S], [sgn * railHalfW, railY, L.backPadD + 0.016 * S], 0.0042 * S, matMetal, { parent: animGroup, embed: 0.003 * S });
    }

    // Glazed ceramic entryway key catch-all bowl + brass key (left side)
    const bowlX = -L.rackW * 0.25;
    const bowlZ = L.backPadD + L.shelfD * 0.50;
    const bowlGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.048 * S, 0.014 * S], [0.052 * S, 0.030 * S],
      [0.045 * S, 0.031 * S], [0.040 * S, 0.014 * S], [0.026 * S, 0.007 * S], [0, 0.007 * S]
    ], 14);
    const bowlMesh = markNamedPart(makeMesh('shelf_key_bowl', bowlGeo, matCeramic));
    bowlMesh.position.set(bowlX, L.shelfTopY - 0.002 * S, bowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const keyBow = makeMesh('shelf_key_bow', new THREE.TorusGeometry(0.010 * S, 0.0026 * S, 6, 12), matMetal);
    keyBow.rotation.set(Math.PI * 0.5, 0, 0.4);
    keyBow.position.set(bowlX - 0.010 * S, L.shelfTopY + 0.010 * S, bowlZ + 0.004 * S);
    const keyBlade = makeMesh('shelf_key_blade', makeRoundedBox(0.026 * S, 0.0035 * S, 0.006 * S, 0.001 * S, 1, 2.4), matMetal);
    keyBlade.rotation.y = 0.4;
    keyBlade.position.set(bowlX + 0.008 * S, L.shelfTopY + 0.010 * S, bowlZ - 0.004 * S);
    animGroup.add(keyBow, keyBlade);

    // Small ceramic potted succulent (right side, micro-tilt for cozy craft)
    const potX = L.rackW * 0.26;
    const potZ = L.backPadD + L.shelfD * 0.48;
    const potGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.036 * S, 0.048 * S], [0.032 * S, 0.052 * S], [0, 0.044 * S]
    ], 12);
    const potMesh = markNamedPart(makeMesh('shelf_succulent_pot', potGeo, matCeramic));
    potMesh.position.set(potX, L.shelfTopY - 0.002 * S, potZ);
    animGroup.add(potMesh);
    potGeo.dispose();

    const plantClump = makeGroundFoliageClump('shelf_succulent_leaves', matFoliage, {
      blades: 7, width: 0.018 * S, height: 0.046 * S, tiltDeg: 32
    });
    plantClump.position.set(potX, L.shelfTopY + 0.040 * S, potZ);
    plantClump.rotation.y = (rand() - 0.5) * 0.4;
    animGroup.add(plantClump);

    addSocket('top_stack', animGroup, [0, L.shelfTopY, L.backPadD + L.shelfD * 0.5], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  // Optional draped cozy knit scarf on off-center hook for silhouette asymmetry
  if (hasHangingScarf && hookXs.length >= 2) {
    const sx = hookXs[1];
    const sz = L.recessFloorZ + 0.068 * S;
    const sy = L.hookY + 0.058 * S;

    const scarfFrontGeo = makeTaperedTube([
      [sx - 0.012 * S, sy + 0.012 * S, sz - 0.008 * S],
      [sx + 0.006 * S, sy + 0.016 * S, sz + 0.008 * S],
      [sx + 0.022 * S, sy - 0.038 * S, sz + 0.018 * S],
      [sx + 0.028 * S, sy - 0.135 * S, sz + 0.012 * S],
      [sx + 0.020 * S, sy - 0.235 * S, sz + 0.016 * S]
    ], [0.020 * S, 0.022 * S, 0.026 * S, 0.030 * S, 0.032 * S], 14, 10, {
      profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1]
    });
    const scarfFront = markNamedPart(makeMesh('rack_scarf_front_tail', scarfFrontGeo, matCloth));
    animGroup.add(scarfFront);
    scarfFrontGeo.dispose();

    const scarfBackGeo = makeTaperedTube([
      [sx + 0.008 * S, sy + 0.014 * S, sz - 0.004 * S],
      [sx - 0.014 * S, sy + 0.008 * S, sz - 0.012 * S],
      [sx - 0.024 * S, sy - 0.048 * S, sz - 0.002 * S],
      [sx - 0.026 * S, sy - 0.145 * S, sz - 0.006 * S],
      [sx - 0.018 * S, sy - 0.275 * S, sz - 0.002 * S]
    ], [0.019 * S, 0.022 * S, 0.025 * S, 0.028 * S, 0.030 * S], 14, 10, {
      profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1]
    });
    const scarfBack = markNamedPart(makeMesh('rack_scarf_back_tail', scarfBackGeo, matCloth));
    animGroup.add(scarfBack);
    scarfBackGeo.dispose();

    const cuffGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const cuffA = makeMesh('rack_scarf_fringe_a', cuffGeo, matCeramic);
    cuffA.position.set(sx + 0.020 * S, sy - 0.240 * S, sz + 0.016 * S);
    cuffA.rotation.z = -0.06;
    const cuffB = makeMesh('rack_scarf_fringe_b', cuffGeo, matCeramic);
    cuffB.position.set(sx - 0.018 * S, sy - 0.280 * S, sz - 0.002 * S);
    cuffB.rotation.z = 0.05;
    animGroup.add(cuffA, cuffB);
    cuffGeo.dispose();
  }

  addAutoCollider(animGroup, {
    name: 'col_coat_hook_wall',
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