// Asset: wooden_tangram_puzzle | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase
// 7-piece beveled wooden tangram set in a velvet-lined artisan tray with brass hardware & challenge cards.

export const meta = {
  id: 'wooden_tangram_puzzle',
  name: 'Wooden Tangram Puzzle',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_puzzle', 'customizable_colorway'],
  sceneTags: ['boardgame', 'puzzle', 'tangram', 'wood', 'toy', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp point of the wooden tangram puzzle tray for tabletop placement or carry'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_rainbow',
      options: ['artisan_rainbow', 'walnut_heritage', 'pastel_montessori']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    arrangement: {
      type: 'select',
      group: 'structure',
      default: 'solved_square',
      options: ['solved_square', 'display_fan', 'play_in_progress']
    },
    hasPatternCards: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Rainbow Tangram',
      values: {
        colorway: 'artisan_rainbow',
        accentColor: '',
        trayWidth: 0.44,
        arrangement: 'solved_square',
        hasPatternCards: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Travel Walnut Pocket Set',
      values: {
        colorway: 'walnut_heritage',
        accentColor: '',
        trayWidth: 0.34,
        arrangement: 'solved_square',
        hasPatternCards: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Montessori Showcase',
      values: {
        colorway: 'pastel_montessori',
        accentColor: '',
        trayWidth: 0.54,
        arrangement: 'display_fan',
        hasPatternCards: true,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Moonlit Study Play Set',
      values: {
        colorway: 'walnut_heritage',
        accentColor: '#FF9E2C',
        trayWidth: 0.44,
        arrangement: 'play_in_progress',
        hasPatternCards: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Fanned Collector Tray',
      values: {
        colorway: 'artisan_rainbow',
        accentColor: '#00E5FF',
        trayWidth: 0.48,
        arrangement: 'display_fan',
        hasPatternCards: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wooden_chess_set',
    'wooden_jenga_tower',
    'brass_dice_tray',
    'wooden_abacus_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_rainbow', 'walnut_heritage', 'pastel_montessori'], 'artisan_rainbow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.34, 0.56, 0.44);
  const arrangement = pick(options.arrangement, ['solved_square', 'display_fan', 'play_in_progress'], 'solved_square');
  const hasPatternCards = options.hasPatternCards !== undefined ? Boolean(options.hasPatternCards) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, arrangement, hasPatternCards, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    artisan_rainbow: {
      trayWood: '#8E5C34',
      trayTrim: '#6B4223',
      velvet: '#2A4A3E',
      brass: '#D4A24C',
      cardPaper: '#F6EEDB',
      emblem: '#FF9E2C',
      tans: ['#D94A4A', '#E88B38', '#E6BE44', '#4A9E62', '#3B7DD8', '#7B56B8', '#C95E8E']
    },
    walnut_heritage: {
      trayWood: '#5E3B22',
      trayTrim: '#422816',
      velvet: '#6A222E',
      brass: '#E0B254',
      cardPaper: '#F2E5C9',
      emblem: '#FF9E2C',
      tans: ['#C88A52', '#A86B38', '#DFB67E', '#8C542B', '#B87B46', '#724220', '#D49E66']
    },
    pastel_montessori: {
      trayWood: '#C99B6B',
      trayTrim: '#9F744A',
      velvet: '#4B5E72',
      brass: '#CFA256',
      cardPaper: '#FAF4E6',
      emblem: '#00E5FF',
      tans: ['#E88A8A', '#F2B880', '#F0DA80', '#86C49A', '#7FB3E0', '#B498DC', '#E6A0C4']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_rainbow;
  const emblemHex = resolveHex(accentColor, pal.emblem);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = trayWidth * S;
  const trayH = 0.044 * S;
  const footH = 0.014 * S;
  const borderW = 0.032 * S;
  const recessDepth = 0.026 * S;
  const innerW = trayW - borderW * 2;
  const innerD = trayD - borderW * 2;
  const trayTopY = footH + trayH;
  const cavityFloorY = trayTopY - recessDepth;
  const linerH = 0.004 * S;
  const velvetTopY = cavityFloorY + linerH;
  const puzzleHalf = Math.min(innerW, innerD) * 0.5 - 0.007 * S;
  const pieceDepth = 0.017 * S;
  const pieceBevel = 0.0022 * S;
  const pieceTotalH = pieceDepth + pieceBevel * 2;
  const pieceCenterY = velvetTopY + pieceTotalH * 0.5 - 0.0008 * S;
  const rFoot = 0.018 * S;
  const rRivet = 0.0048 * S;
  const rEmblem = 0.012 * S;
  const rPeg = 0.0065 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, borderW, recessDepth,
    innerW, innerD, trayTopY, cavityFloorY, linerH, velvetTopY,
    puzzleHalf, pieceDepth, pieceBevel, pieceTotalH, pieceCenterY,
    rFoot, rRivet, rEmblem, rPeg,
    hasPatternCards: hasPatternCards ? 1 : 0,
    smoothness: roleProfile.edgeStyle === 'crisp_faceted' ? 2.6 : 2.35
  });

  const matTrayWood = makeMat('mat_tangram_tray_wood', 'wood_natural', {
    color: pal.trayWood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matTrayTrim = makeMat('mat_tangram_tray_trim', 'wood_natural', {
    color: pal.trayTrim, roughness: 0.68, metalness: 0.02, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_tangram_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_tangram_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCard = makeMat('mat_tangram_card', 'secondary_trim', {
    color: pal.cardPaper, roughness: 0.78, metalness: 0.0
  });
  const matEmblem = makeMat('mat_tangram_emblem', 'emissive_core', {
    color: emblemHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: emblemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: emblemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: emblemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const tanMats = pal.tans.map((hex, idx) => makeMat(`mat_tan_piece_${idx + 1}`, 'primary_surface', {
    color: hex,
    roughness: 0.44 + (idx % 3) * 0.04,
    metalness: 0.03,
    microKind: 'wood'
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_rainbow;
    const eHex = rHex(applied.accentColor, p.emblem);
    if (matByName.mat_tangram_tray_wood) matByName.mat_tangram_tray_wood.color.set(p.trayWood);
    if (matByName.mat_tangram_tray_trim) matByName.mat_tangram_tray_trim.color.set(p.trayTrim);
    if (matByName.mat_tangram_velvet) matByName.mat_tangram_velvet.color.set(p.velvet);
    if (matByName.mat_tangram_brass) matByName.mat_tangram_brass.color.set(p.brass);
    if (matByName.mat_tangram_card) matByName.mat_tangram_card.color.set(p.cardPaper);
    p.tans.forEach((hex, idx) => {
      const m = matByName[`mat_tan_piece_${idx + 1}`];
      if (m) m.color.set(hex);
    });
    if (matByName.mat_tangram_emblem) {
      matByName.mat_tangram_emblem.color.set(eHex);
      setDayEmissive(matByName.mat_tangram_emblem, eHex, 0.18);
      setNightEmissive(matByName.mat_tangram_emblem, eHex, 1.35);
    }
  });

  const insetConvexPoly = (pts, dist) => {
    const n = pts.length;
    const lines = [];
    for (let i = 0; i < n; i++) {
      const p0 = pts[i];
      const p1 = pts[(i + 1) % n];
      const dx = p1[0] - p0[0];
      const dy = p1[1] - p0[1];
      const len = Math.hypot(dx, dy) || 1e-6;
      const nx = -dy / len;
      const ny = dx / len;
      lines.push({ qx: p0[0] + nx * dist, qy: p0[1] + ny * dist, dx, dy });
    }
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = lines[(i + n - 1) % n];
      const b = lines[i];
      const cross = a.dx * b.dy - a.dy * b.dx;
      if (Math.abs(cross) < 1e-8) {
        out.push([b.qx, b.qy]);
      } else {
        const t = ((b.qx - a.qx) * b.dy - (b.qy - a.qy) * b.dx) / cross;
        out.push([a.qx + t * a.dx, a.qy + t * a.dy]);
      }
    }
    return out;
  };

  // Primary Wooden Tray with true upward-opening cavity
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.borderW, L.recessDepth, 0.0055 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tangram_tray_base', trayGeo, matTrayWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Velvet recessed liner (inset slightly from inner walls to guarantee zero coplanar Z-fighting)
  const linerGeo = makeRoundedBox(L.innerW - 0.004 * S, L.linerH, L.innerD - 0.004 * S, 0.0012 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('tangram_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.cavityFloorY + L.linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 4 Turned Wooden Bun Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.74, 0],
    [L.rFoot, L.footH * 0.48],
    [L.rFoot * 0.88, L.footH + 0.003 * S],
    [0, L.footH + 0.003 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrayTrim);
      foot.position.set(sx * (L.trayW * 0.5 - 0.042 * S), 0, sz * (L.trayD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 4 Chamfered Brass Corner Brackets + 8 Domed Rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.trayH + 0.004 * S, 0.042 * S, 0.005 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bracket = makeMesh(`tray_corner_bracket_${tag}`, bracketGeo, matBrass);
      bracket.position.set(
        sx * (L.trayW * 0.5 - 0.015 * S),
        L.footH + L.trayH * 0.5,
        sz * (L.trayD * 0.5 - 0.015 * S)
      );
      animGroup.add(bracket);

      const rivetTop = makeMesh(`tray_rivet_top_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(
        sx * (L.trayW * 0.5 - 0.016 * S),
        L.trayTopY + 0.0028 * S,
        sz * (L.trayD * 0.5 - 0.016 * S)
      );
      animGroup.add(rivetTop);

      const rivetSide = makeMesh(`tray_rivet_side_${tag}`, rivetGeo, matBrass);
      rivetSide.position.set(
        sx * (L.trayW * 0.5 - 0.016 * S),
        L.footH + L.trayH * 0.52,
        sz * (L.trayD * 0.5 + 0.006 * S)
      );
      animGroup.add(rivetSide);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Front Brass Nameplate + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('tray_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.footH + L.trayH * 0.48, L.trayD * 0.5 + 0.0025 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_tangram_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2613';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B254';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7E2A8';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TANGRAM VII', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('tray_front_plaque_label', frontPlaque, matPlaqueDecal, [0.098 * S, 0.017 * S], {
    face: '+z',
    surfaceOffset: 0.0018 * S,
    parent: animGroup
  });

  // Back-3/4 Artisan Maker Medallion
  const backMedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.005 * S], [0.012 * S, 0.007 * S], [0, 0.007 * S]
  ], 14));
  const backMed = makeMesh('tray_back_medallion', backMedGeo, matBrass);
  backMed.rotation.x = -Math.PI * 0.5;
  backMed.position.set(0, L.footH + L.trayH * 0.48, -L.trayD * 0.5 - 0.001 * S);
  animGroup.add(backMed);
  backMedGeo.dispose();

  // Luminous Focal Inlay Emblem on Front-Top Rim (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.trayTopY + 0.001 * S, L.trayD * 0.5 - L.borderW * 0.5], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.002 * S], [L.rEmblem * 1.18, -0.002 * S], [L.rEmblem * 1.18, 0.0035 * S],
    [L.rEmblem * 0.85, 0.0045 * S], [0, 0.002 * S]
  ], 14));
  corePivot.add(makeMesh('tray_emblem_bezel', bezelGeo, matBrass));
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEmblem * 0.72, 0)));
  const gemMesh = markNamedPart(makeMesh('tray_emblem_core', gemGeo, matEmblem, false));
  gemMesh.scale.set(1.0, 0.48, 1.0);
  gemMesh.position.set(0, 0.0038 * S, 0);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  // 7 Classic Tangram Tans (Exact Mathematical Partition of [-H, +H] x [-H, +H], CCW winding)
  const H = L.puzzleHalf;
  const tanDefs = [
    { name: 'tan_large_tri_1', pts: [[0, 0], [H, H], [-H, H]] },
    { name: 'tan_large_tri_2', pts: [[0, 0], [-H, H], [-H, -H]] },
    { name: 'tan_med_tri', pts: [[0, -H], [H, -H], [H, 0]] },
    { name: 'tan_square', pts: [[0, 0], [H * 0.5, -H * 0.5], [H, 0], [H * 0.5, H * 0.5]] },
    { name: 'tan_small_tri_1', pts: [[H * 0.5, H * 0.5], [H, 0], [H, H]] },
    { name: 'tan_small_tri_2', pts: [[-H * 0.5, -H * 0.5], [H * 0.5, -H * 0.5], [0, 0]] },
    { name: 'tan_parallelogram', pts: [[-H, -H], [0, -H], [H * 0.5, -H * 0.5], [-H * 0.5, -H * 0.5]] }
  ];

  const kerf = arrangement === 'display_fan' ? L.pieceBevel + 0.0072 * S : L.pieceBevel + 0.0028 * S;
  const largeCenters = [];
  const tmpCenter = new THREE.Vector3();

  tanDefs.forEach((def, idx) => {
    const insetPts = insetConvexPoly(def.pts, kerf);
    const isLifted = arrangement === 'play_in_progress' && (idx === 4 || idx === 5);

    if (!isLifted) {
      const geo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(insetPts, L.pieceDepth, L.pieceBevel, {
          axis: 'y', cornerRadius: 0.0024 * S, bevelSegments: 2
        }),
        0.10
      );
      geo.computeBoundingBox();
      if (idx === 0 || idx === 1) {
        geo.boundingBox.getCenter(tmpCenter);
        largeCenters[idx] = [tmpCenter.x, tmpCenter.z];
      }
      const mesh = markNamedPart(makeMesh(def.name, geo, tanMats[idx]));
      const microY = (rand() - 0.5) * 0.0006 * S;
      mesh.position.set(0, L.pieceCenterY + microY, 0);
      animGroup.add(mesh);
      geo.dispose();
    } else {
      let cx = 0;
      let cy = 0;
      for (const p of insetPts) {
        cx += p[0];
        cy += p[1];
      }
      cx /= insetPts.length;
      cy /= insetPts.length;
      const centeredPts = insetPts.map((p) => [p[0] - cx, p[1] - cy]);
      const geo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(centeredPts, L.pieceDepth, L.pieceBevel, {
          axis: 'y', cornerRadius: 0.0024 * S, bevelSegments: 2
        }),
        0.10
      );
      const hostIdx = idx === 4 ? 0 : 1;
      const hostXZ = largeCenters[hostIdx] || [0, 0];
      const mesh = markNamedPart(makeMesh(def.name, geo, tanMats[idx]));
      mesh.position.set(hostXZ[0], L.pieceCenterY + L.pieceTotalH - 0.0008 * S, hostXZ[1]);
      mesh.rotation.y = idx === 4 ? 0.42 : -0.36;
      animGroup.add(mesh);
      geo.dispose();
    }
  });

  // Optional Rear Pattern Card Easel, 2 Illustrated Challenge Cards & Side Lifter Stylus
  if (hasPatternCards) {
    const easelW = L.trayW * 0.72;
    const easelGeo = makeRoundedBox(easelW, 0.016 * S, 0.024 * S, 0.0035 * S, 1, 2.5);
    const easelBar = markNamedPart(makeMesh('card_easel_bar', easelGeo, matTrayTrim));
    easelBar.position.set(0, L.trayTopY + 0.005 * S, -L.trayD * 0.5 + L.borderW * 0.5);
    animGroup.add(easelBar);
    easelGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, 0.026 * S, 0.003 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`card_easel_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
      cap.position.set(sx * (easelW * 0.5 + 0.003 * S), L.trayTopY + 0.005 * S, -L.trayD * 0.5 + L.borderW * 0.5);
      animGroup.add(cap);
    }
    endCapGeo.dispose();

    const cardW = 0.095 * S;
    const cardH = 0.125 * S;
    const cardT = 0.0055 * S;
    const cardGeo = makeRoundedBox(cardW, cardH, cardT, 0.002 * S, 1, 2.4);

    const matSwanDecal = makeCanvasDecal('mat_card_swan_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF2DF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#8E5C34';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#2B3A42';
      // Geometric Tangram Swan Silhouette
      ctx2d.beginPath();
      ctx2d.moveTo(86, 180); ctx2d.lineTo(192, 180); ctx2d.lineTo(156, 126); ctx2d.lineTo(116, 126);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(104, 130); ctx2d.lineTo(132, 130); ctx2d.lineTo(112, 70); ctx2d.lineTo(86, 70);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(86, 70); ctx2d.lineTo(112, 70); ctx2d.lineTo(66, 56);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.fillStyle = '#8E5C34';
      ctx2d.font = 'bold 22px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SWAN #01', w * 0.5, h - 26, w - 36);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.0 });

    const matFoxDecal = makeCanvasDecal('mat_card_fox_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF2DF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#8E5C34';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#C94B38';
      // Geometric Tangram Fox Silhouette
      ctx2d.beginPath();
      ctx2d.moveTo(78, 178); ctx2d.lineTo(168, 178); ctx2d.lineTo(123, 114);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(98, 112); ctx2d.lineTo(148, 112); ctx2d.lineTo(123, 70);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(162, 178); ctx2d.lineTo(206, 134); ctx2d.lineTo(192, 178);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.fillStyle = '#8E5C34';
      ctx2d.font = 'bold 22px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('FOX #02', w * 0.5, h - 26, w - 36);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.0 });

    const cardConfigs = [
      { name: 'pattern_card_swan', decalName: 'card_swan_art', x: -easelW * 0.23, rotY: 0.08, mat: matSwanDecal },
      { name: 'pattern_card_fox', decalName: 'card_fox_art', x: easelW * 0.23, rotY: -0.08, mat: matFoxDecal }
    ];

    for (const cfg of cardConfigs) {
      const cardMesh = markNamedPart(makeMesh(cfg.name, cardGeo, matCard));
      cardMesh.position.set(
        cfg.x,
        L.trayTopY + cardH * 0.5 + 0.002 * S,
        -L.trayD * 0.5 + L.borderW * 0.5
      );
      cardMesh.rotation.set(-0.22, cfg.rotY, 0);
      animGroup.add(cardMesh);

      mountSurfaceDecal(cfg.decalName, cardMesh, cfg.mat, [cardW * 0.88, cardH * 0.88], {
        face: '+z',
        surfaceOffset: 0.0018 * S,
        parent: cardMesh
      });
    }
    cardGeo.dispose();

    // Asymmetric Hero Accent: Side Brass Cradle + Turned Wooden Piece-Lifter Stylus on +X Rim
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.010 * S, 0.014 * S, 0.0025 * S, 1, 2.8));
    for (const sz of [-0.048 * S, 0.048 * S]) {
      const cradle = makeMesh(`stylus_cradle_${sz > 0 ? 'f' : 'b'}`, cradleGeo, matBrass);
      cradle.position.set(L.trayW * 0.5 - L.borderW * 0.5, L.trayTopY + 0.004 * S, sz);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const pegGeo = makeLatheProfile([
      [0, -0.072 * S],
      [L.rPeg * 0.55, -0.068 * S],
      [L.rPeg, -0.020 * S],
      [L.rPeg * 0.85, 0.045 * S],
      [L.rPeg * 0.35, 0.072 * S],
      [0, 0.074 * S]
    ], 12);
    const pegMesh = markNamedPart(makeMesh('puzzle_lifter_stylus', pegGeo, matTrayTrim));
    pegMesh.rotation.x = Math.PI * 0.5;
    pegMesh.position.set(L.trayW * 0.5 - L.borderW * 0.5, L.trayTopY + 0.011 * S, 0);
    animGroup.add(pegMesh);
    pegGeo.dispose();

    const pegBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rPeg * 0.88, -0.012 * S], [L.rPeg * 1.12, -0.010 * S],
      [L.rPeg * 1.12, 0.010 * S], [L.rPeg * 0.88, 0.012 * S]
    ], 12));
    const pegBand = makeMesh('stylus_brass_ring', pegBandGeo, matBrass);
    pegBand.rotation.x = Math.PI * 0.5;
    pegBand.position.set(L.trayW * 0.5 - L.borderW * 0.5, L.trayTopY + 0.011 * S, 0);
    animGroup.add(pegBand);
    pegBandGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.trayTopY * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_tangram_tray',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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