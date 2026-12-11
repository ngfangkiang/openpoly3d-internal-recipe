// Asset: rts_defense_turret | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Armored octagonal RTS defense turret with 360-deg yaw, pitch cradle, prismatic recoil, and modular 1-3 barrels.
// Hybrid PBR (matte bunker concrete vs painted tactical armor vs machined gun steel) + localized night beacons.

export const meta = {
    id: 'rts_defense_turret',
    name: 'RTS Defense Turret',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_targeting', 'recoil_fire', 'night_beacon'],
    sceneTags: ['turret', 'defense', 'rts', 'base', 'bunker', 'autocannon', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_blue', options: ['vanguard_blue', 'iron_olive', 'crimson_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSensorAndShield: { type: 'boolean', group: 'structure', default: true },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.85, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Twin Autocannon', values: { colorway: 'vanguard_blue', accentColor: '', barrelCount: 2, hasSensorAndShield: true, pedestalHeight: 1.45, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Railgun', values: { colorway: 'iron_olive', accentColor: '', barrelCount: 1, hasSensorAndShield: false, pedestalHeight: 1.15, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Tri-Barrel Bastion', values: { colorway: 'crimson_siege', accentColor: '', barrelCount: 3, hasSensorAndShield: true, pedestalHeight: 1.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Sentinel Active', values: { colorway: 'vanguard_blue', accentColor: '#00E5FF', barrelCount: 2, hasSensorAndShield: true, pedestalHeight: 1.60, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Olive Rotary', values: { colorway: 'iron_olive', accentColor: '#FF9E2C', barrelCount: 3, hasSensorAndShield: false, pedestalHeight: 1.30, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_command_center', 'rts_radar_uplink', 'rts_power_generator', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_blue', 'iron_olive', 'crimson_siege'], 'vanguard_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 1, 3, 2);
    const hasSensorAndShield = options.hasSensorAndShield !== undefined ? Boolean(options.hasSensorAndShield) : true;
    const pedestalHeight = clamp(options.pedestalHeight, 1.15, 1.85, 1.45);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasSensorAndShield, pedestalHeight, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_blue: { armor: '#3567A8', armorTrim: '#2D3542', concrete: '#757D87', steel: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF', decalBg: '#233247' },
        iron_olive: { armor: '#4E6B4A', armorTrim: '#343A35', concrete: '#7A7E75', steel: '#B6C0C8', brass: '#CFA049', glow: '#FF9E2C', decalBg: '#2A3429' },
        crimson_siege: { armor: '#A63A43', armorTrim: '#30333B', concrete: '#6F747D', steel: '#BCC6D1', brass: '#D9A648', glow: '#FF3B6B', decalBg: '#3D2026' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.34 * S,
        rPlinth: 1.56 * S,
        shaftW: 1.48 * S,
        shaftH: pedestalHeight * S,
        shaftD: 1.48 * S,
        slewH: 0.22 * S,
        rSlew: 0.66 * S,
        yawY: (0.34 + pedestalHeight + 0.16) * S,
        headW: 1.28 * S,
        headH: 0.72 * S,
        headD: 1.42 * S,
        pitchLocalY: 0.42 * S,
        pitchLocalZ: 0.48 * S,
        recoilLocalZ: 0.24 * S,
        barrelLen: (barrelCount === 1 ? 1.46 : 1.32) * S,
        rBarrel: (barrelCount === 1 ? 0.115 : barrelCount === 2 ? 0.082 : 0.068) * S,
        rCupola: 0.32 * S,
        rDish: 0.28 * S,
        recoilStroke: 0.24 * S
    });

    const matConcrete = makeMat('mat_turret_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.armorTrim, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matOptic = makeMat('mat_turret_optic', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.10
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.armorTrim);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.concrete);
        if (matByName.mat_turret_steel) matByName.mat_turret_steel.color.set(p.steel);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.28);
            setNightEmissive(matByName.mat_turret_glow, g, 1.50);
        }
    });

    // ---- 1. Stepped Octagonal Bunker Plinth & Stabilizer Buttresses ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.52],
        [L.rPlinth * 0.90, L.plinthH * 0.58],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('turret_bunker_plinth', plinthGeo, matConcrete));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const deckPlateGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.78, 0],
        [L.rPlinth * 0.74, 0.06 * S],
        [0, 0.06 * S]
    ], 8);
    const deckPlate = makeMesh('turret_plinth_deck_plate', deckPlateGeo, matTrim);
    deckPlate.position.set(0, L.plinthH - 0.01 * S, 0);
    deckPlate.rotation.y = Math.PI / 8;
    animGroup.add(deckPlate);
    deckPlateGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.54 * S, 0.52 * S, 0.04 * S, 2, 2.4, 0.78));
    const footPadGeo = makeRoundedBox(0.38 * S, 0.12 * S, 0.42 * S, 0.025 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const dist = 0.88 * S;
        const b = makeMesh(`turret_buttress_${i + 1}`, buttressGeo, matConcrete);
        b.position.set(Math.sin(ang) * dist, L.plinthH + 0.22 * S, Math.cos(ang) * dist);
        b.rotation.y = ang;
        animGroup.add(b);

        const pad = makeMesh(`turret_anchor_pad_${i + 1}`, footPadGeo, matTrim);
        pad.position.set(Math.sin(ang) * (L.rPlinth * 0.74), L.plinthH * 0.56, Math.cos(ang) * (L.rPlinth * 0.74));
        pad.rotation.y = ang;
        animGroup.add(pad);
    }
    buttressGeo.dispose();
    footPadGeo.dispose();

    // ---- 2. Tapered Armored Pedestal Shaft & Recessed Service Hatch ----
    const shaftBaseY = L.plinthH + 0.02 * S;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.09 * S, 2, 2.45, 0.86));
    const shaftMesh = markNamedPart(makeMesh('turret_pedestal_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const ribGeo = makeRoundedBox(0.16 * S, L.shaftH * 0.86, 0.16 * S, 0.03 * S, 1, 2.5, 0.88);
    for (const [ri, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const rib = makeMesh(`turret_shaft_rib_${ri}`, ribGeo, matTrim);
        rib.position.set(sx * (L.shaftW * 0.44), shaftBaseY + L.shaftH * 0.46, sz * (L.shaftD * 0.44));
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const hatchMesh = markNamedPart(makeMesh(
        'turret_service_hatch',
        makeRecessedPanel(0.68 * S, 0.70 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.016 * S),
        matTrim
    ));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.015 * S, [0, -L.shaftH * 0.12, 0], animGroup);

    const matStencil = makeCanvasDecal('mat_turret_hatch_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.decalBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#E6B84C';
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 84);
            ctx2d.lineTo(sx + 28, h - 84);
            ctx2d.lineTo(sx + 6, h - 28);
            ctx2d.lineTo(sx - 22, h - 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DEF-04', w * 0.5, h * 0.36, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.fillText('AUTO-TURRET', w * 0.5, h * 0.62, w - 80);
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55
    });
    mountSurfaceDecal('turret_hatch_decal', hatchMesh, matStencil, [0.46 * S, 0.48 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const louverGeo = makeRoundedBox(0.76 * S, 0.09 * S, 0.12 * S, 0.02 * S, 1, 2.5);
    for (let li = 0; li < 3; li++) {
        const ly = shaftBaseY + 0.34 * S + li * 0.22 * S;
        const tH = (ly - shaftBaseY) / L.shaftH;
        const zRear = -(L.shaftD * 0.5 * (1 - 0.14 * tH) + 0.02 * S);
        const louver = makeMesh(`turret_rear_louver_${li + 1}`, louverGeo, matTrim);
        louver.position.set(0, ly, zRear);
        louver.rotation.x = 0.22;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.46 * S, 0.72 * S, 0.025 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const skirt = makeMesh(`turret_side_skirt_${sgn > 0 ? 'l' : 'r'}`, skirtGeo, matArmor);
        skirt.position.set(sgn * (L.shaftW * 0.49), shaftBaseY + 0.36 * S, 0);
        animGroup.add(skirt);
    }
    skirtGeo.dispose();

    // Low-profile asymmetric power transformer & conduits on -X (strictly below yawY - 0.20*S)
    const intakeFlangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.11 * S, 0.04 * S], [0.11 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    const intakePort = makeMesh('turret_power_port', intakeFlangeGeo, matSteel);
    intakePort.rotation.z = -Math.PI * 0.5;
    intakePort.position.set(L.shaftW * 0.48, shaftBaseY + 0.34 * S, -0.34 * S);
    animGroup.add(intakePort);
    intakeFlangeGeo.dispose();

    if (hasSensorAndShield) {
        const transBox = markNamedPart(makeMesh('turret_base_transformer', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.44 * S, 0.46 * S, 0.03 * S, 2, 2.45)), matTrim));
        transBox.position.set(-(L.shaftW * 0.5 + 0.16 * S), L.plinthH + 0.24 * S, -0.18 * S);
        animGroup.add(transBox);

        const transCap = makeMesh('turret_transformer_indicator', makeRoundedBox(0.10 * S, 0.05 * S, 0.22 * S, 0.012 * S, 1, 2.5), matGlow, false);
        transCap.position.set(-(L.shaftW * 0.5 + 0.16 * S), L.plinthH + 0.47 * S, -0.18 * S);
        animGroup.add(transCap);

        const conduitGeo = makeTaperedTube([
            [-(L.shaftW * 0.5 + 0.16 * S), L.plinthH + 0.42 * S, -0.06 * S],
            [-(L.shaftW * 0.5 + 0.16 * S), L.plinthH + 0.64 * S, -0.06 * S],
            [-(L.shaftW * 0.42), L.plinthH + 0.72 * S, -0.06 * S]
        ], 0.036 * S, 10, 8);
        animGroup.add(makeMesh('turret_power_conduit', conduitGeo, matBrass));
        conduitGeo.dispose();
    }

    // ---- 3. Slewing Ring Bearing Collar ----
    const slewBaseY = shaftBaseY + L.shaftH - 0.04 * S;
    const slewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSlew * 1.08, 0],
        [L.rSlew * 1.08, 0.07 * S],
        [L.rSlew * 0.94, 0.09 * S],
        [L.rSlew * 0.94, L.slewH],
        [0, L.slewH]
    ], 16));
    const slewRing = markNamedPart(makeMesh('turret_slewing_ring', slewGeo, matTrim));
    slewRing.position.set(0, slewBaseY, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    const boltGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.012 * S, 1, 2.5);
    for (let bi = 0; bi < 8; bi++) {
        const a = (bi / 8) * Math.PI * 2;
        const bolt = makeMesh(`turret_slew_bolt_${bi + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(a) * (L.rSlew * 1.01), slewBaseY + 0.075 * S, Math.sin(a) * (L.rSlew * 1.01));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // ---- 4. Articulated Turret Head (`turret_yaw_pivot`) ----
    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const yawCollarGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rSlew * 0.90, -0.04 * S],
        [L.rSlew * 0.86, 0.14 * S],
        [0, 0.14 * S]
    ], 16);
    yawPivot.add(makeMesh('turret_yaw_turntable', yawCollarGeo, matSteel));
    yawCollarGeo.dispose();

    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.09 * S, 2, 2.4, 0.88));
    const headMesh = markNamedPart(makeMesh('turret_armored_housing', headGeo, matArmor));
    headMesh.position.set(0, L.headH * 0.5 + 0.08 * S, -0.10 * S);
    yawPivot.add(headMesh);
    headGeo.dispose();

    const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.82, 0.14 * S, L.headD * 0.78, 0.04 * S, 2, 2.45, 0.90));
    const roofCap = makeMesh('turret_roof_carapace', roofCapGeo, matTrim);
    roofCap.position.set(0, L.headH + 0.12 * S, -0.14 * S);
    yawPivot.add(roofCap);
    roofCapGeo.dispose();

    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.84, L.headH * 0.68, 0.44 * S, 0.05 * S, 2, 2.45));
    const bustleMesh = markNamedPart(makeMesh('turret_ammo_bustle', bustleGeo, matTrim));
    bustleMesh.position.set(0, L.headH * 0.56 + 0.08 * S, -(L.headD * 0.5 + 0.22 * S));
    yawPivot.add(bustleMesh);
    bustleGeo.dispose();

    const bustleStripGeo = makeRoundedBox(L.headW * 0.54, 0.08 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    const bustleGlow = makeMesh('turret_rear_status_bar', bustleStripGeo, matGlow, false);
    bustleGlow.position.set(0, L.headH * 0.62 + 0.08 * S, -(L.headD * 0.5 + 0.43 * S));
    yawPivot.add(bustleGlow);
    bustleStripGeo.dispose();

    // Top cupola hatch + circular faction emblem decal
    const cupolaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCupola, 0],
        [L.rCupola, 0.06 * S],
        [L.rCupola * 0.86, 0.11 * S],
        [0, 0.11 * S]
    ], 16));
    const cupolaMesh = markNamedPart(makeMesh('turret_top_cupola', cupolaGeo, matSteel));
    cupolaMesh.position.set(-0.14 * S, L.headH + 0.17 * S, -0.18 * S);
    yawPivot.add(cupolaMesh);
    cupolaGeo.dispose();

    const matEmblem = makeCanvasDecal('mat_turret_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.decalBg;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.56);
        ctx2d.lineTo(w * 0.5, h * 0.46);
        ctx2d.lineTo(w * 0.28, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.74, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.90
    });
    mountSurfaceDecal('turret_cupola_emblem', cupolaMesh, matEmblem, [L.rCupola * 1.48, L.rCupola * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: yawPivot
    });

    // Twin front cheek trunnion mounts + side faction light strips
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.48 * S, 0.54 * S, 0.035 * S, 2, 2.45));
    const pinGeo = makeLatheProfile([[0, -0.06 * S], [0.09 * S, -0.06 * S], [0.09 * S, 0.06 * S], [0, 0.06 * S]], 12);
    pinGeo.rotateZ(Math.PI * 0.5);
    const sideStripGeo = makeRoundedBox(0.04 * S, 0.07 * S, 0.56 * S, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_trunnion_cheek_${tag}`, cheekGeo, matTrim);
        cheek.position.set(sgn * 0.46 * S, L.pitchLocalY, L.pitchLocalZ - 0.06 * S);
        yawPivot.add(cheek);

        const pin = makeMesh(`turret_trunnion_pin_${tag}`, pinGeo, matBrass);
        pin.position.set(sgn * 0.54 * S, L.pitchLocalY, L.pitchLocalZ);
        yawPivot.add(pin);

        const strip = makeMesh(`turret_side_light_${tag}`, sideStripGeo, matGlow, false);
        strip.position.set(sgn * (L.headW * 0.48), L.headH * 0.64 + 0.08 * S, -0.14 * S);
        yawPivot.add(strip);
    }
    cheekGeo.dispose();
    pinGeo.dispose();
    sideStripGeo.dispose();

    // Rear-left status beacon mast
    const beaconStemGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.05 * S, 0.16 * S], [0, 0.16 * S]], 10);
    const beaconStem = makeMesh('turret_beacon_stem', beaconStemGeo, matTrim);
    beaconStem.position.set(0.34 * S, L.headH + 0.17 * S, -0.54 * S);
    const beaconBulb = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.072 * S, 12, 10), matGlow, false);
    beaconBulb.position.set(0.34 * S, L.headH + 0.37 * S, -0.54 * S);
    yawPivot.add(beaconStem, beaconBulb);
    beaconStemGeo.dispose();

    // Optional asymmetric targeting radar pod + cheek armor shields (parented to yawPivot -> zero sweep clip!)
    if (hasSensorAndShield) {
        const podArm = makeMesh('turret_radar_mast', makeRoundedBox(0.14 * S, 0.34 * S, 0.14 * S, 0.025 * S, 1, 2.5), matTrim);
        podArm.position.set(0.42 * S, L.headH + 0.28 * S, 0.10 * S);
        yawPivot.add(podArm);

        const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rDish * 0.35, 0.01 * S], [L.rDish, 0.10 * S],
            [L.rDish * 0.96, 0.14 * S], [L.rDish * 0.32, 0.05 * S], [0, 0.04 * S]
        ], 16));
        dishGeo.rotateX(Math.PI * 0.5);
        const radarDish = markNamedPart(makeMesh('turret_targeting_radar', dishGeo, matSteel));
        radarDish.position.set(0.42 * S, L.headH + 0.46 * S, 0.16 * S);
        radarDish.rotation.x = -0.18;
        radarDish.rotation.y = 0.20;
        yawPivot.add(radarDish);
        dishGeo.dispose();

        const feedHorn = makeMesh('turret_radar_feed', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
        feedHorn.position.set(0.45 * S, L.headH + 0.48 * S, 0.30 * S);
        yawPivot.add(feedHorn);

        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.54 * S, 0.68 * S, 0.03 * S, 2, 2.45));
        for (const sgn of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`turret_cheek_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            shield.position.set(sgn * (L.headW * 0.5 + 0.07 * S), L.headH * 0.48 + 0.08 * S, 0.18 * S);
            shield.rotation.y = sgn * 0.16;
            yawPivot.add(shield);
            makeStrutBetween(
                `turret_shield_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.headW * 0.44), L.headH * 0.48 + 0.08 * S, 0.12 * S],
                [sgn * (L.headW * 0.5 + 0.05 * S), L.headH * 0.48 + 0.08 * S, 0.18 * S],
                0.04 * S, matTrim, { parent: yawPivot, embed: 0.02 * S }
            );
        }
        shieldGeo.dispose();
    }

    // ---- 5. Elevation Cradle (`barrel_pitch_pivot`) & Prismatic Recoil (`recoil_pivot`) ----
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', yawPivot, [0, L.pitchLocalY, L.pitchLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const mantletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.42 * S, 0.46 * S, 0.05 * S, 2, 2.45));
    const mantlet = markNamedPart(makeMesh('turret_gun_mantlet', mantletGeo, matArmor));
    mantlet.position.set(0, 0, 0.04 * S);
    pitchPivot.add(mantlet);
    mantletGeo.dispose();

    const opticHousing = makeMesh('turret_rangefinder_housing', makeRoundedBox(0.24 * S, 0.16 * S, 0.22 * S, 0.025 * S, 1, 2.5), matTrim);
    opticHousing.position.set(-0.22 * S, 0.26 * S, 0.08 * S);
    const opticLensGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.06 * S, 0.04 * S], [0, 0.05 * S]], 12);
    opticLensGeo.rotateX(Math.PI * 0.5);
    const opticLens = makeMesh('turret_rangefinder_lens', opticLensGeo, matOptic);
    opticLens.position.set(-0.22 * S, 0.26 * S, 0.18 * S);
    pitchPivot.add(opticHousing, opticLens);
    opticLensGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', pitchPivot, [0, 0, L.recoilLocalZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, -1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const breechGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.32 * S, 0.035 * S, 2, 2.5));
    const breechBlock = makeMesh('turret_breech_block', breechGeo, matTrim);
    breechBlock.position.set(0, 0, 0.04 * S);
    recoilPivot.add(breechBlock);
    breechGeo.dispose();

    const rB = L.rBarrel;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rB * 1.38, 0],
        [rB * 1.38, L.barrelLen * 0.28],
        [rB * 1.08, L.barrelLen * 0.32],
        [rB * 0.94, L.barrelLen * 0.84],
        [rB * 1.24, L.barrelLen * 0.87],
        [rB * 1.24, L.barrelLen],
        [rB * 0.72, L.barrelLen],
        [rB * 0.72, L.barrelLen * 0.92],
        [0, L.barrelLen * 0.92]
    ], 14));
    barrelGeo.rotateX(Math.PI * 0.5);

    const coilGeo = new THREE.TorusGeometry(rB * 1.08, 0.022 * S, 8, 16);
    const barrelOffsets = [];
    if (barrelCount === 1) {
        barrelOffsets.push([0, 0]);
    } else if (barrelCount === 2) {
        barrelOffsets.push([-0.16 * S, 0], [0.16 * S, 0]);
    } else {
        const ringR = 0.135 * S;
        for (let b = 0; b < 3; b++) {
            const ang = Math.PI * 0.5 + b * ((Math.PI * 2) / 3);
            barrelOffsets.push([Math.cos(ang) * ringR, Math.sin(ang) * ringR]);
        }
    }

    for (let bi = 0; bi < barrelOffsets.length; bi++) {
        const [bx, by] = barrelOffsets[bi];
        const bMesh = markNamedPart(makeMesh(`turret_barrel_${bi + 1}`, barrelGeo, matSteel));
        bMesh.position.set(bx, by, 0.10 * S);
        recoilPivot.add(bMesh);

        const coil = makeMesh(`turret_muzzle_coil_${bi + 1}`, coilGeo, matGlow, false);
        coil.position.set(bx, by, 0.10 * S + L.barrelLen * 0.78);
        recoilPivot.add(coil);
    }
    barrelGeo.dispose();
    coilGeo.dispose();

    if (barrelCount === 1) {
        const railGeo = makeRoundedBox(0.055 * S, 0.10 * S, L.barrelLen * 0.72, 0.012 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`turret_rail_guide_${sgn > 0 ? 'l' : 'r'}`, railGeo, matTrim);
            rail.position.set(sgn * (rB * 1.48), 0, 0.12 * S + L.barrelLen * 0.40);
            recoilPivot.add(rail);
        }
        railGeo.dispose();
    } else if (barrelCount === 2) {
        const clampGeo = makeRoundedBox(0.48 * S, 0.20 * S, 0.14 * S, 0.025 * S, 1, 2.5);
        const clampBar = makeMesh('turret_twin_barrel_clamp', clampGeo, matBrass);
        clampBar.position.set(0, 0, 0.10 * S + L.barrelLen * 0.56);
        recoilPivot.add(clampBar);
        clampGeo.dispose();
    } else {
        const triClampGeo = makeLatheProfile([[0, -0.07 * S], [0.22 * S, -0.07 * S], [0.22 * S, 0.07 * S], [0, 0.07 * S]], 6);
        triClampGeo.rotateX(Math.PI * 0.5);
        const triClamp = makeMesh('turret_tri_barrel_clamp', triClampGeo, matBrass);
        triClamp.position.set(0, 0, 0.10 * S + L.barrelLen * 0.56);
        recoilPivot.add(triClamp);
        triClampGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.10 * S + L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', yawPivot, [-0.14 * S, L.headH + 0.28 * S, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [L.shaftW * 0.48 + 0.16 * S, shaftBaseY + 0.34 * S, -0.34 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, shaftMesh, slewRing], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([headMesh, bustleMesh], { name: 'col_turret_head', type: 'box', parentNode: yawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrels', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}