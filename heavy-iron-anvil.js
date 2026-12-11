// Asset: heavy_iron_anvil | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// London-pattern forged iron anvil with optional iron-banded oak stump, side tongs rack, hot ingot, and smithing hammer.

export const meta = {
  id: 'heavy_iron_anvil',
  name: 'Heavy Iron Anvil',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'forge', 'anvil', 'crafting', 'iron', 'medieval', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Hardened anvil face center for placing weapons, ingots, or tools being forged',
    slot_1: 'Impact spark anchor along the upper horn and cutting table',
    front_entry: 'Blacksmith working stance position in front of the anvil (+Z)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'dwarven_bronze', 'runic_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anvilLength: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasStumpBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHotIngot: {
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
      label: 'Classic Forge Anvil',
      values: { colorway: 'forged_iron', accentColor: '', anvilLength: 0.86, hasStumpBase: true, hasHotIngot: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Floor Bench Anvil',
      values: { colorway: 'forged_iron', accentColor: '', anvilLength: 0.68, hasStumpBase: false, hasHotIngot: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dwarven Anvil',
      values: { colorway: 'dwarven_bronze', accentColor: '#FF9E2C', anvilLength: 1.08, hasStumpBase: true, hasHotIngot: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ember Forge',
      values: { colorway: 'runic_obsidian', accentColor: '#FF6B1A', anvilLength: 0.92, hasStumpBase: true, hasHotIngot: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Heavy Floor Ingot Anvil',
      values: { colorway: 'dwarven_bronze', accentColor: '#FF5A1F', anvilLength: 1.00, hasStumpBase: false, hasHotIngot: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'blacksmith_quench_barrel',
    'stone_forge_hearth',
    'iron_weapon_rack',
    'coal_bellows_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'dwarven_bronze', 'runic_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anvilLength = clamp(options.anvilLength, 0.68, 1.08, 0.86);
  const hasStumpBase = options.hasStumpBase !== undefined ? Boolean(options.hasStumpBase) : true;
  const hasHotIngot = options.hasHotIngot !== undefined ? Boolean(options.hasHotIngot) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anvilLength, hasStumpBase, hasHotIngot, nightMode, scale: scaleVal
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
    forged_iron:    { iron: '#3A414A', face: '#B8C4D0', trim: '#D4A24C', bark: '#6E4726', wood: '#9C6B3F', leather: '#5A3A22', ember: '#FF6B1A' },
    dwarven_bronze: { iron: '#5B4636', face: '#D4A24C', trim: '#E8BE68', bark: '#5C3A21', wood: '#8D5E38', leather: '#4B2E1B', ember: '#FF9E2C' },
    runic_obsidian: { iron: '#282D38', face: '#95A6BC', trim: '#7A8EA8', bark: '#463A34', wood: '#6F584A', leather: '#3A2E2A', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const len = anvilLength * S;
  const stumpH = hasStumpBase ? 0.44 * S : 0;
  const rStumpBot = 0.34 * S;
  const rStumpTop = 0.295 * S;
  const anvilBaseY = hasStumpBase ? stumpH + 0.006 * S : 0;

  const footW = len * 0.56;
  const footH = 0.085 * S;
  const footD = 0.30 * S;
  const waistH = 0.145 * S;
  const bodyW = len * 0.48;
  const bodyH = 0.135 * S;
  const bodyD = 0.23 * S;
  const plateH = 0.022 * S;

  const footTopY = anvilBaseY + footH;
  const waistTopY = footTopY + waistH;
  const bodyTopY = waistTopY + bodyH;
  const faceTopY = bodyTopY + plateH;

  const hornLen = len * 0.31;
  const rHornBase = bodyD * 0.38;
  const rHornTip = 0.022 * S;
  const hornBaseX = bodyW * 0.5 + 0.028 * S;
  const hornTipX = hornBaseX + hornLen;
  const hornY = bodyTopY - 0.044 * S;

  const heelLen = len * 0.21;
  const heelH = bodyH * 0.72;
  const heelD = bodyD * 0.88;
  const heelStartX = -bodyW * 0.5;
  const footprintHalfZ = hasStumpBase ? rStumpBot : footD * 0.5;

  const L = strictLayout({
    S, len, stumpH, rStumpBot, rStumpTop, anvilBaseY,
    footW, footH, footD, waistH, bodyW, bodyH, bodyD, plateH,
    footTopY, waistTopY, bodyTopY, faceTopY,
    hornLen, rHornBase, rHornTip, hornBaseX, hornTipX, hornY,
    heelLen, heelH, heelD, heelStartX, footprintHalfZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matIron = makeMat('mat_anvil_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matFace = makeMat('mat_anvil_face', 'metal_hardware', {
    color: pal.face, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', weathering: 'none'
  });
  const matTrim = makeMat('mat_anvil_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBark = makeMat('mat_stump_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matWood = makeMat('mat_stump_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_tool_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matCavity = makeMat('mat_anvil_cavity', 'stone_mineral', {
    color: '#1D2128', roughness: 0.90, metalness: 0.04
  });
  const matEmber = makeMat('mat_hot_ember', 'emissive_core', {
    color: emberHex, roughness: 0.26, metalness: 0.22,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.65,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_forge_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#E8BE68';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.66);
    ctx2d.lineTo(w * 0.70, h * 0.66);
    ctx2d.lineTo(w * 0.62, h * 0.50);
    ctx2d.lineTo(w * 0.78, h * 0.42);
    ctx2d.lineTo(w * 0.26, h * 0.42);
    ctx2d.lineTo(w * 0.38, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF7B29';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.30, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E8BE68';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FORGE', w * 0.5, h * 0.84, w - 48);
  }, {
    width: 256, height: 160, roughness: 0.38, metalness: 0.30,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.06,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_anvil_iron) matByName.mat_anvil_iron.color.set(p.iron);
    if (matByName.mat_anvil_face) matByName.mat_anvil_face.color.set(p.face);
    if (matByName.mat_anvil_trim) matByName.mat_anvil_trim.color.set(p.trim);
    if (matByName.mat_stump_bark) matByName.mat_stump_bark.color.set(p.bark);
    if (matByName.mat_stump_wood) matByName.mat_stump_wood.color.set(p.wood);
    if (matByName.mat_tool_leather) matByName.mat_tool_leather.color.set(p.leather);
    if (matByName.mat_hot_ember) {
      matByName.mat_hot_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hot_ember, eHex, 0.65);
      setNightEmissive(matByName.mat_hot_ember, eHex, 1.85);
    }
    if (matByName.mat_forge_crest_decal) {
      setDayEmissive(matByName.mat_forge_crest_decal, eHex, 0.06);
      setNightEmissive(matByName.mat_forge_crest_decal, eHex, 0.45);
    }
  });

  const anvilMeshes = [];
  const stumpMeshes = [];

  if (hasStumpBase) {
    const stumpGeo = makeLatheProfile([
      [0, 0],
      [L.rStumpBot, 0],
      [L.rStumpBot * 1.02, L.stumpH * 0.09],
      [L.rStumpBot * 0.93, L.stumpH * 0.28],
      [L.rStumpTop * 0.99, L.stumpH * 0.65],
      [L.rStumpTop * 1.01, L.stumpH * 0.95],
      [L.rStumpTop * 0.95, L.stumpH],
      [0, L.stumpH]
    ], 18, null, 38);
    const stumpMesh = markNamedPart(makeMesh('stump_trunk', stumpGeo, matBark));
    animGroup.add(stumpMesh);
    stumpMeshes.push(stumpMesh);
    stumpGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rStumpTop * 0.88, 0],
      [L.rStumpTop * 0.88, 0.012 * S],
      [L.rStumpTop * 0.85, 0.016 * S],
      [0, 0.016 * S]
    ], 18, null, 35);
    const capMesh = makeMesh('stump_top_heartwood', capGeo, matWood);
    capMesh.position.set(0, L.stumpH - 0.008 * S, 0);
    animGroup.add(capMesh);
    stumpMeshes.push(capMesh);
    capGeo.dispose();

    const hoopSpecs = [
      { id: 'lower', y: L.stumpH * 0.24, r: L.rStumpBot * 0.955 },
      { id: 'upper', y: L.stumpH * 0.80, r: L.rStumpTop * 1.022 }
    ];
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.036 * S, 0.008 * S, 1, 2.5));

    for (const hs of hoopSpecs) {
      const bandH = 0.044 * S;
      const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [hs.r - 0.008 * S, -bandH * 0.5],
        [hs.r + 0.010 * S, -bandH * 0.44],
        [hs.r + 0.012 * S, 0],
        [hs.r + 0.010 * S, bandH * 0.44],
        [hs.r - 0.008 * S, bandH * 0.5]
      ], 20, null, 30));
      const hoop = markNamedPart(makeMesh(`stump_hoop_${hs.id}`, hoopGeo, matIron));
      hoop.position.set(0, hs.y, 0);
      animGroup.add(hoop);
      stumpMeshes.push(hoop);
      hoopGeo.dispose();

      for (let ri = 0; ri < 8; ri++) {
        const ang = (ri / 8) * Math.PI * 2 + 0.25;
        const rv = makeMesh(`stump_rivet_${hs.id}_${ri}`, rivetGeo, matTrim);
        rv.position.set(Math.cos(ang) * (hs.r + 0.013 * S), hs.y, Math.sin(ang) * (hs.r + 0.013 * S));
        animGroup.add(rv);
      }

      const clasp = makeMesh(`stump_clasp_${hs.id}`, claspGeo, matTrim);
      clasp.position.set(0, hs.y, hs.r + 0.014 * S);
      animGroup.add(clasp);
    }
    rivetGeo.dispose();
    claspGeo.dispose();

    for (const [si, sz] of [[1, 1], [2, -1]]) {
      const strapPts = [
        [-L.footW * 0.34, L.stumpH - 0.012 * S, sz * (L.footD * 0.52)],
        [-L.footW * 0.26, L.anvilBaseY + L.footH * 0.86, sz * (L.footD * 0.34)],
        [L.footW * 0.26, L.anvilBaseY + L.footH * 0.86, sz * (L.footD * 0.34)],
        [L.footW * 0.34, L.stumpH - 0.012 * S, sz * (L.footD * 0.52)]
      ];
      const strapGeo = bakeConvexEdgeHighlight(makeTaperedTube(strapPts, 0.016 * S, 16, 6, {
        profile: 'strap', aspect: 0.48, capEnds: true, normalHint: [0, 1, 0]
      }));
      const strap = makeMesh(`stump_anchor_strap_${si}`, strapGeo, matTrim);
      animGroup.add(strap);
      strapGeo.dispose();
    }

    const rackZ = -(L.rStumpTop + 0.022 * S);
    const rackPts = [
      [-0.13 * S, L.stumpH * 0.78, rackZ + 0.024 * S],
      [-0.12 * S, L.stumpH * 0.78, rackZ - 0.036 * S],
      [0.12 * S, L.stumpH * 0.78, rackZ - 0.036 * S],
      [0.13 * S, L.stumpH * 0.78, rackZ + 0.024 * S]
    ];
    const rackGeo = bakeConvexEdgeHighlight(makeTaperedTube(rackPts, 0.012 * S, 14, 6, {
      profile: 'strap', aspect: 0.55, capEnds: true, normalHint: [0, 1, 0]
    }));
    const rackMesh = markNamedPart(makeMesh('stump_tool_rack', rackGeo, matIron));
    animGroup.add(rackMesh);
    rackGeo.dispose();

    const tongPivotY = L.stumpH * 0.82;
    const tongZ = rackZ - 0.018 * S;
    for (const [ti, sx] of [[1, -1], [2, 1]]) {
      const reinPts = [
        [sx * 0.016 * S, tongPivotY + 0.075 * S, tongZ],
        [sx * 0.004 * S, tongPivotY, tongZ],
        [sx * 0.026 * S, tongPivotY - 0.24 * S, tongZ - 0.008 * S]
      ];
      const reinGeo = bakeConvexEdgeHighlight(makeTaperedTube(reinPts, [0.011 * S, 0.012 * S, 0.009 * S], 12, 6, {
        profile: 'round', capEnds: true
      }));
      const rein = makeMesh(`forge_tong_arm_${ti}`, reinGeo, matIron);
      rein.position.set(-0.04 * S, 0, 0);
      animGroup.add(rein);
      reinGeo.dispose();
    }
    const tongPin = makeMesh('forge_tong_pin', new THREE.SphereGeometry(0.014 * S, 8, 6), matTrim);
    tongPin.position.set(-0.04 * S, tongPivotY, tongZ);
    animGroup.add(tongPin);

    const strapHookPts = [
      [0.065 * S, L.stumpH * 0.80, tongZ],
      [0.072 * S, L.stumpH * 0.60, tongZ - 0.012 * S],
      [0.062 * S, L.stumpH * 0.42, tongZ - 0.006 * S]
    ];
    const leatherLoopGeo = makeTaperedTube(strapHookPts, [0.016 * S, 0.022 * S, 0.018 * S], 10, 6, {
      profile: 'strap', aspect: 0.35, capEnds: true, normalHint: [0, 0, -1]
    });
    const leatherLoop = makeMesh('stump_leather_apron_tab', leatherLoopGeo, matLeather);
    animGroup.add(leatherLoop);
    leatherLoopGeo.dispose();
  }

  const archX = L.footW * 0.16;
  const archY = L.footH * 0.38;
  const footProfile = [
    [-L.footW * 0.5, 0],
    [-archX, 0],
    [-archX * 0.65, archY],
    [archX * 0.65, archY],
    [archX, 0],
    [L.footW * 0.5, 0],
    [L.footW * 0.45, L.footH * 0.58],
    [L.footW * 0.36, L.footH],
    [-L.footW * 0.36, L.footH],
    [-L.footW * 0.45, L.footH * 0.58]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footProfile, L.footD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const footMesh = markNamedPart(makeMesh('anvil_foot_base', footGeo, matIron));
  footMesh.position.set(0, L.anvilBaseY, 0);
  animGroup.add(footMesh);
  anvilMeshes.push(footMesh);
  footGeo.dispose();

  const waistStations = [
    { t: 0.00, profile: 'rect', scaleX: L.footW * 0.66, scaleY: L.footD * 0.78 },
    { t: 0.25, profile: 'rect', scaleX: L.footW * 0.50, scaleY: L.footD * 0.62 },
    { t: 0.52, profile: 'rect', scaleX: L.footW * 0.46, scaleY: L.footD * 0.56 },
    { t: 0.80, profile: 'rect', scaleX: L.bodyW * 0.76, scaleY: L.bodyD * 0.80 },
    { t: 1.00, profile: 'rect', scaleX: L.bodyW * 0.94, scaleY: L.bodyD * 0.94 }
  ];
  const waistGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [[0, L.footTopY - 0.014 * S, 0], [0, L.waistTopY + 0.016 * S, 0]],
    waistStations,
    { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  ));
  const waistMesh = markNamedPart(makeMesh('anvil_waist', waistGeo, matIron));
  animGroup.add(waistMesh);
  anvilMeshes.push(waistMesh);
  waistGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.018 * S, 2, smoothVal));
  const bodyMesh = markNamedPart(makeMesh('anvil_body', bodyGeo, matIron));
  bodyMesh.position.set(0, L.waistTopY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  anvilMeshes.push(bodyMesh);
  bodyGeo.dispose();

  const facePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + L.heelLen * 0.84, L.plateH, L.bodyD - 0.012 * S, 0.007 * S, 2, 2.6
  ));
  const facePlate = markNamedPart(makeMesh('anvil_hardened_face', facePlateGeo, matFace));
  facePlate.position.set(-L.heelLen * 0.42, L.bodyTopY + L.plateH * 0.5 - 0.003 * S, 0);
  animGroup.add(facePlate);
  anvilMeshes.push(facePlate);
  facePlateGeo.dispose();

  const stepW = 0.068 * S;
  const stepH = L.bodyH * 0.78;
  const stepD = L.bodyD * 0.82;
  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, stepH, stepD, 0.012 * S, 2, 2.4));
  const stepMesh = markNamedPart(makeMesh('anvil_cutting_step', stepGeo, matIron));
  stepMesh.position.set(L.bodyW * 0.5 + stepW * 0.25, L.waistTopY + stepH * 0.5 + 0.004 * S, 0);
  animGroup.add(stepMesh);
  anvilMeshes.push(stepMesh);
  stepGeo.dispose();

  const hornPts = [
    [L.hornBaseX - 0.032 * S, L.hornY - 0.006 * S, 0],
    [L.hornBaseX + L.hornLen * 0.28, L.hornY + 0.004 * S, 0],
    [L.hornBaseX + L.hornLen * 0.65, L.hornY + 0.012 * S, 0],
    [L.hornTipX, L.hornY + 0.018 * S, 0]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    hornPts,
    [L.rHornBase * 1.05, L.rHornBase * 0.78, L.rHornBase * 0.44, L.rHornTip],
    18, 14, { profile: 'round', aspect: 0.92, capEnds: true, normalHint: [0, 1, 0] }
  ));
  const hornMesh = markNamedPart(makeMesh('anvil_horn', hornGeo, matFace));
  animGroup.add(hornMesh);
  anvilMeshes.push(hornMesh);
  hornGeo.dispose();

  const heelProfile = [
    [0.028 * S, 0],
    [-L.heelLen, 0],
    [-L.heelLen, -L.heelH * 0.56],
    [-L.heelLen * 0.25, -L.heelH],
    [0.028 * S, -L.heelH]
  ];
  const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heelProfile, L.heelD, 0.010 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const heelMesh = markNamedPart(makeMesh('anvil_heel', heelGeo, matIron));
  heelMesh.position.set(L.heelStartX, L.bodyTopY, 0);
  animGroup.add(heelMesh);
  anvilMeshes.push(heelMesh);
  heelGeo.dispose();

  const hardyGeo = makeRecessedPanel(0.056 * S, 0.024 * S, 0.056 * S, 0.012 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' });
  const hardyMesh = markNamedPart(makeMesh('anvil_hardy_hole', hardyGeo, matCavity));
  hardyMesh.position.set(L.heelStartX - L.heelLen * 0.38, L.faceTopY - 0.006 * S, 0);
  animGroup.add(hardyMesh);
  hardyGeo.dispose();

  const pritchelGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.010 * S],
    [0.011 * S, 0.010 * S],
    [0.011 * S, 0.003 * S],
    [0, 0.003 * S]
  ], 12, null, 30);
  const pritchelMesh = makeMesh('anvil_pritchel_hole', pritchelGeo, matCavity);
  pritchelMesh.position.set(L.heelStartX - L.heelLen * 0.72, L.faceTopY - 0.002 * S, 0.024 * S);
  animGroup.add(pritchelMesh);
  pritchelGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.10 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  for (const [pi, sz] of [[1, 1], [2, -1]]) {
    const plaque = makeMesh(`anvil_crest_plaque_${pi}`, plaqueGeo, matTrim);
    plaque.position.set(0, L.footTopY + L.waistH * 0.54, sz * (L.footD * 0.30));
    animGroup.add(plaque);
    mountSurfaceDecal(`anvil_crest_decal_${pi}`, plaque, matCrestDecal, [0.135 * S, 0.082 * S], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plaqueGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.62, 0.022 * S, L.bodyD * 0.72, 0.008 * S, 1, 2.5));
  const collarMesh = makeMesh('anvil_waist_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.footTopY + 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  if (hasHotIngot) {
    const ingotH = 0.036 * S;
    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, ingotH, 0.068 * S, 0.009 * S, 2, 2.2, 0.86));
    const ingotMesh = markNamedPart(makeMesh('forge_hot_ingot', ingotGeo, matEmber, false));
    ingotMesh.position.set(0.065 * S, L.faceTopY + ingotH * 0.5 - 0.004 * S, 0.018 * S);
    ingotMesh.rotation.y = 0.22;
    animGroup.add(ingotMesh);
    ingotGeo.dispose();

    const slagGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.5, scaleX: 1.3, scaleY: 0.6, scaleZ: 1.1, seed: 11 });
    for (const [ei, ex, ez] of [[1, 0.14, -0.045], [2, 0.02, 0.068], [3, -0.04, -0.052]]) {
      const slag = makeMesh(`forge_ember_slag_${ei}`, slagGeo, matEmber, false);
      slag.position.set(ex * S, L.faceTopY + 0.003 * S, ez * S);
      slag.rotation.y = rand() * Math.PI;
      animGroup.add(slag);
    }
    slagGeo.dispose();

    const hammerGroup = new THREE.Group();
    hammerGroup.name = 'smithing_hammer_group';
    hammerGroup.position.set(-0.145 * S, L.faceTopY + 0.026 * S, -0.010 * S);
    hammerGroup.rotation.set(0, -0.48, 0);
    animGroup.add(hammerGroup);

    const hHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.052 * S, 0.054 * S, 0.010 * S, 2, 2.5));
    const hHead = markNamedPart(makeMesh('hammer_head', hHeadGeo, matIron));
    hammerGroup.add(hHead);
    hHeadGeo.dispose();

    const hFaceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.010 * S], [0.020 * S, 0.014 * S], [0, 0.014 * S]
    ], 12, null, 30));
    const hFace = makeMesh('hammer_strike_face', hFaceGeo, matFace);
    hFace.rotation.z = -Math.PI * 0.5;
    hFace.position.set(0.046 * S, 0, 0);
    hammerGroup.add(hFace);
    hFaceGeo.dispose();

    const hHandlePts = [
      [0, 0, -0.012 * S],
      [0, -0.003 * S, -0.14 * S],
      [0, -0.008 * S, -0.29 * S]
    ];
    const hHandleGeo = makeTaperedTube(hHandlePts, [0.013 * S, 0.015 * S, 0.019 * S], 12, 8, {
      profile: 'round', aspect: 1.25, capEnds: true, normalHint: [0, 1, 0]
    });
    const hHandle = markNamedPart(makeMesh('hammer_handle', hHandleGeo, matWood));
    hammerGroup.add(hHandle);
    hHandleGeo.dispose();

    const hWrapGeo = makeTaperedTube(
      [[0, -0.005 * S, -0.17 * S], [0, -0.007 * S, -0.265 * S]],
      [0.019 * S, 0.021 * S], 8, 8, { profile: 'round', aspect: 1.22, capEnds: true, normalHint: [0, 1, 0] }
    );
    const hWrap = makeMesh('hammer_grip_wrap', hWrapGeo, matLeather);
    hammerGroup.add(hWrap);
    hWrapGeo.dispose();

    const hCollar = makeStrutBetween('hammer_head_collar', [0, 0, -0.022 * S], [0, 0, -0.044 * S], 0.018 * S, matTrim, {
      embed: 0.004 * S, radialSeg: 8, parent: hammerGroup
    });
    hCollar.castShadow = true;
  }

  addSocket('top_stack', animGroup, [0, L.faceTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'weapon_melee', 'tool']
  });
  addSocket('slot_1', animGroup, [L.hornBaseX + L.hornLen * 0.45, L.hornY + L.rHornBase * 0.72, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.footprintHalfZ + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(anvilMeshes, {
    name: 'col_anvil_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasStumpBase && stumpMeshes.length > 0) {
    addAutoCollider(stumpMeshes, {
      name: 'col_stump_base',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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