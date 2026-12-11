// Asset: crab_pot_net | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | AlignMode: bottom-only
// Direct physical layout representation of a traditional ocean crab cage/pot with mesh netting.

export const meta = {
  id: 'crab_pot_net',
  name: 'Cozy Crab Pot Net',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.50,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'loot_source', 'harvestable', 'water_submersible'],
  sceneTags: ['fishing', 'trap', 'ocean', 'cozy', 'crabbing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 26, fillRatio: 0.74 },
  socketDescriptions: {
    bait_holder: 'Inside central hook for binding fish bait scraps',
    float_buoy_tether: 'Top center ring for binding floating rope lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusty_maritime',
      options: ['rusty_maritime', 'weathered_teal', 'deepsea_black']
    },
    cageDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.60,
      max: 1.00,
      step: 0.05
    },
    cageHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.30,
      max: 0.60,
      step: 0.05
    },
    hasDecoyCrab: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rusty Maritime Trap',
      values: { colorway: 'rusty_maritime', cageDiameter: 0.76, cageHeight: 0.42, hasDecoyCrab: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Weathered Crab Basket',
      values: { colorway: 'weathered_teal', cageDiameter: 0.60, cageHeight: 0.30, hasDecoyCrab: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Offshore Crab Pot',
      values: { colorway: 'deepsea_black', cageDiameter: 1.00, cageHeight: 0.55, hasDecoyCrab: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Phosphorescent Lagoon Pot',
      values: { colorway: 'weathered_teal', cageDiameter: 0.80, cageHeight: 0.45, hasDecoyCrab: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Deepsea Iron Cage',
      values: { colorway: 'deepsea_black', cageDiameter: 0.90, cageHeight: 0.35, hasDecoyCrab: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'fishing_dock_dock',
    'maritime_rope_coil',
    'buoy_marker_float',
    'cooked_lobster_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusty_maritime', 'weathered_teal', 'deepsea_black'], 'rusty_maritime');
  const cageDiameter = clamp(options.cageDiameter, 0.60, 1.00, 0.76);
  const cageHeight = clamp(options.cageHeight, 0.30, 0.60, 0.42);
  const hasDecoyCrab = options.hasDecoyCrab !== undefined ? Boolean(options.hasDecoyCrab) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, cageDiameter, cageHeight, hasDecoyCrab, nightMode, scale: scaleVal
  });

  const PALETTES = {
    rusty_maritime: { frame: '#8E4A39', net: '#3B3A36', rope: '#D2B48C', glow: '#FFCC00', shell: '#C23B22' },
    weathered_teal: { frame: '#2D6F6D', net: '#2C3539', rope: '#C8B195', glow: '#00E5FF', shell: '#D97D3A' },
    deepsea_black:  { frame: '#1E2328', net: '#11161B', rope: '#8B8680', glow: '#39FF14', shell: '#A62B2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.rusty_maritime;

  const S = scaleVal;
  const rOuter = (cageDiameter * 0.5) * S;
  const potH = cageHeight * S;
  const rimThick = 0.024 * S;
  const entryR = rOuter * 0.36;
  const entryDepth = rOuter * 0.28;
  const bottomY = 0.015 * S;

  const L = strictLayout({ S, rOuter, potH, rimThick, entryR, entryDepth, bottomY });

  const matFrame = makeMat('mat_crab_frame', 'metal_hardware', { color: pal.frame, roughness: 0.42, metalness: 0.52, weathering: 'worn' });
  const matNet = makeMat('mat_crab_net', 'cloth_accent', { color: pal.net, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'woven_basket' });
  const matRope = makeMat('mat_crab_rope', 'cloth_accent', { color: pal.rope, roughness: 0.78, metalness: 0.01, microTexture: true, microKind: 'knurled_grip' });
  const matGlow = makeMat('mat_crab_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.15, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.20 : 0.12,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });
  const matShell = makeMat('mat_crab_shell', 'organic_skin', { color: pal.shell, roughness: 0.34, metalness: 0.05, surfaceFinish: 'satin' });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusty_maritime;
    if (matByName.mat_crab_frame) matByName.mat_crab_frame.color.set(p.frame);
    if (matByName.mat_crab_net) matByName.mat_crab_net.color.set(p.net);
    if (matByName.mat_crab_rope) matByName.mat_crab_rope.color.set(p.rope);
    if (matByName.mat_crab_glow) {
      matByName.mat_crab_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_crab_glow, p.glow, 0.12);
      setNightEmissive(matByName.mat_crab_glow, p.glow, 1.20);
    }
    if (matByName.mat_crab_shell) matByName.mat_crab_shell.color.set(p.shell);
  });

  const bottomTorusGeo = new THREE.TorusGeometry(L.rOuter, L.rimThick, 8, 24);
  const bottomFrame = makeMesh('crab_pot_bottom_rim', bottomTorusGeo, matFrame);
  bottomFrame.rotation.x = Math.PI / 2;
  bottomFrame.position.set(0, L.bottomY, 0);
  animGroup.add(bottomFrame);
  bottomTorusGeo.dispose();

  const topTorusGeo = new THREE.TorusGeometry(L.rOuter * 0.85, L.rimThick * 0.9, 8, 24);
  const topFrame = makeMesh('crab_pot_top_rim', topTorusGeo, matFrame);
  topFrame.rotation.x = Math.PI / 2;
  topFrame.position.set(0, L.bottomY + L.potH, 0);
  animGroup.add(topFrame);
  topTorusGeo.dispose();

  const strutR = 0.012 * S;
  const strutGeo = bakeConvexEdgeHighlight(makeRoundedBox(strutR * 2, L.potH, strutR * 2, strutR * 0.4, 1, 2.0));
  const verticalStruts = 4;
  for (let i = 0; i < verticalStruts; i++) {
    const angle = (i / verticalStruts) * Math.PI * 2;
    const strutOffset = L.rOuter * 0.92;
    const x = Math.cos(angle) * strutOffset;
    const z = Math.sin(angle) * strutOffset;

    const strut = makeMesh(`crab_pot_vertical_strut_${i}`, strutGeo, matFrame);
    strut.position.set(x, L.bottomY + L.potH * 0.5, z);
    strut.rotation.y = -angle;
    animGroup.add(strut);
  }
  strutGeo.dispose();

  const outerWallY = L.bottomY + L.potH * 0.5;
  const netCylinderGeo = new THREE.CylinderGeometry(L.rOuter * 0.84, L.rOuter * 0.98, L.potH, 20, 2, true);
  const netCylinder = markNamedPart(makeMesh('crab_pot_outer_net', netCylinderGeo, matNet));
  netCylinder.position.set(0, outerWallY, 0);
  animGroup.add(netCylinder);
  netCylinderGeo.dispose();

  const entryCones = 2;
  const coneLength = L.entryDepth;
  const coneTubeGeo = new THREE.CylinderGeometry(L.entryR * 0.65, L.entryR, coneLength, 12, 2, true);

  for (let i = 0; i < entryCones; i++) {
    const angle = (i / entryCones) * Math.PI * 2 + Math.PI / 2;
    const radialOffset = L.rOuter * 0.82;
    const pivotX = Math.cos(angle) * radialOffset;
    const pivotZ = Math.sin(angle) * radialOffset;

    const entryGroup = makeOffsetGroup(animGroup, `entry_offset_${i}`);
    entryGroup.position.set(pivotX, L.bottomY + L.potH * 0.42, pivotZ);
    entryGroup.rotation.y = -angle + Math.PI;

    const rimGeo = new THREE.TorusGeometry(L.entryR, L.rimThick * 0.6, 6, 16);
    const entryRim = makeMesh(`crab_pot_entry_rim_${i}`, rimGeo, matFrame);
    entryGroup.add(entryRim);
    rimGeo.dispose();

    const meshNet = makeMesh(`crab_pot_entry_mesh_${i}`, coneTubeGeo, matNet);
    meshNet.rotation.x = Math.PI / 2;
    meshNet.position.set(0, 0, -coneLength * 0.5);
    entryGroup.add(meshNet);

    const funnelTorusGeo = new THREE.TorusGeometry(L.entryR * 0.64, L.rimThick * 0.4, 6, 12);
    const entryInnerRim = makeMesh(`crab_pot_entry_inner_rim_${i}`, funnelTorusGeo, matFrame);
    entryInnerRim.position.set(0, 0, -coneLength);
    entryGroup.add(entryInnerRim);
    funnelTorusGeo.dispose();
  }
  coneTubeGeo.dispose();

  const tagTorusGeo = new THREE.TorusGeometry(0.045 * S, 0.008 * S, 6, 12);
  const tagTether = makeMesh('crab_pot_tag_buoy_ring', tagTorusGeo, matFrame);
  tagTether.rotation.x = Math.PI / 2;
  tagTether.position.set(0, L.bottomY + L.potH + 0.01 * S, 0);
  animGroup.add(tagTether);
  tagTorusGeo.dispose();

  const baitBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.12 * S, 0.08 * S, 0.01 * S, 1, 2.5));
  const baitBox = makeMesh('crab_pot_bait_box', baitBoxGeo, matFrame);
  baitBox.position.set(0, L.bottomY + L.potH * 0.5, 0);
  animGroup.add(baitBox);
  baitBoxGeo.dispose();

  const lureGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.008, freq: 2.0, scaleX: 0.6, scaleY: 1.4, scaleZ: 0.6 });
  const baitLure = makeMesh('crab_pot_bait_lure', lureGeo, matGlow, false);
  baitLure.position.set(0, L.bottomY + L.potH * 0.48, 0);
  animGroup.add(baitLure);
  lureGeo.dispose();

  const ropePoints = [];
  const ropeHeight = L.potH * 0.6;
  const ropeRadius = 0.006 * S;
  const segments = 12;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const currY = L.bottomY + L.potH + t * ropeHeight;
    const spiralAngle = t * Math.PI * 1.5;
    const currR = 0.015 * S * (1.0 - t);
    ropePoints.push(new THREE.Vector3(Math.cos(spiralAngle) * currR, currY, Math.sin(spiralAngle) * currR));
  }
  const ropeCurve = new THREE.CatmullRomCurve3(ropePoints);
  const ropeGeo = new THREE.TubeGeometry(ropeCurve, 16, ropeRadius, 6, false);
  const ropeMesh = makeMesh('crab_pot_rope_tether', ropeGeo, matRope);
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  if (hasDecoyCrab) {
    const crabGroup = makeOffsetGroup(animGroup, 'decoy_crab_group');
    crabGroup.position.set(L.rOuter * 0.2, L.bottomY + 0.015 * S, -L.rOuter * 0.2);
    crabGroup.rotation.set(0.1, -0.7, 0);

    const carapaceGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, scaleX: 1.4, scaleY: 0.4, scaleZ: 1.0 });
    const carapace = makeMesh('crab_carapace', carapaceGeo, matShell);
    carapace.position.set(0, 0.01 * S, 0);
    crabGroup.add(carapace);
    carapaceGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.006 * S, 6, 6);
    for (const side of [-1, 1]) {
      const eye = makeMesh(`crab_eye_${side > 0 ? 'l' : 'r'}`, eyeGeo, matFrame);
      eye.position.set(side * 0.015 * S, 0.018 * S, 0.04 * S);
      crabGroup.add(eye);
    }
    eyeGeo.dispose();

    const clawLegPoints = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.015 * S, 0.02 * S, 0.025 * S),
      new THREE.Vector3(0.03 * S, 0.01 * S, 0.045 * S)
    ];
    const clawLegCurve = new THREE.CatmullRomCurve3(clawLegPoints);
    const clawLegGeo = new THREE.TubeGeometry(clawLegCurve, 6, 0.008 * S, 4, false);

    const pincerGeo = makeSmoothBlob(0.02 * S, { wSeg: 6, hSeg: 4, scaleX: 1.2, scaleY: 0.6, scaleZ: 1.4 });

    for (const side of [-1, 1]) {
      const legGroup = makeOffsetGroup(crabGroup, `crab_arm_${side > 0 ? 'l' : 'r'}`);
      legGroup.position.set(side * 0.025 * S, 0.01 * S, 0.01 * S);
      legGroup.scale.set(side, 1, 1);

      const legJoint = makeMesh(`crab_arm_joint_${side > 0 ? 'l' : 'r'}`, clawLegGeo, matShell);
      legGroup.add(legJoint);

      const pincer = makeMesh(`crab_pincer_${side > 0 ? 'l' : 'r'}`, pincerGeo, matShell);
      pincer.position.set(0.035 * S, 0.01 * S, 0.055 * S);
      pincer.rotation.set(0.2, -0.4, 0.1);
      legGroup.add(pincer);
    }
    clawLegGeo.dispose();
    pincerGeo.dispose();
  }

  const matFloorDecal = makeCanvasDecal('mat_crab_tag_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C23B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FISHING-02', w * 0.5, h * 0.5 + 5, w - 24);
  }, { width: 128, height: 48, roughness: 0.45, metalness: 0.12 });

  mountSurfaceDecal('crab_pot_tag_label_decal', bottomFrame, matFloorDecal, [0.15 * S, 0.055 * S], {
    face: '+y',
    offsetUV: [0, L.rOuter * 0.88],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  addSocket('bait_holder', animGroup, [0, L.bottomY + L.potH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'food']
  });
  addSocket('float_buoy_tether', animGroup, [0, L.bottomY + L.potH + ropeHeight, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_crab_pot_body',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop',
    axis: 'y'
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