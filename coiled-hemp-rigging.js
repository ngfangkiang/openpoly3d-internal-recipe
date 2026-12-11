// Asset: coiled_hemp_rigging | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime oak deck plinth with multi-tier coiled hemp hawser, mooring cleat, pulley block & pier lantern.

export const meta = {
  id: 'coiled_hemp_rigging',
  name: 'Coiled Hemp Rigging',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'harbor_rigging', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['nautical', 'dock', 'rope', 'hemp', 'rigging', 'maritime', 'harbor', 'fishing'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the coiled hemp stack for resting lanterns, maps, or small harbor props',
    interior_socket: 'Hollow eye at the center of the rope coil for tucking small tools or pickups',
    slot_1: 'Mooring cleat tie-off point on the right deck wing for hitching lines or hanging tackle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunbleached_hemp',
      options: ['sunbleached_hemp', 'tarred_mariner', 'royal_harbor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    coilTiers: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasPulleyBlock: {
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
      label: 'Sunbleached Harbor Rigging',
      values: { colorway: 'sunbleached_hemp', accentColor: '', coilRadius: 0.34, coilTiers: 4, hasPulleyBlock: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tarred Coil',
      values: { colorway: 'tarred_mariner', accentColor: '', coilRadius: 0.26, coilTiers: 2, hasPulleyBlock: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Galleon Hawser',
      values: { colorway: 'royal_harbor', accentColor: '', coilRadius: 0.44, coilTiers: 6, hasPulleyBlock: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Pier Mooring',
      values: { colorway: 'tarred_mariner', accentColor: '#FF9E2C', coilRadius: 0.36, coilTiers: 4, hasPulleyBlock: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Royal Hawser Stack',
      values: { colorway: 'royal_harbor', accentColor: '#00E5FF', coilRadius: 0.40, coilTiers: 5, hasPulleyBlock: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'weathered_wooden_bollard',
    'brass_harbor_lantern',
    'fishing_net_crate',
    'cast_iron_ship_anchor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunbleached_hemp', 'tarred_mariner', 'royal_harbor'], 'sunbleached_hemp');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilRadius = clamp(options.coilRadius, 0.26, 0.44, 0.34);
  const coilTiers = clampInt(options.coilTiers, 2, 6, 4);
  const hasPulleyBlock = options.hasPulleyBlock !== undefined ? Boolean(options.hasPulleyBlock) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilRadius, coilTiers, hasPulleyBlock, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    sunbleached_hemp: { hemp: '#D2B47C', hempDark: '#AE8D56', wood: '#8D613B', woodDark: '#674426', leather: '#5E3B23', iron: '#3E454F', brass: '#D4A24C', glow: '#FF9E2C' },
    tarred_mariner:   { hemp: '#8F7652', hempDark: '#6A5438', wood: '#5C422E', woodDark: '#422E1E', leather: '#3B281B', iron: '#2F353E', brass: '#C49442', glow: '#FFB84D' },
    royal_harbor:     { hemp: '#DEC696', hempDark: '#B99A64', wood: '#7C4B2A', woodDark: '#57331A', leather: '#2F4D7A', iron: '#3A4350', brass: '#E3B44E', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sunbleached_hemp;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rRope = 0.036 * S;
  const rCoilOuter = coilRadius * S;
  const rCoilInner = Math.max(rCoilOuter - rRope * 2.02, rRope * 2.1);
  const sleeperH = 0.042 * S;
  const plankH = 0.046 * S;
  const deckTopY = sleeperH + plankH;
  const coilX = -0.10 * S;
  const coilZ = -0.02 * S;
  const deckW = Math.max(1.06 * S, rCoilOuter * 2.0 + 0.44 * S);
  const deckD = Math.max(0.86 * S, rCoilOuter * 2.0 + 0.24 * S);
  const tierStepY = rRope * 1.62;
  const coilTopY = deckTopY + rRope * 0.88 + (coilTiers - 1) * tierStepY + rRope;
  const cleatX = coilX + rCoilOuter + 0.145 * S;
  const cleatZ = 0.08 * S;
  const lanternX = deckW * 0.5 - 0.105 * S;
  const lanternZ = -deckD * 0.5 + 0.105 * S;
  const pulleyX = coilX - rCoilOuter * 0.52;
  const pulleyZ = coilZ + rCoilOuter + 0.078 * S;
  const L = strictLayout({
    S, rRope, rCoilOuter, rCoilInner, sleeperH, plankH, deckTopY,
    coilX, coilZ, deckW, deckD, tierStepY, coilTopY,
    cleatX, cleatZ, lanternX, lanternZ, pulleyX, pulleyZ, coilTiers, hasPulleyBlock
  });

  const matHemp = makeMat('mat_hemp_rope', 'primary_surface', {
    color: pal.hemp, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', weathering: roleProfile.weatheringPreset
  });
  const matHempDark = makeMat('mat_hemp_inner', 'primary_surface', {
    color: pal.hempDark, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_deck_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_sleeper_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_lashing_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_marine_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunbleached_hemp;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.hemp);
    if (matByName.mat_hemp_inner) matByName.mat_hemp_inner.color.set(p.hempDark);
    if (matByName.mat_deck_wood) matByName.mat_deck_wood.color.set(p.wood);
    if (matByName.mat_sleeper_wood) matByName.mat_sleeper_wood.color.set(p.woodDark);
    if (matByName.mat_lashing_leather) matByName.mat_lashing_leather.color.set(p.leather);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_marine_brass) matByName.mat_marine_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // ---- 1. Oak Timber Deck Plinth (Sleepers + 3 Planks + Iron Bolts + Brass Manifest Plaque) ----
  const deckGroup = markNamedPart(makeGroup('rigging_deck_plinth'));
  animGroup.add(deckGroup);

  const sleeperGeo = makeRoundedBox(0.095 * S, L.sleeperH, L.deckD - 0.08 * S, 0.012 * S, 2, 2.35);
  for (const [si, sx] of [-1, 1].entries()) {
    const sleeper = makeMesh(`deck_sleeper_${si + 1}`, sleeperGeo, matWoodDark);
    sleeper.position.set(sx * (L.deckW * 0.34), L.sleeperH * 0.5, 0);
    deckGroup.add(sleeper);
  }
  sleeperGeo.dispose();

  const plankGap = 0.008 * S;
  const plankCount = 3;
  const plankD = (L.deckD - plankGap * (plankCount - 1)) / plankCount;
  const plankGeo = makeRoundedBox(L.deckW, L.plankH + 0.004 * S, plankD, 0.011 * S, 2, 2.35);
  let frontPlankMesh = null;
  for (let pi = 0; pi < plankCount; pi++) {
    const pz = -L.deckD * 0.5 + plankD * 0.5 + pi * (plankD + plankGap);
    const plank = makeMesh(`deck_plank_${pi + 1}`, plankGeo, pi === 1 ? matWoodDark : matWood);
    plank.position.set(0, L.sleeperH + L.plankH * 0.5 - 0.002 * S, pz);
    plank.rotation.z = (rand() - 0.5) * 0.012;
    deckGroup.add(plank);
    if (pi === plankCount - 1) frontPlankMesh = plank;
  }
  plankGeo.dispose();

  const rBolt = 0.015 * S;
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rBolt * 1.15, 0], [rBolt * 1.15, 0.009 * S], [rBolt * 0.72, 0.017 * S], [0, 0.019 * S]
  ], 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
      bolt.position.set(sx * (L.deckW * 0.5 - 0.068 * S), L.deckTopY - 0.003 * S, sz * (L.deckD * 0.5 - 0.068 * S));
      deckGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_harbor_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B054';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CF7A';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIER 04 · HEMP', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.42 });
  if (frontPlankMesh) {
    mountSurfaceDecal('rigging_plaque_decal', frontPlankMesh, matPlaqueDecal, [0.24 * S, 0.036 * S], {
      face: '+z',
      offsetUV: [0.16 * S, 0],
      surfaceOffset: 0.004 * S,
      parent: deckGroup
    });
  }

  // ---- 2. Multi-Tier Coiled Hemp Hawser Stack ----
  const coilGroup = markNamedPart(makeGroup('hemp_coil_stack'));
  animGroup.add(coilGroup);

  const ringSteps = lodSeg(26, 16);
  const ropeSegs = lodSeg(8, 6);
  for (let ti = 0; ti < L.coilTiers; ti++) {
    const tierFrac = L.coilTiers > 1 ? ti / (L.coilTiers - 1) : 0;
    const tierY = L.deckTopY + L.rRope * 0.88 + ti * L.tierStepY;
    const taperMul = 1.0 - tierFrac * 0.065;
    const phaseOff = ti * 1.15;

    const outerPts = [];
    const innerPts = [];
    for (let k = 0; k < ringSteps; k++) {
      const a = (k / ringSteps) * Math.PI * 2;
      const wobbleR = Math.sin(a * 3 + phaseOff) * 0.008 * S + Math.cos(a * 2 - phaseOff) * 0.005 * S;
      const wobbleY = Math.sin(a * 2 + phaseOff) * 0.0045 * S;
      const rO = L.rCoilOuter * taperMul + wobbleR;
      const rI = L.rCoilInner * taperMul - wobbleR * 0.5;
      outerPts.push([L.coilX + Math.cos(a) * rO, tierY + wobbleY, L.coilZ + Math.sin(a) * rO]);
      innerPts.push([L.coilX + Math.cos(a) * rI, tierY + 0.004 * S - wobbleY, L.coilZ + Math.sin(a) * rI]);
    }

    const outerGeo = makeTaperedTube(outerPts, L.rRope, ringSteps, ropeSegs, { closed: true });
    const outerMesh = makeMesh(`hemp_coil_outer_${ti + 1}`, outerGeo, ti % 2 === 0 ? matHemp : matHempDark);
    coilGroup.add(outerMesh);
    outerGeo.dispose();

    const innerGeo = makeTaperedTube(innerPts, L.rRope * 0.94, ringSteps, ropeSegs, { closed: true });
    const innerMesh = makeMesh(`hemp_coil_inner_${ti + 1}`, innerGeo, ti % 2 === 0 ? matHempDark : matHemp);
    coilGroup.add(innerMesh);
    innerGeo.dispose();
  }

  // ---- 3. Tarred Leather Lashing Straps & Rear-Left Wooden Marlinspike Fid ----
  const stackH = L.coilTopY - L.deckTopY;
  const stackMidY = L.deckTopY + stackH * 0.5;
  const bandHalfThick = (L.rCoilOuter - L.rCoilInner) * 0.5 + L.rRope * 1.08;
  const bandHalfH = stackH * 0.5 + 0.008 * S;
  const lashingAngles = [Math.PI * 0.72, -Math.PI * 0.32];
  for (const [li, ang] of lashingAngles.entries()) {
    const rMid = (L.rCoilOuter + L.rCoilInner) * 0.5;
    const ux = Math.cos(ang);
    const uz = Math.sin(ang);
    const strapPts = [];
    for (let s = 0; s < 16; s++) {
      const th = (s / 16) * Math.PI * 2;
      const dr = Math.cos(th) * bandHalfThick;
      const dy = Math.sin(th) * bandHalfH;
      strapPts.push([
        L.coilX + ux * (rMid + dr),
        Math.max(L.deckTopY + 0.004 * S, stackMidY + dy),
        L.coilZ + uz * (rMid + dr)
      ]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 18, 6, {
      closed: true, profile: 'strap', aspect: 2.2, normalHint: [-uz, 0, ux]
    });
    const strapMesh = makeMesh(`coil_lashing_strap_${li + 1}`, strapGeo, matLeather);
    coilGroup.add(strapMesh);
    strapGeo.dispose();
  }

  const fidGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0.015 * S], [0.017 * S, 0.14 * S],
    [0.024 * S, 0.24 * S], [0.026 * S, 0.275 * S], [0.019 * S, 0.295 * S], [0, 0.30 * S]
  ], 10);
  const fidMesh = markNamedPart(makeMesh('marlinspike_fid', fidGeo, matWoodDark));
  const fidAng = Math.PI * 0.74;
  fidMesh.position.set(
    L.coilX + Math.cos(fidAng) * (L.rCoilOuter + 0.024 * S),
    L.deckTopY + 0.02 * S,
    L.coilZ + Math.sin(fidAng) * (L.rCoilOuter + 0.024 * S)
  );
  fidMesh.rotation.set(0.24, -fidAng, -0.18);
  animGroup.add(fidMesh);
  fidGeo.dispose();

  // ---- 4. Forged Iron Mooring Cleat + Working Hemp Lead Line & Whipped Tail ----
  const cleatGroup = markNamedPart(makeGroup('mooring_cleat'));
  animGroup.add(cleatGroup);

  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.22 * S, 0.008 * S, 2, 2.5));
  const cleatBase = makeMesh('cleat_baseplate', cleatBaseGeo, matIron);
  cleatBase.position.set(L.cleatX, L.deckTopY + 0.008 * S, L.cleatZ);
  cleatGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const hornY = L.deckTopY + 0.115 * S;
  for (const [ci, sz] of [-1, 1].entries()) {
    makeStrutBetween(
      `cleat_pedestal_${ci + 1}`,
      [L.cleatX, L.deckTopY + 0.012 * S, L.cleatZ + sz * 0.048 * S],
      [L.cleatX, hornY - 0.006 * S, L.cleatZ + sz * 0.036 * S],
      [0.021 * S, 0.018 * S],
      matIron,
      { embed: 0.010 * S, radialSeg: 8, parent: cleatGroup }
    );
  }

  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.155 * S], [0.013 * S, -0.148 * S], [0.023 * S, -0.075 * S],
    [0.026 * S, 0], [0.023 * S, 0.075 * S], [0.013 * S, 0.148 * S], [0, 0.155 * S]
  ], 10));
  const hornMesh = makeMesh('cleat_horn_bar', hornGeo, matIron);
  hornMesh.rotation.x = Math.PI * 0.5;
  hornMesh.position.set(L.cleatX, hornY, L.cleatZ);
  cleatGroup.add(hornMesh);
  hornGeo.dispose();

  const cleatBoltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.016 * S, 6));
  for (const [bi, sz] of [-1, 1].entries()) {
    const cBolt = makeMesh(`cleat_bolt_${bi + 1}`, cleatBoltGeo, matBrass);
    cBolt.position.set(L.cleatX, L.deckTopY + 0.022 * S, L.cleatZ + sz * 0.082 * S);
    cleatGroup.add(cBolt);
  }
  cleatBoltGeo.dispose();

  const leadPts = [
    [L.coilX + L.rCoilOuter * 0.88, L.coilTopY - L.rRope * 0.9, L.coilZ + 0.04 * S],
    [L.coilX + L.rCoilOuter + 0.04 * S, L.deckTopY + L.rRope * 1.8, L.cleatZ - 0.04 * S],
    [L.cleatX - 0.038 * S, L.deckTopY + 0.056 * S, L.cleatZ - 0.055 * S],
    [L.cleatX + 0.042 * S, L.deckTopY + 0.072 * S, L.cleatZ - 0.048 * S],
    [L.cleatX - 0.040 * S, L.deckTopY + 0.088 * S, L.cleatZ + 0.055 * S],
    [L.cleatX + 0.042 * S, L.deckTopY + 0.064 * S, L.cleatZ + 0.058 * S],
    [L.cleatX + 0.015 * S, L.deckTopY + L.rRope * 0.86, L.cleatZ + 0.155 * S],
    [L.cleatX - 0.085 * S, L.deckTopY + L.rRope * 0.82, L.cleatZ + 0.215 * S]
  ];
  const leadGeo = makeTaperedTube(leadPts, L.rRope * 0.86, 30, 8, { capEnds: true });
  const leadMesh = markNamedPart(makeMesh('hemp_lead_line', leadGeo, matHemp));
  animGroup.add(leadMesh);
  leadGeo.dispose();

  const whipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [L.rRope * 0.95, -0.022 * S], [L.rRope * 0.98, 0.022 * S], [0, 0.022 * S]
  ], 10));
  const whipMesh = makeMesh('rope_whipping_collar', whipGeo, matBrass);
  whipMesh.position.set(L.cleatX - 0.072 * S, L.deckTopY + L.rRope * 0.82, L.cleatZ + 0.208 * S);
  whipMesh.rotation.set(0, 0.54, Math.PI * 0.5);
  animGroup.add(whipMesh);
  whipGeo.dispose();

  // ---- 5. Toggleable Wooden Pulley Block & Cargo Hook (Structure Knob) ----
  if (L.hasPulleyBlock) {
    const pulleyGroup = markNamedPart(makeGroup('nautical_pulley_block'));
    pulleyGroup.position.set(L.pulleyX, L.deckTopY + 0.082 * S, L.pulleyZ);
    pulleyGroup.rotation.set(-0.34, 0.42, 0.14);
    animGroup.add(pulleyGroup);

    const cheekShape = [
      [-0.056 * S, -0.078 * S], [0.056 * S, -0.078 * S],
      [0.072 * S, 0], [0.052 * S, 0.084 * S],
      [-0.052 * S, 0.084 * S], [-0.072 * S, 0]
    ];
    const cheekGeo = makeBeveledExtrude(cheekShape, 0.024 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2
    });
    for (const [ci, sz] of [-1, 1].entries()) {
      const cheek = makeMesh(`pulley_cheek_${ci + 1}`, cheekGeo, matWood);
      cheek.position.set(0, 0, sz * 0.028 * S);
      pulleyGroup.add(cheek);
    }
    cheekGeo.dispose();

    const rSheave = 0.056 * S;
    const sheaveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.018 * S], [rSheave, -0.018 * S], [rSheave * 0.82, 0],
      [rSheave, 0.018 * S], [0, 0.018 * S]
    ], 14));
    const sheave = makeMesh('pulley_brass_sheave', sheaveGeo, matBrass);
    sheave.rotation.x = Math.PI * 0.5;
    pulleyGroup.add(sheave);
    sheaveGeo.dispose();

    const axlePinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.048 * S], [0.015 * S, -0.048 * S], [0.015 * S, 0.048 * S], [0, 0.048 * S]
    ], 8));
    const axlePin = makeMesh('pulley_axle_pin', axlePinGeo, matIron);
    axlePin.rotation.x = Math.PI * 0.5;
    pulleyGroup.add(axlePin);
    axlePinGeo.dispose();

    const strapLoopPts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      strapLoopPts.push([Math.cos(a) * 0.076 * S, Math.sin(a) * 0.092 * S, 0]);
    }
    const ironStrapGeo = makeTaperedTube(strapLoopPts, 0.011 * S, 18, 6, {
      closed: true, profile: 'strap', aspect: 1.8, normalHint: [0, 0, 1]
    });
    const ironStrap = makeMesh('pulley_iron_strap', ironStrapGeo, matIron);
    pulleyGroup.add(ironStrap);
    ironStrapGeo.dispose();

    const hookPts = [
      [0, 0.090 * S, 0],
      [0, 0.132 * S, 0],
      [0.036 * S, 0.158 * S, 0],
      [0.044 * S, 0.194 * S, 0],
      [0.012 * S, 0.212 * S, 0],
      [-0.024 * S, 0.194 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.009 * S, 0.006 * S], 16, 7, { capEnds: true });
    const hookMesh = makeMesh('pulley_cargo_hook', hookGeo, matIron);
    pulleyGroup.add(hookMesh);
    hookGeo.dispose();
  }

  // ---- 6. Brass Pier Marker Lantern (Rear-Right Corner — Night Focal Affordance) ----
  const lanternGroup = markNamedPart(makeGroup('pier_marker_lantern'));
  animGroup.add(lanternGroup);

  const postTopY = L.deckTopY + Math.max(0.32 * S, (L.coilTopY - L.deckTopY) * 0.85);
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.014 * S], [0.026 * S, 0.024 * S], [0, 0.024 * S]
  ], 10));
  const flange = makeMesh('lantern_post_flange', flangeGeo, matIron);
  flange.position.set(L.lanternX, L.deckTopY - 0.002 * S, L.lanternZ);
  lanternGroup.add(flange);
  flangeGeo.dispose();

  makeStrutBetween(
    'lantern_stanchion_post',
    [L.lanternX, L.deckTopY + 0.004 * S, L.lanternZ],
    [L.lanternX, postTopY, L.lanternZ],
    [0.018 * S, 0.015 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: lanternGroup }
  );

  const rLantern = 0.056 * S;
  const lampBaseY = postTopY - 0.006 * S;
  const lampBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rLantern * 0.72, 0], [rLantern * 1.06, 0.022 * S], [rLantern * 0.96, 0.036 * S], [0, 0.036 * S]
  ], 10));
  const lampBase = makeMesh('lantern_brass_base', lampBaseGeo, matBrass);
  lampBase.position.set(L.lanternX, lampBaseY, L.lanternZ);
  lanternGroup.add(lampBase);
  lampBaseGeo.dispose();

  const lampGlassGeo = makeLatheProfile([
    [0, 0], [rLantern * 0.84, 0], [rLantern * 0.96, 0.045 * S], [rLantern * 0.82, 0.095 * S], [0, 0.095 * S]
  ], 12);
  const lampGlass = makeMesh('lantern_glass_globe', lampGlassGeo, matGlass, false);
  lampGlass.position.set(L.lanternX, lampBaseY + 0.032 * S, L.lanternZ);
  lanternGroup.add(lampGlass);
  lampGlassGeo.dispose();

  const lampCoreGeo = makeLatheProfile([
    [0, 0], [rLantern * 0.34, 0.010 * S], [rLantern * 0.42, 0.036 * S], [rLantern * 0.16, 0.068 * S], [0, 0.076 * S]
  ], 10);
  const lampCore = makeMesh('lantern_emissive_core', lampCoreGeo, matGlow, false);
  lampCore.position.set(L.lanternX, lampBaseY + 0.040 * S, L.lanternZ);
  lanternGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rLantern * 1.16, 0], [rLantern * 1.08, 0.014 * S],
    [rLantern * 0.56, 0.044 * S], [rLantern * 0.24, 0.064 * S], [0, 0.070 * S]
  ], 10));
  const lampCap = makeMesh('lantern_brass_cap', lampCapGeo, matBrass);
  lampCap.position.set(L.lanternX, lampBaseY + 0.124 * S, L.lanternZ);
  lanternGroup.add(lampCap);
  lampCapGeo.dispose();

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [L.coilX, L.coilTopY, L.coilZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.coilX, L.deckTopY + 0.04 * S, L.coilZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.cleatX, hornY + 0.025 * S, L.cleatZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(deckGroup, {
    name: 'col_rigging_deck',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(coilGroup, {
    name: 'col_hemp_coil',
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