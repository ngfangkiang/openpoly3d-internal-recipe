// Asset: siege_tower_drawbridge | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Articulated vinyl-chibi medieval siege tower with hinged front drawbridge, hoist winch, iron-rimmed wheels & optional battering ram/banner.

export const meta = {
    id: 'siege_tower_drawbridge',
    name: 'Siege Tower Drawbridge',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['siege_engine', 'articulated_drawbridge', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['siege_tower', 'drawbridge', 'medieval', 'tower', 'fortification', 'war_machine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironclad_oak', options: ['ironclad_oak', 'royal_crimson', 'obsidian_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerLevels: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        drawbridgeOpen: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.05 },
        hasBatteringRamAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironclad Assault Tower',
            values: { colorway: 'ironclad_oak', accentColor: '', towerLevels: 3, drawbridgeOpen: 0.45, hasBatteringRamAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mantlet Tower',
            values: { colorway: 'ironclad_oak', accentColor: '', towerLevels: 2, drawbridgeOpen: 0.0, hasBatteringRamAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Belfry',
            values: { colorway: 'royal_crimson', accentColor: '', towerLevels: 4, drawbridgeOpen: 0.85, hasBatteringRamAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Siege Brazier',
            values: { colorway: 'obsidian_siege', accentColor: '#FF8A2B', towerLevels: 3, drawbridgeOpen: 0.65, hasBatteringRamAndBanner: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Deployed Ramp Tall Tower',
            values: { colorway: 'royal_crimson', accentColor: '#E6B84C', towerLevels: 4, drawbridgeOpen: 0.95, hasBatteringRamAndBanner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_battering_ram', 'castle_stone_battlement', 'medieval_trebuchet_catapult', 'iron_portcullis_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, inferWorldTerrainRoleProfile,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironclad_oak', 'royal_crimson', 'obsidian_siege'], 'ironclad_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerLevels = clampInt(options.towerLevels, 2, 4, 3);
    const drawbridgeOpen = clamp(options.drawbridgeOpen, 0.0, 1.0, 0.45);
    const hasBatteringRamAndBanner = options.hasBatteringRamAndBanner !== undefined ? Boolean(options.hasBatteringRamAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerLevels, drawbridgeOpen, hasBatteringRamAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironclad_oak: { wood: '#9C6B3F', darkWood: '#634022', hide: '#7A583A', iron: '#3A414A', brass: '#D4A24C', cloth: '#2F6FD6', glow: '#FF9E2C' },
        royal_crimson: { wood: '#946238', darkWood: '#56341C', hide: '#6B4830', iron: '#434B56', brass: '#E2B454', cloth: '#B8323E', glow: '#FFAE38' },
        obsidian_siege: { wood: '#6E553E', darkWood: '#423123', hide: '#4E433A', iron: '#2B3038', brass: '#C49244', cloth: '#7A2838', glow: '#FF7B24' }
    };
    const pal = PALETTES[colorway] || PALETTES.ironclad_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheelVal = 0.56 * S;
    const chassisYVal = rWheelVal + 0.14 * S;
    const tierHVal = 1.28 * S;
    const hullHVal = towerLevels * tierHVal;
    const deckYVal = chassisYVal + 0.24 * S + hullHVal;
    const baseWVal = 2.68 * S;
    const baseDVal = 3.05 * S;
    const hullTaperVal = 0.86;
    const topWVal = baseWVal * hullTaperVal;
    const topDVal = baseDVal * hullTaperVal;

    const L = strictLayout({
        S,
        towerLevels,
        drawbridgeOpen,
        hasBatteringRamAndBanner,
        rWheel: rWheelVal,
        wheelThick: 0.28 * S,
        rHub: 0.18 * S,
        rAxle: 0.10 * S,
        wheelX: (baseWVal * 0.5) + 0.22 * S,
        axleZ: baseDVal * 0.34,
        chassisY: chassisYVal,
        chassisH: 0.28 * S,
        chassisW: baseWVal + 0.22 * S,
        chassisD: baseDVal + 0.44 * S,
        baseW: baseWVal,
        baseD: baseDVal,
        topW: topWVal,
        topD: topDVal,
        hullTaper: hullTaperVal,
        tierH: tierHVal,
        hullH: hullHVal,
        hullBotY: chassisYVal + 0.12 * S,
        deckY: deckYVal,
        deckW: topWVal + 0.42 * S,
        deckD: topDVal + 0.36 * S,
        deckThick: 0.18 * S,
        parapetH: 0.88 * S,
        bridgeW: topWVal * 0.72,
        bridgeLen: 2.35 * S,
        bridgeThick: 0.14 * S,
        bridgeHingeY: deckYVal + 0.10 * S,
        bridgeHingeZ: (topDVal + 0.36 * S) * 0.5 + 0.04 * S,
        gallowsH: 2.08 * S,
        rPulley: 0.16 * S,
        rWinch: 0.14 * S,
        roofW: topWVal + 0.64 * S,
        roofD: (topDVal + 0.36 * S) * 0.62,
        roofPitchH: 0.72 * S,
        roofThick: 0.12 * S,
        roofSag: 0.07 * S,
        roofZ: -(topDVal + 0.36 * S) * 0.20,
        roofBaseY: deckYVal + 1.56 * S,
        rRam: 0.20 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_siege_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matDarkWood = makeMat('mat_siege_timber_dark', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matHide = makeMat('mat_siege_hide', 'primary_surface', { color: pal.hide, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matWheelWood = makeMat('mat_siege_wheel_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_siege_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matCloth = makeMat('mat_siege_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, side: THREE.DoubleSide, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironclad_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_siege_timber_dark) matByName.mat_siege_timber_dark.color.set(p.darkWood);
        if (matByName.mat_siege_wheel_wood) matByName.mat_siege_wheel_wood.color.set(p.darkWood);
        if (matByName.mat_siege_hide) matByName.mat_siege_hide.color.set(p.hide);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_wheel_iron) matByName.mat_siege_wheel_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_cloth) matByName.mat_siege_cloth.color.set(p.cloth);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(g);
            setDayEmissive(matByName.mat_siege_ember, g, 0.26);
            setNightEmissive(matByName.mat_siege_ember, g, 1.55);
        }
    });

    // --- 1. Wheeled Undercarriage & Heavy Timber Chassis ---
    const chassisGroup = animGroup;
    const chassisBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.chassisH, L.chassisD, 0.04 * S, 2, L.smooth));
    const chassisPlankMesh = markNamedPart(makeMesh('siege_chassis_deck', makeRoundedBox(L.chassisW, L.chassisH * 0.78, L.chassisD - 0.14 * S, 0.04 * S, 2, L.smooth), matDarkWood));
    chassisPlankMesh.position.set(0, L.chassisY, 0);
    chassisGroup.add(chassisPlankMesh);

    for (const sx of [-1, 1]) {
        const rail = makeMesh(`chassis_side_rail_${sx > 0 ? 'l' : 'r'}`, chassisBeamGeo, matDarkWood);
        rail.position.set(sx * (L.chassisW * 0.5 - 0.14 * S), L.chassisY, 0);
        chassisGroup.add(rail);
    }
    chassisBeamGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.16 * S, L.chassisH * 0.92, 0.26 * S, 0.04 * S, 2, L.smooth));
    for (const sz of [-1, 1]) {
        const bumper = makeMesh(`chassis_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matDarkWood);
        bumper.position.set(0, L.chassisY + 0.01 * S, sz * (L.chassisD * 0.5 - 0.08 * S));
        chassisGroup.add(bumper);
    }
    bumperGeo.dispose();

    const pillowGeo = makeRoundedBox(0.24 * S, 0.34 * S, 0.34 * S, 0.03 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const az = sz * L.axleZ;
        makeStrutBetween(`siege_axle_${sz > 0 ? 'f' : 'r'}`, [-L.wheelX - 0.04 * S, L.rWheel, az], [L.wheelX + 0.04 * S, L.rWheel, az], L.rAxle, matIron, { parent: chassisGroup, embed: 0.04 * S, radialSeg: 10 });
        for (const sx of [-1, 1]) {
            const pb = makeMesh(`axle_pillow_${sz > 0 ? 'f' : 'r'}_${sx > 0 ? 'l' : 'r'}`, pillowGeo, matIron);
            pb.position.set(sx * (L.chassisW * 0.5 - 0.14 * S), L.rWheel + 0.10 * S, az);
            chassisGroup.add(pb);
        }
    }
    pillowGeo.dispose();

    // 4 Sculpted Iron-Rimmed Siege Wheels (X-axis lathe rotated -PI/2 around Z, radial_x AO)
    const wheelDrumProfile = [
        [0, -L.wheelThick * 0.5], [L.rWheel * 0.88, -L.wheelThick * 0.5], [L.rWheel * 0.92, -L.wheelThick * 0.42],
        [L.rWheel * 0.92, L.wheelThick * 0.42], [L.rWheel * 0.88, L.wheelThick * 0.5], [0, L.wheelThick * 0.5]
    ];
    const wheelRimProfile = [
        [L.rWheel * 0.86, -L.wheelThick * 0.53], [L.rWheel, -L.wheelThick * 0.49], [L.rWheel, L.wheelThick * 0.49],
        [L.rWheel * 0.86, L.wheelThick * 0.53], [L.rWheel * 0.86, -L.wheelThick * 0.53]
    ];
    const hubCapProfile = [
        [0, -L.wheelThick * 0.66], [L.rHub, -L.wheelThick * 0.62], [L.rHub * 1.15, -L.wheelThick * 0.46],
        [L.rHub * 1.15, L.wheelThick * 0.46], [L.rHub, L.wheelThick * 0.62], [0, L.wheelThick * 0.66]
    ];
    const wheelWoodGeo = makeLatheProfile(wheelDrumProfile, 16);
    wheelWoodGeo.rotateZ(-Math.PI * 0.5);
    const wheelTireGeo = makeLatheProfile(wheelRimProfile, 16);
    wheelTireGeo.rotateZ(-Math.PI * 0.5);
    const wheelHubGeo = makeLatheProfile(hubCapProfile, 12);
    wheelHubGeo.rotateZ(-Math.PI * 0.5);
    const spokeGeo = makeRoundedBox(L.wheelThick * 1.06, L.rWheel * 1.66, 0.11 * S, 0.02 * S, 1, 2.5);
    const rivetWheelGeo = makeRoundedBox(0.04 * S, 0.06 * S, 0.06 * S, 0.01 * S, 1, 2.4);

    const wheelConfigs = [
        ['fl', 1, 1], ['fr', -1, 1], ['rl', 1, -1], ['rr', -1, -1]
    ];
    for (const [wTag, sx, sz] of wheelConfigs) {
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${wTag}_pivot`, chassisGroup, [sx * L.wheelX, L.rWheel, sz * L.axleZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wPivot.add(makeMesh(`wheel_${wTag}_disc`, wheelWoodGeo, matWheelWood));
        wPivot.add(makeMesh(`wheel_${wTag}_tire`, wheelTireGeo, matWheelIron));
        wPivot.add(makeMesh(`wheel_${wTag}_hub`, wheelHubGeo, matWheelIron));
        for (let sp = 0; sp < 2; sp++) {
            const spoke = makeMesh(`wheel_${wTag}_spoke_${sp}`, spokeGeo, matWheelIron);
            spoke.rotation.x = sp * Math.PI * 0.5 + (sz > 0 ? 0.2 : -0.2);
            wPivot.add(spoke);
        }
        for (let rv = 0; rv < 6; rv++) {
            const ang = (rv / 6) * Math.PI * 2;
            const rivet = makeMesh(`wheel_${wTag}_rivet_${rv}`, rivetWheelGeo, matBrass, false);
            rivet.position.set(sx * (L.wheelThick * 0.50), Math.cos(ang) * L.rWheel * 0.72, Math.sin(ang) * L.rWheel * 0.72);
            wPivot.add(rivet);
        }
    }
    wheelWoodGeo.dispose(); wheelTireGeo.dispose(); wheelHubGeo.dispose(); spokeGeo.dispose(); rivetWheelGeo.dispose();

    // --- 2. Tapered Multi-Tier Timber Siege Tower Hull ---
    const towerHull = markNamedPart(makeMesh('siege_tower_hull', makeRoundedBox(L.baseW, L.hullH, L.baseD, 0.07 * S, 2, L.smooth, L.hullTaper), matWood));
    towerHull.position.set(0, L.hullBotY + L.hullH * 0.5, 0);
    chassisGroup.add(towerHull);

    // Helper: evaluate tapered hull half-width and half-depth at world Y
    const evalHalfW = (y) => (L.baseW * 0.5) * (1 - (1 - L.hullTaper) * clamp((y - L.hullBotY) / L.hullH, 0, 1, 0));
    const evalHalfD = (y) => (L.baseD * 0.5) * (1 - (1 - L.hullTaper) * clamp((y - L.hullBotY) / L.hullH, 0, 1, 0));

    // Heavy corner timber posts following exact batter slope
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `tower_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.baseW * 0.5 - 0.03 * S), L.hullBotY - 0.04 * S, sz * (L.baseD * 0.5 - 0.03 * S)],
                [sx * (L.topW * 0.5 - 0.03 * S), L.deckY + 0.04 * S, sz * (L.topD * 0.5 - 0.03 * S)],
                0.13 * S, matDarkWood, { parent: chassisGroup, embed: 0.04 * S, radialSeg: 8 }
            );
        }
    }

    // Horizontal tier tie-beams, iron corner brackets, rawhide front mantlets & diagonal X-bracing
    const slitFrameGeo = makeRecessedPanel(0.46 * S, 0.56 * S, 0.16 * S, 0.07 * S, 0.10 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.14 * S, 0.34 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const frontSlopeX = Math.atan2((L.baseD - L.topD) * 0.5, L.hullH);

    for (let t = 0; t < L.towerLevels; t++) {
        const yBot = L.hullBotY + t * L.tierH;
        const yTop = yBot + L.tierH;
        const yMid = (yBot + yTop) * 0.5;
        const hwBot = evalHalfW(yBot), hdBot = evalHalfD(yBot);
        const hwTop = evalHalfW(yTop), hdTop = evalHalfD(yTop);
        const hwMid = evalHalfW(yMid), hdMid = evalHalfD(yMid);

        // Tier belt band
        if (t > 0) {
            const band = makeMesh(`tower_tier_band_${t}`, bakeConvexEdgeHighlight(makeRoundedBox(hwBot * 2 + 0.16 * S, 0.16 * S, hdBot * 2 + 0.16 * S, 0.03 * S, 2, 2.4)), matDarkWood);
            band.position.set(0, yBot, 0);
            chassisGroup.add(band);
        }

        // Protective rawhide/iron-studded front mantlet slab on each upper tier
        if (t > 0 || !L.hasBatteringRamAndBanner) {
            const mantlet = makeMesh(`front_mantlet_tier_${t}`, makeRoundedBox(hwMid * 1.62, L.tierH * 0.72, 0.12 * S, 0.03 * S, 2, 2.4), matHide);
            mantlet.position.set(0, yMid, hdMid + 0.04 * S);
            mantlet.rotation.x = -frontSlopeX;
            chassisGroup.add(mantlet);

            const strap = makeMesh(`front_mantlet_strap_${t}`, makeRoundedBox(hwMid * 1.68, 0.10 * S, 0.15 * S, 0.015 * S, 1, 2.5), matIron);
            strap.position.set(0, yMid, hdMid + 0.05 * S);
            strap.rotation.x = -frontSlopeX;
            chassisGroup.add(strap);
        }

        // Side X-bracing struts & recessed arrow slits
        for (const sx of [-1, 1]) {
            const xB = sx * (hwBot + 0.04 * S), xT = sx * (hwTop + 0.04 * S);
            makeStrutBetween(`side_brace_a_${t}_${sx > 0 ? 'l' : 'r'}`, [xB, yBot + 0.10 * S, -hdBot * 0.78], [xT, yTop - 0.10 * S, hdTop * 0.78], 0.055 * S, matDarkWood, { parent: chassisGroup, embed: 0.03 * S, radialSeg: 6 });
            makeStrutBetween(`side_brace_b_${t}_${sx > 0 ? 'l' : 'r'}`, [xB + sx * 0.025 * S, yBot + 0.10 * S, hdBot * 0.78], [xT + sx * 0.025 * S, yTop - 0.10 * S, -hdTop * 0.78], 0.055 * S, matDarkWood, { parent: chassisGroup, embed: 0.03 * S, radialSeg: 6 });

            if (t >= 1) {
                const sf = makeMesh(`side_arrow_slit_${t}_${sx > 0 ? 'l' : 'r'}`, slitFrameGeo, matIron);
                sf.position.set(sx * (hwMid + 0.05 * S), yMid, 0);
                sf.rotation.y = sx * Math.PI * 0.5;
                const sg = makeMesh(`side_slit_glow_${t}_${sx > 0 ? 'l' : 'r'}`, slitGlowGeo, matEmber, false);
                sg.position.set(sx * (hwMid + 0.07 * S), yMid, 0);
                sg.rotation.y = sx * Math.PI * 0.5;
                chassisGroup.add(sf, sg);
            }
        }
    }
    slitFrameGeo.dispose(); slitGlowGeo.dispose();

    // --- 3. Rear Assault Vestibule, Exterior Ladder & Hoist Winch (Back-3/4 Polish) ---
    const rearEntryY = L.hullBotY + 0.74 * S;
    const rearEntryZ = -(evalHalfD(rearEntryY) + 0.06 * S);
    const rearDoor = markNamedPart(makeMesh('siege_rear_vestibule', makeRecessedPanel(1.06 * S, 1.42 * S, 0.28 * S, 0.11 * S, 0.20 * S, 0.02 * S), matDarkWood));
    rearDoor.position.set(-0.32 * S, rearEntryY, rearEntryZ);
    rearDoor.rotation.y = Math.PI;
    chassisGroup.add(rearDoor);

    const ladderX = 0.62 * S;
    for (const dx of [-0.22 * S, 0.22 * S]) {
        makeStrutBetween(
            `rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`,
            [ladderX + dx, L.hullBotY + 0.04 * S, -(L.baseD * 0.5 + 0.14 * S)],
            [ladderX + dx, L.deckY + 0.12 * S, -(L.topD * 0.5 + 0.16 * S)],
            0.042 * S, matDarkWood, { parent: chassisGroup, embed: 0.03 * S, radialSeg: 6 }
        );
    }
    const rungCount = Math.max(5, L.towerLevels * 3);
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 0.5) / rungCount;
        const ry = L.hullBotY + 0.16 * S + u * (L.hullH - 0.18 * S);
        const rz = -(evalHalfD(ry) + 0.15 * S);
        makeStrutBetween(`rear_ladder_rung_${r}`, [ladderX - 0.22 * S, ry, rz], [ladderX + 0.22 * S, ry, rz], 0.028 * S, matWood, { parent: chassisGroup, embed: 0.02 * S, radialSeg: 6 });
    }

    // Rear hoist winch drum mounted on upper rear gallery
    const winchY = L.deckY + 0.48 * S;
    const winchZ = -(L.deckD * 0.5 - 0.36 * S);
    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', chassisGroup, [0, winchY, winchZ], {
        role: 'hoist_winch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const winchDrumGeo = makeLatheProfile([
        [0, -0.56 * S], [L.rWinch * 1.45, -0.56 * S], [L.rWinch * 1.45, -0.48 * S],
        [L.rWinch, -0.46 * S], [L.rWinch, 0.46 * S], [L.rWinch * 1.45, 0.48 * S],
        [L.rWinch * 1.45, 0.56 * S], [0, 0.56 * S]
    ], 12);
    winchDrumGeo.rotateZ(-Math.PI * 0.5);
    winchPivot.add(makeMesh('winch_drum_mesh', winchDrumGeo, matWheelWood));
    winchDrumGeo.dispose();
    const winchCrank = makeMesh('winch_crank_arm', makeRoundedBox(0.06 * S, 0.36 * S, 0.08 * S, 0.015 * S, 1, 2.4), matIron);
    winchCrank.position.set(0.60 * S, 0.14 * S, 0);
    const winchHandle = makeMesh('winch_crank_handle', makeRoundedBox(0.22 * S, 0.07 * S, 0.07 * S, 0.015 * S, 1, 2.4), matBrass);
    winchHandle.position.set(0.70 * S, 0.28 * S, 0);
    winchPivot.add(winchCrank, winchHandle);

    // --- 4. Overhanging Fighting Deck, Parapet Merlons, Gallows & Shelter Roof ---
    const deckFloor = markNamedPart(makeMesh('siege_fighting_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.04 * S, 2, L.smooth)), matDarkWood));
    deckFloor.position.set(0, L.deckY, 0);
    chassisGroup.add(deckFloor);

    // Under-deck corbel braces
    for (const sx of [-1, 1]) {
        for (const sz of [-0.6, 0.6]) {
            makeStrutBetween(
                `deck_corbel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.topW * 0.46), L.deckY - 0.46 * S, sz * L.topD * 0.46],
                [sx * (L.deckW * 0.46), L.deckY - 0.04 * S, sz * L.deckD * 0.44],
                0.06 * S, matDarkWood, { parent: chassisGroup, embed: 0.03 * S, radialSeg: 6 }
            );
        }
    }

    // Recessed deck trapdoor hatch (top-down polish)
    const deckHatch = makeMesh('deck_trapdoor_hatch', makeRecessedPanel(0.76 * S, 0.10 * S, 0.76 * S, 0.08 * S, 0.06 * S, 0.015 * S, { upAxis: '+y' }), matWood);
    deckHatch.position.set(0, L.deckY + L.deckThick * 0.5 + 0.01 * S, -0.18 * S);
    chassisGroup.add(deckHatch);

    // Side and rear parapet walls + chunky merlons (front open for drawbridge)
    const wallThick = 0.16 * S;
    const paraY = L.deckY + L.deckThick * 0.5 + L.parapetH * 0.5 - 0.02 * S;
    for (const sx of [-1, 1]) {
        const sidePara = makeMesh(`parapet_side_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(wallThick, L.parapetH, L.deckD - 0.24 * S, 0.03 * S, 2, 2.4), matWood);
        sidePara.position.set(sx * (L.deckW * 0.5 - wallThick * 0.5), paraY, -0.04 * S);
        chassisGroup.add(sidePara);
        for (let m = 0; m < 3; m++) {
            const mz = -L.deckD * 0.34 + m * (L.deckD * 0.34);
            const merlon = makeMesh(`merlon_side_${sx > 0 ? 'l' : 'r'}_${m}`, bakeConvexEdgeHighlight(makeRoundedBox(wallThick + 0.04 * S, 0.34 * S, 0.44 * S, 0.03 * S, 2, 2.4)), matDarkWood);
            merlon.position.set(sx * (L.deckW * 0.5 - wallThick * 0.5), L.deckY + L.deckThick * 0.5 + L.parapetH + 0.14 * S, mz);
            chassisGroup.add(merlon);
        }
    }
    const rearPara = makeMesh('parapet_rear', makeRoundedBox(L.deckW - wallThick * 2.1, L.parapetH, wallThick, 0.03 * S, 2, 2.4), matWood);
    rearPara.position.set(0, paraY, -(L.deckD * 0.5 - wallThick * 0.5));
    chassisGroup.add(rearPara);

    // Twin front pulley gallows posts strictly outside drawbridge width (zero sweep clipping!)
    const gallowsX = L.bridgeW * 0.5 + 0.16 * S;
    const gallowsZ = L.deckD * 0.5 - 0.16 * S;
    const pulleyY = L.deckY + L.gallowsH - 0.18 * S;
    const pulleyZ = gallowsZ + 0.26 * S;
    const gallowsPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.gallowsH, 0.20 * S, 0.03 * S, 2, 2.4));
    const pulleyGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rPulley, -0.06 * S], [L.rPulley * 0.78, 0], [L.rPulley, 0.06 * S], [0, 0.06 * S]
    ], 12);
    pulleyGeo.rotateZ(-Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const gp = makeMesh(`gallows_post_${sx > 0 ? 'l' : 'r'}`, gallowsPostGeo, matDarkWood);
        gp.position.set(sx * gallowsX, L.deckY + L.gallowsH * 0.5, gallowsZ);
        chassisGroup.add(gp);

        const arm = makeMesh(`gallows_pulley_arm_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, 0.16 * S, 0.56 * S, 0.025 * S, 1, 2.4), matDarkWood);
        arm.position.set(sx * gallowsX, pulleyY + 0.12 * S, gallowsZ + 0.14 * S);
        chassisGroup.add(arm);

        const pWheel = makeMesh(`gallows_pulley_${sx > 0 ? 'l' : 'r'}`, pulleyGeo, matIron);
        pWheel.position.set(sx * gallowsX, pulleyY, pulleyZ);
        chassisGroup.add(pWheel);

        // Rear roof support post
        const rp = makeMesh(`roof_rear_post_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 1.56 * S, 0.18 * S, 0.03 * S, 1, 2.4), matDarkWood);
        rp.position.set(sx * (L.deckW * 0.5 - 0.18 * S), L.deckY + 0.78 * S, -(L.deckD * 0.5 - 0.18 * S));
        chassisGroup.add(rp);
    }
    gallowsPostGeo.dispose(); pulleyGeo.dispose();

    const gallowsHeader = makeMesh('gallows_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(gallowsX * 2 + 0.42 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.4)), matDarkWood);
    gallowsHeader.position.set(0, L.deckY + L.gallowsH + 0.04 * S, gallowsZ);
    chassisGroup.add(gallowsHeader);

    // Pitched shelter roof over rear half of fighting deck (ridgeAxis: 'x')
    const shelterRoof = markNamedPart(makeMesh('siege_shelter_roof', makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matHide));
    shelterRoof.position.set(0, L.roofBaseY, L.roofZ);
    chassisGroup.add(shelterRoof);

    const roofRidge = makeMesh('siege_roof_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.16 * S, 0.18 * S, 0.03 * S, 2, 2.4)), matDarkWood);
    roofRidge.position.set(0, L.roofBaseY + L.roofPitchH + 0.04 * S, L.roofZ);
    chassisGroup.add(roofRidge);

    const gHalfD = L.roofD * 0.44;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 6; k++) {
        const gz = -gHalfD + (k / 6) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.roofW * 0.42, gz, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.025 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const gMesh = makeMesh(`shelter_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matWood);
        gMesh.position.set(sx * (L.roofW * 0.42), L.roofBaseY, L.roofZ);
        chassisGroup.add(gMesh);
    }
    gableGeo.dispose();

    // --- 5. Articulated Front Drawbridge (drawbridge_pivot -> drawbridge_offset) ---
    const openAngleRad = L.drawbridgeOpen * (95 * Math.PI / 180);
    const drawbridgePivot = markNamedPart(mountPivotAtLocal('drawbridge_pivot', chassisGroup, [0, L.bridgeHingeY, L.bridgeHingeZ], {
        role: 'drawbridge_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 105] }, defaultOpenRatio: L.drawbridgeOpen
    }));
    const drawbridgeOffset = makeOffsetGroup(drawbridgePivot, 'drawbridge_offset', { rot: [openAngleRad, 0, 0] });

    const bridgeSlab = markNamedPart(makeMesh('drawbridge_plank_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeLen, L.bridgeThick, 0.035 * S, 2, L.smooth)), matWood));
    bridgeSlab.position.set(0, L.bridgeLen * 0.5, 0);
    drawbridgeOffset.add(bridgeSlab);

    // Side iron binding frames & forged strap hinges
    const sideFrameGeo = makeRoundedBox(0.11 * S, L.bridgeLen + 0.04 * S, L.bridgeThick + 0.03 * S, 0.02 * S, 1, 2.5);
    const hingeGeo = makeRoundedBox(0.18 * S, 0.24 * S, 0.22 * S, 0.03 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const sf = makeMesh(`drawbridge_iron_frame_${sx > 0 ? 'l' : 'r'}`, sideFrameGeo, matIron);
        sf.position.set(sx * (L.bridgeW * 0.5 - 0.04 * S), L.bridgeLen * 0.5, 0);
        drawbridgeOffset.add(sf);

        const hg = makeMesh(`drawbridge_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matIron);
        hg.position.set(sx * (L.bridgeW * 0.34), 0.02 * S, -0.02 * S);
        drawbridgeOffset.add(hg);
    }
    sideFrameGeo.dispose(); hingeGeo.dispose();

    // Raised boarding cleats on inner ramp face (-Z when vertical, +Y when lowered!)
    const cleatGeo = makeRoundedBox(L.bridgeW - 0.24 * S, 0.09 * S, 0.05 * S, 0.015 * S, 1, 2.4);
    for (let c = 0; c < 6; c++) {
        const cy = 0.26 * S + c * ((L.bridgeLen - 0.52 * S) / 5);
        const cleat = makeMesh(`drawbridge_cleat_${c}`, cleatGeo, matDarkWood);
        cleat.position.set(0, cy, -(L.bridgeThick * 0.5 + 0.015 * S));
        cleat.rotation.z = (rand() - 0.5) * 0.03;
        drawbridgeOffset.add(cleat);
    }
    cleatGeo.dispose();

    // Twin forged grappling hooks at drawbridge top tip
    const hookPts = [[0, 0], [0.14 * S, 0], [0.18 * S, 0.28 * S], [0.06 * S, 0.44 * S], [-0.14 * S, 0.36 * S], [-0.08 * S, 0.24 * S], [0.04 * S, 0.24 * S]];
    const hookGeo = makeBeveledExtrude(hookPts, 0.08 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sx of [-1, 1]) {
        const hk = makeMesh(`drawbridge_grapple_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matIron);
        hk.position.set(sx * (L.bridgeW * 0.38), L.bridgeLen - 0.06 * S, 0.04 * S);
        drawbridgeOffset.add(hk);
    }
    hookGeo.dispose();

    // 512px Medieval Heraldry Decal on outer drawbridge shield face (+Z when vertical)
    const heraldryMat = makeCanvasDecal('mat_siege_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.cloth, primaryColor: pal.brass, accentColor: pal.iron });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('drawbridge_heraldic_crest', bridgeSlab, heraldryMat, [L.bridgeW * 0.64, L.bridgeW * 0.64], {
        face: '+z', offsetUV: [0, 0.10 * S], surfaceOffset: 0.006 * S, parent: drawbridgeOffset
    });

    // Twin Hoist Chains linking gallows pulleys to exact rotated drawbridge ring shackles
    const chainLocalY = L.bridgeLen * 0.74;
    const chainLocalZ = L.bridgeThick * 0.5 + 0.03 * S;
    const ringWorldY = L.bridgeHingeY + chainLocalY * Math.cos(openAngleRad) - chainLocalZ * Math.sin(openAngleRad);
    const ringWorldZ = L.bridgeHingeZ + chainLocalY * Math.sin(openAngleRad) + chainLocalZ * Math.cos(openAngleRad);
    const shackleGeo = makeRoundedBox(0.10 * S, 0.12 * S, 0.12 * S, 0.02 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
        const cx = sx * (L.bridgeW * 0.5 + 0.02 * S);
        const shackle = makeMesh(`drawbridge_chain_shackle_${sx > 0 ? 'l' : 'r'}`, shackleGeo, matBrass);
        shackle.position.set(cx, chainLocalY, chainLocalZ);
        drawbridgeOffset.add(shackle);

        makeStrutBetween(`hoist_chain_front_${sx > 0 ? 'l' : 'r'}`, [sx * gallowsX, pulleyY, pulleyZ], [cx, ringWorldY, ringWorldZ], 0.024 * S, matIron, { parent: chassisGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween(`hoist_chain_back_${sx > 0 ? 'l' : 'r'}`, [sx * gallowsX, pulleyY + 0.06 * S, pulleyZ - 0.08 * S], [sx * 0.36 * S, winchY + L.rWinch * 0.7, winchZ], 0.022 * S, matIron, { parent: chassisGroup, embed: 0.03 * S, radialSeg: 6 });
    }
    shackleGeo.dispose();

    // --- 6. Hero Asymmetry & Optional Structure: Battering Ram, Skinned War Banner & Fire Brazier ---
    if (L.hasBatteringRamAndBanner) {
        // Lower-deck suspended iron-headed battering ram
        const ramY = L.hullBotY + 0.58 * S;
        const ramHousing = makeMesh('battering_ram_arch', makeRecessedPanel(1.18 * S, 1.06 * S, 0.28 * S, 0.14 * S, 0.20 * S, 0.02 * S), matDarkWood);
        ramHousing.position.set(0, ramY, L.baseD * 0.5 + 0.04 * S);
        chassisGroup.add(ramHousing);

        const ramLog = markNamedPart(makeMesh('battering_ram_beam', makeRoundedBox(L.rRam * 1.9, L.rRam * 1.9, L.baseD * 0.72, 0.06 * S, 2, 2.4), matDarkWood));
        ramLog.position.set(0, ramY, L.baseD * 0.32);
        chassisGroup.add(ramLog);

        const ramHeadGeo = makeLatheProfile([
            [0, -0.34 * S], [L.rRam * 1.25, -0.30 * S], [L.rRam * 1.38, -0.05 * S],
            [L.rRam * 1.05, 0.22 * S], [L.rRam * 0.45, 0.36 * S], [0, 0.40 * S]
        ], 12);
        ramHeadGeo.rotateX(Math.PI * 0.5);
        const ramHead = makeMesh('battering_ram_iron_head', ramHeadGeo, matIron);
        ramHead.position.set(0, ramY, L.baseD * 0.68 + 0.16 * S);
        chassisGroup.add(ramHead);
        ramHeadGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(`ram_sling_chain_${sx > 0 ? 'l' : 'r'}`, [sx * 0.26 * S, ramY + 0.42 * S, L.baseD * 0.52], [sx * 0.14 * S, ramY + 0.12 * S, L.baseD * 0.52], 0.018 * S, matIron, { parent: chassisGroup, embed: 0.02 * S, radialSeg: 6 });
        }

        // Asymmetric left-parapet war-banner mast with skinned swaying cloth
        const mastX = L.deckW * 0.5 - 0.16 * S;
        const mastZ = -L.deckD * 0.36;
        const mastBaseY = L.deckY + L.parapetH;
        const mastTopY = mastBaseY + 2.25 * S;
        makeStrutBetween('war_banner_mast', [mastX, mastBaseY - 0.14 * S, mastZ], [mastX, mastTopY, mastZ], 0.045 * S, matDarkWood, { parent: chassisGroup, embed: 0.04 * S, radialSeg: 8 });
        const finial = makeMesh('war_banner_finial', makeLatheProfile([[0, 0], [0.09 * S, 0.08 * S], [0.04 * S, 0.24 * S], [0, 0.34 * S]], 10), matBrass);
        finial.position.set(mastX, mastTopY - 0.02 * S, mastZ);
        chassisGroup.add(finial);
        makeStrutBetween('war_banner_crossbar', [mastX, mastTopY - 0.18 * S, mastZ], [mastX + 0.72 * S, mastTopY - 0.18 * S, mastZ], 0.024 * S, matIron, { parent: chassisGroup, embed: 0.02 * S, radialSeg: 6 });

        const bannerPivot = markNamedPart(makeBonePivot('banner_pivot', chassisGroup, [mastX + 0.36 * S, mastTopY - 0.20 * S, mastZ], {
            role: 'cloth_banner', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-18, 18] }
        }));
        const bannerGeo = makeSubdividedSheet(0.64 * S, 1.32 * S, 0.024 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: -0.10 * S, pleatAmp: 0.028 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('siege_war_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'banner', axis: 'y', invert: true, pinRoot: true, parent: bannerPivot
        });
        if (bannerRig && bannerRig.mesh) bannerRig.mesh.receiveShadow = false;

        // Asymmetric right-parapet iron siege fire brazier (night focal accent)
        const brazX = -(L.deckW * 0.5 - 0.24 * S);
        const brazZ = L.deckD * 0.22;
        const brazBaseY = L.deckY + L.parapetH + 0.06 * S;
        const brazBowl = markNamedPart(makeMesh('siege_fire_brazier', makeLatheProfile([
            [0, 0], [0.16 * S, 0.04 * S], [0.28 * S, 0.26 * S], [0.30 * S, 0.32 * S], [0.24 * S, 0.32 * S], [0.18 * S, 0.12 * S], [0, 0.10 * S]
        ], 10), matIron));
        brazBowl.position.set(brazX, brazBaseY, brazZ);
        const brazEmbers = makeMesh('siege_brazier_embers', makeRoundedBox(0.38 * S, 0.14 * S, 0.38 * S, 0.06 * S, 2, 2.2), matEmber, false);
        brazEmbers.position.set(brazX, brazBaseY + 0.24 * S, brazZ);
        chassisGroup.add(brazBowl, brazEmbers);
    }

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('front_entry', chassisGroup, [0, L.chassisY + L.chassisH * 0.5, L.chassisD * 0.5 + 0.20 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', chassisGroup, [0, L.roofBaseY + L.roofPitchH + 0.14 * S, L.roofZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('drawbridge_tip', drawbridgeOffset, [0, L.bridgeLen, 0], [0, 0, 0], { accepts: ['vfx_impact', 'prop_small'] });

    addAutoCollider([chassisPlankMesh], { name: 'col_siege_chassis', type: 'box', parentNode: chassisGroup, layer: 'architecture' });
    addAutoCollider([towerHull, deckFloor], { name: 'col_siege_tower', type: 'box', parentNode: chassisGroup, layer: 'architecture' });
    addAutoCollider([bridgeSlab], { name: 'col_siege_drawbridge', type: 'box', parentNode: drawbridgeOffset, layer: 'mechanism' });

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