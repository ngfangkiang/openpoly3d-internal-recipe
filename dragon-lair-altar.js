// Asset: dragon_lair_altar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stepped basalt dragon shrine with horned totem arch, flanking claw braziers, and dragon-heart reliquary.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'dragon_lair_altar',
  name: 'Dragon Lair Altar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_shrine', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'dragon', 'altar', 'shrine', 'fantasy', 'lair', 'arcane', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front-center altar tabletop surface for placing relics, tomes, or sacrificial offerings',
    slot_1: 'Left ritual brazier focal point for flame VFX or magical embers',
    slot_2: 'Right ritual brazier focal point for flame VFX or magical embers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_ember',
      options: ['obsidian_ember', 'gilded_wyrm', 'frost_drake']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    hasDragonBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBackTotem: {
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
      label: 'Obsidian Ember Altar',
      values: {
        colorway: 'obsidian_ember',
        accentColor: '',
        altarWidth: 1.56,
        hasDragonBraziers: true,
        hasBackTotem: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Frost Shrine',
      values: {
        colorway: 'frost_drake',
        accentColor: '',
        altarWidth: 1.20,
        hasDragonBraziers: false,
        hasBackTotem: false,
        nightMode: false,
        scale: 0.78
      }
    },
    grand_max: {
      label: 'Grand Gilded Wyrm Altar',
      values: {
        colorway: 'gilded_wyrm',
        accentColor: '',
        altarWidth: 1.95,
        hasDragonBraziers: true,
        hasBackTotem: true,
        nightMode: false,
        scale: 1.28
      }
    },
    night_or_state: {
      label: 'Awakened Ritual Night',
      values: {
        colorway: 'obsidian_ember',
        accentColor: '#FF5E1A',
        altarWidth: 1.60,
        hasDragonBraziers: true,
        hasBackTotem: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Horned Stele Sanctuary',
      values: {
        colorway: 'gilded_wyrm',
        accentColor: '#00E5FF',
        altarWidth: 1.45,
        hasDragonBraziers: false,
        hasBackTotem: true,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'dragon_hoard_chest',
    'obsidian_rune_pillar',
    'draconic_wall_brazier',
    'wyrmfire_relic_orb'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_ember', 'gilded_wyrm', 'frost_drake'], 'obsidian_ember');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarWidth = clamp(options.altarWidth, 1.20, 1.95, 1.56);
  const hasDragonBraziers = options.hasDragonBraziers !== undefined ? Boolean(options.hasDragonBraziers) : true;
  const hasBackTotem = options.hasBackTotem !== undefined ? Boolean(options.hasBackTotem) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarWidth, hasDragonBraziers, hasBackTotem, nightMode, scale: scaleVal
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
    obsidian_ember: {
      stone: '#484E59',
      slab: '#383E48',
      bronze: '#D49A45',
      iron: '#2E343D',
      horn: '#DFD2BC',
      cloth: '#8F2632',
      ember: '#FF6B2B'
    },
    gilded_wyrm: {
      stone: '#5E5852',
      slab: '#4A433D',
      bronze: '#E6B64E',
      iron: '#3A3532',
      horn: '#EDE3CF',
      cloth: '#2C4E7E',
      ember: '#FFB732'
    },
    frost_drake: {
      stone: '#5E6C7A',
      slab: '#495664',
      bronze: '#9BB4C9',
      iron: '#323E4A',
      horn: '#E4EEF5',
      cloth: '#3A4E7A',
      ember: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.4);
  const altarW = altarWidth * S;
  const daisLowerH = 0.12 * S;
  const daisUpperH = 0.11 * S;
  const daisTopY = daisLowerH + daisUpperH;
  const daisLowerW = altarW + (hasDragonBraziers ? 0.96 * S : 0.44 * S);
  const daisLowerD = 1.44 * S;
  const daisUpperW = altarW + 0.24 * S;
  const daisUpperD = 1.06 * S;
  const pedW = altarW * 0.72;
  const pedH = 0.64 * S;
  const pedD = 0.62 * S;
  const corniceH = 0.075 * S;
  const tableW = altarW;
  const tableH = 0.13 * S;
  const tableD = 0.78 * S;
  const tableTopY = daisTopY + pedH + corniceH + tableH;
  const rOrb = 0.125 * S;
  const cradleH = 0.18 * S;
  const orbY = tableTopY + cradleH + rOrb * 0.78;
  const rBrazier = 0.18 * S;
  const brazierX = daisUpperW * 0.5 + rBrazier + 0.08 * S;
  const brazierZ = 0.10 * S;
  const brazierH = 0.66 * S;
  const brazierDishY = daisLowerH + brazierH;
  const totemZ = -pedD * 0.5 - 0.16 * S;
  const totemH = 1.48 * S;
  const rRivet = 0.013 * S;
  const rCandle = 0.026 * S;
  const rScroll = 0.024 * S;

  const L = strictLayout({
    S, smooth, altarW,
    daisLowerH, daisUpperH, daisTopY,
    daisLowerW, daisLowerD, daisUpperW, daisUpperD,
    pedW, pedH, pedD, corniceH,
    tableW, tableH, tableD, tableTopY,
    rOrb, cradleH, orbY,
    rBrazier, brazierX, brazierZ, brazierH, brazierDishY,
    totemZ, totemH, rRivet, rCandle, rScroll
  });

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matSlab = makeMat('mat_altar_slab', 'primary_surface', {
    color: pal.slab, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBronze = makeMat('mat_altar_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_altar_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matHorn = makeMat('mat_altar_horn', 'organic_skin', {
    color: pal.horn, roughness: 0.48, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone'
  });
  const matCloth = makeMat('mat_altar_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matEmber = makeMat('mat_altar_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.15,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_slab) matByName.mat_altar_slab.color.set(p.slab);
    if (matByName.mat_altar_bronze) matByName.mat_altar_bronze.color.set(p.bronze);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_horn) matByName.mat_altar_horn.color.set(p.horn);
    if (matByName.mat_altar_cloth) matByName.mat_altar_cloth.color.set(p.cloth);
    if (matByName.mat_altar_ember) {
      matByName.mat_altar_ember.color.set(eHex);
      setDayEmissive(matByName.mat_altar_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_altar_ember, eHex, 1.45);
    }
  });

  const makeOctPts = (hw, hd, ch) => [
    [-hw + ch, -hd], [hw - ch, -hd],
    [hw, -hd + ch], [hw, hd - ch],
    [hw - ch, hd], [-hw + ch, hd],
    [-hw, hd - ch], [-hw, -hd + ch]
  ];

  const daisLowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.daisLowerW * 0.5, L.daisLowerD * 0.5, 0.22 * S),
    L.daisLowerH, 0.018 * S, { axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2 }
  ));
  const daisLowerMesh = markNamedPart(makeMesh('altar_dais_lower', daisLowerGeo, matStone));
  daisLowerMesh.position.set(0, L.daisLowerH * 0.5, 0);
  animGroup.add(daisLowerMesh);
  daisLowerGeo.dispose();

  const daisUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.daisUpperW * 0.5, L.daisUpperD * 0.5, 0.16 * S),
    L.daisUpperH + 0.012 * S, 0.016 * S, { axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2 }
  ));
  const daisUpperMesh = markNamedPart(makeMesh('altar_dais_upper', daisUpperGeo, matSlab));
  daisUpperMesh.position.set(0, L.daisLowerH + (L.daisUpperH - 0.012 * S) * 0.5, 0);
  animGroup.add(daisUpperMesh);
  daisUpperGeo.dispose();

  const stepLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.92, L.daisLowerH * 0.86, 0.20 * S, 0.016 * S, 2, L.smooth));
  const stepLower = makeMesh('altar_step_lower', stepLowerGeo, matStone);
  stepLower.position.set(0, L.daisLowerH * 0.43, L.daisLowerD * 0.5 + 0.08 * S);
  animGroup.add(stepLower);
  stepLowerGeo.dispose();

  const stepUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.78, L.daisUpperH * 0.92, 0.19 * S, 0.014 * S, 2, L.smooth));
  const stepUpper = makeMesh('altar_step_upper', stepUpperGeo, matSlab);
  stepUpper.position.set(0, L.daisLowerH + L.daisUpperH * 0.46, L.daisUpperD * 0.5 + 0.075 * S);
  animGroup.add(stepUpper);
  stepUpperGeo.dispose();

  const rearButtressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.62, L.daisUpperH + 0.16 * S, 0.18 * S, 0.018 * S, 2, L.smooth, 0.86));
  const rearButtress = makeMesh('altar_rear_buttress', rearButtressGeo, matStone);
  rearButtress.position.set(0, L.daisLowerH + (L.daisUpperH + 0.16 * S) * 0.5 - 0.01 * S, -L.daisUpperD * 0.5 - 0.04 * S);
  animGroup.add(rearButtress);
  rearButtressGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH + 0.02 * S, L.pedD, 0.026 * S, 2, L.smooth, 0.90));
  const pedMesh = markNamedPart(makeMesh('altar_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.daisTopY + L.pedH * 0.5 - 0.01 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const frontRecessGeo = makeRecessedPanel(L.pedW * 0.52, L.pedH * 0.62, 0.07 * S, 0.036 * S, 0.042 * S, 0.010 * S, { upAxis: '+z' });
  const frontRecess = markNamedPart(makeMesh('altar_front_niche', frontRecessGeo, matSlab));
  frontRecess.position.set(0, L.daisTopY + L.pedH * 0.52, L.pedD * 0.5 - 0.012 * S);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  const backRecessGeo = makeRecessedPanel(L.pedW * 0.50, L.pedH * 0.58, 0.07 * S, 0.036 * S, 0.042 * S, 0.010 * S, { upAxis: '-z' });
  const backRecess = markNamedPart(makeMesh('altar_back_niche', backRecessGeo, matSlab));
  backRecess.position.set(0, L.daisTopY + L.pedH * 0.52, -L.pedD * 0.5 + 0.012 * S);
  animGroup.add(backRecess);
  backRecessGeo.dispose();

  const runeBarGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.pedW * 0.30, 0.034 * S, 0.022 * S, 0.006 * S, 1, 2.8)));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const runeBar = makeMesh(`altar_niche_rune_${tag}`, runeBarGeo, matEmber, false);
    runeBar.position.set(0, L.daisTopY + L.pedH * 0.52, sz * (L.pedD * 0.5 + 0.002 * S));
    animGroup.add(runeBar);
  }
  runeBarGeo.dispose();

  const pilasterPts = [
    [-0.08 * S, 0], [0.095 * S, 0], [0.082 * S, L.pedH * 0.35],
    [0.105 * S, L.pedH * 0.78], [0.12 * S, L.pedH], [-0.08 * S, L.pedH]
  ];
  const pilasterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pilasterPts, L.pedD * 0.84, 0.014 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.14 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const pil = markNamedPart(makeMesh(`altar_pilaster_${sx > 0 ? 'l' : 'r'}`, pilasterGeo, matSlab));
    pil.position.set(sx * (L.pedW * 0.5 - 0.02 * S), L.daisTopY - 0.01 * S, 0);
    if (sx < 0) pil.rotation.y = Math.PI;
    animGroup.add(pil);

    for (const sz of [-1, 1]) {
      const brk = makeMesh(`altar_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      brk.position.set(sx * (L.pedW * 0.5 + 0.055 * S), L.daisTopY + L.pedH * 0.84, sz * (L.pedD * 0.42));
      animGroup.add(brk);

      const riv = makeMesh(`altar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBronze);
      riv.position.set(sx * (L.pedW * 0.5 + 0.082 * S), L.daisTopY + L.pedH * 0.84, sz * (L.pedD * 0.445));
      animGroup.add(riv);
    }
  }
  pilasterGeo.dispose();
  bracketGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 0.90, L.corniceH + 0.016 * S, L.tableD * 0.88, 0.018 * S, 2, L.smooth, 1.08));
  const corniceMesh = markNamedPart(makeMesh('altar_cornice', corniceGeo, matBronze));
  corniceMesh.position.set(0, L.daisTopY + L.pedH + L.corniceH * 0.5 - 0.008 * S, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const tableGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.tableH + 0.012 * S, L.tableD, 0.026 * S, 2, L.smooth, 1.05));
  const tableMesh = markNamedPart(makeMesh('altar_tabletop', tableGeo, matSlab));
  tableMesh.position.set(0, L.tableTopY - L.tableH * 0.5 - 0.006 * S, 0);
  animGroup.add(tableMesh);
  tableGeo.dispose();

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.tableH + 0.022 * S, 0.12 * S, 0.016 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`altar_table_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBronze);
      cap.position.set(sx * (L.tableW * 0.5 - 0.042 * S), L.tableTopY - L.tableH * 0.5, sz * (L.tableD * 0.5 - 0.042 * S));
      animGroup.add(cap);

      const capRivet = makeMesh(`altar_cap_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      capRivet.position.set(sx * (L.tableW * 0.5 - 0.042 * S), L.tableTopY + 0.011 * S, sz * (L.tableD * 0.5 - 0.042 * S));
      animGroup.add(capRivet);
    }
  }
  cornerCapGeo.dispose();

  const runnerW = L.pedW * 0.34;
  const runnerTopGeo = makeRoundedBox(runnerW, 0.016 * S, L.tableD + 0.024 * S, 0.006 * S, 1, 2.6);
  const runnerTop = markNamedPart(makeMesh('altar_runner_top', runnerTopGeo, matCloth));
  runnerTop.position.set(0, L.tableTopY + 0.005 * S, 0);
  animGroup.add(runnerTop);
  runnerTopGeo.dispose();

  const drapeH = L.pedH * 0.62;
  const drapeGeo = makeSubdividedSheet(runnerW, drapeH, 0.016 * S, {
    segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.90,
    curveZ: 0.018 * S, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
  });
  const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(runnerW * 0.94, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const drape = makeMesh(`altar_runner_${tag}`, drapeGeo, matCloth);
    drape.position.set(0, L.tableTopY + 0.004 * S, sz * (L.tableD * 0.5 + 0.006 * S));
    if (sz < 0) drape.rotation.y = Math.PI;
    animGroup.add(drape);

    const hem = makeMesh(`altar_runner_hem_${tag}`, hemBarGeo, matBronze);
    hem.position.set(0, L.tableTopY - drapeH + 0.008 * S, sz * (L.tableD * 0.5 + 0.022 * S));
    animGroup.add(hem);
  }
  drapeGeo.dispose();
  hemBarGeo.dispose();

  const matRuneSeal = makeCanvasDecal('mat_altar_rune_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.45;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B64E';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = emberHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.42, cy + Math.sin(a) * rOuter * 0.42);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.94, cy + Math.sin(a) * rOuter * 0.94);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = emberHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('altar_table_rune_seal', tableMesh, matRuneSeal, [L.tableD * 0.68, L.tableD * 0.68], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.014 * S,
    parent: animGroup
  });

  const reliquaryBaseGeo = makeLatheProfile([
    [0, 0],
    [0.16 * S, 0],
    [0.145 * S, 0.036 * S],
    [0.095 * S, 0.072 * S],
    [0.125 * S, 0.135 * S],
    [0.142 * S, L.cradleH],
    [0.095 * S, L.cradleH],
    [0.065 * S, 0.12 * S],
    [0, 0.12 * S]
  ], 18);
  const reliquaryBase = markNamedPart(makeMesh('altar_reliquary_base', reliquaryBaseGeo, matBronze));
  reliquaryBase.position.set(0, L.tableTopY - 0.008 * S, -0.02 * S);
  animGroup.add(reliquaryBase);
  reliquaryBaseGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const clawPts = [
      [ca * 0.105 * S, L.tableTopY + L.cradleH * 0.72, -0.02 * S + sa * 0.105 * S],
      [ca * 0.165 * S, L.tableTopY + L.cradleH + 0.065 * S, -0.02 * S + sa * 0.165 * S],
      [ca * 0.155 * S, L.orbY + 0.045 * S, -0.02 * S + sa * 0.155 * S],
      [ca * 0.108 * S, L.orbY + 0.095 * S, -0.02 * S + sa * 0.108 * S]
    ];
    const clawGeo = makeTaperedTube(clawPts, [0.024 * S, 0.020 * S, 0.014 * S, 0.005 * S], 12, 8);
    const claw = makeMesh(`altar_dragon_claw_${i + 1}`, clawGeo, matBronze);
    animGroup.add(claw);
    clawGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbY, -0.02 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.75 }
  }));

  const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rOrb, 1)));
  const orbMesh = markNamedPart(makeMesh('dragon_heart_orb', orbGeo, matEmber, false));
  orbMesh.userData.allowFloat = true;
  corePivot.add(orbMesh);
  orbGeo.dispose();

  const orbRingGeo = new THREE.TorusGeometry(L.rOrb * 1.38, 0.012 * S, 8, 24);
  const orbRing = makeMesh('dragon_heart_ring', orbRingGeo, matBronze);
  orbRing.rotation.set(Math.PI * 0.36, 0.25, 0.18);
  orbRing.userData.allowFloat = true;
  corePivot.add(orbRing);
  orbRingGeo.dispose();

  const gobletGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.036 * S, 0.018 * S], [0.016 * S, 0.042 * S],
    [0.016 * S, 0.088 * S], [0.052 * S, 0.125 * S], [0.056 * S, 0.168 * S],
    [0.044 * S, 0.168 * S], [0.038 * S, 0.122 * S], [0, 0.112 * S]
  ], 14);
  const goblet = markNamedPart(makeMesh('altar_offering_goblet', gobletGeo, matBronze));
  goblet.position.set(L.tableW * 0.34, L.tableTopY - 0.006 * S, 0.12 * S);
  goblet.rotation.y = (rand() - 0.5) * 0.4;
  animGroup.add(goblet);
  gobletGeo.dispose();

  const candleHeights = [0.13 * S, 0.09 * S];
  const candleOffsets = [[L.tableW * 0.28, -0.14 * S], [L.tableW * 0.36, -0.19 * S]];
  const flameGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0.014 * S], [0.009 * S, 0.034 * S], [0, 0.050 * S]
  ], 10);
  for (let c = 0; c < 2; c++) {
    const ch = candleHeights[c];
    const cGeo = makeLatheProfile([
      [0, 0], [L.rCandle, 0], [L.rCandle * 0.96, ch * 0.85], [L.rCandle * 0.82, ch], [0, ch]
    ], 12);
    const candle = makeMesh(`altar_candle_${c + 1}`, cGeo, matHorn);
    candle.position.set(candleOffsets[c][0], L.tableTopY - 0.005 * S, candleOffsets[c][1]);
    candle.rotation.z = (c === 0 ? 1 : -1) * 0.035;
    animGroup.add(candle);
    cGeo.dispose();

    const flame = makeMesh(`altar_candle_flame_${c + 1}`, flameGeo, matEmber, false);
    flame.position.set(candleOffsets[c][0], L.tableTopY + ch - 0.004 * S, candleOffsets[c][1]);
    animGroup.add(flame);
  }
  flameGeo.dispose();

  const scrollGeo = makeLatheProfile([
    [0, -0.11 * S], [L.rScroll, -0.11 * S], [L.rScroll * 0.92, -0.095 * S],
    [L.rScroll * 0.92, 0.095 * S], [L.rScroll, 0.11 * S], [0, 0.11 * S]
  ], 12);
  const scroll = markNamedPart(makeMesh('altar_ritual_scroll', scrollGeo, matHorn));
  scroll.rotation.set(0, 0.34, Math.PI * 0.5);
  scroll.position.set(-L.tableW * 0.33, L.tableTopY + L.rScroll * 0.84, 0.15 * S);
  animGroup.add(scroll);
  scrollGeo.dispose();

  if (hasDragonBraziers) {
    const brzPedGeo = makeLatheProfile([
      [0, 0], [L.rBrazier * 1.02, 0], [L.rBrazier * 0.92, 0.08 * S],
      [L.rBrazier * 0.56, 0.18 * S], [L.rBrazier * 0.48, 0.44 * S],
      [L.rBrazier * 0.78, 0.52 * S], [L.rBrazier * 0.72, 0.54 * S], [0, 0.54 * S]
    ], 12);
    const brzBowlGeo = makeLatheProfile([
      [0, 0.50 * S], [L.rBrazier * 0.72, 0.52 * S], [L.rBrazier * 1.12, 0.61 * S],
      [L.rBrazier * 1.04, L.brazierH], [L.rBrazier * 0.86, L.brazierH],
      [L.rBrazier * 0.62, 0.57 * S], [0, 0.56 * S]
    ], 14);
    const brzCoalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBrazier * 0.70, {
      wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: 1.0, scaleY: 0.46, scaleZ: 1.0, seed: 19
    })));
    const brzCollarGeo = new THREE.TorusGeometry(L.rBrazier * 0.62, 0.016 * S, 8, 16);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.brazierX;
      const bz = L.brazierZ;

      const bPed = markNamedPart(makeMesh(`brazier_pedestal_${sideTag}`, brzPedGeo, matStone));
      bPed.position.set(bx, L.daisLowerH - 0.01 * S, bz);
      animGroup.add(bPed);

      const bBowl = markNamedPart(makeMesh(`brazier_bowl_${sideTag}`, brzBowlGeo, matIron));
      bBowl.position.set(bx, L.daisLowerH - 0.01 * S, bz);
      animGroup.add(bBowl);

      const bCollar = makeMesh(`brazier_collar_${sideTag}`, brzCollarGeo, matBronze);
      bCollar.rotation.x = Math.PI * 0.5;
      bCollar.position.set(bx, L.daisLowerH + 0.44 * S, bz);
      animGroup.add(bCollar);

      const bCoal = makeMesh(`brazier_embers_${sideTag}`, brzCoalGeo, matEmber, false);
      bCoal.position.set(bx, L.brazierDishY - 0.03 * S, bz);
      animGroup.add(bCoal);

      for (let h = 0; h < 3; h++) {
        const ha = (h / 3) * Math.PI * 2 + (sx > 0 ? 0.3 : -0.3);
        const hPts = [
          [bx + Math.cos(ha) * L.rBrazier * 0.66, L.daisLowerH + 0.48 * S, bz + Math.sin(ha) * L.rBrazier * 0.66],
          [bx + Math.cos(ha) * L.rBrazier * 1.18, L.daisLowerH + 0.62 * S, bz + Math.sin(ha) * L.rBrazier * 1.18],
          [bx + Math.cos(ha) * L.rBrazier * 1.02, L.brazierDishY + 0.14 * S, bz + Math.sin(ha) * L.rBrazier * 1.02]
        ];
        const prongGeo = makeTaperedTube(hPts, [0.026 * S, 0.020 * S, 0.006 * S], 10, 7);
        const prong = makeMesh(`brazier_horn_${sideTag}_${h + 1}`, prongGeo, matHorn);
        animGroup.add(prong);
        prongGeo.dispose();
      }
    }
    brzPedGeo.dispose();
    brzBowlGeo.dispose();
    brzCoalGeo.dispose();
    brzCollarGeo.dispose();
  }

  let totemGroupNodes = [];
  if (hasBackTotem) {
    const steleHalfW = L.pedW * 0.34;
    const stelePts = [
      [-steleHalfW, 0],
      [steleHalfW, 0],
      [steleHalfW * 0.86, L.totemH * 0.56],
      [steleHalfW * 0.54, L.totemH * 0.84],
      [0, L.totemH],
      [-steleHalfW * 0.54, L.totemH * 0.84],
      [-steleHalfW * 0.86, L.totemH * 0.56]
    ];
    const steleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, 0.16 * S, 0.020 * S, {
      axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    const steleMesh = markNamedPart(makeMesh('altar_back_stele', steleGeo, matStone));
    steleMesh.position.set(0, L.daisTopY - 0.02 * S, L.totemZ);
    animGroup.add(steleMesh);
    totemGroupNodes.push(steleMesh);
    steleGeo.dispose();

    const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.totemH * 0.72, 0.068 * S, 0.012 * S, 2, 2.5, 0.72));
    const spineRib = makeMesh('altar_stele_spine_rib', spineRibGeo, matSlab);
    spineRib.position.set(0, L.daisTopY + L.totemH * 0.40, L.totemZ - 0.085 * S);
    animGroup.add(spineRib);
    totemGroupNodes.push(spineRib);
    spineRibGeo.dispose();

    const eyeFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.14 * S], [0.11 * S, 0], [0, -0.14 * S], [-0.11 * S, 0]
    ], 0.042 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    const eyeFrame = markNamedPart(makeMesh('altar_totem_eye_frame', eyeFrameGeo, matBronze));
    eyeFrame.position.set(0, L.daisTopY + L.totemH * 0.68, L.totemZ + 0.082 * S);
    animGroup.add(eyeFrame);
    eyeFrameGeo.dispose();

    const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
    const eyeGem = makeMesh('altar_totem_eye_gem', eyeGemGeo, matEmber, false);
    eyeGem.scale.set(0.75, 1.35, 0.55);
    eyeGem.position.set(0, L.daisTopY + L.totemH * 0.68, L.totemZ + 0.104 * S);
    animGroup.add(eyeGem);
    eyeGemGeo.dispose();

    const hornCollarGeo = new THREE.TorusGeometry(0.072 * S, 0.018 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const hornPts = [
        [sx * steleHalfW * 0.68, L.daisTopY + L.totemH * 0.58, L.totemZ],
        [sx * (steleHalfW + 0.24 * S), L.daisTopY + L.totemH * 0.72, L.totemZ + 0.05 * S],
        [sx * (steleHalfW + 0.36 * S), L.daisTopY + L.totemH * 0.98, L.totemZ + 0.16 * S],
        [sx * (steleHalfW + 0.20 * S), L.daisTopY + L.totemH * 1.18, L.totemZ + 0.26 * S]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.068 * S, 0.054 * S, 0.032 * S, 0.008 * S], 16, 10);
      const horn = markNamedPart(makeMesh(`altar_dragon_horn_${sideTag}`, hornGeo, matHorn));
      animGroup.add(horn);
      totemGroupNodes.push(horn);
      hornGeo.dispose();

      const hCollar = makeMesh(`altar_horn_collar_${sideTag}`, hornCollarGeo, matBronze);
      hCollar.rotation.y = Math.PI * 0.5;
      hCollar.rotation.x = sx * 0.35;
      hCollar.position.set(sx * steleHalfW * 0.78, L.daisTopY + L.totemH * 0.61, L.totemZ);
      animGroup.add(hCollar);

      const chainPts = [
        [sx * (steleHalfW + 0.18 * S), L.daisTopY + L.totemH * 0.70, L.totemZ + 0.04 * S],
        [sx * (L.tableW * 0.44), L.tableTopY + 0.18 * S, -L.tableD * 0.38],
        [sx * (L.tableW * 0.44), L.tableTopY - 0.02 * S, -L.tableD * 0.42]
      ];
      const chainGeo = makeTaperedTube(chainPts, [0.014 * S, 0.012 * S, 0.014 * S], 12, 6);
      const chain = makeMesh(`altar_ritual_chain_${sideTag}`, chainGeo, matIron);
      animGroup.add(chain);
      chainGeo.dispose();
    }
    hornCollarGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.tableTopY, L.tableD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('slot_1', animGroup, [-L.brazierX, hasDragonBraziers ? L.brazierDishY : L.daisTopY, L.brazierZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.brazierX, hasDragonBraziers ? L.brazierDishY : L.daisTopY, L.brazierZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([daisLowerMesh, daisUpperMesh, pedMesh], {
    name: 'col_altar_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tableMesh, {
    name: 'col_altar_tabletop',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasBackTotem && totemGroupNodes.length > 0) {
    addAutoCollider(totemGroupNodes, {
      name: 'col_altar_totem',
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