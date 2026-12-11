// Asset: volcanic_cage | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Openable volcanic iron & basalt prison cage with hinged bar door, magma grate, and corner braziers.

export const meta = {
  id: 'volcanic_cage',
  name: 'Volcanic Cage',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'hazard_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'volcanic', 'lava', 'cage', 'prison', 'obsidian', 'trap', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cage floor grate for relics, prisoners, or volcanic VFX',
    top_stack: 'Upper shackle anchor for chains, hanging mounts, or small props',
    slot_1: 'Front door lock plate anchor for padlocks or glowing ward seals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_magma',
      options: ['obsidian_magma', 'ash_iron', 'brimstone_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasMagmaBraziers: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Magma Cage',
      values: { colorway: 'obsidian_magma', accentColor: '', cageWidth: 1.05, hasMagmaBraziers: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ash Cell',
      values: { colorway: 'ash_iron', accentColor: '', cageWidth: 0.85, hasMagmaBraziers: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brimstone Vault Cage',
      values: { colorway: 'brimstone_brass', accentColor: '', cageWidth: 1.35, hasMagmaBraziers: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Molten Night Prison',
      values: { colorway: 'obsidian_magma', accentColor: '#FF5A1F', cageWidth: 1.10, hasMagmaBraziers: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Unlit Iron Cage',
      values: { colorway: 'ash_iron', accentColor: '#00E5FF', cageWidth: 1.25, hasMagmaBraziers: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'volcanic_lava_brazier',
    'obsidian_dungeon_shackles',
    'iron_prison_gate_key',
    'magma_ward_totem'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_magma', 'ash_iron', 'brimstone_brass'], 'obsidian_magma');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageWidth = clamp(options.cageWidth, 0.85, 1.35, 1.05);
  const hasMagmaBraziers = options.hasMagmaBraziers !== undefined ? Boolean(options.hasMagmaBraziers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cageWidth, hasMagmaBraziers, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_magma:  { stone: '#3A3D45', iron: '#343A43', trim: '#C88D43', chain: '#4A515C', magma: '#FF5A1F' },
    ash_iron:        { stone: '#545860', iron: '#3E4550', trim: '#8E99A8', chain: '#5C6470', magma: '#FF9E2C' },
    brimstone_brass: { stone: '#463E3A', iron: '#3D3532', trim: '#D9A74A', chain: '#5A4D44', magma: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
  const magmaHex = resolveHex(accentColor, pal.magma);

  const S = scaleVal;
  const cageW = cageWidth * S;
  const cageD = cageWidth * 0.92 * S;
  const plinthH = 0.24 * S;
  const plinthW = cageW + 0.28 * S;
  const plinthD = cageD + 0.28 * S;
  const ringH = 0.082 * S;
  const ringThick = 0.066 * S;
  const cageH = 1.18 * S;
  const pillarW = 0.088 * S;
  const floorY = plinthH;
  const baseRingY = floorY + ringH * 0.5;
  const crownRingY = floorY + ringH + cageH + ringH * 0.5;
  const midBandY = floorY + ringH + cageH * 0.52;
  const domeH = 0.34 * S;
  const domeTopY = crownRingY + ringH * 0.5 + domeH;
  const doorW = cageW - pillarW * 1.12;
  const doorH = cageH - 0.016 * S;
  const doorHingeX = -cageW * 0.5 + pillarW * 0.56;
  const doorHingeY = floorY + ringH + 0.008 * S;
  const doorHingeZ = cageD * 0.5 - pillarW * 0.36;
  const rBar = 0.017 * S;
  const rRing = 0.088 * S;
  const rRivet = 0.013 * S;
  const rChain = 0.044 * S;
  const rBrazier = 0.115 * S;

  const L = strictLayout({
    S, cageW, cageD, plinthH, plinthW, plinthD, ringH, ringThick,
    cageH, pillarW, floorY, baseRingY, crownRingY, midBandY,
    domeH, domeTopY, doorW, doorH, doorHingeX, doorHingeY, doorHingeZ,
    rBar, rRing, rRivet, rChain, rBrazier, hasMagmaBraziers: hasMagmaBraziers ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_cage_basalt', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cage_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cage_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matChain = makeMat('mat_cage_chain', 'metal_hardware', {
    color: pal.chain, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matMagma = makeMat('mat_cage_magma', 'emissive_core', {
    color: magmaHex, roughness: 0.14, metalness: 0.12,
    emissive: magmaHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: magmaHex, dayEmissiveIntensity: 0.42,
    nightEmissive: magmaHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
    const mHex = rHex(applied.accentColor, p.magma);
    if (matByName.mat_cage_basalt) matByName.mat_cage_basalt.color.set(p.stone);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
    if (matByName.mat_cage_trim) matByName.mat_cage_trim.color.set(p.trim);
    if (matByName.mat_cage_chain) matByName.mat_cage_chain.color.set(p.chain);
    if (matByName.mat_cage_magma) {
      matByName.mat_cage_magma.color.set(mHex);
      setDayEmissive(matByName.mat_cage_magma, mHex, 0.42);
      setNightEmissive(matByName.mat_cage_magma, mHex, 1.65);
    }
  });

  // 1. Stepped Volcanic Basalt Plinth & Corner Rock Buttresses
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(L.plinthW + 0.12 * S, L.plinthH * 0.54, L.plinthD + 0.12 * S, 0.028 * S, { segments: 2, smoothness: smooth, taper: 0.96 })
  ));
  const plinthBase = markNamedPart(makeMesh('cage_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthH * 0.27, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthDeckGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthH * 0.52, L.plinthD, 0.022 * S, { segments: 2, smoothness: smooth, taper: 0.97 })
  );
  const plinthDeck = markNamedPart(makeMesh('cage_plinth_deck', plinthDeckGeo, matStone));
  plinthDeck.position.set(0, L.plinthH * 0.74, 0);
  animGroup.add(plinthDeck);
  plinthDeckGeo.dispose();

  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 19 })
  ));
  for (const [ri, [sx, sz]] of [[-1, -1], [1, -1], [-1, 1], [1, 1]].entries()) {
    const rock = makeMesh(`cage_basalt_buttress_${ri + 1}`, rockGeo, matStone);
    rock.position.set(sx * (L.plinthW * 0.48), L.plinthH * 0.42, sz * (L.plinthD * 0.48));
    rock.rotation.set((rand() - 0.5) * 0.12, ri * 1.15 + (rand() - 0.5) * 0.2, (rand() - 0.5) * 0.12);
    animGroup.add(rock);
  }
  rockGeo.dispose();

  // Front volcanic ward plaque decal on upper plinth
  const matWardDecal = makeCanvasDecal('mat_cage_ward_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262328';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C88D43';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF7A33';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAGMA WARD', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('cage_plinth_ward_plaque', plinthDeck, matWardDecal, [0.34 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Recessed glowing magma grate bed & crisscrossed iron floor bars
  const magmaBedGeo = makeRoundedBox(L.cageW - L.pillarW * 1.7, 0.024 * S, L.cageD - L.pillarW * 1.7, 0.006 * S, 1, 2.4);
  const magmaBed = markNamedPart(makeMesh('cage_magma_bed', magmaBedGeo, matMagma, false));
  magmaBed.position.set(0, L.floorY + 0.006 * S, 0);
  animGroup.add(magmaBed);
  magmaBedGeo.dispose();

  const grateBarXGeo = makeRoundedBox(L.cageW - L.pillarW * 1.3, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.5);
  const grateBarZGeo = makeRoundedBox(0.026 * S, 0.018 * S, L.cageD - L.pillarW * 1.3, 0.004 * S, 1, 2.5);
  for (const [gi, f] of [-0.30, 0, 0.30].entries()) {
    const gx = makeMesh(`cage_grate_x_${gi + 1}`, grateBarXGeo, matIron);
    gx.position.set(0, L.floorY + 0.022 * S, f * (L.cageD - L.pillarW * 1.8));
    animGroup.add(gx);
    const gz = makeMesh(`cage_grate_z_${gi + 1}`, grateBarZGeo, matIron);
    gz.position.set(f * (L.cageW - L.pillarW * 1.8), L.floorY + 0.032 * S, 0);
    animGroup.add(gz);
  }
  grateBarXGeo.dispose();
  grateBarZGeo.dispose();

  // Rear lava vent slots on plinth back face for back_34 polish
  const ventGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  for (const [vi, sx] of [-1, 1].entries()) {
    const vent = makeMesh(`cage_rear_lava_vent_${vi + 1}`, ventGeo, matMagma, false);
    vent.position.set(sx * L.plinthW * 0.24, L.plinthH * 0.72, -L.plinthD * 0.5 - 0.002 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 2. Forged Iron Corner Pillars, Corner Horns, Base Ring & Crown Ring
  const pillarH = L.cageH + L.ringH * 2 + 0.04 * S;
  const pillarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.pillarW, pillarH, L.pillarW, 0.014 * S, { segments: 2, smoothness: smooth, taper: 0.94 })
  );
  const collarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.pillarW + 0.024 * S, 0.048 * S, L.pillarW + 0.024 * S, 0.010 * S, 1, 2.6)
  );
  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.032 * S, 0], [0.026 * S, 0.055 * S], [0.015 * S, 0.125 * S], [0.004 * S, 0.185 * S], [0, 0.195 * S]],
    8, null, 45
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const halfX = L.cageW * 0.5 - L.pillarW * 0.5;
  const halfZ = L.cageD * 0.5 - L.pillarW * 0.5;
  for (const [pi, [sx, sz, tag]] of [[-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']].entries()) {
    const px = sx * halfX;
    const pz = sz * halfZ;
    const pillar = markNamedPart(makeMesh(`cage_pillar_${tag}`, pillarGeo, matIron));
    pillar.position.set(px, L.floorY + pillarH * 0.5 - 0.02 * S, pz);
    animGroup.add(pillar);

    for (const [ci, cy] of [L.baseRingY, L.midBandY, L.crownRingY].entries()) {
      const collar = makeMesh(`cage_collar_${tag}_${ci + 1}`, collarGeo, matTrim);
      collar.position.set(px, cy, pz);
      animGroup.add(collar);
    }

    const horn = makeMesh(`cage_corner_horn_${tag}`, hornGeo, matTrim);
    horn.position.set(px, L.crownRingY + L.ringH * 0.45, pz);
    horn.rotation.set(sz * 0.26, 0, -sx * 0.26);
    animGroup.add(horn);

    const rivet = makeMesh(`cage_corner_rivet_${tag}`, rivetGeo, matTrim);
    rivet.position.set(px + sx * (L.pillarW * 0.5 + 0.008 * S), L.crownRingY, pz + sz * (L.pillarW * 0.5 + 0.008 * S));
    animGroup.add(rivet);
  }
  pillarGeo.dispose();
  collarGeo.dispose();
  hornGeo.dispose();

  // Perimeter base & crown ring beams (terminated cleanly inside corner pillars)
  const beamXLen = L.cageW - L.pillarW * 0.6;
  const beamZLen = L.cageD - L.pillarW * 0.6;
  const ringBeamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamXLen, L.ringH, L.ringThick, 0.012 * S, 1, 2.5));
  const ringBeamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ringThick, L.ringH, beamZLen, 0.012 * S, 1, 2.5));

  for (const [ryTag, ry] of [['base', L.baseRingY], ['crown', L.crownRingY]]) {
    for (const [szTag, sz] of [['front', 1], ['back', -1]]) {
      const bx = makeMesh(`cage_${ryTag}_beam_${szTag}`, ringBeamXGeo, matIron);
      bx.position.set(0, ry, sz * halfZ);
      animGroup.add(bx);
    }
    for (const [sxTag, sx] of [['left', -1], ['right', 1]]) {
      const bz = makeMesh(`cage_${ryTag}_beam_${sxTag}`, ringBeamZGeo, matIron);
      bz.position.set(sx * halfX, ry, 0);
      animGroup.add(bz);
    }
  }
  ringBeamXGeo.dispose();
  ringBeamZGeo.dispose();

  // Mid-height horizontal reinforcement bands on back, left, right walls
  const midBandXGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamXLen, 0.056 * S, 0.048 * S, 0.009 * S, 1, 2.5));
  const midBandZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, beamZLen, 0.009 * S, 1, 2.5));
  const midBack = makeMesh('cage_mid_band_back', midBandXGeo, matTrim);
  midBack.position.set(0, L.midBandY, -halfZ);
  animGroup.add(midBack);
  for (const [sxTag, sx] of [['left', -1], ['right', 1]]) {
    const midSide = makeMesh(`cage_mid_band_${sxTag}`, midBandZGeo, matTrim);
    midSide.position.set(sx * halfX, L.midBandY, 0);
    animGroup.add(midSide);
  }
  midBandXGeo.dispose();
  midBandZGeo.dispose();

  // 3. Vertical Forged Iron Bars (Back: 4, Left: 3, Right: 3)
  const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, L.cageH + 0.04 * S, 8);
  const barY = L.floorY + L.ringH + L.cageH * 0.5;
  const backSpan = L.cageW - L.pillarW * 1.4;
  for (let i = 0; i < 4; i++) {
    const bx = -backSpan * 0.5 + ((i + 1) / 5) * backSpan;
    const bar = makeMesh(`cage_bar_back_${i + 1}`, barGeo, matIron);
    bar.position.set(bx, barY, -halfZ);
    animGroup.add(bar);
  }
  const sideSpan = L.cageD - L.pillarW * 1.4;
  for (const [sxTag, sx] of [['left', -1], ['right', 1]]) {
    for (let i = 0; i < 3; i++) {
      const bz = -sideSpan * 0.5 + ((i + 1) / 4) * sideSpan;
      const bar = makeMesh(`cage_bar_${sxTag}_${i + 1}`, barGeo, matIron);
      bar.position.set(sx * halfX, barY, bz);
      animGroup.add(bar);
    }
  }
  barGeo.dispose();

  // 4. Vaulted Ribbed Iron Crown Dome, Top Finial Boss & Suspension Shackle
  const ribRadius = 0.028 * S;
  for (const [ri, [sx, sz, tag]] of [[-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']].entries()) {
    const pts = [
      [sx * halfX, L.crownRingY + L.ringH * 0.25, sz * halfZ],
      [sx * halfX * 0.68, L.crownRingY + L.ringH * 0.5 + L.domeH * 0.62, sz * halfZ * 0.68],
      [sx * halfX * 0.26, L.domeTopY - 0.015 * S, sz * halfZ * 0.26],
      [0, L.domeTopY - 0.02 * S, 0]
    ];
    const ribGeo = makeTaperedTube(pts, [ribRadius * 1.15, ribRadius, ribRadius * 0.9, ribRadius * 0.85], 12, 8, { capEnds: true });
    const rib = makeMesh(`cage_dome_rib_${tag}`, ribGeo, matIron);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, -0.05 * S], [0.11 * S, -0.05 * S], [0.12 * S, -0.01 * S], [0.08 * S, 0.055 * S], [0.052 * S, 0.095 * S], [0, 0.11 * S]],
    12, null, 45
  ));
  const finial = markNamedPart(makeMesh('cage_dome_finial', finialGeo, matTrim));
  finial.position.set(0, L.domeTopY, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(L.rRing, 0.021 * S, 8, 16);
  const shackle = markNamedPart(makeMesh('cage_top_shackle', shackleGeo, matChain));
  shackle.position.set(0, L.domeTopY + 0.09 * S + L.rRing * 0.72, 0);
  animGroup.add(shackle);
  shackleGeo.dispose();

  const chainLinkGeo = new THREE.TorusGeometry(L.rChain, 0.014 * S, 6, 12);
  const chainCount = hasMagmaBraziers ? 3 : 1;
  for (let c = 0; c < chainCount; c++) {
    const link = makeMesh(`cage_chain_link_${c + 1}`, chainLinkGeo, matChain);
    link.scale.set(0.85, 1.35, 1.0);
    link.position.set(0, L.domeTopY + 0.09 * S + L.rRing * 1.48 + c * L.rChain * 1.65, 0);
    link.rotation.y = (c % 2) * (Math.PI * 0.5);
    animGroup.add(link);
  }
  chainLinkGeo.dispose();

  // 5. Optional Twin Corner Magma Braziers & Interior Volcanic Crystals (Structure Knob)
  if (hasMagmaBraziers) {
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, 0], [0.055 * S, 0], [L.rBrazier, 0.068 * S], [L.rBrazier * 1.06, 0.11 * S], [L.rBrazier * 0.85, 0.11 * S], [0, 0.072 * S]],
      8, null, 45
    ));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));

    for (const [bi, [sx, tag]] of [[-1, 'l'], [1, 'r']].entries()) {
      const armEndX = sx * (halfX + 0.22 * S);
      const armEndY = L.crownRingY - 0.18 * S;
      const armEndZ = -halfZ * 0.65;
      makeStrutBetween(
        `cage_brazier_arm_${tag}`,
        [sx * halfX, L.crownRingY - 0.30 * S, armEndZ],
        [armEndX, armEndY, armEndZ],
        [0.022 * S, 0.016 * S],
        matIron,
        { embed: 0.02 * S, parent: animGroup }
      );
      const bowl = markNamedPart(makeMesh(`cage_brazier_bowl_${tag}`, bowlGeo, matTrim));
      bowl.position.set(armEndX, armEndY - 0.015 * S, armEndZ);
      animGroup.add(bowl);

      const flame = makeMesh(`cage_brazier_crystal_${tag}`, crystalGeo, matMagma, false);
      flame.scale.set(0.95, 1.45, 0.95);
      flame.position.set(armEndX, armEndY + 0.105 * S, armEndZ);
      flame.rotation.set(0.15, bi * 0.9, -sx * 0.12);
      animGroup.add(flame);
    }

    const innerCrystal = makeMesh('cage_interior_magma_crystal', crystalGeo, matMagma, false);
    innerCrystal.scale.set(1.15, 1.85, 1.15);
    innerCrystal.position.set(0.14 * S, L.floorY + 0.095 * S, -0.10 * S);
    innerCrystal.rotation.set(0.18, 0.6, -0.22);
    animGroup.add(innerCrystal);

    bowlGeo.dispose();
    crystalGeo.dispose();
  }

  // 6. Articulated Front Bar Door (Zeroed Hinge Pivot -> Offset Group)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const stileW = 0.044 * S;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, 0.046 * S, 0.008 * S, 1, 2.5));
  const stileL = makeMesh('door_stile_hinge', stileGeo, matIron);
  stileL.position.set(stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(stileL);
  const stileR = makeMesh('door_stile_latch', stileGeo, matIron);
  stileR.position.set(L.doorW - stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(stileR);
  stileGeo.dispose();

  const railLen = L.doorW - stileW * 1.4;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, 0.046 * S, 0.036 * S, 0.007 * S, 1, 2.5));
  for (const [rTag, ry] of [['top', L.doorH - 0.026 * S], ['mid', L.doorH * 0.50], ['bot', 0.026 * S]]) {
    const rail = makeMesh(`door_rail_${rTag}`, railGeo, rTag === 'mid' ? matTrim : matIron);
    rail.position.set(L.doorW * 0.5, ry, 0);
    doorOffset.add(rail);
  }
  railGeo.dispose();

  const doorBarGeo = new THREE.CylinderGeometry(L.rBar * 0.95, L.rBar * 0.95, L.doorH - 0.04 * S, 8);
  const doorInnerSpan = L.doorW - stileW * 2;
  for (let i = 0; i < 3; i++) {
    const dx = stileW + ((i + 1) / 4) * doorInnerSpan;
    const dBar = makeMesh(`door_bar_${i + 1}`, doorBarGeo, matIron);
    dBar.position.set(dx, L.doorH * 0.5, 0);
    doorOffset.add(dBar);
  }
  doorBarGeo.dispose();

  // Twin chunky hinge knuckles
  const knuckleGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.095 * S, 8);
  for (const [hi, hy] of [L.doorH * 0.22, L.doorH * 0.78].entries()) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hi + 1}`, knuckleGeo, matTrim);
    knuckle.position.set(0, hy, 0.012 * S);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Focal volcanic lock plate, glowing lock rune, and pull ring
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.075 * S], [0.068 * S, 0.075 * S], [0.056 * S, -0.062 * S], [0, -0.095 * S], [-0.056 * S, -0.062 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('door_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(L.doorW - 0.065 * S, L.doorH * 0.50, 0.024 * S);
  doorOffset.add(lockPlate);
  lockPlateGeo.dispose();

  const lockRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const lockRune = markNamedPart(makeMesh('door_lock_rune', lockRuneGeo, matMagma, false));
  lockRune.position.set(L.doorW - 0.065 * S, L.doorH * 0.505, 0.044 * S);
  doorOffset.add(lockRune);
  lockRuneGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.038 * S, 0.009 * S, 6, 12);
  const pullRing = makeMesh('door_pull_ring', pullRingGeo, matChain);
  pullRing.position.set(L.doorW - 0.065 * S, L.doorH * 0.50 - 0.088 * S, 0.036 * S);
  doorOffset.add(pullRing);
  pullRingGeo.dispose();

  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.domeTopY + 0.09 * S + L.rRing * 1.45, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', doorOffset, [L.doorW - 0.065 * S, L.doorH * 0.50, 0.056 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(plinthBase, {
    name: 'col_cage_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_cage_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_cage_door',
    type: 'box',
    parentNode: doorOffset,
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