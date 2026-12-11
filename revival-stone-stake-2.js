// Asset: revival_stone_stake | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted stylized revival checkpoint stone stake with cleft crystal cradle, recessed runic tablets,
// forged iron mooring chains, optional levitating rune halo, and plinth offering brazier.

export const meta = {
  id: 'revival_stone_stake',
  name: 'Revival Stone Stake',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'checkpoint_revival', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['revival', 'checkpoint', 'shrine', 'obelisk', 'rune', 'stone', 'fantasy', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground approach anchor directly in front of the revival stake for interaction prompts or ground rune VFX',
    top_stack: 'Crown apex above the levitating revival crystal for beacon beams or status sigils',
    slot_1: 'Plinth offering ledge for placing candles, scrolls, or small ritual pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sanctuary_gold',
      options: ['sanctuary_gold', 'moonlit_crypt', 'verdant_shrine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stakeHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.25,
      max: 2.20,
      step: 0.05
    },
    hasRuneHalo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOfferingBrazier: {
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
      label: 'Sanctuary Gold Stake',
      values: { colorway: 'sanctuary_gold', accentColor: '', stakeHeight: 1.65, hasRuneHalo: true, hasOfferingBrazier: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Waystone',
      values: { colorway: 'verdant_shrine', accentColor: '', stakeHeight: 1.25, hasRuneHalo: false, hasOfferingBrazier: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sovereign Stake',
      values: { colorway: 'sanctuary_gold', accentColor: '#FF9E2C', stakeHeight: 2.20, hasRuneHalo: true, hasOfferingBrazier: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Crypt Awakening',
      values: { colorway: 'moonlit_crypt', accentColor: '#00E5FF', stakeHeight: 1.75, hasRuneHalo: true, hasOfferingBrazier: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Verdant Offering Shrine',
      values: { colorway: 'verdant_shrine', accentColor: '#3FB950', stakeHeight: 1.50, hasRuneHalo: false, hasOfferingBrazier: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'runic_floor_seal',
    'stone_offering_brazier',
    'ancient_waystone_lantern',
    'cracked_shrine_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sanctuary_gold', 'moonlit_crypt', 'verdant_shrine'], 'sanctuary_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stakeHeight = clamp(options.stakeHeight, 1.25, 2.20, 1.65);
  const hasRuneHalo = options.hasRuneHalo !== undefined ? Boolean(options.hasRuneHalo) : true;
  const hasOfferingBrazier = options.hasOfferingBrazier !== undefined ? Boolean(options.hasOfferingBrazier) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stakeHeight, hasRuneHalo, hasOfferingBrazier, nightMode, scale: scaleVal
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
    sanctuary_gold: { stone: '#868D98', slate: '#555D6A', iron: '#383F49', brass: '#D4A24C', moss: '#4E7A44', glow: '#FF9E2C', ember: '#FF6B2B' },
    moonlit_crypt:  { stone: '#687182', slate: '#3E4554', iron: '#2B313C', brass: '#9EB0C4', moss: '#3B5C5A', glow: '#00E5FF', ember: '#38C8FF' },
    verdant_shrine: { stone: '#7E8880', slate: '#4F5A52', iron: '#3A423D', brass: '#C99E4E', moss: '#4A8B45', glow: '#3FB950', ember: '#7CE868' }
  };
  const pal = PALETTES[colorway] || PALETTES.sanctuary_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH1 = 0.14 * S;
  const plinthH2 = 0.11 * S;
  const rPlinth1 = 0.56 * S;
  const rPlinth2 = 0.42 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const shaftBaseY = plinthTopY - 0.02 * S;
  const shaftH = stakeHeight * 0.64 * S;
  const shaftW = 0.34 * S;
  const shaftD = 0.28 * S;
  const shaftTopY = shaftBaseY + shaftH;
  const prongH = stakeHeight * 0.26 * S;
  const coreY = shaftTopY + prongH * 0.54;
  const rCore = 0.095 * S;
  const coreHalfH = 0.155 * S;
  const rHalo = 0.26 * S;
  const nicheW = 0.20 * S;
  const nicheH = Math.min(0.46 * S, shaftH * 0.44);
  const nicheD = 0.056 * S;
  const nicheRecess = 0.018 * S;
  const nicheCenterY = shaftBaseY + shaftH * 0.48;
  const nicheZ = shaftD * 0.465 + 0.012 * S;

  const L = strictLayout({
    S, plinthH1, plinthH2, rPlinth1, rPlinth2, plinthTopY,
    shaftBaseY, shaftH, shaftW, shaftD, shaftTopY, prongH,
    coreY, rCore, coreHalfH, rHalo,
    nicheW, nicheH, nicheD, nicheRecess, nicheCenterY, nicheZ,
    hasRuneHalo, hasOfferingBrazier
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const matStone = makeMat('mat_stake_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: Math.max(0.86, roleProfile.roughnessLadder.primary),
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matSlate = makeMat('mat_stake_slate', 'stone_mineral', {
    color: pal.slate,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_stake_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_stake_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_stake_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.82,
    metalness: 0.0,
    microKind: 'stone'
  });
  const matCore = makeMat('mat_revival_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_revival_halo', 'glass_clear', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    transparent: true,
    opacity: nightMode ? 0.34 : 0.18,
    depthWrite: false,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.85 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: pal.ember,
    roughness: 0.30,
    metalness: 0.05,
    emissive: pal.ember,
    emissiveIntensity: nightMode ? 1.45 : 0.38,
    dayEmissive: pal.ember,
    dayEmissiveIntensity: 0.38,
    nightEmissive: pal.ember,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, { pulseHz: 0.75, pulseAmpRange: [0.82, 1.18] });

  const matRuneDecal = makeCanvasDecal('mat_rune_tablet_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 44);
    ctx2d.lineTo(w * 0.5, h - 44);
    ctx2d.moveTo(w * 0.28, h * 0.32);
    ctx2d.lineTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.72, h * 0.32);
    ctx2d.moveTo(w * 0.30, h * 0.54);
    ctx2d.lineTo(w * 0.5, h * 0.42);
    ctx2d.lineTo(w * 0.70, h * 0.54);
    ctx2d.lineTo(w * 0.5, h * 0.66);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('REVIVE', w * 0.5, h - 24, w - 48);
  }, {
    width: 256,
    height: 512,
    roughness: 0.42,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.20 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });

  const matPlinthSeal = makeCanvasDecal('mat_plinth_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B424D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.24, cy + Math.sin(a) * w * 0.24);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * w * 0.39);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.56,
    metalness: 0.20,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.72 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sanctuary_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stake_stone) matByName.mat_stake_stone.color.set(p.stone);
    if (matByName.mat_stake_slate) matByName.mat_stake_slate.color.set(p.slate);
    if (matByName.mat_stake_iron) matByName.mat_stake_iron.color.set(p.iron);
    if (matByName.mat_stake_brass) matByName.mat_stake_brass.color.set(p.brass);
    if (matByName.mat_stake_moss) matByName.mat_stake_moss.color.set(p.moss);
    if (matByName.mat_revival_core) {
      matByName.mat_revival_core.color.set(gHex);
      setDayEmissive(matByName.mat_revival_core, gHex, 0.42);
      setNightEmissive(matByName.mat_revival_core, gHex, 1.55);
    }
    if (matByName.mat_revival_halo) {
      matByName.mat_revival_halo.color.set(gHex);
      matByName.mat_revival_halo.opacity = applied.nightMode ? 0.34 : 0.18;
      setDayEmissive(matByName.mat_revival_halo, gHex, 0.20);
      setNightEmissive(matByName.mat_revival_halo, gHex, 0.85);
    }
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_brazier_ember, p.ember, 0.38);
      setNightEmissive(matByName.mat_brazier_ember, p.ember, 1.45);
    }
    if (matByName.mat_rune_tablet_decal) {
      setDayEmissive(matByName.mat_rune_tablet_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_rune_tablet_decal, gHex, 1.20);
    }
    if (matByName.mat_plinth_seal_decal) {
      setDayEmissive(matByName.mat_plinth_seal_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_plinth_seal_decal, gHex, 0.72);
    }
  });

  // 1. Stepped Octagonal Stone Plinth (Primary Base)
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth1), L.plinthH1, 0.018 * S, {
    axis: 'y', bevelSegments: 2
  }));
  const plinthBase = markNamedPart(makeMesh('stake_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth2), L.plinthH2, 0.015 * S, {
    axis: 'y', bevelSegments: 2
  }));
  const plinthUpper = markNamedPart(makeMesh('stake_plinth_upper', plinthUpperGeo, matSlate));
  plinthUpper.position.set(0, L.plinthH1 + L.plinthH2 * 0.5, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  mountSurfaceDecal('plinth_top_seal', plinthUpper, matPlinthSeal, [L.rPlinth2 * 1.65, L.rPlinth2 * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sculpted Tapered Stone Stake Shaft & Footing Collar
  const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.09 * S, 0.11 * S, L.shaftD + 0.09 * S, 0.022 * S, 2, 2.35, 0.88));
  const footingMesh = markNamedPart(makeMesh('stake_footing_collar', footingGeo, matStone));
  footingMesh.position.set(0, L.plinthTopY + 0.045 * S, 0);
  animGroup.add(footingMesh);
  footingGeo.dispose();

  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.034 * S, 2, 2.35, 0.74));
  const shaftMesh = markNamedPart(makeMesh('stake_main_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // 3. Cleft Cradle Crown Prongs (Forked Revival Stake Silhouette)
  const prongPts = [
    [-0.070 * S, -0.04 * S],
    [0.055 * S, -0.04 * S],
    [0.095 * S, L.prongH * 0.44],
    [0.068 * S, L.prongH * 0.86],
    [0.012 * S, L.prongH],
    [-0.032 * S, L.prongH * 0.78],
    [-0.010 * S, L.prongH * 0.42]
  ];
  const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, L.shaftD * 0.58, 0.014 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const prongL = markNamedPart(makeMesh('stake_cradle_prong_l', prongGeo, matStone));
  prongL.position.set(L.shaftW * 0.25, L.shaftTopY - 0.03 * S, 0);
  animGroup.add(prongL);

  const prongR = markNamedPart(makeMesh('stake_cradle_prong_r', prongGeo, matStone));
  prongR.position.set(-L.shaftW * 0.25, L.shaftTopY - 0.03 * S, 0);
  prongR.rotation.y = Math.PI;
  animGroup.add(prongR);
  prongGeo.dispose();

  const saddleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.74, 0.065 * S, L.shaftD * 0.74, 0.014 * S, 2, 2.5));
  const saddleCap = makeMesh('stake_cradle_saddle', saddleCapGeo, matBrass);
  saddleCap.position.set(0, L.shaftTopY - 0.005 * S, 0);
  animGroup.add(saddleCap);
  saddleCapGeo.dispose();

  // 4. Forged Iron Binding Collars, Rivets & Mooring Chains
  const collarYList = [L.shaftBaseY + L.shaftH * 0.20, L.shaftBaseY + L.shaftH * 0.82];
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const ringGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 12);

  collarYList.forEach((cy, idx) => {
    const u = (cy - L.shaftBaseY) / L.shaftH;
    const taperAtU = 1.0 - 0.26 * u;
    const cw = L.shaftW * taperAtU + 0.044 * S;
    const cd = L.shaftD * taperAtU + 0.044 * S;
    const ch = 0.062 * S;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(cw, ch, cd, 0.012 * S, 1, 2.6));
    const collar = markNamedPart(makeMesh(`stake_iron_collar_${idx + 1}`, colGeo, matIron));
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
    colGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(cw + 0.012 * S, 0.016 * S, cd + 0.012 * S, 0.005 * S, 1, 2.6));
    const trimBand = makeMesh(`stake_brass_trim_${idx + 1}`, trimGeo, matBrass);
    trimBand.position.set(0, cy, 0);
    animGroup.add(trimBand);
    trimGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const riv = makeMesh(`stake_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (cw * 0.5 - 0.012 * S), cy, sz * (cd * 0.5 + 0.005 * S));
        animGroup.add(riv);
      }
    }
  });

  const upperCollarY = collarYList[1];
  const upperCollarHalfW = L.shaftW * (1.0 - 0.26 * 0.82) * 0.5 + 0.016 * S;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const anchorX = sx * (L.rPlinth2 * 0.84);
    const anchorY = L.plinthTopY + 0.018 * S;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.064 * S, 0.008 * S, 1, 2.6));
    const lug = makeMesh(`stake_mooring_lug_${sideTag}`, lugGeo, matIron);
    lug.position.set(anchorX, L.plinthTopY + 0.008 * S, 0);
    animGroup.add(lug);
    lugGeo.dispose();

    const mRing = makeMesh(`stake_mooring_ring_${sideTag}`, ringGeo, matBrass);
    mRing.position.set(anchorX, anchorY + 0.012 * S, 0);
    animGroup.add(mRing);

    makeStrutBetween(
      `stake_mooring_chain_${sideTag}`,
      [sx * upperCollarHalfW, upperCollarY, 0],
      [anchorX, anchorY + 0.010 * S, 0],
      [0.014 * S, 0.014 * S],
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }
  rivetGeo.dispose();
  ringGeo.dispose();

  // 5. Recessed Front & Back Runic Tablets (4-View Polish)
  const nicheFrontGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.nicheW, L.nicheH, L.nicheD, 0.022 * S, L.nicheRecess, 0.008 * S, { face: '+z' }));
  const nicheFront = markNamedPart(makeMesh('stake_rune_niche_front', nicheFrontGeo, matSlate));
  nicheFront.position.set(0, L.nicheCenterY, L.nicheZ);
  animGroup.add(nicheFront);
  nicheFrontGeo.dispose();

  mountSurfaceDecal('stake_rune_decal_front', nicheFront, matRuneDecal, [L.nicheW - 0.056 * S, L.nicheH - 0.056 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.nicheRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const nicheBackGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.nicheW * 0.90, L.nicheH * 0.86, L.nicheD, 0.020 * S, L.nicheRecess, 0.008 * S, { face: '-z' }));
  const nicheBack = markNamedPart(makeMesh('stake_rune_niche_back', nicheBackGeo, matSlate));
  nicheBack.position.set(0, L.nicheCenterY, -L.nicheZ);
  animGroup.add(nicheBack);
  nicheBackGeo.dispose();

  mountSurfaceDecal('stake_rune_decal_back', nicheBack, matRuneDecal, [L.nicheW * 0.90 - 0.052 * S, L.nicheH * 0.86 - 0.052 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: L.nicheRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Levitating Revival Crystal Core (`core_pivot`, Zeroed Rest Pose)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.7 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  coreGeo.scale(0.86, L.coreHalfH / L.rCore, 0.86);
  const corePair = makeVolumetricShellPair('revival_core', coreGeo, matCore, matHalo, { coreScale: 1.0 });
  corePair.coreMesh.userData.allowFloat = true;
  corePair.haloMesh.userData.allowFloat = true;
  corePivot.add(corePair.group);
  coreGeo.dispose();

  const crystalBandGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.011 * S, 8, 16);
  const crystalBand = makeMesh('revival_core_equator_band', crystalBandGeo, matBrass, false);
  crystalBand.rotation.x = Math.PI / 2;
  crystalBand.userData.allowFloat = true;
  corePivot.add(crystalBand);
  crystalBandGeo.dispose();

  if (L.hasRuneHalo) {
    const haloRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeOctagonPts(L.rHalo),
      0.022 * S,
      0.005 * S,
      {
        axis: 'z',
        bevelSegments: 1,
        holes: [makeOctagonPts(L.rHalo - 0.042 * S).reverse()]
      }
    ));
    const haloRing = markNamedPart(makeMesh('revival_rune_halo', haloRingGeo, matBrass, false));
    haloRing.userData.allowFloat = true;
    corePivot.add(haloRing);
    haloRingGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    shardGeo.scale(0.7, 1.6, 0.7);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const shard = makeMesh(`revival_orbit_shard_${i + 1}`, shardGeo, matCore, false);
      shard.position.set(Math.cos(ang) * (L.rHalo + 0.055 * S), Math.sin(ang) * (L.rHalo + 0.055 * S), 0);
      shard.rotation.z = ang - Math.PI / 2;
      shard.userData.allowFloat = true;
      corePivot.add(shard);
    }
    shardGeo.dispose();
  }

  // 7. Asymmetric Cairn Boulders & Moss Accents (Zero Floor Lift)
  const cairnSpecs = [
    { name: 'cairn_stone_1', r: 0.115 * S, pos: [-L.rPlinth1 * 0.78, 0.075 * S, L.rPlinth1 * 0.48], sx: 1.15, sy: 0.62, sz: 0.92, seed: 11 },
    { name: 'cairn_stone_2', r: 0.088 * S, pos: [L.rPlinth1 * 0.76, 0.058 * S, -L.rPlinth1 * 0.50], sx: 1.05, sy: 0.64, sz: 1.12, seed: 23 },
    { name: 'cairn_stone_3', r: 0.095 * S, pos: [-L.rPlinth1 * 0.64, 0.062 * S, -L.rPlinth1 * 0.64], sx: 1.22, sy: 0.60, sz: 0.88, seed: 37 }
  ];
  for (const cs of cairnSpecs) {
    const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(cs.r, {
      wSeg: 8, hSeg: 6, amp: 0.07, freq: 2.6, scaleX: cs.sx, scaleY: cs.sy, scaleZ: cs.sz, seed: cs.seed
    })));
    const stone = makeMesh(cs.name, bGeo, matStone);
    stone.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
    stone.rotation.y = (rand() - 0.5) * 0.6;
    animGroup.add(stone);
    bGeo.dispose();
  }

  const mossGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.09, freq: 3.1, scaleX: 1.35, scaleY: 0.34, scaleZ: 0.95, seed: 51 });
  const mossPad = makeMesh('plinth_moss_tuft', mossGeo, matMoss);
  mossPad.position.set(L.rPlinth2 * 0.58, L.plinthH1 + 0.012 * S, -L.rPlinth2 * 0.52);
  mossPad.rotation.y = 0.45;
  animGroup.add(mossPad);
  mossGeo.dispose();

  // 8. Optional Asymmetric Offering Brazier & Ritual Candle
  if (L.hasOfferingBrazier) {
    const bx = -L.rPlinth2 * 0.66;
    const bz = L.rPlinth2 * 0.44;
    const brazierProfile = [
      [0, 0],
      [0.072 * S, 0],
      [0.062 * S, 0.025 * S],
      [0.036 * S, 0.065 * S],
      [0.044 * S, 0.115 * S],
      [0.105 * S, 0.165 * S],
      [0.112 * S, 0.205 * S],
      [0.092 * S, 0.205 * S],
      [0.078 * S, 0.160 * S],
      [0, 0.145 * S]
    ];
    const brazierGeo = makeLatheProfile(brazierProfile, 12);
    const brazier = markNamedPart(makeMesh('offering_brazier', brazierGeo, matIron));
    brazier.position.set(bx, L.plinthTopY - 0.012 * S, bz);
    animGroup.add(brazier);
    brazierGeo.dispose();

    const emberGeo = makeFaceted(makeSmoothBlob(0.064 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0, seed: 67 }));
    const ember = markNamedPart(makeMesh('offering_brazier_ember', emberGeo, matEmber, false));
    ember.position.set(bx, L.plinthTopY + 0.168 * S, bz);
    animGroup.add(ember);
    emberGeo.dispose();

    const candleProfile = [
      [0, 0],
      [0.032 * S, 0],
      [0.030 * S, 0.11 * S],
      [0.022 * S, 0.125 * S],
      [0, 0.125 * S]
    ];
    const candleGeo = makeLatheProfile(candleProfile, 10);
    const candle = makeMesh('offering_ritual_candle', candleGeo, matBrass);
    candle.position.set(L.rPlinth2 * 0.64, L.plinthTopY - 0.010 * S, L.rPlinth2 * 0.36);
    animGroup.add(candle);
    candleGeo.dispose();

    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    flameGeo.scale(0.65, 1.5, 0.65);
    const flame = makeMesh('offering_candle_flame', flameGeo, matEmber, false);
    flame.position.set(L.rPlinth2 * 0.64, L.plinthTopY + 0.135 * S, L.rPlinth2 * 0.36);
    animGroup.add(flame);
    flameGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth1 + 0.12 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', corePivot, [0, L.coreHalfH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rPlinth2 * 0.62, L.plinthTopY, L.rPlinth2 * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthBase, {
    name: 'col_stake_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, prongL, prongR], {
    name: 'col_stake_pillar',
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