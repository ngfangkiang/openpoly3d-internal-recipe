// Asset: orange_match_case | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'orange_match_case',
  name: 'Orange Match Case',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fire_starter', 'customizable_colorway'],
  sceneTags: ['camping', 'survival', 'match_case', 'waterproof', 'outdoor', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside waterproof canister cavity for stormproof matches or tinder pickups',
    top_stack: 'Top center of closed match case cap for stacking small camp items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'forest_olive', 'alpine_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.04
    },
    hasCompassAndLanyard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Safety Orange Survival Case',
      values: { colorway: 'safety_orange', accentColor: '', caseHeight: 0.42, hasCompassAndLanyard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Canister',
      values: { colorway: 'safety_orange', accentColor: '', caseHeight: 0.34, hasCompassAndLanyard: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Tall Match Case',
      values: { colorway: 'alpine_amber', accentColor: '', caseHeight: 0.54, hasCompassAndLanyard: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Glow Dial',
      values: { colorway: 'safety_orange', accentColor: '#00E5FF', caseHeight: 0.46, hasCompassAndLanyard: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Ranger Olive Tube',
      values: { colorway: 'forest_olive', accentColor: '#7CFF6B', caseHeight: 0.48, hasCompassAndLanyard: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_brass_lantern',
    'outdoor_ferro_firestarter',
    'camp_enamel_mug',
    'survival_canteen_flask'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'forest_olive', 'alpine_amber'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseHeight = clamp(options.caseHeight, 0.34, 0.54, 0.42);
  const hasCompassAndLanyard = options.hasCompassAndLanyard !== undefined ? Boolean(options.hasCompassAndLanyard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseHeight, hasCompassAndLanyard, openAmount, nightMode, scale: scaleVal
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
    safety_orange: {
      body: '#F26522',
      rubber: '#2B303A',
      brass: '#D4A24C',
      striker: '#3C424C',
      wood: '#D8B07A',
      matchHead: '#D9383A',
      cord: '#2F3640',
      glow: '#00E5FF'
    },
    forest_olive: {
      body: '#4A6B42',
      rubber: '#282E34',
      brass: '#CFA04A',
      striker: '#383F47',
      wood: '#D4AA72',
      matchHead: '#E85D2A',
      cord: '#8C6239',
      glow: '#7CFF6B'
    },
    alpine_amber: {
      body: '#F09424',
      rubber: '#263042',
      brass: '#D98C45',
      striker: '#3B414D',
      wood: '#DFB984',
      matchHead: '#C9323B',
      cord: '#2B3548',
      glow: '#FFBE3B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = 0.095 * S;
  const rInner = 0.072 * S;
  const rNeck = 0.084 * S;
  const rCap = 0.099 * S;
  const rCapInner = 0.087 * S;
  const rMatch = 0.0125 * S;
  const rCompass = 0.056 * S;
  const bumperH = 0.034 * S;
  const bodyH = caseHeight * S;
  const neckH = 0.036 * S;
  const cavityFloorY = bumperH + 0.022 * S;
  const lidH = 0.094 * S;
  const lidHingeY = bodyH + 0.008 * S;
  const hingeOffsetZ = rOuter + 0.013 * S;
  const lidHingeZ = -hingeOffsetZ;
  const lidTopY = lidH + (hasCompassAndLanyard ? 0.024 * S : 0.004 * S);

  const L = strictLayout({
    S, rOuter, rInner, rNeck, rCap, rCapInner, rMatch, rCompass,
    bumperH, bodyH, neckH, cavityFloorY, lidH, lidHingeY, hingeOffsetZ, lidHingeZ, lidTopY
  });

  const matBody = makeMat('mat_case_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStriker = makeMat('mat_case_striker', 'stone_mineral', {
    color: pal.striker, roughness: 0.90, metalness: 0.08
  });
  const matWood = makeMat('mat_match_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matMatchHead = makeMat('mat_match_head', 'secondary_trim', {
    color: pal.matchHead, roughness: 0.24, metalness: 0.04
  });
  const matCord = makeMat('mat_lanyard_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_case_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLabelDecal = makeCanvasDecal('mat_case_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F26522';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F26522';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.quadraticCurveTo(w * 0.68, 96, w * 0.5, 134);
    ctx2d.quadraticCurveTo(w * 0.32, 96, w * 0.5, 42);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 74);
    ctx2d.quadraticCurveTo(w * 0.59, 104, w * 0.5, 124);
    ctx2d.quadraticCurveTo(w * 0.41, 104, w * 0.5, 74);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DRY SEAL', w * 0.5, 178, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MATCHES', w * 0.5, 214, w - 36);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('WATERPROOF', w * 0.5, 240, w - 36);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.10 });

  const matCompassDecal = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#18202A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r0 = i % 4 === 0 ? w * 0.34 : w * 0.38;
      ctx2d.strokeStyle = i === 0 ? '#FF4D4D' : '#CFE6F5';
      ctx2d.lineWidth = i % 4 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0);
      ctx2d.lineTo(cx + Math.sin(a) * (w * 0.42), cy - Math.cos(a) * (w * 0.42));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - w * 0.25, 36);
    ctx2d.fillText('S', cx, cy + w * 0.26, 36);
    ctx2d.fillText('E', cx + w * 0.26, cy, 36);
    ctx2d.fillText('W', cx - w * 0.26, cy, 36);
    ctx2d.fillStyle = '#FF3B3B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.22);
    ctx2d.lineTo(cx + 12, cy);
    ctx2d.lineTo(cx - 12, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D8E6F2';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + w * 0.20);
    ctx2d.lineTo(cx + 10, cy);
    ctx2d.lineTo(cx - 10, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_case_body) matByName.mat_case_body.color.set(p.body);
    if (matByName.mat_case_rubber) matByName.mat_case_rubber.color.set(p.rubber);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_case_striker) matByName.mat_case_striker.color.set(p.striker);
    if (matByName.mat_match_wood) matByName.mat_match_wood.color.set(p.wood);
    if (matByName.mat_match_head) matByName.mat_match_head.color.set(p.matchHead);
    if (matByName.mat_lanyard_cord) matByName.mat_lanyard_cord.color.set(p.cord);
    if (matByName.mat_case_glow) {
      matByName.mat_case_glow.color.set(gHex);
      setDayEmissive(matByName.mat_case_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_case_glow, gHex, 1.45);
    }
    if (matByName.mat_compass_dial_decal) {
      setDayEmissive(matByName.mat_compass_dial_decal, gHex, 0.06);
      setNightEmissive(matByName.mat_compass_dial_decal, gHex, 0.85);
    }
  });

  const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.008 * S],
    [L.rOuter * 0.86, 0.008 * S],
    [L.rOuter * 0.94, L.bumperH],
    [L.rOuter, L.bumperH + 0.018 * S],
    [L.rOuter, L.bodyH - 0.014 * S],
    [L.rOuter * 0.94, L.bodyH],
    [L.rNeck, L.bodyH + 0.004 * S],
    [L.rNeck, L.bodyH + L.neckH],
    [L.rInner, L.bodyH + L.neckH],
    [L.rInner, L.cavityFloorY + 0.008 * S],
    [L.rInner * 0.80, L.cavityFloorY],
    [0, L.cavityFloorY]
  ], 24));
  const bodyMesh = markNamedPart(makeMesh('case_body_shell', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rOuter * 0.90, 0],
    [L.rOuter * 1.03, 0.008 * S],
    [L.rOuter * 1.03, L.bumperH],
    [L.rOuter * 0.95, L.bumperH + 0.008 * S],
    [L.rOuter * 0.84, L.bumperH + 0.008 * S],
    [L.rOuter * 0.84, 0.010 * S],
    [0, 0.010 * S]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('case_base_bumper', bumperGeo, matRubber)));
  bumperGeo.dispose();

  const oRingGeo = makeLatheProfile([
    [L.rNeck - 0.002 * S, L.bodyH + 0.004 * S],
    [L.rNeck + 0.008 * S, L.bodyH + 0.008 * S],
    [L.rNeck + 0.008 * S, L.bodyH + 0.018 * S],
    [L.rNeck - 0.002 * S, L.bodyH + 0.022 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('case_oring_gasket', oRingGeo, matRubber)));
  oRingGeo.dispose();

  const ribH = L.bodyH - L.bumperH - 0.052 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, ribH, 0.016 * S, 0.005 * S, 1, 2.5));
  const ribAnglesDeg = [42, -42, 132, -132, 156, -156];
  for (let i = 0; i < ribAnglesDeg.length; i++) {
    const rad = (ribAnglesDeg[i] * Math.PI) / 180;
    const rib = makeMesh(`case_grip_rib_${i + 1}`, ribGeo, matBody);
    rib.position.set(
      Math.sin(rad) * (L.rOuter - 0.001 * S),
      L.bumperH + 0.026 * S + ribH * 0.5,
      Math.cos(rad) * (L.rOuter - 0.001 * S)
    );
    rib.rotation.y = rad;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const strikerH = ribH * 0.88;
  const strikerHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, strikerH + 0.016 * S, 0.044 * S, 0.006 * S, 1, 2.6));
  const strikerHousing = markNamedPart(makeMesh('case_striker_housing', strikerHousingGeo, matRubber));
  strikerHousing.position.set(L.rOuter - 0.002 * S, L.bumperH + 0.026 * S + ribH * 0.5, 0);
  animGroup.add(strikerHousing);
  strikerHousingGeo.dispose();

  const strikerBarGeo = makeRoundedBox(0.010 * S, strikerH, 0.026 * S, 0.003 * S, 1, 2.8);
  const strikerBar = markNamedPart(makeMesh('case_striker_strip', strikerBarGeo, matStriker));
  strikerBar.position.set(L.rOuter + 0.008 * S, L.bumperH + 0.026 * S + ribH * 0.5, 0);
  animGroup.add(strikerBar);
  strikerBarGeo.dispose();

  const plaqueH = Math.min(0.145 * S, ribH * 0.76);
  const plaqueW = 0.088 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('case_front_plaque', plaqueGeo, matRubber));
  plaqueMesh.position.set(0, L.bumperH + 0.026 * S + ribH * 0.52, L.rOuter - 0.002 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('case_front_label_decal', plaqueMesh, matLabelDecal, [plaqueW * 0.84, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.030 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`case_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBody);
    kn.position.set(sx * 0.024 * S, L.lidHingeY - 0.006 * S, -L.rOuter - 0.003 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.038 * S], [0.007 * S, -0.038 * S], [0.007 * S, 0.038 * S], [0, 0.038 * S]
  ], 10);
  const hingePin = markNamedPart(makeMesh('case_hinge_pin', hingePinGeo, matBrass));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const latchCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const latchCatch = markNamedPart(makeMesh('case_latch_catch', latchCatchGeo, matBrass));
  latchCatch.position.set(0, L.bodyH - 0.016 * S, L.rOuter + 0.004 * S);
  animGroup.add(latchCatch);
  latchCatchGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const latchPip = markNamedPart(makeMesh('case_latch_glow_pip', pipGeo, matGlow, false));
  latchPip.position.set(0, L.bodyH - 0.016 * S, L.rOuter + 0.015 * S);
  animGroup.add(latchPip);
  pipGeo.dispose();

  const matchStickH = (L.bodyH + L.neckH + 0.010 * S) - L.cavityFloorY;
  const stickGeo = makeRoundedBox(L.rMatch * 1.15, matchStickH, L.rMatch * 1.15, 0.002 * S, 1, 2.4);
  const headGeo = makeLatheProfile([
    [0, 0], [L.rMatch * 0.72, 0.003 * S], [L.rMatch * 1.12, 0.014 * S],
    [L.rMatch * 0.94, 0.026 * S], [0, 0.032 * S]
  ], 10);

  const matchCoords = [[0, 0]];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.25;
    matchCoords.push([Math.cos(a) * L.rMatch * 2.55, Math.sin(a) * L.rMatch * 2.55]);
  }
  for (let i = 0; i < matchCoords.length; i++) {
    const [mx, mz] = matchCoords[i];
    const tiltX = (rand() - 0.5) * 0.045;
    const tiltZ = (rand() - 0.5) * 0.045;
    const hJitter = (rand() - 0.5) * 0.010 * S;
    const stick = makeMesh(`match_stick_${i + 1}`, stickGeo, matWood);
    stick.position.set(mx, L.cavityFloorY + matchStickH * 0.5 + hJitter, mz);
    stick.rotation.set(tiltX, i * 0.5, tiltZ);
    animGroup.add(stick);

    const head = makeMesh(`match_head_${i + 1}`, headGeo, matMatchHead);
    head.position.set(
      mx + Math.sin(tiltZ) * -matchStickH * 0.45,
      L.cavityFloorY + matchStickH + hJitter - 0.004 * S,
      mz + Math.sin(tiltX) * matchStickH * 0.45
    );
    head.rotation.set(tiltX, 0, tiltZ);
    animGroup.add(head);
  }
  stickGeo.dispose();
  headGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCapInner, -0.002 * S],
    [L.rCap, -0.002 * S],
    [L.rCap, L.lidH - 0.018 * S],
    [L.rCap * 0.90, L.lidH],
    [0, L.lidH + 0.004 * S],
    [0, L.lidH - 0.016 * S],
    [L.rCapInner * 0.92, L.lidH - 0.016 * S],
    [L.rCapInner, L.lidH - 0.024 * S],
    [L.rCapInner, -0.002 * S]
  ], 24));
  const lidMesh = markNamedPart(makeMesh('case_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.hingeOffsetZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidHingeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.030 * S, 0.005 * S, 1, 2.6));
  const lidHingeTab = makeMesh('case_lid_hinge_tab', lidHingeTabGeo, matBody);
  lidHingeTab.position.set(0, 0.008 * S, 0.008 * S);
  lidOffset.add(lidHingeTab);
  lidHingeTabGeo.dispose();

  const lidGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, L.lidH * 0.56, 0.014 * S, 0.004 * S, 1, 2.5));
  for (let i = 0; i < 8; i++) {
    const a = ((i * 45 + 22.5) * Math.PI) / 180;
    const grip = makeMesh(`case_lid_grip_${i + 1}`, lidGripGeo, matBody);
    grip.position.set(
      Math.sin(a) * (L.rCap - 0.001 * S),
      L.lidH * 0.42,
      L.hingeOffsetZ + Math.cos(a) * (L.rCap - 0.001 * S)
    );
    grip.rotation.y = a;
    lidOffset.add(grip);
  }
  lidGripGeo.dispose();

  const bailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const lidBail = markNamedPart(makeMesh('case_lid_latch_bail', bailGeo, matBrass));
  lidBail.position.set(0, 0.004 * S, L.hingeOffsetZ + L.rCap + 0.005 * S);
  lidOffset.add(lidBail);
  bailGeo.dispose();

  if (hasCompassAndLanyard) {
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCompass * 0.88, L.lidH - 0.002 * S],
      [L.rCompass * 1.12, L.lidH - 0.002 * S],
      [L.rCompass * 1.12, L.lidH + 0.016 * S],
      [L.rCompass * 0.96, L.lidH + 0.020 * S],
      [L.rCompass * 0.88, L.lidH + 0.014 * S]
    ], 22));
    const bezel = markNamedPart(makeMesh('compass_bezel', bezelGeo, matRubber));
    bezel.position.set(0, 0, L.hingeOffsetZ);
    lidOffset.add(bezel);
    bezelGeo.dispose();

    const dialDiscGeo = makeLatheProfile([
      [0, L.lidH], [L.rCompass * 0.90, L.lidH], [L.rCompass * 0.90, L.lidH + 0.010 * S], [0, L.lidH + 0.010 * S]
    ], 20);
    const dialDisc = makeMesh('compass_dial_disc', dialDiscGeo, matRubber);
    dialDisc.position.set(0, 0, L.hingeOffsetZ);
    lidOffset.add(dialDisc);
    dialDiscGeo.dispose();

    mountSurfaceDecal('compass_dial_decal', dialDisc, matCompassDecal, [L.rCompass * 1.66, L.rCompass * 1.66], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0032 * S,
      parent: lidOffset
    });

    const domeGeo = makeLatheProfile([
      [L.rCompass * 0.92, L.lidH + 0.015 * S],
      [L.rCompass * 0.65, L.lidH + 0.022 * S],
      [0, L.lidH + 0.024 * S]
    ], 18);
    const dome = markNamedPart(makeMesh('compass_dome_glass', domeGeo, matGlass, false));
    dome.position.set(0, 0, L.hingeOffsetZ);
    lidOffset.add(dome);
    domeGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.6));
    const lug = markNamedPart(makeMesh('lanyard_lug', lugGeo, matBody));
    lug.position.set(-L.rOuter - 0.008 * S, L.bodyH - 0.028 * S, 0);
    animGroup.add(lug);
    lugGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 8, 16);
    const splitRing = markNamedPart(makeMesh('lanyard_ring', ringGeo, matBrass));
    splitRing.position.set(-L.rOuter - 0.026 * S, L.bodyH - 0.030 * S, 0);
    animGroup.add(splitRing);
    ringGeo.dispose();

    const cordBotY = Math.max(0.048 * S, L.bodyH * 0.22);
    const cordPts = [
      [-L.rOuter - 0.030 * S, L.bodyH - 0.046 * S, 0.004 * S],
      [-L.rOuter - 0.052 * S, L.bodyH * 0.72, 0.018 * S],
      [-L.rOuter - 0.056 * S, L.bodyH * 0.44, 0.016 * S],
      [-L.rOuter - 0.042 * S, cordBotY, 0.0],
      [-L.rOuter - 0.054 * S, L.bodyH * 0.46, -0.018 * S],
      [-L.rOuter - 0.048 * S, L.bodyH * 0.74, -0.016 * S],
      [-L.rOuter - 0.030 * S, L.bodyH - 0.046 * S, -0.004 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 20, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('lanyard_cord', cordGeo, matCord)));
    cordGeo.dispose();

    const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.026 * S, 0.007 * S, 1, 2.4));
    const toggle = markNamedPart(makeMesh('lanyard_toggle', toggleGeo, matRubber));
    toggle.position.set(-L.rOuter - 0.050 * S, L.bodyH * 0.58, 0);
    animGroup.add(toggle);
    toggleGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + (L.bodyH - L.cavityFloorY) * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, L.hingeOffsetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_match_case_body',
    type: 'capsule',
    axis: 'y',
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