// Asset: tribal_totem | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Stacked carved spirit masks, feathered tribal wings, stone offering plinth, night glow eyes

export const meta = {
  id: 'tribal_totem',
  name: 'Carved Tribal Totem',
  pack: 'tropical_island',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_totem', 'night_glow_eyes', 'customizable_colorway'],
  sceneTags: ['tribal', 'totem', 'tropical', 'island', 'shrine', 'carved', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front offering spot on the plinth steps for ritual bowls or pickups',
    roof_mount: 'Top crown finial anchor for perched spirits, birds, or status VFX',
    vfx_emitter: 'Stone offering brazier core for smoke, embers, or ritual flame VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sun_cedar',
      options: ['sun_cedar', 'volcanic_ash', 'jade_spirit']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 3.8,
      step: 0.2
    },
    maskTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasSpiritWings: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sun Cedar Spirit Totem',
      values: { colorway: 'sun_cedar', accentColor: '', totemHeight: 3.2, maskTiers: 3, hasSpiritWings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Marker',
      values: { colorway: 'sun_cedar', accentColor: '', totemHeight: 2.6, maskTiers: 2, hasSpiritWings: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Jade Ancestor Pole',
      values: { colorway: 'jade_spirit', accentColor: '', totemHeight: 3.8, maskTiers: 3, hasSpiritWings: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Volcanic Night Shrine',
      values: { colorway: 'volcanic_ash', accentColor: '#00E5FF', totemHeight: 3.4, maskTiers: 3, hasSpiritWings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Winged Dual-Mask Shrine',
      values: { colorway: 'jade_spirit', accentColor: '#FF9E2C', totemHeight: 3.0, maskTiers: 2, hasSpiritWings: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tribal_stone_brazier',
    'tiki_bamboo_torch',
    'island_shaman_hut',
    'carved_wooden_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, wrapRibbonOnSurface, makeGroundFoliageClump, makeFoliageAlphaTexture,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sun_cedar', 'volcanic_ash', 'jade_spirit'], 'sun_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 2.6, 3.8, 3.2);
  const maskTiers = clampInt(options.maskTiers, 2, 3, 3);
  const hasSpiritWings = options.hasSpiritWings !== undefined ? Boolean(options.hasSpiritWings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, maskTiers, hasSpiritWings, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sun_cedar: {
      wood: '#8E5A36', woodDark: '#5B3720', stone: '#6E747E',
      paintPrimary: '#C94238', paintAccent: '#2FA39A', bone: '#EFE5CE',
      bronze: '#CFA04A', rope: '#A67C4E', glow: '#FF9E2C', foliage: '#3B8C52'
    },
    volcanic_ash: {
      wood: '#5A4A42', woodDark: '#3A2F2B', stone: '#4B505A',
      paintPrimary: '#D45A2A', paintAccent: '#E0B24C', bone: '#E4DAC8',
      bronze: '#B88940', rope: '#876748', glow: '#00E5FF', foliage: '#2E6F46'
    },
    jade_spirit: {
      wood: '#7C5336', woodDark: '#4D3220', stone: '#657270',
      paintPrimary: '#2E8B6E', paintAccent: '#E2A93B', bone: '#F2EBD9',
      bronze: '#D6AA52', rope: '#9C784E', glow: '#52F2B8', foliage: '#4AA154'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sun_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.28 * S;
  const rPlinth = 0.78 * S;
  const rCollar = 0.50 * S;
  const collarH = 0.14 * S;
  const poleBaseY = plinthH + collarH - 0.03 * S;
  const poleH = (totemHeight - 0.62) * S;
  const rPole = 0.26 * S;
  const crownBaseY = poleBaseY + poleH;
  const tierH = poleH / maskTiers;
  const wingSpan = 0.92 * S;
  const brazierX = -rPlinth * 0.56;
  const brazierZ = rPlinth * 0.40;
  const rBrazier = 0.16 * S;

  const L = strictLayout({
    S, plinthH, rPlinth, rCollar, collarH, poleBaseY, poleH, rPole,
    crownBaseY, tierH, wingSpan, brazierX, brazierZ, rBrazier,
    maskTiers, hasSpiritWings: hasSpiritWings ? 1 : 0
  });

  const matWood = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matPaintPrimary = makeMat('mat_totem_paint_primary', 'primary_surface', {
    color: pal.paintPrimary, roughness: 0.48, metalness: 0.04
  });
  const matPaintAccent = makeMat('mat_totem_paint_accent', 'secondary_trim', {
    color: pal.paintAccent, roughness: 0.46, metalness: 0.05
  });
  const matBone = makeMat('mat_totem_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
  });
  const matBronze = makeMat('mat_totem_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRope = makeMat('mat_totem_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const fernTex = makeFoliageAlphaTexture('fern_frond', {
    size: 256, seed: 19, baseColor: '#245834', tipColor: pal.foliage
  });
  const matFoliage = makeMat('mat_totem_foliage', 'primary_surface', {
    color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
    roughness: 0.80, metalness: 0.02, aoBottom: 0.48
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sun_cedar;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_paint_primary) matByName.mat_totem_paint_primary.color.set(p.paintPrimary);
    if (matByName.mat_totem_paint_accent) matByName.mat_totem_paint_accent.color.set(p.paintAccent);
    if (matByName.mat_totem_bone) matByName.mat_totem_bone.color.set(p.bone);
    if (matByName.mat_totem_bronze) matByName.mat_totem_bronze.color.set(p.bronze);
    if (matByName.mat_totem_rope) matByName.mat_totem_rope.color.set(p.rope);
    if (matByName.mat_totem_glow) {
      matByName.mat_totem_glow.color.set(g);
      setDayEmissive(matByName.mat_totem_glow, g, 0.20);
      setNightEmissive(matByName.mat_totem_glow, g, 1.45);
    }
  });

  // 1. Stepped Volcanic Stone Plinth & Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 1.04, 0],
    [L.rPlinth * 1.02, L.plinthH * 0.46],
    [L.rPlinth * 0.92, L.plinthH * 0.56],
    [L.rPlinth * 0.88, L.plinthH * 0.94],
    [L.rPlinth * 0.82, L.plinthH],
    [0, L.plinthH]
  ], 10)));
  const plinthMesh = markNamedPart(makeMesh('totem_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.06, 0],
    [L.rCollar * 1.02, L.collarH * 0.55],
    [L.rCollar * 0.88, L.collarH],
    [0, L.collarH]
  ], 10)));
  const collarMesh = markNamedPart(makeMesh('totem_stone_collar', collarGeo, matStone));
  collarMesh.position.set(0, L.plinthH - 0.02 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.08 * S, 0.016 * S, 2, 2.4));
  const frontPlaque = markNamedPart(makeMesh('totem_plinth_plaque', frontPlaqueGeo, matStone));
  frontPlaque.position.set(0, L.plinthH * 0.52, L.rPlinth * 0.94);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matPlinthDecal = makeCanvasDecal('mat_totem_plinth_glyph', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.stone, primaryColor: pal.paintAccent, accentColor: pal.paintPrimary
    });
  }, { width: 512, height: 256, roughness: 0.44, metalness: 0.12 });
  mountSurfaceDecal('totem_plinth_motif', frontPlaque, matPlinthDecal, [0.24 * S, 0.11 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Grounded accent stones & ferns around plinth
  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, {
    wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 11
  })));
  for (const [ri, rx, rz, rs, ry] of [
    [1, 0.52 * S, 0.34 * S, 0.95, 0.4],
    [2, 0.44 * S, -0.44 * S, 1.10, 1.8],
    [3, -0.48 * S, -0.38 * S, 0.85, 2.6]
  ]) {
    const rock = makeMesh(`totem_base_rock_${ri}`, rockGeo, matStone);
    rock.position.set(rx, L.plinthH + 0.04 * S * rs, rz);
    rock.rotation.set(0.06, ry, -0.05);
    animGroup.add(rock);
  }
  rockGeo.dispose();

  for (const [fi, fx, fz, fry] of [
    [1, 0.50 * S, 0.16 * S, 0.5],
    [2, -0.52 * S, -0.14 * S, -1.2],
    [3, 0.18 * S, -0.52 * S, 2.4]
  ]) {
    const fern = makeGroundFoliageClump(`totem_base_fern_${fi}`, matFoliage, {
      blades: 6, width: 0.11 * S, height: 0.24 * S, tiltDeg: 32
    });
    fern.position.set(fx, L.plinthH - 0.015 * S, fz);
    fern.rotation.y = fry;
    animGroup.add(fern);
  }

  // Hero Asymmetry 1: Left-front offering brazier bowl with glowing embers
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBrazier * 0.64, 0],
    [L.rBrazier * 0.72, 0.06 * S],
    [L.rBrazier * 1.06, 0.17 * S],
    [L.rBrazier * 0.92, 0.19 * S],
    [L.rBrazier * 0.70, 0.12 * S],
    [0, 0.11 * S]
  ], 12);
  const brazierBowl = markNamedPart(makeMesh('totem_offering_brazier', bowlGeo, matStone));
  brazierBowl.position.set(L.brazierX, L.plinthH - 0.015 * S, L.brazierZ);
  animGroup.add(brazierBowl);
  bowlGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBrazier * 0.58, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 23
  })));
  const emberCore = markNamedPart(makeMesh('totem_brazier_embers', emberGeo, matGlow, false));
  emberCore.position.set(L.brazierX, L.plinthH + 0.135 * S, L.brazierZ);
  animGroup.add(emberCore);
  emberGeo.dispose();

  // 2. Main Carved Cedar Totem Pole (Watertight Lathe)
  const polePts = [[0, 0], [L.rPole * 1.18, 0], [L.rPole * 1.14, L.poleH * 0.06]];
  const poleSteps = 18;
  for (let i = 1; i < poleSteps; i++) {
    const t = i / poleSteps;
    const taper = 1.08 - 0.18 * t;
    const waistWave = 1.0 - 0.07 * Math.pow(Math.sin(t * Math.PI * L.maskTiers), 2);
    polePts.push([L.rPole * taper * waistWave, L.poleH * t]);
  }
  polePts.push([L.rPole * 0.88, L.poleH], [0, L.poleH]);
  const poleGeo = makeLatheProfile(polePts, 16);
  const poleMesh = markNamedPart(makeMesh('totem_main_pole', poleGeo, matWood));
  poleMesh.position.set(0, L.poleBaseY, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  // Helical woven rope lashing around lower pole
  const ropeGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y - L.poleBaseY) / L.poleH;
      return L.rPole * (1.08 - 0.18 * t);
    },
    L.poleBaseY + 0.06 * S,
    L.poleBaseY + 0.24 * S,
    { turns: 3.2, samples: 40, thickness: 0.022 * S, width: 0.032 * S, embed: 0.008 * S, profile: 'round' }
  );
  const ropeMesh = markNamedPart(makeMesh('totem_base_rope_wrap', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // Hero Asymmetry 2: Right-side hanging bone charm & bronze ring
  const charmAnchorY = L.poleBaseY + L.tierH * 0.92;
  const charmAnchorX = L.rPole * 1.06;
  const charmRing = makeMesh('totem_charm_ring', new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 12), matBronze);
  charmRing.position.set(charmAnchorX + 0.022 * S, charmAnchorY, 0.03 * S);
  animGroup.add(charmRing);
  makeStrutBetween('totem_charm_cord',
    [charmAnchorX + 0.024 * S, charmAnchorY - 0.02 * S, 0.03 * S],
    [charmAnchorX + 0.045 * S, charmAnchorY - 0.24 * S, 0.05 * S],
    0.009 * S, matRope, { parent: animGroup, embed: 0.01 * S }
  );
  const tuskCharmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.09 * S], [0.022 * S, 0.085 * S], [0.036 * S, -0.02 * S], [0.004 * S, -0.11 * S], [-0.016 * S, -0.02 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const tuskCharm = markNamedPart(makeMesh('totem_bone_charm', tuskCharmGeo, matBone));
  tuskCharm.position.set(charmAnchorX + 0.048 * S, charmAnchorY - 0.29 * S, 0.05 * S);
  tuskCharm.rotation.z = -0.14;
  animGroup.add(tuskCharm);
  tuskCharmGeo.dispose();

  // Separator Bronze & Dark Wood Bands between tiers
  for (let b = 1; b < L.maskTiers; b++) {
    const bandY = L.poleBaseY + L.tierH * b;
    const t = (bandY - L.poleBaseY) / L.poleH;
    const rBand = L.rPole * (1.08 - 0.18 * t) + 0.024 * S;
    const bandGeo = makeLatheProfile([
      [0, -0.032 * S],
      [rBand, -0.032 * S],
      [rBand + 0.014 * S, 0],
      [rBand, 0.032 * S],
      [0, 0.032 * S]
    ], 16);
    const bandMesh = makeMesh(`totem_tier_band_${b}`, bandGeo, matWoodDark);
    bandMesh.position.set(0, bandY, 0);
    bandMesh.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const bronzeRing = makeMesh(`totem_bronze_ring_${b}`, new THREE.TorusGeometry(rBand + 0.006 * S, 0.013 * S, 8, 16), matBronze);
    bronzeRing.rotation.x = Math.PI * 0.5;
    bronzeRing.position.set(0, bandY, 0);
    animGroup.add(bronzeRing);
  }

  // Dorsal Carved Spine Plaques (Back-3/4 visual richness)
  const dorsalBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, 0.10 * S, 0.022 * S, 2, 2.4, 0.92));
  let backDecalHost = null;
  for (let d = 0; d < L.maskTiers; d++) {
    const dy = L.poleBaseY + L.tierH * (d + 0.5);
    const dt = (dy - L.poleBaseY) / L.poleH;
    const rAtD = L.rPole * (1.08 - 0.18 * dt);
    const dorsal = makeMesh(`totem_dorsal_plaque_${d + 1}`, dorsalBlockGeo, d % 2 === 0 ? matWoodDark : matPaintPrimary);
    dorsal.position.set(0, dy, -(rAtD + 0.012 * S));
    animGroup.add(dorsal);
    if (d === 0) backDecalHost = dorsal;

    const spineFin = makeMesh(`totem_dorsal_stud_${d + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, 0.07 * S, 0.05 * S, 0.012 * S, 1, 2.5)), matBronze);
    spineFin.position.set(0, dy + 0.14 * S, -(rAtD + 0.018 * S));
    spineFin.rotation.z = Math.PI * 0.25;
    animGroup.add(spineFin);
  }
  dorsalBlockGeo.dispose();

  if (backDecalHost) {
    const matBackDecal = makeCanvasDecal('mat_totem_back_glyph', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
        bgColor: pal.woodDark, primaryColor: pal.bone, accentColor: pal.paintAccent
      });
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.08 });
    mountSurfaceDecal('totem_back_crest', backDecalHost, matBackDecal, [0.14 * S, 0.15 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 3. Stacked Carved Spirit Masks (2 or 3 distinct tiers)
  const rEye = 0.036 * S;
  const eyeSocketGeo = makeLatheProfile([
    [0, 0], [rEye * 1.48, 0], [rEye * 1.56, 0.018 * S], [rEye * 1.15, 0.032 * S], [0, 0.024 * S]
  ], 12);
  const eyeGlowGeo = new THREE.SphereGeometry(rEye, 10, 8);
  const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.028 * S], [0.018 * S, 0.028 * S], [0.008 * S, -0.034 * S], [-0.008 * S, -0.034 * S]],
    0.024 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  const tierList = L.maskTiers === 3 ? ['guardian', 'ancestor', 'thunderbird'] : ['guardian', 'thunderbird'];
  for (let ti = 0; ti < tierList.length; ti++) {
    const kind = tierList[ti];
    const cy = L.poleBaseY + L.tierH * (ti + 0.5);
    const tFrac = (cy - L.poleBaseY) / L.poleH;
    const rLocal = L.rPole * (1.08 - 0.18 * tFrac);
    const maskW = (kind === 'guardian' ? 0.52 : kind === 'ancestor' ? 0.46 : 0.48) * S;
    const maskH = L.tierH * 0.78;
    const maskD = 0.22 * S;
    const maskFrontZ = rLocal + maskD * 0.42;

    const maskBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      maskW, maskH, maskD, 0.042 * S, 2, 2.35, kind === 'ancestor' ? 1.08 : 0.94
    ));
    const maskMat = kind === 'ancestor' ? matWoodDark : matWood;
    const maskBase = markNamedPart(makeMesh(`totem_mask_${kind}_face`, maskBaseGeo, maskMat));
    maskBase.position.set(0, cy, rLocal - 0.015 * S);
    animGroup.add(maskBase);
    maskBaseGeo.dispose();

    // Carved Brow Ridge
    const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-maskW * 0.54, 0.02 * S],
      [-maskW * 0.22, 0.075 * S],
      [0, 0.015 * S],
      [maskW * 0.22, 0.075 * S],
      [maskW * 0.54, 0.02 * S],
      [maskW * 0.44, -0.038 * S],
      [0, -0.055 * S],
      [-maskW * 0.44, -0.038 * S]
    ], 0.085 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const browMat = kind === 'thunderbird' ? matPaintPrimary : matPaintAccent;
    const brow = makeMesh(`totem_mask_${kind}_brow`, browGeo, browMat);
    brow.position.set(0, cy + maskH * 0.25, maskFrontZ - 0.02 * S);
    animGroup.add(brow);
    browGeo.dispose();

    // Paired Carved Eye Sockets + Glowing Spirit Eyes
    const eyeSpanX = maskW * 0.25;
    const eyeY = cy + maskH * 0.08;
    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const socket = makeMesh(`totem_mask_${kind}_socket_${sideTag}`, eyeSocketGeo, matWoodDark);
      socket.rotation.x = Math.PI * 0.5;
      socket.position.set(sgn * eyeSpanX, eyeY, maskFrontZ - 0.01 * S);
      animGroup.add(socket);

      const eye = makeMesh(`totem_mask_${kind}_eye_${sideTag}`, eyeGlowGeo, matGlow, false);
      eye.position.set(sgn * eyeSpanX, eyeY, maskFrontZ + 0.014 * S);
      animGroup.add(eye);

      // Painted Tribal Cheek Stripe
      const cheek = makeMesh(`totem_mask_${kind}_cheek_${sideTag}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.5)),
        kind === 'guardian' ? matPaintPrimary : matPaintAccent
      );
      cheek.position.set(sgn * (maskW * 0.31), cy - maskH * 0.07, maskFrontZ - 0.006 * S);
      cheek.rotation.z = sgn * 0.22;
      animGroup.add(cheek);
    }

    // Tier-specific Nose / Beak & Mouth
    if (kind === 'thunderbird') {
      const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.02 * S, 0.075 * S],
        [0.14 * S, 0.055 * S],
        [0.21 * S, -0.035 * S],
        [0.14 * S, -0.095 * S],
        [0.09 * S, -0.045 * S],
        [-0.02 * S, -0.045 * S]
      ], 0.095 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.01 * S, bevelSegments: 2 }));
      const beak = markNamedPart(makeMesh('totem_thunderbird_beak', beakGeo, matBronze));
      beak.position.set(0, cy - maskH * 0.04, maskFrontZ - 0.01 * S);
      animGroup.add(beak);
      beakGeo.dispose();
    } else {
      const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.13 * S, 0.09 * S, 0.02 * S, 2, 2.4, 0.78));
      const nose = makeMesh(`totem_mask_${kind}_nose`, noseGeo, matPaintPrimary);
      nose.position.set(0, cy - maskH * 0.02, maskFrontZ + 0.012 * S);
      animGroup.add(nose);
      noseGeo.dispose();

      const mouthW = maskW * 0.62;
      const mouthH = 0.13 * S;
      const mouthGeo = makeRecessedPanel(mouthW, mouthH, 0.075 * S, 0.022 * S, 0.045 * S, 0.008 * S, { upAxis: '+z' });
      const mouth = makeMesh(`totem_mask_${kind}_mouth`, mouthGeo, matWoodDark);
      mouth.position.set(0, cy - maskH * 0.26, maskFrontZ - 0.012 * S);
      animGroup.add(mouth);
      mouthGeo.dispose();

      const toothXs = kind === 'guardian' ? [-0.10 * S, -0.035 * S, 0.035 * S, 0.10 * S] : [-0.07 * S, 0, 0.07 * S];
      for (const [kIdx, tx] of toothXs.entries()) {
        const tooth = makeMesh(`totem_mask_${kind}_tooth_${kIdx + 1}`, toothGeo, matBone);
        tooth.position.set(tx, cy - maskH * 0.25, maskFrontZ + 0.010 * S);
        animGroup.add(tooth);
      }
    }
  }
  eyeSocketGeo.dispose();
  eyeGlowGeo.dispose();
  toothGeo.dispose();

  // 4. Top Carved Sun-Crest Headpiece
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.24 * S, 0],
    [-0.36 * S, 0.16 * S],
    [-0.22 * S, 0.26 * S],
    [-0.10 * S, 0.34 * S],
    [0, 0.38 * S],
    [0.10 * S, 0.34 * S],
    [0.22 * S, 0.26 * S],
    [0.36 * S, 0.16 * S],
    [0.24 * S, 0]
  ], 0.12 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
  const crestMesh = markNamedPart(makeMesh('totem_crown_crest', crestGeo, matPaintPrimary));
  crestMesh.position.set(0, L.crownBaseY - 0.04 * S, 0);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const sunRing = makeMesh('totem_crown_sun_ring', new THREE.TorusGeometry(0.11 * S, 0.022 * S, 8, 16), matBronze);
  sunRing.position.set(0, L.crownBaseY + 0.14 * S, 0.055 * S);
  animGroup.add(sunRing);

  const sunGem = markNamedPart(makeMesh('totem_crown_sun_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0))),
    matGlow, false
  ));
  sunGem.position.set(0, L.crownBaseY + 0.14 * S, 0.072 * S);
  animGroup.add(sunGem);

  // 5. Optional Carved Spirit Wings & Feathered Plumes
  let crownTopY = L.crownBaseY + 0.36 * S;
  if (hasSpiritWings) {
    const wingY = L.poleBaseY + L.poleH - L.tierH * 0.48;
    const baseWingPtsL = [
      [0.0, 0.12 * S],
      [0.32 * S, 0.28 * S],
      [0.68 * S, 0.32 * S],
      [L.wingSpan, 0.22 * S],
      [L.wingSpan * 0.90, 0.06 * S],
      [L.wingSpan * 0.78, 0.04 * S],
      [L.wingSpan * 0.72, -0.09 * S],
      [L.wingSpan * 0.56, -0.08 * S],
      [L.wingSpan * 0.48, -0.20 * S],
      [0.24 * S, -0.18 * S],
      [0.0, -0.10 * S]
    ];
    const baseWingPtsR = baseWingPtsL.slice().reverse().map(([u, v]) => [-u, v]);
    const trimWingPtsL = [
      [0.14 * S, 0.09 * S],
      [0.54 * S, 0.21 * S],
      [L.wingSpan * 0.82, 0.15 * S],
      [L.wingSpan * 0.68, 0.02 * S],
      [0.36 * S, -0.05 * S],
      [0.14 * S, -0.04 * S]
    ];
    const trimWingPtsR = trimWingPtsL.slice().reverse().map(([u, v]) => [-u, v]);

    for (const [sgn, sideTag, ptsMain, ptsTrim] of [
      [1, 'l', baseWingPtsL, trimWingPtsL],
      [-1, 'r', baseWingPtsR, trimWingPtsR]
    ]) {
      const wGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        ptsMain, 0.092 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
      ));
      const wMesh = markNamedPart(makeMesh(`totem_spirit_wing_${sideTag}`, wGeo, matWood));
      wMesh.position.set(sgn * (L.rPole * 0.72), wingY, -0.02 * S);
      animGroup.add(wMesh);
      wGeo.dispose();

      const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        ptsTrim, 0.108 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
      ));
      const tMesh = makeMesh(`totem_wing_inlay_${sideTag}`, tGeo, matPaintAccent);
      tMesh.position.set(sgn * (L.rPole * 0.72), wingY, -0.02 * S);
      animGroup.add(tMesh);
      tGeo.dispose();

      const shoulderCap = makeMesh(`totem_wing_mount_${sideTag}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.26 * S, 0.14 * S, 0.022 * S, 2, 2.4)),
        matBronze
      );
      shoulderCap.position.set(sgn * (L.rPole * 0.86), wingY, -0.02 * S);
      animGroup.add(shoulderCap);
    }

    // Fanned Crown Feathers on top of Sun-Crest
    const plumeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.036 * S, 0],
      [-0.052 * S, 0.16 * S],
      [-0.028 * S, 0.30 * S],
      [0, 0.34 * S],
      [0.028 * S, 0.30 * S],
      [0.052 * S, 0.16 * S],
      [0.036 * S, 0]
    ], 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    for (const [pi, px, rotZ, matP] of [
      [1, -0.18 * S, 0.34, matPaintAccent],
      [2, -0.06 * S, 0.11, matBone],
      [3, 0.06 * S, -0.12, matPaintAccent],
      [4, 0.18 * S, -0.36, matBone]
    ]) {
      const plume = makeMesh(`totem_crown_plume_${pi}`, plumeGeo, matP);
      plume.position.set(px, L.crownBaseY + 0.26 * S, -0.01 * S);
      plume.rotation.z = rotZ;
      animGroup.add(plume);
    }
    plumeGeo.dispose();
    crownTopY = L.crownBaseY + 0.58 * S;
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', animGroup, [L.brazierX, L.plinthH + 0.19 * S, L.brazierZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(poleMesh, {
    name: 'col_totem_pole',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'architecture'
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