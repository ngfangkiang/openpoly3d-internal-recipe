// Asset: feather_quill_inkwell | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi calligraphy feather quill, faceted crystal inkwell, and optional walnut desk tray.
// Authoring: zeroed cap hinge, opaque glossy inner ink, multi-layered avian plume, and canvas label decals.

export const meta = {
  id: 'feather_quill_inkwell',
  name: 'Feather Quill and Inkwell',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'desk_prop', 'customizable_colorway'],
  sceneTags: ['quill', 'feather', 'inkwell', 'ink', 'calligraphy', 'detective', 'scholar', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or placing the quill and inkwell set'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'midnight_ivory',
      options: ['midnight_ivory', 'crimson_scholar', 'emerald_alchemist']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    quillLength: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.03
    },
    inkLevel: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.40,
      max: 0.88,
      step: 0.08
    },
    hasDeskTray: {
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
      label: 'Midnight Ivory Quill Set',
      values: { colorway: 'midnight_ivory', accentColor: '', quillLength: 0.38, inkLevel: 0.72, hasDeskTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scholar Inkpot',
      values: { colorway: 'crimson_scholar', accentColor: '', quillLength: 0.30, inkLevel: 0.48, hasDeskTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Alchemist Desk Set',
      values: { colorway: 'emerald_alchemist', accentColor: '', quillLength: 0.48, inkLevel: 0.88, hasDeskTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arcane Luminous Inkwell',
      values: { colorway: 'midnight_ivory', accentColor: '#00E5FF', quillLength: 0.41, inkLevel: 0.76, hasDeskTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Royal Quill',
      values: { colorway: 'crimson_scholar', accentColor: '#FF9E2C', quillLength: 0.44, inkLevel: 0.64, hasDeskTray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_magnifying_glass',
    'wax_sealed_case_dossier',
    'leather_detective_journal',
    'vintage_pocket_compass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeDiamondBlade, makeFeatherGeo,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['midnight_ivory', 'crimson_scholar', 'emerald_alchemist'], 'midnight_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const quillLength = clamp(options.quillLength, 0.30, 0.48, 0.38);
  const inkLevel = clamp(options.inkLevel, 0.40, 0.88, 0.72);
  const hasDeskTray = options.hasDeskTray !== undefined ? Boolean(options.hasDeskTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, quillLength, inkLevel, hasDeskTray, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    midnight_ivory: {
      plume: '#FFF6E5',
      plumeTip: '#2F6FD6',
      ink: '#1C2E5A',
      inkGlow: '#4DA6FF',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      wood: '#7A4C2A',
      velvet: '#2B3E5E',
      wax: '#C93B4B',
      gem: '#00E5FF'
    },
    crimson_scholar: {
      plume: '#F7E7D4',
      plumeTip: '#C93B4B',
      ink: '#3A1828',
      inkGlow: '#FF4D6D',
      brass: '#E2B455',
      steel: '#C2CCD6',
      wood: '#6E4226',
      velvet: '#6E2634',
      wax: '#B8293D',
      gem: '#FF9E2C'
    },
    emerald_alchemist: {
      plume: '#EFF5EC',
      plumeTip: '#2E8B57',
      ink: '#143D32',
      inkGlow: '#32E6A8',
      brass: '#C9A14A',
      steel: '#B4C6C2',
      wood: '#5E4630',
      velvet: '#214A3B',
      wax: '#A83248',
      gem: '#32E6A8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.midnight_ivory;
  const glowHex = resolveHex(accentColor, pal.gem);

  const trayW = 0.34 * S;
  const trayD = 0.22 * S;
  const trayH = 0.032 * S;
  const footH = 0.014 * S;
  const trayFloorY = footH + 0.016 * S;
  const velvetTopY = trayFloorY + 0.006 * S;
  const inkX = hasDeskTray ? -0.068 * S : 0;
  const inkZ = 0;
  const inkBaseY = hasDeskTray ? velvetTopY - 0.002 * S : 0.012 * S;
  const rBelly = 0.072 * S;
  const rNeck = 0.026 * S;
  const bodyH = 0.118 * S;
  const neckH = 0.034 * S;
  const quillLen = quillLength * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, trayFloorY, velvetTopY,
    inkX, inkZ, inkBaseY, rBelly, rNeck, bodyH, neckH, quillLen
  });

  const matGlass = makeMat('mat_inkwell_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matInk = makeMat('mat_ink_liquid', 'emissive_core', {
    color: pal.ink, roughness: 0.12, metalness: 0.08,
    emissive: pal.inkGlow, emissiveIntensity: nightMode ? 0.85 : 0.10,
    dayEmissive: pal.inkGlow, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_steel_nib', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPlume = makeMat('mat_feather_vane', 'cloth_accent', {
    color: pal.plume, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPlumeTip = makeMat('mat_feather_tip', 'cloth_accent', {
    color: pal.plumeTip, roughness: 0.74, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRachis = makeMat('mat_quill_rachis', 'organic_skin', {
    color: '#EFE3CE', roughness: 0.46, metalness: 0.02
  });
  const matGem = makeMat('mat_ferrule_gem', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_wax_seal', 'organic_skin', {
    color: pal.wax, roughness: 0.42, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.midnight_ivory;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_feather_vane) matByName.mat_feather_vane.color.set(p.plume);
    if (matByName.mat_feather_tip) matByName.mat_feather_tip.color.set(p.plumeTip);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_steel_nib) matByName.mat_steel_nib.color.set(p.steel);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
    if (matByName.mat_ink_liquid) {
      matByName.mat_ink_liquid.color.set(p.ink);
      setDayEmissive(matByName.mat_ink_liquid, p.inkGlow, 0.10);
      setNightEmissive(matByName.mat_ink_liquid, gHex, 0.95);
    }
    if (matByName.mat_ferrule_gem) {
      matByName.mat_ferrule_gem.color.set(gHex);
      setDayEmissive(matByName.mat_ferrule_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_ferrule_gem, gHex, 1.45);
    }
  });

  const evalOuterR = (y) => {
    const u = Math.max(0, Math.min(1, y / L.bodyH));
    if (u < 0.15) return L.rBelly * (0.78 + 0.16 * (u / 0.15));
    if (u < 0.55) return L.rBelly * (0.94 + 0.06 * Math.sin(((u - 0.15) / 0.40) * Math.PI * 0.5));
    if (u < 0.82) return L.rBelly * (1.0 - 0.16 * ((u - 0.55) / 0.27));
    return L.rNeck + (L.rBelly * 0.84 - L.rNeck) * Math.cos(((u - 0.82) / 0.18) * Math.PI * 0.5);
  };

  if (hasDeskTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.024 * S, 0.016 * S, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('desk_tray_base', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const velvetGeo = makeRoundedBox(L.trayW - 0.056 * S, 0.006 * S, L.trayD - 0.056 * S, 0.002 * S, 1, 2.4);
    const velvetMesh = makeMesh('desk_tray_velvet', velvetGeo, matVelvet);
    velvetMesh.position.set(0, L.trayFloorY + 0.003 * S, 0);
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    const trayFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.018 * S, L.footH * 0.6], [0.014 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
    ], 10));
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.trayH + 0.004 * S, 0.026 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tf = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trayFootGeo, matBrass);
        tf.position.set(sx * (L.trayW * 0.5 - 0.028 * S), 0, sz * (L.trayD * 0.5 - 0.028 * S));
        animGroup.add(tf);

        const cap = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
        cap.position.set(sx * (L.trayW * 0.5 - 0.011 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.011 * S));
        animGroup.add(cap);
      }
    }
    trayFootGeo.dispose();
    cornerCapGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBelly * 0.78, 0], [L.rBelly * 0.96, 0], [L.rBelly * 0.96, 0.012 * S], [L.rBelly * 0.80, 0.014 * S]
    ], 16));
    const cradle = makeMesh('tray_inkwell_cradle', cradleGeo, matBrass);
    cradle.position.set(L.inkX, L.velvetTopY - 0.001 * S, L.inkZ);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const sealX = 0.078 * S;
    const sealZ = 0.032 * S;
    const waxPuddleGeo = makeSmoothBlob(0.030 * S, {
      wSeg: 14, hSeg: 8, amp: 0.09, freq: 3.6, scaleX: 1.05, scaleY: 0.24, scaleZ: 0.98, seed: 11
    });
    const waxPuddle = markNamedPart(makeMesh('wax_seal_puddle', waxPuddleGeo, matWax));
    waxPuddle.position.set(sealX, L.velvetTopY + 0.005 * S, sealZ);
    animGroup.add(waxPuddle);
    waxPuddleGeo.dispose();

    const waxRimGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.026 * S, 0.006 * S], [0.020 * S, 0.009 * S], [0, 0.007 * S]
    ], 14);
    const waxDisc = makeMesh('wax_seal_disc', waxRimGeo, matWax);
    waxDisc.position.set(sealX, L.velvetTopY + 0.004 * S, sealZ);
    animGroup.add(waxDisc);
    waxRimGeo.dispose();

    const matSealDecal = makeCanvasDecal('mat_wax_seal_crest', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#9E2332';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E6B86A';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F5D68E';
      ctx2d.font = 'bold 54px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('Q', w * 0.5, h * 0.52, w * 0.55);
    }, { size: 128, clipCircle: true, roughness: 0.36, metalness: 0.12 });
    mountSurfaceDecal('wax_seal_monogram', waxDisc, matSealDecal, [0.034 * S, 0.034 * S], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });

    const stampX = 0.088 * S;
    const stampZ = -0.036 * S;
    const stampBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.022 * S, 0.010 * S], [0.011 * S, 0.020 * S], [0.009 * S, 0.026 * S], [0, 0.026 * S]
    ], 14));
    const stampBase = markNamedPart(makeMesh('wax_stamp_base', stampBaseGeo, matBrass));
    stampBase.position.set(stampX, L.velvetTopY - 0.001 * S, stampZ);
    animGroup.add(stampBase);
    stampBaseGeo.dispose();

    const stampHandleGeo = makeLatheProfile([
      [0, 0.022 * S], [0.009 * S, 0.022 * S], [0.016 * S, 0.052 * S],
      [0.019 * S, 0.072 * S], [0.013 * S, 0.086 * S], [0, 0.090 * S]
    ], 12);
    const stampHandle = makeMesh('wax_stamp_handle', stampHandleGeo, matWood);
    stampHandle.position.set(stampX, L.velvetTopY - 0.001 * S, stampZ);
    stampHandle.rotation.y = (rand() - 0.5) * 0.12;
    animGroup.add(stampHandle);
    stampHandleGeo.dispose();
  }

  const inkwellGroup = makeGroup('inkwell_assembly');
  inkwellGroup.position.set(L.inkX, L.inkBaseY, L.inkZ);
  animGroup.add(inkwellGroup);

  if (!hasDeskTray) {
    const miniFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.012 * S], [0.012 * S, -0.012 * S], [0.015 * S, -0.004 * S], [0.011 * S, 0.006 * S], [0, 0.006 * S]
    ], 10));
    for (let i = 0; i < 4; i++) {
      const a = (i * 0.5 + 0.25) * Math.PI;
      const mf = makeMesh(`inkwell_ball_foot_${i + 1}`, miniFootGeo, matBrass);
      mf.position.set(Math.cos(a) * L.rBelly * 0.68, 0, Math.sin(a) * L.rBelly * 0.68);
      inkwellGroup.add(mf);
    }
    miniFootGeo.dispose();
  }

  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBelly * 0.84, 0], [L.rBelly * 0.88, 0.016 * S],
    [L.rBelly * 0.78, 0.020 * S], [0, 0.008 * S]
  ], 16));
  inkwellGroup.add(markNamedPart(makeMesh('inkwell_base_ring', baseRingGeo, matBrass)));
  baseRingGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rBelly * 0.78, 0.004 * S],
    [L.rBelly * 0.94, L.bodyH * 0.16],
    [L.rBelly, L.bodyH * 0.52],
    [L.rBelly * 0.86, L.bodyH * 0.82],
    [L.rNeck, L.bodyH],
    [L.rNeck, L.bodyH + L.neckH * 0.80],
    [L.rNeck * 1.24, L.bodyH + L.neckH],
    [L.rNeck * 0.80, L.bodyH + L.neckH],
    [L.rNeck * 0.80, L.bodyH * 0.90]
  ], 16);
  inkwellGroup.add(markNamedPart(makeMesh('inkwell_outer_glass', glassGeo, matGlass, false)));
  glassGeo.dispose();

  const inkTopY = 0.014 * S + (L.bodyH - 0.028 * S) * inkLevel;
  const inkGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rBelly * 0.68, 0.014 * S],
    [L.rBelly * 0.86, Math.min(inkTopY * 0.65, L.bodyH * 0.52)],
    [evalOuterR(inkTopY) * 0.85, inkTopY],
    [0, inkTopY]
  ], 16);
  inkwellGroup.add(markNamedPart(makeMesh('inkwell_inner_ink', inkGeo, matInk, false)));
  inkGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.98, L.bodyH - 0.004 * S],
    [L.rNeck * 1.32, L.bodyH + 0.002 * S],
    [L.rNeck * 1.32, L.bodyH + 0.020 * S],
    [L.rNeck * 0.98, L.bodyH + 0.024 * S]
  ], 16));
  inkwellGroup.add(markNamedPart(makeMesh('inkwell_neck_collar', neckCollarGeo, matBrass)));
  neckCollarGeo.dispose();

  const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.86, L.bodyH + L.neckH - 0.009 * S],
    [L.rNeck * 1.30, L.bodyH + L.neckH - 0.005 * S],
    [L.rNeck * 1.30, L.bodyH + L.neckH + 0.005 * S],
    [L.rNeck * 0.84, L.bodyH + L.neckH + 0.005 * S]
  ], 16));
  inkwellGroup.add(makeMesh('inkwell_lip_rim', lipRimGeo, matBrass));
  lipRimGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const stud = makeMesh(`inkwell_collar_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(a) * L.rNeck * 1.30, L.bodyH + 0.011 * S, Math.sin(a) * L.rNeck * 1.30);
    inkwellGroup.add(stud);
  }
  studGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const ribPts = [];
    for (let k = 0; k <= 6; k++) {
      const y = 0.014 * S + (k / 6) * (L.bodyH - 0.014 * S);
      const r = evalOuterR(y) + 0.0055 * S;
      ribPts.push([c * r, y, s * r]);
    }
    const ribGeo = makeTaperedTube(ribPts, 0.0042 * S, 10, 6, { profile: 'strap' });
    inkwellGroup.add(makeMesh(`inkwell_cage_rib_${i + 1}`, ribGeo, matBrass));
    ribGeo.dispose();
  }

  const labelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.007 * S, 0.002 * S, 1, 2.6));
  const labelPlate = markNamedPart(makeMesh('inkwell_label_plate', labelPlateGeo, matBrass));
  labelPlate.position.set(0, L.bodyH * 0.50, L.rBelly + 0.005 * S);
  inkwellGroup.add(labelPlate);
  labelPlateGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_inkwell_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6EBCD';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#C9963B';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#241B14';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVAL', w * 0.5, h * 0.36, w - 44);
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.fillText('NOIR INK', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.04 });
  mountSurfaceDecal('inkwell_front_label', labelPlate, matLabelDecal, [0.056 * S, 0.036 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: inkwellGroup
  });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  const hingeKnuckle = makeMesh('inkwell_cap_hinge', hingeKnuckleGeo, matBrass);
  hingeKnuckle.position.set(0, L.bodyH + L.neckH - 0.002 * S, -L.rNeck * 1.24);
  inkwellGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', inkwellGroup, [0, L.bodyH + L.neckH + 0.002 * S, -L.rNeck * 1.28], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-125, 0] },
    defaultOpenRatio: 0.88
  }));
  const capOffset = makeOffsetGroup(capPivot, 'cap_open_offset', { rot: [-1.92, 0, 0] });

  const capDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rNeck * 1.24, 0], [L.rNeck * 1.20, 0.012 * S],
    [L.rNeck * 0.72, 0.026 * S], [L.rNeck * 0.24, 0.034 * S], [0, 0.036 * S]
  ], 14));
  const capDome = markNamedPart(makeMesh('inkwell_brass_cap', capDomeGeo, matBrass));
  capDome.position.set(0, 0, L.rNeck * 1.28);
  capOffset.add(capDome);
  capDomeGeo.dispose();

  const capFinialGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const capFinial = makeMesh('inkwell_cap_finial', capFinialGeo, matBrass);
  capFinial.position.set(0, 0.039 * S, L.rNeck * 1.28);
  capOffset.add(capFinial);
  capFinialGeo.dispose();

  const quillPivot = makeGroup('quill_assembly');
  quillPivot.position.set(0, L.bodyH + L.neckH * 0.55, 0);
  quillPivot.rotation.set(-0.10, 0.16, -0.32);
  inkwellGroup.add(quillPivot);

  const nibGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.068 * S, 0.0075 * S, 0.0125 * S, 0.0032 * S, 0.36));
  const nibMesh = markNamedPart(makeMesh('quill_steel_nib', nibGeo, matSteel));
  nibMesh.rotation.z = Math.PI;
  nibMesh.position.set(0, 0.016 * S, 0);
  quillPivot.add(nibMesh);
  nibGeo.dispose();

  const inkTipGeo = makeDiamondBlade(0.024 * S, 0.0042 * S, 0.0068 * S, 0.0038 * S, 0.35);
  const inkTip = makeMesh('quill_nib_ink_tip', inkTipGeo, matInk, false);
  inkTip.rotation.z = Math.PI;
  inkTip.position.set(0, -0.028 * S, 0);
  quillPivot.add(inkTip);
  inkTipGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.010 * S],
    [0.0072 * S, 0.010 * S],
    [0.0108 * S, 0.022 * S],
    [0.0094 * S, 0.044 * S],
    [0.0122 * S, 0.052 * S],
    [0.0072 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 14));
  quillPivot.add(markNamedPart(makeMesh('quill_brass_ferrule', ferruleGeo, matBrass)));
  ferruleGeo.dispose();

  const ferruleGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0072 * S, 0)));
  const ferruleGem = makeMesh('quill_ferrule_gem', ferruleGemGeo, matGem, false);
  ferruleGem.position.set(0, 0.032 * S, 0.0105 * S);
  quillPivot.add(ferruleGem);
  ferruleGemGeo.dispose();

  const shaftPts = [
    [0, 0.048 * S, 0],
    [0.004 * S, 0.048 * S + L.quillLen * 0.28, -0.006 * S],
    [0.014 * S, 0.048 * S + L.quillLen * 0.58, -0.014 * S],
    [0.028 * S, 0.048 * S + L.quillLen * 0.85, -0.018 * S],
    [0.040 * S, 0.048 * S + L.quillLen, -0.016 * S]
  ];
  const shaftRadii = [0.0062 * S, 0.0052 * S, 0.0042 * S, 0.0028 * S, 0.0014 * S];
  const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, 16, 8, { profile: 'round' });
  quillPivot.add(markNamedPart(makeMesh('quill_rachis_shaft', shaftGeo, matRachis)));
  shaftGeo.dispose();

  const plumeAnchor = makeGroup('quill_plume_anchor');
  plumeAnchor.position.set(0.003 * S, 0.048 * S + L.quillLen * 0.22, -0.005 * S);
  plumeAnchor.rotation.set(0, 0.14, -0.10);
  quillPivot.add(plumeAnchor);

  const mainVaneLen = L.quillLen * 0.82;
  const mainVaneGeo = makeFeatherGeo(mainVaneLen, L.quillLen * 0.26, 0.0085 * S, {
    segL: 9, ringPts: 8, droop: 0.022 * S, curveX: 0.018 * S,
    side: 'l', asymmetry: 0.34, tipSharpness: 0.72, style: 'plume_phoenix'
  });
  const mainVane = markNamedPart(makeMesh('quill_feather_vane_main', mainVaneGeo, matPlume));
  mainVane.rotation.x = -Math.PI * 0.5;
  plumeAnchor.add(mainVane);
  mainVaneGeo.dispose();

  const innerVaneGeo = makeFeatherGeo(mainVaneLen * 0.72, L.quillLen * 0.20, 0.0070 * S, {
    segL: 7, ringPts: 6, droop: 0.014 * S, curveX: -0.012 * S,
    side: 'r', asymmetry: 0.28, tipSharpness: 0.65, style: 'avian_organic'
  });
  const innerVane = makeMesh('quill_feather_vane_inner', innerVaneGeo, matPlume);
  innerVane.rotation.set(-Math.PI * 0.5, 0.18, 0.06);
  innerVane.position.set(-0.002 * S, -0.012 * S, 0.002 * S);
  plumeAnchor.add(innerVane);
  innerVaneGeo.dispose();

  const tipVaneGeo = makeFeatherGeo(mainVaneLen * 0.46, L.quillLen * 0.16, 0.0075 * S, {
    segL: 7, ringPts: 6, droop: 0.016 * S, curveX: 0.012 * S,
    side: 'l', asymmetry: 0.30, tipSharpness: 0.80, style: 'plume_phoenix'
  });
  const tipVane = markNamedPart(makeMesh('quill_feather_vane_tip', tipVaneGeo, matPlumeTip));
  tipVane.rotation.set(-Math.PI * 0.5, -0.06, -0.04);
  tipVane.position.set(0.008 * S, mainVaneLen * 0.54, -0.006 * S);
  plumeAnchor.add(tipVane);
  tipVaneGeo.dispose();

  const fluffGeo = makeFeatherGeo(L.quillLen * 0.22, L.quillLen * 0.11, 0.0065 * S, {
    segL: 5, ringPts: 6, droop: 0.006 * S, curveX: 0.004 * S,
    side: 'l', asymmetry: 0.18, tipSharpness: 0.45, style: 'avian_organic'
  });
  for (const [fi, rotY, rotZ] of [[1, 0.45, 0.16], [2, -0.50, -0.14]]) {
    const fluff = makeMesh(`quill_down_fluff_${fi}`, fluffGeo, matPlume);
    fluff.rotation.set(-Math.PI * 0.5, rotY, rotZ);
    fluff.position.set(0, -0.028 * S, 0);
    plumeAnchor.add(fluff);
  }
  fluffGeo.dispose();

  const ribbonClipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, 0.005 * S], [0.012 * S, 0.005 * S], [0.009 * S, -0.005 * S], [-0.009 * S, -0.005 * S]],
    0.014 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const ribbonClip = makeMesh('quill_ferrule_clasp', ribbonClipGeo, matBrass);
  ribbonClip.position.set(0, 0.052 * S, 0);
  quillPivot.add(ribbonClip);
  ribbonClipGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.inkBaseY + L.bodyH * 0.65, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_quill_inkwell_main',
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