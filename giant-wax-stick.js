// Asset: giant_wax_stick | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized artisan giant sealing-wax stick with wooden plinth, brass ferrule, optional parchment sleeve & melted drip crown

export const meta = {
  id: 'giant_wax_stick',
  name: 'Giant Wax Stick',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'customizable_colorway', 'night_glow'],
  sceneTags: ['crafting', 'wax', 'stick', 'sealing_wax', 'artisan', 'prop', 'resource'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the giant wax stick for flame VFX or small prop attachments',
    slot_1: 'Front plinth tray slot for a wax seal stamp, scroll, or crafting pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_seal',
      options: ['crimson_seal', 'honey_beeswax', 'royal_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stickHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.10,
      max: 2.10,
      step: 0.05
    },
    hasDripCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWrapperAndStand: {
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
      label: 'Crimson Royal Wax Stick',
      values: {
        colorway: 'crimson_seal',
        accentColor: '',
        stickHeight: 1.55,
        hasDripCrown: true,
        hasWrapperAndStand: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Raw Honey Beeswax Bar',
      values: {
        colorway: 'honey_beeswax',
        accentColor: '',
        stickHeight: 1.15,
        hasDripCrown: false,
        hasWrapperAndStand: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Indigo Archivist Stick',
      values: {
        colorway: 'royal_indigo',
        accentColor: '',
        stickHeight: 2.05,
        hasDripCrown: true,
        hasWrapperAndStand: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Lit Workshop Wax Stick',
      values: {
        colorway: 'crimson_seal',
        accentColor: '#FF9E2C',
        stickHeight: 1.65,
        hasDripCrown: true,
        hasWrapperAndStand: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Unwrapped Dripping Beeswax',
      values: {
        colorway: 'honey_beeswax',
        accentColor: '#FF3B6B',
        stickHeight: 1.40,
        hasDripCrown: true,
        hasWrapperAndStand: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'brass_wax_seal_stamp',
    'artisan_parchment_scroll',
    'melted_wax_cauldron',
    'crafting_workbench_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_seal', 'honey_beeswax', 'royal_indigo'], 'crimson_seal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stickHeight = clamp(options.stickHeight, 1.10, 2.10, 1.55);
  const hasDripCrown = options.hasDripCrown !== undefined ? Boolean(options.hasDripCrown) : true;
  const hasWrapperAndStand = options.hasWrapperAndStand !== undefined ? Boolean(options.hasWrapperAndStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stickHeight, hasDripCrown, hasWrapperAndStand, nightMode, scale: scaleVal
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
    crimson_seal: {
      wax: '#B8323F',
      drip: '#D44A57',
      wrap: '#F4E8D1',
      wood: '#8A5B36',
      brass: '#D4A24C',
      iron: '#3A414A',
      ember: '#FF9E2C'
    },
    honey_beeswax: {
      wax: '#D99B32',
      drip: '#F0BC52',
      wrap: '#FFF6E5',
      wood: '#7A4E2D',
      brass: '#C9943E',
      iron: '#423A34',
      ember: '#FFAE38'
    },
    royal_indigo: {
      wax: '#3A4E8C',
      drip: '#566EB3',
      wrap: '#EDE4D3',
      wood: '#634128',
      brass: '#DEC06B',
      iron: '#2E3440',
      ember: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_seal;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = stickHeight * S;
  const plinthH = 0.115 * S;
  const rPlinth = 0.43 * S;
  const rStick = 0.195 * S;
  const rCollar = rStick + 0.036 * S;
  const collarH = 0.135 * S;
  const stickBaseY = plinthH - 0.014 * S;
  const stickBodyH = totalH - plinthH;
  const shoulderY = stickBaseY + stickBodyH * 0.80;
  const tipTopY = stickBaseY + stickBodyH;
  const wrapY0 = stickBaseY + stickBodyH * 0.22;
  const wrapY1 = stickBaseY + stickBodyH * 0.64;
  const rWrap = rStick + 0.011 * S;
  const rSeal = 0.095 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, rStick, rCollar, collarH,
    stickBaseY, stickBodyH, shoulderY, tipTopY, wrapY0, wrapY1, rWrap, rSeal
  });

  const matWax = makeMat('mat_wax_body', 'primary_surface', {
    color: pal.wax,
    roughness: 0.36,
    metalness: 0.02,
    clearcoat: 0.28,
    clearcoatRoughness: 0.30,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matDrip = makeMat('mat_wax_drip', 'secondary_trim', {
    color: pal.drip,
    roughness: 0.24,
    metalness: 0.02,
    clearcoat: 0.40,
    clearcoatRoughness: 0.20,
    aoMode: 'warm'
  });
  const matWrap = makeMat('mat_paper_wrap', 'cloth_accent', {
    color: pal.wrap,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_wood_plinth', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matWick = makeMat('mat_wick_braid', 'cloth_accent', {
    color: '#2A2522',
    roughness: 0.90,
    metalness: 0.0
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_seal;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_wax_body) matByName.mat_wax_body.color.set(p.wax);
    if (matByName.mat_wax_drip) matByName.mat_wax_drip.color.set(p.drip);
    if (matByName.mat_paper_wrap) matByName.mat_paper_wrap.color.set(p.wrap);
    if (matByName.mat_wood_plinth) matByName.mat_wood_plinth.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.20);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.45);
    }
  });

  // 1. Octagonal Workshop Plinth & Corner Iron Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.18],
    [L.rPlinth, L.plinthH * 0.72],
    [L.rPlinth * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 28));
  const plinthMesh = markNamedPart(makeMesh('wax_plinth', plinthGeo, matWood));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.010 * S],
    [L.rPlinth * 0.86, L.plinthH - 0.010 * S],
    [L.rPlinth * 0.84, L.plinthH + 0.016 * S],
    [L.rPlinth * 0.76, L.plinthH + 0.016 * S],
    [0, L.plinthH + 0.012 * S]
  ], 16, null, 30));
  const bezelMesh = markNamedPart(makeMesh('wax_plinth_bezel', bezelGeo, matBrass));
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.plinthH * 0.86, 0.088 * S, 0.014 * S, 2, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(
      Math.cos(ang) * (L.rPlinth * 0.88),
      L.plinthH * 0.43,
      Math.sin(ang) * (L.rPlinth * 0.88)
    );
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Stepped Brass Base Ferrule Collar & Rivets
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.008 * S],
    [L.rCollar * 1.12, L.plinthH - 0.008 * S],
    [L.rCollar * 1.14, L.plinthH + L.collarH * 0.24],
    [L.rCollar, L.plinthH + L.collarH * 0.36],
    [L.rCollar * 0.98, L.plinthH + L.collarH * 0.88],
    [L.rCollar * 1.04, L.plinthH + L.collarH],
    [L.rStick * 0.92, L.plinthH + L.collarH],
    [0, L.plinthH + L.collarH * 0.85]
  ], 16, null, 30));
  const collarMesh = markNamedPart(makeMesh('brass_base_collar', collarGeo, matBrass));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = i * (Math.PI / 3) + Math.PI / 6;
    const rivet = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.cos(ang) * (L.rCollar + 0.004 * S),
      L.plinthH + L.collarH * 0.62,
      Math.sin(ang) * (L.rCollar + 0.004 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 3. Hero Giant Wax Stick Shaft & Fluted Relief Ribs
  const shaftProfile = hasDripCrown
    ? [
      [0, L.stickBaseY],
      [L.rStick * 0.96, L.stickBaseY],
      [L.rStick * 1.02, L.stickBaseY + L.stickBodyH * 0.16],
      [L.rStick * 1.00, L.stickBaseY + L.stickBodyH * 0.55],
      [L.rStick * 0.96, L.shoulderY],
      [L.rStick * 0.88, L.tipTopY - 0.045 * S],
      [L.rStick * 0.72, L.tipTopY],
      [L.rStick * 0.42, L.tipTopY - 0.032 * S],
      [0, L.tipTopY - 0.038 * S]
    ]
    : [
      [0, L.stickBaseY],
      [L.rStick * 0.96, L.stickBaseY],
      [L.rStick * 1.02, L.stickBaseY + L.stickBodyH * 0.16],
      [L.rStick * 1.00, L.stickBaseY + L.stickBodyH * 0.58],
      [L.rStick * 0.94, L.shoulderY],
      [L.rStick * 0.56, L.tipTopY - 0.075 * S],
      [L.rStick * 0.24, L.tipTopY - 0.012 * S],
      [0, L.tipTopY]
    ];
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftProfile, 12, null, 28));
  const shaftMesh = markNamedPart(makeMesh('wax_stick_shaft', shaftGeo, matWax));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5) + Math.PI * 0.25;
    const rRib = L.rStick * 0.975;
    const ribGeo = makeTaperedTube(
      [
        [Math.cos(ang) * rRib, L.plinthH + L.collarH * 0.80, Math.sin(ang) * rRib],
        [Math.cos(ang) * (rRib + 0.004 * S), L.stickBaseY + L.stickBodyH * 0.48, Math.sin(ang) * (rRib + 0.004 * S)],
        [Math.cos(ang) * (rRib - 0.006 * S), L.shoulderY - 0.03 * S, Math.sin(ang) * (rRib - 0.006 * S)]
      ],
      [0.016 * S, 0.022 * S, 0.014 * S],
      10, 6, { capEnds: true }
    );
    const ribMesh = makeMesh(`wax_flute_rib_${i + 1}`, ribGeo, matWax);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // Sculpted Tip Cap / Wax Pool Center
  const tipCapGeo = makeLatheProfile([
    [0, L.tipTopY - 0.055 * S],
    [L.rStick * (hasDripCrown ? 0.54 : 0.28), L.tipTopY - 0.040 * S],
    [L.rStick * (hasDripCrown ? 0.44 : 0.14), L.tipTopY - 0.012 * S],
    [0, L.tipTopY + (hasDripCrown ? -0.018 * S : 0.008 * S)]
  ], 12, null, 24);
  const tipCapMesh = markNamedPart(makeMesh('wax_tip_cap', tipCapGeo, matDrip));
  animGroup.add(tipCapMesh);
  tipCapGeo.dispose();

  // Spare Mini Wax Ingot on Left Plinth Deck (always present for tactile silhouette balance)
  const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.16 * S, 0.012 * S, 2, 2.4, 0.90));
  const ingotMesh = markNamedPart(makeMesh('wax_seal_ingot', ingotGeo, matWax));
  ingotMesh.position.set(-L.rPlinth * 0.62, L.plinthH + 0.024 * S, L.rPlinth * 0.22);
  ingotMesh.rotation.y = 0.34;
  animGroup.add(ingotMesh);
  ingotGeo.dispose();

  // 4. Optional Artisan Parchment Wrapper, Brass Cinch Rings & Royal Wax Seal Medallion
  if (hasWrapperAndStand) {
    const wrapGeo = makeLatheProfile([
      [0, L.wrapY0],
      [L.rWrap, L.wrapY0],
      [L.rWrap + 0.002 * S, (L.wrapY0 + L.wrapY1) * 0.5],
      [L.rWrap, L.wrapY1],
      [0, L.wrapY1]
    ], 16, null, 28);
    const wrapMesh = markNamedPart(makeMesh('wax_paper_wrapper', wrapGeo, matWrap));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const cinchGeo = new THREE.TorusGeometry(L.rWrap + 0.006 * S, 0.013 * S, 8, 20);
    for (const [idx, cy] of [[1, L.wrapY0 + 0.012 * S], [2, L.wrapY1 - 0.012 * S]]) {
      const cinch = makeMesh(`wrapper_cinch_ring_${idx}`, cinchGeo, matBrass);
      cinch.rotation.x = Math.PI * 0.5;
      cinch.position.y = cy;
      animGroup.add(cinch);
    }
    cinchGeo.dispose();

    const matFrontLabel = makeCanvasDecal('mat_wax_front_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2018';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#E8C574';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.fillStyle = '#F7E7C4';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ROYAL WAX', w * 0.5, h * 0.40, w - 56);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('ARTISAN SEAL · NO. 01', w * 0.5, h * 0.72, w - 56);
    }, { width: 256, height: 128, roughness: 0.44, metalness: 0.15 });

    mountSurfaceDecal('wax_front_label_decal', wrapMesh, matFrontLabel, [L.rWrap * 1.32, (L.wrapY1 - L.wrapY0) * 0.54], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const matBackLabel = makeCanvasDecal('mat_wax_back_stamp', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B281A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#E8C574';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GRADE A', w * 0.5, h * 0.38, w - 36);
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('PURE BEESWAX', w * 0.5, h * 0.70, w - 36);
    }, { width: 192, height: 96, roughness: 0.52, metalness: 0.12 });

    mountSurfaceDecal('wax_back_stamp_decal', wrapMesh, matBackLabel, [L.rWrap * 1.05, (L.wrapY1 - L.wrapY0) * 0.36], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    // Asymmetric Hero Detail: Stamped Wax Seal Medallion on Front-Right Plinth
    const sealX = L.rPlinth * 0.56;
    const sealZ = L.rPlinth * 0.42;
    const puddleGeo = makeSmoothBlob(L.rSeal * 1.18, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.06, scaleY: 0.22, scaleZ: 0.96, seed: 19
    });
    const puddleMesh = markNamedPart(makeMesh('wax_seal_puddle', puddleGeo, matDrip));
    puddleMesh.position.set(sealX, L.plinthH + 0.012 * S, sealZ);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();

    const sealDiscGeo = makeLatheProfile([
      [0, 0],
      [L.rSeal * 0.88, 0],
      [L.rSeal * 0.92, 0.018 * S],
      [L.rSeal * 0.80, 0.028 * S],
      [0, 0.028 * S]
    ], 16, null, 24);
    const sealDiscMesh = markNamedPart(makeMesh('wax_seal_medallion', sealDiscGeo, matWax));
    sealDiscMesh.position.set(sealX, L.plinthH + 0.010 * S, sealZ);
    animGroup.add(sealDiscMesh);
    sealDiscGeo.dispose();

    const matSealCrest = makeCanvasDecal('mat_wax_seal_crest', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#7A1B24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E8C574';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F7E7C4';
      ctx2d.font = 'bold 64px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('W', w * 0.5, h * 0.52, w * 0.55);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.22 });

    mountSurfaceDecal('wax_seal_crest_decal', sealDiscMesh, matSealCrest, [L.rSeal * 1.42, L.rSeal * 1.42], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // 5. Optional Melted Drip Crown, Wax Drips & Glowing Ember Wick
  if (hasDripCrown) {
    const crownBlobGeo = makeSmoothBlob(L.rStick * 1.06, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.6, scaleX: 1.04, scaleY: 0.34, scaleZ: 1.02, seed: 31
    });
    const crownMesh = markNamedPart(makeMesh('wax_drip_crown', crownBlobGeo, matDrip));
    crownMesh.position.set(0, L.tipTopY - 0.036 * S, 0);
    animGroup.add(crownMesh);
    crownBlobGeo.dispose();

    const dripSpecs = [
      { ang: 0.25, drop: 0.30, rTop: 0.034, rTip: 0.040 },
      { ang: 1.15, drop: 0.19, rTop: 0.028, rTip: 0.032 },
      { ang: 2.20, drop: 0.26, rTop: 0.032, rTip: 0.036 },
      { ang: 3.45, drop: 0.34, rTop: 0.036, rTip: 0.042 },
      { ang: 4.55, drop: 0.21, rTop: 0.026, rTip: 0.030 },
      { ang: 5.50, drop: 0.28, rTop: 0.030, rTip: 0.036 }
    ];
    for (const [idx, d] of dripSpecs.entries()) {
      const rOuter = L.rStick + 0.006 * S;
      const yTop = L.tipTopY - 0.030 * S;
      const yMid = yTop - d.drop * 0.55 * S;
      const yBot = yTop - d.drop * S;
      const dripGeo = makeTaperedTube(
        [
          [Math.cos(d.ang) * (rOuter - 0.018 * S), yTop, Math.sin(d.ang) * (rOuter - 0.018 * S)],
          [Math.cos(d.ang) * rOuter, yMid, Math.sin(d.ang) * rOuter],
          [Math.cos(d.ang) * (rOuter + 0.008 * S), yBot, Math.sin(d.ang) * (rOuter + 0.008 * S)]
        ],
        [d.rTop * S, d.rTop * 0.72 * S, d.rTip * S],
        10, 8, { capEnds: true }
      );
      const dripMesh = makeMesh(`wax_drip_tongue_${idx + 1}`, dripGeo, matDrip);
      animGroup.add(dripMesh);
      dripGeo.dispose();
    }

    const wickGeo = makeTaperedTube(
      [
        [0, L.tipTopY - 0.040 * S, 0],
        [0.008 * S, L.tipTopY + 0.030 * S, 0.006 * S],
        [0.014 * S, L.tipTopY + 0.072 * S, 0.010 * S]
      ],
      [0.018 * S, 0.014 * S, 0.010 * S],
      8, 6, { capEnds: true }
    );
    const wickMesh = markNamedPart(makeMesh('wax_braided_wick', wickGeo, matWick));
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.014 * S, L.tipTopY + 0.072 * S, 0.010 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-360, 360], z: [-12, 12] },
      idleMotion: { bobAmpMeters: 0.012 * S, bobHz: 1.8, swayAmpDeg: 5, swayHz: 2.2 }
    }));

    const flameGeo = makeLatheProfile([
      [0, -0.010 * S],
      [0.036 * S, 0.015 * S],
      [0.044 * S, 0.052 * S],
      [0.026 * S, 0.105 * S],
      [0, 0.148 * S]
    ], 12, null, 24);
    const flameMesh = markNamedPart(makeMesh('wax_ember_flame', flameGeo, matEmber, false));
    corePivot.add(flameMesh);
    flameGeo.dispose();

    const dropGeo = makeSmoothBlob(0.038 * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.8, scaleX: 1.15, scaleY: 0.42, scaleZ: 0.95, seed: 47
    });
    for (const [di, dx, dz] of [[1, 0.25, -0.22], [2, -0.24, -0.26]]) {
      const dropMesh = makeMesh(`plinth_wax_droplet_${di}`, dropGeo, matDrip);
      dropMesh.position.set(dx * S, L.plinthH + 0.012 * S, dz * S);
      dropMesh.rotation.y = (rand() - 0.5) * 0.5;
      animGroup.add(dropMesh);
    }
    dropGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.tipTopY + (hasDripCrown ? 0.22 * S : 0.01 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.rPlinth * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(shaftMesh, {
    name: 'col_wax_stick_shaft',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plinthMesh, {
    name: 'col_wax_plinth',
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