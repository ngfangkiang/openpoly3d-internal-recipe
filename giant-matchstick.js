// Asset: giant_matchstick | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant wooden matchstick torch prop with vintage matchbox striker plinth,
// dipped phosphorus head, brass clamp hardware, and day/night-decoupled stylized flame.

export const meta = {
  id: 'giant_matchstick',
  name: 'Giant Matchstick',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'light_source', 'toggleable_flame', 'customizable_colorway'],
  sceneTags: ['lamp', 'torch', 'matchstick', 'giant', 'whimsical', 'prop', 'fire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Tip of the match head or flame crown for attaching rising smoke or ember VFX',
    front_entry: 'Front floor approach anchor in front of the matchbox plinth',
    interior_socket: 'Inside the pulled-out matchbox tray for small pickups or spark props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_classic',
      options: ['crimson_classic', 'emerald_camping', 'arcane_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stickHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 2.0,
      max: 3.4,
      step: 0.2
    },
    hasStrikerBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    isLit: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Lit Giant Match',
      values: { colorway: 'crimson_classic', accentColor: '', stickHeight: 2.6, hasStrikerBase: true, isLit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unlit Matchstick',
      values: { colorway: 'emerald_camping', accentColor: '', stickHeight: 2.0, hasStrikerBase: false, isLit: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Torch Matchbox',
      values: { colorway: 'crimson_classic', accentColor: '', stickHeight: 3.4, hasStrikerBase: true, isLit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Beacon',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', stickHeight: 2.8, hasStrikerBase: true, isLit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unlit Matchbox Display',
      values: { colorway: 'emerald_camping', accentColor: '#FF9E2C', stickHeight: 2.4, hasStrikerBase: true, isLit: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_brass_lantern',
    'campground_fire_pit',
    'giant_wax_candle',
    'woodland_signpost_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_classic', 'emerald_camping', 'arcane_cobalt'], 'crimson_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stickHeight = clamp(options.stickHeight, 2.0, 3.4, 2.6);
  const hasStrikerBase = options.hasStrikerBase !== undefined ? Boolean(options.hasStrikerBase) : true;
  const isLit = options.isLit !== undefined ? Boolean(options.isLit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stickHeight, hasStrikerBase, isLit, nightMode, scale: scaleVal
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
    crimson_classic: {
      head: '#D6333B',
      wood: '#D8A86E',
      toasted: '#9B6738',
      sleeve: '#2A3B55',
      tray: '#F3E5C8',
      striker: '#6B342A',
      brass: '#D4A24C',
      iron: '#3A414A',
      flame: '#FF9E2C',
      core: '#FFF4C2',
      labelBg: '#F6E7C8',
      labelInk: '#243248'
    },
    emerald_camping: {
      head: '#2E8B57',
      wood: '#C89258',
      toasted: '#8B5930',
      sleeve: '#34583D',
      tray: '#EFE2C6',
      striker: '#5E3828',
      brass: '#C99642',
      iron: '#363C39',
      flame: '#FFAE34',
      core: '#FFF6CC',
      labelBg: '#F2E5C8',
      labelInk: '#25402D'
    },
    arcane_cobalt: {
      head: '#2F6FD6',
      wood: '#DFC398',
      toasted: '#8C6E4B',
      sleeve: '#262E42',
      tray: '#E6E9F0',
      striker: '#4A3A52',
      brass: '#C2CEDB',
      iron: '#2E3442',
      flame: '#00E5FF',
      core: '#E4FCFF',
      labelBg: '#1F2638',
      labelInk: '#D8E6F8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_classic;
  const flameHex = resolveHex(accentColor, pal.flame);
  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.6, 2.35);

  const S = scaleVal;
  const boxFootH = 0.028 * S;
  const boxW = 0.72 * S;
  const boxH = 0.24 * S;
  const boxD = 0.92 * S;
  const sleeveZ = -0.10 * S;
  const trayW = boxW - 0.09 * S;
  const trayH = boxH - 0.044 * S;
  const trayD = 0.56 * S;
  const trayZ = 0.28 * S;
  const standH = 0.14 * S;
  const baseTopY = hasStrikerBase ? (boxFootH + boxH) : standH;
  const collarH = 0.12 * S;
  const rCollar = 0.135 * S;
  const shaftW = 0.155 * S;
  const shaftH = stickHeight * S * 0.76;
  const shaftBotY = baseTopY + collarH * 0.35;
  const shaftTopY = shaftBotY + shaftH;
  const headH = 0.44 * S;
  const rHead = 0.155 * S;
  const headBaseY = shaftTopY - 0.04 * S;
  const headTopY = headBaseY + headH;
  const flameH = 0.48 * S;
  const flameTipY = isLit ? (headTopY + flameH) : headTopY;
  const frontSocketZ = hasStrikerBase ? (trayZ + trayD * 0.5 + 0.18 * S) : (0.36 * S);

  const L = strictLayout({
    S, boxFootH, boxW, boxH, boxD, sleeveZ, trayW, trayH, trayD, trayZ,
    standH, baseTopY, collarH, rCollar, shaftW, shaftH, shaftBotY, shaftTopY,
    headH, rHead, headBaseY, headTopY, flameH, flameTipY, frontSocketZ
  });

  const matWood = makeMat('mat_match_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matToasted = makeMat('mat_match_toasted', 'wood_natural', {
    color: pal.toasted, roughness: 0.78, metalness: 0.02
  });
  const matChar = makeMat('mat_match_char', 'stone_mineral', {
    color: '#2B2625', roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matHead = makeMat('mat_match_head', 'primary_surface', {
    color: pal.head, roughness: 0.42, metalness: 0.04, microTexture: true, microKind: 'cork'
  });
  const matSleeve = makeMat('mat_box_sleeve', 'cloth_accent', {
    color: pal.sleeve, roughness: 0.78, metalness: 0.02
  });
  const matTray = makeMat('mat_box_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.72, metalness: 0.02
  });
  const matStriker = makeMat('mat_striker_pad', 'stone_mineral', {
    color: pal.striker, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_base', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlameInner = makeMat('mat_flame_inner', 'emissive_core', {
    color: pal.core, roughness: 0.10, metalness: 0.02,
    emissive: pal.core, emissiveIntensity: nightMode ? 2.10 : 0.70,
    dayEmissive: pal.core, dayEmissiveIntensity: 0.70,
    nightEmissive: pal.core, nightEmissiveIntensity: 2.10
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_classic;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_match_wood) matByName.mat_match_wood.color.set(p.wood);
    if (matByName.mat_match_toasted) matByName.mat_match_toasted.color.set(p.toasted);
    if (matByName.mat_match_head) matByName.mat_match_head.color.set(p.head);
    if (matByName.mat_box_sleeve) matByName.mat_box_sleeve.color.set(p.sleeve);
    if (matByName.mat_box_tray) matByName.mat_box_tray.color.set(p.tray);
    if (matByName.mat_striker_pad) matByName.mat_striker_pad.color.set(p.striker);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_iron_base) matByName.mat_iron_base.color.set(p.iron);
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_flame_outer, fHex, 0.45);
      setNightEmissive(matByName.mat_flame_outer, fHex, 1.65);
    }
    if (matByName.mat_flame_inner) {
      matByName.mat_flame_inner.color.set(p.core);
      setDayEmissive(matByName.mat_flame_inner, p.core, 0.70);
      setNightEmissive(matByName.mat_flame_inner, p.core, 2.10);
    }
  });

  const baseColliderNodes = [];

  if (hasStrikerBase) {
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.boxFootH, 0.11 * S, 0.010 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`matchbox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matIron);
        pad.position.set(sx * (L.boxW * 0.5 - 0.08 * S), L.boxFootH * 0.5, L.sleeveZ + sz * (L.boxD * 0.5 - 0.09 * S));
        animGroup.add(pad);
        baseColliderNodes.push(pad);
      }
    }
    padGeo.dispose();

    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.018 * S, 2, smoothVal));
    const sleeveMesh = markNamedPart(makeMesh('matchbox_sleeve', sleeveGeo, matSleeve));
    sleeveMesh.position.set(0, L.boxFootH + L.boxH * 0.5, L.sleeveZ);
    animGroup.add(sleeveMesh);
    baseColliderNodes.push(sleeveMesh);
    sleeveGeo.dispose();

    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.032 * S, L.trayH * 0.68, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('matchbox_tray', trayGeo, matTray));
    trayMesh.position.set(0, L.boxFootH + L.boxH * 0.5, L.trayZ);
    animGroup.add(trayMesh);
    baseColliderNodes.push(trayMesh);
    trayGeo.dispose();

    const strikerFrameGeoL = makeRecessedPanel(0.030 * S, L.boxH * 0.64, L.boxD * 0.78, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+x' });
    const strikerFrameL = markNamedPart(makeMesh('matchbox_striker_frame_l', strikerFrameGeoL, matBrass));
    strikerFrameL.position.set(L.boxW * 0.5 + 0.006 * S, L.boxFootH + L.boxH * 0.5, L.sleeveZ);
    animGroup.add(strikerFrameL);
    strikerFrameGeoL.dispose();

    const strikerFrameGeoR = makeRecessedPanel(0.030 * S, L.boxH * 0.64, L.boxD * 0.78, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '-x' });
    const strikerFrameR = markNamedPart(makeMesh('matchbox_striker_frame_r', strikerFrameGeoR, matBrass));
    strikerFrameR.position.set(-(L.boxW * 0.5 + 0.006 * S), L.boxFootH + L.boxH * 0.5, L.sleeveZ);
    animGroup.add(strikerFrameR);
    strikerFrameGeoR.dispose();

    const strikerPadGeo = makeRoundedBox(0.010 * S, L.boxH * 0.48, L.boxD * 0.70, 0.003 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const strip = makeMesh(`matchbox_striker_pad_${sx > 0 ? 'l' : 'r'}`, strikerPadGeo, matStriker);
      strip.position.set(sx * (L.boxW * 0.5 + 0.012 * S), L.boxFootH + L.boxH * 0.5, L.sleeveZ);
      animGroup.add(strip);
    }
    strikerPadGeo.dispose();

    const pullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.075 * S, 0.022 * S], [0.075 * S, 0.022 * S], [0.060 * S, -0.022 * S], [-0.060 * S, -0.022 * S]],
      0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const rearLatch = makeMesh('matchbox_rear_latch', pullGeo, matBrass);
    rearLatch.position.set(0, L.boxFootH + L.boxH * 0.5, L.sleeveZ - L.boxD * 0.5 - 0.006 * S);
    animGroup.add(rearLatch);
    pullGeo.dispose();

    const miniShaftGeo = makeRoundedBox(0.32 * S, 0.026 * S, 0.026 * S, 0.004 * S, 1, 2.4);
    const miniHeadGeo = makeLatheProfile([
      [0, -0.032 * S], [0.018 * S, -0.024 * S], [0.024 * S, 0.0],
      [0.019 * S, 0.024 * S], [0, 0.034 * S]
    ], 10);
    miniHeadGeo.rotateZ(-Math.PI * 0.5);
    const trayFloorY = L.boxFootH + L.boxH * 0.5 - L.trayH * 0.5 + L.trayH * 0.32;
    const miniPositionsZ = [L.sleeveZ + L.boxD * 0.5 + 0.055 * S, L.sleeveZ + L.boxD * 0.5 + 0.105 * S, L.sleeveZ + L.boxD * 0.5 + 0.155 * S];
    for (const [mIdx, mz] of miniPositionsZ.entries()) {
      const mYaw = (rand() - 0.5) * 0.08;
      const mX = (mIdx === 1 ? 0.03 : -0.02) * S;
      const mStick = makeMesh(`tray_mini_stick_${mIdx + 1}`, miniShaftGeo, matWood);
      mStick.position.set(mX, trayFloorY + 0.014 * S, mz);
      mStick.rotation.y = mYaw;
      animGroup.add(mStick);

      const mHead = makeMesh(`tray_mini_head_${mIdx + 1}`, miniHeadGeo, matHead);
      mHead.position.set(mX + Math.cos(mYaw) * 0.165 * S, trayFloorY + 0.014 * S, mz - Math.sin(mYaw) * 0.165 * S);
      mHead.rotation.y = mYaw;
      animGroup.add(mHead);
    }
    miniShaftGeo.dispose();
    miniHeadGeo.dispose();

    const matTopLabel = makeCanvasDecal('mat_matchbox_top_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.labelBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.labelInk;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = pal.head;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(26, 26, w - 52, h - 52);
      ctx2d.fillStyle = pal.head;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 44);
      ctx2d.quadraticCurveTo(w * 0.5 + 34, 96, w * 0.5, 134);
      ctx2d.quadraticCurveTo(w * 0.5 - 34, 96, w * 0.5, 44);
      ctx2d.fill();
      ctx2d.fillStyle = pal.labelInk;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('GIANT SAFETY', w * 0.5, 184, w - 76);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('STRIKE ON BOX', w * 0.5, 218, w - 76);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.04 });

    mountSurfaceDecal('matchbox_top_label', sleeveMesh, matTopLabel, [L.boxW * 0.72, L.boxD * 0.28], {
      face: '+y',
      offsetUV: [0, 0.27 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const matFrontBadge = makeCanvasDecal('mat_matchbox_front_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.sleeve;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.labelBg;
      ctx2d.font = 'bold 32px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('NO. 01 TORCH', w * 0.5, h * 0.62, w - 48);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.12 });

    mountSurfaceDecal('matchbox_tray_badge', trayMesh, matFrontBadge, [L.trayW * 0.56, L.trayH * 0.58], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.27 * S, 0], [0.28 * S, 0.03 * S], [0.23 * S, 0.09 * S],
      [0.18 * S, L.standH], [0, L.standH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('match_stand_plinth', plinthGeo, matIron));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);
    baseColliderNodes.push(plinthMesh);
    plinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.036 * S, 0.12 * S, 0.008 * S, 1, 2.5));
    const boltGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const fx = Math.cos(ang) * 0.24 * S;
      const fz = Math.sin(ang) * 0.24 * S;
      const foot = makeMesh(`stand_foot_${i + 1}`, footGeo, matIron);
      foot.position.set(fx, 0.018 * S, fz);
      foot.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(foot);
      baseColliderNodes.push(foot);

      const bolt = makeMesh(`stand_foot_bolt_${i + 1}`, boltGeo, matBrass);
      bolt.position.set(Math.cos(ang) * 0.21 * S, 0.056 * S, Math.sin(ang) * 0.21 * S);
      animGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();
  }

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.015 * S], [L.rCollar * 1.18, -0.015 * S], [L.rCollar * 1.18, 0.025 * S],
    [L.rCollar * 1.02, 0.045 * S], [L.rCollar * 0.96, L.collarH],
    [L.rCollar * 1.06, L.collarH + 0.018 * S], [0, L.collarH + 0.018 * S]
  ], 16));
  const collarMesh = markNamedPart(makeMesh('match_brass_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.baseTopY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
    const rivet = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (L.rCollar * 0.98), L.baseTopY + L.collarH * 0.56, Math.sin(ang) * (L.rCollar * 0.98));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.045 * S, 0.045 * S, 0.008 * S, 1, 2.5));
  const clampLug = makeMesh('collar_clamp_lug', lugGeo, matIron);
  clampLug.position.set(L.rCollar * 1.04, L.baseTopY + L.collarH * 0.55, 0);
  animGroup.add(clampLug);
  lugGeo.dispose();

  const wingBoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.042 * S], [0.018 * S, 0.042 * S], [0.012 * S, -0.042 * S], [-0.012 * S, -0.042 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const wingBolt = makeMesh('collar_wing_bolt', wingBoltGeo, matBrass);
  wingBolt.position.set(L.rCollar * 1.30, L.baseTopY + L.collarH * 0.55, 0);
  animGroup.add(wingBolt);
  wingBoltGeo.dispose();

  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.022 * S, 2, smoothVal, 0.95));
  const shaftMesh = markNamedPart(makeMesh('match_shaft', shaftGeo, matWood));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const bandY = L.shaftBotY + L.shaftH * 0.24;
  const bandPts = [];
  const bandR = L.shaftW * 0.565;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const sq = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
    const r = bandR * (0.78 + 0.22 * Math.min(sq, 1.32));
    bandPts.push([Math.cos(a) * r, bandY + Math.sin(a * 2) * 0.004 * S, Math.sin(a) * r]);
  }
  const strapGeo = makeTaperedTube(bandPts, 0.014 * S, { closed: true, profile: 'strap', tubularSeg: 24, radialSeg: 8 });
  const shaftBand = markNamedPart(makeMesh('match_shaft_band', strapGeo, matBrass));
  animGroup.add(shaftBand);
  strapGeo.dispose();

  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.055 * S], [0.032 * S, 0.055 * S], [0.038 * S, -0.048 * S], [0, -0.068 * S], [-0.038 * S, -0.048 * S]],
    0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const brassTag = makeMesh('match_side_tag', tagGeo, matBrass);
  brassTag.position.set(L.shaftW * 0.5 + 0.018 * S, bandY - 0.055 * S, 0.018 * S);
  brassTag.rotation.set(0.06, 0.08, 0.08);
  animGroup.add(brassTag);
  tagGeo.dispose();

  const toastBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.01, 0.11 * S, L.shaftW * 1.01, 0.022 * S, 1, smoothVal));
  const toastBand = makeMesh('match_toasted_collar', toastBandGeo, matToasted);
  toastBand.position.set(0, L.headBaseY - 0.045 * S, 0);
  animGroup.add(toastBand);
  toastBandGeo.dispose();

  if (isLit) {
    const charNeckGeo = makeLatheProfile([
      [0, -0.02 * S], [L.shaftW * 0.56, -0.01 * S], [L.shaftW * 0.60, 0.04 * S],
      [L.rHead * 0.72, 0.085 * S], [0, 0.095 * S]
    ], 14);
    const charNeck = markNamedPart(makeMesh('match_charred_neck', charNeckGeo, matChar));
    charNeck.position.set(0, L.headBaseY - 0.04 * S, 0);
    animGroup.add(charNeck);
    charNeckGeo.dispose();
  }

  const headGeo = makeLatheProfile([
    [0, 0],
    [L.rHead * 0.58, 0.025 * S],
    [L.rHead * 0.92, L.headH * 0.24],
    [L.rHead * 1.04, L.headH * 0.50],
    [L.rHead * 0.90, L.headH * 0.76],
    [L.rHead * 0.54, L.headH * 0.93],
    [0, L.headH]
  ], 20, [1.0, 1.0, 0.96]);
  const headMesh = markNamedPart(makeMesh('match_head', headGeo, matHead));
  headMesh.position.set(0, L.headBaseY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const dripGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.5, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 11 });
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5 + 0.35;
    const dropY = L.headBaseY + 0.045 * S + (i % 2) * 0.018 * S;
    const drip = makeMesh(`match_head_drip_${i + 1}`, dripGeo, matHead);
    drip.position.set(Math.cos(ang) * (L.rHead * 0.74), dropY, Math.sin(ang) * (L.rHead * 0.72));
    drip.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
    animGroup.add(drip);
  }
  dripGeo.dispose();

  const tipCapGeo = makeLatheProfile([
    [0, 0], [L.rHead * 0.42, 0.012 * S], [L.rHead * 0.30, 0.036 * S], [0, 0.052 * S]
  ], 14);
  const tipCap = makeMesh('match_tip_cap', tipCapGeo, isLit ? matFlameOuter : matBrass, false);
  tipCap.position.set(0, L.headTopY - 0.036 * S, 0);
  animGroup.add(tipCap);
  tipCapGeo.dispose();

  if (isLit) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headTopY - 0.02 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 1.6 }
    }));

    const flameCurve = [
      [0, 0, 0],
      [0.018 * S, L.flameH * 0.28, 0.010 * S],
      [-0.022 * S, L.flameH * 0.62, -0.008 * S],
      [0.014 * S, L.flameH * 0.88, 0.006 * S],
      [0.026 * S, L.flameH * 1.04, 0]
    ];
    const flameOuterGeo = makeTaperedTube(
      flameCurve,
      [L.rHead * 0.48, L.rHead * 0.76, L.rHead * 0.52, L.rHead * 0.22, 0.004 * S],
      { tubularSeg: 18, radialSeg: 14, capEnds: true }
    );
    const flameOuter = markNamedPart(makeMesh('match_flame_outer', flameOuterGeo, matFlameOuter, false));
    corePivot.add(flameOuter);
    flameOuterGeo.dispose();

    const flameInnerGeo = makeLatheProfile([
      [0, 0.01 * S],
      [L.rHead * 0.34, L.flameH * 0.16],
      [L.rHead * 0.38, L.flameH * 0.34],
      [L.rHead * 0.18, L.flameH * 0.56],
      [0, L.flameH * 0.68]
    ], 14);
    const flameInner = markNamedPart(makeMesh('match_flame_inner', flameInnerGeo, matFlameInner, false));
    flameInner.position.set(0.006 * S, 0.01 * S, 0.004 * S);
    corePivot.add(flameInner);
    flameInnerGeo.dispose();

    const sparkGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.15, freq: 2.0, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 23 });
    const sparkOffsets = [
      [0.14 * S, L.flameH * 0.72, 0.05 * S],
      [-0.12 * S, L.flameH * 0.94, -0.06 * S],
      [0.05 * S, L.flameH * 1.18, -0.08 * S]
    ];
    for (const [sIdx, sPos] of sparkOffsets.entries()) {
      const spark = makeMesh(`match_ember_spark_${sIdx + 1}`, sparkGeo, sIdx === 2 ? matFlameInner : matFlameOuter, false);
      spark.position.set(sPos[0], sPos[1], sPos[2]);
      spark.userData.allowFloat = true;
      corePivot.add(spark);
    }
    sparkGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.flameTipY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('front_entry', animGroup, [0, 0, L.frontSocketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (hasStrikerBase) {
    addSocket('interior_socket', animGroup, [0, L.boxFootH + L.boxH * 0.58, L.trayZ + 0.12 * S], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider(baseColliderNodes, {
    name: 'col_match_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([collarMesh, shaftMesh], {
    name: 'col_match_shaft',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headMesh, {
    name: 'col_match_head',
    type: 'capsule',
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