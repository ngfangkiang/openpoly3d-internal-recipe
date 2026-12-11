// Asset: library_chandelier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted vintage library chandelier with S-scroll arms, double-walled glass shades, crystal drops, and Ex Libris medallion.
export const meta = {
  id: 'library_chandelier',
  name: 'Library Chandelier',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['light_source', 'ceiling_fixture', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['library', 'chandelier', 'lamp', 'lighting', 'victorian', 'study', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Ceiling canopy mounting anchor at top of suspension chain',
    interior_socket: 'Central hub emitter point for warm ambient light or magical dust VFX',
    slot_1: 'Bottom finial ring for hanging a small tassel, bell, or library charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'wrought_iron', 'gilded_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasUpperTier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    chainLength: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.45,
      max: 1.25,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Study',
      values: { colorway: 'antique_brass', accentColor: '', armCount: 6, hasUpperTier: true, chainLength: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Alcove',
      values: { colorway: 'wrought_iron', accentColor: '', armCount: 4, hasUpperTier: false, chainLength: 0.45, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Reading Hall',
      values: { colorway: 'gilded_ivory', accentColor: '', armCount: 8, hasUpperTier: true, chainLength: 1.15, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Candlelight',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', armCount: 6, hasUpperTier: true, chainLength: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arcane Iron Octet',
      values: { colorway: 'wrought_iron', accentColor: '#00E5FF', armCount: 8, hasUpperTier: false, chainLength: 0.55, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'bankers_desk_lamp',
    'library_reading_table',
    'vintage_wall_sconce',
    'tall_oak_bookshelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'wrought_iron', 'gilded_ivory'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawArms = clampInt(options.armCount, 4, 8, 6);
  const armCount = rawArms % 2 === 0 ? rawArms : Math.min(8, rawArms + 1);
  const hasUpperTier = options.hasUpperTier !== undefined ? Boolean(options.hasUpperTier) : true;
  const chainLength = clamp(options.chainLength, 0.45, 1.25, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, armCount, hasUpperTier, chainLength, nightMode, scale: scaleVal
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
    antique_brass: { metal: '#D4A24C', dark: '#5B4128', wood: '#7A4E2D', wax: '#FFF5E0', glass: '#E5F2FA', flame: '#FF9E2C' },
    wrought_iron:  { metal: '#434B56', dark: '#272C34', wood: '#533928', wax: '#F2E8D5', glass: '#D2E4F2', flame: '#FF8C24' },
    gilded_ivory:  { metal: '#E6BE5A', dark: '#8A673B', wood: '#9C6B3F', wax: '#FFFBF0', glass: '#FFF6E5', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const finialH = 0.20 * S;
  const hubY = finialH;
  const hubH = 0.24 * S;
  const rHub = 0.145 * S;
  const columnH = 0.56 * S;
  const crownY = hubY + hubH + columnH;
  const crownH = 0.18 * S;
  const chainStartY = crownY + crownH;
  const chainH = chainLength * S;
  const canopyY = chainStartY + chainH;
  const canopyH = 0.11 * S;
  const rCanopy = 0.17 * S;
  const totalH = canopyY + canopyH;
  const rArmSpan = (0.48 + (armCount - 4) * 0.035) * S;
  const armTipY = hubY + hubH * 0.55 + 0.11 * S;
  const rRing = rArmSpan * 0.72;
  const rCandle = 0.028 * S;
  const candleH = 0.16 * S;
  const rFlame = 0.017 * S;

  const L = strictLayout({
    S, armCount, hasUpperTier: hasUpperTier ? 1 : 0,
    finialH, hubY, hubH, rHub, columnH, crownY, crownH,
    chainStartY, chainH, canopyY, canopyH, rCanopy, totalH,
    rArmSpan, armTipY, rRing, rCandle, candleH, rFlame
  });

  const matMetal = makeMat('mat_chand_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matDark = makeMat('mat_chand_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_chand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matWax = makeMat('mat_chand_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.58, metalness: 0.02
  });
  const matGlass = makeMat('mat_chand_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_chand_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_chand_metal) matByName.mat_chand_metal.color.set(p.metal);
    if (matByName.mat_chand_dark) matByName.mat_chand_dark.color.set(p.dark);
    if (matByName.mat_chand_wood) matByName.mat_chand_wood.color.set(p.wood);
    if (matByName.mat_chand_wax) matByName.mat_chand_wax.color.set(p.wax);
    if (matByName.mat_chand_glass) matByName.mat_chand_glass.color.set(p.glass);
    if (matByName.mat_chand_flame) {
      matByName.mat_chand_flame.color.set(fHex);
      setDayEmissive(matByName.mat_chand_flame, fHex, 0.32);
      setNightEmissive(matByName.mat_chand_flame, fHex, 1.65);
    }
  });

  const latheSeg = lodSeg(18, 12);

  // 1. Bottom Finial & Lower Central Hub
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0.025 * S],
    [0.052 * S, 0.075 * S],
    [0.044 * S, 0.125 * S],
    [0.024 * S, 0.155 * S],
    [0.058 * S, L.finialH + 0.015 * S],
    [0, L.finialH + 0.015 * S]
  ], latheSeg);
  const finialMesh = markNamedPart(makeMesh('chandelier_bottom_finial', finialGeo, matMetal));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, L.hubY - 0.01 * S],
    [0.068 * S, L.hubY],
    [L.rHub * 0.92, L.hubY + L.hubH * 0.25],
    [L.rHub, L.hubY + L.hubH * 0.55],
    [L.rHub * 0.96, L.hubY + L.hubH * 0.78],
    [L.rHub * 0.65, L.hubY + L.hubH + 0.012 * S],
    [0, L.hubY + L.hubH + 0.012 * S]
  ], latheSeg);
  const hubMesh = markNamedPart(makeMesh('chandelier_lower_hub', hubGeo, matMetal));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  // Turned walnut wood baluster core & brass collars
  const balusterGeo = makeLatheProfile([
    [0, L.hubY + L.hubH - 0.01 * S],
    [0.072 * S, L.hubY + L.hubH],
    [0.092 * S, L.hubY + L.hubH + L.columnH * 0.22],
    [0.056 * S, L.hubY + L.hubH + L.columnH * 0.45],
    [0.084 * S, L.hubY + L.hubH + L.columnH * 0.72],
    [0.052 * S, L.crownY + 0.015 * S],
    [0, L.crownY + 0.015 * S]
  ], latheSeg);
  const balusterMesh = markNamedPart(makeMesh('chandelier_wood_baluster', balusterGeo, matWood));
  animGroup.add(balusterMesh);
  balusterGeo.dispose();

  const midCollarGeo = makeLatheProfile([
    [0, 0],
    [0.074 * S, 0],
    [0.088 * S, 0.022 * S],
    [0.074 * S, 0.044 * S],
    [0, 0.044 * S]
  ], latheSeg);
  const midCollar = makeMesh('chandelier_mid_collar', midCollarGeo, matDark);
  midCollar.position.set(0, L.hubY + L.hubH + L.columnH * 0.42, 0);
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  // Front Ex Libris brass crest medallion + circular canvas decal
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.048 * S, 0.044 * S], [0.048 * S, 0.044 * S],
      [0.054 * S, 0], [0.036 * S, -0.048 * S],
      [0, -0.062 * S], [-0.036 * S, -0.048 * S], [-0.054 * S, 0]
    ],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const crestMesh = markNamedPart(makeMesh('chandelier_crest_plaque', crestGeo, matDark));
  crestMesh.position.set(0, L.hubY + L.hubH * 0.52, L.rHub - 0.004 * S);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_chand_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6BE5A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF5E0';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.34);
    ctx2d.quadraticCurveTo(w * 0.38, h * 0.28, w * 0.50, h * 0.38);
    ctx2d.quadraticCurveTo(w * 0.62, h * 0.28, w * 0.76, h * 0.34);
    ctx2d.lineTo(w * 0.76, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.62, h * 0.56, w * 0.50, h * 0.66);
    ctx2d.quadraticCurveTo(w * 0.38, h * 0.56, w * 0.24, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E6BE5A';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EX LIBRIS', w * 0.5, h * 0.78, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.24 });

  mountSurfaceDecal('chandelier_crest_decal', crestMesh, matCrestDecal, [0.072 * S, 0.072 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Upper Crown Hub, Interlocking Suspension Chain & Ceiling Canopy Rose
  const crownGeo = makeLatheProfile([
    [0, L.crownY - 0.012 * S],
    [0.064 * S, L.crownY],
    [0.105 * S, L.crownY + L.crownH * 0.42],
    [0.082 * S, L.crownY + L.crownH * 0.74],
    [0.036 * S, L.crownY + L.crownH + 0.012 * S],
    [0, L.crownY + L.crownH + 0.012 * S]
  ], latheSeg);
  const crownMesh = markNamedPart(makeMesh('chandelier_upper_crown', crownGeo, matMetal));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const linkPitch = 0.056 * S;
  const linkCount = Math.max(4, Math.ceil((L.chainH + 0.02 * S) / linkPitch));
  const linkStep = L.chainH / linkCount;
  const linkGeo = new THREE.TorusGeometry(0.024 * S, 0.0085 * S, 6, 12);
  for (let i = 0; i <= linkCount; i++) {
    const link = makeMesh(`chandelier_chain_link_${i + 1}`, linkGeo, matDark);
    link.scale.set(0.76, 1.38, 1.0);
    link.position.set(0, L.chainStartY + i * linkStep, 0);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    animGroup.add(link);
  }
  linkGeo.dispose();

  const canopyGeo = makeLatheProfile([
    [0, L.canopyY - 0.015 * S],
    [0.042 * S, L.canopyY],
    [0.095 * S, L.canopyY + L.canopyH * 0.35],
    [L.rCanopy * 0.88, L.canopyY + L.canopyH * 0.68],
    [L.rCanopy, L.canopyY + L.canopyH * 0.88],
    [L.rCanopy * 0.94, L.totalH],
    [0, L.totalH]
  ], latheSeg);
  const canopyMesh = markNamedPart(makeMesh('chandelier_ceiling_canopy', canopyGeo, matMetal));
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let rIdx = 0; rIdx < 4; rIdx++) {
    const rAng = (rIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rivet = makeMesh(`chandelier_canopy_rivet_${rIdx + 1}`, rivetGeo, matDark);
    rivet.position.set(Math.cos(rAng) * L.rCanopy * 0.78, L.canopyY + L.canopyH * 0.76, Math.sin(rAng) * L.rCanopy * 0.78);
    animGroup.add(rivet);
  }

  // 3. Shared Geometries for Candle Arms, Bobeches, Wax Candles, Flames, Double-Wall Shades & Crystal Drops
  const bobecheGeo = makeLatheProfile([
    [0, -0.025 * S],
    [0.028 * S, -0.014 * S],
    [0.072 * S, 0.008 * S],
    [0.082 * S, 0.028 * S],
    [0.068 * S, 0.032 * S],
    [0.044 * S, 0.014 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10));

  const candleGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle, 0],
    [L.rCandle * 0.96, L.candleH * 0.82],
    [L.rCandle * 1.12, L.candleH * 0.92],
    [L.rCandle * 0.86, L.candleH],
    [0, L.candleH - 0.008 * S]
  ], lodSeg(12, 8));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.85, 0.014 * S],
    [L.rFlame, 0.032 * S],
    [L.rFlame * 0.55, 0.058 * S],
    [0, 0.082 * S]
  ], lodSeg(10, 8));

  const shadeGeo = makeLatheProfile([
    [0, 0.008 * S],
    [0.048 * S, 0.010 * S],
    [0.078 * S, 0.075 * S],
    [0.086 * S, 0.165 * S],
    [0.098 * S, 0.245 * S],
    [0.092 * S, 0.252 * S],
    [0.080 * S, 0.165 * S],
    [0.070 * S, 0.078 * S],
    [0.040 * S, 0.020 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const armTips = [];

  for (let i = 0; i < L.armCount; i++) {
    const ang = (i / L.armCount) * Math.PI * 2 + Math.PI / L.armCount;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);

    const armPts = [
      [cx * (L.rHub - 0.025 * S), L.hubY + L.hubH * 0.52, cz * (L.rHub - 0.025 * S)],
      [cx * (L.rArmSpan * 0.42), L.hubY + 0.02 * S, cz * (L.rArmSpan * 0.42)],
      [cx * (L.rArmSpan * 0.78), L.hubY + 0.035 * S, cz * (L.rArmSpan * 0.78)],
      [cx * L.rArmSpan, L.armTipY - 0.08 * S, cz * L.rArmSpan],
      [cx * L.rArmSpan, L.armTipY + 0.01 * S, cz * L.rArmSpan]
    ];
    const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.018 * S, 0.015 * S, 0.016 * S, 0.020 * S], {
      tubularSeg: lodSeg(14, 10), radialSeg: 7, profile: 'round'
    });
    const armMesh = makeMesh(`chandelier_arm_${i + 1}`, armGeo, matMetal);
    animGroup.add(armMesh);
    armGeo.dispose();

    const bracePts = [
      [cx * 0.052 * S, L.hubY + L.hubH + L.columnH * 0.44, cz * 0.052 * S],
      [cx * (L.rArmSpan * 0.36), L.hubY + L.hubH + L.columnH * 0.28, cz * (L.rArmSpan * 0.36)],
      [cx * (L.rArmSpan * 0.64), L.hubY + 0.14 * S, cz * (L.rArmSpan * 0.64)],
      [cx * (L.rArmSpan * 0.74), L.hubY + 0.032 * S, cz * (L.rArmSpan * 0.74)]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.012 * S, 0.010 * S, 0.009 * S, 0.011 * S], {
      tubularSeg: lodSeg(10, 8), radialSeg: 6, profile: 'round'
    });
    const braceMesh = makeMesh(`chandelier_brace_${i + 1}`, braceGeo, matDark);
    animGroup.add(braceMesh);
    braceGeo.dispose();

    const tipX = cx * L.rArmSpan;
    const tipZ = cz * L.rArmSpan;
    armTips.push([tipX, L.armTipY, tipZ]);

    const bobeche = makeMesh(`chandelier_bobeche_${i + 1}`, bobecheGeo, matMetal);
    bobeche.position.set(tipX, L.armTipY, tipZ);
    animGroup.add(bobeche);

    const candle = makeMesh(`chandelier_candle_${i + 1}`, candleGeo, matWax);
    candle.position.set(tipX, L.armTipY + 0.008 * S, tipZ);
    animGroup.add(candle);

    const flame = makeMesh(`chandelier_flame_${i + 1}`, flameGeo, matFlame, false);
    flame.position.set(tipX, L.armTipY + L.candleH + 0.006 * S, tipZ);
    animGroup.add(flame);

    const shade = makeMesh(`chandelier_shade_${i + 1}`, shadeGeo, matGlass, false);
    shade.position.set(tipX, L.armTipY + 0.008 * S, tipZ);
    animGroup.add(shade);

    const dropY = L.armTipY - 0.095 * S;
    makeStrutBetween(
      `chandelier_drop_pin_${i + 1}`,
      [tipX, L.armTipY - 0.012 * S, tipZ],
      [tipX, dropY + 0.015 * S, tipZ],
      0.005 * S, matDark, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );
    const crystal = makeMesh(`chandelier_crystal_drop_${i + 1}`, crystalGeo, matGlass, false);
    crystal.scale.set(0.82, 1.55, 0.82);
    crystal.position.set(tipX, dropY, tipZ);
    animGroup.add(crystal);
  }
  bobecheGeo.dispose();
  candleGeo.dispose();
  flameGeo.dispose();
  shadeGeo.dispose();

  // 4. Optional Upper Gallery Ring, Crystal Festoon Swags & Crown Spires
  if (hasUpperTier) {
    const ringPts = [];
    const ringSegs = lodSeg(24, 16);
    const ringY = L.hubY + 0.095 * S;
    for (let r = 0; r < ringSegs; r++) {
      const a = (r / ringSegs) * Math.PI * 2;
      ringPts.push([Math.cos(a) * L.rRing, ringY, Math.sin(a) * L.rRing]);
    }
    const ringGeo = makeTaperedTube(ringPts, 0.017 * S, {
      tubularSeg: ringSegs, radialSeg: 8, closed: true, profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0]
    });
    const ringMesh = markNamedPart(makeMesh('chandelier_gallery_ring', ringGeo, matDark));
    animGroup.add(ringMesh);
    ringGeo.dispose();

    for (let i = 0; i < L.armCount; i++) {
      const ang = (i / L.armCount) * Math.PI * 2 + Math.PI / L.armCount;
      const rivet = makeMesh(`chandelier_ring_rivet_${i + 1}`, rivetGeo, matMetal);
      rivet.position.set(Math.cos(ang) * (L.rRing + 0.018 * S), ringY, Math.sin(ang) * (L.rRing + 0.018 * S));
      animGroup.add(rivet);

      const pA = armTips[i];
      const pB = armTips[(i + 1) % L.armCount];
      const midX = (pA[0] + pB[0]) * 0.5 * 0.92;
      const midZ = (pA[2] + pB[2]) * 0.5 * 0.92;
      const swagPts = [
        [pA[0] * 0.96, pA[1] - 0.012 * S, pA[2] * 0.96],
        [pA[0] * 0.72 + pB[0] * 0.28, pA[1] - 0.085 * S, pA[2] * 0.72 + pB[2] * 0.28],
        [midX, pA[1] - 0.115 * S, midZ],
        [pA[0] * 0.28 + pB[0] * 0.72, pA[1] - 0.085 * S, pA[2] * 0.28 + pB[2] * 0.72],
        [pB[0] * 0.96, pB[1] - 0.012 * S, pB[2] * 0.96]
      ];
      const swagGeo = makeTaperedTube(swagPts, 0.008 * S, { tubularSeg: 10, radialSeg: 6 });
      const swagMesh = makeMesh(`chandelier_crystal_swag_${i + 1}`, swagGeo, matGlass, false);
      animGroup.add(swagMesh);
      swagGeo.dispose();
    }

    for (let sIdx = 0; sIdx < 4; sIdx++) {
      const sAng = (sIdx / 4) * Math.PI * 2;
      const sx = Math.cos(sAng);
      const sz = Math.sin(sAng);
      const spirePts = [
        [sx * 0.068 * S, L.crownY + L.crownH * 0.35, sz * 0.068 * S],
        [sx * 0.175 * S, L.crownY + L.crownH * 0.55, sz * 0.175 * S],
        [sx * 0.195 * S, L.crownY + L.crownH * 1.15, sz * 0.195 * S]
      ];
      const spireGeo = makeTaperedTube(spirePts, [0.012 * S, 0.010 * S, 0.008 * S], { tubularSeg: 8, radialSeg: 6 });
      const spireMesh = makeMesh(`chandelier_crown_spire_${sIdx + 1}`, spireGeo, matMetal);
      animGroup.add(spireMesh);
      spireGeo.dispose();

      const crownCrystal = makeMesh(`chandelier_crown_crystal_${sIdx + 1}`, crystalGeo, matGlass, false);
      crownCrystal.scale.set(0.75, 1.35, 0.75);
      crownCrystal.position.set(sx * 0.195 * S, L.crownY + L.crownH * 1.24, sz * 0.195 * S);
      animGroup.add(crownCrystal);
    }
  }

  rivetGeo.dispose();
  crystalGeo.dispose();

  // 5. Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.hubY + L.hubH * 0.55, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_chandelier_body',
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