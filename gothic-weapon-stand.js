// Asset: gothic_weapon_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped gothic stone plinth + buttressed ironbound pillars + pointed lancet arch crown + hinged iron locking bar + 3 sculpted gothic weapons

export const meta = {
  id: 'gothic_weapon_stand',
  name: 'Gothic Weapon Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'weapon_rack', 'hinged_lock_bar', 'customizable_colorway'],
  sceneTags: ['gothic', 'dungeon', 'armory', 'weapon_stand', 'weapon_rack', 'medieval', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left gothic weapon cradle for polearms, swords, or maces',
    slot_2: 'Center gothic weapon cradle for greatswords or hero melee weapons',
    slot_3: 'Right gothic weapon cradle for maces, axes, or swords',
    top_stack: 'Upper front plinth ledge for candles, helms, or small dungeon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_iron',
      options: ['cathedral_iron', 'obsidian_crypt', 'crimson_inquisitor']
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.96,
      max: 1.48,
      step: 0.04
    },
    hasWeapons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGothicArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cathedral Iron Armory',
      values: { colorway: 'cathedral_iron', standWidth: 1.24, hasWeapons: true, hasGothicArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Crypt Rack',
      values: { colorway: 'obsidian_crypt', standWidth: 0.96, hasWeapons: false, hasGothicArch: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Inquisitor Stand',
      values: { colorway: 'crimson_inquisitor', standWidth: 1.48, hasWeapons: true, hasGothicArch: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Moonlit Crypt Arsenal',
      values: { colorway: 'obsidian_crypt', standWidth: 1.28, hasWeapons: true, hasGothicArch: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Lancet Stand',
      values: { colorway: 'crimson_inquisitor', standWidth: 1.12, hasWeapons: false, hasGothicArch: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_wall_brazier',
    'dungeon_armor_stand',
    'ironbound_weapon_chest',
    'gothic_shield_plaque'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    buildSculptedWeaponGrip, buildHeroBlade,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_iron', 'obsidian_crypt', 'crimson_inquisitor'], 'cathedral_iron');
  const standWidth = clamp(options.standWidth, 0.96, 1.48, 1.24);
  const hasWeapons = options.hasWeapons !== undefined ? Boolean(options.hasWeapons) : true;
  const hasGothicArch = options.hasGothicArch !== undefined ? Boolean(options.hasGothicArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, standWidth, hasWeapons, hasGothicArch, openAmount, nightMode, scale: scaleVal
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
    cathedral_iron: {
      stone: '#6B727E', wood: '#5E3D27', velvet: '#6B2430',
      iron: '#363C46', steel: '#B4C0CC', brass: '#CFA049', gem: '#FF9E2C'
    },
    obsidian_crypt: {
      stone: '#484E5A', wood: '#3D302A', velvet: '#3B2C59',
      iron: '#2A2F38', steel: '#9FB2C8', brass: '#9AA8B8', gem: '#00E5FF'
    },
    crimson_inquisitor: {
      stone: '#5E5961', wood: '#4F2A22', velvet: '#8E2332',
      iron: '#333038', steel: '#C2C7CE', brass: '#D9A546', gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_iron;

  const S = scaleVal;
  const baseW = standWidth * S;
  const baseD = 0.54 * S;
  const plinthH = 0.13 * S;
  const curbW = baseW - 0.10 * S;
  const curbD = baseD - 0.10 * S;
  const curbH = 0.095 * S;
  const troughFloorY = plinthH + curbH - 0.062 * S;
  const pillarW = 0.115 * S;
  const pillarD = 0.155 * S;
  const pillarH = 1.24 * S;
  const pillarX = curbW * 0.5 - pillarW * 0.5 - 0.015 * S;
  const pillarBaseY = plinthH + curbH - 0.02 * S;
  const pillarTopY = pillarBaseY + pillarH;
  const innerSpanW = pillarX * 2 - pillarW;
  const restRailY = pillarBaseY + pillarH * 0.72;
  const lowRailY = pillarBaseY + pillarH * 0.28;
  const railZ = -0.045 * S;
  const lockBarY = pillarBaseY + pillarH * 0.56;
  const lockBarZ = pillarD * 0.5 - 0.018 * S;
  const lockArmLen = 0.135 * S;
  const archRiseH = 0.44 * S;
  const archApexY = pillarTopY + archRiseH;
  const slotSpan = Math.min(innerSpanW * 0.31, 0.32 * S);

  const L = strictLayout({
    S, baseW, baseD, plinthH, curbW, curbD, curbH, troughFloorY,
    pillarW, pillarD, pillarH, pillarX, pillarBaseY, pillarTopY,
    innerSpanW, restRailY, lowRailY, railZ,
    lockBarY, lockBarZ, lockArmLen, archRiseH, archApexY, slotSpan
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
  });
  const matWood = makeMat('mat_gothic_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_gothic_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_gothic_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_gothic_gem', 'emissive_core', {
    color: pal.gem, roughness: 0.12, metalness: 0.15,
    emissive: pal.gem, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.gem, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.gem, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_iron;
    if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
    if (matByName.mat_gothic_wood) matByName.mat_gothic_wood.color.set(p.wood);
    if (matByName.mat_gothic_velvet) matByName.mat_gothic_velvet.color.set(p.velvet);
    if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
    if (matByName.mat_gothic_steel) matByName.mat_gothic_steel.color.set(p.steel);
    if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
    if (matByName.mat_gothic_gem) {
      matByName.mat_gothic_gem.color.set(p.gem);
      setDayEmissive(matByName.mat_gothic_gem, p.gem, 0.22);
      setNightEmissive(matByName.mat_gothic_gem, p.gem, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.018 * S, 2, smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('stand_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = makeRecessedPanel(L.curbW, L.curbH, L.curbD, 0.058 * S, 0.062 * S, 0.012 * S, { upAxis: '+y' });
  const curbMesh = markNamedPart(makeMesh('stand_weapon_trough', curbGeo, matStone));
  curbMesh.position.set(0, L.plinthH + L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const cushionGeo = makeRoundedBox(L.curbW - 0.13 * S, 0.022 * S, L.curbD - 0.13 * S, 0.008 * S, 1, 2.4);
  const cushionMesh = makeMesh('stand_velvet_liner', cushionGeo, matVelvet);
  cushionMesh.position.set(0, L.troughFloorY + 0.011 * S, 0);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_gothic_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B242B', primaryColor: pal.brass, accentColor: pal.velvet
    });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('stand_front_crest', plinthMesh, matCrestDecal, [0.22 * S, 0.082 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0], [0.042 * S, 0], [0.036 * S, L.plinthH * 0.82], [0, L.plinthH + 0.012 * S], [-0.036 * S, L.plinthH * 0.82]],
    0.042 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const claw = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clawGeo, matIron);
      claw.position.set(sx * (L.baseW * 0.5 - 0.032 * S), 0.004 * S, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(claw);
      const rvt = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rvt.position.set(sx * (L.baseW * 0.5 - 0.032 * S), L.plinthH * 0.56, sz * (L.baseD * 0.5 + 0.005 * S));
      animGroup.add(rvt);
    }
  }
  clawGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.016 * S, 2, smoothVal, 0.94));
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0], [0.072 * S, L.pillarH * 0.28], [0.048 * S, L.pillarH * 0.34], [0.032 * S, L.pillarH * 0.72], [0, L.pillarH * 0.82]],
    0.056 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.026 * S, 0.046 * S, L.pillarD + 0.026 * S, 0.009 * S, 1, 2.8));
  const sconceCupGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.028 * S, 0.025 * S], [0.046 * S, 0.055 * S],
    [0.036 * S, 0.062 * S], [0.022 * S, 0.038 * S], [0, 0.034 * S]
  ], 12);
  const lanternGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.048 * S, 0.058 * S, L.pillarD + 0.048 * S, 0.011 * S, 2, 2.5, 1.12));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarX;

    const pillar = markNamedPart(makeMesh(`stand_pillar_${tag}`, pillarGeo, matWood));
    pillar.position.set(px, L.pillarBaseY + L.pillarH * 0.5, 0);
    animGroup.add(pillar);

    const buttress = makeMesh(`stand_buttress_${tag}`, buttressGeo, matStone);
    buttress.position.set(px + sx * (L.pillarW * 0.42), L.pillarBaseY, 0);
    if (sx < 0) buttress.rotation.y = Math.PI;
    animGroup.add(buttress);

    for (const [ci, frac] of [0.14, 0.50, 0.86].entries()) {
      const cy = L.pillarBaseY + L.pillarH * frac;
      const collar = makeMesh(`pillar_collar_${tag}_${ci + 1}`, collarGeo, matIron);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);
      for (const sz of [-1, 1]) {
        const rv = makeMesh(`pillar_rivet_${tag}_${ci + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(px, cy, sz * (L.pillarD * 0.5 + 0.016 * S));
        animGroup.add(rv);
      }
    }

    const cap = makeMesh(`pillar_capital_${tag}`, capitalGeo, matStone);
    cap.position.set(px, L.pillarTopY + 0.022 * S, 0);
    animGroup.add(cap);

    const sconceY = L.pillarBaseY + L.pillarH * 0.78;
    const armOutX = px + sx * (L.pillarW * 0.5 + 0.085 * S);
    makeStrutBetween(`sconce_arm_${tag}`, [px + sx * (L.pillarW * 0.35), sconceY - 0.04 * S, 0], [armOutX, sconceY, 0], [0.014 * S, 0.012 * S], matIron, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
    const cup = makeMesh(`sconce_cup_${tag}`, sconceCupGeo, matIron);
    cup.position.set(armOutX, sconceY - 0.008 * S, 0);
    animGroup.add(cup);
    const orb = makeMesh(`sconce_rune_gem_${tag}`, lanternGemGeo, matGem, false);
    orb.position.set(armOutX, sconceY + 0.068 * S, 0);
    orb.scale.set(0.85, 1.32, 0.85);
    animGroup.add(orb);
  }
  pillarGeo.dispose(); buttressGeo.dispose(); collarGeo.dispose();
  sconceCupGeo.dispose(); lanternGemGeo.dispose(); capitalGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.05 * S, 0.072 * S, 0.068 * S, 0.011 * S, 2, 2.5));
  const upperRail = markNamedPart(makeMesh('stand_upper_rail', railGeo, matWood));
  upperRail.position.set(0, L.restRailY, L.railZ);
  animGroup.add(upperRail);

  const lowerRail = makeMesh('stand_lower_rail', railGeo, matWood);
  lowerRail.position.set(0, L.lowRailY, L.railZ);
  animGroup.add(lowerRail);
  railGeo.dispose();

  const braceSpanX = L.innerSpanW * 0.44;
  makeStrutBetween('back_xbrace_a', [-braceSpanX, L.lowRailY, L.railZ - 0.016 * S], [braceSpanX, L.restRailY, L.railZ - 0.016 * S], 0.014 * S, matIron, {
    embed: 0.016 * S, radialSeg: 8, parent: animGroup
  });
  makeStrutBetween('back_xbrace_b', [braceSpanX, L.lowRailY, L.railZ - 0.032 * S], [-braceSpanX, L.restRailY, L.railZ - 0.032 * S], 0.014 * S, matIron, {
    embed: 0.016 * S, radialSeg: 8, parent: animGroup
  });

  const centerMedallion = makeMesh('back_brace_medallion', new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 16), matBrass);
  centerMedallion.position.set(0, (L.lowRailY + L.restRailY) * 0.5, L.railZ - 0.024 * S);
  animGroup.add(centerMedallion);

  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.062 * S, 0.055 * S], [-0.036 * S, 0.055 * S], [-0.032 * S, 0.008 * S],
      [0.032 * S, 0.008 * S], [0.036 * S, 0.055 * S], [0.062 * S, 0.055 * S],
      [0.058 * S, -0.024 * S], [-0.058 * S, -0.024 * S]
    ],
    0.048 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const cupBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.008 * S, 1, 2.6));
  const slotXs = [-L.slotSpan, 0, L.slotSpan];
  for (const [si, sx] of slotXs.entries()) {
    const yoke = makeMesh(`weapon_cradle_${si + 1}`, yokeGeo, matBrass);
    yoke.position.set(sx, L.restRailY + 0.008 * S, L.railZ + 0.046 * S);
    yoke.rotation.x = Math.PI * 0.5;
    animGroup.add(yoke);

    const cupBase = makeMesh(`weapon_butt_cup_${si + 1}`, cupBaseGeo, matIron);
    cupBase.position.set(sx, L.troughFloorY + 0.024 * S, 0.018 * S);
    animGroup.add(cupBase);
  }
  yokeGeo.dispose(); cupBaseGeo.dispose();

  if (hasGothicArch) {
    const archStartY = L.pillarTopY + 0.038 * S;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const archPts = [
        [sx * L.pillarX, archStartY, 0],
        [sx * (L.pillarX * 0.88), archStartY + L.archRiseH * 0.42, 0],
        [sx * (L.pillarX * 0.52), archStartY + L.archRiseH * 0.78, 0],
        [sx * 0.014 * S, L.archApexY, 0]
      ];
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, [0.048 * S, 0.044 * S, 0.038 * S, 0.032 * S], 14, 10, {
        profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1]
      }));
      const rib = markNamedPart(makeMesh(`gothic_arch_rib_${tag}`, ribGeo, matIron));
      animGroup.add(rib);
      ribGeo.dispose();

      const innerPts = [
        [sx * (L.pillarX - 0.065 * S), archStartY - 0.015 * S, 0],
        [sx * (L.pillarX * 0.76), archStartY + L.archRiseH * 0.36, 0],
        [sx * (L.pillarX * 0.42), archStartY + L.archRiseH * 0.68, 0],
        [sx * 0.012 * S, L.archApexY - 0.065 * S, 0]
      ];
      const innerGeo = makeTaperedTube(innerPts, 0.018 * S, 12, 8);
      animGroup.add(makeMesh(`gothic_arch_trim_${tag}`, innerGeo, matBrass));
      innerGeo.dispose();
    }

    const pinnacleGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.044 * S, 0.045 * S], [0.032 * S, 0.075 * S],
      [0.022 * S, 0.165 * S], [0.028 * S, 0.185 * S], [0.012 * S, 0.245 * S], [0, 0.275 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const pin = makeMesh(`pillar_pinnacle_${sx > 0 ? 'l' : 'r'}`, pinnacleGeo, matStone);
      pin.position.set(sx * L.pillarX, L.pillarTopY + 0.044 * S, 0);
      animGroup.add(pin);
    }

    const apexFinial = markNamedPart(makeMesh('gothic_apex_finial', pinnacleGeo, matBrass));
    apexFinial.position.set(0, L.archApexY - 0.018 * S, 0);
    apexFinial.scale.set(1.18, 1.15, 1.18);
    animGroup.add(apexFinial);
    pinnacleGeo.dispose();

    const roseRing = makeMesh('gothic_rose_tracery', new THREE.TorusGeometry(0.115 * S, 0.016 * S, 8, 18), matIron);
    roseRing.position.set(0, L.archApexY - 0.21 * S, 0);
    animGroup.add(roseRing);

    const roseCore = makeMesh('gothic_rose_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGem, false);
    roseCore.position.set(0, L.archApexY - 0.21 * S, 0);
    animGroup.add(roseCore);
  }

  const lockPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.lockBarY, L.lockBarZ], {
    role: 'lock_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lockOffset = makeOffsetGroup(lockPivot, 'lever_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.038 * S, L.lockArmLen + 0.025 * S, 0.007 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.048 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ax = sx * (L.pillarX - L.pillarW * 0.28);
    const knuckle = makeMesh(`lock_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(ax, 0, 0);
    lockOffset.add(knuckle);

    const arm = makeMesh(`lock_swing_arm_${tag}`, armGeo, matIron);
    arm.position.set(ax, 0, L.lockArmLen * 0.5);
    lockOffset.add(arm);
  }
  armGeo.dispose(); knuckleGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarX * 2 - L.pillarW * 0.35, 0.044 * S, 0.034 * S, 0.008 * S, 2, 2.8));
  const lockBar = markNamedPart(makeMesh('gothic_lock_bar', barGeo, matIron));
  lockBar.position.set(0, 0, L.lockArmLen);
  lockOffset.add(lockBar);
  barGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0.052 * S], [0.056 * S, 0.052 * S], [0.046 * S, -0.048 * S], [0, -0.082 * S], [-0.046 * S, -0.048 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockClasp = makeMesh('lock_bar_clasp', claspGeo, matBrass);
  lockClasp.position.set(0, -0.006 * S, L.lockArmLen + 0.018 * S);
  lockOffset.add(lockClasp);
  claspGeo.dispose();

  const claspGem = makeMesh('lock_bar_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGem, false);
  claspGem.position.set(0, -0.008 * S, L.lockArmLen + 0.034 * S);
  lockOffset.add(claspGem);

  if (hasWeapons) {
    const weaponBaseY = L.troughFloorY + 0.032 * S;
    const weaponLeanX = -0.045;

    const swordGroup = markNamedPart(new THREE.Group());
    swordGroup.name = 'gothic_greatsword';
    swordGroup.position.set(0, weaponBaseY + 0.16 * S, 0.016 * S);
    swordGroup.rotation.x = weaponLeanX;
    animGroup.add(swordGroup);

    const swordGrip = buildSculptedWeaponGrip(
      { grip: matVelvet, metal: matBrass, gem: matGem },
      { scale: S * 0.92, length: 0.24 * S, radius: 0.020 * S, wrapStyle: 'leather_spiral', name: 'greatsword_grip' }
    );
    swordGroup.add(swordGrip.group);

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.145 * S, 0.018 * S], [-0.04 * S, 0.036 * S], [0, 0.046 * S], [0.04 * S, 0.036 * S], [0.145 * S, 0.018 * S], [0.115 * S, -0.022 * S], [0, -0.012 * S], [-0.115 * S, -0.022 * S]],
      0.034 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const guardMesh = makeMesh('greatsword_guard', guardGeo, matBrass);
    guardMesh.position.set(0, swordGrip.topY + 0.012 * S, 0);
    swordGroup.add(guardMesh);
    guardGeo.dispose();

    const swordBlade = buildHeroBlade(
      { blade: matSteel, core: matIron, emissive: matGem },
      { scale: S * 0.95, length: 0.94 * S, widthBase: 0.072 * S, widthShoulder: 0.056 * S, thickX: 0.018 * S, hasFuller: true, hasRunes: false, name: 'greatsword_blade' }
    );
    swordBlade.group.position.set(0, swordGrip.topY + 0.025 * S, 0);
    swordGroup.add(swordBlade.group);

    const halberdGroup = markNamedPart(new THREE.Group());
    halberdGroup.name = 'gothic_halberd';
    halberdGroup.position.set(-L.slotSpan, weaponBaseY, 0.016 * S);
    halberdGroup.rotation.x = weaponLeanX;
    animGroup.add(halberdGroup);

    const poleGeo = makeTaperedTube([[0, 0, 0], [0, 1.24 * S, 0]], [0.018 * S, 0.021 * S], 8, 10);
    halberdGroup.add(makeMesh('halberd_shaft', poleGeo, matWood));
    poleGeo.dispose();

    const axeHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0.014 * S, 0.075 * S], [0.135 * S, 0.125 * S], [0.165 * S, 0.01 * S], [0.125 * S, -0.105 * S], [0.014 * S, -0.055 * S]],
      0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const axeHead = makeMesh('halberd_axe_blade', axeHeadGeo, matSteel);
    axeHead.position.set(0, 1.06 * S, 0);
    halberdGroup.add(axeHead);
    axeHeadGeo.dispose();

    const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.014 * S, 0.036 * S], [-0.115 * S, -0.005 * S], [-0.014 * S, -0.036 * S]],
      0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const beak = makeMesh('halberd_back_beak', beakGeo, matIron);
    beak.position.set(0, 1.07 * S, 0);
    halberdGroup.add(beak);
    beakGeo.dispose();

    const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.24 * S, 0.038 * S, 0.024 * S, 0.015 * S, 0.72));
    const spear = makeMesh('halberd_spear_tip', spearGeo, matSteel);
    spear.position.set(0, 1.21 * S, 0);
    halberdGroup.add(spear);
    spearGeo.dispose();

    const halberdCollar = makeMesh('halberd_collar', new THREE.CylinderGeometry(0.027 * S, 0.027 * S, 0.065 * S, 10), matBrass);
    halberdCollar.position.set(0, 1.18 * S, 0);
    halberdGroup.add(halberdCollar);

    const maceGroup = markNamedPart(new THREE.Group());
    maceGroup.name = 'gothic_flanged_mace';
    maceGroup.position.set(L.slotSpan, weaponBaseY + 0.14 * S, 0.016 * S);
    maceGroup.rotation.x = weaponLeanX;
    animGroup.add(maceGroup);

    const maceGrip = buildSculptedWeaponGrip(
      { grip: matVelvet, metal: matIron, gem: matBrass },
      { scale: S * 0.86, length: 0.22 * S, radius: 0.019 * S, wrapStyle: 'leather_spiral', name: 'mace_grip' }
    );
    maceGroup.add(maceGrip.group);

    const maceShaftGeo = makeTaperedTube([[0, maceGrip.topY - 0.01 * S, 0], [0, maceGrip.topY + 0.78 * S, 0]], [0.018 * S, 0.022 * S], 8, 10);
    maceGroup.add(makeMesh('mace_haft', maceShaftGeo, matIron));
    maceShaftGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0.016 * S, 0.095 * S], [0.082 * S, 0.048 * S], [0.092 * S, -0.015 * S], [0.056 * S, -0.082 * S], [0.016 * S, -0.095 * S]],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const headY = maceGrip.topY + 0.74 * S;
    for (let fi = 0; fi < 6; fi++) {
      const fl = makeMesh(`mace_flange_${fi + 1}`, flangeGeo, matSteel);
      fl.position.set(0, headY, 0);
      fl.rotation.y = (fi / 6) * Math.PI * 2;
      maceGroup.add(fl);
    }
    flangeGeo.dispose();

    const crownSpikeGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.018 * S, 0.045 * S], [0, 0.135 * S]], 8);
    const crownSpike = makeMesh('mace_crown_spike', crownSpikeGeo, matBrass);
    crownSpike.position.set(0, headY + 0.088 * S, 0);
    maceGroup.add(crownSpike);
    crownSpikeGeo.dispose();
  }

  rivetGeo.dispose();

  for (const [si, sx] of slotXs.entries()) {
    addSocket(`slot_${si + 1}`, animGroup, [sx, L.restRailY, L.railZ + 0.055 * S], [0, 0, 0], {
      accepts: ['weapon_melee', 'tool']
    });
  }
  addSocket('top_stack', animGroup, [0, L.plinthH + L.curbH, L.curbD * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, curbMesh], {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_stand_frame',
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