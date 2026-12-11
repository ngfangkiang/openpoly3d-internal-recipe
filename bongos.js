// Asset: bongos | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Twin Afro-Cuban percussion bongos (Macho & Hembra) with stave-sculpted shells, chrome hardware, and optional tripod stage stand.
export const meta = {
  id: 'bongos',
  name: 'Stage Bongos',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'stage_prop', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'bongos', 'percussion', 'drum', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center playing plane above the twin bongo bridge',
    slot_1: 'Macho (high-pitch) drumhead center strike zone for impact VFX or mallets',
    slot_2: 'Hembra (low-pitch) drumhead center strike zone for impact VFX or mallets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunburst_oak',
      options: ['sunburst_oak', 'caribbean_mahogany', 'studio_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasStageStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTuningLugs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.19,
      max: 0.30,
      step: 0.01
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunburst Stage Bongos',
      values: { colorway: 'sunburst_oak', accentColor: '', hasStageStand: true, hasTuningLugs: true, drumHeight: 0.24, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tabletop Folk Bongos',
      values: { colorway: 'caribbean_mahogany', accentColor: '', hasStageStand: false, hasTuningLugs: false, drumHeight: 0.19, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Concert Percussion Rig',
      values: { colorway: 'studio_obsidian', accentColor: '', hasStageStand: true, hasTuningLugs: true, drumHeight: 0.30, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Club Stage Bongos',
      values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', hasStageStand: true, hasTuningLugs: true, drumHeight: 0.26, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Lap Acoustic Pair',
      values: { colorway: 'caribbean_mahogany', accentColor: '#FF9E2C', hasStageStand: false, hasTuningLugs: true, drumHeight: 0.22, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'conga_drum_pair',
    'acoustic_guitar_stand',
    'stage_floor_monitor',
    'percussion_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunburst_oak', 'caribbean_mahogany', 'studio_obsidian'], 'sunburst_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
  const hasTuningLugs = options.hasTuningLugs !== undefined ? Boolean(options.hasTuningLugs) : true;
  const drumHeight = clamp(options.drumHeight, 0.19, 0.30, 0.24);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasStageStand, hasTuningLugs, drumHeight, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    sunburst_oak:       { wood: '#B86A2E', inlay: '#4A2B16', head: '#F3E5C8', chrome: '#C6D0DA', brass: '#D4A24C', rubber: '#2B2F36', glow: '#FF9E2C' },
    caribbean_mahogany: { wood: '#7D3526', inlay: '#D4A24C', head: '#EFE0BE', chrome: '#B8C4D0', brass: '#E2B24C', rubber: '#262A30', glow: '#FF5E3A' },
    studio_obsidian:    { wood: '#323844', inlay: '#C93B4B', head: '#F6EEDB', chrome: '#D0DAE4', brass: '#D8A84E', rubber: '#1F2329', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sunburst_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const shellH = drumHeight * S;
  const rMachoTop = 0.095 * S;
  const rMachoBelly = 0.103 * S;
  const rMachoBot = 0.078 * S;
  const rHembraTop = 0.120 * S;
  const rHembraBelly = 0.129 * S;
  const rHembraBot = 0.098 * S;
  const bridgeGap = 0.038 * S;
  const centerDist = rMachoBelly + rHembraBelly + bridgeGap;
  const xMacho = centerDist * 0.53;
  const xHembra = -centerDist * 0.47;
  const footRingH = 0.012 * S;
  const standH = hasStageStand ? 0.68 * S : 0;
  const drumBaseY = hasStageStand ? standH : footRingH;
  const drumTopY = drumBaseY + shellH + 0.014 * S;
  const bridgeX = (xMacho - rMachoBelly + xHembra + rHembraBelly) * 0.5;
  const bridgeW = bridgeGap + 0.036 * S;
  const bridgeH = Math.min(shellH * 0.42, 0.105 * S);
  const bridgeD = 0.064 * S;
  const bridgeY = drumBaseY + shellH * 0.50;
  const standSpreadR = 0.27 * S;

  const L = strictLayout({
    S, shellH, rMachoTop, rMachoBelly, rMachoBot, rHembraTop, rHembraBelly, rHembraBot,
    bridgeGap, centerDist, xMacho, xHembra, footRingH, standH, drumBaseY, drumTopY,
    bridgeX, bridgeW, bridgeH, bridgeD, bridgeY, standSpreadR,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matWood = makeMat('mat_bongo_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.03 });
  const matInlay = makeMat('mat_bongo_inlay', 'secondary_trim', { color: pal.inlay, roughness: 0.44, metalness: 0.06 });
  const matHead = makeMat('mat_bongo_head', 'organic_skin', { color: pal.head, roughness: 0.80, metalness: 0.0, microKind: 'leather' });
  const matChrome = makeMat('mat_bongo_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
  const matBrass = makeMat('mat_bongo_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
  const matRubber = makeMat('mat_bongo_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
  const matGlow = makeMat('mat_bongo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunburst_oak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bongo_wood) matByName.mat_bongo_wood.color.set(p.wood);
    if (matByName.mat_bongo_inlay) matByName.mat_bongo_inlay.color.set(p.inlay);
    if (matByName.mat_bongo_head) matByName.mat_bongo_head.color.set(p.head);
    if (matByName.mat_bongo_chrome) matByName.mat_bongo_chrome.color.set(p.chrome);
    if (matByName.mat_bongo_brass) matByName.mat_bongo_brass.color.set(p.brass);
    if (matByName.mat_bongo_rubber) matByName.mat_bongo_rubber.color.set(p.rubber);
    if (matByName.mat_bongo_glow) {
      matByName.mat_bongo_glow.color.set(g);
      setDayEmissive(matByName.mat_bongo_glow, g, 0.22);
      setNightEmissive(matByName.mat_bongo_glow, g, 1.45);
    }
  });

  const drumsGroup = makeGroup('bongo_drums_assembly');
  animGroup.add(drumsGroup);

  const radialSeg = lodSeg(18, 12);
  const drumSpecs = [
    { key: 'macho', x: L.xMacho, rTop: L.rMachoTop, rBelly: L.rMachoBelly, rBot: L.rMachoBot, lugAngles: [-0.62, 0.62, 2.25, -2.25] },
    { key: 'hembra', x: L.xHembra, rTop: L.rHembraTop, rBelly: L.rHembraBelly, rBot: L.rHembraBot, lugAngles: [0.88, 2.48, -2.48, -0.88] }
  ];

  let hembraHeadMesh = null;

  for (const d of drumSpecs) {
    const shellPts = [
      [0, 0],
      [d.rBot * 0.94, 0],
      [d.rBot, L.shellH * 0.08],
      [d.rBot * 0.42 + d.rBelly * 0.58, L.shellH * 0.34],
      [d.rBelly, L.shellH * 0.62],
      [d.rTop * 0.65 + d.rBelly * 0.35, L.shellH * 0.85],
      [d.rTop, L.shellH],
      [0, L.shellH]
    ];
    const shellGeo = makeLatheProfile(shellPts, radialSeg);
    const shellMesh = markNamedPart(makeMesh(`bongo_${d.key}_shell`, shellGeo, matWood));
    shellMesh.position.set(d.x, L.drumBaseY, 0);
    drumsGroup.add(shellMesh);
    shellGeo.dispose();

    const inlayR = d.rBelly + 0.0045 * S;
    const inlayY0 = L.shellH * 0.56;
    const inlayY1 = L.shellH * 0.68;
    const inlayGeo = makeLatheProfile([
      [d.rBelly - 0.002 * S, inlayY0],
      [inlayR, inlayY0 + 0.004 * S],
      [inlayR, inlayY1 - 0.004 * S],
      [d.rBelly - 0.002 * S, inlayY1]
    ], radialSeg);
    const inlayMesh = makeMesh(`bongo_${d.key}_inlay`, inlayGeo, matInlay);
    inlayMesh.position.set(d.x, L.drumBaseY, 0);
    drumsGroup.add(inlayMesh);
    inlayGeo.dispose();

    const botRingGeo = makeLatheProfile([
      [d.rBot - 0.012 * S, -L.footRingH],
      [d.rBot + 0.004 * S, -L.footRingH],
      [d.rBot + 0.007 * S, 0.003 * S],
      [d.rBot + 0.005 * S, 0.016 * S],
      [d.rBot - 0.012 * S, 0.016 * S]
    ], radialSeg);
    const botRing = makeMesh(`bongo_${d.key}_rubber_foot`, botRingGeo, matRubber);
    botRing.position.set(d.x, L.drumBaseY, 0);
    drumsGroup.add(botRing);
    botRingGeo.dispose();

    const headGeo = makeLatheProfile([
      [0, L.shellH + 0.010 * S],
      [d.rTop * 0.68, L.shellH + 0.009 * S],
      [d.rTop * 0.94, L.shellH + 0.006 * S],
      [d.rTop + 0.002 * S, L.shellH - 0.002 * S],
      [d.rTop - 0.006 * S, L.shellH - 0.006 * S],
      [0, L.shellH - 0.006 * S]
    ], radialSeg);
    const headMesh = markNamedPart(makeMesh(`bongo_${d.key}_head`, headGeo, matHead));
    headMesh.position.set(d.x, L.drumBaseY, 0);
    drumsGroup.add(headMesh);
    headGeo.dispose();
    if (d.key === 'hembra') hembraHeadMesh = headMesh;

    const rimOutR = d.rTop + 0.012 * S;
    const rimInR = d.rTop - 0.005 * S;
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rimInR, L.shellH + 0.005 * S],
      [d.rTop + 0.004 * S, L.shellH + 0.014 * S],
      [rimOutR, L.shellH + 0.011 * S],
      [rimOutR + 0.002 * S, L.shellH - 0.006 * S],
      [rimOutR - 0.001 * S, L.shellH - 0.022 * S],
      [d.rTop - 0.002 * S, L.shellH - 0.022 * S]
    ], radialSeg));
    const rimMesh = markNamedPart(makeMesh(`bongo_${d.key}_counterhoop`, rimGeo, matChrome));
    rimMesh.position.set(d.x, L.drumBaseY, 0);
    drumsGroup.add(rimMesh);
    rimGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(d.rTop + 0.003 * S, 0.0045 * S, 8, radialSeg);
    const collarMesh = makeMesh(`bongo_${d.key}_rim_collar`, collarGeo, matBrass);
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(d.x, L.drumBaseY + L.shellH - 0.024 * S, 0);
    drumsGroup.add(collarMesh);
    collarGeo.dispose();

    if (hasTuningLugs) {
      const lowHoopY = L.drumBaseY + 0.038 * S;
      const lowHoopR = d.rBot + 0.014 * S;
      const lowHoopGeo = new THREE.TorusGeometry(lowHoopR, 0.0065 * S, 8, radialSeg);
      const lowHoop = makeMesh(`bongo_${d.key}_lower_hoop`, lowHoopGeo, matChrome);
      lowHoop.rotation.x = Math.PI * 0.5;
      lowHoop.position.set(d.x, lowHoopY, 0);
      drumsGroup.add(lowHoop);
      lowHoopGeo.dispose();

      const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.024 * S, 0.004 * S, 1, 2.5));
      const nutGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.014 * S, 6);

      for (const [li, ang] of d.lugAngles.entries()) {
        const cx = Math.cos(ang);
        const sz = Math.sin(ang);
        const earR = rimOutR + 0.006 * S;
        const botR = lowHoopR + 0.004 * S;
        const pTop = [d.x + cx * earR, L.drumBaseY + L.shellH - 0.006 * S, sz * earR];
        const pBot = [d.x + cx * botR, lowHoopY - 0.008 * S, sz * botR];

        const ear = makeMesh(`bongo_${d.key}_lug_ear_${li + 1}`, earGeo, matChrome);
        ear.position.set(d.x + cx * (rimOutR + 0.002 * S), L.drumBaseY + L.shellH - 0.006 * S, sz * (rimOutR + 0.002 * S));
        ear.rotation.y = -ang + Math.PI * 0.5;
        drumsGroup.add(ear);

        makeStrutBetween(`bongo_${d.key}_lug_rod_${li + 1}`, pTop, pBot, 0.0042 * S, matChrome, {
          parent: drumsGroup, embed: 0.005 * S, radialSeg: 8
        });

        const nut = makeMesh(`bongo_${d.key}_lug_nut_${li + 1}`, nutGeo, matBrass);
        nut.position.set(pBot[0], lowHoopY - 0.012 * S, pBot[2]);
        drumsGroup.add(nut);
      }
      earGeo.dispose();
      nutGeo.dispose();
    }
  }

  const bridgeGeo = makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.010 * S, 2, L.smoothness);
  const bridgeBlock = markNamedPart(makeMesh('bongo_center_bridge', bridgeGeo, matWood));
  bridgeBlock.position.set(L.bridgeX, L.bridgeY, 0);
  drumsGroup.add(bridgeBlock);
  bridgeGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.82, L.bridgeH * 0.72, 0.012 * S, 0.004 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.012 * S, 6);
  let frontBridgePlate = null;
  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'rear';
    const plate = markNamedPart(makeMesh(`bongo_bridge_plate_${tag}`, plateGeo, matChrome));
    plate.position.set(L.bridgeX, L.bridgeY, sz * (L.bridgeD * 0.5 + 0.005 * S));
    drumsGroup.add(plate);
    if (sz > 0) frontBridgePlate = plate;

    for (const bx of [-0.018 * S, 0.018 * S]) {
      const bolt = makeMesh(`bongo_bridge_bolt_${tag}_${bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(L.bridgeX + bx, L.bridgeY + (sz > 0 ? -0.022 * S : 0), sz * (L.bridgeD * 0.5 + 0.012 * S));
      drumsGroup.add(bolt);
    }
  }
  plateGeo.dispose();
  boltGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.bridgeW * 0.52, 0.011 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const ledStrip = makeMesh('bongo_stage_led_badge', ledStripGeo, matGlow, false);
  ledStrip.position.set(L.bridgeX, L.bridgeY + L.bridgeH * 0.24, L.bridgeD * 0.5 + 0.010 * S);
  drumsGroup.add(ledStrip);
  ledStripGeo.dispose();

  const matHeadDecal = makeCanvasDecal('mat_bongo_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    const grad = ctx2d.createRadialGradient(cx, cy, w * 0.06, cx, cy, w * 0.46);
    grad.addColorStop(0, 'rgba(130, 86, 46, 0.26)');
    grad.addColorStop(0.55, 'rgba(165, 118, 72, 0.08)');
    grad.addColorStop(1, 'rgba(92, 58, 28, 0.22)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = 'rgba(72, 42, 20, 0.55)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(64, 34, 16, 0.72)';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RITMO', cx, cy - 12, w * 0.56);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('PRO SERIES', cx, cy + 16, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.78, metalness: 0.02 });

  if (hembraHeadMesh) {
    mountSurfaceDecal('bongo_hembra_head_emblem', hembraHeadMesh, matHeadDecal, [L.rHembraTop * 1.48, L.rHembraTop * 1.48], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: drumsGroup
    });
  }

  const matBadgeDecal = makeCanvasDecal('mat_bongo_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6E8C8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAGE', w * 0.5, h * 0.5, w - 28);
  }, { width: 128, height: 64, roughness: 0.32, metalness: 0.25 });

  if (frontBridgePlate) {
    mountSurfaceDecal('bongo_bridge_nameplate', frontBridgePlate, matBadgeDecal, [L.bridgeW * 0.62, L.bridgeH * 0.34], {
      face: '+z', offsetUV: [0, 0.002 * S], surfaceOffset: 0.0045 * S, parent: drumsGroup
    });
  }

  let standGroup = null;
  if (hasStageStand) {
    standGroup = makeGroup('bongo_stand_assembly');
    animGroup.add(standGroup);

    const cradleY = L.drumBaseY + 0.016 * S;
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.92, 0.048 * S, L.bridgeD + 0.028 * S, 0.008 * S, 2, 2.5));
    const cradle = markNamedPart(makeMesh('stand_cradle_clamp', cradleGeo, matChrome));
    cradle.position.set(L.bridgeX, cradleY, 0);
    standGroup.add(cradle);
    cradleGeo.dispose();

    const wingStem = makeMesh('stand_rear_wingnut_stem', new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.036 * S, 8), matBrass);
    wingStem.rotation.x = Math.PI * 0.5;
    wingStem.position.set(L.bridgeX, cradleY, -(L.bridgeD * 0.5 + 0.026 * S));
    const wingHandle = makeMesh('stand_rear_wingnut_bar', makeRoundedBox(0.052 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4), matBrass);
    wingHandle.position.set(L.bridgeX, cradleY, -(L.bridgeD * 0.5 + 0.044 * S));
    standGroup.add(wingStem, wingHandle);

    const upperTubeGeo = makeLatheProfile([
      [0, L.standH * 0.52],
      [0.013 * S, L.standH * 0.52],
      [0.013 * S, cradleY - 0.010 * S],
      [0, cradleY - 0.010 * S]
    ], 12);
    const upperTube = markNamedPart(makeMesh('stand_column_upper', upperTubeGeo, matChrome));
    upperTube.position.set(L.bridgeX, 0, 0);
    standGroup.add(upperTube);
    upperTubeGeo.dispose();

    const collarY = L.standH * 0.54;
    const collarGeo = makeLatheProfile([
      [0, collarY - 0.024 * S],
      [0.024 * S, collarY - 0.024 * S],
      [0.026 * S, collarY],
      [0.024 * S, collarY + 0.024 * S],
      [0, collarY + 0.024 * S]
    ], 12);
    const memCollar = markNamedPart(makeMesh('stand_memory_collar', collarGeo, matRubber));
    memCollar.position.set(L.bridgeX, 0, 0);
    standGroup.add(memCollar);
    collarGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(0.0265 * S, 0.004 * S, 8, 16);
    const ledRing = makeMesh('stand_collar_led_ring', ledRingGeo, matGlow, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(L.bridgeX, collarY, 0);
    standGroup.add(ledRing);
    ledRingGeo.dispose();

    const knobGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const lockKnob = makeMesh('stand_height_knob', knobGeo, matBrass);
    lockKnob.position.set(L.bridgeX + 0.032 * S, collarY, 0);
    standGroup.add(lockKnob);
    knobGeo.dispose();

    const lowerTubeGeo = makeLatheProfile([
      [0, 0.13 * S],
      [0.019 * S, 0.13 * S],
      [0.019 * S, collarY - 0.018 * S],
      [0, collarY - 0.018 * S]
    ], 12);
    const lowerTube = markNamedPart(makeMesh('stand_column_lower', lowerTubeGeo, matChrome));
    lowerTube.position.set(L.bridgeX, 0, 0);
    standGroup.add(lowerTube);
    lowerTubeGeo.dispose();

    const hubY = 0.25 * S;
    const lowerHubY = 0.14 * S;
    const hubGeo = makeLatheProfile([
      [0, lowerHubY - 0.018 * S],
      [0.028 * S, lowerHubY - 0.018 * S],
      [0.028 * S, lowerHubY + 0.022 * S],
      [0, lowerHubY + 0.022 * S]
    ], 12);
    const lowerHub = makeMesh('stand_tripod_hub_low', hubGeo, matRubber);
    lowerHub.position.set(L.bridgeX, 0, 0);
    const upperHub = makeMesh('stand_tripod_hub_up', hubGeo, matRubber);
    upperHub.position.set(L.bridgeX, hubY - lowerHubY, 0);
    standGroup.add(lowerHub, upperHub);
    hubGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.020 * S, 0.016 * S],
      [0.013 * S, 0.032 * S],
      [0, 0.032 * S]
    ], 10);

    const legAngles = [Math.PI * 0.1667, Math.PI * 0.8333, -Math.PI * 0.5];
    for (const [idx, ang] of legAngles.entries()) {
      const fx = L.bridgeX + Math.cos(ang) * L.standSpreadR;
      const fz = Math.sin(ang) * L.standSpreadR;
      const midX = L.bridgeX + Math.cos(ang) * (L.standSpreadR * 0.54);
      const midZ = Math.sin(ang) * (L.standSpreadR * 0.54);
      const midY = 0.125 * S;

      makeStrutBetween(`stand_leg_${idx + 1}`, [L.bridgeX, hubY, 0], [fx, 0.020 * S, fz], 0.010 * S, matChrome, {
        parent: standGroup, embed: 0.012 * S, radialSeg: 8
      });
      makeStrutBetween(`stand_brace_${idx + 1}`, [L.bridgeX, lowerHubY, 0], [midX, midY, midZ], 0.0075 * S, matChrome, {
        parent: standGroup, embed: 0.010 * S, radialSeg: 8
      });

      const foot = markNamedPart(makeMesh(`stand_foot_${idx + 1}`, footGeo, matRubber));
      foot.position.set(fx, 0, fz);
      standGroup.add(foot);
    }
    footGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [L.bridgeX, L.drumTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.xMacho, L.drumTopY, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.xHembra, L.drumTopY, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'prop_small']
  });

  addAutoCollider(drumsGroup, {
    name: 'col_bongos_drums',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (standGroup) {
    addAutoCollider(standGroup, {
      name: 'col_bongos_stand',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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