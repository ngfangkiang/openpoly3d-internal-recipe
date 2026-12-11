// Asset: fountain_healing_statue | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered sanctuary healing fountain with sculpted vinyl-chibi guardian statue, pouring chalice, and pulsing mana core.
// Rig: static_diorama + core_pivot energy crystal | Sockets: front_entry, roof_mount, vfx_emitter.

export const meta = {
    id: 'fountain_healing_statue',
    name: 'Sanctuary Healing Fountain Statue',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.35,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['healing_station', 'fountain_water', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['fountain', 'healing', 'statue', 'shrine', 'elven', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    socketDescriptions: {
        front_entry: 'Front approach step (+Z) for characters interacting with or drinking from the healing fountain',
        roof_mount: 'Crown apex above the guardian statue for overhead healing aura VFX or floating crest',
        vfx_emitter: 'Center of the upper healing catch-bowl for rising restoration particles or blessing rings'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'moonstone_aqua',
            options: ['moonstone_aqua', 'sunmarble_gold', 'moss_jade']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        basinRadius: {
            type: 'number',
            group: 'proportion',
            default: 1.65,
            min: 1.35,
            max: 1.95,
            step: 0.1
        },
        hasHaloAndBraziers: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Moonstone Healing Shrine',
            values: { colorway: 'moonstone_aqua', accentColor: '', basinRadius: 1.65, hasHaloAndBraziers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mossy Grove Basin',
            values: { colorway: 'moss_jade', accentColor: '', basinRadius: 1.35, hasHaloAndBraziers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sunmarble Sanctuary',
            values: { colorway: 'sunmarble_gold', accentColor: '', basinRadius: 1.95, hasHaloAndBraziers: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Mana Well',
            values: { colorway: 'moonstone_aqua', accentColor: '#00E5FF', basinRadius: 1.75, hasHaloAndBraziers: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Classic Bare Statue Fountain',
            values: { colorway: 'sunmarble_gold', accentColor: '#56F0A8', basinRadius: 1.55, hasHaloAndBraziers: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'elven_sanctuary_arch',
        'healing_mana_crystal',
        'stone_garden_lantern',
        'mossy_ruin_bench'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeVinylHead, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonstone_aqua', 'sunmarble_gold', 'moss_jade'], 'moonstone_aqua');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.35, 1.95, 1.65);
    const hasHaloAndBraziers = options.hasHaloAndBraziers !== undefined ? Boolean(options.hasHaloAndBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, hasHaloAndBraziers, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonstone_aqua: {
            stone: '#7E8896', marble: '#EAEFF5', brass: '#D4A857',
            moss: '#4D965A', water: '#49D5E8', glow: '#3EF2D4'
        },
        sunmarble_gold: {
            stone: '#9A8E7D', marble: '#F6EFE2', brass: '#E2B24E',
            moss: '#5B9A48', water: '#5ACCF0', glow: '#FFBE42'
        },
        moss_jade: {
            stone: '#66756D', marble: '#DCE6DF', brass: '#C79B50',
            moss: '#3E844B', water: '#38C89E', glow: '#56F0A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonstone_aqua;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const rPlinth = rBasin + 0.36 * S;
    const plinthH = 0.28 * S;
    const basinH = 0.62 * S;
    const basinTopY = plinthH + basinH;
    const waterY = plinthH + basinH * 0.78;
    const pedestalH = 1.05 * S;
    const upperBowlY = plinthH + pedestalH;
    const rUpperBowl = Math.min(rBasin * 0.44, 0.74 * S);
    const statueBaseY = upperBowlY + 0.26 * S;
    const statueRobeH = 1.28 * S;
    const statueHeadH = 0.48 * S;
    const statueTopY = statueBaseY + statueRobeH + statueHeadH * 0.96;

    const L = strictLayout({
        S, rBasin, rPlinth, plinthH, basinH, basinTopY, waterY,
        pedestalH, upperBowlY, rUpperBowl, statueBaseY, statueRobeH,
        statueHeadH, statueTopY,
        rPedestalBase: 0.42 * S,
        rPedestalMid: 0.28 * S,
        rOrb: 0.13 * S
    });

    const matStone = makeMat('mat_fnt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoBottom: 0.62
    });
    const matMarble = makeMat('mat_fnt_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matBrass = makeMat('mat_fnt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_fnt_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.58
    });
    const matWater = makeMat('mat_fnt_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.86, depthWrite: false,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.85 : 0.24,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.85
    });
    const matGlow = makeMat('mat_fnt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    registerMaterialEffect(matWater, { scrollUV: [0.05, 0.04], pulseHz: 0.55, pulseAmpRange: [0.75, 1.15] });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.80, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonstone_aqua;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fnt_stone) matByName.mat_fnt_stone.color.set(p.stone);
        if (matByName.mat_fnt_marble) matByName.mat_fnt_marble.color.set(p.marble);
        if (matByName.mat_fnt_brass) matByName.mat_fnt_brass.color.set(p.brass);
        if (matByName.mat_fnt_moss) matByName.mat_fnt_moss.color.set(p.moss);
        if (matByName.mat_fnt_water) {
            matByName.mat_fnt_water.color.set(p.water);
            setDayEmissive(matByName.mat_fnt_water, p.water, 0.24);
            setNightEmissive(matByName.mat_fnt_water, p.water, 0.85);
        }
        if (matByName.mat_fnt_glow) {
            matByName.mat_fnt_glow.color.set(g);
            setDayEmissive(matByName.mat_fnt_glow, g, 0.42);
            setNightEmissive(matByName.mat_fnt_glow, g, 1.75);
        }
    });

    const segOct = 8;
    const segRound = lodSeg(20, 12);

    // 1. Stepped Octagonal Sanctuary Plinth
    const plinthProfile = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.46],
        [L.rPlinth - 0.04 * S, L.plinthH * 0.52],
        [L.rPlinth - 0.14 * S, L.plinthH * 0.54],
        [L.rPlinth - 0.16 * S, L.plinthH * 0.94],
        [L.rPlinth - 0.20 * S, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthProfile, segOct));
    plinthGeo.rotateY(Math.PI / 8);
    const plinthMesh = markNamedPart(makeMesh('fountain_plinth_base', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    // Front approach step (+Z) with elven motif plaque
    const stepBox = markNamedPart(makeMesh(
        'fountain_front_step',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, L.plinthH * 0.92, 0.56 * S, 0.04 * S, 2, 2.45)),
        matStone
    ));
    stepBox.position.set(0, L.plinthH * 0.46, L.rPlinth - 0.06 * S);
    animGroup.add(stepBox);

    const stepTrim = makeMesh(
        'fountain_step_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.045 * S, 0.08 * S, 0.012 * S, 1, 2.6)),
        matBrass
    );
    stepTrim.position.set(0, L.plinthH * 0.88, L.rPlinth + 0.19 * S);
    animGroup.add(stepTrim);

    const matPlaque = makeCanvasDecal('mat_fnt_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#2E3A46', primaryColor: pal.brass, accentColor: glowHex
        });
    }, {
        width: 512, height: 256, roughness: 0.36, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('fountain_front_plaque', stepBox, matPlaque, [0.58 * S, 0.16 * S], {
        face: '+z', offsetUV: [0, -0.01 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 2. Sculpted Lower Basin with Rolled Coping Rim
    const basinInnerR = L.rBasin - 0.22 * S;
    const basinProfile = [
        [0, L.plinthH - 0.02 * S],
        [L.rBasin - 0.08 * S, L.plinthH - 0.02 * S],
        [L.rBasin - 0.02 * S, L.plinthH + L.basinH * 0.18],
        [L.rBasin - 0.06 * S, L.plinthH + L.basinH * 0.72],
        [L.rBasin + 0.06 * S, L.plinthH + L.basinH * 0.84],
        [L.rBasin + 0.07 * S, L.basinTopY - 0.03 * S],
        [L.rBasin + 0.01 * S, L.basinTopY],
        [basinInnerR + 0.03 * S, L.basinTopY],
        [basinInnerR, L.basinTopY - 0.04 * S],
        [basinInnerR - 0.02 * S, L.plinthH + 0.14 * S],
        [0, L.plinthH + 0.14 * S]
    ];
    const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, segRound));
    const basinMesh = markNamedPart(makeMesh('fountain_lower_basin', basinGeo, matStone));
    animGroup.add(basinMesh);
    basinGeo.dispose();

    // 4 Cardinal Rim Pilasters & Brass Medallions
    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.basinH + 0.04 * S, 0.28 * S, 0.04 * S, 2, 2.45, 0.92));
    const medGeo = new THREE.TorusGeometry(0.11 * S, 0.024 * S, 8, 14);
    const gemDotGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
    for (let ci = 0; ci < 4; ci++) {
        const ang = ci * Math.PI * 0.5;
        const px = Math.sin(ang) * (L.rBasin - 0.02 * S);
        const pz = Math.cos(ang) * (L.rBasin - 0.02 * S);
        const pil = makeMesh(`fountain_basin_pilaster_${ci + 1}`, pilGeo, matMarble);
        pil.position.set(px, L.plinthH + L.basinH * 0.5, pz);
        pil.rotation.y = ang;
        animGroup.add(pil);

        const med = makeMesh(`fountain_basin_medallion_${ci + 1}`, medGeo, matBrass);
        med.position.set(Math.sin(ang) * (L.rBasin + 0.11 * S), L.plinthH + L.basinH * 0.52, Math.cos(ang) * (L.rBasin + 0.11 * S));
        med.rotation.y = ang;
        animGroup.add(med);

        const dot = makeMesh(`fountain_basin_gem_${ci + 1}`, gemDotGeo, matGlow, false);
        dot.position.set(Math.sin(ang) * (L.rBasin + 0.125 * S), L.plinthH + L.basinH * 0.52, Math.cos(ang) * (L.rBasin + 0.125 * S));
        dot.rotation.y = ang;
        animGroup.add(dot);
    }
    pilGeo.dispose(); medGeo.dispose(); gemDotGeo.dispose();

    // Main Pool Healing Water Surface & Ripples
    const waterProfile = [
        [0, L.waterY - 0.03 * S],
        [basinInnerR + 0.03 * S, L.waterY - 0.03 * S],
        [basinInnerR + 0.03 * S, L.waterY],
        [0, L.waterY]
    ];
    const waterGeo = makeLatheProfile(waterProfile, segRound);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);
    waterGeo.dispose();

    for (const [ri, rRip] of [[1, basinInnerR * 0.46], [2, basinInnerR * 0.74]]) {
        const rip = makeMesh(`fountain_water_ripple_${ri}`, new THREE.TorusGeometry(rRip, 0.014 * S, 6, segRound), matGlow, false);
        rip.rotation.x = Math.PI * 0.5;
        rip.position.set(0, L.waterY + 0.010 * S, 0);
        animGroup.add(rip);
    }

    // 3. Central Fluted Pedestal & Upper Catch-Bowl
    const pedProfile = [
        [0, L.plinthH + 0.08 * S],
        [L.rPedestalBase + 0.08 * S, L.plinthH + 0.08 * S],
        [L.rPedestalBase, L.plinthH + 0.28 * S],
        [L.rPedestalMid + 0.04 * S, L.plinthH + 0.42 * S],
        [L.rPedestalMid, L.plinthH + L.pedestalH * 0.72],
        [L.rPedestalMid + 0.10 * S, L.upperBowlY - 0.06 * S],
        [L.rUpperBowl * 0.65, L.upperBowlY + 0.02 * S],
        [L.rUpperBowl, L.upperBowlY + 0.14 * S],
        [L.rUpperBowl + 0.04 * S, L.upperBowlY + 0.20 * S],
        [L.rUpperBowl - 0.04 * S, L.upperBowlY + 0.22 * S],
        [L.rUpperBowl - 0.12 * S, L.upperBowlY + 0.10 * S],
        [0.32 * S, L.upperBowlY + 0.10 * S],
        [0.30 * S, L.statueBaseY + 0.02 * S],
        [0, L.statueBaseY + 0.02 * S]
    ];
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, segRound));
    const pedMesh = markNamedPart(makeMesh('fountain_central_pedestal', pedGeo, matStone));
    animGroup.add(pedMesh);
    pedGeo.dispose();

    // Upper bowl water disk
    const upperWaterProfile = [
        [0, L.upperBowlY + 0.15 * S],
        [L.rUpperBowl - 0.06 * S, L.upperBowlY + 0.15 * S],
        [L.rUpperBowl - 0.06 * S, L.upperBowlY + 0.18 * S],
        [0, L.upperBowlY + 0.18 * S]
    ];
    const upperWaterGeo = makeLatheProfile(upperWaterProfile, segRound);
    animGroup.add(makeMesh('fountain_upper_water', upperWaterGeo, matWater, false));
    upperWaterGeo.dispose();

    // Brass rim band on upper catch-bowl
    const upperRim = makeMesh('fountain_upper_bowl_rim', new THREE.TorusGeometry(L.rUpperBowl + 0.015 * S, 0.026 * S, 8, segRound), matBrass);
    upperRim.rotation.x = Math.PI * 0.5;
    upperRim.position.set(0, L.upperBowlY + 0.19 * S, 0);
    animGroup.add(upperRim);

    // 4 Cascading Parabolic Water Streams (upper bowl -> lower pool)
    for (let si = 0; si < 4; si++) {
        const ang = si * Math.PI * 0.5 + Math.PI * 0.25;
        const r0 = L.rUpperBowl - 0.04 * S;
        const r1 = L.rUpperBowl + 0.16 * S;
        const r2 = Math.min(basinInnerR - 0.18 * S, L.rUpperBowl + 0.38 * S);
        const pts = [
            [Math.sin(ang) * r0, L.upperBowlY + 0.18 * S, Math.cos(ang) * r0],
            [Math.sin(ang) * r1, L.upperBowlY + 0.12 * S, Math.cos(ang) * r1],
            [Math.sin(ang) * (r1 + r2) * 0.52, (L.upperBowlY + L.waterY) * 0.54, Math.cos(ang) * (r1 + r2) * 0.52],
            [Math.sin(ang) * r2, L.waterY - 0.04 * S, Math.cos(ang) * r2]
        ];
        const streamGeo = makeTaperedTube(pts, [0.022 * S, 0.032 * S, 0.036 * S, 0.048 * S], 12, 8);
        animGroup.add(makeMesh(`fountain_water_stream_${si + 1}`, streamGeo, matWater, false));
        streamGeo.dispose();
    }

    // 4. Sculpted Vinyl-Chibi Healing Guardian Statue
    const statuePlinth = makeMesh(
        'statue_pedestal_cap',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.statueBaseY - 0.04 * S],
            [0.36 * S, L.statueBaseY - 0.04 * S],
            [0.34 * S, L.statueBaseY + 0.08 * S],
            [0, L.statueBaseY + 0.08 * S]
        ], segOct)),
        matBrass
    );
    animGroup.add(statuePlinth);

    const robeY0 = L.statueBaseY + 0.06 * S;
    const robeProfile = [
        [0, robeY0],
        [0.31 * S, robeY0],
        [0.28 * S, robeY0 + L.statueRobeH * 0.22],
        [0.21 * S, robeY0 + L.statueRobeH * 0.54],
        [0.16 * S, robeY0 + L.statueRobeH * 0.68],
        [0.24 * S, robeY0 + L.statueRobeH * 0.88],
        [0.14 * S, robeY0 + L.statueRobeH * 0.96],
        [0.09 * S, robeY0 + L.statueRobeH + 0.04 * S],
        [0, robeY0 + L.statueRobeH + 0.04 * S]
    ];
    const robeGeo = makeLatheProfile(robeProfile, segRound);
    const robeMesh = markNamedPart(makeMesh('statue_robe_body', robeGeo, matMarble));
    animGroup.add(robeMesh);
    robeGeo.dispose();

    // Sculpted waist sash & shoulder mantle
    const sash = makeMesh('statue_waist_sash', new THREE.TorusGeometry(0.175 * S, 0.028 * S, 8, 16), matBrass);
    sash.rotation.x = Math.PI * 0.5;
    sash.position.set(0, robeY0 + L.statueRobeH * 0.67, 0);
    animGroup.add(sash);

    const mantle = makeMesh(
        'statue_shoulder_mantle',
        makeRoundedBox(0.52 * S, 0.22 * S, 0.34 * S, 0.08 * S, 2, 2.3, 0.86),
        matMarble
    );
    mantle.position.set(0, robeY0 + L.statueRobeH * 0.87, -0.01 * S);
    animGroup.add(mantle);

    const brooch = makeMesh('statue_chest_brooch', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0))), matGlow, false);
    brooch.position.set(0, robeY0 + L.statueRobeH * 0.86, 0.17 * S);
    animGroup.add(brooch);

    // Serene Vinyl-Chibi Statue Head, Hair Waves & Tiara
    const headCenterY = robeY0 + L.statueRobeH + L.statueHeadH * 0.44;
    const headGeo = makeVinylHead(L.statueHeadH, 16);
    const headMesh = markNamedPart(makeMesh('statue_head', headGeo, matMarble));
    headMesh.position.set(0, headCenterY, 0.01 * S);
    headMesh.rotation.x = 0.10;
    animGroup.add(headMesh);
    headGeo.dispose();

    const hairBackGeo = makeSmoothBlob(L.statueHeadH * 0.56, {
        wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.5, scaleX: 1.06, scaleY: 1.18, scaleZ: 0.86, seed: 11
    });
    const hairBack = makeMesh('statue_hair_back', hairBackGeo, matMarble);
    hairBack.position.set(0, headCenterY - 0.03 * S, -0.10 * S);
    animGroup.add(hairBack);
    hairBackGeo.dispose();

    for (const sgn of [-1, 1]) {
        const lockPts = [
            [sgn * 0.16 * S, headCenterY + 0.12 * S, -0.02 * S],
            [sgn * 0.23 * S, headCenterY - 0.06 * S, 0.04 * S],
            [sgn * 0.21 * S, headCenterY - 0.24 * S, 0.08 * S]
        ];
        const lockGeo = makeTaperedTube(lockPts, [0.065 * S, 0.055 * S, 0.026 * S], 10, 8);
        animGroup.add(makeMesh(`statue_hair_lock_${sgn > 0 ? 'l' : 'r'}`, lockGeo, matMarble));
        lockGeo.dispose();
    }

    const tiara = makeMesh('statue_crown_tiara', new THREE.TorusGeometry(L.statueHeadH * 0.48, 0.020 * S, 8, 16), matBrass);
    tiara.rotation.x = Math.PI * 0.5 - 0.18;
    tiara.position.set(0, headCenterY + L.statueHeadH * 0.34, 0.02 * S);
    animGroup.add(tiara);

    const tiaraCrest = makeMesh(
        'statue_tiara_crest',
        bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.06 * S, 0], [0, 0.14 * S], [0.06 * S, 0], [0, -0.02 * S]],
            0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
        )),
        matBrass
    );
    tiaraCrest.position.set(0, headCenterY + L.statueHeadH * 0.42, L.statueHeadH * 0.46);
    animGroup.add(tiaraCrest);

    // Sculpted Angelic Stone Wings (Swept back for heroic 360-degree silhouette)
    const wingPts = [
        [0, 0], [0.16 * S, 0.22 * S], [0.46 * S, 0.56 * S], [0.68 * S, 0.72 * S],
        [0.74 * S, 0.54 * S], [0.58 * S, 0.24 * S], [0.44 * S, -0.08 * S],
        [0.28 * S, -0.34 * S], [0.08 * S, -0.32 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.075 * S, 0.018 * S, {
        axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 2
    }));
    const wingInnerPts = [
        [0.04 * S, 0.04 * S], [0.34 * S, 0.36 * S], [0.46 * S, 0.26 * S], [0.24 * S, -0.14 * S]
    ];
    const wingInnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingInnerPts, 0.032 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1
    }));
    for (const sgn of [-1, 1]) {
        const wing = markNamedPart(makeMesh(`statue_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matMarble));
        wing.position.set(sgn * 0.12 * S, robeY0 + L.statueRobeH * 0.82, -0.11 * S);
        wing.rotation.set(0.14, sgn > 0 ? -0.52 : Math.PI + 0.52, 0);
        animGroup.add(wing);

        const wingTrim = makeMesh(`statue_wing_trim_${sgn > 0 ? 'l' : 'r'}`, wingInnerGeo, matBrass);
        wingTrim.position.set(sgn * 0.14 * S, robeY0 + L.statueRobeH * 0.84, -0.075 * S);
        wingTrim.rotation.set(0.14, sgn > 0 ? -0.52 : Math.PI + 0.52, 0);
        animGroup.add(wingTrim);
    }
    wingGeo.dispose(); wingInnerGeo.dispose();

    // Asymmetric Arms: Right arm (-X) cradles tilted pouring amphora; Left arm (+X) holds lotus healing staff
    const armRPts = [
        [-0.22 * S, robeY0 + L.statueRobeH * 0.86, 0.02 * S],
        [-0.28 * S, robeY0 + L.statueRobeH * 0.68, 0.16 * S],
        [-0.14 * S, robeY0 + L.statueRobeH * 0.58, 0.29 * S]
    ];
    const armRGeo = makeTaperedTube(armRPts, [0.088 * S, 0.074 * S, 0.056 * S], 10, 8);
    animGroup.add(makeMesh('statue_arm_r', armRGeo, matMarble));
    armRGeo.dispose();

    const armLPts = [
        [0.22 * S, robeY0 + L.statueRobeH * 0.86, 0.02 * S],
        [0.34 * S, robeY0 + L.statueRobeH * 0.72, 0.14 * S],
        [0.36 * S, robeY0 + L.statueRobeH * 0.64, 0.24 * S]
    ];
    const armLGeo = makeTaperedTube(armLPts, [0.088 * S, 0.072 * S, 0.054 * S], 10, 8);
    animGroup.add(makeMesh('statue_arm_l', armLGeo, matMarble));
    armLGeo.dispose();

    // Tilted Healing Amphora & Pouring Water Stream
    const urnProfile = [
        [0, 0], [0.07 * S, 0], [0.13 * S, 0.12 * S], [0.11 * S, 0.24 * S],
        [0.06 * S, 0.30 * S], [0.09 * S, 0.36 * S], [0.07 * S, 0.36 * S],
        [0.045 * S, 0.28 * S], [0, 0.26 * S]
    ];
    const urnGeo = bakeConvexEdgeHighlight(makeLatheProfile(urnProfile, 14));
    const urnMesh = markNamedPart(makeMesh('statue_healing_amphora', urnGeo, matBrass));
    urnMesh.position.set(-0.10 * S, robeY0 + L.statueRobeH * 0.58, 0.30 * S);
    urnMesh.rotation.set(1.18, 0, -0.22);
    animGroup.add(urnMesh);
    urnGeo.dispose();

    const pourPts = [
        [-0.04 * S, robeY0 + L.statueRobeH * 0.66, 0.56 * S],
        [-0.02 * S, robeY0 + L.statueRobeH * 0.44, 0.60 * S],
        [0.0, L.upperBowlY + 0.36 * S, 0.54 * S],
        [0.0, L.upperBowlY + 0.14 * S, 0.46 * S]
    ];
    const pourGeo = makeTaperedTube(pourPts, [0.036 * S, 0.030 * S, 0.034 * S, 0.044 * S], 12, 8);
    animGroup.add(makeMesh('statue_pour_stream', pourGeo, matWater, false));
    pourGeo.dispose();

    // Left-hand Asymmetric Lotus Healing Staff (anchored into upper bowl pedestal)
    const staffPts = [
        [0.32 * S, L.upperBowlY + 0.14 * S, 0.18 * S],
        [0.37 * S, robeY0 + L.statueRobeH * 0.64, 0.25 * S],
        [0.44 * S, robeY0 + L.statueRobeH * 1.18, 0.32 * S]
    ];
    const staffGeo = makeTaperedTube(staffPts, [0.024 * S, 0.026 * S, 0.022 * S], 10, 8);
    animGroup.add(markNamedPart(makeMesh('statue_lotus_staff', staffGeo, matBrass)));
    staffGeo.dispose();

    const staffGem = makeMesh('statue_staff_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0))), matGlow, false);
    staffGem.position.set(0.45 * S, robeY0 + L.statueRobeH * 1.24, 0.33 * S);
    animGroup.add(staffGem);

    // 5. Floating Healing Core Pivot (core_pivot Standard Energy Core)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.statueTopY + 0.24 * S, 0.06 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.65 }
    }));
    const coreOrb = makeMesh('beacon_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 0))), matGlow, false);
    coreOrb.userData.allowFloat = true;
    const coreRing = makeMesh('beacon_core_ring', new THREE.TorusGeometry(L.rOrb * 1.65, 0.016 * S, 8, 18), matBrass, false);
    coreRing.rotation.x = Math.PI * 0.35;
    coreRing.userData.allowFloat = true;
    corePivot.add(coreOrb, coreRing);

    // 6. Asymmetric Moss & Healing Crystal Cluster on Front-Left Plinth
    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.55, scaleZ: 1.2, seed: 23 });
    for (const [mi, mx, mz, ms] of [
        [1, L.rBasin * 0.72, L.rBasin * 0.72, 1.0],
        [2, -L.rBasin * 0.80, -L.rBasin * 0.62, 0.85],
        [3, L.rBasin * 0.86, -L.rBasin * 0.42, 0.75]
    ]) {
        const moss = makeMesh(`fountain_moss_tuft_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthH + 0.04 * S, mz);
        moss.scale.setScalar(ms);
        moss.rotation.y = (rand() - 0.5) * 2.4;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.065 * S, 0.34 * S, 5)));
    for (const [ci, dx, dz, tiltX, tiltZ, hS] of [
        [1, 0, 0, 0.12, -0.10, 1.0],
        [2, 0.10 * S, -0.06 * S, -0.18, -0.24, 0.74],
        [3, -0.07 * S, 0.08 * S, 0.22, 0.16, 0.62]
    ]) {
        const shard = makeMesh(`fountain_mana_shard_${ci}`, shardGeo, matGlow, false);
        shard.position.set(L.rBasin * 0.74 + dx, L.plinthH + 0.15 * S * hS, L.rBasin * 0.74 + dz);
        shard.scale.set(1, hS, 1);
        shard.rotation.set(tiltX, ci * 0.8, tiltZ);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    // 7. Conditional Structure: Elven Sunburst Halo Arch, Helical Vine & Flanking Offering Braziers
    if (hasHaloAndBraziers) {
        const haloArch = markNamedPart(makeMesh('fountain_halo_arch', new THREE.TorusGeometry(0.76 * S, 0.036 * S, 8, 24, Math.PI * 1.25), matBrass));
        haloArch.position.set(0, headCenterY - 0.10 * S, -0.24 * S);
        haloArch.rotation.z = -Math.PI * 0.125;
        animGroup.add(haloArch);

        const haloStem = makeMesh('fountain_halo_stem', makeRoundedBox(0.14 * S, 0.96 * S, 0.12 * S, 0.025 * S, 1, 2.5), matMarble);
        haloStem.position.set(0, L.statueBaseY + 0.42 * S, -0.24 * S);
        animGroup.add(haloStem);

        const rayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.028 * S, 0], [0, 0.22 * S], [0.028 * S, 0]],
            0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
        ));
        for (let ri = 0; ri < 7; ri++) {
            const ang = -Math.PI * 0.48 + (ri / 6) * Math.PI * 0.96;
            const ray = makeMesh(`fountain_halo_ray_${ri + 1}`, rayGeo, matBrass);
            ray.position.set(Math.sin(ang) * 0.78 * S, headCenterY - 0.10 * S + Math.cos(ang) * 0.78 * S, -0.24 * S);
            ray.rotation.z = -ang;
            animGroup.add(ray);
        }
        rayGeo.dispose();

        // Helical moss vine hugging central pedestal shaft
        const vineGeo = wrapRibbonOnSurface(
            (y, t) => (L.rPedestalMid + 0.03 * S * (1 - t)) + 0.025 * S,
            L.plinthH + 0.32 * S,
            L.upperBowlY - 0.08 * S,
            { turns: 1.4, samples: 24, thickness: 0.038 * S, width: 0.085 * S, embed: 0.012 * S }
        );
        animGroup.add(makeMesh('fountain_pedestal_vine', vineGeo, matMoss));
        vineGeo.dispose();

        // Twin Flanking Sanctuary Offering Braziers clamped safely inside plinth radius
        const brazierProfile = [
            [0, 0], [0.18 * S, 0], [0.15 * S, 0.08 * S], [0.09 * S, 0.16 * S],
            [0.08 * S, 0.44 * S], [0.20 * S, 0.56 * S], [0.22 * S, 0.64 * S],
            [0.16 * S, 0.64 * S], [0.12 * S, 0.56 * S], [0, 0.56 * S]
        ];
        const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile(brazierProfile, 10));
        const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.105 * S, 0)));
        const rBraz = L.rPlinth - 0.28 * S;
        for (const sgn of [-1, 1]) {
            const bx = sgn * Math.sin(0.68) * rBraz;
            const bz = Math.cos(0.68) * rBraz;
            const braz = markNamedPart(makeMesh(`fountain_brazier_${sgn > 0 ? 'l' : 'r'}`, brazierGeo, matStone));
            braz.position.set(bx, L.plinthH - 0.02 * S, bz);
            animGroup.add(braz);

            const flame = makeMesh(`fountain_brazier_flame_${sgn > 0 ? 'l' : 'r'}`, flameGeo, matGlow, false);
            flame.position.set(bx, L.plinthH + 0.62 * S, bz);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(flame);
        }
        brazierGeo.dispose(); flameGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.28 * S], [0, 0, 0], {
        accepts: ['character_npc', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.statueTopY + 0.44 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('vfx_emitter', animGroup, [0, L.upperBowlY + 0.22 * S, 0.22 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'pickup']
    });

    addCollider({
        name: 'col_fountain_basin',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.basinTopY * 0.5, 0],
        halfExtents: [L.rPlinth * 0.96, L.basinTopY * 0.5, L.rPlinth * 0.96],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_fountain_statue',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.basinTopY + L.statueTopY) * 0.5, -0.02 * S],
        halfExtents: [0.68 * S, (L.statueTopY - L.basinTopY) * 0.5, 0.62 * S],
        layer: 'architecture'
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