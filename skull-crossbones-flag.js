// Asset: skull_crossbones_flag | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Pirate Jolly Roger flagpole with skinned waving banner, 3D skull finial, and optional hanging lantern.

export const meta = {
  id: 'skull_crossbones_flag',
  name: 'Skull and Crossbones Flag',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'wind_reactive_banner', 'customizable_colorway'],
  sceneTags: ['pirate', 'flag', 'jolly_roger', 'skull', 'crossbones', 'banner', 'signage', 'nautical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top step of the stone plinth base for placing small props or skulls',
    slot_1: 'Side iron bracket anchor on the upper mast for hanging a lantern or bell',
    slot_2: 'Masthead finial crown mount for a perched bird or status VFX beacon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_jolly',
      options: ['obsidian_jolly', 'crimson_corsair', 'ghost_reaper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.10,
      min: 2.40,
      max: 3.90,
      step: 0.15
    },
    hasYardarmLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPlinthRelics: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Jolly Roger',
      values: { colorway: 'obsidian_jolly', accentColor: '', mastHeight: 3.10, hasYardarmLantern: true, hasPlinthRelics: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Scout Shore Pennant',
      values: { colorway: 'crimson_corsair', accentColor: '', mastHeight: 2.40, hasYardarmLantern: false, hasPlinthRelics: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Captain Flagship Standard',
      values: { colorway: 'crimson_corsair', accentColor: '#FF9E2C', mastHeight: 3.90, hasYardarmLantern: true, hasPlinthRelics: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Ghost Beacon',
      values: { colorway: 'ghost_reaper', accentColor: '#00E5FF', mastHeight: 3.25, hasYardarmLantern: true, hasPlinthRelics: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Storm Mast',
      values: { colorway: 'obsidian_jolly', accentColor: '#FF3B6B', mastHeight: 3.40, hasYardarmLantern: false, hasPlinthRelics: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pirate_treasure_chest',
    'harbor_mooring_bollard',
    'brass_ship_lantern',
    'weathered_skull_totem'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeBonePivot, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeSubdividedSheet, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal,
    bindAutoSkinByAxis, registerStyleUpdater,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_jolly', 'crimson_corsair', 'ghost_reaper'], 'obsidian_jolly');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 2.40, 3.90, 3.10);
  const hasYardarmLantern = options.hasYardarmLantern !== undefined ? Boolean(options.hasYardarmLantern) : true;
  const hasPlinthRelics = options.hasPlinthRelics !== undefined ? Boolean(options.hasPlinthRelics) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasYardarmLantern, hasPlinthRelics, nightMode, scale: scaleVal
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
    obsidian_jolly: {
      cloth: '#232730', clothBorder: '#3C4352', wood: '#7E5230', stone: '#6E7580',
      iron: '#383F49', brass: '#D4A24C', bone: '#EFE5CF', rope: '#B89563', glow: '#FF9E2C'
    },
    crimson_corsair: {
      cloth: '#8F2432', clothBorder: '#5E1520', wood: '#663D24', stone: '#5E6570',
      iron: '#333842', brass: '#E3B248', bone: '#F5ECD8', rope: '#C29F6D', glow: '#FF9E2C'
    },
    ghost_reaper: {
      cloth: '#1D333B', clothBorder: '#2D525E', wood: '#6A675F', stone: '#5A6466',
      iron: '#2B393E', brass: '#9E8D65', bone: '#DCEAE8', rope: '#8F887A', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_jolly;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthHBot = 0.14 * S;
  const plinthHTop = 0.14 * S;
  const plinthH = plinthHBot + plinthHTop;
  const rPlinthBot = 0.44 * S;
  const rPlinthTop = 0.33 * S;
  const mastH = mastHeight * S;
  const mastBaseY = plinthH - 0.04 * S;
  const mastTopY = plinthH + mastH;
  const rMastBot = 0.072 * S;
  const rMastTop = 0.044 * S;
  const flagW = 1.38 * S;
  const flagH = 0.88 * S;
  const flagTopY = mastTopY - 0.22 * S;
  const flagCenterY = flagTopY - flagH * 0.5;
  const flagStartX = rMastTop + 0.036 * S;
  const yardarmY = flagTopY + 0.055 * S;
  const yardarmSpanX = 0.54 * S;
  const finialBaseY = mastTopY - 0.02 * S;
  const rSkull = 0.092 * S;

  const L = strictLayout({
    S, plinthHBot, plinthHTop, plinthH, rPlinthBot, rPlinthTop,
    mastH, mastBaseY, mastTopY, rMastBot, rMastTop,
    flagW, flagH, flagTopY, flagCenterY, flagStartX,
    yardarmY, yardarmSpanX, finialBaseY, rSkull,
    hasYardarmLantern, hasPlinthRelics
  });

  const matStone = makeMat('mat_flag_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_flag_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matClothTrim = makeMat('mat_flag_cloth_trim', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_flag_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matBone = makeMat('mat_flag_bone', 'primary_surface', {
    color: pal.bone, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'horn_bone'
  });
  const matIron = makeMat('mat_flag_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_flag_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_flag_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_flag_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matBanner = makeCanvasDecal('mat_jolly_roger_banner', (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.94, 0);
    ctx.lineTo(w * 0.98, h * 0.14);
    ctx.lineTo(w * 0.90, h * 0.24);
    ctx.lineTo(w * 0.99, h * 0.38);
    ctx.lineTo(w * 0.91, h * 0.52);
    ctx.lineTo(w * 0.98, h * 0.68);
    ctx.lineTo(w * 0.89, h * 0.80);
    ctx.lineTo(w * 0.96, h * 0.94);
    ctx.lineTo(w * 0.88, h);
    ctx.lineTo(w * 0.68, h * 0.96);
    ctx.lineTo(w * 0.62, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = pal.cloth;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,255,255,0.045)';
    ctx.lineWidth = 2;
    for (let x = 10; x < w; x += 14) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 10; y < h; y += 14) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    ctx.fillStyle = pal.clothBorder;
    ctx.fillRect(0, 0, 26, h);
    ctx.strokeStyle = pal.clothBorder;
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 12, w - 42, h - 24);

    ctx.strokeStyle = 'rgba(239,229,207,0.35)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(24, 18, w - 54, h - 36);
    ctx.setLineDash([]);

    for (const gy of [h * 0.14, h * 0.50, h * 0.86]) {
      ctx.fillStyle = pal.brass;
      ctx.beginPath();
      ctx.arc(14, gy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#14171D';
      ctx.beginPath();
      ctx.arc(14, gy, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    const cx = w * 0.49;
    const cy = h * 0.50;

    const drawBone = (ang) => {
      ctx.save();
      ctx.translate(cx, cy + 20);
      ctx.rotate(ang);
      ctx.fillStyle = pal.bone;
      ctx.strokeStyle = '#1A1C22';
      ctx.lineWidth = 4;

      ctx.beginPath();
      ctx.roundRect(-132, -13, 264, 26, 10);
      ctx.fill();
      ctx.stroke();

      for (const sx of [-132, 132]) {
        for (const sy of [-12, 12]) {
          ctx.beginPath();
          ctx.arc(sx, sy, 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
      ctx.fillStyle = pal.bone;
      ctx.fillRect(-130, -10, 260, 20);
      ctx.restore();
    };

    drawBone(0.50);
    drawBone(-0.50);

    ctx.save();
    ctx.translate(cx, cy - 12);

    ctx.fillStyle = pal.bone;
    ctx.strokeStyle = '#1A1C22';
    ctx.lineWidth = 5;

    ctx.beginPath();
    ctx.ellipse(0, -16, 70, 62, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.roundRect(-42, 22, 84, 52, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = pal.bone;
    ctx.beginPath();
    ctx.ellipse(0, -12, 66, 56, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-38, 16, 76, 36);

    ctx.fillStyle = '#161920';
    ctx.beginPath();
    ctx.ellipse(-26, -6, 17, 19, -0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(26, -6, 17, 19, 0.14, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.lineTo(-10, 28);
    ctx.lineTo(10, 28);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#161920';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-28, 48);
    ctx.lineTo(28, 48);
    ctx.stroke();
    for (const tx of [-18, -6, 6, 18]) {
      ctx.beginPath();
      ctx.moveTo(tx, 39);
      ctx.lineTo(tx, 64);
      ctx.stroke();
    }

    ctx.strokeStyle = '#161920';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(32, -56);
    ctx.lineTo(20, -40);
    ctx.lineTo(28, -32);
    ctx.stroke();

    ctx.restore();
    ctx.restore();
  }, { width: 512, height: 384, roughness: 0.82, metalness: 0.02, doubleSide: true, transparent: false, alphaTest: 0.45 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_jolly;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_flag_stone) matByName.mat_flag_stone.color.set(p.stone);
    if (matByName.mat_flag_wood) matByName.mat_flag_wood.color.set(p.wood);
    if (matByName.mat_flag_cloth_trim) matByName.mat_flag_cloth_trim.color.set(p.cloth);
    if (matByName.mat_flag_rope) matByName.mat_flag_rope.color.set(p.rope);
    if (matByName.mat_flag_bone) matByName.mat_flag_bone.color.set(p.bone);
    if (matByName.mat_flag_iron) matByName.mat_flag_iron.color.set(p.iron);
    if (matByName.mat_flag_brass) matByName.mat_flag_brass.color.set(p.brass);
    if (matByName.mat_flag_glow) {
      matByName.mat_flag_glow.color.set(gHex);
      setDayEmissive(matByName.mat_flag_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_flag_glow, gHex, 1.65);
    }
  });

  const octPts = (r) => Array.from({ length: 8 }, (_, i) => {
    const a = (i + 0.5) * (Math.PI / 4);
    return [Math.cos(a) * r, Math.sin(a) * r];
  });

  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    octPts(L.rPlinthBot), L.plinthHBot, 0.016 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 }
  ));
  const plinthBot = markNamedPart(makeMesh('plinth_stone_base', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.plinthHBot * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    octPts(L.rPlinthTop), L.plinthHTop, 0.014 * S, { axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2 }
  ));
  const plinthTop = markNamedPart(makeMesh('plinth_stone_tier', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthHBot + L.plinthHTop * 0.5, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMastBot + 0.056 * S, 0],
    [L.rMastBot + 0.052 * S, 0.045 * S],
    [L.rMastBot + 0.024 * S, 0.125 * S],
    [L.rMastBot + 0.018 * S, 0.165 * S],
    [0, 0.165 * S]
  ], 16));
  const collarMesh = markNamedPart(makeMesh('mast_base_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthH - 0.014 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const pA = [Math.cos(a) * (L.rMastBot + 0.024 * S), L.plinthH + 0.135 * S, Math.sin(a) * (L.rMastBot + 0.024 * S)];
    const pB = [Math.cos(a) * (L.rPlinthTop * 0.78), L.plinthH - 0.012 * S, Math.sin(a) * (L.rPlinthTop * 0.78)];
    makeStrutBetween(`plinth_brace_${i + 1}`, pA, pB, [0.016 * S, 0.020 * S], matIron, { embed: 0.022 * S, parent: animGroup });
  }

  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastBot, 0],
    [L.rMastBot * 0.96, L.mastH * 0.18],
    [L.rMastBot * 0.86, L.mastH * 0.45],
    [L.rMastBot * 0.74, L.mastH * 0.75],
    [L.rMastTop, L.mastH],
    [0, L.mastH]
  ], 16);
  const mastMesh = markNamedPart(makeMesh('flagpole_mast', mastGeo, matWood));
  mastMesh.position.set(0, L.mastBaseY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const evalMastR = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.mastBaseY) / L.mastH));
    return L.rMastBot + (L.rMastTop - L.rMastBot) * t;
  };

  const hoopFracList = [0.22, 0.50, 0.74, 0.92];
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let hi = 0; hi < hoopFracList.length; hi++) {
    const hy = L.mastBaseY + L.mastH * hoopFracList[hi];
    const rM = evalMastR(hy);
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.026 * S],
      [rM + 0.013 * S, -0.026 * S],
      [rM + 0.016 * S, 0],
      [rM + 0.013 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 16));
    const hoop = makeMesh(`mast_iron_hoop_${hi + 1}`, hoopGeo, matIron);
    hoop.position.set(0, hy, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`mast_hoop_rivet_${hi + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(0, hy, sz * (rM + 0.017 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const cleatY = L.plinthH + 1.02 * S;
  const cleatRM = evalMastR(cleatY);
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, -0.085 * S], [0.018 * S, -0.085 * S], [0.026 * S, -0.028 * S],
    [0.026 * S, 0.028 * S], [0.018 * S, 0.085 * S], [-0.018 * S, 0.085 * S],
    [-0.014 * S, 0.024 * S], [-0.014 * S, -0.024 * S]
  ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const cleatMesh = markNamedPart(makeMesh('mast_halyard_cleat', cleatGeo, matBrass));
  cleatMesh.position.set(cleatRM + 0.018 * S, cleatY, 0);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  makeStrutBetween(
    'halyard_rope_line',
    [evalMastR(L.flagTopY) + 0.018 * S, L.flagTopY + 0.02 * S, 0.012 * S],
    [cleatRM + 0.020 * S, cleatY + 0.01 * S, 0.012 * S],
    0.0085 * S,
    matRope,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [L.flagStartX, L.flagCenterY, 0], {
    role: 'cloth_chain',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['y', 'z'],
    limitsDeg: { y: [-28, 28], z: [-10, 10] },
    idleMotion: { swayAmpDeg: 10, swayHz: 1.1 }
  }));

  const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.006 * S, {
    segX: 16, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
    curveZ: 0.055 * S, pleatAmp: 0.022 * S, pleatCount: 2.5, centered: true
  });
  flagGeo.translate(L.flagW * 0.5, 0, 0);

  const flagRig = bindAutoSkinByAxis('jolly_roger_banner', flagGeo, matBanner, {
    boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot
  });
  flagGeo.dispose();
  flagRig.mesh.receiveShadow = false;
  markNamedPart(flagRig.mesh);

  for (let bi = 0; bi < flagRig.bones.length; bi++) {
    registerJoint(flagRig.bones[bi], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-24, 24], z: [-8, 8] }
    });
  }

  for (let ri = 0; ri < 3; ri++) {
    const ry = L.flagCenterY + (ri - 1) * (L.flagH * 0.36);
    const rM = evalMastR(ry);
    const ring = makeMesh(`flag_hoist_ring_${ri + 1}`, new THREE.TorusGeometry(rM + 0.018 * S, 0.009 * S, 8, 16), matIron);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, ry, 0);
    animGroup.add(ring);

    makeStrutBetween(
      `flag_hoist_link_${ri + 1}`,
      [rM + 0.012 * S, ry, 0],
      [L.flagStartX + 0.026 * S, ry, 0],
      0.008 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const trimBandGeo = makeRoundedBox(0.030 * S, L.flagH * 0.96, 0.018 * S, 0.006 * S, 1, 2.6);
  const trimBand = makeMesh('flag_hoist_sleeve', trimBandGeo, matClothTrim);
  trimBand.position.set(L.flagStartX + 0.014 * S, L.flagCenterY, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMastTop + 0.020 * S, 0],
    [L.rMastTop + 0.026 * S, 0.032 * S],
    [L.rMastTop + 0.010 * S, 0.072 * S],
    [L.rMastTop + 0.024 * S, 0.095 * S],
    [0, 0.095 * S]
  ], 16));
  const finialCollar = markNamedPart(makeMesh('masthead_finial_collar', finialCollarGeo, matBrass));
  finialCollar.position.set(0, L.finialBaseY, 0);
  animGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const skullCenterY = L.finialBaseY + 0.165 * S;
  const craniumGeo = makeSmoothBlob(L.rSkull, {
    wSeg: 14, hSeg: 10, amp: 0.035, freq: 2.2, scaleX: 1.04, scaleY: 0.96, scaleZ: 1.08, seed: 11
  });
  const skullCranium = markNamedPart(makeMesh('finial_skull_cranium', craniumGeo, matBone));
  skullCranium.position.set(0, skullCenterY, 0.006 * S);
  animGroup.add(skullCranium);
  craniumGeo.dispose();

  const jawGeo = makeRoundedBox(L.rSkull * 1.12, L.rSkull * 0.68, L.rSkull * 0.92, 0.018 * S, 2, 2.4);
  const skullJaw = makeMesh('finial_skull_jaw', jawGeo, matBone);
  skullJaw.position.set(0, skullCenterY - L.rSkull * 0.62, 0.018 * S);
  animGroup.add(skullJaw);
  jawGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`finial_skull_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
    eye.position.set(sx * 0.034 * S, skullCenterY - 0.008 * S, L.rSkull * 0.88);
    animGroup.add(eye);
  }
  eyeGeo.dispose();

  const boneTipGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  for (const [bi, sgn] of [[1, 1], [2, -1]]) {
    const pA = [-0.145 * S, skullCenterY - sgn * 0.105 * S, -0.056 * S];
    const pB = [0.145 * S, skullCenterY + sgn * 0.105 * S, -0.056 * S];
    makeStrutBetween(`finial_crossbone_${bi}`, pA, pB, 0.014 * S, matBone, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    for (const endPt of [pA, pB]) {
      const knob = makeMesh(`finial_crossbone_knob_${bi}_${endPt[0] > 0 ? 'l' : 'r'}`, boneTipGeo, matBone);
      knob.position.set(endPt[0], endPt[1], endPt[2]);
      animGroup.add(knob);
    }
  }
  boneTipGeo.dispose();

  if (L.hasYardarmLantern) {
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yardarmSpanX + 0.06 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.6));
    const yardarm = markNamedPart(makeMesh('mast_yardarm_beam', armGeo, matWood));
    yardarm.position.set(-L.yardarmSpanX * 0.5, L.yardarmY, 0);
    animGroup.add(yardarm);
    armGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.010 * S, 1, 2.8));
    const endCap = makeMesh('yardarm_iron_cap', capGeo, matIron);
    endCap.position.set(-L.yardarmSpanX - 0.012 * S, L.yardarmY, 0);
    animGroup.add(endCap);
    capGeo.dispose();

    makeStrutBetween(
      'yardarm_iron_brace',
      [-evalMastR(L.yardarmY - 0.36 * S) + 0.01 * S, L.yardarmY - 0.36 * S, 0],
      [-L.yardarmSpanX * 0.72, L.yardarmY - 0.012 * S, 0],
      0.013 * S,
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    const hookX = -L.yardarmSpanX + 0.04 * S;
    const linkGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 6, 12);
    for (let li = 0; li < 2; li++) {
      const link = makeMesh(`lantern_chain_link_${li + 1}`, linkGeo, matIron);
      link.position.set(hookX, L.yardarmY - 0.042 * S - li * 0.034 * S, 0);
      link.rotation.y = li * (Math.PI * 0.5);
      animGroup.add(link);
    }
    linkGeo.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [hookX, L.yardarmY - 0.095 * S, 0], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 6, swayHz: 0.9 }
    }));

    const capDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022 * S, -0.015 * S], [0.096 * S, -0.068 * S], [0.088 * S, -0.086 * S], [0, -0.086 * S]
    ], 14));
    const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', capDomeGeo, matBrass));
    lanternPivot.add(lanternCap);
    capDomeGeo.dispose();

    const basePanGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.255 * S], [0.086 * S, -0.255 * S], [0.096 * S, -0.275 * S], [0.064 * S, -0.305 * S], [0, -0.312 * S]
    ], 14));
    const lanternBase = makeMesh('lantern_brass_base', basePanGeo, matBrass);
    lanternPivot.add(lanternBase);
    basePanGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(0.068 * S, 0.062 * S, 0.175 * S, 12);
    const lanternGlass = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
    lanternGlass.position.set(0, -0.170 * S, 0);
    lanternPivot.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 3
    });
    const lanternCore = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    lanternCore.position.set(0, -0.178 * S, 0);
    lanternPivot.add(lanternCore);
    flameGeo.dispose();

    for (let si = 0; si < 4; si++) {
      const sa = si * (Math.PI * 0.5) + Math.PI * 0.25;
      makeStrutBetween(
        `lantern_guard_strut_${si + 1}`,
        [Math.cos(sa) * 0.080 * S, -0.080 * S, Math.sin(sa) * 0.080 * S],
        [Math.cos(sa) * 0.076 * S, -0.260 * S, Math.sin(sa) * 0.076 * S],
        0.0075 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: lanternPivot }
      );
    }
  }

  if (L.hasPlinthRelics) {
    const ropePts = [];
    const ropeTurns = 3.2;
    const ropeSegs = 28;
    for (let i = 0; i <= ropeSegs; i++) {
      const t = i / ropeSegs;
      const ang = t * ropeTurns * Math.PI * 2;
      const rad = L.rMastBot + 0.078 * S + t * 0.048 * S;
      const ry = L.plinthH + 0.012 * S + Math.floor(t * 2.1) * 0.018 * S;
      ropePts.push([Math.cos(ang) * rad, ry, Math.sin(ang) * rad]);
    }
    const ropeCoilGeo = makeTaperedTube(ropePts, 0.016 * S, 28, 8);
    const ropeCoil = markNamedPart(makeMesh('plinth_rope_coil', ropeCoilGeo, matRope));
    animGroup.add(ropeCoil);
    ropeCoilGeo.dispose();

    const stakeGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.026 * S, 0.16 * S], [0.018 * S, 0.22 * S], [0, 0.25 * S]
    ], 10);
    for (const [si, sx, sz] of [[1, 0.22 * S, 0.14 * S], [2, -0.23 * S, -0.12 * S]]) {
      const stake = makeMesh(`plinth_mooring_stake_${si}`, stakeGeo, matWood);
      stake.position.set(sx, L.plinthH - 0.03 * S, sz);
      stake.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (si === 1 ? -0.14 : 0.14));
      animGroup.add(stake);
    }
    stakeGeo.dispose();

    const anchorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.085 * S, -0.02 * S], [-0.045 * S, -0.08 * S], [0.045 * S, -0.08 * S], [0.085 * S, -0.02 * S],
      [0.055 * S, -0.02 * S], [0.022 * S, -0.048 * S], [0.014 * S, 0.095 * S], [-0.014 * S, 0.095 * S],
      [-0.022 * S, -0.048 * S], [-0.055 * S, -0.02 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const anchorRelic = markNamedPart(makeMesh('plinth_iron_anchor', anchorGeo, matIron));
    anchorRelic.position.set(-0.18 * S, L.plinthH + 0.072 * S, 0.18 * S);
    anchorRelic.rotation.set(-0.22, 0.48, 0.12);
    animGroup.add(anchorRelic);
    anchorGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.plinthH, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rMastTop - 0.14 * S, L.yardarmY - 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.finialBaseY + 0.28 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.rPlinthBot, L.plinthH * 0.5, L.rPlinthBot],
    layer: 'prop'
  });
  addCollider({
    name: 'col_mast_pole',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plinthH + L.mastH * 0.52, 0],
    radius: L.rMastBot * 1.35,
    height: L.mastH + 0.22 * S,
    axis: 'y',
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