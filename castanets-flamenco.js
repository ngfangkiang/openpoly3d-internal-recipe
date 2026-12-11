// Asset: castanets_flamenco | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted Spanish flamenco castanet pair (macho & hembra) on a velvet-lined mahogany showcase plinth.
// Features watertight hollow resonant shells, articulated clapper hinges, braided silk cords, skinned tassels, and night accent lighting.

export const meta = {
  id: 'castanets_flamenco',
  name: 'Flamenco Castanets Showcase',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'musical_instrument', 'articulated_clapper', 'customizable_colorway'],
  sceneTags: ['castanets', 'flamenco', 'music', 'percussion', 'spanish', 'wood', 'showcase', 'artisan'],
  region: ['ES'],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above showcase pair for floating product callouts or musical note VFX',
    pickup_center: 'Center of the castanet pair for pickup or inspection attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granadillo_crimson',
      options: ['granadillo_crimson', 'ebony_gold', 'olivewood_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.18,
      step: 0.05
    },
    hasSilkTassels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRhythmArc: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.15
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Sevilla Granadillo Pair',
      values: { colorway: 'granadillo_crimson', accentColor: '', shellSpan: 1.0, hasSilkTassels: true, hasRhythmArc: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Minimal Studio Shells',
      values: { colorway: 'olivewood_teal', accentColor: '', shellSpan: 0.85, hasSilkTassels: false, hasRhythmArc: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Concert Ebony',
      values: { colorway: 'ebony_gold', accentColor: '', shellSpan: 1.18, hasSilkTassels: true, hasRhythmArc: true, openAmount: 0.55, nightMode: false }
    },
    night_or_state: {
      label: 'Tablao Night Showcase',
      values: { colorway: 'granadillo_crimson', accentColor: '#FF9E2C', shellSpan: 1.05, hasSilkTassels: true, hasRhythmArc: true, openAmount: 0.75, nightMode: true }
    },
    alt_silhouette: {
      label: 'Classic Olivewood Pair',
      values: { colorway: 'olivewood_teal', accentColor: '#E6B84C', shellSpan: 1.0, hasSilkTassels: true, hasRhythmArc: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'spanish_flamenco_guitar',
    'andalusian_folding_fan',
    'cajon_percussion_box',
    'velvet_music_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeSkinnedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granadillo_crimson', 'ebony_gold', 'olivewood_teal'], 'granadillo_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellSpan = clamp(options.shellSpan, 0.85, 1.18, 1.0);
  const hasSilkTassels = options.hasSilkTassels !== undefined ? Boolean(options.hasSilkTassels) : true;
  const hasRhythmArc = options.hasRhythmArc !== undefined ? Boolean(options.hasRhythmArc) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, shellSpan, hasSilkTassels, hasRhythmArc, openAmount, nightMode
  });

  const PALETTES = {
    granadillo_crimson: {
      wood: '#5C2218', woodInner: '#8F4A32', plinth: '#3B2218',
      velvet: '#6E1423', silk: '#C92A3E', brass: '#D4A24C', pearl: '#F6EFE2', glow: '#FF9E2C'
    },
    ebony_gold: {
      wood: '#232024', woodInner: '#4A3C35', plinth: '#282321',
      velvet: '#2B1B2E', silk: '#D8A336', brass: '#E6BD5C', pearl: '#FFF8EC', glow: '#FFCA3A'
    },
    olivewood_teal: {
      wood: '#8E5B32', woodInner: '#B88754', plinth: '#4A3220',
      velvet: '#173E43', silk: '#237A82', brass: '#C88752', pearl: '#F3F7F4', glow: '#38E0D4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.granadillo_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = shellSpan;
  const footH = 0.026 * S;
  const plinthW = 0.90 * S;
  const plinthH = 0.125 * S;
  const plinthD = 0.56 * S;
  const trayH = 0.040 * S;
  const trayTopY = footH + plinthH + trayH * 0.5;
  const rShellBase = 0.142 * S;
  const shellDomeH = 0.068 * S;
  const shellWallT = 0.018 * S;
  const cradleX = 0.215 * S;
  const cradleTopY = trayTopY + 0.22 * S;
  const arcCenterY = cradleTopY + 0.07 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, trayH, trayTopY,
    rShellBase, shellDomeH, shellWallT, cradleX, cradleTopY, arcCenterY
  });

  const matWood = makeMat('mat_castanet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.34, metalness: 0.04, clearcoat: 0.58, clearcoatRoughness: 0.20, hdrClearcoat: 0.72
  });
  const matWoodInner = makeMat('mat_castanet_wood_inner', 'wood_natural', {
    color: pal.woodInner, roughness: 0.66, metalness: 0.02
  });
  const matPlinth = makeMat('mat_castanet_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.74, metalness: 0.02
  });
  const matVelvet = makeMat('mat_castanet_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSilk = makeMat('mat_castanet_silk', 'cloth_accent', {
    color: pal.silk, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_castanet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPearl = makeMat('mat_castanet_pearl', 'secondary_trim', {
    color: pal.pearl, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.80
  });
  const matGlow = makeMat('mat_castanet_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granadillo_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_castanet_wood) matByName.mat_castanet_wood.color.set(p.wood);
    if (matByName.mat_castanet_wood_inner) matByName.mat_castanet_wood_inner.color.set(p.woodInner);
    if (matByName.mat_castanet_plinth) matByName.mat_castanet_plinth.color.set(p.plinth);
    if (matByName.mat_castanet_velvet) matByName.mat_castanet_velvet.color.set(p.velvet);
    if (matByName.mat_castanet_silk) matByName.mat_castanet_silk.color.set(p.silk);
    if (matByName.mat_castanet_brass) matByName.mat_castanet_brass.color.set(p.brass);
    if (matByName.mat_castanet_pearl) matByName.mat_castanet_pearl.color.set(p.pearl);
    if (matByName.mat_castanet_glow) {
      matByName.mat_castanet_glow.color.set(g);
      setDayEmissive(matByName.mat_castanet_glow, g, 0.24);
      setNightEmissive(matByName.mat_castanet_glow, g, 1.45);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.39));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const trayGeo = makeRecessedPanel(L.plinthW * 0.88, L.trayH, L.plinthD * 0.84, 0.030 * S, L.trayH * 0.58, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('plinth_velvet_tray', trayGeo, matPlinth));
  trayMesh.position.set(0, L.footH + L.plinthH + L.trayH * 0.34, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const cushionGeo = makeRoundedBox(L.plinthW * 0.78, 0.022 * S, L.plinthD * 0.71, 0.009 * S, 2, 2.25);
  const cushionMesh = markNamedPart(makeMesh('plinth_velvet_cushion', cushionGeo, matVelvet));
  cushionMesh.position.set(0, L.footH + L.plinthH + 0.014 * S, 0);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const trimStrip = makeMesh('plinth_glow_accent', makeRoundedBox(L.plinthW * 0.68, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
  trimStrip.position.set(0, L.footH + 0.022 * S, L.plinthD * 0.5 + 0.002 * S);
  animGroup.add(trimStrip);

  const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.35 * S, 0.072 * S, 0.026 * S, 0.008 * S, 2, 2.6)), matBrass));
  mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.008 * S, [0, 0.008 * S, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_castanet_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1410';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F6EFE2';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CASTANUELAS DE SEVILLA', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 20px sans-serif';
    ctx2d.fillText('HEMBRA  •  MACHO  •  ARTESANAL', w * 0.5, h * 0.72, w - 64);
  }, {
    width: 512, height: 128, roughness: 0.30, metalness: 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaqueDecal, [0.31 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearPlate = markNamedPart(makeMesh('plinth_rear_maker_plate', makeRecessedPanel(L.plinthW * 0.42, L.plinthH * 0.58, 0.022 * S, 0.016 * S, 0.010 * S, 0.005 * S), matBrass));
  rearPlate.rotation.y = Math.PI;
  rearPlate.position.set(0, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(rearPlate);

  function buildHollowShellGeo(rOuter, wallT, domeH) {
    const pairs = [
      [0, domeH],
      [rOuter * 0.32, domeH * 0.96],
      [rOuter * 0.66, domeH * 0.78],
      [rOuter * 0.92, domeH * 0.44],
      [rOuter, 0.012 * S],
      [rOuter * 0.97, 0],
      [rOuter - wallT, 0],
      [rOuter * 0.85 - wallT, domeH * 0.28],
      [rOuter * 0.55 - wallT, domeH * 0.56],
      [rOuter * 0.22 - wallT, domeH * 0.70],
      [0, domeH - wallT]
    ];
    return makeLatheProfile(pairs, 20, [0.84, 1.0, 1.18]);
  }

  function buildEarBridgeGeo(rOuter) {
    const ew = rOuter * 0.46;
    const eh = rOuter * 0.34;
    return bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-ew, -eh * 0.45],
      [ew, -eh * 0.45],
      [ew * 0.84, eh * 0.55],
      [ew * 0.28, eh * 0.40],
      [0, eh * 0.24],
      [-ew * 0.28, eh * 0.40],
      [-ew * 0.84, eh * 0.55]
    ], 0.024 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  }

  const collarGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.042 * S, 0.012 * S], [0.026 * S, 0.024 * S], [0, 0.024 * S]], 14);
  const grommetGeo = new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 8, 12);
  const rosetteRingGeo = new THREE.TorusGeometry(0.040 * S, 0.0055 * S, 8, 18);
  const cabochonGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.007 * S], [0.012 * S, 0.013 * S], [0, 0.014 * S]], 14);
  const beadGeo = makeLatheProfile([[0, 0], [0.013 * S, 0.004 * S], [0.019 * S, 0.016 * S], [0.013 * S, 0.028 * S], [0, 0.032 * S]], 12);
  const tasselCapGeo = makeLatheProfile([[0, 0.026 * S], [0.011 * S, 0.024 * S], [0.020 * S, 0.006 * S], [0.022 * S, 0], [0, 0]], 12);

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const pitchScale = sgn > 0 ? 1.04 : 0.97;
    const rShell = L.rShellBase * pitchScale;
    const domeH = L.shellDomeH * pitchScale;
    const cx = sgn * L.cradleX;
    const baseY = L.footH + L.plinthH + 0.020 * S;

    const cradleCollar = makeMesh(`cradle_base_${sideTag}`, collarGeo, matBrass);
    cradleCollar.position.set(cx, baseY, -0.04 * S);
    animGroup.add(cradleCollar);

    const hubPos = [cx, L.cradleTopY - 0.055 * S, -0.055 * S];
    makeStrutBetween(`cradle_stem_${sideTag}`, [cx, baseY + 0.012 * S, -0.04 * S], hubPos, [0.014 * S, 0.011 * S], matBrass, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween(`cradle_rear_brace_${sideTag}`, [cx, baseY + 0.010 * S, -0.145 * S], hubPos, 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

    for (const ps of [-1, 1]) {
      const pTag = ps > 0 ? 'a' : 'b';
      const prongGeo = makeTaperedTube([
        hubPos,
        [cx + ps * 0.075 * S, L.cradleTopY - 0.032 * S, -0.015 * S],
        [cx + ps * 0.095 * S, L.cradleTopY - 0.008 * S, 0.038 * S]
      ], [0.009 * S, 0.008 * S, 0.007 * S], 10, 8);
      animGroup.add(makeMesh(`cradle_prong_${sideTag}_${pTag}`, prongGeo, matBrass));
      prongGeo.dispose();

      const pad = makeMesh(`cradle_pad_${sideTag}_${pTag}`, makeRoundedBox(0.028 * S, 0.014 * S, 0.036 * S, 0.005 * S, 1, 2.4), matVelvet);
      pad.position.set(cx + ps * 0.095 * S, L.cradleTopY - 0.004 * S, 0.038 * S);
      animGroup.add(pad);
    }

    const castanetPivot = markNamedPart(mountPivotAtLocal(`castanet_${sideTag}_pivot`, animGroup, [cx, L.cradleTopY + 0.022 * S, 0.015 * S], {
      role: 'showcase_mount', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-25, 25] }
    }));
    const castanetTilt = makeOffsetGroup(castanetPivot, `castanet_${sideTag}_tilt_offset`, {
      rot: [0.46, -sgn * 0.24, sgn * 0.06]
    });

    const shellGeo = buildHollowShellGeo(rShell, L.shellWallT, domeH);
    const earGeo = buildEarBridgeGeo(rShell);

    const lowerShell = markNamedPart(makeMesh(`castanet_${sideTag}_shell_lower`, shellGeo, matWood));
    lowerShell.rotation.z = Math.PI;
    lowerShell.position.set(0, -0.004 * S, 0);
    castanetTilt.add(lowerShell);

    const lowerCavityLiner = makeMesh(`castanet_${sideTag}_cavity_lower`, makeLatheProfile([
      [0, domeH * 0.62], [rShell * 0.42, domeH * 0.46], [rShell * 0.72, 0.010 * S], [0, 0.010 * S]
    ], 16, [0.80, 1.0, 1.12]), matWoodInner);
    lowerCavityLiner.rotation.z = Math.PI;
    lowerCavityLiner.position.set(0, -0.002 * S, 0);
    castanetTilt.add(lowerCavityLiner);

    const lowerEar = makeMesh(`castanet_${sideTag}_ear_lower`, earGeo, matWood);
    lowerEar.position.set(0, -0.015 * S, -rShell * 1.14);
    castanetTilt.add(lowerEar);

    const clapperPivot = markNamedPart(mountPivotAtLocal(`clapper_${sideTag}_pivot`, castanetTilt, [0, 0.006 * S, -rShell * 1.18], {
      role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [-44, 0] }, defaultOpenRatio: openAmount
    }));
    const clapperOffset = makeOffsetGroup(clapperPivot, `clapper_${sideTag}_open_offset`, {
      rot: [-openAmount * 0.64, 0, 0]
    });

    const upperShell = markNamedPart(makeMesh(`castanet_${sideTag}_shell_upper`, shellGeo, matWood));
    upperShell.position.set(0, 0.002 * S, rShell * 1.18);
    clapperOffset.add(upperShell);

    const upperCavityLiner = makeMesh(`castanet_${sideTag}_cavity_upper`, makeLatheProfile([
      [0, domeH * 0.62], [rShell * 0.42, domeH * 0.46], [rShell * 0.72, 0.010 * S], [0, 0.010 * S]
    ], 16, [0.80, 1.0, 1.12]), matWoodInner);
    upperCavityLiner.position.set(0, 0.002 * S, rShell * 1.18);
    clapperOffset.add(upperCavityLiner);

    const upperEar = makeMesh(`castanet_${sideTag}_ear_upper`, earGeo, matWood);
    upperEar.position.set(0, 0.012 * S, 0.04 * S * pitchScale);
    clapperOffset.add(upperEar);

    for (const gx of [-1, 1]) {
      const grom = makeMesh(`castanet_${sideTag}_grommet_${gx > 0 ? 'l' : 'r'}`, grommetGeo, matBrass);
      grom.rotation.x = Math.PI * 0.5;
      grom.position.set(gx * rShell * 0.24, 0.018 * S, 0.02 * S);
      clapperOffset.add(grom);
    }

    const rosetteRing = makeMesh(`castanet_${sideTag}_rosette_ring`, rosetteRingGeo, matBrass);
    rosetteRing.rotation.x = Math.PI * 0.5;
    rosetteRing.position.set(0, domeH - 0.004 * S, rShell * 1.18);
    const rosetteGem = makeMesh(`castanet_${sideTag}_rosette_pearl`, cabochonGeo, matPearl);
    rosetteGem.position.set(0, domeH - 0.006 * S, rShell * 1.18);
    clapperOffset.add(rosetteRing, rosetteGem);

    if (sgn < 0) {
      const hembraNotch = makeMesh('castanet_hembra_pitch_inlay', makeRoundedBox(0.014 * S, 0.010 * S, 0.028 * S, 0.003 * S, 1, 2.4), matPearl);
      hembraNotch.position.set(0, 0.023 * S, -0.008 * S);
      clapperOffset.add(hembraNotch);
    }

    if (hasSilkTassels) {
      const earWorldX = cx + sgn * 0.015 * S;
      const earWorldY = L.cradleTopY + 0.095 * S;
      const earWorldZ = -0.125 * S;
      const beadX = cx + sgn * 0.135 * S;
      const beadY = L.cradleTopY + 0.068 * S;
      const beadZ = -0.055 * S;

      const cordGeo = makeTaperedTube([
        [earWorldX - 0.032 * S, earWorldY - 0.010 * S, earWorldZ],
        [earWorldX - 0.018 * S, earWorldY + 0.088 * S, earWorldZ - 0.015 * S],
        [cx + sgn * 0.078 * S, earWorldY + 0.092 * S, earWorldZ + 0.025 * S],
        [beadX, beadY + 0.014 * S, beadZ],
        [earWorldX + 0.032 * S, earWorldY - 0.010 * S, earWorldZ]
      ], 0.0075 * S, 20, 8, { profile: 'round' });
      animGroup.add(makeMesh(`castanet_cord_${sideTag}`, cordGeo, matSilk));
      cordGeo.dispose();

      const bead = makeMesh(`castanet_cord_bead_${sideTag}`, beadGeo, matBrass);
      bead.position.set(beadX, beadY - 0.014 * S, beadZ);
      animGroup.add(bead);

      const tasselCap = makeMesh(`castanet_tassel_cap_${sideTag}`, tasselCapGeo, matBrass);
      tasselCap.position.set(beadX, beadY - 0.036 * S, beadZ);
      animGroup.add(tasselCap);

      makeSkinnedTube(`castanet_tassel_${sideTag}`, [
        [beadX, beadY - 0.028 * S, beadZ],
        [beadX + sgn * 0.010 * S, beadY - 0.082 * S, beadZ + 0.010 * S],
        [beadX + sgn * 0.016 * S, beadY - 0.138 * S, beadZ + 0.024 * S],
        [beadX + sgn * 0.020 * S, beadY - 0.175 * S, beadZ + 0.032 * S]
      ], [0.015 * S, 0.022 * S, 0.026 * S, 0.018 * S], matSilk, {
        boneCount: 3,
        bonePrefix: `tassel_${sideTag}`,
        parent: animGroup,
        tubularSeg: 12,
        radialSeg: 10
      });
    }

    shellGeo.dispose();
    earGeo.dispose();
  }

  collarGeo.dispose();
  grommetGeo.dispose();
  rosetteRingGeo.dispose();
  cabochonGeo.dispose();
  beadGeo.dispose();
  tasselCapGeo.dispose();

  if (hasRhythmArc) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.arcCenterY, -0.02 * S], {
      role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
    }));
    const rArc = 0.44 * S;
    const arcGeo = new THREE.TorusGeometry(rArc, 0.011 * S, 8, 28, Math.PI * 1.45);
    const arcMesh = makeMesh('showcase_rhythm_arc', arcGeo, matBrass);
    arcMesh.rotation.set(0.36, 0.18, 0.35);
    arcMesh.userData.allowFloat = true;
    ringPivot.add(arcMesh);
    arcGeo.dispose();

    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (const [oi, ang] of [[1, 0.35], [2, 0.35 + Math.PI * 1.45]]) {
      const orb = makeMesh(`showcase_rhythm_node_${oi}`, orbGeo, matGlow, false);
      const localPos = new THREE.Vector3(Math.cos(ang) * rArc, Math.sin(ang) * rArc, 0);
      localPos.applyEuler(arcMesh.rotation);
      orb.position.copy(localPos);
      orb.userData.allowFloat = true;
      ringPivot.add(orb);
    }
    orbGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.arcCenterY + 0.46 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('pickup_center', animGroup, [0, L.cradleTopY + 0.02 * S, 0.02 * S], [0, 0, 0], {
    provides: 'pickup',
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_castanets_showcase',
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