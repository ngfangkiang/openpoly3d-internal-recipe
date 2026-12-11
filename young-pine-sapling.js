// Asset: young_pine_sapling | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Vinyl Chibi Forest Diorama
// Features: 1.65x flared branching trunk, tiered pine skirts, nursery stake + botanical tag, forest floor & night fireflies

export const meta = {
    id: 'young_pine_sapling',
    name: 'Young Pine Sapling',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_nature', 'night_fireflies', 'equippable_sockets'],
    sceneTags: ['pine', 'sapling', 'tree', 'conifer', 'forest', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_pine', options: ['spring_pine', 'deep_forest', 'autumn_gold', 'frost_winter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.15, step: 0.15 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasForestFloor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spring Pine Sapling',
            values: { season: 'spring_pine', accentColor: '', trunkHeight: 1.65, canopyTiers: 4, hasForestFloor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tiny Sprout',
            values: { season: 'spring_pine', accentColor: '', trunkHeight: 1.25, canopyTiers: 3, hasForestFloor: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Tall Alpine Sapling',
            values: { season: 'deep_forest', accentColor: '', trunkHeight: 2.15, canopyTiers: 5, hasForestFloor: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Frost Firefly Pine',
            values: { season: 'frost_winter', accentColor: '#FFCE54', trunkHeight: 1.75, canopyTiers: 4, hasForestFloor: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Golden Larch Sapling',
            values: { season: 'autumn_gold', accentColor: '#FF9E2C', trunkHeight: 1.85, canopyTiers: 5, hasForestFloor: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mossy_forest_boulder', 'mature_alpine_pine', 'woodland_mushroom_cluster', 'wooden_trail_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeStrutBetween, makeBranchingTree, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_pine', 'deep_forest', 'autumn_gold', 'frost_winter'], 'spring_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.25, 2.15, 1.65);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasForestFloor = options.hasForestFloor !== undefined ? Boolean(options.hasForestFloor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasForestFloor, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_pine: {
            soil: '#5E4634', moss: '#5D9640', bark: '#7C5335',
            pineDark: '#2E6F40', pineLight: '#4E9A4E', shoot: '#7BC452',
            stake: '#9C6B3F', twine: '#D4BA8C', cone: '#6B4226',
            stone: '#7A828E', mushCap: '#D44A42', mushStem: '#F4EBD8',
            resin: '#E89B2D', glow: '#FFE169'
        },
        deep_forest: {
            soil: '#4B392B', moss: '#467D38', bark: '#634129',
            pineDark: '#1F5634', pineLight: '#367A45', shoot: '#5DA64A',
            stake: '#845934', twine: '#C5AA7E', cone: '#59351E',
            stone: '#6B7480', mushCap: '#C85E32', mushStem: '#EFE4CE',
            resin: '#DF8B24', glow: '#9BFF78'
        },
        autumn_gold: {
            soil: '#63442F', moss: '#8A8B3C', bark: '#754B2E',
            pineDark: '#9A6326', pineLight: '#C98A2E', shoot: '#E8B844',
            stake: '#8F6038', twine: '#D9C096', cone: '#663B20',
            stone: '#827E78', mushCap: '#B83C34', mushStem: '#F2E6D0',
            resin: '#F0A432', glow: '#FF9E2C'
        },
        frost_winter: {
            soil: '#5A5558', moss: '#A9C2C9', bark: '#6D5344',
            pineDark: '#2A5954', pineLight: '#588B86', shoot: '#DCEEF5',
            stake: '#846A56', twine: '#D4C8B8', cone: '#5C3C2A',
            stone: '#8996A4', mushCap: '#4E7AA8', mushStem: '#EEF4FA',
            resin: '#7FD4F0', glow: '#78E8FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPlinth = (hasForestFloor ? 0.72 : 0.48) * S;
    const moundH = 0.16 * S;
    const trunkH = trunkHeight * S;
    const trunkBaseY = moundH * 0.45;
    const tierStartY = trunkBaseY + trunkH * 0.30;
    const tierSpanY = trunkH * 0.78;
    const canopyTopY = tierStartY + tierSpanY + 0.28 * S;

    const L = strictLayout({
        S,
        rPlinth,
        moundH,
        trunkH,
        trunkBaseY,
        rTrunkBase: 0.088 * S,
        tierStartY,
        tierSpanY,
        rTierBase: 0.56 * S,
        canopyTopY,
        canopyTiers,
        hasForestFloor,
        rStake: 0.026 * S,
        stakeH: Math.min(trunkH * 0.56, 0.96 * S)
    });

    const matSoil = makeMat('mat_sapling_soil', 'stone_mineral', { color: pal.soil, roughness: 0.91, metalness: 0.02 });
    const matMoss = makeMat('mat_sapling_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matBark = makeMat('mat_sapling_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matPineDark = makeMat('mat_sapling_pine_dark', 'primary_surface', { color: pal.pineDark, roughness: 0.64, metalness: 0.02 });
    const matPineLight = makeMat('mat_sapling_pine_light', 'secondary_trim', { color: pal.pineLight, roughness: 0.56, metalness: 0.02 });
    const matShoot = makeMat('mat_sapling_shoot', 'secondary_trim', { color: pal.shoot, roughness: 0.44, metalness: 0.04 });
    const matStake = makeMat('mat_sapling_stake', 'wood_natural', { color: pal.stake, roughness: 0.74, metalness: 0.02 });
    const matTwine = makeMat('mat_sapling_twine', 'cloth_accent', { color: pal.twine, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matCone = makeMat('mat_sapling_cone', 'wood_natural', { color: pal.cone, roughness: 0.68, metalness: 0.03 });
    const matStone = makeMat('mat_sapling_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matMushCap = makeMat('mat_sapling_mushroom_cap', 'cloth_accent', { color: pal.mushCap, roughness: 0.34, metalness: 0.04 });
    const matMushStem = makeMat('mat_sapling_mushroom_stem', 'organic_skin', { color: pal.mushStem, roughness: 0.52, metalness: 0.02 });
    const matResin = makeMat('mat_sapling_resin', 'glass_clear', { color: pal.resin, roughness: 0.14, metalness: 0.12 });
    const matGlow = makeMat('mat_sapling_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, seed, baseColor: pal.moss, tipColor: pal.shoot });
    const matGrassCard = makeMat('mat_sapling_grass_card', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.76, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48, aoTop: 1.0
    });

    const matTagDecal = makeCanvasDecal('mat_sapling_tag_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EBD7B4';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#7A5230';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#2E6F40';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.72, h * 0.40);
        ctx2d.lineTo(w * 0.60, h * 0.40);
        ctx2d.lineTo(w * 0.76, h * 0.62);
        ctx2d.lineTo(w * 0.24, h * 0.62);
        ctx2d.lineTo(w * 0.40, h * 0.40);
        ctx2d.lineTo(w * 0.28, h * 0.40);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#6E4726';
        ctx2d.fillRect(w * 0.46, h * 0.60, w * 0.08, h * 0.14);
        ctx2d.fillStyle = '#4B321C';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PINUS #01', w * 0.5, h * 0.87, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.56, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sapling_soil) matByName.mat_sapling_soil.color.set(p.soil);
        if (matByName.mat_sapling_moss) matByName.mat_sapling_moss.color.set(p.moss);
        if (matByName.mat_sapling_bark) matByName.mat_sapling_bark.color.set(p.bark);
        if (matByName.mat_sapling_pine_dark) matByName.mat_sapling_pine_dark.color.set(p.pineDark);
        if (matByName.mat_sapling_pine_light) matByName.mat_sapling_pine_light.color.set(p.pineLight);
        if (matByName.mat_sapling_shoot) matByName.mat_sapling_shoot.color.set(p.shoot);
        if (matByName.mat_sapling_stake) matByName.mat_sapling_stake.color.set(p.stake);
        if (matByName.mat_sapling_cone) matByName.mat_sapling_cone.color.set(p.cone);
        if (matByName.mat_sapling_stone) matByName.mat_sapling_stone.color.set(p.stone);
        if (matByName.mat_sapling_mushroom_cap) matByName.mat_sapling_mushroom_cap.color.set(p.mushCap);
        if (matByName.mat_sapling_resin) matByName.mat_sapling_resin.color.set(p.resin);
        if (matByName.mat_sapling_glow) {
            matByName.mat_sapling_glow.color.set(g);
            setDayEmissive(matByName.mat_sapling_glow, g, 0.18);
            setNightEmissive(matByName.mat_sapling_glow, g, 1.55);
        }
    });

    // 1. Grounded Miniature Soil Mound & Stepped Moss Cushion
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.moundH * 0.34],
        [L.rPlinth * 0.88, L.moundH * 0.78],
        [L.rPlinth * 0.56, L.moundH * 0.96],
        [0, L.moundH]
    ], 20, [1.04, 1.0, 0.96]);
    const soilMound = markNamedPart(makeMesh('sapling_soil_mound', moundGeo, matSoil));
    animGroup.add(soilMound);

    const mossGeo = makeLatheProfile([
        [0, L.moundH * 0.58],
        [L.rPlinth * 0.82, L.moundH * 0.58],
        [L.rPlinth * 0.85, L.moundH * 0.78],
        [L.rPlinth * 0.72, L.moundH * 1.02],
        [L.rPlinth * 0.38, L.moundH * 1.12],
        [0, L.moundH * 1.15]
    ], 18, [0.98, 1.0, 1.03]);
    const mossCap = markNamedPart(makeMesh('sapling_moss_cushion', mossGeo, matMoss));
    animGroup.add(mossCap);

    // 2. Flared Branching Bark Trunk & Exposed Root Buttresses
    const trunkTree = makeBranchingTree('sapling_trunk_tree', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 4,
        subBranches: 1,
        lean: 0.045,
        seed
    });
    trunkTree.group.position.set(0, L.trunkBaseY, 0);
    markNamedPart(trunkTree.trunkMesh);
    animGroup.add(trunkTree.group);

    for (let ri = 0; ri < 3; ri++) {
        const ang = (ri / 3) * Math.PI * 2 + 0.45 + (rand() - 0.5) * 0.3;
        const rootPts = [
            [Math.cos(ang) * 0.02 * S, L.trunkBaseY + 0.24 * S, Math.sin(ang) * 0.02 * S],
            [Math.cos(ang) * 0.13 * S, L.moundH + 0.05 * S, Math.sin(ang) * 0.13 * S],
            [Math.cos(ang) * 0.26 * S, L.moundH * 0.82, Math.sin(ang) * 0.26 * S],
            [Math.cos(ang) * 0.34 * S, L.moundH * 0.32, Math.sin(ang) * 0.34 * S]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.055 * S, 0.044 * S, 0.030 * S, 0.016 * S], 10, 7);
        animGroup.add(makeMesh(`sapling_root_${ri + 1}`, rootGeo, matBark));
    }

    // Lower trunk bark knot + glossy amber resin droplet
    const knotY = L.trunkBaseY + L.trunkH * 0.19;
    const knotStub = makeMesh(
        'sapling_bark_knot',
        makeTaperedTube([[0.02 * S, knotY, 0.02 * S], [0.11 * S, knotY + 0.045 * S, 0.08 * S]], [0.032 * S, 0.018 * S], 6, 6),
        matBark
    );
    const resinDrop = makeMesh(
        'sapling_amber_resin',
        makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9, seed: seed + 7 }),
        matResin
    );
    resinDrop.position.set(0.095 * S, knotY + 0.028 * S, 0.072 * S);
    animGroup.add(knotStub, resinDrop);

    // 3. Layered Conical Vinyl-Chibi Pine Canopy Tiers
    const canopyGroup = markNamedPart(makeGroup('sapling_canopy_group'));
    animGroup.add(canopyGroup);

    const glowAnchors = [];
    for (let ti = 0; ti < L.canopyTiers; ti++) {
        const u = L.canopyTiers > 1 ? ti / (L.canopyTiers - 1) : 0;
        const tierY = L.tierStartY + u * L.tierSpanY;
        const rOuter = L.rTierBase * (1.0 - u * 0.62);
        const tierH = (0.34 - u * 0.09) * S;
        const tierMat = ti % 2 === 0 ? matPineDark : matPineLight;
        const lobeMat = ti % 2 === 0 ? matPineLight : matPineDark;

        const coreGeo = makeLatheProfile([
            [0, -tierH * 0.22],
            [rOuter * 0.72, -tierH * 0.18],
            [rOuter * 0.84, tierH * 0.06],
            [rOuter * 0.58, tierH * 0.54],
            [rOuter * 0.24, tierH * 0.92],
            [0, tierH]
        ], 14);
        const tierCore = makeMesh(`pine_tier_core_${ti + 1}`, coreGeo, tierMat);
        tierCore.position.set(0.015 * S * u, tierY, 0);
        canopyGroup.add(tierCore);

        const lobeCount = ti < L.canopyTiers - 1 ? 5 : 4;
        const baseAz = ti * 0.68 + 0.25;
        for (let li = 0; li < lobeCount; li++) {
            const az = baseAz + (li / lobeCount) * Math.PI * 2 + (rand() - 0.5) * 0.16;
            const rLobe = rOuter * (0.44 + (rand() - 0.5) * 0.05);
            const lobeGeo = makeSmoothBlob(rLobe, {
                wSeg: 10, hSeg: 7, amp: 0.11,
                scaleX: 1.05, scaleY: 0.68, scaleZ: 1.32,
                seed: seed + ti * 31 + li * 7
            });
            const bough = makeMesh(`pine_bough_t${ti + 1}_${li + 1}`, lobeGeo, li % 2 === 0 ? lobeMat : tierMat);
            const dist = rOuter * 0.52;
            const bx = 0.015 * S * u + Math.sin(az) * dist;
            const bz = Math.cos(az) * dist;
            const by = tierY + tierH * 0.06 + (rand() - 0.5) * 0.02 * S;
            bough.position.set(bx, by, bz);
            bough.rotation.set(0.28 + (rand() - 0.5) * 0.08, az, (rand() - 0.5) * 0.06);
            canopyGroup.add(bough);

            if ((ti === 0 && li === 0) || (ti === 1 && li === 2) || (ti === L.canopyTiers - 1 && li === 1)) {
                glowAnchors.push([
                    bx + Math.sin(az) * (rLobe * 0.72),
                    by - rLobe * 0.14,
                    bz + Math.cos(az) * (rLobe * 0.72)
                ]);
            }
        }
    }

    // Fresh spring apical leader shoot + bud crown at very top
    const apexBaseY = L.tierStartY + L.tierSpanY + 0.06 * S;
    const leaderGeo = makeLatheProfile([
        [0, 0],
        [0.085 * S, 0.02 * S],
        [0.068 * S, 0.12 * S],
        [0.036 * S, 0.22 * S],
        [0, 0.29 * S]
    ], 10);
    const apexLeader = markNamedPart(makeMesh('sapling_apical_shoot', leaderGeo, matShoot));
    apexLeader.position.set(0.015 * S, apexBaseY, 0);
    canopyGroup.add(apexLeader);

    const budGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.75, scaleY: 1.55, scaleZ: 0.75, seed: seed + 91 });
    for (let bi = 0; bi < 3; bi++) {
        const az = (bi / 3) * Math.PI * 2 + 0.4;
        const bud = makeMesh(`sapling_bud_${bi + 1}`, budGeo, matShoot);
        bud.position.set(0.015 * S + Math.sin(az) * 0.055 * S, apexBaseY + 0.10 * S, Math.cos(az) * 0.055 * S);
        bud.rotation.set(0.42, az, 0);
        canopyGroup.add(bud);
    }
    budGeo.dispose();

    // 4. Sculpted Pinecones Nestled Under Lower Boughs
    const coneGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0.016 * S],
        [0.046 * S, 0.048 * S],
        [0.038 * S, 0.072 * S],
        [0.048 * S, 0.095 * S],
        [0.032 * S, 0.124 * S],
        [0, 0.142 * S]
    ], 10);
    for (const [ci, cx, cy, cz, rx, rz] of [
        [1, 0.26 * S, L.tierStartY - 0.09 * S, 0.24 * S, 0.22, -0.18],
        [2, -0.28 * S, L.tierStartY - 0.07 * S, -0.18 * S, -0.18, 0.24]
    ]) {
        const cone = makeMesh(`sapling_pinecone_${ci}`, coneGeo, matCone);
        cone.position.set(cx, cy, cz);
        cone.rotation.set(rx, ci * 1.4, rz);
        animGroup.add(cone);
    }

    // 5. Hero Asymmetric Storytelling Accent: Leaning Nursery Stake + Twine Tie + Botanical Tag
    const stakeBot = [-0.26 * S, L.moundH * 0.20, 0.18 * S];
    const stakeTop = [-0.15 * S, L.trunkBaseY + L.stakeH, 0.11 * S];
    const stakeMesh = markNamedPart(makeMesh(
        'sapling_nursery_stake',
        makeTaperedTube([stakeBot, stakeTop], [L.rStake * 1.15, L.rStake * 0.92], 8, 7),
        matStake
    ));
    animGroup.add(stakeMesh);

    const tieY = L.trunkBaseY + L.stakeH * 0.68;
    const tieT = (tieY - stakeBot[1]) / (stakeTop[1] - stakeBot[1]);
    const stakeTieX = stakeBot[0] + (stakeTop[0] - stakeBot[0]) * tieT;
    const stakeTieZ = stakeBot[2] + (stakeTop[2] - stakeBot[2]) * tieT;
    makeStrutBetween('sapling_twine_bridge_1', [stakeTieX, tieY, stakeTieZ], [0, tieY + 0.015 * S, 0], 0.014 * S, matTwine, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('sapling_twine_bridge_2', [stakeTieX, tieY - 0.025 * S, stakeTieZ], [0, tieY - 0.018 * S, 0], 0.013 * S, matTwine, { parent: animGroup, embed: 0.02 * S });

    const twineCollarPts = [];
    for (let k = 0; k <= 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        twineCollarPts.push([Math.cos(a) * (L.rTrunkBase * 0.95), tieY + Math.sin(a * 2) * 0.008 * S, Math.sin(a) * (L.rTrunkBase * 0.95)]);
    }
    animGroup.add(makeMesh('sapling_twine_collar', makeTaperedTube(twineCollarPts, 0.013 * S, 14, 6, { closed: true }), matTwine));

    const tagGroup = markNamedPart(makeGroup('sapling_botanical_tag_group'));
    const tagAnchor = [stakeTop[0] - 0.02 * S, stakeTop[1] - 0.06 * S, stakeTop[2] + 0.04 * S];
    const tagCenter = [tagAnchor[0] - 0.04 * S, tagAnchor[1] - 0.16 * S, tagAnchor[2] + 0.08 * S];
    makeStrutBetween('sapling_tag_cord', [stakeTop[0], stakeTop[1] - 0.05 * S, stakeTop[2]], [tagCenter[0], tagCenter[1] + 0.11 * S, tagCenter[2]], 0.008 * S, matTwine, { parent: animGroup, embed: 0.014 * S });
    tagGroup.position.set(tagCenter[0], tagCenter[1], tagCenter[2]);
    tagGroup.rotation.set(0.08, -0.35, 0.06);
    const tagBoard = makeMesh('sapling_botanical_tag', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.026 * S, 0.01 * S, 2, 2.5)), matStake);
    tagGroup.add(tagBoard);
    mountSurfaceDecal('sapling_tag_graphic', tagBoard, matTagDecal, [0.15 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: tagGroup
    });
    animGroup.add(tagGroup);

    // 6. Optional Forest Floor Understory (Rocks, Woodland Mushrooms, Fallen Cone & Grass Clumps)
    if (L.hasForestFloor) {
        const rock1 = makeMesh('forest_rock_1', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: seed + 17 }), matStone);
        rock1.position.set(0.36 * S, L.moundH * 0.76, 0.26 * S);
        rock1.rotation.set(0.05, 0.6, -0.04);
        const rock2 = makeMesh('forest_rock_2', makeSmoothBlob(0.11 * S, { wSeg: 9, hSeg: 6, amp: 0.13, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, seed: seed + 29 }), matStone);
        rock2.position.set(-0.34 * S, L.moundH * 0.72, -0.28 * S);
        rock2.rotation.set(-0.04, 1.8, 0.06);
        animGroup.add(rock1, rock2);

        const stemGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.05 * S], [0.018 * S, 0.095 * S], [0, 0.105 * S]], 10);
        const capGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.016 * S], [0.052 * S, 0.048 * S], [0.022 * S, 0.064 * S], [0, 0.068 * S]], 12);
        for (const [mi, mx, mz, mScale, tilt] of [
            [1, 0.26 * S, -0.32 * S, 1.05, 0.12],
            [2, 0.36 * S, -0.22 * S, 0.76, -0.16]
        ]) {
            const mGrp = makeGroup(`forest_mushroom_${mi}`);
            mGrp.position.set(mx, L.moundH * 0.78, mz);
            mGrp.rotation.set(tilt * 0.5, mi * 1.1, tilt);
            mGrp.scale.setScalar(mScale);
            const st = makeMesh(`mushroom_stem_${mi}`, stemGeo, matMushStem);
            const cp = makeMesh(`mushroom_cap_${mi}`, capGeo, matMushCap);
            cp.position.y = 0.086 * S;
            mGrp.add(st, cp);
            animGroup.add(mGrp);
        }
        stemGeo.dispose(); capGeo.dispose();

        const floorCone = makeMesh('forest_fallen_cone', coneGeo, matCone);
        floorCone.position.set(-0.04 * S, L.moundH * 0.96, 0.42 * S);
        floorCone.rotation.set(Math.PI * 0.46, 0.85, 0.18);
        animGroup.add(floorCone);

        for (const [gi, gx, gz, gyRot] of [
            [1, 0.42 * S, -0.02 * S, 0.3],
            [2, -0.44 * S, 0.08 * S, 1.9],
            [3, -0.06 * S, -0.42 * S, 3.4]
        ]) {
            const clump = makeGroundFoliageClump(`forest_grass_tuft_${gi}`, matGrassCard, {
                blades: 7, width: 0.24 * S, height: 0.20 * S, tiltDeg: 26, shadow: false
            });
            clump.position.set(gx, L.moundH * 0.78, gz);
            clump.rotation.y = gyRot;
            animGroup.add(clump);
        }
    }
    coneGeo.dispose();

    // 7. Localized Dewdrop / Firefly Glow Buds (<= 10% Emissive Budget)
    const glowGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: seed + 109 });
    glowAnchors.forEach((pt, idx) => {
        const bud = makeMesh(`sapling_firefly_bud_${idx + 1}`, glowGeo, matGlow, false);
        bud.position.set(pt[0], pt[1], pt[2]);
        animGroup.add(bud);
    });
    glowGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.moundH, L.rPlinth * 0.85], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.015 * S, L.canopyTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('branch_perch', animGroup, [L.rTierBase * 0.46, L.tierStartY + 0.12 * S, L.rTierBase * 0.28], [0, 0.4, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([soilMound, trunkTree.group], { name: 'col_sapling_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_sapling_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}