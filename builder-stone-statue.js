// Asset: builder_stone_statue | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Master Builder carved stone monument on a stepped plinth with hard hat, mason's mallet & optional braziers.
export const meta = {
    id: 'builder_stone_statue',
    name: 'Master Builder Stone Statue',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'builder', 'monument', 'stone', 'medieval', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_bronze', options: ['granite_bronze', 'marble_gilt', 'mossy_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.9, max: 1.65, step: 0.15 },
        hasBraziersAndScaffolding: { type: 'boolean', group: 'structure', default: true },
        hasLaurelAndPlaque: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Granite Guild Monument',
            values: { colorway: 'granite_bronze', accentColor: '', pedestalHeight: 1.25, hasBraziersAndScaffolding: true, hasLaurelAndPlaque: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Courtyard Stone Bust',
            values: { colorway: 'granite_bronze', accentColor: '', pedestalHeight: 0.9, hasBraziersAndScaffolding: false, hasLaurelAndPlaque: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Marble Memorial',
            values: { colorway: 'marble_gilt', accentColor: '', pedestalHeight: 1.65, hasBraziersAndScaffolding: true, hasLaurelAndPlaque: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Basalt Shrine',
            values: { colorway: 'mossy_basalt', accentColor: '#FF9E2C', pedestalHeight: 1.35, hasBraziersAndScaffolding: true, hasLaurelAndPlaque: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gilded Civic Plinth',
            values: { colorway: 'marble_gilt', accentColor: '#00E5FF', pedestalHeight: 1.1, hasBraziersAndScaffolding: false, hasLaurelAndPlaque: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stone_mason_workbench', 'guild_banner_standard', 'carved_stone_fountain', 'medieval_town_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeTaperedTube, makeVinylHead, makeHelmetShell,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, placeOnPlinth, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_bronze', 'marble_gilt', 'mossy_basalt'], 'granite_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 0.9, 1.65, 1.25);
    const hasBraziersAndScaffolding = options.hasBraziersAndScaffolding !== undefined ? Boolean(options.hasBraziersAndScaffolding) : true;
    const hasLaurelAndPlaque = options.hasLaurelAndPlaque !== undefined ? Boolean(options.hasLaurelAndPlaque) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway, accentColor, pedestalHeight,
        hasBraziersAndScaffolding, hasLaurelAndPlaque, nightMode, scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_bronze: {
            stoneMain: '#8A929D', stoneLight: '#A8B0BA', stoneDark: '#59616B',
            metal: '#C49446', wood: '#7C5430', moss: '#4E8C44', glow: '#FF9E2C'
        },
        marble_gilt: {
            stoneMain: '#E6E0D5', stoneLight: '#F4EFE6', stoneDark: '#B3ACA0',
            metal: '#E0B44C', wood: '#8E6238', moss: '#569E4E', glow: '#FFBE42'
        },
        mossy_basalt: {
            stoneMain: '#4F5763', stoneLight: '#6A7380', stoneDark: '#333942',
            metal: '#9B7B48', wood: '#5C3D24', moss: '#3E7A3C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pedH = pedestalHeight * S;
    const baseSlabH = 0.22 * S;
    const lowerPlinthH = 0.28 * S;
    const capH = 0.20 * S;
    const subPlinthH = 0.16 * S;
    const dieH = Math.max(0.42 * S, pedH - baseSlabH - lowerPlinthH - capH);
    const dieBotY = baseSlabH + lowerPlinthH - 0.02 * S;
    const capBotY = dieBotY + dieH - 0.02 * S;
    const subPlinthBotY = capBotY + capH - 0.015 * S;
    const figureBaseY = subPlinthBotY + subPlinthH - 0.015 * S;

    const L = strictLayout({
        S,
        baseSlabW: 2.55 * S, baseSlabD: 2.45 * S, baseSlabH,
        lowerPlinthW: 1.88 * S, lowerPlinthD: 1.78 * S, lowerPlinthH,
        dieW: 1.44 * S, dieD: 1.36 * S, dieH, dieBotY,
        capW: 1.66 * S, capD: 1.56 * S, capH, capBotY,
        subPlinthW: 1.18 * S, subPlinthD: 1.08 * S, subPlinthH, subPlinthBotY,
        figureBaseY,
        bootH: 0.20 * S, legH: 0.56 * S, torsoH: 0.78 * S, torsoW: 0.66 * S, torsoD: 0.42 * S,
        headH: 0.58 * S, rLeg: 0.125 * S, rArm: 0.105 * S, rNeck: 0.115 * S,
        rMalletShaft: 0.042 * S, rScroll: 0.052 * S,
        smooth: roleProfile.smoothness || 2.42
    });

    const matStoneMain = makeMat('mat_statue_stone_main', 'stone_mineral', {
        color: pal.stoneMain, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneLight = makeMat('mat_statue_stone_light', 'stone_mineral', {
        color: pal.stoneLight, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matStoneDark = makeMat('mat_statue_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_statue_bronze', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_statue_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matMoss = makeMat('mat_statue_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matEmber = makeMat('mat_statue_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_stone_main) matByName.mat_statue_stone_main.color.set(p.stoneMain);
        if (matByName.mat_statue_stone_light) matByName.mat_statue_stone_light.color.set(p.stoneLight);
        if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.metal);
        if (matByName.mat_statue_wood) matByName.mat_statue_wood.color.set(p.wood);
        if (matByName.mat_statue_moss) matByName.mat_statue_moss.color.set(p.moss);
        if (matByName.mat_statue_ember) {
            matByName.mat_statue_ember.color.set(g);
            setDayEmissive(matByName.mat_statue_ember, g, 0.28);
            setNightEmissive(matByName.mat_statue_ember, g, 1.65);
        }
    });

    const baseSlab = markNamedPart(makeMesh('statue_base_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseSlabW, L.baseSlabH, L.baseSlabD, 0.06 * S, 2, L.smooth)), matStoneDark));
    baseSlab.position.set(0, L.baseSlabH * 0.5, 0);
    animGroup.add(baseSlab);

    const lowerPlinth = markNamedPart(makeMesh('statue_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lowerPlinthW, L.lowerPlinthH, L.lowerPlinthD, 0.05 * S, 2, L.smooth, 0.94)), matStoneMain));
    lowerPlinth.position.set(0, L.baseSlabH + L.lowerPlinthH * 0.5 - 0.015 * S, 0);
    animGroup.add(lowerPlinth);

    const pedestalDie = markNamedPart(makeMesh('statue_pedestal_die',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dieW, L.dieH, L.dieD, 0.05 * S, 2, L.smooth, 0.92)), matStoneMain));
    pedestalDie.position.set(0, L.dieBotY + L.dieH * 0.5, 0);
    animGroup.add(pedestalDie);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.dieH - 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`statue_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matStoneDark);
            pil.position.set(sx * (L.dieW * 0.45), L.dieBotY + L.dieH * 0.5, sz * (L.dieD * 0.45));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    const pedestalCap = markNamedPart(makeMesh('statue_pedestal_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.05 * S, 2, L.smooth, 1.04)), matStoneLight));
    pedestalCap.position.set(0, L.capBotY + L.capH * 0.5, 0);
    animGroup.add(pedestalCap);

    const subPlinth = markNamedPart(makeMesh('statue_sub_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.subPlinthW, L.subPlinthH, L.subPlinthD, 0.04 * S, 2, L.smooth, 0.95)), matStoneDark));
    subPlinth.position.set(0, L.subPlinthBotY + L.subPlinthH * 0.5, 0);
    animGroup.add(subPlinth);

    const sidePanelGeoX = makeRecessedPanel(0.12 * S, Math.min(0.46 * S, L.dieH * 0.62), L.dieD * 0.52, 0.07 * S, 0.05 * S, 0.014 * S, { upAxis: '+x' });
    const sidePanelGeoNegX = makeRecessedPanel(0.12 * S, Math.min(0.46 * S, L.dieH * 0.62), L.dieD * 0.52, 0.07 * S, 0.05 * S, 0.014 * S, { upAxis: '-x' });
    const dieMidY = L.dieBotY + L.dieH * 0.52;
    const dieHalfXAtMid = L.dieW * 0.5 * 0.96;
    const dieHalfZAtMid = L.dieD * 0.5 * 0.96;
    const sideL = makeMesh('statue_side_recess_l', sidePanelGeoX, matStoneDark);
    sideL.position.set(dieHalfXAtMid + 0.015 * S, dieMidY, 0);
    const sideR = makeMesh('statue_side_recess_r', sidePanelGeoNegX, matStoneDark);
    sideR.position.set(-(dieHalfXAtMid + 0.015 * S), dieMidY, 0);
    animGroup.add(sideL, sideR);
    sidePanelGeoX.dispose();
    sidePanelGeoNegX.dispose();

    const rearRecess = makeMesh('statue_rear_recess',
        makeRecessedPanel(L.dieW * 0.56, Math.min(0.48 * S, L.dieH * 0.64), 0.12 * S, 0.07 * S, 0.05 * S, 0.014 * S, { upAxis: '-z' }), matStoneDark);
    rearRecess.position.set(0, dieMidY, -(dieHalfZAtMid + 0.015 * S));
    animGroup.add(rearRecess);

    const squareArmH = makeMesh('statue_rear_square_h', makeRoundedBox(0.32 * S, 0.055 * S, 0.04 * S, 0.01 * S, 1, 2.5), matBronze);
    squareArmH.position.set(0.03 * S, dieMidY - 0.09 * S, -(dieHalfZAtMid + 0.055 * S));
    const squareArmV = makeMesh('statue_rear_square_v', makeRoundedBox(0.055 * S, 0.26 * S, 0.04 * S, 0.01 * S, 1, 2.5), matBronze);
    squareArmV.position.set(-0.10 * S, dieMidY + 0.02 * S, -(dieHalfZAtMid + 0.055 * S));
    animGroup.add(squareArmH, squareArmV);

    if (hasLaurelAndPlaque) {
        const plaqueW = Math.min(0.84 * S, L.dieW * 0.62);
        const plaqueH = Math.min(0.46 * S, L.dieH * 0.62);
        const plaqueFrame = markNamedPart(makeMesh('statue_plaque_frame',
            makeRecessedPanel(plaqueW, plaqueH, 0.11 * S, 0.06 * S, 0.045 * S, 0.014 * S, { upAxis: '+z' }), matBronze));
        plaqueFrame.position.set(0, dieMidY, dieHalfZAtMid + 0.022 * S);
        animGroup.add(plaqueFrame);

        const matPlaqueDecal = makeCanvasDecal('mat_statue_plaque', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                bgColor: '#2A2520', primaryColor: pal.metal, accentColor: glowHex
            });
            ctx2d.fillStyle = 'rgba(26, 22, 18, 0.82)';
            ctx2d.fillRect(36, h * 0.28, w - 72, h * 0.44);
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(36, h * 0.28, w - 72, h * 0.44);
            ctx2d.fillStyle = '#F5E4B8';
            ctx2d.font = 'bold 44px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MASTER BUILDER', w * 0.5, h * 0.44, w - 104);
            ctx2d.fillStyle = pal.metal;
            ctx2d.font = 'bold 26px Georgia, serif';
            ctx2d.fillText('GUILD OF MASONS', w * 0.5, h * 0.61, w - 120);
        }, { width: 512, height: 256, roughness: 0.34, metalness: 0.38 });

        mountSurfaceDecal('statue_plaque_inscription', plaqueFrame, matPlaqueDecal, [plaqueW * 0.80, plaqueH * 0.74], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
        });

        for (const sgn of [-1, 1]) {
            const wreathGeo = makeTaperedTube([
                [sgn * (L.capW * 0.32), L.capBotY + L.capH * 0.42, L.capD * 0.5 + 0.02 * S],
                [sgn * (L.capW * 0.18), L.capBotY + L.capH * 0.62, L.capD * 0.5 + 0.03 * S],
                [sgn * (L.capW * 0.05), L.capBotY + L.capH * 0.48, L.capD * 0.5 + 0.035 * S]
            ], [0.022 * S, 0.032 * S, 0.018 * S], 10, 8, { profile: 'round' });
            animGroup.add(makeMesh(`statue_cornice_laurel_${sgn > 0 ? 'l' : 'r'}`, wreathGeo, matBronze));
            wreathGeo.dispose();
        }
    }

    const footX = 0.21 * S;
    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.bootH, 0.34 * S, 0.05 * S, 2, 2.35, 0.88));
    const soleGeo = makeRoundedBox(0.26 * S, 0.06 * S, 0.37 * S, 0.02 * S, 1, 2.5);
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 0.92, 0], [L.rLeg * 1.05, L.legH * 0.35],
        [L.rLeg * 1.08, L.legH * 0.78], [L.rLeg * 0.98, L.legH], [0, L.legH]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sole = makeMesh(`statue_boot_sole_${tag}`, soleGeo, matStoneDark);
        sole.position.set(sgn * footX, L.figureBaseY + 0.03 * S, 0.04 * S);
        const boot = markNamedPart(makeMesh(`statue_boot_${tag}`, bootGeo, matStoneDark));
        boot.position.set(sgn * footX, L.figureBaseY + 0.05 * S + L.bootH * 0.5, 0.03 * S);
        boot.rotation.y = sgn * 0.14;
        const leg = makeMesh(`statue_leg_${tag}`, legGeo, matStoneMain);
        leg.position.set(sgn * footX, L.figureBaseY + L.bootH - 0.02 * S, 0);
        animGroup.add(sole, boot, leg);
    }
    bootGeo.dispose();
    soleGeo.dispose();
    legGeo.dispose();

    const hipY = L.figureBaseY + L.bootH + L.legH - 0.06 * S;
    const pelvis = makeMesh('statue_pelvis',
        makeRoundedBox(L.torsoW * 0.94, 0.24 * S, L.torsoD * 0.96, 0.07 * S, 2, 2.3), matStoneMain);
    pelvis.position.set(0, hipY + 0.08 * S, 0);
    animGroup.add(pelvis);

    const torsoBotY = hipY + 0.14 * S;
    const torso = markNamedPart(makeMesh('statue_builder_torso',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.10 * S, 2, 2.32, 1.12)), matStoneMain));
    torso.position.set(0, torsoBotY + L.torsoH * 0.5, 0);
    animGroup.add(torso);

    const apronBib = makeMesh('statue_apron_bib',
        makeRoundedBox(L.torsoW * 0.64, L.torsoH * 0.62, 0.06 * S, 0.02 * S, 2, 2.4), matStoneLight);
    apronBib.position.set(0, torsoBotY + L.torsoH * 0.44, L.torsoD * 0.5 + 0.018 * S);
    const apronSkirt = makeMesh('statue_apron_skirt',
        makeRoundedBox(L.torsoW * 0.72, 0.34 * S, 0.07 * S, 0.025 * S, 2, 2.4, 0.92), matStoneLight);
    apronSkirt.position.set(0, hipY - 0.02 * S, L.torsoD * 0.5 + 0.022 * S);
    apronSkirt.rotation.x = -0.06;
    animGroup.add(apronBib, apronSkirt);

    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`statue_apron_strap_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.075 * S, 0.28 * S, L.torsoD * 0.94, 0.02 * S, 1, 2.4), matStoneDark);
        strap.position.set(sgn * (L.torsoW * 0.26), torsoBotY + L.torsoH * 0.86, 0);
        animGroup.add(strap);
    }

    const beltY = torsoBotY + 0.10 * S;
    const toolBelt = markNamedPart(makeMesh('statue_tool_belt',
        makeRoundedBox(L.torsoW + 0.08 * S, 0.13 * S, L.torsoD + 0.09 * S, 0.03 * S, 2, 2.45), matStoneDark));
    toolBelt.position.set(0, beltY, 0);
    const buckle = makeMesh('statue_belt_buckle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, 0.06 * S, 0.02 * S, 1, 2.5)), matBronze);
    buckle.position.set(0, beltY, L.torsoD * 0.5 + 0.055 * S);
    animGroup.add(toolBelt, buckle);

    const pouchL = makeMesh('statue_belt_pouch_l', makeRoundedBox(0.14 * S, 0.18 * S, 0.18 * S, 0.03 * S, 2, 2.4), matStoneDark);
    pouchL.position.set(L.torsoW * 0.5 + 0.06 * S, beltY - 0.04 * S, 0.04 * S);
    const pouchRear = makeMesh('statue_rear_tool_pouch', makeRoundedBox(0.24 * S, 0.20 * S, 0.13 * S, 0.03 * S, 2, 2.4), matStoneDark);
    pouchRear.position.set(-0.14 * S, beltY - 0.02 * S, -(L.torsoD * 0.5 + 0.065 * S));
    const rearChisel = makeMesh('statue_rear_chisel', makeRoundedBox(0.045 * S, 0.28 * S, 0.045 * S, 0.01 * S, 1, 2.5), matBronze);
    rearChisel.position.set(-0.18 * S, beltY + 0.08 * S, -(L.torsoD * 0.5 + 0.085 * S));
    rearChisel.rotation.z = 0.22;
    animGroup.add(pouchL, pouchRear, rearChisel);

    const shoulderY = torsoBotY + L.torsoH - 0.10 * S;
    const shoulderGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.05, scaleY: 0.95, scaleZ: 1.0 });
    for (const sgn of [-1, 1]) {
        const sh = makeMesh(`statue_shoulder_${sgn > 0 ? 'l' : 'r'}`, shoulderGeo, matStoneMain);
        sh.position.set(sgn * (L.torsoW * 0.54), shoulderY, 0);
        animGroup.add(sh);
    }
    shoulderGeo.dispose();

    const armLUpper = makeMesh('statue_arm_l_upper',
        makeTaperedTube([
            [L.torsoW * 0.54, shoulderY, 0],
            [L.torsoW * 0.64, shoulderY - 0.24 * S, 0.08 * S],
            [L.torsoW * 0.52, shoulderY - 0.42 * S, 0.24 * S]
        ], [L.rArm * 1.12, L.rArm * 0.98, L.rArm * 0.92], 12, 10), matStoneMain);
    const cuffL = makeMesh('statue_cuff_l', makeRoundedBox(0.19 * S, 0.10 * S, 0.19 * S, 0.03 * S, 1, 2.4), matStoneDark);
    cuffL.position.set(L.torsoW * 0.50, shoulderY - 0.41 * S, 0.25 * S);
    const handL = makeMesh('statue_hand_l', makeSmoothBlob(0.10 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.12 }), matStoneLight);
    handL.position.set(L.torsoW * 0.44, shoulderY - 0.42 * S, 0.34 * S);
    animGroup.add(armLUpper, cuffL, handL);

    if (hasLaurelAndPlaque) {
        const scrollGeo = makeLatheProfile([
            [0, -0.26 * S], [L.rScroll, -0.26 * S], [L.rScroll * 1.04, 0], [L.rScroll, 0.26 * S], [0, 0.26 * S]
        ], 12);
        const scroll = markNamedPart(makeMesh('statue_blueprint_scroll', scrollGeo, matStoneLight));
        scroll.position.set(L.torsoW * 0.43, shoulderY - 0.38 * S, 0.40 * S);
        scroll.rotation.set(0.35, 0.15, 0.52);
        animGroup.add(scroll);
        scrollGeo.dispose();

        const capScrollGeo = makeLatheProfile([
            [0, -0.025 * S], [L.rScroll * 1.18, -0.025 * S], [L.rScroll * 1.18, 0.025 * S], [0, 0.025 * S]
        ], 10);
        for (const endSgn of [-1, 1]) {
            const sc = makeMesh(`statue_scroll_cap_${endSgn > 0 ? 't' : 'b'}`, capScrollGeo, matBronze);
            sc.position.copy(scroll.position);
            sc.rotation.copy(scroll.rotation);
            sc.translateY(endSgn * 0.26 * S);
            animGroup.add(sc);
        }
        capScrollGeo.dispose();
    }

    const armRTube = makeMesh('statue_arm_r_raised',
        makeTaperedTube([
            [-L.torsoW * 0.54, shoulderY, 0],
            [-L.torsoW * 0.68, shoulderY - 0.14 * S, 0.14 * S],
            [-L.torsoW * 0.56, shoulderY + 0.06 * S, 0.34 * S]
        ], [L.rArm * 1.15, L.rArm * 1.0, L.rArm * 0.94], 12, 10), matStoneMain);
    const cuffR = makeMesh('statue_cuff_r', makeRoundedBox(0.19 * S, 0.10 * S, 0.19 * S, 0.03 * S, 1, 2.4), matStoneDark);
    cuffR.position.set(-L.torsoW * 0.56, shoulderY + 0.04 * S, 0.31 * S);
    const handRPos = [-L.torsoW * 0.54, shoulderY + 0.10 * S, 0.38 * S];
    const handR = makeMesh('statue_hand_r', makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 1.0, scaleZ: 1.12 }), matStoneLight);
    handR.position.set(handRPos[0], handRPos[1], handRPos[2]);
    animGroup.add(armRTube, cuffR, handR);

    const malletBot = [handRPos[0] - 0.06 * S, handRPos[1] - 0.36 * S, handRPos[2] + 0.05 * S];
    const malletTop = [handRPos[0] + 0.08 * S, handRPos[1] + 0.66 * S, handRPos[2] - 0.16 * S];
    makeStrutBetween('statue_mallet_shaft', malletBot, malletTop, L.rMalletShaft, matStoneDark, { parent: animGroup, embed: 0.02 * S, radialSeg: 10 });

    const malletPommel = makeMesh('statue_mallet_pommel', makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.03 }), matBronze);
    malletPommel.position.set(malletBot[0], malletBot[1], malletBot[2]);
    const malletHead = markNamedPart(makeMesh('statue_mallet_head',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.52 * S, 0.055 * S, 2, 2.5)), matStoneLight));
    malletHead.position.set(malletTop[0], malletTop[1] + 0.04 * S, malletTop[2]);
    malletHead.rotation.set(-0.22, 0.18, -0.14);
    const malletBand = makeMesh('statue_mallet_bronze_band',
        makeRoundedBox(0.34 * S, 0.32 * S, 0.12 * S, 0.03 * S, 1, 2.5), matBronze);
    malletBand.position.copy(malletHead.position);
    malletBand.rotation.copy(malletHead.rotation);
    animGroup.add(malletPommel, malletHead, malletBand);

    const neckBotY = torsoBotY + L.torsoH - 0.04 * S;
    const neckGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.18, 0], [L.rNeck, 0.18 * S], [0, 0.18 * S]
    ], 12);
    const neck = makeMesh('statue_neck', neckGeo, matStoneMain);
    neck.position.set(0, neckBotY, 0);
    animGroup.add(neck);
    neckGeo.dispose();

    const headCenterY = neckBotY + 0.14 * S + L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('statue_builder_head', makeVinylHead(L.headH, 18), matStoneLight));
    headMesh.position.set(0, headCenterY, 0);
    animGroup.add(headMesh);

    const brow = makeMesh('statue_carved_brow', makeRoundedBox(L.headH * 0.48, 0.062 * S, 0.10 * S, 0.02 * S, 1, 2.4), matStoneMain);
    brow.position.set(0, headCenterY + 0.06 * S, L.headH * 0.40);
    const nose = makeMesh('statue_carved_nose', makeRoundedBox(0.08 * S, 0.12 * S, 0.11 * S, 0.025 * S, 1, 2.3), matStoneLight);
    nose.position.set(0, headCenterY - 0.02 * S, L.headH * 0.44);
    const beard = markNamedPart(makeMesh('statue_carved_beard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headH * 0.56, 0.24 * S, 0.22 * S, 0.055 * S, 2, 2.35, 0.84)), matStoneDark));
    beard.position.set(0, headCenterY - L.headH * 0.36, L.headH * 0.30);
    animGroup.add(brow, nose, beard);

    for (const sgn of [-1, 1]) {
        const stache = makeMesh(`statue_moustache_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.14 * S, 0.065 * S, 0.085 * S, 0.025 * S, 1, 2.3), matStoneDark);
        stache.position.set(sgn * 0.085 * S, headCenterY - 0.10 * S, L.headH * 0.41);
        stache.rotation.z = -sgn * 0.26;
        animGroup.add(stache);
    }

    const helmGeo = makeHelmetShell(L.headH, {
        style: 'hard_hat', expand: 0.09, crownExpand: 0.12,
        brimWidth: 0.15, crownRidge: 0.085, wallThick: 0.032 * S
    });
    const hardHat = markNamedPart(makeMesh('statue_builder_hardhat', helmGeo, matStoneMain));
    hardHat.position.set(0, headCenterY + 0.015 * S, 0);
    animGroup.add(hardHat);
    helmGeo.dispose();

    const hatCrest = makeMesh('statue_hardhat_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.13 * S, 0.06 * S, 0.02 * S, 1, 2.5)), matBronze);
    hatCrest.position.set(0, headCenterY + L.headH * 0.38, L.headH * 0.45);
    hatCrest.rotation.x = -0.25;
    animGroup.add(hatCrest);

    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15 });
    for (const [mi, mx, mz, ms] of [
        [1, -0.88 * S, 0.86 * S, 1.0],
        [2, 0.92 * S, -0.82 * S, 0.88],
        [3, -0.78 * S, -0.88 * S, 0.94]
    ]) {
        const moss = makeMesh(`statue_base_moss_${mi}`, mossGeo, matMoss);
        moss.scale.setScalar(ms);
        moss.position.set(mx, L.baseSlabH + 0.035 * S, mz);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    if (hasBraziersAndScaffolding) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.14 * S, 0.06 * S], [0.22 * S, 0.16 * S],
            [0.24 * S, 0.20 * S], [0.18 * S, 0.20 * S], [0.12 * S, 0.11 * S], [0, 0.10 * S]
        ], 12);
        const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.12 * S, 0.22 * S, 6)));
        const brazPedGeo = makeRoundedBox(0.32 * S, 0.44 * S, 0.32 * S, 0.04 * S, 2, 2.45, 0.88);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const brazPed = markNamedPart(makeMesh(`statue_brazier_pedestal_${tag}`, brazPedGeo, matStoneDark));
            placeOnPlinth(brazPed, baseSlab, { xRatio: sgn * 0.78, zRatio: 0.76, margin: 0.12 * S, embed: 0.02 * S });
            animGroup.add(brazPed);

            const bowl = makeMesh(`statue_brazier_bowl_${tag}`, bowlGeo, matBronze);
            bowl.position.set(brazPed.position.x, L.baseSlabH + 0.42 * S, brazPed.position.z);
            const flame = makeMesh(`statue_brazier_flame_${tag}`, flameGeo, matEmber, false);
            flame.position.set(brazPed.position.x, L.baseSlabH + 0.64 * S, brazPed.position.z);
            animGroup.add(bowl, flame);
        }
        bowlGeo.dispose();
        flameGeo.dispose();
        brazPedGeo.dispose();

        const crate = markNamedPart(makeMesh('statue_mason_crate',
            makeRoundedBox(0.42 * S, 0.34 * S, 0.42 * S, 0.03 * S, 1, 2.5), matWood));
        placeOnPlinth(crate, baseSlab, { xRatio: 0.74, zRatio: -0.72, margin: 0.12 * S, embed: 0.015 * S });
        crate.rotation.y = 0.22;
        animGroup.add(crate);

        const spareBlock = makeMesh('statue_spare_keystone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.24 * S, 0.26 * S, 0.03 * S, 1, 2.5, 0.86)), matStoneLight);
        spareBlock.position.set(crate.position.x - 0.02 * S, L.baseSlabH + 0.34 * S + 0.10 * S, crate.position.z + 0.01 * S);
        spareBlock.rotation.y = -0.18;
        animGroup.add(spareBlock);
    }

    const crownTopY = headCenterY + L.headH * 0.65;
    addSocket('front_entry', animGroup, [0, L.baseSlabH, L.baseSlabD * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, crownTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([baseSlab, lowerPlinth, pedestalDie, pedestalCap, subPlinth], {
        name: 'col_statue_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([torso, headMesh, hardHat, malletHead], {
        name: 'col_statue_figure', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}