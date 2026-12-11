// Asset: entryway_coat_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Turned artisan bentwood coat rack with splayed feet, brass collars, dual-tier hooks, optional umbrella stand, and warm crown accent.

export const meta = {
    id: 'entryway_coat_rack',
    name: 'Entryway Coat Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['coat_storage', 'umbrella_holder', 'entryway_furniture'],
    sceneTags: ['coat_rack', 'furniture', 'interior', 'entryway', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'matte_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackHeight: { type: 'number', group: 'proportion', default: 1.78, min: 1.55, max: 1.95, step: 0.05 },
        hookCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasUmbrellaStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Rack', values: { colorway: 'walnut_brass', accentColor: '', rackHeight: 1.78, hookCount: 6, hasUmbrellaStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Tree', values: { colorway: 'nordic_oak', accentColor: '', rackHeight: 1.55, hookCount: 4, hasUmbrellaStand: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Ebony Valet', values: { colorway: 'matte_ebony', accentColor: '', rackHeight: 1.95, hookCount: 8, hasUmbrellaStand: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Foyer Evening', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', rackHeight: 1.80, hookCount: 6, hasUmbrellaStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Minimal Oak', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', rackHeight: 1.70, hookCount: 8, hasUmbrellaStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['entryway_shoe_bench', 'hallway_console_table', 'woven_laundry_hamper', 'framed_wall_mirror'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'matte_ebony'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackHeight = clamp(options.rackHeight, 1.55, 1.95, 1.78);
    const rawHooks = clampInt(options.hookCount, 4, 8, 6);
    const hookCount = rawHooks <= 5 ? 4 : rawHooks >= 7 ? 8 : 6;
    const hasUmbrellaStand = options.hasUmbrellaStand !== undefined ? Boolean(options.hasUmbrellaStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rackHeight, hookCount, hasUmbrellaStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7D4E2A', woodDark: '#56341B', brass: '#D4A24C', rubber: '#2C3138', cloth: '#C93B4B', umbrella: '#2F6FD6', tray: '#3D444E', glow: '#FF9E2C' },
        nordic_oak: { wood: '#CFA97A', woodDark: '#9C7348', brass: '#B8C4D0', rubber: '#3A404A', cloth: '#3B8C5A', umbrella: '#C93B4B', tray: '#EAE3D6', glow: '#FFF0A8' },
        matte_ebony: { wood: '#3A3E46', woodDark: '#25282E', brass: '#D4A24C', rubber: '#1D2026', cloth: '#D8A24A', umbrella: '#3B8C5A', tray: '#4E5560', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalH: rackHeight * S,
        rBaseSpan: 0.275 * S,
        rColumnBase: 0.044 * S,
        rColumnMid: 0.032 * S,
        rColumnTop: 0.038 * S,
        columnBotY: 0.095 * S,
        legJoinY: 0.34 * S,
        braceY: 0.135 * S,
        trayY: 0.105 * S,
        rTrayOuter: 0.175 * S,
        umbrellaRingY: 0.50 * S,
        rUmbrellaRing: 0.165 * S,
        midCollarY: rackHeight * 0.56 * S,
        midPegY: rackHeight * 0.62 * S,
        crownCollarY: (rackHeight - 0.30) * S,
        upperHookY: (rackHeight - 0.23) * S,
        finialBaseY: (rackHeight - 0.13) * S,
        hookReach: 0.175 * S,
        hookLift: 0.135 * S,
        hookCount,
        hasUmbrellaStand
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood,
        roughness: Math.max(0.68, roleProfile.roughnessLadder.fabricOrWood || 0.72),
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', {
        color: pal.woodDark,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matCloth = makeMat('mat_rack_scarf', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matUmbrella = makeMat('mat_rack_umbrella', 'cloth_accent', {
        color: pal.umbrella,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matTray = makeMat('mat_rack_tray', 'stone_mineral', {
        color: pal.tray,
        roughness: 0.34,
        metalness: 0.08
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BE6A';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#B8893A';
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F5DFAA';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.42, w - 52);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. 1924', w * 0.5, h * 0.72, w - 64);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
        if (matByName.mat_rack_scarf) matByName.mat_rack_scarf.color.set(p.cloth);
        if (matByName.mat_rack_umbrella) matByName.mat_rack_umbrella.color.set(p.umbrella);
        if (matByName.mat_rack_tray) matByName.mat_rack_tray.color.set(p.tray);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, 0.18);
            setNightEmissive(matByName.mat_rack_glow, g, 1.45);
        }
    });

    const segTurn = lodSeg(16, 10);
    const segTube = lodSeg(12, 8);
    const segRad = lodSeg(8, 6);

    // 1. Turned Central Column (watertight lathe profile)
    const columnGeo = makeLatheProfile([
        [0, L.columnBotY],
        [L.rColumnBase * 0.85, L.columnBotY],
        [L.rColumnBase * 1.18, L.columnBotY + 0.045 * S],
        [L.rColumnBase * 1.24, L.legJoinY - 0.04 * S],
        [L.rColumnBase * 1.10, L.legJoinY + 0.02 * S],
        [L.rColumnMid * 1.12, L.legJoinY + 0.07 * S],
        [L.rColumnMid * 0.96, L.midCollarY - 0.04 * S],
        [L.rColumnMid * 1.18, L.midCollarY],
        [L.rColumnMid * 0.94, L.midCollarY + 0.04 * S],
        [L.rColumnMid * 0.90, L.crownCollarY - 0.04 * S],
        [L.rColumnTop * 1.18, L.crownCollarY + 0.01 * S],
        [L.rColumnTop * 1.12, L.upperHookY + 0.06 * S],
        [L.rColumnTop * 0.85, L.finialBaseY],
        [0, L.finialBaseY]
    ], segTurn);
    const columnMesh = markNamedPart(makeMesh('rack_central_column', columnGeo, matWood));
    animGroup.add(columnMesh);
    columnGeo.dispose();

    // Lower carved pedestal hub & brass underside cap
    const lowerHubGeo = makeLatheProfile([
        [0, L.columnBotY - 0.02 * S],
        [L.rColumnBase * 0.65, L.columnBotY - 0.018 * S],
        [L.rColumnBase * 1.32, L.braceY],
        [L.rColumnBase * 1.36, L.legJoinY - 0.02 * S],
        [L.rColumnBase * 1.08, L.legJoinY + 0.03 * S],
        [0, L.legJoinY + 0.03 * S]
    ], segTurn);
    const lowerHub = markNamedPart(makeMesh('rack_lower_hub', lowerHubGeo, matWoodDark));
    animGroup.add(lowerHub);
    lowerHubGeo.dispose();

    // 2. Three Brushed Brass Column Collars
    const collarSpecs = [
        { name: 'rack_collar_low', y: L.legJoinY + 0.032 * S, r: L.rColumnBase * 1.26, h: 0.026 * S },
        { name: 'rack_collar_mid', y: L.midCollarY, r: L.rColumnMid * 1.32, h: 0.024 * S },
        { name: 'rack_collar_top', y: L.crownCollarY, r: L.rColumnTop * 1.30, h: 0.028 * S }
    ];
    for (const c of collarSpecs) {
        const cGeo = makeLatheProfile([
            [0, -c.h * 0.5],
            [c.r * 0.92, -c.h * 0.5],
            [c.r, -c.h * 0.22],
            [c.r * 1.04, 0],
            [c.r, c.h * 0.22],
            [c.r * 0.92, c.h * 0.5],
            [0, c.h * 0.5]
        ], segTurn);
        const collarMesh = markNamedPart(makeMesh(c.name, cGeo, matBrass));
        collarMesh.position.set(0, c.y, 0);
        animGroup.add(collarMesh);
        cGeo.dispose();
    }

    // 3. Four Splayed Curved Bentwood Legs + Brass Ferrules + Rubber Pads + Cross Braces
    const padGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.023 * S, 0.009 * S],
        [0, 0.009 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0.008 * S],
        [0.021 * S, 0.008 * S],
        [0.025 * S, 0.052 * S],
        [0, 0.052 * S]
    ], 10);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const footX = cosA * L.rBaseSpan;
        const footZ = sinA * L.rBaseSpan;

        const legPts = [
            [footX, 0.036 * S, footZ],
            [cosA * (L.rBaseSpan * 0.88), 0.115 * S, sinA * (L.rBaseSpan * 0.88)],
            [cosA * (L.rBaseSpan * 0.58), 0.225 * S, sinA * (L.rBaseSpan * 0.58)],
            [cosA * (L.rBaseSpan * 0.26), L.legJoinY - 0.02 * S, sinA * (L.rBaseSpan * 0.26)],
            [cosA * 0.014 * S, L.legJoinY - 0.01 * S, sinA * 0.014 * S]
        ];
        const legRadii = [0.019 * S, 0.021 * S, 0.024 * S, 0.026 * S, 0.025 * S];
        const legGeo = makeTaperedTube(legPts, legRadii, segTube, segRad, { capEnds: true });
        const legMesh = markNamedPart(makeMesh(`rack_leg_${i}`, legGeo, matWood));
        animGroup.add(legMesh);
        legGeo.dispose();

        const padMesh = makeMesh(`rack_foot_pad_${i}`, padGeo, matRubber);
        padMesh.position.set(footX, 0, footZ);
        const ferMesh = makeMesh(`rack_foot_ferrule_${i}`, ferruleGeo, matBrass);
        ferMesh.position.set(footX, 0, footZ);
        animGroup.add(padMesh, ferMesh);

        // Structural cross-brace connecting each leg into the lower column hub
        makeStrutBetween(
            `rack_leg_brace_${i}`,
            [cosA * 0.022 * S, L.braceY, sinA * 0.022 * S],
            [cosA * (L.rBaseSpan * 0.78), L.braceY - 0.015 * S, sinA * (L.rBaseSpan * 0.78)],
            [0.014 * S, 0.012 * S],
            matWoodDark,
            { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );
    }
    padGeo.dispose();
    ferruleGeo.dispose();

    // 4. Front Brass Maker's Plaque + Surface Decal (+Z Face)
    const plaquePlate = markNamedPart(makeMesh(
        'rack_plaque_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    plaquePlate.position.set(0, L.legJoinY - 0.045 * S, L.rColumnBase * 1.33);
    animGroup.add(plaquePlate);
    mountSurfaceDecal('rack_plaque_decal', plaquePlate, matPlaqueDecal, [0.048 * S, 0.024 * S], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // 5. Four Mid-Height Bag & Scarf Pegs
    const midKnobGeo = makeLatheProfile([
        [0, -0.015 * S],
        [0.012 * S, -0.011 * S],
        [0.018 * S, 0],
        [0.014 * S, 0.012 * S],
        [0, 0.016 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const pegTipX = cosA * 0.115 * S;
        const pegTipY = L.midPegY + 0.055 * S;
        const pegTipZ = sinA * 0.115 * S;
        makeStrutBetween(
            `rack_mid_peg_${i}`,
            [cosA * 0.012 * S, L.midPegY, sinA * 0.012 * S],
            [pegTipX, pegTipY, pegTipZ],
            [0.012 * S, 0.009 * S],
            matWoodDark,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        );
        const knob = makeMesh(`rack_mid_knob_${i}`, midKnobGeo, matBrass);
        knob.position.set(pegTipX, pegTipY, pegTipZ);
        animGroup.add(knob);
    }
    midKnobGeo.dispose();

    // 6. Upper Curved Bentwood Coat Hooks + Secondary Lower Coat Hooks + Brass Escutcheons
    const hookBallGeo = makeLatheProfile([
        [0, -0.018 * S],
        [0.015 * S, -0.013 * S],
        [0.021 * S, 0],
        [0.016 * S, 0.014 * S],
        [0, 0.019 * S]
    ], 10);
    const escutcheonGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.016 * S, 0.016 * S],
        [0, 0.018 * S]
    ], 8);

    let scarfAnchor = null;
    for (let i = 0; i < L.hookCount; i++) {
        const ang = (i / L.hookCount) * Math.PI * 2 + Math.PI / L.hookCount;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        const r0 = 0.016 * S;
        const r1 = L.hookReach * 0.42;
        const r2 = L.hookReach * 0.86;
        const r3 = L.hookReach;
        const r4 = L.hookReach * 0.90;

        const hookPts = [
            [cosA * r0, L.upperHookY, sinA * r0],
            [cosA * r1, L.upperHookY - 0.012 * S, sinA * r1],
            [cosA * r2, L.upperHookY + L.hookLift * 0.35, sinA * r2],
            [cosA * r3, L.upperHookY + L.hookLift * 0.78, sinA * r3],
            [cosA * r4, L.upperHookY + L.hookLift, sinA * r4]
        ];
        const hookRadii = [0.014 * S, 0.013 * S, 0.0115 * S, 0.0105 * S, 0.010 * S];
        const hookGeo = makeTaperedTube(hookPts, hookRadii, segTube, segRad, { capEnds: true });
        const hookMesh = markNamedPart(makeMesh(`rack_upper_hook_${i}`, hookGeo, matWood));
        animGroup.add(hookMesh);
        hookGeo.dispose();

        const ballPos = hookPts[hookPts.length - 1];
        const ballMesh = makeMesh(`rack_hook_ball_${i}`, hookBallGeo, matBrass);
        ballMesh.position.set(ballPos[0], ballPos[1], ballPos[2]);
        animGroup.add(ballMesh);

        // Small brass mounting collar where hook exits column
        const escMesh = makeMesh(`rack_hook_mount_${i}`, escutcheonGeo, matBrass);
        escMesh.position.set(cosA * (L.rColumnTop * 1.02), L.upperHookY, sinA * (L.rColumnTop * 1.02));
        escMesh.rotation.set(0, -ang + Math.PI * 0.5, -Math.PI * 0.5);
        animGroup.add(escMesh);

        // Secondary lower inner stub hook on alternating arms
        if (i % 2 === 0) {
            const subTip = [cosA * (L.hookReach * 0.56), L.upperHookY - 0.045 * S, sinA * (L.hookReach * 0.56)];
            makeStrutBetween(
                `rack_sub_hook_${i}`,
                [cosA * (L.hookReach * 0.34), L.upperHookY - 0.01 * S, sinA * (L.hookReach * 0.34)],
                subTip,
                [0.009 * S, 0.008 * S],
                matBrass,
                { parent: animGroup, embed: 0.010 * S, radialSeg: 8 }
            );
        }

        if (i === 0) {
            scarfAnchor = { pos: hookPts[2], cosA, sinA };
        }

        addSocket(`slot_${i + 1}`, animGroup, [ballPos[0], ballPos[1], ballPos[2]], [0, -ang + Math.PI * 0.5, 0], {
            accepts: ['hat', 'backpack', 'cape_gear', 'prop_small']
        });
    }
    hookBallGeo.dispose();
    escutcheonGeo.dispose();

    // 7. Cozy Draped Entryway Scarf on First Upper Hook (Asymmetric Storytelling Detail)
    if (scarfAnchor) {
        const { pos, cosA, sinA } = scarfAnchor;
        const tx = -sinA;
        const tz = cosA;
        const scarfPts = [
            [pos[0] + cosA * 0.025 * S + tx * 0.032 * S, pos[1] - 0.34 * S, pos[2] + sinA * 0.025 * S + tz * 0.032 * S],
            [pos[0] + cosA * 0.022 * S + tx * 0.026 * S, pos[1] - 0.16 * S, pos[2] + sinA * 0.022 * S + tz * 0.026 * S],
            [pos[0] + cosA * 0.010 * S + tx * 0.012 * S, pos[1] + 0.015 * S, pos[2] + sinA * 0.010 * S + tz * 0.012 * S],
            [pos[0] - tx * 0.016 * S, pos[1] + 0.020 * S, pos[2] - tz * 0.016 * S],
            [pos[0] + cosA * 0.018 * S - tx * 0.034 * S, pos[1] - 0.14 * S, pos[2] + sinA * 0.018 * S - tz * 0.034 * S],
            [pos[0] + cosA * 0.030 * S - tx * 0.044 * S, pos[1] - 0.28 * S, pos[2] + sinA * 0.030 * S - tz * 0.044 * S]
        ];
        const scarfGeo = makeTaperedTube(scarfPts, [0.022 * S, 0.020 * S, 0.018 * S, 0.018 * S, 0.021 * S, 0.024 * S], 16, 8, {
            profile: 'ribbon',
            aspect: 0.42,
            capEnds: true
        });
        const scarfMesh = markNamedPart(makeMesh('rack_draped_scarf', scarfGeo, matCloth));
        animGroup.add(scarfMesh);
        scarfGeo.dispose();
    }

    // 8. Turned Crown Finial + Localized Warm Glow Accent Collar
    const finialGeo = makeLatheProfile([
        [0, L.finialBaseY - 0.008 * S],
        [L.rColumnTop * 0.92, L.finialBaseY],
        [L.rColumnTop * 1.15, L.finialBaseY + 0.018 * S],
        [L.rColumnTop * 0.72, L.finialBaseY + 0.032 * S],
        [L.rColumnTop * 0.72, L.finialBaseY + 0.056 * S],
        [L.rColumnTop * 1.05, L.finialBaseY + 0.072 * S],
        [L.rColumnTop * 0.85, L.finialBaseY + 0.105 * S],
        [L.rColumnTop * 0.36, L.totalH - 0.012 * S],
        [0, L.totalH]
    ], segTurn);
    const finialMesh = markNamedPart(makeMesh('rack_crown_finial', finialGeo, matBrass));
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const glowRingGeo = makeLatheProfile([
        [0, L.finialBaseY + 0.033 * S],
        [L.rColumnTop * 0.94, L.finialBaseY + 0.033 * S],
        [L.rColumnTop * 1.02, L.finialBaseY + 0.044 * S],
        [L.rColumnTop * 0.94, L.finialBaseY + 0.055 * S],
        [0, L.finialBaseY + 0.055 * S]
    ], segTurn);
    const glowRing = markNamedPart(makeMesh('rack_crown_glow', glowRingGeo, matGlow, false));
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    // 9. Optional Integrated Umbrella Stand (Drip Tray + Brass Ring + Spokes + Folded Umbrella)
    if (L.hasUmbrellaStand) {
        // Recessed Drip Tray concentric around lower column hub
        const trayGeo = makeLatheProfile([
            [0, L.trayY - 0.014 * S],
            [L.rTrayOuter * 0.92, L.trayY - 0.014 * S],
            [L.rTrayOuter, L.trayY + 0.008 * S],
            [L.rTrayOuter, L.trayY + 0.032 * S],
            [L.rTrayOuter - 0.014 * S, L.trayY + 0.032 * S],
            [L.rTrayOuter - 0.018 * S, L.trayY + 0.006 * S],
            [L.rColumnBase * 1.28, L.trayY + 0.006 * S],
            [L.rColumnBase * 1.24, L.trayY + 0.022 * S],
            [0, L.trayY + 0.022 * S]
        ], segTurn);
        const trayMesh = markNamedPart(makeMesh('rack_umbrella_tray', trayGeo, matTray));
        animGroup.add(trayMesh);
        trayGeo.dispose();

        // Brass rim around the drip tray
        const trayRimPts = [];
        const rimSegs = 20;
        for (let i = 0; i < rimSegs; i++) {
            const a = (i / rimSegs) * Math.PI * 2;
            trayRimPts.push([Math.cos(a) * L.rTrayOuter, L.trayY + 0.032 * S, Math.sin(a) * L.rTrayOuter]);
        }
        const trayRimGeo = makeTaperedTube(trayRimPts, 0.008 * S, 24, 6, { closed: true });
        const trayRim = makeMesh('rack_tray_brass_rim', trayRimGeo, matBrass);
        animGroup.add(trayRim);
        trayRimGeo.dispose();

        // Upper Brass Umbrella Retainer Ring
        const ringPts = [];
        for (let i = 0; i < rimSegs; i++) {
            const a = (i / rimSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rUmbrellaRing, L.umbrellaRingY, Math.sin(a) * L.rUmbrellaRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.011 * S, 24, 8, { closed: true });
        const ringMesh = markNamedPart(makeMesh('rack_umbrella_ring', ringGeo, matBrass));
        animGroup.add(ringMesh);
        ringGeo.dispose();

        // 4 Radial Brass Spokes connecting column to umbrella ring
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const cA = Math.cos(a);
            const sA = Math.sin(a);
            makeStrutBetween(
                `rack_umbrella_spoke_${i}`,
                [cA * 0.015 * S, L.umbrellaRingY, sA * 0.015 * S],
                [cA * L.rUmbrellaRing, L.umbrellaRingY, sA * L.rUmbrellaRing],
                0.008 * S,
                matBrass,
                { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
            );
        }

        // Neatly Tucked Folded Umbrella leaning inside the front-right quadrant
        const umbGroup = new THREE.Group();
        umbGroup.name = 'rack_folded_umbrella_group';
        umbGroup.position.set(0.085 * S, L.trayY + 0.008 * S, 0.085 * S);
        umbGroup.rotation.set(0.08, -0.65, -0.07);
        animGroup.add(umbGroup);

        const umbTipGeo = makeLatheProfile([
            [0, 0],
            [0.006 * S, 0.008 * S],
            [0.009 * S, 0.065 * S],
            [0, 0.065 * S]
        ], 8);
        const umbTip = makeMesh('rack_umbrella_ferrule', umbTipGeo, matBrass);
        umbGroup.add(umbTip);
        umbTipGeo.dispose();

        const umbCanopyGeo = makeLatheProfile([
            [0, 0.060 * S],
            [0.012 * S, 0.065 * S],
            [0.032 * S, 0.24 * S],
            [0.036 * S, 0.44 * S],
            [0.026 * S, 0.56 * S],
            [0.011 * S, 0.60 * S],
            [0, 0.60 * S]
        ], 12);
        const umbCanopy = markNamedPart(makeMesh('rack_umbrella_canopy', umbCanopyGeo, matUmbrella));
        umbGroup.add(umbCanopy);
        umbCanopyGeo.dispose();

        const umbStrapGeo = makeLatheProfile([
            [0, 0.34 * S],
            [0.038 * S, 0.34 * S],
            [0.038 * S, 0.365 * S],
            [0, 0.365 * S]
        ], 12);
        const umbStrap = makeMesh('rack_umbrella_strap', umbStrapGeo, matBrass);
        umbGroup.add(umbStrap);
        umbStrapGeo.dispose();

        const handlePts = [
            [0, 0.58 * S, 0],
            [0, 0.72 * S, 0],
            [0.012 * S, 0.765 * S, 0],
            [0.042 * S, 0.775 * S, 0],
            [0.068 * S, 0.750 * S, 0],
            [0.072 * S, 0.710 * S, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 12, 8, { capEnds: true });
        const umbHandle = markNamedPart(makeMesh('rack_umbrella_handle', handleGeo, matWoodDark));
        umbGroup.add(umbHandle);
        handleGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['hat', 'prop_small'] });

    addCollider({
        name: 'col_rack_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.24 * S, 0],
        halfExtents: [L.rBaseSpan * 0.92, 0.24 * S, L.rBaseSpan * 0.92],
        layer: 'prop'
    });
    addCollider({
        name: 'col_rack_column',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.totalH * 0.52, 0],
        radius: 0.065 * S,
        height: L.totalH * 0.85,
        axis: 'y',
        layer: 'prop'
    });
    addCollider({
        name: 'col_rack_crown',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.upperHookY + 0.06 * S, 0],
        radius: L.hookReach * 1.05,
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