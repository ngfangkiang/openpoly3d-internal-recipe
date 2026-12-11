// Asset: sandbag_firing_position | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified U-shaped sandbag firing emplacement with timber revetment, duckboard deck, ammo crate, and optional overhead camo shelter.
export const meta = {
  id: 'sandbag_firing_position',
  name: 'Sandbag Firing Position',
  pack: 'rts_base',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['defensive_cover', 'firing_emplacement', 'night_lantern', 'equippable_sockets'],
  sceneTags: ['sandbag', 'bunker', 'fortification', 'tactical', 'rts', 'cover', 'defense', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Forward tactical approach point in front of the sandbag parapet',
    roof_mount: 'Top center mount on shelter roof or embrasure crest for banners or status beacons',
    mount_point_1: 'Central firing embrasure rest for mounting a crew-served weapon or optics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_field',
      options: ['olive_field', 'desert_outpost', 'winter_bastion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bunkerWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 3.8,
      step: 0.2
    },
    parapetCourses: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasOverheadCover: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Field Bunker',
      values: { colorway: 'olive_field', accentColor: '', bunkerWidth: 3.2, parapetCourses: 4, hasOverheadCover: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Hasty Open Foxhole',
      values: { colorway: 'desert_outpost', accentColor: '', bunkerWidth: 2.6, parapetCourses: 3, hasOverheadCover: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Fortified Pillbox',
      values: { colorway: 'olive_field', accentColor: '', bunkerWidth: 3.8, parapetCourses: 5, hasOverheadCover: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Winter Night Outpost',
      values: { colorway: 'winter_bastion', accentColor: '#FF9E2C', bunkerWidth: 3.4, parapetCourses: 4, hasOverheadCover: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Desert Emplacement',
      values: { colorway: 'desert_outpost', accentColor: '#00E5FF', bunkerWidth: 3.6, parapetCourses: 3, hasOverheadCover: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'military_ammo_crate',
    'tactical_barbed_wire_barrier',
    'field_comms_radio_post',
    'heavy_tripod_turret'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_field', 'desert_outpost', 'winter_bastion'], 'olive_field');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bunkerWidth = clamp(options.bunkerWidth, 2.6, 3.8, 3.2);
  const parapetCourses = clampInt(options.parapetCourses, 3, 5, 4);
  const hasOverheadCover = options.hasOverheadCover !== undefined ? Boolean(options.hasOverheadCover) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, bunkerWidth, parapetCourses, hasOverheadCover, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    olive_field: {
      earth: '#6B5A46', burlap: '#C6AE82', burlapAlt: '#B3996C', timber: '#7A5432',
      steel: '#4B5548', brass: '#D4A24C', canvas: '#4F6442', crate: '#3E5238', glow: '#FF9E2C'
    },
    desert_outpost: {
      earth: '#B8976A', burlap: '#DEC496', burlapAlt: '#C9AD7E', timber: '#8C6239',
      steel: '#68635A', brass: '#D9A74A', canvas: '#B69B6D', crate: '#6E5B42', glow: '#FF9E2C'
    },
    winter_bastion: {
      earth: '#8A949E', burlap: '#CFC8BC', burlapAlt: '#B7B0A4', timber: '#5E4B3B',
      steel: '#4C5866', brass: '#C8A252', canvas: '#DDE5EC', crate: '#46535E', glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_field;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bagH = 0.23 * S;
  const bagD = 0.42 * S;
  const courseStepY = bagH * 0.86;
  const plinthW = (bunkerWidth + 0.72) * S;
  const plinthD = 2.68 * S;
  const plinthH = 0.16 * S;
  const wallSpanW = bunkerWidth * S;
  const frontZ = 0.68 * S;
  const wingDepth = 1.48 * S;
  const wallBaseY = plinthH - 0.02 * S;
  const wallTopY = wallBaseY + (parapetCourses - 1) * courseStepY + bagH;
  const sillTopY = wallBaseY + (parapetCourses - 2) * courseStepY + bagH + 0.06 * S;
  const duckTopY = plinthH + 0.09 * S;
  const roofClearH = Math.max(wallTopY + 0.78 * S, 1.98 * S);
  const roofTopY = roofClearH + 0.16 * S;

  const L = strictLayout({
    S, bagH, bagD, courseStepY,
    plinthW, plinthD, plinthH,
    wallSpanW, frontZ, wingDepth,
    wallBaseY, wallTopY, sillTopY, duckTopY,
    roofClearH, roofTopY,
    parapetCourses, hasOverheadCover
  });

  const matEarth = makeMat('mat_bunker_earth', 'stone_mineral', {
    color: pal.earth, roughness: 0.90, metalness: 0.02, aoBottom: 0.56, weathering: roleProfile.weatheringPreset
  });
  const matBurlap = makeMat('mat_sandbag_burlap', 'primary_surface', {
    color: pal.burlap, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket', aoBottom: 0.62
  });
  const matBurlapAlt = makeMat('mat_sandbag_burlap_alt', 'secondary_trim', {
    color: pal.burlapAlt, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket', aoBottom: 0.60
  });
  const matTimber = makeMat('mat_bunker_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.74, metalness: 0.03, aoBottom: 0.64
  });
  const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, microKind: 'panel_lines'
  });
  const matCrate = makeMat('mat_ammo_crate', 'primary_surface', {
    color: pal.crate, roughness: 0.56, metalness: 0.18, microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCanvas = makeMat('mat_camo_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_field;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bunker_earth) matByName.mat_bunker_earth.color.set(p.earth);
    if (matByName.mat_sandbag_burlap) matByName.mat_sandbag_burlap.color.set(p.burlap);
    if (matByName.mat_sandbag_burlap_alt) matByName.mat_sandbag_burlap_alt.color.set(p.burlapAlt);
    if (matByName.mat_bunker_timber) matByName.mat_bunker_timber.color.set(p.timber);
    if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
    if (matByName.mat_ammo_crate) matByName.mat_ammo_crate.color.set(p.crate);
    if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
    if (matByName.mat_camo_canvas) matByName.mat_camo_canvas.color.set(p.canvas);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_lantern_glow, g, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, g, 1.45);
    }
  });

  // 1. Earthwork berm plinth & interior timber duckboard deck
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.075 * S, 2, 2.35, 0.92);
  const plinthMesh = markNamedPart(makeMesh('bunker_earth_plinth', plinthGeo, matEarth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckW = L.wallSpanW - L.bagD * 2.15;
  const deckD = L.wingDepth - 0.18 * S;
  const deckZ = L.frontZ - L.bagD * 0.55 - deckD * 0.5 - 0.06 * S;
  const sleeperGeo = makeRoundedBox(0.11 * S, 0.055 * S, deckD - 0.08 * S, 0.015 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const sleeper = makeMesh(`duckboard_sleeper_${sx > 0 ? 'l' : 'r'}`, sleeperGeo, matTimber);
    sleeper.position.set(sx * (deckW * 0.34), L.plinthH + 0.016 * S, deckZ);
    animGroup.add(sleeper);
  }
  sleeperGeo.dispose();

  const plankCount = 5;
  const plankD = (deckD / plankCount) * 0.80;
  const plankGeo = makeRoundedBox(deckW, 0.048 * S, plankD, 0.014 * S, 1, 2.5);
  for (let pi = 0; pi < plankCount; pi++) {
    const pz = deckZ - deckD * 0.5 + (pi + 0.5) * (deckD / plankCount);
    const plank = makeMesh(`duckboard_plank_${pi + 1}`, plankGeo, matTimber);
    plank.position.set(0, L.plinthH + 0.062 * S, pz);
    plank.rotation.y = (rand() - 0.5) * 0.025;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // 2. Layered U-shaped running-bond sandbag parapet with central firing embrasure
  const frontBagCountBase = Math.max(4, Math.round(bunkerWidth / 0.72));
  const frontBagL = (L.wallSpanW + 0.12 * S) / frontBagCountBase;
  const frontBagGeo = makeRoundedBox(frontBagL * 0.97, L.bagH, L.bagD, L.bagH * 0.42, 2, 2.25);
  const shortBagGeo = makeRoundedBox(frontBagL * 0.64, L.bagH, L.bagD, L.bagH * 0.42, 2, 2.25);
  const wingBagL = 0.62 * S;
  const wingBagGeo = makeRoundedBox(L.bagD, L.bagH, wingBagL * 0.96, L.bagH * 0.42, 2, 2.25);

  let bagIndex = 0;
  for (let c = 0; c < L.parapetCourses; c++) {
    const cy = L.wallBaseY + c * L.courseStepY + L.bagH * 0.5;
    const isTop = c === L.parapetCourses - 1;
    const staggered = c % 2 === 1;
    const count = staggered ? frontBagCountBase - 1 : frontBagCountBase;
    const rowSpan = count * frontBagL;

    for (let i = 0; i < count; i++) {
      const bx = -rowSpan * 0.5 + (i + 0.5) * frontBagL;
      // Leave central firing embrasure open on the top course
      if (isTop && Math.abs(bx) < frontBagL * 0.58) continue;
      bagIndex += 1;
      const matB = (bagIndex + c) % 3 === 0 ? matBurlapAlt : matBurlap;
      const bag = makeMesh(`sandbag_front_${c + 1}_${i + 1}`, frontBagGeo, matB);
      if (c === 0 && i === 0) markNamedPart(bag);
      bag.position.set(bx, cy, L.frontZ + (rand() - 0.5) * 0.016 * S);
      bag.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.055, (rand() - 0.5) * 0.04);
      animGroup.add(bag);
    }

    // End cap bolster bags on staggered courses so corners lock cleanly
    if (staggered && !isTop) {
      for (const sx of [-1, 1]) {
        bagIndex += 1;
        const cap = makeMesh(`sandbag_corner_${c + 1}_${sx > 0 ? 'l' : 'r'}`, shortBagGeo, matBurlapAlt);
        cap.position.set(sx * (rowSpan * 0.5 + frontBagL * 0.24), cy, L.frontZ - 0.01 * S);
        cap.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.03);
        animGroup.add(cap);
      }
    }

    // Left (+X) and Right (-X) protective wing walls stepping down cleanly toward the rear
    const wingCount = isTop ? 1 : 2;
    const wingX = L.wallSpanW * 0.5 - L.bagD * 0.34;
    for (const sx of [-1, 1]) {
      for (let w = 0; w < wingCount; w++) {
        bagIndex += 1;
        const wz = L.frontZ - L.bagD * 0.42 - (w + 0.5) * wingBagL - (staggered ? 0.08 * S : 0);
        const matW = (bagIndex + w) % 2 === 0 ? matBurlap : matBurlapAlt;
        const wBag = makeMesh(`sandbag_wing_${sx > 0 ? 'l' : 'r'}_${c + 1}_${w + 1}`, wingBagGeo, matW);
        wBag.position.set(sx * wingX + (rand() - 0.5) * 0.014 * S, cy, wz);
        wBag.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
        animGroup.add(wBag);
      }
    }
  }
  frontBagGeo.dispose();
  shortBagGeo.dispose();
  wingBagGeo.dispose();

  // 3. Central Firing Embrasure Rest Sill & Armored Gun Shield with Unit Stencil
  const sillW = Math.max(0.76 * S, frontBagL * 1.15);
  const sillMesh = markNamedPart(makeMesh('embrasure_firing_sill', bakeConvexEdgeHighlight(makeRoundedBox(sillW, 0.09 * S, L.bagD + 0.06 * S, 0.02 * S, 2, 2.5)), matTimber));
  sillMesh.position.set(0, L.sillTopY - 0.045 * S, L.frontZ);
  animGroup.add(sillMesh);

  const shieldPts = [
    [-0.36 * S, 0], [0.36 * S, 0], [0.30 * S, 0.30 * S],
    [0.10 * S, 0.30 * S], [0.08 * S, 0.14 * S], [-0.08 * S, 0.14 * S],
    [-0.10 * S, 0.30 * S], [-0.30 * S, 0.30 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.042 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 2 }));
  const shieldMesh = markNamedPart(makeMesh('embrasure_gun_shield', shieldGeo, matSteel));
  shieldMesh.position.set(0, L.sillTopY - 0.01 * S, L.frontZ + L.bagD * 0.36);
  shieldMesh.rotation.x = -0.14;
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`shield_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rv.position.set(sx * 0.24 * S, L.sillTopY + 0.22 * S, L.frontZ + L.bagD * 0.36 + 0.014 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Front unit tactical stencil plaque on the outer parapet fascia
  const fasciaBoard = markNamedPart(makeMesh('parapet_unit_fascia', makeRoundedBox(0.74 * S, 0.24 * S, 0.06 * S, 0.014 * S, 1, 2.5), matTimber));
  fasciaBoard.position.set(0, L.wallBaseY + L.courseStepY * 1.15, L.frontZ + L.bagD * 0.5 + 0.015 * S);
  animGroup.add(fasciaBoard);

  const unitDecalMat = makeCanvasDecal('mat_bunker_unit_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3328';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C25A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#E6C25A';
    ctx2d.beginPath();
    ctx2d.moveTo(76, h * 0.72);
    ctx2d.lineTo(106, h * 0.28);
    ctx2d.lineTo(136, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POST 04', 162, h * 0.52, w - 190);
  }, { width: 512, height: 192, roughness: 0.44, metalness: 0.14 });
  mountSurfaceDecal('parapet_unit_decal', fasciaBoard, unitDecalMat, [0.64 * S, 0.20 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Timber Revetment Stakes driven around the sandbag perimeter
  const stakeH = L.wallTopY - L.wallBaseY + 0.14 * S;
  const rStake = 0.048 * S;
  const stakeGeo = makeLatheProfile([
    [0, 0], [rStake * 0.92, 0], [rStake, stakeH * 0.84], [rStake * 0.65, stakeH * 0.94], [0, stakeH]
  ], 8);
  const stakeCoords = [
    [-L.wallSpanW * 0.38, L.frontZ + L.bagD * 0.50],
    [L.wallSpanW * 0.38, L.frontZ + L.bagD * 0.50],
    [-L.wallSpanW * 0.52, L.frontZ - 0.32 * S],
    [L.wallSpanW * 0.52, L.frontZ - 0.32 * S],
    [-L.wallSpanW * 0.52, L.frontZ - 1.12 * S],
    [L.wallSpanW * 0.52, L.frontZ - 1.12 * S]
  ];
  for (const [idx, [sx, sz]] of stakeCoords.entries()) {
    const stake = makeMesh(`revetment_stake_${idx + 1}`, stakeGeo, matTimber);
    stake.position.set(sx, L.wallBaseY - 0.03 * S, sz);
    stake.rotation.set((rand() - 0.5) * 0.06, idx * 0.7, (rand() - 0.5) * 0.06);
    animGroup.add(stake);
  }
  stakeGeo.dispose();

  // 5. Hero Asymmetry Props inside the Firing Pit (Ammo Crate on +X, Lantern Post & Field Radio on -X)
  const crateW = 0.68 * S, crateH = 0.34 * S, crateD = 0.38 * S;
  const crateX = Math.min(deckW * 0.5 - crateW * 0.5 - 0.04 * S, 0.62 * S);
  const crateZ = deckZ - 0.08 * S;
  const crateMesh = markNamedPart(makeMesh('tactical_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.025 * S, 2, 2.5)), matCrate));
  crateMesh.position.set(crateX, L.duckTopY + crateH * 0.5 - 0.012 * S, crateZ);
  crateMesh.rotation.y = -0.22;
  animGroup.add(crateMesh);

  const crateLid = makeMesh('ammo_crate_lid', bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.03 * S, 0.065 * S, crateD + 0.03 * S, 0.016 * S, 1, 2.5)), matSteel);
  crateLid.position.set(crateX, L.duckTopY + crateH - 0.02 * S, crateZ);
  crateLid.rotation.y = -0.22;
  animGroup.add(crateLid);

  const crateDecalMat = makeCanvasDecal('mat_ammo_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#31422C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO 7.62', w * 0.5, h * 0.52, w - 44);
  }, { width: 384, height: 160, roughness: 0.48, metalness: 0.16 });
  mountSurfaceDecal('ammo_crate_decal', crateMesh, crateDecalMat, [0.46 * S, 0.16 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Field Radio / Comms Unit on right-rear (-X) duckboard
  const radioW = 0.42 * S, radioH = 0.30 * S, radioD = 0.28 * S;
  const radioX = Math.max(-(deckW * 0.5 - radioW * 0.5 - 0.04 * S), -0.64 * S);
  const radioZ = deckZ - 0.14 * S;
  const radioBody = markNamedPart(makeMesh('field_comms_radio', makeRecessedPanel(radioW, radioH, radioD, 0.035 * S, 0.04 * S, 0.014 * S, { upAxis: '-z' }), matSteel));
  radioBody.position.set(radioX, L.duckTopY + radioH * 0.5 - 0.012 * S, radioZ);
  radioBody.rotation.y = 0.28;
  animGroup.add(radioBody);

  makeStrutBetween('radio_whip_antenna', [radioX - 0.12 * S, L.duckTopY + radioH - 0.02 * S, radioZ], [radioX - 0.16 * S, L.duckTopY + radioH + 0.68 * S, radioZ - 0.04 * S], [0.012 * S, 0.005 * S], matBrass, { parent: animGroup, embed: 0.02 * S });

  // Tactical Field Lantern Post mounted inside right-front corner (-X)
  const postX = -L.wallSpanW * 0.5 + L.bagD * 0.92;
  const postZ = L.frontZ - L.bagD * 0.72;
  const lanternPostH = L.wallTopY + 0.54 * S;
  const lanternPost = markNamedPart(makeMesh('lantern_corner_post', makeRoundedBox(0.11 * S, lanternPostH, 0.11 * S, 0.02 * S, 1, 2.5), matTimber));
  lanternPost.position.set(postX, L.plinthH + lanternPostH * 0.5 - 0.03 * S, postZ);
  animGroup.add(lanternPost);

  const armY = L.plinthH + lanternPostH - 0.12 * S;
  makeStrutBetween('lantern_bracket_arm', [postX, armY, postZ], [postX + 0.32 * S, armY, postZ - 0.08 * S], 0.022 * S, matSteel, { parent: animGroup, embed: 0.025 * S });

  const lantX = postX + 0.28 * S, lantZ = postZ - 0.07 * S, lantY = armY - 0.16 * S;
  makeStrutBetween('lantern_hanger_rod', [lantX, armY, lantZ], [lantX, lantY + 0.09 * S, lantZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

  const rLantern = 0.085 * S;
  const lanternCapGeo = makeLatheProfile([[0, 0], [rLantern * 1.12, 0], [rLantern * 0.75, 0.055 * S], [0, 0.075 * S]], 10);
  const lanternCap = markNamedPart(makeMesh('field_lantern_cap', lanternCapGeo, matSteel));
  lanternCap.position.set(lantX, lantY + 0.06 * S, lantZ);
  const lanternBase = makeMesh('field_lantern_base', makeRoundedBox(rLantern * 1.7, 0.045 * S, rLantern * 1.7, 0.012 * S, 1, 2.5), matSteel);
  lanternBase.position.set(lantX, lantY - 0.085 * S, lantZ);
  const lanternCore = makeMesh('field_lantern_core', makeRoundedBox(rLantern * 0.92, 0.11 * S, rLantern * 0.92, 0.028 * S, 1, 2.4), matGlow, false);
  lanternCore.position.set(lantX, lantY - 0.005 * S, lantZ);
  const lanternGlass = makeMesh('field_lantern_glass', makeRoundedBox(rLantern * 1.48, 0.14 * S, rLantern * 1.48, 0.036 * S, 1, 2.4), matLanternGlass, false);
  lanternGlass.position.set(lantX, lantY - 0.005 * S, lantZ);
  animGroup.add(lanternCap, lanternBase, lanternCore, lanternGlass);
  lanternCapGeo.dispose();

  // 6. Optional Overhead Timber & Corrugated Steel Shelter + Draped Camo Tarp
  if (L.hasOverheadCover) {
    const colHalfX = L.wallSpanW * 0.44;
    const colFrontZ = L.frontZ - L.bagD * 0.56;
    const colRearZ = L.frontZ - L.wingDepth + 0.12 * S;
    const colH = L.roofClearH - L.plinthH + 0.06 * S;
    const colGeo = makeRoundedBox(0.14 * S, colH, 0.14 * S, 0.025 * S, 1, 2.5);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.14 * S, 0.19 * S, 0.02 * S, 1, 2.6));

    for (const [ci, [cx, cz]] of [
      [-colHalfX, colFrontZ], [colHalfX, colFrontZ],
      [-colHalfX, colRearZ], [colHalfX, colRearZ]
    ].entries()) {
      const col = makeMesh(`shelter_post_${ci + 1}`, colGeo, matTimber);
      col.position.set(cx, L.plinthH + colH * 0.5 - 0.03 * S, cz);
      const brk = makeMesh(`shelter_post_base_${ci + 1}`, bracketGeo, matSteel);
      brk.position.set(cx, L.plinthH + 0.055 * S, cz);
      animGroup.add(col, brk);
    }
    colGeo.dispose();
    bracketGeo.dispose();

    const roofMidZ = (colFrontZ + colRearZ) * 0.5 + 0.08 * S;
    const roofW = L.wallSpanW + 0.36 * S;
    const roofD = Math.abs(colFrontZ - colRearZ) + 0.72 * S;

    const beamGeo = makeRoundedBox(roofW - 0.14 * S, 0.13 * S, 0.14 * S, 0.024 * S, 1, 2.5);
    for (const [bi, bz] of [[1, colFrontZ], [2, colRearZ]]) {
      const beam = makeMesh(`shelter_cross_beam_${bi}`, beamGeo, matTimber);
      beam.position.set(0, L.roofClearH - 0.04 * S, bz);
      animGroup.add(beam);
    }
    beamGeo.dispose();

    // Diagonal knee braces for structural rigidity
    for (const sx of [-1, 1]) {
      makeStrutBetween(`shelter_brace_${sx > 0 ? 'l' : 'r'}`, [sx * colHalfX, L.roofClearH - 0.44 * S, colRearZ], [sx * (colHalfX - 0.38 * S), L.roofClearH - 0.04 * S, colRearZ], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // Corrugated steel roof deck + stepped metal ribs
    const roofPlate = markNamedPart(makeMesh('shelter_steel_roof', bakeConvexEdgeHighlight(makeRoundedBox(roofW, 0.075 * S, roofD, 0.02 * S, 2, 2.5)), matSteel));
    roofPlate.position.set(0, L.roofClearH + 0.06 * S, roofMidZ);
    roofPlate.rotation.x = -0.055;
    animGroup.add(roofPlate);

    const ribGeo = makeRoundedBox(0.065 * S, 0.045 * S, roofD - 0.06 * S, 0.012 * S, 1, 2.5);
    const ribCount = 5;
    for (let ri = 0; ri < ribCount; ri++) {
      const rx = -roofW * 0.42 + (ri / (ribCount - 1)) * roofW * 0.84;
      const rib = makeMesh(`shelter_roof_rib_${ri + 1}`, ribGeo, matBrass);
      rib.position.set(rx, L.roofClearH + 0.105 * S, roofMidZ);
      rib.rotation.x = -0.055;
      animGroup.add(rib);
    }
    ribGeo.dispose();

    // Draped canvas camo tarp overhanging the front eaves
    const tarpGeo = makeSubdividedSheet(roofW * 0.92, 0.42 * S, 0.028 * S, {
      segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.96,
      curveZ: 0.05 * S, pleatAmp: 0.022 * S, pleatCount: 4, centered: false
    });
    const tarpMesh = markNamedPart(makeMesh('shelter_camo_valance', tarpGeo, matCanvas));
    tarpMesh.position.set(0, L.roofClearH + 0.04 * S, roofMidZ + roofD * 0.5 - 0.02 * S);
    animGroup.add(tarpMesh);
    tarpGeo.dispose();

    // Overhead tactical work light bar under the roof center
    const lampHousing = makeMesh('shelter_overhead_lamp', makeRoundedBox(0.46 * S, 0.06 * S, 0.12 * S, 0.016 * S, 1, 2.5), matSteel);
    lampHousing.position.set(0, L.roofClearH - 0.01 * S, roofMidZ);
    const lampLens = makeMesh('shelter_overhead_glow', makeRoundedBox(0.36 * S, 0.032 * S, 0.075 * S, 0.01 * S, 1, 2.4), matGlow, false);
    lampLens.position.set(0, L.roofClearH - 0.042 * S, roofMidZ);
    animGroup.add(lampHousing, lampLens);
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.hasOverheadCover ? L.roofTopY + 0.02 * S : L.wallTopY + 0.04 * S, L.hasOverheadCover ? 0 : L.frontZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('mount_point_1', animGroup, [0, L.sillTopY + 0.02 * S, L.frontZ], [0, 0, 0], {
    accepts: ['weapon_ranged', 'prop_small']
  });

  addCollider({
    name: 'col_bunker_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
    layer: 'terrain'
  });
  addCollider({
    name: 'col_front_parapet',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.wallBaseY + (L.wallTopY - L.wallBaseY) * 0.5, L.frontZ],
    halfExtents: [L.wallSpanW * 0.5, (L.wallTopY - L.wallBaseY) * 0.5, L.bagD * 0.55],
    layer: 'architecture'
  });
  for (const sx of [-1, 1]) {
    addCollider({
      name: `col_wing_${sx > 0 ? 'l' : 'r'}`,
      type: 'box',
      parentNode: animGroup,
      center: [sx * (L.wallSpanW * 0.5 - L.bagD * 0.34), L.wallBaseY + (L.wallTopY - L.wallBaseY) * 0.45, L.frontZ - L.wingDepth * 0.5],
      halfExtents: [L.bagD * 0.55, (L.wallTopY - L.wallBaseY) * 0.45, L.wingDepth * 0.5],
      layer: 'architecture'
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