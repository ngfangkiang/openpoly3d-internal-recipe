// Asset: steel_anvil | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Forged London-pattern steel anvil on banded oak stump with removable smithing tools & ember billet.
export const meta = {
  id: 'steel_anvil',
  name: 'Forged Steel Anvil',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['anvil', 'blacksmith', 'forge', 'crafting', 'steel', 'medieval', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top hardened steel anvil face for hot ingots, weapons, or smithing hammers',
    slot_1: 'Side stump tool rack slot for hanging blacksmith tongs or quenching tools',
    slot_2: 'Heel hardy hole socket for hardy chisels, bending forks, or forge runes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'blacksmith_steel',
      options: ['blacksmith_steel', 'dwarven_bronze', 'obsidian_runic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anvilLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    hasForgeTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIronBands: {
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
      label: 'Master Blacksmith Anvil',
      values: { colorway: 'blacksmith_steel', accentColor: '', anvilLength: 0.78, hasForgeTools: true, hasIronBands: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Anvil',
      values: { colorway: 'blacksmith_steel', accentColor: '', anvilLength: 0.58, hasForgeTools: false, hasIronBands: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Dwarven Forge Anvil',
      values: { colorway: 'dwarven_bronze', accentColor: '', anvilLength: 1.04, hasForgeTools: true, hasIronBands: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Runic Forge Anvil',
      values: { colorway: 'obsidian_runic', accentColor: '#FF6A00', anvilLength: 0.86, hasForgeTools: true, hasIronBands: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Workshop Bronze Anvil',
      values: { colorway: 'dwarven_bronze', accentColor: '#FF9E2C', anvilLength: 0.94, hasForgeTools: false, hasIronBands: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_quench_barrel',
    'stone_brick_forge_hearth',
    'forged_weapons_rack',
    'coal_ore_mine_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['blacksmith_steel', 'dwarven_bronze', 'obsidian_runic'], 'blacksmith_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anvilLength = clamp(options.anvilLength, 0.58, 1.04, 0.78);
  const hasForgeTools = options.hasForgeTools !== undefined ? Boolean(options.hasForgeTools) : true;
  const hasIronBands = options.hasIronBands !== undefined ? Boolean(options.hasIronBands) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anvilLength, hasForgeTools, hasIronBands, nightMode, scale: scaleVal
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
    blacksmith_steel: {
      bark: '#5E422B',
      woodTop: '#9C6B3F',
      anvilBody: '#3A414A',
      steelFace: '#B8C4D0',
      ironBand: '#2E333B',
      brass: '#D4A24C',
      leather: '#5A3A22',
      ember: '#FF7A1A'
    },
    dwarven_bronze: {
      bark: '#543925',
      woodTop: '#8F6138',
      anvilBody: '#5E4934',
      steelFace: '#D6B272',
      ironBand: '#3B342E',
      brass: '#E5B952',
      leather: '#4E2F1B',
      ember: '#FF9E2C'
    },
    obsidian_runic: {
      bark: '#3F3733',
      woodTop: '#6A5848',
      anvilBody: '#2B2E38',
      steelFace: '#7F8C9E',
      ironBand: '#20242C',
      brass: '#C99642',
      leather: '#3E2B22',
      ember: '#FF4E1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.blacksmith_steel;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalLen = anvilLength * S;
  const stumpH = 0.46 * S;
  const rStumpBot = 0.285 * S;
  const rStumpMid = 0.242 * S;
  const rStumpTop = 0.258 * S;
  const anvilBaseY = stumpH - 0.008 * S;
  const footH = 0.088 * S;
  const footW = Math.min(totalLen * 0.56, rStumpTop * 1.62);
  const footD = 0.265 * S;
  const waistH = 0.142 * S;
  const waistBaseY = anvilBaseY + footH - 0.012 * S;
  const bodyH = 0.105 * S;
  const bodyW = totalLen * 0.44;
  const bodyD = 0.215 * S;
  const bodyCenterY = waistBaseY + waistH + bodyH * 0.46;
  const faceThick = 0.036 * S;
  const faceW = totalLen * 0.56;
  const faceD = bodyD + 0.014 * S;
  const faceCenterX = -totalLen * 0.055;
  const faceCenterY = bodyCenterY + bodyH * 0.5 + faceThick * 0.42;
  const faceTopY = faceCenterY + faceThick * 0.5;
  const hornLen = totalLen * 0.34;
  const rHornBase = bodyH * 0.48;
  const rHornTip = 0.016 * S;
  const hornStartX = bodyW * 0.46;
  const hornCenterY = bodyCenterY + bodyH * 0.06;
  const heelLen = totalLen * 0.22;
  const heelStartX = -bodyW * 0.46;

  const L = strictLayout({
    S, totalLen, stumpH, rStumpBot, rStumpMid, rStumpTop,
    anvilBaseY, footH, footW, footD, waistH, waistBaseY,
    bodyH, bodyW, bodyD, bodyCenterY,
    faceThick, faceW, faceD, faceCenterX, faceCenterY, faceTopY,
    hornLen, rHornBase, rHornTip, hornStartX, hornCenterY,
    heelLen, heelStartX,
    hasForgeTools, hasIronBands
  });

  const matBark = makeMat('mat_stump_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matWoodTop = makeMat('mat_stump_top', 'wood_natural', {
    color: pal.woodTop, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matAnvilBody = makeMat('mat_anvil_body', 'primary_surface', {
    color: pal.anvilBody, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteelFace = makeMat('mat_steel_face', 'metal_hardware', {
    color: pal.steelFace, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matIronBand = makeMat('mat_iron_band', 'secondary_trim', {
    color: pal.ironBand, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_tool_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matEmber = makeMat('mat_anvil_ember', 'emissive_core', {
    color: emberHex, roughness: 0.18, metalness: 0.14,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.blacksmith_steel;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_stump_bark) matByName.mat_stump_bark.color.set(p.bark);
    if (matByName.mat_stump_top) matByName.mat_stump_top.color.set(p.woodTop);
    if (matByName.mat_anvil_body) matByName.mat_anvil_body.color.set(p.anvilBody);
    if (matByName.mat_steel_face) matByName.mat_steel_face.color.set(p.steelFace);
    if (matByName.mat_iron_band) matByName.mat_iron_band.color.set(p.ironBand);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_tool_leather) matByName.mat_tool_leather.color.set(p.leather);
    if (matByName.mat_anvil_ember) {
      matByName.mat_anvil_ember.color.set(eHex);
      setDayEmissive(matByName.mat_anvil_ember, eHex, 0.32);
      setNightEmissive(matByName.mat_anvil_ember, eHex, 1.45);
    }
  });

  // 1. Oak Tree Stump Plinth
  const stumpGroup = makeGroup('oak_stump_group');
  animGroup.add(stumpGroup);

  const stumpProfile = [
    [0, 0],
    [L.rStumpBot, 0],
    [L.rStumpBot * 1.03, L.stumpH * 0.08],
    [L.rStumpMid * 1.04, L.stumpH * 0.28],
    [L.rStumpMid, L.stumpH * 0.56],
    [L.rStumpTop * 0.99, L.stumpH * 0.86],
    [L.rStumpTop, L.stumpH * 0.96],
    [L.rStumpTop * 0.94, L.stumpH],
    [0, L.stumpH]
  ];
  const stumpGeo = makeLatheProfile(stumpProfile, 16, [1.04, 1.0, 0.96], 28);
  const stumpMesh = markNamedPart(makeMesh('oak_stump_body', stumpGeo, matBark));
  stumpGroup.add(stumpMesh);
  stumpGeo.dispose();

  const capProfile = [
    [0, 0],
    [L.rStumpTop * 0.89, 0],
    [L.rStumpTop * 0.89, 0.012 * S],
    [L.rStumpTop * 0.86, 0.016 * S],
    [0, 0.016 * S]
  ];
  const capGeo = makeLatheProfile(capProfile, 16, [1.04, 1.0, 0.96], 24);
  const stumpCapMesh = markNamedPart(makeMesh('oak_stump_top_cap', capGeo, matWoodTop));
  stumpCapMesh.position.set(0, L.stumpH - 0.008 * S, 0);
  stumpGroup.add(stumpCapMesh);
  capGeo.dispose();

  const matRingDecal = makeCanvasDecal('mat_stump_rings_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#9C6B3F';
    ctx2d.fillRect(0, 0, w, h);
    for (let i = 1; i <= 7; i++) {
      ctx2d.strokeStyle = i % 2 === 0 ? '#6E4726' : '#805531';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, (w * 0.45) * (i / 7), 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#4B2E17';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.36, cy + h * 0.14);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02, clipCircle: true });
  mountSurfaceDecal('stump_top_rings', stumpCapMesh, matRingDecal, [L.rStumpTop * 1.56, L.rStumpTop * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: stumpGroup
  });

  const rootGeo = makeSmoothBlob(0.082 * S, {
    wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.92, seed: 11
  });
  const rootAngles = [0.42, 1.98, 3.55, 5.18];
  for (const [idx, ang] of rootAngles.entries()) {
    const rootKnuckle = makeMesh(`stump_root_${idx + 1}`, rootGeo, matBark);
    const rDist = L.rStumpBot * 0.88;
    rootKnuckle.position.set(Math.cos(ang) * rDist, 0.052 * S, Math.sin(ang) * rDist);
    rootKnuckle.rotation.set((rand() - 0.5) * 0.08, -ang, 0.14);
    stumpGroup.add(rootKnuckle);
  }
  rootGeo.dispose();

  // 2. Iron Binding Bands & Hold-Down Clamps
  if (L.hasIronBands) {
    const hoopHeights = [L.stumpH * 0.26, L.stumpH * 0.76];
    const hoopRadii = [L.rStumpMid * 1.07, L.rStumpTop * 1.03];
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.5));

    for (const [hi, hy] of hoopHeights.entries()) {
      const rHoop = hoopRadii[hi];
      const pts = [];
      const segs = 20;
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([Math.cos(a) * rHoop * 1.04, hy, Math.sin(a) * rHoop * 0.96]);
      }
      const bandGeo = makeTaperedTube(pts, 0.018 * S, 24, 8, {
        closed: true, profile: 'strap', aspect: 1.55, normalHint: [0, 1, 0]
      });
      const bandMesh = markNamedPart(makeMesh(`stump_iron_band_${hi + 1}`, bandGeo, matIronBand));
      stumpGroup.add(bandMesh);
      bandGeo.dispose();

      const lugAng = hi === 0 ? 0.55 : -2.45;
      const lug = makeMesh(`stump_band_lug_${hi + 1}`, lugGeo, matIronBand);
      lug.position.set(Math.cos(lugAng) * rHoop * 1.08, hy, Math.sin(lugAng) * rHoop * 1.01);
      lug.rotation.y = -lugAng;
      stumpGroup.add(lug);

      for (let ri = 0; ri < 6; ri++) {
        const ra = (ri / 6) * Math.PI * 2 + hi * 0.4;
        const riv = makeMesh(`stump_band_rivet_${hi + 1}_${ri + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ra) * (rHoop * 1.04 + 0.012 * S), hy, Math.sin(ra) * (rHoop * 0.96 + 0.012 * S));
        stumpGroup.add(riv);
      }
    }
    rivetGeo.dispose();
    lugGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.052 * S, 0.044 * S, 0.008 * S, 1, 2.5));
    const spikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.022 * S, 0.004 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const clampMesh = makeMesh(`anvil_foot_clamp_${tag}`, clampGeo, matIronBand);
        clampMesh.position.set(sx * (L.footW * 0.44), L.anvilBaseY + 0.018 * S, sz * (L.footD * 0.49));
        stumpGroup.add(clampMesh);

        const spikeHead = makeMesh(`anvil_clamp_bolt_${tag}`, spikeGeo, matBrass);
        spikeHead.position.set(sx * (L.footW * 0.44), L.anvilBaseY + 0.048 * S, sz * (L.footD * 0.49));
        stumpGroup.add(spikeHead);
      }
    }
    clampGeo.dispose();
    spikeGeo.dispose();
  }

  // 3. Forged Steel Anvil Hero Body
  const anvilGroup = makeGroup('steel_anvil_body_group');
  animGroup.add(anvilGroup);

  const hwFoot = L.footW * 0.5;
  const footPts = [
    [-hwFoot, 0],
    [-hwFoot * 0.48, 0],
    [-hwFoot * 0.34, L.footH * 0.36],
    [hwFoot * 0.34, L.footH * 0.36],
    [hwFoot * 0.48, 0],
    [hwFoot, 0],
    [hwFoot * 0.92, L.footH * 0.58],
    [hwFoot * 0.72, L.footH],
    [-hwFoot * 0.72, L.footH],
    [-hwFoot * 0.92, L.footH * 0.58]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, L.footD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const footMesh = markNamedPart(makeMesh('anvil_forged_foot', footGeo, matAnvilBody));
  footMesh.position.set(0, L.anvilBaseY, 0);
  anvilGroup.add(footMesh);
  footGeo.dispose();

  const waistPath = [
    [0, L.waistBaseY, 0],
    [0, L.waistBaseY + L.waistH * 0.5, 0],
    [0, L.waistBaseY + L.waistH + 0.016 * S, 0]
  ];
  const waistStations = [
    { t: 0.0, profile: 'rect', scaleX: L.footW * 0.68, scaleY: L.footD * 0.80 },
    { t: 0.5, profile: 'rect', scaleX: L.bodyW * 0.62, scaleY: L.bodyD * 0.66 },
    { t: 1.0, profile: 'rect', scaleX: L.bodyW * 0.96, scaleY: L.bodyD * 0.94 }
  ];
  const waistGeo = bakeConvexEdgeHighlight(makeLoftSurface(waistPath, waistStations, {
    tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
  }));
  const waistMesh = markNamedPart(makeMesh('anvil_hourglass_waist', waistGeo, matAnvilBody));
  anvilGroup.add(waistMesh);
  waistGeo.dispose();

  const upperBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.014 * S, 2, 2.35, 1.04));
  const upperBodyMesh = markNamedPart(makeMesh('anvil_upper_body', upperBodyGeo, matAnvilBody));
  upperBodyMesh.position.set(0, L.bodyCenterY, 0);
  anvilGroup.add(upperBodyMesh);
  upperBodyGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW, L.faceThick, L.faceD, 0.008 * S, 2, 2.6));
  const faceMesh = markNamedPart(makeMesh('anvil_hardened_face', faceGeo, matSteelFace));
  faceMesh.position.set(L.faceCenterX, L.faceCenterY, 0);
  anvilGroup.add(faceMesh);
  faceGeo.dispose();

  const tableW = L.totalLen * 0.12;
  const tableH = L.bodyH * 0.82;
  const tableGeo = bakeConvexEdgeHighlight(makeRoundedBox(tableW, tableH, L.bodyD * 0.86, 0.010 * S, 2, 2.4));
  const tableMesh = markNamedPart(makeMesh('anvil_cutting_table', tableGeo, matAnvilBody));
  tableMesh.position.set(L.bodyW * 0.48, L.bodyCenterY - 0.004 * S, 0);
  anvilGroup.add(tableMesh);
  tableGeo.dispose();

  // Cantilevered Heel (-X)
  const heelPts = [
    [0, -L.bodyH * 0.50],
    [-L.heelLen, -L.bodyH * 0.14],
    [-L.heelLen, L.bodyH * 0.50],
    [0, L.bodyH * 0.50]
  ];
  const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heelPts, L.bodyD * 0.94, 0.010 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const heelMesh = markNamedPart(makeMesh('anvil_heel_tail', heelGeo, matAnvilBody));
  heelMesh.position.set(L.heelStartX + 0.02 * S, L.bodyCenterY, 0);
  anvilGroup.add(heelMesh);
  heelGeo.dispose();

  // Hardy Hole & Pritchel Hole on Heel Top
  const hardyX = L.faceCenterX - L.faceW * 0.34;
  const hardyGeo = makeRecessedPanel(0.056 * S, 0.014 * S, 0.056 * S, 0.011 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' });
  const hardyMesh = markNamedPart(makeMesh('anvil_hardy_hole', hardyGeo, matIronBand));
  hardyMesh.position.set(hardyX, L.faceTopY + 0.002 * S, 0);
  anvilGroup.add(hardyMesh);
  hardyGeo.dispose();

  const pritchelRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 14);
  const pritchelMesh = makeMesh('anvil_pritchel_hole', pritchelRingGeo, matIronBand);
  pritchelMesh.rotation.x = Math.PI * 0.5;
  pritchelMesh.position.set(hardyX - 0.058 * S, L.faceTopY + 0.003 * S, 0.022 * S);
  anvilGroup.add(pritchelMesh);
  pritchelRingGeo.dispose();

  // Tapered Conical Forged Horn (+X)
  const hornPairs = [
    [0, 0],
    [L.rHornBase, 0],
    [L.rHornBase * 0.92, L.hornLen * 0.16],
    [L.rHornBase * 0.72, L.hornLen * 0.44],
    [L.rHornBase * 0.44, L.hornLen * 0.74],
    [L.rHornTip, L.hornLen * 0.96],
    [0, L.hornLen]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile(hornPairs, 16, [0.92, 1.0, 1.0], 26));
  const hornMesh = markNamedPart(makeMesh('anvil_forged_horn', hornGeo, matSteelFace));
  hornMesh.rotation.z = -Math.PI * 0.5;
  hornMesh.position.set(L.hornStartX + 0.018 * S, L.hornCenterY, 0);
  anvilGroup.add(hornMesh);
  hornGeo.dispose();

  // Front Guild Crest Plaque & Back Handling Lug (Front + Back 3/4 Detail)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.082 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('anvil_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.waistBaseY + L.waistH * 0.54, L.bodyD * 0.38);
  anvilGroup.add(frontPlaque);

  const backPlaque = makeMesh('anvil_back_plaque', plaqueGeo, matIronBand);
  backPlaque.position.set(0, L.waistBaseY + L.waistH * 0.54, -L.bodyD * 0.38);
  anvilGroup.add(backPlaque);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_anvil_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C76E';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE 150', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('anvil_crest_decal', frontPlaque, matCrestDecal, [0.125 * S, 0.064 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: anvilGroup
  });

  // Back Forged Lifting Ring (intentional back_34 hardware)
  const liftBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const liftBoss = makeMesh('anvil_back_lift_boss', liftBossGeo, matAnvilBody);
  liftBoss.position.set(0, L.bodyCenterY - 0.006 * S, -L.bodyD * 0.50);
  anvilGroup.add(liftBoss);
  liftBossGeo.dispose();

  const liftRingGeo = new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, 14);
  const liftRing = makeMesh('anvil_back_lift_ring', liftRingGeo, matIronBand);
  liftRing.position.set(0, L.bodyCenterY - 0.034 * S, -L.bodyD * 0.53);
  liftRing.rotation.x = 0.22;
  anvilGroup.add(liftRing);
  liftRingGeo.dispose();

  // Localized Forge Rune Inlays (Day subtle, Night glowing accent <= 10% area)
  const runeBarGeo = makeRoundedBox(0.088 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const runeInlay = makeMesh(`anvil_rune_inlay_${sz > 0 ? 'f' : 'b'}`, runeBarGeo, matEmber, false);
    runeInlay.position.set(0, L.bodyCenterY, sz * (L.bodyD * 0.50 + 0.003 * S));
    anvilGroup.add(runeInlay);
  }
  runeBarGeo.dispose();

  // 4. Blacksmithing Tools & Glowing Hot Billet (Structure Knob)
  if (L.hasForgeTools) {
    // Glowing Hot Forged Steel Billet resting on the face
    const billetGroup = makeGroup('hot_billet_group');
    billetGroup.position.set(L.faceCenterX + 0.04 * S, L.faceTopY + 0.015 * S, 0.018 * S);
    billetGroup.rotation.y = 0.24;
    anvilGroup.add(billetGroup);

    const hotHalfGeo = makeRoundedBox(0.115 * S, 0.026 * S, 0.042 * S, 0.006 * S, 1, 2.3);
    const hotHalf = markNamedPart(makeMesh('forged_hot_billet', hotHalfGeo, matEmber, false));
    hotHalf.position.set(0.036 * S, 0, 0);
    billetGroup.add(hotHalf);
    hotHalfGeo.dispose();

    const coolHalfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.028 * S, 0.044 * S, 0.006 * S, 1, 2.4));
    const coolHalf = makeMesh('forged_billet_shank', coolHalfGeo, matAnvilBody);
    coolHalf.position.set(-0.048 * S, 0, 0);
    billetGroup.add(coolHalf);
    coolHalfGeo.dispose();

    // Cross-Peen Blacksmith Hammer resting diagonally on the face
    const hammerGroup = makeGroup('smithing_hammer_group');
    hammerGroup.position.set(L.faceCenterX - 0.06 * S, L.faceTopY + 0.028 * S, -0.025 * S);
    hammerGroup.rotation.set(0, -0.58, 0);
    anvilGroup.add(hammerGroup);

    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.052 * S, 0.052 * S, 0.009 * S, 2, 2.5));
    const hammerHead = markNamedPart(makeMesh('blacksmith_hammer_head', headGeo, matIronBand));
    hammerGroup.add(hammerHead);
    headGeo.dispose();

    const peenPts = [
      [0, -0.024 * S],
      [0.042 * S, -0.008 * S],
      [0.042 * S, 0.008 * S],
      [0, 0.024 * S]
    ];
    const peenGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(peenPts, 0.048 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const peenMesh = makeMesh('blacksmith_hammer_peen', peenGeo, matSteelFace);
    peenMesh.position.set(0.052 * S, 0, 0);
    hammerGroup.add(peenMesh);
    peenGeo.dispose();

    const handlePts = [
      [0, 0, 0],
      [0, 0, 0.14 * S],
      [0, -0.006 * S, 0.29 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.015 * S, 0.013 * S, 0.018 * S], 10, 8, {
      profile: 'round', capEnds: true
    });
    const hammerHandle = markNamedPart(makeMesh('blacksmith_hammer_handle', handleGeo, matWoodTop));
    hammerGroup.add(hammerHandle);
    handleGeo.dispose();

    const gripWrapGeo = makeTaperedTube([[0, -0.003 * S, 0.17 * S], [0, -0.005 * S, 0.27 * S]], [0.016 * S, 0.019 * S], 8, 8, {
      profile: 'round', capEnds: true
    });
    const gripWrap = makeMesh('blacksmith_hammer_grip', gripWrapGeo, matLeather);
    hammerGroup.add(gripWrap);
    gripWrapGeo.dispose();

    // Side Forged Iron Tool Rack + Hanging Tongs on Stump (+Z/-X flank)
    const rackZ = L.rStumpMid * 1.06;
    const rackY = L.stumpH * 0.64;
    const rackBar = markNamedPart(makeStrutBetween(
      'stump_tool_rack_bar',
      [-0.12 * S, rackY, rackZ],
      [0.12 * S, rackY, rackZ],
      0.010 * S, matIronBand, { embed: 0.0, radialSeg: 8, parent: stumpGroup }
    ));
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `stump_rack_bracket_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.105 * S, rackY, L.rStumpMid * 0.84],
        [sx * 0.105 * S, rackY, rackZ + 0.006 * S],
        0.009 * S, matIronBand, { embed: 0.012 * S, radialSeg: 8, parent: stumpGroup }
      );
    }

    // Hanging Blacksmith Tongs
    const tongsGroup = makeGroup('hanging_tongs_group');
    tongsGroup.position.set(-0.045 * S, rackY + 0.008 * S, rackZ + 0.014 * S);
    stumpGroup.add(tongsGroup);

    const reinGeoL = makeTaperedTube([
      [0, 0.036 * S, 0],
      [-0.012 * S, 0, 0],
      [-0.018 * S, -0.22 * S, 0.004 * S]
    ], [0.009 * S, 0.008 * S, 0.007 * S], 8, 6, { capEnds: true });
    const reinGeoR = makeTaperedTube([
      [0, 0.036 * S, 0],
      [0.012 * S, 0, 0],
      [0.018 * S, -0.22 * S, 0.004 * S]
    ], [0.009 * S, 0.008 * S, 0.007 * S], 8, 6, { capEnds: true });
    tongsGroup.add(markNamedPart(makeMesh('blacksmith_tongs_l', reinGeoL, matIronBand)));
    tongsGroup.add(makeMesh('blacksmith_tongs_r', reinGeoR, matIronBand));
    reinGeoL.dispose();
    reinGeoR.dispose();

    const tongPin = makeMesh('blacksmith_tongs_pin', new THREE.SphereGeometry(0.011 * S, 8, 6), matBrass);
    tongPin.position.set(0, 0.006 * S, 0.005 * S);
    tongsGroup.add(tongPin);

    // Spare Forged Horseshoe hanging on right side of rack
    const shoeGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 14, Math.PI * 1.45);
    const shoeMesh = markNamedPart(makeMesh('forged_horseshoe', shoeGeo, matSteelFace));
    shoeMesh.position.set(0.055 * S, rackY - 0.032 * S, rackZ + 0.012 * S);
    shoeMesh.rotation.z = -Math.PI * 0.22;
    stumpGroup.add(shoeMesh);
    shoeGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.faceCenterX, L.faceTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'weapon_melee', 'tool', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.stumpH * 0.64, L.rStumpMid * 1.12], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [hardyX, L.faceTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_status', 'pickup']
  });

  addAutoCollider(stumpGroup, {
    name: 'col_oak_stump',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(anvilGroup, {
    name: 'col_steel_anvil',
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