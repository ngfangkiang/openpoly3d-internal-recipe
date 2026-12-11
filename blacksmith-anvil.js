// Asset: blacksmith_anvil | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (crafting_outdoor_station) | Rig: static_diorama
// London-pattern forged anvil on hooped oak stump with optional tool rack & glowing billet

export const meta = {
  id: 'blacksmith_anvil',
  name: 'Blacksmith Anvil',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'forge_worksurface', 'customizable_colorway'],
  sceneTags: ['anvil', 'blacksmith', 'forge', 'crafting', 'medieval', 'prop', 'station'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Polished anvil work face center for placing blades, ingots, or crafting props',
    slot_1: 'Side tool-rack mount point for hanging blacksmith hammers or tongs',
    front_entry: 'Front standing work zone facing the anvil waist for smithing VFX or triggers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'dwarven_bronze', 'obsidian_rune']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anvilLength: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.05
    },
    hasToolRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGlowingIngot: {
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
      label: 'Forged Iron Anvil',
      values: {
        colorway: 'forged_iron',
        accentColor: '',
        anvilLength: 0.96,
        hasToolRack: true,
        hasGlowingIngot: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Field Anvil',
      values: {
        colorway: 'forged_iron',
        accentColor: '',
        anvilLength: 0.78,
        hasToolRack: false,
        hasGlowingIngot: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Dwarven Forge Anvil',
      values: {
        colorway: 'dwarven_bronze',
        accentColor: '',
        anvilLength: 1.18,
        hasToolRack: true,
        hasGlowingIngot: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Glowing Night Forge',
      values: {
        colorway: 'obsidian_rune',
        accentColor: '#FF6B1A',
        anvilLength: 1.02,
        hasToolRack: true,
        hasGlowingIngot: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Runic Ingot Block',
      values: {
        colorway: 'dwarven_bronze',
        accentColor: '#00E5FF',
        anvilLength: 1.10,
        hasToolRack: false,
        hasGlowingIngot: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'blacksmith_quench_barrel',
    'stone_forge_hearth',
    'blacksmith_bellows_stand',
    'forged_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'dwarven_bronze', 'obsidian_rune'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anvilLength = clamp(options.anvilLength, 0.78, 1.18, 0.96);
  const hasToolRack = options.hasToolRack !== undefined ? Boolean(options.hasToolRack) : true;
  const hasGlowingIngot = options.hasGlowingIngot !== undefined ? Boolean(options.hasGlowingIngot) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anvilLength, hasToolRack, hasGlowingIngot, nightMode, scale: scaleVal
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
    forged_iron: {
      bark: '#5B3E28',
      wood: '#9C6B3F',
      iron: '#3E4652',
      face: '#AEB9C7',
      trim: '#C99642',
      leather: '#5A3A22',
      ember: '#FF8A2B'
    },
    dwarven_bronze: {
      bark: '#4D3322',
      wood: '#8C5B34',
      iron: '#59483B',
      face: '#D4B07A',
      trim: '#E0AC4A',
      leather: '#663820',
      ember: '#FF9E2C'
    },
    obsidian_rune: {
      bark: '#3B3438',
      wood: '#6B564A',
      iron: '#2C313C',
      face: '#8593A8',
      trim: '#9AA8BC',
      leather: '#3E2D26',
      ember: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const stumpH = 0.50 * S;
  const rStumpBot = 0.34 * S;
  const rStumpMid = 0.295 * S;
  const rStumpTop = 0.305 * S;
  const anvilLen = anvilLength * S;
  const footW = anvilLen * 0.50;
  const footH = 0.082 * S;
  const footD = 0.26 * S;
  const waistH = 0.145 * S;
  const bodyW = anvilLen * 0.52;
  const bodyH = 0.092 * S;
  const bodyD = 0.225 * S;
  const faceH = 0.022 * S;
  const hornLen = anvilLen * 0.34;
  const rHornBase = bodyH * 0.48;
  const rHornTip = 0.018 * S;
  const heelLen = anvilLen * 0.20;
  const anvilBaseY = stumpH - 0.008 * S;
  const waistBotY = anvilBaseY + footH - 0.010 * S;
  const bodyBotY = waistBotY + waistH - 0.012 * S;
  const faceTopY = bodyBotY + bodyH + faceH - 0.004 * S;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    stumpH,
    rStumpBot,
    rStumpMid,
    rStumpTop,
    anvilLen,
    footW,
    footH,
    footD,
    waistH,
    bodyW,
    bodyH,
    bodyD,
    faceH,
    hornLen,
    rHornBase,
    rHornTip,
    heelLen,
    anvilBaseY,
    waistBotY,
    bodyBotY,
    faceTopY,
    smoothK
  });

  const matBark = makeMat('mat_stump_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matWood = makeMat('mat_stump_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_anvil_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matFace = makeMat('mat_anvil_face', 'metal_hardware', {
    color: pal.face, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_anvil_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_anvil_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matEmber = makeMat('mat_anvil_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.26,
    metalness: 0.25,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_stump_bark) matByName.mat_stump_bark.color.set(p.bark);
    if (matByName.mat_stump_wood) matByName.mat_stump_wood.color.set(p.wood);
    if (matByName.mat_anvil_iron) matByName.mat_anvil_iron.color.set(p.iron);
    if (matByName.mat_anvil_face) matByName.mat_anvil_face.color.set(p.face);
    if (matByName.mat_anvil_trim) matByName.mat_anvil_trim.color.set(p.trim);
    if (matByName.mat_anvil_leather) matByName.mat_anvil_leather.color.set(p.leather);
    if (matByName.mat_anvil_ember) {
      matByName.mat_anvil_ember.color.set(eHex);
      setDayEmissive(matByName.mat_anvil_ember, eHex, 0.38);
      setNightEmissive(matByName.mat_anvil_ember, eHex, 1.55);
    }
  });

  const stumpGeo = makeLatheProfile([
    [0, 0],
    [L.rStumpBot, 0],
    [L.rStumpBot * 1.015, L.stumpH * 0.08],
    [L.rStumpMid * 1.02, L.stumpH * 0.26],
    [L.rStumpMid, L.stumpH * 0.56],
    [L.rStumpTop * 1.01, L.stumpH * 0.88],
    [L.rStumpTop, L.stumpH * 0.97],
    [L.rStumpTop * 0.93, L.stumpH],
    [0, L.stumpH]
  ], 18, null, 38);
  const stumpMesh = markNamedPart(makeMesh('stump_block', stumpGeo, matBark));
  animGroup.add(stumpMesh);
  stumpGeo.dispose();

  const stumpCapGeo = makeLatheProfile([
    [0, 0],
    [L.rStumpTop * 0.88, 0],
    [L.rStumpTop * 0.87, 0.010 * S],
    [0, 0.010 * S]
  ], 18, null, 35);
  const stumpCapMesh = makeMesh('stump_wood_cap', stumpCapGeo, matWood);
  stumpCapMesh.position.set(0, L.stumpH - 0.004 * S, 0);
  animGroup.add(stumpCapMesh);
  stumpCapGeo.dispose();

  const matRingDecal = makeCanvasDecal('mat_stump_rings', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B88450';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    for (let r = 18; r < w * 0.46; r += 16) {
      ctx2d.strokeStyle = r % 32 === 0 ? 'rgba(92,56,28,0.55)' : 'rgba(116,74,38,0.38)';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(65,38,18,0.5)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.38, cy + h * 0.14);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02, clipCircle: true });
  mountSurfaceDecal('stump_ring_decal', stumpCapMesh, matRingDecal, [L.rStumpTop * 1.56, L.rStumpTop * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rootButtGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.13 * S, 0.024 * S, { segments: 2, smoothness: 2.3, taper: 0.62 });
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.25;
    const butt = makeMesh(`stump_root_${i + 1}`, rootButtGeo, matBark);
    butt.position.set(Math.cos(ang) * (L.rStumpBot * 0.88), 0.048 * S, Math.sin(ang) * (L.rStumpBot * 0.88));
    butt.rotation.set((rand() - 0.5) * 0.05, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.05);
    animGroup.add(butt);
  }
  rootButtGeo.dispose();

  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const hoopSpecs = [
    { tag: 'bot', y: L.stumpH * 0.24, rIn: L.rStumpMid * 0.99, rOut: L.rStumpMid * 1.075, h: 0.052 * S },
    { tag: 'top', y: L.stumpH * 0.80, rIn: L.rStumpTop * 0.99, rOut: L.rStumpTop * 1.068, h: 0.056 * S }
  ];
  for (const hp of hoopSpecs) {
    const hHalf = hp.h * 0.5;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [hp.rIn, -hHalf],
      [hp.rOut, -hHalf * 0.82],
      [hp.rOut, hHalf * 0.82],
      [hp.rIn, hHalf],
      [hp.rIn, -hHalf]
    ], 24, null, 35));
    const hoopMesh = markNamedPart(makeMesh(`stump_hoop_${hp.tag}`, hoopGeo, matTrim));
    hoopMesh.position.set(0, hp.y, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    for (let ri = 0; ri < 8; ri++) {
      const a = (ri / 8) * Math.PI * 2 + (hp.tag === 'top' ? Math.PI / 8 : 0);
      const rv = makeMesh(`hoop_rivet_${hp.tag}_${ri + 1}`, rivetGeo, matIron);
      rv.position.set(Math.cos(a) * (hp.rOut + 0.002 * S), hp.y, Math.sin(a) * (hp.rOut + 0.002 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.018 * S, {
    segments: 2, smoothness: L.smoothK, taper: 0.86
  }));
  const anvilFoot = markNamedPart(makeMesh('anvil_foot', footGeo, matIron));
  anvilFoot.position.set(0, L.anvilBaseY + L.footH * 0.5, 0);
  animGroup.add(anvilFoot);
  footGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.022 * S, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.055 * S],
    [-0.022 * S, 0.055 * S]
  ], 0.036 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const spikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`anvil_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matTrim);
      strap.position.set(sx * (L.footW * 0.34), L.stumpH - 0.004 * S, sz * (L.footD * 0.51));
      animGroup.add(strap);

      const spike = makeMesh(`anvil_spike_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, spikeGeo, matIron);
      spike.position.set(sx * (L.footW * 0.34), L.stumpH + 0.016 * S, sz * (L.footD * 0.59));
      animGroup.add(spike);
    }
  }
  strapGeo.dispose();
  spikeGeo.dispose();

  const wHalfBot = L.footW * 0.42;
  const wHalfMid = L.footW * 0.27;
  const wHalfTop = L.bodyW * 0.44;
  const waistGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-wHalfBot, 0],
    [wHalfBot, 0],
    [wHalfMid, L.waistH * 0.46],
    [wHalfTop, L.waistH],
    [-wHalfTop, L.waistH],
    [-wHalfMid, L.waistH * 0.46]
  ], L.bodyD * 0.72, 0.014 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
  const anvilWaist = markNamedPart(makeMesh('anvil_waist', waistGeo, matIron));
  anvilWaist.position.set(0, L.waistBotY, 0);
  animGroup.add(anvilWaist);
  waistGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.016 * S, {
    segments: 2, smoothness: L.smoothK, taper: 1.03
  }));
  const anvilBody = markNamedPart(makeMesh('anvil_body', bodyGeo, matIron));
  anvilBody.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(anvilBody);
  bodyGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.96, L.faceH, L.bodyD * 0.94, 0.007 * S, {
    segments: 2, smoothness: 2.6
  }));
  const anvilFace = markNamedPart(makeMesh('anvil_work_face', faceGeo, matFace));
  anvilFace.position.set(0, L.faceTopY - L.faceH * 0.5, 0);
  animGroup.add(anvilFace);
  faceGeo.dispose();

  const stepW = 0.095 * S;
  const stepH = L.bodyH * 0.76;
  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, stepH, L.bodyD * 0.78, 0.012 * S, {
    segments: 2, smoothness: 2.4
  }));
  const anvilStep = makeMesh('anvil_cutting_step', stepGeo, matIron);
  anvilStep.position.set(-L.bodyW * 0.5 - stepW * 0.36, L.bodyBotY + stepH * 0.5 + 0.006 * S, 0);
  animGroup.add(anvilStep);
  stepGeo.dispose();

  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHornBase * 1.06, 0],
    [L.rHornBase * 0.96, L.hornLen * 0.14],
    [L.rHornBase * 0.72, L.hornLen * 0.45],
    [L.rHornBase * 0.42, L.hornLen * 0.78],
    [L.rHornTip, L.hornLen * 0.96],
    [0, L.hornLen]
  ], 16, [1.0, 1.0, 0.92], 32));
  const anvilHorn = markNamedPart(makeMesh('anvil_horn', hornGeo, matFace));
  anvilHorn.rotation.z = Math.PI * 0.5;
  anvilHorn.position.set(-L.bodyW * 0.5 - stepW * 0.62, L.bodyBotY + L.bodyH * 0.58, 0);
  animGroup.add(anvilHorn);
  hornGeo.dispose();

  const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, L.bodyH * 0.16],
    [L.heelLen, L.bodyH * 0.56],
    [L.heelLen, L.bodyH + L.faceH * 0.78],
    [0, L.bodyH + L.faceH * 0.78]
  ], L.bodyD * 0.86, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const anvilHeel = markNamedPart(makeMesh('anvil_heel', heelGeo, matIron));
  anvilHeel.position.set(L.bodyW * 0.46, L.bodyBotY, 0);
  animGroup.add(anvilHeel);
  heelGeo.dispose();

  const hardyRimGeo = makeRecessedPanel(0.056 * S, 0.014 * S, 0.056 * S, 0.012 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' });
  const hardyRim = makeMesh('anvil_hardy_hole', hardyRimGeo, matIron);
  hardyRim.position.set(L.bodyW * 0.32, L.faceTopY - 0.002 * S, 0);
  animGroup.add(hardyRim);
  hardyRimGeo.dispose();

  const pritchelGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.010 * S],
    [0.010 * S, 0.010 * S],
    [0.010 * S, 0.003 * S],
    [0, 0.003 * S]
  ], 12, null, 35);
  const pritchelHole = makeMesh('anvil_pritchel_hole', pritchelGeo, matIron);
  pritchelHole.position.set(L.bodyW * 0.46, L.faceTopY - 0.002 * S, 0.032 * S);
  animGroup.add(pritchelHole);
  pritchelGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.055 * S, 0.044 * S],
    [0.055 * S, 0.044 * S],
    [0.068 * S, 0],
    [0.042 * S, -0.052 * S],
    [-0.042 * S, -0.052 * S],
    [-0.068 * S, 0]
  ], 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const frontCrest = markNamedPart(makeMesh('anvil_front_crest', crestGeo, matTrim));
  frontCrest.position.set(0, L.waistBotY + L.waistH * 0.50, L.bodyD * 0.36 + 0.008 * S);
  animGroup.add(frontCrest);

  const rearPlate = makeMesh('anvil_rear_stamp', crestGeo, matTrim);
  rearPlate.position.set(0, L.waistBotY + L.waistH * 0.50, -(L.bodyD * 0.36 + 0.008 * S));
  animGroup.add(rearPlate);
  crestGeo.dispose();

  const matForgeCrest = makeCanvasDecal('mat_forge_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2C313C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AC4A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.64, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.80);
    ctx2d.lineTo(w * 0.36, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FORGE', w * 0.5, h * 0.88, w - 36);
  }, { width: 256, height: 192, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('anvil_front_decal', frontCrest, matForgeCrest, [0.092 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearRing = makeMesh('stump_rear_ring', new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16), matIron);
  rearRing.position.set(0, L.stumpH * 0.52, -(L.rStumpMid + 0.045 * S));
  rearRing.rotation.x = 0.28;
  animGroup.add(rearRing);

  const rearRingMount = makeMesh('stump_rear_mount', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.042 * S, 0.010 * S, 1, 2.8)), matTrim);
  rearRingMount.position.set(0, L.stumpH * 0.56, -(L.rStumpMid + 0.008 * S));
  animGroup.add(rearRingMount);

  if (hasToolRack) {
    const rackZ = L.rStumpMid + 0.056 * S;
    const rackY = L.stumpH * 0.56;
    const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.8));
    const rackBar = markNamedPart(makeMesh('tool_rack_bar', rackBarGeo, matTrim));
    rackBar.position.set(0, rackY, rackZ);
    animGroup.add(rackBar);
    rackBarGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `tool_rack_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.11 * S, rackY, L.rStumpMid - 0.02 * S],
        [sx * 0.11 * S, rackY, rackZ],
        0.011 * S,
        matIron,
        { embed: 0.012 * S, parent: animGroup }
      );
    }

    const hammerX = -0.052 * S;
    const hammerHandleGeo = makeTaperedTube(
      [
        [hammerX, rackY - 0.20 * S, rackZ - 0.022 * S],
        [hammerX + 0.004 * S, rackY - 0.02 * S, rackZ - 0.020 * S],
        [hammerX + 0.006 * S, rackY + 0.105 * S, rackZ - 0.018 * S]
      ],
      [0.015 * S, 0.013 * S, 0.014 * S],
      10,
      10
    );
    const hammerHandle = markNamedPart(makeMesh('forge_hammer_handle', hammerHandleGeo, matWood));
    animGroup.add(hammerHandle);
    hammerHandleGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.019 * S, 0.095 * S],
      [0, 0.095 * S]
    ], 10, null, 35);
    const hammerGrip = makeMesh('forge_hammer_grip', gripGeo, matLeather);
    hammerGrip.position.set(hammerX, rackY - 0.185 * S, rackZ - 0.022 * S);
    animGroup.add(hammerGrip);
    gripGeo.dispose();

    const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.048 * S, 0.048 * S, 0.009 * S, {
      segments: 2, smoothness: 2.4
    }));
    const hammerHead = markNamedPart(makeMesh('forge_hammer_head', hammerHeadGeo, matFace));
    hammerHead.position.set(hammerX + 0.006 * S, rackY + 0.088 * S, rackZ - 0.018 * S);
    hammerHead.rotation.y = 0.18;
    animGroup.add(hammerHead);
    hammerHeadGeo.dispose();

    const tongsX = 0.062 * S;
    for (const [ti, sgn] of [[1, -1], [2, 1]]) {
      const reinGeo = makeTaperedTube(
        [
          [tongsX + sgn * 0.014 * S, rackY - 0.21 * S, rackZ - 0.022 * S],
          [tongsX + sgn * 0.006 * S, rackY + 0.01 * S, rackZ - 0.020 * S],
          [tongsX - sgn * 0.016 * S, rackY + 0.095 * S, rackZ - 0.018 * S]
        ],
        [0.007 * S, 0.008 * S, 0.010 * S],
        10,
        8
      );
      const rein = makeMesh(`forge_tongs_rein_${ti}`, reinGeo, matIron);
      animGroup.add(rein);
      reinGeo.dispose();
    }
    const tongsPin = makeMesh('forge_tongs_pivot', new THREE.SphereGeometry(0.012 * S, 8, 6), matTrim);
    tongsPin.position.set(tongsX, rackY + 0.022 * S, rackZ - 0.019 * S);
    animGroup.add(tongsPin);
  }

  if (hasGlowingIngot) {
    const ingotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.115 * S, -0.026 * S],
      [0.115 * S, -0.026 * S],
      [0.098 * S, 0.026 * S],
      [-0.098 * S, 0.026 * S]
    ], 0.026 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const hotIngot = markNamedPart(makeMesh('hot_forged_ingot', ingotGeo, matEmber));
    hotIngot.position.set(-0.04 * S, L.faceTopY + 0.011 * S, 0.008 * S);
    hotIngot.rotation.y = 0.24;
    animGroup.add(hotIngot);
    ingotGeo.dispose();

    const chiselGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.016 * S, 0],
      [0.016 * S, 0],
      [0.024 * S, 0.055 * S],
      [0, 0.088 * S],
      [-0.024 * S, 0.055 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const hardyChisel = makeMesh('anvil_hardy_chisel', chiselGeo, matFace);
    hardyChisel.position.set(L.bodyW * 0.32, L.faceTopY - 0.006 * S, 0);
    animGroup.add(hardyChisel);
    chiselGeo.dispose();

    const panX = L.rStumpMid + 0.095 * S;
    const panY = L.stumpH * 0.62;
    const panGeo = makeRecessedPanel(0.14 * S, 0.058 * S, 0.16 * S, 0.016 * S, 0.042 * S, 0.006 * S, { upAxis: '+y' });
    const emberPan = markNamedPart(makeMesh('side_ember_pan', panGeo, matIron));
    emberPan.position.set(panX, panY, 0);
    animGroup.add(emberPan);
    panGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `ember_pan_brace_${sz > 0 ? 'f' : 'b'}`,
        [L.rStumpMid - 0.02 * S, panY - 0.08 * S, sz * 0.05 * S],
        [panX, panY - 0.02 * S, sz * 0.05 * S],
        0.011 * S,
        matTrim,
        { embed: 0.014 * S, parent: animGroup }
      );
    }

    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (const [ci, cx, cy, cz] of [[1, -0.02, 0.012, -0.024], [2, 0.022, 0.016, 0.018], [3, -0.005, 0.020, 0.024]]) {
      const coal = makeMesh(`ember_coal_${ci}`, coalGeo, matEmber, false);
      coal.position.set(panX + cx * S, panY + cy * S, cz * S);
      coal.rotation.set(0.4 * ci, 0.9 * ci, 0.3 * ci);
      animGroup.add(coal);
    }
    coalGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.faceTopY, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.stumpH * 0.56, L.rStumpMid + 0.068 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rStumpBot + 0.32 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(stumpMesh, {
    name: 'col_stump_base',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([anvilFoot, anvilBody, anvilHorn, anvilHeel], {
    name: 'col_anvil_head',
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