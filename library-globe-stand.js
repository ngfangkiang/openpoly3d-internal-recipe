// Asset: library_globe_stand | Pack: interior | OpenPoly3D V1.0 Recipe
// Classic floor-standing library terrestrial/celestial globe with 23.5-deg tilted spinning sphere,
// graduated brass meridian ring, inlaid compass shelf, and selectable period stand architecture.

export const meta = {
  id: 'library_globe_stand',
  name: 'Library Globe Stand',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotatable_globe', 'library_decor', 'customizable_colorway'],
  sceneTags: ['library', 'globe', 'study', 'antique', 'furniture', 'interior', 'cartography'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of lower compass shelf for resting atlases, candles, or small study props',
    top_stack: 'Apex of the brass meridian finial for subtle status or arcane glow indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'oxford_walnut', 'celestial_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.20,
      max: 0.28,
      step: 0.01
    },
    legStyle: {
      type: 'select',
      group: 'structure',
      default: 'tripod_scroll',
      options: ['tripod_scroll', 'four_pillar', 'turned_pedestal']
    },
    hasLowerAtlas: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Tripod',
      values: { colorway: 'royal_mahogany', accentColor: '', globeRadius: 0.24, legStyle: 'tripod_scroll', hasLowerAtlas: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Walnut Pedestal',
      values: { colorway: 'oxford_walnut', accentColor: '', globeRadius: 0.20, legStyle: 'turned_pedestal', hasLowerAtlas: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Four-Pillar Atlas',
      values: { colorway: 'oxford_walnut', accentColor: '', globeRadius: 0.28, legStyle: 'four_pillar', hasLowerAtlas: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Illuminated Celestial Globe',
      values: { colorway: 'celestial_ebony', accentColor: '#00E5FF', globeRadius: 0.25, legStyle: 'four_pillar', hasLowerAtlas: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Curator Pedestal Stand',
      values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', globeRadius: 0.23, legStyle: 'turned_pedestal', hasLowerAtlas: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mahogany_library_bookcase',
    'antique_brass_telescope',
    'tufted_leather_reading_chair',
    'victorian_study_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'oxford_walnut', 'celestial_ebony'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.20, 0.28, 0.24);
  const legStyle = pick(options.legStyle, ['tripod_scroll', 'four_pillar', 'turned_pedestal'], 'tripod_scroll');
  const hasLowerAtlas = options.hasLowerAtlas !== undefined ? Boolean(options.hasLowerAtlas) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, legStyle, hasLowerAtlas, nightMode, scale: scaleVal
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
    royal_mahogany: {
      wood: '#7A3E24', woodDark: '#572A17', brass: '#D4A24C', bronze: '#4A3B31',
      leatherA: '#7B2D36', leatherB: '#2E5443', pages: '#F0E4CC',
      ocean: '#E6D2A8', land: '#869B66', coast: '#6D5435', grid: '#9B7F55',
      glow: '#FF9E2C', celestial: false
    },
    oxford_walnut: {
      wood: '#8C5B36', woodDark: '#5E3B21', brass: '#DEB254', bronze: '#3E434D',
      leatherA: '#284B7A', leatherB: '#7A4928', pages: '#F5EBDA',
      ocean: '#5D92B8', land: '#CBB882', coast: '#5E4B32', grid: '#3C6A8C',
      glow: '#FFD166', celestial: false
    },
    celestial_ebony: {
      wood: '#35323B', woodDark: '#232028', brass: '#C4CCD6', bronze: '#2A2F38',
      leatherA: '#6E253A', leatherB: '#273859', pages: '#E9E2D4',
      ocean: '#1E2B4D', land: '#2D4170', coast: '#D8B359', grid: '#5E7AA8',
      glow: '#00E5FF', celestial: true
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rGlobe = globeRadius * S;
  const rMeridian = rGlobe + 0.022 * S;
  const rHorizonInner = rMeridian + 0.016 * S;
  const rHorizonOuter = rHorizonInner + 0.064 * S;
  const horizonH = 0.038 * S;
  const horizonY = 0.76 * S;
  const globeCenterY = horizonY;
  const shelfY = 0.25 * S;
  const rShelf = rHorizonOuter * 0.74;
  const rFoot = rHorizonOuter * 0.92;
  const rPillar = (rHorizonInner + rHorizonOuter) * 0.5;
  const cradleTopY = globeCenterY - rMeridian - 0.010 * S;
  const tiltRad = (23.5 * Math.PI) / 180;

  const L = strictLayout({
    S, rGlobe, rMeridian, rHorizonInner, rHorizonOuter, horizonH,
    horizonY, globeCenterY, shelfY, rShelf, rFoot, rPillar, cradleTopY, tiltRad
  });

  const matWood = makeMat('mat_globe_wood', 'wood_natural', {
    color: pal.wood, roughness: Math.max(0.68, roleProfile.roughnessLadder.fabricOrWood || 0.72), metalness: 0.02
  });
  const matWoodDark = makeMat('mat_globe_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.66, metalness: 0.03, microKind: 'wood'
  });
  const matBrass = makeMat('mat_globe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_globe_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLeatherA = makeMat('mat_atlas_leather_a', 'cloth_accent', {
    color: pal.leatherA, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matLeatherB = makeMat('mat_atlas_leather_b', 'cloth_accent', {
    color: pal.leatherB, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matPages = makeMat('mat_atlas_pages', 'primary_surface', {
    color: pal.pages, roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_loupe_glass', 'glass_clear', {
    color: '#A8DCF5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_globe_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGlobeMap = makeCanvasDecal('mat_globe_cartography', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.ocean;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.grid;
    ctx2d.lineWidth = 1.2;
    for (let i = 1; i < 12; i++) {
      const x = (i / 12) * w;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    for (let j = 1; j < 6; j++) {
      const y = (j / 6) * h;
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }

    if (pal.celestial) {
      ctx2d.strokeStyle = pal.coast;
      ctx2d.lineWidth = 1.6;
      const constellations = [
        [[60, 72], [95, 60], [130, 88], [160, 68]],
        [[210, 95], [248, 72], [278, 108], [244, 134], [210, 95]],
        [[335, 65], [372, 82], [410, 70], [440, 102], [405, 128]],
        [[110, 175], [150, 162], [188, 185], [220, 168]],
        [[300, 168], [345, 152], [390, 178], [435, 160]]
      ];
      for (const poly of constellations) {
        ctx2d.beginPath();
        poly.forEach(([px, py], idx) => (idx === 0 ? ctx2d.moveTo(px, py) : ctx2d.lineTo(px, py)));
        ctx2d.stroke();
        for (const [px, py] of poly) {
          ctx2d.fillStyle = '#FFF6D6';
          ctx2d.beginPath();
          ctx2d.arc(px, py, 3.2, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
    } else {
      const continents = [
        [[72, 48], [132, 40], [154, 72], [136, 108], [108, 114], [84, 92]],
        [[126, 124], [156, 126], [174, 156], [158, 198], [140, 212], [128, 174]],
        [[234, 48], [296, 40], [362, 46], [428, 56], [448, 92], [398, 118], [336, 110], [286, 98], [246, 86]],
        [[246, 106], [292, 104], [316, 136], [302, 184], [276, 198], [254, 158]],
        [[398, 156], [442, 152], [456, 182], [426, 196], [396, 180]],
        [[40, 232], [180, 226], [340, 228], [480, 234], [512, 256], [0, 256]]
      ];
      for (const poly of continents) {
        ctx2d.fillStyle = pal.land;
        ctx2d.strokeStyle = pal.coast;
        ctx2d.lineWidth = 2.2;
        ctx2d.beginPath();
        poly.forEach(([px, py], idx) => (idx === 0 ? ctx2d.moveTo(px, py) : ctx2d.lineTo(px, py)));
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.stroke();
      }
    }

    ctx2d.strokeStyle = pal.coast;
    ctx2d.lineWidth = 2.4;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.5);
    ctx2d.lineTo(w, h * 0.5);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 1.6;
    ctx2d.beginPath();
    for (let x = 0; x <= w; x += 8) {
      const y = h * 0.5 - Math.sin((x / w) * Math.PI * 2) * (h * 0.16);
      if (x === 0) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();

    for (const [rx, ry] of [[52, 152], [358, 156]]) {
      ctx2d.strokeStyle = pal.coast;
      ctx2d.lineWidth = 1.4;
      ctx2d.beginPath();
      ctx2d.arc(rx, ry, 14, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(rx - 18, ry);
      ctx2d.lineTo(rx + 18, ry);
      ctx2d.moveTo(rx, ry - 18);
      ctx2d.lineTo(rx, ry + 18);
      ctx2d.stroke();
    }
  }, {
    width: 512, height: 256, roughness: 0.36, metalness: 0.04, transparent: false,
    dayEmissive: pal.ocean, dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.22,
    nightUseAccent: true
  });

  const matCompassDecal = makeCanvasDecal('mat_shelf_compass_rose', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#8C6239';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const len = i % 2 === 0 ? r * 0.68 : r * 0.44;
      ctx2d.fillStyle = i % 2 === 0 ? '#6E3F24' : '#D4A24C';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a - 0.16) * (r * 0.16), cy + Math.sin(a - 0.16) * (r * 0.16));
      ctx2d.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      ctx2d.lineTo(cx + Math.cos(a + 0.16) * (r * 0.16), cy + Math.sin(a + 0.16) * (r * 0.16));
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#3E2B14';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - r * 0.80, 32);
    ctx2d.fillText('S', cx, cy + r * 0.80, 32);
    ctx2d.fillText('E', cx + r * 0.80, cy, 32);
    ctx2d.fillText('W', cx - r * 0.80, cy, 32);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

  const matPlaqueDecal = makeCanvasDecal('mat_globe_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORBIS TERRARUM', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.26 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_globe_wood) matByName.mat_globe_wood.color.set(p.wood);
    if (matByName.mat_globe_wood_dark) matByName.mat_globe_wood_dark.color.set(p.woodDark);
    if (matByName.mat_globe_brass) matByName.mat_globe_brass.color.set(p.brass);
    if (matByName.mat_globe_bronze) matByName.mat_globe_bronze.color.set(p.bronze);
    if (matByName.mat_atlas_leather_a) matByName.mat_atlas_leather_a.color.set(p.leatherA);
    if (matByName.mat_atlas_leather_b) matByName.mat_atlas_leather_b.color.set(p.leatherB);
    if (matByName.mat_globe_lamp_glow) {
      matByName.mat_globe_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_globe_lamp_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_globe_lamp_glow, gHex, 1.45);
    }
    if (matByName.mat_globe_cartography) {
      setDayEmissive(matByName.mat_globe_cartography, p.ocean, 0.0);
      setNightEmissive(matByName.mat_globe_cartography, gHex, 0.22);
    }
  });

  // ---- Primary: Sculpted Horizon Ring & Brass Cardinal Hardware ----
  const hHalf = L.horizonH * 0.5;
  const hBev = 0.006 * S;
  const horizonRingGeo = makeLatheProfile([
    [L.rHorizonInner, -hHalf + hBev],
    [L.rHorizonInner + hBev, -hHalf],
    [L.rHorizonOuter - hBev, -hHalf],
    [L.rHorizonOuter, -hHalf + hBev],
    [L.rHorizonOuter, hHalf - hBev],
    [L.rHorizonOuter - hBev, hHalf],
    [L.rHorizonInner + hBev, hHalf],
    [L.rHorizonInner, hHalf - hBev],
    [L.rHorizonInner, -hHalf + hBev]
  ], 36, null, 45);
  const horizonRing = markNamedPart(makeMesh('globe_horizon_ring', horizonRingGeo, matWood));
  horizonRing.position.set(0, L.horizonY, 0);
  animGroup.add(horizonRing);
  horizonRingGeo.dispose();

  const inlayRingGeo = makeLatheProfile([
    [L.rHorizonInner + 0.010 * S, 0],
    [L.rHorizonOuter - 0.010 * S, 0],
    [L.rHorizonOuter - 0.012 * S, 0.005 * S],
    [L.rHorizonInner + 0.012 * S, 0.005 * S],
    [L.rHorizonInner + 0.010 * S, 0]
  ], 36, null, 45);
  const inlayRing = makeMesh('globe_horizon_brass_inlay', inlayRingGeo, matBrass);
  inlayRing.position.set(0, L.horizonY + hHalf - 0.001 * S, 0);
  animGroup.add(inlayRing);
  inlayRingGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const lug = makeMesh(`horizon_cardinal_lug_${i + 1}`, lugGeo, matBrass);
    lug.position.set(Math.sin(a) * (L.rHorizonOuter - 0.004 * S), L.horizonY, Math.cos(a) * (L.rHorizonOuter - 0.004 * S));
    lug.rotation.y = a;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const plaqueBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.030 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('globe_front_plaque', plaqueBaseGeo, matBrass));
  frontPlaque.position.set(0, L.horizonY, L.rHorizonOuter + 0.004 * S);
  animGroup.add(frontPlaque);
  plaqueBaseGeo.dispose();
  mountSurfaceDecal('globe_front_plaque_text', frontPlaque, matPlaqueDecal, [0.098 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.002 * S, parent: animGroup
  });

  // ---- Secondary: Stand Architecture (3 Distinct Structural Silhouettes) ----
  let shelfDiskMesh = null;
  let atlasSurfaceY = L.shelfY + 0.016 * S;
  let atlasMaxR = L.rShelf * 0.72;

  const bunFootGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.028 * S, 0.014 * S], [0.026 * S, 0.028 * S],
    [0.016 * S, 0.036 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);

  const shelfDiskGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rShelf - 0.010 * S, -0.016 * S], [L.rShelf, -0.008 * S],
    [L.rShelf, 0.008 * S], [L.rShelf - 0.008 * S, 0.016 * S], [0, 0.016 * S]
  ], 28, null, 45);

  if (legStyle === 'tripod_scroll') {
    const colBotY = 0.14 * S;
    const colTopY = L.cradleTopY;
    const colH = Math.max(0.24 * S, colTopY - colBotY);
    const colGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.052 * S, colH * 0.14], [0.044 * S, colH * 0.28],
      [0.030 * S, colH * 0.45], [0.046 * S, colH * 0.66], [0.028 * S, colH * 0.84],
      [0.038 * S, colH * 0.94], [0.026 * S, colH], [0, colH]
    ], 16);
    const colMesh = markNamedPart(makeMesh('stand_central_column', colGeo, matWood));
    colMesh.position.set(0, colBotY, 0);
    animGroup.add(colMesh);
    colGeo.dispose();

    const brassCollarGeo = makeLatheProfile([
      [0.028 * S, 0], [0.048 * S, 0.008 * S], [0.048 * S, 0.022 * S], [0.030 * S, 0.030 * S], [0.028 * S, 0]
    ], 16);
    const collar = makeMesh('stand_column_collar', brassCollarGeo, matBrass);
    collar.position.set(0, colBotY + colH * 0.62, 0);
    animGroup.add(collar);
    brassCollarGeo.dispose();

    shelfDiskMesh = markNamedPart(makeMesh('stand_compass_shelf', shelfDiskGeo, matWoodDark));
    shelfDiskMesh.position.set(0, L.shelfY, 0);
    animGroup.add(shelfDiskMesh);

    const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
    for (let i = 0; i < 3; i++) {
      const a = legAngles[i];
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const legPts = [
        [ca * 0.032 * S, colBotY + 0.10 * S, sa * 0.032 * S],
        [ca * (L.rFoot * 0.45), colBotY + 0.04 * S, sa * (L.rFoot * 0.45)],
        [ca * (L.rFoot * 0.78), 0.11 * S, sa * (L.rFoot * 0.78)],
        [ca * L.rFoot, 0.034 * S, sa * L.rFoot]
      ];
      const legGeo = makeTaperedTube(legPts, [0.026 * S, 0.022 * S, 0.019 * S, 0.016 * S], 14, 10);
      const legMesh = markNamedPart(makeMesh(`stand_tripod_leg_${i + 1}`, legGeo, matWood));
      animGroup.add(legMesh);
      legGeo.dispose();

      const foot = makeMesh(`stand_brass_foot_${i + 1}`, bunFootGeo, matBrass);
      foot.position.set(ca * L.rFoot, 0, sa * L.rFoot);
      animGroup.add(foot);

      makeStrutBetween(`stand_shelf_brace_${i + 1}`,
        [ca * (L.rShelf * 0.85), L.shelfY - 0.008 * S, sa * (L.rShelf * 0.85)],
        [ca * (L.rFoot * 0.55), colBotY + 0.04 * S, sa * (L.rFoot * 0.55)],
        0.012 * S, matBronze, { parent: animGroup, embed: 0.012 * S });

      const armPts = [
        [ca * 0.028 * S, L.cradleTopY - 0.06 * S, sa * 0.028 * S],
        [ca * (L.rPillar * 0.62), L.cradleTopY + 0.06 * S, sa * (L.rPillar * 0.62)],
        [ca * L.rPillar, L.horizonY - hHalf + 0.006 * S, sa * L.rPillar]
      ];
      const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.014 * S, 0.015 * S], 12, 8);
      const armMesh = makeMesh(`stand_scroll_arm_${i + 1}`, armGeo, matWoodDark);
      animGroup.add(armMesh);
      armGeo.dispose();
    }
  } else if (legStyle === 'four_pillar') {
    const pillarTopY = L.horizonY - hHalf + 0.008 * S;
    const pillarBotY = 0.036 * S;
    const pH = pillarTopY - pillarBotY;
    const pillarGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.028 * S, pH * 0.12], [0.020 * S, pH * 0.30],
      [0.026 * S, pH * 0.50], [0.018 * S, pH * 0.72], [0.024 * S, pH * 0.90],
      [0.028 * S, pH], [0, pH]
    ], 12);
    const capGeo = makeLatheProfile([
      [0.018 * S, 0], [0.030 * S, 0.008 * S], [0.030 * S, 0.020 * S], [0.020 * S, 0.026 * S], [0.018 * S, 0]
    ], 12);

    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + (i * Math.PI) / 2;
      const px = Math.cos(a) * L.rPillar;
      const pz = Math.sin(a) * L.rPillar;
      const pil = markNamedPart(makeMesh(`stand_pillar_${i + 1}`, pillarGeo, matWood));
      pil.position.set(px, pillarBotY, pz);
      const cap = makeMesh(`stand_pillar_cap_${i + 1}`, capGeo, matBrass);
      cap.position.set(px, pillarTopY - 0.024 * S, pz);
      const foot = makeMesh(`stand_brass_foot_${i + 1}`, bunFootGeo, matBrass);
      foot.position.set(px, 0, pz);
      animGroup.add(pil, cap, foot);

      makeStrutBetween(`stand_cross_stretcher_${i + 1}`,
        [0, L.shelfY - 0.006 * S, 0], [px, L.shelfY - 0.006 * S, pz],
        0.014 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S });
    }
    pillarGeo.dispose();
    capGeo.dispose();

    shelfDiskMesh = markNamedPart(makeMesh('stand_compass_shelf', shelfDiskGeo, matWoodDark));
    shelfDiskMesh.position.set(0, L.shelfY, 0);
    animGroup.add(shelfDiskMesh);

    const riserH = Math.max(0.14 * S, L.cradleTopY - L.shelfY);
    const riserGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.026 * S, riserH * 0.35], [0.032 * S, riserH * 0.65],
      [0.022 * S, riserH], [0, riserH]
    ], 14);
    const riser = makeMesh('stand_center_riser', riserGeo, matBrass);
    riser.position.set(0, L.shelfY + 0.010 * S, 0);
    animGroup.add(riser);
    riserGeo.dispose();
  } else {
    const plinthGeo = makeLatheProfile([
      [0, 0.030 * S], [L.rHorizonOuter * 0.86, 0.030 * S], [L.rHorizonOuter * 0.88, 0.056 * S],
      [L.rHorizonOuter * 0.78, 0.088 * S], [L.rHorizonOuter * 0.68, 0.120 * S],
      [L.rHorizonOuter * 0.42, 0.155 * S], [0, 0.155 * S]
    ], 24, null, 45);
    const plinth = markNamedPart(makeMesh('stand_pedestal_plinth', plinthGeo, matWoodDark));
    animGroup.add(plinth);
    plinthGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + (i * Math.PI) / 2;
      const fr = L.rHorizonOuter * 0.72;
      const foot = makeMesh(`stand_brass_foot_${i + 1}`, bunFootGeo, matBrass);
      foot.position.set(Math.cos(a) * fr, 0, Math.sin(a) * fr);
      animGroup.add(foot);
    }

    const colBotY = 0.14 * S;
    const colH = Math.max(0.26 * S, L.cradleTopY - colBotY);
    const pedGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.054 * S, colH * 0.22], [0.044 * S, colH * 0.50],
      [0.058 * S, colH * 0.76], [0.036 * S, colH], [0, colH]
    ], 18);
    const pedCol = markNamedPart(makeMesh('stand_pedestal_column', pedGeo, matWood));
    pedCol.position.set(0, colBotY, 0);
    animGroup.add(pedCol);
    pedGeo.dispose();

    const trayGeo = makeLatheProfile([
      [0, -0.014 * S], [L.rShelf * 0.90, -0.014 * S], [L.rShelf * 0.94, 0.008 * S],
      [L.rShelf * 0.88, 0.016 * S], [0, 0.016 * S]
    ], 28, null, 45);
    shelfDiskMesh = markNamedPart(makeMesh('stand_compass_shelf', trayGeo, matWoodDark));
    shelfDiskMesh.position.set(0, L.shelfY + 0.02 * S, 0);
    animGroup.add(shelfDiskMesh);
    trayGeo.dispose();
    atlasSurfaceY = L.shelfY + 0.036 * S;
    atlasMaxR = L.rShelf * 0.64;

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const armPts = [
        [ca * 0.038 * S, L.cradleTopY - 0.05 * S, sa * 0.038 * S],
        [ca * (L.rPillar * 0.65), L.cradleTopY + 0.06 * S, sa * (L.rPillar * 0.65)],
        [ca * L.rPillar, L.horizonY - hHalf + 0.006 * S, sa * L.rPillar]
      ];
      const armGeo = makeTaperedTube(armPts, [0.014 * S, 0.012 * S, 0.013 * S], 12, 8);
      const arm = makeMesh(`stand_brass_arm_${i + 1}`, armGeo, matBrass);
      animGroup.add(arm);
      armGeo.dispose();
    }
  }
  bunFootGeo.dispose();
  shelfDiskGeo.dispose();

  if (shelfDiskMesh) {
    const compassDiam = L.rShelf * 0.86;
    mountSurfaceDecal('stand_compass_rose_decal', shelfDiskMesh, matCompassDecal, [compassDiam, compassDiam], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });
  }

  // ---- Secondary: Brass Meridian Ring, Cradle Cup, Guides & Rear Clamp ----
  const cradleGeo = makeLatheProfile([
    [0, -0.024 * S], [0.034 * S, -0.024 * S], [0.042 * S, 0], [0.036 * S, 0.020 * S],
    [0.018 * S, 0.014 * S], [0, 0.010 * S]
  ], 16);
  const cradleCup = markNamedPart(makeMesh('globe_meridian_cradle', cradleGeo, matBrass));
  cradleCup.position.set(0, L.cradleTopY, 0);
  animGroup.add(cradleCup);
  cradleGeo.dispose();

  const meridianGeo = new THREE.TorusGeometry(L.rMeridian, 0.012 * S, 10, 40);
  const meridianRing = markNamedPart(makeMesh('globe_meridian_ring', meridianGeo, matBrass));
  meridianRing.position.set(0, L.globeCenterY, 0);
  animGroup.add(meridianRing);
  meridianGeo.dispose();

  const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.034 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const guide = makeMesh(`horizon_meridian_guide_${sx > 0 ? 'l' : 'r'}`, guideGeo, matBronze);
    guide.position.set(sx * (L.rHorizonInner + 0.004 * S), L.horizonY, 0);
    animGroup.add(guide);
  }
  guideGeo.dispose();

  const rearClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.048 * S, 0.030 * S, 0.006 * S, 1, 2.8));
  const rearClamp = makeMesh('globe_rear_vernier_clamp', rearClampGeo, matBronze);
  rearClamp.position.set(0, L.horizonY, -(L.rHorizonOuter - 0.008 * S));
  const rearKnobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.018 * S], [0.020 * S, 0.022 * S],
    [0.020 * S, 0.034 * S], [0, 0.034 * S]
  ], 12);
  const rearKnob = makeMesh('globe_rear_lock_knob', rearKnobGeo, matBrass);
  rearKnob.rotation.x = -Math.PI / 2;
  rearKnob.position.set(0, L.horizonY, -(L.rHorizonOuter + 0.006 * S));
  animGroup.add(rearClamp, rearKnob);
  rearClampGeo.dispose();
  rearKnobGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.022 * S, 0.016 * S], [0.012 * S, 0.032 * S],
    [0.018 * S, 0.048 * S], [0.008 * S, 0.068 * S], [0, 0.078 * S]
  ], 12);
  const finial = markNamedPart(makeMesh('globe_top_finial', finialGeo, matBrass));
  finial.position.set(0, L.globeCenterY + L.rMeridian + 0.004 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const finialGem = makeMesh('globe_finial_beacon', new THREE.SphereGeometry(0.012 * S, 10, 8), matGlow, false);
  finialGem.position.set(0, L.globeCenterY + L.rMeridian + 0.052 * S, 0);
  animGroup.add(finialGem);

  // ---- Primary: Tilted Axis Frame + Zeroed Spinning Globe Pivot ----
  const globeAxisFrame = makeGroup('globe_axis_tilt_frame');
  globeAxisFrame.position.set(0, L.globeCenterY, 0);
  globeAxisFrame.rotation.z = -L.tiltRad;
  animGroup.add(globeAxisFrame);

  const globeSpinPivot = markNamedPart(mountPivotAtLocal('globe_spin_pivot', globeAxisFrame, [0, 0, 0], {
    role: 'globe_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 3.5, spinAxis: 'y' }
  }));

  const sphereGeo = new THREE.SphereGeometry(L.rGlobe, 36, 22);
  const globeMesh = markNamedPart(makeMesh('globe_terrestrial_sphere', sphereGeo, matGlobeMap));
  globeSpinPivot.add(globeMesh);
  sphereGeo.dispose();

  const eqBandGeo = new THREE.TorusGeometry(L.rGlobe + 0.002 * S, 0.0045 * S, 8, 36);
  const eqBand = makeMesh('globe_equator_band', eqBandGeo, matBrass);
  eqBand.rotation.x = Math.PI / 2;
  globeSpinPivot.add(eqBand);
  eqBandGeo.dispose();

  const axleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, (L.rMeridian + 0.008 * S) * 2, 8);
  const axleRod = makeMesh('globe_polar_axle', axleGeo, matBrass);
  globeAxisFrame.add(axleRod);
  axleGeo.dispose();

  const poleCapGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.008 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  for (const sy of [-1, 1]) {
    const cap = makeMesh(`globe_pole_cap_${sy > 0 ? 'n' : 's'}`, poleCapGeo, matBrass);
    cap.position.set(0, sy * (L.rGlobe - 0.003 * S), 0);
    if (sy < 0) cap.rotation.x = Math.PI;
    globeAxisFrame.add(cap);
  }
  poleCapGeo.dispose();

  const hourDialGeo = new THREE.TorusGeometry(0.032 * S, 0.005 * S, 8, 20);
  const hourDial = makeMesh('globe_north_hour_dial', hourDialGeo, matBrass);
  hourDial.rotation.x = Math.PI / 2;
  hourDial.position.set(0, L.rMeridian - 0.004 * S, 0);
  globeAxisFrame.add(hourDial);
  hourDialGeo.dispose();

  const lampRingGeo = new THREE.TorusGeometry(0.024 * S, 0.004 * S, 6, 16);
  const lampRing = makeMesh('globe_south_lamp_ring', lampRingGeo, matGlow, false);
  lampRing.rotation.x = Math.PI / 2;
  lampRing.position.set(0, -(L.rGlobe + 0.008 * S), 0);
  globeAxisFrame.add(lampRing);
  lampRingGeo.dispose();

  // ---- Tertiary: Hero Asymmetry (Lower Library Atlases & Cartographer's Loupe) ----
  if (hasLowerAtlas) {
    const ax = -atlasMaxR * 0.56;
    const az = atlasMaxR * 0.34;
    const book1H = 0.028 * S;
    const book1W = 0.145 * S;
    const book1D = 0.105 * S;
    const yaw1 = 0.24 + (rand() - 0.5) * 0.06;

    const book1Group = makeGroup('lower_atlas_vol1');
    book1Group.position.set(ax, atlasSurfaceY + book1H * 0.5, az);
    book1Group.rotation.y = yaw1;
    const b1Cover = makeMesh('atlas_vol1_cover', makeRoundedBox(book1W, book1H, book1D, 0.005 * S, 1, 2.6), matLeatherA);
    const b1Pages = makeMesh('atlas_vol1_pages', makeRoundedBox(book1W - 0.010 * S, book1H - 0.008 * S, book1D - 0.010 * S, 0.002 * S, 1, 2.8), matPages);
    b1Pages.position.set(0.005 * S, 0, 0);
    const b1Spine = makeMesh('atlas_vol1_spine_band', makeRoundedBox(0.010 * S, book1H + 0.002 * S, book1D * 0.22, 0.002 * S, 1, 2.8), matBrass);
    b1Spine.position.set(-book1W * 0.5 + 0.002 * S, 0, 0);
    book1Group.add(b1Cover, b1Pages, b1Spine);
    animGroup.add(book1Group);

    const book2H = 0.024 * S;
    const book2W = 0.126 * S;
    const book2D = 0.092 * S;
    const book2Group = makeGroup('lower_atlas_vol2');
    book2Group.position.set(ax + 0.006 * S, atlasSurfaceY + book1H + book2H * 0.5, az - 0.004 * S);
    book2Group.rotation.y = yaw1 - 0.18;
    const b2Cover = makeMesh('atlas_vol2_cover', makeRoundedBox(book2W, book2H, book2D, 0.005 * S, 1, 2.6), matLeatherB);
    const b2Pages = makeMesh('atlas_vol2_pages', makeRoundedBox(book2W - 0.010 * S, book2H - 0.007 * S, book2D - 0.010 * S, 0.002 * S, 1, 2.8), matPages);
    b2Pages.position.set(0.005 * S, 0, 0);
    book2Group.add(b2Cover, b2Pages);
    animGroup.add(book2Group);

    const loupeGroup = markNamedPart(makeGroup('cartographer_loupe'));
    loupeGroup.position.set(atlasMaxR * 0.52, atlasSurfaceY + 0.009 * S, atlasMaxR * 0.36);
    loupeGroup.rotation.y = -0.62;
    const rimGeo = new THREE.TorusGeometry(0.030 * S, 0.0055 * S, 8, 18);
    const loupeRim = makeMesh('loupe_brass_rim', rimGeo, matBrass);
    loupeRim.rotation.x = Math.PI / 2;
    const lensGeo = new THREE.CylinderGeometry(0.027 * S, 0.027 * S, 0.004 * S, 16);
    const loupeLens = makeMesh('loupe_glass_lens', lensGeo, matGlass, false);
    const handleGeo = makeLatheProfile([
      [0, 0], [0.005 * S, 0], [0.007 * S, 0.036 * S], [0.009 * S, 0.072 * S], [0, 0.076 * S]
    ], 10);
    const loupeHandle = makeMesh('loupe_wood_handle', handleGeo, matWood);
    loupeHandle.rotation.z = -Math.PI / 2;
    loupeHandle.position.set(0.032 * S, 0, 0);
    loupeGroup.add(loupeRim, loupeLens, loupeHandle);
    animGroup.add(loupeGroup);
    rimGeo.dispose();
    lensGeo.dispose();
    handleGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [0, atlasSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('top_stack', animGroup, [0, L.globeCenterY + L.rMeridian + 0.078 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_library_globe_stand',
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