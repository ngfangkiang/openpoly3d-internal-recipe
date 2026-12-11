// Asset: library_globe_stand | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama (with articulated globe_spin_pivot)
// Classic antique floor-standing library globe with brass meridian, zodiac horizon ring & compass shelf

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
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotatable_globe', 'library_decor', 'customizable_colorway'],
  sceneTags: ['library', 'globe', 'stand', 'furniture', 'study', 'antique', 'wood', 'brass', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    shelf_slot_1: 'Lower compass shelf surface for placing a leather tome, lantern, or study prop',
    top_stack: 'Apex finial above the brass meridian ring for decorative accents or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'walnut_parchment', 'midnight_celestial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.32,
      step: 0.04
    },
    hasLowerShelfAndBooks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    globeSpinDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -180,
      max: 180,
      step: 15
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
      label: 'Mahogany Library Globe',
      values: { colorway: 'mahogany_brass', accentColor: '', standHeight: 1.12, hasLowerShelfAndBooks: true, globeSpinDeg: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Study Pedestal',
      values: { colorway: 'walnut_parchment', accentColor: '', standHeight: 0.88, hasLowerShelfAndBooks: false, globeSpinDeg: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Conservatory Globe',
      values: { colorway: 'mahogany_brass', accentColor: '', standHeight: 1.32, hasLowerShelfAndBooks: true, globeSpinDeg: 45, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Celestial Globe',
      values: { colorway: 'midnight_celestial', accentColor: '#FF9E2C', standHeight: 1.16, hasLowerShelfAndBooks: true, globeSpinDeg: -30, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Astral Tripod',
      values: { colorway: 'midnight_celestial', accentColor: '#00E5FF', standHeight: 1.04, hasLowerShelfAndBooks: false, globeSpinDeg: 90, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'library_reading_chair',
    'mahogany_bookshelf',
    'brass_banker_lamp',
    'leather_atlas_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'walnut_parchment', 'midnight_celestial'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.88, 1.32, 1.12);
  const hasLowerShelfAndBooks = options.hasLowerShelfAndBooks !== undefined ? Boolean(options.hasLowerShelfAndBooks) : true;
  const globeSpinDeg = clamp(options.globeSpinDeg, -180, 180, 0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasLowerShelfAndBooks, globeSpinDeg, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mahogany_brass: {
      wood: '#6E3A24', woodDark: '#472416', brass: '#D4A24C',
      ocean: '#35697A', land: '#D9BE8A', line: '#5E4226',
      leather: '#8C2F39', page: '#F2E5C8', glow: '#FF9E2C'
    },
    walnut_parchment: {
      wood: '#8B5E38', woodDark: '#5A3B22', brass: '#C89F58',
      ocean: '#C9B792', land: '#9C7549', line: '#4E3620',
      leather: '#2E5E4E', page: '#F6ECD4', glow: '#FFD27D'
    },
    midnight_celestial: {
      wood: '#363B48', woodDark: '#222630', brass: '#E0B454',
      ocean: '#1C2B4A', land: '#D4A24C', line: '#7FA8D6',
      leather: '#3D4E7A', page: '#E8DFC8', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = standHeight * S;
  const rGlobe = Math.min(0.245, Math.max(0.185, standHeight * 0.205)) * S;
  const rMeridian = rGlobe + 0.018 * S;
  const rHorizonIn = rMeridian + 0.016 * S;
  const rHorizonOut = rHorizonIn + 0.064 * S;
  const horizonThick = 0.036 * S;
  const horizonY = totalH - rMeridian - 0.048 * S;
  const globeCenterY = horizonY;
  const shelfY = Math.max(0.20 * S, horizonY * 0.34);
  const rShelf = rHorizonOut * 0.68;
  const rFootRing = rHorizonOut * 0.96;
  const rCollar = 0.062 * S;
  const footH = 0.036 * S;
  const axialTiltRad = (23.4 * Math.PI) / 180;
  const globeSpinRad = (globeSpinDeg * Math.PI) / 180;

  const L = strictLayout({
    S, totalH, rGlobe, rMeridian, rHorizonIn, rHorizonOut, horizonThick,
    horizonY, globeCenterY, shelfY, rShelf, rFootRing, rCollar, footH,
    axialTiltRad, globeSpinRad, hasLowerShelfAndBooks
  });

  const matWood = makeMat('mat_globe_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_globe_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matBrass = makeMat('mat_globe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_globe_book_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matPages = makeMat('mat_globe_book_pages', 'secondary_trim', {
    color: pal.page, roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_globe_lens_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_globe_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matGlobeMap = makeCanvasDecal('mat_globe_cartography', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.ocean);
    grad.addColorStop(0.5, pal.ocean);
    grad.addColorStop(1, pal.ocean);
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.line;
    ctx2d.globalAlpha = 0.42;
    ctx2d.lineWidth = 1.4;
    for (let i = 1; i < 12; i++) {
      const gx = (i / 12) * w;
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 0);
      ctx2d.lineTo(gx, h);
      ctx2d.stroke();
    }
    for (let j = 1; j < 6; j++) {
      const gy = (j / 6) * h;
      ctx2d.beginPath();
      ctx2d.moveTo(0, gy);
      ctx2d.lineTo(w, gy);
      ctx2d.stroke();
    }
    ctx2d.globalAlpha = 1.0;

    const continents = [
      [[0.12, 0.22], [0.22, 0.18], [0.29, 0.26], [0.26, 0.38], [0.21, 0.44], [0.16, 0.36]],
      [[0.23, 0.50], [0.31, 0.52], [0.34, 0.64], [0.28, 0.80], [0.23, 0.72], [0.21, 0.58]],
      [[0.46, 0.20], [0.62, 0.17], [0.80, 0.22], [0.84, 0.36], [0.74, 0.46], [0.60, 0.43], [0.48, 0.36]],
      [[0.47, 0.43], [0.57, 0.44], [0.61, 0.58], [0.55, 0.74], [0.49, 0.68], [0.45, 0.52]],
      [[0.76, 0.60], [0.86, 0.61], [0.88, 0.71], [0.79, 0.73], [0.74, 0.67]],
      [[0.04, 0.90], [0.96, 0.90], [0.96, 0.99], [0.04, 0.99]]
    ];
    ctx2d.fillStyle = pal.land;
    ctx2d.strokeStyle = pal.line;
    ctx2d.lineWidth = 2.0;
    for (const poly of continents) {
      ctx2d.beginPath();
      for (let k = 0; k < poly.length; k++) {
        const px = poly[k][0] * w;
        const py = poly[k][1] * h;
        if (k === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 2.4;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.5);
    ctx2d.lineTo(w, h * 0.5);
    ctx2d.stroke();

    for (const [rx, ry] of [[w * 0.38, h * 0.62], [w * 0.08, h * 0.56]]) {
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 1.6;
      ctx2d.beginPath();
      ctx2d.arc(rx, ry, 14, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let a = 0; a < 8; a++) {
        const ang = (a * Math.PI) / 4;
        ctx2d.beginPath();
        ctx2d.moveTo(rx, ry);
        ctx2d.lineTo(rx + Math.cos(ang) * 18, ry + Math.sin(ang) * 18);
        ctx2d.stroke();
      }
    }
  }, {
    width: 512, height: 256, transparent: false,
    roughness: 0.42, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.28 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_globe_wood) matByName.mat_globe_wood.color.set(p.wood);
    if (matByName.mat_globe_wood_dark) matByName.mat_globe_wood_dark.color.set(p.woodDark);
    if (matByName.mat_globe_brass) matByName.mat_globe_brass.color.set(p.brass);
    if (matByName.mat_globe_book_leather) matByName.mat_globe_book_leather.color.set(p.leather);
    if (matByName.mat_globe_book_pages) matByName.mat_globe_book_pages.color.set(p.page);
    if (matByName.mat_globe_lamp_glow) {
      matByName.mat_globe_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_globe_lamp_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_globe_lamp_glow, gHex, 1.35);
    }
    if (matByName.mat_globe_cartography) {
      setDayEmissive(matByName.mat_globe_cartography, '#000000', 0.0);
      setNightEmissive(matByName.mat_globe_cartography, gHex, 0.28);
    }
  });

  const legAngles = [Math.PI / 6, Math.PI / 6 + (2 * Math.PI) / 3, Math.PI / 6 + (4 * Math.PI) / 3];

  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.012 * S],
    [0.024 * S, 0.026 * S], [0.028 * S, L.footH], [0, L.footH]
  ], lodSeg(12, 8));

  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const fx = ca * L.rFootRing;
    const fz = sa * L.rFootRing;

    const foot = markNamedPart(makeMesh(`stand_foot_${i + 1}`, footGeo, matBrass));
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    if (L.hasLowerShelfAndBooks) {
      const topR = L.rShelf * 0.78;
      const legPts = [
        [fx, L.footH * 0.72, fz],
        [ca * (L.rFootRing * 0.88), L.shelfY * 0.42, sa * (L.rFootRing * 0.88)],
        [ca * (topR * 1.04), L.shelfY * 0.78, sa * (topR * 1.04)],
        [ca * topR, L.shelfY + 0.008 * S, sa * topR]
      ];
      const legGeo = makeTaperedTube(legPts, [0.022 * S, 0.026 * S, 0.028 * S, 0.025 * S], lodSeg(14, 8), lodSeg(10, 6));
      const legMesh = markNamedPart(makeMesh(`stand_leg_${i + 1}`, legGeo, matWood));
      animGroup.add(legMesh);
      legGeo.dispose();

      const balBotY = L.shelfY + 0.010 * S;
      const balTopY = L.horizonY - L.horizonThick * 0.35;
      const colR = L.rHorizonIn + (L.rHorizonOut - L.rHorizonIn) * 0.48;
      const balPts = [
        [ca * topR, balBotY, sa * topR],
        [ca * (topR * 0.96), balBotY + (balTopY - balBotY) * 0.32, sa * (topR * 0.96)],
        [ca * (colR * 1.03), balBotY + (balTopY - balBotY) * 0.68, sa * (colR * 1.03)],
        [ca * colR, balTopY, sa * colR]
      ];
      const balGeo = makeTaperedTube(balPts, [0.024 * S, 0.032 * S, 0.022 * S, 0.024 * S], lodSeg(16, 10), lodSeg(10, 6));
      const balMesh = markNamedPart(makeMesh(`stand_baluster_${i + 1}`, balGeo, matWood));
      animGroup.add(balMesh);
      balGeo.dispose();

      const ringY = balBotY + (balTopY - balBotY) * 0.32;
      const collar = makeMesh(`stand_baluster_collar_${i + 1}`, new THREE.TorusGeometry(0.033 * S, 0.006 * S, 8, 12), matBrass);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(ca * (topR * 0.96), ringY, sa * (topR * 0.96));
      animGroup.add(collar);
    } else {
      const legPts = [
        [fx, L.footH * 0.72, fz],
        [ca * (L.rFootRing * 0.74), L.shelfY * 0.56, sa * (L.rFootRing * 0.74)],
        [ca * (L.rCollar * 0.95), L.shelfY * 0.92, sa * (L.rCollar * 0.95)],
        [ca * (L.rCollar * 0.32), L.shelfY + 0.015 * S, sa * (L.rCollar * 0.32)]
      ];
      const legGeo = makeTaperedTube(legPts, [0.021 * S, 0.028 * S, 0.032 * S, 0.026 * S], lodSeg(14, 8), lodSeg(10, 6));
      const legMesh = markNamedPart(makeMesh(`stand_leg_${i + 1}`, legGeo, matWood));
      animGroup.add(legMesh);
      legGeo.dispose();

      const armBotY = L.horizonY - L.rMeridian - 0.06 * S;
      const armTopY = L.horizonY - L.horizonThick * 0.35;
      const colR = L.rHorizonIn + (L.rHorizonOut - L.rHorizonIn) * 0.50;
      const armPts = [
        [ca * (L.rCollar * 0.45), armBotY, sa * (L.rCollar * 0.45)],
        [ca * (colR * 0.62), armBotY + (armTopY - armBotY) * 0.25, sa * (colR * 0.62)],
        [ca * (colR * 0.98), armBotY + (armTopY - armBotY) * 0.70, sa * (colR * 0.98)],
        [ca * colR, armTopY, sa * colR]
      ];
      const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.020 * S, 0.018 * S, 0.021 * S], lodSeg(14, 8), lodSeg(10, 6));
      const armMesh = markNamedPart(makeMesh(`horizon_arm_${i + 1}`, armGeo, matWood));
      animGroup.add(armMesh);
      armGeo.dispose();
    }
  }
  footGeo.dispose();

  if (L.hasLowerShelfAndBooks) {
    const shelfGeo = makeLatheProfile([
      [0, -0.016 * S], [L.rShelf - 0.012 * S, -0.016 * S], [L.rShelf, -0.008 * S],
      [L.rShelf + 0.006 * S, 0], [L.rShelf, 0.012 * S], [L.rShelf - 0.010 * S, 0.016 * S],
      [0, 0.016 * S]
    ], lodSeg(28, 16));
    const shelfMesh = markNamedPart(makeMesh('lower_compass_shelf', shelfGeo, matWood));
    shelfMesh.position.set(0, L.shelfY, 0);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const bezelR = L.rShelf * 0.42;
    const compassBaseGeo = makeLatheProfile([
      [0, 0], [bezelR + 0.010 * S, 0], [bezelR + 0.012 * S, 0.010 * S],
      [bezelR, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(24, 14));
    const compassBase = markNamedPart(makeMesh('shelf_compass_bezel', compassBaseGeo, matBrass));
    compassBase.position.set(0, L.shelfY + 0.014 * S, 0);
    animGroup.add(compassBase);
    compassBaseGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_shelf_compass_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#F3E7CC';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();

      ctx2d.strokeStyle = '#9C6B3F';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
      ctx2d.stroke();

      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4;
        const len = k % 2 === 0 ? r * 0.74 : r * 0.48;
        ctx2d.fillStyle = k === 0 ? '#C93B4B' : (k % 2 === 0 ? '#2E343E' : '#B88B3A');
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
        ctx2d.lineTo(cx + Math.cos(a + 0.28) * r * 0.16, cy + Math.sin(a + 0.28) * r * 0.16);
        ctx2d.lineTo(cx + Math.cos(a - 0.28) * r * 0.16, cy + Math.sin(a - 0.28) * r * 0.16);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#2E343E';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('N', cx, cy - r * 0.85, 28);
      ctx2d.fillText('S', cx, cy + r * 0.85, 28);
      ctx2d.fillText('E', cx + r * 0.85, cy, 28);
      ctx2d.fillText('W', cx - r * 0.85, cy, 28);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.18 });

    const dialDiam = bezelR * 1.78;
    mountSurfaceDecal('shelf_compass_dial', compassBase, matCompassDecal, [dialDiam, dialDiam], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bookX = -L.rShelf * 0.36;
    const bookZ = L.rShelf * 0.34;
    const bookBaseY = L.shelfY + 0.015 * S;
    const b1H = 0.028 * S;
    const b2H = 0.024 * S;

    const book1 = markNamedPart(makeMesh('shelf_book_bottom', bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, b1H, 0.105 * S, 0.005 * S, 1, 2.6)), matLeather));
    book1.position.set(bookX, bookBaseY + b1H * 0.5, bookZ);
    book1.rotation.y = 0.42 + (rand() - 0.5) * 0.06;
    const pages1 = makeMesh('shelf_book_pages_1', makeRoundedBox(0.124 * S, b1H * 0.74, 0.096 * S, 0.003 * S, 1, 2.8), matPages);
    pages1.position.set(0.007 * S, 0, 0);
    book1.add(pages1);
    animGroup.add(book1);

    const book2 = makeMesh('shelf_book_top', bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, b2H, 0.090 * S, 0.005 * S, 1, 2.6)), matWoodDark);
    book2.position.set(bookX + 0.008 * S, bookBaseY + b1H + b2H * 0.5 - 0.002 * S, bookZ - 0.004 * S);
    book2.rotation.y = 0.74 + (rand() - 0.5) * 0.08;
    const pages2 = makeMesh('shelf_book_pages_2', makeRoundedBox(0.108 * S, b2H * 0.74, 0.082 * S, 0.003 * S, 1, 2.8), matPages);
    pages2.position.set(0.006 * S, 0, 0);
    book2.add(pages2);
    animGroup.add(book2);

    const magY = bookBaseY + b1H + b2H + 0.005 * S;
    const magRim = makeMesh('shelf_magnifier_rim', new THREE.TorusGeometry(0.026 * S, 0.005 * S, 8, 16), matBrass);
    magRim.rotation.x = Math.PI / 2;
    magRim.position.set(bookX + 0.012 * S, magY, bookZ + 0.008 * S);
    const magLens = makeMesh('shelf_magnifier_lens', new THREE.CylinderGeometry(0.023 * S, 0.023 * S, 0.004 * S, 12), matGlass, false);
    magLens.position.set(bookX + 0.012 * S, magY, bookZ + 0.008 * S);
    animGroup.add(magRim, magLens);
    makeStrutBetween('shelf_magnifier_handle',
      [bookX + 0.032 * S, magY, bookZ + 0.022 * S],
      [bookX + 0.072 * S, magY - 0.002 * S, bookZ + 0.048 * S],
      [0.006 * S, 0.009 * S], matWoodDark, { parent: animGroup, embed: 0.004 * S }
    );

    const cradleBotY = L.horizonY - L.rMeridian - 0.030 * S;
    const cradleHubGeo = makeLatheProfile([
      [0, -0.024 * S], [0.024 * S, -0.018 * S], [0.044 * S, 0],
      [0.034 * S, 0.026 * S], [0, 0.028 * S]
    ], lodSeg(16, 10));
    const cradleHub = markNamedPart(makeMesh('meridian_cradle_hub', cradleHubGeo, matBrass));
    cradleHub.position.set(0, cradleBotY, 0);
    animGroup.add(cradleHub);
    cradleHubGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = legAngles[i];
      const colR = L.rHorizonIn + (L.rHorizonOut - L.rHorizonIn) * 0.42;
      makeStrutBetween(`cradle_brace_${i + 1}`,
        [Math.cos(ang) * 0.028 * S, cradleBotY + 0.006 * S, Math.sin(ang) * 0.028 * S],
        [Math.cos(ang) * colR, L.horizonY - L.horizonThick * 0.42, Math.sin(ang) * colR],
        0.011 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
      );
    }
  } else {
    const pedBotY = L.shelfY - 0.045 * S;
    const pedTopY = L.horizonY - L.rMeridian + 0.004 * S;
    const pedH = pedTopY - pedBotY;
    const pedGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.012 * S], [L.rCollar * 1.15, 0.055 * S],
      [L.rCollar * 0.72, pedH * 0.24], [L.rCollar * 0.98, pedH * 0.46],
      [L.rCollar * 0.56, pedH * 0.72], [L.rCollar * 0.82, pedH * 0.88],
      [0.038 * S, pedH], [0, pedH]
    ], lodSeg(18, 12));
    const pedMesh = markNamedPart(makeMesh('stand_pedestal_column', pedGeo, matWood));
    pedMesh.position.set(0, pedBotY, 0);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const collarLow = makeMesh('pedestal_brass_collar_low', new THREE.TorusGeometry(L.rCollar * 0.96, 0.008 * S, 8, 16), matBrass);
    collarLow.rotation.x = Math.PI / 2;
    collarLow.position.set(0, pedBotY + pedH * 0.46, 0);
    const collarTop = makeMesh('pedestal_brass_collar_top', new THREE.TorusGeometry(0.042 * S, 0.008 * S, 8, 16), matBrass);
    collarTop.rotation.x = Math.PI / 2;
    collarTop.position.set(0, pedTopY - 0.012 * S, 0);
    animGroup.add(collarLow, collarTop);
  }

  const h2 = L.horizonThick * 0.5;
  const horizonGeo = makeLatheProfile([
    [L.rHorizonIn, -h2],
    [L.rHorizonOut, -h2],
    [L.rHorizonOut + 0.008 * S, -h2 * 0.35],
    [L.rHorizonOut + 0.008 * S, h2 * 0.35],
    [L.rHorizonOut, h2],
    [L.rHorizonIn, h2],
    [L.rHorizonIn, -h2]
  ], lodSeg(36, 20));
  const horizonRing = markNamedPart(makeMesh('horizon_ring_wood', horizonGeo, matWood));
  horizonRing.position.set(0, L.horizonY, 0);
  animGroup.add(horizonRing);
  horizonGeo.dispose();

  const horizonRimOut = makeMesh('horizon_brass_rim_out', new THREE.TorusGeometry(L.rHorizonOut + 0.006 * S, 0.0065 * S, 8, lodSeg(32, 18)), matBrass);
  horizonRimOut.rotation.x = Math.PI / 2;
  horizonRimOut.position.set(0, L.horizonY + h2 * 0.72, 0);
  const horizonRimIn = makeMesh('horizon_brass_rim_in', new THREE.TorusGeometry(L.rHorizonIn, 0.0055 * S, 8, lodSeg(28, 16)), matBrass);
  horizonRimIn.rotation.x = Math.PI / 2;
  horizonRimIn.position.set(0, L.horizonY + h2 * 0.72, 0);
  animGroup.add(horizonRimOut, horizonRimIn);

  const midHorR = (L.rHorizonIn + L.rHorizonOut) * 0.5;
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);
  for (let c = 0; c < 4; c++) {
    const a = (c * Math.PI) / 2;
    const tab = makeMesh(`horizon_cardinal_tab_${c + 1}`, tabGeo, matBrass);
    tab.position.set(Math.sin(a) * midHorR, L.horizonY + h2 + 0.003 * S, Math.cos(a) * midHorR);
    tab.rotation.y = a;
    animGroup.add(tab);

    const riv = makeMesh(`horizon_rivet_${c + 1}`, rivetGeo, matBrass);
    riv.position.set(Math.sin(a + Math.PI / 4) * (L.rHorizonOut + 0.007 * S), L.horizonY, Math.cos(a + Math.PI / 4) * (L.rHorizonOut + 0.007 * S));
    animGroup.add(riv);
  }
  tabGeo.dispose();
  rivetGeo.dispose();

  const plaqueHost = markNamedPart(makeMesh('stand_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.030 * S, 0.012 * S, 0.004 * S, 1, 2.8)), matBrass));
  plaqueHost.position.set(0, L.horizonY, L.rHorizonOut + 0.008 * S);
  animGroup.add(plaqueHost);

  const matPlaqueDecal = makeCanvasDecal('mat_globe_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B454';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TERRESTRIS · 1892', w * 0.5, h * 0.52, w - 26);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('stand_front_plaque_text', plaqueHost, matPlaqueDecal, [0.102 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const meridianSegs = lodSeg(32, 20);
  const meridianPts = [];
  for (let m = 0; m < meridianSegs; m++) {
    const theta = (m / meridianSegs) * Math.PI * 2;
    meridianPts.push([Math.sin(theta) * L.rMeridian, L.globeCenterY + Math.cos(theta) * L.rMeridian, 0]);
  }
  const meridianGeo = makeTaperedTube(meridianPts, 0.012 * S, meridianSegs, 8, {
    profile: 'rect', aspect: 0.55, closed: true, normalHint: [0, 0, 1]
  });
  const meridianMesh = markNamedPart(makeMesh('brass_meridian_ring', meridianGeo, matBrass));
  animGroup.add(meridianMesh);
  meridianGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.020 * S, 0.012 * S],
    [0.010 * S, 0.024 * S], [0.015 * S, 0.038 * S], [0, 0.056 * S]
  ], lodSeg(12, 8));
  const finial = markNamedPart(makeMesh('meridian_apex_finial', finialGeo, matBrass));
  finial.position.set(0, L.globeCenterY + L.rMeridian + 0.004 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const tiltSin = Math.sin(L.axialTiltRad);
  const tiltCos = Math.cos(L.axialTiltRad);
  const poleTop = [tiltSin * (L.rMeridian + 0.006 * S), L.globeCenterY + tiltCos * (L.rMeridian + 0.006 * S), 0];
  const poleBot = [-tiltSin * (L.rMeridian + 0.006 * S), L.globeCenterY - tiltCos * (L.rMeridian + 0.006 * S), 0];
  makeStrutBetween('polar_axis_rod', poleBot, poleTop, 0.0065 * S, matBrass, { parent: animGroup, embed: 0.006 * S });

  const capGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.010 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(12, 8));
  const capN = makeMesh('polar_cap_north', capGeo, matBrass);
  capN.position.set(tiltSin * L.rGlobe, L.globeCenterY + tiltCos * L.rGlobe, 0);
  capN.rotation.z = -L.axialTiltRad;
  const capS = makeMesh('polar_cap_south', capGeo, matBrass);
  capS.position.set(-tiltSin * L.rGlobe, L.globeCenterY - tiltCos * L.rGlobe, 0);
  capS.rotation.z = Math.PI - L.axialTiltRad;
  animGroup.add(capN, capS);
  capGeo.dispose();

  const lampRingN = makeMesh('polar_lamp_ring_north', new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 8, 14), matGlow, false);
  lampRingN.position.set(tiltSin * (L.rGlobe + 0.010 * S), L.globeCenterY + tiltCos * (L.rGlobe + 0.010 * S), 0);
  lampRingN.rotation.set(Math.PI / 2, 0, -L.axialTiltRad);
  const lampRingS = makeMesh('polar_lamp_ring_south', new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 8, 14), matGlow, false);
  lampRingS.position.set(-tiltSin * (L.rGlobe + 0.010 * S), L.globeCenterY - tiltCos * (L.rGlobe + 0.010 * S), 0);
  lampRingS.rotation.set(Math.PI / 2, 0, -L.axialTiltRad);
  animGroup.add(lampRingN, lampRingS);

  const globeTiltFrame = makeGroup('globe_tilt_frame');
  globeTiltFrame.position.set(0, L.globeCenterY, 0);
  globeTiltFrame.rotation.set(0, 0, -L.axialTiltRad);
  animGroup.add(globeTiltFrame);

  const globeSpinPivot = markNamedPart(mountPivotAtLocal('globe_spin_pivot', globeTiltFrame, [0, 0, 0], {
    role: 'rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 3.5, spinAxis: 'y' }
  }));
  const globeSpinOffset = makeOffsetGroup(globeSpinPivot, 'globe_spin_offset', { rot: [0, L.globeSpinRad, 0] });

  const sphereGeo = new THREE.SphereGeometry(L.rGlobe, lodSeg(28, 18), lodSeg(18, 12));
  const globeMesh = markNamedPart(makeMesh('globe_sphere', sphereGeo, matGlobeMap));
  globeSpinOffset.add(globeMesh);
  sphereGeo.dispose();

  const eqBand = makeMesh('globe_equator_band', new THREE.TorusGeometry(L.rGlobe + 0.002 * S, 0.0042 * S, 8, lodSeg(32, 18)), matBrass);
  eqBand.rotation.x = Math.PI / 2;
  globeSpinOffset.add(eqBand);

  addSocket('shelf_slot_1', animGroup, [L.rShelf * 0.34, L.shelfY + 0.016 * S, L.rShelf * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'tome', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.globeCenterY + L.rMeridian + 0.060 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_globe_stand_main',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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