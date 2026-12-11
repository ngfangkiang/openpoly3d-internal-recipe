// Asset: psychic_sensor_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS Psychic Sensor Tower with 360-deg rotary psi-array, counter-rotating gyro-rings, and levitating crystal core.
// Rig: rotary_mechanism (turret_yaw_pivot -> ring_outer_pivot, ring_inner_pivot, float_pivot -> core_pivot).

export const meta = {
    id: 'psychic_sensor_tower',
    name: 'Psychic Sensor Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'energy_core', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower', 'sensor', 'psychic', 'scifi', 'rts', 'defense', 'radar', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_ivory', options: ['aegis_ivory', 'obsidian_psi', 'cobalt_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.8, min: 4.8, max: 6.8, step: 0.5 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasAuxRelay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Psi Spire', values: { colorway: 'aegis_ivory', accentColor: '', towerHeight: 5.8, finCount: 3, hasAuxRelay: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Sensor', values: { colorway: 'aegis_ivory', accentColor: '', towerHeight: 4.8, finCount: 3, hasAuxRelay: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Vanguard Array', values: { colorway: 'cobalt_vanguard', accentColor: '', towerHeight: 6.8, finCount: 4, hasAuxRelay: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Overdrive', values: { colorway: 'obsidian_psi', accentColor: '#00E5FF', towerHeight: 5.8, finCount: 4, hasAuxRelay: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Quad-Fin Crimson Relay', values: { colorway: 'cobalt_vanguard', accentColor: '#FF3B6B', towerHeight: 6.3, finCount: 4, hasAuxRelay: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plasma_defense_turret', 'command_radar_bunker', 'psionic_power_pylon', 'orbital_uplink_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_ivory', 'obsidian_psi', 'cobalt_vanguard'], 'aegis_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.8, 6.8, 5.8);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasAuxRelay = options.hasAuxRelay !== undefined ? Boolean(options.hasAuxRelay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, finCount, hasAuxRelay, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aegis_ivory: { armor: '#E8ECF2', trim: '#3D4858', stone: '#68717D', metal: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF', glass: '#8FD3F4' },
        obsidian_psi: { armor: '#383F4E', trim: '#232833', stone: '#4B525E', metal: '#8F9CAE', brass: '#C98F42', glow: '#B24BFF', glass: '#A78BFA' },
        cobalt_vanguard: { armor: '#2F6FD6', trim: '#2B3545', stone: '#66707C', metal: '#C4D0DC', brass: '#E0AE4E', glow: '#00E5FF', glass: '#7DD3FC' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = towerHeight * S;
    const plinthH = 0.28 * S;
    const collarH = 0.26 * S;
    const shaftBotY = plinthH + collarH - 0.04 * S;
    const shaftH = totalH * 0.44;
    const neckH = 0.34 * S;
    const yawPivotY = shaftBotY + shaftH + neckH - 0.04 * S;
    const crownBaseH = 0.42 * S;
    const coreLocalY = 1.24 * S;
    const crownTopLocalY = 2.38 * S;

    const L = strictLayout({
        S,
        totalH,
        rPlinth: 1.68 * S,
        plinthH,
        rCollar: 1.32 * S,
        collarH,
        shaftBotY,
        shaftW: 1.62 * S,
        shaftD: 1.62 * S,
        shaftH,
        shaftTaper: 0.76,
        neckH,
        rNeck: 0.72 * S,
        yawPivotY,
        crownBaseH,
        rCrown: 0.88 * S,
        coreLocalY,
        rCore: 0.27 * S,
        rRingInner: 0.46 * S,
        rRingOuter: 0.65 * S,
        rPylonMount: 0.76 * S,
        rPylonClear: 0.86 * S,
        pylonH: 1.98 * S,
        crownTopLocalY,
        muzzleLocalZ: 0.96 * S,
        finCount,
        hasAuxRelay
    });

    const matStone = makeMat('mat_psi_base_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_psi_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_psi_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78
    });
    const matMetal = makeMat('mat_psi_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_psi_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRingOuter = makeMat('mat_psi_ring_outer', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRingInner = makeMat('mat_psi_ring_inner', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_psi_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matPsiCore = makeMat('mat_psi_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matPsiCore, { pulseHz: 0.85, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_psi_base_stone) matByName.mat_psi_base_stone.color.set(p.stone);
        if (matByName.mat_psi_armor) matByName.mat_psi_armor.color.set(p.armor);
        if (matByName.mat_psi_trim) matByName.mat_psi_trim.color.set(p.trim);
        if (matByName.mat_psi_metal) matByName.mat_psi_metal.color.set(p.metal);
        if (matByName.mat_psi_brass) matByName.mat_psi_brass.color.set(p.brass);
        if (matByName.mat_psi_ring_outer) matByName.mat_psi_ring_outer.color.set(p.brass);
        if (matByName.mat_psi_ring_inner) matByName.mat_psi_ring_inner.color.set(p.metal);
        if (matByName.mat_psi_glass) matByName.mat_psi_glass.color.set(p.glass);
        if (matByName.mat_psi_core) {
            matByName.mat_psi_core.color.set(g);
            setDayEmissive(matByName.mat_psi_core, g, 0.42);
            setNightEmissive(matByName.mat_psi_core, g, 1.55);
        }
    });

    // ---- 1. Stepped Octagonal Plinth & Ground Anchors ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth * 0.93, L.plinthH], [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('tower_plinth_base', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rCollar, L.plinthH - 0.02 * S],
        [L.rCollar * 0.96, L.plinthH + L.collarH * 0.78],
        [L.rCollar * 0.88, L.plinthH + L.collarH], [0, L.plinthH + L.collarH]
    ], 8));
    const collarMesh = markNamedPart(makeMesh('tower_base_collar', collarGeo, matTrim));
    collarMesh.rotation.y = Math.PI / 8;
    animGroup.add(collarMesh);

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.24 * S, 0.04 * S, 2, 2.4, 0.84));
    const bollardCapGeo = makeRoundedBox(0.14 * S, 0.06 * S, 0.14 * S, 0.02 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const rBol = L.rPlinth * 0.78;
        const bx = Math.cos(ang) * rBol;
        const bz = Math.sin(ang) * rBol;
        const bol = makeMesh(`plinth_bollard_${i + 1}`, bollardGeo, matTrim);
        bol.position.set(bx, L.plinthH + 0.12 * S, bz);
        bol.rotation.y = -ang;
        const cap = makeMesh(`plinth_bollard_light_${i + 1}`, bollardCapGeo, matPsiCore, false);
        cap.position.set(bx, L.plinthH + 0.28 * S, bz);
        cap.rotation.y = -ang;
        animGroup.add(bol, cap);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // ---- 2. Tapered Armored Pylon Shaft & Structural Buttresses ----
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.45, L.shaftTaper));
    const shaftMesh = markNamedPart(makeMesh('tower_main_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const buttressPts = [
        [0, 0], [0.44 * S, 0], [0.36 * S, L.shaftH * 0.32],
        [0.18 * S, L.shaftH * 0.82], [0, L.shaftH * 0.88]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.22 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.03 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const bGroup = makeOffsetGroup(animGroup, `shaft_buttress_grp_${i + 1}`, { rot: [0, ang, 0], pos: [0, L.shaftBotY - 0.02 * S, 0] });
        const bMesh = makeMesh(`shaft_buttress_${i + 1}`, buttressGeo, matTrim);
        bMesh.position.set(L.shaftW * 0.42, 0, 0);
        bGroup.add(bMesh);
    }
    buttressGeo.dispose();

    // Upper neck collar & slew bearing housing
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rNeck * 1.12, 0], [L.rNeck * 1.06, L.neckH * 0.45],
        [L.rNeck * 0.94, L.neckH * 0.55], [L.rNeck * 0.94, L.neckH * 0.88],
        [L.rNeck * 1.02, L.neckH], [0, L.neckH]
    ], 16));
    const neckMesh = markNamedPart(makeMesh('tower_slew_neck', neckGeo, matTrim));
    neckMesh.position.set(0, L.shaftBotY + L.shaftH - 0.04 * S, 0);
    animGroup.add(neckMesh);

    const slewRingGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.08, 0], [L.rNeck * 1.08, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const slewRing = makeMesh('tower_slew_bearing_ring', slewRingGeo, matMetal);
    slewRing.position.set(0, L.yawPivotY - 0.06 * S, 0);
    animGroup.add(slewRing);

    // ---- 3. Front Recessed Telemetry Hatch (+Z) & Rear Cooling Manifold (-Z) ----
    const hatchH = 0.92 * S;
    const hatchW = 0.72 * S;
    const hatchD = 0.24 * S;
    const hatchRecess = 0.14 * S;
    const hatchBotY = L.shaftBotY + 0.18 * S;
    const hatchCenterY = hatchBotY + hatchH * 0.5;
    const taperAtHatchBot = 1 - (1 - L.shaftTaper) * ((hatchBotY - L.shaftBotY) / L.shaftH);
    const zShaftFrontAtHatch = L.shaftD * 0.5 * taperAtHatchBot;
    const hatchCenterZ = zShaftFrontAtHatch + hatchRecess - hatchD * 0.5 + 0.04 * S;

    const hatchMesh = markNamedPart(makeMesh(
        'tower_front_hatch',
        makeRecessedPanel(hatchW, hatchH, hatchD, 0.08 * S, hatchRecess, 0.018 * S),
        matTrim
    ));
    hatchMesh.position.set(0, hatchCenterY, hatchCenterZ);
    animGroup.add(hatchMesh);

    const telemetryMat = makeCanvasDecal('mat_psi_telemetry_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: '#16202C', primaryColor: '#3D5A80', accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.42);
        ctx2d.lineTo(w * 0.68, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8F4FF';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI-SCAN 04', w * 0.5, h * 0.84, w * 0.84);
    }, {
        width: 512, height: 512, roughness: 0.26, metalness: 0.12,
        transparent: false, emissive: glowHex, emissiveIntensity: 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('psi_hatch_telemetry', hatchMesh, telemetryMat, [hatchW * 0.70, hatchH * 0.72], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Rear cooling vent alcove & twin energy conduits (-Z for back_34 richness)
    const rearVentMesh = markNamedPart(makeMesh(
        'tower_rear_vent_bay',
        makeRecessedPanel(0.76 * S, 0.84 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.016 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearVentMesh.position.set(0, L.shaftBotY + L.shaftH * 0.48, -(zShaftFrontAtHatch + 0.02 * S));
    animGroup.add(rearVentMesh);

    const louverGeo = makeRoundedBox(0.56 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.4);
    for (let lv = 0; lv < 4; lv++) {
        const louver = makeMesh(`rear_vent_louver_${lv + 1}`, louverGeo, matMetal);
        louver.position.set(0, L.shaftBotY + L.shaftH * 0.48 - 0.21 * S + lv * 0.14 * S, -(zShaftFrontAtHatch + 0.05 * S));
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    for (const sgn of [-1, 1]) {
        const pipePts = [
            [sgn * 0.48 * S, L.plinthH + 0.08 * S, -(L.shaftD * 0.56)],
            [sgn * 0.48 * S, L.shaftBotY + L.shaftH * 0.38, -(L.shaftD * 0.52)],
            [sgn * 0.44 * S, L.shaftBotY + L.shaftH * 0.86, -(L.shaftD * 0.42)],
            [sgn * 0.36 * S, L.yawPivotY - 0.16 * S, -(L.rNeck * 0.86)]
        ];
        const pipeMesh = makeMesh(`rear_conduit_pipe_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, 0.048 * S, 16, 8), matMetal);
        animGroup.add(pipeMesh);
    }

    // ---- 4. Optional Asymmetric Auxiliary Relay Pod (Strictly Clamped Inside Plinth & Below Turret Sweep) ----
    if (L.hasAuxRelay) {
        const relX = 0.96 * S;
        const relZ = -0.36 * S;
        const relH = 0.74 * S;
        const relayCabinet = markNamedPart(makeMesh(
            'aux_relay_cabinet',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, relH, 0.64 * S, 0.05 * S, 2, 2.4, 0.92)),
            matArmor
        ));
        relayCabinet.position.set(relX, L.plinthH + relH * 0.5 - 0.02 * S, relZ);
        animGroup.add(relayCabinet);

        const relayCap = makeMesh('aux_relay_cap', makeRoundedBox(0.60 * S, 0.10 * S, 0.68 * S, 0.03 * S, 2, 2.4), matTrim);
        relayCap.position.set(relX, L.plinthH + relH + 0.02 * S, relZ);
        animGroup.add(relayCap);

        const relayBeacon = makeMesh('aux_relay_status_bar', makeRoundedBox(0.06 * S, 0.36 * S, 0.16 * S, 0.015 * S, 1, 2.4), matPsiCore, false);
        relayBeacon.position.set(relX + 0.28 * S, L.plinthH + relH * 0.55, relZ);
        animGroup.add(relayBeacon);

        // Low-profile side transceiver mast strictly below yawPivotY - 0.30*S
        const mastTopY = Math.min(L.plinthH + relH + 0.68 * S, L.yawPivotY - 0.35 * S);
        makeStrutBetween('aux_relay_mast', [relX + 0.10 * S, L.plinthH + relH, relZ - 0.14 * S], [relX + 0.14 * S, mastTopY, relZ - 0.18 * S], [0.042 * S, 0.024 * S], matMetal, { parent: animGroup, embed: 0.03 * S });
        const mastTip = makeMesh('aux_relay_mast_tip', makeLatheProfile([[0, 0], [0.06 * S, 0.04 * S], [0.04 * S, 0.12 * S], [0, 0.15 * S]], 10), matBrass);
        mastTip.position.set(relX + 0.14 * S, mastTopY - 0.02 * S, relZ - 0.18 * S);
        animGroup.add(mastTip);

        const bridgePts = [
            [relX - 0.22 * S, L.plinthH + relH * 0.62, relZ],
            [L.shaftW * 0.52, L.plinthH + relH * 0.68, relZ * 0.6],
            [L.shaftW * 0.36, L.plinthH + relH * 0.72, relZ * 0.4]
        ];
        const bridgeConduit = makeMesh('aux_relay_conduit', makeTaperedTube(bridgePts, 0.058 * S, 12, 8), matTrim);
        animGroup.add(bridgeConduit);
    }

    // ---- 5. 360-Deg Rotating Psychic Sensor Turret Assembly ----
    const turretYaw = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4.5, spinAxis: 'y' }
    });
    markNamedPart(turretYaw);

    const crownDeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.02 * S], [L.rCrown * 0.96, -0.02 * S],
        [L.rCrown * 1.06, L.crownBaseH * 0.35],
        [L.rCrown * 1.02, L.crownBaseH * 0.78],
        [L.rCrown * 0.84, L.crownBaseH], [0, L.crownBaseH]
    ], 12));
    const crownDeck = markNamedPart(makeMesh('turret_crown_deck', crownDeckGeo, matArmor));
    turretYaw.add(crownDeck);

    const emitterWellGeo = makeLatheProfile([
        [0, L.crownBaseH - 0.02 * S], [0.44 * S, L.crownBaseH - 0.02 * S],
        [0.36 * S, L.crownBaseH + 0.18 * S], [0, L.crownBaseH + 0.18 * S]
    ], 14);
    const emitterWell = makeMesh('turret_emitter_well', emitterWellGeo, matTrim);
    turretYaw.add(emitterWell);

    const wellGlowGeo = makeLatheProfile([
        [0, L.crownBaseH + 0.15 * S], [0.24 * S, L.crownBaseH + 0.15 * S],
        [0.20 * S, L.crownBaseH + 0.22 * S], [0, L.crownBaseH + 0.22 * S]
    ], 12);
    const wellGlow = makeMesh('turret_emitter_lens', wellGlowGeo, matPsiCore, false);
    turretYaw.add(wellGlow);

    // Front directional psi-sensor visor hood (+Z) for unmistakable forward reading
    const visorHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.44 * S, 0.48 * S, 0.06 * S, 2, 2.4, 0.86));
    const visorHood = markNamedPart(makeMesh('turret_sensor_visor', visorHoodGeo, matTrim));
    visorHood.position.set(0, L.crownBaseH * 0.58, L.rCrown * 0.76);
    turretYaw.add(visorHood);

    const visorLensGeo = makeRoundedBox(0.54 * S, 0.20 * S, 0.12 * S, 0.03 * S, 2, 2.4);
    const visorLens = makeMesh('turret_sensor_eye', visorLensGeo, matPsiCore, false);
    visorLens.position.set(0, L.crownBaseH * 0.58, L.rCrown * 0.76 + 0.21 * S);
    turretYaw.add(visorLens);

    // Rear counterweight battery pack (-Z on turretYaw)
    const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.40 * S, 0.42 * S, 0.05 * S, 2, 2.4));
    const rearPack = makeMesh('turret_rear_capacitor', rearPackGeo, matTrim);
    rearPack.position.set(0, L.crownBaseH * 0.56, -L.rCrown * 0.78);
    turretYaw.add(rearPack);

    // Radial Psionic Focus Pylons / Prongs (3 or 4 via finCount)
    const pylonProfilePts = [
        [0, 0], [0.26 * S, 0], [0.34 * S, L.pylonH * 0.28],
        [0.28 * S, L.pylonH * 0.72], [0.12 * S, L.pylonH],
        [0, L.pylonH * 0.94], [0.08 * S, L.pylonH * 0.62], [0.04 * S, L.pylonH * 0.22]
    ];
    const pylonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pylonProfilePts, 0.16 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.025 * S }));
    const pylonTipGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.06 * S], [0.04 * S, 0.20 * S], [0, 0.28 * S]], 8);

    for (let f = 0; f < L.finCount; f++) {
        const ang = (f * Math.PI * 2) / L.finCount + (L.finCount === 3 ? Math.PI * 0.5 : Math.PI * 0.25);
        const finHolder = makeOffsetGroup(turretYaw, `psi_fin_grp_${f + 1}`, { rot: [0, ang, 0], pos: [0, L.crownBaseH * 0.45, 0] });
        const finMesh = markNamedPart(makeMesh(`psi_focus_pylon_${f + 1}`, pylonGeo, matArmor));
        finMesh.position.set(L.rPylonClear, 0, 0);
        finHolder.add(finMesh);

        const tipMesh = makeMesh(`psi_pylon_emitter_${f + 1}`, pylonTipGeo, matPsiCore, false);
        tipMesh.position.set(L.rPylonClear + 0.08 * S, L.pylonH - 0.04 * S, 0);
        finHolder.add(tipMesh);

        makeStrutBetween(
            `psi_pylon_brace_${f + 1}`,
            [L.rCrown * 0.72, 0.06 * S, 0],
            [L.rPylonClear + 0.14 * S, L.pylonH * 0.26, 0],
            0.046 * S, matBrass, { parent: finHolder, embed: 0.04 * S }
        );
    }
    pylonGeo.dispose();
    pylonTipGeo.dispose();

    // ---- 6. Counter-Rotating Gyro-Rings (Radial-Y AO Safe) ----
    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', turretYaw, [0, L.coreLocalY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });
    markNamedPart(ringOuterPivot);

    const outerRingPts = [];
    for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2;
        outerRingPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
    }
    const outerRingMesh = makeMesh(
        'psi_gyro_ring_outer',
        makeTaperedTube(outerRingPts, 0.042 * S, 32, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }),
        matRingOuter
    );
    outerRingMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRingMesh);

    const nodeGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.025 * S, 1, 2.4);
    for (let n = 0; n < 4; n++) {
        const na = n * Math.PI * 0.5;
        const rNode = makeMesh(`outer_ring_node_${n + 1}`, nodeGeo, matPsiCore, false);
        rNode.position.set(Math.cos(na) * L.rRingOuter, 0, Math.sin(na) * L.rRingOuter);
        rNode.rotation.y = -na;
        rNode.userData.allowFloat = true;
        ringOuterPivot.add(rNode);
    }
    nodeGeo.dispose();

    const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', turretYaw, [0, L.coreLocalY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y' }
    });
    markNamedPart(ringInnerPivot);

    const ringInnerTilt = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [0.34, 0, 0.22] });
    const innerRingPts = [];
    for (let k = 0; k < 20; k++) {
        const a = (k / 20) * Math.PI * 2;
        innerRingPts.push([Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner]);
    }
    const innerRingMesh = makeMesh(
        'psi_gyro_ring_inner',
        makeTaperedTube(innerRingPts, 0.032 * S, 28, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }),
        matRingInner
    );
    innerRingMesh.userData.allowFloat = true;
    ringInnerTilt.add(innerRingMesh);

    // ---- 7. Levitating Psychic Crystal Core (float_pivot -> core_pivot) ----
    const floatPivot = mountPivotAtLocal('float_pivot', turretYaw, [0, L.coreLocalY, 0], {
        role: 'core_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.7 }
    });
    const corePivot = mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    markNamedPart(corePivot);

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.65],
        [L.rCore * 0.78, -L.rCore * 0.35],
        [L.rCore, 0.05 * S],
        [L.rCore * 0.62, L.rCore * 0.92],
        [0, L.rCore * 1.78]
    ], 6)));
    const crystalMesh = markNamedPart(makeMesh('psi_crystal_core', crystalGeo, matPsiCore, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);

    const crystalShellGeo = makeLatheProfile([
        [0, -L.rCore * 1.88],
        [L.rCore * 0.96, -L.rCore * 0.35],
        [L.rCore * 1.16, 0.05 * S],
        [L.rCore * 0.78, L.rCore * 0.98],
        [0, L.rCore * 2.02]
    ], 12);
    const crystalShell = makeMesh('psi_crystal_lens_shell', crystalShellGeo, matGlass, false);
    crystalShell.userData.allowFloat = true;
    corePivot.add(crystalShell);

    // ---- 8. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYaw, [0, L.crownTopLocalY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('turret_muzzle', turretYaw, [0, L.coreLocalY, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinthMesh, collarMesh, shaftMesh, neckMesh], {
        name: 'col_tower_structure', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(turretYaw, {
        name: 'col_tower_sensor_array', type: 'capsule', parentNode: turretYaw, axis: 'y', layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}