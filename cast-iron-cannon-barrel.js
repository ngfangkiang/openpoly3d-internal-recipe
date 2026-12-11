// Asset: cast_iron_cannon_barrel | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted classical cast iron cannon barrel with hollow muzzle bore, trunnion pitch pivot,
// lifting dolphins, brass vent pan, oak naval cradle with shot tray, and foundry stencil.

export const meta = {
  id: 'cast_iron_cannon_barrel',
  name: 'Cast Iron Cannon Barrel',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'aimable_ordnance', 'customizable_colorway', 'foundry_prop'],
  sceneTags: ['cannon', 'iron', 'ordnance', 'foundry', 'pirate', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    muzzle_fx: 'Center of cannon muzzle bore for firing flash, smoke, or projectile spawn',
    vent_fx: 'Touch-hole vent pan atop breech for fuse sparks or ignition VFX',
    top_stack: 'Upper barrel chase saddle for mounting small emblems or prop tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'naval_bronze', 'weathered_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 1.95,
      step: 0.05
    },
    hasTimberCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLiftingDolphins: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Naval Barrel',
      values: { colorway: 'forged_iron', accentColor: '', barrelLength: 1.55, hasTimberCradle: true, hasLiftingDolphins: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Foundry Bare Iron Barrel',
      values: { colorway: 'weathered_citadel', accentColor: '', barrelLength: 1.15, hasTimberCradle: false, hasLiftingDolphins: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Royal Bronze Cannon',
      values: { colorway: 'naval_bronze', accentColor: '', barrelLength: 1.95, hasTimberCradle: true, hasLiftingDolphins: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Fuse Siege Barrel',
      values: { colorway: 'forged_iron', accentColor: '#FF6A1A', barrelLength: 1.60, hasTimberCradle: true, hasLiftingDolphins: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Deck Swivel Bronze Barrel',
      values: { colorway: 'naval_bronze', accentColor: '#00E5FF', barrelLength: 1.40, hasTimberCradle: true, hasLiftingDolphins: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'stacked_iron_cannonballs',
    'black_powder_keg',
    'wooden_ramrod_rack',
    'foundry_iron_anvil'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'naval_bronze', 'weathered_citadel'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 1.15, 1.95, 1.55);
  const hasTimberCradle = options.hasTimberCradle !== undefined ? Boolean(options.hasTimberCradle) : true;
  const hasLiftingDolphins = options.hasLiftingDolphins !== undefined ? Boolean(options.hasLiftingDolphins) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasTimberCradle, hasLiftingDolphins, nightMode, scale: scaleVal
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
    forged_iron:       { barrel: '#3A414A', darkIron: '#272C33', brass: '#D4A24C', oak: '#8C5B34', oakDark: '#674124', fuse: '#C8B088', ember: '#FF7A1A' },
    naval_bronze:      { barrel: '#6E5A3E', darkIron: '#333840', brass: '#E2B456', oak: '#7B4C2B', oakDark: '#59341C', fuse: '#D2BC96', ember: '#FF9E2C' },
    weathered_citadel: { barrel: '#4A525C', darkIron: '#2E343D', brass: '#B69A64', oak: '#6E523C', oakDark: '#4D3828', fuse: '#B9A482', ember: '#FF5E2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const len = barrelLength * S;
  const rBreech = 0.195 * S;
  const rMid = 0.168 * S;
  const rChase = 0.132 * S;
  const rMuzzle = 0.172 * S;
  const rBore = 0.088 * S;
  const rCascabel = 0.072 * S;
  const rTrunnion = 0.056 * S;
  const trunnionSpanHalf = rMid + 0.145 * S;
  const zCascabelTip = -len * 0.56;
  const zBreechFace = -len * 0.43;
  const zMuzzleFace = len * 0.50;
  const zTrunnionLocal = -len * 0.04;
  const trunnionY = hasTimberCradle ? 0.365 * S : 0.235 * S;
  const cheekW = 0.095 * S;
  const cheekHalfSpanX = rMid + 0.058 * S;
  const cradleLen = len * 0.62;
  const cradleH = trunnionY + 0.012 * S;
  const rBall = 0.074 * S;

  const L = strictLayout({
    S, len, rBreech, rMid, rChase, rMuzzle, rBore, rCascabel, rTrunnion,
    trunnionSpanHalf, zCascabelTip, zBreechFace, zMuzzleFace, zTrunnionLocal,
    trunnionY, cheekW, cheekHalfSpanX, cradleLen, cradleH, rBall,
    hasTimberCradle, hasLiftingDolphins,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBarrel = makeMat('mat_cannon_iron', 'primary_surface', {
    color: pal.barrel,
    roughness: 0.42,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoAxis: 'radial_z'
  });
  const matDarkIron = makeMat('mat_cannon_dark_iron', 'secondary_trim', {
    color: pal.darkIron,
    roughness: 0.54,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cannon_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matOak = makeMat('mat_cradle_oak', 'wood_natural', {
    color: pal.oak,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matOakDark = makeMat('mat_cradle_oak_dark', 'wood_natural', {
    color: pal.oakDark,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matFuse = makeMat('mat_cannon_fuse', 'cloth_accent', {
    color: pal.fuse,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matEmber = makeMat('mat_cannon_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cannon_iron) matByName.mat_cannon_iron.color.set(p.barrel);
    if (matByName.mat_cannon_dark_iron) matByName.mat_cannon_dark_iron.color.set(p.darkIron);
    if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
    if (matByName.mat_cradle_oak) matByName.mat_cradle_oak.color.set(p.oak);
    if (matByName.mat_cradle_oak_dark) matByName.mat_cradle_oak_dark.color.set(p.oakDark);
    if (matByName.mat_cannon_fuse) matByName.mat_cannon_fuse.color.set(p.fuse);
    if (matByName.mat_cannon_ember) {
      matByName.mat_cannon_ember.color.set(eHex);
      setDayEmissive(matByName.mat_cannon_ember, eHex, 0.16);
      setNightEmissive(matByName.mat_cannon_ember, eHex, 1.45);
    }
  });

  const baseGroup = makeGroup('cannon_support_base');
  animGroup.add(baseGroup);

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  if (L.hasTimberCradle) {
    const zBack = -L.cradleLen * 0.56;
    const zFront = L.cradleLen * 0.44;
    const cheekPts = [
      [zBack, 0],
      [zFront, 0],
      [zFront, L.cradleH * 0.88],
      [0.095 * S, L.cradleH],
      [0.056 * S, L.trunnionY - L.rTrunnion * 0.35],
      [-0.056 * S, L.trunnionY - L.rTrunnion * 0.35],
      [-0.095 * S, L.cradleH],
      [zBack * 0.52, L.cradleH * 0.82],
      [zBack * 0.52, L.cradleH * 0.64],
      [zBack * 0.82, L.cradleH * 0.64],
      [zBack * 0.82, L.cradleH * 0.44],
      [zBack, L.cradleH * 0.44]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.012 * S, {
      axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }));

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW + 0.016 * S, 0.032 * S, 0.21 * S, 0.008 * S, 2, L.smoothness));
    const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.055 * S, 8);
    const lashingRingGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14);
    const lashingLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.048 * S, 0.048 * S, 0.006 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cheek = markNamedPart(makeMesh(`cradle_cheek_${sideTag}`, cheekGeo, matOak));
      cheek.position.set(sx * L.cheekHalfSpanX, 0, L.zTrunnionLocal);
      baseGroup.add(cheek);

      const capArch = makeMesh(`trunnion_capsquare_${sideTag}`, capGeo, matDarkIron);
      capArch.position.set(sx * L.cheekHalfSpanX, L.trunnionY + L.rTrunnion + 0.010 * S, L.zTrunnionLocal);
      baseGroup.add(capArch);

      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`capsquare_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(sx * L.cheekHalfSpanX, L.trunnionY + L.rTrunnion + 0.022 * S, L.zTrunnionLocal + sz * 0.078 * S);
        baseGroup.add(bolt);

        const cheekRivet = makeMesh(`cheek_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matDarkIron);
        cheekRivet.position.set(sx * (L.cheekHalfSpanX + L.cheekW * 0.5 + 0.004 * S), L.cradleH * 0.34, L.zTrunnionLocal + sz * L.cradleLen * 0.26);
        baseGroup.add(cheekRivet);
      }

      const lug = makeMesh(`lashing_lug_${sideTag}`, lashingLugGeo, matDarkIron);
      lug.position.set(sx * (L.cheekHalfSpanX + L.cheekW * 0.5 + 0.006 * S), L.cradleH * 0.55, L.zTrunnionLocal - L.cradleLen * 0.14);
      baseGroup.add(lug);

      const ring = makeMesh(`lashing_ring_${sideTag}`, lashingRingGeo, matDarkIron);
      ring.rotation.y = Math.PI / 2;
      ring.rotation.z = sx * 0.18;
      ring.position.set(sx * (L.cheekHalfSpanX + L.cheekW * 0.5 + 0.024 * S), L.cradleH * 0.46, L.zTrunnionLocal - L.cradleLen * 0.14);
      baseGroup.add(ring);
    }
    cheekGeo.dispose(); capGeo.dispose(); boltGeo.dispose(); lashingRingGeo.dispose(); lashingLugGeo.dispose();

    const innerSpanX = L.cheekHalfSpanX * 2 - L.cheekW * 0.65;
    const transomFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX + 0.02 * S, 0.145 * S, 0.115 * S, 0.014 * S, 2, L.smoothness));
    const transomFront = markNamedPart(makeMesh('cradle_transom_front', transomFrontGeo, matOakDark));
    transomFront.position.set(0, 0.088 * S, L.zTrunnionLocal + L.cradleLen * 0.31);
    baseGroup.add(transomFront);
    transomFrontGeo.dispose();

    const transomRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX + 0.02 * S, 0.115 * S, 0.11 * S, 0.014 * S, 2, L.smoothness));
    const transomRear = markNamedPart(makeMesh('cradle_transom_rear', transomRearGeo, matOakDark));
    transomRear.position.set(0, 0.072 * S, L.zTrunnionLocal - L.cradleLen * 0.42);
    baseGroup.add(transomRear);
    transomRearGeo.dispose();

    const bedGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX + 0.01 * S, 0.044 * S, L.cradleLen * 0.78, 0.010 * S, 2, L.smoothness));
    const bedPlank = makeMesh('cradle_bed_plank', bedGeo, matOak);
    bedPlank.position.set(0, 0.115 * S, L.zTrunnionLocal - L.cradleLen * 0.06);
    baseGroup.add(bedPlank);
    bedGeo.dispose();

    const quoinPts = [
      [-0.14 * S, 0],
      [0.14 * S, 0],
      [0.14 * S, 0.024 * S],
      [-0.14 * S, 0.095 * S]
    ];
    const quoinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quoinPts, 0.15 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const quoin = markNamedPart(makeMesh('elevation_quoin_wedge', quoinGeo, matOakDark));
    quoin.position.set(0, 0.132 * S, L.zTrunnionLocal - L.cradleLen * 0.25);
    baseGroup.add(quoin);
    quoinGeo.dispose();

    const quoinKnob = makeMesh('quoin_handle_knob', new THREE.SphereGeometry(0.024 * S, 10, 8), matBrass);
    quoinKnob.position.set(0, 0.178 * S, L.zTrunnionLocal - L.cradleLen * 0.25 - 0.152 * S);
    baseGroup.add(quoinKnob);

    const matStencil = makeCanvasDecal('mat_cradle_stencil', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E8D5A7';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#E8D5A7';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('NO.12 IRON', w * 0.5, h * 0.52, w - 34);
    }, { width: 256, height: 96, roughness: 0.72, metalness: 0.05 });
    mountSurfaceDecal('cradle_front_stencil', transomFront, matStencil, [innerSpanX * 0.72, 0.088 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: baseGroup
    });

    const trayX = L.cheekHalfSpanX + L.cheekW * 0.5 + 0.092 * S;
    const trayZ = L.zTrunnionLocal + 0.03 * S;
    const trayLen = L.rBall * 4.9;
    const trayW = L.rBall * 2.55;
    const trayFloorGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.032 * S, trayLen, 0.008 * S, 1, 2.5));
    const trayFloor = markNamedPart(makeMesh('side_shot_tray', trayFloorGeo, matOakDark));
    trayFloor.position.set(trayX, 0.016 * S, trayZ);
    baseGroup.add(trayFloor);
    trayFloorGeo.dispose();

    const trayRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, trayLen, 0.006 * S, 1, 2.5));
    const trayRail = makeMesh('side_shot_tray_rail', trayRailGeo, matOak);
    trayRail.position.set(trayX + trayW * 0.5 - 0.012 * S, 0.038 * S, trayZ);
    baseGroup.add(trayRail);
    trayRailGeo.dispose();

    const ballGeo = new THREE.SphereGeometry(L.rBall, lodSeg(14, 10), lodSeg(10, 8));
    const ballOffsets = [
      [0, L.rBall + 0.028 * S, -L.rBall * 1.06],
      [0, L.rBall + 0.028 * S, L.rBall * 1.06],
      [0, L.rBall + 0.028 * S + L.rBall * 1.68, 0]
    ];
    for (const [idx, [bx, by, bz]] of ballOffsets.entries()) {
      const ball = makeMesh(`spare_cannonball_${idx + 1}`, ballGeo, matDarkIron);
      ball.position.set(trayX + bx, by, trayZ + bz);
      ball.rotation.set((rand() - 0.5) * 0.3, (rand() - 0.5) * 0.3, 0);
      baseGroup.add(ball);
    }
    ballGeo.dispose();
  } else {
    const chockW = L.rBreech * 2.45;
    const chockH = 0.115 * S;
    const chockD = 0.145 * S;
    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(chockW, chockH, chockD, 0.016 * S, 2, L.smoothness, 0.88));
    for (const [tag, cz] of [['rear', L.zTrunnionLocal - L.len * 0.24], ['front', L.zTrunnionLocal + L.len * 0.22]]) {
      const chock = markNamedPart(makeMesh(`foundry_chock_${tag}`, chockGeo, matDarkIron));
      chock.position.set(0, chockH * 0.5, cz);
      baseGroup.add(chock);
    }
    chockGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `foundry_tie_bar_${sx > 0 ? 'l' : 'r'}`,
        [sx * (chockW * 0.36), chockH * 0.42, L.zTrunnionLocal - L.len * 0.24],
        [sx * (chockW * 0.36), chockH * 0.42, L.zTrunnionLocal + L.len * 0.22],
        0.018 * S,
        matDarkIron,
        { embed: 0.02 * S, radialSeg: 8, parent: baseGroup }
      );
    }
  }

  const barrelPivot = markNamedPart(mountPivotAtLocal('barrel_pivot', animGroup, [0, L.trunnionY, L.zTrunnionLocal], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 18] }
  }));
  const barrelOffset = makeOffsetGroup(barrelPivot, 'barrel_pitch_offset', { rot: [L.hasTimberCradle ? -0.055 : 0.0, 0, 0] });

  const zToPivot = (zWorld) => zWorld - L.zTrunnionLocal;
  const yTip = zToPivot(L.zCascabelTip);
  const yBreech = zToPivot(L.zBreechFace);
  const yR1End = zToPivot(L.zBreechFace + L.len * 0.29);
  const yR2End = zToPivot(L.zBreechFace + L.len * 0.56);
  const yNeck = zToPivot(L.zMuzzleFace - 0.135 * S);
  const ySwellPeak = zToPivot(L.zMuzzleFace - 0.052 * S);
  const yMuzzle = zToPivot(L.zMuzzleFace);
  const yBoreBack = zToPivot(L.zMuzzleFace - L.len * 0.46);

  const barrelProfile = [
    [0, yTip],
    [L.rCascabel * 0.62, yTip + 0.010 * S],
    [L.rCascabel, yTip + 0.048 * S],
    [L.rCascabel * 0.85, yTip + 0.085 * S],
    [L.rCascabel * 0.58, yTip + 0.105 * S],
    [L.rCascabel * 0.72, yBreech - 0.055 * S],
    [L.rBreech * 0.72, yBreech - 0.032 * S],
    [L.rBreech * 0.96, yBreech - 0.012 * S],
    [L.rBreech * 1.07, yBreech],
    [L.rBreech * 1.07, yBreech + 0.030 * S],
    [L.rBreech, yBreech + 0.042 * S],
    [L.rBreech * 0.95, yR1End - 0.016 * S],
    [L.rBreech * 0.99, yR1End],
    [L.rBreech * 0.99, yR1End + 0.022 * S],
    [L.rMid, yR1End + 0.034 * S],
    [L.rMid * 0.92, yR2End - 0.016 * S],
    [L.rMid * 0.96, yR2End],
    [L.rMid * 0.96, yR2End + 0.020 * S],
    [L.rChase * 1.08, yR2End + 0.032 * S],
    [L.rChase * 0.88, yNeck - 0.014 * S],
    [L.rChase * 0.95, yNeck],
    [L.rChase * 0.95, yNeck + 0.018 * S],
    [L.rChase * 0.90, yNeck + 0.030 * S],
    [L.rMuzzle, ySwellPeak],
    [L.rMuzzle * 0.96, yMuzzle - 0.014 * S],
    [L.rMuzzle * 0.84, yMuzzle],
    [L.rBore + 0.012 * S, yMuzzle],
    [L.rBore, yMuzzle - 0.016 * S],
    [L.rBore * 0.96, yBoreBack],
    [0, yBoreBack]
  ];

  const barrelGeo = makeLatheProfile(barrelProfile, lodSeg(26, 18), null, 34);
  const barrelMesh = markNamedPart(makeMesh('cast_iron_barrel_tube', barrelGeo, matBarrel));
  barrelMesh.rotation.x = Math.PI / 2;
  barrelOffset.add(barrelMesh);
  barrelGeo.dispose();

  const boreEmberGeo = new THREE.CylinderGeometry(L.rBore * 0.88, L.rBore * 0.88, 0.025 * S, lodSeg(14, 10));
  const boreEmber = makeMesh('muzzle_bore_ember_core', boreEmberGeo, matEmber, false);
  boreEmber.rotation.x = Math.PI / 2;
  boreEmber.position.set(0, 0, yBoreBack + 0.020 * S);
  barrelOffset.add(boreEmber);
  boreEmberGeo.dispose();

  const bandSpecs = [
    { name: 'breech_astragal_band', z: yBreech + 0.016 * S, r: L.rBreech * 1.075, tube: 0.014 * S },
    { name: 'mid_reinforce_band', z: yR1End + 0.011 * S, r: L.rBreech * 0.995, tube: 0.013 * S },
    { name: 'chase_astragal_band', z: yR2End + 0.010 * S, r: L.rMid * 0.965, tube: 0.012 * S },
    { name: 'muzzle_neck_band', z: yNeck + 0.009 * S, r: L.rChase * 0.955, tube: 0.012 * S }
  ];
  for (const b of bandSpecs) {
    const bandGeo = new THREE.TorusGeometry(b.r, b.tube, 8, lodSeg(24, 16));
    const band = makeMesh(b.name, bandGeo, matBrass);
    band.position.set(0, 0, b.z);
    barrelOffset.add(band);
    bandGeo.dispose();
  }

  const trunnionProfile = [
    [0, 0],
    [L.rTrunnion * 1.38, 0],
    [L.rTrunnion * 1.38, 0.048 * S],
    [L.rTrunnion * 1.04, 0.062 * S],
    [L.rTrunnion, 0.072 * S],
    [L.rTrunnion * 0.96, L.trunnionSpanHalf - L.rMid * 0.70],
    [L.rTrunnion * 0.82, L.trunnionSpanHalf - L.rMid * 0.70 + 0.012 * S],
    [0, L.trunnionSpanHalf - L.rMid * 0.70 + 0.014 * S]
  ];
  const trunnionGeo = makeLatheProfile(trunnionProfile, lodSeg(16, 12), null, 38);
  for (const sx of [-1, 1]) {
    const trun = markNamedPart(makeMesh(`barrel_trunnion_${sx > 0 ? 'l' : 'r'}`, trunnionGeo, matDarkIron));
    trun.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    trun.position.set(sx * (L.rMid * 0.72), 0, 0);
    barrelOffset.add(trun);
  }
  trunnionGeo.dispose();

  const cascabelLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.068 * S, 0.010 * S, 1, 2.5));
  const cascabelLug = makeMesh('cascabel_breeching_lug', cascabelLugGeo, matDarkIron);
  cascabelLug.position.set(0, 0, yTip - 0.008 * S);
  barrelOffset.add(cascabelLug);
  cascabelLugGeo.dispose();

  const cascabelRingGeo = new THREE.TorusGeometry(0.054 * S, 0.012 * S, 8, 16);
  const cascabelRing = markNamedPart(makeMesh('cascabel_breeching_ring', cascabelRingGeo, matBrass));
  cascabelRing.rotation.y = Math.PI / 2;
  cascabelRing.position.set(0, -0.022 * S, yTip - 0.044 * S);
  barrelOffset.add(cascabelRing);
  cascabelRingGeo.dispose();

  const zVent = yBreech + 0.092 * S;
  const ventApronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.135 * S, 0.008 * S, 2, L.smoothness));
  const ventApron = markNamedPart(makeMesh('breech_vent_apron', ventApronGeo, matBrass));
  ventApron.position.set(0, L.rBreech - 0.004 * S, zVent);
  barrelOffset.add(ventApron);
  ventApronGeo.dispose();

  const ventPanGeo = new THREE.TorusGeometry(0.026 * S, 0.009 * S, 8, 14);
  const ventPan = makeMesh('breech_vent_pan_ring', ventPanGeo, matDarkIron);
  ventPan.rotation.x = Math.PI / 2;
  ventPan.position.set(0, L.rBreech + 0.016 * S, zVent);
  barrelOffset.add(ventPan);
  ventPanGeo.dispose();

  const fusePts = [
    [0, L.rBreech + 0.016 * S, zVent],
    [0.018 * S, L.rBreech + 0.062 * S, zVent - 0.018 * S],
    [0.046 * S, L.rBreech + 0.095 * S, zVent - 0.054 * S],
    [0.032 * S, L.rBreech + 0.128 * S, zVent - 0.088 * S]
  ];
  const fuseGeo = makeTaperedTube(fusePts, [0.010 * S, 0.009 * S, 0.008 * S, 0.007 * S], 12, 8, { profile: 'round' });
  const fuseMesh = markNamedPart(makeMesh('breech_ignition_fuse', fuseGeo, matFuse));
  barrelOffset.add(fuseMesh);
  fuseGeo.dispose();

  const fuseEmberGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const fuseEmber = makeMesh('breech_fuse_ember', fuseEmberGeo, matEmber, false);
  fuseEmber.position.set(0.032 * S, L.rBreech + 0.130 * S, zVent - 0.090 * S);
  barrelOffset.add(fuseEmber);
  fuseEmberGeo.dispose();

  const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.042 * S, 0.032 * S, 0.006 * S, 1, 2.5));
  const rearSight = makeMesh('breech_rear_sight', rearSightGeo, matBrass);
  rearSight.position.set(0, L.rBreech * 1.06 + 0.014 * S, yBreech + 0.016 * S);
  barrelOffset.add(rearSight);
  rearSightGeo.dispose();

  const frontSightPts = [
    [-0.018 * S, 0],
    [0.018 * S, 0],
    [0.006 * S, 0.042 * S],
    [-0.006 * S, 0.042 * S]
  ];
  const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontSightPts, 0.022 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const frontSight = makeMesh('muzzle_front_sight', frontSightGeo, matBrass);
  frontSight.position.set(0, L.rMuzzle - 0.008 * S, ySwellPeak);
  barrelOffset.add(frontSight);
  frontSightGeo.dispose();

  if (L.hasLiftingDolphins) {
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, 0.046 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const dx = sx * 0.068 * S;
      const baseY = L.rMid * 0.84;
      const dolphinPts = [
        [dx, baseY, -0.095 * S],
        [dx * 1.08, baseY + 0.072 * S, -0.052 * S],
        [dx * 1.12, baseY + 0.088 * S, 0.0],
        [dx * 1.08, baseY + 0.068 * S, 0.052 * S],
        [dx, baseY, 0.095 * S]
      ];
      const dolphinGeo = makeTaperedTube(dolphinPts, [0.016 * S, 0.022 * S, 0.019 * S, 0.021 * S, 0.016 * S], 16, 10, {
        profile: 'round'
      });
      const dolphin = markNamedPart(makeMesh(`lifting_dolphin_${sideTag}`, dolphinGeo, matBrass));
      barrelOffset.add(dolphin);
      dolphinGeo.dispose();

      for (const sz of [-1, 1]) {
        const pad = makeMesh(`dolphin_pad_${sideTag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matDarkIron);
        pad.position.set(dx, baseY + 0.004 * S, sz * 0.095 * S);
        barrelOffset.add(pad);
      }
    }
    padGeo.dispose();

    const crestPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.145 * S, 0.008 * S, 2, L.smoothness));
    const crestPlaque = markNamedPart(makeMesh('chase_foundry_crest_plaque', crestPlaqueGeo, matBrass));
    crestPlaque.position.set(0, L.rChase * 0.98, yR2End + 0.145 * S);
    crestPlaque.rotation.x = 0.06;
    barrelOffset.add(crestPlaque);
    crestPlaqueGeo.dispose();

    const matCrest = makeCanvasDecal('mat_cannon_foundry_crest', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#3A2A16';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#F0C45A';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.fillStyle = '#F0C45A';
      ctx2d.font = 'bold 44px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('XII', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('foundry_crest_emblem', crestPlaque, matCrest, [0.092 * S, 0.092 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: barrelOffset
    });
  }

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rBand = L.rBreech * 1.082;
    const stud = makeMesh(`breech_band_stud_${i + 1}`, rivetGeo, matDarkIron);
    stud.position.set(Math.cos(ang) * rBand, Math.sin(ang) * rBand, yBreech + 0.016 * S);
    barrelOffset.add(stud);
  }
  rivetGeo.dispose();

  addSocket('muzzle_fx', barrelOffset, [0, 0, yMuzzle + 0.018 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'projectile']
  });
  addSocket('vent_fx', barrelOffset, [0, L.rBreech + 0.032 * S, zVent], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', barrelOffset, [0, L.rMid + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(barrelOffset, {
    name: 'col_cannon_barrel',
    type: 'capsule',
    axis: 'z',
    parentNode: barrelPivot,
    layer: 'prop'
  });
  addAutoCollider(baseGroup, {
    name: 'col_cannon_support_base',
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