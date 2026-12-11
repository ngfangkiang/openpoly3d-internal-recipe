// Asset: crystal_divination_ball | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama (gimbal astrolabe + energy core)
// Palette: Celestial Brass / Obsidian Oracle / Ivory Moonstone (vinyl_chibi diorama)

export const meta = {
  id: 'crystal_divination_ball',
  name: 'Crystal Divination Ball',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'arcane_divination', 'emissive_night_glow', 'customizable_colorway'],
  sceneTags: ['dungeon', 'magic', 'arcane', 'crystal_ball', 'divination', 'oracle', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the crystal orb for arcane nebula or status VFX overlays',
    top_stack: 'Crown apex above the crystal orb for floating halo or quest signifier VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celestial_brass',
      options: ['celestial_brass', 'obsidian_oracle', 'ivory_moonstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    orbRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.19,
      min: 0.14,
      max: 0.24,
      step: 0.01
    },
    hasAstrolabeRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRitualAccents: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Celestial Brass Oracle',
      values: {
        colorway: 'celestial_brass',
        accentColor: '',
        orbRadius: 0.19,
        hasAstrolabeRings: true,
        hasRitualAccents: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Moonstone Orb',
      values: {
        colorway: 'ivory_moonstone',
        accentColor: '',
        orbRadius: 0.14,
        hasAstrolabeRings: false,
        hasRitualAccents: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Astral Diviner',
      values: {
        colorway: 'celestial_brass',
        accentColor: '#FF9E2C',
        orbRadius: 0.24,
        hasAstrolabeRings: true,
        hasRitualAccents: true,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Midnight Obsidian Seer',
      values: {
        colorway: 'obsidian_oracle',
        accentColor: '#00E5FF',
        orbRadius: 0.20,
        hasAstrolabeRings: true,
        hasRitualAccents: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Ritual Seance Sphere',
      values: {
        colorway: 'obsidian_oracle',
        accentColor: '#FF3B6B',
        orbRadius: 0.21,
        hasAstrolabeRings: false,
        hasRitualAccents: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'arcane_tarot_deck',
    'brass_alchemy_astrolabe',
    'melted_ritual_candelabra',
    'velvet_grimoire_lectern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celestial_brass', 'obsidian_oracle', 'ivory_moonstone'], 'celestial_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const orbRadius = clamp(options.orbRadius, 0.14, 0.24, 0.19);
  const hasAstrolabeRings = options.hasAstrolabeRings !== undefined ? Boolean(options.hasAstrolabeRings) : true;
  const hasRitualAccents = options.hasRitualAccents !== undefined ? Boolean(options.hasRitualAccents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, orbRadius, hasAstrolabeRings, hasRitualAccents, nightMode, scale: scaleVal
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
    celestial_brass: {
      wood: '#5E3822',
      stone: '#525964',
      velvet: '#4B2354',
      brass: '#D4A24C',
      iron: '#3A414A',
      glass: '#9BD8F8',
      core: '#00E5FF',
      card: '#F2E5C8',
      quartz: '#A855F7'
    },
    obsidian_oracle: {
      wood: '#2B2834',
      stone: '#3D434F',
      velvet: '#6E1D3A',
      brass: '#C99846',
      iron: '#252A33',
      glass: '#B8C4F0',
      core: '#FF3B6B',
      card: '#E6D6BC',
      quartz: '#38BDF8'
    },
    ivory_moonstone: {
      wood: '#8C623D',
      stone: '#8F96A3',
      velvet: '#2A4D7A',
      brass: '#DFB662',
      iron: '#4C5563',
      glass: '#CDEEFF',
      core: '#7C6CFF',
      card: '#FFF6E5',
      quartz: '#F472B6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celestial_brass;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rOrb = orbRadius * S;
  const footH = 0.028 * S;
  const plinthH = 0.145 * S;
  const rPlinthBot = Math.max(0.21 * S, rOrb * 1.16);
  const rPlinthTop = Math.max(0.155 * S, rOrb * 0.86);
  const cushionH = 0.048 * S;
  const rCushion = rPlinthTop * 0.84;
  const orbCenterY = footH + plinthH + cushionH * 0.42 + rOrb * 0.94;
  const rRingInner = rOrb + 0.032 * S;
  const rRingOuter = rOrb + 0.064 * S;
  const rYoke = rRingOuter + 0.028 * S;
  const topY = orbCenterY + (hasAstrolabeRings ? rRingOuter + 0.065 * S : rOrb + 0.025 * S);
  const L = strictLayout({
    S, rOrb, footH, plinthH, rPlinthBot, rPlinthTop, cushionH, rCushion,
    orbCenterY, rRingInner, rRingOuter, rYoke, topY,
    hasAstrolabeRings, hasRitualAccents
  });

  const matWood = makeMat('mat_oracle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_oracle_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03
  });
  const matVelvet = makeMat('mat_oracle_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_oracle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_oracle_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_oracle_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    renderOrder: 4,
    hdrClearcoat: 1.0,
    hdrClearcoatRoughness: 0.05
  });
  const matCore = makeMat('mat_oracle_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.46, metalness: 0.02
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: '#FF9E2C',
    roughness: 0.12,
    metalness: 0.0,
    emissive: '#FF9E2C',
    emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.42,
    nightEmissive: '#FF9E2C',
    nightEmissiveIntensity: 1.65
  });
  const matCard = makeMat('mat_tarot_card', 'secondary_trim', {
    color: pal.card, roughness: 0.62, metalness: 0.04
  });
  const matQuartz = makeMat('mat_ritual_quartz', 'emissive_core', {
    color: pal.quartz,
    roughness: 0.16,
    metalness: 0.14,
    emissive: pal.quartz,
    emissiveIntensity: nightMode ? 0.72 : 0.12,
    dayEmissive: pal.quartz,
    dayEmissiveIntensity: 0.12,
    nightEmissive: pal.quartz,
    nightEmissiveIntensity: 0.72
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celestial_brass;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_oracle_wood) matByName.mat_oracle_wood.color.set(p.wood);
    if (matByName.mat_oracle_stone) matByName.mat_oracle_stone.color.set(p.stone);
    if (matByName.mat_oracle_velvet) matByName.mat_oracle_velvet.color.set(p.velvet);
    if (matByName.mat_oracle_brass) matByName.mat_oracle_brass.color.set(p.brass);
    if (matByName.mat_oracle_iron) matByName.mat_oracle_iron.color.set(p.iron);
    if (matByName.mat_oracle_glass) matByName.mat_oracle_glass.color.set(p.glass);
    if (matByName.mat_tarot_card) matByName.mat_tarot_card.color.set(p.card);
    if (matByName.mat_oracle_core) {
      matByName.mat_oracle_core.color.set(cHex);
      setDayEmissive(matByName.mat_oracle_core, cHex, 0.28);
      setNightEmissive(matByName.mat_oracle_core, cHex, 1.45);
    }
    if (matByName.mat_candle_flame) {
      setDayEmissive(matByName.mat_candle_flame, '#FF9E2C', 0.42);
      setNightEmissive(matByName.mat_candle_flame, '#FF9E2C', 1.65);
    }
    if (matByName.mat_ritual_quartz) {
      matByName.mat_ritual_quartz.color.set(p.quartz);
      setDayEmissive(matByName.mat_ritual_quartz, p.quartz, 0.12);
      setNightEmissive(matByName.mat_ritual_quartz, p.quartz, 0.72);
    }
  });

  // 1. Stepped Carved Wooden Plinth + Stone Inlay Ring + 4 Sculpted Feet
  const plinthPts = [
    [0, 0],
    [L.rPlinthBot * 0.96, 0],
    [L.rPlinthBot, 0.018 * S],
    [L.rPlinthBot * 0.94, 0.042 * S],
    [L.rPlinthBot * 0.84, 0.056 * S],
    [L.rPlinthTop * 0.94, 0.088 * S],
    [L.rPlinthTop * 0.98, 0.118 * S],
    [L.rPlinthTop * 1.04, 0.132 * S],
    [L.rPlinthTop * 0.98, L.plinthH],
    [0, L.plinthH]
  ];
  const plinthGeo = makeLatheProfile(plinthPts, 24, null, 38);
  const plinthMesh = markNamedPart(makeMesh('pedestal_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stoneInlayPts = [
    [0, 0],
    [L.rPlinthBot * 0.91, 0],
    [L.rPlinthBot * 0.92, 0.014 * S],
    [L.rPlinthBot * 0.88, 0.022 * S],
    [0, 0.022 * S]
  ];
  const stoneInlayGeo = makeLatheProfile(stoneInlayPts, 24, null, 32);
  const stoneInlay = markNamedPart(makeMesh('pedestal_stone_inlay', stoneInlayGeo, matStone));
  stoneInlay.position.set(0, L.footH + 0.036 * S, 0);
  animGroup.add(stoneInlay);
  stoneInlayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.012 * S, 0.082 * S, 0.014 * S, 2, 2.35, 0.84));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * (Math.PI * 0.5);
    const fx = Math.cos(ang) * (L.rPlinthBot * 0.88);
    const fz = Math.sin(ang) * (L.rPlinthBot * 0.88);
    const foot = makeMesh(`pedestal_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(fx, (L.footH + 0.012 * S) * 0.5, fz);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Brass Collar Bezel + 8 Radial Chunky Studs
  const bezelPts = [
    [0, 0],
    [L.rPlinthTop * 1.06, 0],
    [L.rPlinthTop * 1.08, 0.014 * S],
    [L.rPlinthTop * 0.96, 0.028 * S],
    [L.rCushion * 0.94, 0.022 * S],
    [0, 0.012 * S]
  ];
  const bezelGeo = makeLatheProfile(bezelPts, 24, null, 30);
  const bezelMesh = markNamedPart(makeMesh('cushion_bezel', bezelGeo, matBrass));
  bezelMesh.position.set(0, L.footH + L.plinthH - 0.006 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = i * (Math.PI * 0.25);
    const stud = makeMesh(`pedestal_rivet_${i + 1}`, studGeo, matBrass);
    stud.position.set(
      Math.cos(ang) * (L.rPlinthTop * 1.055),
      L.footH + L.plinthH + 0.008 * S,
      Math.sin(ang) * (L.rPlinthTop * 1.055)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 2. Plump Velvet Cushion + 4 Draped Corner Tassels
  const cushionGeo = makeSmoothBlob(L.rCushion, {
    wSeg: 18, hSeg: 12, amp: 0.025, freq: 3.2, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  });
  const cushionMesh = markNamedPart(makeMesh('velvet_cushion', cushionGeo, matVelvet));
  cushionMesh.position.set(0, L.footH + L.plinthH + L.cushionH * 0.36, 0);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const tasselPts = [
    [0, 0],
    [0.013 * S, 0.005 * S],
    [0.011 * S, 0.022 * S],
    [0.006 * S, 0.036 * S],
    [0.009 * S, 0.044 * S],
    [0, 0.048 * S]
  ];
  const tasselGeo = makeLatheProfile(tasselPts, 10, null, 35);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * (Math.PI * 0.5);
    const tx = Math.cos(ang) * (L.rPlinthTop * 1.04);
    const tz = Math.sin(ang) * (L.rPlinthTop * 1.04);
    const tassel = makeMesh(`cushion_tassel_${i + 1}`, tasselGeo, matBrass);
    tassel.position.set(tx, L.footH + L.plinthH - 0.038 * S, tz);
    tassel.rotation.z = -Math.cos(ang) * 0.16;
    tassel.rotation.x = Math.sin(ang) * 0.16;
    animGroup.add(tassel);
  }
  tasselGeo.dispose();

  // 3. Four Sculpted Dragon-Claw Cradle Prongs + Tip Gems
  const clawGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * (Math.PI * 0.5);
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const yBase = L.footH + L.plinthH - 0.008 * S;
    const prongPts = [
      [ca * (L.rPlinthTop * 0.92), yBase, sa * (L.rPlinthTop * 0.92)],
      [ca * (L.rPlinthTop * 1.12), yBase + 0.045 * S, sa * (L.rPlinthTop * 1.12)],
      [ca * (L.rOrb * 1.07), L.orbCenterY - L.rOrb * 0.42, sa * (L.rOrb * 1.07)],
      [ca * (L.rOrb * 1.02), L.orbCenterY - L.rOrb * 0.06, sa * (L.rOrb * 1.02)]
    ];
    const prongGeo = makeTaperedTube(prongPts, [0.022 * S, 0.018 * S, 0.015 * S, 0.009 * S], 14, 8, {
      profile: 'd_trim',
      aspect: 1.25,
      capEnds: true
    });
    const prong = markNamedPart(makeMesh(`cradle_prong_${i + 1}`, prongGeo, matBrass));
    animGroup.add(prong);
    prongGeo.dispose();

    const tipGem = makeMesh(`cradle_prong_gem_${i + 1}`, clawGemGeo, matCore, false);
    tipGem.position.set(
      ca * (L.rOrb * 1.055),
      L.orbCenterY - L.rOrb * 0.10,
      sa * (L.rOrb * 1.055)
    );
    tipGem.rotation.set(0.35 * i, ang, 0.25);
    animGroup.add(tipGem);
  }
  clawGemGeo.dispose();

  // 4. Front Ornate Rune Plaque + Back Calibration Dial (4-View Polish)
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.064 * S, 0.032 * S],
      [0.064 * S, 0.032 * S],
      [0.072 * S, 0],
      [0.056 * S, -0.032 * S],
      [-0.056 * S, -0.032 * S],
      [-0.072 * S, 0]
    ],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const frontPlaque = markNamedPart(makeMesh('front_rune_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.footH + 0.078 * S, L.rPlinthTop * 0.98 + 0.008 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_oracle_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B2E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7D78A';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCANUM', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('plaque_rune_decal', frontPlaque, matPlaqueDecal, [0.106 * S, 0.048 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearDialPts = [
    [0, 0],
    [0.038 * S, 0],
    [0.040 * S, 0.010 * S],
    [0.035 * S, 0.018 * S],
    [0, 0.018 * S]
  ];
  const rearDialGeo = makeLatheProfile(rearDialPts, 18, null, 30);
  rearDialGeo.rotateX(-Math.PI * 0.5);
  const rearDial = markNamedPart(makeMesh('rear_calibration_dial', rearDialGeo, matIron));
  rearDial.position.set(0, L.footH + 0.082 * S, -(L.rPlinthTop * 0.96 + 0.004 * S));
  animGroup.add(rearDial);
  rearDialGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_rear_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#1E2430';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r * 0.65), cy + Math.sin(a) * (r * 0.65));
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.20 });
  mountSurfaceDecal('rear_dial_decal', rearDial, matDialDecal, [0.062 * S, 0.062 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Crystal Divination Orb (Watertight Lathe Glass Shell) + Swirling Core Pivot
  const orbSegs = 20;
  const orbPts = [];
  for (let i = 0; i <= orbSegs; i++) {
    const t = (i / orbSegs) * Math.PI;
    const rx = i === 0 || i === orbSegs ? 0 : Math.sin(t) * L.rOrb;
    const ry = -Math.cos(t) * L.rOrb;
    orbPts.push([rx, ry]);
  }
  const orbGeo = makeLatheProfile(orbPts, 28, null, 70);
  const orbMesh = markNamedPart(makeMesh('crystal_orb_shell', orbGeo, matGlass, false));
  orbMesh.position.set(0, L.orbCenterY, 0);
  animGroup.add(orbMesh);
  orbGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
  }));

  const nebulaGeo = makeSmoothBlob(L.rOrb * 0.36, {
    wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.6, scaleX: 1.0, scaleY: 1.08, scaleZ: 0.96, seed: 23
  });
  const nebulaMesh = markNamedPart(makeMesh('nebula_core', nebulaGeo, matCore, false));
  nebulaMesh.userData.allowFloat = true;
  corePivot.add(nebulaMesh);
  nebulaGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb * 0.10, 0)));
  const shardCoords = [
    [L.rOrb * 0.48, L.rOrb * 0.24, L.rOrb * 0.14],
    [-L.rOrb * 0.44, -L.rOrb * 0.18, L.rOrb * 0.28],
    [L.rOrb * 0.10, L.rOrb * 0.36, -L.rOrb * 0.42]
  ];
  for (const [si, pos] of shardCoords.entries()) {
    const shard = makeMesh(`arcane_star_shard_${si + 1}`, shardGeo, matCore, false);
    shard.position.set(pos[0], pos[1], pos[2]);
    shard.rotation.set(0.4 * si, 0.9 * si, 0.3 * si);
    shard.userData.allowFloat = true;
    corePivot.add(shard);
  }
  shardGeo.dispose();

  for (let wi = 0; wi < 2; wi++) {
    const wPts = [];
    const phase = wi * Math.PI;
    for (let k = 0; k <= 12; k++) {
      const u = k / 12;
      const a = phase + u * Math.PI * 1.45;
      const rad = L.rOrb * (0.56 - Math.abs(u - 0.5) * 0.18);
      wPts.push([Math.cos(a) * rad, (u - 0.5) * L.rOrb * 0.72, Math.sin(a) * rad]);
    }
    const wispGeo = makeTaperedTube(wPts, [0.003 * S, 0.009 * S, 0.008 * S, 0.003 * S], 16, 6, {
      profile: 'ribbon',
      aspect: 1.6,
      capEnds: true
    });
    const wisp = makeMesh(`arcane_nebula_wisp_${wi + 1}`, wispGeo, matCore, false);
    wisp.userData.allowFloat = true;
    corePivot.add(wisp);
    wispGeo.dispose();
  }

  // 6. Optional Articulated Gimbal Astrolabe Rings + Grounded Trunnion Yoke
  if (L.hasAstrolabeRings) {
    for (const sx of [-1, 1]) {
      const yokePts = [
        [sx * (L.rPlinthTop * 0.94), L.footH + L.plinthH - 0.006 * S, 0],
        [sx * (L.rYoke * 0.96), L.footH + L.plinthH + 0.065 * S, 0],
        [sx * L.rYoke, L.orbCenterY - L.rOrb * 0.35, 0],
        [sx * L.rYoke, L.orbCenterY + 0.006 * S, 0]
      ];
      const yokeGeo = makeTaperedTube(yokePts, [0.017 * S, 0.014 * S, 0.012 * S, 0.013 * S], 14, 8, {
        profile: 'd_trim',
        aspect: 1.15,
        capEnds: true
      });
      const yokeArm = markNamedPart(makeMesh(`astrolabe_yoke_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matBrass));
      animGroup.add(yokeArm);
      yokeGeo.dispose();

      makeStrutBetween(
        `astrolabe_trunnion_pin_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.rYoke, L.orbCenterY, 0],
        [sx * L.rRingOuter, L.orbCenterY, 0],
        0.009 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.orbCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] },
      idleMotion: { spinRpm: 8, spinAxis: 'x' }
    }));
    const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.30, 0, 0] });

    const outerPts = [];
    for (let k = 0; k < 28; k++) {
      const a = (k / 28) * Math.PI * 2;
      outerPts.push([Math.cos(a) * L.rRingOuter, Math.sin(a) * L.rRingOuter, 0]);
    }
    const outerRingGeo = makeTaperedTube(outerPts, 0.011 * S, 32, 8, {
      profile: 'rect',
      aspect: 0.55,
      closed: true,
      normalHint: [0, 0, 1]
    });
    const outerRing = markNamedPart(makeMesh('astrolabe_ring_outer', outerRingGeo, matBrass));
    ringOuterOffset.add(outerRing);
    outerRingGeo.dispose();

    const moonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, 0.052 * S],
        [0.028 * S, 0.036 * S],
        [0.034 * S, 0.008 * S],
        [0.022 * S, -0.016 * S],
        [0.008 * S, 0.006 * S],
        [0.012 * S, 0.026 * S],
        [-0.004 * S, 0.036 * S],
        [-0.022 * S, 0.024 * S],
        [-0.024 * S, -0.006 * S],
        [-0.008 * S, -0.022 * S],
        [-0.028 * S, -0.012 * S],
        [-0.034 * S, 0.018 * S],
        [-0.020 * S, 0.044 * S]
      ],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const moonFinial = markNamedPart(makeMesh('astrolabe_crescent_finial', moonGeo, matBrass));
    moonFinial.position.set(0, L.rRingOuter + 0.016 * S, 0);
    ringOuterOffset.add(moonFinial);
    moonGeo.dispose();

    for (const sy of [-1, 1]) {
      makeStrutBetween(
        `astrolabe_polar_pin_${sy > 0 ? 'top' : 'bot'}`,
        [0, sy * L.rRingOuter, 0],
        [0, sy * L.rRingInner, 0],
        0.007 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 8, parent: ringOuterOffset }
      );
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterOffset, [0, 0, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -14, spinAxis: 'y' }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0, 0.58, 0] });

    const innerPts = [];
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      innerPts.push([Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner, 0]);
    }
    const innerRingGeo = makeTaperedTube(innerPts, 0.008 * S, 28, 6, {
      profile: 'rect',
      aspect: 0.65,
      closed: true,
      normalHint: [0, 0, 1]
    });
    const innerRing = markNamedPart(makeMesh('astrolabe_ring_inner', innerRingGeo, matIron));
    ringInnerOffset.add(innerRing);
    innerRingGeo.dispose();

    const pipGeo = new THREE.OctahedronGeometry(0.011 * S, 0);
    for (const sx of [-1, 1]) {
      const pip = makeMesh(`astrolabe_rune_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matCore, false);
      pip.position.set(sx * L.rRingInner, 0, 0);
      ringInnerOffset.add(pip);
    }
    pipGeo.dispose();
  }

  // 7. Optional Asymmetric Ritual Accents (Melted Wax Candle + Fanned Tarot Cards + Quartz Cluster)
  if (L.hasRitualAccents) {
    const candleX = -(L.rPlinthBot + 0.048 * S);
    const candleZ = L.rPlinthBot * 0.42;

    const saucerPts = [
      [0, 0],
      [0.036 * S, 0],
      [0.046 * S, 0.010 * S],
      [0.042 * S, 0.015 * S],
      [0.026 * S, 0.008 * S],
      [0, 0.008 * S]
    ];
    const saucerGeo = makeLatheProfile(saucerPts, 16, null, 35);
    const saucer = markNamedPart(makeMesh('ritual_candle_saucer', saucerGeo, matBrass));
    saucer.position.set(candleX, 0, candleZ);
    animGroup.add(saucer);
    saucerGeo.dispose();

    const waxPts = [
      [0, 0],
      [0.024 * S, 0],
      [0.023 * S, 0.036 * S],
      [0.026 * S, 0.068 * S],
      [0.021 * S, 0.095 * S],
      [0.016 * S, 0.088 * S],
      [0, 0.086 * S]
    ];
    const waxGeo = makeLatheProfile(waxPts, 14, null, 35);
    const candle = markNamedPart(makeMesh('ritual_wax_candle', waxGeo, matWax));
    candle.position.set(candleX, 0.006 * S, candleZ);
    animGroup.add(candle);
    waxGeo.dispose();

    const flamePts = [
      [0, 0],
      [0.010 * S, 0.009 * S],
      [0.008 * S, 0.024 * S],
      [0.003 * S, 0.038 * S],
      [0, 0.044 * S]
    ];
    const flameGeo = makeLatheProfile(flamePts, 10, null, 45);
    const flame = markNamedPart(makeMesh('ritual_candle_flame', flameGeo, matFlame, false));
    flame.position.set(candleX, 0.094 * S, candleZ);
    animGroup.add(flame);
    flameGeo.dispose();

    // Fanned Tarot Cards (stepped vertically to guarantee zero coplanar Z-fighting)
    const cardX = L.rPlinthBot + 0.046 * S;
    const cardZ = L.rPlinthBot * 0.36;
    const cardGeo = makeRoundedBox(0.058 * S, 0.006 * S, 0.094 * S, 0.002 * S, 1, 2.5);
    const cardA = markNamedPart(makeMesh('ritual_tarot_card_1', cardGeo, matCard));
    cardA.position.set(cardX, 0.003 * S, cardZ);
    cardA.rotation.y = 0.28 + (rand() - 0.5) * 0.04;
    animGroup.add(cardA);

    const cardB = makeMesh('ritual_tarot_card_2', cardGeo, matCard);
    cardB.position.set(cardX + 0.014 * S, 0.010 * S, cardZ - 0.008 * S);
    cardB.rotation.y = -0.18 + (rand() - 0.5) * 0.04;
    animGroup.add(cardB);
    cardGeo.dispose();

    // Faceted Amethyst / Quartz Cluster nestled on back-right plinth step
    const qBaseX = L.rPlinthBot * 0.72;
    const qBaseZ = -L.rPlinthBot * 0.68;
    const qConfigs = [
      [0.018 * S, 0.072 * S, 0.14, 0.20, -0.18],
      [0.014 * S, 0.054 * S, -0.22, 0.90, 0.24],
      [0.012 * S, 0.044 * S, 0.28, 1.80, 0.14]
    ];
    for (const [qi, cfg] of qConfigs.entries()) {
      const [rQ, hQ, rx, ry, rz] = cfg;
      const qPts = [
        [0, 0],
        [rQ * 0.92, 0],
        [rQ, hQ * 0.68],
        [0, hQ]
      ];
      const qGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(qPts, 6, null, 20)));
      const shard = makeMesh(`ritual_quartz_${qi + 1}`, qGeo, matQuartz, false);
      shard.position.set(qBaseX + (qi - 1) * 0.016 * S, L.footH + 0.032 * S, qBaseZ + (qi === 1 ? -0.014 * S : 0.008 * S));
      shard.rotation.set(rx, ry, rz);
      animGroup.add(shard);
      qGeo.dispose();
    }
  }

  // 8. Sockets & Analytical Physics Colliders
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_divination_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_crystal_orb',
    type: 'sphere',
    parentNode: animGroup,
    center: [0, L.orbCenterY, 0],
    radius: L.rOrb + 0.015 * S,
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