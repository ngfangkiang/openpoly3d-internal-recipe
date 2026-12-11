// Asset: submerged_ruined_archway | Pack: underwater | OpenPoly3D V1.0 Recipe
// Underwater ruined stone archway with tapered piers, voussoir crown, coral reefs, kelp & abyssal glow.
export const meta = {
    id: 'submerged_ruined_archway',
    name: 'Submerged Ruined Archway',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['archway_passage', 'underwater_ruin', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['underwater', 'ruin', 'archway', 'atlantis', 'coral', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunken_limestone', options: ['sunken_limestone', 'abyssal_basalt', 'coral_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        ruinState: { type: 'select', group: 'structure', default: 'weathered', options: ['intact', 'weathered', 'collapsed'] },
        hasCoralAndKelp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Sunken Arch', values: { colorway: 'sunken_limestone', accentColor: '', archSpan: 3.2, ruinState: 'weathered', hasCoralAndKelp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Collapsed Reef Gate', values: { colorway: 'sunken_limestone', accentColor: '', archSpan: 2.6, ruinState: 'collapsed', hasCoralAndKelp: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Coral Portal', values: { colorway: 'coral_marble', accentColor: '', archSpan: 3.8, ruinState: 'intact', hasCoralAndKelp: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Bioluminescent', values: { colorway: 'abyssal_basalt', accentColor: '#00E5FF', archSpan: 3.5, ruinState: 'weathered', hasCoralAndKelp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Intact Causeway', values: { colorway: 'coral_marble', accentColor: '#FF9E2C', archSpan: 2.9, ruinState: 'intact', hasCoralAndKelp: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sunken_coral_pillar', 'abyssal_treasure_chest', 'bioluminescent_kelp_grove', 'atlantean_trident_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunken_limestone', 'abyssal_basalt', 'coral_marble'], 'sunken_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.6, 3.8, 3.2);
    const ruinState = pick(options.ruinState, ['intact', 'weathered', 'collapsed'], 'weathered');
    const hasCoralAndKelp = options.hasCoralAndKelp !== undefined ? Boolean(options.hasCoralAndKelp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, ruinState, hasCoralAndKelp, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunken_limestone: { stone: '#7C8C88', trim: '#5E6E6B', sand: '#D2BC8D', coral: '#E06D5E', kelp: '#2E7A58', bronze: '#5B7C6F', clay: '#A86E4A', glow: '#00E5FF' },
        abyssal_basalt: { stone: '#4B5563', trim: '#363E4A', sand: '#869099', coral: '#C9547A', kelp: '#1E645C', bronze: '#4F6D66', clay: '#7D5C49', glow: '#00E5FF' },
        coral_marble: { stone: '#D5D0C3', trim: '#A9A292', sand: '#E2C894', coral: '#F07A5B', kelp: '#3B8C5A', bronze: '#B58E4C', clay: '#B87752', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunken_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pierW = 0.88 * S;
    const pierD = 1.06 * S;
    const spanScaled = archSpan * S;
    const pierCenterX = spanScaled * 0.5 + pierW * 0.5;
    const plinthH = 0.28 * S;
    const pierBaseH = 0.38 * S;
    const pierShaftH = 2.18 * S;
    const pierCapH = 0.24 * S;
    const springY = plinthH + pierBaseH + pierShaftH + pierCapH - 0.04 * S;
    const rArch = spanScaled * 0.5 + pierW * 0.44;

    const L = strictLayout({
        S,
        plinthW: (archSpan + 2.75) * S,
        plinthH,
        plinthD: 3.35 * S,
        spanScaled,
        pierW,
        pierD,
        pierCenterX,
        pierBaseH,
        pierShaftH,
        pierCapH,
        springY,
        rArch,
        archThick: 0.46 * S,
        archDepth: 0.96 * S,
        wallTaper: roleProfile.wallTaper || 0.93
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matTrim = makeMat('mat_stone_trim', 'secondary_trim', { color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: 'subtle' });
    const matSand = makeMat('mat_seabed_sand', 'primary_surface', { color: pal.sand, roughness: 0.92, metalness: 0.0, microKind: 'stone' });
    const matCoral = makeMat('mat_coral_reef', 'organic_skin', { color: pal.coral, roughness: 0.56, metalness: 0.02, microKind: 'scales' });
    const matKelp = makeMat('mat_kelp_frond', 'cloth_accent', { color: pal.kelp, roughness: 0.48, metalness: 0.02, microKind: 'cloth_fold' });
    const matBronze = makeMat('mat_aged_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
    const matClay = makeMat('mat_amphora_clay', 'wood_natural', { color: pal.clay, roughness: 0.72, metalness: 0.02, microKind: 'cork' });
    const matGlow = makeMat('mat_biolum_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunken_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trim);
        if (matByName.mat_seabed_sand) matByName.mat_seabed_sand.color.set(p.sand);
        if (matByName.mat_coral_reef) matByName.mat_coral_reef.color.set(p.coral);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.kelp);
        if (matByName.mat_aged_bronze) matByName.mat_aged_bronze.color.set(p.bronze);
        if (matByName.mat_amphora_clay) matByName.mat_amphora_clay.color.set(p.clay);
        if (matByName.mat_biolum_core) {
            matByName.mat_biolum_core.color.set(g);
            setDayEmissive(matByName.mat_biolum_core, g, 0.25);
            setNightEmissive(matByName.mat_biolum_core, g, 1.55);
        }
    });

    const seabedPlinth = markNamedPart(makeMesh(
        'seabed_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35, 0.94),
        matSand
    ));
    seabedPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(seabedPlinth);

    const slabSpecs = [
        { name: 'causeway_slab_front', w: L.spanScaled * 0.62, d: 0.72 * S, z: 0.86 * S, x: 0.05 * S, tilt: 0.025 },
        { name: 'causeway_slab_mid', w: L.spanScaled * 0.72, d: 0.82 * S, z: 0.0, x: -0.04 * S, tilt: -0.018 },
        { name: 'causeway_slab_back', w: L.spanScaled * 0.58, d: 0.68 * S, z: -0.84 * S, x: 0.03 * S, tilt: 0.022 }
    ];
    for (const sl of slabSpecs) {
        const slab = makeMesh(sl.name, bakeConvexEdgeHighlight(makeRoundedBox(sl.w, 0.11 * S, sl.d, 0.025 * S, 2, 2.4)), matTrim);
        slab.position.set(sl.x, L.plinthH + 0.025 * S, sl.z);
        slab.rotation.set(sl.tilt, (rand() - 0.5) * 0.06, -sl.tilt * 0.6);
        animGroup.add(slab);
    }

    const rockGeoL = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], r: [0.42 * S, 0.28 * S, 0.36 * S] },
        { op: 'add', pos: [0.24 * S, 0.12 * S, 0.16 * S], r: 0.24 * S },
        { op: 'sub', pos: [-0.14 * S, 0.26 * S, 0.18 * S], r: 0.13 * S }
    ], { resolution: 13, blend: 0.12, noiseAmp: 0.025, seed: 17 })));
    const rockL = makeMesh('seabed_boulder_l', rockGeoL, matTrim);
    rockL.position.set(L.pierCenterX + 0.56 * S, L.plinthH - 0.03 * S, -0.52 * S);
    animGroup.add(rockL);

    const rockGeoR = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.15 * S, 0], r: [0.38 * S, 0.26 * S, 0.34 * S] },
        { op: 'add', pos: [-0.22 * S, 0.10 * S, -0.15 * S], r: 0.22 * S },
        { op: 'sub', pos: [0.12 * S, 0.24 * S, 0.16 * S], r: 0.12 * S }
    ], { resolution: 13, blend: 0.12, noiseAmp: 0.025, seed: 31 })));
    const rockR = makeMesh('seabed_boulder_r', rockGeoR, matTrim);
    rockR.position.set(-(L.pierCenterX + 0.52 * S), L.plinthH - 0.03 * S, 0.48 * S);
    animGroup.add(rockR);

    const pierBaseY = L.plinthH - 0.03 * S;
    const pierMeshes = {};
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierCenterX;
        const isRightCollapsed = (ruinState === 'collapsed' && sgn < 0);
        const shaftH = isRightCollapsed ? L.pierShaftH * 0.72 : L.pierShaftH;

        const basePed = markNamedPart(makeMesh(
            `pier_pedestal_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.22 * S, L.pierBaseH, L.pierD + 0.22 * S, 0.05 * S, 2, 2.45, 0.94)),
            matTrim
        ));
        basePed.position.set(px, pierBaseY + L.pierBaseH * 0.5, 0);
        animGroup.add(basePed);

        const shaftBotY = pierBaseY + L.pierBaseH - 0.02 * S;
        const shaft = markNamedPart(makeMesh(
            `pier_shaft_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, shaftH, L.pierD, 0.055 * S, 2, 2.5, L.wallTaper)),
            matStone
        ));
        shaft.position.set(px, shaftBotY + shaftH * 0.5, 0);
        animGroup.add(shaft);
        pierMeshes[tag] = shaft;

        const bandY = shaftBotY + shaftH * 0.48;
        const taperAtBand = 1 - (1 - L.wallTaper) * 0.48;
        const band = makeMesh(
            `pier_trim_band_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW * taperAtBand + 0.09 * S, 0.16 * S, L.pierD * taperAtBand + 0.09 * S, 0.03 * S, 2, 2.5)),
            matTrim
        );
        band.position.set(px, bandY, 0);
        animGroup.add(band);

        const alcoveH = 0.68 * S;
        const alcoveY = shaftBotY + shaftH * 0.54;
        const taperAtAlcove = 1 - (1 - L.wallTaper) * ((alcoveY - alcoveH * 0.5 - shaftBotY) / shaftH);
        const wallOuterZ = L.pierD * 0.5 * taperAtAlcove;
        for (const fz of [1, -1]) {
            const fTag = fz > 0 ? 'f' : 'b';
            const alcove = makeMesh(
                `pier_alcove_${tag}_${fTag}`,
                makeRecessedPanel(0.42 * S, alcoveH, 0.12 * S, 0.06 * S, 0.06 * S, 0.015 * S, { face: fz > 0 ? '+z' : '-z' }),
                matTrim
            );
            alcove.position.set(px, alcoveY, fz * (wallOuterZ + 0.02 * S));
            animGroup.add(alcove);

            const runeStrip = makeMesh(
                `pier_rune_crystal_${tag}_${fTag}`,
                makeRoundedBox(0.08 * S, 0.34 * S, 0.04 * S, 0.015 * S, 1, 2.4),
                matGlow,
                false
            );
            runeStrip.position.set(px, alcoveY, fz * (wallOuterZ + 0.055 * S));
            animGroup.add(runeStrip);
        }

        if (!isRightCollapsed) {
            const capY = shaftBotY + shaftH - 0.02 * S;
            const cap = markNamedPart(makeMesh(
                `pier_capital_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.18 * S, L.pierCapH, L.pierD + 0.18 * S, 0.045 * S, 2, 2.45, 1.06)),
                matTrim
            ));
            cap.position.set(px, capY + L.pierCapH * 0.5, 0);
            animGroup.add(cap);
        } else {
            const brokenCap = makeMesh(
                'pier_broken_crown_r',
                bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
                    { op: 'add', pos: [0, 0.08 * S, 0], r: [L.pierW * 0.48, 0.16 * S, L.pierD * 0.46] },
                    { op: 'add', pos: [0.16 * S, 0.18 * S, -0.08 * S], r: 0.22 * S },
                    { op: 'sub', pos: [-0.18 * S, 0.22 * S, 0.12 * S], r: 0.18 * S }
                ], { resolution: 12, blend: 0.1, noiseAmp: 0.02, seed: 53 }))),
                matStone
            );
            brokenCap.position.set(px, shaftBotY + shaftH - 0.04 * S, 0);
            animGroup.add(brokenCap);
        }
    }

    const totalVoussoirs = 9;
    let keystoneMesh = null;
    for (let i = 0; i < totalVoussoirs; i++) {
        if (ruinState === 'collapsed' && i >= 5) continue;
        const frac = i / (totalVoussoirs - 1);
        const theta = (0.07 + frac * 0.86) * Math.PI;
        const isKeystone = (i === 4);
        const vx = Math.cos(theta) * L.rArch;
        const vy = L.springY + Math.sin(theta) * L.rArch;
        const arcStep = (0.86 * Math.PI * L.rArch) / (totalVoussoirs - 1);
        const blockW = isKeystone ? arcStep * 1.12 : arcStep * 0.96;
        const blockH = isKeystone ? L.archThick * 1.28 : L.archThick;
        const blockD = isKeystone ? L.archDepth + 0.12 * S : L.archDepth - (i % 2) * 0.024 * S;

        const vGeo = bakeConvexEdgeHighlight(makeRoundedBox(blockW, blockH, blockD, 0.045 * S, 2, 2.45, isKeystone ? 1.12 : 1.04));
        const vMesh = makeMesh(isKeystone ? 'arch_keystone' : `arch_voussoir_${i}`, vGeo, isKeystone ? matTrim : matStone);
        if (isKeystone) markNamedPart(vMesh);
        vMesh.position.set(vx, vy, 0);
        vMesh.rotation.z = theta - Math.PI * 0.5;
        if (ruinState !== 'intact' && !isKeystone) {
            vMesh.rotation.x = (rand() - 0.5) * 0.045;
            vMesh.rotation.y = (rand() - 0.5) * 0.045;
        }
        animGroup.add(vMesh);
        if (isKeystone) keystoneMesh = vMesh;
    }

    if (keystoneMesh) {
        const compassMat = makeCanvasDecal('mat_keystone_compass', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
                bgColor: pal.trim, primaryColor: '#E6C267', accentColor: glowHex
            });
        }, {
            width: 512, height: 512, roughness: 0.34, metalness: 0.24, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
        });
        const decalD = Math.min(L.archThick * 0.92, 0.44 * S);
        mountSurfaceDecal('keystone_medallion_front', keystoneMesh, compassMat, [decalD, decalD], {
            face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
        });
        mountSurfaceDecal('keystone_medallion_back', keystoneMesh, compassMat, [decalD, decalD], {
            face: '-z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    const crownTopY = L.springY + L.rArch + L.archThick * 0.52;
    if (ruinState === 'intact') {
        const entabW = L.pierCenterX * 2 + L.pierW + 0.16 * S;
        const entab = markNamedPart(makeMesh(
            'arch_entablature',
            bakeConvexEdgeHighlight(makeRoundedBox(entabW, 0.24 * S, L.archDepth + 0.08 * S, 0.04 * S, 2, 2.5)),
            matStone
        ));
        entab.position.set(0, crownTopY + 0.08 * S, 0);
        animGroup.add(entab);

        const cornice = makeMesh(
            'arch_cornice_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(entabW + 0.22 * S, 0.16 * S, L.archDepth + 0.24 * S, 0.04 * S, 2, 2.45, 1.04)),
            matTrim
        );
        cornice.position.set(0, crownTopY + 0.26 * S, 0);
        animGroup.add(cornice);

        const finialBase = makeMesh('arch_trident_plinth', makeRoundedBox(0.56 * S, 0.22 * S, 0.48 * S, 0.03 * S, 2, 2.5, 0.90), matTrim);
        finialBase.position.set(0, crownTopY + 0.42 * S, 0);
        animGroup.add(finialBase);
        const finialOrb = makeMesh('arch_crown_pearl', makeSmoothBlob(0.14 * S, { wSeg: 12, hSeg: 10, amp: 0.04 }), matGlow, false);
        finialOrb.position.set(0, crownTopY + 0.62 * S, 0);
        animGroup.add(finialOrb);
    } else if (ruinState === 'weathered') {
        const halfEntabW = L.pierCenterX + L.pierW * 0.55;
        const leftEntab = markNamedPart(makeMesh(
            'arch_broken_entablature_l',
            bakeConvexEdgeHighlight(makeRoundedBox(halfEntabW, 0.22 * S, L.archDepth + 0.06 * S, 0.04 * S, 2, 2.45)),
            matStone
        ));
        leftEntab.position.set(halfEntabW * 0.5 - 0.12 * S, crownTopY + 0.07 * S, 0);
        leftEntab.rotation.z = -0.025;
        animGroup.add(leftEntab);

        const leftCornice = makeMesh(
            'arch_broken_cornice_l',
            bakeConvexEdgeHighlight(makeRoundedBox(halfEntabW + 0.14 * S, 0.14 * S, L.archDepth + 0.20 * S, 0.035 * S, 2, 2.45)),
            matTrim
        );
        leftCornice.position.set(halfEntabW * 0.5 - 0.12 * S, crownTopY + 0.23 * S, 0);
        leftCornice.rotation.z = -0.025;
        animGroup.add(leftCornice);
    }

    if (ruinState !== 'intact') {
        const rubbleList = ruinState === 'collapsed'
            ? [
                { name: 'fallen_voussoir_1', x: -0.68 * S, z: 0.72 * S, w: 0.56 * S, h: 0.34 * S, d: 0.64 * S, ry: 0.42, rz: 0.14 },
                { name: 'fallen_voussoir_2', x: -1.18 * S, z: -0.68 * S, w: 0.52 * S, h: 0.32 * S, d: 0.58 * S, ry: -0.58, rz: -0.18 },
                { name: 'fallen_voussoir_3', x: -0.22 * S, z: -0.96 * S, w: 0.44 * S, h: 0.28 * S, d: 0.48 * S, ry: 0.92, rz: 0.12 }
            ]
            : [
                { name: 'fallen_cornice_1', x: -0.82 * S, z: 0.88 * S, w: 0.54 * S, h: 0.26 * S, d: 0.52 * S, ry: 0.38, rz: 0.12 },
                { name: 'fallen_cornice_2', x: -1.24 * S, z: -0.78 * S, w: 0.46 * S, h: 0.24 * S, d: 0.48 * S, ry: -0.64, rz: -0.14 }
            ];
        for (const rb of rubbleList) {
            const rMesh = makeMesh(rb.name, bakeConvexEdgeHighlight(makeRoundedBox(rb.w, rb.h, rb.d, 0.04 * S, 2, 2.4)), matStone);
            rMesh.position.set(rb.x, L.plinthH + rb.h * 0.38, rb.z);
            rMesh.rotation.set(0.08, rb.ry, rb.rz);
            animGroup.add(rMesh);
        }
    }

    const brazierX = -(L.pierCenterX - 0.18 * S);
    const brazierZ = L.pierD * 0.5 + 0.54 * S;
    const brazierGeo = makeLatheProfile([
        [0, 0], [0.26 * S, 0], [0.24 * S, 0.08 * S], [0.13 * S, 0.18 * S],
        [0.11 * S, 0.46 * S], [0.28 * S, 0.62 * S], [0.30 * S, 0.72 * S],
        [0.24 * S, 0.72 * S], [0.19 * S, 0.62 * S], [0, 0.60 * S]
    ], 14);
    const brazier = markNamedPart(makeMesh('sunken_bronze_brazier', brazierGeo, matBronze));
    brazier.position.set(brazierX, L.plinthH - 0.02 * S, brazierZ);
    animGroup.add(brazier);

    const brazierCore = markNamedPart(makeMesh('brazier_pearl_core', makeSmoothBlob(0.13 * S, { wSeg: 12, hSeg: 10, amp: 0.05 }), matGlow, false));
    brazierCore.position.set(brazierX, L.plinthH + 0.68 * S, brazierZ);
    animGroup.add(brazierCore);

    const ampX = L.pierCenterX - 0.12 * S;
    const ampZ = L.pierD * 0.5 + 0.48 * S;
    const ampGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0.02 * S], [0.20 * S, 0.18 * S], [0.21 * S, 0.34 * S],
        [0.10 * S, 0.48 * S], [0.09 * S, 0.60 * S], [0.13 * S, 0.64 * S],
        [0.08 * S, 0.64 * S], [0.06 * S, 0.56 * S], [0, 0.54 * S]
    ], 12);
    const amphora = markNamedPart(makeMesh('sunken_amphora', ampGeo, matClay));
    amphora.position.set(ampX, L.plinthH - 0.02 * S, ampZ);
    amphora.rotation.set(0.24, 0.35, -0.32);
    animGroup.add(amphora);

    if (hasCoralAndKelp) {
        const coralBaseGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0.02 * S, 0], b: [0.06 * S, 0.54 * S, 0.04 * S], r: [0.18 * S, 0.12 * S] },
            { op: 'add', a: [0.04 * S, 0.24 * S, 0.02 * S], b: [0.34 * S, 0.48 * S, 0.14 * S], r: [0.12 * S, 0.09 * S] },
            { op: 'add', a: [-0.02 * S, 0.20 * S, 0.0], b: [-0.26 * S, 0.42 * S, 0.18 * S], r: [0.12 * S, 0.08 * S] },
            { op: 'add', a: [0.02 * S, 0.26 * S, -0.02 * S], b: [0.16 * S, 0.50 * S, -0.24 * S], r: [0.11 * S, 0.08 * S] },
            { op: 'sub', pos: [0.12 * S, 0.36 * S, 0.16 * S], r: 0.07 * S }
        ], { resolution: 13, blend: 0.10, noiseAmp: 0.018, seed: 71 });
        const coralL = markNamedPart(makeMesh('coral_reef_cluster_l', coralBaseGeo, matCoral));
        coralL.position.set(L.pierCenterX + 0.46 * S, L.plinthH - 0.02 * S, 0.36 * S);
        animGroup.add(coralL);

        const coralCapGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.18 * S, 0.38 * S, 0.06 * S], r: [0.14 * S, 0.09 * S] },
            { op: 'add', a: [0.04 * S, 0.12 * S, 0], b: [-0.20 * S, 0.34 * S, -0.08 * S], r: [0.11 * S, 0.08 * S] }
        ], { resolution: 12, blend: 0.10, noiseAmp: 0.016, seed: 89 });
        const coralTop = makeMesh('coral_crown_l', coralCapGeo, matCoral);
        coralTop.position.set(L.pierCenterX + 0.16 * S, L.springY + 0.06 * S, 0.12 * S);
        animGroup.add(coralTop);

        const anemoneGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.10 });
        for (const [ai, ax, ay, az] of [
            [1, L.pierCenterX + 0.28 * S, L.plinthH + 0.10 * S, 0.56 * S],
            [2, L.pierCenterX + 0.62 * S, L.plinthH + 0.09 * S, 0.48 * S],
            [3, -(L.pierCenterX + 0.34 * S), L.plinthH + 0.10 * S, -0.46 * S]
        ]) {
            const anem = makeMesh(`biolum_anemone_${ai}`, anemoneGeo, matGlow, false);
            anem.position.set(ax, ay, az);
            animGroup.add(anem);
        }
        anemoneGeo.dispose();

        const kelpSpecs = [
            { name: 'kelp_frond_1', x: L.pierCenterX + 0.52 * S, z: -0.18 * S, h: 1.95 * S, swayX: 0.26 * S, swayZ: -0.14 * S },
            { name: 'kelp_frond_2', x: L.pierCenterX + 0.32 * S, z: -0.74 * S, h: 1.55 * S, swayX: -0.18 * S, swayZ: -0.22 * S },
            { name: 'kelp_frond_3', x: -(L.pierCenterX + 0.50 * S), z: -0.28 * S, h: 1.82 * S, swayX: -0.24 * S, swayZ: 0.16 * S },
            { name: 'kelp_frond_4', x: -(L.pierCenterX + 0.36 * S), z: 0.78 * S, h: 1.38 * S, swayX: 0.16 * S, swayZ: 0.20 * S }
        ];
        for (const kp of kelpSpecs) {
            const pts = [
                [kp.x, L.plinthH - 0.03 * S, kp.z],
                [kp.x + kp.swayX * 0.35, L.plinthH + kp.h * 0.32, kp.z + kp.swayZ * 0.35],
                [kp.x - kp.swayX * 0.22, L.plinthH + kp.h * 0.68, kp.z + kp.swayZ * 0.72],
                [kp.x + kp.swayX * 0.65, L.plinthH + kp.h, kp.z + kp.swayZ]
            ];
            const kGeo = makeTaperedTube(pts, [0.065 * S, 0.085 * S, 0.062 * S, 0.014 * S], 14, 6, {
                profile: 'ribbon', aspect: 2.3, normalHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(kp.name, kGeo, matKelp));
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + 0.06 * S, L.plinthD * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, crownTopY + (ruinState === 'intact' ? 0.54 * S : 0.14 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('passage_center', animGroup, [0, L.plinthH + 0.06 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_seabed_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [L.pierCenterX, pierBaseY + (L.pierBaseH + L.pierShaftH + L.pierCapH) * 0.5, 0],
        halfExtents: [(L.pierW + 0.18 * S) * 0.5, (L.pierBaseH + L.pierShaftH + L.pierCapH) * 0.5, (L.pierD + 0.18 * S) * 0.5],
        layer: 'architecture'
    });
    const rPierTotalH = ruinState === 'collapsed' ? (L.pierBaseH + L.pierShaftH * 0.72) : (L.pierBaseH + L.pierShaftH + L.pierCapH);
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [-L.pierCenterX, pierBaseY + rPierTotalH * 0.5, 0],
        halfExtents: [(L.pierW + 0.18 * S) * 0.5, rPierTotalH * 0.5, (L.pierD + 0.18 * S) * 0.5],
        layer: 'architecture'
    });
    if (ruinState !== 'collapsed') {
        addCollider({
            name: 'col_arch_crown', type: 'box', parentNode: animGroup,
            center: [0, L.springY + L.rArch, 0],
            halfExtents: [L.pierCenterX + L.pierW * 0.45, L.archThick * 0.65, L.archDepth * 0.55],
            layer: 'architecture'
        });
    }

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