// Asset: subwoofer_bass_box | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Pro-stage active subwoofer bass box with recessed baffle, sculpted driver(s), bass-reflex ports, pole-mount cup, and rear Class-D amp panel.
// Archetype: ergonomic_furniture | Rig: static_diorama | Alignment: auto-bottom

export const meta = {
  id: 'subwoofer_bass_box',
  name: 'Subwoofer Bass Box',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'audio_equipment', 'stackable_top', 'pole_mount_base', 'customizable_colorway'],
  sceneTags: ['music_stage', 'subwoofer', 'speaker', 'bass', 'audio', 'concert', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center pole-mount cup and stacking deck for mid-high speakers or stage gear',
    rear_input_port: 'Rear XLR and Speakon audio input panel for stage cabling'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'touring_obsidian',
      options: ['touring_obsidian', 'studio_walnut', 'neon_club']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.52,
      max: 0.84,
      step: 0.04
    },
    driverConfig: {
      type: 'select',
      group: 'structure',
      default: 'single_18',
      options: ['single_18', 'dual_15']
    },
    hasProtectiveGrille: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Touring 18" Stage Sub',
      values: { colorway: 'touring_obsidian', accentColor: '', cabinetWidth: 0.66, driverConfig: 'single_18', hasProtectiveGrille: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Sub (Armored)',
      values: { colorway: 'studio_walnut', accentColor: '', cabinetWidth: 0.52, driverConfig: 'single_18', hasProtectiveGrille: true, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Festival Dual-15 Armored Sub',
      values: { colorway: 'touring_obsidian', accentColor: '', cabinetWidth: 0.84, driverConfig: 'dual_15', hasProtectiveGrille: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Club Night Bass Rig',
      values: { colorway: 'neon_club', accentColor: '#00E5FF', cabinetWidth: 0.68, driverConfig: 'single_18', hasProtectiveGrille: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Walnut Dual-15 Sub',
      values: { colorway: 'studio_walnut', accentColor: '#FF9E2C', cabinetWidth: 0.78, driverConfig: 'dual_15', hasProtectiveGrille: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_monitor_wedge',
    'pa_line_array_speaker',
    'dj_mixer_console',
    'studio_mic_boom_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['touring_obsidian', 'studio_walnut', 'neon_club'], 'touring_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.52, 0.84, 0.66);
  const driverConfig = pick(options.driverConfig, ['single_18', 'dual_15'], 'single_18');
  const hasProtectiveGrille = options.hasProtectiveGrille !== undefined ? Boolean(options.hasProtectiveGrille) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, driverConfig, hasProtectiveGrille, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    touring_obsidian: { cabinet: '#2D323B', baffle: '#1F232A', cone: '#383E4A', surround: '#1B1E24', metal: '#8E99A8', brass: '#D4A24C', led: '#00E5FF' },
    studio_walnut:    { cabinet: '#7C512E', baffle: '#262423', cone: '#3B3530', surround: '#1D1B1A', metal: '#B8C4D0', brass: '#E0AC4F', led: '#FF9E2C' },
    neon_club:        { cabinet: '#242936', baffle: '#191D28', cone: '#2F3648', surround: '#141720', metal: '#9AA8BA', brass: '#D9A74A', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.touring_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const isDual = driverConfig === 'dual_15';
  const cabW = (isDual ? Math.max(cabinetWidth * 1.38, 0.94) : cabinetWidth) * S;
  const cabH = (isDual ? 0.66 : 0.72) * S;
  const cabD = (isDual ? 0.60 : 0.64) * S;
  const footH = 0.040 * S;
  const cabBaseY = footH;
  const cabCenterY = footH + cabH * 0.5;
  const wallBorder = 0.046 * S;
  const baffleRecessD = 0.052 * S;
  const innerW = cabW - wallBorder * 2;
  const innerH = cabH - wallBorder * 2;
  const baffleFrontZ = cabD * 0.5 - baffleRecessD + 0.008 * S;
  const portH = 0.082 * S;
  const rDriver = isDual
    ? Math.min(innerW * 0.225, (innerH - portH - 0.05 * S) * 0.44)
    : Math.min(innerW * 0.41, (innerH - portH - 0.05 * S) * 0.45);
  const driverY = cabBaseY + wallBorder + portH + 0.036 * S + rDriver;
  const smoothCab = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, isDual, cabW, cabH, cabD, footH, cabBaseY, cabCenterY,
    wallBorder, baffleRecessD, innerW, innerH, baffleFrontZ,
    portH, rDriver, driverY, smoothCab
  });

  const matCabinet = makeMat('mat_sub_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: colorway === 'studio_walnut' ? 0.74 : 0.80, metalness: 0.04,
    microKind: colorway === 'studio_walnut' ? 'wood' : 'leather'
  });
  const matBaffle = makeMat('mat_sub_baffle', 'secondary_trim', {
    color: pal.baffle, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matCone = makeMat('mat_sub_cone', 'cloth_accent', {
    color: pal.cone, roughness: 0.70, metalness: 0.06, microKind: 'carbon_weave'
  });
  const matSurround = makeMat('mat_sub_surround', 'secondary_trim', {
    color: pal.surround, roughness: 0.58, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_sub_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_sub_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLed = makeMat('mat_sub_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.touring_obsidian;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sub_cabinet) matByName.mat_sub_cabinet.color.set(p.cabinet);
    if (matByName.mat_sub_baffle) matByName.mat_sub_baffle.color.set(p.baffle);
    if (matByName.mat_sub_cone) matByName.mat_sub_cone.color.set(p.cone);
    if (matByName.mat_sub_surround) matByName.mat_sub_surround.color.set(p.surround);
    if (matByName.mat_sub_metal) matByName.mat_sub_metal.color.set(p.metal);
    if (matByName.mat_sub_brass) matByName.mat_sub_brass.color.set(p.brass);
    if (matByName.mat_sub_led) {
      matByName.mat_sub_led.color.set(gHex);
      setDayEmissive(matByName.mat_sub_led, gHex, 0.24);
      setNightEmissive(matByName.mat_sub_led, gHex, 1.55);
    }
  });

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallBorder, L.baffleRecessD, 0.020 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('sub_cabinet_shell', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const baffleLinerGeo = makeRoundedBox(L.innerW - 0.010 * S, L.innerH - 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const baffleLiner = markNamedPart(makeMesh('sub_baffle_liner', baffleLinerGeo, matBaffle));
  baffleLiner.position.set(0, L.cabCenterY, L.baffleFrontZ - 0.002 * S);
  animGroup.add(baffleLiner);
  baffleLinerGeo.dispose();

  const rFootTop = 0.044 * S;
  const rFootBot = 0.052 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootBot, 0.012 * S], [rFootTop, L.footH], [rFootTop, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, 0], [rFootTop + 0.005 * S, 0], [rFootTop + 0.005 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.068 * S, 0.014 * S, 2, L.smoothCab));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.cabW * 0.5 - 0.088 * S);
      const fz = sz * (L.cabD * 0.5 - 0.088 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`sub_foot_${tag}`, footGeo, matSurround);
      foot.position.set(fx, 0, fz);
      const fCollar = makeMesh(`sub_foot_collar_${tag}`, footCollarGeo, matMetal);
      fCollar.position.set(fx, L.footH - 0.010 * S, fz);
      animGroup.add(foot, fCollar);

      for (const sy of [-1, 1]) {
        const cTag = `${tag}_${sy > 0 ? 't' : 'd'}`;
        const corner = makeMesh(`sub_corner_${cTag}`, cornerGeo, matMetal);
        corner.position.set(
          sx * (L.cabW * 0.5 - 0.024 * S),
          L.cabCenterY + sy * (L.cabH * 0.5 - 0.024 * S),
          sz * (L.cabD * 0.5 - 0.024 * S)
        );
        const rivet = makeMesh(`sub_corner_rivet_${cTag}`, rivetGeo, matBrass);
        rivet.position.set(
          sx * (L.cabW * 0.5 + 0.008 * S),
          L.cabCenterY + sy * (L.cabH * 0.5 - 0.022 * S),
          sz * (L.cabD * 0.5 - 0.022 * S)
        );
        animGroup.add(corner, rivet);
      }
    }
  }
  footGeo.dispose(); footCollarGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  const driverOffsetsX = L.isDual ? [-L.innerW * 0.245, L.innerW * 0.245] : [0];
  const rBasketOut = L.rDriver;
  const rBasketIn = L.rDriver * 0.87;
  const rSurroundMid = L.rDriver * 0.80;
  const rConeOut = L.rDriver * 0.72;
  const rDust = L.rDriver * 0.27;

  const basketGeo = makeLatheProfile([
    [0, -0.012 * S], [rBasketOut, -0.012 * S], [rBasketOut, 0.012 * S], [rBasketIn, 0.018 * S],
    [rBasketIn, 0.002 * S], [0, 0.002 * S]
  ], 24);
  basketGeo.rotateX(Math.PI * 0.5);

  const surroundGeo = makeLatheProfile([
    [0, -0.006 * S], [rBasketIn + 0.004 * S, -0.006 * S], [rBasketIn + 0.004 * S, 0.012 * S],
    [rSurroundMid, 0.028 * S], [rConeOut, 0.008 * S], [rConeOut, -0.006 * S], [0, -0.006 * S]
  ], 24);
  surroundGeo.rotateX(Math.PI * 0.5);

  const coneGeo = makeLatheProfile([
    [0, -0.044 * S], [rConeOut + 0.004 * S, 0.008 * S], [rConeOut * 0.82, -0.006 * S],
    [rConeOut * 0.78, -0.002 * S], [rConeOut * 0.56, -0.022 * S], [rConeOut * 0.52, -0.018 * S],
    [rDust, -0.036 * S], [0, -0.036 * S]
  ], 24);
  coneGeo.rotateX(Math.PI * 0.5);

  const dustCapGeo = makeLatheProfile([
    [0, -0.036 * S], [rDust + 0.004 * S, -0.036 * S], [rDust * 0.92, -0.016 * S],
    [rDust * 0.60, 0.006 * S], [rDust * 0.25, 0.016 * S], [0, 0.018 * S]
  ], 20);
  dustCapGeo.rotateX(Math.PI * 0.5);

  const coilRingGeo = new THREE.TorusGeometry(rDust + 0.004 * S, 0.0055 * S, 8, 22);
  const ledRingGeo = new THREE.TorusGeometry(rBasketIn - 0.004 * S, 0.0045 * S, 8, 24);
  const boltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.014 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);

  for (const [dIdx, dx] of driverOffsetsX.entries()) {
    const tag = L.isDual ? (dIdx === 0 ? 'l' : 'r') : 'main';
    const basket = markNamedPart(makeMesh(`sub_woofer_basket_${tag}`, basketGeo, matMetal));
    basket.position.set(dx, L.driverY, L.baffleFrontZ + 0.006 * S);

    const surround = markNamedPart(makeMesh(`sub_woofer_surround_${tag}`, surroundGeo, matSurround));
    surround.position.set(dx, L.driverY, L.baffleFrontZ + 0.010 * S);

    const cone = markNamedPart(makeMesh(`sub_woofer_cone_${tag}`, coneGeo, matCone));
    cone.position.set(dx, L.driverY, L.baffleFrontZ + 0.012 * S);

    const dustCap = markNamedPart(makeMesh(`sub_woofer_dustcap_${tag}`, dustCapGeo, matSurround));
    dustCap.position.set(dx, L.driverY, L.baffleFrontZ + 0.014 * S);

    const coilRing = makeMesh(`sub_woofer_coil_ring_${tag}`, coilRingGeo, matBrass);
    coilRing.position.set(dx, L.driverY, L.baffleFrontZ - 0.018 * S);

    const ledRing = makeMesh(`sub_woofer_led_ring_${tag}`, ledRingGeo, matLed, false);
    ledRing.position.set(dx, L.driverY, L.baffleFrontZ + 0.020 * S);

    animGroup.add(basket, surround, cone, dustCap, coilRing, ledRing);

    const rBoltRing = (rBasketOut + rBasketIn) * 0.5;
    for (let bi = 0; bi < 8; bi++) {
      const ang = (bi / 8) * Math.PI * 2 + Math.PI / 8;
      const bolt = makeMesh(`sub_woofer_bolt_${tag}_${bi}`, boltGeo, matBrass);
      bolt.position.set(
        dx + Math.cos(ang) * rBoltRing,
        L.driverY + Math.sin(ang) * rBoltRing,
        L.baffleFrontZ + 0.016 * S
      );
      animGroup.add(bolt);
    }
  }
  basketGeo.dispose(); surroundGeo.dispose(); coneGeo.dispose();
  dustCapGeo.dispose(); coilRingGeo.dispose(); ledRingGeo.dispose(); boltGeo.dispose();

  const portY = L.cabBaseY + L.wallBorder + L.portH * 0.5 + 0.006 * S;
  const portCount = L.isDual ? 3 : 2;
  const portSpanW = (L.innerW - 0.044 * S) / portCount;
  const portBoxGeo = makeRecessedPanel(portSpanW - 0.016 * S, L.portH, 0.068 * S, 0.010 * S, 0.056 * S, 0.005 * S, { upAxis: '+z' });
  for (let pi = 0; pi < portCount; pi++) {
    const px = -L.innerW * 0.5 + 0.022 * S + portSpanW * (pi + 0.5);
    const port = markNamedPart(makeMesh(`sub_reflex_port_${pi + 1}`, portBoxGeo, matSurround));
    port.position.set(px, portY, L.baffleFrontZ - 0.016 * S);
    animGroup.add(port);
  }
  portBoxGeo.dispose();

  const ledPillGeo = makeRoundedBox(0.064 * S, 0.014 * S, 0.012 * S, 0.005 * S, 1, 2.4);
  const ledPill = markNamedPart(makeMesh('sub_front_status_led', ledPillGeo, matLed, false));
  ledPill.position.set(L.cabW * 0.5 - 0.11 * S, L.cabBaseY + L.cabH - L.wallBorder * 0.52, L.cabD * 0.5 + 0.002 * S);
  animGroup.add(ledPill);
  ledPillGeo.dispose();

  const badgeW = 0.145 * S;
  const badgeH = 0.032 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.010 * S, 0.004 * S, 1, 2.5));
  const badgeMesh = markNamedPart(makeMesh('sub_front_badge_plate', badgeGeo, matMetal));
  badgeMesh.position.set(0, L.cabBaseY + L.wallBorder * 0.52, L.cabD * 0.5 + 0.004 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_sub_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const label = L.isDual ? 'SUB-215 PRO' : 'SUB-1800 BASS';
    ctx2d.fillText(label, w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('sub_front_badge_decal', badgeMesh, matBadgeDecal, [badgeW * 0.90, badgeH * 0.84], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  if (hasProtectiveGrille) {
    const railZ = L.cabD * 0.5 - 0.004 * S;
    const railSpanX = L.innerW * 0.5 - 0.008 * S;
    const railCount = 5;
    const railY0 = L.driverY - L.rDriver * 0.84;
    const railY1 = L.driverY + L.rDriver * 0.84;
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.rDriver * 1.90, 0.028 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const cleat = markNamedPart(makeMesh(`sub_grille_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matMetal));
      cleat.position.set(sx * (railSpanX + 0.004 * S), L.driverY, railZ - 0.008 * S);
      animGroup.add(cleat);
    }
    cleatGeo.dispose();

    for (let ri = 0; ri < railCount; ri++) {
      const ry = railY0 + (railY1 - railY0) * (ri / (railCount - 1));
      makeStrutBetween(
        `sub_grille_bar_${ri + 1}`,
        [-railSpanX, ry, railZ],
        [railSpanX, ry, railZ],
        0.0085 * S,
        matMetal,
        { parent: animGroup, embed: 0.012 * S }
      );
    }
    makeStrutBetween(
      'sub_grille_brace_center',
      [0, railY0 - 0.014 * S, railZ - 0.006 * S],
      [0, railY1 + 0.014 * S, railZ - 0.006 * S],
      0.0075 * S,
      matMetal,
      { parent: animGroup, embed: 0.012 * S }
    );
  }

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const faceAxis = sx > 0 ? '+x' : '-x';
    const handlePocketGeo = makeRecessedPanel(0.036 * S, 0.145 * S, 0.195 * S, 0.018 * S, 0.026 * S, 0.007 * S, { upAxis: faceAxis });
    const handlePocket = markNamedPart(makeMesh(`sub_side_handle_${tag}`, handlePocketGeo, matMetal));
    handlePocket.position.set(sx * (L.cabW * 0.5 - 0.010 * S), L.cabCenterY + 0.02 * S, 0);
    animGroup.add(handlePocket);
    handlePocketGeo.dispose();

    const gx = sx * (L.cabW * 0.5 - 0.006 * S);
    makeStrutBetween(
      `sub_handle_grip_${tag}`,
      [gx, L.cabCenterY + 0.02 * S, -0.078 * S],
      [gx, L.cabCenterY + 0.02 * S, 0.078 * S],
      0.011 * S,
      matSurround,
      { parent: animGroup, embed: 0.012 * S }
    );
  }

  const rPoleFlange = 0.068 * S;
  const rPoleSocket = 0.024 * S;
  const poleCupGeo = makeLatheProfile([
    [0, -0.014 * S], [rPoleFlange, -0.014 * S], [rPoleFlange, 0.009 * S],
    [rPoleSocket + 0.012 * S, 0.012 * S], [rPoleSocket, 0.012 * S],
    [rPoleSocket, -0.008 * S], [0, -0.008 * S]
  ], 18);
  const poleCup = markNamedPart(makeMesh('sub_top_pole_cup', poleCupGeo, matMetal));
  poleCup.position.set(0, L.cabBaseY + L.cabH, 0);
  animGroup.add(poleCup);
  poleCupGeo.dispose();

  const stackPadGeo = makeRoundedBox(0.095 * S, 0.010 * S, 0.095 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`sub_top_stack_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stackPadGeo, matSurround);
      pad.position.set(sx * (L.cabW * 0.5 - 0.11 * S), L.cabBaseY + L.cabH + 0.003 * S, sz * (L.cabD * 0.5 - 0.11 * S));
      animGroup.add(pad);
    }
  }
  stackPadGeo.dispose();

  const ampW = Math.min(L.cabW * 0.68, 0.48 * S);
  const ampH = L.cabH * 0.56;
  const ampD = 0.026 * S;
  const ampZ = -L.cabD * 0.5 - 0.004 * S;
  const ampPlateGeo = makeRecessedPanel(ampW, ampH, ampD, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const ampPlate = markNamedPart(makeMesh('sub_rear_amp_plate', ampPlateGeo, matMetal));
  ampPlate.position.set(0, L.cabCenterY, ampZ);
  animGroup.add(ampPlate);
  ampPlateGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, ampH * 0.74, 0.022 * S, 0.002 * S, 1, 2.6));
  const finCount = 7;
  const finStartX = -ampW * 0.38;
  const finStepX = (ampW * 0.34) / (finCount - 1);
  for (let fi = 0; fi < finCount; fi++) {
    const fin = makeMesh(`sub_rear_heatsink_fin_${fi + 1}`, finGeo, matSurround);
    fin.position.set(finStartX + fi * finStepX, L.cabCenterY, ampZ - 0.012 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const ctrlPlateW = ampW * 0.42;
  const ctrlPlateH = ampH * 0.76;
  const ctrlPlateGeo = makeRoundedBox(ctrlPlateW, ctrlPlateH, 0.008 * S, 0.003 * S, 1, 2.5);
  const ctrlPlate = markNamedPart(makeMesh('sub_rear_ctrl_panel', ctrlPlateGeo, matBaffle));
  ctrlPlate.position.set(ampW * 0.20, L.cabCenterY, ampZ - 0.008 * S);
  animGroup.add(ctrlPlate);
  ctrlPlateGeo.dispose();

  const matAmpDecal = makeCanvasDecal('mat_sub_amp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7A8A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLASS-D 1800W', w * 0.5, 42, w - 32);
    ctx2d.fillStyle = '#9AA8BA';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('GAIN       X-OVER', w * 0.5, 86, w - 32);
    ctx2d.fillText('XLR IN    LINK OUT', w * 0.5, 224, w - 32);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('sub_rear_amp_decal', ctrlPlate, matAmpDecal, [ctrlPlateW * 0.90, ctrlPlateH * 0.90], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rKnob = 0.015 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob, 0], [rKnob, 0.016 * S], [rKnob * 0.84, 0.020 * S], [0, 0.020 * S]
  ], 12);
  knobGeo.rotateX(-Math.PI * 0.5);
  const jackGeo = new THREE.TorusGeometry(0.013 * S, 0.004 * S, 8, 14);
  for (const [ki, kx] of [[1, ampW * 0.12], [2, ampW * 0.28]]) {
    const knob = makeMesh(`sub_rear_knob_${ki}`, knobGeo, matBrass);
    knob.position.set(kx, L.cabCenterY + ctrlPlateH * 0.06, ampZ - 0.012 * S);
    const jack = makeMesh(`sub_rear_xlr_${ki}`, jackGeo, matMetal);
    jack.position.set(kx, L.cabCenterY - ctrlPlateH * 0.24, ampZ - 0.014 * S);
    animGroup.add(knob, jack);
  }
  knobGeo.dispose(); jackGeo.dispose();

  const rearLed = makeMesh('sub_rear_power_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matLed, false);
  rearLed.position.set(ampW * 0.34, L.cabCenterY + ctrlPlateH * 0.30, ampZ - 0.014 * S);
  animGroup.add(rearLed);

  addSocket('top_stack', animGroup, [0, L.cabBaseY + L.cabH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('rear_input_port', animGroup, [ampW * 0.12, L.cabCenterY - ctrlPlateH * 0.24, ampZ - 0.016 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addAutoCollider(animGroup, {
    name: 'col_subwoofer_body',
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