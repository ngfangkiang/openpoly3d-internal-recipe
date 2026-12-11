// Asset: siege_catapult_frame | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Chunky medieval torsion siege catapult with articulated throwing arm, windlass ratchet winch, and swappable wheeled/sled chassis.

export const meta = {
  id: 'siege_catapult_frame',
  name: 'Siege Catapult Frame',
  pack: 'medieval_kingdom',
  archetype: 'nature_structure',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'siege_engine', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'catapult', 'war_machine', 'fortification', 'tower_defense', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Throwing arm cup payload anchor for siege boulders, fire pots, or launch VFX',
    slot_1: 'Rear timber deck ammunition cradle for spare projectiles or supply props',
    vfx_origin: 'Side iron brazier ember hearth for fire and smoke particle emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'iron_siege', 'crimson_vanguard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameLength: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.4,
      max: 3.4,
      step: 0.2
    },
    hasWheelsAndShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cockAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Oak Field Catapult',
      values: { colorway: 'royal_oak', accentColor: '', frameLength: 2.8, hasWheelsAndShield: true, cockAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Siege Sled',
      values: { colorway: 'iron_siege', accentColor: '', frameLength: 2.4, hasWheelsAndShield: false, cockAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Vanguard Onager',
      values: { colorway: 'crimson_vanguard', accentColor: '', frameLength: 3.4, hasWheelsAndShield: true, cockAmount: 0.85, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Siege Brazier',
      values: { colorway: 'royal_oak', accentColor: '#FF6B2C', frameLength: 3.0, hasWheelsAndShield: true, cockAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heavy Iron Sled Frame',
      values: { colorway: 'iron_siege', accentColor: '#FF9E2C', frameLength: 3.2, hasWheelsAndShield: false, cockAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_battering_ram',
    'siege_boulder_ammo_pile',
    'castle_wooden_barricade',
    'medieval_ballista_turret'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeCogPoints, makeSmoothBlob, makeFaceted, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'iron_siege', 'crimson_vanguard'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameLength = clamp(options.frameLength, 2.4, 3.4, 2.8);
  const hasWheelsAndShield = options.hasWheelsAndShield !== undefined ? Boolean(options.hasWheelsAndShield) : true;
  const cockAmount = clamp(options.cockAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameLength, hasWheelsAndShield, cockAmount, nightMode, scale: S
  });

  inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_oak: {
      wood: '#8D5B34', woodDark: '#5E3B20', iron: '#383F48', brass: '#D4A24C',
      rope: '#C4A46B', leather: '#593722', cloth: '#2F6FD6', stone: '#767E8A', glow: '#FF8C24'
    },
    iron_siege: {
      wood: '#6A4C36', woodDark: '#473122', iron: '#2D333B', brass: '#9FAAB8',
      rope: '#A8946D', leather: '#422C1D', cloth: '#4B596A', stone: '#68707A', glow: '#FF9E2C'
    },
    crimson_vanguard: {
      wood: '#7C4828', woodDark: '#4F2B17', iron: '#353A42', brass: '#E2B04A',
      rope: '#C9AD74', leather: '#4D2B1B', cloth: '#C93B4B', stone: '#7A8089', glow: '#FF5E2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rWheel = 0.42 * S;
  const runnerH = 0.18 * S;
  const deckY = hasWheelsAndShield ? (rWheel + 0.14 * S) : (runnerH - 0.02 * S);
  const frameLen = frameLength * S;
  const frameW = 1.56 * S;
  const beamW = 0.20 * S;
  const beamH = 0.22 * S;
  const sillX = frameW * 0.5 - beamW * 0.5;
  const sillCenterY = deckY + beamH * 0.5;
  const uprightZ = frameLen * 0.16;
  const towerH = 1.48 * S;
  const crossbarY = deckY + beamH + towerH - 0.14 * S;
  const torsionZ = frameLen * 0.12;
  const torsionY = deckY + beamH + 0.16 * S;
  const winchZ = -frameLen * 0.36;
  const winchY = deckY + beamH + 0.38 * S;
  const armLen = 1.62 * S;
  const rGear = 0.23 * S;
  const rDrum = 0.11 * S;
  const rBoulder = 0.22 * S;
  const brazierY = deckY + beamH + 0.96 * S;

  const L = strictLayout({
    S, frameLen, frameW, beamW, beamH, sillX, rWheel, runnerH, deckY, sillCenterY,
    uprightZ, towerH, crossbarY, torsionZ, torsionY, winchZ, winchY,
    armLen, rGear, rDrum, rBoulder, brazierY, hasWheelsAndShield
  });

  const matWood = makeMat('mat_catapult_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
  const matWoodDark = makeMat('mat_catapult_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03 });
  const matWoodSpin = makeMat('mat_catapult_wood_spin', 'wood_natural', { color: pal.woodDark, roughness: 0.74, metalness: 0.03, aoAxis: 'radial_x' });
  const matIron = makeMat('mat_catapult_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
  const matIronSpin = makeMat('mat_catapult_iron_spin', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
  const matBrass = makeMat('mat_catapult_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matRope = makeMat('mat_catapult_rope', 'secondary_trim', { color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
  const matLeather = makeMat('mat_catapult_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
  const matCloth = makeMat('mat_catapult_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
  const matStone = makeMat('mat_catapult_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matEmber = makeMat('mat_catapult_ember', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_catapult_wood) matByName.mat_catapult_wood.color.set(p.wood);
    if (matByName.mat_catapult_wood_dark) matByName.mat_catapult_wood_dark.color.set(p.woodDark);
    if (matByName.mat_catapult_wood_spin) matByName.mat_catapult_wood_spin.color.set(p.woodDark);
    if (matByName.mat_catapult_iron) matByName.mat_catapult_iron.color.set(p.iron);
    if (matByName.mat_catapult_iron_spin) matByName.mat_catapult_iron_spin.color.set(p.iron);
    if (matByName.mat_catapult_brass) matByName.mat_catapult_brass.color.set(p.brass);
    if (matByName.mat_catapult_cloth) matByName.mat_catapult_cloth.color.set(p.cloth);
    if (matByName.mat_catapult_ember) {
      matByName.mat_catapult_ember.color.set(gHex);
      setDayEmissive(matByName.mat_catapult_ember, gHex, 0.28);
      setNightEmissive(matByName.mat_catapult_ember, gHex, 1.55);
    }
  });

  // --- Primary Chassis Sills & Transverse Cross-Beams ---
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.frameLen, 0.028 * S, 2, 2.45));
  for (const sgn of [-1, 1]) {
    const sill = markNamedPart(makeMesh(`catapult_sill_${sgn > 0 ? 'l' : 'r'}`, sillGeo, matWood));
    sill.position.set(sgn * L.sillX, L.sillCenterY, 0);
    animGroup.add(sill);
  }
  sillGeo.dispose();

  const crossSpan = L.frameW - L.beamW * 1.4;
  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossSpan, L.beamH - 0.024 * S, 0.19 * S, 0.024 * S, 2, 2.45));
  const crossZs = [L.frameLen * 0.43, L.torsionZ, -L.frameLen * 0.08, -L.frameLen * 0.42];
  for (const [ci, cz] of crossZs.entries()) {
    const beam = makeMesh(`catapult_crossbeam_${ci + 1}`, crossGeo, matWoodDark);
    beam.position.set(0, L.sillCenterY - 0.006 * S, cz);
    animGroup.add(beam);
  }
  crossGeo.dispose();

  const frontBumper = markNamedPart(makeMesh(
    'catapult_front_bumper',
    bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.12 * S, L.beamH + 0.02 * S, 0.16 * S, 0.028 * S, 2, 2.4)),
    matWoodDark
  ));
  frontBumper.position.set(0, L.sillCenterY, L.frameLen * 0.5 + 0.04 * S);
  animGroup.add(frontBumper);

  const plankGeo = makeRoundedBox(L.frameW - L.beamW * 1.75, 0.055 * S, 0.26 * S, 0.012 * S, 1, 2.5);
  for (let p = 0; p < 3; p++) {
    const plank = makeMesh(`catapult_deck_plank_${p + 1}`, plankGeo, matWood);
    plank.position.set(0, L.deckY + L.beamH - 0.018 * S, -L.frameLen * 0.08 - p * 0.30 * S);
    plank.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.02, (rand() - 0.5) * 0.02);
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // --- Iron Corner Straps & Rivets on Chassis ---
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.028 * S, L.beamH + 0.028 * S, 0.14 * S, 0.012 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [si, sz] of [L.frameLen * 0.42, L.uprightZ, -L.frameLen * 0.38].entries()) {
      const strap = makeMesh(`chassis_iron_strap_${sx > 0 ? 'l' : 'r'}_${si + 1}`, strapGeo, matIron);
      strap.position.set(sx * L.sillX, L.sillCenterY, sz);
      animGroup.add(strap);

      const rv = makeMesh(`chassis_rivet_${sx > 0 ? 'l' : 'r'}_${si + 1}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.sillX + L.beamW * 0.5 + 0.016 * S), L.sillCenterY, sz);
      animGroup.add(rv);
    }
  }
  strapGeo.dispose();

  // --- Wheeled Carriage + Pavise Shield OR Ground Siege Sled Runners ---
  const heraldryMat = makeCanvasDecal('mat_catapult_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: pal.cloth
    });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });

  if (L.hasWheelsAndShield) {
    const axleZs = [L.frameLen * 0.34, -L.frameLen * 0.34];
    const axleLen = L.frameW + 0.52 * S;
    const axleGeo = makeLatheProfile([[0, -axleLen * 0.5], [0.068 * S, -axleLen * 0.5], [0.068 * S, axleLen * 0.5], [0, axleLen * 0.5]], 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    const bolsterGeo = makeRoundedBox(L.beamW + 0.04 * S, 0.18 * S, 0.24 * S, 0.02 * S, 1, 2.5);

    const rimGeo = new THREE.TorusGeometry(L.rWheel - 0.042 * S, 0.046 * S, 10, 20);
    rimGeo.rotateY(Math.PI * 0.5);
    const tireGeo = new THREE.TorusGeometry(L.rWheel - 0.018 * S, 0.022 * S, 8, 20);
    tireGeo.rotateY(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([[0, -0.095 * S], [0.105 * S, -0.095 * S], [0.125 * S, 0], [0.105 * S, 0.095 * S], [0, 0.095 * S]], 12);
    hubGeo.rotateZ(Math.PI * 0.5);
    const spokeGeo = makeRoundedBox(0.055 * S, (L.rWheel - 0.06 * S) * 1.9, 0.062 * S, 0.01 * S, 1, 2.6);

    for (const [ai, az] of axleZs.entries()) {
      const axle = makeMesh(`catapult_axle_${ai === 0 ? 'f' : 'b'}`, axleGeo, matWoodDark);
      axle.position.set(0, L.rWheel, az);
      animGroup.add(axle);

      for (const sx of [-1, 1]) {
        const bolster = makeMesh(`axle_bolster_${ai === 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, bolsterGeo, matIron);
        bolster.position.set(sx * L.sillX, L.rWheel + 0.08 * S, az);
        animGroup.add(bolster);

        const wx = sx * (L.frameW * 0.5 + 0.15 * S);
        const rim = makeMesh(`siege_wheel_rim_${ai === 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rimGeo, matWood);
        rim.position.set(wx, L.rWheel, az);
        const tire = makeMesh(`siege_wheel_tire_${ai === 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, tireGeo, matIron);
        tire.position.set(wx, L.rWheel, az);
        const hub = makeMesh(`siege_wheel_hub_${ai === 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, hubGeo, matBrass);
        hub.position.set(wx, L.rWheel, az);
        animGroup.add(rim, tire, hub);

        for (let sp = 0; sp < 3; sp++) {
          const spoke = makeMesh(`siege_wheel_spoke_${ai === 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}_${sp + 1}`, spokeGeo, matWoodDark);
          spoke.position.set(wx, L.rWheel, az);
          spoke.rotation.x = (sp * Math.PI) / 3;
          animGroup.add(spoke);
        }
      }
    }
    axleGeo.dispose(); bolsterGeo.dispose(); rimGeo.dispose(); tireGeo.dispose(); hubGeo.dispose(); spokeGeo.dispose();

    // Front Pavise Mantlet Shield
    const shieldW = L.frameW + 0.18 * S;
    const shieldH = 0.86 * S;
    const shieldMesh = markNamedPart(makeMesh(
      'catapult_front_shield',
      bakeConvexEdgeHighlight(makeRecessedPanel(shieldW, shieldH, 0.12 * S, 0.11 * S, 0.045 * S, 0.02 * S, { upAxis: '+z' })),
      matWood
    ));
    shieldMesh.position.set(0, L.deckY + L.beamH + shieldH * 0.42, L.frameLen * 0.49);
    shieldMesh.rotation.x = -0.16;
    animGroup.add(shieldMesh);

    const shieldBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, shieldH + 0.03 * S, 0.145 * S, 0.014 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const sb = makeMesh(`shield_iron_band_${sx > 0 ? 'l' : 'r'}`, shieldBandGeo, matIron);
      sb.position.set(sx * (shieldW * 0.34), L.deckY + L.beamH + shieldH * 0.42, L.frameLen * 0.49);
      sb.rotation.x = -0.16;
      animGroup.add(sb);
    }
    shieldBandGeo.dispose();

    mountSurfaceDecal('catapult_shield_heraldry', shieldMesh, heraldryMat, [0.46 * S, 0.46 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });
  } else {
    const sledLen = L.frameLen + 0.36 * S;
    const hLen = sledLen * 0.5;
    const sledPts = [
      [-hLen, 0], [hLen - 0.24 * S, 0], [hLen, L.runnerH * 0.85],
      [hLen - 0.08 * S, L.runnerH], [-hLen + 0.08 * S, L.runnerH], [-hLen, L.runnerH * 0.72]
    ];
    const sledGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sledPts, L.beamW + 0.06 * S, 0.022 * S, {
      axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2
    }));
    for (const sx of [-1, 1]) {
      const sled = markNamedPart(makeMesh(`catapult_sled_runner_${sx > 0 ? 'l' : 'r'}`, sledGeo, matWoodDark));
      sled.position.set(sx * L.sillX, 0, 0);
      animGroup.add(sled);

      const towRing = makeMesh(`sled_tow_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.075 * S, 0.018 * S, 8, 14), matIron);
      towRing.position.set(sx * L.sillX, L.sillCenterY, L.frameLen * 0.5 + 0.14 * S);
      animGroup.add(towRing);
    }
    sledGeo.dispose();

    mountSurfaceDecal('catapult_bumper_heraldry', frontBumper, heraldryMat, [0.36 * S, 0.18 * S], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
  }

  // --- Braced A-Frame Upright Towers & Padded Crossbar Stopper ---
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, L.towerH, 0.22 * S, 0.026 * S, 2, 2.45));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, 0.27 * S, 0.02 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const px = sx * L.sillX;
    const post = markNamedPart(makeMesh(`catapult_upright_${sx > 0 ? 'l' : 'r'}`, postGeo, matWood));
    post.position.set(px, L.deckY + L.beamH + L.towerH * 0.5 - 0.03 * S, L.uprightZ);
    animGroup.add(post);

    const cap = makeMesh(`catapult_upright_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matIron);
    cap.position.set(px, L.deckY + L.beamH + L.towerH - 0.01 * S, L.uprightZ);
    animGroup.add(cap);

    makeStrutBetween(
      `catapult_brace_front_${sx > 0 ? 'l' : 'r'}`,
      [px, L.deckY + L.beamH * 0.7, L.frameLen * 0.44],
      [px, L.deckY + L.beamH + L.towerH * 0.78, L.uprightZ + 0.05 * S],
      0.068 * S, matWoodDark, { parent: animGroup, embed: 0.04 * S }
    );
    makeStrutBetween(
      `catapult_brace_rear_${sx > 0 ? 'l' : 'r'}`,
      [px, L.deckY + L.beamH * 0.7, -L.frameLen * 0.20],
      [px, L.deckY + L.beamH + L.towerH * 0.82, L.uprightZ - 0.05 * S],
      0.072 * S, matWoodDark, { parent: animGroup, embed: 0.04 * S }
    );
  }
  postGeo.dispose(); capGeo.dispose();

  const stopperBeam = markNamedPart(makeMesh(
    'catapult_stopper_crossbeam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.16 * S, 0.22 * S, 0.24 * S, 0.03 * S, 2, 2.4)),
    matWoodDark
  ));
  stopperBeam.position.set(0, L.crossbarY, L.uprightZ);
  animGroup.add(stopperBeam);

  const leatherPad = markNamedPart(makeMesh(
    'catapult_stopper_pad',
    makeRoundedBox(0.56 * S, 0.26 * S, 0.28 * S, 0.05 * S, 2, 2.25),
    matLeather
  ));
  leatherPad.position.set(0, L.crossbarY, L.uprightZ - 0.03 * S);
  animGroup.add(leatherPad);

  const padCollarGeo = makeRoundedBox(0.055 * S, 0.275 * S, 0.295 * S, 0.012 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`stopper_collar_${sx > 0 ? 'l' : 'r'}`, padCollarGeo, matBrass);
    collar.position.set(sx * 0.22 * S, L.crossbarY, L.uprightZ - 0.03 * S);
    animGroup.add(collar);
  }
  padCollarGeo.dispose();

  // --- Torsion Rope Skein & Side Tension Ratchet Caps ---
  const skeinSpan = L.frameW - L.beamW * 0.9;
  const skeinGeo = makeLatheProfile([[0, -skeinSpan * 0.5], [0.135 * S, -skeinSpan * 0.5], [0.155 * S, 0], [0.135 * S, skeinSpan * 0.5], [0, skeinSpan * 0.5]], 14);
  skeinGeo.rotateZ(Math.PI * 0.5);
  const skeinCore = markNamedPart(makeMesh('catapult_torsion_skein', skeinGeo, matRope));
  skeinCore.position.set(0, L.torsionY, L.torsionZ);
  animGroup.add(skeinCore);
  skeinGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(0.145 * S, 0.036 * S, 8, 16);
  coilGeo.rotateY(Math.PI * 0.5);
  for (let c = -2; c <= 2; c++) {
    const coil = makeMesh(`torsion_rope_coil_${c + 3}`, coilGeo, matRope);
    coil.position.set(c * 0.16 * S, L.torsionY, L.torsionZ);
    coil.rotation.z = (c % 2 === 0 ? 1 : -1) * 0.16;
    animGroup.add(coil);
  }
  coilGeo.dispose();

  const tensionCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, 0.17 * S, 0.135 * S, 0.48), 0.07 * S, 0.01 * S, { axis: 'x', bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const tCap = makeMesh(`torsion_tension_cap_${sx > 0 ? 'l' : 'r'}`, tensionCapGeo, matIron);
    tCap.position.set(sx * (L.sillX + L.beamW * 0.5 + 0.035 * S), L.torsionY, L.torsionZ);
    animGroup.add(tCap);
  }
  tensionCapGeo.dispose();

  // --- Articulated Throwing Arm (`barrel_pitch_pivot` -> `arm_cock_offset`) ---
  const armPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', animGroup, [0, L.torsionY, L.torsionZ], {
    role: 'catapult_arm',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-62, 10] },
    defaultOpenRatio: cockAmount
  }));
  const armOffset = makeOffsetGroup(armPivot, 'arm_cock_offset', { rot: [-cockAmount * 0.96, 0, 0] });

  const armSpar = markNamedPart(makeMesh(
    'catapult_throwing_arm',
    bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.armLen, 0.17 * S, 0.026 * S, 2, 2.45, 0.72)),
    matWood
  ));
  armSpar.position.set(0, L.armLen * 0.5 - 0.06 * S, -0.06 * S);
  armOffset.add(armSpar);

  const armBandGeo = makeRoundedBox(0.168 * S, 0.075 * S, 0.188 * S, 0.012 * S, 1, 2.5);
  for (const [bi, frac] of [0.22, 0.52, 0.78].entries()) {
    const band = makeMesh(`throwing_arm_band_${bi + 1}`, armBandGeo, matIron);
    band.position.set(0, L.armLen * frac, -0.06 * S);
    armOffset.add(band);
  }
  armBandGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.16 * S, 0.02 * S], [0.28 * S, 0.14 * S], [0.30 * S, 0.25 * S],
    [0.25 * S, 0.26 * S], [0.21 * S, 0.14 * S], [0.10 * S, 0.06 * S], [0, 0.05 * S]
  ], 16);
  const cupMesh = markNamedPart(makeMesh('catapult_throwing_cup', cupGeo, matWoodDark));
  cupMesh.position.set(0, L.armLen - 0.06 * S, -0.14 * S);
  cupMesh.rotation.x = -0.35;
  armOffset.add(cupMesh);
  cupGeo.dispose();

  const cupRim = makeMesh('catapult_cup_iron_rim', new THREE.TorusGeometry(0.285 * S, 0.024 * S, 8, 18), matIron);
  cupRim.rotation.x = Math.PI * 0.5 - 0.35;
  cupRim.position.set(0, L.armLen + 0.16 * S, -0.22 * S);
  armOffset.add(cupRim);

  const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.05, scaleY: 0.94, scaleZ: 1.0, seed: 19
  })));
  const payloadBoulder = markNamedPart(makeMesh('catapult_boulder_payload', boulderGeo, matStone));
  payloadBoulder.position.set(0, L.armLen + 0.14 * S, -0.21 * S);
  armOffset.add(payloadBoulder);
  boulderGeo.dispose();

  // --- Rear Windlass Winch Stanchions, Ratchet Gear (`gear_pivot`) & Release Lever ---
  const winchPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.56 * S, 0.20 * S, 0.022 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const wp = makeMesh(`winch_stanchion_${sx > 0 ? 'l' : 'r'}`, winchPostGeo, matWoodDark);
    wp.position.set(sx * L.sillX, L.deckY + L.beamH + 0.26 * S, L.winchZ);
    animGroup.add(wp);
  }
  winchPostGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.winchY, L.winchZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const drumSpan = L.frameW + 0.24 * S;
  const drumGeo = makeLatheProfile([[0, -drumSpan * 0.5], [L.rDrum, -drumSpan * 0.5], [L.rDrum * 0.92, 0], [L.rDrum, drumSpan * 0.5], [0, drumSpan * 0.5]], 14);
  drumGeo.rotateZ(Math.PI * 0.5);
  gearPivot.add(markNamedPart(makeMesh('catapult_winch_drum', drumGeo, matWoodSpin)));
  drumGeo.dispose();

  const winchRopeGeo = makeLatheProfile([[0, -0.34 * S], [L.rDrum * 1.32, -0.34 * S], [L.rDrum * 1.44, 0], [L.rDrum * 1.32, 0.34 * S], [0, 0.34 * S]], 12);
  winchRopeGeo.rotateZ(Math.PI * 0.5);
  gearPivot.add(makeMesh('catapult_winch_rope_coil', winchRopeGeo, matRope));
  winchRopeGeo.dispose();

  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.055 * S, 0.01 * S, { axis: 'x', bevelSegments: 1 }));
  const ratchetMesh = markNamedPart(makeMesh('catapult_ratchet_gear', ratchetGeo, matIronSpin));
  ratchetMesh.position.set(L.sillX + 0.14 * S, 0, 0);
  gearPivot.add(ratchetMesh);
  ratchetGeo.dispose();

  const crankGeo = makeRoundedBox(0.055 * S, 0.62 * S, 0.055 * S, 0.012 * S, 1, 2.5);
  for (let h = 0; h < 2; h++) {
    const crank = makeMesh(`winch_capstan_bar_${h + 1}`, crankGeo, matIronSpin);
    crank.position.set(-(L.sillX + 0.16 * S), 0, 0);
    crank.rotation.x = h * Math.PI * 0.5;
    gearPivot.add(crank);
  }
  crankGeo.dispose();

  // Trigger Release Lever (`lever_pivot`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.sillX + 0.14 * S, L.winchY + 0.14 * S, L.winchZ - 0.16 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  const leverBar = makeMesh('trigger_lever_shaft', makeRoundedBox(0.045 * S, 0.36 * S, 0.05 * S, 0.01 * S, 1, 2.5), matIron);
  leverBar.position.set(0, 0.15 * S, 0);
  const leverGrip = makeMesh('trigger_lever_grip', makeRoundedBox(0.068 * S, 0.11 * S, 0.068 * S, 0.02 * S, 2, 2.3), matBrass);
  leverGrip.position.set(0, 0.34 * S, 0);
  leverPivot.add(leverBar, leverGrip);

  // --- Hero Asymmetry: Side Iron Fire-Brazier (+X), Heraldic Pennant (-X), & Spare Boulder Cradle ---
  const brazierX = L.sillX + 0.30 * S;
  makeStrutBetween('brazier_mount_arm', [L.sillX + 0.06 * S, L.brazierY - 0.10 * S, L.uprightZ], [brazierX, L.brazierY - 0.08 * S, L.uprightZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.025 * S });
  makeStrutBetween('brazier_mount_brace', [L.sillX + 0.06 * S, L.brazierY - 0.30 * S, L.uprightZ], [brazierX - 0.04 * S, L.brazierY - 0.10 * S, L.uprightZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });

  const brazierBowlGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.17 * S, 0.15 * S], [0.19 * S, 0.21 * S], [0.15 * S, 0.21 * S], [0.12 * S, 0.08 * S], [0, 0.06 * S]], 12);
  const brazierBowl = markNamedPart(makeMesh('catapult_side_brazier', brazierBowlGeo, matIron));
  brazierBowl.position.set(brazierX, L.brazierY - 0.10 * S, L.uprightZ);
  animGroup.add(brazierBowl);
  brazierBowlGeo.dispose();

  const emberMound = markNamedPart(makeMesh(
    'catapult_brazier_embers',
    makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.05, scaleY: 0.65, scaleZ: 1.05, seed: 31 }),
    matEmber, false
  ));
  emberMound.position.set(brazierX, L.brazierY + 0.06 * S, L.uprightZ);
  animGroup.add(emberMound);

  // Heraldic Pennant on -X Rear Stanchion
  const poleX = -L.sillX;
  const poleBaseY = L.deckY + L.beamH + 0.46 * S;
  const poleH = 1.18 * S;
  const flagPole = makeMesh('catapult_banner_pole', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.020 * S, poleH], [0, poleH]], 8), matIron);
  flagPole.position.set(poleX, poleBaseY, L.winchZ);
  const finial = makeMesh('catapult_banner_finial', new THREE.SphereGeometry(0.048 * S, 10, 8), matBrass);
  finial.position.set(poleX, poleBaseY + poleH + 0.03 * S, L.winchZ);
  const pennant = markNamedPart(makeMesh(
    'catapult_heraldic_pennant',
    makeSubdividedSheet(0.56 * S, 0.28 * S, 0.012 * S, { segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.35, curveZ: 0.06 * S, pleatAmp: 0.018 * S, pleatCount: 2 }),
    matCloth
  ));
  pennant.position.set(poleX, poleBaseY + poleH - 0.18 * S, L.winchZ - 0.28 * S);
  pennant.rotation.y = Math.PI * 0.5;
  animGroup.add(flagPole, finial, pennant);

  // Spare Stone Ammo Cradle on Rear-Left Deck
  const spareGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.135 * S, { wSeg: 7, hSeg: 5, amp: 0.14, seed: 47 })));
  for (const [si, sx, sz] of [[1, -0.26 * S, -L.frameLen * 0.14], [2, -0.02 * S, -L.frameLen * 0.18]]) {
    const st = makeMesh(`catapult_spare_boulder_${si}`, spareGeo, matStone);
    st.position.set(sx, L.deckY + L.beamH + 0.11 * S, sz);
    st.rotation.set(0.4 * si, 0.9 * si, 0.2 * si);
    animGroup.add(st);
  }
  spareGeo.dispose();
  rivetGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('turret_muzzle', armOffset, [0, L.armLen + 0.16 * S, -0.20 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_muzzle']
  });
  addSocket('slot_1', animGroup, [0.24 * S, L.deckY + L.beamH + 0.03 * S, -L.frameLen * 0.14], [0, 0, 0], {
    accepts: ['projectile', 'prop_small']
  });
  addSocket('vfx_origin', animGroup, [brazierX, L.brazierY + 0.12 * S, L.uprightZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, { name: 'col_catapult_frame', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(armOffset, { name: 'col_catapult_arm', type: 'box', parentNode: armOffset, layer: 'mechanism' });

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