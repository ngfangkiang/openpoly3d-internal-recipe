// Asset: tactical_cargo_pallet | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tactical military supply pallet with articulated armored case, fuel canister, ammo tins, ratchet straps & drop-zone beacon.
export const meta = {
  id: 'tactical_cargo_pallet',
  name: 'Tactical Cargo Pallet',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'cover_prop', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'cargo', 'pallet', 'supply', 'crate', 'hazard', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hero tactical supply case cavity for ammo, medkits, or gear pickups',
    top_stack: 'Top center of tactical case lid for stacking field radios, packs, or small props',
    slot_1: 'Right-front pallet deck zone for additional canisters or satchels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'arctic_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    palletWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 1.04,
      max: 1.44,
      step: 0.04
    },
    cargoLoad: {
      type: 'select',
      group: 'structure',
      default: 'full_stack',
      options: ['full_stack', 'crate_only', 'heavy_munitions']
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
      label: 'Olive Drab Full Supply',
      values: { colorway: 'olive_drab', accentColor: '', palletWidth: 1.24, cargoLoad: 'full_stack', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desert Case',
      values: { colorway: 'desert_tan', accentColor: '', palletWidth: 1.04, cargoLoad: 'crate_only', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Munitions Pallet',
      values: { colorway: 'olive_drab', accentColor: '', palletWidth: 1.44, cargoLoad: 'heavy_munitions', openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arctic Night Drop',
      values: { colorway: 'arctic_ops', accentColor: '#00E5FF', palletWidth: 1.28, cargoLoad: 'full_stack', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desert Heavy Ordnance',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', palletWidth: 1.32, cargoLoad: 'heavy_munitions', openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'military_fuel_drum',
    'field_radio_beacon',
    'reinforced_sandbag_wall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_ops'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const palletWidth = clamp(options.palletWidth, 1.04, 1.44, 1.24);
  const cargoLoad = pick(options.cargoLoad, ['full_stack', 'crate_only', 'heavy_munitions'], 'full_stack');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, palletWidth, cargoLoad, openAmount, nightMode, scale: scaleVal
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
    olive_drab: {
      wood: '#8F6842',
      crate: '#4B5B42',
      trim: '#2D3338',
      iron: '#3E464E',
      drum: '#9E4032',
      tin: '#566449',
      strap: '#D49A2A',
      brass: '#D4A24C',
      core: '#FF9E2C'
    },
    desert_tan: {
      wood: '#A37B4E',
      crate: '#B89F78',
      trim: '#3D3832',
      iron: '#4C4842',
      drum: '#A84E32',
      tin: '#8E7958',
      strap: '#3A424A',
      brass: '#D9A74A',
      core: '#FF9E2C'
    },
    arctic_ops: {
      wood: '#7F7568',
      crate: '#C9D3DC',
      trim: '#333C46',
      iron: '#434E5A',
      drum: '#3B6488',
      tin: '#8E9AA6',
      strap: '#E06D2B',
      brass: '#C6B07A',
      core: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const palW = palletWidth * S;
  const palD = 1.02 * S;
  const runnerH = 0.028 * S;
  const blockH = 0.088 * S;
  const plankH = 0.032 * S;
  const deckTopY = runnerH + blockH + plankH - 0.008 * S;

  const hasSideCargo = cargoLoad !== 'crate_only';
  const hasHeavyExtras = cargoLoad === 'heavy_munitions';

  const mainCrateW = hasSideCargo ? palW * 0.53 : palW * 0.72;
  const mainCrateD = palD * 0.66;
  const mainCrateH = 0.40 * S;
  const mainCrateX = hasSideCargo ? -palW * 0.17 : 0;
  const mainCrateZ = 0.02 * S;
  const lidH = 0.085 * S;
  const lidArchH = 0.036 * S;
  const lidHingeY = deckTopY + mainCrateH - 0.008 * S;
  const lidHingeZ = mainCrateZ - mainCrateD * 0.5;

  const mainCrateRightX = mainCrateX + mainCrateW * 0.5;
  const rightZoneStartX = mainCrateRightX + 0.044 * S;
  const rightZoneEndX = palW * 0.465;
  const rightZoneW = Math.max(0.24 * S, rightZoneEndX - rightZoneStartX);
  const rDrum = Math.min(0.148 * S, rightZoneW * 0.45);
  const drumH = 0.48 * S;
  const drumX = rightZoneStartX + rDrum + 0.008 * S;
  const drumZ = -palD * 0.17;

  const tinW = Math.min(0.27 * S, rightZoneW * 0.88);
  const tinD = 0.19 * S;
  const tinH = 0.18 * S;
  const tinX = drumX;
  const tinZ = drumZ + rDrum + tinD * 0.5 + 0.055 * S;

  const beaconX = palW * 0.41;
  const beaconZ = -palD * 0.41;
  const sm = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, palW, palD, runnerH, blockH, plankH, deckTopY,
    mainCrateW, mainCrateD, mainCrateH, mainCrateX, mainCrateZ,
    lidH, lidArchH, lidHingeY, lidHingeZ,
    rDrum, drumH, drumX, drumZ,
    tinW, tinD, tinH, tinX, tinZ,
    beaconX, beaconZ, sm
  });

  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matCrate = makeMat('mat_crate_armor', 'primary_surface', {
    color: pal.crate, roughness: 0.48, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.08,
    microTexture: true, microKind: 'rubber'
  });
  const matIron = makeMat('mat_metal_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDrum = makeMat('mat_drum_body', 'secondary_trim', {
    color: pal.drum, roughness: 0.38, metalness: 0.32, hdrMetalness: 0.58,
    weathering: 'subtle'
  });
  const matTin = makeMat('mat_ammo_tin', 'primary_surface', {
    color: pal.tin, roughness: 0.52, metalness: 0.18, weathering: 'subtle'
  });
  const matStrap = makeMat('mat_strap_webbing', 'cloth_accent', {
    color: pal.strap, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_interior_foam', 'secondary_trim', {
    color: '#252A30', roughness: 0.90, metalness: 0.02
  });
  const matCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.16,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_crate_armor) matByName.mat_crate_armor.color.set(p.crate);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_metal_iron) matByName.mat_metal_iron.color.set(p.iron);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.drum);
    if (matByName.mat_ammo_tin) matByName.mat_ammo_tin.color.set(p.tin);
    if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(cHex);
      setDayEmissive(matByName.mat_beacon_core, cHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, cHex, 1.45);
    }
  });

  // ---- 1. Tactical Pallet Base (3 Runners + 9 Blocks + 6 Deck Planks + Corner Tie-Downs) ----
  const palletGroup = makeGroup('pallet_base_group');
  animGroup.add(palletGroup);

  const runnerGeo = makeRoundedBox(0.115 * S, L.runnerH, L.palD, 0.008 * S, 1, L.sm);
  const runnerXs = [-L.palW * 0.43, 0, L.palW * 0.43];
  for (const [ri, rx] of runnerXs.entries()) {
    const runner = makeMesh(`pallet_runner_${ri + 1}`, runnerGeo, matWood);
    runner.position.set(rx, L.runnerH * 0.5, 0);
    palletGroup.add(runner);
  }
  runnerGeo.dispose();

  const blockGeo = makeRoundedBox(0.11 * S, L.blockH, 0.11 * S, 0.008 * S, 1, L.sm);
  const blockZs = [-L.palD * 0.42, 0, L.palD * 0.42];
  let frontCenterBlock = null;
  for (const [xi, rx] of runnerXs.entries()) {
    for (const [zi, bz] of blockZs.entries()) {
      const blk = makeMesh(`pallet_block_${xi + 1}_${zi + 1}`, blockGeo, matWood);
      blk.position.set(rx, L.runnerH + L.blockH * 0.5 - 0.004 * S, bz);
      palletGroup.add(blk);
      if (xi === 1 && zi === 2) frontCenterBlock = blk;
    }
  }
  blockGeo.dispose();

  const plankCount = 6;
  const plankDepth = (L.palD - 0.12 * S) / plankCount;
  const plankGeo = makeRoundedBox(L.palW, L.plankH, plankDepth, 0.008 * S, 1, L.sm);
  for (let pi = 0; pi < plankCount; pi++) {
    const u = plankCount > 1 ? pi / (plankCount - 1) : 0.5;
    const pz = -L.palD * 0.5 + plankDepth * 0.5 + u * (L.palD - plankDepth);
    const plank = makeMesh(`pallet_deck_plank_${pi + 1}`, plankGeo, matWood);
    plank.position.set(0, L.deckTopY - L.plankH * 0.5, pz);
    plank.rotation.y = (rand() - 0.5) * 0.008;
    palletGroup.add(plank);
  }
  plankGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plankH + 0.022 * S, 0.068 * S, 0.009 * S, 1, 3.0));
  const dRingGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 6, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bracket = makeMesh(`pallet_corner_${tag}`, cornerBracketGeo, matIron);
      bracket.position.set(sx * (L.palW * 0.5 - 0.022 * S), L.deckTopY - L.plankH * 0.55, sz * (L.palD * 0.5 - 0.022 * S));
      palletGroup.add(bracket);

      const dRing = makeMesh(`pallet_tiedown_${tag}`, dRingGeo, matIron);
      dRing.position.set(sx * (L.palW * 0.5 + 0.008 * S), L.deckTopY - L.plankH * 0.5, sz * (L.palD * 0.36));
      dRing.rotation.y = Math.PI * 0.5;
      palletGroup.add(dRing);
    }
  }
  cornerBracketGeo.dispose();
  dRingGeo.dispose();

  if (frontCenterBlock) {
    const matPalletTag = makeCanvasDecal('mat_pallet_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2226';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E6B22E';
      ctx2d.fillRect(0, 0, w, h * 0.24);
      ctx2d.fillStyle = '#1E2226';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('NATO 463L', w * 0.5, h * 0.19, w - 12);
      ctx2d.fillStyle = '#E8EDF2';
      ctx2d.font = 'bold 18px monospace';
      ctx2d.fillText('2000 KG', w * 0.5, h * 0.72, w - 14);
    }, { width: 128, height: 96, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('pallet_front_spec_tag', frontCenterBlock, matPalletTag, [0.088 * S, 0.064 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: palletGroup
    });
  }

  // ---- 2. Hero Openable Tactical Supply Case (Hollow Recessed Base + Interior Loot + Hinged Lid) ----
  const crateGroup = makeGroup('tactical_case_group');
  crateGroup.position.set(L.mainCrateX, L.deckTopY - 0.008 * S, L.mainCrateZ);
  animGroup.add(crateGroup);

  const crateBaseGeo = makeRecessedPanel(L.mainCrateW, L.mainCrateH, L.mainCrateD, 0.048 * S, L.mainCrateH * 0.72, 0.014 * S, { upAxis: '+y' });
  const crateBaseMesh = markNamedPart(makeMesh('tactical_case_base', crateBaseGeo, matCrate));
  crateBaseMesh.position.set(0, L.mainCrateH * 0.5, 0);
  crateGroup.add(crateBaseMesh);
  crateBaseGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.mainCrateH + 0.012 * S, 0.058 * S, 0.012 * S, 2, 2.6));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`case_bumper_${tag}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.mainCrateW * 0.5 - 0.018 * S), L.mainCrateH * 0.5, sz * (L.mainCrateD * 0.5 - 0.018 * S));
      crateGroup.add(bumper);

      const rivet = makeMesh(`case_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.mainCrateW * 0.5 - 0.016 * S), L.mainCrateH * 0.82, sz * (L.mainCrateD * 0.5 + 0.012 * S));
      crateGroup.add(rivet);
    }

    const handle = makeMesh(`case_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.056 * S, 0.011 * S, 8, 14), matIron);
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(sx * (L.mainCrateW * 0.5 + 0.012 * S), L.mainCrateH * 0.54, 0);
    crateGroup.add(handle);
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  const ribGeo = makeRoundedBox(0.032 * S, L.mainCrateH * 0.78, 0.018 * S, 0.006 * S, 1, 2.8);
  for (const [ri, rx] of [-L.mainCrateW * 0.28, L.mainCrateW * 0.28].entries()) {
    const ribF = makeMesh(`case_rib_f_${ri + 1}`, ribGeo, matTrim);
    ribF.position.set(rx, L.mainCrateH * 0.48, L.mainCrateD * 0.5 + 0.007 * S);
    crateGroup.add(ribF);

    const ribB = makeMesh(`case_rib_b_${ri + 1}`, ribGeo, matTrim);
    ribB.position.set(rx, L.mainCrateH * 0.48, -L.mainCrateD * 0.5 - 0.007 * S);
    crateGroup.add(ribB);
  }
  ribGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.095 * S, 0.024 * S, 0.007 * S, 1, 3.0));
  for (const [li, lx] of [-L.mainCrateW * 0.28, L.mainCrateW * 0.28].entries()) {
    const latch = makeMesh(`case_latch_${li + 1}`, latchGeo, matIron);
    latch.position.set(lx, L.mainCrateH - 0.035 * S, L.mainCrateD * 0.5 + 0.014 * S);
    crateGroup.add(latch);
  }
  latchGeo.dispose();

  const lockHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const lockHousing = markNamedPart(makeMesh('case_lock_transponder', lockHousingGeo, matIron));
  lockHousing.position.set(0, L.mainCrateH - 0.048 * S, L.mainCrateD * 0.5 + 0.011 * S);
  crateGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const lockLedGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const lockLed = makeMesh('case_lock_led', lockLedGeo, matCore, false);
  lockLed.position.set(0, L.mainCrateH - 0.046 * S, L.mainCrateD * 0.5 + 0.023 * S);
  crateGroup.add(lockLed);
  lockLedGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_case_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2226';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B32E';
    for (let sx = -h; sx < w + h; sx += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 14, 0);
      ctx2d.lineTo(sx - 4, 24);
      ctx2d.lineTo(sx - 18, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E8B32E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 28, w - 8, h - 32);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TACTICAL SUPPLY', w * 0.5, 68, w - 24);
    ctx2d.fillStyle = '#E8B32E';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CLASS V // SEC-04', w * 0.5, 102, w - 24);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.12 });
  mountSurfaceDecal('case_front_stencil', crateBaseMesh, matFrontStencil, [L.mainCrateW * 0.42, 0.14 * S], {
    face: '+z',
    offsetUV: [0, -0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: crateGroup
  });

  const matBackManifest = makeCanvasDecal('mat_case_back_manifest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4CDD6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LOT: OP3D-94B', 16, 38, w - 32);
    ctx2d.fillText('WT:  84.5 KG', 16, 68, w - 32);
    ctx2d.fillStyle = '#E8B32E';
    ctx2d.fillText('DROP CERTIFIED', 16, 102, w - 32);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.10 });
  mountSurfaceDecal('case_back_manifest', crateBaseMesh, matBackManifest, [L.mainCrateW * 0.38, 0.13 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: crateGroup
  });

  // Interior molded foam + packed ordnance cells & battery module
  const foamGeo = makeRoundedBox(L.mainCrateW - 0.11 * S, 0.06 * S, L.mainCrateD - 0.11 * S, 0.010 * S, 1, 2.4);
  const foamMesh = makeMesh('case_interior_foam', foamGeo, matFoam);
  foamMesh.position.set(0, L.mainCrateH * 0.34, 0);
  crateGroup.add(foamMesh);
  foamGeo.dispose();

  const rCell = 0.044 * S;
  const cellLen = Math.min(0.26 * S, L.mainCrateD * 0.44);
  const cellGeo = makeLatheProfile([
    [0, -cellLen * 0.5],
    [rCell * 0.85, -cellLen * 0.5],
    [rCell, -cellLen * 0.42],
    [rCell, cellLen * 0.36],
    [rCell * 0.72, cellLen * 0.46],
    [rCell * 0.72, cellLen * 0.5],
    [0, cellLen * 0.5]
  ], 12);
  const cellSpacing = rCell * 2.35;
  for (let ci = 0; ci < 3; ci++) {
    const cx = -L.mainCrateW * 0.16 + (ci - 1) * cellSpacing;
    const cell = makeMesh(`case_ordnance_cell_${ci + 1}`, cellGeo, ci === 1 ? matBrass : matIron);
    cell.rotation.x = Math.PI * 0.5;
    cell.position.set(cx, L.mainCrateH * 0.48, 0.02 * S);
    crateGroup.add(cell);
  }
  cellGeo.dispose();

  const battGeo = makeRoundedBox(0.14 * S, 0.11 * S, 0.18 * S, 0.012 * S, 1, 2.6);
  const batt = markNamedPart(makeMesh('case_power_pack', battGeo, matTrim));
  batt.position.set(L.mainCrateW * 0.24, L.mainCrateH * 0.52, -0.02 * S);
  crateGroup.add(batt);
  battGeo.dispose();

  const battStripGeo = makeRoundedBox(0.08 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  const battStrip = makeMesh('case_power_led', battStripGeo, matCore, false);
  battStrip.position.set(L.mainCrateW * 0.24, L.mainCrateH * 0.52 + 0.056 * S, -0.02 * S);
  crateGroup.add(battStrip);
  battStripGeo.dispose();

  // ---- 3. Articulated Hollow Lid (`lid_pivot` -> `lid_open_offset`) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.mainCrateX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.mainCrateW + 0.012 * S, L.mainCrateW * 0.94, L.lidH, L.mainCrateD + 0.012 * S, L.mainCrateD * 0.94, L.lidArchH, {
    hollow: true,
    wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('tactical_case_lid', lidGeo, matCrate));
  lidMesh.position.set(0, L.lidH * 0.5, L.mainCrateD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064 * S, 0.068 * S, L.lidH + 0.014 * S,
    L.mainCrateD + 0.026 * S, L.mainCrateD * 0.96 + 0.018 * S, L.lidArchH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bi, bx] of [-L.mainCrateW * 0.28, L.mainCrateW * 0.28].entries()) {
    const band = makeMesh(`case_lid_band_${bi + 1}`, lidBandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.mainCrateD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.072 * S, 10);
  for (const [hi, hx] of [-L.mainCrateW * 0.28, L.mainCrateW * 0.28].entries()) {
    const knuckle = makeMesh(`case_hinge_knuckle_${hi + 1}`, hingeKnuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_case_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F252B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B32E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8B32E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SUPPLY DROP', w * 0.5, h * 0.46, w - 28);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('PRIORITY 01', w * 0.5, h * 0.76, w - 28);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.12 });
  mountSurfaceDecal('case_top_stencil', lidMesh, matTopStencil, [L.mainCrateW * 0.36, 0.16 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // ---- 4. Side Cargo Cluster (Fuel Canister + Ammo Tins + Ratchet Strap) ----
  if (hasSideCargo) {
    const drumGroup = makeGroup('fuel_canister_group');
    drumGroup.position.set(L.drumX, L.deckTopY - 0.008 * S, L.drumZ);
    animGroup.add(drumGroup);

    const drumGeo = makeLatheProfile([
      [0, 0],
      [L.rDrum * 0.94, 0],
      [L.rDrum, 0.02 * S],
      [L.rDrum, L.drumH * 0.28],
      [L.rDrum * 1.06, L.drumH * 0.31],
      [L.rDrum * 1.06, L.drumH * 0.35],
      [L.rDrum, L.drumH * 0.38],
      [L.rDrum, L.drumH * 0.62],
      [L.rDrum * 1.06, L.drumH * 0.65],
      [L.rDrum * 1.06, L.drumH * 0.69],
      [L.rDrum, L.drumH * 0.72],
      [L.rDrum, L.drumH - 0.02 * S],
      [L.rDrum * 0.92, L.drumH],
      [0, L.drumH]
    ], 18);
    const drumMesh = markNamedPart(makeMesh('tactical_fuel_drum', drumGeo, matDrum));
    drumGroup.add(drumMesh);
    drumGeo.dispose();

    const capGeo = new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.028 * S, 10);
    const cap = makeMesh('fuel_drum_cap', capGeo, matBrass);
    cap.position.set(L.rDrum * 0.42, L.drumH + 0.010 * S, L.rDrum * 0.22);
    drumGroup.add(cap);
    capGeo.dispose();

    const ventGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.022 * S, 8);
    const vent = makeMesh('fuel_drum_vent', ventGeo, matIron);
    vent.position.set(-L.rDrum * 0.36, L.drumH + 0.008 * S, -L.rDrum * 0.20);
    drumGroup.add(vent);
    ventGeo.dispose();

    // Ratchet cargo strap anchoring the fuel drum cleanly to the pallet deck
    const strapPts = [
      [L.drumX + L.rDrum * 1.08, L.deckTopY - 0.015 * S, L.drumZ],
      [L.drumX + L.rDrum * 1.12, L.deckTopY + L.drumH * 0.55, L.drumZ],
      [L.drumX + L.rDrum * 0.86, L.deckTopY + L.drumH + 0.012 * S, L.drumZ],
      [L.drumX, L.deckTopY + L.drumH + 0.018 * S, L.drumZ],
      [L.drumX - L.rDrum * 0.86, L.deckTopY + L.drumH + 0.012 * S, L.drumZ],
      [L.drumX - L.rDrum * 1.10, L.deckTopY + L.drumH * 0.55, L.drumZ],
      [L.drumX - L.rDrum * 1.06, L.deckTopY - 0.015 * S, L.drumZ]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 24, 6, {
      profile: 'strap', aspect: 0.28, normalHint: [0, 0, 1]
    });
    const strapMesh = markNamedPart(makeMesh('cargo_ratchet_strap', strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.044 * S, 0.007 * S, 1, 2.8));
    const ratchet = makeMesh('cargo_ratchet_buckle', ratchetGeo, matIron);
    ratchet.position.set(L.drumX + L.rDrum * 1.12, L.deckTopY + L.drumH * 0.44, L.drumZ);
    animGroup.add(ratchet);
    ratchetGeo.dispose();

    // Front-right tactical ammo tin
    const tinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tinW, L.tinH, L.tinD, 0.012 * S, 1, L.sm));
    const tinLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tinW + 0.014 * S, 0.028 * S, L.tinD + 0.014 * S, 0.007 * S, 1, 3.0));
    const tinHandleGeo = new THREE.TorusGeometry(0.034 * S, 0.007 * S, 6, 12);

    const tin1 = markNamedPart(makeMesh('ammo_tin_lower', tinGeo, matTin));
    tin1.position.set(L.tinX, L.deckTopY + L.tinH * 0.5 - 0.006 * S, L.tinZ);
    tin1.rotation.y = -0.05;
    animGroup.add(tin1);

    const tin1Lid = makeMesh('ammo_tin_lower_lid', tinLidGeo, matTrim);
    tin1Lid.position.set(L.tinX, L.deckTopY + L.tinH + 0.006 * S, L.tinZ);
    tin1Lid.rotation.y = -0.05;
    animGroup.add(tin1Lid);

    const tin1Handle = makeMesh('ammo_tin_lower_handle', tinHandleGeo, matIron);
    tin1Handle.position.set(L.tinX, L.deckTopY + L.tinH * 0.54, L.tinZ + L.tinD * 0.5 + 0.010 * S);
    animGroup.add(tin1Handle);

    if (hasHeavyExtras) {
      const tin2Y = L.deckTopY + L.tinH + 0.018 * S + L.tinH * 0.5;
      const tin2 = markNamedPart(makeMesh('ammo_tin_upper', tinGeo, matTin));
      tin2.position.set(L.tinX - 0.01 * S, tin2Y, L.tinZ + 0.006 * S);
      tin2.rotation.y = 0.09;
      animGroup.add(tin2);

      const tin2Lid = makeMesh('ammo_tin_upper_lid', tinLidGeo, matTrim);
      tin2Lid.position.set(L.tinX - 0.01 * S, tin2Y + L.tinH * 0.5 + 0.010 * S, L.tinZ + 0.006 * S);
      tin2Lid.rotation.y = 0.09;
      animGroup.add(tin2Lid);
    }
    tinGeo.dispose();
    tinLidGeo.dispose();
    tinHandleGeo.dispose();
  }

  // ---- 5. Drop-Zone Transponder Beacon (Rear-Right Pallet Corner, Clear of Lid Sweep) ----
  const beaconGroup = makeGroup('transponder_beacon_group');
  beaconGroup.position.set(L.beaconX, L.deckTopY - 0.006 * S, L.beaconZ);
  animGroup.add(beaconGroup);

  const bBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.11 * S, 0.009 * S, 1, 2.8));
  const bBase = makeMesh('beacon_mount_base', bBaseGeo, matIron);
  bBase.position.set(0, 0.021 * S, 0);
  beaconGroup.add(bBase);
  bBaseGeo.dispose();

  const mastH = hasHeavyExtras ? 0.56 * S : 0.36 * S;
  const mastGeo = new THREE.CylinderGeometry(0.015 * S, 0.022 * S, mastH, 10);
  const mast = makeMesh('beacon_mast', mastGeo, matTrim);
  mast.position.set(0, 0.036 * S + mastH * 0.5, 0);
  beaconGroup.add(mast);
  mastGeo.dispose();

  const rBeacon = 0.034 * S;
  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [rBeacon, 0],
    [rBeacon, 0.052 * S],
    [rBeacon * 0.72, 0.074 * S],
    [0, 0.082 * S]
  ], 14);
  const beaconDome = markNamedPart(makeMesh('beacon_emitter_dome', beaconDomeGeo, matCore, false));
  beaconDome.position.set(0, 0.036 * S + mastH - 0.004 * S, 0);
  beaconGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const collarGeo = new THREE.CylinderGeometry(rBeacon * 1.18, rBeacon * 1.18, 0.018 * S, 12);
  const collar = makeMesh('beacon_collar', collarGeo, matIron);
  collar.position.set(0, 0.036 * S + mastH - 0.008 * S, 0);
  beaconGroup.add(collar);
  collarGeo.dispose();

  // ---- 6. Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [L.mainCrateX, L.deckTopY + L.mainCrateH * 0.52, L.mainCrateZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.mainCrateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.tinX, L.deckTopY + (hasSideCargo ? (hasHeavyExtras ? L.tinH * 2.15 : L.tinH * 1.1) : 0.01 * S), L.tinZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(palletGroup, {
    name: 'col_pallet_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_cargo_envelope',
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