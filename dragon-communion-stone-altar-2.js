// Asset: dragon_communion_stone_altar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'dragon_communion_stone_altar',
  name: 'Dragon Communion Stone Altar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_altar', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'altar', 'dragon', 'stone', 'shrine', 'ritual', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed stone offering basin for dragon hearts or ritual relics',
    slot_1: 'Left flanking brazier fire and VFX emitter mount',
    slot_2: 'Right flanking brazier fire and VFX emitter mount',
    top_stack: 'Front dais communion approach anchor for ceremonial offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_basalt',
      options: ['obsidian_basalt', 'ancient_granite', 'ashen_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 2.00,
      step: 0.05
    },
    hasSideBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDragonStele: {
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
      label: 'Obsidian Communion Altar',
      values: { colorway: 'obsidian_basalt', accentColor: '', altarWidth: 1.55, hasSideBraziers: true, hasDragonStele: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stone Offering Plinth',
      values: { colorway: 'ancient_granite', accentColor: '', altarWidth: 1.20, hasSideBraziers: false, hasDragonStele: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dragon Sanctum Altar',
      values: { colorway: 'obsidian_basalt', accentColor: '#FF5E1A', altarWidth: 2.00, hasSideBraziers: true, hasDragonStele: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Blood-Flame Rite',
      values: { colorway: 'obsidian_basalt', accentColor: '#FF3B6B', altarWidth: 1.65, hasSideBraziers: true, hasDragonStele: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Desert Wyrm Monolith Shrine',
      values: { colorway: 'ashen_sandstone', accentColor: '#00E5FF', altarWidth: 1.45, hasSideBraziers: false, hasDragonStele: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dragon_heart_relic',
    'ancient_brazier_stand',
    'runic_stone_pillar',
    'ceremonial_dragon_chalice'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeCreatureHeadLoft, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_basalt', 'ancient_granite', 'ashen_sandstone'], 'obsidian_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarWidth = clamp(options.altarWidth, 1.20, 2.00, 1.55);
  const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
  const hasDragonStele = options.hasDragonStele !== undefined ? Boolean(options.hasDragonStele) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarWidth, hasSideBraziers, hasDragonStele, nightMode, scale: scaleVal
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
    obsidian_basalt: { stone: '#545B66', stoneDark: '#363C45', iron: '#2A3038', brass: '#C99642', ash: '#2B282C', flame: '#FF6B2B' },
    ancient_granite: { stone: '#7C838C', stoneDark: '#5A616B', iron: '#3A414A', brass: '#D4A24C', ash: '#383A40', flame: '#FF9E2C' },
    ashen_sandstone: { stone: '#A8967B', stoneDark: '#7A6A54', iron: '#433A34', brass: '#D9A74A', ash: '#40362E', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_basalt;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const daisW = altarWidth * S;
  const daisD = 1.24 * S;
  const step1H = 0.14 * S;
  const step2H = 0.13 * S;
  const daisTopY = step1H + step2H - 0.008 * S;
  const pedW = Math.min(daisW * 0.56, 0.96 * S);
  const pedD = 0.62 * S;
  const pedBaseH = 0.10 * S;
  const pedH = 0.62 * S;
  const slabW = pedW + 0.24 * S;
  const slabD = pedD + 0.18 * S;
  const slabH = 0.16 * S;
  const slabCenterY = daisTopY + pedBaseH + pedH + slabH * 0.5 - 0.024 * S;
  const basinTopY = slabCenterY + slabH * 0.5;
  const steleZ = -daisD * 0.5 + 0.24 * S;
  const steleW = pedW * 0.88;
  const steleH = 1.56 * S;
  const steleD = 0.22 * S;
  const rBrazier = 0.17 * S;
  const brazierX = daisW * 0.5 + rBrazier + 0.06 * S;
  const brazierZ = 0.06 * S;
  const brazierH = 0.72 * S;
  const rRivet = 0.012 * S;
  const rCore = 0.092 * S;

  const L = strictLayout({
    S, daisW, daisD, step1H, step2H, daisTopY,
    pedW, pedD, pedBaseH, pedH, slabW, slabD, slabH, slabCenterY, basinTopY,
    steleZ, steleW, steleH, steleD,
    rBrazier, brazierX, brazierZ, brazierH, rRivet, rCore
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_altar_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAsh = makeMat('mat_altar_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.01, microKind: 'stone'
  });
  const matFlame = makeMat('mat_communion_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.15,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_basalt;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_stone_dark) matByName.mat_altar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_altar_ash) matByName.mat_altar_ash.color.set(p.ash);
    if (matByName.mat_communion_flame) {
      matByName.mat_communion_flame.color.set(fHex);
      setDayEmissive(matByName.mat_communion_flame, fHex, 0.32);
      setNightEmissive(matByName.mat_communion_flame, fHex, 1.45);
    }
  });

  const step1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.step1H, L.daisD, 0.026 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  }));
  const step1Mesh = markNamedPart(makeMesh('altar_dais_base', step1Geo, matStoneDark));
  step1Mesh.position.set(0, L.step1H * 0.5, 0);
  animGroup.add(step1Mesh);
  step1Geo.dispose();

  const step2W = L.daisW - 0.22 * S;
  const step2D = L.daisD - 0.20 * S;
  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(step2W, L.step2H, step2D, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  }));
  const step2Mesh = markNamedPart(makeMesh('altar_dais_upper', step2Geo, matStone));
  step2Mesh.position.set(0, L.step1H + L.step2H * 0.5 - 0.008 * S, -0.02 * S);
  animGroup.add(step2Mesh);
  step2Geo.dispose();

  const stairGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.84, L.step1H * 0.92, 0.26 * S, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.97
  }));
  const stairMesh = markNamedPart(makeMesh('altar_front_step', stairGeo, matStone));
  stairMesh.position.set(0, L.step1H * 0.46, L.daisD * 0.5 + 0.09 * S);
  animGroup.add(stairMesh);
  stairGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.step1H + 0.05 * S, 0.30 * S, 0.016 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.92
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`altar_step_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStoneDark);
    cheek.position.set(sx * (L.pedW * 0.42 + 0.055 * S), (L.step1H + 0.05 * S) * 0.5, L.daisD * 0.5 + 0.07 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const cornerStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.15 * S, 0.20 * S, 0.15 * S, 0.024 * S, {
    segments: 1, smoothness: 2.2, taper: 0.82
  })));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bollard = makeMesh(`dais_corner_stone_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStoneGeo, matStoneDark);
      bollard.position.set(sx * (L.daisW * 0.5 - 0.09 * S), L.step1H + 0.07 * S, sz * (L.daisD * 0.5 - 0.09 * S));
      bollard.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.05);
      animGroup.add(bollard);
    }
  }
  cornerStoneGeo.dispose();

  const pedBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.12 * S, L.pedBaseH, L.pedD + 0.12 * S, 0.020 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.90
  }));
  const pedBaseMesh = makeMesh('altar_pedestal_base', pedBaseGeo, matStoneDark);
  pedBaseMesh.position.set(0, L.daisTopY + L.pedBaseH * 0.5 - 0.010 * S, 0.04 * S);
  animGroup.add(pedBaseMesh);
  pedBaseGeo.dispose();

  const pedBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.024 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.90
  }));
  const pedBodyMesh = markNamedPart(makeMesh('altar_pedestal_body', pedBodyGeo, matStone));
  pedBodyMesh.position.set(0, L.daisTopY + L.pedBaseH + L.pedH * 0.5 - 0.018 * S, 0.04 * S);
  animGroup.add(pedBodyMesh);
  pedBodyGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.pedH + 0.02 * S, 0.032 * S, 0.008 * S, {
    segments: 1, smoothness: 2.5
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const ringGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`pedestal_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matIron);
      strap.position.set(
        sx * (L.pedW * 0.34),
        L.daisTopY + L.pedBaseH + L.pedH * 0.5 - 0.018 * S,
        0.04 * S + sz * (L.pedD * 0.485)
      );
      animGroup.add(strap);

      for (const [ryIdx, ryFrac] of [0.22, 0.78].entries()) {
        const rivet = makeMesh(`pedestal_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryIdx + 1}`, rivetGeo, matBrass);
        rivet.position.set(
          sx * (L.pedW * 0.34),
          L.daisTopY + L.pedBaseH + L.pedH * ryFrac - 0.018 * S,
          0.04 * S + sz * (L.pedD * 0.485 + 0.016 * S)
        );
        animGroup.add(rivet);
      }
    }

    const sideRing = makeMesh(`pedestal_tie_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron);
    sideRing.rotation.y = Math.PI * 0.5;
    sideRing.position.set(sx * (L.pedW * 0.49 + 0.012 * S), L.daisTopY + L.pedBaseH + L.pedH * 0.52, 0.04 * S);
    animGroup.add(sideRing);
  }
  strapGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_altar_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99642';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FF6B2B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.68, h * 0.48);
    ctx2d.lineTo(w * 0.5, h * 0.74);
    ctx2d.lineTo(w * 0.32, h * 0.48);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DRACONIS', w * 0.5, h * 0.89, w - 44);
  }, {
    width: 256, height: 256, roughness: 0.42, metalness: 0.22,
    dayEmissive: '#552208', dayEmissiveIntensity: 0.15,
    nightEmissive: flameHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
  });

  mountSurfaceDecal('altar_front_sigil', pedBodyMesh, matRuneDecal, [L.pedW * 0.46, L.pedH * 0.64], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('altar_rear_sigil', pedBodyMesh, matRuneDecal, [L.pedW * 0.42, L.pedH * 0.56], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const basinGeo = makeRecessedPanel(L.slabW, L.slabH, L.slabD, 0.095 * S, L.slabH * 0.62, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('altar_offering_basin', basinGeo, matStoneDark));
  basinMesh.position.set(0, L.slabCenterY, 0.04 * S);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const clawPts = [
    [-0.04 * S, -0.05 * S], [0.05 * S, -0.04 * S], [0.07 * S, 0.03 * S],
    [0.02 * S, 0.11 * S], [-0.03 * S, 0.07 * S], [-0.02 * S, 0.01 * S]
  ];
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.048 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const claw = makeMesh(`basin_corner_claw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clawGeo, matBrass);
      claw.position.set(sx * (L.slabW * 0.5 - 0.02 * S), L.slabCenterY + 0.04 * S, 0.04 * S + sz * (L.slabD * 0.5 - 0.02 * S));
      claw.rotation.y = Math.atan2(sx, sz) + Math.PI * 0.5;
      animGroup.add(claw);
    }
  }
  clawGeo.dispose();

  const ashGeo = makeSmoothBlob(L.pedW * 0.24, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.45, scaleY: 0.28, scaleZ: 0.92, seed: 19
  });
  const ashMesh = makeMesh('basin_ember_bed', ashGeo, matAsh);
  ashMesh.position.set(0, L.slabCenterY - 0.012 * S, 0.04 * S);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const emberCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  for (const [ei, ex, ez, ey] of [[1, -0.14, 0.05, 0.01], [2, 0.13, -0.04, 0.015], [3, 0.02, 0.10, 0.012], [4, -0.05, -0.09, 0.014]]) {
    const coal = makeMesh(`basin_ember_crystal_${ei}`, emberCrystalGeo, matFlame, false);
    coal.position.set(ex * S, L.slabCenterY + ey * S, 0.04 * S + ez * S);
    coal.rotation.set(0.4 * ei, 0.9 * ei, 0.3 * ei);
    animGroup.add(coal);
  }
  emberCrystalGeo.dispose();

  for (const [pi, px, pz] of [[1, 0.11, 0.09], [2, -0.11, 0.09], [3, 0.11, -0.09], [4, -0.11, -0.09]]) {
    makeStrutBetween(
      `basin_heart_prong_${pi}`,
      [px * S, L.slabCenterY - 0.02 * S, 0.04 * S + pz * S],
      [px * 0.58 * S, L.basinTopY + 0.09 * S, 0.04 * S + pz * 0.58 * S],
      [0.016 * S, 0.008 * S],
      matIron,
      { embed: 0.012 * S, parent: animGroup }
    );
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.basinTopY + 0.16 * S, 0.04 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.85 }
  }));

  const heartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  heartGeo.scale(0.84, 1.32, 0.78);
  const heartMesh = markNamedPart(makeMesh('dragon_heart_core', heartGeo, matFlame, false));
  heartMesh.userData.allowFloat = true;
  corePivot.add(heartMesh);
  heartGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.010 * S, 8, 22);
  for (const [ri, rx, rz] of [[1, 0.52, 0.38], [2, -0.52, -0.38]]) {
    const cRing = makeMesh(`communion_halo_ring_${ri}`, coreRingGeo, matBrass, false);
    cRing.rotation.set(rx, 0, rz);
    cRing.userData.allowFloat = true;
    corePivot.add(cRing);
  }
  coreRingGeo.dispose();

  if (hasDragonStele) {
    const hw = L.steleW * 0.5;
    const stelePts = [
      [-hw, 0], [hw, 0], [hw * 0.90, L.steleH * 0.62], [hw * 0.56, L.steleH * 0.86],
      [0, L.steleH], [-hw * 0.56, L.steleH * 0.86], [-hw * 0.90, L.steleH * 0.62]
    ];
    const steleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, L.steleD, 0.022 * S, {
      axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2
    }));
    const steleMesh = markNamedPart(makeMesh('dragon_monolith_stele', steleGeo, matStone));
    steleMesh.position.set(0, L.daisTopY - 0.018 * S, L.steleZ);
    animGroup.add(steleMesh);
    steleGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.58 * S, 0.28 * S, 0.018 * S, {
      segments: 2, smoothness: smoothVal, taper: 0.78
    }));
    for (const sx of [-1, 1]) {
      const buttress = makeMesh(`stele_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matStoneDark);
      buttress.position.set(sx * (hw * 0.66), L.daisTopY + 0.26 * S, L.steleZ - 0.14 * S);
      animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const headSpec = {
      headProfile: 'draconic',
      headLen: 0.42 * S,
      craniumW: 0.18 * S,
      craniumH: 0.16 * S,
      snoutW: 0.11 * S,
      snoutH: 0.095 * S,
      snoutDrop: 0.03 * S,
      browRidge: 0.026 * S
    };
    const dragonHeadGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec));
    const dragonHeadMesh = markNamedPart(makeMesh('stele_dragon_bust', dragonHeadGeo, matStoneDark));
    const headBaseY = L.daisTopY + L.steleH * 0.68;
    dragonHeadMesh.position.set(0, headBaseY, L.steleZ + L.steleD * 0.36);
    dragonHeadMesh.rotation.x = 0.20;
    animGroup.add(dragonHeadMesh);
    dragonHeadGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
    for (const sx of [-1, 1]) {
      const eye = makeMesh(`stele_dragon_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matFlame, false);
      eye.position.set(sx * 0.088 * S, headBaseY + 0.035 * S, L.steleZ + L.steleD * 0.36 + 0.14 * S);
      animGroup.add(eye);

      const hornPts = [
        [sx * 0.08 * S, headBaseY + 0.08 * S, L.steleZ + 0.08 * S],
        [sx * 0.24 * S, headBaseY + 0.24 * S, L.steleZ + 0.04 * S],
        [sx * 0.34 * S, headBaseY + 0.44 * S, L.steleZ + 0.10 * S],
        [sx * 0.28 * S, headBaseY + 0.56 * S, L.steleZ + 0.20 * S]
      ];
      const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.052 * S, 0.038 * S, 0.022 * S, 0.008 * S], 14, 8));
      const horn = makeMesh(`stele_dragon_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matStoneDark);
      animGroup.add(horn);
      hornGeo.dispose();

      const wingPts = [
        [0, 0], [sx * 0.38 * S, 0.18 * S], [sx * 0.52 * S, 0.56 * S],
        [sx * 0.30 * S, 0.48 * S], [sx * 0.24 * S, 0.28 * S], [sx * 0.14 * S, 0.12 * S], [0, -0.14 * S]
      ];
      const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.068 * S, 0.012 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
      }));
      const wing = makeMesh(`stele_dragon_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matStoneDark);
      wing.position.set(sx * (hw * 0.78), L.daisTopY + L.steleH * 0.36, L.steleZ - 0.01 * S);
      wing.rotation.y = -sx * 0.28;
      animGroup.add(wing);
      wingGeo.dispose();
    }
    eyeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    for (let vi = 0; vi < 5; vi++) {
      const sp = makeMesh(`stele_rear_vertebra_${vi + 1}`, spineGeo, matIron);
      sp.position.set(0, L.daisTopY + (0.36 + vi * 0.22) * S, L.steleZ - L.steleD * 0.5 - 0.02 * S);
      sp.scale.set(0.8, 1.35, 0.9);
      animGroup.add(sp);
    }
    spineGeo.dispose();
  }

  if (hasSideBraziers) {
    const pedLathePts = [
      [0, 0], [L.rBrazier * 1.05, 0], [L.rBrazier * 0.96, 0.08 * S],
      [L.rBrazier * 0.62, 0.16 * S], [L.rBrazier * 0.52, L.brazierH * 0.72],
      [L.rBrazier * 0.88, L.brazierH * 0.86], [L.rBrazier * 1.12, L.brazierH],
      [L.rBrazier * 0.92, L.brazierH], [L.rBrazier * 0.74, L.brazierH * 0.84],
      [0, L.brazierH * 0.82]
    ];
    const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedLathePts, 10));
    const brazierCoalGeo = makeSmoothBlob(L.rBrazier * 0.66, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 31
    });
    const brazierFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.brazierX;
      const stand = markNamedPart(makeMesh(`side_brazier_${tag}`, brazierGeo, matStoneDark));
      stand.position.set(bx, 0, L.brazierZ);
      animGroup.add(stand);

      const collar = makeMesh(`brazier_iron_band_${tag}`, new THREE.TorusGeometry(L.rBrazier * 1.08, 0.015 * S, 8, 14), matIron);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(bx, L.brazierH * 0.96, L.brazierZ);
      animGroup.add(collar);

      const coals = makeMesh(`brazier_coals_${tag}`, brazierCoalGeo, matAsh);
      coals.position.set(bx, L.brazierH * 0.88, L.brazierZ);
      animGroup.add(coals);

      const flame = makeMesh(`brazier_flame_${tag}`, brazierFlameGeo, matFlame, false);
      flame.position.set(bx, L.brazierH + 0.04 * S, L.brazierZ);
      flame.scale.set(0.85, 1.45, 0.85);
      animGroup.add(flame);

      makeStrutBetween(
        `brazier_chain_bridge_${tag}`,
        [sx * (L.daisW * 0.5 - 0.04 * S), L.step1H * 0.68, L.brazierZ],
        [bx - sx * (L.rBrazier * 0.62), L.brazierH * 0.48, L.brazierZ],
        [0.015 * S, 0.015 * S],
        matIron,
        { embed: 0.015 * S, parent: animGroup }
      );
    }
    brazierGeo.dispose(); brazierCoalGeo.dispose(); brazierFlameGeo.dispose();
  }

  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.036 * S, 0.16 * S, 0.008 * S, {
    segments: 1, smoothness: 2.3
  }));
  const tabletMesh = makeMesh('offering_rune_tablet', tabletGeo, matBrass);
  tabletMesh.position.set(-L.pedW * 0.66, L.daisTopY + 0.016 * S, L.daisD * 0.28);
  tabletMesh.rotation.y = 0.42;
  animGroup.add(tabletMesh);
  tabletGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
  const shardMesh = makeMesh('ritual_obsidian_shard', shardGeo, matStoneDark);
  shardMesh.position.set(L.daisW * 0.34, L.daisTopY + 0.045 * S, -L.daisD * 0.14);
  shardMesh.scale.set(0.75, 1.35, 0.65);
  shardMesh.rotation.set(0.22, 0.64, -0.32);
  animGroup.add(shardMesh);
  shardGeo.dispose();
  rivetGeo.dispose();
  ringGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.basinTopY + 0.04 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.daisTopY, L.daisD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (hasSideBraziers) {
    addSocket('slot_1', animGroup, [L.brazierX, L.brazierH + 0.08 * S, L.brazierZ], [0, 0, 0], {
      accepts: ['vfx_status', 'prop_small']
    });
    addSocket('slot_2', animGroup, [-L.brazierX, L.brazierH + 0.08 * S, L.brazierZ], [0, 0, 0], {
      accepts: ['vfx_status', 'prop_small']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_altar_body',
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