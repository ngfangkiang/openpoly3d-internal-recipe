// Asset: retro_vintage_typewriter | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | alignMode: bottom-only

export const meta = {
  id: 'retro_vintage_typewriter',
  name: 'Vintage Retro Typewriter',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'customizable_colorway'],
  sceneTags: ['retro', 'tech', 'office', 'typewriter', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Paper slot mount for holding small sheets, memos, or envelopes',
    top_stack: 'Top center of carriage return arm for attaching custom indicator lights or flags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'noir_classic',
      options: ['noir_classic', 'forest_brass', 'royal_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.36,
      max: 0.52,
      step: 0.02
    },
    keyRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 3,
      max: 4,
      step: 1
    },
    carriageOpen: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Noir Classic',
      values: { colorway: 'noir_classic', accentColor: '', baseWidth: 0.42, keyRows: 3, carriageOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Steel Portable',
      values: { colorway: 'noir_classic', accentColor: '', baseWidth: 0.36, keyRows: 3, carriageOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Imperial Office',
      values: { colorway: 'forest_brass', accentColor: '', baseWidth: 0.52, keyRows: 4, carriageOpen: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Hacker Nocturnal',
      values: { colorway: 'noir_classic', accentColor: '#00E5FF', baseWidth: 0.44, keyRows: 3, carriageOpen: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Royal Ivory Edition',
      values: { colorway: 'royal_cream', accentColor: '#FF9E2C', baseWidth: 0.46, keyRows: 4, carriageOpen: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_office_desk',
    'bankers_glass_lamp',
    'crumpled_paper_ball',
    'vintage_steel_scissors'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['noir_classic', 'forest_brass', 'royal_cream'], 'noir_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bW = clamp(options.baseWidth, 0.36, 0.52, 0.42);
  const keyRows = clamp(options.keyRows, 3, 4, 3);
  const carriageOpen = clamp(options.carriageOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, baseWidth: bW, keyRows, carriageOpen, nightMode, scale: scaleVal
  });

  const PALETTES = {
    noir_classic: { body: '#1A1C1F', trim: '#A0AAB0', keys: '#0C0D0E', gold: '#D19A29', gem: '#FF3B6B' },
    forest_brass: { body: '#2E3F30', trim: '#C69E45', keys: '#1E2320', gold: '#E5C158', gem: '#FF9E2C' },
    royal_cream:  { body: '#EAE5D9', trim: '#6B5B52', keys: '#D9C8B4', gold: '#A3907F', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.noir_classic;
  const glowHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const wBase = bW * S;
  const hBase = 0.12 * S;
  const dBase = 0.38 * S;
  const rollerW = wBase * 1.18;
  const rollerR = 0.026 * S;
  const keyR = 0.010 * S;
  const spacingX = 0.028 * S;
  const rowSpacingZ = 0.026 * S;

  const L = strictLayout({
    S, wBase, hBase, dBase, rollerW, rollerR, keyR, spacingX, rowSpacingZ
  });

  // Materials Matrix (Roughness Ladder spread > 0.22)
  const matBody = makeMat('mat_tw_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.04 });
  const matTrim = makeMat('mat_tw_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
  const matKeys = makeMat('mat_tw_keys', 'primary_surface', { color: pal.keys, roughness: 0.65, metalness: 0.05 });
  const matGold = makeMat('mat_tw_gold', 'metal_hardware', { color: pal.gold, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.92 });
  const matGlow = makeMat('mat_tw_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });
  const matPaper = makeMat('mat_tw_paper', 'cloth_accent', { color: '#EEEDE4', roughness: 0.90, metalness: 0.01 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.noir_classic;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tw_body) matByName.mat_tw_body.color.set(p.body);
    if (matByName.mat_tw_trim) matByName.mat_tw_trim.color.set(p.trim);
    if (matByName.mat_tw_keys) matByName.mat_tw_keys.color.set(p.keys);
    if (matByName.mat_tw_gold) matByName.mat_tw_gold.color.set(p.gold);
    if (matByName.mat_tw_glow) {
      matByName.mat_tw_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tw_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_tw_glow, gHex, 1.40);
    }
  });

  // Step 1: Base Frame (Chunky G2 Chamfer Silhouette)
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wBase, L.hBase, L.dBase, 0.022 * S, { taper: 0.94, taperAnchor: 'top' }));
  const chassis = markNamedPart(makeMesh('typewriter_chassis', chassisGeo, matBody));
  chassis.position.set(0, L.hBase * 0.5, 0);
  animGroup.add(chassis);
  chassisGeo.dispose();

  // Keybed Slope Recess Panel (upAxis: '+y')
  const keybedGeo = makeRecessedPanel(L.wBase * 0.86, L.hBase * 0.42, L.dBase * 0.46, 0.016 * S, L.hBase * 0.28, 0.008 * S, { upAxis: '+y' });
  const keybed = makeMesh('typewriter_keybed', keybedGeo, matKeys);
  keybed.position.set(0, L.hBase * 0.56, L.dBase * 0.22);
  animGroup.add(keybed);
  keybedGeo.dispose();

  // Step 2: Key Matrix (Step Row Layout)
  const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.003 * S, 0.035 * S, 0.003 * S, 0.001 * S));
  const keycapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.keyR * 2, 0.008 * S, L.keyR * 2, 0.004 * S, 1, 2.3));

  for (let r = 0; r < keyRows; r++) {
    const keysInRow = 10 - r;
    const offsetRowX = ((keysInRow - 1) * L.spacingX) * 0.5;
    const rowZ = L.dBase * 0.12 + r * L.rowSpacingZ;
    const rowY = L.hBase * 0.52 - r * 0.012 * S;

    for (let k = 0; k < keysInRow; k++) {
      const keyX = k * L.spacingX - offsetRowX;
      const keyStem = makeMesh(`stem_${r}_${k}`, stemGeo, matTrim);
      keyStem.position.set(keyX, rowY, rowZ);
      animGroup.add(keyStem);

      const cap = makeMesh(`keycap_${r}_${k}`, keycapGeo, (k === 4 && r === 1) ? matGold : matKeys);
      cap.position.set(keyX, rowY + 0.016 * S, rowZ);
      animGroup.add(cap);
    }
  }
  stemGeo.dispose();
  keycapGeo.dispose();

  // Spacebar Bar Lever
  const spacebarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wBase * 0.52, 0.008 * S, 0.014 * S, 0.003 * S));
  const spacebar = makeMesh('typewriter_spacebar', spacebarGeo, matKeys);
  spacebar.position.set(0, L.hBase * 0.44, L.dBase * 0.44);
  animGroup.add(spacebar);
  spacebarGeo.dispose();

  // Step 3: Type Basket segment (Curved Semi-Circle Font Ribs)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.004 * S, 0.045 * S, 0.008 * S, 0.001 * S));
  for (let i = -5; i <= 5; i++) {
    const angle = (i * 12) * (Math.PI / 180);
    const rad = L.wBase * 0.22;
    const basketRib = makeMesh(`basket_rib_${i + 5}`, ribGeo, matTrim);
    basketRib.position.set(Math.sin(angle) * rad, L.hBase * 0.72, -L.dBase * 0.04 - Math.cos(angle) * rad * 0.25);
    basketRib.rotation.set(0.18, 0, -angle);
    animGroup.add(basketRib);
  }
  ribGeo.dispose();

  // Ribbon Spool Cups
  const cupGeo = makeLatheProfile([[0, -0.015 * S], [0.038 * S, -0.015 * S], [0.038 * S, 0.018 * S], [0.034 * S, 0.018 * S], [0.034 * S, -0.010 * S], [0, -0.010 * S]]);
  for (const sx of [-1, 1]) {
    const spoolCup = makeMesh(`spool_cup_${sx > 0 ? 'l' : 'r'}`, cupGeo, matBody);
    spoolCup.position.set(sx * L.wBase * 0.32, L.hBase * 0.94, L.dBase * 0.12);
    animGroup.add(spoolCup);

    // Spool Top Plate Accent
    const spoolTop = makeMesh(`spool_accent_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.004 * S, 0.046 * S, 0.002 * S)), matGold);
    spoolTop.position.set(sx * L.wBase * 0.32, L.hBase * 0.94 + 0.012 * S, L.dBase * 0.12);
    animGroup.add(spoolTop);
  }
  cupGeo.dispose();

  // Step 4: Carriage Unit (Mounted to Hinge Mechanism Rig)
  const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_pivot', animGroup, [0, L.hBase * 0.92, -L.dBase * 0.22], {
    role: 'carriage_slide',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 0] },
    defaultOpenRatio: carriageOpen
  }));
  const carriageOffset = makeOffsetGroup(carriagePivot, 'carriage_offset', { rot: [-carriageOpen * 0.45, 0, 0] });

  // Carriage Slide Beam (Steel rail)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wBase * 1.08, 0.016 * S, 0.034 * S, 0.004 * S));
  const rail = makeMesh('carriage_rail', railGeo, matTrim);
  rail.position.set(0, 0.008 * S, 0);
  carriageOffset.add(rail);
  railGeo.dispose();

  // Roller Cylinder (Main Platen)
  const rollerGeo = makeLatheProfile([[0, -L.rollerW * 0.5], [L.rollerR, -L.rollerW * 0.5], [L.rollerR, L.rollerW * 0.5], [0, L.rollerW * 0.5]]);
  const roller = makeMesh('carriage_roller', rollerGeo, matKeys);
  roller.rotation.z = Math.PI / 2;
  roller.position.set(0, 0.032 * S, 0);
  carriageOffset.add(roller);
  rollerGeo.dispose();

  // Side Chrome Knobs
  const knobGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]]);
  for (const sx of [-1, 1]) {
    const platenKnob = makeMesh(`platen_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matTrim);
    platenKnob.rotation.z = -sx * Math.PI / 2;
    platenKnob.position.set(sx * (L.rollerW * 0.5 + 0.008 * S), 0.032 * S, 0);
    carriageOffset.add(platenKnob);
  }
  knobGeo.dispose();

  // Carriage Return Lever Actuator (Hero Asymmetric Accent)
  const returnLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.068 * S, 0], [0.082 * S, 0.038 * S], [0.024 * S, 0.038 * S]],
    0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S }
  ));
  const returnLever = makeMesh('carriage_return_lever', returnLeverGeo, matTrim);
  returnLever.position.set(-L.rollerW * 0.44, 0.038 * S, -0.012 * S);
  returnLever.rotation.set(0.12, 0, -0.15);
  carriageOffset.add(returnLever);
  returnLeverGeo.dispose();

  // Standard Inserted Retro Paper Document Sheet
  const paperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wBase * 0.72, 0.004 * S, 0.22 * S, 0.001 * S));
  const paper = makeMesh('paper_sheet', paperGeo, matPaper);
  paper.position.set(0.012 * S, 0.11 * S, -0.014 * S);
  paper.rotation.set(-0.25, 0, 0.02);
  carriageOffset.add(paper);
  paperGeo.dispose();

  // Canvas-decal Vintage Paper Graphic (Brand insignia / Type text)
  const matPaperDecal = makeCanvasDecal('mat_typewriter_paper_graphic', (ctx, w, h) => {
    ctx.fillStyle = '#EAE9DF';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1D1E22';
    ctx.font = 'bold 22px Courier New';
    ctx.fillText('THE RAKYAT DIGITAL', 22, 42, w - 44);
    ctx.font = '15px Courier New';
    ctx.fillText('Crafting 3D game assets', 22, 75, w - 44);
    ctx.fillText('using OpenPoly3D v1.0...', 22, 102, w - 44);
  }, { width: 256, height: 128, roughness: 0.92, metalness: 0.02 });
  mountSurfaceDecal('paper_typed_text', paper, matPaperDecal, [0.18 * S, 0.09 * S], {
    face: '+y',
    offsetUV: [0.002 * S, 0.034 * S],
    surfaceOffset: 0.0025 * S,
    parent: carriageOffset
  });

  // Hot Night Emissive indicator glow status ring on body side
  const powerLight = makeMesh('tw_emissive_status_light', bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.004 * S, 8))), matGlow, false);
  powerLight.position.set(L.wBase * 0.44, L.hBase * 0.78, L.dBase * 0.22);
  powerLight.rotation.x = Math.PI / 2;
  animGroup.add(powerLight);

  // Sockets & Interfaces Setup
  addSocket('interior_socket', carriageOffset, [0, 0.068 * S, -0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', carriageOffset, [-L.rollerW * 0.44, 0.076 * S, -0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_typewriter_frame',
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