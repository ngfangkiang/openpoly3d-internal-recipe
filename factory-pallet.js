// Asset: factory_pallet | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial 4-way forklift pallet with optional strapped cargo crate, ribbed steel drum & RFID status beacon.
// Archetype: interactive_prop (#11) | Rig: static_diorama | 1:1 physical space.

export const meta = {
  id: 'factory_pallet',
  name: 'Factory Cargo Pallet',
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
  affordances: ['placeable_floor', 'stackable_cargo', 'forklift_liftable', 'customizable_colorway'],
  sceneTags: ['factory', 'pallet', 'warehouse', 'industrial', 'cargo', 'crate', 'logistics', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck or cargo surface for stacking additional pallets, crates, or small props',
    slot_1: 'Front-left pallet bay for toolboxes, canisters, or small pickups',
    slot_2: 'Front-right pallet bay for crates, drums, or small resource props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_pine',
      options: ['industrial_pine', 'hazard_steel', 'euro_blue']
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
    deckSlats: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 2
    },
    hasCargoLoad: {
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
      label: 'Loaded Industrial Pine Pallet',
      values: { colorway: 'industrial_pine', accentColor: '', palletWidth: 1.20, deckSlats: 7, hasCargoLoad: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Euro Pallet',
      values: { colorway: 'euro_blue', accentColor: '', palletWidth: 0.90, deckSlats: 5, hasCargoLoad: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Hazard Freight Pallet',
      values: { colorway: 'hazard_steel', accentColor: '', palletWidth: 1.50, deckSlats: 9, hasCargoLoad: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift RFID Cargo Pallet',
      values: { colorway: 'hazard_steel', accentColor: '#00E5FF', palletWidth: 1.25, deckSlats: 7, hasCargoLoad: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty Heavy-Duty Blue Deck',
      values: { colorway: 'euro_blue', accentColor: '#FF9E2C', palletWidth: 1.10, deckSlats: 9, hasCargoLoad: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hydraulic_pallet_jack',
    'industrial_shipping_crate',
    'factory_steel_drum',
    'warehouse_safety_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_pine', 'hazard_steel', 'euro_blue'], 'industrial_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const palletWidth = clamp(options.palletWidth, 0.90, 1.50, 1.20);
  const rawSlats = clampInt(options.deckSlats, 5, 9, 7);
  const deckSlats = rawSlats % 2 === 0 ? Math.min(9, rawSlats + 1) : rawSlats;
  const hasCargoLoad = options.hasCargoLoad !== undefined ? Boolean(options.hasCargoLoad) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, palletWidth, deckSlats, hasCargoLoad, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    industrial_pine: {
      wood: '#A67846', woodDark: '#7C542C', steel: '#464F5B', brass: '#D4A24C',
      crate: '#68737E', drum: '#C9463B', strap: '#E09F24', led: '#FF9E2C'
    },
    hazard_steel: {
      wood: '#5B6470', woodDark: '#3E454F', steel: '#2F353E', brass: '#E6B23C',
      crate: '#D99B26', drum: '#3B5978', strap: '#2D323A', led: '#00E5FF'
    },
    euro_blue: {
      wood: '#356699', woodDark: '#264B73', steel: '#B0BCC8', brass: '#D4A24C',
      crate: '#8C6239', drum: '#3E7D54', strap: '#D95338', led: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_pine;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);
  const weather = roleProfile.weatheringPreset || 'subtle';

  const S = scaleVal;
  const palletW = palletWidth * S;
  const palletD = 0.96 * S;
  const botBoardH = 0.024 * S;
  const botBoardW = 0.135 * S;
  const blockH = 0.096 * S;
  const blockW = 0.145 * S;
  const blockD = 0.130 * S;
  const stringerH = 0.024 * S;
  const stringerW = 0.140 * S;
  const deckBoardH = 0.026 * S;
  const deckTopY = botBoardH + blockH + stringerH + deckBoardH;
  const blockSpanX = palletW * 0.5 - blockW * 0.5 - 0.014 * S;
  const blockSpanZ = palletD * 0.5 - blockD * 0.5 - 0.014 * S;

  const crateW = palletW * 0.44;
  const crateD = palletD * 0.62;
  const crateH = 0.40 * S;
  const crateX = -palletW * 0.21;
  const crateZ = -palletD * 0.05;
  const rDrum = Math.min(palletW * 0.165, palletD * 0.235);
  const drumH = 0.54 * S;
  const minDrumX = crateX + crateW * 0.5 + 0.018 * S + rDrum + 0.032 * S;
  const maxDrumX = palletW * 0.5 - rDrum - 0.045 * S;
  const drumX = Math.min(maxDrumX, Math.max(minDrumX, palletW * 0.25));
  const drumZ = palletD * 0.08;
  const toolW = crateW * 0.64;
  const toolH = 0.15 * S;
  const toolD = crateD * 0.46;
  const topStackY = hasCargoLoad ? deckTopY + crateH + toolH - 0.012 * S : deckTopY;

  const L = strictLayout({
    S, palletW, palletD, botBoardH, botBoardW, blockH, blockW, blockD,
    stringerH, stringerW, deckBoardH, deckTopY, blockSpanX, blockSpanZ,
    crateW, crateD, crateH, crateX, crateZ, rDrum, drumH, drumX, drumZ,
    toolW, toolH, toolD, topStackY, deckSlats
  });

  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: weather
  });
  const matWoodDark = makeMat('mat_pallet_block', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02, weathering: weather
  });
  const matSteel = makeMat('mat_pallet_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, weathering: weather
  });
  const matBrass = makeMat('mat_pallet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCrate = makeMat('mat_cargo_crate', 'primary_surface', {
    color: pal.crate, roughness: 0.66, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: weather
  });
  const matDrum = makeMat('mat_cargo_drum', 'secondary_trim', {
    color: pal.drum, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82, weathering: weather
  });
  const matStrap = makeMat('mat_cargo_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_rfid_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_pine;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_pallet_block) matByName.mat_pallet_block.color.set(p.woodDark);
    if (matByName.mat_pallet_steel) matByName.mat_pallet_steel.color.set(p.steel);
    if (matByName.mat_pallet_brass) matByName.mat_pallet_brass.color.set(p.brass);
    if (matByName.mat_cargo_crate) matByName.mat_cargo_crate.color.set(p.crate);
    if (matByName.mat_cargo_drum) matByName.mat_cargo_drum.color.set(p.drum);
    if (matByName.mat_cargo_strap) matByName.mat_cargo_strap.color.set(p.strap);
    if (matByName.mat_rfid_led) {
      matByName.mat_rfid_led.color.set(lHex);
      setDayEmissive(matByName.mat_rfid_led, lHex, 0.22);
      setNightEmissive(matByName.mat_rfid_led, lHex, 1.45);
    }
  });

  const palletGroup = makeGroup('pallet_base_group');
  animGroup.add(palletGroup);

  const botRunnerGeo = makeRoundedBox(L.palletW - 0.016 * S, L.botBoardH, L.botBoardW, 0.005 * S, 1, smooth);
  const zRows = [-L.blockSpanZ, 0, L.blockSpanZ];
  const xCols = [-L.blockSpanX, 0, L.blockSpanX];
  for (const [zi, rz] of zRows.entries()) {
    const runner = makeMesh(`pallet_bot_runner_${zi + 1}`, botRunnerGeo, matWoodDark);
    runner.position.set(0, L.botBoardH * 0.5, rz);
    palletGroup.add(runner);
  }
  botRunnerGeo.dispose();

  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH + 0.008 * S, L.blockD, 0.008 * S, 1, smooth));
  let frontLeftBlock = null;
  let rearRightBlock = null;
  for (const [xi, bx] of xCols.entries()) {
    for (const [zi, bz] of zRows.entries()) {
      const blk = makeMesh(`pallet_block_${xi + 1}_${zi + 1}`, blockGeo, matWoodDark);
      blk.position.set(bx, L.botBoardH + L.blockH * 0.5, bz);
      palletGroup.add(blk);
      if (xi === 0 && zi === 2) frontLeftBlock = blk;
      if (xi === 2 && zi === 0) rearRightBlock = blk;
    }
  }
  blockGeo.dispose();

  const stringerGeo = makeRoundedBox(L.stringerW, L.stringerH + 0.006 * S, L.palletD - 0.018 * S, 0.005 * S, 1, smooth);
  for (const [xi, sx] of xCols.entries()) {
    const strg = makeMesh(`pallet_stringer_${xi + 1}`, stringerGeo, matWood);
    strg.position.set(sx, L.botBoardH + L.blockH + L.stringerH * 0.5, 0);
    palletGroup.add(strg);
  }
  stringerGeo.dispose();

  const usableD = L.palletD - 0.012 * S;
  const slatPitch = usableD / L.deckSlats;
  const slatD = Math.min(0.115 * S, slatPitch * 0.78);
  const slatGeo = makeRoundedBox(L.palletW, L.deckBoardH + 0.005 * S, slatD, 0.005 * S, 1, smooth);
  const nailGeo = new THREE.SphereGeometry(0.0075 * S, 6, 5);
  for (let i = 0; i < L.deckSlats; i++) {
    const sz = -usableD * 0.5 + slatD * 0.5 + (i / (L.deckSlats - 1)) * (usableD - slatD);
    const slat = markNamedPart(makeMesh(`pallet_deck_slat_${i + 1}`, slatGeo, matWood));
    slat.position.set(0, L.deckTopY - L.deckBoardH * 0.5, sz);
    slat.rotation.y = (rand() - 0.5) * 0.012;
    palletGroup.add(slat);

    if (i === 0 || i === L.deckSlats - 1 || i === Math.floor(L.deckSlats / 2)) {
      for (const [xi, nx] of xCols.entries()) {
        const nail = makeMesh(`pallet_nail_${i + 1}_${xi + 1}`, nailGeo, matSteel, false);
        nail.position.set(nx, L.deckTopY + 0.0015 * S, sz);
        nail.scale.set(1, 0.45, 1);
        palletGroup.add(nail);
      }
    }
  }
  slatGeo.dispose();
  nailGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.deckBoardH + L.stringerH + 0.016 * S, 0.068 * S, 0.009 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const guard = markNamedPart(makeMesh(`pallet_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matSteel));
      guard.position.set(
        sx * (L.palletW * 0.5 - 0.022 * S),
        L.deckTopY - (L.deckBoardH + L.stringerH) * 0.5 + 0.003 * S,
        sz * (L.palletD * 0.5 - 0.022 * S)
      );
      palletGroup.add(guard);

      const rivet = makeMesh(`pallet_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
      rivet.position.set(
        sx * (L.palletW * 0.5 + 0.010 * S),
        L.deckTopY - L.deckBoardH * 0.4,
        sz * (L.palletD * 0.5 - 0.022 * S)
      );
      palletGroup.add(rivet);
    }
  }
  cornerGuardGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 3.0));
  for (const sz of [-1, 1]) {
    const skid = makeMesh(`pallet_fork_skid_${sz > 0 ? 'f' : 'b'}`, skidGeo, matSteel);
    skid.position.set(0, L.botBoardH + L.blockH * 0.5, sz * (L.blockSpanZ + L.blockD * 0.5 + 0.004 * S));
    palletGroup.add(skid);
  }
  skidGeo.dispose();

  const beaconHousingGeo = makeRecessedPanel(0.088 * S, 0.058 * S, 0.030 * S, 0.011 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const beaconHousing = markNamedPart(makeMesh('pallet_rfid_beacon', beaconHousingGeo, matSteel));
  beaconHousing.position.set(L.blockSpanX, L.botBoardH + L.blockH * 0.52, L.blockSpanZ + L.blockD * 0.5 + 0.010 * S);
  palletGroup.add(beaconHousing);
  beaconHousingGeo.dispose();

  const beaconLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  const beaconLed = markNamedPart(makeMesh('pallet_rfid_led', beaconLedGeo, matLed, false));
  beaconLed.position.set(L.blockSpanX, L.botBoardH + L.blockH * 0.52, L.blockSpanZ + L.blockD * 0.5 + 0.021 * S);
  palletGroup.add(beaconLed);
  beaconLedGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_pallet_iso_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B23C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 16, 0);
      ctx2d.lineTo(x - 16, h);
      ctx2d.lineTo(x - 32, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(16, 22, w - 32, h - 44);
    ctx2d.strokeStyle = '#E6B23C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 26, w - 40, h - 52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ISO-1200', w * 0.5, h * 0.5, w - 56);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.1 });

  if (frontLeftBlock) {
    mountSurfaceDecal('pallet_iso_decal_front', frontLeftBlock, matFrontStencil, [L.blockW * 0.84, L.blockH * 0.68], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: palletGroup
    });
  }

  const matRearStencil = makeCanvasDecal('mat_pallet_load_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAX 1500KG', w * 0.5, 48, w - 36);
    for (let i = 0; i < 18; i++) {
      ctx2d.fillRect(28 + i * 11, 70, (i % 3 === 0 ? 6 : 3), 36);
    }
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.1 });

  if (rearRightBlock) {
    mountSurfaceDecal('pallet_load_decal_back', rearRightBlock, matRearStencil, [L.blockW * 0.84, L.blockH * 0.68], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: palletGroup
    });
  }

  const cargoGroup = makeGroup('pallet_cargo_group');
  if (hasCargoLoad) {
    animGroup.add(cargoGroup);

    const crateGeo = makeRoundedBox(L.crateW, L.crateH, L.crateD, 0.016 * S, 2, smooth, 0.96);
    const crateMesh = markNamedPart(makeMesh('cargo_main_crate', crateGeo, matCrate));
    crateMesh.position.set(L.crateX, L.deckTopY + L.crateH * 0.5 - 0.006 * S, L.crateZ);
    cargoGroup.add(crateMesh);
    crateGeo.dispose();

    const lidRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW + 0.018 * S, 0.036 * S, L.crateD + 0.018 * S, 0.010 * S, 1, 2.8));
    const lidRim = makeMesh('cargo_crate_lid_rim', lidRimGeo, matSteel);
    lidRim.position.set(L.crateX, L.deckTopY + L.crateH - 0.022 * S, L.crateZ);
    cargoGroup.add(lidRim);
    lidRimGeo.dispose();

    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.crateH - 0.024 * S, 0.038 * S, 0.008 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const batten = makeMesh(`cargo_crate_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, battenGeo, matSteel);
        batten.position.set(
          L.crateX + sx * (L.crateW * 0.5 - 0.012 * S),
          L.deckTopY + L.crateH * 0.5 - 0.006 * S,
          L.crateZ + sz * (L.crateD * 0.5 - 0.012 * S)
        );
        cargoGroup.add(batten);

        const crRivet = makeMesh(`cargo_crate_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
        crRivet.position.set(
          L.crateX + sx * (L.crateW * 0.5 - 0.010 * S),
          L.deckTopY + L.crateH * 0.72,
          L.crateZ + sz * (L.crateD * 0.5 + 0.008 * S)
        );
        cargoGroup.add(crRivet);
      }
    }
    battenGeo.dispose();

    const matCrateLabel = makeCanvasDecal('mat_crate_manifest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5EFE2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(0, 0, w, 56);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('FRAGILE · SEC-04', w * 0.5, 38, w - 24);
      ctx2d.fillStyle = '#252B33';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('LOT #482-A', w * 0.5, 102, w - 32);
      ctx2d.strokeStyle = '#252B33';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      for (let i = 0; i < 16; i++) {
        ctx2d.fillRect(32 + i * 12, 134, (i % 2 === 0 ? 7 : 3), 86);
      }
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.02 });

    mountSurfaceDecal('cargo_crate_label_front', crateMesh, matCrateLabel, [L.crateW * 0.44, L.crateH * 0.52], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: cargoGroup
    });

    const strapHalfX = L.crateW * 0.5 + 0.015 * S;
    const strapTopY = L.deckTopY + L.crateH + 0.008 * S;
    const strapBotY = L.deckTopY - L.deckBoardH - 0.006 * S;
    for (const [si, szOff] of [-L.crateD * 0.24, L.crateD * 0.24].entries()) {
      const sZ = L.crateZ + szOff;
      const strapPts = [
        [L.crateX - strapHalfX, strapBotY, sZ],
        [L.crateX - strapHalfX, strapTopY, sZ],
        [L.crateX + strapHalfX, strapTopY, sZ],
        [L.crateX + strapHalfX, strapBotY, sZ]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 24, 6, {
        profile: 'strap', closed: true, aspect: 2.2, normalHint: [0, 0, 1]
      });
      const strap = makeMesh(`cargo_ratchet_strap_${si + 1}`, strapGeo, matStrap);
      cargoGroup.add(strap);
      strapGeo.dispose();

      const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.044 * S, 0.006 * S, 1, 2.8));
      const buckle = makeMesh(`cargo_strap_buckle_${si + 1}`, buckleGeo, matBrass);
      buckle.position.set(L.crateX - strapHalfX - 0.006 * S, L.deckTopY + L.crateH * 0.48, sZ);
      cargoGroup.add(buckle);
      buckleGeo.dispose();
    }

    const toolGroup = makeGroup('cargo_toolbox_group');
    toolGroup.position.set(L.crateX - 0.03 * S, L.deckTopY + L.crateH - 0.006 * S, L.crateZ - 0.02 * S);
    toolGroup.rotation.y = 0.09;
    cargoGroup.add(toolGroup);

    const toolBodyGeo = makeRoundedBox(L.toolW, L.toolH, L.toolD, 0.012 * S, 2, smooth, 0.94);
    const toolBody = markNamedPart(makeMesh('cargo_toolbox_body', toolBodyGeo, matDrum));
    toolBody.position.set(0, L.toolH * 0.5, 0);
    toolGroup.add(toolBody);
    toolBodyGeo.dispose();

    const handlePts = [
      [-0.062 * S, L.toolH - 0.004 * S, 0],
      [-0.054 * S, L.toolH + 0.042 * S, 0],
      [0.054 * S, L.toolH + 0.042 * S, 0],
      [0.062 * S, L.toolH - 0.004 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 14, 8);
    const handle = makeMesh('cargo_toolbox_handle', handleGeo, matSteel);
    toolGroup.add(handle);
    handleGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.8));
    for (const [li, lx] of [-L.toolW * 0.28, L.toolW * 0.28].entries()) {
      const latch = makeMesh(`cargo_toolbox_latch_${li + 1}`, latchGeo, matBrass);
      latch.position.set(lx, L.toolH * 0.62, L.toolD * 0.5 + 0.004 * S);
      toolGroup.add(latch);
    }
    latchGeo.dispose();

    const rD = L.rDrum;
    const hD = L.drumH;
    const drumProfile = [
      [0, 0],
      [rD * 0.96, 0],
      [rD, 0.016 * S],
      [rD * 0.985, 0.032 * S],
      [rD * 0.985, hD * 0.30],
      [rD * 1.045, hD * 0.33],
      [rD * 0.985, hD * 0.36],
      [rD * 0.985, hD * 0.64],
      [rD * 1.045, hD * 0.67],
      [rD * 0.985, hD * 0.70],
      [rD * 0.985, hD - 0.030 * S],
      [rD * 1.02, hD - 0.012 * S],
      [rD * 0.96, hD],
      [rD * 0.88, hD - 0.018 * S],
      [0, hD - 0.018 * S]
    ];
    const drumGeo = makeLatheProfile(drumProfile, 20, null, 38);
    const drumMesh = markNamedPart(makeMesh('cargo_steel_drum', drumGeo, matDrum));
    drumMesh.position.set(L.drumX, L.deckTopY - 0.006 * S, L.drumZ);
    cargoGroup.add(drumMesh);
    drumGeo.dispose();

    const bungLargeGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.022 * S, 10);
    const bungLarge = makeMesh('cargo_drum_bung_main', bungLargeGeo, matBrass);
    bungLarge.position.set(L.drumX + rD * 0.42, L.deckTopY + hD - 0.016 * S, L.drumZ + rD * 0.22);
    cargoGroup.add(bungLarge);
    bungLargeGeo.dispose();

    const bungSmallGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.018 * S, 8);
    const bungSmall = makeMesh('cargo_drum_bung_vent', bungSmallGeo, matSteel);
    bungSmall.position.set(L.drumX - rD * 0.38, L.deckTopY + hD - 0.017 * S, L.drumZ - rD * 0.25);
    cargoGroup.add(bungSmall);
    bungSmallGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.palletW * 0.26, L.deckTopY, L.palletD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, [L.palletW * 0.26, L.deckTopY, L.palletD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(palletGroup, {
    name: 'col_pallet_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasCargoLoad) {
    addAutoCollider(cargoGroup, {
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