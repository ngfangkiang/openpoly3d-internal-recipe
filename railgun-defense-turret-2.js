// Asset: railgun_defense_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal reinforced plinth + tapered pedestal -> 360-deg turret_yaw_pivot -> barrel_pitch_pivot (dual telescoping pistons + core_pivot) -> prismatic recoil_pivot twin-rail electromagnetic cannon.
// Standards: vinyl_chibi tactical proportions, >= 38 meshes, 5-tier PBR roughness ladder, zero sweep-clipping, 4-view detail.

export const meta = {
    id: 'railgun_defense_turret',
    name: 'Railgun Defense Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'recoil_barrel', 'night_beacon'],
    sceneTags: ['turret', 'railgun', 'tower_defense', 'defense', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_slate', options: ['aegis_slate', 'vanguard_olive', 'arctic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.8, step: 0.2 },
        upgradeTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasShieldAndRadar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tier-2 Aegis Railgun',
            values: { colorway: 'aegis_slate', accentColor: '', barrelLength: 2.2, upgradeTier: 2, hasShieldAndRadar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tier-1 Compact Outpost',
            values: { colorway: 'vanguard_olive', accentColor: '', barrelLength: 1.8, upgradeTier: 1, hasShieldAndRadar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tier-3 Heavy Siege Railgun',
            values: { colorway: 'arctic_white', accentColor: '', barrelLength: 2.8, upgradeTier: 3, hasShieldAndRadar: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Overcharge Mode',
            values: { colorway: 'aegis_slate', accentColor: '#00E5FF', barrelLength: 2.4, upgradeTier: 2, hasShieldAndRadar: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Long-Barrel Stripped Rig',
            values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', barrelLength: 2.6, upgradeTier: 3, hasShieldAndRadar: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['plasma_mortar_tower', 'aegis_shield_pylon', 'gatling_sentry_turret', 'orbital_radar_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_slate', 'vanguard_olive', 'arctic_white'], 'aegis_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.8, 2.8, 2.2);
    const upgradeTier = clampInt(options.upgradeTier, 1, 3, 2);
    const hasShieldAndRadar = options.hasShieldAndRadar !== undefined ? Boolean(options.hasShieldAndRadar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, upgradeTier, hasShieldAndRadar, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aegis_slate: { armor: '#4B5B6E', trim: '#2F3640', rail: '#C4D0DC', brass: '#D4A24C', stone: '#68707A', glow: '#00E5FF' },
        vanguard_olive: { armor: '#4E6248', trim: '#2E342D', rail: '#B8C2CC', brass: '#CFA049', stone: '#6F726C', glow: '#FF9E2C' },
        arctic_white: { armor: '#DCE4EC', trim: '#39424E', rail: '#A8B8C8', brass: '#D9A74E', stone: '#7C8590', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelLength,
        upgradeTier,
        hasShieldAndRadar,
        rPlinthBot: 1.66 * S,
        rPlinthTop: 1.50 * S,
        plinthH: 0.26 * S,
        pedW: 1.64 * S,
        pedD: 1.64 * S,
        pedH: 1.16 * S,
        pedTaper: 0.88,
        slewH: 0.18 * S,
        rSlew: 0.78 * S,
        yawPivotY: (0.26 + 1.16 - 0.02 + 0.16) * S,
        trunnionLocalY: 0.56 * S,
        trunnionLocalZ: 0.08 * S,
        cradleHalfW: 0.37 * S,
        breechW: 0.54 * S,
        breechH: 0.44 * S,
        breechL: 1.06 * S,
        railLen: barrelLength * S,
        railGapY: 0.115 * S,
        recoilStroke: 0.28 * S,
        rCore: 0.095 * S,
        rLens: 0.115 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const weather = roleProfile.weatheringPreset || 'subtle';

    const matStone = makeMat('mat_turret_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: weather
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines', weathering: weather
    });
    const matTrim = makeMat('mat_turret_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matRail = makeMat('mat_turret_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_turret_coil', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_turret_rubber', 'secondary_trim', {
        color: '#252A32', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matLens = makeMat('mat_turret_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_plinth) matByName.mat_turret_plinth.color.set(p.stone);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.trim);
        if (matByName.mat_turret_rail) matByName.mat_turret_rail.color.set(p.rail);
        if (matByName.mat_turret_coil) matByName.mat_turret_coil.color.set(p.brass);
        if (matByName.mat_turret_core_glow) {
            matByName.mat_turret_core_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_core_glow, g, 0.36);
            setNightEmissive(matByName.mat_turret_core_glow, g, 1.65);
        }
    });

    // ---- 1. Static Octagonal Plinth & Tapered Pedestal (animGroup) ----
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.58],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 8);
    const plinth = markNamedPart(makeMesh('turret_octagonal_plinth', plinthGeo, matStone));
    plinth.rotation.y = Math.PI / 8;
    animGroup.add(plinth);
    plinthGeo.dispose();

    const deckPlateGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthTop * 0.88, 0],
        [L.rPlinthTop * 0.85, 0.055 * S],
        [0, 0.055 * S]
    ], 8);
    const deckPlate = makeMesh('turret_base_deck_plate', deckPlateGeo, matTrim);
    deckPlate.rotation.y = Math.PI / 8;
    deckPlate.position.set(0, L.plinthH - 0.008 * S, 0);
    animGroup.add(deckPlate);
    deckPlateGeo.dispose();

    const pedBotY = L.plinthH - 0.02 * S;
    const pedTopY = pedBotY + L.pedH;
    const pedestal = markNamedPart(makeMesh(
        'turret_armored_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.08 * S, 2, smooth, L.pedTaper)),
        matArmor
    ));
    pedestal.position.set(0, pedBotY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    // Corner armored buttress ribs & grounded stabilizer feet (clamped inside plinth)
    const footPadGeo = makeRoundedBox(0.36 * S, 0.14 * S, 0.36 * S, 0.03 * S, 2, smooth);
    const rubberFootGeo = makeRoundedBox(0.40 * S, 0.05 * S, 0.40 * S, 0.015 * S, 1, 2.5);
    const cornerAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < 4; i++) {
        const ang = cornerAngles[i];
        const fx = Math.cos(ang) * (L.rPlinthBot * 0.76);
        const fz = Math.sin(ang) * (L.rPlinthBot * 0.76);
        const rFoot = makeMesh(`turret_stabilizer_pad_${i + 1}`, rubberFootGeo, matRubber);
        rFoot.position.set(fx, L.plinthH * 0.56, fz);
        rFoot.rotation.y = -ang + Math.PI * 0.25;
        const foot = makeMesh(`turret_stabilizer_foot_${i + 1}`, footPadGeo, matTrim);
        foot.position.set(fx, L.plinthH + 0.04 * S, fz);
        foot.rotation.y = -ang + Math.PI * 0.25;
        animGroup.add(rFoot, foot);

        makeStrutBetween(
            `turret_buttress_strut_${i + 1}`,
            [fx * 0.94, L.plinthH + 0.08 * S, fz * 0.94],
            [Math.cos(ang) * (L.pedW * 0.52), pedBotY + L.pedH * 0.72, Math.sin(ang) * (L.pedD * 0.52)],
            [0.075 * S, 0.055 * S],
            matTrim,
            { parent: animGroup, embed: 0.04 * S }
        );
    }
    footPadGeo.dispose();
    rubberFootGeo.dispose();

    // Front recessed maintenance hatch (proud of tapered shaft so recess & decal are never swallowed)
    const hatchH = 0.62 * S;
    const hatchD = 0.18 * S;
    const hatchCenterY = pedBotY + 0.54 * S;
    const hatchBotFrac = Math.max(0, (hatchCenterY - hatchH * 0.5 - pedBotY) / L.pedH);
    const pedWallZAtHatch = (L.pedD * 0.5) * (1 - (1 - L.pedTaper) * hatchBotFrac);
    const hatchMesh = markNamedPart(makeMesh(
        'turret_front_hatch',
        makeRecessedPanel(0.68 * S, hatchH, hatchD, 0.065 * S, 0.075 * S, 0.015 * S),
        matTrim
    ));
    hatchMesh.position.set(0, hatchCenterY, pedWallZAtHatch + 0.025 * S);
    animGroup.add(hatchMesh);

    const matHatchDecal = makeCanvasDecal('mat_turret_hatch_stencil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#1A2029', primaryColor: '#DCE4EC', accentColor: glowHex });
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(0, h * 0.80, w, h * 0.20);
        ctx2d.fillStyle = '#181C24';
        for (let sx = -w; sx < w * 1.5; sx += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h * 0.80);
            ctx2d.lineTo(sx + 26, h * 0.80);
            ctx2d.lineTo(sx + 6, h);
            ctx2d.lineTo(sx - 20, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RG-09', w * 0.5, h * 0.48, w * 0.82);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.68, w * 0.82);
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('turret_hatch_decal', hatchMesh, matHatchDecal, [0.46 * S, 0.40 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.075 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear power junction & pipe flange (back_34 detail + port_a socket)
    const rearBox = makeMesh('turret_rear_junction', makeRoundedBox(0.64 * S, 0.54 * S, 0.22 * S, 0.03 * S, 2, smooth), matTrim);
    rearBox.position.set(0, pedBotY + 0.52 * S, -(L.pedD * 0.5) - 0.03 * S);
    animGroup.add(rearBox);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.115 * S, 0.04 * S], [0.115 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    const rearPort = makeMesh('turret_power_flange', flangeGeo, matBrass);
    rearPort.rotation.x = -Math.PI * 0.5;
    rearPort.position.set(0, pedBotY + 0.46 * S, -(L.pedD * 0.5) - 0.11 * S);
    animGroup.add(rearPort);
    flangeGeo.dispose();

    // Asymmetric low-profile capacitor transformer on left plinth flank (strictly below yawPivotY - 0.25*S)
    if (L.hasShieldAndRadar) {
        const txBox = markNamedPart(makeMesh('turret_base_transformer', makeRoundedBox(0.46 * S, 0.64 * S, 0.58 * S, 0.035 * S, 2, smooth), matTrim));
        txBox.position.set(L.pedW * 0.5 + 0.16 * S, L.plinthH + 0.30 * S, -0.18 * S);
        animGroup.add(txBox);

        const txCap = makeMesh('turret_base_tx_cap', makeRoundedBox(0.50 * S, 0.08 * S, 0.62 * S, 0.02 * S, 1, 2.5), matArmor);
        txCap.position.set(L.pedW * 0.5 + 0.16 * S, L.plinthH + 0.64 * S, -0.18 * S);
        animGroup.add(txCap);

        const conduitGeo = makeTaperedTube([
            [L.pedW * 0.5 + 0.16 * S, L.plinthH + 0.62 * S, -0.18 * S],
            [L.pedW * 0.5 + 0.14 * S, L.plinthH + 0.86 * S, -0.18 * S],
            [L.pedW * 0.44, L.plinthH + 0.90 * S, -0.18 * S]
        ], 0.045 * S, 10, 8);
        animGroup.add(makeMesh('turret_base_power_conduit', conduitGeo, matRubber));
        conduitGeo.dispose();
    }

    // Slew-ring collar bearing seated on pedestal top
    const slewGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew + 0.07 * S, 0],
        [L.rSlew + 0.07 * S, L.slewH * 0.42],
        [L.rSlew, L.slewH * 0.50],
        [L.rSlew, L.slewH],
        [0, L.slewH]
    ], 18);
    const slewRing = markNamedPart(makeMesh('turret_slew_bearing', slewGeo, matTrim));
    slewRing.position.set(0, pedTopY - 0.03 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    const slewBoltGeo = makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.01 * S, 1, 2.6);
    for (let b = 0; b < 8; b++) {
        const a = (b / 8) * Math.PI * 2;
        const bolt = makeMesh(`turret_slew_bolt_${b + 1}`, slewBoltGeo, matBrass);
        bolt.position.set(Math.cos(a) * (L.rSlew + 0.025 * S), pedTopY + 0.055 * S, Math.sin(a) * (L.rSlew + 0.025 * S));
        bolt.rotation.y = -a;
        animGroup.add(bolt);
    }
    slewBoltGeo.dispose();

    // ---- 2. Rotary Turret Head (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deck = markNamedPart(makeMesh(
        'turret_rotary_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(1.32 * S, 0.26 * S, 1.54 * S, 0.06 * S, 2, smooth, 0.94)),
        matArmor
    ));
    deck.position.set(0, 0.13 * S, -0.06 * S);
    turretYaw.add(deck);

    // Twin armored U-cradle trunnion cheek walls
    const cheekPts = [
        [-0.56 * S, 0.14 * S],
        [0.44 * S, 0.14 * S],
        [0.34 * S, 0.68 * S],
        [-0.36 * S, 0.72 * S],
        [-0.58 * S, 0.44 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.18 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * (L.cradleHalfW + 0.09 * S), 0, 0);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    // Rear counterweight capacitor bustle (back_34 + top_down hero massing)
    const bustle = markNamedPart(makeMesh(
        'turret_rear_bustle',
        bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, 0.66 * S, 0.78 * S, 0.06 * S, 2, smooth, 0.92)),
        matArmor
    ));
    bustle.position.set(0, 0.50 * S, -0.68 * S);
    turretYaw.add(bustle);

    const bustleTopHatch = makeMesh('turret_bustle_top_hatch', makeRoundedBox(0.72 * S, 0.08 * S, 0.46 * S, 0.02 * S, 1, 2.5), matTrim);
    bustleTopHatch.position.set(0, 0.85 * S, -0.68 * S);
    turretYaw.add(bustleTopHatch);

    const matTopStencil = makeCanvasDecal('mat_turret_top_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222832';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAP BANK', w * 0.5, h * 0.56, w * 0.82);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.14 });
    mountSurfaceDecal('turret_top_hatch_decal', bustleTopHatch, matTopStencil, [0.46 * S, 0.30 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // Twin rear glowing capacitor charge bars (localized emissive accent)
    const chargeBarGeo = makeRoundedBox(0.14 * S, 0.36 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const bar = makeMesh(`turret_charge_bar_${sgn > 0 ? 'l' : 'r'}`, chargeBarGeo, matGlow, false);
        bar.position.set(sgn * 0.32 * S, 0.52 * S, -1.07 * S);
        turretYaw.add(bar);
    }
    chargeBarGeo.dispose();

    // Status beacon on rear-left bustle corner
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.065 * S, 0.06 * S], [0, 0.06 * S]], 10);
    const beaconBase = makeMesh('turret_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(0.42 * S, 0.81 * S, -0.92 * S);
    const beaconDome = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.42 * S, 0.89 * S, -0.92 * S);
    turretYaw.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // Tier >= 2 structural upgrades: dorsal capacitor pods + rear cooling louver fins
    if (L.upgradeTier >= 2) {
        const capPodGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.13 * S, 0.44 * S], [0.10 * S, 0.48 * S], [0, 0.48 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const pod = markNamedPart(makeMesh(`turret_capacitor_pod_${sgn > 0 ? 'l' : 'r'}`, capPodGeo, matTrim));
            pod.rotation.x = Math.PI * 0.5;
            pod.position.set(sgn * 0.56 * S, 0.78 * S, -0.86 * S);
            turretYaw.add(pod);

            const capRing = makeMesh(`turret_cap_ring_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.28 * S, 0.28 * S, 0.06 * S, 0.03 * S, 1, 2.5), matBrass);
            capRing.position.set(sgn * 0.56 * S, 0.78 * S, -0.62 * S);
            turretYaw.add(capRing);
        }
        capPodGeo.dispose();

        const louverGeo = makeRoundedBox(0.44 * S, 0.045 * S, 0.09 * S, 0.01 * S, 1, 2.6);
        for (let f = 0; f < 3; f++) {
            const fin = makeMesh(`turret_rear_louver_${f + 1}`, louverGeo, matTrim);
            fin.position.set(0, 0.36 * S + f * 0.14 * S, -1.07 * S);
            turretYaw.add(fin);
        }
        louverGeo.dispose();
    }

    // Asymmetric hero accents on turret_yaw_pivot (rotate cleanly with turret, zero sweep clip)
    if (L.hasShieldAndRadar) {
        // Left-side angled ballistic blast shield
        const shieldPlate = markNamedPart(makeMesh(
            'turret_side_blast_shield',
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.62 * S, 0.88 * S, 0.025 * S, 2, smooth)),
            matArmor
        ));
        shieldPlate.position.set(0.68 * S, 0.46 * S, 0.02 * S);
        shieldPlate.rotation.z = -0.14;
        turretYaw.add(shieldPlate);

        for (const dz of [-0.24 * S, 0.24 * S]) {
            makeStrutBetween(
                `turret_shield_bracket_${dz > 0 ? 'f' : 'b'}`,
                [L.cradleHalfW + 0.15 * S, 0.42 * S, dz],
                [0.64 * S, 0.46 * S, dz],
                0.032 * S,
                matTrim,
                { parent: turretYaw, embed: 0.03 * S }
            );
        }

        // Right-side elevated targeting radar pod + glossy optic lens + whip antenna
        const radarMount = makeMesh('turret_radar_pylon', makeRoundedBox(0.18 * S, 0.28 * S, 0.22 * S, 0.025 * S, 1, 2.5), matTrim);
        radarMount.position.set(-0.56 * S, 0.72 * S, -0.22 * S);
        const radarHousing = markNamedPart(makeMesh('turret_radar_housing', makeRoundedBox(0.32 * S, 0.28 * S, 0.36 * S, 0.04 * S, 2, smooth), matArmor));
        radarHousing.position.set(-0.62 * S, 0.94 * S, -0.18 * S);
        const opticRimGeo = makeLatheProfile([[0, 0], [L.rLens + 0.03 * S, 0], [L.rLens + 0.03 * S, 0.06 * S], [0, 0.06 * S]], 14);
        const opticRim = makeMesh('turret_optic_bezel', opticRimGeo, matBrass);
        opticRim.rotation.x = Math.PI * 0.5;
        opticRim.position.set(-0.62 * S, 0.94 * S, -0.01 * S);
        const opticGlass = makeMesh('turret_optic_lens', new THREE.SphereGeometry(L.rLens, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), matLens, false);
        opticGlass.rotation.x = Math.PI * 0.5;
        opticGlass.position.set(-0.62 * S, 0.94 * S, 0.02 * S);
        turretYaw.add(radarMount, radarHousing, opticRim, opticGlass);
        opticRimGeo.dispose();

        const antGeo = makeTaperedTube([
            [-0.68 * S, 1.04 * S, -0.30 * S],
            [-0.72 * S, 1.34 * S, -0.38 * S],
            [-0.74 * S, 1.62 * S, -0.44 * S]
        ], [0.022 * S, 0.012 * S, 0.006 * S], 8, 6);
        turretYaw.add(makeMesh('turret_comms_antenna', antGeo, matTrim));
        antGeo.dispose();
    }

    // ---- 3. Elevating Railgun Cradle (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const breech = markNamedPart(makeMesh(
        'railgun_breech_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, L.breechH, L.breechL, 0.045 * S, 2, smooth)),
        matTrim
    ));
    breech.position.set(0, 0, 0.06 * S);
    barrelPitch.add(breech);

    // Side trunnion axle caps bridging breech cleanly into cheek walls
    const trunCapGeo = makeLatheProfile([[0, -0.14 * S], [0.14 * S, -0.14 * S], [0.14 * S, 0.14 * S], [0, 0.14 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`railgun_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunCapGeo, matBrass);
        cap.rotation.z = Math.PI * 0.5;
        cap.position.set(sgn * (L.breechW * 0.5 + 0.08 * S), 0, 0);
        barrelPitch.add(cap);
    }
    trunCapGeo.dispose();

    // Standard energy core node (core_pivot) mounted on top of breech
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitch, [0, L.breechH * 0.5 + 0.08 * S, -0.08 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRodGeo = makeLatheProfile([[0, -0.26 * S], [L.rCore * 0.72, -0.26 * S], [L.rCore * 0.72, 0.26 * S], [0, 0.26 * S]], 12);
    coreRodGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('railgun_plasma_core', coreRodGeo, matGlow, false));
    coreRodGeo.dispose();

    const coreCapGeo = makeLatheProfile([[0, -0.04 * S], [L.rCore * 1.15, -0.04 * S], [L.rCore * 1.15, 0.04 * S], [0, 0.04 * S]], 12);
    coreCapGeo.rotateX(Math.PI * 0.5);
    for (const sz of [-0.24 * S, 0.24 * S]) {
        const cCap = makeMesh(`railgun_core_cap_${sz > 0 ? 'f' : 'b'}`, coreCapGeo, matBrass);
        cCap.position.set(0, 0, sz);
        corePivot.add(cCap);
    }
    coreCapGeo.dispose();

    // Coupled twin elevation telescoping hydraulic pistons (look_at_pair)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw,
            [sgn * 0.28 * S, 0.20 * S, 0.48 * S],
            barrelPitch,
            [sgn * 0.22 * S, -0.18 * S, 0.42 * S],
            [0.042 * S, 0.026 * S],
            { cylinder: matTrim, rod: matRail },
            { embed: 0.03 * S, maxStrokeRatio: 1.55 }
        );
    }

    // Tier 3 heavy gun mantlet shroud & auxiliary breech conduits
    if (L.upgradeTier >= 3) {
        const mantlet = markNamedPart(makeMesh(
            'railgun_mantlet_shroud',
            bakeConvexEdgeHighlight(makeRoundedBox(L.breechW + 0.16 * S, L.breechH + 0.14 * S, 0.56 * S, 0.04 * S, 2, smooth)),
            matArmor
        ));
        mantlet.position.set(0, 0.02 * S, 0.34 * S);
        barrelPitch.add(mantlet);

        for (const sgn of [-1, 1]) {
            const auxPipeGeo = makeTaperedTube([
                [sgn * (L.breechW * 0.48), 0.12 * S, -0.38 * S],
                [sgn * (L.breechW * 0.62), 0.08 * S, 0.02 * S],
                [sgn * (L.breechW * 0.52), 0.04 * S, 0.42 * S]
            ], 0.032 * S, 10, 8);
            barrelPitch.add(makeMesh(`railgun_breech_conduit_${sgn > 0 ? 'l' : 'r'}`, auxPipeGeo, matBrass));
            auxPipeGeo.dispose();
        }
    }

    // ---- 4. Prismatic Recoil Twin-Rail Assembly (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0.54 * S], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Twin parallel upper & lower electromagnetic accelerator rails
    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.115 * S, L.railLen, 0.022 * S, 2, smooth));
    const upperRail = markNamedPart(makeMesh('railgun_upper_rail', railBeamGeo, matRail));
    upperRail.position.set(0, L.railGapY, L.railLen * 0.5 - 0.08 * S);
    const lowerRail = markNamedPart(makeMesh('railgun_lower_rail', railBeamGeo, matRail));
    lowerRail.position.set(0, -L.railGapY, L.railLen * 0.5 - 0.08 * S);
    recoilPivot.add(upperRail, lowerRail);
    railBeamGeo.dispose();

    // Inner conductive plasma accelerator spine (localized glow inside rail channel)
    const plasmaSpineGeo = makeRoundedBox(0.055 * S, 0.068 * S, L.railLen * 0.88, 0.012 * S, 1, 2.5);
    const plasmaSpine = makeMesh('railgun_plasma_channel', plasmaSpineGeo, matGlow, false);
    plasmaSpine.position.set(0, 0, L.railLen * 0.46);
    recoilPivot.add(plasmaSpine);
    plasmaSpineGeo.dispose();

    // Side structural guide rails flanking the channel
    const guideGeo = makeRoundedBox(0.045 * S, 0.075 * S, L.railLen * 0.76, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const guide = makeMesh(`railgun_side_guide_${sgn > 0 ? 'l' : 'r'}`, guideGeo, matTrim);
        guide.position.set(sgn * 0.125 * S, 0, L.railLen * 0.38);
        recoilPivot.add(guide);
    }
    guideGeo.dispose();

    // Electromagnetic accelerator coil clamps spaced along barrel (3 / 4 / 5 by upgradeTier)
    const coilCount = 2 + L.upgradeTier;
    const coilOuter = [
        [-0.17 * S, -0.21 * S],
        [0.17 * S, -0.21 * S],
        [0.21 * S, -0.14 * S],
        [0.21 * S, 0.14 * S],
        [0.17 * S, 0.21 * S],
        [-0.17 * S, 0.21 * S],
        [-0.21 * S, 0.14 * S],
        [-0.21 * S, -0.14 * S]
    ];
    const coilHole = [
        [-0.08 * S, -0.06 * S],
        [0.08 * S, -0.06 * S],
        [0.08 * S, 0.06 * S],
        [-0.08 * S, 0.06 * S]
    ];
    const coilRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(coilOuter, 0.11 * S, 0.014 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1, holes: [coilHole]
    }));
    const coilBandGeo = makeRoundedBox(0.45 * S, 0.065 * S, 0.07 * S, 0.012 * S, 1, 2.5);
    for (let c = 0; c < coilCount; c++) {
        const frac = (c + 0.7) / (coilCount + 0.35);
        const cz = frac * (L.railLen * 0.84);
        const ring = makeMesh(`railgun_accel_coil_${c + 1}`, coilRingGeo, c % 2 === 0 ? matBrass : matTrim);
        ring.position.set(0, 0, cz);
        recoilPivot.add(ring);

        if (c % 2 === 0) {
            const band = makeMesh(`railgun_coil_clamp_${c + 1}`, coilBandGeo, matArmor);
            band.position.set(0, 0, cz);
            recoilPivot.add(band);
        }
    }
    coilRingGeo.dispose();
    coilBandGeo.dispose();

    // Chunky magnetic stabilizer muzzle emitter prongs
    const muzzleCollar = markNamedPart(makeMesh(
        'railgun_muzzle_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.38 * S, 0.22 * S, 0.03 * S, 2, smooth)),
        matTrim
    ));
    muzzleCollar.position.set(0, 0, L.railLen - 0.14 * S);
    recoilPivot.add(muzzleCollar);

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.085 * S, 0.24 * S, 0.018 * S, 1, 2.5, 0.84));
    for (const sy of [-1, 1]) {
        const prong = makeMesh(`railgun_muzzle_prong_${sy > 0 ? 'top' : 'bot'}`, prongGeo, matBrass);
        prong.position.set(0, sy * (L.railGapY + 0.01 * S), L.railLen + 0.04 * S);
        recoilPivot.add(prong);
    }
    prongGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.railLen + 0.16 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [0, pedBotY + 0.46 * S, -(L.pedD * 0.5) - 0.27 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('roof_mount', turretYaw, [0, 0.89 * S, -0.68 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, pedestal], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deck, bustle], { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([breech, upperRail, lowerRail], { name: 'col_railgun_barrel', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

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