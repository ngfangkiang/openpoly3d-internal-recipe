// Asset: conga_drums | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Afro-Cuban stave-built conga drum set with comfort-curve chrome rims,
// tension lugs, optional double-braced stage tripod stand, brass cowbell, and stage LED accent.

export const meta = {
  id: 'conga_drums',
  name: 'Conga Drums',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'stage_equipment', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'percussion', 'conga', 'drums', 'latin', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Top playing head of the Quinto drum for mallets, percussion pickups, or rhythm VFX',
    slot_2: 'Top playing head of the Conga drum for mallets, percussion pickups, or rhythm VFX',
    top_stack: 'Center percussion stand apex for clip-on stage mics or accessory mounts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'havana_mahogany',
      options: ['havana_mahogany', 'sunset_sunburst', 'stage_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.66,
      max: 0.88,
      step: 0.04
    },
    drumCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasStageStand: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Havana Stage Pair',
      values: { colorway: 'havana_mahogany', accentColor: '', drumHeight: 0.76, drumCount: 2, hasStageStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Acoustic Floor Pair',
      values: { colorway: 'sunset_sunburst', accentColor: '', drumHeight: 0.66, drumCount: 2, hasStageStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Concert Trio Rig',
      values: { colorway: 'stage_cobalt', accentColor: '', drumHeight: 0.88, drumCount: 3, hasStageStand: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Live Club Night Set',
      values: { colorway: 'havana_mahogany', accentColor: '#00E5FF', drumHeight: 0.78, drumCount: 2, hasStageStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Floor Studio Trio',
      values: { colorway: 'sunset_sunburst', accentColor: '#FF9E2C', drumHeight: 0.74, drumCount: 3, hasStageStand: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_bongo_stand',
    'studio_cajon_drum',
    'concert_mic_stand',
    'stage_monitor_wedge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['havana_mahogany', 'sunset_sunburst', 'stage_cobalt'], 'havana_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.66, 0.88, 0.76);
  const drumCount = clampInt(options.drumCount, 2, 3, 2);
  const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, drumCount, hasStageStand, nightMode, scale: S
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
    havana_mahogany: {
      wood: '#8C4326',
      woodAlt: '#6E311A',
      head: '#EFE2C6',
      chrome: '#C8D2DC',
      brass: '#D8A84A',
      rubber: '#2B3038',
      matBase: '#5A3A28',
      led: '#FF9E2C'
    },
    sunset_sunburst: {
      wood: '#C86428',
      woodAlt: '#8B381E',
      head: '#F5E9CE',
      chrome: '#BFCAD6',
      brass: '#E2B44E',
      rubber: '#2E333B',
      matBase: '#6E4726',
      led: '#FF3B6B'
    },
    stage_cobalt: {
      wood: '#2A5FA8',
      woodAlt: '#1E437A',
      head: '#ECE3D0',
      chrome: '#D2DCE6',
      brass: '#D4A24C',
      rubber: '#252A32',
      matBase: '#3A414A',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.havana_mahogany;
  const ledHex = resolveHex(accentColor, pal.led);

  const shellH = drumHeight * S;
  const drumBaseY = hasStageStand ? 0.28 * S : 0.0;
  const L = strictLayout({
    S,
    shellH,
    drumBaseY,
    drumCount,
    hasStageStand,
    rCol: 0.020 * S,
    footH: 0.032 * S,
    tripodSpread: (drumCount === 3 ? 0.42 : 0.36) * S,
    clampY: drumBaseY + shellH * 0.44,
    colTopY: drumBaseY + shellH * 0.88,
    matH: 0.014 * S
  });

  const matWood = makeMat('mat_conga_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.46,
    metalness: 0.04,
    clearcoat: 0.28,
    clearcoatRoughness: 0.32,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodAlt = makeMat('mat_conga_wood_alt', 'wood_natural', {
    color: pal.woodAlt,
    roughness: 0.50,
    metalness: 0.04,
    clearcoat: 0.22,
    clearcoatRoughness: 0.36
  });
  const matHead = makeMat('mat_conga_head', 'organic_skin', {
    color: pal.head,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matChrome = makeMat('mat_conga_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_conga_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_conga_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matRug = makeMat('mat_conga_rug', 'cloth_accent', {
    color: pal.matBase,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matLed = makeMat('mat_conga_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matHeadDecal = makeCanvasDecal('mat_conga_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const grd = ctx2d.createRadialGradient(cx, cy, w * 0.05, cx, cy, w * 0.48);
    grd.addColorStop(0, 'rgba(255, 248, 232, 0.22)');
    grd.addColorStop(0.68, 'rgba(218, 192, 148, 0.18)');
    grd.addColorStop(1, 'rgba(150, 118, 78, 0.42)');
    ctx2d.fillStyle = grd;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(110, 74, 38, 0.55)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#4A2E16';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HAVANA PRO', cx, cy - 18, w * 0.58);
    ctx2d.font = '600 13px sans-serif';
    ctx2d.fillText('HAND-SELECT RAWHIDE', cx, cy + 8, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.76, metalness: 0.02 });

  const matBadgeDecal = makeCanvasDecal('mat_conga_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F7E3B2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RITMO', w * 0.5, h * 0.5, w - 24);
  }, { width: 128, height: 64, roughness: 0.28, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.havana_mahogany;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_conga_wood) matByName.mat_conga_wood.color.set(p.wood);
    if (matByName.mat_conga_wood_alt) matByName.mat_conga_wood_alt.color.set(p.woodAlt);
    if (matByName.mat_conga_head) matByName.mat_conga_head.color.set(p.head);
    if (matByName.mat_conga_chrome) matByName.mat_conga_chrome.color.set(p.chrome);
    if (matByName.mat_conga_brass) matByName.mat_conga_brass.color.set(p.brass);
    if (matByName.mat_conga_rubber) matByName.mat_conga_rubber.color.set(p.rubber);
    if (matByName.mat_conga_rug) matByName.mat_conga_rug.color.set(p.matBase);
    if (matByName.mat_conga_led) {
      matByName.mat_conga_led.color.set(gHex);
      setDayEmissive(matByName.mat_conga_led, gHex, 0.16);
      setNightEmissive(matByName.mat_conga_led, gHex, 1.55);
    }
  });

  const drumSpecs = drumCount === 3
    ? [
        { key: 'quinto', x: -0.34 * S, z: 0.16 * S, rHead: 0.145 * S, rBelly: 0.175 * S, rBase: 0.104 * S, hScale: 0.97, yaw: 0.22, mat: matWood },
        { key: 'conga',  x: 0.36 * S,  z: 0.16 * S, rHead: 0.162 * S, rBelly: 0.194 * S, rBase: 0.115 * S, hScale: 1.00, yaw: -0.22, mat: matWoodAlt },
        { key: 'tumba',  x: 0.0,       z: -0.28 * S, rHead: 0.178 * S, rBelly: 0.212 * S, rBase: 0.125 * S, hScale: 1.04, yaw: 0.0, mat: matWood }
      ]
    : [
        { key: 'quinto', x: -0.23 * S, z: 0.02 * S, rHead: 0.146 * S, rBelly: 0.176 * S, rBase: 0.105 * S, hScale: 0.98, yaw: 0.14, mat: matWood },
        { key: 'conga',  x: 0.25 * S,  z: 0.02 * S, rHead: 0.165 * S, rBelly: 0.196 * S, rBase: 0.116 * S, hScale: 1.01, yaw: -0.14, mat: matWoodAlt }
      ];

  const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const lugNutGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 6);
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const drumTopAnchors = {};

  for (const spec of drumSpecs) {
    const dH = L.shellH * spec.hScale;
    const rH = spec.rHead;
    const rB = spec.rBelly;
    const rBot = spec.rBase;
    const drumGroup = makeGroup(`conga_${spec.key}_group`);
    drumGroup.position.set(spec.x, L.drumBaseY, spec.z);
    drumGroup.rotation.y = spec.yaw;
    animGroup.add(drumGroup);

    const shellPts = [
      [0, 0.010 * S],
      [rBot * 0.96, 0.010 * S],
      [rBot, 0.038 * S],
      [rBot + (rB - rBot) * 0.34, dH * 0.20],
      [rBot + (rB - rBot) * 0.78, dH * 0.42],
      [rB, dH * 0.62],
      [rB * 0.985, dH * 0.76],
      [rH + (rB - rH) * 0.36, dH * 0.90],
      [rH, dH * 0.99],
      [0, dH * 0.99]
    ];
    const shellGeo = makeLatheProfile(shellPts, 18);
    const shellMesh = markNamedPart(makeMesh(`conga_${spec.key}_shell`, shellGeo, spec.mat));
    drumGroup.add(shellMesh);
    shellGeo.dispose();

    const headGeo = makeLatheProfile([
      [0, dH - 0.008 * S],
      [rH * 1.02, dH - 0.008 * S],
      [rH * 1.02, dH + 0.008 * S],
      [rH * 0.92, dH + 0.012 * S],
      [0, dH + 0.015 * S]
    ], 18);
    const headMesh = markNamedPart(makeMesh(`conga_${spec.key}_head`, headGeo, matHead));
    drumGroup.add(headMesh);
    headGeo.dispose();

    mountSurfaceDecal(`conga_${spec.key}_head_decal`, headMesh, matHeadDecal, [rH * 1.66, rH * 1.66], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: drumGroup
    });

    const rimGeo = new THREE.TorusGeometry(rH + 0.010 * S, 0.014 * S, 8, 20);
    const rimMesh = markNamedPart(makeMesh(`conga_${spec.key}_rim`, rimGeo, matChrome));
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(0, dH - 0.004 * S, 0);
    drumGroup.add(rimMesh);
    rimGeo.dispose();

    const footGuardGeo = makeLatheProfile([
      [rBot * 0.90, 0],
      [rBot + 0.008 * S, 0],
      [rBot + 0.009 * S, 0.036 * S],
      [rBot * 0.92, 0.036 * S],
      [rBot * 0.90, 0]
    ], 18);
    const footGuard = makeMesh(`conga_${spec.key}_base_guard`, footGuardGeo, matRubber);
    drumGroup.add(footGuard);
    footGuardGeo.dispose();

    for (const [bIdx, bFrac, bRad] of [[1, 0.34, rBot + (rB - rBot) * 0.64], [2, 0.72, rB * 0.995]]) {
      const bandY = dH * bFrac;
      const bandGeo = makeLatheProfile([
        [bRad - 0.006 * S, bandY - 0.010 * S],
        [bRad + 0.007 * S, bandY - 0.010 * S],
        [bRad + 0.007 * S, bandY + 0.010 * S],
        [bRad - 0.006 * S, bandY + 0.010 * S],
        [bRad - 0.006 * S, bandY - 0.010 * S]
      ], 18);
      const bandMesh = makeMesh(`conga_${spec.key}_band_${bIdx}`, bandGeo, matBrass);
      drumGroup.add(bandMesh);
      bandGeo.dispose();
    }

    const lugCount = 5;
    const lugPlateY = dH * 0.66;
    const rPlate = rB + 0.004 * S;
    for (let i = 0; i < lugCount; i++) {
      const ang = (i / lugCount) * Math.PI * 2 + 0.32;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);

      const plate = makeMesh(`conga_${spec.key}_lug_plate_${i + 1}`, lugPlateGeo, matChrome);
      plate.position.set(ca * rPlate, lugPlateY, sa * rPlate);
      plate.rotation.y = -ang + Math.PI * 0.5;
      drumGroup.add(plate);

      const rodBot = [ca * (rPlate + 0.010 * S), lugPlateY + 0.018 * S, sa * (rPlate + 0.010 * S)];
      const rodTop = [ca * (rH + 0.018 * S), dH - 0.002 * S, sa * (rH + 0.018 * S)];
      makeStrutBetween(`conga_${spec.key}_tension_rod_${i + 1}`, rodBot, rodTop, 0.0045 * S, matChrome, {
        radialSeg: 6,
        embed: 0.010 * S,
        parent: drumGroup
      });

      const nut = makeMesh(`conga_${spec.key}_lug_nut_${i + 1}`, lugNutGeo, matBrass);
      nut.position.set(ca * (rPlate + 0.011 * S), lugPlateY - 0.018 * S, sa * (rPlate + 0.011 * S));
      drumGroup.add(nut);
    }

    const badge = makeMesh(`conga_${spec.key}_badge`, badgeGeo, matBrass);
    badge.position.set(0, dH * 0.54, rB + 0.002 * S);
    drumGroup.add(badge);
    mountSurfaceDecal(`conga_${spec.key}_badge_decal`, badge, matBadgeDecal, [0.072 * S, 0.032 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: drumGroup
    });

    const handlePts = [
      [0, dH * 0.60, -(rB - 0.010 * S)],
      [0, dH * 0.58, -(rB + 0.036 * S)],
      [0, dH * 0.48, -(rB + 0.036 * S)],
      [0, dH * 0.46, -(rB - 0.010 * S)]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.009 * S, 8, 6);
    const handleMesh = makeMesh(`conga_${spec.key}_handle`, handleGeo, matChrome);
    drumGroup.add(handleMesh);
    handleGeo.dispose();

    drumTopAnchors[spec.key] = [spec.x, L.drumBaseY + dH + 0.016 * S, spec.z];
  }
  lugPlateGeo.dispose();
  lugNutGeo.dispose();
  badgeGeo.dispose();

  if (L.hasStageStand) {
    const colGeo = makeLatheProfile([
      [0, 0.08 * S],
      [L.rCol * 1.45, 0.08 * S],
      [L.rCol * 1.45, 0.13 * S],
      [L.rCol, 0.14 * S],
      [L.rCol, 0.30 * S],
      [L.rCol * 1.55, 0.30 * S],
      [L.rCol * 1.55, 0.36 * S],
      [L.rCol * 0.85, 0.37 * S],
      [L.rCol * 0.85, L.colTopY],
      [0, L.colTopY]
    ], 14);
    const colMesh = markNamedPart(makeMesh('stand_center_column', colGeo, matChrome));
    animGroup.add(colMesh);
    colGeo.dispose();

    const hubCollar = markNamedPart(makeMesh('stand_clamp_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.072 * S, 0.085 * S, 0.012 * S, 1, 2.6)), matRubber));
    hubCollar.position.set(0, L.clampY, 0);
    animGroup.add(hubCollar);

    const wingnut = makeMesh('stand_height_wingnut', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.6)), matBrass);
    wingnut.position.set(0, 0.33 * S, L.rCol * 1.9);
    animGroup.add(wingnut);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.footH, 0.082 * S, 0.009 * S, 1, 2.6));
    for (let i = 0; i < 3; i++) {
      const ang = Math.PI * 0.5 + i * ((Math.PI * 2) / 3);
      const fx = Math.cos(ang) * L.tripodSpread;
      const fz = Math.sin(ang) * L.tripodSpread;

      const foot = makeMesh(`stand_tripod_foot_${i + 1}`, footGeo, matRubber);
      foot.position.set(fx, L.footH * 0.5, fz);
      foot.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(foot);

      makeStrutBetween(`stand_tripod_leg_${i + 1}`, [0, 0.31 * S, 0], [fx, L.footH * 0.65, fz], 0.012 * S, matChrome, {
        radialSeg: 8,
        embed: 0.016 * S,
        parent: animGroup
      });
      makeStrutBetween(`stand_tripod_brace_${i + 1}`, [0, 0.105 * S, 0], [fx * 0.56, 0.145 * S, fz * 0.56], 0.0085 * S, matChrome, {
        radialSeg: 6,
        embed: 0.014 * S,
        parent: animGroup
      });
    }
    footGeo.dispose();

    const clampBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.064 * S, 0.036 * S, 0.006 * S, 1, 2.6));
    for (const spec of drumSpecs) {
      const dist = Math.hypot(spec.x, spec.z) || 1;
      const ux = spec.x / dist;
      const uz = spec.z / dist;
      const rClamp = spec.rBase + (spec.rBelly - spec.rBase) * 0.80;
      const bx = spec.x - ux * (rClamp - 0.008 * S);
      const bz = spec.z - uz * (rClamp - 0.008 * S);

      makeStrutBetween(`stand_arm_${spec.key}`, [0, L.clampY, 0], [bx, L.clampY, bz], 0.013 * S, matChrome, {
        radialSeg: 8,
        embed: 0.016 * S,
        parent: animGroup
      });

      const bracket = makeMesh(`stand_bracket_${spec.key}`, clampBracketGeo, matRubber);
      bracket.position.set(bx, L.clampY, bz);
      bracket.rotation.y = Math.atan2(ux, uz);
      animGroup.add(bracket);
    }
    clampBracketGeo.dispose();

    const cowbellMountTop = [0, L.colTopY + 0.11 * S, 0.075 * S];
    makeStrutBetween('stand_cowbell_rod', [0, L.colTopY - 0.015 * S, 0], cowbellMountTop, 0.0075 * S, matChrome, {
      radialSeg: 6,
      embed: 0.012 * S,
      parent: animGroup
    });

    const cowbellMesh = markNamedPart(makeMesh('stage_brass_cowbell', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.145 * S, 0.009 * S, 1, 2.6, 0.72)), matBrass));
    cowbellMesh.position.set(0, L.colTopY + 0.125 * S, 0.125 * S);
    cowbellMesh.rotation.set(0.24, 0, 0);
    animGroup.add(cowbellMesh);

    const beaterGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0],
      [0.011 * S, 0.16 * S],
      [0.014 * S, 0.22 * S],
      [0, 0.23 * S]
    ], 8);
    const beaterMesh = makeMesh('stage_cowbell_beater', beaterGeo, matWood);
    beaterMesh.position.set(-0.055 * S, L.colTopY - 0.04 * S, 0.035 * S);
    beaterMesh.rotation.set(0.18, 0, 0.28);
    animGroup.add(beaterMesh);
    beaterGeo.dispose();

    const micHead = makeMesh('stage_clip_mic', new THREE.SphereGeometry(0.022 * S, 10, 8), matRubber);
    micHead.position.set(0, L.colTopY + 0.055 * S, -0.055 * S);
    animGroup.add(micHead);
    makeStrutBetween('stage_mic_neck', [0, L.colTopY - 0.01 * S, 0], [0, L.colTopY + 0.045 * S, -0.048 * S], 0.0055 * S, matChrome, {
      radialSeg: 6,
      embed: 0.010 * S,
      parent: animGroup
    });

    const ledRingGeo = new THREE.TorusGeometry(L.rCol * 1.65, 0.006 * S, 8, 16);
    const ledRing = markNamedPart(makeMesh('stage_status_led_ring', ledRingGeo, matLed, false));
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, 0.365 * S, 0);
    animGroup.add(ledRing);
    ledRingGeo.dispose();
  } else {
    const rRug = (drumCount === 3 ? 0.58 : 0.48) * S;
    const rugGeo = makeLatheProfile([
      [0, 0],
      [rRug, 0],
      [rRug, L.matH],
      [rRug * 0.96, L.matH + 0.002 * S],
      [0, L.matH + 0.002 * S]
    ], 24);
    const rugMesh = markNamedPart(makeMesh('stage_woven_mat', rugGeo, matRug));
    animGroup.add(rugMesh);
    rugGeo.dispose();

    const claveGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0.004 * S],
      [0.013 * S, 0.20 * S],
      [0, 0.204 * S]
    ], 10);
    for (const [cIdx, cx, cz, rotY] of [[1, -0.08 * S, 0.31 * S, 0.42], [2, 0.04 * S, 0.33 * S, -0.26]]) {
      const clave = makeMesh(`stage_wood_clave_${cIdx}`, claveGeo, matWood);
      clave.position.set(cx, L.matH + 0.013 * S, cz);
      clave.rotation.set(0, rotY + (rand() - 0.5) * 0.06, Math.PI * 0.5);
      animGroup.add(clave);
    }
    claveGeo.dispose();

    const puckBase = makeMesh('stage_marker_puck', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.068 * S, 0.006 * S, 1, 2.6)), matRubber);
    puckBase.position.set(0, L.matH + 0.009 * S, rRug * 0.78);
    const puckLed = markNamedPart(makeMesh('stage_marker_led', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14), matLed, false));
    puckLed.rotation.x = Math.PI * 0.5;
    puckLed.position.set(0, L.matH + 0.019 * S, rRug * 0.78);
    animGroup.add(puckBase, puckLed);
  }

  addSocket('slot_1', animGroup, drumTopAnchors.quinto, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, drumTopAnchors.conga, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasStageStand ? L.colTopY + 0.16 * S : L.shellH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_conga_drums',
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