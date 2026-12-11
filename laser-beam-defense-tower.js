// Asset: laser_beam_defense_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'laser_beam_defense_tower',
    name: 'Laser Beam Defense Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['turret_yaw', 'barrel_pitch', 'barrel_recoil', 'energy_core', 'night_beacon'],
    sceneTags: ['tower', 'defense', 'laser', 'turret', 'scifi', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_cobalt', options: ['aegis_cobalt', 'sentinel_olive', 'crimson_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.4, step: 0.3 },
        emitterTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasShieldAndRadar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aegis Mk-II Tower',
            values: { colorway: 'aegis_cobalt', accentColor: '', towerHeight: 4.4, emitterTier: 2, hasShieldAndRadar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Mk-I Sentry',
            values: { colorway: 'sentinel_olive', accentColor: '', towerHeight: 3.6, emitterTier: 1, hasShieldAndRadar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Mk-III Obelisk',
            values: { colorway: 'crimson_bastion', accentColor: '', towerHeight: 5.4, emitterTier: 3, hasShieldAndRadar: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overcharged Night Beam',
            values: { colorway: 'aegis_cobalt', accentColor: '#00E5FF', towerHeight: 4.4, emitterTier: 3, hasShieldAndRadar: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unshielded Field Relay',
            values: { colorway: 'sentinel_olive', accentColor: '#FF9E2C', towerHeight: 4.7, emitterTier: 2, hasShieldAndRadar: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['plasma_mortar_defense_tower', 'cryo_slow_pylon_tower', 'radar_command_bunker', 'energy_shield_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_cobalt', 'sentinel_olive', 'crimson_bastion'], 'aegis_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.6, 5.4, 4.4);
    const emitterTier = clampInt(options.emitterTier, 1, 3, 2);
    const hasShieldAndRadar = options.hasShieldAndRadar !== undefined ? Boolean(options.hasShieldAndRadar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, emitterTier, hasShieldAndRadar, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aegis_cobalt: { armor: '#385C8C', trim: '#2E3542', stone: '#6D7580', steel: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF' },
        sentinel_olive: { armor: '#4E6B4B', trim: '#2E3430', stone: '#73766E', steel: '#B4BEC6', brass: '#CFA04A', glow: '#FF9E2C' },
        crimson_bastion: { armor: '#96343E', trim: '#2C2B33', stone: '#686A74', steel: '#C2CBD6', brass: '#DFAA4E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.34 * S;
    const shaftH = Math.max(1.55, towerHeight - 2.05) * S;
    const crownY = plinthH + shaftH - 0.04 * S;
    const yawPivotY = crownY + 0.24 * S;

    const L = strictLayout({
        S,
        plinthH,
        rPlinth: 1.48 * S,
        shaftW: 1.56 * S,
        shaftD: 1.56 * S,
        shaftH,
        shaftTaper: 0.84,
        crownY,
        yawPivotY,
        rSlew: 0.72 * S,
        turretW: 1.12 * S,
        turretH: 0.72 * S,
        turretD: 1.32 * S,
        trunnionOffsetY: 0.56 * S,
        barrelLen: (1.28 + emitterTier * 0.16) * S,
        rBarrel: 0.17 * S,
        rCore: 0.20 * S,
        rLens: 0.145 * S,
        recoilStroke: 0.14 * S,
        turretTopY: 0.94 * S,
        muzzleZ: (1.42 + emitterTier * 0.16) * S,
        emitterTier,
        hasShieldAndRadar
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_tower_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tower_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.22, hdrMetalness: 0.40
    });
    const matSteel = makeMat('mat_tower_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matLens = makeMat('mat_tower_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHatchDecal = makeCanvasDecal('mat_tower_hatch_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#232934', primaryColor: pal.armor, accentColor: glowHex });
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(w * 0.12, h * 0.72, w * 0.76, h * 0.18);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.12, h * 0.72, w * 0.76, h * 0.18);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`LSR-0${emitterTier}`, w * 0.5, h * 0.81, w * 0.68);
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_armor) matByName.mat_tower_armor.color.set(p.armor);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_steel) matByName.mat_tower_steel.color.set(p.steel);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.45);
            setNightEmissive(matByName.mat_tower_glow, g, 1.65);
        }
        if (matByName.mat_tower_hatch_decal) {
            setDayEmissive(matByName.mat_tower_hatch_decal, g, 0.18);
            setNightEmissive(matByName.mat_tower_hatch_decal, g, 0.95);
        }
    });

    // 1. Octagonal Reinforced Plinth & Foundation Buttresses
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.98, L.plinthH * 0.72],
        [L.rPlinth * 0.88, L.plinthH], [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('tower_plinth_base', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.76, 0], [L.rPlinth * 0.74, 0.14 * S],
        [L.rPlinth * 0.68, 0.18 * S], [0, 0.18 * S]
    ], 8);
    const plinthCollar = makeMesh('tower_plinth_collar', collarGeo, matTrim);
    plinthCollar.position.set(0, L.plinthH - 0.02 * S, 0);
    plinthCollar.rotation.y = Math.PI / 8;
    animGroup.add(plinthCollar);

    // 2. Tapered Armored Tower Shaft & Corner Buttresses
    const shaftBaseY = L.plinthH + 0.08 * S;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.09 * S, 2, 2.45, L.shaftTaper));
    const shaftMesh = markNamedPart(makeMesh('tower_armored_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const buttressShape = [
        [0, 0], [0.36 * S, 0], [0.24 * S, 0.72 * S], [0.06 * S, 1.12 * S], [0, 1.12 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressShape, 0.24 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.025 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI / 4) + i * (Math.PI / 2);
        const bx = Math.cos(ang) * (L.shaftW * 0.54);
        const bz = Math.sin(ang) * (L.shaftD * 0.54);
        const pier = makeMesh(`tower_buttress_${i + 1}`, buttressGeo, matStone);
        pier.position.set(bx, L.plinthH - 0.02 * S, bz);
        pier.rotation.y = -ang;
        animGroup.add(pier);
    }
    buttressGeo.dispose();

    // Horizontal Armor Bands stepped proud of tapered shaft
    for (let b = 0; b < 2; b++) {
        const frac = b === 0 ? 0.34 : 0.72;
        const scaleAtY = 1 - (1 - L.shaftTaper) * frac;
        const bandW = L.shaftW * scaleAtY + 0.10 * S;
        const bandD = L.shaftD * scaleAtY + 0.10 * S;
        const band = makeMesh(`tower_armor_band_${b + 1}`, makeRoundedBox(bandW, 0.13 * S, bandD, 0.028 * S, 2, 2.5), matTrim);
        band.position.set(0, shaftBaseY + L.shaftH * frac, 0);
        animGroup.add(band);
    }

    // Front Recessed Service Hatch (mounted proud of tapered shaft via mountOnBounds) + Decal
    const hatchGeo = makeRecessedPanel(0.76 * S, 0.88 * S, 0.16 * S, 0.08 * S, 0.09 * S, 0.018 * S, { upAxis: '+z' });
    const hatchMesh = markNamedPart(makeMesh('tower_service_hatch', hatchGeo, matTrim));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.018 * S, [0, -L.shaftH * 0.10, 0], animGroup);
    mountSurfaceDecal('tower_hatch_emblem', hatchMesh, matHatchDecal, [0.54 * S, 0.62 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Power Conduit & Cooling Fins (back_34 detail)
    const rearFinGeo = makeRoundedBox(0.84 * S, 0.065 * S, 0.16 * S, 0.015 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const frac = 0.28 + f * 0.22;
        const zRear = -(L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * frac));
        const fin = makeMesh(`tower_rear_fin_${f + 1}`, rearFinGeo, matSteel);
        fin.position.set(0, shaftBaseY + L.shaftH * frac, zRear - 0.05 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const rearGlowBar = makeMesh('tower_rear_charge_bar', makeRoundedBox(0.14 * S, L.shaftH * 0.54, 0.08 * S, 0.02 * S, 1, 2.6), matGlow, false);
    rearGlowBar.position.set(0, shaftBaseY + L.shaftH * 0.50, -(L.shaftD * 0.47));
    animGroup.add(rearGlowBar);

    for (const sgn of [-1, 1]) {
        const zBot = -(L.shaftD * 0.48);
        const zTop = -(L.shaftD * 0.42);
        const conduitGeo = makeTaperedTube([
            [sgn * 0.42 * S, L.plinthH + 0.02 * S, zBot - 0.08 * S],
            [sgn * 0.40 * S, shaftBaseY + L.shaftH * 0.45, zBot - 0.06 * S],
            [sgn * 0.36 * S, L.crownY - 0.04 * S, zTop - 0.04 * S]
        ], [0.055 * S, 0.048 * S, 0.045 * S], 10, 8);
        animGroup.add(makeMesh(`tower_rear_conduit_${sgn > 0 ? 'l' : 'r'}`, conduitGeo, matSteel));
    }

    // Hero Asymmetric Low-Profile Transformer Box on +X plinth (strictly below yawPivotY)
    const transX = L.shaftW * 0.52 + 0.20 * S;
    const transBox = markNamedPart(makeMesh('tower_power_transformer', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.62 * S, 0.56 * S, 0.035 * S, 2, 2.5)), matTrim));
    transBox.position.set(transX, L.plinthH + 0.29 * S, 0.06 * S);
    animGroup.add(transBox);

    const coilGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.06 * S], [0.05 * S, 0.09 * S],
        [0.075 * S, 0.13 * S], [0.05 * S, 0.17 * S], [0.068 * S, 0.22 * S], [0, 0.22 * S]
    ], 10);
    for (const dz of [-0.14 * S, 0.14 * S]) {
        const coil = makeMesh(`tower_transformer_coil_${dz > 0 ? 'f' : 'b'}`, coilGeo, matBrass);
        coil.position.set(transX, L.plinthH + 0.58 * S, 0.06 * S + dz);
        animGroup.add(coil);
    }
    coilGeo.dispose();

    const transCableGeo = makeTaperedTube([
        [transX - 0.14 * S, L.plinthH + 0.48 * S, 0.06 * S],
        [transX - 0.22 * S, L.plinthH + 0.72 * S, 0.06 * S],
        [L.shaftW * 0.44, L.plinthH + 0.88 * S, 0.06 * S]
    ], 0.045 * S, 8, 8);
    animGroup.add(makeMesh('tower_transformer_cable', transCableGeo, matSteel));

    const transLed = makeMesh('tower_transformer_led', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    transLed.position.set(transX + 0.16 * S, L.plinthH + 0.52 * S, 0.30 * S);
    animGroup.add(transLed);

    // Optional Low-Profile Telemetry Junction Box on -X (kept well below yawPivotY for 360-deg clearance)
    if (hasShieldAndRadar) {
        const relX = -(L.shaftW * 0.52 + 0.18 * S);
        const relBox = markNamedPart(makeMesh('tower_telemetry_box', makeRoundedBox(0.36 * S, 0.48 * S, 0.46 * S, 0.03 * S, 2, 2.5), matTrim));
        relBox.position.set(relX, L.plinthH + 0.22 * S, -0.10 * S);
        animGroup.add(relBox);

        const stubH = Math.min(0.62 * S, Math.max(0.28 * S, (L.yawPivotY - (L.plinthH + 0.52 * S)) - 0.25 * S));
        const stubGeo = makeLatheProfile([[0, 0], [0.05 * S, 0], [0.035 * S, stubH * 0.85], [0.055 * S, stubH], [0, stubH]], 10);
        const stubMesh = makeMesh('tower_telemetry_stub', stubGeo, matSteel);
        stubMesh.position.set(relX - 0.04 * S, L.plinthH + 0.44 * S, -0.18 * S);
        animGroup.add(stubMesh);

        const stubBeacon = makeMesh('tower_telemetry_beacon', new THREE.SphereGeometry(0.045 * S, 10, 8), matGlow, false);
        stubBeacon.position.set(relX - 0.04 * S, L.plinthH + 0.44 * S + stubH + 0.035 * S, -0.18 * S);
        animGroup.add(stubBeacon);
    }

    // 3. Upper Crown Deck & Perimeter Bolts
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSlew * 1.38, 0], [L.rSlew * 1.46, 0.10 * S],
        [L.rSlew * 1.36, 0.24 * S], [0, 0.24 * S]
    ], 8));
    const crownDeck = markNamedPart(makeMesh('tower_crown_deck', crownGeo, matTrim));
    crownDeck.position.set(0, L.crownY, 0);
    crownDeck.rotation.y = Math.PI / 8;
    animGroup.add(crownDeck);

    const boltGeo = makeRoundedBox(0.08 * S, 0.055 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = i * (Math.PI / 4);
        const bolt = makeMesh(`tower_crown_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.rSlew * 1.18), L.crownY + 0.25 * S, Math.sin(ang) * (L.rSlew * 1.18));
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 4. Rotary Turret Assembly (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew, -0.02 * S], [L.rSlew * 0.96, 0.14 * S],
        [L.rSlew * 0.86, 0.18 * S], [0, 0.18 * S]
    ], 16);
    turretYaw.add(makeMesh('turret_slew_ring', slewGeo, matBrass));

    const turretBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.08 * S, 2, 2.45, 0.90));
    const turretBody = markNamedPart(makeMesh('turret_breech_housing', turretBodyGeo, matArmor));
    turretBody.position.set(0, 0.16 * S + L.turretH * 0.5, -0.14 * S);
    turretYaw.add(turretBody);

    // Rear Counterweight Capacitor Pack (back_34 detail)
    const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.78, 0.48 * S, 0.42 * S, 0.05 * S, 2, 2.5));
    const counterPack = markNamedPart(makeMesh('turret_capacitor_pack', counterGeo, matTrim));
    counterPack.position.set(0, 0.48 * S, -0.82 * S);
    turretYaw.add(counterPack);

    const cellGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.36 * S], [0.085 * S, 0.40 * S], [0, 0.40 * S]
    ], 12);
    for (const sx of [-0.22 * S, 0.22 * S]) {
        const cell = makeMesh(`turret_power_cell_${sx > 0 ? 'l' : 'r'}`, cellGeo, matSteel);
        cell.position.set(sx, 0.56 * S, -0.82 * S);
        turretYaw.add(cell);
        const capGlow = makeMesh(`turret_cell_glow_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.068 * S, 10, 8), matGlow, false);
        capGlow.position.set(sx, 0.97 * S, -0.82 * S);
        turretYaw.add(capGlow);
    }
    cellGeo.dispose();

    // Twin U-shaped Trunnion Cheeks supporting barrelPitch
    const cheekShape = [
        [-0.36 * S, 0], [0.34 * S, 0], [0.28 * S, 0.56 * S], [-0.22 * S, 0.56 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekShape, 0.13 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sgn * (L.turretW * 0.42), 0.16 * S, 0.12 * S);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    // Spinning Central Plasma/Laser Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, 0.94 * S, -0.18 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, -0.22 * S], [L.rCore, 0], [0, 0.24 * S]
    ], 6));
    corePivot.add(markNamedPart(makeMesh('turret_energy_crystal', crystalGeo, matGlow, false)));

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.24, 0.026 * S, 8, 18);
    coreRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('turret_core_ring', coreRingGeo, matBrass));
    coreRingGeo.dispose();

    // Optional Armored Gun-Shield Cheeks + Asymmetric Optics Pod (on turretYaw so zero sweep clip)
    if (hasShieldAndRadar) {
        const shieldPts = [
            [-0.22 * S, -0.32 * S], [0.34 * S, -0.26 * S],
            [0.24 * S, 0.36 * S], [-0.26 * S, 0.28 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.10 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.03 * S }));
        for (const sgn of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`turret_side_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            shield.position.set(sgn * (L.turretW * 0.56), 0.54 * S, 0.18 * S);
            shield.rotation.y = sgn * 0.18;
            turretYaw.add(shield);
        }
        shieldGeo.dispose();

        const opticsBase = markNamedPart(makeMesh('turret_optics_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.36 * S, 0.035 * S, 2, 2.5)), matTrim));
        opticsBase.position.set(L.turretW * 0.34, 0.96 * S, 0.12 * S);
        turretYaw.add(opticsBase);

        const opticsLens = makeMesh('turret_optics_lens', new THREE.SphereGeometry(0.088 * S, 12, 10), matLens, false);
        opticsLens.scale.set(1, 1, 0.55);
        opticsLens.position.set(L.turretW * 0.34, 0.96 * S, 0.30 * S);
        turretYaw.add(opticsLens);
    }

    // 5. Articulated Laser Emitter Barrel (barrel_pitch_pivot -> recoil_pivot)
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionOffsetY, 0.14 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.62 * S, 0.05 * S, 2, 2.5));
    const barrelCradle = makeMesh('laser_emitter_cradle', cradleGeo, matSteel);
    barrelCradle.position.set(0, 0, 0.10 * S);
    barrelPitch.add(barrelCradle);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Main Watertight Sculpted Laser Barrel along +Z
    const barrelProfile = [
        [0, 0],
        [L.rBarrel * 1.25, 0],
        [L.rBarrel * 1.22, L.barrelLen * 0.24],
        [L.rBarrel * 0.92, L.barrelLen * 0.30],
        [L.rBarrel * 0.86, L.barrelLen * 0.84],
        [L.rBarrel * 1.12, L.barrelLen * 0.92],
        [L.rBarrel * 1.05, L.barrelLen],
        [0, L.barrelLen]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('laser_main_barrel', barrelGeo, matSteel)));

    // Central Glowing Plasma Conduit Core along barrel
    const conduitCoreGeo = makeLatheProfile([
        [0, 0.10 * S], [L.rBarrel * 0.56, 0.10 * S],
        [L.rBarrel * 0.48, L.barrelLen * 0.96], [0, L.barrelLen * 0.96]
    ], 12);
    conduitCoreGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(makeMesh('laser_plasma_conduit', conduitCoreGeo, matGlow, false));

    // Focusing Optical Lens Dome at Muzzle
    const lensGeo = new THREE.SphereGeometry(L.rLens, 14, 10);
    const lensMesh = markNamedPart(makeMesh('laser_focus_lens', lensGeo, matLens, false));
    lensMesh.scale.set(1, 1, 0.62);
    lensMesh.position.set(0, 0, L.barrelLen + 0.01 * S);
    recoilPivot.add(lensMesh);

    // Emitter Tier Rings & Accelerator Prongs (adds/removes meshes cleanly across emitterTier 1..3)
    const ringCount = emitterTier + 1;
    const ringGeo = new THREE.TorusGeometry(L.rBarrel * 1.28, 0.036 * S, 8, 18);
    for (let r = 0; r < ringCount; r++) {
        const rz = L.barrelLen * (0.34 + (r / Math.max(1, ringCount - 1)) * 0.48);
        const ring = makeMesh(`laser_focus_ring_${r + 1}`, ringGeo, r === ringCount - 1 ? matBrass : matTrim);
        ring.position.set(0, 0, rz);
        recoilPivot.add(ring);
    }
    ringGeo.dispose();

    if (emitterTier >= 2) {
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.24 * S, L.barrelLen * 0.56, 0.014 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const sideRail = makeMesh(`laser_radiator_rail_${sgn > 0 ? 'l' : 'r'}`, finGeo, matArmor);
            sideRail.position.set(sgn * (L.rBarrel * 1.48), 0, L.barrelLen * 0.56);
            recoilPivot.add(sideRail);
        }
        finGeo.dispose();
    }

    if (emitterTier >= 3) {
        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.085 * S, 0.48 * S, 0.016 * S, 1, 2.5));
        for (let b = 0; b < 3; b++) {
            const ang = Math.PI * 0.5 + b * ((Math.PI * 2) / 3);
            const prong = makeMesh(`laser_accelerator_prong_${b + 1}`, prongGeo, matBrass);
            prong.position.set(Math.cos(ang) * (L.rBarrel * 1.32), Math.sin(ang) * (L.rBarrel * 1.32), L.barrelLen * 0.94);
            prong.rotation.z = ang - Math.PI * 0.5;
            recoilPivot.add(prong);
        }
        prongGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYaw, [0, L.turretTopY + 0.22 * S, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [transX + 0.22 * S, L.plinthH + 0.30 * S, 0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, shaftMesh, crownDeck], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretBody, counterPack], { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_laser_barrel', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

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