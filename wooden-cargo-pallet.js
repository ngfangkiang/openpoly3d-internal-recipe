// Asset: wooden_cargo_pallet | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: 4-way forklift timber pallet with 9 spacer blocks, reinforced corner brackets,
// optional strapped freight crates, ribbed cargo drum, stencil decals, and night safety beacon.

export const meta = {
  id: 'wooden_cargo_pallet',
  name: 'Wooden Cargo Pallet',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_platform', 'destructible_prop', 'forklift_compatible', 'customizable_colorway'],
  sceneTags: ['warehouse', 'logistics', 'pallet', 'cargo', 'wood', 'industrial', 'crate', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center anchor for stacking additional pallets, crates, or supply drums',
    slot_1: 'Front-left deck cargo bay for small supply boxes or pickups',
    slot_2: 'Rear-right deck cargo bay for secondary crates or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_logistics',
      options: ['pine_logistics', 'euro_blue_freight', 'hazard_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    palletWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    deckPlankCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 2
    },
    cargoLoad: {
      type: 'select',
      group: 'structure',
      default: 'strapped_crates',
      options: ['empty', 'strapped_crates', 'supply_stack']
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
      label: 'Standard Freight Pallet',
      values: { colorway: 'pine_logistics', accentColor: '', palletWidth: 1.20, deckPlankCount: 7, cargoLoad: 'strapped_crates', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Pallet',
      values: { colorway: 'pine_logistics', accentColor: '', palletWidth: 0.90, deckPlankCount: 5, cargoLoad: 'empty', nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Supply Stack',
      values: { colorway: 'euro_blue_freight', accentColor: '', palletWidth: 1.45, deckPlankCount: 9, cargoLoad: 'supply_stack', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Yard Beacon Pallet',
      values: { colorway: 'hazard_timber', accentColor: '#FF9E2C', palletWidth: 1.25, deckPlankCount: 7, cargoLoad: 'supply_stack', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Blue Empty Deck',
      values: { colorway: 'euro_blue_freight', accentColor: '#00E5FF', palletWidth: 1.40, deckPlankCount: 9, cargoLoad: 'empty', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_shipping_crate',
    'industrial_steel_barrel',
    'hand_pallet_jack',
    'warehouse_hazard_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_logistics', 'euro_blue_freight', 'hazard_timber'], 'pine_logistics');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const palletWidth = clamp(options.palletWidth, 0.90, 1.50, 1.20);
  const deckPlankCount = clampInt(options.deckPlankCount, 5, 9, 7);
  const cargoLoad = pick(options.cargoLoad, ['empty', 'strapped_crates', 'supply_stack'], 'strapped_crates');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, palletWidth, deckPlankCount, cargoLoad, nightMode, scale: scaleVal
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
    pine_logistics: {
      woodDeck: '#B88754',
      woodBlock: '#8F6238',
      crateMain: '#A67546',
      crateAlt: '#5C6F7E',
      drum: '#3B6E8C',
      strap: '#D97B29',
      steel: '#4B535E',
      brass: '#D4A24C',
      beacon: '#FF9E2C'
    },
    euro_blue_freight: {
      woodDeck: '#9C7248',
      woodBlock: '#2C5C96',
      crateMain: '#B28452',
      crateAlt: '#335E8F',
      drum: '#C94A38',
      strap: '#E6B84C',
      steel: '#5A6573',
      brass: '#D9A74A',
      beacon: '#00E5FF'
    },
    hazard_timber: {
      woodDeck: '#8C6239',
      woodBlock: '#5E4026',
      crateMain: '#6E4B2C',
      crateAlt: '#D99B26',
      drum: '#4A5D4E',
      strap: '#E04F33',
      steel: '#3A414A',
      brass: '#E2B44F',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_logistics;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const w = palletWidth * S;
  const d = palletWidth * 0.84 * S;
  const botBoardH = 0.024 * S;
  const runnerW = 0.138 * S;
  const blockW = 0.124 * S;
  const blockH = 0.096 * S;
  const stringerH = 0.026 * S;
  const stringerD = 0.138 * S;
  const deckH = 0.026 * S;
  const xRail = w * 0.5 - runnerW * 0.5;
  const zRail = d * 0.5 - stringerD * 0.5;
  const stringerBaseY = botBoardH + blockH;
  const deckBaseY = stringerBaseY + stringerH - 0.005 * S;
  const deckTopY = deckBaseY + deckH;
  const smooth = roleProfile.smoothness || 2.45;

  const crate1W = w * 0.46;
  const crate1H = 0.34 * S;
  const crate1D = d * 0.62;
  const crate1X = -w * 0.21;
  const crate1Z = -d * 0.08;

  const crate2W = w * 0.34;
  const crate2H = 0.23 * S;
  const crate2D = d * 0.44;
  const crate2X = w * 0.25;
  const crate2Z = d * 0.18;

  const upperW = crate1W * 0.78;
  const upperH = 0.24 * S;
  const upperD = crate1D * 0.76;
  const rDrum = Math.min(w, d) * 0.155;
  const drumH = 0.42 * S;
  const drumX = w * 0.26;
  const drumZ = -d * 0.24;

  const stackTopY = cargoLoad === 'supply_stack'
    ? deckTopY + crate1H + upperH - 0.012 * S
    : (cargoLoad === 'strapped_crates' ? deckTopY + crate1H - 0.006 * S : deckTopY);

  const L = strictLayout({
    S, w, d, botBoardH, runnerW, blockW, blockH, stringerH, stringerD,
    deckH, xRail, zRail, stringerBaseY, deckBaseY, deckTopY, smooth,
    crate1W, crate1H, crate1D, crate1X, crate1Z,
    crate2W, crate2H, crate2D, crate2X, crate2Z,
    upperW, upperH, upperD, rDrum, drumH, drumX, drumZ, stackTopY
  });

  const matWoodDeck = makeMat('mat_pallet_deck', 'wood_natural', {
    color: pal.woodDeck, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodBlock = makeMat('mat_pallet_block', 'wood_natural', {
    color: pal.woodBlock, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
  });
  const matCrateMain = makeMat('mat_cargo_crate_main', 'primary_surface', {
    color: pal.crateMain, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matCrateAlt = makeMat('mat_cargo_crate_alt', 'secondary_trim', {
    color: pal.crateAlt, roughness: 0.62, metalness: 0.05, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDrum = makeMat('mat_cargo_drum', 'secondary_trim', {
    color: pal.drum, roughness: 0.46, metalness: 0.22, microKind: 'metal', weathering: 'subtle'
  });
  const matStrap = makeMat('mat_cargo_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.58, metalness: 0.04, microKind: 'woven_basket'
  });
  const matSteel = makeMat('mat_pallet_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_pallet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBeacon = makeMat('mat_pallet_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_logistics;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_pallet_deck) matByName.mat_pallet_deck.color.set(p.woodDeck);
    if (matByName.mat_pallet_block) matByName.mat_pallet_block.color.set(p.woodBlock);
    if (matByName.mat_cargo_crate_main) matByName.mat_cargo_crate_main.color.set(p.crateMain);
    if (matByName.mat_cargo_crate_alt) matByName.mat_cargo_crate_alt.color.set(p.crateAlt);
    if (matByName.mat_cargo_drum) matByName.mat_cargo_drum.color.set(p.drum);
    if (matByName.mat_cargo_strap) matByName.mat_cargo_strap.color.set(p.strap);
    if (matByName.mat_pallet_steel) matByName.mat_pallet_steel.color.set(p.steel);
    if (matByName.mat_pallet_brass) matByName.mat_pallet_brass.color.set(p.brass);
    if (matByName.mat_pallet_beacon) {
      matByName.mat_pallet_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_pallet_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_pallet_beacon, bHex, 1.45);
    }
  });

  const palletNodes = [];
  const cargoNodes = [];

  // 1. Bottom Runner Boards (3 longitudinal boards along Z, resting flat on y = 0)
  const runnerGeo = makeRoundedBox(L.runnerW, L.botBoardH, L.d, 0.005 * S, 1, L.smooth);
  for (const [rIdx, rx] of [-L.xRail, 0, L.xRail].entries()) {
    const runner = makeMesh(`pallet_runner_${rIdx + 1}`, runnerGeo, matWoodDeck);
    runner.position.set(rx, L.botBoardH * 0.5, 0);
    animGroup.add(runner);
    palletNodes.push(runner);
  }
  runnerGeo.dispose();

  // 2. Nine 4-Way Forklift Spacer Blocks (3x3 grid, inset from runners/stringers to prevent coplanar faces)
  const blockGeo = makeRoundedBox(L.blockW, L.blockH + 0.012 * S, L.blockW, 0.008 * S, 1, L.smooth);
  let frontCenterBlock = null;
  let rearCenterBlock = null;
  const xCols = [-L.xRail, 0, L.xRail];
  const zRows = [-L.zRail, 0, L.zRail];
  for (let xi = 0; xi < 3; xi++) {
    for (let zi = 0; zi < 3; zi++) {
      const blk = makeMesh(`pallet_block_${xi + 1}_${zi + 1}`, blockGeo, matWoodBlock);
      blk.position.set(xCols[xi], L.botBoardH + L.blockH * 0.5, zRows[zi]);
      animGroup.add(blk);
      palletNodes.push(blk);
      if (xi === 1 && zi === 2) frontCenterBlock = markNamedPart(blk);
      if (xi === 1 && zi === 0) rearCenterBlock = markNamedPart(blk);
    }
  }
  blockGeo.dispose();

  // 3. Three Transverse Stringers (running along X across top of spacer blocks)
  const stringerGeo = makeRoundedBox(L.w, L.stringerH, L.stringerD, 0.005 * S, 1, L.smooth);
  for (const [sIdx, sz] of zRows.entries()) {
    const str = makeMesh(`pallet_stringer_${sIdx + 1}`, stringerGeo, matWoodDeck);
    str.position.set(0, L.stringerBaseY + L.stringerH * 0.5, sz);
    animGroup.add(str);
    palletNodes.push(str);
  }
  stringerGeo.dispose();

  // 4. Top Deck Planks + Embedded Nail Heads
  const deckSpanW = L.w - 0.016 * S;
  const plankPitch = deckSpanW / deckPlankCount;
  const plankW = plankPitch * 0.78;
  const plankD = L.d - 0.016 * S;
  const plankGeo = makeRoundedBox(plankW, L.deckH, plankD, 0.005 * S, 1, L.smooth);
  const rNail = 0.0065 * S;
  const nailGeo = new THREE.CylinderGeometry(rNail, rNail, 0.006 * S, 6);

  for (let i = 0; i < deckPlankCount; i++) {
    const px = -deckSpanW * 0.5 + plankPitch * (i + 0.5);
    const tiltZ = (rand() - 0.5) * 0.016;
    const yJitter = (rand() - 0.5) * 0.002 * S;
    const plank = makeMesh(`pallet_deck_plank_${i + 1}`, plankGeo, matWoodDeck);
    plank.position.set(px, L.deckBaseY + L.deckH * 0.5 + yJitter, 0);
    plank.rotation.z = tiltZ;
    animGroup.add(plank);
    palletNodes.push(plank);
    if (i === Math.floor(deckPlankCount / 2)) markNamedPart(plank);

    for (const [nSide, nz] of [['f', L.zRail], ['b', -L.zRail]]) {
      const nail = makeMesh(`pallet_nail_${i + 1}_${nSide}`, nailGeo, matSteel, false);
      nail.position.set(px, L.deckTopY + yJitter + 0.001 * S, nz);
      animGroup.add(nail);
    }
  }
  plankGeo.dispose();
  nailGeo.dispose();

  // 5. Four Corner Steel Reinforcement Brackets + Domed Rivets
  const bracketH = L.blockH * 0.72;
  const bracketPts = [
    [-0.042 * S, 0.042 * S],
    [0.042 * S, 0.042 * S],
    [0.042 * S, 0.024 * S],
    [-0.024 * S, 0.024 * S],
    [-0.024 * S, -0.042 * S],
    [-0.042 * S, -0.042 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, bracketH, 0.004 * S, {
    axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  const cornerConfigs = [
    { tag: 'fl', sx: -1, sz: 1, rotY: Math.PI * 0.5 },
    { tag: 'fr', sx: 1, sz: 1, rotY: Math.PI },
    { tag: 'bl', sx: -1, sz: -1, rotY: 0 },
    { tag: 'br', sx: 1, sz: -1, rotY: -Math.PI * 0.5 }
  ];
  for (const c of cornerConfigs) {
    const cx = c.sx * (L.xRail + L.blockW * 0.5 - 0.024 * S);
    const cz = c.sz * (L.zRail + L.blockW * 0.5 - 0.024 * S);
    const brk = makeMesh(`pallet_corner_bracket_${c.tag}`, bracketGeo, matSteel);
    brk.position.set(cx, L.botBoardH + L.blockH * 0.5, cz);
    brk.rotation.y = c.rotY;
    animGroup.add(brk);
    palletNodes.push(brk);

    const rivFront = makeMesh(`pallet_corner_rivet_${c.tag}_z`, rivetGeo, matBrass, false);
    rivFront.position.set(c.sx * (L.xRail + L.blockW * 0.24), L.botBoardH + L.blockH * 0.5, c.sz * (L.zRail + L.blockW * 0.5 + 0.012 * S));
    animGroup.add(rivFront);

    const rivSide = makeMesh(`pallet_corner_rivet_${c.tag}_x`, rivetGeo, matBrass, false);
    rivSide.position.set(c.sx * (L.xRail + L.blockW * 0.5 + 0.012 * S), L.botBoardH + L.blockH * 0.5, c.sz * (L.zRail + L.blockW * 0.24));
    animGroup.add(rivSide);
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 6. Front & Rear Industrial Stencil Decals on Center Spacer Blocks
  const matFrontStencil = makeCanvasDecal('mat_pallet_front_stencil', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#2B241D';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, cw - 16, ch - 16);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EPAL · HT', cw * 0.5, ch * 0.38, cw - 36);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('LOT-4082', cw * 0.5, ch * 0.72, cw - 36);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08 });

  if (frontCenterBlock) {
    mountSurfaceDecal('pallet_front_stencil', frontCenterBlock, matFrontStencil, [L.blockW * 0.84, L.blockH * 0.64], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const matRearStencil = makeCanvasDecal('mat_pallet_rear_stencil', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#26292E';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.fillStyle = '#E6B84C';
    for (let sx = -ch; sx < cw + ch; sx += 34) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, ch);
      ctx2d.lineTo(sx + 16, ch);
      ctx2d.lineTo(sx + 34, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(18, 28, cw - 36, ch - 56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX 1500KG', cw * 0.5, ch * 0.5, cw - 48);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.08 });

  if (rearCenterBlock) {
    mountSurfaceDecal('pallet_rear_stencil', rearCenterBlock, matRearStencil, [L.blockW * 0.84, L.blockH * 0.64], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 7. RFID / Night Safety Beacon Clip (front-right stringer face)
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const beaconBase = markNamedPart(makeMesh('pallet_beacon_housing', beaconBaseGeo, matSteel));
  beaconBase.position.set(L.xRail * 0.52, L.stringerBaseY + L.stringerH * 0.5, L.d * 0.5 + 0.008 * S);
  animGroup.add(beaconBase);
  palletNodes.push(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const beaconLens = markNamedPart(makeMesh('pallet_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(L.xRail * 0.52, L.stringerBaseY + L.stringerH * 0.5, L.d * 0.5 + 0.021 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 8. Optional Cargo Load ('strapped_crates' or 'supply_stack')
  if (cargoLoad === 'strapped_crates' || cargoLoad === 'supply_stack') {
    const c1Geo = makeRoundedBox(L.crate1W, L.crate1H, L.crate1D, 0.014 * S, 1, L.smooth);
    const crate1 = markNamedPart(makeMesh('cargo_primary_crate', c1Geo, matCrateMain));
    crate1.position.set(L.crate1X, L.deckTopY + L.crate1H * 0.5 - 0.006 * S, L.crate1Z);
    animGroup.add(crate1);
    cargoNodes.push(crate1);
    c1Geo.dispose();

    // Crate 1 Reinforcing Frame Rails (top & bottom horizontal battens stepped proud of crate faces)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crate1W + 0.024 * S, 0.032 * S, L.crate1D + 0.024 * S, 0.007 * S, 1, 2.6));
    for (const [rTag, ry] of [['bot', L.deckTopY + 0.024 * S], ['top', L.deckTopY + L.crate1H - 0.028 * S]]) {
      const rail = makeMesh(`cargo_crate1_rail_${rTag}`, railGeo, matWoodBlock);
      rail.position.set(L.crate1X, ry, L.crate1Z);
      animGroup.add(rail);
      cargoNodes.push(rail);
    }
    railGeo.dispose();

    // Crate 1 Corner Steel Caps
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.crate1H - 0.04 * S, 0.048 * S, 0.008 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cap = makeMesh(`cargo_crate1_post_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matSteel);
        cap.position.set(
          L.crate1X + sx * (L.crate1W * 0.5 - 0.012 * S),
          L.deckTopY + L.crate1H * 0.5 - 0.006 * S,
          L.crate1Z + sz * (L.crate1D * 0.5 - 0.012 * S)
        );
        animGroup.add(cap);
      }
    }
    capGeo.dispose();

    // Crate 1 Front Shipping Manifest Decal
    const matCrateLabel = makeCanvasDecal('mat_cargo_crate_label', (ctx2d, cw, ch) => {
      ctx2d.fillStyle = '#F5ECD8';
      ctx2d.fillRect(0, 0, cw, ch);
      ctx2d.strokeStyle = '#2B3038';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, cw - 16, ch - 16);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(16, 16, cw - 32, 42);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRAGILE · CARGO', cw * 0.5, 37, cw - 44);
      ctx2d.fillStyle = '#2B3038';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText('SEC-09 // PRIORITY', cw * 0.5, 82, cw - 44);
      for (let bx = 28; bx < cw - 28; bx += 10) {
        ctx2d.fillRect(bx, 102, (bx % 20 === 0 ? 5 : 2), 20);
      }
    }, { width: 256, height: 144, roughness: 0.68, metalness: 0.02 });

    mountSurfaceDecal('cargo_crate1_manifest', crate1, matCrateLabel, [L.crate1W * 0.58, L.crate1H * 0.48], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    // Twin Tensioned Cargo Straps + Ratchet Buckles over Primary Crate
    const strapTopY = L.deckTopY + L.crate1H + 0.008 * S;
    const strapBotY = L.deckBaseY - 0.004 * S;
    const strapFz = L.crate1Z + L.crate1D * 0.5 + 0.018 * S;
    const strapBz = L.crate1Z - L.crate1D * 0.5 - 0.018 * S;
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.024 * S, 0.006 * S, 1, 2.5));

    for (const [stIdx, sxOff] of [-L.crate1W * 0.24, L.crate1W * 0.24].entries()) {
      const sx = L.crate1X + sxOff;
      const strapPts = [
        [sx, strapBotY, strapFz],
        [sx, strapTopY, strapFz],
        [sx, strapTopY, strapBz],
        [sx, strapBotY, strapBz]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 24, 8, {
        closed: true,
        profile: 'strap',
        aspect: 0.35,
        normalHint: [1, 0, 0]
      });
      const strap = makeMesh(`cargo_strap_${stIdx + 1}`, strapGeo, matStrap);
      animGroup.add(strap);
      cargoNodes.push(strap);
      strapGeo.dispose();

      const buckle = makeMesh(`cargo_ratchet_buckle_${stIdx + 1}`, buckleGeo, matBrass);
      buckle.position.set(sx, L.deckTopY + L.crate1H * 0.52, strapFz + 0.006 * S);
      animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Secondary Supply Case (front-right quadrant, clear of Crate 1)
    const c2Geo = makeRoundedBox(L.crate2W, L.crate2H, L.crate2D, 0.012 * S, 1, L.smooth);
    const crate2 = markNamedPart(makeMesh('cargo_secondary_case', c2Geo, matCrateAlt));
    crate2.position.set(L.crate2X, L.deckTopY + L.crate2H * 0.5 - 0.006 * S, L.crate2Z);
    crate2.rotation.y = 0.05;
    animGroup.add(crate2);
    cargoNodes.push(crate2);
    c2Geo.dispose();

    const c2LidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crate2W + 0.020 * S, 0.034 * S, L.crate2D + 0.020 * S, 0.008 * S, 1, 2.5));
    const crate2Lid = makeMesh('cargo_secondary_lid', c2LidGeo, matSteel);
    crate2Lid.position.set(L.crate2X, L.deckTopY + L.crate2H - 0.018 * S, L.crate2Z);
    crate2Lid.rotation.y = 0.05;
    animGroup.add(crate2Lid);
    cargoNodes.push(crate2Lid);
    c2LidGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.052 * S, 0.018 * S, 0.004 * S, 1, 2.4));
    for (const [clIdx, clOff] of [-L.crate2W * 0.28, L.crate2W * 0.28].entries()) {
      const clasp = makeMesh(`cargo_secondary_clasp_${clIdx + 1}`, claspGeo, matBrass);
      clasp.position.set(L.crate2X + clOff, L.deckTopY + L.crate2H - 0.032 * S, L.crate2Z + L.crate2D * 0.5 + 0.010 * S);
      clasp.rotation.y = 0.05;
      animGroup.add(clasp);
    }
    claspGeo.dispose();

    // Top-Down Stencil on Secondary Case Lid
    const matTopStencil = makeCanvasDecal('mat_cargo_top_stencil', (ctx2d, cw, ch) => {
      ctx2d.fillStyle = '#2A3440';
      ctx2d.fillRect(0, 0, cw, ch);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, cw - 20, ch - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PARTS KIT', cw * 0.5, ch * 0.5, cw - 40);
    }, { width: 256, height: 128, roughness: 0.56, metalness: 0.12 });

    mountSurfaceDecal('cargo_secondary_top_stencil', crate2Lid, matTopStencil, [L.crate2W * 0.68, L.crate2D * 0.44], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 9. Extended Supply Stack (Upper Stacked Crate + Watertight Ribbed Industrial Drum)
  if (cargoLoad === 'supply_stack') {
    const upperGeo = makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.012 * S, 1, L.smooth);
    const upperCrate = markNamedPart(makeMesh('cargo_upper_crate', upperGeo, matWoodDeck));
    const upperY = L.deckTopY + L.crate1H + L.upperH * 0.5 - 0.012 * S;
    upperCrate.position.set(L.crate1X + 0.018 * S, upperY, L.crate1Z - 0.012 * S);
    upperCrate.rotation.y = -0.09;
    animGroup.add(upperCrate);
    cargoNodes.push(upperCrate);
    upperGeo.dispose();

    const upperTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW + 0.018 * S, 0.026 * S, L.upperD + 0.018 * S, 0.006 * S, 1, 2.5));
    const upperTrim = makeMesh('cargo_upper_trim', upperTrimGeo, matWoodBlock);
    upperTrim.position.set(L.crate1X + 0.018 * S, upperY + L.upperH * 0.36, L.crate1Z - 0.012 * S);
    upperTrim.rotation.y = -0.09;
    animGroup.add(upperTrim);
    cargoNodes.push(upperTrim);
    upperTrimGeo.dispose();

    // Watertight Lathe Industrial Cargo Drum (rear-right quadrant, clear of Crate 1 and Crate 2)
    const drumProfile = [
      [0, 0],
      [L.rDrum * 0.94, 0],
      [L.rDrum, 0.018 * S],
      [L.rDrum, L.drumH * 0.30],
      [L.rDrum * 1.07, L.drumH * 0.33],
      [L.rDrum * 1.07, L.drumH * 0.37],
      [L.rDrum, L.drumH * 0.40],
      [L.rDrum, L.drumH * 0.60],
      [L.rDrum * 1.07, L.drumH * 0.63],
      [L.rDrum * 1.07, L.drumH * 0.67],
      [L.rDrum, L.drumH * 0.70],
      [L.rDrum, L.drumH - 0.018 * S],
      [L.rDrum * 0.94, L.drumH],
      [0, L.drumH]
    ];
    const drumGeo = makeLatheProfile(drumProfile, 20, null, 38);
    const drumMesh = markNamedPart(makeMesh('cargo_steel_drum', drumGeo, matDrum));
    drumMesh.position.set(L.drumX, L.deckTopY - 0.006 * S, L.drumZ);
    animGroup.add(drumMesh);
    cargoNodes.push(drumMesh);
    drumGeo.dispose();

    const bungGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.016 * S, 8);
    const bung = makeMesh('cargo_drum_bung', bungGeo, matBrass);
    bung.position.set(L.drumX + L.rDrum * 0.42, L.deckTopY + L.drumH - 0.002 * S, L.drumZ + L.rDrum * 0.25);
    animGroup.add(bung);
    bungGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Colliders
  addSocket('top_stack', animGroup, [0, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.w * 0.22, L.deckTopY, L.d * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.w * 0.22, L.deckTopY, -L.d * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(palletNodes, {
    name: 'col_pallet_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (cargoNodes.length > 0) {
    addAutoCollider(cargoNodes, {
      name: 'col_pallet_cargo',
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