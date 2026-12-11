// Asset: modular_ruined_stairs | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m ruined dungeon staircase with stepped stone stringers, weathered split treads, rear vaulted alcove & optional brazier.
export const meta = {
    id: 'modular_ruined_stairs',
    name: 'Modular Ruined Stairs',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'ruined_dungeon', 'tiling_module'],
    sceneTags: ['dungeon', 'ruins', 'stairs', 'modular', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_crypt', options: ['mossy_crypt', 'weathered_sandstone', 'obsidian_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 1.5, min: 1.0, max: 2.0, step: 0.25 },
        stepCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        ruinLevel: { type: 'select', group: 'structure', default: 'cracked', options: ['intact', 'cracked', 'collapsed'] },
        hasBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cracked Mossy Stairs', values: { colorway: 'mossy_crypt', accentColor: '', stairHeight: 1.5, stepCount: 6, ruinLevel: 'cracked', hasBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Intact Steps', values: { colorway: 'mossy_crypt', accentColor: '', stairHeight: 1.0, stepCount: 4, ruinLevel: 'intact', hasBrazier: false, nightMode: false } },
        grand_max: { label: 'Tall Sandstone Flight', values: { colorway: 'weathered_sandstone', accentColor: '', stairHeight: 2.0, stepCount: 8, ruinLevel: 'cracked', hasBrazier: true, nightMode: false } },
        night_or_state: { label: 'Lit Catacomb Ruins', values: { colorway: 'obsidian_catacomb', accentColor: '#00E5FF', stairHeight: 1.5, stepCount: 6, ruinLevel: 'collapsed', hasBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Collapsed Temple Stairs', values: { colorway: 'weathered_sandstone', accentColor: '#FF9E2C', stairHeight: 1.75, stepCount: 7, ruinLevel: 'collapsed', hasBrazier: false, nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'dungeon_stone_pillar', 'ruined_dungeon_floor_tile', 'dungeon_iron_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_crypt', 'weathered_sandstone', 'obsidian_catacomb'], 'mossy_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.0, 2.0, 1.5);
    const stepCount = clampInt(options.stepCount, 4, 8, 6);
    const ruinLevel = pick(options.ruinLevel, ['intact', 'cracked', 'collapsed'], 'cracked');
    const hasBrazier = options.hasBrazier !== undefined ? Boolean(options.hasBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, ruinLevel, hasBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_crypt: { stone: '#6E7782', trim: '#505863', mortar: '#434A54', moss: '#4C7A47', iron: '#353C46', brass: '#C89B48', flame: '#FF9E2C' },
        weathered_sandstone: { stone: '#C6AC82', trim: '#9B8059', mortar: '#7D6748', moss: '#5D7D49', iron: '#3E424A', brass: '#D4A24C', flame: '#FF9E2C' },
        obsidian_catacomb: { stone: '#4B505E', trim: '#343945', mortar: '#282C36', moss: '#3B645A', iron: '#2A303A', brass: '#9EA8B8', flame: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_crypt;
    const flameHex = resolveHex(accentColor, pal.flame);

    const landingD = 0.56;
    const flightD = 2.0 - landingD;
    const stringerW = 0.22;
    const innerW = 2.0 - stringerW * 2;
    const stepRise = stairHeight / stepCount;
    const stepRun = flightD / stepCount;
    const newelTopY = stairHeight + 0.58;

    const L = strictLayout({
        totalW: 2.0,
        totalD: 2.0,
        halfW: 1.0,
        halfD: 1.0,
        stairH: stairHeight,
        stepCount,
        landingD,
        flightD,
        stringerW,
        innerW,
        stepRise,
        stepRun,
        treadH: 0.068,
        nosingZ: 0.022,
        newelW: 0.20,
        frontNewelH: Math.max(0.58, stepRise * 2.1 + 0.34),
        rearNewelH: newelTopY,
        topY: hasBrazier ? Math.max(newelTopY, stepRise * 2.1 + 0.78) : newelTopY
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.topY], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.83, metalness: 0.04,
        aoYRange: [0, L.topY], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMortar = makeMat('mat_ruin_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.92, metalness: 0.0, aoYRange: [0, L.topY]
    });
    const matMoss = makeMat('mat_ruin_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoYRange: [0, L.topY]
    });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_ruin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_ruin_ember', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.42,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_ruin_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(28, 32, 38, 0.88)';
        ctx.lineWidth = Math.max(6, w * 0.032);
        ctx.strokeRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.74, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.26, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.strokeStyle = flameHex;
        ctx.lineWidth = Math.max(4, w * 0.02);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.32);
        ctx.lineTo(w * 0.5, h * 0.68);
        ctx.moveTo(w * 0.36, h * 0.48);
        ctx.lineTo(w * 0.64, h * 0.48);
        ctx.stroke();
    }, {
        size: 256, roughness: 0.78, metalness: 0.05,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.08,
        nightEmissive: flameHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_crypt;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_mortar) matByName.mat_ruin_mortar.color.set(p.mortar);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_iron) matByName.mat_ruin_iron.color.set(p.iron);
        if (matByName.mat_ruin_brass) matByName.mat_ruin_brass.color.set(p.brass);
        if (matByName.mat_ruin_ember) {
            matByName.mat_ruin_ember.color.set(f);
            setDayEmissive(matByName.mat_ruin_ember, f, 0.42);
            setNightEmissive(matByName.mat_ruin_ember, f, 1.65);
        }
        if (matByName.mat_ruin_rune_decal) {
            setDayEmissive(matByName.mat_ruin_rune_decal, f, 0.08);
            setNightEmissive(matByName.mat_ruin_rune_decal, f, 0.55);
        }
    });

    const stringerX = L.halfW - L.stringerW * 0.5;
    const tierCount = 4;
    const tierD = L.flightD / tierCount;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rearPierH = L.stairH + 0.08;
        const rearPier = markNamedPart(makeMesh(
            `stringer_rear_pier_${tag}`,
            makeRoundedBox(L.stringerW, rearPierH, L.landingD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matStone
        ));
        rearPier.position.set(sgn * stringerX, rearPierH * 0.5, -L.halfD + L.landingD * 0.5);
        animGroup.add(rearPier);

        for (let k = 0; k < tierCount; k++) {
            const frac = (k + 1) / tierCount;
            const collapsedDrop = (ruinLevel === 'collapsed' && sgn < 0 && k === 2) ? 0.14 : 0;
            const tierH = Math.max(0.28, L.stairH * (0.28 + 0.72 * frac) + 0.04 - collapsedDrop);
            const zCenter = L.halfD - (k + 0.5) * tierD;
            const tierMesh = markNamedPart(makeMesh(
                `stringer_tier_${tag}_${k + 1}`,
                makeRoundedBox(L.stringerW, tierH, tierD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
                k % 2 === 0 ? matStone : matTrim
            ));
            tierMesh.position.set(sgn * stringerX, tierH * 0.5, zCenter);
            animGroup.add(tierMesh);
        }

        const dadoH = 0.22;
        const dado = makeMesh(
            `stringer_dado_${tag}`,
            makeRoundedBox(L.stringerW - 0.014, dadoH, L.totalD - 0.02, 0.010, 1, 2.5),
            matTrim
        );
        dado.position.set(sgn * (L.halfW - L.stringerW * 0.5 - 0.008), dadoH * 0.5, 0);
        animGroup.add(dado);
    }

    const landingCoreH = L.stairH - L.treadH;
    const rearWallD = 0.22;
    const rearWall = markNamedPart(makeMesh(
        'stair_rear_wall',
        makeRoundedBox(L.innerW, landingCoreH, rearWallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    rearWall.position.set(0, landingCoreH * 0.5, -L.halfD + 0.16 + rearWallD * 0.5);
    animGroup.add(rearWall);

    const alcoveW = 0.92;
    const alcoveH = Math.min(landingCoreH - 0.14, 1.12);
    const alcoveD = 0.16;
    const rearAlcove = markNamedPart(makeMesh(
        'stair_rear_alcove',
        makeRecessedPanel(alcoveW, alcoveH, alcoveD, 0.085, 0.125, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    rearAlcove.position.set(0, alcoveH * 0.5 + 0.04, -L.halfD + alcoveD * 0.5);
    rearAlcove.userData.aoOccluder = false;
    animGroup.add(rearAlcove);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.095, 0.09], [0.095, 0.09], [0.068, -0.09], [-0.068, -0.09]],
        0.07, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const rearKeystone = markNamedPart(makeMesh('rear_arch_keystone', keystoneGeo, matStone));
    rearKeystone.position.set(0, alcoveH + 0.06, -L.halfD + 0.04);
    animGroup.add(rearKeystone);
    keystoneGeo.dispose();

    const rBar = 0.014;
    const barGeo = makeRoundedBox(rBar * 2, alcoveH - 0.16, rBar * 2, 0.004, 1, 2.4);
    for (let bi = -1; bi <= 1; bi++) {
        const bar = makeMesh(`rear_grate_bar_${bi + 2}`, barGeo, matIron);
        bar.position.set(bi * 0.22, alcoveH * 0.5 + 0.04, -L.halfD + 0.065);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const landingSubD = L.landingD - 0.16 - rearWallD;
    if (landingSubD > 0.04) {
        const landingSub = makeMesh(
            'landing_sub_core',
            makeRoundedBox(L.innerW, landingCoreH, landingSubD, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
            matMortar
        );
        landingSub.position.set(0, landingCoreH * 0.5, -L.halfD + 0.16 + rearWallD + landingSubD * 0.5);
        animGroup.add(landingSub);
    }

    const landingGap = 0.014;
    const landingHalfW = (L.innerW + 0.024 - landingGap) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slab = markNamedPart(makeMesh(
            `landing_slab_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(landingHalfW, L.treadH, L.landingD + L.nosingZ * 0.5, 0.012, 2, 2.4)),
            sgn > 0 ? matStone : matTrim
        ));
        slab.position.set(sgn * (landingHalfW * 0.5 + landingGap * 0.5), L.stairH - L.treadH * 0.5, -L.halfD + L.landingD * 0.5 + L.nosingZ * 0.25);
        if (ruinLevel !== 'intact') {
            slab.rotation.z = sgn * (rand() - 0.5) * 0.03;
        }
        animGroup.add(slab);
    }

    const landingRearTrim = makeMesh(
        'landing_rear_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.02, 0.065, 0.085, 0.010, 1, 2.5)),
        matTrim
    );
    landingRearTrim.position.set(0, L.stairH + 0.026, -L.halfD + 0.048);
    animGroup.add(landingRearTrim);

    for (let i = 0; i < L.stepCount; i++) {
        const stepTopY = (i + 1) * L.stepRise;
        const riserH = Math.max(0.06, stepTopY - L.treadH);
        const zFront = L.halfD - i * L.stepRun;
        const zCenter = zFront - L.stepRun * 0.5;

        const riser = markNamedPart(makeMesh(
            `step_riser_${i + 1}`,
            makeRoundedBox(L.innerW, riserH, L.stepRun, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
            i % 2 === 0 ? matMortar : matTrim
        ));
        riser.position.set(0, riserH * 0.5, zCenter);
        animGroup.add(riser);

        const splitOffset = (i % 2 === 0 ? 0.08 : -0.09);
        const gap = ruinLevel === 'intact' ? 0.008 : 0.016;
        const totalSlabW = L.innerW + 0.024;
        const leftW = totalSlabW * 0.5 + splitOffset - gap * 0.5;
        const rightW = totalSlabW * 0.5 - splitOffset - gap * 0.5;
        const leftX = -totalSlabW * 0.5 + leftW * 0.5;
        const rightX = totalSlabW * 0.5 - rightW * 0.5;

        const missingRight = ruinLevel === 'collapsed' && (i === Math.floor(L.stepCount * 0.45) || i === L.stepCount - 2);
        const crackedTilt = ruinLevel === 'intact' ? 0 : (ruinLevel === 'cracked' ? 0.024 : 0.048);

        const treadL = markNamedPart(makeMesh(
            `step_tread_l_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(leftW, L.treadH, L.stepRun + L.nosingZ, 0.011, 2, 2.4)),
            i % 3 === 0 ? matTrim : matStone
        ));
        treadL.position.set(leftX, stepTopY - L.treadH * 0.5, zCenter + L.nosingZ * 0.5);
        if (crackedTilt > 0) {
            treadL.rotation.set((rand() - 0.5) * crackedTilt, (rand() - 0.5) * crackedTilt * 0.8, (rand() - 0.5) * crackedTilt);
        }
        animGroup.add(treadL);

        if (!missingRight) {
            const treadR = markNamedPart(makeMesh(
                `step_tread_r_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(rightW, L.treadH, L.stepRun + L.nosingZ, 0.011, 2, 2.4)),
                i % 2 === 0 ? matStone : matTrim
            ));
            treadR.position.set(rightX, stepTopY - L.treadH * 0.5, zCenter + L.nosingZ * 0.5);
            if (crackedTilt > 0) {
                treadR.rotation.set((rand() - 0.5) * crackedTilt, (rand() - 0.5) * crackedTilt * 0.8, (rand() - 0.5) * crackedTilt);
            }
            animGroup.add(treadR);
        } else {
            const stubW = rightW * 0.46;
            const stub = makeMesh(
                `step_broken_stub_${i + 1}`,
                makeFaceted(makeRoundedBox(stubW, L.treadH * 0.92, L.stepRun * 0.78, 0.010, 1, 2.2)),
                matTrim
            );
            stub.position.set(totalSlabW * 0.5 - stubW * 0.5, stepTopY - L.treadH * 0.56, zCenter - 0.01);
            stub.rotation.set(0.06, -0.05, -0.08);
            animGroup.add(stub);
        }
    }

    const newelX = L.halfW - L.stringerW * 0.5 - 0.008;
    const frontNewelZ = L.halfD - 0.13;
    const rearNewelZ = -L.halfD + 0.14;
    let frontLeftNewel = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const isCollapsedRightFront = ruinLevel === 'collapsed' && sgn < 0;
        const fH = isCollapsedRightFront ? L.frontNewelH * 0.58 : L.frontNewelH;

        const fPost = markNamedPart(makeMesh(
            `newel_front_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, fH, L.newelW, 0.014, 2, 2.4)),
            matStone
        ));
        fPost.position.set(sgn * newelX, fH * 0.5, frontNewelZ);
        animGroup.add(fPost);
        if (sgn > 0) frontLeftNewel = fPost;

        if (!isCollapsedRightFront) {
            const fCap = makeMesh(
                `newel_cap_front_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.newelW + 0.032, 0.068, L.newelW + 0.032, 0.012, 2, 2.5)),
                matTrim
            );
            fCap.position.set(sgn * (newelX - 0.006), fH + 0.028, frontNewelZ);
            animGroup.add(fCap);
        } else {
            const fShard = makeMesh(
                `newel_shard_front_${tag}`,
                makeFaceted(makeSmoothBlob(0.085, { wSeg: 6, hSeg: 5, amp: 0.24, scaleX: 1.0, scaleY: 0.72, scaleZ: 0.95, seed: 19 })),
                matTrim
            );
            fShard.position.set(sgn * newelX, fH + 0.02, frontNewelZ);
            animGroup.add(fShard);
        }

        const isCollapsedLeftRear = ruinLevel === 'collapsed' && sgn > 0;
        const rH = isCollapsedLeftRear ? L.rearNewelH * 0.84 : L.rearNewelH;
        const rPost = markNamedPart(makeMesh(
            `newel_rear_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, rH, L.newelW, 0.014, 2, 2.4)),
            matStone
        ));
        rPost.position.set(sgn * newelX, rH * 0.5, rearNewelZ);
        animGroup.add(rPost);

        if (!isCollapsedLeftRear) {
            const rCap = makeMesh(
                `newel_cap_rear_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.newelW + 0.032, 0.072, L.newelW + 0.032, 0.012, 2, 2.5)),
                matTrim
            );
            rCap.position.set(sgn * (newelX - 0.006), rH + 0.03, rearNewelZ);
            animGroup.add(rCap);
        } else {
            const rShard = makeMesh(
                `newel_shard_rear_${tag}`,
                makeFaceted(makeSmoothBlob(0.09, { wSeg: 6, hSeg: 5, amp: 0.26, scaleX: 1.0, scaleY: 0.68, scaleZ: 0.9, seed: 31 })),
                matTrim
            );
            rShard.position.set(sgn * newelX, rH + 0.02, rearNewelZ);
            animGroup.add(rShard);
        }

        const railStartY = fH - 0.10;
        const railEndY = rH - 0.12;
        const showFullRail = ruinLevel === 'intact' || (ruinLevel === 'cracked' && sgn > 0);

        if (showFullRail) {
            const rail = markNamedPart(makeStrutBetween(
                `balustrade_rail_${tag}`,
                [sgn * newelX, railStartY, frontNewelZ - 0.06],
                [sgn * newelX, railEndY, rearNewelZ + 0.06],
                [0.056, 0.056],
                matTrim,
                { embed: 0.04, radialSeg: 6, parent: animGroup }
            ));
            rail.scale.set(1.25, 1.0, 0.85);

            for (let bj = 1; bj <= 3; bj++) {
                const t = bj / 4;
                const bz = frontNewelZ + (rearNewelZ - frontNewelZ) * t;
                const bTopY = railStartY + (railEndY - railStartY) * t;
                const bBotY = Math.max(0.22, L.stairH * t * 0.85);
                const bH = Math.max(0.18, bTopY - bBotY);
                const baluster = makeMesh(
                    `baluster_${tag}_${bj}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.072, bH, 0.072, 0.010, 1, 2.5)),
                    matStone
                );
                baluster.position.set(sgn * newelX, bBotY + bH * 0.5, bz);
                animGroup.add(baluster);
            }
        } else {
            const brokenT = sgn > 0 ? 0.56 : 0.44;
            const midZ = frontNewelZ + (rearNewelZ - frontNewelZ) * brokenT;
            const midY = railStartY + (railEndY - railStartY) * brokenT;
            makeStrutBetween(
                `balustrade_broken_rail_${tag}`,
                [sgn * newelX, railEndY, rearNewelZ + 0.06],
                [sgn * newelX, midY - 0.04, midZ],
                [0.052, 0.044],
                matTrim,
                { embedA: 0.04, embedB: 0.0, radialSeg: 6, parent: animGroup }
            );
            const intactBalusterZ = frontNewelZ + (rearNewelZ - frontNewelZ) * 0.72;
            const intactTopY = railStartY + (railEndY - railStartY) * 0.72;
            const intactBotY = L.stairH * 0.62;
            const intactH = Math.max(0.20, intactTopY - intactBotY);
            const bal = makeMesh(
                `baluster_remnant_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.072, intactH, 0.072, 0.010, 1, 2.5)),
                matStone
            );
            bal.position.set(sgn * newelX, intactBotY + intactH * 0.5, intactBalusterZ);
            animGroup.add(bal);
        }
    }

    if (frontLeftNewel) {
        mountSurfaceDecal('newel_rune_decal', frontLeftNewel, matRuneDecal, [0.135, 0.135], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.03]
        });
    }

    const crampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.048, 0.18, 0.006, 1, 2.6));
    const crampCoords = [
        [L.innerW * 0.5 - 0.012, L.stairH * 0.42, 0.24],
        [-L.innerW * 0.5 + 0.012, L.stairH * 0.68, -0.18],
        [L.innerW * 0.5 - 0.012, L.stairH * 0.86, -0.62],
        [-L.innerW * 0.5 + 0.012, L.stairH * 0.28, 0.64]
    ];
    for (let ci = 0; ci < crampCoords.length; ci++) {
        const cramp = makeMesh(`iron_masonry_cramp_${ci + 1}`, crampGeo, matIron);
        cramp.position.set(crampCoords[ci][0], crampCoords[ci][1], crampCoords[ci][2]);
        animGroup.add(cramp);
    }
    crampGeo.dispose();

    if (hasBrazier) {
        const bX = newelX - 0.006;
        const bBaseY = L.frontNewelH + 0.056;
        const bZ = frontNewelZ;
        const rBrazier = 0.095;

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.045, 0], [0.052, 0.03], [rBrazier, 0.095],
            [rBrazier + 0.012, 0.135], [rBrazier - 0.008, 0.135],
            [rBrazier - 0.018, 0.095], [0, 0.075]
        ], 12);
        const brazierBowl = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matIron));
        brazierBowl.position.set(bX, bBaseY + 0.035, bZ);
        animGroup.add(brazierBowl);
        bowlGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(rBrazier + 0.006, 0.011, 6, 14);
        const brazierRim = makeMesh('brazier_brass_rim', rimGeo, matBrass);
        brazierRim.rotation.x = Math.PI * 0.5;
        brazierRim.position.set(bX, bBaseY + 0.168, bZ);
        animGroup.add(brazierRim);
        rimGeo.dispose();

        for (let li = 0; li < 3; li++) {
            const ang = (li / 3) * Math.PI * 2 + 0.35;
            makeStrutBetween(
                `brazier_leg_${li + 1}`,
                [bX + Math.cos(ang) * 0.068, bBaseY - 0.008, bZ + Math.sin(ang) * 0.068],
                [bX + Math.cos(ang) * 0.078, bBaseY + 0.115, bZ + Math.sin(ang) * 0.078],
                [0.011, 0.010],
                matIron,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }

        const emberBed = makeMesh(
            'brazier_ember_bed',
            makeFaceted(makeSmoothBlob(0.068, { wSeg: 6, hSeg: 5, amp: 0.22, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 42 })),
            matEmber,
            false
        );
        emberBed.position.set(bX, bBaseY + 0.145, bZ);
        animGroup.add(emberBed);

        const flameCore = markNamedPart(makeMesh(
            'brazier_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.056, 0)),
            matEmber,
            false
        ));
        flameCore.scale.set(0.85, 1.48, 0.85);
        flameCore.position.set(bX, bBaseY + 0.22, bZ);
        animGroup.add(flameCore);
    }

    if (ruinLevel !== 'intact') {
        const rubbleDefs = [
            { x: -0.52, stepIdx: 0, zOff: 0.04, r: 0.072, seed: 11 },
            { x: -0.34, stepIdx: 0, zOff: -0.02, r: 0.052, seed: 17 },
            { x: 0.56, stepIdx: 1, zOff: 0.02, r: 0.064, seed: 23 },
            { x: -0.58, stepIdx: 2, zOff: 0.03, r: 0.068, seed: 29 }
        ];
        if (ruinLevel === 'collapsed') {
            rubbleDefs.push(
                { x: -0.22, stepIdx: 1, zOff: 0.01, r: 0.078, seed: 37 },
                { x: 0.36, stepIdx: Math.min(3, L.stepCount - 1), zOff: 0.0, r: 0.062, seed: 43 },
                { x: -0.44, stepIdx: Math.min(3, L.stepCount - 1), zOff: -0.02, r: 0.082, seed: 53 }
            );
        }
        for (let ri = 0; ri < rubbleDefs.length; ri++) {
            const rd = rubbleDefs[ri];
            const sIdx = Math.min(rd.stepIdx, L.stepCount - 1);
            const surfaceY = (sIdx + 1) * L.stepRise;
            const zPos = L.halfD - (sIdx + 0.5) * L.stepRun + rd.zOff;
            const rStone = rd.r;
            const rock = makeMesh(
                `ruin_rubble_${ri + 1}`,
                makeFaceted(makeSmoothBlob(rStone, { wSeg: 6, hSeg: 5, amp: 0.28, scaleX: 1.15, scaleY: 0.68, scaleZ: 0.95, seed: rd.seed })),
                ri % 2 === 0 ? matStone : matTrim
            );
            rock.position.set(rd.x, surfaceY + rStone * 0.42, zPos);
            rock.rotation.set(rand() * 0.5, rand() * Math.PI * 2, rand() * 0.4);
            animGroup.add(rock);
        }

        const mossDefs = [
            { x: 0.64, y: L.stepRise + 0.01, z: L.halfD - L.stepRun * 0.45, s: 0.095, seed: 61 },
            { x: -0.66, y: L.stepRise * 2 + 0.01, z: L.halfD - L.stepRun * 1.5, s: 0.088, seed: 67 },
            { x: 0.62, y: L.stairH + 0.01, z: -L.halfD + 0.24, s: 0.11, seed: 73 },
            { x: -0.34, y: 0.06, z: -L.halfD + 0.08, s: 0.085, seed: 79 }
        ];
        for (let mi = 0; mi < mossDefs.length; mi++) {
            const md = mossDefs[mi];
            const mossPad = makeMesh(
                `ruin_moss_pad_${mi + 1}`,
                makeSmoothBlob(md.s, { wSeg: 7, hSeg: 5, amp: 0.22, scaleX: 1.35, scaleY: 0.36, scaleZ: 1.1, seed: md.seed }),
                matMoss
            );
            mossPad.position.set(md.x, md.y, md.z);
            animGroup.add(mossPad);
        }

        const tuft = makeGroundFoliageClump('ruin_step_tuft', matMoss, { blades: 7, width: 0.042, height: 0.14, tiltDeg: 28 });
        tuft.position.set(0.65, L.stepRise - 0.01, L.halfD - L.stepRun * 0.52);
        animGroup.add(tuft);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.stairH, -L.halfD + L.landingD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, 0, L.halfD], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    const rampLen = Math.hypot(L.flightD, L.stairH);
    const rampPitchX = Math.atan2(L.stairH, L.flightD);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        center: [0, L.stairH * 0.5 - 0.06, L.halfD - L.flightD * 0.5],
        rot: [rampPitchX, 0, 0],
        halfExtents: [L.innerW * 0.5, 0.12, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_landing',
        type: 'box',
        center: [0, L.stairH * 0.5, -L.halfD + L.landingD * 0.5],
        halfExtents: [L.innerW * 0.5, L.stairH * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stringer_l',
        type: 'box',
        center: [stringerX, L.rearNewelH * 0.5, 0],
        halfExtents: [L.stringerW * 0.5, L.rearNewelH * 0.5, L.halfD],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stringer_r',
        type: 'box',
        center: [-stringerX, L.rearNewelH * 0.5, 0],
        halfExtents: [L.stringerW * 0.5, L.rearNewelH * 0.5, L.halfD],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}