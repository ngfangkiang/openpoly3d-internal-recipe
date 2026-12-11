// Asset: card_clock_case | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Vintage mechanical punch-card time clock case with hinged glass bezel door, side punch lever, backlit dial, and optional side card rack.
export const meta = {
  id: 'card_clock_case',
  name: 'Card Clock Case',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['retro', 'clock', 'timecard', 'office', 'factory', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside punch-card throat for inserting timecards or small status pickups',
    top_stack: 'Top crown shelf for stacking bells, badges, or small desk props',
    wall_mount: 'Rear mounting plane for flush wall bracket attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'factory_slate', 'cream_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasSideCardRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    doorOpen: {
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
      label: 'Walnut & Brass Hero',
      values: { colorway: 'walnut_brass', accentColor: '', caseHeight: 0.78, hasSideCardRack: true, doorOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Enamel',
      values: { colorway: 'cream_enamel', accentColor: '', caseHeight: 0.62, hasSideCardRack: false, doorOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Open Factory Clock',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', caseHeight: 0.98, hasSideCardRack: true, doorOpen: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Illuminated',
      values: { colorway: 'factory_slate', accentColor: '#00E5FF', caseHeight: 0.82, hasSideCardRack: true, doorOpen: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Slate Solo Case',
      values: { colorway: 'factory_slate', accentColor: '#FF3B6B', caseHeight: 0.90, hasSideCardRack: false, doorOpen: 0.3, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'vintage_punch_card_rack',
    'retro_rotary_desk_phone',
    'industrial_wall_bell',
    'mechanical_desk_calculator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'factory_slate', 'cream_enamel'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseHeight = clamp(options.caseHeight, 0.62, 0.98, 0.78);
  const hasSideCardRack = options.hasSideCardRack !== undefined ? Boolean(options.hasSideCardRack) : true;
  const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseHeight, hasSideCardRack, doorOpen, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_brass:  { body: '#7A4B2A', trim: '#52311A', brass: '#D4A24C', iron: '#3A414A', handle: '#B8333D', card: '#F4EBD6', led: '#FF9E2C', dialGlow: '#FFE2A8' },
    factory_slate: { body: '#45505C', trim: '#2E3640', brass: '#C49A48', iron: '#2A3038', handle: '#D9534F', card: '#ECE7DA', led: '#00E5FF', dialGlow: '#C8F4FF' },
    cream_enamel:  { body: '#E6DBC8', trim: '#B8A88E', brass: '#D6A84F', iron: '#434B56', handle: '#C93B4B', card: '#FFF9EC', led: '#3FB950', dialGlow: '#FFF0C4' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const ledHex = resolveHex(accentColor, pal.led);
  const dialGlowHex = resolveHex(accentColor, pal.dialGlow);

  const S = scaleVal;
  const caseH = caseHeight * S;
  const caseW = 0.40 * S;
  const caseD = 0.24 * S;
  const footH = 0.024 * S;
  const plinthH = 0.056 * S;
  const plinthW = caseW + 0.052 * S;
  const plinthD = caseD + 0.048 * S;
  const crownH = 0.050 * S;
  const crownW = caseW + 0.048 * S;
  const crownD = caseD + 0.044 * S;
  const bodyBotY = footH + plinthH;
  const bodyH = Math.max(0.38 * S, caseH - footH - plinthH - crownH);
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const crownY = bodyBotY + bodyH + crownH * 0.5;
  const topY = bodyBotY + bodyH + crownH;
  const recessDepth = 0.068 * S;
  const recessBackZ = caseD * 0.5 - recessDepth;
  const rDial = Math.min(caseW * 0.34, bodyH * 0.24);
  const dialY = bodyBotY + bodyH * 0.65;
  const punchY = bodyBotY + bodyH * 0.20;
  const doorW = caseW - 0.036 * S;
  const doorH = bodyH - 0.036 * S;
  const doorThick = 0.022 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = caseD * 0.5 + 0.008 * S;
  const rackW = 0.13 * S;
  const rackH = bodyH * 0.68;
  const rackD = 0.056 * S;
  const rackCenterX = -(caseW * 0.5 + 0.026 * S + rackW * 0.5);
  const rackCenterZ = -0.022 * S;

  const L = strictLayout({
    S, caseH, caseW, caseD, footH, plinthH, plinthW, plinthD,
    crownH, crownW, crownD, bodyBotY, bodyH, bodyCenterY, crownY, topY,
    recessDepth, recessBackZ, rDial, dialY, punchY,
    doorW, doorH, doorThick, doorHingeX, doorHingeZ,
    rackW, rackH, rackD, rackCenterX, rackCenterZ,
    hasSideCardRack
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_clock_body', 'wood_natural', {
    color: pal.body, roughness: colorway === 'walnut_brass' ? 0.72 : 0.48, metalness: 0.04,
    microTexture: true, microKind: colorway === 'walnut_brass' ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_clock_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.06, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_clock_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matHandle = makeMat('mat_clock_handle', 'primary_surface', {
    color: pal.handle, roughness: 0.38, metalness: 0.06, clearcoat: 0.35
  });
  const matCard = makeMat('mat_clock_card', 'cloth_accent', {
    color: pal.card, roughness: 0.88, metalness: 0.0
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_clock_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    grad.addColorStop(0, '#FFFDF5');
    grad.addColorStop(0.82, '#F3E7CC');
    grad.addColorStop(1, '#D8C59E');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B2620';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI / 2;
      const isHour = i % 5 === 0;
      const rIn = r * (isHour ? 0.74 : 0.80);
      const rOut = r * 0.84;
      ctx2d.strokeStyle = '#241F1A';
      ctx2d.lineWidth = isHour ? 6 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1E1A16';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const numerals = ['12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'];
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const tx = cx + Math.cos(ang) * r * 0.62;
      const ty = cy + Math.sin(ang) * r * 0.62;
      ctx2d.fillText(numerals[i], tx, ty, 52);
    }

    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#5A452C';
    ctx2d.fillText('TIME RECORDER', cx, cy - r * 0.24, r * 0.95);
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillStyle = '#8B2E2E';
    ctx2d.fillText('SHIFT A · SYNC', cx, cy + r * 0.30, r * 0.90);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.42, metalness: 0.04,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: dialGlowHex, nightEmissiveIntensity: 0.82,
    nightUseAccent: false
  });

  const matCardDecal = makeCanvasDecal('mat_timecard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#B8333D';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#FFFDF8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TIME CARD', w * 0.5, 24, w - 20);

    ctx2d.strokeStyle = '#3C4856';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(10, 56, w - 20, h - 68);
    ctx2d.fillStyle = '#2B323A';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('IN     OUT', w * 0.5, 76, w - 32);

    for (let r = 0; r < 5; r++) {
      const y = 104 + r * 28;
      ctx2d.beginPath();
      ctx2d.moveTo(14, y);
      ctx2d.lineTo(w - 14, y);
      ctx2d.stroke();
      ctx2d.fillText(`08:0${r}  17:1${r}`, w * 0.5, y - 12, w - 36);
    }
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0 });

  const matPlaqueDecal = makeCanvasDecal('mat_clock_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CF78';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL 04 · CLOCK', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.45 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const lHex = rHex(applied.accentColor, p.led);
    const dHex = rHex(applied.accentColor, p.dialGlow);
    if (matByName.mat_clock_body) matByName.mat_clock_body.color.set(p.body);
    if (matByName.mat_clock_trim) matByName.mat_clock_trim.color.set(p.trim);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_handle) matByName.mat_clock_handle.color.set(p.handle);
    if (matByName.mat_clock_card) matByName.mat_clock_card.color.set(p.card);
    if (matByName.mat_clock_led) {
      matByName.mat_clock_led.color.set(lHex);
      setDayEmissive(matByName.mat_clock_led, lHex, 0.22);
      setNightEmissive(matByName.mat_clock_led, lHex, 1.45);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_clock_dial_decal, dHex, 0.82);
    }
  });

  // Primary Housing: Recessed Front Bay + Plinth + Feet + Stepped Crown
  const bodyGeo = makeRecessedPanel(L.caseW, L.bodyH, L.caseD, 0.034 * S, L.recessDepth, 0.012 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('clock_case_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, { segments: 2, smoothness: smoothVal, taper: 0.95 }));
  const plinthMesh = markNamedPart(makeMesh('clock_case_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, L.footH * 0.45],
    [0.026 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`clock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.044 * S), 0, sz * (L.plinthD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.013 * S, { segments: 2, smoothness: smoothVal, taper: 1.05 }));
  const crownMesh = markNamedPart(makeMesh('clock_case_crown', crownGeo, matTrim));
  crownMesh.position.set(0, L.crownY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const pedimentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.caseW * 0.36, 0],
    [-L.caseW * 0.24, 0.036 * S],
    [0, 0.052 * S],
    [L.caseW * 0.24, 0.036 * S],
    [L.caseW * 0.36, 0]
  ], 0.042 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const pedimentMesh = markNamedPart(makeMesh('clock_crown_pediment', pedimentGeo, matBody));
  pedimentMesh.position.set(0, L.topY - 0.008 * S, 0.024 * S);
  animGroup.add(pedimentMesh);
  pedimentGeo.dispose();

  // Top Strike Bell Dome + Hammer (Top-Down & Silhouette Focal Accent)
  const rBell = 0.054 * S;
  const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rBell, 0],
    [rBell * 0.94, 0.020 * S],
    [rBell * 0.68, 0.038 * S],
    [rBell * 0.24, 0.046 * S],
    [0, 0.048 * S]
  ], 18));
  const bellPost = makeMesh('clock_bell_post', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.010 * S, 0.032 * S], [0, 0.032 * S]], 10), matIron);
  bellPost.position.set(L.caseW * 0.28, L.topY - 0.008 * S, -0.026 * S);
  animGroup.add(bellPost);

  const bellDome = markNamedPart(makeMesh('clock_strike_bell', bellGeo, matBrass));
  bellDome.position.set(L.caseW * 0.28, L.topY + 0.014 * S, -0.026 * S);
  animGroup.add(bellDome);
  bellGeo.dispose();

  const bellFinial = makeMesh('clock_bell_finial', new THREE.SphereGeometry(0.012 * S, 10, 8), matBrass);
  bellFinial.position.set(L.caseW * 0.28, L.topY + 0.064 * S, -0.026 * S);
  animGroup.add(bellFinial);

  makeStrutBetween('clock_bell_hammer_arm',
    [L.caseW * 0.14, L.topY - 0.004 * S, -0.026 * S],
    [L.caseW * 0.20, L.topY + 0.036 * S, -0.026 * S],
    0.006 * S, matIron, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );
  const hammerHead = makeMesh('clock_bell_hammer_head', new THREE.SphereGeometry(0.011 * S, 8, 8), matBrass);
  hammerHead.position.set(L.caseW * 0.205, L.topY + 0.038 * S, -0.026 * S);
  animGroup.add(hammerHead);

  // Corner Brass Pilasters & 1.5x Chunky Rivets
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.bodyH - 0.012 * S, 0.026 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`clock_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matBrass);
      pil.position.set(sx * (L.caseW * 0.5 - 0.006 * S), L.bodyCenterY, sz * (L.caseD * 0.5 - 0.006 * S));
      animGroup.add(pil);

      for (const [ryIdx, ryFrac] of [0.15, 0.85].entries()) {
        const riv = makeMesh(`clock_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryIdx + 1}`, rivetGeo, matIron);
        riv.position.set(sx * (L.caseW * 0.5 + 0.006 * S), L.bodyBotY + L.bodyH * ryFrac, sz * (L.caseD * 0.5 - 0.006 * S));
        animGroup.add(riv);
      }
    }
  }
  pilasterGeo.dispose();
  rivetGeo.dispose();

  // Front Brass Escutcheon Nameplate on Plinth
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.56, L.plinthH * 0.66, 0.016 * S, 0.004 * S, 1, 3.0));
  const plaqueMesh = markNamedPart(makeMesh('clock_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.footH + L.plinthH * 0.5, L.plinthD * 0.5 + 0.002 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('clock_plaque_label', plaqueMesh, matPlaqueDecal, [L.caseW * 0.50, L.plinthH * 0.52], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Interior Analog Clock Dial + Brass Bezel + 3D Hands
  const dialDiskGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rDial, -0.010 * S],
    [L.rDial, 0.008 * S],
    [0, 0.008 * S]
  ], 24);
  const dialDisk = markNamedPart(makeMesh('clock_dial_plate', dialDiskGeo, matBrass));
  dialDisk.rotation.x = Math.PI * 0.5;
  dialDisk.position.set(0, L.dialY, L.recessBackZ + 0.006 * S);
  animGroup.add(dialDisk);
  dialDiskGeo.dispose();

  mountSurfaceDecal('clock_dial_face', dialDisk, matDialDecal, [L.rDial * 1.80, L.rDial * 1.80], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const bezelGeo = new THREE.TorusGeometry(L.rDial + 0.005 * S, 0.011 * S, 10, 28);
  const bezelMesh = markNamedPart(makeMesh('clock_dial_bezel', bezelGeo, matBrass));
  bezelMesh.position.set(0, L.dialY, L.recessBackZ + 0.016 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const hourHandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.rDial * 0.52, 0.006 * S, 0.002 * S, 1));
  const hourHand = makeMesh('clock_hour_hand', hourHandGeo, matIron);
  hourHand.position.set(-L.rDial * 0.14, L.dialY + L.rDial * 0.14, L.recessBackZ + 0.022 * S);
  hourHand.rotation.z = 0.78;
  animGroup.add(hourHand);
  hourHandGeo.dispose();

  const minHandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.rDial * 0.74, 0.006 * S, 0.002 * S, 1));
  const minHand = makeMesh('clock_minute_hand', minHandGeo, matIron);
  minHand.position.set(L.rDial * 0.16, L.dialY + L.rDial * 0.22, L.recessBackZ + 0.026 * S);
  minHand.rotation.z = -0.58;
  animGroup.add(minHand);
  minHandGeo.dispose();

  const handCap = makeMesh('clock_hand_cap', new THREE.SphereGeometry(0.012 * S, 10, 8), matBrass);
  handCap.position.set(0, L.dialY, L.recessBackZ + 0.028 * S);
  animGroup.add(handCap);

  // Lower Interior: Mechanical Punch-Card Throat, Inserted Card & Glowing Status Indicator
  const throatW = L.caseW * 0.54;
  const throatH = L.bodyH * 0.20;
  const throatD = 0.056 * S;
  const throatGeo = makeRecessedPanel(throatW, throatH, throatD, 0.014 * S, throatH * 0.62, 0.006 * S, { upAxis: '+y' });
  const throatMesh = markNamedPart(makeMesh('clock_punch_throat', throatGeo, matIron));
  throatMesh.position.set(-0.024 * S, L.punchY, L.recessBackZ + throatD * 0.5 - 0.006 * S);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const slotLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(throatW + 0.016 * S, 0.016 * S, throatD + 0.012 * S, 0.004 * S, 1, 3.0));
  const slotLip = makeMesh('clock_punch_lip', slotLipGeo, matBrass);
  slotLip.position.set(-0.024 * S, L.punchY + throatH * 0.5 - 0.004 * S, L.recessBackZ + throatD * 0.5 - 0.004 * S);
  animGroup.add(slotLip);
  slotLipGeo.dispose();

  const activeCardGeo = makeRoundedBox(throatW * 0.72, 0.115 * S, 0.006 * S, 0.002 * S, 1);
  const activeCard = markNamedPart(makeMesh('clock_inserted_card', activeCardGeo, matCard));
  activeCard.position.set(-0.024 * S, L.punchY + throatH * 0.44, L.recessBackZ + throatD * 0.5 - 0.004 * S);
  activeCard.rotation.z = 0.035;
  animGroup.add(activeCard);
  activeCardGeo.dispose();

  mountSurfaceDecal('clock_inserted_card_print', activeCard, matCardDecal, [throatW * 0.66, 0.102 * S], {
    face: '+z', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  const ledBezel = makeMesh('clock_status_bezel', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.014 * S], [0, 0.014 * S]], 12), matBrass);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.caseW * 0.28, L.punchY + 0.018 * S, L.recessBackZ + 0.002 * S);
  animGroup.add(ledBezel);

  const ledLens = markNamedPart(makeMesh('clock_status_led', new THREE.SphereGeometry(0.013 * S, 12, 10), matLed, false));
  ledLens.position.set(L.caseW * 0.28, L.punchY + 0.018 * S, L.recessBackZ + 0.016 * S);
  animGroup.add(ledLens);

  // Articulated Joint 1: Hinged Front Glass Bezel Door (door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bodyCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-88, 0] },
    defaultOpenRatio: doorOpen
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -doorOpen * 1.40, 0] });

  const doorFrameGeo = makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.030 * S, L.doorThick * 0.72, 0.006 * S, {
    upAxis: '+z', omitBack: true
  });
  const doorFrame = markNamedPart(makeMesh('clock_door_frame', doorFrameGeo, matBrass));
  doorFrame.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const doorGlassGeo = makeRoundedBox(L.doorW - 0.056 * S, L.doorH - 0.056 * S, 0.005 * S, 0.001 * S, 1);
  const doorGlass = markNamedPart(makeMesh('clock_door_glass', doorGlassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, 0, -0.002 * S);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([[0, -0.022 * S], [0.011 * S, -0.022 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]], 10);
  for (const [hIdx, hy] of [-L.doorH * 0.32, L.doorH * 0.32].entries()) {
    const hMesh = makeMesh(`clock_door_hinge_${hIdx + 1}`, hingeBarrelGeo, matIron);
    hMesh.position.set(0, hy, -0.004 * S);
    doorOffset.add(hMesh);
  }
  hingeBarrelGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1));
  const latchPlate = makeMesh('clock_door_latch', latchPlateGeo, matIron);
  latchPlate.position.set(L.doorW - 0.014 * S, -0.02 * S, L.doorThick * 0.5 + 0.003 * S);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchKnob = makeMesh('clock_door_knob', new THREE.SphereGeometry(0.013 * S, 10, 8), matBrass);
  latchKnob.position.set(L.doorW - 0.014 * S, -0.02 * S, L.doorThick * 0.5 + 0.018 * S);
  doorOffset.add(latchKnob);

  // Articulated Joint 2: Right-Side Mechanical Punch Lever (lever_pivot)
  const leverY = L.bodyBotY + L.bodyH * 0.38;
  const leverFlange = makeMesh('clock_lever_flange', makeLatheProfile([
    [0, -0.014 * S], [0.044 * S, -0.014 * S], [0.040 * S, 0.016 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
  ], 16), matIron);
  leverFlange.rotation.z = -Math.PI * 0.5;
  leverFlange.position.set(L.caseW * 0.5, leverY, 0.012 * S);
  animGroup.add(leverFlange);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.caseW * 0.5 + 0.018 * S, leverY, 0.012 * S], {
    role: 'punch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 52] },
    defaultOpenRatio: 0
  }));

  const leverArmGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [-0.012 * S, 0, 0],
    [0.028 * S, 0.010 * S, 0.020 * S],
    [0.036 * S, 0.068 * S, 0.095 * S],
    [0.038 * S, 0.135 * S, 0.135 * S]
  ], [0.013 * S, 0.011 * S, 0.009 * S, 0.008 * S], 14, 10, { profile: 'round', capEnds: true }));
  const leverArm = markNamedPart(makeMesh('clock_lever_arm', leverArmGeo, matBrass));
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  const rHandle = 0.026 * S;
  const leverGripGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.013 * S, -0.024 * S],
    [rHandle, -0.004 * S],
    [rHandle * 0.92, 0.018 * S],
    [0, 0.028 * S]
  ], 14);
  const leverGrip = markNamedPart(makeMesh('clock_lever_grip', leverGripGeo, matHandle));
  leverGrip.position.set(0.038 * S, 0.148 * S, 0.144 * S);
  leverGrip.rotation.x = 0.52;
  leverPivot.add(leverGrip);
  leverGripGeo.dispose();

  // Back-3/4 Polish: Rear Service Plate, Wall-Mount Brackets & Winding Key
  const backPanelGeo = makeRecessedPanel(L.caseW * 0.70, L.bodyH * 0.62, 0.016 * S, 0.022 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
  const backPanel = markNamedPart(makeMesh('clock_rear_service_plate', backPanelGeo, matIron));
  backPanel.position.set(0, L.bodyCenterY, -L.caseD * 0.5 - 0.003 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1));
  for (const [bIdx, by] of [L.bodyBotY + L.bodyH * 0.86, L.bodyBotY + L.bodyH * 0.14].entries()) {
    const br = makeMesh(`clock_wall_bracket_${bIdx + 1}`, bracketGeo, matBrass);
    br.position.set(0, by, -L.caseD * 0.5 - 0.006 * S);
    animGroup.add(br);
  }
  bracketGeo.dispose();

  const keyShaft = makeMesh('clock_winding_key_shaft', makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.034 * S], [0, 0.034 * S]], 8), matBrass);
  keyShaft.rotation.x = -Math.PI * 0.5;
  keyShaft.position.set(0.06 * S, L.bodyCenterY + 0.04 * S, -L.caseD * 0.5 - 0.004 * S);
  animGroup.add(keyShaft);

  const keyBow = makeMesh('clock_winding_key_bow', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14), matBrass);
  keyBow.position.set(0.06 * S, L.bodyCenterY + 0.04 * S, -L.caseD * 0.5 - 0.038 * S);
  animGroup.add(keyBow);

  // Structure Knob: Optional Left-Side Metal Card Rack + Staggered Punch Cards
  const rackMeshes = [];
  if (L.hasSideCardRack) {
    const rackGeo = makeRecessedPanel(L.rackW, L.rackH, L.rackD, 0.014 * S, L.rackD * 0.65, 0.006 * S, { upAxis: '+z' });
    const rackMesh = markNamedPart(makeMesh('clock_side_card_rack', rackGeo, matIron));
    rackMesh.position.set(L.rackCenterX, L.bodyCenterY, L.rackCenterZ);
    animGroup.add(rackMesh);
    rackMeshes.push(rackMesh);
    rackGeo.dispose();

    for (const [sIdx, sy] of [L.bodyCenterY - L.rackH * 0.30, L.bodyCenterY + L.rackH * 0.30].entries()) {
      const strut = makeStrutBetween(`clock_rack_bracket_${sIdx + 1}`,
        [-L.caseW * 0.5 + 0.010 * S, sy, L.rackCenterZ],
        [L.rackCenterX + L.rackW * 0.5 - 0.010 * S, sy, L.rackCenterZ],
        0.010 * S, matBrass, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
      rackMeshes.push(strut);
    }

    const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.018 * S, 0.022 * S, L.rackD * 0.52, 0.003 * S, 1));
    const stackCardGeo = makeRoundedBox(L.rackW - 0.030 * S, 0.092 * S, 0.005 * S, 0.001 * S, 1);
    for (let c = 0; c < 4; c++) {
      const pocketY = L.bodyCenterY - L.rackH * 0.34 + c * (L.rackH * 0.21);
      const pocket = makeMesh(`clock_rack_pocket_${c + 1}`, pocketGeo, matBrass);
      pocket.position.set(L.rackCenterX, pocketY, L.rackCenterZ + L.rackD * 0.22);
      animGroup.add(pocket);

      const card = makeMesh(`clock_rack_card_${c + 1}`, stackCardGeo, matCard);
      card.position.set(L.rackCenterX + (rand() - 0.5) * 0.006 * S, pocketY + 0.038 * S, L.rackCenterZ + L.rackD * 0.14);
      card.rotation.z = (rand() - 0.5) * 0.055;
      animGroup.add(card);
    }
    pocketGeo.dispose();
    stackCardGeo.dispose();
  }

  // Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [-0.024 * S, L.punchY + throatH * 0.5, L.recessBackZ + throatD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.caseW * 0.20, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.bodyCenterY, -L.caseD * 0.5], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider([bodyMesh, plinthMesh, crownMesh], {
    name: 'col_clock_case',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (rackMeshes.length > 0) {
    addAutoCollider(rackMeshes, {
      name: 'col_card_rack',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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