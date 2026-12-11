// Asset: pierced_brass_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Hexagonal artisan pierced brass lantern with hinged service door, cupola dome, and candle core.

export const meta = {
  id: 'pierced_brass_lantern',
  name: 'Pierced Brass Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hangable_ceiling', 'openable_door', 'light_source', 'customizable_colorway'],
  sceneTags: ['lantern', 'brass', 'pierced', 'lamp', 'lighting', 'artisan', 'oriental', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center hearth dish inside the lantern for candles, oil burners, or ember pickups',
    top_stack: 'Top finial suspension point for ceiling chains, hooks, or hanging brackets',
    vfx_emitter: 'Candle flame core anchor for flicker particles, heat shimmer, or warm light VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_brass',
      options: ['burnished_brass', 'aged_copper', 'dark_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.44,
      max: 0.86,
      step: 0.04
    },
    piercedStyle: {
      type: 'select',
      group: 'structure',
      default: 'moorish_arch',
      options: ['moorish_arch', 'star_lattice', 'fluted_cage']
    },
    hasHangingChain: {
      type: 'boolean',
      group: 'structure',
      default: true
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
    }
  },
  presets: {
    default_hero: {
      label: 'Burnished Brass Moorish Lantern',
      values: {
        colorway: 'burnished_brass',
        accentColor: '',
        lanternHeight: 0.62,
        piercedStyle: 'moorish_arch',
        hasHangingChain: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Bronze Cage Lantern',
      values: {
        colorway: 'dark_bronze',
        accentColor: '',
        lanternHeight: 0.44,
        piercedStyle: 'fluted_cage',
        hasHangingChain: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Star-Lattice Palace Lantern',
      values: {
        colorway: 'burnished_brass',
        accentColor: '#FFB347',
        lanternHeight: 0.86,
        piercedStyle: 'star_lattice',
        hasHangingChain: true,
        openAmount: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Lit Copper Night Lantern',
      values: {
        colorway: 'aged_copper',
        accentColor: '#FF9E2C',
        lanternHeight: 0.66,
        piercedStyle: 'moorish_arch',
        hasHangingChain: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Tabletop Star-Lattice Copper',
      values: {
        colorway: 'aged_copper',
        accentColor: '#00E5FF',
        lanternHeight: 0.56,
        piercedStyle: 'star_lattice',
        hasHangingChain: false,
        openAmount: 0.0,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'hanging_glass_lantern',
    'wrought_iron_wall_sconce',
    'brass_table_candelabra',
    'ornate_oil_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_brass', 'aged_copper', 'dark_bronze'], 'burnished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.44, 0.86, 0.62);
  const piercedStyle = pick(options.piercedStyle, ['moorish_arch', 'star_lattice', 'fluted_cage'], 'moorish_arch');
  const hasHangingChain = options.hasHangingChain !== undefined ? Boolean(options.hasHangingChain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, piercedStyle, hasHangingChain, openAmount, nightMode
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
    burnished_brass: { brass: '#D4A24C', trim: '#8F682B', stone: '#45484F', wax: '#F6EBD4', glass: '#F6C978', flame: '#FF9E2C' },
    aged_copper:     { brass: '#C4774E', trim: '#6B4837', stone: '#40454C', wax: '#F3E7CE', glass: '#F2B56B', flame: '#FF8C24' },
    dark_bronze:     { brass: '#7E6B52', trim: '#433A31', stone: '#363A42', wax: '#EDE1C8', glass: '#E8BC72', flame: '#FFA630' }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = lanternHeight / 0.62;
  const rHex = 0.165 * S;
  const apothem = rHex * Math.sqrt(3) * 0.5;
  const footH = 0.034 * S;
  const plinthH = 0.068 * S;
  const bodyH = 0.275 * S;
  const corniceH = 0.044 * S;
  const domeH = 0.138 * S;
  const finialH = 0.062 * S;
  const baseTopY = footH + plinthH;
  const hearthY = baseTopY + 0.008 * S;
  const corniceBotY = baseTopY + bodyH;
  const domeBaseY = corniceBotY + corniceH;
  const finialBaseY = domeBaseY + domeH;
  const finialTopY = finialBaseY + finialH;
  const rPillar = 0.014 * S;
  const rRing = 0.026 * S;
  const chainLen = hasHangingChain ? 0.115 * S : 0;
  const topAttachY = finialTopY + rRing * 1.9 + chainLen;

  const L = strictLayout({
    S, rHex, apothem, footH, plinthH, bodyH, corniceH, domeH, finialH,
    baseTopY, hearthY, corniceBotY, domeBaseY, finialBaseY, finialTopY,
    rPillar, rRing, chainLen, topAttachY
  });

  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lantern_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_lantern_hearth', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWax = makeMat('mat_lantern_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.72,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.30,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.10,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.25,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matVentGlow = makeMat('mat_lantern_vent_glow', 'emissive_core', {
    color: pal.trim,
    roughness: 0.38,
    metalness: 0.20,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.15 : 0.04,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHexFn, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_brass;
    const fHex = rHexFn(applied.accentColor, p.flame);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_trim) matByName.mat_lantern_trim.color.set(p.trim);
    if (matByName.mat_lantern_hearth) matByName.mat_lantern_hearth.color.set(p.stone);
    if (matByName.mat_lantern_wax) matByName.mat_lantern_wax.color.set(p.wax);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.25);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.85);
    }
    if (matByName.mat_lantern_vent_glow) {
      matByName.mat_lantern_vent_glow.color.set(p.trim);
      setDayEmissive(matByName.mat_lantern_vent_glow, fHex, 0.04);
      setNightEmissive(matByName.mat_lantern_vent_glow, fHex, 1.15);
    }
  });

  const makeHexPoints = (radius) => {
    const pts = [];
    for (let k = 0; k < 6; k++) {
      const a = (k * 60 + 30) * (Math.PI / 180);
      pts.push([radius * Math.sin(a), radius * Math.cos(a)]);
    }
    return pts;
  };

  // 1. Stepped Hexagonal Base Plinth, Turned Feet & Stone Hearth
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.022 * S, 0.008 * S],
    [0.025 * S, 0.019 * S],
    [0.017 * S, 0.029 * S],
    [0.020 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], lodSeg(12, 8));

  for (let k = 0; k < 6; k++) {
    const a = (k * 60 + 30) * (Math.PI / 180);
    const fx = (L.rHex * 0.90) * Math.sin(a);
    const fz = (L.rHex * 0.90) * Math.cos(a);
    const foot = makeMesh(`lantern_foot_${k + 1}`, footGeo, matTrim);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPoints(L.rHex * 1.08),
    L.plinthH * 0.56,
    0.006 * S,
    { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const plinthLower = markNamedPart(makeMesh('lantern_plinth_lower', plinthLowerGeo, matTrim));
  plinthLower.position.set(0, L.footH + L.plinthH * 0.28, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPoints(L.rHex * 0.98),
    L.plinthH * 0.52,
    0.006 * S,
    { axis: 'y', cornerRadius: 0.007 * S, bevelSegments: 2 }
  ));
  const plinthUpper = markNamedPart(makeMesh('lantern_plinth_upper', plinthUpperGeo, matBrass));
  plinthUpper.position.set(0, L.footH + L.plinthH * 0.74, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const hearthGeo = makeLatheProfile([
    [0, 0],
    [L.apothem * 0.84, 0],
    [L.apothem * 0.86, 0.012 * S],
    [L.apothem * 0.78, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(18, 12));
  const hearthMesh = markNamedPart(makeMesh('lantern_hearth_pad', hearthGeo, matStone));
  hearthMesh.position.set(0, L.baseTopY - 0.004 * S, 0);
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  // Artisan engraved brass nameplate decals on front (+Z) and back (-Z) plinth faces
  const matPlinthDecal = makeCanvasDecal('mat_lantern_plinth_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2914';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B85C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#C9953B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(22, h * 0.5);
    ctx2d.lineTo(w - 22, h * 0.5);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5CF7A';
    for (const cx of [w * 0.25, w * 0.5, w * 0.75]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, h * 0.22);
      ctx2d.lineTo(cx + 12, h * 0.5);
      ctx2d.lineTo(cx, h * 0.78);
      ctx2d.lineTo(cx - 12, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 16px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 1894', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('lantern_plinth_crest_front', plinthLower, matPlinthDecal, [L.rHex * 0.74, L.plinthH * 0.38], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('lantern_plinth_crest_back', plinthLower, matPlinthDecal, [L.rHex * 0.74, L.plinthH * 0.38], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Six Turned Brass Corner Columns & Upper Gallery Cornice
  const pillarGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rPillar * 1.35, -0.014 * S],
    [L.rPillar * 1.35, 0.018 * S],
    [L.rPillar * 0.92, 0.032 * S],
    [L.rPillar * 0.92, L.bodyH * 0.45],
    [L.rPillar * 1.28, L.bodyH * 0.50],
    [L.rPillar * 0.92, L.bodyH * 0.55],
    [L.rPillar * 0.92, L.bodyH - 0.032 * S],
    [L.rPillar * 1.35, L.bodyH - 0.018 * S],
    [L.rPillar * 1.35, L.bodyH + 0.016 * S],
    [0, L.bodyH + 0.016 * S]
  ], lodSeg(10, 8));

  const cornerFinialGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.013 * S, -0.008 * S],
    [0.015 * S, 0.010 * S],
    [0.008 * S, 0.022 * S],
    [0.011 * S, 0.032 * S],
    [0.003 * S, 0.044 * S],
    [0, 0.046 * S]
  ], lodSeg(10, 8));

  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  for (let k = 0; k < 6; k++) {
    const a = (k * 60 + 30) * (Math.PI / 180);
    const px = L.rHex * Math.sin(a);
    const pz = L.rHex * Math.cos(a);
    const pillar = makeMesh(`lantern_pillar_${k + 1}`, pillarGeo, matBrass);
    pillar.position.set(px, L.baseTopY, pz);
    animGroup.add(pillar);

    const cFinial = makeMesh(`lantern_corner_finial_${k + 1}`, cornerFinialGeo, matTrim);
    cFinial.position.set(px * 1.03, L.domeBaseY - 0.004 * S, pz * 1.03);
    animGroup.add(cFinial);

    const rivet = makeMesh(`lantern_cornice_rivet_${k + 1}`, rivetGeo, matBrass);
    rivet.position.set(px * 1.05, L.corniceBotY + L.corniceH * 0.45, pz * 1.05);
    animGroup.add(rivet);
  }
  pillarGeo.dispose();
  cornerFinialGeo.dispose();
  rivetGeo.dispose();

  const corniceLowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPoints(L.rHex * 1.04),
    L.corniceH * 0.50,
    0.005 * S,
    { axis: 'y', cornerRadius: 0.007 * S, bevelSegments: 2 }
  ));
  const corniceLower = markNamedPart(makeMesh('lantern_cornice_lower', corniceLowerGeo, matTrim));
  corniceLower.position.set(0, L.corniceBotY + L.corniceH * 0.25, 0);
  animGroup.add(corniceLower);
  corniceLowerGeo.dispose();

  const corniceUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPoints(L.rHex * 1.12),
    L.corniceH * 0.56,
    0.006 * S,
    { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const corniceUpper = markNamedPart(makeMesh('lantern_cornice_upper', corniceUpperGeo, matBrass));
  corniceUpper.position.set(0, L.corniceBotY + L.corniceH * 0.72, 0);
  animGroup.add(corniceUpper);
  corniceUpperGeo.dispose();

  // 3. Pierced Brass Side Panels (5 Fixed Sides) + Hinged Front Service Door (+Z)
  const buildPiercedPanelGroup = (namePrefix, panelW, panelH, isDoor) => {
    const grp = makeGroup(`${namePrefix}_group`);
    const hw = panelW * 0.5;
    const hh = panelH * 0.5;
    const outerPts = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
    const holes = [];

    if (piercedStyle === 'moorish_arch') {
      const iw = hw * 0.66;
      const botY = -hh * 0.74;
      const springY = hh * 0.24;
      const peakY = hh * 0.78;
      holes.push([
        [-iw, botY],
        [iw, botY],
        [iw, springY],
        [iw * 0.72, springY + (peakY - springY) * 0.52],
        [0, peakY],
        [-iw * 0.72, springY + (peakY - springY) * 0.52],
        [-iw, springY]
      ]);
    } else if (piercedStyle === 'star_lattice') {
      const iw = hw * 0.70;
      const ih = hh * 0.74;
      const c = 0.34;
      holes.push([
        [-iw * (1 - c), -ih], [iw * (1 - c), -ih],
        [iw, -ih * (1 - c)], [iw, ih * (1 - c)],
        [iw * (1 - c), ih], [-iw * (1 - c), ih],
        [-iw, ih * (1 - c)], [-iw, -ih * (1 - c)]
      ]);
    } else {
      const slotW = hw * 0.30;
      const gapX = hw * 0.14;
      const ih = hh * 0.74;
      holes.push([
        [-gapX - slotW * 2, -ih], [-gapX, -ih], [-gapX, ih], [-gapX - slotW * 2, ih]
      ]);
      holes.push([
        [gapX, -ih], [gapX + slotW * 2, -ih], [gapX + slotW * 2, ih], [gapX, ih]
      ]);
    }

    const plateThick = 0.011 * S;
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, plateThick, 0.003 * S, {
      axis: 'z',
      cornerRadius: 0.004 * S,
      bevelSegments: 1,
      holes
    }));
    const plateMesh = makeMesh(`${namePrefix}_frame`, plateGeo, matBrass);
    grp.add(plateMesh);
    plateGeo.dispose();

    // Recessed tinted glass pane behind the pierced brass frame
    const glassGeo = makeRoundedBox(panelW * 0.86, panelH * 0.88, 0.005 * S, 0.001 * S, 1, 2.4);
    const glassMesh = makeMesh(`${namePrefix}_glass`, glassGeo, matGlass, false);
    glassMesh.position.set(0, 0, -0.011 * S);
    grp.add(glassMesh);
    glassGeo.dispose();

    // Secondary pierced filigree tracery specific to piercedStyle
    if (piercedStyle === 'moorish_arch') {
      const barY = hh * 0.24;
      makeStrutBetween(`${namePrefix}_transom`, [-hw * 0.76, barY, 0.002 * S], [hw * 0.76, barY, 0.002 * S], 0.0045 * S, matTrim, {
        embed: 0.006 * S, radialSeg: 6, parent: grp
      });
      const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0.018 * S], [0.014 * S, 0], [0, -0.018 * S], [-0.014 * S, 0]],
        0.009 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 }
      ));
      const boss = makeMesh(`${namePrefix}_medallion`, bossGeo, matTrim);
      boss.position.set(0, barY, 0.004 * S);
      grp.add(boss);
      bossGeo.dispose();
    } else if (piercedStyle === 'star_lattice') {
      const dx = hw * 0.70;
      const dy = hh * 0.74;
      makeStrutBetween(`${namePrefix}_diag_a`, [-dx, -dy, 0.001 * S], [dx, dy, 0.001 * S], 0.0042 * S, matTrim, {
        embed: 0.008 * S, radialSeg: 6, parent: grp
      });
      makeStrutBetween(`${namePrefix}_diag_b`, [dx, -dy, 0.001 * S], [-dx, dy, 0.001 * S], 0.0042 * S, matTrim, {
        embed: 0.008 * S, radialSeg: 6, parent: grp
      });
      const starRing = makeMesh(`${namePrefix}_star_hub`, new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 6, 12), matBrass);
      starRing.position.set(0, 0, 0.003 * S);
      grp.add(starRing);
    } else {
      makeStrutBetween(`${namePrefix}_mid_band`, [-hw * 0.88, 0, 0.004 * S], [hw * 0.88, 0, 0.004 * S], 0.0055 * S, matTrim, {
        embed: 0.006 * S, radialSeg: 6, parent: grp
      });
      for (const sx of [-1, 1]) {
        const bx = sx * hw * 0.44;
        makeStrutBetween(`${namePrefix}_cage_bar_${sx > 0 ? 'l' : 'r'}`, [bx, -hh * 0.78, 0.003 * S], [bx, hh * 0.78, 0.003 * S], 0.004 * S, matTrim, {
          embed: 0.008 * S, radialSeg: 6, parent: grp
        });
      }
    }

    if (isDoor) {
      const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.8));
      const latch = makeMesh(`${namePrefix}_latch`, latchGeo, matTrim);
      latch.position.set(hw - 0.012 * S, -0.010 * S, 0.010 * S);
      grp.add(latch);
      latchGeo.dispose();

      const knobGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
      const knob = makeMesh(`${namePrefix}_knob`, knobGeo, matBrass);
      knob.position.set(hw - 0.012 * S, -0.010 * S, 0.020 * S);
      grp.add(knob);
      knobGeo.dispose();
    }

    return grp;
  };

  const panelW = L.rHex - L.rPillar * 1.15;
  const panelH = L.bodyH - 0.012 * S;
  const panelMidY = L.baseTopY + L.bodyH * 0.5;

  // Fixed sides f = 1..5
  for (let f = 1; f < 6; f++) {
    const faceAng = (f * 60) * (Math.PI / 180);
    const panelGrp = buildPiercedPanelGroup(`lantern_panel_${f}`, panelW, panelH, false);
    panelGrp.position.set(L.apothem * Math.sin(faceAng), panelMidY, L.apothem * Math.cos(faceAng));
    panelGrp.rotation.y = faceAng;
    animGroup.add(panelGrp);
  }

  // Front (+Z) Hinged Service Door on viewer-left (-X) corner pillar
  const doorW = L.rHex - L.rPillar * 1.65;
  const hingeX = -L.rHex * 0.5 + L.rPillar * 0.55;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, panelMidY, L.apothem], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorPanelGrp = buildPiercedPanelGroup('lantern_door', doorW, panelH - 0.006 * S, true);
  doorPanelGrp.position.set(doorW * 0.5 + 0.004 * S, 0, 0);
  doorOffset.add(doorPanelGrp);

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.028 * S, 8);
  for (const [hIdx, hy] of [[1, panelH * 0.30], [2, -panelH * 0.30]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(0, hy, 0.006 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 4. Sculpted Pierced Cupola Dome, Meridian Ribs, Vent Medallions & Top Suspension Rig
  const domeGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rHex * 0.92, -0.008 * S],
    [L.rHex * 0.90, L.domeH * 0.14],
    [L.rHex * 0.94, L.domeH * 0.34],
    [L.rHex * 0.80, L.domeH * 0.58],
    [L.rHex * 0.52, L.domeH * 0.80],
    [L.rHex * 0.24, L.domeH * 0.96],
    [L.rHex * 0.18, L.domeH + 0.010 * S],
    [0, L.domeH + 0.010 * S]
  ], lodSeg(18, 12));
  const domeMesh = markNamedPart(makeMesh('lantern_cupola_dome', domeGeo, matBrass));
  domeMesh.position.set(0, L.domeBaseY, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 6 External meridian ribs curving up the cupola dome
  for (let k = 0; k < 6; k++) {
    const a = (k * 60 + 30) * (Math.PI / 180);
    const sx = Math.sin(a);
    const cz = Math.cos(a);
    const ribPts = [
      [L.rHex * 0.94 * sx, L.domeBaseY - 0.004 * S, L.rHex * 0.94 * cz],
      [L.rHex * 0.96 * sx, L.domeBaseY + L.domeH * 0.34, L.rHex * 0.96 * cz],
      [L.rHex * 0.82 * sx, L.domeBaseY + L.domeH * 0.58, L.rHex * 0.82 * cz],
      [L.rHex * 0.54 * sx, L.domeBaseY + L.domeH * 0.80, L.rHex * 0.54 * cz],
      [L.rHex * 0.22 * sx, L.finialBaseY + 0.004 * S, L.rHex * 0.22 * cz]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S, 0.005 * S], lodSeg(12, 8), 6, {
      profile: 'd_trim'
    });
    const ribMesh = makeMesh(`lantern_dome_rib_${k + 1}`, ribGeo, matTrim);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 6 Pierced dome vent rings with warm recessed night-glow backing
  const ventRingGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12);
  const ventCoreGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.006 * S, 10);
  for (let f = 0; f < 6; f++) {
    const a = (f * 60) * (Math.PI / 180);
    const rVent = L.rHex * 0.83;
    const vx = rVent * Math.sin(a);
    const vz = rVent * Math.cos(a);
    const vy = L.domeBaseY + L.domeH * 0.46;

    const vRing = makeMesh(`lantern_dome_vent_${f + 1}`, ventRingGeo, matTrim);
    vRing.position.set(vx, vy, vz);
    vRing.rotation.set(0.46 * Math.cos(a), a, -0.46 * Math.sin(a));
    animGroup.add(vRing);

    const vCore = makeMesh(`lantern_dome_vent_core_${f + 1}`, ventCoreGeo, matVentGlow, false);
    vCore.position.set(vx * 0.96, vy, vz * 0.96);
    vCore.rotation.set(Math.PI * 0.5 + 0.46 * Math.cos(a), 0, -a);
    animGroup.add(vCore);
  }
  ventRingGeo.dispose();
  ventCoreGeo.dispose();

  // Turned Spire Finial
  const finialGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.036 * S, -0.010 * S],
    [0.042 * S, 0.006 * S],
    [0.020 * S, 0.018 * S],
    [0.028 * S, 0.032 * S],
    [0.014 * S, 0.048 * S],
    [0.018 * S, L.finialH],
    [0, L.finialH]
  ], lodSeg(14, 10));
  const finialMesh = markNamedPart(makeMesh('lantern_finial', finialGeo, matTrim));
  finialMesh.position.set(0, L.finialBaseY, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // Articulated Top Bail Ring & Optional Hanging Chain
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.finialTopY - 0.004 * S, 0], {
    role: 'carry_bail',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));

  const bailRingGeo = new THREE.TorusGeometry(L.rRing, 0.0065 * S, 8, 16);
  const bailRing = markNamedPart(makeMesh('lantern_bail_ring', bailRingGeo, matBrass));
  bailRing.position.set(0, L.rRing * 0.92, 0);
  handlePivot.add(bailRing);
  bailRingGeo.dispose();

  if (hasHangingChain) {
    const linkGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 6, 12);
    for (let c = 0; c < 3; c++) {
      const link = makeMesh(`lantern_chain_link_${c + 1}`, linkGeo, matTrim);
      link.position.set(0, L.rRing * 1.75 + 0.014 * S + c * 0.026 * S, 0);
      link.scale.set(0.76, 1.15, 0.76);
      link.rotation.y = (c % 2) * (Math.PI * 0.5);
      handlePivot.add(link);
    }
    linkGeo.dispose();

    const hookPts = [
      [0, L.rRing * 1.75 + 0.082 * S, 0],
      [0, L.rRing * 1.75 + 0.104 * S, 0],
      [0.014 * S, L.rRing * 1.75 + 0.116 * S, 0],
      [0.022 * S, L.rRing * 1.75 + 0.102 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.005 * S, 10, 6);
    const hookMesh = markNamedPart(makeMesh('lantern_ceiling_hook', hookGeo, matBrass));
    handlePivot.add(hookMesh);
    hookGeo.dispose();
  }

  // 5. Interior Brass Candle Sconce, Beeswax Pillar Candle & Core Flame
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.066 * S, 0.014 * S],
    [0.060 * S, 0.018 * S],
    [0.044 * S, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(16, 10));
  const saucerMesh = markNamedPart(makeMesh('lantern_candle_saucer', saucerGeo, matBrass));
  saucerMesh.position.set(0, L.hearthY - 0.004 * S, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const candleH = L.bodyH * 0.46;
  const rCandle = 0.036 * S;
  const candleGeo = makeLatheProfile([
    [0, 0],
    [rCandle * 1.04, 0],
    [rCandle * 0.98, candleH * 0.45],
    [rCandle * 1.02, candleH * 0.92],
    [rCandle * 0.88, candleH],
    [rCandle * 0.55, candleH - 0.008 * S],
    [0, candleH - 0.010 * S]
  ], lodSeg(14, 10));
  const candleMesh = markNamedPart(makeMesh('lantern_pillar_candle', candleGeo, matWax));
  candleMesh.position.set(0, L.hearthY + 0.004 * S, 0);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const dripGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.5, scaleX: 0.75, scaleY: 1.6, scaleZ: 0.75, seed: 3 });
  const dripMesh = makeMesh('lantern_wax_drip', dripGeo, matWax);
  dripMesh.position.set(rCandle * 0.84, L.hearthY + candleH * 0.82, rCandle * 0.35);
  animGroup.add(dripMesh);
  dripGeo.dispose();

  const wickY = L.hearthY + candleH - 0.006 * S;
  const wickMesh = makeMesh('lantern_candle_wick', new THREE.CylinderGeometry(0.0022 * S, 0.0028 * S, 0.016 * S, 6), matStone, false);
  wickMesh.position.set(0, wickY + 0.006 * S, 0);
  animGroup.add(wickMesh);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, wickY + 0.012 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0.008 * S],
    [0.015 * S, 0.022 * S],
    [0.010 * S, 0.040 * S],
    [0.003 * S, 0.056 * S],
    [0, 0.062 * S]
  ], lodSeg(12, 8));
  const flameMesh = markNamedPart(makeMesh('lantern_candle_flame', flameGeo, matFlame, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.hearthY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', handlePivot, [0, L.topAttachY - (L.finialTopY - 0.004 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', corePivot, [0, 0.028 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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