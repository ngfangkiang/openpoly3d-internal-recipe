// Asset: conga_drums_pair | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Twin Afro-Cuban conga drums (Quinto + Tumba) on double-braced chrome stage stand with optional cowbell mount
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'conga_drums_pair',
  name: 'Conga Drums Pair',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'stage_equipment', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'percussion', 'conga', 'drums', 'latin', 'instrument', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Playing surface center of the Quinto (left) drumhead for hit VFX or mallets',
    slot_2: 'Playing surface center of the Tumba (right) drumhead for hit VFX or mallets',
    tabletop_center: 'Center crossbar mount point between the two drums for small stage accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'havana_sunburst',
      options: ['havana_sunburst', 'mahogany_gold', 'stage_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.86,
      max: 1.12,
      step: 0.04
    },
    hasDoubleStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCowbellMount: {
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
      label: 'Havana Stage Pair',
      values: { colorway: 'havana_sunburst', accentColor: '', standHeight: 0.98, hasDoubleStand: true, hasCowbellMount: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Seated Floor Congas',
      values: { colorway: 'mahogany_gold', accentColor: '', standHeight: 0.86, hasDoubleStand: false, hasCowbellMount: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Crimson Concert Set',
      values: { colorway: 'stage_crimson', accentColor: '', standHeight: 1.12, hasDoubleStand: true, hasCowbellMount: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Stage Performance',
      values: { colorway: 'stage_crimson', accentColor: '#00E5FF', standHeight: 1.02, hasDoubleStand: true, hasCowbellMount: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Mahogany Duo',
      values: { colorway: 'mahogany_gold', accentColor: '#FF9E2C', standHeight: 0.94, hasDoubleStand: true, hasCowbellMount: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bongo_drums_stand',
    'stage_monitor_wedge',
    'timbales_percussion_set',
    'percussionist_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['havana_sunburst', 'mahogany_gold', 'stage_crimson'], 'havana_sunburst');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.86, 1.12, 0.98);
  const hasDoubleStand = options.hasDoubleStand !== undefined ? Boolean(options.hasDoubleStand) : true;
  const hasCowbellMount = options.hasCowbellMount !== undefined ? Boolean(options.hasCowbellMount) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasDoubleStand, hasCowbellMount, nightMode, scale: S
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
    havana_sunburst: {
      shell: '#B8642A',
      inlay: '#5C3116',
      skin: '#EFE2C8',
      chrome: '#C8D2DC',
      brass: '#D8A648',
      darkMetal: '#2D323A',
      rubber: '#262A30',
      led: '#FF9E2C'
    },
    mahogany_gold: {
      shell: '#6E331F',
      inlay: '#3C1B11',
      skin: '#EAD9B8',
      chrome: '#D4A64A',
      brass: '#E5BC5E',
      darkMetal: '#332B27',
      rubber: '#23252A',
      led: '#FFCA3A'
    },
    stage_crimson: {
      shell: '#9E2432',
      inlay: '#3A151B',
      skin: '#F3E9D6',
      chrome: '#CDD6E0',
      brass: '#E0B052',
      darkMetal: '#242933',
      rubber: '#1E2228',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.havana_sunburst;
  const ledHex = resolveHex(accentColor, pal.led);

  const shellH = 0.72 * S;
  const rQuintoHead = 0.145 * S;
  const rQuintoBelly = 0.178 * S;
  const rQuintoBase = 0.112 * S;
  const rTumbaHead = 0.168 * S;
  const rTumbaBelly = 0.205 * S;
  const rTumbaBase = 0.128 * S;
  const pairGap = 0.056 * S;
  const quintoX = rQuintoBelly + pairGap * 0.5 + 0.018 * S;
  const tumbaX = -(rTumbaBelly + pairGap * 0.5 + 0.018 * S);
  const headY = hasDoubleStand ? standHeight * S : shellH + 0.016 * S;
  const drumBaseY = hasDoubleStand ? Math.max(0.14 * S, headY - shellH) : 0.014 * S;
  const crossbarY = drumBaseY + shellH * 0.48;
  const tripodRadius = 0.34 * S;
  const tripodHubY = Math.min(crossbarY - 0.14 * S, 0.34 * S);
  const rStandPost = 0.019 * S;

  const L = strictLayout({
    S,
    shellH,
    rQuintoHead,
    rQuintoBelly,
    rQuintoBase,
    rTumbaHead,
    rTumbaBelly,
    rTumbaBase,
    pairGap,
    quintoX,
    tumbaX,
    headY,
    drumBaseY,
    crossbarY,
    tripodRadius,
    tripodHubY,
    rStandPost,
    hasDoubleStand,
    hasCowbellMount
  });

  const matShell = makeMat('mat_conga_shell', 'wood_natural', {
    color: pal.shell,
    roughness: 0.44,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matInlay = makeMat('mat_conga_inlay', 'wood_natural', {
    color: pal.inlay,
    roughness: 0.64,
    metalness: 0.02
  });
  const matSkin = makeMat('mat_conga_skin', 'organic_skin', {
    color: pal.skin,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matChrome = makeMat('mat_conga_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_conga_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_conga_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_conga_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_conga_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.havana_sunburst;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_conga_shell) matByName.mat_conga_shell.color.set(p.shell);
    if (matByName.mat_conga_inlay) matByName.mat_conga_inlay.color.set(p.inlay);
    if (matByName.mat_conga_skin) matByName.mat_conga_skin.color.set(p.skin);
    if (matByName.mat_conga_chrome) matByName.mat_conga_chrome.color.set(p.chrome);
    if (matByName.mat_conga_brass) matByName.mat_conga_brass.color.set(p.brass);
    if (matByName.mat_conga_dark_metal) matByName.mat_conga_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_conga_rubber) matByName.mat_conga_rubber.color.set(p.rubber);
    if (matByName.mat_conga_led) {
      matByName.mat_conga_led.color.set(gHex);
      setDayEmissive(matByName.mat_conga_led, gHex, 0.18);
      setNightEmissive(matByName.mat_conga_led, gHex, 1.45);
    }
  });

  const matHeadDecal = makeCanvasDecal('mat_conga_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rOuter * 0.08, cx, cy, rOuter);
    grad.addColorStop(0, '#F5EBDA');
    grad.addColorStop(0.68, '#EBDAC0');
    grad.addColorStop(1, '#D3B891');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(120, 82, 42, 0.28)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#5C3116';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HAVANA PRO', cx, cy + rOuter * 0.44, w * 0.58);
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillStyle = '#8C5228';
    ctx2d.fillText('SELECT RAWHIDE', cx, cy + rOuter * 0.58, w * 0.52);
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02, clipCircle: true });

  const matBadgeDecal = makeCanvasDecal('mat_conga_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CA66';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RITMO', w * 0.5, h * 0.44, w * 0.78);
    ctx2d.fillStyle = '#E8D8B8';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('MASTER SERIES', w * 0.5, h * 0.72, w * 0.76);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.32 });

  const segDrum = lodSeg(18, 12);
  const drumConfigs = [
    {
      tag: 'quinto',
      x: L.quintoX,
      rHead: L.rQuintoHead,
      rBelly: L.rQuintoBelly,
      rBase: L.rQuintoBase,
      tiltZ: hasDoubleStand ? 0.045 : 0,
      tiltX: hasDoubleStand ? 0.065 : 0,
      bracketSide: -1
    },
    {
      tag: 'tumba',
      x: L.tumbaX,
      rHead: L.rTumbaHead,
      rBelly: L.rTumbaBelly,
      rBase: L.rTumbaBase,
      tiltZ: hasDoubleStand ? -0.045 : 0,
      tiltX: hasDoubleStand ? 0.065 : 0,
      bracketSide: 1
    }
  ];

  const drumOffsets = {};
  const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const lugEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  const hexNutGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.018 * S, 6);
  const lugCapGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const cfg of drumConfigs) {
    const h = L.shellH;
    const pivotY = L.drumBaseY + h * 0.48;
    const drumPivot = markNamedPart(mountPivotAtLocal(`drum_${cfg.tag}_pivot`, animGroup, [cfg.x, pivotY, 0], {
      role: 'drum_tilt',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-12, 18], z: [-10, 10] }
    }));
    const drumOff = makeOffsetGroup(drumPivot, `drum_${cfg.tag}_offset`, {
      rot: [cfg.tiltX, 0, cfg.tiltZ]
    });
    drumOffsets[cfg.tag] = drumOff;

    const yBot = -h * 0.48;
    const yTop = h * 0.52;

    const shellProfile = [
      [0, yBot],
      [cfg.rBase * 0.96, yBot],
      [cfg.rBase, yBot + h * 0.04],
      [cfg.rBase + (cfg.rBelly - cfg.rBase) * 0.34, yBot + h * 0.22],
      [cfg.rBase + (cfg.rBelly - cfg.rBase) * 0.78, yBot + h * 0.46],
      [cfg.rBelly, yBot + h * 0.66],
      [cfg.rBelly * 0.985, yBot + h * 0.78],
      [cfg.rHead + (cfg.rBelly - cfg.rHead) * 0.45, yBot + h * 0.90],
      [cfg.rHead * 1.01, yTop - 0.016 * S],
      [cfg.rHead * 0.95, yTop - 0.004 * S],
      [0, yTop - 0.004 * S]
    ];
    const shellGeo = makeLatheProfile(shellProfile, segDrum);
    const shellMesh = markNamedPart(makeMesh(`conga_${cfg.tag}_shell`, shellGeo, matShell));
    drumOff.add(shellMesh);
    shellGeo.dispose();

    const bandY0 = yBot + h * 0.56;
    const bandY1 = yBot + h * 0.66;
    const bandGeo = makeLatheProfile([
      [0, bandY0],
      [cfg.rBelly * 0.975, bandY0],
      [cfg.rBelly + 0.0045 * S, bandY0 + 0.006 * S],
      [cfg.rBelly + 0.005 * S, bandY1 - 0.006 * S],
      [cfg.rBelly * 0.99, bandY1],
      [0, bandY1]
    ], segDrum);
    const bandMesh = makeMesh(`conga_${cfg.tag}_belly_band`, bandGeo, matInlay);
    drumOff.add(bandMesh);
    bandGeo.dispose();

    for (const [rIdx, ry] of [bandY0 - 0.003 * S, bandY1 + 0.003 * S].entries()) {
      const rRing = cfg.rBelly + 0.005 * S;
      const trimRing = makeMesh(`conga_${cfg.tag}_brass_ring_${rIdx + 1}`, new THREE.TorusGeometry(rRing, 0.0042 * S, 8, segDrum), matBrass);
      trimRing.rotation.x = Math.PI * 0.5;
      trimRing.position.y = ry;
      drumOff.add(trimRing);
    }

    const baseRimGeo = makeLatheProfile([
      [0, yBot - 0.014 * S],
      [cfg.rBase + 0.008 * S, yBot - 0.014 * S],
      [cfg.rBase + 0.012 * S, yBot + 0.002 * S],
      [cfg.rBase + 0.009 * S, yBot + 0.022 * S],
      [cfg.rBase * 0.88, yBot + 0.022 * S],
      [0, yBot + 0.018 * S]
    ], segDrum);
    const baseRim = makeMesh(`conga_${cfg.tag}_rubber_base`, baseRimGeo, matRubber);
    drumOff.add(baseRim);
    baseRimGeo.dispose();

    const headGeo = makeLatheProfile([
      [0, yTop - 0.022 * S],
      [cfg.rHead + 0.006 * S, yTop - 0.022 * S],
      [cfg.rHead + 0.007 * S, yTop - 0.002 * S],
      [cfg.rHead * 0.98, yTop + 0.005 * S],
      [cfg.rHead * 0.5, yTop + 0.006 * S],
      [0, yTop + 0.006 * S]
    ], segDrum);
    const headMesh = markNamedPart(makeMesh(`conga_${cfg.tag}_head`, headGeo, matSkin));
    drumOff.add(headMesh);
    headGeo.dispose();

    const headDecalDiam = cfg.rHead * 1.72;
    mountSurfaceDecal(`conga_${cfg.tag}_head_decal`, headMesh, matHeadDecal, [headDecalDiam, headDecalDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: drumOff
    });

    const rHoopTube = 0.011 * S;
    const rimHoop = markNamedPart(makeMesh(
      `conga_${cfg.tag}_rim_hoop`,
      new THREE.TorusGeometry(cfg.rHead + 0.012 * S, rHoopTube, 10, segDrum),
      matChrome
    ));
    rimHoop.rotation.x = Math.PI * 0.5;
    rimHoop.position.y = yTop - 0.006 * S;
    drumOff.add(rimHoop);

    const badgeFrame = makeMesh(
      `conga_${cfg.tag}_badge_plate`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.046 * S, 0.012 * S, 0.004 * S, 1, 2.6)),
      matBrass
    );
    badgeFrame.position.set(0, yBot + h * 0.72, cfg.rBelly + 0.004 * S);
    badgeFrame.rotation.x = -0.10;
    drumOff.add(badgeFrame);
    mountSurfaceDecal(`conga_${cfg.tag}_badge_decal`, badgeFrame, matBadgeDecal, [0.078 * S, 0.038 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: drumOff
    });

    const lugCount = 5;
    const lugY = yBot + h * 0.72;
    const rodTopY = yTop + 0.004 * S;
    const rodBotY = lugY - 0.048 * S;
    for (let i = 0; i < lugCount; i++) {
      const ang = (i / lugCount) * Math.PI * 2 + Math.PI * 0.2;
      const sinA = Math.sin(ang);
      const cosA = Math.cos(ang);
      const rPlate = cfg.rBelly * 0.98 + 0.008 * S;
      const rRod = cfg.rHead + 0.025 * S;

      const plate = makeMesh(`conga_${cfg.tag}_lug_plate_${i + 1}`, lugPlateGeo, matChrome);
      plate.position.set(sinA * rPlate, lugY, cosA * rPlate);
      plate.rotation.y = ang;
      drumOff.add(plate);

      const ear = makeMesh(`conga_${cfg.tag}_hoop_ear_${i + 1}`, lugEarGeo, matChrome);
      ear.position.set(sinA * (cfg.rHead + 0.018 * S), yTop - 0.012 * S, cosA * (cfg.rHead + 0.018 * S));
      ear.rotation.y = ang;
      drumOff.add(ear);

      makeStrutBetween(
        `conga_${cfg.tag}_tension_rod_${i + 1}`,
        [sinA * rRod, rodBotY, cosA * rRod],
        [sinA * rRod, rodTopY, cosA * rRod],
        0.0048 * S,
        matChrome,
        { parent: drumOff, embed: 0.004 * S, radialSeg: 8 }
      );

      const nut = makeMesh(`conga_${cfg.tag}_lug_nut_${i + 1}`, hexNutGeo, matBrass);
      nut.position.set(sinA * rRod, lugY - 0.034 * S, cosA * rRod);
      drumOff.add(nut);

      const cap = makeMesh(`conga_${cfg.tag}_lug_cap_${i + 1}`, lugCapGeo, matRubber);
      cap.position.set(sinA * rRod, rodBotY - 0.004 * S, cosA * rRod);
      drumOff.add(cap);
    }

    const mountBracket = makeMesh(
      `conga_${cfg.tag}_side_mount`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.088 * S, 0.056 * S, 0.008 * S, 1, 2.6)),
      matDarkMetal
    );
    mountBracket.position.set(cfg.bracketSide * (cfg.rBelly * 0.92 + 0.012 * S), 0, 0);
    drumOff.add(mountBracket);

    const rearVentPlate = makeMesh(
      `conga_${cfg.tag}_rear_spec_plate`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.034 * S, 0.009 * S, 0.004 * S, 1, 2.6)),
      matDarkMetal
    );
    rearVentPlate.position.set(0, yBot + h * 0.62, -(cfg.rBelly + 0.003 * S));
    drumOff.add(rearVentPlate);
  }

  lugPlateGeo.dispose();
  lugEarGeo.dispose();
  hexNutGeo.dispose();
  lugCapGeo.dispose();

  if (L.hasDoubleStand) {
    const colBotY = 0.14 * S;
    const colTopY = L.crossbarY + 0.04 * S;
    const standPostGeo = makeLatheProfile([
      [0, colBotY],
      [L.rStandPost * 1.25, colBotY],
      [L.rStandPost * 1.25, L.tripodHubY + 0.08 * S],
      [L.rStandPost * 1.48, L.tripodHubY + 0.09 * S],
      [L.rStandPost * 1.48, L.tripodHubY + 0.14 * S],
      [L.rStandPost, L.tripodHubY + 0.145 * S],
      [L.rStandPost, colTopY],
      [0, colTopY]
    ], lodSeg(14, 10));
    const standPost = markNamedPart(makeMesh('stand_center_column', standPostGeo, matChrome));
    animGroup.add(standPost);
    standPostGeo.dispose();

    const hubUpper = markNamedPart(makeMesh(
      'stand_tripod_hub_upper',
      bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.082 * S, 0.016 * S, 2, 2.4)),
      matDarkMetal
    ));
    hubUpper.position.set(0, L.tripodHubY, 0);
    const hubLower = makeMesh(
      'stand_tripod_hub_lower',
      bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.068 * S, 0.014 * S, 2, 2.4)),
      matDarkMetal
    );
    hubLower.position.set(0, colBotY + 0.024 * S, 0);
    animGroup.add(hubUpper, hubLower);

    const wingKnob = makeMesh(
      'stand_height_wingnut',
      bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.6)),
      matBrass
    );
    wingKnob.position.set(0, L.tripodHubY + 0.115 * S, -L.rStandPost * 1.48 - 0.018 * S);
    animGroup.add(wingKnob);

    const footPadGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.038 * S, 0.014 * S],
      [0.028 * S, 0.036 * S],
      [0.022 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 10);

    const legAnglesDeg = [35, 145, 270];
    for (const [idx, deg] of legAnglesDeg.entries()) {
      const rad = (deg * Math.PI) / 180;
      const fx = Math.cos(rad) * L.tripodRadius;
      const fz = Math.sin(rad) * L.tripodRadius;
      const mx = fx * 0.56;
      const mz = fz * 0.56;
      const my = (L.tripodHubY + 0.028 * S) * 0.44;

      makeStrutBetween(
        `stand_tripod_leg_${idx + 1}`,
        [0, L.tripodHubY, 0],
        [fx, 0.028 * S, fz],
        [0.013 * S, 0.011 * S],
        matChrome,
        { parent: animGroup, embed: 0.015 * S, radialSeg: 10 }
      );
      makeStrutBetween(
        `stand_tripod_brace_${idx + 1}`,
        [0, colBotY + 0.024 * S, 0],
        [mx, my, mz],
        0.0085 * S,
        matChrome,
        { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
      );

      const foot = makeMesh(`stand_rubber_foot_${idx + 1}`, footPadGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
    }
    footPadGeo.dispose();

    const tBlock = markNamedPart(makeMesh(
      'stand_crossbar_hub',
      bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, 0.072 * S, 0.014 * S, 2, 2.5)),
      matDarkMetal
    ));
    tBlock.position.set(0, L.crossbarY, 0);
    animGroup.add(tBlock);

    const ledRing = makeMesh(
      'stand_stage_led_ring',
      new THREE.TorusGeometry(L.rStandPost * 1.56, 0.007 * S, 8, 16),
      matLed,
      false
    );
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.crossbarY - 0.044 * S, 0);
    animGroup.add(ledRing);

    const crossbarLeftX = L.quintoX - L.rQuintoBelly * 0.90;
    const crossbarRightX = L.tumbaX + L.rTumbaBelly * 0.90;
    makeStrutBetween(
      'stand_drum_crossbar',
      [crossbarRightX, L.crossbarY, 0],
      [crossbarLeftX, L.crossbarY, 0],
      0.016 * S,
      matChrome,
      { parent: animGroup, embed: 0.025 * S, radialSeg: 10 }
    );

    const rearLock = makeMesh(
      'stand_rear_lock_knob',
      bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
      matBrass
    );
    rearLock.position.set(0, L.crossbarY, -0.048 * S);
    animGroup.add(rearLock);
  } else {
    const floorLedDot = makeMesh(
      'floor_stage_marker_led',
      new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.010 * S, 12),
      matLed,
      false
    );
    floorLedDot.position.set(0, 0.005 * S, 0.06 * S);
    animGroup.add(floorLedDot);
  }

  if (L.hasCowbellMount) {
    const postBaseY = L.hasDoubleStand ? L.crossbarY + 0.02 * S : L.drumBaseY + L.shellH * 0.48;
    const postTopY = L.headY + 0.055 * S;
    const postX = L.hasDoubleStand ? 0 : L.quintoX - L.rQuintoBelly * 0.92 - 0.016 * S;
    const postZ = L.hasDoubleStand ? -0.015 * S : 0;

    if (!L.hasDoubleStand) {
      makeStrutBetween(
        'cowbell_rim_bridge',
        [L.quintoX - L.rQuintoBelly * 0.85, postBaseY, 0],
        [postX, postBaseY, 0],
        0.010 * S,
        matChrome,
        { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
      );
    }

    makeStrutBetween(
      'cowbell_vertical_post',
      [postX, postBaseY, postZ],
      [postX, postTopY, postZ],
      0.0085 * S,
      matChrome,
      { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
    );

    const bellClamp = makeMesh(
      'cowbell_mount_clamp',
      bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.007 * S, 1, 2.5)),
      matChrome
    );
    bellClamp.position.set(postX, postTopY, postZ);
    animGroup.add(bellClamp);

    const bellGroup = markNamedPart(makeOffsetGroup(animGroup, 'cowbell_assembly', {
      pos: [postX, postTopY + 0.018 * S, postZ + 0.028 * S],
      rot: [0.22, 0, 0]
    }));

    const bellW = 0.095 * S;
    const bellH = 0.052 * S;
    const bellD = 0.148 * S;
    const bellBody = makeMesh(
      'latin_cowbell_body',
      bakeConvexEdgeHighlight(makeRecessedPanel(bellW, bellH, bellD, 0.010 * S, bellD * 0.55, 0.008 * S, { upAxis: '+z' })),
      matDarkMetal
    );
    bellBody.position.set(0, 0, bellD * 0.36);
    bellGroup.add(bellBody);

    const bellWing = makeMesh(
      'cowbell_wingnut',
      bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
      matBrass
    );
    bellWing.position.set(0, bellH * 0.5 + 0.012 * S, -0.008 * S);
    bellGroup.add(bellWing);

    const clipLed = makeMesh(
      'cowbell_tempo_led',
      new THREE.SphereGeometry(0.009 * S, 8, 6),
      matLed,
      false
    );
    clipLed.position.set(0, bellH * 0.5 + 0.006 * S, bellD * 0.62);
    bellGroup.add(clipLed);
  }

  addSocket('slot_1', drumOffsets.quinto, [0, L.shellH * 0.52 + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_impact']
  });
  addSocket('slot_2', drumOffsets.tumba, [0, L.shellH * 0.52 + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_impact']
  });
  addSocket('tabletop_center', animGroup, [0, L.hasDoubleStand ? L.crossbarY + 0.036 * S : 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_conga_pair',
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