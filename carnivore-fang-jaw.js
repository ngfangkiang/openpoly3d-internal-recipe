// Asset: carnivore_fang_jaw | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Articulated predator fang jaw trophy & dungeon trap on carved stone plinth with hinged maxilla
export const meta = {
  id: 'carnivore_fang_jaw',
  name: 'Carnivore Fang Jaw',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'trap_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'fossil', 'carnivore', 'jaw', 'fang', 'trophy', 'trap', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower jaw basin for arcane relics, bait, or loot pickups',
    top_stack: 'Upper nasal crest of closed jaw for candles, runes, or small props',
    mouth_fx: 'Front maw aperture for breath, roar, or trap snap VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fossil_ivory',
      options: ['fossil_ivory', 'obsidian_predator', 'gilded_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jawWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.65,
      max: 1.05,
      step: 0.05
    },
    hasIronBindings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fossil Predator Jaw',
      values: { colorway: 'fossil_ivory', accentColor: '', jawWidth: 0.82, hasIronBindings: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Juvenile Skull Jaw',
      values: { colorway: 'fossil_ivory', accentColor: '', jawWidth: 0.65, hasIronBindings: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Apex Warlord Trophy Jaw',
      values: { colorway: 'gilded_relic', accentColor: '', jawWidth: 1.05, hasIronBindings: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Obsidian Fang Trap',
      values: { colorway: 'obsidian_predator', accentColor: '#00E5FF', jawWidth: 0.88, hasIronBindings: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unbound Fossil Jaw',
      values: { colorway: 'gilded_relic', accentColor: '#FF9E2C', jawWidth: 0.98, hasIronBindings: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_bone_totem',
    'spiked_jaw_floor_trap',
    'predator_skull_brazier',
    'fossil_claw_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fossil_ivory', 'obsidian_predator', 'gilded_relic'], 'fossil_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jawWidth = clamp(options.jawWidth, 0.65, 1.05, 0.82);
  const hasIronBindings = options.hasIronBindings !== undefined ? Boolean(options.hasIronBindings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, jawWidth, hasIronBindings, openAmount, nightMode, scale: scaleVal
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
    fossil_ivory:      { stone: '#68707A', bone: '#E6D6BA', fang: '#FAF3E3', gum: '#5C2C32', iron: '#3A414A', brass: '#D4A24C', rune: '#FF9E2C' },
    obsidian_predator: { stone: '#393E47', bone: '#4B4F5A', fang: '#DCE6F0', gum: '#3E1E2E', iron: '#272C34', brass: '#8E99A8', rune: '#00E5FF' },
    gilded_relic:      { stone: '#5E564E', bone: '#D8C29B', fang: '#FFF8E8', gum: '#6B2A2A', iron: '#453A30', brass: '#E8B84B', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.fossil_ivory;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const jawW = jawWidth * S;
  const jawD = jawWidth * 1.18 * S;
  const plinthW = jawW * 1.12;
  const plinthH = 0.14 * S;
  const plinthD = jawD * 1.06;
  const cradleW = jawW * 0.94;
  const cradleH = 0.095 * S;
  const cradleD = jawD * 0.90;
  const cradleBaseY = plinthH - 0.012 * S;
  const cradleTopY = cradleBaseY + cradleH;
  const hingeY = cradleTopY + 0.088 * S;
  const hingeZ = -jawD * 0.36;
  const jawSpanZ = jawD * 0.76;
  const upperH = 0.185 * S;
  const upperTopY = upperH + 0.038 * S;

  const L = strictLayout({
    S, jawW, jawD, plinthW, plinthH, plinthD,
    cradleW, cradleH, cradleD, cradleBaseY, cradleTopY,
    hingeY, hingeZ, jawSpanZ, upperH, upperTopY
  });

  const matStone = makeMat('mat_jaw_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBone = makeMat('mat_jaw_bone', 'primary_surface', {
    color: pal.bone, roughness: 0.62, metalness: 0.03,
    microTexture: true, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
  });
  const matFang = makeMat('mat_jaw_fang', 'secondary_trim', {
    color: pal.fang, roughness: 0.22, metalness: 0.06,
    aoBottom: 0.86, aoTop: 1.04
  });
  const matGum = makeMat('mat_jaw_gum', 'organic_skin', {
    color: pal.gum, roughness: 0.50, metalness: 0.04,
    microTexture: true, microKind: 'hide_wrinkle'
  });
  const matIron = makeMat('mat_jaw_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_jaw_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_jaw_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fossil_ivory;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_jaw_stone) matByName.mat_jaw_stone.color.set(p.stone);
    if (matByName.mat_jaw_bone) matByName.mat_jaw_bone.color.set(p.bone);
    if (matByName.mat_jaw_fang) matByName.mat_jaw_fang.color.set(p.fang);
    if (matByName.mat_jaw_gum) matByName.mat_jaw_gum.color.set(p.gum);
    if (matByName.mat_jaw_iron) matByName.mat_jaw_iron.color.set(p.iron);
    if (matByName.mat_jaw_brass) matByName.mat_jaw_brass.color.set(p.brass);
    if (matByName.mat_jaw_rune) {
      matByName.mat_jaw_rune.color.set(rColor);
      setDayEmissive(matByName.mat_jaw_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_jaw_rune, rColor, 1.35);
    }
  });

  // 1. Stone Plinth & Recessed Iron Cradle (Base)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, 2.4, 0.94));
  const plinthMesh = markNamedPart(makeMesh('jaw_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cradleGeo = makeRecessedPanel(L.cradleW, L.cradleH, L.cradleD, 0.052 * S, L.cradleH * 0.68, 0.014 * S, { upAxis: '+y' });
  const cradleMesh = markNamedPart(makeMesh('jaw_iron_cradle', cradleGeo, matIron));
  cradleMesh.position.set(0, L.cradleBaseY + L.cradleH * 0.5, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH * 0.88, 0.068 * S, 0.010 * S, 1, 2.8));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`plinth_bracket_${tag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.plinthW * 0.485), L.plinthH * 0.46, sz * (L.plinthD * 0.485));
      animGroup.add(corner);

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthW * 0.495), L.plinthH * 0.72, sz * (L.plinthD * 0.502));
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const frontBossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0.042 * S], [0.075 * S, 0.042 * S], [0.055 * S, -0.042 * S], [0, -0.062 * S], [-0.055 * S, -0.042 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const frontBoss = markNamedPart(makeMesh('plinth_rune_boss', frontBossGeo, matBrass));
  frontBoss.position.set(0, L.plinthH * 0.58, L.plinthD * 0.495);
  animGroup.add(frontBoss);
  frontBossGeo.dispose();

  const frontGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const frontGem = markNamedPart(makeMesh('plinth_rune_gem', frontGemGeo, matRune, false));
  frontGem.position.set(0, L.plinthH * 0.58, L.plinthD * 0.514);
  animGroup.add(frontGem);
  frontGemGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_jaw_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6D6BA';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APEX CARNIVORE', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaqueDecal, [0.24 * S, 0.060 * S], {
    face: '+z',
    offsetUV: [0, -0.036 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Hinge Yoke & Stanchions (Back 3/4 Detail)
  const rearYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW * 0.84, 0.072 * S, 0.095 * S, 0.014 * S, 2, 2.6));
  const rearYoke = markNamedPart(makeMesh('jaw_rear_yoke', rearYokeGeo, matIron));
  rearYoke.position.set(0, L.cradleTopY + 0.022 * S, L.hingeZ - 0.025 * S);
  animGroup.add(rearYoke);
  rearYokeGeo.dispose();

  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.125 * S, 0.078 * S, 0.012 * S, 1, 2.8));
  const rBolt = 0.022 * S;
  const boltGeo = makeLatheProfile([
    [0, -0.026 * S], [rBolt, -0.026 * S], [rBolt * 1.15, -0.012 * S],
    [rBolt * 1.15, 0.012 * S], [rBolt * 0.78, 0.026 * S], [0, 0.026 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const stanchion = markNamedPart(makeMesh(`hinge_stanchion_${tag}`, stanchionGeo, matIron));
    stanchion.position.set(sx * (L.jawW * 0.40), L.cradleTopY + 0.052 * S, L.hingeZ);
    animGroup.add(stanchion);

    const bolt = makeMesh(`hinge_axle_bolt_${tag}`, boltGeo, matBrass);
    bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bolt.position.set(sx * (L.jawW * 0.435), L.hingeY, L.hingeZ);
    animGroup.add(bolt);
  }
  stanchionGeo.dispose();
  boltGeo.dispose();

  // 2. Lower Mandible (Static on Cradle)
  const rJawTube = 0.044 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const mandPts = [
      [sx * L.jawW * 0.36, L.hingeY - 0.018 * S, L.hingeZ + 0.01 * S],
      [sx * L.jawW * 0.33, L.cradleTopY + 0.028 * S, L.hingeZ + L.jawSpanZ * 0.26],
      [sx * L.jawW * 0.26, L.cradleTopY + 0.024 * S, L.hingeZ + L.jawSpanZ * 0.56],
      [sx * L.jawW * 0.16, L.cradleTopY + 0.032 * S, L.hingeZ + L.jawSpanZ * 0.80],
      [sx * L.jawW * 0.04, L.cradleTopY + 0.038 * S, L.hingeZ + L.jawSpanZ * 0.91]
    ];
    const mandGeo = makeTaperedTube(mandPts, [rJawTube * 1.15, rJawTube * 1.05, rJawTube * 0.96, rJawTube * 0.88, rJawTube * 0.82], 14, 10, {
      profile: 'round', aspect: 1.25, normalHint: [0, 1, 0]
    });
    const mandMesh = markNamedPart(makeMesh(`lower_mandible_${tag}`, mandGeo, matBone));
    animGroup.add(mandMesh);
    mandGeo.dispose();
  }

  const chinGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.55, scaleY: 0.78, scaleZ: 0.95, seed: 11
  });
  const chinMesh = markNamedPart(makeMesh('lower_jaw_chin', chinGeo, matBone));
  chinMesh.position.set(0, L.cradleTopY + 0.036 * S, L.hingeZ + L.jawSpanZ * 0.90);
  animGroup.add(chinMesh);
  chinGeo.dispose();

  const lowerGumPts = [
    [-L.jawW * 0.29, L.cradleTopY + 0.044 * S, L.hingeZ + L.jawSpanZ * 0.24],
    [-L.jawW * 0.24, L.cradleTopY + 0.046 * S, L.hingeZ + L.jawSpanZ * 0.56],
    [-L.jawW * 0.14, L.cradleTopY + 0.052 * S, L.hingeZ + L.jawSpanZ * 0.81],
    [0, L.cradleTopY + 0.056 * S, L.hingeZ + L.jawSpanZ * 0.89],
    [L.jawW * 0.14, L.cradleTopY + 0.052 * S, L.hingeZ + L.jawSpanZ * 0.81],
    [L.jawW * 0.24, L.cradleTopY + 0.046 * S, L.hingeZ + L.jawSpanZ * 0.56],
    [L.jawW * 0.29, L.cradleTopY + 0.044 * S, L.hingeZ + L.jawSpanZ * 0.24]
  ];
  const lowerGumGeo = makeTaperedTube(lowerGumPts, 0.024 * S, 16, 8, { profile: 'round', aspect: 0.78, normalHint: [0, 1, 0] });
  const lowerGum = markNamedPart(makeMesh('lower_gum_ridge', lowerGumGeo, matGum));
  animGroup.add(lowerGum);
  lowerGumGeo.dispose();

  // Lower Canines, Incisors & Carnassial Molars
  const rLowerFang = 0.022 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lfPts = [
      [sx * L.jawW * 0.145, L.cradleTopY + 0.036 * S, L.hingeZ + L.jawSpanZ * 0.78],
      [sx * L.jawW * 0.148, L.cradleTopY + 0.082 * S, L.hingeZ + L.jawSpanZ * 0.79],
      [sx * L.jawW * 0.136, L.cradleTopY + 0.128 * S, L.hingeZ + L.jawSpanZ * 0.76]
    ];
    const lfGeo = makeTaperedTube(lfPts, [rLowerFang, rLowerFang * 0.62, 0.0025 * S], 10, 8, { profile: 'round' });
    const lfMesh = markNamedPart(makeMesh(`lower_fang_${tag}`, lfGeo, matFang));
    animGroup.add(lfMesh);
    lfGeo.dispose();
  }

  const rIncisor = 0.011 * S;
  const incisorGeo = makeLatheProfile([
    [0, 0], [rIncisor, 0.004 * S], [rIncisor * 0.85, 0.022 * S], [rIncisor * 0.25, 0.048 * S], [0, 0.052 * S]
  ], 8);
  for (const [idx, ix] of [-0.075, -0.026, 0.026, 0.075].entries()) {
    const tooth = makeMesh(`lower_incisor_${idx + 1}`, incisorGeo, matFang);
    const zCurve = Math.abs(ix) > 0.05 ? 0.86 : 0.89;
    tooth.position.set(ix * L.jawW, L.cradleTopY + 0.042 * S, L.hingeZ + L.jawSpanZ * zCurve);
    tooth.rotation.x = 0.14 + (rand() - 0.5) * 0.06;
    animGroup.add(tooth);
  }

  const rMolar = 0.016 * S;
  const molarGeo = makeLatheProfile([
    [0, 0], [rMolar, 0.004 * S], [rMolar * 0.90, 0.026 * S], [rMolar * 0.35, 0.054 * S], [0, 0.060 * S]
  ], 7, [0.75, 1.0, 1.32]);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [mIdx, mf] of [0.34, 0.49, 0.63].entries()) {
      const mx = sx * L.jawW * (0.31 - mf * 0.14);
      const mz = L.hingeZ + L.jawSpanZ * mf;
      const molar = makeMesh(`lower_molar_${tag}_${mIdx + 1}`, molarGeo, matFang);
      molar.position.set(mx, L.cradleTopY + 0.036 * S, mz);
      molar.rotation.z = -sx * 0.08;
      animGroup.add(molar);
    }
  }

  // Optional Iron Bindings & Interior Arcane Core (Structure Knob)
  if (hasIronBindings) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cradleTopY + 0.022 * S, 0.04 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
    const coreMesh = markNamedPart(makeMesh('jaw_arcane_core', coreGeo, matRune, false));
    coreMesh.scale.set(0.88, 1.25, 0.88);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    for (const [ci, ang] of [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].entries()) {
      const pA = [Math.cos(ang) * 0.075 * S, L.cradleBaseY + 0.035 * S, 0.04 * S + Math.sin(ang) * 0.075 * S];
      const pB = [Math.cos(ang) * 0.048 * S, L.cradleTopY + 0.042 * S, 0.04 * S + Math.sin(ang) * 0.048 * S];
      makeStrutBetween(`core_claw_${ci + 1}`, pA, pB, [0.014 * S, 0.008 * S], matIron, {
        embed: 0.012 * S, radialSeg: 7, parent: animGroup
      });
    }

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `rear_tension_strut_${tag}`,
        [sx * L.plinthW * 0.42, L.plinthH * 0.72, -L.plinthD * 0.44],
        [sx * L.jawW * 0.38, L.hingeY - 0.01 * S, L.hingeZ - 0.01 * S],
        [0.016 * S, 0.014 * S],
        matIron,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 3. Articulated Upper Maxilla & Hero Saber Fangs (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const condyleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.078 * S, 0.088 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const condyle = markNamedPart(makeMesh(`upper_condyle_${tag}`, condyleGeo, matBone));
    condyle.position.set(sx * L.jawW * 0.365, 0.018 * S, 0.012 * S);
    lidOffset.add(condyle);

    const maxPts = [
      [sx * L.jawW * 0.36, 0.018 * S, 0.01 * S],
      [sx * L.jawW * 0.33, 0.048 * S, L.jawSpanZ * 0.30],
      [sx * L.jawW * 0.27, 0.044 * S, L.jawSpanZ * 0.62],
      [sx * L.jawW * 0.18, 0.036 * S, L.jawSpanZ * 0.86],
      [sx * L.jawW * 0.04, 0.032 * S, L.jawSpanZ * 0.98]
    ];
    const maxGeo = makeTaperedTube(maxPts, [0.050 * S, 0.056 * S, 0.052 * S, 0.044 * S, 0.038 * S], 14, 10, {
      profile: 'round', aspect: 1.18, normalHint: [0, 1, 0]
    });
    const maxMesh = markNamedPart(makeMesh(`upper_maxilla_${tag}`, maxGeo, matBone));
    lidOffset.add(maxMesh);
    maxGeo.dispose();

    // Sculpted Brow / Zygomatic Crest
    const browPts = [
      [sx * L.jawW * 0.32, 0.088 * S, L.jawSpanZ * 0.08],
      [sx * L.jawW * 0.26, 0.148 * S, L.jawSpanZ * 0.32],
      [sx * L.jawW * 0.16, 0.128 * S, L.jawSpanZ * 0.62]
    ];
    const browGeo = makeTaperedTube(browPts, [0.026 * S, 0.034 * S, 0.018 * S], 10, 8, { profile: 'round' });
    const browMesh = makeMesh(`upper_brow_crest_${tag}`, browGeo, matBone);
    lidOffset.add(browMesh);
    browGeo.dispose();

    // Flared Nostril Recess
    const nostrilGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.72, scaleY: 0.85, scaleZ: 1.45, seed: 5 });
    const nostril = makeMesh(`upper_nostril_${tag}`, nostrilGeo, matGum);
    nostril.position.set(sx * L.jawW * 0.088, 0.092 * S, L.jawSpanZ * 0.84);
    nostril.rotation.y = sx * 0.24;
    lidOffset.add(nostril);
    nostrilGeo.dispose();
  }
  condyleGeo.dispose();

  // Snout Bridge Dome & Sagittal Ridge
  const snoutGeo = makeSmoothBlob(L.jawW * 0.34, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 0.96, scaleY: 0.56, scaleZ: 1.42, seed: 19
  });
  const snoutMesh = markNamedPart(makeMesh('upper_snout_bridge', snoutGeo, matBone));
  snoutMesh.position.set(0, 0.098 * S, L.jawSpanZ * 0.48);
  lidOffset.add(snoutMesh);
  snoutGeo.dispose();

  const crestPts = [
    [0, 0.118 * S, L.jawSpanZ * 0.02],
    [0, 0.188 * S, L.jawSpanZ * 0.26],
    [0, 0.168 * S, L.jawSpanZ * 0.56],
    [0, 0.105 * S, L.jawSpanZ * 0.84]
  ];
  const crestGeo = makeTaperedTube(crestPts, [0.024 * S, 0.034 * S, 0.026 * S, 0.014 * S], 12, 8, {
    profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0]
  });
  const crestMesh = markNamedPart(makeMesh('upper_sagittal_crest', crestGeo, matBone));
  lidOffset.add(crestMesh);
  crestGeo.dispose();

  const upperGumPts = [
    [-L.jawW * 0.30, 0.022 * S, L.jawSpanZ * 0.26],
    [-L.jawW * 0.25, 0.020 * S, L.jawSpanZ * 0.58],
    [-L.jawW * 0.16, 0.016 * S, L.jawSpanZ * 0.84],
    [0, 0.014 * S, L.jawSpanZ * 0.94],
    [L.jawW * 0.16, 0.016 * S, L.jawSpanZ * 0.84],
    [L.jawW * 0.25, 0.020 * S, L.jawSpanZ * 0.58],
    [L.jawW * 0.30, 0.022 * S, L.jawSpanZ * 0.26]
  ];
  const upperGumGeo = makeTaperedTube(upperGumPts, 0.024 * S, 16, 8, { profile: 'round', aspect: 0.78, normalHint: [0, 1, 0] });
  const upperGum = makeMesh('upper_gum_ridge', upperGumGeo, matGum);
  lidOffset.add(upperGum);
  upperGumGeo.dispose();

  // Hero Upper Saber Fangs, Upper Incisors & Carnassials
  const rHeroFang = 0.030 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ufPts = [
      [sx * L.jawW * 0.215, 0.026 * S, L.jawSpanZ * 0.78],
      [sx * L.jawW * 0.224, -0.052 * S, L.jawSpanZ * 0.80],
      [sx * L.jawW * 0.220, -0.122 * S, L.jawSpanZ * 0.78],
      [sx * L.jawW * 0.208, -0.172 * S, L.jawSpanZ * 0.74]
    ];
    const ufGeo = makeTaperedTube(ufPts, [rHeroFang, rHeroFang * 0.76, rHeroFang * 0.42, 0.003 * S], 12, 9, {
      profile: 'round', aspect: 1.22, normalHint: [0, 0, 1]
    });
    const ufMesh = markNamedPart(makeMesh(`upper_saber_fang_${tag}`, ufGeo, matFang));
    lidOffset.add(ufMesh);
    ufGeo.dispose();
  }

  for (const [idx, ix] of [-0.105, -0.036, 0.036, 0.105].entries()) {
    const tooth = makeMesh(`upper_incisor_${idx + 1}`, incisorGeo, matFang);
    const zCurve = Math.abs(ix) > 0.06 ? 0.90 : 0.94;
    tooth.position.set(ix * L.jawW, 0.020 * S, L.jawSpanZ * zCurve);
    tooth.rotation.x = Math.PI - 0.12 + (rand() - 0.5) * 0.06;
    lidOffset.add(tooth);
  }
  incisorGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [mIdx, mf] of [0.30, 0.45, 0.60].entries()) {
      const mx = sx * L.jawW * (0.33 - mf * 0.15);
      const mz = L.jawSpanZ * mf;
      const molar = makeMesh(`upper_molar_${tag}_${mIdx + 1}`, molarGeo, matFang);
      molar.position.set(mx, 0.024 * S, mz);
      molar.rotation.x = Math.PI;
      molar.rotation.z = sx * 0.08;
      lidOffset.add(molar);
    }
  }
  molarGeo.dispose();

  if (hasIronBindings) {
    const muzzlePts = [
      [-L.jawW * 0.285, 0.034 * S, L.jawSpanZ * 0.56],
      [-L.jawW * 0.245, 0.132 * S, L.jawSpanZ * 0.54],
      [0, 0.186 * S, L.jawSpanZ * 0.53],
      [L.jawW * 0.245, 0.132 * S, L.jawSpanZ * 0.54],
      [L.jawW * 0.285, 0.034 * S, L.jawSpanZ * 0.56]
    ];
    const muzzleGeo = makeTaperedTube(muzzlePts, 0.018 * S, 14, 8, {
      profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1]
    });
    const muzzleMesh = markNamedPart(makeMesh('upper_iron_muzzle_band', muzzleGeo, matIron));
    lidOffset.add(muzzleMesh);
    muzzleGeo.dispose();

    const cheekPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.16 * S, 0.007 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const plate = makeMesh(`upper_cheek_plate_${tag}`, cheekPlateGeo, matBrass);
      plate.position.set(sx * L.jawW * 0.345, 0.056 * S, L.jawSpanZ * 0.24);
      plate.rotation.y = -sx * 0.14;
      lidOffset.add(plate);
    }
    cheekPlateGeo.dispose();
  }

  // 4. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cradleTopY + 0.032 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.upperTopY, L.jawSpanZ * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('mouth_fx', lidOffset, [0, -0.02 * S, L.jawSpanZ * 0.78], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_jaw_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_jaw_upper',
    type: 'box',
    parentNode: lidOffset,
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