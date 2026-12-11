// Asset: victorian_cipher_magnifying_evidence_kit | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'victorian_cipher_magnifying_evidence_kit',
  name: 'Victorian Cipher Magnifying Evidence Kit',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'inspectable_evidence', 'customizable_colorway'],
  sceneTags: ['detective', 'victorian', 'cipher', 'magnifying_glass', 'evidence', 'mystery', 'kit', 'tray', 'loot', 'pickup'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for equipping or displaying the Victorian evidence kit'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'ebony_silver', 'walnut_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.42,
      max: 0.60,
      step: 0.02
    },
    hasCipherWheel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaxSealAndVial: {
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
      label: 'Baker Street Evidence Kit',
      values: { colorway: 'mahogany_brass', accentColor: '', trayWidth: 0.50, hasCipherWheel: true, hasWaxSealAndVial: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Field Investigator Tray',
      values: { colorway: 'ebony_silver', accentColor: '', trayWidth: 0.42, hasCipherWheel: false, hasWaxSealAndVial: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Scotland Yard Case',
      values: { colorway: 'walnut_copper', accentColor: '', trayWidth: 0.60, hasCipherWheel: true, hasWaxSealAndVial: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'UV Luminol Cipher Kit',
      values: { colorway: 'ebony_silver', accentColor: '#00E5FF', trayWidth: 0.52, hasCipherWheel: true, hasWaxSealAndVial: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cipher Specialist Kit',
      values: { colorway: 'walnut_copper', accentColor: '#FF9E2C', trayWidth: 0.54, hasCipherWheel: true, hasWaxSealAndVial: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'victorian_brass_lantern_lamp',
    'wax_sealed_case_dossier',
    'pocket_watch_compass_relic',
    'detective_clue_corkboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'ebony_silver', 'walnut_copper'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.42, 0.60, 0.50);
  const hasCipherWheel = options.hasCipherWheel !== undefined ? Boolean(options.hasCipherWheel) : true;
  const hasWaxSealAndVial = options.hasWaxSealAndVial !== undefined ? Boolean(options.hasWaxSealAndVial) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasCipherWheel, hasWaxSealAndVial, nightMode, scale: scaleVal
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
    mahogany_brass: {
      wood: '#6B3424', velvet: '#6E1D2A', leather: '#472818',
      metal: '#D4A24C', iron: '#3A404A', paper: '#F3E5C8',
      wax: '#B52432', glow: '#FF9E2C'
    },
    ebony_silver: {
      wood: '#33363E', velvet: '#1F3A56', leather: '#2A2C34',
      metal: '#B8C4D0', iron: '#2A2F38', paper: '#EFE8D8',
      wax: '#7C2B6E', glow: '#00E5FF'
    },
    walnut_copper: {
      wood: '#7A4E2D', velvet: '#1F4D3A', leather: '#52341E',
      metal: '#C97B4B', iron: '#3D3834', paper: '#F6EBD4',
      wax: '#C93B4B', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = 0.36 * S;
  const trayH = 0.064 * S;
  const footH = 0.016 * S;
  const wallThick = 0.024 * S;
  const recessDepth = 0.044 * S;
  const innerW = trayW - wallThick * 2;
  const innerD = trayD - wallThick * 2;
  const cavityFloorY = footH + trayH - recessDepth;
  const linerH = 0.006 * S;
  const linerTopY = cavityFloorY + linerH;

  const rLens = 0.056 * S;
  const magLensX = -innerW * 0.27;
  const magLensZ = -innerD * 0.16;
  const magY = linerTopY + 0.015 * S;
  const magDirX = 0.27;
  const magDirZ = 0.963;
  const magAngleY = Math.atan2(magDirX, magDirZ);

  const rCipherOuter = 0.068 * S;
  const rCipherInner = 0.046 * S;
  const cipherX = innerW * 0.25;
  const cipherZ = -innerD * 0.19;

  const cardW = 0.132 * S;
  const cardD = 0.090 * S;
  const cardH = 0.009 * S;
  const cardX = innerW * 0.22;
  const cardZ = innerD * 0.26;

  const rVial = 0.022 * S;
  const vialH = 0.058 * S;
  const vialX = -0.008 * S;
  const vialZ = -0.105 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, wallThick, recessDepth,
    innerW, innerD, cavityFloorY, linerH, linerTopY,
    rLens, magLensX, magLensZ, magY, magDirX, magDirZ, magAngleY,
    rCipherOuter, rCipherInner, cipherX, cipherZ,
    cardW, cardD, cardH, cardX, cardZ,
    rVial, vialH, vialX, vialZ,
    hasCipherWheel, hasWaxSealAndVial
  });

  const matWood = makeMat('mat_kit_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_kit_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_kit_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
  });
  const matBrass = makeMat('mat_kit_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_kit_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPaper = makeMat('mat_kit_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
  });
  const matWax = makeMat('mat_kit_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.38, metalness: 0.05
  });
  const matCork = makeMat('mat_kit_cork', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matGlass = makeMat('mat_kit_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matInkGlow = makeMat('mat_kit_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_kit_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EVIDENCE KIT', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.45 });

  const matDossierDecal = makeCanvasDecal('mat_kit_dossier_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E5C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B4E31';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#4A2C1D';
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CASE #1889', 22, 38, w - 44);
    ctx2d.fillStyle = '#8B2635';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('CIPHER: IV-IX-XII', 22, 62, w - 44);
    ctx2d.strokeStyle = '#5A4634';
    ctx2d.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(22, 82 + i * 20);
      ctx2d.lineTo(w * 0.56, 82 + i * 20);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#7A5438';
    ctx2d.lineWidth = 2.5;
    for (let r = 8; r <= 28; r += 6) {
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.78, h * 0.62, r * 0.85, r * 1.1, 0.15, 0, Math.PI * 2);
      ctx2d.stroke();
    }
  }, { width: 256, height: 192, roughness: 0.82, metalness: 0.0 });

  const matCipherOuterDecal = makeCanvasDecal('mat_kit_cipher_outer', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.47;
    ctx2d.fillStyle = '#2B2218';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut - 4, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    const glyphs = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const gx = cx + Math.cos(a) * rOut * 0.85;
      const gy = cy + Math.sin(a) * rOut * 0.85;
      ctx2d.fillText(glyphs[i], gx, gy, 28);
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.42 });

  const matCipherInnerDecal = makeCanvasDecal('mat_kit_cipher_inner', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.47;
    ctx2d.fillStyle = '#1D2430';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut - 4, 0, Math.PI * 2);
    ctx2d.stroke();
    const letters = ['A', 'C', 'E', 'G', 'K', 'M', 'Q', 'S', 'V', 'X', 'Y', 'Z'];
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.fillText(letters[i], cx + Math.cos(a) * rOut * 0.72, cy + Math.sin(a) * rOut * 0.72, 24);
    }
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.36,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kit_wood) matByName.mat_kit_wood.color.set(p.wood);
    if (matByName.mat_kit_velvet) matByName.mat_kit_velvet.color.set(p.velvet);
    if (matByName.mat_kit_leather) matByName.mat_kit_leather.color.set(p.leather);
    if (matByName.mat_kit_brass) matByName.mat_kit_brass.color.set(p.metal);
    if (matByName.mat_kit_iron) matByName.mat_kit_iron.color.set(p.iron);
    if (matByName.mat_kit_paper) matByName.mat_kit_paper.color.set(p.paper);
    if (matByName.mat_kit_wax) matByName.mat_kit_wax.color.set(p.wax);
    if (matByName.mat_kit_glow) {
      matByName.mat_kit_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kit_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_kit_glow, gHex, 1.35);
    }
    if (matByName.mat_kit_cipher_inner) {
      setDayEmissive(matByName.mat_kit_cipher_inner, gHex, 0.06);
      setNightEmissive(matByName.mat_kit_cipher_inner, gHex, 0.85);
    }
  });

  // 1. Primary Recessed Mahogany Tray & Velvet Liner
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallThick, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('evidence_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const linerGeo = makeRoundedBox(L.innerW - 0.006 * S, L.linerH, L.innerD - 0.006 * S, 0.002 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('evidence_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.cavityFloorY + L.linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.016 * S, L.innerD * 0.44, 0.002 * S, 1, 2.6));
  const dividerMesh = makeMesh('tray_bay_divider', dividerGeo, matBrass);
  dividerMesh.position.set(-0.006 * S, L.linerTopY + 0.007 * S, L.innerD * 0.25);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  // 2. Exterior Victorian Brass Hardware (Feet, Corners, Rivets, Handles, Clasp, Back Hinges)
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.022 * S, L.footH * 0.48], [0.018 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.006 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.trayW * 0.5 - 0.038 * S), 0, sz * (L.trayD * 0.5 - 0.038 * S));
      animGroup.add(foot);

      const corner = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`tray_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH + 0.003 * S, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(rivet);
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.028 * S, 0.076 * S, 0.002 * S, 1, 2.6));
    const sidePlate = makeMesh(`tray_handle_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matBrass);
    sidePlate.position.set(sx * (L.trayW * 0.5 + 0.002 * S), L.footH + L.trayH * 0.52, 0);
    animGroup.add(sidePlate);
    plateGeo.dispose();

    const ringMesh = makeMesh(`tray_handle_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 8, 14), matIron);
    ringMesh.rotation.y = Math.PI * 0.5;
    ringMesh.position.set(sx * (L.trayW * 0.5 + 0.009 * S), L.footH + L.trayH * 0.44, 0);
    animGroup.add(ringMesh);
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.020 * S], [0.028 * S, 0.020 * S], [0.022 * S, -0.018 * S], [0, -0.026 * S], [-0.022 * S, -0.018 * S]],
    0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('tray_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.footH + L.trayH * 0.58, L.trayD * 0.5 + 0.004 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const plaqueBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.028 * S, 0.007 * S, 0.002 * S, 1, 2.6));
  const plaqueBase = markNamedPart(makeMesh('tray_front_plaque', plaqueBaseGeo, matBrass));
  plaqueBase.position.set(-L.trayW * 0.25, L.footH + L.trayH * 0.50, L.trayD * 0.5 + 0.003 * S);
  animGroup.add(plaqueBase);
  plaqueBaseGeo.dispose();

  mountSurfaceDecal('tray_front_plaque_text', plaqueBase, matPlaqueDecal, [0.108 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.046 * S, 8);
  for (const [hi, hx] of [[1, -L.trayW * 0.26], [2, L.trayW * 0.26]]) {
    const strap = makeMesh(`tray_back_hinge_${hi}`, hingeStrapGeo, matBrass);
    strap.position.set(hx, L.footH + L.trayH * 0.54, -L.trayD * 0.5 - 0.003 * S);
    animGroup.add(strap);

    const knuckle = makeMesh(`tray_back_knuckle_${hi}`, hingeKnuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.footH + L.trayH * 0.82, -L.trayD * 0.5 - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeStrapGeo.dispose();
  hingeKnuckleGeo.dispose();

  // 3. Hero Victorian Brass Magnifying Glass (Left Cavity Zone)
  const magGroup = markNamedPart(new THREE.Group());
  magGroup.name = 'victorian_magnifying_glass';
  magGroup.position.set(L.magLensX, L.magY, L.magLensZ);
  magGroup.rotation.y = L.magAngleY;
  animGroup.add(magGroup);

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLens * 0.84, -0.008 * S], [L.rLens, -0.008 * S], [L.rLens * 1.04, 0],
    [L.rLens, 0.008 * S], [L.rLens * 0.84, 0.008 * S], [L.rLens * 0.84, -0.008 * S]
  ], 24));
  magGroup.add(markNamedPart(makeMesh('magnifier_brass_bezel', bezelGeo, matBrass)));
  bezelGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, -0.0065 * S], [L.rLens * 0.58, -0.0048 * S], [L.rLens * 0.85, -0.0018 * S],
    [L.rLens * 0.85, 0.0018 * S], [L.rLens * 0.58, 0.0048 * S], [0, 0.0065 * S]
  ], 20);
  magGroup.add(markNamedPart(makeMesh('magnifier_optical_lens', lensGeo, matGlass, false)));
  lensGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.014 * S, 0.012 * S], [0.010 * S, 0.026 * S], [0, 0.026 * S]
  ], 12));
  const ferrule = makeMesh('magnifier_neck_ferrule', ferruleGeo, matBrass);
  ferrule.rotation.x = Math.PI * 0.5;
  ferrule.position.set(0, 0, L.rLens - 0.004 * S);
  magGroup.add(ferrule);
  ferruleGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.0145 * S, 0.028 * S], [0.0125 * S, 0.056 * S],
    [0.0155 * S, 0.082 * S], [0.0115 * S, 0.094 * S], [0, 0.094 * S]
  ], 14);
  const handleMesh = markNamedPart(makeMesh('magnifier_turned_handle', handleGeo, matLeather));
  handleMesh.rotation.x = Math.PI * 0.5;
  handleMesh.position.set(0, 0, L.rLens + 0.020 * S);
  magGroup.add(handleMesh);
  handleGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.014 * S, 0.008 * S], [0.009 * S, 0.016 * S], [0, 0.019 * S]
  ], 12));
  const pommel = makeMesh('magnifier_pommel_cap', pommelGeo, matBrass);
  pommel.rotation.x = Math.PI * 0.5;
  pommel.position.set(0, 0, L.rLens + 0.110 * S);
  magGroup.add(pommel);
  pommelGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  for (const [ci, cz] of [[1, 0], [2, L.rLens + 0.068 * S]]) {
    const cradle = makeMesh(`magnifier_cradle_${ci}`, cradleGeo, matBrass);
    cradle.position.set(0, -0.009 * S, cz);
    magGroup.add(cradle);
  }
  cradleGeo.dispose();

  // 4. Evidence Dossier & Clue Slip (Right-Front Cavity Zone)
  const underSlipGeo = makeRoundedBox(L.cardW * 0.96, L.cardH * 0.55, L.cardD * 0.96, 0.0015 * S, 1, 2.2);
  const underSlip = makeMesh('evidence_clue_slip', underSlipGeo, matPaper);
  underSlip.position.set(L.cardX - 0.004 * S, L.linerTopY + L.cardH * 0.25, L.cardZ - 0.003 * S);
  underSlip.rotation.y = -0.06;
  animGroup.add(underSlip);
  underSlipGeo.dispose();

  const dossierGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.002 * S, 1, 2.2);
  const dossierMesh = markNamedPart(makeMesh('evidence_case_dossier', dossierGeo, matPaper));
  dossierMesh.position.set(L.cardX, L.linerTopY + L.cardH * 0.85, L.cardZ);
  animGroup.add(dossierMesh);
  dossierGeo.dispose();

  mountSurfaceDecal('evidence_dossier_print', dossierMesh, matDossierDecal, [L.cardW * 0.90, L.cardD * 0.88], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Optional Structure 1: Articulated Victorian Brass Cipher Wheel (Right-Back Zone)
  if (hasCipherWheel) {
    const cogPts = makeCogPoints(24, L.rCipherOuter, L.rCipherOuter * 0.90, 0.45);
    const outerWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.011 * S, 0.002 * S, {
      axis: 'y', cornerRadius: 0.0012 * S, bevelSegments: 1
    }));
    const outerWheel = markNamedPart(makeMesh('cipher_outer_gear', outerWheelGeo, matBrass));
    outerWheel.position.set(L.cipherX, L.linerTopY + 0.0055 * S, L.cipherZ);
    animGroup.add(outerWheel);
    outerWheelGeo.dispose();

    const outerFaceGeo = makeLatheProfile([
      [0, 0], [L.rCipherOuter * 0.86, 0], [L.rCipherOuter * 0.86, 0.013 * S], [0, 0.013 * S]
    ], 24);
    const outerFace = makeMesh('cipher_outer_ring_bed', outerFaceGeo, matIron);
    outerFace.position.set(L.cipherX, L.linerTopY + 0.001 * S, L.cipherZ);
    animGroup.add(outerFace);
    outerFaceGeo.dispose();

    mountSurfaceDecal('cipher_outer_dial_decal', outerFace, matCipherOuterDecal, [L.rCipherOuter * 1.54, L.rCipherOuter * 1.54], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.cipherX, L.linerTopY + 0.015 * S, L.cipherZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 6, spinAxis: 'y' }
    }));

    const innerDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rCipherInner, 0], [L.rCipherInner * 1.04, 0.005 * S],
      [L.rCipherInner, 0.010 * S], [0, 0.010 * S]
    ], 22));
    const innerDisc = markNamedPart(makeMesh('cipher_inner_rotor', innerDiscGeo, matBrass));
    corePivot.add(innerDisc);
    innerDiscGeo.dispose();

    mountSurfaceDecal('cipher_inner_dial_decal', innerDisc, matCipherInnerDecal, [L.rCipherInner * 1.76, L.rCipherInner * 1.76], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
    });

    const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.006 * S, 0], [0.006 * S, 0], [0, L.rCipherInner * 0.92]],
      0.004 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const pointer = makeMesh('cipher_index_pointer', pointerGeo, matBrass);
    pointer.position.set(0, 0.013 * S, 0);
    corePivot.add(pointer);
    pointerGeo.dispose();

    const hubGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const hubGem = markNamedPart(makeMesh('cipher_center_jewel', hubGemGeo, matInkGlow, false));
    hubGem.position.set(0, 0.018 * S, 0);
    corePivot.add(hubGem);
    hubGemGeo.dispose();
  }

  // 6. Optional Structure 2: Crimson Wax Seal & Luminol Reagent Vial
  if (hasWaxSealAndVial) {
    const waxGeo = makeLatheProfile([
      [0, 0], [0.017 * S, 0], [0.019 * S, 0.004 * S], [0.014 * S, 0.007 * S],
      [0.010 * S, 0.0055 * S], [0, 0.0065 * S]
    ], 14);
    const waxSeal = markNamedPart(makeMesh('dossier_wax_seal', waxGeo, matWax));
    waxSeal.position.set(L.cardX + L.cardW * 0.30, L.linerTopY + L.cardH * 1.32, L.cardZ + L.cardD * 0.24);
    animGroup.add(waxSeal);
    waxGeo.dispose();

    const vialGroup = markNamedPart(new THREE.Group());
    vialGroup.name = 'evidence_luminol_vial';
    vialGroup.position.set(L.vialX, L.linerTopY, L.vialZ);
    animGroup.add(vialGroup);

    const vialGlassGeo = makeLatheProfile([
      [0, 0], [L.rVial * 0.85, 0], [L.rVial, L.vialH * 0.24],
      [L.rVial, L.vialH * 0.68], [L.rVial * 0.56, L.vialH * 0.84],
      [L.rVial * 0.56, L.vialH], [L.rVial * 0.72, L.vialH + 0.004 * S],
      [L.rVial * 0.44, L.vialH + 0.004 * S], [L.rVial * 0.44, L.vialH * 0.80]
    ], 16);
    vialGroup.add(markNamedPart(makeMesh('vial_outer_glass', vialGlassGeo, matGlass, false)));
    vialGlassGeo.dispose();

    const liqGeo = makeLatheProfile([
      [0, 0.013 * S], [L.rVial * 0.78, 0.013 * S],
      [L.rVial * 0.82, L.vialH * 0.58], [0, L.vialH * 0.58]
    ], 14);
    vialGroup.add(markNamedPart(makeMesh('vial_reagent_liquid', liqGeo, matInkGlow, false)));
    liqGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, L.vialH * 0.82], [L.rVial * 0.42, L.vialH * 0.82],
      [L.rVial * 0.54, L.vialH + 0.015 * S], [0, L.vialH + 0.017 * S]
    ], 12);
    vialGroup.add(makeMesh('vial_cork_stopper', corkGeo, matCork));
    corkGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rVial * 0.55, L.vialH * 0.83], [L.rVial * 0.70, L.vialH * 0.83],
      [L.rVial * 0.70, L.vialH * 0.94], [L.rVial * 0.55, L.vialH * 0.94]
    ], 12));
    vialGroup.add(makeMesh('vial_brass_collar', collarGeo, matBrass));
    collarGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_evidence_kit_main',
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