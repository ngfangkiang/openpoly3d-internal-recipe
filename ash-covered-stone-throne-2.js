// Asset: ash_covered_stone_throne | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted volcanic/dungeon stone throne with stepped dais, recessed gothic stonework, procedural ash drifts, and flanking ember braziers.

export const meta = {
  id: 'ash_covered_stone_throne',
  name: 'Ash Covered Stone Throne',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_throne', 'ember_glow', 'customizable_colorway'],
  sceneTags: ['dungeon', 'throne', 'stone', 'ash', 'volcanic', 'ruin', 'boss_room', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Throne seat surface for a seated ruler character or relic prop',
    top_stack: 'Crown finial apex for floating sigils or crown pickups',
    slot_1: 'Left dais brazier bowl for fire VFX or ember pickups',
    slot_2: 'Right dais brazier bowl for fire VFX or ember pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cinder_basalt',
      options: ['cinder_basalt', 'ashen_granite', 'obsidian_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    backrestHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.30,
      step: 0.05
    },
    ashCoverage: {
      type: 'select',
      group: 'structure',
      default: 'heavy',
      options: ['light', 'heavy', 'drifted']
    },
    hasSideBraziers: {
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
      label: 'Cinder Basalt Throne',
      values: { colorway: 'cinder_basalt', accentColor: '', backrestHeight: 1.85, ashCoverage: 'heavy', hasSideBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Crypt Seat',
      values: { colorway: 'ashen_granite', accentColor: '', backrestHeight: 1.45, ashCoverage: 'light', hasSideBraziers: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Obsidian Overlord Dais',
      values: { colorway: 'obsidian_ember', accentColor: '', backrestHeight: 2.30, ashCoverage: 'drifted', hasSideBraziers: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Smoldering Ember Awakening',
      values: { colorway: 'cinder_basalt', accentColor: '#FF6B1A', backrestHeight: 1.95, ashCoverage: 'heavy', hasSideBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ashen Monolith Ruin',
      values: { colorway: 'ashen_granite', accentColor: '#00E5FF', backrestHeight: 2.10, ashCoverage: 'drifted', hasSideBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_brazier_stand',
    'cracked_obsidian_pillar',
    'ashen_royal_banner',
    'ironbound_reliquary_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cinder_basalt', 'ashen_granite', 'obsidian_ember'], 'cinder_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const backrestHeight = clamp(options.backrestHeight, 1.45, 2.30, 1.85);
  const ashCoverage = pick(options.ashCoverage, ['light', 'heavy', 'drifted'], 'heavy');
  const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, backrestHeight, ashCoverage, hasSideBraziers, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cinder_basalt:  { stone: '#575C64', stoneDark: '#3B4048', ash: '#BEB9B1', iron: '#343A42', brass: '#B8914B', cloth: '#6E2A32', ember: '#FF6B1A' },
    ashen_granite:  { stone: '#767D87', stoneDark: '#525862', ash: '#D4D0C8', iron: '#3E4550', brass: '#C7A45E', cloth: '#46526A', ember: '#FF9E2C' },
    obsidian_ember: { stone: '#363A44', stoneDark: '#23262E', ash: '#9C9892', iron: '#2A2E36', brass: '#D4A24C', cloth: '#54202C', ember: '#FF3B2F' }
  };
  const pal = PALETTES[colorway] || PALETTES.cinder_basalt;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const daisLowerH = 0.14 * S;
  const daisUpperH = 0.12 * S;
  const daisTopY = daisLowerH + daisUpperH;
  const daisW = (hasSideBraziers ? 2.08 : 1.56) * S;
  const daisD = 1.48 * S;
  const seatW = 0.92 * S;
  const seatD = 0.72 * S;
  const seatBaseH = 0.36 * S;
  const seatSlabH = 0.11 * S;
  const seatTopY = daisTopY + seatBaseH + seatSlabH;
  const seatCenterZ = -0.02 * S;
  const seatFrontZ = seatCenterZ + seatD * 0.5;
  const backThick = 0.20 * S;
  const backW = 1.04 * S;
  const backH = backrestHeight * S;
  const backZ = seatCenterZ - seatD * 0.5 - backThick * 0.36;
  const armW = 0.18 * S;
  const armH = 0.38 * S;
  const armD = seatD + 0.08 * S;

  const L = strictLayout({
    S, daisLowerH, daisUpperH, daisTopY, daisW, daisD,
    seatW, seatD, seatBaseH, seatSlabH, seatTopY, seatCenterZ, seatFrontZ,
    backThick, backW, backH, backZ, armW, armH, armD,
    hasSideBraziers, isHeavyAsh: ashCoverage === 'heavy' || ashCoverage === 'drifted',
    isDriftedAsh: ashCoverage === 'drifted'
  });

  const matStone = makeMat('mat_throne_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_throne_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.82, metalness: 0.04, microKind: 'stone'
  });
  const matAsh = makeMat('mat_throne_ash', 'primary_surface', {
    color: pal.ash, roughness: 0.94, metalness: 0.0, microKind: 'stone',
    aoMode: 'warm', aoBottom: 0.74, aoTop: 1.0
  });
  const matIron = makeMat('mat_throne_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_throne_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_throne_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matEmber = makeMat('mat_throne_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cinder_basalt;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_throne_stone) matByName.mat_throne_stone.color.set(p.stone);
    if (matByName.mat_throne_stone_dark) matByName.mat_throne_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_throne_ash) matByName.mat_throne_ash.color.set(p.ash);
    if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.iron);
    if (matByName.mat_throne_brass) matByName.mat_throne_brass.color.set(p.brass);
    if (matByName.mat_throne_cloth) matByName.mat_throne_cloth.color.set(p.cloth);
    if (matByName.mat_throne_ember) {
      matByName.mat_throne_ember.color.set(eHex);
      setDayEmissive(matByName.mat_throne_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_throne_ember, eHex, 1.65);
    }
  });

  // 1. Two-Tier Stepped Stone Dais
  const daisLower = markNamedPart(makeMesh(
    'throne_dais_lower',
    bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisLowerH, L.daisD, 0.024 * S, 2, 2.4)),
    matStoneDark
  ));
  daisLower.position.set(0, L.daisLowerH * 0.5, 0);
  animGroup.add(daisLower);

  const upperW = L.daisW - 0.24 * S;
  const upperD = L.daisD - 0.26 * S;
  const daisUpper = markNamedPart(makeMesh(
    'throne_dais_upper',
    bakeConvexEdgeHighlight(makeRoundedBox(upperW, L.daisUpperH, upperD, 0.022 * S, 2, 2.4)),
    matStone
  ));
  daisUpper.position.set(0, L.daisLowerH + L.daisUpperH * 0.5, -0.05 * S);
  animGroup.add(daisUpper);

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.daisLowerH * 0.78, 0.095 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clampMesh = makeMesh(`dais_corner_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matIron);
      clampMesh.position.set(
        sx * (L.daisW * 0.5 - 0.038 * S),
        L.daisLowerH * 0.42,
        sz * (L.daisD * 0.5 - 0.038 * S)
      );
      animGroup.add(clampMesh);
    }
  }
  clampGeo.dispose();

  // 2. Sculpted Seat Base, Slab, Cushion & Tattered Runner
  const seatBase = markNamedPart(makeMesh(
    'throne_seat_base',
    makeRecessedPanel(L.seatW, L.seatBaseH + 0.015 * S, L.seatD, 0.08 * S, 0.05 * S, 0.014 * S, { upAxis: '+z' }),
    matStoneDark
  ));
  seatBase.position.set(0, L.daisTopY + L.seatBaseH * 0.5 - 0.007 * S, L.seatCenterZ);
  animGroup.add(seatBase);

  const seatSlab = markNamedPart(makeMesh(
    'throne_seat_slab',
    bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.08 * S, L.seatSlabH, L.seatD + 0.06 * S, 0.020 * S, 2, 2.35)),
    matStone
  ));
  seatSlab.position.set(0, L.daisTopY + L.seatBaseH + L.seatSlabH * 0.5 - 0.005 * S, L.seatCenterZ + 0.01 * S);
  animGroup.add(seatSlab);

  const cushion = markNamedPart(makeMesh(
    'throne_seat_cushion',
    makeRoundedBox(L.seatW - 0.18 * S, 0.072 * S, L.seatD - 0.16 * S, 0.030 * S, 3, 2.2),
    matCloth
  ));
  cushion.position.set(0, L.seatTopY + 0.022 * S, L.seatCenterZ + 0.02 * S);
  animGroup.add(cushion);

  const runnerGeo = makeSubdividedSheet(L.seatW * 0.36, L.seatBaseH * 0.84, 0.014 * S, {
    segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
    curveZ: 0.022 * S, pleatAmp: 0.007 * S, pleatCount: 3, centered: false
  });
  const runner = markNamedPart(makeMesh('throne_front_runner', runnerGeo, matCloth));
  runner.position.set(0, L.seatTopY - 0.03 * S, L.seatFrontZ + 0.044 * S);
  animGroup.add(runner);
  runnerGeo.dispose();

  // 3. Monolithic Carved Backrest, Gothic Niche, Runic Medallion & Rear Buttresses
  const halfBW = L.backW * 0.5;
  const backProfile = [
    [-halfBW, 0],
    [halfBW, 0],
    [halfBW * 0.94, L.backH * 0.58],
    [halfBW * 0.78, L.backH * 0.76],
    [halfBW * 0.52, L.backH * 0.90],
    [0, L.backH],
    [-halfBW * 0.52, L.backH * 0.90],
    [-halfBW * 0.78, L.backH * 0.76],
    [-halfBW * 0.94, L.backH * 0.58]
  ];
  const backGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backProfile, L.backThick, 0.022 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const backMesh = markNamedPart(makeMesh('throne_backrest_monolith', backGeo, matStone));
  backMesh.position.set(0, L.daisTopY - 0.015 * S, L.backZ);
  animGroup.add(backMesh);
  backGeo.dispose();

  const nicheH = L.backH * 0.52;
  const nicheW = L.backW * 0.58;
  const nicheD = 0.056 * S;
  const backFrontZ = L.backZ + L.backThick * 0.5;
  const backRearZ = L.backZ - L.backThick * 0.5;
  const niche = markNamedPart(makeMesh(
    'throne_back_niche',
    makeRecessedPanel(nicheW, nicheH, nicheD, 0.052 * S, 0.028 * S, 0.010 * S, { upAxis: '+z' }),
    matStoneDark
  ));
  niche.position.set(0, L.seatTopY + nicheH * 0.52, backFrontZ + nicheD * 0.5 + 0.008 * S);
  animGroup.add(niche);

  // Bronze circular medallion + glowing runic crest decal
  const rMedal = 0.14 * S;
  const medalGeo = makeLatheProfile([
    [0, 0], [rMedal, 0], [rMedal, 0.024 * S], [rMedal * 0.86, 0.032 * S], [0, 0.032 * S]
  ], 18);
  const medal = markNamedPart(makeMesh('throne_crest_medallion', medalGeo, matBrass));
  medal.rotation.x = Math.PI * 0.5;
  medal.position.set(0, L.seatTopY + nicheH * 0.72, backFrontZ + 0.030 * S);
  animGroup.add(medal);
  medalGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_throne_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C7A45E';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = emberHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.62);
    ctx2d.lineTo(cx + r * 0.44, cy + r * 0.18);
    ctx2d.lineTo(cx, cy + r * 0.62);
    ctx2d.lineTo(cx - r * 0.44, cy + r * 0.18);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.62);
    ctx2d.lineTo(cx, cy + r * 0.62);
    ctx2d.stroke();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('throne_crest_decal', medal, matCrestDecal, [rMedal * 1.65, rMedal * 1.65], {
    face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: medal
  });

  // Smoldering fissure core veins inside backrest niche
  const veinGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
  for (const [vi, vx, vy, sx, sy] of [
    [1, -0.14 * S, L.seatTopY + nicheH * 0.30, 0.45, 2.2],
    [2,  0.12 * S, L.seatTopY + nicheH * 0.36, 0.40, 1.8],
    [3,  0.00 * S, L.seatTopY + nicheH * 0.18, 0.50, 1.5]
  ]) {
    const vein = makeMesh(`throne_ember_vein_${vi}`, veinGeo, matEmber, false);
    vein.scale.set(sx, sy, 0.35);
    vein.position.set(vx, vy, backFrontZ + 0.038 * S);
    vein.rotation.z = (vi - 2) * 0.28;
    animGroup.add(vein);
  }
  veinGeo.dispose();

  // Rear (-Z) Buttresses, Recessed Panel & Forged Iron Spine
  const buttressH = L.backH * 0.78;
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, buttressH, 0.16 * S, 0.016 * S, {
    segments: 2, smoothness: 2.5, taper: 0.68, taperAnchor: 'bottom'
  }));
  for (const sgn of [-1, 1]) {
    const but = markNamedPart(makeMesh(`throne_rear_buttress_${sgn > 0 ? 'l' : 'r'}`, buttressGeo, matStoneDark));
    but.position.set(sgn * (L.backW * 0.30), L.daisTopY + buttressH * 0.5 - 0.012 * S, backRearZ - 0.055 * S);
    animGroup.add(but);
  }
  buttressGeo.dispose();

  const rearPanel = markNamedPart(makeMesh(
    'throne_rear_panel',
    makeRecessedPanel(L.backW * 0.42, L.backH * 0.58, 0.046 * S, 0.042 * S, 0.022 * S, 0.010 * S, { upAxis: '-z' }),
    matStoneDark
  ));
  rearPanel.position.set(0, L.daisTopY + L.backH * 0.38, backRearZ - 0.028 * S);
  animGroup.add(rearPanel);

  const spineH = L.backH * 0.72;
  const rearSpine = makeMesh('throne_rear_iron_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, spineH, 0.028 * S, 0.008 * S, 1, 2.8)), matIron);
  rearSpine.position.set(0, L.daisTopY + spineH * 0.52, backRearZ - 0.052 * S);
  animGroup.add(rearSpine);

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let ri = 0; ri < 4; ri++) {
    const rv = makeMesh(`throne_spine_rivet_${ri + 1}`, rivetGeo, matBrass);
    rv.position.set(0, L.daisTopY + (0.24 + ri * 0.28) * S, backRearZ - 0.066 * S);
    animGroup.add(rv);
  }

  // 4. Flanking Spire Pillars & Jagged Crown Finial (with Hero Asymmetry on Right Spire)
  const capGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.118 * S, 0.04 * S], [0.088 * S, 0.09 * S], [0.028 * S, 0.22 * S], [0, 0.24 * S]
  ], 10);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.052 * S, 0.23 * S, 0.010 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const isBroken = sgn < 0;
    const pilH = (isBroken ? L.backH * 0.74 : L.backH * 0.84);
    const pil = markNamedPart(makeMesh(
      `throne_pillar_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, pilH, 0.21 * S, 0.018 * S, 2, 2.45)),
      matStoneDark
    ));
    pil.position.set(sgn * (halfBW + 0.045 * S), L.daisTopY + pilH * 0.5 - 0.012 * S, L.backZ + 0.01 * S);
    animGroup.add(pil);

    const col = makeMesh(`throne_pillar_collar_${tag}`, collarGeo, matIron);
    col.position.set(sgn * (halfBW + 0.045 * S), L.daisTopY + pilH * 0.66, L.backZ + 0.01 * S);
    animGroup.add(col);

    if (!isBroken) {
      const cap = makeMesh(`throne_pillar_spire_${tag}`, capGeo, matStone);
      cap.position.set(sgn * (halfBW + 0.045 * S), L.daisTopY + pilH - 0.018 * S, L.backZ + 0.01 * S);
      animGroup.add(cap);
    } else {
      const brokenCap = makeMesh(
        'throne_pillar_broken_cap',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.4, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.15, seed: 19 }))),
        matStone
      );
      brokenCap.position.set(sgn * (halfBW + 0.045 * S), L.daisTopY + pilH - 0.008 * S, L.backZ + 0.01 * S);
      brokenCap.rotation.set(0.12, 0.25, -0.22);
      animGroup.add(brokenCap);
    }
  }
  capGeo.dispose();
  collarGeo.dispose();

  const crownFinial = markNamedPart(makeMesh(
    'throne_crown_finial',
    bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.16 * S, 0], [0.16 * S, 0], [0.20 * S, 0.14 * S], [0.09 * S, 0.10 * S], [0, 0.26 * S], [-0.09 * S, 0.10 * S], [-0.20 * S, 0.14 * S]],
      0.068 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    )),
    matIron
  ));
  crownFinial.position.set(0, L.daisTopY + L.backH - 0.045 * S, L.backZ);
  animGroup.add(crownFinial);

  const crownGem = markNamedPart(makeMesh(
    'throne_crown_ember',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0))),
    matEmber, false
  ));
  crownGem.position.set(0, L.daisTopY + L.backH + 0.055 * S, L.backZ + 0.036 * S);
  crownGem.scale.set(0.85, 1.35, 0.72);
  animGroup.add(crownGem);

  // 5. Heavy Sculpted Stone Armrests with Recessed Side Panels & Bronze Pommels
  const pommelGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.074 * S, 0.028 * S], [0.058 * S, 0.068 * S], [0.036 * S, 0.082 * S], [0, 0.088 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ax = sgn * (L.seatW * 0.5 + L.armW * 0.42);
    const armWallH = L.seatBaseH + L.seatSlabH + L.armH * 0.74;
    const armWall = markNamedPart(makeMesh(
      `throne_arm_wall_${tag}`,
      makeRecessedPanel(L.armW, armWallH, L.armD, 0.042 * S, 0.026 * S, 0.012 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
      matStoneDark
    ));
    armWall.position.set(ax, L.daisTopY + armWallH * 0.5 - 0.012 * S, L.seatCenterZ + 0.02 * S);
    animGroup.add(armWall);

    const armCap = markNamedPart(makeMesh(
      `throne_arm_cap_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.055 * S, 0.095 * S, L.armD + 0.08 * S, 0.022 * S, 2, 2.35)),
      matStone
    ));
    armCap.position.set(ax, L.daisTopY + armWallH + 0.032 * S, L.seatCenterZ + 0.04 * S);
    animGroup.add(armCap);

    const armBand = makeMesh(
      `throne_arm_band_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.072 * S, 0.112 * S, 0.075 * S, 0.010 * S, 1, 2.7)),
      matIron
    );
    armBand.position.set(ax, L.daisTopY + armWallH + 0.032 * S, L.seatCenterZ + 0.16 * S);
    animGroup.add(armBand);

    const pommel = makeMesh(`throne_arm_pommel_${tag}`, pommelGeo, matBrass);
    pommel.rotation.x = Math.PI * 0.5;
    pommel.position.set(ax, L.daisTopY + armWallH + 0.032 * S, L.seatCenterZ + L.armD * 0.5 + 0.072 * S);
    animGroup.add(pommel);

    const armRivet = makeMesh(`throne_arm_rivet_${tag}`, rivetGeo, matBrass);
    armRivet.position.set(ax + sgn * (L.armW * 0.5 + 0.038 * S), L.daisTopY + armWallH + 0.032 * S, L.seatCenterZ + 0.16 * S);
    animGroup.add(armRivet);
  }
  pommelGeo.dispose();
  rivetGeo.dispose();

  // 6. Procedural Ash Coverage (Light -> Heavy -> Drifted)
  const addAshDrift = (name, rBase, sx, sy, sz, pos, rotY, seedVal) => {
    const geo = makeSmoothBlob(rBase, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seedVal
    });
    const m = makeMesh(name, geo, matAsh);
    m.position.set(pos[0], pos[1], pos[2]);
    m.rotation.y = rotY;
    animGroup.add(m);
    geo.dispose();
    return m;
  };

  // Base ash layer present in all coverage tiers (seat crevices, shoulder ledges, arm tops)
  addAshDrift('throne_ash_seat_l', 0.14 * S, 1.25, 0.34, 1.15, [L.seatW * 0.28, L.seatTopY + 0.025 * S, L.seatCenterZ - 0.12 * S], 0.35, 11);
  addAshDrift('throne_ash_seat_r', 0.16 * S, 1.35, 0.38, 1.25, [-L.seatW * 0.24, L.seatTopY + 0.030 * S, L.seatCenterZ - 0.10 * S], -0.42, 17);
  addAshDrift('throne_ash_shoulder_l', 0.15 * S, 1.30, 0.36, 0.95, [halfBW * 0.72, L.daisTopY + L.backH * 0.74, L.backZ + 0.02 * S], 0.20, 23);
  addAshDrift('throne_ash_shoulder_r', 0.16 * S, 1.35, 0.40, 0.95, [-halfBW * 0.72, L.daisTopY + L.backH * 0.73, L.backZ + 0.02 * S], -0.28, 29);
  addAshDrift('throne_ash_arm_l', 0.11 * S, 0.95, 0.28, 1.75, [L.seatW * 0.5 + L.armW * 0.42, L.daisTopY + L.seatBaseH + L.seatSlabH + L.armH * 0.74 + 0.072 * S, L.seatCenterZ - 0.04 * S], 0.08, 31);
  addAshDrift('throne_ash_arm_r', 0.12 * S, 1.00, 0.32, 1.85, [-(L.seatW * 0.5 + L.armW * 0.42), L.daisTopY + L.seatBaseH + L.seatSlabH + L.armH * 0.74 + 0.074 * S, L.seatCenterZ + 0.02 * S], -0.10, 37);

  if (L.isHeavyAsh) {
    addAshDrift('throne_ash_dais_step_f', 0.24 * S, 1.65, 0.26, 0.85, [-0.26 * S, L.daisLowerH + 0.022 * S, L.daisD * 0.5 - 0.16 * S], 0.18, 41);
    addAshDrift('throne_ash_dais_flank_r', 0.26 * S, 1.20, 0.42, 1.45, [-(L.seatW * 0.5 + L.armW + 0.06 * S), L.daisTopY + 0.042 * S, L.seatCenterZ + 0.08 * S], -0.32, 47);
    addAshDrift('throne_ash_dais_flank_l', 0.20 * S, 1.15, 0.34, 1.25, [L.seatW * 0.5 + L.armW + 0.05 * S, L.daisTopY + 0.032 * S, L.seatCenterZ - 0.10 * S], 0.24, 53);
    addAshDrift('throne_ash_rear_drift', 0.25 * S, 1.55, 0.38, 0.95, [0.12 * S, L.daisTopY + 0.040 * S, backRearZ - 0.14 * S], 0.12, 59);
    addAshDrift('throne_ash_crown_cap', 0.12 * S, 1.15, 0.36, 0.85, [0, L.daisTopY + L.backH - 0.04 * S, L.backZ - 0.02 * S], 0.05, 61);
  }

  if (L.isDriftedAsh) {
    addAshDrift('throne_ash_dune_front', 0.32 * S, 1.55, 0.34, 1.05, [0.34 * S, L.daisLowerH + 0.032 * S, L.daisD * 0.5 - 0.20 * S], -0.25, 67);
    addAshDrift('throne_ash_dune_seat_spill', 0.20 * S, 1.35, 0.44, 1.15, [-0.14 * S, L.seatTopY + 0.048 * S, L.seatCenterZ + 0.10 * S], 0.42, 71);

    // Tumbled cinder rubble stones embedded in the drifted ash bank
    for (const [ri, rx, ry, rz, rRad] of [
      [1, -0.58 * S, L.daisLowerH + 0.045 * S, L.daisD * 0.5 - 0.14 * S, 0.068 * S],
      [2, -0.44 * S, L.daisLowerH + 0.032 * S, L.daisD * 0.5 - 0.08 * S, 0.048 * S],
      [3,  0.52 * S, L.daisLowerH + 0.038 * S, L.daisD * 0.5 - 0.16 * S, 0.056 * S]
    ]) {
      const rubGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad, {
        wSeg: 8, hSeg: 6, amp: 0.24, freq: 3.1, scaleX: 1.2, scaleY: 0.72, scaleZ: 0.95, seed: 80 + ri * 7
      })));
      const rub = makeMesh(`throne_cinder_rubble_${ri}`, rubGeo, matStone);
      rub.position.set(rx, ry, rz);
      rub.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
      animGroup.add(rub);
      rubGeo.dispose();
    }
  }

  // 7. Flanking Iron-Banded Stone Braziers (Conditional Structure)
  const brazierX = L.daisW * 0.5 - 0.22 * S;
  const brazierZ = L.seatFrontZ + 0.06 * S;
  const brazierBowlY = L.daisLowerH + 0.72 * S;

  if (L.hasSideBraziers) {
    const pedGeo = makeLatheProfile([
      [0, 0], [0.16 * S, 0], [0.15 * S, 0.08 * S], [0.10 * S, 0.14 * S],
      [0.088 * S, 0.52 * S], [0.13 * S, 0.62 * S], [0.14 * S, 0.66 * S], [0, 0.66 * S]
    ], 12);
    const bowlGeo = makeLatheProfile([
      [0, 0], [0.11 * S, 0], [0.19 * S, 0.08 * S], [0.22 * S, 0.16 * S],
      [0.19 * S, 0.17 * S], [0.15 * S, 0.09 * S], [0, 0.07 * S]
    ], 14);
    const coalGeo = makeFaceted(makeSmoothBlob(0.145 * S, {
      wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.6, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 91
    }));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * brazierX;

      const ped = markNamedPart(makeMesh(`throne_brazier_pedestal_${tag}`, pedGeo, matStoneDark));
      ped.position.set(bx, L.daisLowerH - 0.012 * S, brazierZ);
      animGroup.add(ped);

      const bowl = markNamedPart(makeMesh(`throne_brazier_bowl_${tag}`, bowlGeo, matIron));
      bowl.position.set(bx, L.daisLowerH + 0.63 * S, brazierZ);
      animGroup.add(bowl);

      const coals = makeMesh(`throne_brazier_coals_${tag}`, coalGeo, matEmber, false);
      coals.position.set(bx, brazierBowlY + 0.025 * S, brazierZ);
      animGroup.add(coals);

      for (let si = 0; si < 3; si++) {
        const ang = (si / 3) * Math.PI * 2 + 0.4;
        const pA = [bx + Math.cos(ang) * 0.095 * S, L.daisLowerH + 0.44 * S, brazierZ + Math.sin(ang) * 0.095 * S];
        const pB = [bx + Math.cos(ang) * 0.195 * S, L.daisLowerH + 0.74 * S, brazierZ + Math.sin(ang) * 0.195 * S];
        makeStrutBetween(`throne_brazier_strut_${tag}_${si + 1}`, pA, pB, 0.014 * S, matIron, {
          parent: animGroup, embed: 0.014 * S
        });
      }

      addAshDrift(`throne_brazier_ash_${tag}`, 0.14 * S, 1.15, 0.25, 1.15, [bx, L.daisLowerH + 0.014 * S, brazierZ], sgn * 0.5, 97 + sgn * 3);
    }
    pedGeo.dispose();
    bowlGeo.dispose();
    coalGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, L.seatTopY + 0.055 * S, L.seatCenterZ + 0.04 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.daisTopY + L.backH + 0.22 * S, L.backZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (L.hasSideBraziers) {
    addSocket('slot_1', animGroup, [brazierX, brazierBowlY + 0.08 * S, brazierZ], [0, 0, 0], {
      accepts: ['vfx_status', 'pickup']
    });
    addSocket('slot_2', animGroup, [-brazierX, brazierBowlY + 0.08 * S, brazierZ], [0, 0, 0], {
      accepts: ['vfx_status', 'pickup']
    });
  }

  addCollider({
    name: 'col_throne_dais', type: 'box', parentNode: animGroup,
    center: [0, L.daisTopY * 0.5, 0],
    halfExtents: [L.daisW * 0.5, L.daisTopY * 0.5, L.daisD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_throne_seat', type: 'box', parentNode: animGroup,
    center: [0, L.daisTopY + (L.seatBaseH + L.seatSlabH + L.armH) * 0.5, L.seatCenterZ + 0.02 * S],
    halfExtents: [(L.seatW + L.armW * 2) * 0.5, (L.seatBaseH + L.seatSlabH + L.armH) * 0.5, (L.armD + 0.08 * S) * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_throne_backrest', type: 'box', parentNode: animGroup,
    center: [0, L.daisTopY + L.backH * 0.5, L.backZ],
    halfExtents: [L.backW * 0.5 + 0.14 * S, L.backH * 0.5 + 0.10 * S, L.backThick * 0.5 + 0.08 * S],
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