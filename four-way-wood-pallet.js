// Asset: four_way_wood_pallet | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Authentic 4-way forklift-entry block pallet with 9 spacer blocks, 3 runners, 3 transverse stringers, configurable top deckboards & steel corner guards.

export const meta = {
  id: 'four_way_wood_pallet',
  name: 'Four-Way Wood Pallet',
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
  affordances: ['placeable_floor', 'stackable_cargo_base', 'four_way_forklift_entry', 'customizable_colorway'],
  sceneTags: ['pallet', 'wood', 'warehouse', 'logistics', 'cargo', 'industrial', 'shipping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of pallet deck for stacking crates, drums, or another pallet',
    slot_1: 'Front-left deck quadrant for cargo boxes or small props',
    slot_2: 'Front-right deck quadrant for cargo boxes or small props',
    slot_3: 'Rear-left deck quadrant for cargo boxes or small props',
    slot_4: 'Rear-right deck quadrant for cargo boxes or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_pine',
      options: ['natural_pine', 'chep_blue', 'aged_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    palletWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.80,
      max: 1.20,
      step: 0.05
    },
    topSlats: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 2
    },
    hasCornerBrackets: {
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
      label: 'ISO Pine 4-Way Pallet',
      values: { colorway: 'natural_pine', accentColor: '', palletWidth: 1.00, topSlats: 7, hasCornerBrackets: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Euro Pallet',
      values: { colorway: 'aged_oak', accentColor: '', palletWidth: 0.80, topSlats: 5, hasCornerBrackets: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Blue Freight Pallet',
      values: { colorway: 'chep_blue', accentColor: '', palletWidth: 1.20, topSlats: 9, hasCornerBrackets: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart RFID Night Pallet',
      values: { colorway: 'chep_blue', accentColor: '#00E5FF', palletWidth: 1.05, topSlats: 7, hasCornerBrackets: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Weathered Timber Pallet',
      values: { colorway: 'aged_oak', accentColor: '#FF9E2C', palletWidth: 1.10, topSlats: 9, hasCornerBrackets: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_shipping_crate',
    'steel_oil_drum',
    'cardboard_cargo_box',
    'hand_pallet_jack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_pine', 'chep_blue', 'aged_oak'], 'natural_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const palletWidth = clamp(options.palletWidth, 0.80, 1.20, 1.00);
  const rawSlats = clampInt(options.topSlats, 5, 9, 7);
  const topSlats = rawSlats % 2 === 0 ? rawSlats + 1 : rawSlats;
  const hasCornerBrackets = options.hasCornerBrackets !== undefined ? Boolean(options.hasCornerBrackets) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, palletWidth, topSlats, hasCornerBrackets, nightMode, scale: scaleVal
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
    natural_pine: { deck: '#C89B63', block: '#9B6F3E', steel: '#3A414A', trim: '#E5A93C', beacon: '#3FB950' },
    chep_blue:    { deck: '#2E629E', block: '#214875', steel: '#454E59', trim: '#F2C14E', beacon: '#00E5FF' },
    aged_oak:     { deck: '#8C6239', block: '#634224', steel: '#343940', trim: '#C96A2B', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_pine;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const palletW = palletWidth * S;
  const palletD = 1.20 * S;
  const botBoardH = 0.022 * S;
  const botBoardW = 0.145 * S;
  const blockH = 0.094 * S;
  const blockW = botBoardW - 0.008 * S;
  const blockD = 0.145 * S;
  const stringerH = 0.022 * S;
  const stringerW = palletW - 0.008 * S;
  const stringerD = blockD - 0.008 * S;
  const topBoardH = 0.024 * S;
  const totalH = botBoardH + blockH + stringerH + topBoardH;
  const xRun = palletW * 0.5 - botBoardW * 0.5;
  const zBlock = palletD * 0.5 - blockD * 0.5 - 0.006 * S;
  const slatW = (palletW / topSlats) * 0.78;
  const rNail = 0.0075 * S;
  const rRing = 0.022 * S;
  const rRingTube = 0.0055 * S;

  const L = strictLayout({
    S, palletW, palletD, botBoardH, botBoardW, blockH, blockW, blockD,
    stringerH, stringerW, stringerD, topBoardH, totalH,
    xRun, zBlock, slatW, topSlats, rNail, rRing, rRingTube
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);

  const matDeck = makeMat('mat_pallet_deck', 'wood_natural', {
    color: pal.deck, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBlock = makeMat('mat_pallet_block', 'wood_natural', {
    color: pal.block, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_pallet_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pallet_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.06
  });
  const matBeacon = makeMat('mat_pallet_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_pine;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_pallet_deck) matByName.mat_pallet_deck.color.set(p.deck);
    if (matByName.mat_pallet_block) matByName.mat_pallet_block.color.set(p.block);
    if (matByName.mat_pallet_steel) matByName.mat_pallet_steel.color.set(p.steel);
    if (matByName.mat_pallet_trim) matByName.mat_pallet_trim.color.set(p.trim);
    if (matByName.mat_pallet_beacon) {
      matByName.mat_pallet_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_pallet_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_pallet_beacon, bHex, 1.35);
    }
  });

  // 1. Bottom Deckboards (3 longitudinal runners along Z, flat on y = 0)
  const runnerGeo = makeRoundedBox(L.botBoardW, L.botBoardH, L.palletD, 0.005 * S, 1, smooth);
  const runnerTags = ['r', 'c', 'l'];
  const runnerXs = [-L.xRun, 0, L.xRun];
  for (let i = 0; i < 3; i++) {
    const runner = markNamedPart(makeMesh(`pallet_runner_${runnerTags[i]}`, runnerGeo, matDeck));
    runner.position.set(runnerXs[i], L.botBoardH * 0.5, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  // 2. Nine Solid Timber Spacer Blocks (3x3 grid creating 4-way forklift tunnels)
  const blockGeo = makeRoundedBox(L.blockW, L.blockH + 0.008 * S, L.blockD, 0.008 * S, 1, smooth);
  const zRows = [-L.zBlock, 0, L.zBlock];
  const zTags = ['b', 'm', 'f'];
  let centerBlockF = null;
  let centerBlockB = null;
  let centerBlockL = null;
  let centerBlockR = null;

  for (let xi = 0; xi < 3; xi++) {
    for (let zi = 0; zi < 3; zi++) {
      const bName = `pallet_block_${runnerTags[xi]}_${zTags[zi]}`;
      const block = markNamedPart(makeMesh(bName, blockGeo, matBlock));
      block.position.set(runnerXs[xi], L.botBoardH + L.blockH * 0.5, zRows[zi]);
      if (!(xi === 1 && (zi === 0 || zi === 2)) && !(zi === 1 && (xi === 0 || xi === 2))) {
        block.rotation.y = (rand() - 0.5) * 0.032;
      }
      animGroup.add(block);
      if (xi === 1 && zi === 2) centerBlockF = block;
      if (xi === 1 && zi === 0) centerBlockB = block;
      if (xi === 2 && zi === 1) centerBlockL = block;
      if (xi === 0 && zi === 1) centerBlockR = block;
    }
  }
  blockGeo.dispose();

  // 3. Three Transverse Stringer Boards (along X, spanning across the 3 rows of blocks)
  const stringerGeo = makeRoundedBox(L.stringerW, L.stringerH + 0.006 * S, L.stringerD, 0.005 * S, 1, smooth);
  for (let zi = 0; zi < 3; zi++) {
    const stringer = markNamedPart(makeMesh(`pallet_stringer_${zTags[zi]}`, stringerGeo, matBlock));
    stringer.position.set(0, L.botBoardH + L.blockH + L.stringerH * 0.5, zRows[zi]);
    animGroup.add(stringer);
  }
  stringerGeo.dispose();

  // 4. Top Deckboards (configurable 5/7/9 slats along Z) + Fastener Nails
  const slatGeo = makeRoundedBox(L.slatW, L.topBoardH, L.palletD, 0.005 * S, 1, smooth);
  const nailGeo = new THREE.CylinderGeometry(L.rNail, L.rNail * 0.85, 0.006 * S, 6);
  const midIdx = Math.floor(L.topSlats / 2);
  let centerTopSlat = null;

  for (let i = 0; i < L.topSlats; i++) {
    const sx = -L.palletW * 0.5 + L.slatW * 0.5 + (i / (L.topSlats - 1)) * (L.palletW - L.slatW);
    const slat = markNamedPart(makeMesh(`pallet_top_slat_${i + 1}`, slatGeo, matDeck));
    slat.position.set(sx, L.totalH - L.topBoardH * 0.5, 0);
    if (i !== midIdx) {
      slat.rotation.y = (rand() - 0.5) * 0.012;
    } else {
      centerTopSlat = slat;
    }
    animGroup.add(slat);

    if (i === 0 || i === midIdx || i === L.topSlats - 1) {
      for (let zi = 0; zi < 3; zi++) {
        const nail = makeMesh(`pallet_nail_${i + 1}_${zi + 1}`, nailGeo, matSteel, false);
        nail.position.set(sx, L.totalH + 0.001 * S, zRows[zi]);
        animGroup.add(nail);
      }
    }
  }
  slatGeo.dispose();
  nailGeo.dispose();

  // 5. Optional Forged Steel Corner Brackets, Lashing Rings & Smart RFID Beacon
  if (hasCornerBrackets) {
    const flangeZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.blockH - 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const flangeXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.blockH - 0.018 * S, 0.088 * S, 0.004 * S, 1, 2.8));
    const boltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.010 * S, 6);
    const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 6, 12);
    const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bx = sx * L.xRun;
        const bz = sz * L.zBlock;
        const by = L.botBoardH + L.blockH * 0.5;

        const plateZ = markNamedPart(makeMesh(`pallet_bracket_z_${tag}`, flangeZGeo, matSteel));
        plateZ.position.set(bx + sx * (L.blockW * 0.5 - 0.036 * S), by, bz + sz * (L.blockD * 0.5 + 0.005 * S));
        animGroup.add(plateZ);

        const plateX = makeMesh(`pallet_bracket_x_${tag}`, flangeXGeo, matSteel);
        plateX.position.set(bx + sx * (L.blockW * 0.5 + 0.005 * S), by, bz + sz * (L.blockD * 0.5 - 0.036 * S));
        animGroup.add(plateX);

        const bolt = makeMesh(`pallet_bracket_bolt_${tag}`, boltGeo, matTrim, false);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(bx + sx * (L.blockW * 0.5 - 0.032 * S), by, bz + sz * (L.blockD * 0.5 + 0.012 * S));
        animGroup.add(bolt);

        const staple = makeMesh(`pallet_ring_staple_${tag}`, stapleGeo, matSteel);
        staple.position.set(bx + sx * (L.blockW * 0.5 + 0.012 * S), by + 0.010 * S, bz + sz * (L.blockD * 0.5 - 0.040 * S));
        animGroup.add(staple);

        const ring = makeMesh(`pallet_lashing_ring_${tag}`, ringGeo, matSteel);
        ring.rotation.y = Math.PI * 0.5;
        ring.position.set(bx + sx * (L.blockW * 0.5 + 0.020 * S), by - 0.006 * S, bz + sz * (L.blockD * 0.5 - 0.040 * S));
        animGroup.add(ring);
      }
    }
    flangeZGeo.dispose();
    flangeXGeo.dispose();
    boltGeo.dispose();
    ringGeo.dispose();
    stapleGeo.dispose();

    // Front-left smart RFID logistics tracker tag with localized nightEmissive LED
    const rfidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.8));
    const rfidHost = markNamedPart(makeMesh('pallet_rfid_housing', rfidGeo, matTrim));
    rfidHost.position.set(L.xRun - 0.016 * S, L.botBoardH + L.blockH * 0.5, L.zBlock + L.blockD * 0.5 + 0.008 * S);
    animGroup.add(rfidHost);
    rfidGeo.dispose();

    const ledGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    const rfidLed = markNamedPart(makeMesh('pallet_rfid_led', ledGeo, matBeacon, false));
    rfidLed.position.set(L.xRun - 0.016 * S, L.botBoardH + L.blockH * 0.5, L.zBlock + L.blockD * 0.5 + 0.015 * S);
    animGroup.add(rfidLed);
    ledGeo.dispose();
  }

  // 6. Heat-Stamped Stencil Decals (ISPM-15 HT / EUR / 4-WAY / Deck Mark)
  const matIspmDecal = makeCanvasDecal('mat_pallet_ispm_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E160E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E160E';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EUR · HT', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ISPM-15 · 1500KG', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.80, metalness: 0.02 });

  const matBarcodeDecal = makeCanvasDecal('mat_pallet_barcode_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#EAE4D8';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#232830';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#181C22';
    for (let bx = 24; bx < w - 24; bx += 10) {
      const bw = ((bx * 7) % 3 === 0) ? 5 : 2;
      ctx2d.fillRect(bx, 22, bw, 46);
    }
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('4-WAY · MAX 1.5T', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });

  const matDeckMark = makeCanvasDecal('mat_pallet_deck_mark', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#261C12';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 44, h * 0.5);
    ctx2d.lineTo(w * 0.5 + 44, h * 0.5);
    ctx2d.moveTo(w * 0.5, h * 0.5 - 44);
    ctx2d.lineTo(w * 0.5, h * 0.5 + 44);
    ctx2d.stroke();
    ctx2d.fillStyle = '#261C12';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOAD CENTER', w * 0.5, h * 0.16, w - 20);
    ctx2d.fillText('4-WAY ENTRY', w * 0.5, h * 0.84, w - 20);
  }, { width: 128, height: 256, roughness: 0.78, metalness: 0.02 });

  if (centerBlockF) {
    mountSurfaceDecal('pallet_stencil_front', centerBlockF, matIspmDecal, [0.115 * S, 0.062 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }
  if (centerBlockB) {
    mountSurfaceDecal('pallet_stencil_back', centerBlockB, matBarcodeDecal, [0.115 * S, 0.062 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }
  if (centerBlockL) {
    mountSurfaceDecal('pallet_stencil_left', centerBlockL, matIspmDecal, [0.115 * S, 0.062 * S], {
      face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }
  if (centerBlockR) {
    mountSurfaceDecal('pallet_stencil_right', centerBlockR, matBarcodeDecal, [0.115 * S, 0.062 * S], {
      face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }
  if (centerTopSlat) {
    mountSurfaceDecal('pallet_deck_center_mark', centerTopSlat, matDeckMark, [Math.min(L.slatW * 0.82, 0.095 * S), 0.22 * S], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  const quadPositions = [
    ['slot_1', L.palletW * 0.24, L.palletD * 0.24],
    ['slot_2', -L.palletW * 0.24, L.palletD * 0.24],
    ['slot_3', L.palletW * 0.24, -L.palletD * 0.24],
    ['slot_4', -L.palletW * 0.24, -L.palletD * 0.24]
  ];
  for (const [sName, qx, qz] of quadPositions) {
    addSocket(sName, animGroup, [qx, L.totalH, qz], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_pallet_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}