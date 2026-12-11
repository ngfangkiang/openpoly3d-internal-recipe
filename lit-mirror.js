// Asset: lit_mirror | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Hollywood LED vanity lit mirror with tilting trunnion yoke, sliding cosmetic drawer, and optional tri-fold wings.

export const meta = {
  id: 'lit_mirror',
  name: 'Hollywood Lit Vanity Mirror',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'emissive_light_source', 'tilting_mirror', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['mirror', 'vanity', 'lamp', 'lighting', 'hollywood', 'interior', 'makeup', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the front vanity drawer cavity for jewelry, keys, or small pickups',
    slot_1: 'Left vanity organizer tray pad for cosmetics, brushes, or small props',
    slot_2: 'Right vanity organizer tray pad for perfume bottles or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pearl_gold',
      options: ['pearl_gold', 'matte_noir', 'rose_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mirrorWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.84,
      step: 0.04
    },
    hasSideWings: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pearl & Brass Studio',
      values: { colorway: 'pearl_gold', accentColor: '', mirrorWidth: 0.62, hasSideWings: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Noir Desk Mirror',
      values: { colorway: 'matte_noir', accentColor: '', mirrorWidth: 0.46, hasSideWings: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Rose Tri-Fold Vanity',
      values: { colorway: 'rose_studio', accentColor: '', mirrorWidth: 0.84, hasSideWings: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Glow Studio Night',
      values: { colorway: 'matte_noir', accentColor: '#FFE4B5', mirrorWidth: 0.66, hasSideWings: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Single-Pane Daylight',
      values: { colorway: 'pearl_gold', accentColor: '#00E5FF', mirrorWidth: 0.72, hasSideWings: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vanity_makeup_stool',
    'desk_ring_light',
    'wall_sconce_lamp',
    'cosmetic_organizer_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pearl_gold', 'matte_noir', 'rose_studio'], 'pearl_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mirrorWidth = clamp(options.mirrorWidth, 0.46, 0.84, 0.62);
  const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mirrorWidth, hasSideWings, openAmount, nightMode, scale: scaleVal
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
    pearl_gold:  { frame: '#F4EDE2', baseTrim: '#8A6344', metal: '#D4A24C', dark: '#3A414A', velvet: '#7E354A', glass: '#C7E2F0', bulb: '#FFF1CC', led: '#00E5FF' },
    matte_noir:  { frame: '#2E343E', baseTrim: '#424A57', metal: '#B8C4D0', dark: '#21262E', velvet: '#2E3B4E', glass: '#BBD6E6', bulb: '#FFF4DC', led: '#00E5FF' },
    rose_studio: { frame: '#F1C6CE', baseTrim: '#9C7378', metal: '#DFA593', dark: '#46383E', velvet: '#8B455B', glass: '#D0E4F2', bulb: '#FFE6C7', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.pearl_gold;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const mirrorW = mirrorWidth * S;
  const mirrorH = Math.max(0.46 * S, mirrorW * 0.76);
  const mirrorD = 0.052 * S;
  const bezelW = 0.058 * S;
  const glassW = mirrorW - bezelW * 2.02;
  const glassH = mirrorH - bezelW * 2.02;
  const footH = 0.022 * S;
  const baseW = mirrorW * 0.92;
  const baseH = 0.098 * S;
  const baseD = 0.24 * S;
  const baseTopY = footH + baseH;
  const drawerW = baseW - 0.072 * S;
  const drawerH = baseH - 0.036 * S;
  const drawerD = baseD * 0.72;
  const drawerSlideMax = baseD * 0.56;
  const stanchionX = mirrorW * 0.28;
  const stanchionZ = -baseD * 0.28;
  const tiltY = baseTopY + 0.055 * S + mirrorH * 0.5;
  const tiltZ = stanchionZ + 0.048 * S;
  const wingW = Math.max(0.16 * S, mirrorW * 0.34);
  const wingH = mirrorH * 0.94;
  const wingD = mirrorD * 0.82;
  const rBulb = 0.022 * S;
  const rKnob = 0.019 * S;
  const rHinge = 0.009 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, mirrorW, mirrorH, mirrorD, bezelW, glassW, glassH,
    footH, baseW, baseH, baseD, baseTopY,
    drawerW, drawerH, drawerD, drawerSlideMax,
    stanchionX, stanchionZ, tiltY, tiltZ,
    wingW, wingH, wingD, rBulb, rKnob, rHinge, smooth
  });

  const matFrame = makeMat('mat_mirror_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.05
  });
  const matBaseTrim = makeMat('mat_mirror_trim', 'secondary_trim', {
    color: pal.baseTrim, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'leather', normalScale: 0.28
  });
  const matMetal = makeMat('mat_mirror_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_mirror_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matVelvet = makeMat('mat_mirror_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matGlass = makeMat('mat_mirror_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.45, hdrMetalness: 0.88,
    clearcoat: 0.85, clearcoatRoughness: 0.06
  });
  const matBulb = makeMat('mat_mirror_bulb', 'emissive_core', {
    color: '#FFFDF6', roughness: 0.16, metalness: 0.04,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.32,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_mirror_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.45
  });

  const matTouchDecal = makeCanvasDecal('mat_mirror_touch_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.88)';
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.90)';
    ctx2d.lineWidth = 4;
    const cy = h * 0.5;
    const r = h * 0.26;
    for (const [cx, lbl] of [[w * 0.22, 'M'], [w * 0.50, ''], [w * 0.78, 'P']]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
      if (lbl) {
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(lbl, cx, cy + 1, r * 1.4);
      } else {
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.52, -Math.PI * 0.25, Math.PI * 1.25);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - r * 0.65);
        ctx2d.lineTo(cx, cy - r * 0.05);
        ctx2d.stroke();
      }
    }
  }, {
    width: 256, height: 96, roughness: 0.16, metalness: 0.1,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matRearPlateDecal = makeCanvasDecal('mat_mirror_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8B07A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EFE6D2';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUMIERE STUDIO PRO', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#A8B4C4';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('12V DC · CRI 95+ · DIMMABLE LED', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.42, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pearl_gold;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_mirror_frame) matByName.mat_mirror_frame.color.set(p.frame);
    if (matByName.mat_mirror_trim) matByName.mat_mirror_trim.color.set(p.baseTrim);
    if (matByName.mat_mirror_metal) matByName.mat_mirror_metal.color.set(p.metal);
    if (matByName.mat_mirror_dark) matByName.mat_mirror_dark.color.set(p.dark);
    if (matByName.mat_mirror_velvet) matByName.mat_mirror_velvet.color.set(p.velvet);
    if (matByName.mat_mirror_glass) matByName.mat_mirror_glass.color.set(p.glass);
    if (matByName.mat_mirror_bulb) {
      setDayEmissive(matByName.mat_mirror_bulb, bHex, 0.32);
      setNightEmissive(matByName.mat_mirror_bulb, bHex, 1.55);
    }
    if (matByName.mat_mirror_led) {
      matByName.mat_mirror_led.color.set(p.led);
      setDayEmissive(matByName.mat_mirror_led, p.led, 0.25);
      setNightEmissive(matByName.mat_mirror_led, p.led, 1.45);
    }
    if (matByName.mat_mirror_touch_decal) {
      setDayEmissive(matByName.mat_mirror_touch_decal, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_mirror_touch_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Pedestal Base & Feet (Hollow Front Drawer Bay)
  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, L.footH * 0.45], [0.020 * S, L.footH], [0, L.footH]
  ], 12);
  for (const [fxIdx, sx] of [[-1, -1], [1, 1]]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
    void fxIdx;
  }
  footGeo.dispose();

  const baseBodyGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.026 * S, L.baseD * 0.78, 0.012 * S, { upAxis: '+z' });
  const baseBody = markNamedPart(makeMesh('vanity_base', baseBodyGeo, matFrame));
  baseBody.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseBody);
  baseBodyGeo.dispose();

  const trayDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.024 * S, 0.014 * S, L.baseD - 0.024 * S, 0.006 * S, 2, L.smooth));
  const trayDeck = markNamedPart(makeMesh('vanity_tray_deck', trayDeckGeo, matBaseTrim));
  trayDeck.position.set(0, L.baseTopY + 0.004 * S, 0);
  animGroup.add(trayDeck);
  trayDeckGeo.dispose();

  const rearHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.026 * S, 0.007 * S, 2, L.smooth));
  const rearHub = markNamedPart(makeMesh('rear_power_hub', rearHubGeo, matDark));
  rearHub.position.set(0, L.footH + L.baseH * 0.45, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearHub);
  rearHubGeo.dispose();

  const usbRingGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.012 * S], [0, 0.012 * S]], 10);
  const usbPort = makeMesh('rear_dc_socket', usbRingGeo, matMetal);
  usbPort.rotation.x = -Math.PI * 0.5;
  usbPort.position.set(0.022 * S, L.footH + L.baseH * 0.45, -L.baseD * 0.5 - 0.016 * S);
  animGroup.add(usbPort);
  usbRingGeo.dispose();

  const powerLedMesh = makeMesh('base_status_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matLed, false);
  powerLedMesh.position.set(-0.022 * S, L.footH + L.baseH * 0.45, -L.baseD * 0.5 - 0.019 * S);
  animGroup.add(powerLedMesh);

  // 2. Sliding Front Cosmetic Drawer (Prismatic Slide Joint)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.footH + L.baseH * 0.5, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('vanity_drawer_box', drawerBoxGeo, matBaseTrim));
  drawerBox.position.set(0, 0, L.baseD * 0.5 - L.drawerD * 0.5 - 0.014 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const linerGeo = makeRoundedBox(L.drawerW - 0.036 * S, 0.008 * S, L.drawerD - 0.036 * S, 0.002 * S, 1, 2.4);
  const liner = makeMesh('drawer_velvet_liner', linerGeo, matVelvet);
  liner.position.set(0, -L.drawerH * 0.22, L.baseD * 0.5 - L.drawerD * 0.5 - 0.014 * S);
  drawerOffset.add(liner);
  linerGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.007 * S, 2, L.smooth));
  const drawerFront = markNamedPart(makeMesh('vanity_drawer_front', drawerFrontGeo, matFrame));
  drawerFront.position.set(0, 0, L.baseD * 0.5 + 0.002 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.013 * S, 0.012 * S, 0.005 * S, 2, 2.4));
  const handleBar = makeMesh('drawer_handle_bar', handleBarGeo, matMetal);
  handleBar.position.set(0, 0, L.baseD * 0.5 + 0.026 * S);
  drawerOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const sx of [-1, 1]) {
    const post = makeStrutBetween(
      `drawer_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.042 * S, 0, L.baseD * 0.5 + 0.004 * S],
      [sx * 0.042 * S, 0, L.baseD * 0.5 + 0.025 * S],
      0.0055 * S,
      matMetal,
      { embed: 0.006 * S, radialSeg: 8, parent: drawerOffset }
    );
    void post;
  }

  const lipstickCaseGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.034 * S], [0.009 * S, 0.036 * S], [0.009 * S, 0.052 * S], [0, 0.056 * S]
  ], 10);
  const lipstick = makeMesh('drawer_prop_lipstick', lipstickCaseGeo, matMetal);
  lipstick.rotation.z = Math.PI * 0.5;
  lipstick.rotation.y = 0.28;
  lipstick.position.set(-L.drawerW * 0.24, -L.drawerH * 0.10, L.baseD * 0.5 - L.drawerD * 0.44);
  drawerOffset.add(lipstick);
  lipstickCaseGeo.dispose();

  const compactGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.009 * S], [0.028 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const compactCase = makeMesh('drawer_prop_compact', compactGeo, matFrame);
  compactCase.position.set(L.drawerW * 0.22, -L.drawerH * 0.17, L.baseD * 0.5 - L.drawerD * 0.48);
  drawerOffset.add(compactCase);
  compactGeo.dispose();

  // 3. Rear Twin Stanchions & Trunnion Yoke (Leaves Side Edges Free for Tri-Fold Wings)
  const stanchionBaseY = L.baseTopY - 0.012 * S;
  const stanchionH = L.tiltY - stanchionBaseY + 0.022 * S;
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, stanchionH, 0.034 * S, 0.010 * S, 2, L.smooth));
  const collarGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.014 * S], [0.020 * S, 0.018 * S], [0, 0.018 * S]], 12);
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.65, 0], [L.rKnob, 0.008 * S], [L.rKnob, 0.022 * S], [L.rKnob * 0.82, 0.028 * S], [0, 0.028 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const col = makeMesh(`stanchion_collar_${sideTag}`, collarGeo, matMetal);
    col.position.set(sx * L.stanchionX, L.baseTopY + 0.006 * S, L.stanchionZ);
    animGroup.add(col);

    const pillar = markNamedPart(makeMesh(`stanchion_pillar_${sideTag}`, stanchionGeo, matMetal));
    pillar.position.set(sx * L.stanchionX, stanchionBaseY + stanchionH * 0.5, L.stanchionZ);
    animGroup.add(pillar);

    const armBridge = makeStrutBetween(
      `trunnion_arm_${sideTag}`,
      [sx * L.stanchionX, L.tiltY, L.stanchionZ],
      [sx * L.stanchionX, L.tiltY, L.tiltZ],
      0.014 * S,
      matMetal,
      { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
    );
    void armBridge;

    const knob = makeMesh(`trunnion_knob_${sideTag}`, knobGeo, matDark);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.stanchionX + 0.014 * S), L.tiltY, L.stanchionZ);
    animGroup.add(knob);
  }
  stanchionGeo.dispose();
  collarGeo.dispose();
  knobGeo.dispose();

  const crossbar = makeStrutBetween(
    'stanchion_crossbar',
    [-L.stanchionX, L.baseTopY + 0.075 * S, L.stanchionZ],
    [L.stanchionX, L.baseTopY + 0.075 * S, L.stanchionZ],
    0.011 * S,
    matMetal,
    { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
  );
  void crossbar;

  const cordGeo = makeTaperedTube([
    [0, L.tiltY - 0.055 * S, L.tiltZ - 0.012 * S],
    [0.018 * S, L.tiltY - 0.14 * S, L.stanchionZ - 0.028 * S],
    [0.012 * S, L.baseTopY + 0.03 * S, -L.baseD * 0.5 - 0.020 * S],
    [0, L.footH + L.baseH * 0.45, -L.baseD * 0.5 - 0.010 * S]
  ], 0.0055 * S, 14, 8);
  const powerCord = makeMesh('rear_power_cord', cordGeo, matDark);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 4. Tilting Hero Mirror Head (Zeroed Pivot + Offset Sink)
  const mirrorTiltPivot = markNamedPart(mountPivotAtLocal('mirror_tilt_pivot', animGroup, [0, L.tiltY, L.tiltZ], {
    role: 'mirror_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 20] },
    defaultOpenRatio: 0
  }));
  const mirrorTiltOffset = makeOffsetGroup(mirrorTiltPivot, 'mirror_tilt_offset', {
    rot: [-openAmount * 0.14, 0, 0]
  });

  const frameZ = L.mirrorD * 0.5 + 0.014 * S;
  const frameGeo = makeRecessedPanel(L.mirrorW, L.mirrorH, L.mirrorD, L.bezelW, L.mirrorD * 0.42, 0.014 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('mirror_main_frame', frameGeo, matFrame));
  frameMesh.position.set(0, 0, frameZ);
  mirrorTiltOffset.add(frameMesh);
  frameGeo.dispose();

  const glassGeo = makeRoundedBox(L.glassW, L.glassH, 0.010 * S, 0.004 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('mirror_main_glass', glassGeo, matGlass));
  glassMesh.position.set(0, 0, frameZ + L.mirrorD * 0.14);
  mirrorTiltOffset.add(glassMesh);
  glassGeo.dispose();

  mountSurfaceDecal('mirror_touch_controls', glassMesh, matTouchDecal, [0.16 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, -L.glassH * 0.37],
    surfaceOffset: 0.0045 * S,
    parent: mirrorTiltOffset
  });

  // Rear Housing Spine, Dimmer Dial & Spec Plate (back_34 Polish)
  const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionX * 2.18, L.mirrorH * 0.52, 0.022 * S, 0.008 * S, 2, L.smooth));
  const backSpine = markNamedPart(makeMesh('mirror_rear_spine', backSpineGeo, matDark));
  backSpine.position.set(0, 0, frameZ - L.mirrorD * 0.5 - 0.004 * S);
  mirrorTiltOffset.add(backSpine);
  backSpineGeo.dispose();

  mountSurfaceDecal('mirror_rear_spec_plate', backSpine, matRearPlateDecal, [0.16 * S, 0.060 * S], {
    face: '-z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.0045 * S,
    parent: mirrorTiltOffset
  });

  const dimmerGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.016 * S], [0.012 * S, 0.020 * S], [0, 0.020 * S]], 12);
  const dimmerDial = markNamedPart(makeMesh('mirror_dimmer_dial', dimmerGeo, matMetal));
  dimmerDial.rotation.z = Math.PI * 0.5;
  dimmerDial.position.set(-L.mirrorW * 0.5 - 0.004 * S, -L.mirrorH * 0.28, frameZ);
  mirrorTiltOffset.add(dimmerDial);
  dimmerGeo.dispose();

  // Hollywood G40 LED Bulbs (Brass Sockets + Frosted Emissive Globes)
  const bulbSocketGeo = makeLatheProfile([
    [0, 0], [L.rBulb * 0.62, 0], [L.rBulb * 0.56, 0.014 * S], [L.rBulb * 0.68, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const bulbGlobeGeo = new THREE.SphereGeometry(L.rBulb, 12, 10);
  const bezelFrontZ = frameZ + L.mirrorD * 0.5;
  const sideRailX = L.mirrorW * 0.5 - L.bezelW * 0.5;
  const topRailY = L.mirrorH * 0.5 - L.bezelW * 0.5;
  const bulbCoords = [];

  const sideCount = 3;
  for (let i = 0; i < sideCount; i++) {
    const t = sideCount > 1 ? i / (sideCount - 1) : 0.5;
    const by = -L.mirrorH * 0.34 + t * (L.mirrorH * 0.60);
    bulbCoords.push([-sideRailX, by]);
    bulbCoords.push([sideRailX, by]);
  }
  const topCount = mirrorWidth >= 0.70 ? 5 : 3;
  for (let i = 0; i < topCount; i++) {
    const t = topCount > 1 ? i / (topCount - 1) : 0.5;
    const bx = -sideRailX + t * (sideRailX * 2);
    bulbCoords.push([bx, topRailY]);
  }

  for (let bi = 0; bi < bulbCoords.length; bi++) {
    const [bx, by] = bulbCoords[bi];
    const sock = makeMesh(`bulb_socket_${bi + 1}`, bulbSocketGeo, matMetal);
    sock.rotation.x = Math.PI * 0.5;
    sock.position.set(bx, by, bezelFrontZ - 0.006 * S);
    mirrorTiltOffset.add(sock);

    const globe = makeMesh(`bulb_globe_${bi + 1}`, bulbGlobeGeo, matBulb, false);
    globe.position.set(bx, by, bezelFrontZ + 0.006 * S + L.rBulb * 0.82);
    mirrorTiltOffset.add(globe);
  }
  bulbSocketGeo.dispose();
  bulbGlobeGeo.dispose();

  // 5. Optional Articulated Tri-Fold Side Mirror Wings (Structure Knob)
  if (hasSideWings) {
    const wingAngle = 0.26 + openAmount * 0.42;
    const wingFrameGeo = makeRecessedPanel(L.wingW, L.wingH, L.wingD, 0.026 * S, L.wingD * 0.42, 0.009 * S, { upAxis: '+z' });
    const wingGlassGeo = makeRoundedBox(L.wingW - 0.056 * S, L.wingH - 0.056 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const wingLedGeo = makeRoundedBox(0.010 * S, L.wingH * 0.78, 0.010 * S, 0.004 * S, 1, 2.4);
    const hingeBarrelGeo = makeLatheProfile([[0, 0], [L.rHinge, 0], [L.rHinge, 0.044 * S], [0, 0.044 * S]], 10);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const pivotX = sx * (L.mirrorW * 0.5 + 0.004 * S);
      const limitsY = sx > 0 ? [-75, 15] : [-15, 75];
      const previewRotY = sx > 0 ? -wingAngle : wingAngle;

      const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${sideTag}_pivot`, mirrorTiltOffset, [pivotX, 0, frameZ + L.mirrorD * 0.16], {
        role: 'wing_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: limitsY },
        defaultOpenRatio: openAmount
      }));
      const wingOffset = makeOffsetGroup(wingPivot, `wing_${sideTag}_offset`, { rot: [0, previewRotY, 0] });

      for (const hy of [-L.wingH * 0.30, L.wingH * 0.30]) {
        const hinge = makeMesh(`wing_hinge_${sideTag}_${hy > 0 ? 't' : 'b'}`, hingeBarrelGeo, matMetal);
        hinge.position.set(0, hy - 0.022 * S, 0);
        wingOffset.add(hinge);
      }

      const wFrame = markNamedPart(makeMesh(`mirror_wing_${sideTag}`, wingFrameGeo, matFrame));
      wFrame.position.set(sx * (L.wingW * 0.5 + 0.004 * S), 0, -L.wingD * 0.14);
      wingOffset.add(wFrame);

      const wGlass = makeMesh(`mirror_wing_glass_${sideTag}`, wingGlassGeo, matGlass);
      wGlass.position.set(sx * (L.wingW * 0.5 + 0.004 * S), 0, L.wingD * 0.02);
      wingOffset.add(wGlass);

      const wLed = makeMesh(`mirror_wing_led_${sideTag}`, wingLedGeo, matBulb, false);
      wLed.position.set(sx * (L.wingW - 0.014 * S), 0, L.wingD * 0.30);
      wingOffset.add(wLed);

      // Asymmetric 5x Magnifying Ring Accent on Right Wing (-X)
      if (sx < 0) {
        const magRing = makeMesh('wing_magnifier_ring', new THREE.TorusGeometry(L.wingW * 0.28, 0.0045 * S, 8, 20), matMetal);
        magRing.position.set(sx * (L.wingW * 0.5 + 0.004 * S), L.wingH * 0.16, L.wingD * 0.12);
        wingOffset.add(magRing);
      }
    }
    wingFrameGeo.dispose();
    wingGlassGeo.dispose();
    wingLedGeo.dispose();
    hingeBarrelGeo.dispose();
  }

  // 6. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.08, L.baseD * 0.5 - L.drawerD * 0.5 - 0.014 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.36, L.baseTopY + 0.012 * S, L.baseD * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.baseW * 0.36, L.baseTopY + 0.012 * S, L.baseD * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([baseBody, trayDeck], {
    name: 'col_mirror_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mirrorTiltOffset, {
    name: 'col_mirror_head',
    type: 'box',
    parentNode: mirrorTiltPivot,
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