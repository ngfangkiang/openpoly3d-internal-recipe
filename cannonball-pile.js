// Asset: cannonball_pile | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Timber ordnance crib with forged iron brackets, close-packed cast-iron cannonball pyramid,
//            optional hooped powder keg with brass deck lantern, slow-match linstock, and naval stencil decals.

export const meta = {
  id: 'cannonball_pile',
  name: 'Cannonball Pile',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'ammo_source', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['pirate', 'naval', 'cannonball', 'ordnance', 'ammo', 'prop', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the cannonball pyramid for mounting a glowing fuse, flag, or small prop',
    slot_1: 'Front-left corner beside the ordnance crib for a powder horn or pickup',
    slot_2: 'Front-right corner beside the ordnance crib for spare ammunition or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'naval_iron',
      options: ['naval_iron', 'corsair_brass', 'siege_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasPowderKeg: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ballRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.115,
      min: 0.09,
      max: 0.145,
      step: 0.005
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
      label: 'Naval 3-Tier Ordnance Pile',
      values: { colorway: 'naval_iron', accentColor: '', stackTiers: 3, hasPowderKeg: true, ballRadius: 0.115, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Shot Rack',
      values: { colorway: 'naval_iron', accentColor: '', stackTiers: 2, hasPowderKeg: false, ballRadius: 0.095, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Corsair Battery Stack',
      values: { colorway: 'corsair_brass', accentColor: '', stackTiers: 4, hasPowderKeg: true, ballRadius: 0.135, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Hot-Shot Stack',
      values: { colorway: 'siege_obsidian', accentColor: '#FF9E2C', stackTiers: 3, hasPowderKeg: true, ballRadius: 0.12, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: '4-Tier Pyramid Only',
      values: { colorway: 'corsair_brass', accentColor: '#00E5FF', stackTiers: 4, hasPowderKeg: false, ballRadius: 0.11, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'naval_deck_cannon',
    'black_powder_keg',
    'wooden_ammo_crate',
    'brass_ship_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['naval_iron', 'corsair_brass', 'siege_obsidian'], 'naval_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackTiers = clampInt(options.stackTiers, 2, 4, 3);
  const hasPowderKeg = options.hasPowderKeg !== undefined ? Boolean(options.hasPowderKeg) : true;
  const ballRadius = clamp(options.ballRadius, 0.09, 0.145, 0.115);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackTiers, hasPowderKeg, ballRadius, nightMode, scale: scaleVal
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
    naval_iron:     { wood: '#8E623B', darkWood: '#634125', iron: '#3A424D', ironDark: '#2B313A', brass: '#D4A24C', rope: '#C8A977', ember: '#FF9E2C' },
    corsair_brass:  { wood: '#7A4A28', darkWood: '#522E17', iron: '#434952', ironDark: '#2E3238', brass: '#E6B84C', rope: '#D6B884', ember: '#FF7B29' },
    siege_obsidian: { wood: '#5A4A3E', darkWood: '#3D322A', iron: '#2D333D', ironDark: '#20252D', brass: '#A9B4C2', rope: '#9E8D74', ember: '#FF5E3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.naval_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBall = ballRadius * S;
  const pitch = rBall * 2.02;
  const layerStepY = Math.sqrt(Math.max(0.0004, (2 * rBall) * (2 * rBall) - 0.5 * pitch * pitch));
  const innerSpan = (stackTiers - 1) * pitch + 2 * rBall;
  const cribInner = innerSpan + 0.026 * S;
  const railThick = 0.068 * S;
  const railH = 0.092 * S;
  const cribOuter = cribInner + 2 * railThick;
  const sleeperH = 0.052 * S;
  const plankH = 0.032 * S;
  const deckTopY = sleeperH + plankH;
  const tier0Y = deckTopY + rBall - 0.008 * S;
  const apexTopY = tier0Y + (stackTiers - 1) * layerStepY + rBall;

  const rKegBelly = 0.165 * S;
  const rKegEnd = 0.132 * S;
  const kegH = 0.43 * S;
  const hoopThick = 0.014 * S;
  const bracketOverhang = 0.018 * S;
  const kegX = cribOuter * 0.5 + bracketOverhang + rKegBelly + hoopThick + 0.036 * S;
  const kegZ = cribOuter * 0.14;
  const rLantern = 0.068 * S;
  const lanternH = 0.19 * S;

  const L = strictLayout({
    S, stackTiers, rBall, pitch, layerStepY, innerSpan, cribInner, railThick, railH,
    cribOuter, sleeperH, plankH, deckTopY, tier0Y, apexTopY,
    rKegBelly, rKegEnd, kegH, hoopThick, bracketOverhang, kegX, kegZ, rLantern, lanternH
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_crib_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: wPreset
  });
  const matDarkWood = makeMat('mat_crib_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: wPreset
  });
  const matIron = makeMat('mat_cannonball_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: wPreset
  });
  const matIronDark = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.ironDark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: wPreset
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.20,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.naval_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_crib_wood) matByName.mat_crib_wood.color.set(p.wood);
    if (matByName.mat_crib_dark_wood) matByName.mat_crib_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cannonball_iron) matByName.mat_cannonball_iron.color.set(p.iron);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.ironDark);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.20);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.45);
    }
  });

  const cribGroup = markNamedPart(makeGroup('ordnance_crib'));
  animGroup.add(cribGroup);

  // 1. Heavy timber bottom skids (rests cleanly at y = 0)
  const skidGeo = makeRoundedBox(0.095 * S, L.sleeperH, L.cribOuter - 0.024 * S, 0.012 * S, 2, smoothVal);
  for (const [idx, sx] of [-1, 1].entries()) {
    const skid = makeMesh(`crib_skid_${idx === 0 ? 'r' : 'l'}`, skidGeo, matDarkWood);
    skid.position.set(sx * (L.cribOuter * 0.34), L.sleeperH * 0.5, 0);
    cribGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Deck planks spanning across skids
  const plankCount = 4;
  const plankGap = 0.008 * S;
  const plankD = (L.cribOuter - 0.02 * S - (plankCount - 1) * plankGap) / plankCount;
  const plankGeo = makeRoundedBox(L.cribOuter - 0.012 * S, L.plankH, plankD, 0.008 * S, 2, smoothVal);
  for (let i = 0; i < plankCount; i++) {
    const pz = -((plankCount - 1) * 0.5) * (plankD + plankGap) + i * (plankD + plankGap);
    const plank = makeMesh(`crib_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matDarkWood);
    plank.position.set(0, L.sleeperH + L.plankH * 0.5, pz);
    plank.rotation.y = (rand() - 0.5) * 0.012;
    cribGroup.add(plank);
  }
  plankGeo.dispose();

  // 3. Perimeter timber containment rails (X-rails trimmed between Z-rails for zero corner Z-fighting)
  const railLongGeo = makeRoundedBox(L.cribOuter, L.railH, L.railThick, 0.012 * S, 2, smoothVal);
  const railShortGeo = makeRoundedBox(L.railThick, L.railH, L.cribInner - 0.004 * S, 0.012 * S, 2, smoothVal);
  const railY = L.deckTopY + L.railH * 0.5 - 0.006 * S;
  const railOffset = L.cribInner * 0.5 + L.railThick * 0.5;

  const railFront = markNamedPart(makeMesh('crib_rail_front', railLongGeo, matWood));
  railFront.position.set(0, railY, railOffset);
  cribGroup.add(railFront);

  const railBack = makeMesh('crib_rail_back', railLongGeo, matWood);
  railBack.position.set(0, railY, -railOffset);
  cribGroup.add(railBack);

  for (const [idx, sx] of [-1, 1].entries()) {
    const railSide = makeMesh(`crib_rail_${idx === 0 ? 'r' : 'l'}`, railShortGeo, matWood);
    railSide.position.set(sx * railOffset, railY, 0);
    cribGroup.add(railSide);
  }
  railLongGeo.dispose();
  railShortGeo.dispose();

  // 4. Forged iron corner L-brackets, chunky 1.5x brass rivets & side lifting rings
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.railH + 0.016 * S, 0.064 * S, 0.010 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const rRing = 0.044 * S;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.010 * S, 8, 14);
  const ringBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.056 * S, 0.006 * S, 1, 3.0));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.cribOuter * 0.5 - 0.020 * S);
      const bz = sz * (L.cribOuter * 0.5 - 0.020 * S);
      const brk = makeMesh(`crib_bracket_${tag}`, bracketGeo, matIronDark);
      brk.position.set(bx, railY + 0.002 * S, bz);
      cribGroup.add(brk);

      const rivZ = makeMesh(`crib_rivet_z_${tag}`, rivetGeo, matBrass);
      rivZ.position.set(bx, railY + 0.016 * S, sz * (L.cribOuter * 0.5 + 0.015 * S));
      cribGroup.add(rivZ);

      const rivX = makeMesh(`crib_rivet_x_${tag}`, rivetGeo, matBrass);
      rivX.position.set(sx * (L.cribOuter * 0.5 + 0.015 * S), railY + 0.016 * S, bz);
      cribGroup.add(rivX);
    }

    const boss = makeMesh(`crib_handle_boss_${sx > 0 ? 'l' : 'r'}`, ringBossGeo, matIronDark);
    boss.position.set(sx * (L.cribOuter * 0.5 + 0.006 * S), railY, 0);
    cribGroup.add(boss);

    const ring = makeMesh(`crib_handle_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = 0.22;
    ring.position.set(sx * (L.cribOuter * 0.5 + 0.022 * S), railY - 0.022 * S, 0);
    cribGroup.add(ring);
  }
  bracketGeo.dispose();
  rivetGeo.dispose();
  ringGeo.dispose();
  ringBossGeo.dispose();

  // 5. Front ordnance stencil plaque + decal & rear iron tie-bar
  const plaqueW = Math.min(L.cribInner * 0.68, 0.32 * S);
  const plaqueH = L.railH * 0.72;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.005 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('ordnance_plaque', plaqueGeo, matDarkWood));
  plaqueMesh.position.set(0, railY, L.cribOuter * 0.5 + 0.009 * S);
  cribGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_ordnance_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8D5B0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18-PDR SHOT', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('ORDNANCE DEPT', w * 0.5, h * 0.76, w - 42);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });
  mountSurfaceDecal('ordnance_front_decal', plaqueMesh, matStencilDecal, [plaqueW * 0.90, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: cribGroup
  });

  const rearTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cribInner * 0.58, 0.028 * S, 0.014 * S, 0.004 * S, 1, 3.0));
  const rearTie = makeMesh('crib_rear_tiebar', rearTieGeo, matIronDark);
  rearTie.position.set(0, railY, -(L.cribOuter * 0.5 + 0.007 * S));
  cribGroup.add(rearTie);
  rearTieGeo.dispose();

  // 6. Close-packed cast-iron cannonball square pyramid (3 seeded forged variants)
  const ballGroup = markNamedPart(makeGroup('cannonball_pyramid'));
  animGroup.add(ballGroup);
  const wSeg = lodSeg(14, 10);
  const hSeg = lodSeg(10, 8);
  const ballGeos = [
    makeSmoothBlob(L.rBall, { wSeg, hSeg, amp: 0.016, freq: 2.8, seed: 11 }),
    makeSmoothBlob(L.rBall, { wSeg, hSeg, amp: 0.018, freq: 3.1, seed: 23 }),
    makeSmoothBlob(L.rBall, { wSeg, hSeg, amp: 0.015, freq: 2.5, seed: 37 })
  ];
  const seamBandGeo = new THREE.TorusGeometry(L.rBall * 0.992, 0.0045 * S, 6, lodSeg(14, 10));

  let ballIndex = 0;
  for (let tier = 0; tier < L.stackTiers; tier++) {
    const count = L.stackTiers - tier;
    const by = L.tier0Y + tier * L.layerStepY;
    for (let ix = 0; ix < count; ix++) {
      for (let iz = 0; iz < count; iz++) {
        ballIndex++;
        const bx = (ix - (count - 1) * 0.5) * L.pitch;
        const bz = (iz - (count - 1) * 0.5) * L.pitch;
        const geo = ballGeos[ballIndex % ballGeos.length];
        const ball = makeMesh(`cannonball_t${tier + 1}_${ballIndex}`, geo, matIron);
        ball.position.set(bx, by, bz);
        ball.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
        ballGroup.add(ball);

        if (tier === L.stackTiers - 1) {
          const seam = makeMesh('cannonball_apex_seam', seamBandGeo, matIronDark);
          seam.position.set(bx, by, bz);
          seam.rotation.set(0.35, 0.6, 0.2);
          ballGroup.add(seam);
        }
      }
    }
  }
  for (const g of ballGeos) g.dispose();
  seamBandGeo.dispose();

  // 7. Coiled hemp deck rope on rear-left rail corner & slow-match linstock torch on front-left corner
  const ropePts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const ang = t * Math.PI * 4.0;
    const rCoil = (0.048 + t * 0.024) * S;
    ropePts.push([
      -L.cribOuter * 0.5 - 0.018 * S - Math.cos(ang) * 0.012 * S,
      L.deckTopY + 0.016 * S + t * 0.042 * S,
      -L.cribOuter * 0.24 + Math.sin(ang) * rCoil
    ]);
  }
  const ropeGeo = makeTaperedTube(ropePts, 0.013 * S, lodSeg(24, 14), 7, { profile: 'round' });
  const ropeCoil = markNamedPart(makeMesh('crib_rope_coil', ropeGeo, matRope));
  cribGroup.add(ropeCoil);
  ropeGeo.dispose();

  // Slow-match linstock holder & ember tip (guarantees localized nightMode glow even without powder keg)
  const linX = -L.cribOuter * 0.5 - 0.022 * S;
  const linZ = L.cribOuter * 0.34;
  const linstockShaft = makeStrutBetween(
    'linstock_shaft',
    [linX, L.sleeperH + 0.02 * S, linZ],
    [linX - 0.055 * S, L.deckTopY + 0.34 * S, linZ + 0.045 * S],
    [0.015 * S, 0.012 * S],
    matDarkWood,
    { embed: 0.01 * S, radialSeg: 8, parent: cribGroup }
  );
  const linstockClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.036 * S, 0.006 * S, 1, 3.0));
  const linstockClamp = makeMesh('linstock_clamp', linstockClampGeo, matBrass);
  linstockClamp.position.set(linX + 0.004 * S, railY, linZ);
  cribGroup.add(linstockClamp);
  linstockClampGeo.dispose();

  const linstockForkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const linstockEmber = markNamedPart(makeMesh('linstock_ember_tip', linstockForkGeo, matEmber, false));
  linstockEmber.position.set(linX - 0.058 * S, L.deckTopY + 0.355 * S, linZ + 0.048 * S);
  cribGroup.add(linstockEmber);
  linstockForkGeo.dispose();

  // 8. Optional companion hooped powder keg + brass deck lantern (sum-of-radii spaced)
  let kegGroup = null;
  if (hasPowderKeg) {
    kegGroup = markNamedPart(makeGroup('companion_powder_keg'));
    kegGroup.position.set(L.kegX, 0, L.kegZ);
    animGroup.add(kegGroup);

    const kegProfile = [
      [0, 0],
      [L.rKegEnd * 0.94, 0],
      [L.rKegEnd, 0.016 * S],
      [L.rKegEnd * 1.08, L.kegH * 0.18],
      [L.rKegBelly, L.kegH * 0.50],
      [L.rKegEnd * 1.08, L.kegH * 0.82],
      [L.rKegEnd, L.kegH - 0.016 * S],
      [L.rKegEnd * 0.92, L.kegH],
      [L.rKegEnd * 0.86, L.kegH - 0.014 * S],
      [0, L.kegH - 0.014 * S]
    ];
    const kegGeo = makeLatheProfile(kegProfile, lodSeg(18, 12));
    const kegBody = markNamedPart(makeMesh('powder_keg_body', kegGeo, matDarkWood));
    kegGroup.add(kegBody);
    kegGeo.dispose();

    const hoopHeights = [0.14, 0.34, 0.66, 0.86];
    for (let hi = 0; hi < hoopHeights.length; hi++) {
      const f = hoopHeights[hi];
      const bellyMix = Math.sin(f * Math.PI);
      const rHoop = L.rKegEnd + (L.rKegBelly - L.rKegEnd) * bellyMix + 0.007 * S;
      const hoopBandGeo = makeLatheProfile([
        [rHoop - 0.004 * S, -0.014 * S],
        [rHoop + L.hoopThick * 0.5, -0.012 * S],
        [rHoop + L.hoopThick * 0.5, 0.012 * S],
        [rHoop - 0.004 * S, 0.014 * S]
      ], lodSeg(18, 12));
      const hoop = makeMesh(`powder_keg_hoop_${hi + 1}`, hoopBandGeo, matIronDark);
      hoop.position.set(0, L.kegH * f, 0);
      kegGroup.add(hoop);
      hoopBandGeo.dispose();
    }

    const bungGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.019 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const bung = makeMesh('powder_keg_bung', bungGeo, matWood);
    bung.rotation.x = Math.PI * 0.5;
    bung.position.set(0, L.kegH * 0.50, L.rKegBelly - 0.008 * S);
    kegGroup.add(bung);
    bungGeo.dispose();

    const matKegDecal = makeCanvasDecal('mat_powder_keg_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1F16';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFCA3A';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('POWDER', w * 0.5, h * 0.52, w - 32);
    }, { width: 192, height: 96, roughness: 0.52, metalness: 0.1 });
    mountSurfaceDecal('powder_keg_stencil', kegBody, matKegDecal, [0.15 * S, 0.075 * S], {
      face: '+z',
      offsetUV: [0, 0.08 * S],
      surfaceOffset: 0.006 * S,
      conformToSurface: 'auto',
      parent: kegGroup
    });

    // Brass deck lantern seated inside recessed keg top
    const lanternBaseY = L.kegH - 0.016 * S;
    const lBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.06, 0], [L.rLantern * 0.96, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const lBase = markNamedPart(makeMesh('deck_lantern_base', lBaseGeo, matBrass));
    lBase.position.set(0, lanternBaseY, 0);
    kegGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [L.rLantern * 0.72, 0],
      [L.rLantern * 0.78, L.lanternH * 0.30],
      [L.rLantern * 0.72, L.lanternH * 0.62]
    ], 12);
    const lGlass = makeMesh('deck_lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(0, lanternBaseY + 0.028 * S, 0);
    kegGroup.add(lGlass);
    lGlassGeo.dispose();

    const flameGeo = makeSmoothBlob(L.rLantern * 0.34, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 5
    });
    const lFlame = markNamedPart(makeMesh('deck_lantern_flame', flameGeo, matEmber, false));
    lFlame.position.set(0, lanternBaseY + 0.032 * S + L.lanternH * 0.28, 0);
    kegGroup.add(lFlame);
    flameGeo.dispose();

    const lCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.10, 0],
      [L.rLantern * 0.82, 0.034 * S],
      [L.rLantern * 0.44, 0.056 * S],
      [0, 0.062 * S]
    ], 12);
    const lCap = makeMesh('deck_lantern_cap', lCapGeo, matBrass);
    lCap.position.set(0, lanternBaseY + 0.026 * S + L.lanternH * 0.60, 0);
    kegGroup.add(lCap);
    lCapGeo.dispose();

    for (let si = 0; si < 4; si++) {
      const ang = (si * Math.PI) * 0.5 + Math.PI * 0.25;
      const sx = Math.cos(ang) * L.rLantern * 0.90;
      const sz = Math.sin(ang) * L.rLantern * 0.90;
      makeStrutBetween(
        `deck_lantern_guard_${si + 1}`,
        [sx, lanternBaseY + 0.024 * S, sz],
        [sx, lanternBaseY + 0.032 * S + L.lanternH * 0.62, sz],
        0.0065 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: kegGroup }
      );
    }

    const bailGeo = new THREE.TorusGeometry(L.rLantern * 0.42, 0.007 * S, 6, 12, Math.PI);
    const lBail = makeMesh('deck_lantern_bail', bailGeo, matIronDark);
    lBail.position.set(0, lanternBaseY + 0.082 * S + L.lanternH * 0.60, 0);
    kegGroup.add(lBail);
    bailGeo.dispose();

    addAutoCollider(kegGroup, {
      name: 'col_powder_keg',
      type: 'capsule',
      parentNode: kegGroup,
      layer: 'prop'
    });
  }

  // Sockets & primary collider
  addSocket('top_stack', animGroup, [0, L.apexTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-(L.cribOuter * 0.5 + 0.14 * S), 0, L.cribOuter * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.cribOuter * 0.5 + 0.14 * S, 0, -L.cribOuter * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([cribGroup, ballGroup], {
    name: 'col_cannonball_pile',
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