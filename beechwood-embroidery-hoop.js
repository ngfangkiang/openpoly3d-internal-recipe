// Asset: beechwood_embroidery_hoop | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Double-ring beechwood embroidery hoop with split brass tension clamp, dual-sided linen embroidery decals, optional tabletop cradle stand & needlework kit.

export const meta = {
  id: 'beechwood_embroidery_hoop',
  name: 'Beechwood Embroidery Hoop',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'wall_hangable', 'crafting_prop', 'customizable_colorway'],
  sceneTags: ['crafting', 'sewing', 'embroidery', 'beechwood', 'artisan', 'cozy', 'atelier'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Top brass hanging eyelet for wall-hook display mounting',
    interior_socket: 'Center of front embroidered linen canvas for pin or charm attachment',
    top_stack: 'Tabletop base accent spot beside the hoop cradle for small notions'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_beech',
      options: ['natural_beech', 'walnut_heirloom', 'cherry_blossom']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.28,
      max: 0.60,
      step: 0.02
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasNeedleAndThread: {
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
      min: 0.6,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Beech Atelier',
      values: {
        colorway: 'natural_beech',
        accentColor: '',
        hoopDiameter: 0.42,
        hasDisplayStand: true,
        hasNeedleAndThread: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bare Hoop',
      values: {
        colorway: 'cherry_blossom',
        accentColor: '',
        hoopDiameter: 0.28,
        hasDisplayStand: false,
        hasNeedleAndThread: false,
        nightMode: false,
        scale: 0.7
      }
    },
    grand_max: {
      label: 'Grand Walnut Heirloom',
      values: {
        colorway: 'walnut_heirloom',
        accentColor: '',
        hoopDiameter: 0.60,
        hasDisplayStand: true,
        hasNeedleAndThread: true,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Warm Atelier Night',
      values: {
        colorway: 'walnut_heirloom',
        accentColor: '#FF9E2C',
        hoopDiameter: 0.46,
        hasDisplayStand: true,
        hasNeedleAndThread: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Free-Standing Blossom Hoop',
      values: {
        colorway: 'cherry_blossom',
        accentColor: '#00E5FF',
        hoopDiameter: 0.50,
        hasDisplayStand: false,
        hasNeedleAndThread: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'brass_embroidery_scissors',
    'wooden_thread_spool_rack',
    'velvet_tomato_pincushion',
    'linen_sewing_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_beech', 'walnut_heirloom', 'cherry_blossom'], 'natural_beech');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopDiameter = clamp(options.hoopDiameter, 0.28, 0.60, 0.42);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasNeedleAndThread = options.hasNeedleAndThread !== undefined ? Boolean(options.hasNeedleAndThread) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.6, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopDiameter, hasDisplayStand, hasNeedleAndThread, nightMode, scale: scaleVal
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
    natural_beech: {
      wood: '#D6A972',
      woodDark: '#B3804A',
      linen: '#F0E6D2',
      brass: '#D4A24C',
      steel: '#C4CFD9',
      floss: '#C94A5A',
      flossLeaf: '#4D8B55',
      enamel: '#2F6FD6',
      gem: '#FF9E2C',
      cork: '#9E7B56'
    },
    walnut_heirloom: {
      wood: '#7E5434',
      woodDark: '#593920',
      linen: '#E8DEC8',
      brass: '#C9963B',
      steel: '#BCC6D1',
      floss: '#2F6FD6',
      flossLeaf: '#3B7A57',
      enamel: '#8F3342',
      gem: '#FF9E2C',
      cork: '#7A5E42'
    },
    cherry_blossom: {
      wood: '#C88966',
      woodDark: '#9D6243',
      linen: '#F7EFE6',
      brass: '#DFB35C',
      steel: '#CED7E0',
      floss: '#E06B88',
      flossLeaf: '#5CA068',
      enamel: '#3B8C5A',
      gem: '#FF6FA5',
      cork: '#A68362'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_beech;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rOuter = (hoopDiameter * 0.5) * S;
  const ringThick = Math.max(0.013 * S, rOuter * 0.074);
  const hoopDepth = Math.max(0.028 * S, rOuter * 0.145);
  const rOuterIn = rOuter - ringThick * 0.96;
  const rInnerOut = rOuter - ringThick * 1.12;
  const rInnerIn = rOuter - ringThick * 2.12;
  const rFabric = rOuter - ringThick * 1.02;
  const fabricThick = 0.0055 * S;
  const gapHalfRad = 0.095;
  const gapHalfX = rOuter * Math.sin(gapHalfRad);
  const clampH = Math.max(0.036 * S, rOuter * 0.19);
  const standBaseH = 0.036 * S;
  const padH = 0.006 * S;
  const standW = rOuter * 1.18;
  const standD = Math.max(0.115 * S, hoopDepth * 3.4);
  const hoopCenterY = hasDisplayStand ? (padH + standBaseH + rOuter - 0.014 * S) : rOuter;
  const hoopTiltX = hasDisplayStand ? -0.21 : 0.0;
  const rKnob = Math.max(0.015 * S, clampH * 0.40);
  const rSpool = Math.max(0.022 * S, rOuter * 0.115);
  const spoolH = Math.max(0.056 * S, rOuter * 0.30);

  const L = strictLayout({
    S, rOuter, ringThick, hoopDepth, rOuterIn, rInnerOut, rInnerIn, rFabric,
    fabricThick, gapHalfRad, gapHalfX, clampH, standBaseH, padH, standW, standD,
    hoopCenterY, hoopTiltX, rKnob, rSpool, spoolH, hasDisplayStand, hasNeedleAndThread
  });

  const matWood = makeMat('mat_beech_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_beech_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matLinen = makeMat('mat_linen_fabric', 'cloth_accent', {
    color: pal.linen,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_needle_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matFloss = makeMat('mat_embroidery_floss', 'cloth_accent', {
    color: pal.floss,
    roughness: 0.64,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matEnamel = makeMat('mat_minder_enamel', 'secondary_trim', {
    color: pal.enamel,
    roughness: 0.36,
    metalness: 0.08
  });
  const matCork = makeMat('mat_stand_cork', 'secondary_trim', {
    color: pal.cork,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matGem = makeMat('mat_atelier_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_beech;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_beech_wood) matByName.mat_beech_wood.color.set(p.wood);
    if (matByName.mat_beech_dark) matByName.mat_beech_dark.color.set(p.woodDark);
    if (matByName.mat_linen_fabric) matByName.mat_linen_fabric.color.set(p.linen);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_needle_steel) matByName.mat_needle_steel.color.set(p.steel);
    if (matByName.mat_embroidery_floss) matByName.mat_embroidery_floss.color.set(p.floss);
    if (matByName.mat_minder_enamel) matByName.mat_minder_enamel.color.set(p.enamel);
    if (matByName.mat_stand_cork) matByName.mat_stand_cork.color.set(p.cork);
    if (matByName.mat_atelier_gem) {
      matByName.mat_atelier_gem.color.set(gHex);
      setDayEmissive(matByName.mat_atelier_gem, gHex, 0.14);
      setNightEmissive(matByName.mat_atelier_gem, gHex, 1.35);
    }
  });

  // ---- Primary Hoop Pivot (Zeroed Rest Pose) ----
  const hoopPivot = markNamedPart(mountPivotAtLocal('hoop_pivot', animGroup, [0, L.hoopCenterY, 0], {
    role: 'display_hoop',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 10] }
  }));
  const hoopOffset = makeOffsetGroup(hoopPivot, 'hoop_tilt_offset', { rot: [L.hoopTiltX, 0, 0] });

  // 1. Inner Beechwood Ring (Watertight Closed-Loop Lathe Profile)
  const halfD = L.hoopDepth * 0.47;
  const bevelR = 0.0024 * S;
  const innerRingGeo = makeLatheProfile([
    [L.rInnerIn + bevelR, -halfD],
    [L.rInnerOut - bevelR, -halfD],
    [L.rInnerOut, -halfD + bevelR],
    [L.rInnerOut, halfD - bevelR],
    [L.rInnerOut - bevelR, halfD],
    [L.rInnerIn + bevelR, halfD],
    [L.rInnerIn, halfD - bevelR],
    [L.rInnerIn, -halfD + bevelR],
    [L.rInnerIn + bevelR, -halfD]
  ], lodSeg(48, 24));
  const innerRingMesh = markNamedPart(makeMesh('hoop_inner_ring', innerRingGeo, matWoodDark));
  innerRingMesh.rotation.x = Math.PI * 0.5;
  hoopOffset.add(innerRingMesh);
  innerRingGeo.dispose();

  // 2. Outer Split Beechwood Ring (C-Contour Beveled Extrude with 12 o'clock Clamp Gap)
  const arcSegs = lodSeg(44, 22);
  const startAng = Math.PI * 0.5 + L.gapHalfRad;
  const endAng = Math.PI * 2.5 - L.gapHalfRad;
  const outerPts = [];
  for (let i = 0; i <= arcSegs; i++) {
    const a = startAng + (endAng - startAng) * (i / arcSegs);
    outerPts.push([Math.cos(a) * L.rOuter, Math.sin(a) * L.rOuter]);
  }
  for (let i = arcSegs; i >= 0; i--) {
    const a = startAng + (endAng - startAng) * (i / arcSegs);
    outerPts.push([Math.cos(a) * L.rOuterIn, Math.sin(a) * L.rOuterIn]);
  }
  const outerRingGeo = makeBeveledExtrude(outerPts, L.hoopDepth, 0.0028 * S, {
    axis: 'z',
    bevelSegments: 2,
    smoothBevel: true
  });
  const outerRingMesh = markNamedPart(makeMesh('hoop_outer_ring', outerRingGeo, matWood));
  hoopOffset.add(outerRingMesh);
  outerRingGeo.dispose();

  // Subtle decorative brass dowel pins flanking 6 o'clock wooden lap-joint
  const pinGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, L.hoopDepth + 0.005 * S, 8);
  for (const [tag, ang] of [['l', -Math.PI * 0.5 + 0.06], ['r', -Math.PI * 0.5 - 0.06]]) {
    const pin = makeMesh(`hoop_wood_join_pin_${tag}`, pinGeo, matBrass);
    pin.rotation.x = Math.PI * 0.5;
    pin.position.set(Math.cos(ang) * (L.rOuter - L.ringThick * 0.48), Math.sin(ang) * (L.rOuter - L.ringThick * 0.48), 0);
    hoopOffset.add(pin);
  }
  pinGeo.dispose();

  // 3. Taut Stretched Linen Fabric Drum (Front + Back)
  const fabricGeo = makeLatheProfile([
    [0, -L.fabricThick * 0.5],
    [L.rFabric, -L.fabricThick * 0.5],
    [L.rFabric, L.fabricThick * 0.5],
    [0, L.fabricThick * 0.5]
  ], lodSeg(40, 20));
  const fabricMesh = markNamedPart(makeMesh('hoop_fabric_drum', fabricGeo, matLinen));
  fabricMesh.rotation.x = Math.PI * 0.5;
  hoopOffset.add(fabricMesh);
  fabricGeo.dispose();

  // Back-3/4 Detail: Tucked Excess Linen Ruffle Ring inside rear rim
  const rufflePts = [];
  const ruffleSegs = lodSeg(32, 16);
  for (let i = 0; i < ruffleSegs; i++) {
    const a = (i / ruffleSegs) * Math.PI * 2;
    const rWave = L.rInnerIn * (0.955 + 0.032 * Math.sin(a * 9));
    const zWave = -L.hoopDepth * 0.24 - 0.004 * S * Math.cos(a * 9);
    rufflePts.push([Math.cos(a) * rWave, Math.sin(a) * rWave, zWave]);
  }
  const ruffleGeo = makeTaperedTube(rufflePts, 0.0068 * S, lodSeg(48, 24), 8, { closed: true, profile: 'round' });
  const ruffleMesh = makeMesh('hoop_back_fabric_ruffle', ruffleGeo, matLinen);
  hoopOffset.add(ruffleMesh);
  ruffleGeo.dispose();

  // 512px Front Embroidery Botanical Wreath Decal
  const matFrontDecal = makeCanvasDecal('mat_embroidery_front', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.linen;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle woven Aida linen grid
    ctx2d.strokeStyle = 'rgba(130, 108, 82, 0.14)';
    ctx2d.lineWidth = 1;
    for (let g = 0; g < w; g += 12) {
      ctx2d.beginPath(); ctx2d.moveTo(g, 0); ctx2d.lineTo(g, h); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(0, g); ctx2d.lineTo(w, g); ctx2d.stroke();
    }

    // Running-stitch outer botanical circle
    ctx2d.strokeStyle = pal.flossLeaf;
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([12, 8]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Embroidered vine leaves around wreath
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const lx = cx + Math.cos(a) * w * 0.34;
      const ly = cy + Math.sin(a) * w * 0.34;
      ctx2d.save();
      ctx2d.translate(lx, ly);
      ctx2d.rotate(a + Math.PI * 0.35);
      ctx2d.fillStyle = pal.flossLeaf;
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, 18, 8, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2B5434';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath(); ctx2d.moveTo(-14, 0); ctx2d.lineTo(14, 0); ctx2d.stroke();
      ctx2d.restore();
    }

    // Center embroidered floral cluster (3 satin-stitch blossoms)
    const blooms = [
      [cx, cy - 18, 42, pal.floss],
      [cx - 48, cy + 32, 30, pal.enamel],
      [cx + 46, cy + 28, 32, pal.floss]
    ];
    for (const [bx, by, br, col] of blooms) {
      for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2;
        ctx2d.save();
        ctx2d.translate(bx + Math.cos(pa) * br * 0.55, by + Math.sin(pa) * br * 0.55);
        ctx2d.rotate(pa);
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.ellipse(0, 0, br * 0.48, br * 0.26, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
      }
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.beginPath();
      ctx2d.arc(bx, by, br * 0.24, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // French knot gold accents
    ctx2d.fillStyle = '#D4A24C';
    for (let k = 0; k < 10; k++) {
      const ka = (k / 10) * Math.PI * 2 + 0.25;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(ka) * w * 0.23, cy + Math.sin(ka) * w * 0.23, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { size: 512, roughness: 0.84, metalness: 0.02, clipCircle: true });

  mountSurfaceDecal('embroidery_front_decal', fabricMesh, matFrontDecal, [L.rInnerIn * 1.88, L.rInnerIn * 1.88], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0038 * S,
    parent: hoopOffset
  });

  // 256px Backside Stitching Decal (Back-3/4 Authenticity)
  const matBackDecal = makeCanvasDecal('mat_embroidery_back', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.linen;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(120, 96, 72, 0.16)';
    ctx2d.lineWidth = 1;
    for (let g = 0; g < w; g += 10) {
      ctx2d.beginPath(); ctx2d.moveTo(g, 0); ctx2d.lineTo(g, h); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(0, g); ctx2d.lineTo(w, g); ctx2d.stroke();
    }
    // Reverse jump-stitches & tie-off knots
    ctx2d.strokeStyle = pal.flossLeaf;
    ctx2d.lineWidth = 3;
    ctx2d.setLineDash([6, 7]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.strokeStyle = pal.floss;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 26, cy - 12);
    ctx2d.lineTo(cx + 22, cy + 16);
    ctx2d.moveTo(cx + 18, cy - 18);
    ctx2d.lineTo(cx - 22, cy + 18);
    ctx2d.stroke();
  }, { size: 256, roughness: 0.88, metalness: 0.0, clipCircle: true });

  mountSurfaceDecal('embroidery_back_decal', fabricMesh, matBackDecal, [L.rInnerIn * 1.84, L.rInnerIn * 1.84], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0038 * S,
    parent: hoopOffset
  });

  // ---- Secondary Massing: 12 O'Clock Brass Tension Clamp & Knurled Thumbscrew ----
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.clampH, L.hoopDepth * 0.92, 0.003 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
    const ear = makeMesh(`hoop_clamp_ear_${tag}`, earGeo, matBrass);
    ear.position.set(sgn * (L.gapHalfX + 0.003 * S), L.rOuter + L.clampH * 0.34, 0);
    hoopOffset.add(ear);

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const riv = makeMesh(`hoop_clamp_rivet_${tag}_${zTag}`, rivetGeo, matBrass);
      riv.position.set(sgn * (L.gapHalfX + 0.006 * S), L.rOuter - L.ringThick * 0.35, sz * (L.hoopDepth * 0.5 + 0.001 * S));
      hoopOffset.add(riv);
    }
  }
  earGeo.dispose();
  rivetGeo.dispose();

  // Threaded Brass Tension Rod bridging both clamp ears
  const rodHalfLen = L.gapHalfX + 0.036 * S;
  const rodProfile = [[0, -rodHalfLen], [0.0055 * S, -rodHalfLen]];
  for (let i = 0; i <= 10; i++) {
    const ry = -rodHalfLen + (2 * rodHalfLen) * (i / 10);
    rodProfile.push([i % 2 === 0 ? 0.0062 * S : 0.0048 * S, ry]);
  }
  rodProfile.push([0.0055 * S, rodHalfLen], [0, rodHalfLen]);
  const rodGeo = makeLatheProfile(rodProfile, 14);
  const rodMesh = markNamedPart(makeMesh('hoop_tension_rod', rodGeo, matBrass));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0.004 * S, L.rOuter + L.clampH * 0.56, 0);
  hoopOffset.add(rodMesh);
  rodGeo.dispose();

  // Left captive hex nut
  const nutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 6)));
  const nutMesh = makeMesh('hoop_tension_nut_l', nutGeo, matBrass);
  nutMesh.rotation.z = Math.PI * 0.5;
  nutMesh.position.set(-L.gapHalfX - 0.016 * S, L.rOuter + L.clampH * 0.56, 0);
  hoopOffset.add(nutMesh);
  nutGeo.dispose();

  // Right Rotating Knurled Brass Thumbscrew (Zeroed Pivot)
  const thumbscrewPivot = markNamedPart(mountPivotAtLocal(
    'thumbscrew_pivot',
    hoopOffset,
    [L.gapHalfX + 0.028 * S, L.rOuter + L.clampH * 0.56, 0],
    {
      role: 'tension_screw',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }
  ));
  const cogPts = makeCogPoints(12, L.rKnob, L.rKnob * 0.84, 0.45);
  const knobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.012 * S, 0.0022 * S, { axis: 'z', bevelSegments: 1 }));
  const knobMesh = makeMesh('hoop_thumbscrew_wheel', knobGeo, matBrass);
  knobMesh.rotation.y = Math.PI * 0.5;
  thumbscrewPivot.add(knobMesh);
  knobGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.58, 0], [L.rKnob * 0.52, 0.007 * S], [0, 0.009 * S]
  ], 14);
  const capMesh = makeMesh('hoop_thumbscrew_cap', capGeo, matBrass);
  capMesh.rotation.z = -Math.PI * 0.5;
  capMesh.position.set(0.005 * S, 0, 0);
  thumbscrewPivot.add(capMesh);
  capGeo.dispose();

  // Top Brass Hanging Eyelet & Collar
  const collarGeo = makeLatheProfile([
    [0, 0], [0.0085 * S, 0], [0.007 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const collarMesh = makeMesh('hoop_hang_collar', collarGeo, matBrass);
  collarMesh.position.set(0, L.rOuter + L.clampH * 0.62, 0);
  hoopOffset.add(collarMesh);
  collarGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.014 * S, 0.0032 * S, 8, 16);
  const eyeletMesh = markNamedPart(makeMesh('hoop_hang_eyelet', eyeletGeo, matBrass));
  eyeletMesh.position.set(0, L.rOuter + L.clampH * 0.62 + 0.022 * S, 0);
  hoopOffset.add(eyeletMesh);
  eyeletGeo.dispose();

  // Signature Luminous Brass Atelier Medallion Pin (Asymmetric Focal Accent + Night Glow)
  const minderX = -L.rInnerIn * 0.44;
  const minderY = L.rInnerIn * 0.42;
  const minderBezelGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.005 * S], [0.022 * S, 0.009 * S], [0, 0.008 * S]
  ], 18);
  const minderBezel = markNamedPart(makeMesh('hoop_minder_bezel', minderBezelGeo, matBrass));
  minderBezel.rotation.x = Math.PI * 0.5;
  minderBezel.position.set(minderX, minderY, L.fabricThick * 0.5 + 0.001 * S);
  hoopOffset.add(minderBezel);
  minderBezelGeo.dispose();

  const minderDiscGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.004 * S, 16);
  const minderDisc = makeMesh('hoop_minder_enamel', minderDiscGeo, matEnamel);
  minderDisc.rotation.x = Math.PI * 0.5;
  minderDisc.position.set(minderX, minderY, L.fabricThick * 0.5 + 0.008 * S);
  hoopOffset.add(minderDisc);
  minderDiscGeo.dispose();

  const minderGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const minderGem = markNamedPart(makeMesh('hoop_minder_gem', minderGemGeo, matGem, false));
  minderGem.position.set(minderX, minderY, L.fabricThick * 0.5 + 0.013 * S);
  hoopOffset.add(minderGem);
  minderGemGeo.dispose();

  // ---- Structure Toggle 1: Beechwood Tabletop Display Cradle Stand ----
  if (hasDisplayStand) {
    const baseSlabGeo = makeRoundedBox(L.standW, L.standBaseH, L.standD, 0.010 * S, 2, 2.4);
    const baseSlab = markNamedPart(makeMesh('stand_base_slab', baseSlabGeo, matWood));
    baseSlab.position.set(0, L.padH + L.standBaseH * 0.5, 0);
    animGroup.add(baseSlab);
    baseSlabGeo.dispose();

    // 4 Cork Anti-Slip Foot Pads resting flush on y = 0
    const padGeo = new THREE.CylinderGeometry(0.018 * S, 0.019 * S, L.padH, 12);
    for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
      for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
        const pad = makeMesh(`stand_cork_pad_${sxTag}_${szTag}`, padGeo, matCork);
        pad.position.set(sx * (L.standW * 0.38), L.padH * 0.5, sz * (L.standD * 0.34));
        animGroup.add(pad);
      }
    }
    padGeo.dispose();

    // Twin Front & Rear Curved Wooden Cradle Cheek Lips hugging the hoop base
    const cheekW = L.standW * 0.54;
    const cheekH = 0.044 * S;
    const cheekPts = [
      [-cheekW * 0.5, 0],
      [cheekW * 0.5, 0],
      [cheekW * 0.42, cheekH],
      [cheekW * 0.16, cheekH * 0.46],
      [-cheekW * 0.16, cheekH * 0.46],
      [-cheekW * 0.42, cheekH]
    ];
    const cheekGeo = makeBeveledExtrude(cheekPts, 0.018 * S, 0.003 * S, {
      axis: 'z',
      cornerRadius: 0.006 * S,
      bevelSegments: 2
    });
    for (const [zTag, zOff] of [['f', L.hoopDepth * 0.66 + 0.012 * S], ['b', -(L.hoopDepth * 0.66 + 0.012 * S)]]) {
      const cheek = makeMesh(`stand_cradle_cheek_${zTag}`, cheekGeo, matWoodDark);
      cheek.position.set(0, L.padH + L.standBaseH - 0.006 * S, zOff);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Front Brass Maker's Nameplate Plaque + Decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.42, L.standBaseH * 0.56, 0.008 * S, 0.002 * S, 1, 2.8));
    const plaqueMesh = markNamedPart(makeMesh('stand_brass_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.padH + L.standBaseH * 0.52, L.standD * 0.5 + 0.002 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#B88732';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F7DF99';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#3B260C';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BEECH ATELIER', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.28, metalness: 0.45 });
    mountSurfaceDecal('stand_plaque_label', plaqueMesh, matPlaqueDecal, [L.standW * 0.36, L.standBaseH * 0.42], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  // ---- Structure Toggle 2: Tapestry Needle, Trailing Floss & Wooden Spool ----
  if (hasNeedleAndThread) {
    // Polished Steel Tapestry Needle piercing the fabric at ~2 o'clock
    const needleLen = Math.max(0.095 * S, L.rOuter * 0.48);
    const rNeedle = 0.0032 * S;
    const needleGeo = makeLatheProfile([
      [0, -needleLen * 0.5],
      [rNeedle * 0.35, -needleLen * 0.32],
      [rNeedle, -needleLen * 0.08],
      [rNeedle * 1.18, needleLen * 0.38],
      [rNeedle * 0.95, needleLen * 0.5],
      [0, needleLen * 0.5]
    ], 10);
    const needleMesh = markNamedPart(makeMesh('embroidery_needle', needleGeo, matSteel));
    const needlePosX = L.rInnerIn * 0.36;
    const needlePosY = L.rInnerIn * 0.22;
    needleMesh.position.set(needlePosX, needlePosY, 0.008 * S);
    needleMesh.rotation.set(0.68, 0.32, -0.54);
    hoopOffset.add(needleMesh);
    needleGeo.dispose();

    // Flowing 3D Embroidery Floss Thread from needle eye draped over outer rim
    const threadPts = [
      [needlePosX + 0.022 * S, needlePosY + 0.032 * S, 0.036 * S],
      [L.rInnerIn * 0.72, L.rInnerIn * 0.52, 0.052 * S],
      [L.rOuter + 0.012 * S, L.rOuter * 0.38, 0.022 * S],
      [L.rOuter + 0.024 * S, -L.rOuter * 0.14, 0.014 * S],
      [L.rOuter + 0.018 * S, -L.rOuter * 0.62, 0.032 * S]
    ];
    const threadGeo = makeTaperedTube(threadPts, 0.0028 * S, 24, 6, { profile: 'round' });
    const threadMesh = markNamedPart(makeMesh('embroidery_floss_trail', threadGeo, matFloss));
    hoopOffset.add(threadMesh);
    threadGeo.dispose();

    // Side Beechwood Thread Spool resting cleanly on y = 0 (Sum-of-Radii Spaced)
    const spoolX = hasDisplayStand ? (L.standW * 0.5 + L.rSpool + 0.028 * S) : (L.rOuter * 0.68 + L.rSpool + 0.024 * S);
    const spoolZ = hasDisplayStand ? (L.standD * 0.18) : (0.042 * S);
    const spoolGeo = makeLatheProfile([
      [0, 0],
      [L.rSpool, 0],
      [L.rSpool, 0.009 * S],
      [L.rSpool * 0.48, 0.013 * S],
      [L.rSpool * 0.48, L.spoolH - 0.013 * S],
      [L.rSpool, L.spoolH - 0.009 * S],
      [L.rSpool, L.spoolH],
      [0, L.spoolH]
    ], 18);
    const spoolMesh = markNamedPart(makeMesh('thread_spool_wood', spoolGeo, matWoodDark));
    spoolMesh.position.set(spoolX, 0, spoolZ);
    animGroup.add(spoolMesh);
    spoolGeo.dispose();

    // Wound Floss Core on the Wooden Spool
    const woundGeo = makeLatheProfile([
      [0, 0.011 * S],
      [L.rSpool * 0.86, 0.011 * S],
      [L.rSpool * 0.90, L.spoolH * 0.5],
      [L.rSpool * 0.86, L.spoolH - 0.011 * S],
      [0, L.spoolH - 0.011 * S]
    ], 18);
    const woundMesh = makeMesh('thread_spool_floss', woundGeo, matFloss);
    woundMesh.position.set(spoolX, 0, spoolZ);
    animGroup.add(woundMesh);
    woundGeo.dispose();
  }

  // ---- Standard Hardware Sockets & Physics Collider ----
  addSocket('wall_mount', hoopOffset, [0, L.rOuter + L.clampH * 0.62 + 0.036 * S, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', hoopOffset, [0, 0, L.fabricThick * 0.5 + 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [-L.rOuter * 0.65, 0.002 * S, 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_embroidery_hoop',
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