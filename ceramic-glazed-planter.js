// Asset: ceramic_glazed_planter | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted dipped-glaze ceramic planter with optional mid-century wood stand, botanical foliage, and night moisture-orb accent.

export const meta = {
  id: 'ceramic_glazed_planter',
  name: 'Ceramic Glazed Planter',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interior_decor', 'customizable_colorway', 'night_accent'],
  sceneTags: ['planter', 'ceramic', 'glaze', 'interior', 'plant', 'pottery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of soil basin for custom plants, stakes, or miniature garden props',
    tabletop_center: 'Upper rim center anchor for hanging charms or botanical tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_walnut',
      options: ['celadon_walnut', 'cobalt_cream', 'terracotta_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.16,
      max: 0.30,
      step: 0.02
    },
    hasWoodStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFoliage: {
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
      label: 'Celadon Mid-Century Planter',
      values: { colorway: 'celadon_walnut', accentColor: '', potRadius: 0.22, hasWoodStand: true, hasFoliage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Terracotta Saucer Pot',
      values: { colorway: 'terracotta_sage', accentColor: '', potRadius: 0.16, hasWoodStand: false, hasFoliage: true, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cobalt Gallery Planter',
      values: { colorway: 'cobalt_cream', accentColor: '', potRadius: 0.30, hasWoodStand: true, hasFoliage: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Evening Glow Cobalt Planter',
      values: { colorway: 'cobalt_cream', accentColor: '#FF9E2C', potRadius: 0.24, hasWoodStand: true, hasFoliage: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Kiln Vessel',
      values: { colorway: 'terracotta_sage', accentColor: '#00E5FF', potRadius: 0.26, hasWoodStand: false, hasFoliage: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mid_century_side_table',
    'brass_watering_can',
    'woven_jute_floor_rug',
    'ceramic_table_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_walnut', 'cobalt_cream', 'terracotta_sage'], 'celadon_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potRadius = clamp(options.potRadius, 0.16, 0.30, 0.22);
  const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
  const hasFoliage = options.hasFoliage !== undefined ? Boolean(options.hasFoliage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potRadius, hasWoodStand, hasFoliage, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    celadon_walnut:  { glaze: '#6DA89B', rim: '#EEF4EC', clay: '#C8A582', wood: '#784E2C', brass: '#D4A24C', leaf: '#3B8C5A', leafHi: '#56A846', soil: '#4A3628', pebble: '#8A8F96', glow: '#FF9E2C' },
    cobalt_cream:    { glaze: '#2B5B9E', rim: '#F7EFE2', clay: '#B89B7A', wood: '#5A3A22', brass: '#E2B656', leaf: '#2E6F40', leafHi: '#4C9A5E', soil: '#433226', pebble: '#9AA3AD', glow: '#00E5FF' },
    terracotta_sage: { glaze: '#C96846', rim: '#D8E3D0', clay: '#A8583B', wood: '#9C6B3F', brass: '#C99848', leaf: '#4E8F5C', leafHi: '#74B46A', soil: '#4E3A2B', pebble: '#A69D91', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPot = potRadius * S;
  const potH = potRadius * 1.95 * S;
  const rBase = rPot * 0.74;
  const rRim = rPot * 0.90;
  const standH = hasWoodStand ? 0.20 * S : 0.0;
  const saucerH = hasWoodStand ? 0.0 : 0.042 * S;
  const potBaseY = hasWoodStand ? standH * 0.62 : saucerH * 0.62;
  const soilY = potBaseY + potH * 0.84;
  const rStand = rPot + 0.032 * S;

  const L = strictLayout({
    S, rPot, potH, rBase, rRim, standH, saucerH, potBaseY, soilY, rStand,
    hasWoodStand, hasFoliage
  });

  const matGlaze = makeMat('mat_planter_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.16, metalness: 0.06,
    clearcoat: 0.68, clearcoatRoughness: 0.12, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
  });
  const matRimGlaze = makeMat('mat_planter_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.20, metalness: 0.04,
    clearcoat: 0.55, clearcoatRoughness: 0.16
  });
  const matClay = makeMat('mat_planter_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.76, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_planter_wood', 'wood_natural', {
    color: pal.wood, roughness: roleProfile.roughnessLadder.fabricOrWood || 0.72, metalness: 0.02
  });
  const matBrass = makeMat('mat_planter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matPebble = makeMat('mat_planter_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.78, metalness: 0.02
  });
  const matLeaf = makeMat('mat_planter_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.44, metalness: 0.02
  });
  const matLeafHi = makeMat('mat_planter_leaf_hi', 'organic_skin', {
    color: pal.leafHi, roughness: 0.40, metalness: 0.02
  });
  const matGlowOrb = makeMat('mat_planter_orb', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_planter_glaze) matByName.mat_planter_glaze.color.set(p.glaze);
    if (matByName.mat_planter_rim) matByName.mat_planter_rim.color.set(p.rim);
    if (matByName.mat_planter_clay) matByName.mat_planter_clay.color.set(p.clay);
    if (matByName.mat_planter_wood) matByName.mat_planter_wood.color.set(p.wood);
    if (matByName.mat_planter_brass) matByName.mat_planter_brass.color.set(p.brass);
    if (matByName.mat_planter_leaf) matByName.mat_planter_leaf.color.set(p.leaf);
    if (matByName.mat_planter_leaf_hi) matByName.mat_planter_leaf_hi.color.set(p.leafHi);
    if (matByName.mat_planter_orb) {
      matByName.mat_planter_orb.color.set(gHex);
      setDayEmissive(matByName.mat_planter_orb, gHex, 0.20);
      setNightEmissive(matByName.mat_planter_orb, gHex, 1.40);
    }
  });

  const potSeg = lodSeg(24, 14);
  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.88, 0],
    [L.rBase, 0.020 * S],
    [L.rPot * 0.92, L.potH * 0.24],
    [L.rPot, L.potH * 0.52],
    [L.rPot * 0.94, L.potH * 0.78],
    [L.rRim * 0.95, L.potH * 0.90],
    [L.rRim * 1.03, L.potH * 0.96],
    [L.rRim * 0.98, L.potH],
    [L.rRim * 0.85, L.potH * 0.98],
    [L.rRim * 0.81, L.potH * 0.72],
    [0, L.potH * 0.70]
  ], potSeg);
  const potMesh = markNamedPart(makeMesh('planter_pot_body', potGeo, matGlaze));
  potMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  const clayFootGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rBase * 0.90, -0.004 * S],
    [L.rBase + 0.007 * S, 0.022 * S],
    [L.rPot * 0.91 + 0.007 * S, L.potH * 0.22],
    [L.rPot * 0.88, L.potH * 0.24],
    [0, L.potH * 0.20]
  ], potSeg);
  const clayFoot = markNamedPart(makeMesh('planter_stoneware_base', clayFootGeo, matClay));
  clayFoot.position.set(0, L.potBaseY, 0);
  animGroup.add(clayFoot);
  clayFootGeo.dispose();

  const rimCollarGeo = makeLatheProfile([
    [L.rRim * 0.86, L.potH * 0.90],
    [L.rRim * 0.96 + 0.007 * S, L.potH * 0.90],
    [L.rRim * 1.05 + 0.007 * S, L.potH * 0.965],
    [L.rRim * 0.99, L.potH + 0.007 * S],
    [L.rRim * 0.84, L.potH * 0.99],
    [L.rRim * 0.83, L.potH * 0.93]
  ], potSeg);
  const rimCollar = markNamedPart(makeMesh('planter_rim_collar', rimCollarGeo, matRimGlaze));
  rimCollar.position.set(0, L.potBaseY, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const ribCount = 8;
  const ribGeo = makeTaperedTube([
    [0, L.potH * 0.26, L.rPot * 0.91],
    [0, L.potH * 0.52, L.rPot * 1.005],
    [0, L.potH * 0.78, L.rPot * 0.94]
  ], [0.008 * S, 0.013 * S, 0.008 * S], lodSeg(10, 6), lodSeg(8, 6));
  for (let i = 0; i < ribCount; i++) {
    const ang = (i / ribCount) * Math.PI * 2 + Math.PI / ribCount;
    const rib = makeMesh(`planter_rib_${i + 1}`, ribGeo, matGlaze);
    rib.position.set(0, L.potBaseY, 0);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.042 * S, 0.012 * S, 2, 2.3));
  const ringGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, lodSeg(14, 10));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`planter_lug_${tag}`, lugGeo, matRimGlaze));
    lug.position.set(sgn * (L.rPot * 0.96), L.potBaseY + L.potH * 0.72, 0);
    const ring = makeMesh(`planter_ring_${tag}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sgn * (L.rPot * 0.96 + 0.016 * S), L.potBaseY + L.potH * 0.67, 0);
    animGroup.add(lug, ring);
  }
  lugGeo.dispose(); ringGeo.dispose();

  const rearSealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.022 * S, 0.014 * S], [0, 0.015 * S]
  ], 12));
  const rearSeal = markNamedPart(makeMesh('planter_rear_kiln_seal', rearSealGeo, matClay));
  rearSeal.rotation.x = -Math.PI * 0.5;
  rearSeal.position.set(0, L.potBaseY + L.potH * 0.56, -(L.rPot * 0.985));
  animGroup.add(rearSeal);
  rearSealGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_planter_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#F7EFE2';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C99848';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy - 8, 22, 40, -0.25, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F7EFE2';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 4, cy + 28);
    ctx2d.lineTo(cx + 6, cy - 38);
    ctx2d.stroke();
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('KILN', cx, cy + 62, w * 0.58);
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.12 });
  mountSurfaceDecal('planter_front_badge', potMesh, matBadgeDecal, [L.rPot * 0.52, L.rPot * 0.52], {
    face: '+z', shape: 'circle', offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });

  if (hasWoodStand) {
    const legH = L.standH + L.potH * 0.34;
    const legGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.019 * S, 0.045 * S], [0.024 * S, legH * 0.55],
      [0.022 * S, legH - 0.012 * S], [0.016 * S, legH], [0, legH]
    ], lodSeg(12, 8));
    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.0165 * S, 0], [0.0205 * S, 0.046 * S], [0.018 * S, 0.048 * S], [0, 0.048 * S]
    ], lodSeg(12, 8));
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.6));

    const crossBarW = L.rStand * 1.92;
    const crossBarX = markNamedPart(makeMesh('stand_crossbar_x', makeRoundedBox(crossBarW, 0.026 * S, 0.036 * S, 0.008 * S, 2, 2.5), matWood));
    crossBarX.position.set(0, L.potBaseY - 0.008 * S, 0);
    const crossBarZ = markNamedPart(makeMesh('stand_crossbar_z', makeRoundedBox(0.036 * S, 0.026 * S, crossBarW, 0.008 * S, 2, 2.5), matWood));
    crossBarZ.position.set(0, L.potBaseY - 0.034 * S, 0);
    animGroup.add(crossBarX, crossBarZ);

    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [idx, ang] of legAngles.entries()) {
      const lx = Math.cos(ang) * L.rStand;
      const lz = Math.sin(ang) * L.rStand;
      const leg = markNamedPart(makeMesh(`stand_leg_${idx + 1}`, legGeo, matWood));
      leg.position.set(lx, 0, lz);
      const fer = makeMesh(`stand_ferrule_${idx + 1}`, ferruleGeo, matBrass);
      fer.position.set(lx, 0, lz);
      const cradle = makeMesh(`stand_cradle_${idx + 1}`, cradleGeo, matBrass);
      cradle.position.set(Math.cos(ang) * (L.rPot + 0.006 * S), legH - 0.032 * S, Math.sin(ang) * (L.rPot + 0.006 * S));
      cradle.rotation.y = Math.atan2(lx, lz);
      animGroup.add(leg, fer, cradle);

      makeStrutBetween(
        `stand_brace_${idx + 1}`,
        [lx, L.potBaseY - 0.018 * S, lz],
        [Math.cos(ang) * (L.rBase * 0.65), L.potBaseY - 0.018 * S, Math.sin(ang) * (L.rBase * 0.65)],
        0.014 * S, matWood, { parent: animGroup, embed: 0.014 * S }
      );
    }
    legGeo.dispose(); ferruleGeo.dispose(); cradleGeo.dispose();
  } else {
    const rSaucer = L.rBase + 0.048 * S;
    const saucerGeo = makeLatheProfile([
      [0, 0.008 * S],
      [rSaucer * 0.86, 0.008 * S],
      [rSaucer, L.saucerH * 0.82],
      [rSaucer * 0.97, L.saucerH],
      [rSaucer * 0.88, L.saucerH * 0.92],
      [rSaucer * 0.82, L.saucerH * 0.50],
      [0, L.saucerH * 0.46]
    ], potSeg);
    const saucer = markNamedPart(makeMesh('planter_saucer', saucerGeo, matRimGlaze));
    animGroup.add(saucer);
    saucerGeo.dispose();

    const padGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.012 * S], [0, 0.012 * S]], 10);
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.16;
      const pad = makeMesh(`saucer_pad_${i + 1}`, padGeo, matWood);
      pad.position.set(Math.cos(ang) * (rSaucer * 0.62), 0, Math.sin(ang) * (rSaucer * 0.62));
      animGroup.add(pad);
    }
    padGeo.dispose();
  }

  const soilGeo = makeSmoothBlob(L.rRim * 0.80, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(8, 6), amp: 0.06, freq: 3.4,
    scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleCoords = [
    [-0.42, 0.28, 0.026], [0.36, 0.34, 0.022], [-0.26, -0.42, 0.028],
    [0.44, -0.24, 0.024], [0.06, 0.48, 0.020]
  ];
  for (const [pi, [px, pz, pr]] of pebbleCoords.entries()) {
    const pebGeo = makeSmoothBlob(pr * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.6, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.92, seed: 20 + pi
    });
    const peb = makeMesh(`planter_pebble_${pi + 1}`, pebGeo, matPebble);
    peb.position.set(px * L.rRim * 0.78, L.soilY + 0.012 * S, pz * L.rRim * 0.78);
    peb.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
    animGroup.add(peb);
    pebGeo.dispose();
  }

  const stakeX = L.rRim * 0.42;
  const stakeZ = L.rRim * 0.28;
  const stakeTopY = L.soilY + (hasFoliage ? 0.19 * S : 0.13 * S);
  makeStrutBetween(
    'moisture_stake_rod',
    [stakeX, L.soilY - 0.02 * S, stakeZ],
    [stakeX + 0.012 * S, stakeTopY, stakeZ + 0.008 * S],
    0.0055 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
  );
  const stakeCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0.004 * S], [0.018 * S, 0.016 * S], [0.011 * S, 0.020 * S], [0, 0.020 * S]
  ], 10));
  const stakeCap = makeMesh('moisture_stake_cap', stakeCapGeo, matBrass);
  stakeCap.position.set(stakeX + 0.012 * S, stakeTopY - 0.008 * S, stakeZ + 0.008 * S);
  animGroup.add(stakeCap);
  stakeCapGeo.dispose();

  const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 1)));
  const orbMesh = markNamedPart(makeMesh('moisture_orb', orbGeo, matGlowOrb, false));
  orbMesh.position.set(stakeX + 0.012 * S, stakeTopY + 0.020 * S, stakeZ + 0.008 * S);
  animGroup.add(orbMesh);
  orbGeo.dispose();

  if (hasFoliage) {
    const leafShape = [
      [0, 0],
      [0.048 * S, 0.032 * S],
      [0.068 * S, 0.095 * S],
      [0.052 * S, 0.165 * S],
      [0, 0.215 * S],
      [-0.052 * S, 0.165 * S],
      [-0.068 * S, 0.095 * S],
      [-0.048 * S, 0.032 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafShape, 0.012 * S, 0.004 * S, {
      axis: 'y', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2
    });
    const budGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0.022 * S], [0.010 * S, 0.068 * S], [0.003 * S, 0.105 * S], [0, 0.112 * S]
    ], 10);

    const stemSpecs = [
      { ang: 0.20, reach: 0.14, h: 0.34, leafScale: 1.08, hi: false },
      { ang: 1.48, reach: 0.16, h: 0.30, leafScale: 1.00, hi: true },
      { ang: 2.75, reach: 0.15, h: 0.36, leafScale: 1.12, hi: false },
      { ang: 4.02, reach: 0.17, h: 0.28, leafScale: 0.96, hi: true },
      { ang: 5.28, reach: 0.13, h: 0.32, leafScale: 1.04, hi: false }
    ];

    for (const [si, st] of stemSpecs.entries()) {
      const dx = Math.cos(st.ang) * st.reach * S;
      const dz = Math.sin(st.ang) * st.reach * S;
      const stemGeo = makeTaperedTube([
        [dx * 0.12, L.soilY - 0.018 * S, dz * 0.12],
        [dx * 0.45, L.soilY + st.h * 0.52 * S, dz * 0.45],
        [dx, L.soilY + st.h * S, dz]
      ], [0.014 * S, 0.010 * S, 0.006 * S], lodSeg(10, 6), lodSeg(8, 6));
      const stem = markNamedPart(makeMesh(`plant_stem_${si + 1}`, stemGeo, matLeaf));
      animGroup.add(stem);
      stemGeo.dispose();

      const leafTop = markNamedPart(makeMesh(`plant_leaf_top_${si + 1}`, leafGeo, st.hi ? matLeafHi : matLeaf));
      leafTop.position.set(dx, L.soilY + st.h * S - 0.006 * S, dz);
      leafTop.rotation.set(0.42 + (rand() - 0.5) * 0.14, -st.ang + Math.PI * 0.5, (rand() - 0.5) * 0.18);
      leafTop.scale.setScalar(st.leafScale);
      animGroup.add(leafTop);

      const leafMid = makeMesh(`plant_leaf_mid_${si + 1}`, leafGeo, st.hi ? matLeaf : matLeafHi);
      const midAng = st.ang + 0.52;
      leafMid.position.set(dx * 0.52, L.soilY + st.h * 0.56 * S, dz * 0.52);
      leafMid.rotation.set(0.68 + (rand() - 0.5) * 0.16, -midAng + Math.PI * 0.5, (rand() - 0.5) * 0.16);
      leafMid.scale.setScalar(st.leafScale * 0.80);
      animGroup.add(leafMid);
    }

    for (let bi = 0; bi < 3; bi++) {
      const bAng = (bi / 3) * Math.PI * 2 + 0.4;
      const bud = makeMesh(`plant_bud_${bi + 1}`, budGeo, matLeafHi);
      bud.position.set(Math.cos(bAng) * 0.026 * S, L.soilY + 0.025 * S, Math.sin(bAng) * 0.026 * S);
      bud.rotation.set(Math.sin(bAng) * 0.22, bAng, -Math.cos(bAng) * 0.22);
      animGroup.add(bud);
    }

    leafGeo.dispose(); budGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.soilY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('tabletop_center', animGroup, [0, L.potBaseY + L.potH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_planter_main',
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