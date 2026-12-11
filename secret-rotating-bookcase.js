// Asset: secret_rotating_bookcase | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Role: Interactive secret rotating bookcase with pull-book trigger lever, turntable gearworks, and optional stone archway.

export const meta = {
  id: 'secret_rotating_bookcase',
  name: 'Secret Rotating Bookcase',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'secret_door', 'trigger_lever', 'customizable_colorway'],
  sceneTags: ['secret', 'bookcase', 'passage', 'library', 'trigger', 'mechanism', 'mystery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Hidden passage threshold behind the rotating bookcase for relics or FX',
    slot_1: 'Open lower-mid shelf curio slot for placing small props or tomes',
    top_stack: 'Top center of bookcase crown cornice for candles or busts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'manor_mahogany',
      options: ['manor_mahogany', 'arcane_ebony', 'guild_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    hasSecretArchway: {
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
      label: 'Manor Mahogany Passage',
      values: { colorway: 'manor_mahogany', accentColor: '', caseWidth: 1.36, hasSecretArchway: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Study Bookcase',
      values: { colorway: 'guild_oak', accentColor: '', caseWidth: 1.10, hasSecretArchway: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Library Vault',
      values: { colorway: 'manor_mahogany', accentColor: '', caseWidth: 1.65, hasSecretArchway: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arcane Ebony Triggered',
      values: { colorway: 'arcane_ebony', accentColor: '#00E5FF', caseWidth: 1.40, hasSecretArchway: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Open Mechanism',
      values: { colorway: 'arcane_ebony', accentColor: '#FF9E2C', caseWidth: 1.50, hasSecretArchway: false, openAmount: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcane_lectern_pedestal',
    'wall_mounted_brass_sconce',
    'hidden_floor_pressure_plate',
    'antique_library_globe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['manor_mahogany', 'arcane_ebony', 'guild_oak'], 'manor_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 1.10, 1.65, 1.36);
  const hasSecretArchway = options.hasSecretArchway !== undefined ? Boolean(options.hasSecretArchway) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasSecretArchway, openAmount, nightMode, scale: scaleVal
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
    manor_mahogany: {
      wood: '#7A3E26', woodDark: '#4D2516', stone: '#7C818A',
      brass: '#D4A24C', iron: '#3A414A', rune: '#FF9E2C',
      bookA: '#9E2A3B', bookB: '#284B7A', bookC: '#2F6647', bookD: '#7A5430'
    },
    arcane_ebony: {
      wood: '#3E3947', woodDark: '#26222E', stone: '#5F6673',
      brass: '#C9A45C', iron: '#2C313B', rune: '#00E5FF',
      bookA: '#6E2B62', bookB: '#234F7D', bookC: '#2B6E68', bookD: '#4E3B63'
    },
    guild_oak: {
      wood: '#9C6B3F', woodDark: '#6B4624', stone: '#8C8980',
      brass: '#D9AD52', iron: '#434952', rune: '#FF5E3A',
      bookA: '#B53838', bookB: '#2E5E8C', bookC: '#3D784A', bookD: '#8C6239'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.manor_mahogany;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plinthH = 0.055 * S;
  const caseW = caseWidth * S;
  const caseD = 0.40 * S;
  const caseH = 2.02 * S;
  const sideThick = 0.068 * S;
  const backThick = 0.044 * S;
  const baseCabH = 0.28 * S;
  const crownH = 0.115 * S;
  const shelfThick = 0.032 * S;
  const innerW = caseW - sideThick * 2;
  const innerHalfW = innerW * 0.5;
  const shelfD = caseD - backThick - 0.018 * S;
  const shelfCenterZ = (backThick - 0.008 * S) * 0.5;
  const shelfFrontZ = caseD * 0.5 - 0.012 * S;
  const baySpanH = caseH - baseCabH - crownH;
  const bayH = baySpanH / 4;
  const shelfTop0 = baseCabH;
  const shelfTop1 = baseCabH + bayH;
  const shelfTop2 = baseCabH + bayH * 2;
  const shelfTop3 = baseCabH + bayH * 3;
  const rSweep = Math.hypot(caseW * 0.5, caseD * 0.5);
  const jambInnerHalfW = rSweep + 0.024 * S;
  const jambW = 0.19 * S;
  const jambD = 0.48 * S;
  const lintelBotY = plinthH + caseH + 0.024 * S;
  const lintelH = 0.22 * S;
  const archOuterW = (jambInnerHalfW + jambW) * 2;
  const triggerBookX = innerHalfW * 0.34;
  const triggerBookBaseY = shelfTop2;
  const rGear = 0.16 * S;
  const rPivot = 0.034 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, plinthH, caseW, caseD, caseH, sideThick, backThick, baseCabH, crownH,
    shelfThick, innerW, innerHalfW, shelfD, shelfCenterZ, shelfFrontZ,
    bayH, shelfTop0, shelfTop1, shelfTop2, shelfTop3,
    rSweep, jambInnerHalfW, jambW, jambD, lintelBotY, lintelH, archOuterW,
    triggerBookX, triggerBookBaseY, rGear, rPivot, smooth, hasSecretArchway
  });

  const matWood = makeMat('mat_case_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_case_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_case_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBookA = makeMat('mat_book_red', 'cloth_accent', {
    color: pal.bookA, roughness: 0.64, metalness: 0.04, microKind: 'leather'
  });
  const matBookB = makeMat('mat_book_blue', 'cloth_accent', {
    color: pal.bookB, roughness: 0.66, metalness: 0.04, microKind: 'leather'
  });
  const matBookC = makeMat('mat_book_green', 'cloth_accent', {
    color: pal.bookC, roughness: 0.66, metalness: 0.04, microKind: 'leather'
  });
  const matBookD = makeMat('mat_book_brown', 'cloth_accent', {
    color: pal.bookD, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matPages = makeMat('mat_book_pages', 'primary_surface', {
    color: '#EDE3CC', roughness: 0.86, metalness: 0.01
  });
  const matGlass = makeMat('mat_curio_glass', 'glass_clear', {
    color: '#AEE3F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matRune = makeMat('mat_trigger_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.16,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.manor_mahogany;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_case_wood_dark) matByName.mat_case_wood_dark.color.set(p.woodDark);
    if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_case_iron) matByName.mat_case_iron.color.set(p.iron);
    if (matByName.mat_book_red) matByName.mat_book_red.color.set(p.bookA);
    if (matByName.mat_book_blue) matByName.mat_book_blue.color.set(p.bookB);
    if (matByName.mat_book_green) matByName.mat_book_green.color.set(p.bookC);
    if (matByName.mat_book_brown) matByName.mat_book_brown.color.set(p.bookD);
    if (matByName.mat_trigger_rune) {
      matByName.mat_trigger_rune.color.set(rCol);
      setDayEmissive(matByName.mat_trigger_rune, rCol, 0.22);
      setNightEmissive(matByName.mat_trigger_rune, rCol, 1.45);
    }
  });

  // 1. Floor Turntable Plinth & Optional Stone Secret Archway
  const plinthW = L.hasSecretArchway ? L.archOuterW + 0.08 * S : L.caseW + 0.16 * S;
  const plinthD = L.hasSecretArchway ? L.jambD + 0.16 * S : L.caseD + 0.16 * S;
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.plinthH, plinthD, 0.014 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('turntable_plinth', plinthGeo, L.hasSecretArchway ? matStone : matWoodDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bearingLathe = makeLatheProfile([
    [0, 0], [L.rPivot * 2.4, 0], [L.rPivot * 2.4, 0.012 * S],
    [L.rPivot * 1.45, 0.018 * S], [L.rPivot * 1.45, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const floorBearing = markNamedPart(makeMesh('floor_turntable_bearing', bearingLathe, matBrass));
  floorBearing.position.set(0, L.plinthH - 0.008 * S, 0);
  animGroup.add(floorBearing);
  bearingLathe.dispose();

  const trackRadius = Math.min(L.rSweep * 0.72, plinthD * 0.42);
  const trackRingGeo = new THREE.TorusGeometry(trackRadius, 0.009 * S, 8, 28);
  const trackRing = makeMesh('floor_brass_track', trackRingGeo, matBrass);
  trackRing.rotation.x = Math.PI * 0.5;
  trackRing.position.set(0, L.plinthH + 0.002 * S, 0);
  animGroup.add(trackRing);
  trackRingGeo.dispose();

  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  for (const [pi, ang] of [[1, -0.45], [2, 0], [3, 0.45]]) {
    const pip = makeMesh(`floor_rune_pip_${pi}`, pipGeo, matRune, false);
    pip.position.set(Math.sin(ang) * trackRadius, L.plinthH + 0.006 * S, Math.cos(ang) * trackRadius);
    pip.scale.set(1.0, 0.45, 1.0);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  if (L.hasSecretArchway) {
    const pillarH = L.lintelBotY - L.plinthH;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, pillarH, L.jambD, 0.020 * S, 2, L.smooth, 0.96));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW + 0.05 * S, 0.085 * S, L.jambD + 0.05 * S, 0.014 * S, 2, L.smooth));
    const baseBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW + 0.045 * S, 0.14 * S, L.jambD + 0.045 * S, 0.014 * S, 2, L.smooth));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const px = sx * (L.jambInnerHalfW + L.jambW * 0.5);
      const pierGroup = makeGroup(`arch_pier_${side}_group`);
      const pier = markNamedPart(makeMesh(`arch_pier_${side}`, pillarGeo, matStone));
      pier.position.set(px, L.plinthH + pillarH * 0.5, 0);
      pierGroup.add(pier);

      const baseBlk = makeMesh(`arch_base_${side}`, baseBlockGeo, matStone);
      baseBlk.position.set(px, L.plinthH + 0.07 * S, 0);
      pierGroup.add(baseBlk);

      const cap = makeMesh(`arch_capital_${side}`, capGeo, matWoodDark);
      cap.position.set(px, L.lintelBotY - 0.042 * S, 0);
      pierGroup.add(cap);

      animGroup.add(pierGroup);
      addAutoCollider(pierGroup, { name: `col_arch_${side}`, type: 'box', parentNode: animGroup, layer: 'architecture' });
    }
    pillarGeo.dispose(); capGeo.dispose(); baseBlockGeo.dispose();

    const lintelGroup = makeGroup('arch_lintel_group');
    const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archOuterW + 0.06 * S, L.lintelH, L.jambD + 0.04 * S, 0.022 * S, 2, L.smooth));
    const lintelMesh = markNamedPart(makeMesh('arch_lintel', lintelGeo, matStone));
    lintelMesh.position.set(0, L.lintelBotY + L.lintelH * 0.5, 0);
    lintelGroup.add(lintelMesh);
    lintelGeo.dispose();

    const lintelCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archOuterW + 0.14 * S, 0.07 * S, L.jambD + 0.11 * S, 0.016 * S, 2, L.smooth));
    const lintelCrown = makeMesh('arch_lintel_crown', lintelCrownGeo, matWoodDark);
    lintelCrown.position.set(0, L.lintelBotY + L.lintelH + 0.032 * S, 0);
    lintelGroup.add(lintelCrown);
    lintelCrownGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.12 * S, 0.13 * S], [0.12 * S, 0.13 * S], [0.085 * S, -0.11 * S], [-0.085 * S, -0.11 * S]
    ], L.jambD + 0.08 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matStone));
    keystone.position.set(0, L.lintelBotY + L.lintelH * 0.48, 0);
    lintelGroup.add(keystone);
    keystoneGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_arch_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2219';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2C97D';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARCHIVUM', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 80, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('arch_keystone_plaque', keystone, matPlaque, [0.15 * S, 0.055 * S], {
      face: '+z',
      offsetUV: [0, 0.01 * S],
      surfaceOffset: 0.005 * S,
      parent: lintelGroup
    });

    animGroup.add(lintelGroup);
    addAutoCollider(lintelGroup, { name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

    // Asymmetric wall-mounted arcane sconce lantern on the right pier (-X)
    const sconceX = -(L.jambInnerHalfW + L.jambW * 0.5);
    const sconceY = L.plinthH + L.caseH * 0.72;
    const sconceZ = L.jambD * 0.5;
    const sconcePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.16 * S, 0.026 * S, 0.010 * S, 1, 2.6));
    const sconcePlate = markNamedPart(makeMesh('pier_sconce_plate', sconcePlateGeo, matBrass));
    sconcePlate.position.set(sconceX, sconceY, sconceZ + 0.008 * S);
    animGroup.add(sconcePlate);
    sconcePlateGeo.dispose();

    const lanternCenterZ = sconceZ + 0.125 * S;
    makeStrutBetween('pier_sconce_arm', [sconceX, sconceY, sconceZ], [sconceX, sconceY + 0.025 * S, lanternCenterZ], [0.013 * S, 0.011 * S], matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.055 * S], [0.048 * S, -0.035 * S], [0.056 * S, 0], [0, 0]
    ], 12);
    const lanternBase = makeMesh('pier_sconce_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(sconceX, sconceY + 0.03 * S, lanternCenterZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = new THREE.CylinderGeometry(0.044 * S, 0.038 * S, 0.115 * S, 10);
    const lanternGlass = makeMesh('pier_sconce_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(sconceX, sconceY + 0.088 * S, lanternCenterZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const lanternCore = markNamedPart(makeMesh('pier_sconce_core', lanternCoreGeo, matRune, false));
    lanternCore.position.set(sconceX, sconceY + 0.088 * S, lanternCenterZ);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.060 * S, 0], [0.032 * S, 0.048 * S], [0.012 * S, 0.068 * S], [0, 0.078 * S]
    ], 12);
    const lanternCap = makeMesh('pier_sconce_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(sconceX, sconceY + 0.145 * S, lanternCenterZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();
  }

  // 2. Rotating Bookcase Pivot & Zeroed Offset Group
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [0, L.plinthH, 0], {
    role: 'secret_bookcase_turntable',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 95] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * (Math.PI * 0.5), 0] });

  // Lower Base Cabinet (Recessed Front Panel + Brass Keyhole)
  const baseCabGeo = makeRecessedPanel(L.caseW, L.baseCabH, L.caseD, 0.055 * S, 0.028 * S, 0.014 * S, { upAxis: '+z' });
  const baseCab = markNamedPart(makeMesh('bookcase_base_cabinet', baseCabGeo, matWood));
  baseCab.position.set(0, L.baseCabH * 0.5, 0);
  doorOffset.add(baseCab);
  baseCabGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.024 * S, 0.055 * S, L.caseD + 0.022 * S, 0.010 * S, 1, L.smooth));
  const kickTrim = makeMesh('bookcase_base_molding', kickGeo, matWoodDark);
  kickTrim.position.set(0, 0.028 * S, 0);
  doorOffset.add(kickTrim);
  kickGeo.dispose();

  const keyholePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0.052 * S], [0.036 * S, 0.052 * S], [0.026 * S, -0.052 * S], [-0.026 * S, -0.052 * S]
  ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }));
  const keyholePlate = markNamedPart(makeMesh('bookcase_keyhole_plate', keyholePlateGeo, matBrass));
  keyholePlate.position.set(0, L.baseCabH * 0.52, L.caseD * 0.5 - 0.018 * S);
  doorOffset.add(keyholePlate);
  keyholePlateGeo.dispose();

  // Left & Right Carved Side Stiles + Fluted Pilasters
  const stileH = L.caseH - L.baseCabH - L.crownH;
  const stileY = L.baseCabH + stileH * 0.5;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideThick, stileH, L.caseD, 0.012 * S, 2, L.smooth));
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, stileH - 0.04 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.8));

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const stileX = sx * (L.caseW * 0.5 - L.sideThick * 0.5);
    const stile = markNamedPart(makeMesh(`bookcase_stile_${side}`, stileGeo, matWood));
    stile.position.set(stileX, stileY, 0);
    doorOffset.add(stile);

    const pilaster = makeMesh(`bookcase_pilaster_${side}`, pilasterGeo, matWoodDark);
    pilaster.position.set(stileX, stileY, L.caseD * 0.5 + 0.006 * S);
    doorOffset.add(pilaster);

    const topBracket = makeMesh(`bookcase_corner_bracket_${side}`, bracketGeo, matBrass);
    topBracket.position.set(sx * (L.caseW * 0.5 - 0.012 * S), L.caseH - L.crownH - 0.012 * S, L.caseD * 0.5 - 0.012 * S);
    doorOffset.add(topBracket);
  }
  stileGeo.dispose(); pilasterGeo.dispose(); bracketGeo.dispose();

  // Solid Recessed Back Panel (inset slightly from stile outer X so zero coplanar Z-fighting)
  const backGeo = makeRoundedBox(L.innerW + 0.024 * S, stileH + 0.02 * S, L.backThick, 0.008 * S, 1, L.smooth);
  const backPanel = markNamedPart(makeMesh('bookcase_back_panel', backGeo, matWoodDark));
  backPanel.position.set(0, stileY, -L.caseD * 0.5 + L.backThick * 0.5);
  doorOffset.add(backPanel);
  backGeo.dispose();

  // 3 Interior Horizontal Shelves + Brass Label Plates
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016 * S, L.shelfThick, L.shelfD, 0.008 * S, 1, L.smooth));
  const labelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const shelfYs = [L.shelfTop1, L.shelfTop2, L.shelfTop3];
  for (let i = 0; i < shelfYs.length; i++) {
    const sy = shelfYs[i];
    const shelf = markNamedPart(makeMesh(`bookcase_shelf_${i + 1}`, shelfGeo, matWood));
    shelf.position.set(0, sy - L.shelfThick * 0.5, L.shelfCenterZ);
    doorOffset.add(shelf);

    const label = makeMesh(`shelf_brass_label_${i + 1}`, labelGeo, matBrass);
    label.position.set(0, sy - L.shelfThick * 0.5, L.shelfFrontZ);
    doorOffset.add(label);
  }
  shelfGeo.dispose(); labelGeo.dispose();

  // Molded Crown Cornice + Upper Pivot Spindle
  const crownBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.03 * S, L.crownH * 0.52, L.caseD + 0.025 * S, 0.012 * S, 2, L.smooth));
  const crownBase = markNamedPart(makeMesh('bookcase_crown_base', crownBaseGeo, matWood));
  crownBase.position.set(0, L.caseH - L.crownH * 0.74, 0);
  doorOffset.add(crownBase);
  crownBaseGeo.dispose();

  const crownTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.075 * S, L.crownH * 0.48, L.caseD + 0.065 * S, 0.014 * S, 2, L.smooth));
  const crownTop = markNamedPart(makeMesh('bookcase_crown_cap', crownTopGeo, matWoodDark));
  crownTop.position.set(0, L.caseH - L.crownH * 0.24, 0);
  doorOffset.add(crownTop);
  crownTopGeo.dispose();

  const topReliefGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.78, 0.018 * S, L.caseD * 0.62, 0.006 * S, 1, L.smooth));
  const topRelief = makeMesh('bookcase_top_relief', topReliefGeo, matWood);
  topRelief.position.set(0, L.caseH + 0.006 * S, 0);
  doorOffset.add(topRelief);
  topReliefGeo.dispose();

  const upperSpindleGeo = makeLatheProfile([
    [0, 0], [L.rPivot * 1.6, 0], [L.rPivot * 1.6, 0.014 * S],
    [L.rPivot, 0.018 * S], [L.rPivot, 0.056 * S], [0, 0.056 * S]
  ], 14);
  const upperSpindle = markNamedPart(makeMesh('upper_pivot_spindle', upperSpindleGeo, matBrass));
  upperSpindle.position.set(0, L.caseH - 0.008 * S, 0);
  doorOffset.add(upperSpindle);
  upperSpindleGeo.dispose();

  // 3. Rear Secret Mechanism (Back-3/4 Polish: Iron X-Bracing, Brass Gear, Lock Bar, Blueprint Plaque)
  const backFaceZ = -L.caseD * 0.5;
  makeStrutBetween('rear_brace_diag_1', [-L.innerHalfW * 0.82, L.baseCabH + 0.14 * S, backFaceZ - 0.012 * S], [L.innerHalfW * 0.82, L.caseH - L.crownH - 0.14 * S, backFaceZ - 0.012 * S], [0.016 * S, 0.016 * S], matIron, {
    embed: 0.010 * S, radialSeg: 8, parent: doorOffset
  });
  makeStrutBetween('rear_brace_diag_2', [L.innerHalfW * 0.82, L.baseCabH + 0.14 * S, backFaceZ - 0.022 * S], [-L.innerHalfW * 0.82, L.caseH - L.crownH - 0.14 * S, backFaceZ - 0.022 * S], [0.016 * S, 0.016 * S], matIron, {
    embed: 0.010 * S, radialSeg: 8, parent: doorOffset
  });

  const gearPts = makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.48);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.028 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
  const rearGear = markNamedPart(makeMesh('rear_turntable_gear', gearGeo, matBrass));
  rearGear.position.set(0, stileY - 0.04 * S, backFaceZ - 0.028 * S);
  doorOffset.add(rearGear);
  gearGeo.dispose();

  const gearHubGeo = makeLatheProfile([
    [0, 0], [L.rGear * 0.36, 0], [L.rGear * 0.36, 0.022 * S], [L.rGear * 0.20, 0.038 * S], [0, 0.038 * S]
  ], 14);
  const gearHub = makeMesh('rear_gear_hub', gearHubGeo, matIron);
  gearHub.rotation.x = -Math.PI * 0.5;
  gearHub.position.set(0, stileY - 0.04 * S, backFaceZ - 0.034 * S);
  doorOffset.add(gearHub);
  gearHubGeo.dispose();

  const counterweightGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.046 * S, 0.24 * S], [0.028 * S, 0.27 * S], [0, 0.27 * S]
  ], 14);
  const counterweight = markNamedPart(makeMesh('rear_counterweight', counterweightGeo, matIron));
  counterweight.position.set(-L.innerHalfW * 0.55, L.baseCabH + 0.16 * S, backFaceZ - 0.042 * S);
  doorOffset.add(counterweight);
  counterweightGeo.dispose();

  makeStrutBetween('rear_lock_rod', [L.triggerBookX, L.triggerBookBaseY + 0.08 * S, backFaceZ - 0.018 * S], [0, stileY - 0.04 * S, backFaceZ - 0.028 * S], [0.012 * S, 0.012 * S], matBrass, {
    embed: 0.012 * S, radialSeg: 8, parent: doorOffset
  });

  const matRearPlate = makeCanvasDecal('mat_rear_mechanism_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9A45C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C67A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIVOT LOCK IV', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#9AA4B2';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('PULL TOME III', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.30 });
  mountSurfaceDecal('rear_mechanism_plaque', backPanel, matRearPlate, [0.28 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0, 0.42 * S],
    surfaceOffset: 0.005 * S,
    parent: doorOffset
  });

  // 4. Populated Bookshelves + Hero Interactive Trigger Book (`lever_pivot`)
  const bookMats = [matBookA, matBookB, matBookC, matBookD];
  let bookCounter = 0;

  const populateBookRow = (shelfY, xStart, xEnd, rowTag, tiltChance) => {
    let cursorX = xStart;
    while (cursorX < xEnd - 0.055 * S) {
      const bW = (0.042 + rand() * 0.026) * S;
      if (cursorX + bW > xEnd) break;
      const bH = (0.21 + rand() * 0.085) * S;
      const bD = (0.19 + rand() * 0.045) * S;
      const mat = bookMats[bookCounter % bookMats.length];
      bookCounter++;

      const coverGeo = makeRoundedBox(bW, bH, bD, 0.006 * S, 1, 2.6);
      const book = makeMesh(`book_${rowTag}_${bookCounter}`, coverGeo, mat);
      const tiltZ = rand() < tiltChance ? (rand() - 0.5) * 0.07 : 0;
      const yLift = Math.abs(Math.sin(tiltZ)) * bW * 0.5;
      book.position.set(cursorX + bW * 0.5, shelfY + bH * 0.5 + yLift - 0.003 * S, L.shelfFrontZ - bD * 0.5 - 0.018 * S);
      book.rotation.z = tiltZ;
      doorOffset.add(book);
      coverGeo.dispose();

      const pageGeo = makeRoundedBox(bW * 0.78, bH * 0.90, bD * 0.88, 0.003 * S, 1, 2.2);
      const pages = makeMesh(`book_pages_${rowTag}_${bookCounter}`, pageGeo, matPages, false);
      pages.position.set(cursorX + bW * 0.5, shelfY + bH * 0.5 + yLift - 0.003 * S, L.shelfFrontZ - bD * 0.5 - 0.026 * S);
      pages.rotation.z = tiltZ;
      doorOffset.add(pages);
      pageGeo.dispose();

      cursorX += bW + (0.008 + rand() * 0.008) * S;
    }
  };

  // Shelf 0 (Bottom): Left book cluster + flat grimoire with parchment scroll + small iron coffer
  populateBookRow(L.shelfTop0, -L.innerHalfW + 0.025 * S, -0.04 * S, 's0', 0.35);

  const flatTomeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.19 * S, 0.008 * S, 1, 2.5));
  const flatTome = makeMesh('shelf0_flat_grimoire', flatTomeGeo, matBookA);
  flatTome.position.set(0.16 * S, L.shelfTop0 + 0.026 * S, L.shelfCenterZ + 0.02 * S);
  flatTome.rotation.y = 0.14;
  doorOffset.add(flatTome);
  flatTomeGeo.dispose();

  const scrollGeo = makeLatheProfile([
    [0, -0.10 * S], [0.022 * S, -0.10 * S], [0.024 * S, 0], [0.022 * S, 0.10 * S], [0, 0.10 * S]
  ], 12);
  const scrollMesh = makeMesh('shelf0_parchment_scroll', scrollGeo, matPages);
  scrollMesh.rotation.z = Math.PI * 0.5;
  scrollMesh.rotation.y = -0.22;
  scrollMesh.position.set(0.16 * S, L.shelfTop0 + 0.075 * S, L.shelfCenterZ + 0.02 * S);
  doorOffset.add(scrollMesh);
  scrollGeo.dispose();

  const cofferGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.12 * S, 0.14 * S, 0.010 * S, 1, 2.6));
  const coffer = markNamedPart(makeMesh('shelf0_iron_coffer', cofferGeo, matIron));
  coffer.position.set(L.innerHalfW - 0.13 * S, L.shelfTop0 + 0.058 * S, L.shelfCenterZ + 0.02 * S);
  coffer.rotation.y = -0.10;
  doorOffset.add(coffer);
  cofferGeo.dispose();

  // Shelf 1 (Lower-Mid): Open curio bay on left (for slot_1) + candlestick curio + right book row
  const candleBaseGeo = makeLatheProfile([
    [0, 0], [0.055 * S, 0], [0.048 * S, 0.020 * S], [0.018 * S, 0.042 * S],
    [0.014 * S, 0.115 * S], [0.036 * S, 0.135 * S], [0, 0.135 * S]
  ], 14);
  const candleStick = markNamedPart(makeMesh('shelf1_brass_candlestick', candleBaseGeo, matBrass));
  candleStick.position.set(-0.06 * S, L.shelfTop1 - 0.002 * S, L.shelfCenterZ + 0.03 * S);
  doorOffset.add(candleStick);
  candleBaseGeo.dispose();

  const waxGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.016 * S, 0.085 * S], [0, 0.085 * S]
  ], 10);
  const waxCandle = makeMesh('shelf1_wax_candle', waxGeo, matPages);
  waxCandle.position.set(-0.06 * S, L.shelfTop1 + 0.132 * S, L.shelfCenterZ + 0.03 * S);
  doorOffset.add(waxCandle);
  waxGeo.dispose();

  populateBookRow(L.shelfTop1, 0.06 * S, L.innerHalfW - 0.025 * S, 's1', 0.4);

  // Shelf 2 (Eye-Level Hero Shelf): Left books + hourglass curio + Interactive Trigger Book (`lever_pivot`) + right books
  populateBookRow(L.shelfTop2, -L.innerHalfW + 0.025 * S, L.triggerBookX - 0.24 * S, 's2l', 0.3);

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.052 * S, 0.045 * S], [0.034 * S, 0.105 * S],
    [0.018 * S, 0.138 * S], [0.024 * S, 0.155 * S], [0, 0.155 * S]
  ], 14);
  const potionBottle = markNamedPart(makeMesh('shelf2_curio_flask', bottleGeo, matGlass, false));
  potionBottle.position.set(L.triggerBookX - 0.14 * S, L.shelfTop2 - 0.002 * S, L.shelfCenterZ + 0.03 * S);
  doorOffset.add(potionBottle);
  bottleGeo.dispose();

  const flaskCoreGeo = makeLatheProfile([
    [0, 0.012 * S], [0.036 * S, 0.022 * S], [0.040 * S, 0.052 * S], [0.026 * S, 0.085 * S], [0, 0.085 * S]
  ], 12);
  const flaskCore = makeMesh('shelf2_flask_liquid', flaskCoreGeo, matRune, false);
  flaskCore.position.set(L.triggerBookX - 0.14 * S, L.shelfTop2 - 0.002 * S, L.shelfCenterZ + 0.03 * S);
  doorOffset.add(flaskCore);
  flaskCoreGeo.dispose();

  // Interactive Pull-Book Trigger Lever (`lever_pivot`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', doorOffset, [L.triggerBookX, L.triggerBookBaseY, L.shelfFrontZ - 0.012 * S], {
    role: 'trigger_book_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 42] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 0.62, 0, 0] });

  const trigW = 0.072 * S;
  const trigH = 0.31 * S;
  const trigD = 0.23 * S;
  const trigBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(trigW, trigH, trigD, 0.009 * S, 2, 2.5));
  const trigBook = markNamedPart(makeMesh('trigger_book_body', trigBodyGeo, matBookA));
  trigBook.position.set(0, trigH * 0.5, -trigD * 0.5 + 0.018 * S);
  leverOffset.add(trigBook);
  trigBodyGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(trigW + 0.010 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  for (const [ri, ry] of [[1, 0.06], [2, 0.25]]) {
    const rib = makeMesh(`trigger_book_band_${ri}`, ribGeo, matBrass);
    rib.position.set(0, ry * S, 0.016 * S);
    leverOffset.add(rib);
  }
  ribGeo.dispose();

  const trigGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const trigGem = markNamedPart(makeMesh('trigger_book_rune_gem', trigGemGeo, matRune, false));
  trigGem.position.set(0, trigH * 0.52, 0.022 * S);
  trigGem.scale.set(0.85, 1.35, 0.55);
  leverOffset.add(trigGem);
  trigGemGeo.dispose();

  populateBookRow(L.shelfTop2, L.triggerBookX + 0.075 * S, L.innerHalfW - 0.025 * S, 's2r', 0.35);

  // Shelf 3 (Top Shelf): Sculpted Brass Astrolabe Globe + Book Cluster
  const globeX = -L.innerHalfW * 0.42;
  const globeStandGeo = makeLatheProfile([
    [0, 0], [0.065 * S, 0], [0.056 * S, 0.018 * S], [0.020 * S, 0.040 * S],
    [0.016 * S, 0.090 * S], [0, 0.090 * S]
  ], 14);
  const globeStand = markNamedPart(makeMesh('shelf3_globe_stand', globeStandGeo, matBrass));
  globeStand.position.set(globeX, L.shelfTop3 - 0.002 * S, L.shelfCenterZ + 0.02 * S);
  doorOffset.add(globeStand);
  globeStandGeo.dispose();

  const rGlobe = 0.078 * S;
  const globeRingGeo = new THREE.TorusGeometry(rGlobe + 0.016 * S, 0.008 * S, 8, 20);
  const globeRing = makeMesh('shelf3_globe_ring', globeRingGeo, matBrass);
  globeRing.position.set(globeX, L.shelfTop3 + 0.165 * S, L.shelfCenterZ + 0.02 * S);
  globeRing.rotation.z = 0.35;
  doorOffset.add(globeRing);
  globeRingGeo.dispose();

  const globeOrbGeo = new THREE.SphereGeometry(rGlobe, 14, 10);
  const globeOrb = markNamedPart(makeMesh('shelf3_antique_globe', globeOrbGeo, matBookB));
  globeOrb.position.set(globeX, L.shelfTop3 + 0.165 * S, L.shelfCenterZ + 0.02 * S);
  doorOffset.add(globeOrb);
  globeOrbGeo.dispose();

  populateBookRow(L.shelfTop3, globeX + 0.14 * S, L.innerHalfW - 0.025 * S, 's3', 0.35);

  // 5. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.caseH * 0.45, -L.caseD * 0.72], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', doorOffset, [-L.innerHalfW * 0.56, L.shelfTop1, L.shelfCenterZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('top_stack', doorOffset, [0, L.caseH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(doorOffset, {
    name: 'col_bookcase_body',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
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