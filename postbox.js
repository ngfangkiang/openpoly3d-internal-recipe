// Asset: postbox | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Classic cast-iron pillar postbox with recessed mail bay, hinged collection door,
// articulated mail-slot flap, optional wrought-iron crown lantern, and side parcel caddy.

export const meta = {
  id: 'postbox',
  name: 'Classic Pillar Postbox',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'mail_drop', 'customizable_colorway'],
  sceneTags: ['postbox', 'mailbox', 'street', 'civic', 'signage', 'prop', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed collection bay for stacked letters or parcel pickups',
    slot_1: 'Front mail-slot mouth for letter drop interactions or status VFX',
    top_stack: 'Crown apex above cap or lantern for pigeons, snow caps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_red',
      options: ['royal_red', 'heritage_green', 'modern_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.15,
      max: 1.65,
      step: 0.05
    },
    hasTopLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideCaddy: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Crimson Postbox',
      values: { colorway: 'royal_red', accentColor: '', pillarHeight: 1.38, hasTopLantern: true, hasSideCaddy: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Heritage Pillar',
      values: { colorway: 'heritage_green', accentColor: '', pillarHeight: 1.15, hasTopLantern: false, hasSideCaddy: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Collection Postbox (Open)',
      values: { colorway: 'royal_red', accentColor: '', pillarHeight: 1.65, hasTopLantern: true, hasSideCaddy: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Illuminated Civic Box',
      values: { colorway: 'modern_cobalt', accentColor: '#00E5FF', pillarHeight: 1.45, hasTopLantern: true, hasSideCaddy: false, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Village Express Box with Caddy',
      values: { colorway: 'heritage_green', accentColor: '#FF9E2C', pillarHeight: 1.25, hasTopLantern: false, hasSideCaddy: true, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_street_lamp',
    'public_notice_kiosk',
    'cast_iron_park_bench',
    'sidewalk_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_red', 'heritage_green', 'modern_cobalt'], 'royal_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 1.15, 1.65, 1.38);
  const hasTopLantern = options.hasTopLantern !== undefined ? Boolean(options.hasTopLantern) : true;
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, hasTopLantern, hasSideCaddy, openAmount, nightMode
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
    royal_red:      { body: '#C62834', iron: '#2C3138', brass: '#D6A449', paper: '#F6EEDF', glow: '#FF9E2C', badgeBg: '#8E1A24' },
    heritage_green: { body: '#265E42', iron: '#2A2E33', brass: '#CFA04E', paper: '#F4ECDA', glow: '#FFB347', badgeBg: '#1B432F' },
    modern_cobalt:  { body: '#2458A6', iron: '#323944', brass: '#BAC6D4', paper: '#F2F6FA', glow: '#00E5FF', badgeBg: '#193C73' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = clamp(pillarHeight / 1.38, 0.85, 1.18, 1.0);
  const rPillar = 0.232 * S;
  const rPlinth = 0.295 * S;
  const rCap = 0.282 * S;
  const plinthH = 0.165 * S;
  const capH = 0.215 * S;
  const bodyH = Math.max(0.72 * S, pillarHeight - plinthH - capH);
  const bodyBotY = plinthH;
  const bodyTopY = plinthH + bodyH;
  const capTopY = bodyTopY + capH;

  const bayW = rPillar * 1.14;
  const bayH = bodyH * 0.50;
  const bayD = 0.145 * S;
  const bayFrontZ = rPillar + 0.078 * S;
  const bayCenterZ = bayFrontZ - bayD * 0.5;
  const bayRecessD = 0.066 * S;
  const bayCenterY = bodyBotY + bodyH * 0.34;

  const doorW = bayW - 0.022 * S;
  const doorH = bayH - 0.022 * S;
  const doorThick = 0.022 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = bayFrontZ + 0.008 * S;

  const slotW = rPillar * 1.12;
  const slotH = 0.068 * S;
  const slotY = bodyBotY + bodyH * 0.78;
  const slotFrontZ = rPillar + 0.044 * S;

  const lanternH = hasTopLantern ? 0.23 * S : 0.095 * S;
  const topStackY = capTopY + lanternH;

  const L = strictLayout({
    S, rPillar, rPlinth, rCap, plinthH, capH, bodyH,
    bodyBotY, bodyTopY, capTopY,
    bayW, bayH, bayD, bayFrontZ, bayCenterZ, bayRecessD, bayCenterY,
    doorW, doorH, doorThick, doorHingeX, doorHingeZ,
    slotW, slotH, slotY, slotFrontZ,
    lanternH, topStackY
  });

  const matBody = makeMat('mat_postbox_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.38,
    metalness: 0.14,
    hdrClearcoat: 0.45,
    hdrClearcoatRoughness: 0.28,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_postbox_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.84,
    metalness: 0.08,
    microTexture: true,
    microKind: 'stone'
  });
  const matDarkCavity = makeMat('mat_postbox_cavity', 'secondary_trim', {
    color: '#1C2026',
    roughness: 0.88,
    metalness: 0.04
  });
  const matBrass = makeMat('mat_postbox_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_postbox_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_postbox_glass', 'glass_clear', {
    color: '#CFEBF7',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_postbox_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_postbox_body) matByName.mat_postbox_body.color.set(p.body);
    if (matByName.mat_postbox_iron) matByName.mat_postbox_iron.color.set(p.iron);
    if (matByName.mat_postbox_brass) matByName.mat_postbox_brass.color.set(p.brass);
    if (matByName.mat_postbox_paper) matByName.mat_postbox_paper.color.set(p.paper);
    if (matByName.mat_postbox_glow) {
      matByName.mat_postbox_glow.color.set(gHex);
      setDayEmissive(matByName.mat_postbox_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_postbox_glow, gHex, 1.55);
    }
  });

  // 1. Cast-iron stepped plinth base (watertight lathe)
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, 0.042 * S],
    [L.rPlinth * 0.94, 0.068 * S],
    [L.rPlinth * 0.91, 0.125 * S],
    [L.rPillar * 1.07, 0.148 * S],
    [L.rPillar * 1.04, L.plinthH],
    [0, L.plinthH]
  ], 24));
  const plinthMesh = markNamedPart(makeMesh('postbox_plinth', plinthGeo, matIron));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Anchor bolts around plinth flange
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.018 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`postbox_base_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * L.rPlinth * 0.91, 0.046 * S, Math.sin(ang) * L.rPlinth * 0.91);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main cast-iron pillar body with subtle ornamental collar rings
  const bodyGeo = makeLatheProfile([
    [0, L.bodyBotY - 0.012 * S],
    [L.rPillar * 1.015, L.bodyBotY - 0.012 * S],
    [L.rPillar * 1.015, L.bodyBotY + 0.04 * S],
    [L.rPillar, L.bodyBotY + 0.08 * S],
    [L.rPillar * 0.995, L.bodyBotY + L.bodyH * 0.62],
    [L.rPillar * 1.045, L.bodyBotY + L.bodyH * 0.64],
    [L.rPillar * 1.045, L.bodyBotY + L.bodyH * 0.675],
    [L.rPillar * 0.995, L.bodyBotY + L.bodyH * 0.695],
    [L.rPillar, L.bodyTopY - 0.045 * S],
    [L.rPillar * 1.055, L.bodyTopY - 0.025 * S],
    [L.rPillar * 1.055, L.bodyTopY + 0.012 * S],
    [0, L.bodyTopY + 0.012 * S]
  ], 28);
  const bodyMesh = markNamedPart(makeMesh('postbox_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Overhanging domed cast-iron cap with radial top ribs
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bodyTopY - 0.008 * S],
    [L.rCap * 0.96, L.bodyTopY - 0.008 * S],
    [L.rCap, L.bodyTopY + 0.018 * S],
    [L.rCap, L.bodyTopY + 0.052 * S],
    [L.rCap * 0.92, L.bodyTopY + 0.072 * S],
    [L.rCap * 0.84, L.bodyTopY + 0.115 * S],
    [L.rCap * 0.64, L.bodyTopY + 0.165 * S],
    [L.rCap * 0.36, L.bodyTopY + 0.198 * S],
    [L.rCap * 0.26, L.capTopY],
    [0, L.capTopY]
  ], 28));
  const capMesh = markNamedPart(makeMesh('postbox_cap', capGeo, matBody));
  animGroup.add(capMesh);
  capGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, L.rCap * 0.72, 0.005 * S, 1, 2.6));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rib = makeMesh(`postbox_cap_rib_${i + 1}`, ribGeo, matIron);
    const rMid = L.rCap * 0.54;
    rib.position.set(Math.sin(ang) * rMid, L.bodyTopY + 0.135 * S, Math.cos(ang) * rMid);
    rib.rotation.set(0.42, ang, 0, 'YXZ');
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 4. Recessed front collection bay (proud back-plane clears pillar cleanly)
  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bayW, L.bayH, L.bayD, 0.028 * S, L.bayRecessD, 0.010 * S, { face: '+z' }
  ));
  const bayMesh = markNamedPart(makeMesh('postbox_door_bay', bayGeo, matIron));
  bayMesh.position.set(0, L.bayCenterY, L.bayCenterZ);
  bayMesh.userData.aoOccluder = false;
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Interior dark floor liner & stacked mail envelopes visible when opened
  const linerGeo = makeRoundedBox(L.bayW - 0.068 * S, 0.018 * S, L.bayRecessD - 0.012 * S, 0.004 * S, 1, 2.4);
  const linerMesh = makeMesh('postbox_bay_liner', linerGeo, matDarkCavity);
  linerMesh.position.set(0, L.bayCenterY - L.bayH * 0.5 + 0.036 * S, L.bayFrontZ - L.bayRecessD * 0.5);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const letterGeo = makeRoundedBox(0.135 * S, 0.014 * S, 0.046 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const letter = makeMesh(`postbox_interior_letter_${i + 1}`, letterGeo, matPaper);
    const tilt = (rand() - 0.5) * 0.10;
    letter.position.set((i % 2 === 0 ? -0.012 : 0.014) * S, L.bayCenterY - L.bayH * 0.5 + (0.052 + i * 0.015) * S, L.bayFrontZ - L.bayRecessD * 0.52);
    letter.rotation.set(0, tilt, (rand() - 0.5) * 0.04);
    animGroup.add(letter);
  }
  letterGeo.dispose();

  // 5. Hinged front collection door (door_l_pivot on -X viewer-left, opens outward -Y)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bayCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.008 * S, 2, 2.45));
  const doorMesh = markNamedPart(makeMesh('postbox_collection_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  // Twin chunky cast-iron hinge knuckles bridging door to bay
  const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S], [0.014 * S, -0.026 * S], [0.016 * S, -0.018 * S],
    [0.016 * S, 0.018 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]
  ], 12));
  for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const knuckle = makeMesh(`postbox_hinge_${hi}`, hingeGeo, matBrass);
    knuckle.position.set(0, hy, 0.004 * S);
    doorLOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // Brass keyhole escutcheon & turn-knob on right edge of door
  const lockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.020 * S, 0.036 * S], [0.020 * S, 0.036 * S], [0.016 * S, -0.036 * S], [-0.016 * S, -0.036 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockMesh = markNamedPart(makeMesh('postbox_door_lock', lockGeo, matBrass));
  lockMesh.position.set(L.doorW - 0.030 * S, 0.01 * S, L.doorThick + 0.004 * S);
  doorLOffset.add(lockMesh);
  lockGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const knobMesh = makeMesh('postbox_door_knob', knobGeo, matBrass);
  knobMesh.position.set(L.doorW - 0.030 * S, 0.016 * S, L.doorThick + 0.014 * S);
  doorLOffset.add(knobMesh);
  knobGeo.dispose();

  // Collection timetable plaque decal on front of door
  const matTimetableDecal = makeCanvasDecal('mat_postbox_timetable_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F2E7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#242930';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(20, 20, w - 40, 72);
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEXT COLLECTION', w * 0.5, 56, w - 56);
    ctx2d.fillStyle = '#1E2329';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('MON - SAT', w * 0.5, 146, w - 56);
    ctx2d.fillStyle = '#B82630';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.fillText('09:00 · 17:00', w * 0.5, 212, w - 56);
    ctx2d.fillStyle = '#4A525D';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('POSTAL SERVICE · NO. 42', w * 0.5, 274, w - 56);
  }, { width: 384, height: 320, roughness: 0.34, metalness: 0.06 });

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.68, L.doorH * 0.44, 0.012 * S, 0.004 * S, 1, 2.6));
  const plaqueFrame = makeMesh('postbox_plaque_frame', plaqueFrameGeo, matBrass);
  plaqueFrame.position.set(L.doorW * 0.44, L.doorH * 0.14, L.doorThick + 0.004 * S);
  doorLOffset.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('postbox_timetable_decal', plaqueFrame, matTimetableDecal, [L.doorW * 0.60, L.doorH * 0.36], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorLOffset
  });

  // Lower cast-iron royal/civic emblem plate on door
  const matEmblemDecal = makeCanvasDecal('mat_postbox_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D6A449';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C56D';
    ctx2d.font = 'bold 58px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POST', w * 0.5, h * 0.52, w * 0.72);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

  const medallionGeo = makeLatheProfile([
    [0, -0.006 * S], [0.056 * S, -0.006 * S], [0.058 * S, 0.005 * S], [0.052 * S, 0.010 * S], [0, 0.010 * S]
  ], 20);
  medallionGeo.rotateX(Math.PI / 2);
  const medallionMesh = makeMesh('postbox_door_medallion', medallionGeo, matBrass);
  medallionMesh.position.set(L.doorW * 0.5, -L.doorH * 0.24, L.doorThick + 0.004 * S);
  doorLOffset.add(medallionMesh);
  medallionGeo.dispose();

  mountSurfaceDecal('postbox_emblem_decal', medallionMesh, matEmblemDecal, [0.094 * S, 0.094 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: doorLOffset
  });

  // 6. Upper mail-slot rain hood, recessed throat & articulated brass flap
  const slotBoxD = 0.095 * S;
  const slotBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.slotW, L.slotH + 0.036 * S, slotBoxD, 0.018 * S, 0.036 * S, 0.008 * S, { face: '+z' }
  ));
  const slotBox = markNamedPart(makeMesh('postbox_slot_housing', slotBoxGeo, matIron));
  slotBox.position.set(0, L.slotY, L.slotFrontZ - slotBoxD * 0.5);
  slotBox.userData.aoOccluder = false;
  animGroup.add(slotBox);
  slotBoxGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.058 * S, 0.008 * S], [0.048 * S, 0.036 * S], [0, 0.046 * S]],
    L.slotW + 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const hoodMesh = markNamedPart(makeMesh('postbox_slot_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.slotY + L.slotH * 0.5 + 0.004 * S, L.slotFrontZ - 0.008 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Slim glowing status strip tucked under the rain hood
  const stripGeo = makeRoundedBox(L.slotW * 0.74, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const stripMesh = makeMesh('postbox_slot_glow_bar', stripGeo, matGlow, false);
  stripMesh.position.set(0, L.slotY + L.slotH * 0.5 + 0.012 * S, L.slotFrontZ + 0.018 * S);
  animGroup.add(stripMesh);
  stripGeo.dispose();

  // Articulated mail-slot weather flap
  const slotFlapPivot = markNamedPart(mountPivotAtLocal('slot_flap_pivot', animGroup, [0, L.slotY + L.slotH * 0.34, L.slotFrontZ + 0.005 * S], {
    role: 'slot_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-60, 0] },
    defaultOpenRatio: openAmount * 0.6
  }));
  const slotFlapOffset = makeOffsetGroup(slotFlapPivot, 'slot_flap_open_offset', { rot: [-openAmount * 0.65, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW - 0.032 * S, L.slotH * 0.78, 0.012 * S, 0.004 * S, 1, 2.4));
  const flapMesh = markNamedPart(makeMesh('postbox_slot_flap', flapGeo, matBrass));
  flapMesh.position.set(0, -L.slotH * 0.34, 0.006 * S);
  slotFlapOffset.add(flapMesh);
  flapGeo.dispose();

  const flapTabGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const flapTab = makeMesh('postbox_slot_tab', flapTabGeo, matBrass);
  flapTab.position.set(0, -L.slotH * 0.66, 0.014 * S);
  slotFlapOffset.add(flapTab);
  flapTabGeo.dispose();

  // Header "POST" cast banner above the slot
  const headerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW * 0.88, 0.058 * S, 0.032 * S, 0.007 * S, 1, 2.4));
  const headerPlate = makeMesh('postbox_header_plate', headerPlateGeo, matIron);
  headerPlate.position.set(0, L.slotY + 0.098 * S, L.rPillar - 0.002 * S);
  animGroup.add(headerPlate);
  headerPlateGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_postbox_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6A449';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF5DC';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POST · MAIL', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.20 });
  mountSurfaceDecal('postbox_header_decal', headerPlate, matHeaderDecal, [L.slotW * 0.80, 0.046 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Back-3/4 Polish: Rear cast-iron maintenance hatch, vertical spine rib & maker's plate
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.bodyH * 0.84, 0.032 * S, 0.008 * S, 1, 2.6));
  const spineMesh = makeMesh('postbox_rear_spine', spineGeo, matIron);
  spineMesh.position.set(0, L.bodyBotY + L.bodyH * 0.50, -L.rPillar + 0.004 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.21 * S, 0.034 * S, 0.008 * S, 1, 2.5));
  const hatchMesh = markNamedPart(makeMesh('postbox_rear_hatch', hatchGeo, matIron));
  hatchMesh.position.set(0, L.bodyBotY + L.bodyH * 0.34, -L.rPillar - 0.004 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const rearBoltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rBolt = makeMesh(`postbox_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rearBoltGeo, matBrass);
      rBolt.position.set(sx * 0.068 * S, L.bodyBotY + L.bodyH * 0.34 + sy * 0.082 * S, -L.rPillar - 0.022 * S);
      animGroup.add(rBolt);
    }
  }
  rearBoltGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_postbox_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99B45';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C476';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FOUNDRY WORKS', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('EST. 1894', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 144, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('postbox_rear_maker_decal', hatchMesh, matMakerDecal, [0.132 * S, 0.076 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Structure Knob A: Optional wrought-iron crown lantern vs classic brass acorn finial
  if (hasTopLantern) {
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.capTopY - 0.008 * S],
      [0.074 * S, L.capTopY - 0.008 * S],
      [0.082 * S, L.capTopY + 0.024 * S],
      [0.066 * S, L.capTopY + 0.036 * S],
      [0, L.capTopY + 0.036 * S]
    ], 16));
    const pedMesh = makeMesh('postbox_lantern_base', pedGeo, matIron);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const glassH = 0.115 * S;
    const glassY = L.capTopY + 0.036 * S + glassH * 0.5;
    const glassGeo = makeRoundedBox(0.118 * S, glassH, 0.118 * S, 0.012 * S, 2, 2.4);
    const glassMesh = markNamedPart(makeMesh('postbox_lantern_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, glassY, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const bulbGeo = new THREE.OctahedronGeometry(0.034 * S, 1);
    const bulbMesh = markNamedPart(makeMesh('postbox_lantern_core', bulbGeo, matGlow, false));
    bulbMesh.position.set(0, glassY, 0);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, glassH + 0.014 * S, 0.015 * S, 0.003 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`postbox_lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matIron);
        post.position.set(sx * 0.056 * S, glassY, sz * 0.056 * S);
        animGroup.add(post);
      }
    }
    mullionGeo.dispose();

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.capTopY + 0.148 * S],
      [0.095 * S, L.capTopY + 0.148 * S],
      [0.088 * S, L.capTopY + 0.168 * S],
      [0.044 * S, L.capTopY + 0.200 * S],
      [0.018 * S, L.capTopY + 0.214 * S],
      [0.022 * S, L.capTopY + 0.226 * S],
      [0, L.topStackY]
    ], 16));
    const lanternCap = markNamedPart(makeMesh('postbox_lantern_cap', lanternCapGeo, matBrass));
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();
  } else {
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.capTopY - 0.008 * S],
      [0.068 * S, L.capTopY - 0.008 * S],
      [0.062 * S, L.capTopY + 0.018 * S],
      [0.036 * S, L.capTopY + 0.032 * S],
      [0.046 * S, L.capTopY + 0.058 * S],
      [0.032 * S, L.capTopY + 0.082 * S],
      [0, L.topStackY]
    ], 18));
    const finialMesh = markNamedPart(makeMesh('postbox_crown_finial', finialGeo, matBrass));
    animGroup.add(finialMesh);
    finialGeo.dispose();
  }

  // 9. Structure Knob B: Optional asymmetric +X side newspaper & parcel caddy
  if (hasSideCaddy) {
    const caddyW = 0.095 * S;
    const caddyH = 0.21 * S;
    const caddyD = 0.18 * S;
    const caddyX = L.rPillar + caddyW * 0.5 + 0.022 * S;
    const caddyY = L.bayCenterY + 0.06 * S;

    const caddyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      caddyW, caddyH, caddyD, 0.014 * S, caddyH * 0.72, 0.006 * S, { upAxis: '+y' }
    ));
    const caddyMesh = markNamedPart(makeMesh('postbox_side_caddy', caddyGeo, matIron));
    caddyMesh.position.set(caddyX, caddyY, 0);
    caddyMesh.userData.aoOccluder = false;
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    for (const [bi, bz] of [[1, -0.055 * S], [2, 0.055 * S]]) {
      makeStrutBetween(
        `postbox_caddy_bracket_${bi}`,
        [L.rPillar - 0.025 * S, caddyY, bz],
        [caddyX - caddyW * 0.35, caddyY, bz],
        0.012 * S, matBrass, { embed: 0.012 * S, parent: animGroup }
      );
    }

    // Rolled gazette & upright envelope tucked inside the side caddy
    const rollGeo = makeLatheProfile([
      [0, -0.105 * S], [0.022 * S, -0.105 * S], [0.023 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    const rollMesh = makeMesh('postbox_caddy_gazette', rollGeo, matPaper);
    rollMesh.position.set(caddyX - 0.008 * S, caddyY + 0.052 * S, 0.032 * S);
    rollMesh.rotation.set(0.08, 0.12, -0.06);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const envGeo = makeRoundedBox(0.016 * S, 0.175 * S, 0.115 * S, 0.003 * S, 1, 2.2);
    const envMesh = makeMesh('postbox_caddy_envelope', envGeo, matPaper);
    envMesh.position.set(caddyX + 0.016 * S, caddyY + 0.042 * S, -0.018 * S);
    envMesh.rotation.set(-0.05, 0.04, -0.04);
    animGroup.add(envMesh);
    envGeo.dispose();
  }

  // 10. Strongly-bound sockets & physics collider
  addSocket('interior_socket', animGroup, [0, L.bayCenterY, L.bayFrontZ - L.bayRecessD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.slotY, L.slotFrontZ + 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_postbox_body',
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