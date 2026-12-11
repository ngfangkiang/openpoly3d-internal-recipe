// Asset: tall_wooden_siege_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Tall multi-story medieval wooden siege tower with iron-rimmed rolling wheels, hinged assault drawbridge,
// rear boarding ladder, battlement pent-roof, optional slung battering ram, and heraldic war banner.

export const meta = {
    id: 'tall_wooden_siege_tower',
    name: 'Tall Wooden Siege Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_drawbridge', 'rolling_wheels', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['siege_tower', 'medieval', 'castle', 'war_machine', 'wood', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'crimson_crusade', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerFloors: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasArmorShieldsAndRam: { type: 'boolean', group: 'structure', default: true },
        drawbridgeOpen: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Siege Belfry', values: { colorway: 'oak_iron', accentColor: '', towerFloors: 3, hasArmorShieldsAndRam: true, drawbridgeOpen: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Assault Tower', values: { colorway: 'oak_iron', accentColor: '', towerFloors: 2, hasArmorShieldsAndRam: false, drawbridgeOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Belfry', values: { colorway: 'crimson_crusade', accentColor: '', towerFloors: 4, hasArmorShieldsAndRam: true, drawbridgeOpen: 0.65, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Siege Assault', values: { colorway: 'royal_cobalt', accentColor: '#FF9E2C', towerFloors: 3, hasArmorShieldsAndRam: true, drawbridgeOpen: 0.85, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Bare Timber Tower', values: { colorway: 'crimson_crusade', accentColor: '#FF9E2C', towerFloors: 4, hasArmorShieldsAndRam: false, drawbridgeOpen: 0.95, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'medieval_battering_ram', 'medieval_castle_gatehouse', 'medieval_trebuchet_engine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFlaredRoof, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerJoint, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'crimson_crusade', 'royal_cobalt'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerFloors = clampInt(options.towerFloors, 2, 4, 3);
    const hasArmorShieldsAndRam = options.hasArmorShieldsAndRam !== undefined ? Boolean(options.hasArmorShieldsAndRam) : true;
    const drawbridgeOpen = clamp(options.drawbridgeOpen, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerFloors, hasArmorShieldsAndRam, drawbridgeOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_iron: { oak: '#9C6B3F', darkWood: '#6A4424', hide: '#8B684C', cloth: '#B83838', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        crimson_crusade: { oak: '#8E5B34', darkWood: '#56331B', hide: '#7D5C43', cloth: '#C93B4B', iron: '#353B44', brass: '#E0B04E', glow: '#FF9E2C' },
        royal_cobalt: { oak: '#966A43', darkWood: '#5D3D22', hide: '#826752', cloth: '#2F6FD6', iron: '#3C4450', brass: '#D8AC52', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheel = 0.56 * S;
    const wheelW = 0.28 * S;
    const baseW = 2.55 * S;
    const baseD = 2.75 * S;
    const floorH = 1.42 * S;
    const towerH = towerFloors * floorH;
    const wallTaper = 0.84;
    const chassisBaseY = rWheel + 0.10 * S;
    const chassisH = 0.34 * S;
    const deckBaseY = chassisBaseY + chassisH;
    const topDeckY = deckBaseY + towerH;
    const topDeckH = 0.22 * S;
    const topW = baseW * wallTaper + 0.56 * S;
    const topD = baseD * wallTaper + 0.56 * S;

    const L = strictLayout({
        S,
        towerFloors,
        hasArmorShieldsAndRam,
        rWheel,
        wheelW,
        rAxle: 0.11 * S,
        rHub: 0.17 * S,
        baseW,
        baseD,
        axleZ: baseD * 0.35,
        wheelX: baseW * 0.5 + wheelW * 0.52,
        chassisBaseY,
        chassisH,
        deckBaseY,
        floorH,
        towerH,
        wallTaper,
        topDeckY,
        topDeckH,
        topW,
        topD,
        parapetH: 0.96 * S,
        roofH: 1.56 * S,
        roofPitchH: 0.72 * S,
        bridgeW: topW * 0.58,
        bridgeLen: 2.08 * S,
        bridgeThick: 0.14 * S,
        openAngleRad: drawbridgeOpen * (Math.PI * 0.47)
    });

    const halfWAt = (u) => L.baseW * 0.5 * (1 - (1 - L.wallTaper) * u);
    const halfDAt = (u) => L.baseD * 0.5 * (1 - (1 - L.wallTaper) * u);

    const matOak = makeMat('mat_siege_oak', 'wood_natural', { color: pal.oak, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matDarkWood = makeMat('mat_siege_darkwood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matHide = makeMat('mat_siege_hide', 'secondary_trim', { color: pal.hide, roughness: 0.86, metalness: 0.02, microKind: 'leather' });
    const matCloth = makeMat('mat_siege_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matWheelWood = makeMat('mat_siege_wheel_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.74, metalness: 0.03, aoAxis: 'radial_y', microKind: 'wood' });
    const matWheelIron = makeMat('mat_siege_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y', microKind: 'metal' });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siege_oak) matByName.mat_siege_oak.color.set(p.oak);
        if (matByName.mat_siege_darkwood) matByName.mat_siege_darkwood.color.set(p.darkWood);
        if (matByName.mat_siege_wheel_wood) matByName.mat_siege_wheel_wood.color.set(p.darkWood);
        if (matByName.mat_siege_hide) matByName.mat_siege_hide.color.set(p.hide);
        if (matByName.mat_siege_cloth) matByName.mat_siege_cloth.color.set(p.cloth);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_wheel_iron) matByName.mat_siege_wheel_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(g);
            setDayEmissive(matByName.mat_siege_ember, g, 0.18);
            setNightEmissive(matByName.mat_siege_ember, g, 1.55);
        }
    });

    // ---- 1. Rolling Wheel & Heavy Timber Chassis ----
    const wheelDiscGeo = makeLatheProfile([
        [0, -L.wheelW * 0.44], [L.rWheel * 0.88, -L.wheelW * 0.44], [L.rWheel * 0.92, -L.wheelW * 0.36],
        [L.rWheel * 0.92, L.wheelW * 0.36], [L.rWheel * 0.88, L.wheelW * 0.44], [0, L.wheelW * 0.44]
    ], 14);
    const wheelRimGeo = makeLatheProfile([
        [0, -L.wheelW * 0.48], [L.rWheel * 0.91, -L.wheelW * 0.48], [L.rWheel, -L.wheelW * 0.40],
        [L.rWheel, L.wheelW * 0.40], [L.rWheel * 0.91, L.wheelW * 0.48], [0, L.wheelW * 0.48]
    ], 16);
    const wheelHubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.62], [L.rHub, -L.wheelW * 0.62], [L.rHub * 1.12, -L.wheelW * 0.44],
        [L.rHub * 1.12, L.wheelW * 0.44], [L.rHub, L.wheelW * 0.62], [0, L.wheelW * 0.62]
    ], 12);
    const spokeGeo = makeRoundedBox(L.wheelW * 0.96, L.rWheel * 1.72, 0.11 * S, 0.02 * S, 1, 2.5);

    for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['rl', 1, -1], ['rr', -1, -1]]) {
        const wPivot = mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelX, L.rWheel, sz * L.axleZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        const wRim = makeMesh(`wheel_${tag}_iron_rim`, wheelRimGeo, matWheelIron);
        wRim.rotation.z = Math.PI * 0.5;
        const wDisc = makeMesh(`wheel_${tag}_wood_disc`, wheelDiscGeo, matWheelWood);
        wDisc.rotation.z = Math.PI * 0.5;
        const wHub = makeMesh(`wheel_${tag}_hub`, wheelHubGeo, matWheelIron);
        wHub.rotation.z = Math.PI * 0.5;
        wPivot.add(wRim, wDisc, wHub);
        for (let k = 0; k < 3; k++) {
            const sp = makeMesh(`wheel_${tag}_spoke_${k}`, spokeGeo, matDarkWood);
            sp.rotation.x = (k * Math.PI) / 3;
            wPivot.add(sp);
        }
        const pin = makeMesh(`wheel_${tag}_linchpin`, makeRoundedBox(0.06 * S, 0.24 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBrass);
        pin.position.set(sx * (L.wheelW * 0.60), 0, 0);
        wPivot.add(pin);
    }
    wheelDiscGeo.dispose(); wheelRimGeo.dispose(); wheelHubGeo.dispose(); spokeGeo.dispose();

    const axleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelX * 2 + 0.06 * S, L.rAxle * 2, L.rAxle * 2, 0.03 * S, 1, 2.5));
    for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
        const ax = markNamedPart(makeMesh(`siege_axle_${tag}`, axleGeo, matDarkWood));
        ax.position.set(0, L.rWheel, sz * L.axleZ);
        animGroup.add(ax);
        for (const sx of [-1, 1]) {
            const block = makeMesh(`axle_pillow_${tag}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.26 * S, 0.28 * S, 0.34 * S, 0.03 * S, 1, 2.5), matIron);
            block.position.set(sx * (L.baseW * 0.44), L.rWheel + 0.14 * S, sz * L.axleZ);
            animGroup.add(block);
        }
    }
    axleGeo.dispose();

    const chassisDeck = markNamedPart(makeMesh('siege_chassis_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.36 * S, L.chassisH, L.baseD + 0.44 * S, 0.05 * S, 2, 2.45)), matDarkWood));
    chassisDeck.position.set(0, L.chassisBaseY + L.chassisH * 0.5, 0);
    animGroup.add(chassisDeck);

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, L.baseD + 0.72 * S, 0.04 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const skid = makeMesh(`chassis_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matDarkWood);
        skid.position.set(sx * (L.baseW * 0.5 + 0.08 * S), L.chassisBaseY + L.chassisH * 0.48, 0);
        animGroup.add(skid);
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`chassis_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.28 * S, 0.30 * S, 0.18 * S, 0.03 * S, 1, 2.5), matIron);
            cap.position.set(sx * (L.baseW * 0.5 + 0.08 * S), L.chassisBaseY + L.chassisH * 0.48, sz * (L.baseD * 0.5 + 0.30 * S));
            animGroup.add(cap);
        }
    }
    skidGeo.dispose();

    // ---- 2. Tapered Multi-Story Timber Shaft & Bracing ----
    const towerCore = markNamedPart(makeMesh('siege_tower_shaft', makeRoundedBox(L.baseW, L.towerH, L.baseD, 0.08 * S, 2, 2.4, L.wallTaper), matOak));
    towerCore.position.set(0, L.deckBaseY + L.towerH * 0.5 - 0.03 * S, 0);
    animGroup.add(towerCore);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `tower_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (halfWAt(0) + 0.04 * S), L.deckBaseY - 0.06 * S, sz * (halfDAt(0) + 0.04 * S)],
                [sx * (halfWAt(1) + 0.04 * S), L.topDeckY + 0.06 * S, sz * (halfDAt(1) + 0.04 * S)],
                0.115 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }

    const rivetGeo = new THREE.CylinderGeometry(0.035 * S, 0.035 * S, 0.05 * S, 6);
    for (let f = 1; f < L.towerFloors; f++) {
        const u = f / L.towerFloors;
        const yBelt = L.deckBaseY + f * L.floorH;
        const bw = halfWAt(u) * 2 + 0.24 * S;
        const bd = halfDAt(u) * 2 + 0.24 * S;
        const belt = makeMesh(`tower_floor_belt_${f}`, bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.16 * S, bd, 0.03 * S, 1, 2.5)), matDarkWood);
        belt.position.set(0, yBelt, 0);
        animGroup.add(belt);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const strap = makeMesh(`belt_strap_${f}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.24 * S, 0.20 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
                strap.position.set(sx * (bw * 0.5 - 0.08 * S), yBelt, sz * (bd * 0.5 - 0.08 * S));
                animGroup.add(strap);
            }
        }
    }

    const frontSlitGeo = makeRecessedPanel(0.46 * S, 0.64 * S, 0.16 * S, 0.09 * S, 0.08 * S, 0.015 * S);
    const sideSlitLGeo = makeRecessedPanel(0.16 * S, 0.64 * S, 0.46 * S, 0.09 * S, 0.08 * S, 0.015 * S, { upAxis: '+x' });
    const sideSlitRGeo = makeRecessedPanel(0.16 * S, 0.64 * S, 0.46 * S, 0.09 * S, 0.08 * S, 0.015 * S, { upAxis: '-x' });

    for (let f = 0; f < L.towerFloors; f++) {
        const u0 = f / L.towerFloors;
        const u1 = (f + 1) / L.towerFloors;
        const y0 = L.deckBaseY + f * L.floorH + 0.08 * S;
        const y1 = L.deckBaseY + (f + 1) * L.floorH - 0.08 * S;
        const uMid = (f + 0.54) / L.towerFloors;
        const yMid = L.deckBaseY + (f + 0.54) * L.floorH;

        for (const sx of [-1, 1]) {
            makeStrutBetween(`brace_side_${f}_${sx > 0 ? 'l' : 'r'}_a`, [sx * (halfWAt(u0) + 0.04 * S), y0, halfDAt(u0) * 0.88], [sx * (halfWAt(u1) + 0.04 * S), y1, -halfDAt(u1) * 0.88], 0.055 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`brace_side_${f}_${sx > 0 ? 'l' : 'r'}_b`, [sx * (halfWAt(u0) + 0.04 * S), y0, -halfDAt(u0) * 0.88], [sx * (halfWAt(u1) + 0.04 * S), y1, halfDAt(u1) * 0.88], 0.055 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
            if (f >= 1) {
                const sw = makeMesh(`side_embrasure_${f}_${sx > 0 ? 'l' : 'r'}`, sx > 0 ? sideSlitLGeo : sideSlitRGeo, matDarkWood);
                sw.position.set(sx * (halfWAt(uMid) + 0.06 * S), yMid, 0);
                animGroup.add(sw);
            }
        }
        if (f >= 1) {
            const fw = makeMesh(`front_embrasure_${f}`, frontSlitGeo, matDarkWood);
            fw.position.set(0, yMid, halfDAt(uMid) + 0.06 * S);
            animGroup.add(fw);
        }
    }
    frontSlitGeo.dispose(); sideSlitLGeo.dispose(); sideSlitRGeo.dispose();

    // ---- 3. Rear Entry Vestibule & Exterior Climbing Ladder (Back-3/4 Detail) ----
    const rearPortal = markNamedPart(makeMesh('siege_rear_portal', makeRecessedPanel(0.98 * S, 1.32 * S, 0.24 * S, 0.12 * S, 0.18 * S, 0.02 * S, { upAxis: '-z' }), matDarkWood));
    rearPortal.position.set(0, L.deckBaseY + 0.66 * S, -(halfDAt(0.18) + 0.06 * S));
    animGroup.add(rearPortal);

    const ladHalfW = 0.28 * S;
    const ladXOff = 0.56 * S;
    for (const side of [-1, 1]) {
        const lx = ladXOff + side * ladHalfW;
        makeStrutBetween(
            `rear_ladder_rail_${side > 0 ? 'l' : 'r'}`,
            [lx, L.deckBaseY + 0.04 * S, -(halfDAt(0) + 0.14 * S)],
            [lx, L.topDeckY + 0.24 * S, -(halfDAt(1) + 0.14 * S)],
            0.042 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S }
        );
    }
    const rungCount = Math.max(6, Math.round(L.towerH / (0.42 * S)));
    for (let r = 1; r < rungCount; r++) {
        const u = r / rungCount;
        const ry = L.deckBaseY + u * L.towerH;
        const rz = -(halfDAt(u) + 0.14 * S);
        makeStrutBetween(`rear_ladder_rung_${r}`, [ladXOff - ladHalfW, ry, rz], [ladXOff + ladHalfW, ry, rz], 0.026 * S, matOak, { parent: animGroup, embed: 0.02 * S });
    }

    // ---- 4. Top Assault Deck, Corbels, Battlements, Winch & Pent-Roof ----
    const topDeck = markNamedPart(makeMesh('siege_top_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.topW, L.topDeckH, L.topD, 0.04 * S, 2, 2.45)), matDarkWood));
    topDeck.position.set(0, L.topDeckY + L.topDeckH * 0.5 - 0.04 * S, 0);
    animGroup.add(topDeck);

    const corbelBotU = Math.max(0.5, 1 - (0.56 * S) / L.towerH);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(`corbel_x_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * halfWAt(corbelBotU), L.topDeckY - 0.54 * S, sz * halfDAt(corbelBotU) * 0.72], [sx * (L.topW * 0.46), L.topDeckY - 0.02 * S, sz * halfDAt(1) * 0.72], 0.065 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S });
            makeStrutBetween(`corbel_z_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * halfWAt(corbelBotU) * 0.72, L.topDeckY - 0.54 * S, sz * halfDAt(corbelBotU)], [sx * halfWAt(1) * 0.72, L.topDeckY - 0.02 * S, sz * (L.topD * 0.46)], 0.065 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S });
        }
    }

    const deckFloorY = L.topDeckY + L.topDeckH - 0.04 * S;
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.parapetH * 0.62, L.topD - 0.16 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const sw = makeMesh(`parapet_side_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matOak);
        sw.position.set(sx * (L.topW * 0.5 - 0.09 * S), deckFloorY + L.parapetH * 0.30, 0);
        animGroup.add(sw);
        for (let m = 0; m < 3; m++) {
            const mz = -L.topD * 0.34 + m * (L.topD * 0.34);
            const merlon = makeMesh(`merlon_side_${sx > 0 ? 'l' : 'r'}_${m}`, makeRoundedBox(0.18 * S, L.parapetH * 0.46, 0.46 * S, 0.03 * S, 1, 2.5), matOak);
            merlon.position.set(sx * (L.topW * 0.5 - 0.09 * S), deckFloorY + L.parapetH * 0.78, mz);
            merlon.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(merlon);
        }
    }
    sideWallGeo.dispose();

    const rearParapet = makeMesh('parapet_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.topW - 0.24 * S, L.parapetH * 0.62, 0.16 * S, 0.03 * S, 1, 2.5)), matOak);
    rearParapet.position.set(0, deckFloorY + L.parapetH * 0.30, -(L.topD * 0.5 - 0.09 * S));
    animGroup.add(rearParapet);
    for (const mx of [-L.topW * 0.30, 0, L.topW * 0.30]) {
        const mRear = makeMesh(`merlon_rear_${mx > 0 ? 'l' : mx < 0 ? 'r' : 'c'}`, makeRoundedBox(0.44 * S, L.parapetH * 0.44, 0.18 * S, 0.03 * S, 1, 2.5), matOak);
        mRear.position.set(mx, deckFloorY + L.parapetH * 0.78, -(L.topD * 0.5 - 0.09 * S));
        animGroup.add(mRear);
    }

    const frontFlankW = (L.topW - L.bridgeW) * 0.5 - 0.08 * S;
    for (const sx of [-1, 1]) {
        const postX = sx * (L.bridgeW * 0.5 + frontFlankW * 0.5 + 0.04 * S);
        const fPillar = makeMesh(`front_sheave_post_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(Math.max(0.24 * S, frontFlankW), L.parapetH + 0.48 * S, 0.22 * S, 0.03 * S, 1, 2.5)), matDarkWood);
        fPillar.position.set(postX, deckFloorY + (L.parapetH + 0.48 * S) * 0.5 - 0.02 * S, L.topD * 0.5 - 0.12 * S);
        animGroup.add(fPillar);
        const ironCap = makeMesh(`front_sheave_cap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(Math.max(0.28 * S, frontFlankW + 0.04 * S), 0.14 * S, 0.26 * S, 0.02 * S, 1, 2.5), matIron);
        ironCap.position.set(postX, deckFloorY + L.parapetH + 0.44 * S, L.topD * 0.5 - 0.12 * S);
        animGroup.add(ironCap);
    }

    // Top-down interior detail: iron-geared drawbridge winch drum
    const winchZ = -0.14 * S;
    const winchY = deckFloorY + 0.52 * S;
    const winchDrum = markNamedPart(makeMesh('siege_winch_drum', makeLatheProfile([
        [0, -0.58 * S], [0.22 * S, -0.58 * S], [0.22 * S, -0.46 * S], [0.13 * S, -0.44 * S],
        [0.13 * S, 0.44 * S], [0.22 * S, 0.46 * S], [0.22 * S, 0.58 * S], [0, 0.58 * S]
    ], 12), matDarkWood));
    winchDrum.rotation.z = Math.PI * 0.5;
    winchDrum.position.set(0, winchY, winchZ);
    animGroup.add(winchDrum);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`winch_frame_a_${sx > 0 ? 'l' : 'r'}`, [sx * 0.56 * S, deckFloorY - 0.02 * S, winchZ + 0.24 * S], [sx * 0.56 * S, winchY + 0.08 * S, winchZ], 0.045 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`winch_frame_b_${sx > 0 ? 'l' : 'r'}`, [sx * 0.56 * S, deckFloorY - 0.02 * S, winchZ - 0.24 * S], [sx * 0.56 * S, winchY + 0.08 * S, winchZ], 0.045 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    // Asymmetric rear archer pent-roof shelter
    const shelterZ = -L.topD * 0.22;
    const shelterD = L.topD * 0.58;
    const shelterW = L.topW + 0.24 * S;
    const roofBaseY = deckFloorY + L.roofH;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `roof_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.topW * 0.44), deckFloorY - 0.02 * S, shelterZ + sz * (shelterD * 0.42)],
                [sx * (L.topW * 0.44), roofBaseY + 0.06 * S, shelterZ + sz * (shelterD * 0.42)],
                0.068 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }
    const pentRoof = markNamedPart(makeMesh('siege_pent_roof', makeFlaredRoof(shelterW, L.roofPitchH, shelterD + 0.26 * S, 0.14 * S, 0.08 * S, { ridgeAxis: 'x' }), matDarkWood));
    pentRoof.position.set(0, roofBaseY, shelterZ);
    animGroup.add(pentRoof);

    const roofRidge = makeMesh('siege_roof_ridge', bakeConvexEdgeHighlight(makeRoundedBox(shelterW + 0.14 * S, 0.16 * S, 0.20 * S, 0.03 * S, 1, 2.5)), matIron);
    roofRidge.position.set(0, roofBaseY + L.roofPitchH + 0.05 * S, shelterZ);
    animGroup.add(roofRidge);

    // ---- 5. Hinged Front Boarding Drawbridge & Hoist Chains ----
    const hingeY = deckFloorY + 0.04 * S;
    const hingeZ = L.topD * 0.5 - 0.02 * S;
    const drawbridgePivot = mountPivotAtLocal('drawbridge_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'drawbridge_ramp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 95] }, defaultOpenRatio: drawbridgeOpen
    });
    const drawbridgeOffset = makeOffsetGroup(drawbridgePivot, 'drawbridge_offset', { rot: [L.openAngleRad, 0, 0] });

    const bridgeSlab = markNamedPart(makeMesh('siege_drawbridge_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeLen, L.bridgeThick, 0.03 * S, 2, 2.5)), matOak));
    bridgeSlab.position.set(0, L.bridgeLen * 0.5, 0);
    drawbridgeOffset.add(bridgeSlab);

    for (const sx of [-1, 1]) {
        const edgeBand = makeMesh(`drawbridge_band_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, L.bridgeLen + 0.04 * S, L.bridgeThick + 0.04 * S, 0.02 * S, 1, 2.5), matIron);
        edgeBand.position.set(sx * (L.bridgeW * 0.5 - 0.05 * S), L.bridgeLen * 0.5, 0);
        drawbridgeOffset.add(edgeBand);
        const hingeKnuckle = makeMesh(`drawbridge_hinge_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, 0.16 * S, 0.20 * S, 0.03 * S, 1, 2.5), matIron);
        hingeKnuckle.position.set(sx * (L.bridgeW * 0.36), 0, -0.02 * S);
        drawbridgeOffset.add(hingeKnuckle);
    }
    for (let c = 1; c <= 5; c++) {
        const cy = (c / 6) * L.bridgeLen;
        const cleat = makeMesh(`drawbridge_cleat_${c}`, makeRoundedBox(L.bridgeW - 0.18 * S, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.5), matDarkWood);
        cleat.position.set(0, cy, -(L.bridgeThick * 0.5 + 0.02 * S));
        drawbridgeOffset.add(cleat);
    }
    const spikeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.038 * S, 0.16 * S], [0, 0.28 * S]], 8);
    for (const [si, sx] of [-0.36, 0, 0.36].entries()) {
        const sp = makeMesh(`drawbridge_spike_${si}`, spikeGeo, matIron);
        sp.position.set(sx * L.bridgeW, L.bridgeLen - 0.02 * S, 0);
        drawbridgeOffset.add(sp);
    }
    spikeGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_siege_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: pal.brass, accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('drawbridge_heraldry_decal', bridgeSlab, heraldryMat, [L.bridgeW * 0.68, L.bridgeW * 0.68], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: drawbridgeOffset
    });

    // Physically coupled hoist chains connecting parapet sheaves to bridge rings at current openAngleRad
    const chainAttachDist = L.bridgeLen * 0.78;
    const ringWorldY = hingeY + Math.cos(L.openAngleRad) * chainAttachDist;
    const ringWorldZ = hingeZ + Math.sin(L.openAngleRad) * chainAttachDist;
    for (const sx of [-1, 1]) {
        const postX = sx * (L.bridgeW * 0.5 + frontFlankW * 0.5 + 0.04 * S);
        makeStrutBetween(
            `drawbridge_chain_${sx > 0 ? 'l' : 'r'}`,
            [postX, deckFloorY + L.parapetH + 0.36 * S, L.topD * 0.5 - 0.06 * S],
            [sx * (L.bridgeW * 0.48), ringWorldY, ringWorldZ],
            0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // ---- 6. Asymmetric War Brazier & Hanging Siege Lantern (Night Focal Accents) ----
    const brazX = L.topW * 0.5 + 0.24 * S;
    const brazY = deckFloorY + 0.88 * S;
    const brazZ = L.topD * 0.24;
    makeStrutBetween('brazier_arm_top', [L.topW * 0.46, brazY + 0.02 * S, brazZ], [brazX, brazY + 0.02 * S, brazZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('brazier_arm_brace', [L.topW * 0.46, brazY - 0.36 * S, brazZ], [brazX - 0.06 * S, brazY - 0.02 * S, brazZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const brazierBowl = markNamedPart(makeMesh('siege_war_brazier', makeLatheProfile([
        [0, 0], [0.14 * S, 0.02 * S], [0.22 * S, 0.24 * S], [0.24 * S, 0.30 * S], [0.18 * S, 0.30 * S], [0.15 * S, 0.14 * S], [0, 0.12 * S]
    ], 10), matIron));
    brazierBowl.position.set(brazX, brazY - 0.04 * S, brazZ);
    const brazierEmber = makeMesh('siege_brazier_coal', makeLatheProfile([
        [0, 0], [0.15 * S, 0.02 * S], [0.12 * S, 0.15 * S], [0, 0.22 * S]
    ], 10), matEmber, false);
    brazierEmber.position.set(brazX, brazY + 0.10 * S, brazZ);
    animGroup.add(brazierBowl, brazierEmber);

    const lanY = L.deckBaseY + 1.05 * S;
    const lanX = -(halfWAt(0.24) + 0.24 * S);
    const lanZ = halfDAt(0.24) + 0.18 * S;
    makeStrutBetween('lantern_bracket', [-(halfWAt(0.24) - 0.02 * S), lanY + 0.28 * S, halfDAt(0.24)], [lanX, lanY + 0.28 * S, lanZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_chain', [lanX, lanY + 0.28 * S, lanZ], [lanX, lanY + 0.10 * S, lanZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanCage = makeMesh('siege_lantern_cap', makeRoundedBox(0.22 * S, 0.10 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
    lanCage.position.set(lanX, lanY + 0.10 * S, lanZ);
    const lanGlow = makeMesh('siege_lantern_core', makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.03 * S, 1, 2.5), matEmber, false);
    lanGlow.position.set(lanX, lanY - 0.04 * S, lanZ);
    const lanBot = makeMesh('siege_lantern_base', makeRoundedBox(0.20 * S, 0.07 * S, 0.20 * S, 0.02 * S, 1, 2.5), matIron);
    lanBot.position.set(lanX, lanY - 0.18 * S, lanZ);
    animGroup.add(lanCage, lanGlow, lanBot);

    // ---- 7. Structure Knob: Rawhide Mantlets, Slung Battering Ram & Skinned War Banner ----
    if (hasArmorShieldsAndRam) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 1.04 * S, 0.09 * S, 0.03 * S, 1, 2.5));
        for (let f = 0; f < Math.min(2, L.towerFloors); f++) {
            const u = (f + 0.5) / L.towerFloors;
            const sy = L.deckBaseY + (f + 0.5) * L.floorH;
            for (const sx of [-1, 1]) {
                const sh = makeMesh(`front_mantlet_${f}_${sx > 0 ? 'l' : 'r'}`, shieldGeo, matHide);
                sh.position.set(sx * (halfWAt(u) * 0.48), sy, halfDAt(u) + 0.07 * S);
                sh.rotation.z = (rand() - 0.5) * 0.04;
                animGroup.add(sh);
                const boss = makeMesh(`mantlet_boss_${f}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
                boss.rotation.x = Math.PI * 0.5;
                boss.position.set(sx * (halfWAt(u) * 0.48), sy, halfDAt(u) + 0.13 * S);
                animGroup.add(boss);
            }
        }
        shieldGeo.dispose();

        // Slung under-chassis wooden battering ram with forged iron ram-head
        const ramY = L.rWheel + 0.02 * S;
        const ramLen = L.baseD + 1.05 * S;
        const ramLog = markNamedPart(makeMesh('siege_battering_ram', makeLatheProfile([
            [0, -ramLen * 0.48], [0.16 * S, -ramLen * 0.48], [0.19 * S, 0], [0.18 * S, ramLen * 0.36], [0, ramLen * 0.36]
        ], 10), matDarkWood));
        ramLog.rotation.x = Math.PI * 0.5;
        ramLog.position.set(0, ramY, 0.22 * S);
        const ramHead = makeMesh('siege_ram_iron_head', makeLatheProfile([
            [0, 0], [0.21 * S, 0], [0.23 * S, 0.22 * S], [0.17 * S, 0.44 * S], [0, 0.52 * S]
        ], 10), matIron);
        ramHead.rotation.x = Math.PI * 0.5;
        ramHead.position.set(0, ramY, 0.22 * S + ramLen * 0.34);
        animGroup.add(ramLog, ramHead);
        for (const sx of [-1, 1]) {
            for (const sz of [-0.52 * S, 0.52 * S]) {
                makeStrutBetween(`ram_sling_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * 0.36 * S, L.chassisBaseY + 0.04 * S, sz + 0.18 * S], [sx * 0.16 * S, ramY + 0.12 * S, sz + 0.18 * S], 0.02 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            }
        }

        // Tall asymmetric war-banner mast & skinned fluttering pennant
        const mastX = -(L.topW * 0.42);
        const mastZ = shelterZ - shelterD * 0.34;
        const mastTopY = roofBaseY + L.roofPitchH + 1.48 * S;
        makeStrutBetween('banner_mast', [mastX, deckFloorY - 0.02 * S, mastZ], [mastX, mastTopY, mastZ], 0.042 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        const finial = makeMesh('banner_finial', makeLatheProfile([[0, 0], [0.065 * S, 0.06 * S], [0.04 * S, 0.16 * S], [0, 0.28 * S]], 8), matBrass);
        finial.position.set(mastX, mastTopY - 0.02 * S, mastZ);
        animGroup.add(finial);

        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [mastX, mastTopY - 0.38 * S, mastZ], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        });
        const flagGeo = makeSubdividedSheet(0.56 * S, 1.38 * S, 0.018 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.28, curveZ: 0.12 * S, pleatAmp: 0.03 * S, pleatCount: 2, centered: false
        });
        flagGeo.rotateX(-Math.PI * 0.5);
        flagGeo.rotateZ(Math.PI * 0.5);
        const flagRig = bindAutoSkinByAxis('siege_war_pennant', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'z', invert: true, pinRoot: true, parent: flagPivot, ignoreGroundAlign: true
        });
        flagRig.mesh.receiveShadow = false;
    }
    rivetGeo.dispose();

    // ---- 8. Mandatory Sockets & Analytical Physics Colliders ----
    addSocket('front_entry', animGroup, [0, 0, L.baseD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.roofPitchH + 0.14 * S, shelterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, deckFloorY + 0.04 * S, 0.24 * S], [0, 0, 0], { accepts: ['character_rider', 'weapon_ranged', 'prop_small'] });

    addCollider({
        name: 'col_siege_chassis', type: 'box', parentNode: animGroup,
        center: [0, (L.deckBaseY) * 0.5, 0],
        halfExtents: [L.wheelX + L.wheelW * 0.5, L.deckBaseY * 0.5, L.baseD * 0.5 + 0.36 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_siege_tower', type: 'box', parentNode: animGroup,
        center: [0, L.deckBaseY + (L.towerH + L.parapetH) * 0.5, 0],
        halfExtents: [L.topW * 0.5, (L.towerH + L.parapetH) * 0.5, L.topD * 0.5],
        layer: 'architecture'
    });
    addAutoCollider(drawbridgeOffset, { name: 'col_siege_drawbridge', type: 'box', parentNode: drawbridgeOffset, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}