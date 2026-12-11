// Asset: arcana_tarot_deck | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase | Pivot: bottom-center
// Stylized vinyl-chibi tarot tray with gilded deck, ribbon wrap, fanned Major Arcana spread, and brass-cradled scrying crystal.

export const meta = {
  id: 'arcana_tarot_deck',
  name: 'Arcana Tarot Deck',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_game', 'mystical_prop', 'customizable_colorway'],
  sceneTags: ['tarot', 'deck', 'cards', 'boardgame', 'mystical', 'tabletop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for picking up or placing the tarot deck tray',
    card_draw_slot: 'Focal slot above the tarot spread for mystical VFX or drawn card highlights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celestial_indigo',
      options: ['celestial_indigo', 'crimson_velvet', 'emerald_oracle']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.075,
      min: 0.045,
      max: 0.115,
      step: 0.01
    },
    hasFannedSpread: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Celestial Indigo Deck',
      values: { colorway: 'celestial_indigo', accentColor: '', deckHeight: 0.075, hasFannedSpread: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Oracle Deck',
      values: { colorway: 'emerald_oracle', accentColor: '', deckHeight: 0.045, hasFannedSpread: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Arcana',
      values: { colorway: 'crimson_velvet', accentColor: '', deckHeight: 0.115, hasFannedSpread: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Astral Night Divination',
      values: { colorway: 'celestial_indigo', accentColor: '#00E5FF', deckHeight: 0.085, hasFannedSpread: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Stacked Collector Case',
      values: { colorway: 'crimson_velvet', accentColor: '#FF9E2C', deckHeight: 0.095, hasFannedSpread: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'polyhedral_dice_set',
    'brass_astrology_orb',
    'velvet_fortune_mat',
    'wax_sealed_grimoire'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celestial_indigo', 'crimson_velvet', 'emerald_oracle'], 'celestial_indigo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckHeight = clamp(options.deckHeight, 0.045, 0.115, 0.075);
  const hasFannedSpread = options.hasFannedSpread !== undefined ? Boolean(options.hasFannedSpread) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckHeight, hasFannedSpread, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    celestial_indigo: {
      wood: '#5E3C26', velvet: '#272959', ribbon: '#3F4EA8',
      brass: '#D4A24C', gilt: '#E8BC52', card: '#FFF6E5', gem: '#00E5FF',
      cardBg: '#1D2048', cardInk: '#F0C860'
    },
    crimson_velvet: {
      wood: '#6A3826', velvet: '#6E1E2E', ribbon: '#C93B4B',
      brass: '#DCAA48', gilt: '#F2C55A', card: '#FFF4E0', gem: '#FF3B6B',
      cardBg: '#4A1522', cardInk: '#F5CE68'
    },
    emerald_oracle: {
      wood: '#5A4028', velvet: '#1D4D3B', ribbon: '#2E7D5B',
      brass: '#CFA04E', gilt: '#E6B84C', card: '#F9F3E3', gem: '#4EE6A0',
      cardBg: '#15382B', cardInk: '#E8C568'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celestial_indigo;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const trayW = 0.52 * S;
  const trayH = 0.046 * S;
  const trayD = 0.36 * S;
  const border = 0.028 * S;
  const footH = 0.014 * S;
  const recessDepth = trayH * 0.56;
  const recessFloorY = footH + trayH - recessDepth;
  const innerW = trayW - border * 2;
  const innerD = trayD - border * 2;
  const linerH = 0.008 * S;
  const velvetTopY = recessFloorY + linerH;
  const cardW = 0.142 * S;
  const cardD = 0.220 * S;
  const deckH = deckHeight * S;
  const cardT = 0.006 * S;
  const deckX = -0.125 * S;
  const deckZ = 0.0;
  const miniCardW = 0.112 * S;
  const miniCardD = 0.172 * S;
  const rCrystal = 0.032 * S;
  const rFoot = 0.022 * S;
  const rRivet = 0.006 * S;
  const rCoin = 0.020 * S;
  const crystalX = hasFannedSpread ? 0.168 * S : 0.105 * S;
  const crystalZ = hasFannedSpread ? -0.100 * S : 0.0;

  const L = strictLayout({
    S, trayW, trayH, trayD, border, footH, recessDepth, recessFloorY,
    innerW, innerD, linerH, velvetTopY, cardW, cardD, deckH, cardT,
    deckX, deckZ, miniCardW, miniCardD, rCrystal, rFoot, rRivet, rCoin,
    crystalX, crystalZ, hasFannedSpread
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_ribbon_silk', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.44, metalness: 0.05
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGilt = makeMat('mat_card_gilt', 'metal_hardware', {
    color: pal.gilt, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCard = makeMat('mat_card_stock', 'primary_surface', {
    color: pal.card, roughness: 0.52, metalness: 0.02
  });
  const matGem = makeMat('mat_crystal_core', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celestial_indigo;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
    if (matByName.mat_ribbon_silk) matByName.mat_ribbon_silk.color.set(p.ribbon);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_card_gilt) matByName.mat_card_gilt.color.set(p.gilt);
    if (matByName.mat_card_stock) matByName.mat_card_stock.color.set(p.card);
    if (matByName.mat_crystal_core) {
      matByName.mat_crystal_core.color.set(gHex);
      setDayEmissive(matByName.mat_crystal_core, gHex, 0.22);
      setNightEmissive(matByName.mat_crystal_core, gHex, 1.35);
    }
  });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.border, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tarot_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const linerGeo = makeRoundedBox(L.innerW - 0.008 * S, L.linerH, L.innerD - 0.008 * S, 0.003 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('tarot_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.recessFloorY + L.linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFoot * 0.78, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.84, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.008 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.trayW * 0.5 - 0.044 * S), 0, sz * (L.trayD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const corner = makeMesh(`tray_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.trayW * 0.5 - 0.011 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.011 * S));
      animGroup.add(corner);

      const rivF = makeMesh(`tray_rivet_z_${tag}`, rivetGeo, matGilt);
      rivF.position.set(sx * (L.trayW * 0.5 - 0.014 * S), L.footH + L.trayH * 0.56, sz * (L.trayD * 0.5 + 0.008 * S));
      animGroup.add(rivF);

      const rivX = makeMesh(`tray_rivet_x_${tag}`, rivetGeo, matGilt);
      rivX.position.set(sx * (L.trayW * 0.5 + 0.008 * S), L.footH + L.trayH * 0.56, sz * (L.trayD * 0.5 - 0.014 * S));
      animGroup.add(rivX);
    }

    const handleGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14);
    const handle = makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(sx * (L.trayW * 0.5 + 0.008 * S), L.footH + L.trayH * 0.48, 0);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.016 * S], [0.042 * S, 0.016 * S], [0.032 * S, -0.014 * S], [0, -0.022 * S], [-0.032 * S, -0.014 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const clasp = markNamedPart(makeMesh('tray_front_clasp', claspGeo, matBrass));
  clasp.position.set(0, L.footH + L.trayH * 0.52, L.trayD * 0.5 + 0.004 * S);
  animGroup.add(clasp);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const claspGem = makeMesh('tray_clasp_gem', claspGemGeo, matGem, false);
  claspGem.position.set(0, L.footH + L.trayH * 0.52, L.trayD * 0.5 + 0.013 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const backPlate = makeMesh('tray_rear_spine_plate', backPlateGeo, matBrass);
  backPlate.position.set(0, L.footH + L.trayH * 0.52, -(L.trayD * 0.5 + 0.004 * S));
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const deckBlockGeo = makeRoundedBox(L.cardW, L.deckH, L.cardD, 0.007 * S, 2, 2.4);
  const deckBlock = markNamedPart(makeMesh('tarot_deck_stack', deckBlockGeo, matGilt));
  deckBlock.position.set(L.deckX, L.velvetTopY + L.deckH * 0.5 - 0.002 * S, L.deckZ);
  animGroup.add(deckBlock);
  deckBlockGeo.dispose();

  const sliceGeo = makeRoundedBox(L.cardW + 0.003 * S, 0.005 * S, L.cardD + 0.003 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const frac = 0.24 + i * 0.26;
    const slice = makeMesh(`tarot_deck_slice_${i + 1}`, sliceGeo, matCard);
    slice.position.set(L.deckX, L.velvetTopY + L.deckH * frac, L.deckZ);
    slice.rotation.y = (rand() - 0.5) * 0.04;
    animGroup.add(slice);
  }
  sliceGeo.dispose();

  const topCardGeo = makeRoundedBox(L.cardW + 0.002 * S, L.cardT, L.cardD + 0.002 * S, 0.003 * S, 1, 2.5);
  const topCard = markNamedPart(makeMesh('tarot_deck_top_card', topCardGeo, matCard));
  const topCardY = L.velvetTopY + L.deckH + L.cardT * 0.5 - 0.002 * S;
  topCard.position.set(L.deckX, topCardY, L.deckZ);
  animGroup.add(topCard);
  topCardGeo.dispose();

  const matDeckBackDecal = makeCanvasDecal('mat_tarot_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cardBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.cardInk;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.5);
    ctx2d.strokeStyle = pal.cardInk;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(0, 0, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.cardInk;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(Math.cos(a) * w * 0.06, Math.sin(a) * w * 0.06);
      ctx2d.lineTo(Math.cos(a + 0.18) * w * 0.14, Math.sin(a + 0.18) * w * 0.14);
      ctx2d.lineTo(Math.cos(a) * w * 0.32, Math.sin(a) * w * 0.32);
      ctx2d.lineTo(Math.cos(a - 0.18) * w * 0.14, Math.sin(a - 0.18) * w * 0.14);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = gemHex;
    ctx2d.beginPath();
    ctx2d.arc(0, 0, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.restore();
    ctx2d.fillStyle = pal.cardInk;
    for (const cy of [h * 0.16, h * 0.84]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, cy, w * 0.085, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.cardBg;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.54, cy, w * 0.068, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.cardInk;
    }
  }, { width: 256, height: 384, roughness: 0.38, metalness: 0.20 });

  mountSurfaceDecal('tarot_deck_back_art', topCard, matDeckBackDecal, [L.cardW * 0.90, L.cardD * 0.90], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const ribbonGeo = makeRoundedBox(L.cardW + 0.012 * S, L.deckH + L.cardT + 0.008 * S, 0.028 * S, 0.004 * S, 1, 2.4);
  const ribbonWrap = markNamedPart(makeMesh('tarot_ribbon_wrap', ribbonGeo, matRibbon));
  ribbonWrap.position.set(L.deckX, L.velvetTopY + (L.deckH + L.cardT) * 0.5 - 0.001 * S, L.deckZ);
  animGroup.add(ribbonWrap);
  ribbonGeo.dispose();

  const ribbonTailGeo = makeRoundedBox(0.026 * S, 0.004 * S, 0.044 * S, 0.002 * S, 1, 2.4);
  const ribbonTail = makeMesh('tarot_ribbon_tail', ribbonTailGeo, matRibbon);
  ribbonTail.position.set(L.deckX - 0.042 * S, L.velvetTopY + 0.002 * S, L.cardD * 0.5 + 0.014 * S);
  ribbonTail.rotation.y = 0.28;
  animGroup.add(ribbonTail);
  ribbonTailGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, 0.005 * S], [0.015 * S, 0.008 * S], [0, 0.008 * S]
  ], 14));
  const ribbonCharm = makeMesh('tarot_ribbon_seal', charmGeo, matBrass);
  ribbonCharm.position.set(L.deckX, topCardY + L.cardT * 0.5 + 0.003 * S, L.deckZ);
  animGroup.add(ribbonCharm);
  charmGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCrystal * 0.92, 0], [L.rCrystal * 0.98, 0.010 * S],
    [L.rCrystal * 0.78, 0.016 * S], [0, 0.012 * S]
  ], 16));
  const cradleMesh = markNamedPart(makeMesh('crystal_brass_cradle', cradleGeo, matBrass));
  cradleMesh.position.set(L.crystalX, L.velvetTopY - 0.002 * S, L.crystalZ);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, 0.028 * S, 0.009 * S, 0.002 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 + 0.35;
    const prong = makeMesh(`crystal_prong_${i + 1}`, prongGeo, matBrass);
    prong.position.set(
      L.crystalX + Math.cos(a) * L.rCrystal * 0.78,
      L.velvetTopY + 0.016 * S,
      L.crystalZ + Math.sin(a) * L.rCrystal * 0.78
    );
    prong.rotation.y = -a;
    prong.rotation.z = 0.22;
    animGroup.add(prong);
  }
  prongGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.crystalX, L.velvetTopY + 0.036 * S, L.crystalZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 8, spinAxis: 'y' }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal * 0.88, 0)));
  crystalGeo.scale(0.92, 1.28, 0.92);
  const crystalMesh = markNamedPart(makeMesh('scrying_crystal_core', crystalGeo, matGem, false));
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  if (L.hasFannedSpread) {
    const makeArcanaFaceDecal = (matName, roman, title, motif) => makeCanvasDecal(matName, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FBF2DE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.cardBg;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.strokeStyle = pal.cardInk;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(24, 24, w - 48, h - 48);

      ctx2d.fillStyle = pal.cardBg;
      ctx2d.fillRect(32, 54, w - 64, h - 134);

      ctx2d.fillStyle = pal.cardInk;
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(roman, w * 0.5, 46, w - 70);

      ctx2d.save();
      ctx2d.translate(w * 0.5, h * 0.46);
      if (motif === 'star') {
        ctx2d.fillStyle = gemHex;
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          const rOut = i % 2 === 0 ? w * 0.24 : w * 0.16;
          ctx2d.beginPath();
          ctx2d.moveTo(0, 0);
          ctx2d.lineTo(Math.cos(a + 0.22) * w * 0.07, Math.sin(a + 0.22) * w * 0.07);
          ctx2d.lineTo(Math.cos(a) * rOut, Math.sin(a) * rOut);
          ctx2d.lineTo(Math.cos(a - 0.22) * w * 0.07, Math.sin(a - 0.22) * w * 0.07);
          ctx2d.closePath();
          ctx2d.fill();
        }
        ctx2d.fillStyle = pal.cardInk;
        ctx2d.beginPath();
        ctx2d.arc(0, 0, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
      } else if (motif === 'sun') {
        ctx2d.fillStyle = pal.cardInk;
        ctx2d.beginPath();
        ctx2d.arc(0, 0, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.cardInk;
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6;
          ctx2d.beginPath();
          ctx2d.moveTo(Math.cos(a) * w * 0.17, Math.sin(a) * w * 0.17);
          ctx2d.lineTo(Math.cos(a) * w * 0.26, Math.sin(a) * w * 0.26);
          ctx2d.stroke();
        }
      } else {
        ctx2d.fillStyle = pal.cardInk;
        ctx2d.beginPath();
        ctx2d.arc(0, 0, w * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.cardBg;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.07, -w * 0.02, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.restore();

      ctx2d.fillStyle = pal.cardBg;
      ctx2d.font = 'bold 24px serif';
      ctx2d.fillText(title, w * 0.5, h - 32, w - 70);
    }, { width: 256, height: 384, roughness: 0.42, metalness: 0.12 });

    const fanSpecs = [
      { idx: 1, x: 0.055 * S, y: L.velvetTopY + 0.003 * S, z: 0.016 * S, ry: 0.18, roman: 'XVIII', title: 'THE MOON', motif: 'moon' },
      { idx: 2, x: 0.085 * S, y: L.velvetTopY + 0.011 * S, z: 0.026 * S, ry: -0.04, roman: 'XIX', title: 'THE SUN', motif: 'sun' },
      { idx: 3, x: 0.115 * S, y: L.velvetTopY + 0.019 * S, z: 0.036 * S, ry: -0.22, roman: 'XVII', title: 'THE STAR', motif: 'star' }
    ];

    const fanCardGeo = makeRoundedBox(L.miniCardW, L.cardT, L.miniCardD, 0.003 * S, 1, 2.5);
    for (const sp of fanSpecs) {
      const cardMesh = markNamedPart(makeMesh(`tarot_fanned_card_${sp.idx}`, fanCardGeo, matCard));
      cardMesh.position.set(sp.x, sp.y, sp.z);
      cardMesh.rotation.y = sp.ry;
      animGroup.add(cardMesh);

      const matFace = makeArcanaFaceDecal(`mat_tarot_face_${sp.idx}`, sp.roman, sp.title, sp.motif);
      mountSurfaceDecal(`tarot_fanned_art_${sp.idx}`, cardMesh, matFace, [L.miniCardW * 0.88, L.miniCardD * 0.88], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: animGroup
      });
    }
    fanCardGeo.dispose();

    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rCoin, 0], [L.rCoin, 0.006 * S], [L.rCoin * 0.84, 0.008 * S], [0, 0.008 * S]
    ], 14));
    for (const [ci, cx, cz] of [[1, 0.052 * S, -0.105 * S], [2, 0.098 * S, -0.112 * S]]) {
      const coin = makeMesh(`tarot_astro_coin_${ci}`, coinGeo, matGilt);
      coin.position.set(cx, L.velvetTopY - 0.001 * S, cz);
      animGroup.add(coin);
    }
    coinGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('card_draw_slot', animGroup, [L.hasFannedSpread ? 0.095 * S : L.deckX, L.velvetTopY + L.deckH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tarot_tray',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}