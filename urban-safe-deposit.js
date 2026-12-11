// Asset: urban_safe_deposit | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Urban armored safe deposit cabinet with hinged vault door, spinning wheel, sliding deposit box, and bullion hoard.
// Rig: hinge_mechanism (door_l_pivot, handle_wheel_pivot, drawer_top_pivot) | Alignment: bottom-only

export const meta = {
  id: 'urban_safe_deposit',
  name: 'Urban Safe Deposit',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['urban', 'safe', 'deposit', 'vault', 'bank', 'security', 'heist', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower vault cavity for gold bars, documents, or heist loot pickups',
    slot_1: 'Inside upper sliding safe deposit drawer for keycards, jewels, or small valuables',
    top_stack: 'Top armor deck of the safe for stacking lamps, clipboards, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_steel',
      options: ['metro_steel', 'bank_emerald', 'vault_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    safeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    hasDepositLoot: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Steel Safe',
      values: { colorway: 'metro_steel', accentColor: '', safeHeight: 0.96, hasDepositLoot: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Strongbox',
      values: { colorway: 'bank_emerald', accentColor: '', safeHeight: 0.72, hasDepositLoot: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Bank Vault Open',
      values: { colorway: 'vault_obsidian', accentColor: '', safeHeight: 1.24, hasDepositLoot: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Heist Vault',
      values: { colorway: 'vault_obsidian', accentColor: '#00E5FF', safeHeight: 1.00, hasDepositLoot: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Empty Branch Safe',
      values: { colorway: 'bank_emerald', accentColor: '#FF9E2C', safeHeight: 1.12, hasDepositLoot: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'security_keycard_reader',
    'bank_gold_bullion_cart',
    'armored_cash_briefcase',
    'laser_tripwire_emitter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_steel', 'bank_emerald', 'vault_obsidian'], 'metro_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const safeHeight = clamp(options.safeHeight, 0.72, 1.24, 0.96);
  const hasDepositLoot = options.hasDepositLoot !== undefined ? Boolean(options.hasDepositLoot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, safeHeight, hasDepositLoot, openAmount, nightMode, scale: scaleVal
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
    metro_steel:    { body: '#5A6574', trim: '#343B44', brass: '#D4A24C', velvet: '#6B2432', led: '#00E5FF', cash: '#4F8A5B' },
    bank_emerald:   { body: '#2E5B4C', trim: '#27302E', brass: '#DFB054', velvet: '#7A2E3A', led: '#FF9E2C', cash: '#599864' },
    vault_obsidian: { body: '#363C47', trim: '#22262E', brass: '#C99742', velvet: '#2C3E66', led: '#00E5FF', cash: '#4C8458' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.044 * S;
  const topCapH = 0.036 * S;
  const bodyW = 0.72 * S;
  const bodyH = safeHeight * S - footH - topCapH;
  const bodyD = 0.62 * S;
  const wallThick = 0.068 * S;
  const recessDepth = bodyD - 0.078 * S;
  const innerW = bodyW - wallThick * 2;
  const innerH = bodyH - wallThick * 2;
  const bodyCenterY = footH + bodyH * 0.5;
  const doorW = bodyW - 0.064 * S;
  const doorH = bodyH - 0.064 * S;
  const doorThick = 0.062 * S;
  const hingeX = -(bodyW * 0.5 - 0.032 * S);
  const hingeZ = bodyD * 0.5 + 0.022 * S;
  const shelfY = footH + wallThick + innerH * 0.48;
  const drawerW = innerW - 0.036 * S;
  const drawerH = Math.min(0.18 * S, innerH * 0.34);
  const drawerD = recessDepth - 0.06 * S;
  const drawerSlide = openAmount > 0.35 ? ((openAmount - 0.35) / 0.65) * 0.18 * S : 0;
  const rDial = 0.062 * S;
  const rWheel = 0.118 * S;
  const rBolt = 0.017 * S;
  const rHinge = 0.022 * S;
  const rRivet = 0.010 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

  const L = strictLayout({
    S, footH, topCapH, bodyW, bodyH, bodyD, wallThick, recessDepth, innerW, innerH,
    bodyCenterY, doorW, doorH, doorThick, hingeX, hingeZ, shelfY,
    drawerW, drawerH, drawerD, drawerSlide, rDial, rWheel, rBolt, rHinge, rRivet, smooth
  });

  const matBody = makeMat('mat_safe_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.38, hdrMetalness: 0.72,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_safe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_safe_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_safe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGold = makeMat('mat_safe_gold', 'metal_hardware', {
    color: '#F2BC3D', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matVelvet = makeMat('mat_safe_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_safe_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matCash = makeMat('mat_safe_cash', 'cloth_accent', {
    color: pal.cash, roughness: 0.82, metalness: 0.02
  });
  const matBand = makeMat('mat_safe_band', 'cloth_accent', {
    color: '#F3E7C9', roughness: 0.78, metalness: 0.02
  });
  const matGlass = makeMat('mat_safe_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matStatusLed = makeMat('mat_safe_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_safe_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D171E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3C4F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(openAmount > 0.15 ? 'UNLOCKED' : 'SECURED', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#9BD8E8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('UNIT-04 // BANK', w * 0.5, h * 0.74, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.10, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_safe_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#1C222B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2 - Math.PI * 0.5;
      const major = i % 5 === 0;
      const r0 = rad * (major ? 0.68 : 0.78);
      const r1 = rad * 0.90;
      ctx2d.strokeStyle = major ? '#FFF6E5' : '#95A2B3';
      ctx2d.lineWidth = major ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('00', cx, cy - rad * 0.42, rad * 0.8);
    ctx2d.fillText('50', cx, cy + rad * 0.44, rad * 0.8);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.25, clipCircle: true });

  const matBadgeDecal = makeCanvasDecal('mat_safe_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO VAULT', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CLASS IV · URBAN', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });

  const matBoxTagDecal = makeCanvasDecal('mat_safe_box_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2B14';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1D1812';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOX 407', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.26, metalness: 0.42 });

  const matRearSpecDecal = makeCanvasDecal('mat_safe_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRE RATED 180M', w * 0.5, h * 0.34, w - 32);
    ctx2d.fillStyle = '#C7D1DC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SN-8842-URB', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_safe_body) matByName.mat_safe_body.color.set(p.body);
    if (matByName.mat_safe_trim) matByName.mat_safe_trim.color.set(p.trim);
    if (matByName.mat_safe_brass) matByName.mat_safe_brass.color.set(p.brass);
    if (matByName.mat_safe_velvet) matByName.mat_safe_velvet.color.set(p.velvet);
    if (matByName.mat_safe_cash) matByName.mat_safe_cash.color.set(p.cash);
    if (matByName.mat_safe_led) {
      matByName.mat_safe_led.color.set(lHex);
      setDayEmissive(matByName.mat_safe_led, lHex, 0.28);
      setNightEmissive(matByName.mat_safe_led, lHex, 1.55);
    }
    if (matByName.mat_safe_screen_decal) {
      setDayEmissive(matByName.mat_safe_screen_decal, lHex, 0.22);
      setNightEmissive(matByName.mat_safe_screen_decal, lHex, 0.95);
    }
  });

  // 1. Primary Hollow Safe Cabinet Body (+Z front cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.recessDepth, 0.018 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('safe_cabinet_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Base plinth & 4 heavy rubberized leveling feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.044 * S, 0.022 * S, L.bodyD - 0.044 * S, 0.008 * S, 1, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('safe_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH - 0.008 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.012 * S], [0.046 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`safe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.095 * S), 0, sz * (L.bodyD * 0.5 - 0.095 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Stepped top armor deck + 4 corner tie-down lugs (top-down polish)
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.032 * S, L.topCapH + 0.012 * S, L.bodyD - 0.032 * S, 0.014 * S, 2, L.smooth));
  const topCap = markNamedPart(makeMesh('safe_top_armor_cap', topCapGeo, matTrim));
  topCap.position.set(0, L.footH + L.bodyH + L.topCapH * 0.5 - 0.006 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const lugBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.018 * S, 0.058 * S, 0.006 * S, 1, L.smooth));
  const lugRingGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = sx * (L.bodyW * 0.5 - 0.095 * S);
      const lz = sz * (L.bodyD * 0.5 - 0.095 * S);
      const ly = L.footH + L.bodyH + L.topCapH;
      const lugBase = makeMesh(`safe_top_lug_base_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugBaseGeo, matSteel);
      lugBase.position.set(lx, ly - 0.002 * S, lz);
      animGroup.add(lugBase);
      const lugRing = makeMesh(`safe_top_lug_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugRingGeo, matBrass);
      lugRing.position.set(lx, ly + 0.018 * S, lz);
      lugRing.rotation.y = sx * sz * Math.PI * 0.25;
      animGroup.add(lugRing);
    }
  }
  lugBaseGeo.dispose();
  lugRingGeo.dispose();

  // Side reinforcement bumper rails + rivets + asymmetric right-side grab bar
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, L.bodyD - 0.072 * S, 0.008 * S, 1, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [ryIdx, ry] of [[1, L.footH + 0.095 * S], [2, L.footH + L.bodyH - 0.095 * S]]) {
      const rail = makeMesh(`safe_side_rail_${sx > 0 ? 'l' : 'r'}_${ryIdx}`, sideRailGeo, matTrim);
      rail.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), ry, 0);
      animGroup.add(rail);
      for (const [rzIdx, rz] of [[1, -L.bodyD * 0.34], [2, 0], [3, L.bodyD * 0.34]]) {
        const rv = makeMesh(`safe_side_rivet_${sx > 0 ? 'l' : 'r'}_${ryIdx}_${rzIdx}`, rivetGeo, matSteel);
        rv.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), ry, rz);
        animGroup.add(rv);
      }
    }
  }
  sideRailGeo.dispose();

  // Asymmetric hero focal accent: heavy steel grab handle on +X side
  const grabBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, L.smooth));
  const grabX = L.bodyW * 0.5 + 0.010 * S;
  for (const [gIdx, gz] of [[1, -0.14 * S], [2, 0.14 * S]]) {
    const gb = makeMesh(`safe_grab_bracket_${gIdx}`, grabBracketGeo, matTrim);
    gb.position.set(grabX, L.bodyCenterY + 0.06 * S, gz);
    animGroup.add(gb);
  }
  makeStrutBetween('safe_side_grab_bar',
    [grabX + 0.022 * S, L.bodyCenterY + 0.06 * S, -0.14 * S],
    [grabX + 0.022 * S, L.bodyCenterY + 0.06 * S, 0.14 * S],
    0.013 * S, matBrass, { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );
  grabBracketGeo.dispose();

  // Back-3/4 details: bolted service hatch, vents, conduit & spec plate
  const backHatchW = L.bodyW * 0.58;
  const backHatchH = L.bodyH * 0.38;
  const backHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(backHatchW, backHatchH, 0.024 * S, 0.009 * S, 1, L.smooth));
  const backHatch = markNamedPart(makeMesh('safe_rear_service_hatch', backHatchGeo, matTrim));
  backHatch.position.set(0, L.footH + L.bodyH * 0.36, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(backHatch);
  backHatchGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`safe_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      bolt.position.set(sx * (backHatchW * 0.42), L.footH + L.bodyH * 0.36 + sy * (backHatchH * 0.38), -L.bodyD * 0.5 - 0.018 * S);
      animGroup.add(bolt);
    }
  }
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.52, 0.018 * S, 0.018 * S, 0.005 * S, 1, L.smooth));
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`safe_rear_louver_${i + 1}`, louverGeo, matTrim);
    lv.position.set(0, L.footH + L.bodyH * 0.72 + i * 0.036 * S, -L.bodyD * 0.5 - 0.006 * S);
    lv.rotation.x = 0.25;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const conduitGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.020 * S, 0.026 * S], [0.020 * S, 0.056 * S], [0, 0.056 * S]
  ], 10);
  const conduit = makeMesh('safe_rear_conduit', conduitGeo, matBrass);
  conduit.rotation.x = -Math.PI * 0.5;
  conduit.position.set(-L.bodyW * 0.30, L.footH + 0.11 * S, -L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(conduit);
  conduitGeo.dispose();

  mountSurfaceDecal('safe_rear_spec_plate', backHatch, matRearSpecDecal, [0.24 * S, 0.12 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Interior Velvet Lining, Shelf, Sliding Deposit Box & Bullion Hoard
  const floorLinerGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.016 * S, L.recessDepth - 0.018 * S, 0.004 * S, 1, L.smooth);
  const floorLiner = makeMesh('safe_interior_floor_liner', floorLinerGeo, matVelvet);
  floorLiner.position.set(0, L.footH + L.wallThick + 0.008 * S, L.bodyD * 0.5 - L.recessDepth * 0.5 - 0.004 * S);
  animGroup.add(floorLiner);
  floorLinerGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012 * S, 0.024 * S, L.recessDepth - 0.036 * S, 0.006 * S, 1, L.smooth));
  const shelfMesh = markNamedPart(makeMesh('safe_interior_shelf', shelfGeo, matTrim));
  shelfMesh.position.set(0, L.shelfY, L.bodyD * 0.5 - L.recessDepth * 0.5 - 0.010 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const shelfPadGeo = makeRoundedBox(L.innerW - 0.026 * S, 0.010 * S, L.recessDepth - 0.048 * S, 0.003 * S, 1, L.smooth);
  const shelfPad = makeMesh('safe_shelf_velvet_pad', shelfPadGeo, matVelvet);
  shelfPad.position.set(0, L.shelfY + 0.016 * S, L.bodyD * 0.5 - L.recessDepth * 0.5 - 0.010 * S);
  animGroup.add(shelfPad);
  shelfPadGeo.dispose();

  // Prismatic Sliding Upper Safe Deposit Drawer
  const drawerY = L.shelfY + 0.022 * S + L.drawerH * 0.5;
  const drawerRestZ = L.bodyD * 0.5 - L.recessDepth * 0.5 - 0.008 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [0, drawerY, drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.22 * S] },
    defaultOpenRatio: openAmount > 0.35 ? (openAmount - 0.35) / 0.65 : 0
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_top_offset', { pos: [0, 0, L.drawerSlide] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('safe_deposit_drawer_box', drawerBoxGeo, matSteel));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, L.smooth));
  const drawerPull = makeMesh('safe_deposit_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, -L.drawerH * 0.16, L.drawerD * 0.5 + 0.010 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  mountSurfaceDecal('safe_deposit_box_tag', drawerBox, matBoxTagDecal, [0.16 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, L.drawerH * 0.18],
    surfaceOffset: 0.0045 * S,
    parent: drawerOffset
  });

  // Interior Gold Bullion Pyramid, Cash Bundles & Keycard (structure knob)
  if (hasDepositLoot) {
    const ingotH = 0.042 * S;
    const ingotW = 0.072 * S;
    const ingotL = 0.165 * S;
    const ingotPts = [
      [-ingotW * 0.5, 0], [ingotW * 0.5, 0],
      [ingotW * 0.36, ingotH], [-ingotW * 0.36, ingotH]
    ];
    const ingotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ingotPts, ingotL, 0.005 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const floorTopY = L.footH + L.wallThick + 0.016 * S;
    const lootZ = L.bodyD * 0.5 - L.recessDepth * 0.46;
    const barPositions = [
      [-0.125 * S, floorTopY, lootZ],
      [-0.038 * S, floorTopY, lootZ + 0.008 * S],
      [-0.082 * S, floorTopY + ingotH + 0.002 * S, lootZ + 0.004 * S]
    ];
    barPositions.forEach((bp, idx) => {
      const bar = makeMesh(`safe_gold_bullion_${idx + 1}`, ingotGeo, matGold);
      bar.position.set(bp[0], bp[1], bp[2]);
      bar.rotation.y = (rand() - 0.5) * 0.08;
      animGroup.add(bar);
    });
    ingotGeo.dispose();

    const billGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.036 * S, 0.076 * S, 0.006 * S, 1, L.smooth));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.040 * S, 0.080 * S, 0.004 * S, 1, L.smooth));
    for (let bi = 0; bi < 2; bi++) {
      const by = floorTopY + 0.018 * S + bi * 0.038 * S;
      const yaw = (bi === 0 ? 0.12 : -0.18) + (rand() - 0.5) * 0.06;
      const bx = 0.135 * S;
      const bz = lootZ + 0.015 * S;
      const stack = makeMesh(`safe_cash_bundle_${bi + 1}`, billGeo, matCash);
      stack.position.set(bx, by, bz);
      stack.rotation.y = yaw;
      animGroup.add(stack);
      const wrap = makeMesh(`safe_cash_band_${bi + 1}`, bandGeo, matBand);
      wrap.position.set(bx, by, bz);
      wrap.rotation.y = yaw;
      animGroup.add(wrap);
    }
    billGeo.dispose();
    bandGeo.dispose();

    // Glowing security data keycard inside the sliding upper drawer
    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.010 * S, 0.062 * S, 0.003 * S, 1, L.smooth));
    const card = makeMesh('safe_drawer_keycard', cardGeo, matTrim);
    card.position.set(-0.04 * S, -L.drawerH * 0.24, 0.02 * S);
    card.rotation.y = 0.24;
    drawerOffset.add(card);
    cardGeo.dispose();

    const chipGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.022 * S, 0.002 * S, 1, L.smooth);
    const chip = makeMesh('safe_drawer_keycard_chip', chipGeo, matStatusLed, false);
    chip.position.set(-0.055 * S, -L.drawerH * 0.236, 0.015 * S);
    chip.rotation.y = 0.24;
    drawerOffset.add(chip);
    chipGeo.dispose();
  }

  // 3. Articulated Armored Vault Door (hinged on -X viewer-left, opens -Y outward)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.bodyCenterY, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.75, 0] });

  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.016 * S, 2, L.smooth));
  const doorSlab = markNamedPart(makeMesh('safe_vault_door', doorSlabGeo, matBody));
  doorSlab.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5 - 0.012 * S);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  // Inner stepped armor plug (seals into cavity when closed, visible thickness when open)
  const plugW = L.innerW - 0.020 * S;
  const plugH = L.innerH - 0.020 * S;
  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(plugW, plugH, 0.024 * S, 0.008 * S, 1, L.smooth));
  const doorPlug = makeMesh('safe_door_inner_plug', plugGeo, matTrim);
  doorPlug.position.set(L.doorW * 0.5, 0, -0.012 * S);
  doorOffset.add(doorPlug);
  plugGeo.dispose();

  // Front armored trim bezel frame on door
  const doorFaceZ = L.doorThick - 0.012 * S;
  const bezelGeo = makeRecessedPanel(L.doorW - 0.056 * S, L.doorH - 0.056 * S, 0.022 * S, 0.032 * S, 0.012 * S, 0.008 * S, { upAxis: '+z' });
  const doorBezel = makeMesh('safe_door_bezel', bezelGeo, matTrim);
  doorBezel.position.set(L.doorW * 0.5, 0, doorFaceZ + 0.002 * S);
  doorOffset.add(doorBezel);
  bezelGeo.dispose();

  // 3 Heavy Brass Locking Deadbolts on the door's free (+X) inner edge
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.044 * S], [L.rBolt * 0.78, 0.052 * S], [0, 0.052 * S]
  ], 10);
  for (const [bIdx, by] of [[1, -L.innerH * 0.30], [2, 0], [3, L.innerH * 0.30]]) {
    const bolt = makeMesh(`safe_locking_bolt_${bIdx}`, boltGeo, matBrass);
    bolt.rotation.z = -Math.PI * 0.5;
    bolt.position.set(L.doorW * 0.5 + plugW * 0.5 - 0.008 * S, by, -0.010 * S);
    doorOffset.add(bolt);
  }
  boltGeo.dispose();

  // Twin Heavy Barrel Hinges bridging cabinet frame and doorPivot
  const knuckleGeo = makeLatheProfile([
    [0, 0], [L.rHinge, 0], [L.rHinge, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.038 * S, 0.020 * S, 0.006 * S, 1, L.smooth));
  const pinCapGeo = makeLatheProfile([
    [0, 0], [L.rHinge * 0.65, 0], [L.rHinge * 0.72, 0.016 * S], [0, 0.022 * S]
  ], 10);
  for (const [hIdx, hyOff] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const kTop = makeMesh(`safe_hinge_fixed_t_${hIdx}`, knuckleGeo, matTrim);
    kTop.position.set(L.hingeX, L.bodyCenterY + hyOff + 0.022 * S, L.hingeZ);
    animGroup.add(kTop);
    const kBot = makeMesh(`safe_hinge_fixed_b_${hIdx}`, knuckleGeo, matTrim);
    kBot.position.set(L.hingeX, L.bodyCenterY + hyOff - 0.064 * S, L.hingeZ);
    animGroup.add(kBot);
    const kMid = makeMesh(`safe_hinge_leaf_${hIdx}`, knuckleGeo, matBrass);
    kMid.position.set(0, hyOff - 0.021 * S, 0);
    doorOffset.add(kMid);
    const strap = makeMesh(`safe_hinge_strap_${hIdx}`, hingeStrapGeo, matTrim);
    strap.position.set(0.028 * S, hyOff, 0.010 * S);
    doorOffset.add(strap);
    const pinCap = makeMesh(`safe_hinge_pin_${hIdx}`, pinCapGeo, matBrass);
    pinCap.position.set(L.hingeX, L.bodyCenterY + hyOff + 0.064 * S, L.hingeZ);
    animGroup.add(pinCap);
  }
  knuckleGeo.dispose();
  hingeStrapGeo.dispose();
  pinCapGeo.dispose();

  // Brand nameplate badge on lower door front
  mountSurfaceDecal('safe_door_brand_badge', doorSlab, matBadgeDecal, [0.28 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -L.doorH * 0.34],
    surfaceOffset: 0.008 * S,
    parent: doorOffset
  });

  // Circular Mechanical Combination Dial (upper-left of door)
  const dialX = L.doorW * 0.31;
  const dialY = L.doorH * 0.19;
  const dialBezelGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.14, 0], [L.rDial * 1.06, 0.022 * S], [L.rDial * 0.94, 0.026 * S], [0, 0.026 * S]
  ], 18);
  const dialBezel = markNamedPart(makeMesh('safe_combo_dial_bezel', dialBezelGeo, matSteel));
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(dialX, dialY, doorFaceZ + 0.004 * S);
  doorOffset.add(dialBezel);
  dialBezelGeo.dispose();

  const dialCapDiameter = L.rDial * 1.80;
  mountSurfaceDecal('safe_combo_dial_face', dialBezel, matDialDecal, [dialCapDiameter * 0.90, dialCapDiameter * 0.90], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  const dialKnobGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.36, 0], [L.rDial * 0.42, 0.018 * S], [L.rDial * 0.32, 0.032 * S], [0, 0.034 * S]
  ], 14);
  const dialKnob = makeMesh('safe_combo_dial_knob', dialKnobGeo, matBrass);
  dialKnob.rotation.x = Math.PI * 0.5;
  dialKnob.position.set(dialX, dialY, doorFaceZ + 0.026 * S);
  doorOffset.add(dialKnob);
  dialKnobGeo.dispose();

  // Electronic Security Keypad & Status LED (upper-right of door)
  const kpX = L.doorW * 0.71;
  const kpY = L.doorH * 0.16;
  const kpW = 0.165 * S;
  const kpH = 0.215 * S;
  const kpHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(kpW, kpH, 0.034 * S, 0.009 * S, 1, L.smooth));
  const kpHousing = markNamedPart(makeMesh('safe_keypad_housing', kpHousingGeo, matTrim));
  kpHousing.position.set(kpX, kpY, doorFaceZ + 0.015 * S);
  doorOffset.add(kpHousing);
  kpHousingGeo.dispose();

  mountSurfaceDecal('safe_keypad_screen', kpHousing, matScreenDecal, [kpW * 0.78, kpH * 0.30], {
    face: '+z',
    offsetUV: [0, kpH * 0.26],
    surfaceOffset: 0.004 * S,
    parent: doorOffset
  });

  const glassGeo = makeRoundedBox(kpW * 0.80, kpH * 0.32, 0.004 * S, 0.002 * S, 1, L.smooth);
  const screenGlass = makeMesh('safe_keypad_glass', glassGeo, matGlass, false);
  screenGlass.position.set(kpX, kpY + kpH * 0.26, doorFaceZ + 0.039 * S);
  doorOffset.add(screenGlass);
  glassGeo.dispose();

  const keyBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, L.smooth));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const btn = makeMesh(`safe_keypad_btn_${row * 3 + col + 1}`, keyBtnGeo, matSteel);
      btn.position.set(
        kpX + (col - 1) * 0.040 * S,
        kpY - 0.015 * S - row * 0.030 * S,
        doorFaceZ + 0.034 * S
      );
      doorOffset.add(btn);
    }
  }
  keyBtnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const statusLed = markNamedPart(makeMesh('safe_status_led', ledGeo, matStatusLed, false));
  statusLed.position.set(kpX + kpW * 0.34, kpY + kpH * 0.44, doorFaceZ + 0.032 * S);
  doorOffset.add(statusLed);
  ledGeo.dispose();

  // Spoked Brass Vault Handle Wheel (rotary joint child of door_l_pivot)
  const wheelX = L.doorW * 0.50;
  const wheelY = -L.doorH * 0.09;
  const wheelPivot = markNamedPart(mountPivotAtLocal('handle_wheel_pivot', doorOffset, [wheelX, wheelY, doorFaceZ + 0.048 * S], {
    role: 'vault_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.046 * S], [0.034 * S, -0.046 * S], [0.038 * S, -0.008 * S],
    [0.030 * S, 0.018 * S], [0.018 * S, 0.026 * S], [0, 0.028 * S]
  ], 14);
  const wheelHub = makeMesh('safe_wheel_hub', hubGeo, matBrass);
  wheelHub.rotation.x = Math.PI * 0.5;
  wheelPivot.add(wheelHub);
  hubGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.016 * S, 10, 22);
  const wheelRim = markNamedPart(makeMesh('safe_wheel_rim', rimGeo, matBrass));
  wheelPivot.add(wheelRim);
  rimGeo.dispose();

  const gripCapGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
  for (let sp = 0; sp < 3; sp++) {
    const ang = (sp / 3) * Math.PI * 2 + Math.PI * 0.5;
    const ex = Math.cos(ang) * (L.rWheel + 0.024 * S);
    const ey = Math.sin(ang) * (L.rWheel + 0.024 * S);
    makeStrutBetween(`safe_wheel_spoke_${sp + 1}`, [0, 0, 0], [ex, ey, 0], [0.014 * S, 0.011 * S], matBrass, {
      embed: 0.012 * S, radialSeg: 10, parent: wheelPivot
    });
    const cap = makeMesh(`safe_wheel_grip_${sp + 1}`, gripCapGeo, matTrim);
    cap.position.set(ex, ey, 0);
    wheelPivot.add(cap);
  }
  gripCapGeo.dispose();
  rivetGeo.dispose();

  // 4. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.footH + L.wallThick + 0.04 * S, L.bodyD * 0.5 - L.recessDepth * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', drawerOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH + L.topCapH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_safe_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorSlab, {
    name: 'col_safe_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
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