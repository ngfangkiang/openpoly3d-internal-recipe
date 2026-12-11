// Asset: rts_minefield_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Tactical RTS battlefield minefield warning sign with concrete plinth, caged night strobe beacon, and optional sandbag/landmine perimeter.
// Rig: static_diorama | Align: bottom-only | 5 Presets | Day/Night Decoupled Emissives

export const meta = {
  id: 'rts_minefield_sign',
  name: 'RTS Minefield Warning Sign',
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
  affordances: ['placeable_floor', 'hazard_signifier', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['rts', 'military', 'minefield', 'sign', 'hazard', 'warning', 'tactical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of sign post cap or strobe beacon for tactical status markers',
    front_entry: 'Ground-level forward marker anchor in front of the warning sign',
    slot_1: 'Right-side perimeter ground slot for extra mines, flares, or tactical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'olive_tactical', 'arctic_alert']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.90,
      max: 3.10,
      step: 0.10
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPerimeterHazard: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Hazard Minefield',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '',
        signHeight: 2.45,
        hasWarningBeacon: true,
        hasPerimeterHazard: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Field Post',
      values: {
        colorway: 'olive_tactical',
        accentColor: '',
        signHeight: 1.90,
        hasWarningBeacon: false,
        hasPerimeterHazard: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Heavy Sector Gantry',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '#FF3B30',
        signHeight: 3.10,
        hasWarningBeacon: true,
        hasPerimeterHazard: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Ops Strobe Alert',
      values: {
        colorway: 'olive_tactical',
        accentColor: '#FF9E2C',
        signHeight: 2.55,
        hasWarningBeacon: true,
        hasPerimeterHazard: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Arctic Perimeter Marker',
      values: {
        colorway: 'arctic_alert',
        accentColor: '#00E5FF',
        signHeight: 2.20,
        hasWarningBeacon: true,
        hasPerimeterHazard: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'rts_barbed_wire_barrier',
    'rts_sandbag_bunker',
    'rts_radar_beacon_post',
    'tactical_ammo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'olive_tactical', 'arctic_alert'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 1.90, 3.10, 2.45);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const hasPerimeterHazard = options.hasPerimeterHazard !== undefined ? Boolean(options.hasPerimeterHazard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasWarningBeacon, hasPerimeterHazard, nightMode, scale: scaleVal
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
    hazard_yellow: {
      concrete: '#767D86',
      post: '#363D47',
      frame: '#47505C',
      plate: '#F2C12E',
      trim: '#D94336',
      brass: '#C9A24B',
      sandbag: '#9B8A6B',
      mineBody: '#485442',
      beacon: '#FF453A',
      tape: '#F2C12E'
    },
    olive_tactical: {
      concrete: '#6D736B',
      post: '#2E362F',
      frame: '#434E42',
      plate: '#D9B23B',
      trim: '#B8392E',
      brass: '#B89648',
      sandbag: '#8B7D61',
      mineBody: '#3B4736',
      beacon: '#FF9E2C',
      tape: '#E0A82E'
    },
    arctic_alert: {
      concrete: '#9AA5B1',
      post: '#3A4654',
      frame: '#536273',
      plate: '#E8EEF4',
      trim: '#D93B48',
      brass: '#B7C4D1',
      sandbag: '#B8B5AA',
      mineBody: '#4E5B66',
      beacon: '#00E5FF',
      tape: '#E64652'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const plinthW = 0.76 * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.66 * S;
  const postW = 0.115 * S;
  const postD = 0.115 * S;
  const postZ = -0.04 * S;
  const postTopY = signHeight * S;
  const postH = Math.max(1.2 * S, postTopY - plinthH + 0.02 * S);
  const signW = 0.94 * S;
  const signH = 0.66 * S;
  const signD = 0.040 * S;
  const signCenterY = plinthH + (postTopY - plinthH) * 0.68;
  const signZ = postZ + postD * 0.5 + 0.048 * S;
  const subSignW = 0.58 * S;
  const subSignH = 0.19 * S;
  const subSignY = signCenterY - signH * 0.5 - subSignH * 0.5 - 0.075 * S;
  const rBeacon = 0.088 * S;
  const rMine = 0.155 * S;
  const hMine = 0.068 * S;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD,
    postW, postD, postZ, postTopY, postH,
    signW, signH, signD, signCenterY, signZ,
    subSignW, subSignH, subSignY,
    rBeacon, rMine, hMine, smoothness,
    hasWarningBeacon, hasPerimeterHazard
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matPost = makeMat('mat_sign_post', 'metal_hardware', {
    color: pal.post, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_sign_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matPlate = makeMat('mat_sign_plate', 'primary_surface', {
    color: pal.plate, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.30, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.40, metalness: 0.18, hdrMetalness: 0.38
  });
  const matBrass = makeMat('mat_sign_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSandbag = makeMat('mat_sign_sandbag', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matMine = makeMat('mat_sign_mine', 'metal_hardware', {
    color: pal.mineBody, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.72, microKind: 'metal'
  });
  const matTape = makeMat('mat_sign_tape', 'cloth_accent', {
    color: pal.tape, roughness: 0.52, metalness: 0.04
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matMineLed = makeMat('mat_mine_led', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.20,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_post) matByName.mat_sign_post.color.set(p.post);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_sign_plate) matByName.mat_sign_plate.color.set(p.plate);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_hardware) matByName.mat_sign_hardware.color.set(p.brass);
    if (matByName.mat_sign_sandbag) matByName.mat_sign_sandbag.color.set(p.sandbag);
    if (matByName.mat_sign_mine) matByName.mat_sign_mine.color.set(p.mineBody);
    if (matByName.mat_sign_tape) matByName.mat_sign_tape.color.set(p.tape);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.75);
    }
    if (matByName.mat_mine_led) {
      matByName.mat_mine_led.color.set(bHex);
      setDayEmissive(matByName.mat_mine_led, bHex, 0.20);
      setNightEmissive(matByName.mat_mine_led, bHex, 1.45);
    }
  });

  // 1. Reinforced Concrete Anchor Plinth + Corner Tie-Down Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smoothness, 0.88));
  const plinthMesh = markNamedPart(makeMesh('sign_plinth_base', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthFootNodes = [plinthMesh];
  const rBolt = 0.018 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.024 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.34), L.plinthH + 0.006 * S, sz * (L.plinthD * 0.33));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Post Base Flange, Gussets, Main Gantry Post & Rear Kick-Brace
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.036 * S, 0.28 * S, 0.009 * S, 2, 2.6));
  const flangeMesh = markNamedPart(makeMesh('post_base_flange', flangeGeo, matFrame));
  flangeMesh.position.set(0, L.plinthH + 0.012 * S, L.postZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, 2.55));
  const postMesh = markNamedPart(makeMesh('sign_main_post', postGeo, matPost));
  postMesh.position.set(0, L.plinthH - 0.02 * S + L.postH * 0.5, L.postZ);
  animGroup.add(postMesh);
  postGeo.dispose();

  const gussetPts = [[0, 0], [0.11 * S, 0], [0.025 * S, 0.14 * S], [0, 0.14 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.024 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`post_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matFrame);
    gusset.position.set(sx * (L.postW * 0.45), L.plinthH + 0.022 * S, L.postZ);
    if (sx < 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const rearBrace = markNamedPart(makeStrutBetween(
    'post_rear_kick_brace',
    [0, L.plinthH + 0.02 * S, -L.plinthD * 0.36],
    [0, L.plinthH + L.postH * 0.42, L.postZ - L.postD * 0.36],
    [0.024 * S, 0.020 * S],
    matFrame,
    { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  ));
  plinthFootNodes.push(flangeMesh, rearBrace);

  // 3. Main Tactical Signboard (Clipped-Corner Armored Shield + Front Face Plate + Rear Hardware)
  const hw = L.signW * 0.5;
  const hh = L.signH * 0.5;
  const ch = 0.075 * S;
  const shieldPts = [
    [-hw + ch, hh], [hw - ch, hh], [hw, hh - ch], [hw, -hh + ch],
    [hw - ch, -hh], [-hw + ch, -hh], [-hw, -hh + ch], [-hw, hh - ch]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.signD, 0.009 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const shieldMesh = markNamedPart(makeMesh('minefield_sign_frame', shieldGeo, matFrame));
  shieldMesh.position.set(0, L.signCenterY, L.signZ);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const facePlateGeo = makeRoundedBox(L.signW - 0.08 * S, L.signH - 0.08 * S, 0.018 * S, 0.008 * S, 2, 2.5);
  const facePlateMesh = markNamedPart(makeMesh('minefield_sign_plate', facePlateGeo, matPlate));
  facePlateMesh.position.set(0, L.signCenterY, L.signZ + L.signD * 0.5 + 0.005 * S);
  animGroup.add(facePlateMesh);
  facePlateGeo.dispose();

  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`sign_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (hw - 0.075 * S), L.signCenterY + sy * (hh - 0.075 * S), L.signZ + L.signD * 0.5 + 0.015 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.82, 0.044 * S, 0.032 * S, 0.007 * S, 1, 2.6));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044 * S, 0.062 * S, L.postD + 0.056 * S, 0.010 * S, 2, 2.5));
  for (const [idx, ry] of [[-1, L.signCenterY - L.signH * 0.24], [1, L.signCenterY + L.signH * 0.24]]) {
    const tag = idx > 0 ? 'upper' : 'lower';
    const rail = makeMesh(`sign_rear_rail_${tag}`, railGeo, matPost);
    rail.position.set(0, ry, L.signZ - L.signD * 0.5 - 0.014 * S);
    animGroup.add(rail);

    const collar = makeMesh(`post_clamp_collar_${tag}`, clampGeo, matBrass);
    collar.position.set(0, ry, L.postZ + 0.012 * S);
    animGroup.add(collar);
  }
  railGeo.dispose();
  clampGeo.dispose();

  // Front High-Contrast 512x512 Tactical Minefield Canvas Decal
  const matFrontDecal = makeCanvasDecal('mat_minefield_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);

    // Hazard diagonal stripe border
    ctx2d.save();
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 22;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.beginPath();
    ctx2d.rect(6, 6, w - 12, h - 12);
    ctx2d.clip();
    ctx2d.fillStyle = '#1E2228';
    for (let i = -h; i < w + h; i += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 20, 0);
      ctx2d.lineTo(i - 22, 34);
      ctx2d.lineTo(i - 42, 34);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(i, h - 34);
      ctx2d.lineTo(i + 20, h - 34);
      ctx2d.lineTo(i - 22, h);
      ctx2d.lineTo(i - 42, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    // Inner field & red DANGER header banner
    ctx2d.fillStyle = '#F7CA3E';
    ctx2d.fillRect(32, 36, w - 64, h - 72);
    ctx2d.fillStyle = '#C9322B';
    ctx2d.fillRect(36, 42, w - 72, 92);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(36, 42, w - 72, h - 84);

    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.font = '900 66px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DANGER', w * 0.5, 90, w - 110);

    // Center stylized landmine & blast burst icon
    const cx = w * 0.5;
    const cy = h * 0.53;
    ctx2d.fillStyle = '#1E2228';
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34);
      ctx2d.lineTo(cx + Math.cos(a - 0.14) * 74, cy + Math.sin(a - 0.14) * 74);
      ctx2d.lineTo(cx + Math.cos(a) * 92, cy + Math.sin(a) * 92);
      ctx2d.lineTo(cx + Math.cos(a + 0.14) * 74, cy + Math.sin(a + 0.14) * 74);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#C9322B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();

    // Bottom MINEFIELD stencil bar
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(36, h - 122, w - 72, 80);
    ctx2d.fillStyle = '#F7CA3E';
    ctx2d.font = '900 58px sans-serif';
    ctx2d.fillText('MINEFIELD', w * 0.5, h - 80, w - 104);
  }, { width: 512, height: 384, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('sign_front_graphic', facePlateMesh, matFrontDecal, [L.signW - 0.11 * S, L.signH - 0.11 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Rear Service Stencil Decal (Back-3/4 Polish)
  const matRearDecal = makeCanvasDecal('mat_minefield_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#39424D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9A24B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = '700 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-07 // ARMED', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.font = '700 22px monospace';
    ctx2d.fillText('AUTHORIZED ONLY', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('sign_rear_stencil', shieldMesh, matRearDecal, [0.34 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Suspended Lower Caution Sub-Placard + Twin Link Struts
  const subSignGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subSignW, L.subSignH, 0.028 * S, 0.008 * S, 2, 2.5));
  const subSignMesh = markNamedPart(makeMesh('sign_lower_placard', subSignGeo, matTrim));
  subSignMesh.position.set(0, L.subSignY, L.signZ);
  animGroup.add(subSignMesh);
  subSignGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `sub_placard_link_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.subSignW * 0.34), L.signCenterY - L.signH * 0.48, L.signZ],
      [sx * (L.subSignW * 0.34), L.subSignY + L.subSignH * 0.44, L.signZ],
      0.011 * S,
      matBrass,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const matSubDecal = makeCanvasDecal('mat_minefield_sub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8322A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = '900 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP OUT', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 96, roughness: 0.40, metalness: 0.06 });

  mountSurfaceDecal('sign_sub_text', subSignMesh, matSubDecal, [L.subSignW - 0.04 * S, L.subSignH - 0.04 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Top Strobe Warning Beacon & Side Battery Box (Structure Knob: hasWarningBeacon)
  let topSocketY = L.postTopY + 0.05 * S;
  if (L.hasWarningBeacon) {
    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.16, 0],
      [L.rBeacon * 1.16, 0.036 * S],
      [L.rBeacon * 1.02, 0.052 * S],
      [L.rBeacon * 1.02, 0.088 * S],
      [0, 0.088 * S]
    ], 16);
    const beaconBase = markNamedPart(makeMesh('beacon_housing_base', beaconBaseGeo, matFrame));
    beaconBase.position.set(0, L.postTopY - 0.012 * S, L.postZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.56, 0)));
    const coreMesh = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    coreMesh.position.set(0, L.postTopY + 0.135 * S, L.postZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.88, 0],
      [L.rBeacon * 0.86, 0.10 * S],
      [L.rBeacon * 0.72, 0.165 * S],
      [L.rBeacon * 0.42, 0.198 * S],
      [0, 0.208 * S]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.postTopY + 0.068 * S, L.postZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const rCage = L.rBeacon * 1.05;
    const cageH = 0.225 * S;
    for (let ci = 0; ci < 2; ci++) {
      const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const pts = [];
      for (let k = 0; k <= 10; k++) {
        const theta = -Math.PI * 0.5 + (k / 10) * Math.PI;
        const rr = Math.sin(theta) * rCage;
        const yy = Math.cos(theta) * cageH;
        pts.push([ca * rr, L.postTopY + 0.068 * S + yy, L.postZ + sa * rr]);
      }
      const cageGeo = makeTaperedTube(pts, 0.009 * S, 12, 6);
      const cageMesh = makeMesh(`beacon_guard_arch_${ci + 1}`, cageGeo, matPost);
      animGroup.add(cageMesh);
      cageGeo.dispose();
    }

    // Asymmetric Side-Mounted Tactical Power & Telemetry Box (+X side)
    const batW = 0.14 * S;
    const batH = 0.28 * S;
    const batD = 0.19 * S;
    const batX = L.postW * 0.5 + batW * 0.5 - 0.010 * S;
    const batY = L.plinthH + L.postH * 0.34;
    const batGeo = makeRecessedPanel(batW, batH, batD, 0.024 * S, 0.026 * S, 0.008 * S, { upAxis: '+x' });
    const batMesh = markNamedPart(makeMesh('tactical_power_box', batGeo, matFrame));
    batMesh.position.set(batX, batY, L.postZ);
    animGroup.add(batMesh);
    batGeo.dispose();

    const antPts = [
      [batX + 0.02 * S, batY + batH * 0.45, L.postZ - 0.04 * S],
      [batX + 0.03 * S, batY + batH * 0.45 + 0.24 * S, L.postZ - 0.05 * S],
      [batX + 0.05 * S, batY + batH * 0.45 + 0.44 * S, L.postZ - 0.06 * S]
    ];
    const antGeo = makeTaperedTube(antPts, [0.010 * S, 0.007 * S, 0.004 * S], 8, 6);
    const antMesh = makeMesh('tactical_whip_antenna', antGeo, matPost);
    animGroup.add(antMesh);
    antGeo.dispose();

    const tipGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const tipMesh = makeMesh('antenna_tip_led', tipGeo, matBeaconCore, false);
    tipMesh.position.set(batX + 0.05 * S, batY + batH * 0.45 + 0.44 * S, L.postZ - 0.06 * S);
    animGroup.add(tipMesh);
    tipGeo.dispose();

    topSocketY = L.postTopY + 0.30 * S;
  } else {
    const capGeo = makeLatheProfile([
      [0, 0],
      [L.postW * 0.72, 0],
      [L.postW * 0.72, 0.028 * S],
      [L.postW * 0.48, 0.054 * S],
      [0, 0.062 * S]
    ], 8);
    const capMesh = markNamedPart(makeMesh('post_top_rain_cap', capGeo, matFrame));
    capMesh.position.set(0, L.postTopY - 0.010 * S, L.postZ);
    animGroup.add(capMesh);
    capGeo.dispose();
    topSocketY = L.postTopY + 0.055 * S;
  }

  // 6. Perimeter Hazard Cluster: Sandbag Berm, Half-Buried Landmine & Caution Stake (Structure Knob: hasPerimeterHazard)
  if (L.hasPerimeterHazard) {
    const bagSpecs = [
      { x: -L.plinthW * 0.36, z: L.plinthD * 0.36, yaw: 0.42, w: 0.36 * S, h: 0.13 * S, d: 0.20 * S },
      { x: -L.plinthW * 0.56, z: 0.04 * S, yaw: 1.38, w: 0.34 * S, h: 0.125 * S, d: 0.19 * S },
      { x: -L.plinthW * 0.42, z: L.plinthD * 0.24, yaw: 0.85, w: 0.32 * S, h: 0.12 * S, d: 0.18 * S, yLift: 0.11 * S }
    ];
    for (const [bi, bs] of bagSpecs.entries()) {
      const bagGeo = makeSmoothBlob(0.16 * S, {
        wSeg: 12, hSeg: 8, amp: 0.055, freq: 2.6,
        scaleX: bs.w / (0.32 * S), scaleY: bs.h / (0.32 * S), scaleZ: bs.d / (0.32 * S),
        seed: 19 + bi * 7
      });
      const bag = makeMesh(`perimeter_sandbag_${bi + 1}`, bagGeo, matSandbag);
      bag.position.set(bs.x, (bs.yLift || 0) + bs.h * 0.46, bs.z);
      bag.rotation.set(0, bs.yaw + (rand() - 0.5) * 0.08, 0);
      animGroup.add(bag);
      bagGeo.dispose();
    }

    // Sum-of-radii spaced half-buried Anti-Tank Landmine on front-right (+X, +Z)
    const mineX = L.plinthW * 0.5 + L.rMine + 0.075 * S;
    const mineZ = L.plinthD * 0.26;
    const mineGeo = makeLatheProfile([
      [0, 0],
      [L.rMine, 0],
      [L.rMine * 0.96, L.hMine * 0.58],
      [L.rMine * 0.72, L.hMine * 0.74],
      [L.rMine * 0.62, L.hMine],
      [0, L.hMine]
    ], 16);
    const mineMesh = markNamedPart(makeMesh('tactical_landmine', mineGeo, matMine));
    mineMesh.position.set(mineX, 0, mineZ);
    animGroup.add(mineMesh);
    mineGeo.dispose();

    const ribGeo = makeRoundedBox(L.rMine * 0.52, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    for (let ri = 0; ri < 4; ri++) {
      const ra = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rib = makeMesh(`landmine_pressure_rib_${ri + 1}`, ribGeo, matPost);
      rib.position.set(mineX + Math.cos(ra) * L.rMine * 0.50, L.hMine * 0.78, mineZ + Math.sin(ra) * L.rMine * 0.50);
      rib.rotation.y = -ra;
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const mineLedGeo = new THREE.CylinderGeometry(0.020 * S, 0.024 * S, 0.016 * S, 10);
    const mineLed = makeMesh('landmine_armed_led', mineLedGeo, matMineLed, false);
    mineLed.position.set(mineX, L.hMine + 0.004 * S, mineZ);
    animGroup.add(mineLed);
    mineLedGeo.dispose();

    // Secondary Hazard Picket Stake on -X side linked with caution ribbon
    const stakeX = -(L.plinthW * 0.5 + 0.24 * S);
    const stakeZ = 0.20 * S;
    const stakeH = 0.86 * S;
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, stakeH, 0.048 * S, 0.008 * S, 1, 2.5));
    const stakeMesh = markNamedPart(makeMesh('hazard_picket_stake', stakeGeo, matPost));
    stakeMesh.position.set(stakeX, stakeH * 0.5, stakeZ);
    animGroup.add(stakeMesh);
    stakeGeo.dispose();

    const tapePts = [
      [stakeX, stakeH * 0.84, stakeZ],
      [(stakeX + 0) * 0.5, stakeH * 0.78, (stakeZ + L.postZ) * 0.5 + 0.03 * S],
      [0, stakeH * 0.86, L.postZ]
    ];
    const tapeGeo = makeTaperedTube(tapePts, 0.022 * S, 10, 6, {
      profile: 'ribbon', aspect: 1.8, normalHint: [0, 1, 0]
    });
    const tapeMesh = makeMesh('hazard_caution_tape', tapeGeo, matTape);
    animGroup.add(tapeMesh);
    tapeGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topSocketY, L.postZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.5 + 0.24 * S, 0, L.plinthD * 0.26], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthFootNodes, {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, shieldMesh, subSignMesh], {
    name: 'col_sign_upper',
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