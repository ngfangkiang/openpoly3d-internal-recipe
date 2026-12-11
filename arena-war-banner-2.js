// Asset: arena_war_banner | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_war_banner',
  name: 'Arena War Banner',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'faction_signifier', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['arena', 'banner', 'war', 'gladiator', 'flag', 'standard', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Finial crown mount for status icons, flames, or arena trophy crests',
    slot_1: 'Left flank mount above plinth or brazier for torches and small props',
    slot_2: 'Right flank mount above plinth or brazier for torches and small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_gladiator',
      options: ['crimson_gladiator', 'obsidian_champion', 'gilded_imperium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.5,
      max: 4.0,
      step: 0.15
    },
    hasSideBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarShields: {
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
      label: 'Crimson Gladiator Standard',
      values: {
        colorway: 'crimson_gladiator',
        accentColor: '',
        bannerHeight: 3.2,
        hasSideBraziers: true,
        hasWarShields: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Field Pennant',
      values: {
        colorway: 'obsidian_champion',
        accentColor: '',
        bannerHeight: 2.5,
        hasSideBraziers: false,
        hasWarShields: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Imperium Standard',
      values: {
        colorway: 'gilded_imperium',
        accentColor: '',
        bannerHeight: 4.0,
        hasSideBraziers: true,
        hasWarShields: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Arena Brazier Standard',
      values: {
        colorway: 'obsidian_champion',
        accentColor: '#FF9E2C',
        bannerHeight: 3.35,
        hasSideBraziers: true,
        hasWarShields: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Shield-Crested War Banner',
      values: {
        colorway: 'gilded_imperium',
        accentColor: '#FF3B6B',
        bannerHeight: 2.9,
        hasSideBraziers: false,
        hasWarShields: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arena_iron_brazier',
    'gladiator_weapon_rack',
    'colosseum_stone_pillar',
    'champion_trophy_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeBonePivot, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_gladiator', 'obsidian_champion', 'gilded_imperium'], 'crimson_gladiator');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.5, 4.0, 3.2);
  const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
  const hasWarShields = options.hasWarShields !== undefined ? Boolean(options.hasWarShields) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    bannerHeight,
    hasSideBraziers,
    hasWarShields,
    nightMode,
    scale: scaleVal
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
    crimson_gladiator: {
      cloth: '#B8293A',
      clothTrim: '#D4A24C',
      stone: '#7A808A',
      wood: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      ember: '#FF8A24',
      gem: '#FF3B6B'
    },
    obsidian_champion: {
      cloth: '#2E3A59',
      clothTrim: '#B8C4D0',
      stone: '#58606C',
      wood: '#4B3627',
      iron: '#2C313A',
      brass: '#A7B4C4',
      ember: '#00E5FF',
      gem: '#00E5FF'
    },
    gilded_imperium: {
      cloth: '#2B5EA8',
      clothTrim: '#E6B84C',
      stone: '#9C9488',
      wood: '#7D512C',
      iron: '#424750',
      brass: '#E2B44F',
      ember: '#FF9E2C',
      gem: '#FFB830'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_gladiator;
  const emberHex = resolveHex(accentColor, pal.ember);
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const plinth1W = 0.86 * S;
  const plinth1H = 0.16 * S;
  const plinth1D = 0.78 * S;
  const plinth2W = 0.64 * S;
  const plinth2H = 0.22 * S;
  const plinth2D = 0.58 * S;
  const plinthTopY = plinth1H + plinth2H;
  const collarH = 0.15 * S;
  const rPole = 0.054 * S;
  const poleTopY = totalH - 0.34 * S;
  const crossbarY = poleTopY - 0.18 * S;
  const crossbarW = 1.24 * S;
  const rCrossbar = 0.032 * S;
  const clothW = 0.94 * S;
  const clothH = Math.min(totalH * 0.52, crossbarY - plinthTopY - 0.36 * S);
  const finialTopY = totalH;
  const brazierX = 0.54 * S;
  const brazierY = plinthTopY + 0.52 * S;
  const rBrazier = 0.145 * S;
  const brazierTopY = brazierY + 0.14 * S;
  const shieldY = plinthTopY + 0.88 * S;
  const shieldX = 0.26 * S;
  const rShield = 0.21 * S;

  const L = strictLayout({
    S,
    totalH,
    plinth1W,
    plinth1H,
    plinth1D,
    plinth2W,
    plinth2H,
    plinth2D,
    plinthTopY,
    collarH,
    rPole,
    poleTopY,
    crossbarY,
    crossbarW,
    rCrossbar,
    clothW,
    clothH,
    finialTopY,
    brazierX,
    brazierY,
    rBrazier,
    brazierTopY,
    shieldY,
    shieldX,
    rShield,
    hasSideBraziers,
    hasWarShields
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold',
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matEmber = makeMat('mat_banner_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_banner_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMedallionDecal = makeCanvasDecal('mat_banner_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B1B1E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = w * 0.055;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F5E4B8';
    ctx2d.lineWidth = w * 0.04;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - w * 0.22, cy + h * 0.22);
    ctx2d.lineTo(cx + w * 0.22, cy - h * 0.22);
    ctx2d.moveTo(cx + w * 0.22, cy + h * 0.22);
    ctx2d.lineTo(cx - w * 0.22, cy - h * 0.22);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.26);
    ctx2d.lineTo(cx + w * 0.10, cy);
    ctx2d.lineTo(cx, cy + h * 0.26);
    ctx2d.lineTo(cx - w * 0.10, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  const matPlinthDecal = makeCanvasDecal('mat_banner_plinth_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#333942';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA IV', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.32 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_gladiator;
    const eHex = rHex(applied.accentColor, p.ember);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_ember) {
      matByName.mat_banner_ember.color.set(eHex);
      setDayEmissive(matByName.mat_banner_ember, eHex, 0.28);
      setNightEmissive(matByName.mat_banner_ember, eHex, 1.50);
    }
    if (matByName.mat_banner_gem) {
      matByName.mat_banner_gem.color.set(gHex);
      setDayEmissive(matByName.mat_banner_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_banner_gem, gHex, 1.45);
    }
  });

  // 1. Stepped Stone Arena Plinth & Forged Collar
  const plinth1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1D, 0.024 * S, {
    segments: 2,
    smoothness: smoothVal,
    taper: 0.93
  }));
  const plinth1 = markNamedPart(makeMesh('plinth_tier_1', plinth1Geo, matStone));
  plinth1.position.set(0, L.plinth1H * 0.5, 0);
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2D, 0.020 * S, {
    segments: 2,
    smoothness: smoothVal,
    taper: 0.91
  }));
  const plinth2 = markNamedPart(makeMesh('plinth_tier_2', plinth2Geo, matStone));
  plinth2.position.set(0, L.plinth1H + L.plinth2H * 0.5 - 0.008 * S, 0);
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.16 * S, 0],
    [0.155 * S, 0.03 * S],
    [0.125 * S, 0.055 * S],
    [0.11 * S, L.collarH * 0.72],
    [0.088 * S, L.collarH],
    [0, L.collarH]
  ], lodSeg(14, 10));
  const plinthCollar = markNamedPart(makeMesh('plinth_collar', collarGeo, matIron));
  plinthCollar.position.set(0, L.plinthTopY - 0.015 * S, 0);
  animGroup.add(plinthCollar);
  collarGeo.dispose();

  const bracketPts = [
    [-0.045 * S, 0],
    [0.045 * S, 0],
    [0.038 * S, 0.14 * S],
    [0.016 * S, 0.20 * S],
    [-0.016 * S, 0.20 * S],
    [-0.038 * S, 0.14 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.032 * S, 0.006 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  let bIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      bIdx += 1;
      const br = makeMesh(`plinth_bracket_${bIdx}`, bracketGeo, matIron);
      br.position.set(sx * (L.plinth2W * 0.44), L.plinth1H * 0.78, sz * (L.plinth2D * 0.44));
      br.rotation.y = Math.atan2(sx, sz);
      animGroup.add(br);

      const rv = makeMesh(`plinth_rivet_${bIdx}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.plinth2W * 0.47), L.plinth1H + 0.12 * S, sz * (L.plinth2D * 0.47));
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.125 * S, 0.028 * S, 0.008 * S, 1, 3.0));
  const frontPlaque = markNamedPart(makeMesh('plinth_front_plaque', frontPlaqueGeo, matIron));
  frontPlaque.position.set(0, L.plinth1H + L.plinth2H * 0.48, L.plinth2D * 0.5 + 0.004 * S);
  animGroup.add(frontPlaque);

  mountSurfaceDecal('plinth_front_inscription', frontPlaque, matPlinthDecal, [0.27 * S, 0.098 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backPlaque = makeMesh('plinth_back_plate', frontPlaqueGeo, matIron);
  backPlaque.position.set(0, L.plinth1H + L.plinth2H * 0.48, -(L.plinth2D * 0.5 + 0.004 * S));
  animGroup.add(backPlaque);
  frontPlaqueGeo.dispose();

  const backRingGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 14);
  const backRing = makeMesh('plinth_back_ring', backRingGeo, matBrass);
  backRing.position.set(0, L.plinth1H + L.plinth2H * 0.48, -(L.plinth2D * 0.5 + 0.024 * S));
  animGroup.add(backRing);
  backRingGeo.dispose();

  // 2. Main Timber/Ironwood Banner Pole & Collar Rings
  const poleBaseY = L.plinthTopY - 0.04 * S;
  const poleLen = L.poleTopY - poleBaseY;
  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.18, 0],
    [L.rPole * 1.06, poleLen * 0.15],
    [L.rPole * 0.96, poleLen * 0.52],
    [L.rPole * 0.88, poleLen * 0.88],
    [L.rPole * 0.94, poleLen],
    [0, poleLen]
  ], lodSeg(14, 10));
  const poleMesh = markNamedPart(makeMesh('banner_pole', poleGeo, matWood));
  poleMesh.position.set(0, poleBaseY, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const poleRingGeo = new THREE.TorusGeometry(L.rPole * 1.08, 0.014 * S, 8, 14);
  for (const [rIdx, frac] of [0.22, 0.52, 0.82].entries()) {
    const ring = makeMesh(`pole_ring_${rIdx + 1}`, poleRingGeo, matBrass);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, poleBaseY + poleLen * frac, 0);
    animGroup.add(ring);
  }
  poleRingGeo.dispose();

  // 3. Forged Crossbar, End Caps, Spikes, Back Clamp & Brace Struts
  const halfCrossW = L.crossbarW * 0.5;
  const crossGeo = makeLatheProfile([
    [0, -halfCrossW],
    [L.rCrossbar * 0.92, -halfCrossW],
    [L.rCrossbar * 1.06, -halfCrossW * 0.35],
    [L.rCrossbar * 1.12, 0],
    [L.rCrossbar * 1.06, halfCrossW * 0.35],
    [L.rCrossbar * 0.92, halfCrossW],
    [0, halfCrossW]
  ], lodSeg(12, 8));
  const crossbar = markNamedPart(makeMesh('banner_crossbar', crossGeo, matIron));
  crossbar.rotation.z = -Math.PI * 0.5;
  crossbar.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbar);
  crossGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.48, 0],
    [L.rCrossbar * 1.52, 0.032 * S],
    [L.rCrossbar * 1.18, 0.055 * S],
    [L.rCrossbar * 0.55, 0.115 * S],
    [0, 0.16 * S]
  ], lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`crossbar_cap_${tag}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (halfCrossW - 0.014 * S), L.crossbarY, 0);
    animGroup.add(cap);

    makeStrutBetween(
      `brace_strut_${tag}`,
      [sx * 0.02 * S, L.crossbarY - 0.34 * S, 0],
      [sx * (halfCrossW * 0.56), L.crossbarY, 0],
      [0.017 * S, 0.015 * S],
      matIron,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  capGeo.dispose();

  const backClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.068 * S, 0.012 * S, 1, 2.8));
  const backClamp = markNamedPart(makeMesh('crossbar_back_clamp', backClampGeo, matIron));
  backClamp.position.set(0, L.crossbarY, -L.rPole * 0.85);
  animGroup.add(backClamp);
  backClampGeo.dispose();

  // 4. Sculpted Halberd-Crest Finial & Glowing Beacon Core
  const finialCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.38, 0],
    [L.rPole * 1.48, 0.038 * S],
    [L.rPole * 1.10, 0.088 * S],
    [0, 0.095 * S]
  ], lodSeg(12, 8));
  const finialCollar = makeMesh('finial_collar', finialCollarGeo, matBrass);
  finialCollar.position.set(0, L.poleTopY - 0.02 * S, 0);
  animGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const bladePts = [
    [0, 0],
    [0.072 * S, 0.06 * S],
    [0.105 * S, 0.15 * S],
    [0.056 * S, 0.25 * S],
    [0, 0.34 * S],
    [-0.056 * S, 0.25 * S],
    [-0.105 * S, 0.15 * S],
    [-0.072 * S, 0.06 * S]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.030 * S, 0.010 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 2
  }));
  const finialMesh = markNamedPart(makeMesh('banner_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.poleTopY + 0.04 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.poleTopY + 0.175 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  const finialGem = makeMesh('finial_gem', gemGeo, matGem, false);
  finialGem.scale.set(0.85, 1.35, 0.85);
  beaconPivot.add(finialGem);
  gemGeo.dispose();

  // 5. Skinned Flowing War Banner Cloth, Hanging Rings & Center Crest Medallion
  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.crossbarY - 0.022 * S, L.rPole + 0.026 * S], {
    role: 'cloth_chain',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-18, 24], y: [-14, 14], z: [-16, 16] }
  }));

  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, 0.018 * S, {
    segX: 10,
    segY: 14,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.80,
    curveZ: 0.065 * S,
    slopeZ: 0.02 * S,
    wrapCurvX: 0.35,
    pleatAmp: 0.022 * S,
    pleatCount: 3,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('flag_banner', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  markNamedPart(flagRig.mesh);
  clothGeo.dispose();

  const hangRingGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 12);
  for (let i = 0; i < 5; i += 1) {
    const t = -0.5 + i / 4;
    const hr = makeMesh(`banner_ring_${i + 1}`, hangRingGeo, matBrass);
    hr.rotation.y = Math.PI * 0.5;
    hr.position.set(t * L.clothW * 0.88, L.crossbarY - 0.006 * S, L.rPole * 0.45);
    animGroup.add(hr);
  }
  hangRingGeo.dispose();

  const medGeo = makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.155 * S, 0.022 * S],
    [0.135 * S, 0.042 * S],
    [0, 0.045 * S]
  ], lodSeg(16, 12));
  const medallion = markNamedPart(makeMesh('banner_crest_medallion', medGeo, matBrass));
  medallion.rotation.x = Math.PI * 0.5;
  medallion.position.set(0, L.crossbarY, L.rPole + 0.032 * S);
  animGroup.add(medallion);
  medGeo.dispose();

  mountSurfaceDecal('banner_medallion_crest', medallion, matMedallionDecal, [0.23 * S, 0.23 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Optional Structure 1: Twin Wrought-Iron Side Braziers & Glowing Embers
  if (L.hasSideBraziers) {
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.45, 0],
      [L.rBrazier * 0.92, 0.065 * S],
      [L.rBrazier * 1.05, 0.13 * S],
      [L.rBrazier * 0.88, 0.13 * S],
      [L.rBrazier * 0.72, 0.065 * S],
      [0, 0.055 * S]
    ], lodSeg(12, 8));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBrazier * 0.70, {
      wSeg: 10,
      hSeg: 7,
      amp: 0.14,
      freq: 3.4,
      scaleX: 1.0,
      scaleY: 0.55,
      scaleZ: 1.0,
      seed: 19
    })));
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBrazier * 0.34, {
      wSeg: 8,
      hSeg: 6,
      amp: 0.16,
      freq: 3.2,
      scaleX: 0.78,
      scaleY: 1.65,
      scaleZ: 0.78,
      seed: 31
    })));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `brazier_arm_${tag}`,
        [sx * L.rPole * 0.65, L.plinthTopY + 0.16 * S, 0],
        [sx * L.brazierX, L.brazierY + 0.02 * S, 0],
        [0.024 * S, 0.020 * S],
        matIron,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `brazier_stay_${tag}`,
        [sx * (L.plinth2W * 0.36), L.plinthTopY - 0.01 * S, 0],
        [sx * (L.brazierX * 0.78), L.brazierY - 0.12 * S, 0],
        [0.016 * S, 0.015 * S],
        matIron,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );

      const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
      bowl.position.set(sx * L.brazierX, L.brazierY, 0);
      animGroup.add(bowl);

      const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false);
      ember.position.set(sx * L.brazierX, L.brazierY + 0.105 * S, 0);
      animGroup.add(ember);

      const flame = makeMesh(`brazier_flame_${tag}`, flameGeo, matEmber, false);
      flame.position.set(sx * L.brazierX, L.brazierY + 0.175 * S, 0);
      animGroup.add(flame);
    }
    bowlGeo.dispose();
    emberGeo.dispose();
    flameGeo.dispose();
  }

  // 7. Optional Structure 2: Flank War Shields & Crossbar Tassels
  if (L.hasWarShields) {
    const shieldPts = [
      [-L.rShield * 0.84, L.rShield * 0.92],
      [L.rShield * 0.84, L.rShield * 0.92],
      [L.rShield * 0.92, -L.rShield * 0.12],
      [L.rShield * 0.56, -L.rShield * 0.78],
      [0, -L.rShield * 1.08],
      [-L.rShield * 0.56, -L.rShield * 0.78],
      [-L.rShield * 0.92, -L.rShield * 0.12]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.036 * S, 0.010 * S, {
      axis: 'z',
      cornerRadius: 0.018 * S,
      bevelSegments: 2
    }));
    const bossGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.052 * S, 0.022 * S],
      [0.024 * S, 0.044 * S],
      [0, 0.050 * S]
    ], lodSeg(12, 8));
    const tasselBellGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.024 * S, 0.095 * S],
      [0.016 * S, 0.135 * S],
      [0, 0.145 * S]
    ], lodSeg(10, 8));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `shield_mount_${tag}`,
        [sx * L.rPole * 0.65, L.shieldY, -0.01 * S],
        [sx * L.shieldX, L.shieldY, -0.04 * S],
        [0.018 * S, 0.016 * S],
        matIron,
        { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
      );

      const shield = markNamedPart(makeMesh(`war_shield_${tag}`, shieldGeo, matIron));
      shield.position.set(sx * L.shieldX, L.shieldY, -0.055 * S);
      shield.rotation.set(0, sx * 0.34, -sx * 0.12);
      animGroup.add(shield);

      const boss = makeMesh(`war_shield_boss_${tag}`, bossGeo, matBrass);
      boss.rotation.x = Math.PI * 0.5;
      boss.position.set(0, 0.02 * S, 0.018 * S);
      shield.add(boss);

      const cordX = sx * (halfCrossW - 0.06 * S);
      makeStrutBetween(
        `tassel_cord_${tag}`,
        [cordX, L.crossbarY - 0.01 * S, 0],
        [cordX, L.crossbarY - 0.24 * S, 0],
        [0.010 * S, 0.009 * S],
        matBrass,
        { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );

      const tassel = makeMesh(`tassel_bell_${tag}`, tasselBellGeo, matCloth);
      tassel.position.set(cordX, L.crossbarY - 0.355 * S, 0);
      animGroup.add(tassel);
    }
    shieldGeo.dispose();
    bossGeo.dispose();
    tasselBellGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.brazierX, L.hasSideBraziers ? L.brazierTopY : L.plinthTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.brazierX, L.hasSideBraziers ? L.brazierTopY : L.plinthTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinth1, plinth2], {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([poleMesh, crossbar, finialMesh], {
    name: 'col_banner_pole',
    type: 'capsule',
    axis: 'y',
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