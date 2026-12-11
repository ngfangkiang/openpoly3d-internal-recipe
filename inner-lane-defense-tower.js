// Asset: inner_lane_defense_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center
// Inner-tier MOBA/TD defense tower with stepped octagonal plinth, tapered bastion shaft, 360-deg rotary turret, and faceted mana core.

export const meta = {
    id: 'inner_lane_defense_tower',
    name: 'Inner Lane Defense Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['turret_rotation', 'recoil_fire', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower', 'turret', 'defense', 'moba', 'lane', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_citadel', options: ['azure_citadel', 'crimson_bastion', 'obsidian_sentinel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.2, step: 0.3 },
        barrelCount: { type: 'select', group: 'structure', default: 'twin', options: ['single', 'twin'] },
        hasShieldBastion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Inner Bastion', values: { colorway: 'azure_citadel', accentColor: '', towerHeight: 5.2, barrelCount: 'twin', hasShieldBastion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Tower', values: { colorway: 'azure_citadel', accentColor: '', towerHeight: 4.4, barrelCount: 'single', hasShieldBastion: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Citadel Spire', values: { colorway: 'crimson_bastion', accentColor: '', towerHeight: 6.2, barrelCount: 'twin', hasShieldBastion: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Sentinel Active', values: { colorway: 'obsidian_sentinel', accentColor: '#00E5FF', towerHeight: 5.5, barrelCount: 'twin', hasShieldBastion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Siege Cannon', values: { colorway: 'crimson_bastion', accentColor: '#FF9E2C', towerHeight: 5.0, barrelCount: 'single', hasShieldBastion: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['outer_lane_watchtower', 'nexus_crystal_obelisk', 'lane_barricade_wall', 'siege_minion_automaton'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeCogPoints, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        drawCivilizationMotif, mountPivotAtLocal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_citadel', 'crimson_bastion', 'obsidian_sentinel'], 'azure_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.4, 6.2, 5.2);
    const barrelCount = pick(options.barrelCount, ['single', 'twin'], 'twin');
    const hasShieldBastion = options.hasShieldBastion !== undefined ? Boolean(options.hasShieldBastion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, barrelCount, hasShieldBastion, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_citadel: { stone: '#7C8592', armor: '#2F6FD6', trim: '#3D4858', brass: '#D4A24C', iron: '#3A414A', glow: '#00E5FF' },
        crimson_bastion: { stone: '#777B84', armor: '#C93B4B', trim: '#4A3C42', brass: '#D9A752', iron: '#363B42', glow: '#FF9E2C' },
        obsidian_sentinel: { stone: '#575E6B', armor: '#3B485E', trim: '#2A303A', brass: '#C79B4B', iron: '#2D333C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_citadel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthBotH = 0.28 * S;
    const plinthTopH = 0.24 * S;
    const plinthTotalH = plinthBotH + plinthTopH - 0.02 * S;
    const turretStackH = 1.48 * S;
    const shaftH = Math.max(2.15 * S, towerHeight * S - plinthTotalH - turretStackH);
    const shaftBaseY = plinthTotalH - 0.03 * S;
    const crownBaseY = shaftBaseY + shaftH - 0.04 * S;
    const crownH = 0.34 * S;
    const yawPivotY = crownBaseY + crownH + 0.08 * S;

    const L = strictLayout({
        S,
        rPlinthBot: 1.88 * S,
        rPlinthTop: 1.54 * S,
        plinthBotH,
        plinthTopH,
        plinthTotalH,
        shaftW: 1.72 * S,
        shaftD: 1.72 * S,
        shaftH,
        shaftTaper: 0.84,
        shaftBaseY,
        crownBaseY,
        crownH,
        rCrown: 1.08 * S,
        rGearOut: 0.92 * S,
        rGearIn: 0.80 * S,
        yawPivotY,
        turretW: 1.32 * S,
        turretH: 0.78 * S,
        turretD: 1.44 * S,
        trunnionOffsetY: 0.44 * S,
        trunnionOffsetZ: 0.42 * S,
        recoilOffsetZ: 0.24 * S,
        barrelLen: (barrelCount === 'twin' ? 1.52 : 1.76) * S,
        barrelSpreadX: 0.28 * S,
        rBarrel: (barrelCount === 'twin' ? 0.135 : 0.205) * S,
        cupolaTopY: 0.96 * S,
        rCore: 0.24 * S,
        isTwin: barrelCount === 'twin' ? 1 : 0,
        hasShield: hasShieldBastion ? 1 : 0
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matArmor = makeMat('mat_tower_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tower_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.06
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRotaryIron = makeMat('mat_tower_rotary_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRotaryArmor = makeMat('mat_tower_rotary_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.14,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_tower_optic', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.68, depthWrite: false
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_citadel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_armor) matByName.mat_tower_armor.color.set(p.armor);
        if (matByName.mat_tower_rotary_armor) matByName.mat_tower_rotary_armor.color.set(p.armor);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_rotary_iron) matByName.mat_tower_rotary_iron.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.36);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Octagonal Stone Plinth & Corner Buttresses ----
    const octPtsBot = [];
    const octPtsTop = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        octPtsBot.push([Math.cos(ang) * L.rPlinthBot, Math.sin(ang) * L.rPlinthBot]);
        octPtsTop.push([Math.cos(ang) * L.rPlinthTop, Math.sin(ang) * L.rPlinthTop]);
    }
    const plinthBot = markNamedPart(makeMesh(
        'tower_plinth_lower',
        makeBeveledExtrude(octPtsBot, L.plinthBotH, 0.04 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }),
        matStone
    ));
    plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
    animGroup.add(plinthBot);

    const plinthTop = markNamedPart(makeMesh(
        'tower_plinth_upper',
        makeBeveledExtrude(octPtsTop, L.plinthTopH, 0.035 * S, { axis: 'y', cornerRadius: 0.07 * S, bevelSegments: 2 }),
        matTrim
    ));
    plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTop);

    // ---- 2. Tapered Armored Tower Shaft, Dado & Collar Bands ----
    const shaftMesh = markNamedPart(makeMesh(
        'tower_main_shaft',
        makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.45, L.shaftTaper),
        matStone
    ));
    shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const dadoH = 0.56 * S;
    const dadoMesh = makeMesh(
        'tower_base_dado',
        makeRoundedBox(L.shaftW + 0.18 * S, dadoH, L.shaftD + 0.18 * S, 0.12 * S, 2, 2.45, 0.94),
        matArmor
    );
    dadoMesh.position.set(0, L.shaftBaseY + dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const midBandFrac = 0.52;
    const midScale = 1 - (1 - L.shaftTaper) * midBandFrac;
    const midBand = markNamedPart(makeMesh(
        'tower_mid_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * midScale + 0.16 * S, 0.24 * S, L.shaftD * midScale + 0.16 * S, 0.06 * S, 2, 2.5)),
        matBrass
    ));
    midBand.position.set(0, L.shaftBaseY + L.shaftH * midBandFrac, 0);
    animGroup.add(midBand);

    // Four diagonal corner buttresses grounded on upper plinth and embedded into shaft
    const buttressPts = [[0, 0], [0.58 * S, 0], [0.46 * S, 0.42 * S], [0.22 * S, L.shaftH * 0.62], [0, L.shaftH * 0.68]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.34 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const capStudGeo = makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const bx = Math.sin(ang) * (L.shaftW * 0.44);
        const bz = Math.cos(ang) * (L.shaftD * 0.44);
        const but = makeMesh(`tower_buttress_${i + 1}`, buttressGeo, matTrim);
        but.position.set(bx, L.shaftBaseY, bz);
        but.rotation.y = ang;
        animGroup.add(but);

        const stud = makeMesh(`tower_buttress_stud_${i + 1}`, capStudGeo, matBrass);
        stud.position.set(Math.sin(ang) * (L.shaftW * 0.44 + 0.40 * S), L.shaftBaseY + 0.46 * S, Math.cos(ang) * (L.shaftD * 0.44 + 0.40 * S));
        stud.rotation.y = ang;
        animGroup.add(stud);
    }
    buttressGeo.dispose();
    capStudGeo.dispose();

    // ---- 3. Front Recessed Maintenance Hatch & 512px Lane Emblem (+Z) ----
    const hatchW = 0.78 * S;
    const hatchH = 0.96 * S;
    const hatchD = 0.20 * S;
    const hatchCenterY = L.shaftBaseY + dadoH + hatchH * 0.5 + 0.08 * S;
    const hatchBotFrac = (hatchCenterY - hatchH * 0.5 - L.shaftBaseY) / L.shaftH;
    const zWallAtHatchBot = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * hatchBotFrac);
    const hatchMesh = markNamedPart(makeMesh(
        'tower_front_hatch',
        makeRecessedPanel(hatchW, hatchH, hatchD, 0.09 * S, 0.10 * S, 0.02 * S),
        matIron
    ));
    hatchMesh.position.set(0, hatchCenterY, zWallAtHatchBot + hatchD * 0.5 + 0.015 * S);
    animGroup.add(hatchMesh);

    const emblemMat = makeCanvasDecal('mat_tower_lane_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: pal.armor
        });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('II', w * 0.5, h * 0.54, w * 0.52);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('tower_lane_emblem', hatchMesh, emblemMat, [hatchW * 0.62, hatchH * 0.64], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // ---- 4. Rear Power Capacitor Bay (-Z) & Asymmetric Side Relay Box (+X, below yaw sweep) ----
    const rearBay = markNamedPart(makeMesh(
        'tower_rear_capacitor',
        makeRecessedPanel(0.84 * S, 0.88 * S, 0.22 * S, 0.09 * S, 0.11 * S, 0.02 * S, { face: '-z' }),
        matIron
    ));
    rearBay.position.set(0, hatchCenterY + 0.04 * S, -(zWallAtHatchBot + 0.125 * S));
    animGroup.add(rearBay);

    const rearGlowCore = makeMesh('tower_rear_capacitor_glow', makeRoundedBox(0.46 * S, 0.52 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
    rearGlowCore.position.set(0, hatchCenterY + 0.04 * S, -(zWallAtHatchBot + 0.11 * S));
    animGroup.add(rearGlowCore);

    const relayBox = markNamedPart(makeMesh(
        'tower_side_relay_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.68 * S, 0.54 * S, 0.04 * S, 2, 2.5)),
        matArmor
    ));
    mountOnBounds(relayBox, shaftMesh, '+x', 0.03 * S, [0, -L.shaftH * 0.14, 0], animGroup);
    const relayTopY = relayBox.position.y + 0.34 * S;
    const relayCapY = Math.min(relayTopY + 0.42 * S, L.yawPivotY - 0.38 * S);
    makeStrutBetween(
        'tower_side_conduit_a',
        [relayBox.position.x + 0.04 * S, relayTopY - 0.04 * S, relayBox.position.z - 0.12 * S],
        [L.shaftW * 0.44, relayCapY, relayBox.position.z - 0.12 * S],
        0.045 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
    );
    makeStrutBetween(
        'tower_side_conduit_b',
        [relayBox.position.x + 0.04 * S, relayTopY - 0.04 * S, relayBox.position.z + 0.12 * S],
        [L.shaftW * 0.44, relayCapY, relayBox.position.z + 0.12 * S],
        0.045 * S, matIron, { parent: animGroup, embed: 0.03 * S }
    );

    // Optional Bastion Armor Cheek Shields around upper shaft shoulder (strictly below yaw sweep)
    if (hasShieldBastion) {
        const shieldY = L.crownBaseY - 0.42 * S;
        const shieldFrac = (shieldY - L.shaftBaseY) / L.shaftH;
        const shieldOffset = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * shieldFrac) + 0.11 * S;
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.58 * S, 0.16 * S, 0.04 * S, 2, 2.45, 0.90));
        const stripGeo = makeRoundedBox(0.46 * S, 0.09 * S, 0.05 * S, 0.015 * S, 1, 2.5);
        for (const [si, sx, sz, ry] of [
            [1, 0, shieldOffset, 0],
            [2, 0, -shieldOffset, Math.PI],
            [3, shieldOffset, 0, Math.PI * 0.5],
            [4, -shieldOffset, 0, -Math.PI * 0.5]
        ]) {
            const plate = makeMesh(`tower_bastion_plate_${si}`, shieldGeo, matArmor);
            plate.position.set(sx, shieldY, sz);
            plate.rotation.y = ry;
            animGroup.add(plate);

            const strip = makeMesh(`tower_bastion_rune_${si}`, stripGeo, matGlow, false);
            strip.position.set(sx + Math.sin(ry) * 0.08 * S, shieldY + 0.08 * S, sz + Math.cos(ry) * 0.08 * S);
            strip.rotation.y = ry;
            animGroup.add(strip);
        }
        shieldGeo.dispose();
        stripGeo.dispose();
    }

    // ---- 5. Circular Gallery Crown & Machined Slew Gear Ring ----
    const crownProfile = [
        [0, 0],
        [L.rCrown * 0.78, 0],
        [L.rCrown * 0.92, L.crownH * 0.25],
        [L.rCrown, L.crownH * 0.48],
        [L.rCrown, L.crownH * 0.85],
        [L.rCrown * 0.90, L.crownH],
        [0, L.crownH]
    ];
    const crownMesh = markNamedPart(makeMesh('tower_gallery_crown', makeLatheProfile(crownProfile, lodSeg(24, 16)), matTrim));
    crownMesh.position.set(0, L.crownBaseY, 0);
    animGroup.add(crownMesh);

    const slewGear = markNamedPart(makeMesh(
        'tower_slew_gear',
        makeBeveledExtrude(makeCogPoints(22, L.rGearOut, L.rGearIn, 0.48), 0.14 * S, 0.016 * S, { axis: 'y', bevelSegments: 1 }),
        matRotaryIron
    ));
    slewGear.position.set(0, L.crownBaseY + L.crownH + 0.05 * S, 0);
    animGroup.add(slewGear);

    // ---- 6. Rotary Turret Hierarchy (`turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot`) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const turretDeck = makeMesh(
        'turret_base_ring',
        makeLatheProfile([[0, -0.02 * S], [0.84 * S, -0.02 * S], [0.88 * S, 0.08 * S], [0.82 * S, 0.16 * S], [0, 0.16 * S]], lodSeg(22, 14)),
        matRotaryIron
    );
    turretYaw.add(turretDeck);

    const turretBody = markNamedPart(makeMesh(
        'turret_armored_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.12 * S, 2, 2.4, 0.88)),
        matRotaryArmor
    ));
    turretBody.position.set(0, 0.12 * S + L.turretH * 0.5, -0.08 * S);
    turretYaw.add(turretBody);

    // Twin side trunnion cheeks framing barrel_pitch_pivot
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.54 * S, 0.72 * S, 0.04 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matRotaryIron);
        cheek.position.set(sgn * (L.turretW * 0.44), L.trunnionOffsetY, L.trunnionOffsetZ - 0.08 * S);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    // Rear counterweight mana-cell bustle (back_34 focal detail)
    const rearBustle = markNamedPart(makeMesh(
        'turret_rear_bustle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.56 * S, 0.44 * S, 0.06 * S, 2, 2.45)),
        matTrim
    ));
    rearBustle.position.set(0, 0.46 * S, -L.turretD * 0.5 - 0.18 * S);
    turretYaw.add(rearBustle);

    const bustleVent = makeMesh('turret_bustle_glow', makeRoundedBox(0.58 * S, 0.18 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
    bustleVent.position.set(0, 0.48 * S, -L.turretD * 0.5 - 0.39 * S);
    turretYaw.add(bustleVent);

    // Top cupola & asymmetric rangefinder optic pod (top_down & front_34 interest)
    const cupola = markNamedPart(makeMesh(
        'turret_top_cupola',
        makeLatheProfile([[0, 0], [0.46 * S, 0], [0.42 * S, 0.12 * S], [0.34 * S, 0.16 * S], [0, 0.16 * S]], lodSeg(18, 12)),
        matBrass
    ));
    cupola.position.set(0, L.turretH + 0.06 * S, -0.18 * S);
    turretYaw.add(cupola);

    const opticPod = markNamedPart(makeMesh('turret_optic_pod', makeRoundedBox(0.28 * S, 0.24 * S, 0.34 * S, 0.04 * S, 2, 2.5), matRotaryIron));
    opticPod.position.set(0.46 * S, L.turretH + 0.16 * S, 0.06 * S);
    turretYaw.add(opticPod);

    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.18 * S, 0.14 * S, 0.06 * S, 0.02 * S, 1, 2.5), matGlass, false);
    opticLens.position.set(0.46 * S, L.turretH + 0.16 * S, 0.23 * S);
    turretYaw.add(opticLens);

    // ---- 7. Spinning Arcane Energy Core (`core_pivot` Standard Node) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, L.turretH + 0.48 * S, -0.18 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.9 }
    }));

    const crystalProfile = [[0, -0.32 * S], [L.rCore * 0.72, -0.10 * S], [L.rCore, 0.04 * S], [L.rCore * 0.62, 0.22 * S], [0, 0.36 * S]];
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile, 6)));
    const crystalMesh = markNamedPart(makeMesh('tower_mana_crystal', crystalGeo, matGlow, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);

    const coreCollar = makeMesh(
        'tower_core_containment_ring',
        makeBeveledExtrude(makeCogPoints(8, L.rCore + 0.14 * S, L.rCore + 0.05 * S, 0.35), 0.08 * S, 0.014 * S, { axis: 'y', bevelSegments: 1 }),
        matBrass
    );
    coreCollar.position.set(0, -0.26 * S, 0);
    turretYaw.add(coreCollar);
    for (const ang of [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3]) {
        const px = Math.cos(ang) * (L.rCore + 0.09 * S);
        const pz = Math.sin(ang) * (L.rCore + 0.09 * S);
        makeStrutBetween(
            `core_prong_${Math.round(ang * 10)}`,
            [px, L.turretH + 0.18 * S, -0.18 * S + pz],
            [px * 1.18, L.turretH + 0.44 * S, -0.18 * S + pz * 1.18],
            0.028 * S, matBrass, { parent: turretYaw, embed: 0.02 * S }
        );
    }

    // ---- 8. Elevating Gun Mantlet (`barrel_pitch_pivot`) & Recoiling Barrels (`recoil_pivot`) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionOffsetY, L.trunnionOffsetZ], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 8] }
    }));

    const mantlet = markNamedPart(makeMesh(
        'turret_gun_mantlet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.44 * S, 0.44 * S, 0.07 * S, 2, 2.45)),
        matRotaryIron
    ));
    mantlet.position.set(0, 0, 0.06 * S);
    barrelPitch.add(mantlet);

    if (hasShieldBastion) {
        const gunShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.56 * S, 0.12 * S, 0.035 * S, 2, 2.45, 0.90));
        for (const sgn of [-1, 1]) {
            const gs = makeMesh(`turret_gun_shield_${sgn > 0 ? 'l' : 'r'}`, gunShieldGeo, matRotaryArmor);
            gs.position.set(sgn * 0.52 * S, 0.02 * S, 0.18 * S);
            gs.rotation.y = sgn * -0.22;
            barrelPitch.add(gs);
        }
        gunShieldGeo.dispose();
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, L.recoilOffsetZ], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-0.28 * S, 0] }
    }));

    const barrelProfile = [
        [0, 0],
        [L.rBarrel * 1.28, 0],
        [L.rBarrel * 1.24, L.barrelLen * 0.28],
        [L.rBarrel * 1.02, L.barrelLen * 0.32],
        [L.rBarrel * 0.96, L.barrelLen * 0.80],
        [L.rBarrel * 1.32, L.barrelLen * 0.84],
        [L.rBarrel * 1.32, L.barrelLen * 0.96],
        [L.rBarrel * 0.88, L.barrelLen],
        [0, L.barrelLen]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, lodSeg(18, 12));
    barrelGeo.rotateX(Math.PI * 0.5);

    const muzzleGlowGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.72, 0], [L.rBarrel * 0.72, 0.06 * S], [0, 0.06 * S]
    ], lodSeg(14, 10));
    muzzleGlowGeo.rotateX(Math.PI * 0.5);

    const barrelOffsetsX = barrelCount === 'twin' ? [-L.barrelSpreadX, L.barrelSpreadX] : [0];
    for (const [bi, bx] of barrelOffsetsX.entries()) {
        const tag = barrelCount === 'twin' ? (bx > 0 ? 'l' : 'r') : 'main';
        const bMesh = markNamedPart(makeMesh(`turret_cannon_barrel_${tag}`, barrelGeo, matRotaryIron));
        bMesh.position.set(bx, 0, -0.04 * S);
        recoilPivot.add(bMesh);

        const collar = makeMesh(
            `turret_barrel_band_${tag}`,
            makeLatheProfile([[0, 0], [L.rBarrel * 1.18, 0], [L.rBarrel * 1.18, 0.16 * S], [0, 0.16 * S]], lodSeg(16, 10)),
            matBrass
        );
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(bx, 0, L.barrelLen * 0.52);
        recoilPivot.add(collar);

        const boreGlow = makeMesh(`turret_muzzle_glow_${bi + 1}`, muzzleGlowGeo, matGlow, false);
        boreGlow.position.set(bx, 0, L.barrelLen - 0.04 * S);
        recoilPivot.add(boreGlow);
    }
    barrelGeo.dispose();
    muzzleGlowGeo.dispose();

    if (barrelCount === 'twin') {
        const clampBridge = makeMesh('turret_twin_barrel_clamp', makeRoundedBox(L.barrelSpreadX * 2.1, 0.16 * S, 0.20 * S, 0.03 * S, 2, 2.5), matBrass);
        clampBridge.position.set(0, 0, L.barrelLen * 0.44);
        recoilPivot.add(clampBridge);
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthTotalH, L.rPlinthBot + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYaw, [0, L.cupolaTopY, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinthBot, plinthTop, shaftMesh], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretBody, rearBustle, mantlet], { name: 'col_tower_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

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