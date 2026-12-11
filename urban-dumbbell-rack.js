// Asset: urban_dumbbell_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'urban_dumbbell_rack',
  name: 'Urban Dumbbell Rack',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.98,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'weight_storage', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'urban', 'dumbbell', 'rack', 'weights', 'industrial', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top header rail center for gym timer, towel, or small fitness prop',
    slot_1: 'Left front dumbbell cradle bay for interactive weight pickup',
    slot_2: 'Right front dumbbell cradle bay for interactive weight pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_iron',
      options: ['street_iron', 'cobalt_metro', 'crimson_box']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.15,
      max: 1.85,
      step: 0.15
    },
    tierCount: {
      type: 'select',
      group: 'structure',
      default: '3',
      options: ['2', '3']
    },
    hasSideStorage: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Street Iron 3-Tier Rack',
      values: { colorway: 'street_iron', accentColor: '', widthSpan: 1.50, tierCount: '3', hasSideStorage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Tier Metro',
      values: { colorway: 'cobalt_metro', accentColor: '', widthSpan: 1.15, tierCount: '2', hasSideStorage: false, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Pro Crimson Heavy Rack',
      values: { colorway: 'crimson_box', accentColor: '', widthSpan: 1.85, tierCount: '3', hasSideStorage: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Neon Gym',
      values: { colorway: 'cobalt_metro', accentColor: '#00E5FF', widthSpan: 1.35, tierCount: '3', hasSideStorage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Rack',
      values: { colorway: 'street_iron', accentColor: '#FF9E2C', widthSpan: 1.65, tierCount: '2', hasSideStorage: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_weight_bench',
    'gym_kettlebell_set',
    'industrial_power_rack',
    'gym_water_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_iron', 'cobalt_metro', 'crimson_box'], 'street_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.15, 1.85, 1.50);
  const tierCountStr = pick(String(options.tierCount ?? '3'), ['2', '3'], '3');
  const tierCount = tierCountStr === '2' ? 2 : 3;
  const hasSideStorage = options.hasSideStorage !== undefined ? Boolean(options.hasSideStorage) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, tierCount: tierCountStr, hasSideStorage, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    street_iron:  { frame: '#2E333B', accent: '#E8B028', rubber: '#22262C', chrome: '#C4CED9', iron: '#434B56', glow: '#FF9E2C', bottle: '#2F6FD6' },
    cobalt_metro: { frame: '#343C47', accent: '#2F6FD6', rubber: '#1F2329', chrome: '#CBD5E0', iron: '#4B5563', glow: '#00E5FF', bottle: '#FF6B4A' },
    crimson_box:  { frame: '#292D34', accent: '#C93B4B', rubber: '#1E2126', chrome: '#BFCAD6', iron: '#3E4550', glow: '#FF4757', bottle: '#E8B028' }
  };
  const pal = PALETTES[colorway] || PALETTES.street_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rackW = widthSpan * S;
  const halfW = rackW * 0.5;
  const rackD = 0.68 * S;
  const halfD = rackD * 0.5;
  const footH = 0.032 * S;
  const skidH = 0.056 * S;
  const skidTopY = footH + skidH - 0.004 * S;
  const uprightX = halfW - 0.055 * S;
  const rackH = (tierCount === 3 ? 1.06 : 0.78) * S;
  const shelfSpanX = rackW - 0.11 * S;
  const shelfTilt = 0.16;
  const L = strictLayout({
    S, rackW, halfW, rackD, halfD, footH, skidH, skidTopY, uprightX, rackH, shelfSpanX, shelfTilt,
    tierCount, hasSideStorage
  });

  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.74,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matAccent = makeMat('mat_rack_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.68
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'knurled_grip'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.48, metalness: 0.50, hdrMetalness: 0.82
  });
  const matBottle = makeMat('mat_gym_bottle', 'cloth_accent', {
    color: pal.bottle, roughness: 0.42, metalness: 0.06
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(p.accent);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_gym_bottle) matByName.mat_gym_bottle.color.set(p.bottle);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
  });

  const footGeo = makeRoundedBox(0.115 * S, L.footH, 0.135 * S, 0.010 * S, 2, 2.4);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.skidH, L.rackD - 0.06 * S, 0.010 * S, 2, 2.55));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0], [0.08 * S, 0], [0.03 * S, 0.11 * S], [-0.05 * S, 0.11 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const ux = sgn * L.uprightX;

    for (const sz of [-1, 1]) {
      const ft = makeMesh(`rack_foot_${side}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      ft.position.set(ux, L.footH * 0.5, sz * (L.halfD - 0.075 * S));
      animGroup.add(ft);
    }

    const skid = markNamedPart(makeMesh(`rack_base_skid_${side}`, skidGeo, matFrame));
    skid.position.set(ux, L.footH + L.skidH * 0.5 - 0.004 * S, 0);
    animGroup.add(skid);

    makeStrutBetween(
      `rack_upright_front_${side}`,
      [ux, L.skidTopY - 0.012 * S, L.halfD - 0.085 * S],
      [ux, L.rackH, 0.02 * S],
      [0.032 * S, 0.028 * S],
      matFrame,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      `rack_upright_rear_${side}`,
      [ux, L.skidTopY - 0.012 * S, -L.halfD + 0.085 * S],
      [ux, L.rackH, -L.halfD + 0.145 * S],
      [0.032 * S, 0.028 * S],
      matFrame,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      `rack_top_cap_${side}`,
      [ux, L.rackH - 0.012 * S, 0.035 * S],
      [ux, L.rackH - 0.012 * S, -L.halfD + 0.130 * S],
      0.026 * S,
      matAccent,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      `rack_side_tie_${side}`,
      [ux, L.rackH * 0.50, 0.14 * S],
      [ux, L.rackH * 0.50, -L.halfD + 0.115 * S],
      0.018 * S,
      matIron,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
    );

    const gusset = makeMesh(`rack_gusset_${side}`, gussetGeo, matAccent);
    gusset.position.set(ux + sgn * 0.026 * S, L.skidTopY - 0.006 * S, 0.02 * S);
    animGroup.add(gusset);

    for (const [bi, by, bz] of [[1, L.skidTopY + 0.035 * S, 0.05 * S], [2, L.skidTopY + 0.035 * S, -0.02 * S], [3, L.rackH - 0.035 * S, -0.06 * S]]) {
      const bolt = makeMesh(`rack_bolt_${side}_${bi}`, boltGeo, matChrome);
      bolt.rotation.z = Math.PI / 2;
      bolt.position.set(ux + sgn * 0.036 * S, by, bz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  skidGeo.dispose();
  gussetGeo.dispose();
  boltGeo.dispose();

  const lowerRearBeam = markNamedPart(makeMesh(
    'rack_rear_beam_low',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shelfSpanX + 0.02 * S, 0.056 * S, 0.052 * S, 0.008 * S, 2, 2.55)),
    matFrame
  ));
  lowerRearBeam.position.set(0, L.skidTopY + 0.032 * S, -L.halfD + 0.095 * S);
  animGroup.add(lowerRearBeam);

  const upperRearBeam = markNamedPart(makeMesh(
    'rack_rear_beam_top',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shelfSpanX + 0.02 * S, 0.058 * S, 0.052 * S, 0.008 * S, 2, 2.55)),
    matFrame
  ));
  upperRearBeam.position.set(0, L.rackH - 0.035 * S, -L.halfD + 0.145 * S);
  animGroup.add(upperRearBeam);

  const backPanelH = L.rackH - L.skidTopY - 0.18 * S;
  const backPanelY = L.skidTopY + 0.07 * S + backPanelH * 0.5;
  const backPanel = markNamedPart(makeMesh(
    'rack_rear_stiffener_panel',
    makeRecessedPanel(L.shelfSpanX * 0.72, backPanelH, 0.032 * S, 0.038 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
    matIron
  ));
  backPanel.position.set(0, backPanelY, -L.halfD + 0.125 * S);
  animGroup.add(backPanel);

  makeStrutBetween(
    'rack_rear_xbrace_a',
    [-L.uprightX + 0.02 * S, L.skidTopY + 0.04 * S, -L.halfD + 0.095 * S],
    [L.uprightX - 0.02 * S, L.rackH - 0.05 * S, -L.halfD + 0.145 * S],
    0.013 * S,
    matAccent,
    { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
  );
  makeStrutBetween(
    'rack_rear_xbrace_b',
    [L.uprightX - 0.02 * S, L.skidTopY + 0.04 * S, -L.halfD + 0.095 * S],
    [-L.uprightX + 0.02 * S, L.rackH - 0.05 * S, -L.halfD + 0.145 * S],
    0.013 * S,
    matAccent,
    { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
  );

  const matRearDecal = makeCanvasDecal('mat_rack_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B028';
    for (let i = -h; i < w; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 16, 0);
      ctx2d.lineTo(i - 8, 22);
      ctx2d.lineTo(i - 24, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 28, w - 20, h - 38);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRON DISTRICT', w * 0.5, h * 0.54, w - 44);
    ctx2d.fillStyle = '#E8B028';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY LOAD · 600 KG MAX', w * 0.5, h * 0.78, w - 44);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('rack_rear_stencil_decal', backPanel, matRearDecal, [L.shelfSpanX * 0.56, Math.min(backPanelH * 0.52, 0.24 * S)], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const headerPlaque = markNamedPart(makeMesh(
    'rack_header_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.105 * S, 0.032 * S, 0.008 * S, 2, 2.5)),
    matFrame
  ));
  headerPlaque.position.set(0, L.rackH + 0.035 * S, -L.halfD + 0.145 * S);
  animGroup.add(headerPlaque);

  const headerGlowBar = makeMesh(
    'rack_header_led_strip',
    makeRoundedBox(0.48 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4),
    matGlow,
    false
  );
  headerGlowBar.position.set(0, L.rackH + 0.090 * S, -L.halfD + 0.152 * S);
  animGroup.add(headerGlowBar);

  const matFrontBadge = makeCanvasDecal('mat_rack_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B028';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('URBAN GYM · PRO', w * 0.5, h * 0.44, w - 40);
    ctx2d.fillStyle = '#E8B028';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('10 KG  ·  20 KG  ·  30 KG  ·  40 KG', w * 0.5, h * 0.78, w - 40);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('rack_header_badge_decal', headerPlaque, matFrontBadge, [0.50 * S, 0.084 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const TIERS = tierCount === 3
    ? [
      { id: 1, y: 0.24 * S, z: 0.085 * S, rHex: 0.076 * S, headLen: 0.068 * S, gripLen: 0.132 * S },
      { id: 2, y: 0.56 * S, z: -0.005 * S, rHex: 0.064 * S, headLen: 0.058 * S, gripLen: 0.128 * S },
      { id: 3, y: 0.88 * S, z: -0.095 * S, rHex: 0.053 * S, headLen: 0.048 * S, gripLen: 0.124 * S }
    ]
    : [
      { id: 1, y: 0.28 * S, z: 0.055 * S, rHex: 0.076 * S, headLen: 0.068 * S, gripLen: 0.132 * S },
      { id: 2, y: 0.64 * S, z: -0.055 * S, rHex: 0.060 * S, headLen: 0.054 * S, gripLen: 0.126 * S }
    ];

  const railFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfSpanX + 0.02 * S, 0.036 * S, 0.042 * S, 0.007 * S, 2, 2.55));
  const railRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfSpanX + 0.02 * S, 0.036 * S, 0.042 * S, 0.007 * S, 2, 2.55));
  const saddleGeo = makeRoundedBox(L.shelfSpanX - 0.03 * S, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.4);
  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfSpanX - 0.01 * S, 0.046 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const endPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.24 * S, 0.005 * S, 1, 2.5));

  const innerUsableW = L.shelfSpanX - 0.14 * S;
  const dbCount = Math.max(4, Math.min(6, Math.floor(innerUsableW / (0.21 * S))));

  for (let ti = 0; ti < TIERS.length; ti++) {
    const tier = TIERS[ti];
    const tierGroup = makeGroup(`rack_tier_${tier.id}`);
    tierGroup.position.set(0, tier.y, tier.z);
    tierGroup.rotation.x = L.shelfTilt;
    animGroup.add(tierGroup);

    const railF = markNamedPart(makeMesh(`shelf_rail_f_${tier.id}`, railFrontGeo, matFrame));
    railF.position.set(0, 0, 0.088 * S);
    const railB = makeMesh(`shelf_rail_b_${tier.id}`, railRearGeo, matFrame);
    railB.position.set(0, 0, -0.088 * S);

    const saddleF = makeMesh(`shelf_saddle_f_${tier.id}`, saddleGeo, matRubber);
    saddleF.position.set(0, 0.022 * S, 0.088 * S);
    const saddleB = makeMesh(`shelf_saddle_b_${tier.id}`, saddleGeo, matRubber);
    saddleB.position.set(0, 0.022 * S, -0.088 * S);

    const frontLip = makeMesh(`shelf_lip_${tier.id}`, lipGeo, matAccent);
    frontLip.position.set(0, 0.016 * S, 0.114 * S);

    tierGroup.add(railF, railB, saddleF, saddleB, frontLip);

    for (const sgn of [-1, 1]) {
      const endP = makeMesh(`shelf_end_${tier.id}_${sgn > 0 ? 'l' : 'r'}`, endPlateGeo, matIron);
      endP.position.set(sgn * (L.shelfSpanX * 0.5 - 0.008 * S), 0.004 * S, 0);
      tierGroup.add(endP);
    }

    if (ti === TIERS.length - 1) {
      const underLed = makeMesh(
        'rack_undershelf_led',
        makeRoundedBox(L.shelfSpanX * 0.82, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
      );
      underLed.position.set(0, -0.022 * S, 0.088 * S);
      tierGroup.add(underLed);
    }

    const hexPts = [];
    for (let k = 0; k < 6; k++) {
      const ang = (k * Math.PI) / 3;
      hexPts.push([Math.cos(ang) * tier.rHex, Math.sin(ang) * tier.rHex]);
    }
    const hexHeadGeo = makeBeveledExtrude(hexPts, tier.headLen, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 1, bevelSegments: 1
    });
    const rCollar = tier.rHex * 0.42;
    const collarGeo = new THREE.CylinderGeometry(rCollar, rCollar, 0.012 * S, 10);
    collarGeo.rotateX(Math.PI / 2);

    const halfGrip = tier.gripLen * 0.5;
    const rGripMin = 0.015 * S;
    const rGripMid = 0.019 * S;
    const gripGeo = makeLatheProfile([
      [0, -halfGrip - 0.010 * S],
      [rGripMin * 1.35, -halfGrip - 0.010 * S],
      [rGripMin * 1.35, -halfGrip + 0.008 * S],
      [rGripMin, -halfGrip + 0.016 * S],
      [rGripMid, 0],
      [rGripMin, halfGrip - 0.016 * S],
      [rGripMin * 1.35, halfGrip - 0.008 * S],
      [rGripMin * 1.35, halfGrip + 0.010 * S],
      [0, halfGrip + 0.010 * S]
    ], 10);
    gripGeo.rotateX(Math.PI / 2);

    const rHexFlat = tier.rHex * Math.cos(Math.PI / 6);
    const dbCenterY = 0.027 * S + rHexFlat - 0.003 * S;
    const headOffsetZ = halfGrip + tier.headLen * 0.5 - 0.004 * S;

    for (let di = 0; di < dbCount; di++) {
      const frac = dbCount > 1 ? (di / (dbCount - 1)) - 0.5 : 0;
      const dx = frac * (innerUsableW - tier.rHex * 2.1);

      const handle = makeMesh(`dumbbell_t${tier.id}_n${di + 1}_handle`, gripGeo, matChrome);
      handle.position.set(dx, dbCenterY, 0);
      tierGroup.add(handle);

      for (const sz of [-1, 1]) {
        const endTag = sz > 0 ? 'f' : 'b';
        const head = makeMesh(`dumbbell_t${tier.id}_n${di + 1}_head_${endTag}`, hexHeadGeo, matRubber);
        head.position.set(dx, dbCenterY, sz * headOffsetZ);
        tierGroup.add(head);

        const collar = makeMesh(`dumbbell_t${tier.id}_n${di + 1}_collar_${endTag}`, collarGeo, matAccent);
        collar.position.set(dx, dbCenterY, sz * (halfGrip + 0.004 * S));
        tierGroup.add(collar);
      }
    }

    hexHeadGeo.dispose();
    collarGeo.dispose();
    gripGeo.dispose();
  }

  railFrontGeo.dispose();
  railRearGeo.dispose();
  saddleGeo.dispose();
  lipGeo.dispose();
  endPlateGeo.dispose();

  if (hasSideStorage) {
    const sx = L.uprightX + 0.042 * S;
    const caddyY = L.rackH * 0.62;
    const trayBracket = markNamedPart(makeMesh(
      'side_caddy_tray',
      makeRecessedPanel(0.14 * S, 0.085 * S, 0.22 * S, 0.016 * S, 0.062 * S, 0.006 * S, { upAxis: '+y' }),
      matFrame
    ));
    trayBracket.position.set(sx + 0.055 * S, caddyY, -0.04 * S);
    animGroup.add(trayBracket);

    makeStrutBetween(
      'side_caddy_support',
      [L.uprightX, caddyY - 0.095 * S, -0.04 * S],
      [sx + 0.085 * S, caddyY - 0.032 * S, -0.04 * S],
      0.014 * S,
      matAccent,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
    );

    const bottleGeo = makeLatheProfile([
      [0, 0],
      [0.034 * S, 0],
      [0.036 * S, 0.014 * S],
      [0.036 * S, 0.135 * S],
      [0.026 * S, 0.165 * S],
      [0.028 * S, 0.188 * S],
      [0.014 * S, 0.194 * S],
      [0, 0.194 * S]
    ], 12);
    const bottle = markNamedPart(makeMesh('side_gym_bottle', bottleGeo, matBottle));
    bottle.position.set(sx + 0.055 * S, caddyY - 0.020 * S, 0.015 * S);
    bottle.rotation.set(0.03, 0.4, -0.03);
    animGroup.add(bottle);
    bottleGeo.dispose();

    const chalkBlock = makeMesh('side_gym_chalk', makeRoundedBox(0.064 * S, 0.058 * S, 0.064 * S, 0.010 * S, 1, 2.3), matChrome);
    chalkBlock.position.set(sx + 0.055 * S, caddyY + 0.008 * S, -0.088 * S);
    chalkBlock.rotation.y = 0.18;
    animGroup.add(chalkBlock);

    const hookPts = [
      [L.uprightX, caddyY - 0.14 * S, 0.06 * S],
      [sx + 0.045 * S, caddyY - 0.14 * S, 0.06 * S],
      [sx + 0.065 * S, caddyY - 0.115 * S, 0.06 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.010 * S, 8, 8);
    const hook = makeMesh('side_band_hook', hookGeo, matIron);
    animGroup.add(hook);
    hookGeo.dispose();

    const bandPts = [
      [sx + 0.048 * S, caddyY - 0.135 * S, 0.06 * S],
      [sx + 0.058 * S, caddyY - 0.24 * S, 0.095 * S],
      [sx + 0.052 * S, caddyY - 0.34 * S, 0.06 * S],
      [sx + 0.056 * S, caddyY - 0.24 * S, 0.025 * S]
    ];
    const bandGeo = makeTaperedTube(bandPts, 0.010 * S, 14, 8, { closed: true, profile: 'strap', aspect: 0.45 });
    const band = makeMesh('side_resistance_band', bandGeo, matAccent);
    animGroup.add(band);
    bandGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.rackH + 0.092 * S, -L.halfD + 0.145 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.shelfSpanX * 0.28, TIERS[0].y + 0.09 * S, TIERS[0].z + 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, [L.shelfSpanX * 0.28, TIERS[0].y + 0.09 * S, TIERS[0].z + 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_main',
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