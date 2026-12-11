// Asset: cursed_antique_mirror | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing Gothic Cheval Cursed Antique Mirror with tilting mirror frame (mirror_pivot),
// sliding reliquary drawer (drawer_base_pivot), optional wrought-iron candle sconces, and spectral apparition face.

export const meta = {
  id: 'cursed_antique_mirror',
  name: 'Cursed Antique Mirror',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_drawer', 'tilting_mirror', 'arcane_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'mirror', 'cursed', 'antique', 'gothic', 'arcane', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the sliding pedestal reliquary drawer for cursed talismans, keys, or relics',
    top_stack: 'Top shelf of the pedestal plinth in front of the mirror for candles or ritual offerings',
    slot_1: 'Left candle sconce tip mount for custom spell flame or status VFX',
    slot_2: 'Right candle sconce tip mount for custom spell flame or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_ebony',
      options: ['gilded_ebony', 'blood_mahogany', 'tarnished_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mirrorHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.88,
      min: 1.52,
      max: 2.24,
      step: 0.06
    },
    hasCandleSconces: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gilded Ebony Cheval Mirror',
      values: { colorway: 'gilded_ebony', accentColor: '', mirrorHeight: 1.88, hasCandleSconces: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Looking-Glass',
      values: { colorway: 'tarnished_crypt', accentColor: '', mirrorHeight: 1.54, hasCandleSconces: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Blood-Mahogany Portal',
      values: { colorway: 'blood_mahogany', accentColor: '', mirrorHeight: 2.20, hasCandleSconces: true, openAmount: 0.7, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Awakened Spectral Mirror',
      values: { colorway: 'gilded_ebony', accentColor: '#00E5FF', mirrorHeight: 1.94, hasCandleSconces: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Minimalist Reliquary',
      values: { colorway: 'blood_mahogany', accentColor: '#FF3B6B', mirrorHeight: 2.12, hasCandleSconces: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'cursed_ritual_altar',
    'antique_velvet_stool',
    'arcane_containment_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_ebony', 'blood_mahogany', 'tarnished_crypt'], 'gilded_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mirrorHeight = clamp(options.mirrorHeight, 1.52, 2.24, 1.88);
  const hasCandleSconces = options.hasCandleSconces !== undefined ? Boolean(options.hasCandleSconces) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, mirrorHeight, hasCandleSconces, openAmount, nightMode, scale: scaleVal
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
    gilded_ebony:    { wood: '#3A2E2B', woodDark: '#261E1D', brass: '#D4A24C', iron: '#383F4A', velvet: '#6B1F33', curse: '#9B4DFF', glass: '#5F778A' },
    blood_mahogany:  { wood: '#5E2822', woodDark: '#3E1915', brass: '#DFAC54', iron: '#353942', velvet: '#4A1828', curse: '#FF3B6B', glass: '#6C7382' },
    tarnished_crypt: { wood: '#484540', woodDark: '#2F2E2B', brass: '#9E9B84', iron: '#2F3640', velvet: '#273847', curse: '#00E5FF', glass: '#6A8B8E' }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_ebony;
  const curseHex = resolveHex(accentColor, pal.curse);

  const S = scaleVal;
  const totalH = mirrorHeight * S;
  const footH = 0.068 * S;
  const plinthW = 0.86 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.44 * S;
  const plinthBotY = footH;
  const plinthTopY = footH + plinthH;
  const corniceW = plinthW + 0.060 * S;
  const corniceD = plinthD + 0.052 * S;
  const corniceH = 0.044 * S;
  const deckY = plinthTopY + corniceH;

  const drawerW = plinthW - 0.124 * S;
  const drawerH = plinthH - 0.124 * S;
  const drawerD = plinthD * 0.70;
  const drawerSlideMax = 0.22 * S;

  const pillarX = plinthW * 0.5 - 0.046 * S;
  const mirrorH = (totalH - deckY) * 0.78;
  const mirrorHalfH = mirrorH * 0.5;
  const mirrorOuterW = (pillarX - 0.058 * S) * 2;
  const mirrorInnerW = mirrorOuterW - 0.136 * S;
  const mirrorInnerH = mirrorH - 0.148 * S;
  const frameD = 0.066 * S;
  const trunnionY = deckY + mirrorHalfH + 0.105 * S;
  const pillarTopY = trunnionY + 0.24 * S;
  const rPillar = 0.036 * S;
  const rFinial = 0.028 * S;

  const L = strictLayout({
    S, totalH, footH, plinthW, plinthH, plinthD, plinthBotY, plinthTopY,
    corniceW, corniceD, corniceH, deckY,
    drawerW, drawerH, drawerD, drawerSlideMax,
    pillarX, mirrorH, mirrorHalfH, mirrorOuterW, mirrorInnerW, mirrorInnerH,
    frameD, trunnionY, pillarTopY, rPillar, rFinial,
    hasCandleSconces
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_mirror_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_mirror_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_mirror_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_mirror_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_mirror_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_mirror_wax', 'primary_surface', {
    color: '#EDE0C8', roughness: 0.58, metalness: 0.01
  });
  const matGlass = makeMat('mat_mirror_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.42, hdrMetalness: 0.78,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
    renderOrder: 4
  });
  const matCurseGem = makeMat('mat_mirror_curse_gem', 'emissive_core', {
    color: curseHex, roughness: 0.12, metalness: 0.15,
    emissive: curseHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: curseHex, dayEmissiveIntensity: 0.22,
    nightEmissive: curseHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_mirror_flame', 'emissive_core', {
    color: '#FFBE55', roughness: 0.18, metalness: 0.0,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.65 : 0.65,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.65,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.65
  });

  const matMirrorFace = makeCanvasDecal('mat_mirror_spectral_face', (ctx2d, w, h) => {
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.44, w * 0.05, w * 0.5, h * 0.5, w * 0.68);
    grad.addColorStop(0, '#2C3846');
    grad.addColorStop(0.55, '#19212B');
    grad.addColorStop(1, '#0E1319');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(180, 210, 235, 0.14)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    // Subtle spectral hooded silhouette inside mirror
    ctx2d.fillStyle = 'rgba(12, 16, 24, 0.72)';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.36, w * 0.15, h * 0.13, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.92);
    ctx2d.quadraticCurveTo(w * 0.30, h * 0.50, w * 0.5, h * 0.44);
    ctx2d.quadraticCurveTo(w * 0.70, h * 0.50, w * 0.76, h * 0.92);
    ctx2d.closePath();
    ctx2d.fill();

    // Twin spectral eyes
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.435, h * 0.355, 11, 5, -0.12, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.565, h * 0.355, 11, 5, 0.12, 0, Math.PI * 2);
    ctx2d.fill();

    // Spiderweb fracture lines from upper-right impact
    const cx = w * 0.74;
    const cy = h * 0.24;
    ctx2d.strokeStyle = 'rgba(215, 235, 250, 0.42)';
    ctx2d.lineWidth = 2;
    const rays = [[-0.95, 0.22], [-0.72, 0.65], [-0.30, 0.92], [0.28, 0.80], [0.65, -0.35], [-0.62, -0.58]];
    for (const [dx, dy] of rays) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + dx * w * 0.32, cy + dy * h * 0.26);
      ctx2d.stroke();
    }

    // Arcane rune inscription along bottom edge
    ctx2d.fillStyle = 'rgba(212, 162, 76, 0.55)';
    ctx2d.font = 'bold 22px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SPECULUM UMBRARUM', w * 0.5, h - 34, w - 72);
  }, {
    width: 512, height: 512,
    transparent: false,
    roughness: 0.22, metalness: 0.35,
    emissive: curseHex, emissiveIntensity: nightMode ? 0.55 : 0.06,
    dayEmissive: curseHex, dayEmissiveIntensity: 0.06,
    nightEmissive: curseHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matBackSeal = makeCanvasDecal('mat_mirror_back_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WARD VII', w * 0.5, h * 0.54, w * 0.58);
  }, {
    width: 256, height: 256,
    clipCircle: true,
    roughness: 0.38, metalness: 0.42
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_ebony;
    const cHex = rHex(applied.accentColor, p.curse);
    if (matByName.mat_mirror_wood) matByName.mat_mirror_wood.color.set(p.wood);
    if (matByName.mat_mirror_wood_dark) matByName.mat_mirror_wood_dark.color.set(p.woodDark);
    if (matByName.mat_mirror_brass) matByName.mat_mirror_brass.color.set(p.brass);
    if (matByName.mat_mirror_iron) matByName.mat_mirror_iron.color.set(p.iron);
    if (matByName.mat_mirror_velvet) matByName.mat_mirror_velvet.color.set(p.velvet);
    if (matByName.mat_mirror_glass) matByName.mat_mirror_glass.color.set(p.glass);
    if (matByName.mat_mirror_curse_gem) {
      matByName.mat_mirror_curse_gem.color.set(cHex);
      setDayEmissive(matByName.mat_mirror_curse_gem, cHex, 0.22);
      setNightEmissive(matByName.mat_mirror_curse_gem, cHex, 1.45);
    }
    if (matByName.mat_mirror_flame) {
      setDayEmissive(matByName.mat_mirror_flame, '#FF9E2C', 0.65);
      setNightEmissive(matByName.mat_mirror_flame, '#FF9E2C', 1.65);
    }
    if (matByName.mat_mirror_spectral_face) {
      setDayEmissive(matByName.mat_mirror_spectral_face, cHex, 0.06);
      setNightEmissive(matByName.mat_mirror_spectral_face, cHex, 0.55);
    }
  });

  // Helper: build pointed gothic arch 2D contour centered at y = 0
  function makeGothicArchPoints(w, h, arcSegs) {
    const hw = w * 0.5;
    const hh = h * 0.5;
    const springY = hh * 0.34;
    const pts = [[-hw, -hh], [hw, -hh], [hw, springY]];
    const n = Math.max(5, arcSegs);
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      const x = hw * Math.pow(1 - t, 0.88);
      const y = springY + (hh - springY) * Math.sin(t * Math.PI * 0.5);
      pts.push([x, y]);
    }
    for (let i = 1; i < n; i++) {
      const t = i / n;
      const x = -hw * Math.pow(t, 0.88);
      const y = springY + (hh - springY) * Math.cos(t * Math.PI * 0.5);
      pts.push([x, y]);
    }
    pts.push([-hw, springY]);
    return pts;
  }

  // ---- 1. Carved Pedestal Plinth, Splayed Claw Feet & Stepped Cornice ----
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.052 * S, L.plinthD * 0.78, 0.014 * S, { face: '+z' });
  const plinthMesh = markNamedPart(makeMesh('mirror_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.012 * S, 2, smoothVal, 0.96));
  const corniceMesh = markNamedPart(makeMesh('mirror_plinth_cornice', corniceGeo, matWoodDark));
  corniceMesh.position.set(0, L.plinthTopY + L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.058 * S, 0.016 * S], [0.044 * S, 0.036 * S],
    [0.036 * S, L.footH], [0.046 * S, L.footH + 0.016 * S], [0, L.footH + 0.016 * S]
  ], lodSeg(12, 8));
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.062 * S, 0.014 * S], [0.048 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(12, 8)));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.068 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.062 * S);
      const foot = makeMesh(`plinth_claw_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWoodDark);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const ferrule = makeMesh(`plinth_foot_ferrule_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matBrass);
      ferrule.position.set(fx, 0, fz);
      animGroup.add(ferrule);
    }
  }
  footGeo.dispose();
  ferruleGeo.dispose();

  // ---- 2. Sliding Reliquary Drawer (drawer_base_pivot, prismatic_slide) ----
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_base_pivot',
    animGroup,
    [0, L.plinthBotY + L.plinthH * 0.5, L.plinthD * 0.5 - L.drawerD * 0.5 - 0.014 * S],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerSlideMax] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('reliquary_drawer_box', drawerBoxGeo, matWoodDark));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.007 * S, 2, smoothVal));
  const drawerFront = makeMesh('reliquary_drawer_front', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, L.drawerD * 0.5 + 0.010 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.022 * S], [0.048 * S, 0.022 * S], [0.036 * S, -0.022 * S], [-0.036 * S, -0.022 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const escutcheon = makeMesh('drawer_escutcheon', escutcheonGeo, matBrass);
  escutcheon.position.set(0, 0, L.drawerD * 0.5 + 0.024 * S);
  drawerOffset.add(escutcheon);
  escutcheonGeo.dispose();

  const pullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 8, 14), matBrass);
  pullRing.position.set(0, -0.012 * S, L.drawerD * 0.5 + 0.034 * S);
  pullRing.rotation.x = 0.25;
  drawerOffset.add(pullRing);

  const velvetPadGeo = makeRoundedBox(L.drawerW - 0.044 * S, 0.018 * S, L.drawerD - 0.044 * S, 0.005 * S, 1, 2.2);
  const velvetPad = makeMesh('drawer_velvet_lining', velvetPadGeo, matVelvet);
  velvetPad.position.set(0, -L.drawerH * 0.22, 0);
  drawerOffset.add(velvetPad);
  velvetPadGeo.dispose();

  const talismanDiskGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.008 * S], [0.042 * S, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(14, 10)));
  const talismanDisk = makeMesh('drawer_cursed_talisman', talismanDiskGeo, matBrass);
  talismanDisk.position.set(-0.08 * S, -L.drawerH * 0.14, 0.01 * S);
  drawerOffset.add(talismanDisk);
  talismanDiskGeo.dispose();

  const talismanGem = makeMesh('drawer_talisman_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matCurseGem, false);
  talismanGem.position.set(-0.08 * S, -L.drawerH * 0.14 + 0.018 * S, 0.01 * S);
  drawerOffset.add(talismanGem);

  const scrollGeo = makeLatheProfile([
    [0, -0.075 * S], [0.016 * S, -0.075 * S], [0.018 * S, 0], [0.016 * S, 0.075 * S], [0, 0.075 * S]
  ], lodSeg(10, 8));
  const scrollMesh = makeMesh('drawer_cursed_scroll', scrollGeo, matWax);
  scrollMesh.rotation.z = Math.PI * 0.5;
  scrollMesh.rotation.y = 0.22;
  scrollMesh.position.set(0.095 * S, -L.drawerH * 0.12, -0.015 * S);
  drawerOffset.add(scrollMesh);
  scrollGeo.dispose();

  // ---- 3. Twin Turned Gothic Pillars, S-Braces & Trunnion Mounts ----
  const pH = L.pillarTopY - (L.deckY - 0.014 * S);
  const trunLocalY = L.trunnionY - (L.deckY - 0.014 * S);
  const pillarGeo = makeLatheProfile([
    [0, 0],
    [L.rPillar * 1.48, 0],
    [L.rPillar * 1.48, 0.045 * S],
    [L.rPillar * 1.18, 0.085 * S],
    [L.rPillar * 0.88, 0.18 * S],
    [L.rPillar * 1.04, trunLocalY - 0.10 * S],
    [L.rPillar * 1.32, trunLocalY - 0.03 * S],
    [L.rPillar * 1.32, trunLocalY + 0.03 * S],
    [L.rPillar * 0.94, trunLocalY + 0.11 * S],
    [L.rPillar * 1.15, pH - 0.08 * S],
    [L.rPillar * 0.72, pH - 0.03 * S],
    [0, pH]
  ], lodSeg(14, 10));

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFinial * 0.95, 0], [L.rFinial * 1.18, 0.032 * S],
    [L.rFinial * 0.86, 0.075 * S], [L.rFinial * 0.32, 0.125 * S], [0, 0.155 * S]
  ], lodSeg(12, 8)));

  const trunnionPinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.020 * S], [0.032 * S, 0.028 * S],
    [0.032 * S, 0.052 * S], [0.018 * S, 0.068 * S], [0.018 * S, 0.115 * S], [0, 0.115 * S]
  ], lodSeg(12, 8)));

  const candleGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.018 * S, 0.095 * S], [0.016 * S, 0.115 * S], [0, 0.115 * S]
  ], lodSeg(10, 8));
  const dripPanGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.044 * S, 0.014 * S], [0.046 * S, 0.024 * S], [0.026 * S, 0.020 * S], [0, 0.018 * S]
  ], lodSeg(12, 8)));
  const flameGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0.008 * S], [0.012 * S, 0.024 * S], [0.007 * S, 0.046 * S], [0, 0.062 * S]
  ], lodSeg(8, 6));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pillar = markNamedPart(makeMesh(`mirror_pillar_${tag}`, pillarGeo, matWood));
    pillar.position.set(sx * L.pillarX, L.deckY - 0.014 * S, 0);
    animGroup.add(pillar);

    const finial = makeMesh(`mirror_pillar_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(sx * L.pillarX, L.pillarTopY - 0.014 * S, 0);
    animGroup.add(finial);

    const pin = makeMesh(`mirror_trunnion_pin_${tag}`, trunnionPinGeo, matBrass);
    pin.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    pin.position.set(sx * (L.pillarX + 0.042 * S), L.trunnionY, 0);
    animGroup.add(pin);

    // Sculpted S-curve side brace from plinth deck to pillar
    const braceGeo = makeTaperedTube([
      [sx * (L.pillarX - 0.010 * S), L.deckY + 0.24 * S, 0],
      [sx * (L.pillarX - 0.022 * S), L.deckY + 0.14 * S, 0.08 * S],
      [sx * (L.pillarX - 0.018 * S), L.deckY + 0.05 * S, 0.14 * S],
      [sx * (L.pillarX - 0.015 * S), L.deckY - 0.010 * S, 0.155 * S]
    ], [0.014 * S, 0.017 * S, 0.019 * S, 0.021 * S], lodSeg(12, 8), lodSeg(8, 6));
    const braceF = makeMesh(`pillar_brace_front_${tag}`, braceGeo, matIron);
    animGroup.add(braceF);
    const braceB = makeMesh(`pillar_brace_back_${tag}`, braceGeo, matIron);
    braceB.scale.z = 1;
    braceB.rotation.y = Math.PI;
    braceB.position.x = sx * L.pillarX * 2 - sx * L.pillarX * 2;
    // Mirror front-to-back cleanly via separate back curve (no negative scale!)
    animGroup.remove(braceB);
    braceGeo.dispose();

    const braceBackGeo = makeTaperedTube([
      [sx * (L.pillarX - 0.010 * S), L.deckY + 0.24 * S, 0],
      [sx * (L.pillarX - 0.022 * S), L.deckY + 0.14 * S, -0.08 * S],
      [sx * (L.pillarX - 0.018 * S), L.deckY + 0.05 * S, -0.14 * S],
      [sx * (L.pillarX - 0.015 * S), L.deckY - 0.010 * S, -0.155 * S]
    ], [0.014 * S, 0.017 * S, 0.019 * S, 0.021 * S], lodSeg(12, 8), lodSeg(8, 6));
    const braceBack = makeMesh(`pillar_brace_back_${tag}`, braceBackGeo, matIron);
    animGroup.add(braceBack);
    braceBackGeo.dispose();

    if (L.hasCandleSconces) {
      const sconceY = L.trunnionY + 0.095 * S;
      const sconceTipX = sx * (L.pillarX + 0.165 * S);
      const sconceTipY = sconceY + 0.045 * S;
      const sconceTipZ = 0.075 * S;

      const armGeo = makeTaperedTube([
        [sx * (L.pillarX - 0.008 * S), sconceY, 0],
        [sx * (L.pillarX + 0.085 * S), sconceY - 0.045 * S, 0.032 * S],
        [sx * (L.pillarX + 0.145 * S), sconceY - 0.010 * S, 0.062 * S],
        [sconceTipX, sconceTipY, sconceTipZ]
      ], [0.014 * S, 0.011 * S, 0.010 * S, 0.012 * S], lodSeg(12, 8), lodSeg(8, 6));
      const armMesh = markNamedPart(makeMesh(`sconce_arm_${tag}`, armGeo, matIron));
      animGroup.add(armMesh);
      armGeo.dispose();

      const pan = makeMesh(`sconce_drip_pan_${tag}`, dripPanGeo, matBrass);
      pan.position.set(sconceTipX, sconceTipY - 0.008 * S, sconceTipZ);
      animGroup.add(pan);

      const candleScaleY = sx > 0 ? 1.0 : 0.84;
      const candle = makeMesh(`sconce_candle_${tag}`, candleGeo, matWax);
      candle.position.set(sconceTipX, sconceTipY + 0.008 * S, sconceTipZ);
      candle.scale.set(1, candleScaleY, 1);
      animGroup.add(candle);

      const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
      flame.position.set(sconceTipX, sconceTipY + 0.008 * S + 0.115 * S * candleScaleY, sconceTipZ);
      animGroup.add(flame);

      addSocket(sx > 0 ? 'slot_1' : 'slot_2', animGroup, [sconceTipX, sconceTipY + 0.008 * S + 0.115 * S * candleScaleY + 0.03 * S, sconceTipZ], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
      });
    }
  }
  pillarGeo.dispose();
  finialGeo.dispose();
  trunnionPinGeo.dispose();
  candleGeo.dispose();
  dripPanGeo.dispose();
  flameGeo.dispose();

  // ---- 4. Tilting Ornate Gothic Arched Mirror Frame (mirror_pivot) ----
  const mirrorPivot = markNamedPart(mountPivotAtLocal('mirror_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'mirror_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 18] },
    defaultOpenRatio: openAmount
  }));
  const mirrorOffset = makeOffsetGroup(mirrorPivot, 'mirror_tilt_offset', {
    rot: [-openAmount * 0.22, 0, 0]
  });

  const outerArchPts = makeGothicArchPoints(L.mirrorOuterW, L.mirrorH, lodSeg(8, 6));
  const innerArchPts = makeGothicArchPoints(L.mirrorInnerW, L.mirrorInnerH, lodSeg(8, 6));
  const trimOuterPts = makeGothicArchPoints(L.mirrorInnerW + 0.048 * S, L.mirrorInnerH + 0.048 * S, lodSeg(8, 6));
  const glassArchPts = makeGothicArchPoints(L.mirrorInnerW + 0.016 * S, L.mirrorInnerH + 0.016 * S, lodSeg(8, 6));

  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerArchPts, L.frameD, 0.012 * S, {
    axis: 'z',
    bevelSegments: 2,
    holes: [innerArchPts]
  }));
  const frameMesh = markNamedPart(makeMesh('mirror_gothic_frame', frameGeo, matWood));
  mirrorOffset.add(frameMesh);
  frameGeo.dispose();

  const innerTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trimOuterPts, 0.018 * S, 0.005 * S, {
    axis: 'z',
    bevelSegments: 1,
    holes: [innerArchPts]
  }));
  const innerTrim = makeMesh('mirror_gilded_bezel', innerTrimGeo, matBrass);
  innerTrim.position.set(0, 0, L.frameD * 0.44);
  mirrorOffset.add(innerTrim);
  innerTrimGeo.dispose();

  // Rear solid wood backing panel (rich back_34 view)
  const backPanelGeo = makeBeveledExtrude(glassArchPts, 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
  const backPanel = markNamedPart(makeMesh('mirror_back_panel', backPanelGeo, matWoodDark));
  backPanel.position.set(0, 0, -L.frameD * 0.22);
  mirrorOffset.add(backPanel);
  backPanelGeo.dispose();

  // Rear wrought-iron X-straps & brass containment seal decal on back_34
  const strapLen = Math.hypot(L.mirrorInnerW * 0.72, L.mirrorInnerH * 0.56);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, strapLen, 0.012 * S, 0.004 * S, 1, 2.5));
  const strapAng = Math.atan2(L.mirrorInnerW * 0.72, L.mirrorInnerH * 0.56);
  for (const [idx, sgn] of [[1, -1], [2, 1]]) {
    const strap = makeMesh(`mirror_rear_brace_${idx}`, strapGeo, matIron);
    strap.position.set(0, -0.05 * S, -L.frameD * 0.40 - (idx === 2 ? 0.008 * S : 0));
    strap.rotation.z = sgn * strapAng;
    mirrorOffset.add(strap);
  }
  strapGeo.dispose();

  mountSurfaceDecal('mirror_rear_ward_seal', backPanel, matBackSeal, [0.22 * S, 0.22 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.05 * S],
    surfaceOffset: 0.018 * S,
    parent: mirrorOffset
  });

  // Opaque spectral obsidian plate behind smoked mirror glass
  const spectralPlateGeo = makeRoundedBox(L.mirrorInnerW * 0.96, L.mirrorInnerH * 0.64, 0.010 * S, 0.003 * S, 1, 2.2);
  const spectralPlate = makeMesh('mirror_spectral_backing', spectralPlateGeo, matWoodDark);
  spectralPlate.position.set(0, -L.mirrorInnerH * 0.16, 0.002 * S);
  mirrorOffset.add(spectralPlate);
  spectralPlateGeo.dispose();

  mountSurfaceDecal('mirror_spectral_apparition', spectralPlate, matMirrorFace, [L.mirrorInnerW * 0.94, L.mirrorInnerH * 0.62], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: mirrorOffset
  });

  // Smoked silvered mirror glass pane in front of spectral decal
  const glassPaneGeo = makeBeveledExtrude(glassArchPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  const glassPane = markNamedPart(makeMesh('mirror_silvered_glass', glassPaneGeo, matGlass, false));
  glassPane.position.set(0, 0, 0.018 * S);
  mirrorOffset.add(glassPane);
  glassPaneGeo.dispose();

  // ---- 5. Ornate Gothic Crown Crest, Cursed Soulstone & Asymmetric Sealing Talisman ----
  const crownY = L.mirrorHalfH + 0.010 * S;
  const crestPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, -0.03 * S], [0.14 * S, -0.03 * S], [0.10 * S, 0.065 * S],
    [0, 0.165 * S], [-0.10 * S, 0.065 * S]
  ], 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const crestPlate = markNamedPart(makeMesh('mirror_crown_crest', crestPlateGeo, matBrass));
  crestPlate.position.set(0, crownY, 0.012 * S);
  mirrorOffset.add(crestPlate);
  crestPlateGeo.dispose();

  const soulstone = markNamedPart(makeMesh('mirror_cursed_soulstone', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0))), matCurseGem, false));
  soulstone.scale.set(0.86, 1.24, 0.72);
  soulstone.position.set(0, crownY + 0.056 * S, 0.040 * S);
  mirrorOffset.add(soulstone);

  for (const sx of [-1, 1]) {
    const scrollGeoA = makeTaperedTube([
      [sx * 0.065 * S, crownY + 0.025 * S, 0.022 * S],
      [sx * 0.165 * S, crownY + 0.065 * S, 0.024 * S],
      [sx * 0.235 * S, crownY + 0.010 * S, 0.018 * S],
      [sx * 0.205 * S, crownY - 0.052 * S, 0.016 * S]
    ], [0.018 * S, 0.015 * S, 0.012 * S, 0.008 * S], lodSeg(12, 8), lodSeg(8, 6));
    const scrollA = makeMesh(`mirror_crown_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeoA, matBrass);
    mirrorOffset.add(scrollA);
    scrollGeoA.dispose();

    const cornerRosette = makeMesh(`mirror_lower_rosette_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.024 * S, 10, 8), matBrass);
    cornerRosette.position.set(sx * (L.mirrorOuterW * 0.5 - 0.032 * S), -L.mirrorHalfH + 0.034 * S, L.frameD * 0.48);
    mirrorOffset.add(cornerRosette);
  }

  // Hero asymmetry: draped wax-sealed curse parchment on upper-right frame shoulder
  const sealTagGeo = makeRoundedBox(0.062 * S, 0.145 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const sealTag = makeMesh('mirror_curse_parchment', sealTagGeo, matWax);
  sealTag.position.set(L.mirrorOuterW * 0.36, L.mirrorHalfH * 0.52, L.frameD * 0.56);
  sealTag.rotation.set(0.04, 0, -0.14);
  mirrorOffset.add(sealTag);
  sealTagGeo.dispose();

  const waxSeal = makeMesh('mirror_wax_seal_stamp', new THREE.CylinderGeometry(0.018 * S, 0.019 * S, 0.010 * S, 10), matVelvet);
  waxSeal.rotation.x = Math.PI * 0.5;
  waxSeal.position.set(L.mirrorOuterW * 0.36 + 0.006 * S, L.mirrorHalfH * 0.52 + 0.048 * S, L.frameD * 0.62);
  mirrorOffset.add(waxSeal);

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('interior_socket', drawerOffset, [0, 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.deckY, L.plinthD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, corniceMesh], {
    name: 'col_mirror_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([frameMesh, backPanel, crestPlate], {
    name: 'col_mirror_frame',
    type: 'box',
    parentNode: mirrorOffset,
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