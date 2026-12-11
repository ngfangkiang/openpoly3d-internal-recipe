// Asset: inn_guest_ledger | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized medieval innkeeper's counter plinth with hinged leather guest ledger,
// calligraphy parchment spread, inkwell & feather quill, brass call bell, and tallow candle.

export const meta = {
  id: 'inn_guest_ledger',
  name: 'Inn Guest Ledger',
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
  affordances: ['placeable_floor', 'openable_container', 'readable_lore', 'customizable_colorway'],
  sceneTags: ['inn', 'tavern', 'ledger', 'book', 'fantasy', 'medieval', 'prop', 'desk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open parchment ledger page spread for placing seals, coins, or quest notes',
    top_stack: 'Top center of closed leather ledger cover for stacking small tavern props',
    slot_1: 'Right-hand desk tray slot for inkwell, key ring, or counter trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hearth_oak',
      options: ['hearth_oak', 'royal_velvet', 'midnight_tavern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deskWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.76,
      max: 1.12,
      step: 0.04
    },
    hasCandleLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.6,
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
      label: 'Hearth Oak Reception Ledger',
      values: { colorway: 'hearth_oak', accentColor: '', deskWidth: 0.90, hasCandleLamp: true, openAmount: 0.6, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Tavern Registry',
      values: { colorway: 'midnight_tavern', accentColor: '', deskWidth: 0.76, hasCandleLamp: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Royal Inn Desk',
      values: { colorway: 'royal_velvet', accentColor: '', deskWidth: 1.12, hasCandleLamp: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Midnight Check-In',
      values: { colorway: 'midnight_tavern', accentColor: '#FF9E2C', deskWidth: 0.94, hasCandleLamp: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Gilded Day Ledger',
      values: { colorway: 'royal_velvet', accentColor: '#FF3B6B', deskWidth: 1.04, hasCandleLamp: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tavern_room_key_rack',
    'wooden_mug_tankard',
    'brass_wall_sconce',
    'medieval_coin_strongbox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFeatherGeo, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hearth_oak', 'royal_velvet', 'midnight_tavern'], 'hearth_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deskWidth = clamp(options.deskWidth, 0.76, 1.12, 0.90);
  const hasCandleLamp = options.hasCandleLamp !== undefined ? Boolean(options.hasCandleLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deskWidth, hasCandleLamp, openAmount, nightMode, scale: scaleVal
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
    hearth_oak: {
      wood: '#8E5B32',
      woodDark: '#5E3B20',
      leather: '#6D2C26',
      blotter: '#2F5D46',
      brass: '#D8A648',
      iron: '#3C434E',
      ribbon: '#C93B4B',
      quill: '#FFF4E0',
      ink: '#1A2D4F',
      wax: '#F5E7CC',
      gem: '#FF9E2C'
    },
    royal_velvet: {
      wood: '#6B4226',
      woodDark: '#472B19',
      leather: '#283F73',
      blotter: '#7A2434',
      brass: '#E5B952',
      iron: '#3A3E4A',
      ribbon: '#E5B952',
      quill: '#FCE8D5',
      ink: '#1F1B4A',
      wax: '#FFF5E1',
      gem: '#FF3B6B'
    },
    midnight_tavern: {
      wood: '#543C2C',
      woodDark: '#36261C',
      leather: '#3E2B3D',
      blotter: '#243C4A',
      brass: '#C99846',
      iron: '#2E343D',
      ribbon: '#D4573B',
      quill: '#EFE4D4',
      ink: '#142638',
      wax: '#EDE0C5',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hearth_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const deskW = deskWidth * S;
  const deskD = 0.54 * S;
  const footH = 0.036 * S;
  const plinthH = 0.094 * S;
  const borderW = 0.032 * S;
  const recessDepth = 0.014 * S;
  const deckY = footH + plinthH;
  const bayFloorY = deckY - recessDepth;
  const blotterH = 0.008 * S;
  const blotterTopY = bayFloorY + blotterH;

  const ledgerW = Math.min(deskW * 0.56, 0.52 * S);
  const ledgerD = 0.36 * S;
  const ledgerX = -deskW * 0.5 + 0.056 * S + ledgerW * 0.5;
  const ledgerZ = 0.014 * S;
  const backCoverH = 0.015 * S;
  const pageBlockH = 0.054 * S;
  const frontCoverH = 0.015 * S;
  const ledgerBaseY = blotterTopY - 0.004 * S;
  const pageTopY = ledgerBaseY + backCoverH + pageBlockH;
  const lidHingeY = pageTopY + frontCoverH * 0.5;
  const lidHingeZ = ledgerZ - ledgerD * 0.5;

  const rightZoneMinX = ledgerX + ledgerW * 0.5 + 0.028 * S;
  const rightZoneMaxX = deskW * 0.5 - 0.044 * S;
  const rightZoneX = (rightZoneMinX + rightZoneMaxX) * 0.5;
  const candleZ = -0.105 * S;
  const inkZ = 0.045 * S;
  const bellZ = 0.145 * S;
  const rSaucer = 0.064 * S;
  const rInk = 0.038 * S;
  const rBell = 0.036 * S;
  const rWax = 0.026 * S;
  const waxH = 0.118 * S;

  const L = strictLayout({
    S, deskW, deskD, footH, plinthH, borderW, recessDepth, deckY, bayFloorY,
    blotterH, blotterTopY, ledgerW, ledgerD, ledgerX, ledgerZ,
    backCoverH, pageBlockH, frontCoverH, ledgerBaseY, pageTopY, lidHingeY, lidHingeZ,
    rightZoneMinX, rightZoneMaxX, rightZoneX, candleZ, inkZ, bellZ,
    rSaucer, rInk, rBell, rWax, waxH, hasCandleLamp
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_desk_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03
  });
  const matLeather = makeMat('mat_ledger_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
  });
  const matBlotter = makeMat('mat_desk_blotter', 'cloth_accent', {
    color: pal.blotter, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_ledger_paper', 'secondary_trim', {
    color: '#F6EBD4', roughness: 0.86, metalness: 0.0, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_hardware_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRibbon = makeMat('mat_ledger_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.72, metalness: 0.02, microKind: 'cloth'
  });
  const matQuill = makeMat('mat_quill_feather', 'secondary_trim', {
    color: pal.quill, roughness: 0.64, metalness: 0.02
  });
  const matInk = makeMat('mat_ink_liquid', 'glass_clear', {
    color: pal.ink, roughness: 0.12, metalness: 0.18
  });
  const matGlass = makeMat('mat_inkwell_glass', 'glass_clear', {
    color: '#C7E8F5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matWax = makeMat('mat_candle_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_candle_flame_core', 'emissive_core', {
    color: '#FFF4C2', roughness: 0.14, metalness: 0.0,
    emissive: '#FFAE38', emissiveIntensity: nightMode ? 2.1 : 0.95,
    dayEmissive: '#FFAE38', dayEmissiveIntensity: 0.95,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 2.1
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hearth_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
    if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
    if (matByName.mat_ledger_leather) matByName.mat_ledger_leather.color.set(p.leather);
    if (matByName.mat_desk_blotter) matByName.mat_desk_blotter.color.set(p.blotter);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_hardware_iron) matByName.mat_hardware_iron.color.set(p.iron);
    if (matByName.mat_ledger_ribbon) matByName.mat_ledger_ribbon.color.set(p.ribbon);
    if (matByName.mat_quill_feather) matByName.mat_quill_feather.color.set(p.quill);
    if (matByName.mat_ink_liquid) matByName.mat_ink_liquid.color.set(p.ink);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.35);
    }
    if (matByName.mat_candle_flame_core) {
      setDayEmissive(matByName.mat_candle_flame_core, '#FFAE38', 0.95);
      setNightEmissive(matByName.mat_candle_flame_core, '#FF9E2C', 2.1);
    }
  });

  // 1. Recessed Oak Reception Desk Plinth & Hardware
  const plinthGeo = makeRecessedPanel(L.deskW, L.plinthH, L.deskD, L.borderW, L.recessDepth, 0.012 * S, { upAxis: '+y' });
  const plinthMesh = markNamedPart(makeMesh('desk_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const blotterGeo = makeRoundedBox(L.deskW - L.borderW * 2.15, L.blotterH, L.deskD - L.borderW * 2.15, 0.003 * S, 1, 2.4);
  const blotterMesh = markNamedPart(makeMesh('desk_blotter_mat', blotterGeo, matBlotter));
  blotterMesh.position.set(0, L.bayFloorY + L.blotterH * 0.5, 0);
  animGroup.add(blotterMesh);
  blotterGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.048 * S, 0.012 * S], [0.044 * S, 0.026 * S],
    [0.036 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plinthH + 0.008 * S, 0.044 * S, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`desk_foot_${tag}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.deskW * 0.5 - 0.068 * S), 0, sz * (L.deskD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`desk_corner_bracket_${tag}`, cornerBracketGeo, matBrass);
      bracket.position.set(sx * (L.deskW * 0.5 - 0.014 * S), L.footH + L.plinthH * 0.5, sz * (L.deskD * 0.5 - 0.014 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`desk_corner_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.deskW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.72, sz * (L.deskD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();

  const backMoldingGeo = makeRoundedBox(L.deskW - 0.10 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const backMolding = makeMesh('desk_rear_molding', backMoldingGeo, matWoodDark);
  backMolding.position.set(0, L.footH + L.plinthH * 0.52, -L.deskD * 0.5 - 0.004 * S);
  animGroup.add(backMolding);
  backMoldingGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 8, 14);
  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  for (const [idx, px] of [[-L.deskW * 0.28], [L.deskW * 0.28]].map((v, i) => [i + 1, v[0]])) {
    const plate = makeMesh(`desk_front_pull_plate_${idx}`, pullPlateGeo, matBrass);
    plate.position.set(px, L.footH + L.plinthH * 0.5, L.deskD * 0.5 + 0.003 * S);
    animGroup.add(plate);

    const ring = makeMesh(`desk_front_pull_ring_${idx}`, pullRingGeo, matIron);
    ring.position.set(px, L.footH + L.plinthH * 0.42, L.deskD * 0.5 + 0.012 * S);
    animGroup.add(ring);
  }
  pullRingGeo.dispose();
  pullPlateGeo.dispose();

  const matDeskPlaque = makeCanvasDecal('mat_desk_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B952';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9A';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUEST REGISTRY', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('desk_front_nameplate', plinthMesh, matDeskPlaque, [0.22 * S, 0.052 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Leather-Bound Guest Ledger Base, Ribbed Spine & Parchment Page Block
  const backCoverGeo = makeRoundedBox(L.ledgerW, L.backCoverH, L.ledgerD, 0.005 * S, 2, smooth);
  const backCoverMesh = markNamedPart(makeMesh('ledger_back_cover', backCoverGeo, matLeather));
  backCoverMesh.position.set(L.ledgerX, L.ledgerBaseY + L.backCoverH * 0.5, L.ledgerZ);
  animGroup.add(backCoverMesh);
  backCoverGeo.dispose();

  const pageW = L.ledgerW - 0.026 * S;
  const pageD = L.ledgerD - 0.022 * S;
  const pageBlockGeo = makeRoundedBox(pageW, L.pageBlockH, pageD, 0.004 * S, 2, 2.6);
  const pageBlockMesh = markNamedPart(makeMesh('ledger_page_block', pageBlockGeo, matPaper));
  pageBlockMesh.position.set(L.ledgerX, L.ledgerBaseY + L.backCoverH + L.pageBlockH * 0.5 - 0.002 * S, L.ledgerZ + 0.004 * S);
  animGroup.add(pageBlockMesh);
  pageBlockGeo.dispose();

  const spineH = L.backCoverH + L.pageBlockH + L.frontCoverH * 0.4;
  const spineGeo = makeRoundedBox(L.ledgerW + 0.008 * S, spineH, 0.026 * S, 0.009 * S, 2, 2.1);
  const spineMesh = markNamedPart(makeMesh('ledger_spine', spineGeo, matLeather));
  spineMesh.position.set(L.ledgerX, L.ledgerBaseY + spineH * 0.5, L.lidHingeZ - 0.008 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const spineRibGeo = makeRoundedBox(0.018 * S, spineH + 0.006 * S, 0.032 * S, 0.006 * S, 1, 2.2);
  for (const [rIdx, frac] of [[-0.36], [-0.12], [0.12], [0.36]].map((v, i) => [i + 1, v[0]])) {
    const rib = makeMesh(`ledger_spine_rib_${rIdx}`, spineRibGeo, matLeather);
    rib.position.set(L.ledgerX + frac * L.ledgerW, L.ledgerBaseY + spineH * 0.5, L.lidHingeZ - 0.009 * S);
    animGroup.add(rib);
  }
  spineRibGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.026 * S], [0.009 * S, -0.026 * S], [0.011 * S, -0.018 * S],
    [0.011 * S, 0.018 * S], [0.009 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  for (const [hIdx, hx] of [[-L.ledgerW * 0.25], [L.ledgerW * 0.25]].map((v, i) => [i + 1, v[0]])) {
    const knuckle = makeMesh(`ledger_hinge_knuckle_${hIdx}`, hingeBarrelGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(L.ledgerX + hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  hingeBarrelGeo.dispose();

  const matPageDecal = makeCanvasDecal('mat_ledger_pages_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EBD1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E6F3A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);

    ctx2d.fillStyle = '#4B2A14';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THE GOLDEN GRIFFIN INN', w * 0.5, 58, w - 70);

    ctx2d.fillStyle = '#7B4A23';
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('DATE     |     GUEST NAME     |     ROOM     |     COIN', w * 0.5, 92, w - 70);

    ctx2d.strokeStyle = '#B89B74';
    ctx2d.lineWidth = 1.5;
    for (let row = 0; row < 6; row++) {
      const ry = 128 + row * 38;
      ctx2d.beginPath();
      ctx2d.moveTo(34, ry);
      ctx2d.lineTo(w - 34, ry);
      ctx2d.stroke();
    }

    const entries = [
      '12 Oct   Alden of Oakvale      Rm 04     4 gp',
      '12 Oct   Lyra Mistwood         Rm 07     6 gp',
      '13 Oct   Bram Ironfoot         Rm 02     3 gp',
      '13 Oct   Sera Dawnblade        Rm 09     8 gp',
      '14 Oct   Tovin Kettlebell      Rm 05     4 gp'
    ];
    ctx2d.fillStyle = '#2B221C';
    ctx2d.font = 'italic 18px Georgia, serif';
    ctx2d.textAlign = 'left';
    for (let i = 0; i < entries.length; i++) {
      ctx2d.fillText(entries[i], 42, 122 + i * 38, w - 84);
    }

    ctx2d.fillStyle = '#B82E3A';
    ctx2d.beginPath();
    ctx2d.arc(w - 66, h - 58, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B952';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w - 66, h - 58, 14, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 512, height: 384, roughness: 0.84, metalness: 0.0 });
  mountSurfaceDecal('ledger_open_page_sheet', pageBlockMesh, matPageDecal, [pageW * 0.92, pageD * 0.90], {
    face: '+y',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const ribbonGeo = makeTaperedTube([
    [L.ledgerX + L.ledgerW * 0.14, L.pageTopY + 0.002 * S, L.lidHingeZ + 0.016 * S],
    [L.ledgerX + L.ledgerW * 0.15, L.pageTopY + 0.005 * S, L.ledgerZ + 0.04 * S],
    [L.ledgerX + L.ledgerW * 0.17, L.pageTopY + 0.003 * S, L.ledgerZ + L.ledgerD * 0.5 - 0.004 * S],
    [L.ledgerX + L.ledgerW * 0.19, L.ledgerBaseY + L.backCoverH + 0.010 * S, L.ledgerZ + L.ledgerD * 0.5 + 0.022 * S],
    [L.ledgerX + L.ledgerW * 0.21, L.blotterTopY + 0.003 * S, L.ledgerZ + L.ledgerD * 0.5 + 0.048 * S]
  ], 0.007 * S, 16, 6, { profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0] });
  const ribbonMesh = markNamedPart(makeMesh('ledger_silk_bookmark', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  // 3. Hinged Top Leather Cover (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.ledgerX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const frontCoverGeo = makeRoundedBox(L.ledgerW, L.frontCoverH, L.ledgerD, 0.005 * S, 2, smooth);
  const frontCoverMesh = markNamedPart(makeMesh('ledger_front_cover', frontCoverGeo, matLeather));
  frontCoverMesh.position.set(0, 0, L.ledgerD * 0.5);
  lidOffset.add(frontCoverMesh);
  frontCoverGeo.dispose();

  const coverCornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.056 * S, 0], [0.056 * S, 0.018 * S], [0.018 * S, 0.018 * S], [0.018 * S, 0.056 * S], [0, 0.056 * S]],
    L.frontCoverH + 0.006 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [cx, cz, ry, tag] of [
    [-L.ledgerW * 0.5 - 0.002 * S, 0.002 * S, 0, 'bl'],
    [L.ledgerW * 0.5 + 0.002 * S, 0.002 * S, -Math.PI * 0.5, 'br'],
    [-L.ledgerW * 0.5 - 0.002 * S, L.ledgerD + 0.002 * S, Math.PI * 0.5, 'fl'],
    [L.ledgerW * 0.5 + 0.002 * S, L.ledgerD + 0.002 * S, Math.PI, 'fr']
  ]) {
    const corner = makeMesh(`ledger_cover_guard_${tag}`, coverCornerGeo, matBrass);
    corner.position.set(cx, 0, cz);
    corner.rotation.y = ry;
    lidOffset.add(corner);
  }
  coverCornerGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.022 * S], [0.036 * S, 0.022 * S], [0.028 * S, -0.026 * S], [0, -0.042 * S], [-0.028 * S, -0.026 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('ledger_front_clasp', claspPlateGeo, matBrass));
  claspPlate.position.set(0, -0.012 * S, L.ledgerD + 0.006 * S);
  lidOffset.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGem = makeMesh('ledger_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0))), matGem, false);
  claspGem.position.set(0, -0.010 * S, L.ledgerD + 0.017 * S);
  lidOffset.add(claspGem);

  const matOuterCoverDecal = makeCanvasDecal('mat_cover_outer_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A1D19';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B952';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GUEST LEDGER', w * 0.5, h * 0.64, w - 90);
    ctx2d.font = 'italic 22px Georgia, serif';
    ctx2d.fillText('EST. 1428', w * 0.5, h * 0.78, w - 120);
  }, { width: 512, height: 384, roughness: 0.42, metalness: 0.25 });
  mountSurfaceDecal('ledger_outer_cover_art', frontCoverMesh, matOuterCoverDecal, [L.ledgerW * 0.80, L.ledgerD * 0.78], {
    face: '+y',
    surfaceOffset: 0.0042 * S,
    parent: lidOffset
  });

  const matInnerCoverDecal = makeCanvasDecal('mat_cover_inner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE1C2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E5B32';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#5E3219';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('INN HOUSE RULES', w * 0.5, 68, w - 80);
    ctx2d.fillStyle = '#3B281B';
    ctx2d.font = '20px Georgia, serif';
    ctx2d.fillText('1. Sign name & hearth toll upon arrival', w * 0.5, 134, w - 80);
    ctx2d.fillText('2. Peace-bond blades before the bar', w * 0.5, 182, w - 80);
    ctx2d.fillText('3. Warm stew & ale served till dawn', w * 0.5, 230, w - 80);
    ctx2d.fillStyle = '#9E3228';
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.fillText('ROOM: 4 GP / NIGHT', w * 0.5, 306, w - 80);
  }, { width: 512, height: 384, roughness: 0.82, metalness: 0.0 });
  mountSurfaceDecal('ledger_inner_cover_rules', frontCoverMesh, matInnerCoverDecal, [L.ledgerW * 0.82, L.ledgerD * 0.78], {
    face: '-y',
    surfaceOffset: 0.0042 * S,
    parent: lidOffset
  });

  // 4. Right-Side Desk Accessories: Inkwell + Feather Quill & Brass Call Bell
  const inkBaseY = L.blotterTopY - 0.004 * S;
  const inkCoreGeo = makeLatheProfile([
    [0, 0.006 * S], [L.rInk * 0.78, 0.006 * S], [L.rInk * 0.82, 0.036 * S],
    [L.rInk * 0.54, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const inkCore = makeMesh('inkwell_ink_core', inkCoreGeo, matInk);
  inkCore.position.set(L.rightZoneX, inkBaseY, L.inkZ);
  animGroup.add(inkCore);
  inkCoreGeo.dispose();

  const inkGlassGeo = makeLatheProfile([
    [0, 0], [L.rInk * 0.92, 0], [L.rInk, 0.010 * S], [L.rInk, 0.042 * S],
    [L.rInk * 0.62, 0.056 * S], [L.rInk * 0.56, 0.064 * S], [0, 0.064 * S]
  ], 12);
  const inkGlass = markNamedPart(makeMesh('desk_inkwell_bottle', inkGlassGeo, matGlass, false));
  inkGlass.position.set(L.rightZoneX, inkBaseY, L.inkZ);
  animGroup.add(inkGlass);
  inkGlassGeo.dispose();

  const inkCollarGeo = makeLatheProfile([
    [0, 0.054 * S], [L.rInk * 0.68, 0.054 * S], [L.rInk * 0.72, 0.064 * S],
    [L.rInk * 0.58, 0.072 * S], [0, 0.072 * S]
  ], 12);
  const inkCollar = makeMesh('desk_inkwell_collar', inkCollarGeo, matBrass);
  inkCollar.position.set(L.rightZoneX, inkBaseY, L.inkZ);
  animGroup.add(inkCollar);
  inkCollarGeo.dispose();

  const quillHost = markNamedPart(makeOffsetGroup(animGroup, 'quill_assembly', {
    pos: [L.rightZoneX, inkBaseY + 0.052 * S, L.inkZ],
    rot: [-0.22, 0.45, -0.34]
  }));
  const quillShaftGeo = makeTaperedTube([
    [0, -0.022 * S, 0],
    [0, 0.045 * S, 0.004 * S],
    [0, 0.125 * S, 0.016 * S],
    [0, 0.215 * S, 0.036 * S]
  ], [0.0022 * S, 0.0042 * S, 0.0036 * S, 0.0014 * S], 14, 6);
  const quillShaft = makeMesh('desk_quill_shaft', quillShaftGeo, matQuill);
  quillHost.add(quillShaft);
  quillShaftGeo.dispose();

  const quillVaneGeo = makeFeatherGeo(0.155 * S, 0.044 * S, 0.006 * S, {
    segL: 6, ringPts: 6, droop: 0.018 * S, style: 'avian_organic', side: 'r'
  });
  const quillVane = makeMesh('desk_quill_vane', quillVaneGeo, matQuill);
  quillVane.position.set(0, 0.070 * S, 0.008 * S);
  quillVane.rotation.x = -Math.PI * 0.46;
  quillHost.add(quillVane);
  quillVaneGeo.dispose();

  const bellGeo = makeLatheProfile([
    [0, 0], [L.rBell, 0], [L.rBell * 0.96, 0.010 * S], [L.rBell * 0.88, 0.016 * S],
    [L.rBell * 0.84, 0.030 * S], [L.rBell * 0.62, 0.044 * S], [L.rBell * 0.26, 0.050 * S],
    [0, 0.052 * S]
  ], 16);
  const bellMesh = markNamedPart(makeMesh('desk_call_bell', bellGeo, matBrass));
  bellMesh.position.set(L.rightZoneX, inkBaseY, L.bellZ);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const bellPlungerGeo = makeLatheProfile([
    [0, 0.048 * S], [0.006 * S, 0.048 * S], [0.006 * S, 0.058 * S],
    [0.012 * S, 0.060 * S], [0.012 * S, 0.065 * S], [0, 0.066 * S]
  ], 10);
  const bellPlunger = makeMesh('desk_call_bell_button', bellPlungerGeo, matIron);
  bellPlunger.position.set(L.rightZoneX, inkBaseY, L.bellZ);
  animGroup.add(bellPlunger);
  bellPlungerGeo.dispose();

  // 5. Optional Tallow Candle in Brass Saucer (`hasCandleLamp` structure knob)
  if (L.hasCandleLamp) {
    const saucerGeo = makeLatheProfile([
      [0, 0], [L.rSaucer * 0.72, 0], [L.rSaucer, 0.012 * S], [L.rSaucer * 0.96, 0.020 * S],
      [L.rSaucer * 0.78, 0.014 * S], [L.rWax * 1.35, 0.014 * S], [L.rWax * 1.25, 0.028 * S],
      [0, 0.028 * S]
    ], 16);
    const saucerMesh = markNamedPart(makeMesh('candle_brass_saucer', saucerGeo, matBrass));
    saucerMesh.position.set(L.rightZoneX, inkBaseY, L.candleZ);
    animGroup.add(saucerMesh);
    saucerGeo.dispose();

    const saucerHandle = makeMesh('candle_saucer_handle', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 8, 12), matBrass);
    saucerHandle.position.set(L.rightZoneX + L.rSaucer + 0.006 * S, inkBaseY + 0.020 * S, L.candleZ);
    animGroup.add(saucerHandle);

    const waxGeo = makeLatheProfile([
      [0, 0.018 * S], [L.rWax * 1.05, 0.018 * S], [L.rWax, 0.055 * S],
      [L.rWax * 0.94, L.waxH * 0.85], [L.rWax * 0.88, L.waxH],
      [L.rWax * 0.45, L.waxH - 0.006 * S], [0, L.waxH - 0.006 * S]
    ], 14);
    const waxMesh = markNamedPart(makeMesh('candle_wax_pillar', waxGeo, matWax));
    waxMesh.position.set(L.rightZoneX, inkBaseY, L.candleZ);
    animGroup.add(waxMesh);
    waxGeo.dispose();

    const wickGeo = new THREE.CylinderGeometry(0.0022 * S, 0.0026 * S, 0.016 * S, 6);
    const wickMesh = makeMesh('candle_wick', wickGeo, matIron, false);
    wickMesh.position.set(L.rightZoneX, inkBaseY + L.waxH + 0.002 * S, L.candleZ);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0.008 * S], [0.012 * S, 0.018 * S],
      [0.007 * S, 0.034 * S], [0, 0.048 * S]
    ], 10);
    const flameMesh = markNamedPart(makeMesh('candle_flame_core', flameGeo, matFlameCore, false));
    flameMesh.position.set(L.rightZoneX, inkBaseY + L.waxH + 0.006 * S, L.candleZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [L.ledgerX, L.pageTopY + 0.005 * S, L.ledgerZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.frontCoverH * 0.5, L.ledgerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rightZoneX, L.blotterTopY + 0.005 * S, L.inkZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_inn_guest_ledger',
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