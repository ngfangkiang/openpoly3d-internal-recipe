// Asset: velvet_wand_tray | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Tabletop velvet-lined arcane wand presentation tray with turned brass feet, cushioned channels & 0-3 sculpted wands.
export const meta = {
  id: 'velvet_wand_tray',
  name: 'Velvet Wand Tray',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'display_tray', 'wand_holder', 'customizable_colorway'],
  sceneTags: ['dungeon', 'magic', 'wand', 'tray', 'velvet', 'shop', 'fantasy', 'prop', 'arcane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front cushioned velvet channel for displaying a wand or small relic',
    slot_2: 'Center cushioned velvet channel for displaying a primary hero wand',
    slot_3: 'Rear cushioned velvet channel for displaying a wand or small relic',
    interior_socket: 'Center of the velvet tray bed for small arcane props or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_mahogany',
      options: ['crimson_mahogany', 'midnight_ebony', 'emerald_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.82,
      step: 0.02
    },
    wandCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 3,
      step: 1
    },
    hasCornerFiligree: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Wand Tray',
      values: { colorway: 'crimson_mahogany', accentColor: '', trayWidth: 0.62, wandCount: 3, hasCornerFiligree: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Apprentice Tray',
      values: { colorway: 'emerald_walnut', accentColor: '', trayWidth: 0.48, wandCount: 0, hasCornerFiligree: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Master Presentation Tray',
      values: { colorway: 'crimson_mahogany', accentColor: '#FF9E2C', trayWidth: 0.82, wandCount: 3, hasCornerFiligree: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Enchanted Showcase',
      values: { colorway: 'midnight_ebony', accentColor: '#00E5FF', trayWidth: 0.66, wandCount: 2, hasCornerFiligree: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Single Elder Wand Display',
      values: { colorway: 'emerald_walnut', accentColor: '#FF3B6B', trayWidth: 0.56, wandCount: 1, hasCornerFiligree: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arcane_spellbook_stand',
    'crystal_potion_rack',
    'enchanted_brass_scale',
    'wizard_display_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_mahogany', 'midnight_ebony', 'emerald_walnut'], 'crimson_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.48, 0.82, 0.62);
  const wandCount = clampInt(options.wandCount, 0, 3, 3);
  const hasCornerFiligree = options.hasCornerFiligree !== undefined ? Boolean(options.hasCornerFiligree) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, wandCount, hasCornerFiligree, nightMode, scale: scaleVal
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
    crimson_mahogany: { wood: '#6E3726', velvet: '#8C1D35', piping: '#E0B454', brass: '#D4A24C', wandA: '#8B5A32', wandB: '#4A2B20', wandC: '#D8C7A8', gem: '#FF3B6B' },
    midnight_ebony:   { wood: '#343844', velvet: '#24306B', piping: '#C9D4E8', brass: '#B8C4D0', wandA: '#5A4A62', wandB: '#2E3342', wandC: '#C8D6E5', gem: '#00E5FF' },
    emerald_walnut:   { wood: '#7C5333', velvet: '#1F5E43', piping: '#E6C26E', brass: '#D9A74A', wandA: '#9C6B3F', wandB: '#523421', wandC: '#E8DAC0', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_mahogany;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = 0.34 * S;
  const trayH = 0.068 * S;
  const footH = 0.024 * S;
  const plinthH = 0.020 * S;
  const wallThick = 0.030 * S;
  const recessD = 0.044 * S;
  const innerW = trayW - wallThick * 2;
  const innerD = trayD - wallThick * 2;
  const plinthY = footH + plinthH * 0.5;
  const frameBotY = footH + plinthH;
  const frameCenterY = frameBotY + trayH * 0.5;
  const cavityFloorY = frameBotY + (trayH - recessD);
  const velvetH = 0.016 * S;
  const velvetTopY = cavityFloorY + velvetH;
  const dividerH = 0.020 * S;
  const slotPitch = innerD * 0.275;
  const wandRestY = velvetTopY + 0.013 * S;
  const rFoot = 0.020 * S;
  const rPiping = 0.0045 * S;
  const rHandle = 0.0085 * S;
  const L = strictLayout({
    S, trayW, trayD, trayH, footH, plinthH, wallThick, recessD, innerW, innerD,
    plinthY, frameBotY, frameCenterY, cavityFloorY, velvetH, velvetTopY,
    dividerH, slotPitch, wandRestY, rFoot, rPiping, rHandle, wandCount, hasCornerFiligree
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matPiping = makeMat('mat_tray_piping', 'secondary_trim', {
    color: pal.piping, roughness: 0.48, metalness: 0.14
  });
  const matBrass = makeMat('mat_tray_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWandA = makeMat('mat_wand_wood_a', 'wood_natural', {
    color: pal.wandA, roughness: 0.64, metalness: 0.04
  });
  const matWandB = makeMat('mat_wand_wood_b', 'primary_surface', {
    color: pal.wandB, roughness: 0.48, metalness: 0.05
  });
  const matWandC = makeMat('mat_wand_wood_c', 'secondary_trim', {
    color: pal.wandC, roughness: 0.54, metalness: 0.04
  });
  const matGem = makeMat('mat_arcane_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_mahogany;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
    if (matByName.mat_tray_piping) matByName.mat_tray_piping.color.set(p.piping);
    if (matByName.mat_tray_brass) matByName.mat_tray_brass.color.set(p.brass);
    if (matByName.mat_wand_wood_a) matByName.mat_wand_wood_a.color.set(p.wandA);
    if (matByName.mat_wand_wood_b) matByName.mat_wand_wood_b.color.set(p.wandB);
    if (matByName.mat_wand_wood_c) matByName.mat_wand_wood_c.color.set(p.wandC);
    if (matByName.mat_arcane_gem) {
      matByName.mat_arcane_gem.color.set(gHex);
      setDayEmissive(matByName.mat_arcane_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_arcane_gem, gHex, 1.35);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.020 * S, L.plinthH, L.trayD + 0.020 * S, 0.007 * S, 2, smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('tray_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const frameGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallThick, L.recessD, 0.011 * S, { upAxis: '+y' });
  const frameMesh = markNamedPart(makeMesh('tray_frame', frameGeo, matWood));
  frameMesh.position.set(0, L.frameCenterY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.55, 0],
    [L.rFoot * 0.95, L.footH * 0.34],
    [L.rFoot * 1.0, L.footH * 0.58],
    [L.rFoot * 0.68, L.footH * 0.84],
    [L.rFoot * 0.88, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  const footOffX = L.trayW * 0.5 - 0.042 * S;
  const footOffZ = L.trayD * 0.5 - 0.042 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * footOffX, 0, sz * footOffZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const velvetBedGeo = makeRoundedBox(L.innerW - 0.008 * S, L.velvetH, L.innerD - 0.008 * S, 0.006 * S, 2, smoothVal);
  const velvetBed = markNamedPart(makeMesh('velvet_bed', velvetBedGeo, matVelvet));
  velvetBed.position.set(0, L.cavityFloorY + L.velvetH * 0.5, 0);
  animGroup.add(velvetBed);
  velvetBedGeo.dispose();

  const dividerGeo = makeRoundedBox(L.innerW - 0.022 * S, L.dividerH, 0.018 * S, 0.007 * S, 2, 2.25);
  const dividerZs = [-L.slotPitch * 1.5, -L.slotPitch * 0.5, L.slotPitch * 0.5, L.slotPitch * 1.5];
  for (const [dIdx, dz] of dividerZs.entries()) {
    const divMesh = makeMesh(`velvet_divider_${dIdx + 1}`, dividerGeo, matVelvet);
    divMesh.position.set(0, L.velvetTopY + L.dividerH * 0.36, dz);
    animGroup.add(divMesh);
  }
  dividerGeo.dispose();

  const cradleGeo = makeRoundedBox(0.026 * S, L.dividerH * 0.85, L.innerD - 0.020 * S, 0.008 * S, 2, 2.25);
  for (const [cIdx, sx] of [-1, 1].entries()) {
    const cradle = makeMesh(`velvet_cradle_${cIdx === 0 ? 'r' : 'l'}`, cradleGeo, matVelvet);
    cradle.position.set(sx * (L.innerW * 0.5 - 0.072 * S), L.velvetTopY + L.dividerH * 0.25, 0);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  const pipeX = L.innerW * 0.5 - 0.009 * S;
  const pipeZ = L.innerD * 0.5 - 0.009 * S;
  const pipeY = L.velvetTopY + 0.002 * S;
  const pipingGeo = makeTaperedTube([
    [-pipeX, pipeY, -pipeZ],
    [pipeX, pipeY, -pipeZ],
    [pipeX, pipeY, pipeZ],
    [-pipeX, pipeY, pipeZ]
  ], L.rPiping, 36, 8, { closed: true, profile: 'round' });
  const pipingMesh = markNamedPart(makeMesh('velvet_piping', pipingGeo, matPiping));
  animGroup.add(pipingMesh);
  pipingGeo.dispose();

  const ribbonGeo = makeRoundedBox(0.015 * S, 0.006 * S, L.innerD - 0.026 * S, 0.0025 * S, 1, 2.6);
  const pinGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [rIdx, sx] of [-1, 1].entries()) {
    const rx = sx * (L.innerW * 0.28);
    const rib = makeMesh(`velvet_ribbon_${rIdx === 0 ? 'r' : 'l'}`, ribbonGeo, matPiping);
    rib.position.set(rx, L.velvetTopY + 0.002 * S, 0);
    animGroup.add(rib);

    for (const sz of [-1, 1]) {
      const pin = makeMesh(`velvet_ribbon_pin_${rIdx === 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matBrass);
      pin.position.set(rx, L.velvetTopY + 0.006 * S, sz * (L.innerD * 0.5 - 0.022 * S));
      animGroup.add(pin);
    }
  }
  ribbonGeo.dispose();
  pinGeo.dispose();

  const backMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.026 * S, 0.005 * S],
    [0.019 * S, 0.009 * S],
    [0, 0.010 * S]
  ], 12));
  const backMedallion = markNamedPart(makeMesh('tray_back_medallion', backMedallionGeo, matBrass));
  backMedallion.rotation.x = -Math.PI * 0.5;
  backMedallion.position.set(0, L.frameCenterY, -L.trayD * 0.5 - 0.002 * S);
  animGroup.add(backMedallion);
  backMedallionGeo.dispose();

  if (hasCornerFiligree) {
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.trayH + 0.012 * S, 0.044 * S, 0.008 * S, 1, 3.0));
    const cornerRivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cap = makeMesh(`corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
        cap.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.frameCenterY, sz * (L.trayD * 0.5 - 0.012 * S));
        animGroup.add(cap);

        const riv = makeMesh(`corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerRivetGeo, matBrass);
        riv.position.set(sx * (L.trayW * 0.5 - 0.004 * S), L.frameBotY + L.trayH + 0.006 * S, sz * (L.trayD * 0.5 - 0.004 * S));
        animGroup.add(riv);
      }
    }
    cornerCapGeo.dispose();
    cornerRivetGeo.dispose();

    const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.145 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const plate = markNamedPart(makeMesh(`handle_plate_${sideTag}`, handlePlateGeo, matBrass));
      plate.position.set(sx * (L.trayW * 0.5 + 0.004 * S), L.frameCenterY + 0.003 * S, 0);
      animGroup.add(plate);

      const hBarGeo = makeTaperedTube([
        [sx * (L.trayW * 0.5 + 0.004 * S), L.frameCenterY + 0.004 * S, -0.052 * S],
        [sx * (L.trayW * 0.5 + 0.032 * S), L.frameCenterY + 0.010 * S, -0.044 * S],
        [sx * (L.trayW * 0.5 + 0.036 * S), L.frameCenterY + 0.012 * S, 0],
        [sx * (L.trayW * 0.5 + 0.032 * S), L.frameCenterY + 0.010 * S, 0.044 * S],
        [sx * (L.trayW * 0.5 + 0.004 * S), L.frameCenterY + 0.004 * S, 0.052 * S]
      ], L.rHandle, 18, 8, { profile: 'round' });
      const handleBar = markNamedPart(makeMesh(`tray_handle_${sideTag}`, hBarGeo, matBrass));
      animGroup.add(handleBar);
      hBarGeo.dispose();
    }
    handlePlateGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.082 * S, 0.020 * S],
      [0.082 * S, 0.020 * S],
      [0.092 * S, 0],
      [0.082 * S, -0.020 * S],
      [-0.082 * S, -0.020 * S],
      [-0.092 * S, 0]
    ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const frontPlaque = markNamedPart(makeMesh('front_nameplate', plaqueGeo, matBrass));
    frontPlaque.position.set(0, L.frameCenterY, L.trayD * 0.5 + 0.006 * S);
    animGroup.add(frontPlaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1B12';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0B454';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARCANE WANDS', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 80, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('tray_front_plaque_decal', frontPlaque, matPlaqueDecal, [0.145 * S, 0.030 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const crestGem = makeMesh('front_crest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))), matGem, false);
    crestGem.position.set(0, L.frameBotY + L.trayH + 0.003 * S, L.trayD * 0.5 - L.wallThick * 0.5);
    animGroup.add(crestGem);
  }

  const wandLen = L.innerW - 0.075 * S;
  const activeSlots = wandCount === 1
    ? [1]
    : wandCount === 2
      ? [0, 2]
      : wandCount === 3
        ? [0, 1, 2]
        : [];
  const slotZCoords = [L.slotPitch, 0, -L.slotPitch];

  for (const sIdx of activeSlots) {
    const wz = slotZCoords[sIdx];
    const yawJitter = (rand() - 0.5) * 0.04;
    const isHero = sIdx === 1;
    const wLen = isHero ? wandLen : wandLen * 0.93;
    const rButt = (isHero ? 0.0135 : 0.0115) * S;
    const rTip = 0.0042 * S;
    const wMat = sIdx === 1 ? matWandA : (sIdx === 0 ? matWandB : matWandC);
    const dirSign = sIdx === 2 ? -1 : 1;

    const shaftGeo = makeLatheProfile([
      [0, -wLen * 0.5],
      [rButt * 0.82, -wLen * 0.5],
      [rButt * 1.15, -wLen * 0.44],
      [rButt * 0.92, -wLen * 0.34],
      [rButt * 1.08, -wLen * 0.22],
      [rButt * 0.78, -wLen * 0.14],
      [rButt * 0.64, wLen * 0.08],
      [rTip * 1.35, wLen * 0.36],
      [rTip, wLen * 0.49],
      [0, wLen * 0.5]
    ], 12);
    const shaftMesh = markNamedPart(makeMesh(`wand_${sIdx + 1}_shaft`, shaftGeo, wMat));
    shaftMesh.rotation.set(0, yawJitter, dirSign * (-Math.PI * 0.5));
    shaftMesh.position.set(0, L.wandRestY, wz);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, -0.012 * S],
      [rButt * 1.18, -0.012 * S],
      [rButt * 1.32, 0],
      [rButt * 1.18, 0.012 * S],
      [0, 0.012 * S]
    ], 10);
    const collarMesh = makeMesh(`wand_${sIdx + 1}_collar`, collarGeo, matBrass);
    collarMesh.rotation.set(0, yawJitter, dirSign * (-Math.PI * 0.5));
    collarMesh.position.set(dirSign * (-wLen * 0.16), L.wandRestY, wz);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry((isHero ? 0.0155 : 0.0125) * S, 0)));
    const pommelGem = makeMesh(`wand_${sIdx + 1}_gem`, pommelGeo, matGem, false);
    pommelGem.position.set(dirSign * (-wLen * 0.50 - 0.006 * S), L.wandRestY, wz);
    pommelGem.rotation.set(0.4, yawJitter + 0.6, 0.3);
    animGroup.add(pommelGem);
    pommelGeo.dispose();
  }

  addSocket('slot_1', animGroup, [0, L.wandRestY, L.slotPitch], [0, 0, 0], {
    accepts: ['weapon_melee', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.wandRestY, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'prop_small', 'pickup']
  });
  addSocket('slot_3', animGroup, [0, L.wandRestY, -L.slotPitch], [0, 0, 0], {
    accepts: ['weapon_melee', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.velvetTopY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wand_tray_body',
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