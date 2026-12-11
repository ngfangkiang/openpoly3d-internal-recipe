// Asset: wooden_trestle_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Role: cozy_artisan_wood
export const meta = {
    id: 'wooden_trestle_table',
    name: 'Wooden Trestle Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'surface_placement', 'crafting_surface'],
    sceneTags: ['table', 'trestle', 'wood', 'dining', 'furniture', 'interior', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'weathered_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.15, step: 0.15 },
        hasTableRunner: { type: 'boolean', group: 'structure', default: true },
        hasLanternProp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Hearth Table', values: { colorway: 'warm_oak', accentColor: '', widthSpan: 1.65, hasTableRunner: true, hasLanternProp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pine Trestle', values: { colorway: 'weathered_pine', accentColor: '', widthSpan: 1.25, hasTableRunner: false, hasLanternProp: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Walnut Banquet', values: { colorway: 'dark_walnut', accentColor: '', widthSpan: 2.15, hasTableRunner: true, hasLanternProp: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Evening Table', values: { colorway: 'warm_oak', accentColor: '#FF9E2C', widthSpan: 1.65, hasTableRunner: false, hasLanternProp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Linen Draped Farmhouse', values: { colorway: 'weathered_pine', accentColor: '#00E5FF', widthSpan: 1.85, hasTableRunner: true, hasLanternProp: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_wooden_bench', 'wrought_iron_chandelier', 'ceramic_tableware_set', 'oak_sideboard_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'weathered_pine'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 2.15, 1.65);
    const hasTableRunner = options.hasTableRunner !== undefined ? Boolean(options.hasTableRunner) : true;
    const hasLanternProp = options.hasLanternProp !== undefined ? Boolean(options.hasLanternProp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTableRunner, hasLanternProp, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', clothTrim: '#FFF6E5', ceramic: '#E8DFD0', glow: '#FF9E2C' },
        dark_walnut: { wood: '#6A4428', woodDark: '#472B17', iron: '#2B3038', brass: '#DCAD56', cloth: '#3B6E5C', clothTrim: '#E2C285', ceramic: '#D8CFC0', glow: '#FFAE42' },
        weathered_pine: { wood: '#C59E6E', woodDark: '#8F6A43', iron: '#48505B', brass: '#C8A054', cloth: '#2F6FD6', clothTrim: '#F4F7FA', ceramic: '#F0ECE4', glow: '#FFD27D' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.60, 2.42),
        tableW: widthSpan * S,
        tableH: 0.76 * S,
        tableD: 0.86 * S,
        topThick: 0.058 * S,
        breadboardW: 0.105 * S,
        plankGap: 0.004 * S,
        trestleInsetX: 0.25 * S,
        footSledW: 0.088 * S,
        footSledH: 0.082 * S,
        footSledD: 0.74 * S,
        bearerW: 0.086 * S,
        bearerH: 0.068 * S,
        bearerD: 0.72 * S,
        postW: 0.072 * S,
        postD: 0.076 * S,
        stretcherY: 0.23 * S,
        stretcherH: 0.074 * S,
        stretcherD: 0.056 * S,
        tenonOverhang: 0.105 * S,
        cleatW: 0.074 * S,
        cleatH: 0.036 * S,
        spineH: 0.054 * S,
        spineD: 0.064 * S,
        runnerW: widthSpan * 0.23 * S,
        runnerDrop: 0.18 * S
    });

    const weatherPreset = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');
    const matWood = makeMat('mat_trestle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: weatherPreset
    });
    const matWoodDark = makeMat('mat_trestle_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: weatherPreset
    });
    const matIron = makeMat('mat_trestle_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_trestle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_trestle_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matClothTrim = makeMat('mat_trestle_cloth_trim', 'secondary_trim', {
        color: pal.clothTrim, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_trestle_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.42, metalness: 0.04
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_trestle_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2814';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BA62';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5D68E';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN OAK', w * 0.5, h * 0.42, w - 34);
        ctx.font = '600 18px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. WORKSHOP', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trestle_wood) matByName.mat_trestle_wood.color.set(p.wood);
        if (matByName.mat_trestle_wood_dark) matByName.mat_trestle_wood_dark.color.set(p.woodDark);
        if (matByName.mat_trestle_iron) matByName.mat_trestle_iron.color.set(p.iron);
        if (matByName.mat_trestle_brass) matByName.mat_trestle_brass.color.set(p.brass);
        if (matByName.mat_trestle_cloth) matByName.mat_trestle_cloth.color.set(p.cloth);
        if (matByName.mat_trestle_cloth_trim) matByName.mat_trestle_cloth_trim.color.set(p.clothTrim);
        if (matByName.mat_trestle_ceramic) matByName.mat_trestle_ceramic.color.set(p.ceramic);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Multi-plank tabletop with breadboard ends and under-top cleats
    const tabletopGroup = makeGroup('tabletop_group');
    animGroup.add(tabletopGroup);

    const topCenterY = L.tableH - L.topThick * 0.5;
    const innerPlankSpan = L.tableW - L.breadboardW * 2 - L.plankGap * 2;
    const plankCount = 4;
    const plankD = (L.tableD - L.plankGap * (plankCount - 1)) / plankCount;

    for (let i = 0; i < plankCount; i++) {
        const zPos = -L.tableD * 0.5 + plankD * 0.5 + i * (plankD + L.plankGap);
        const microY = (rand() - 0.5) * 0.0022 * S;
        const microRoll = (rand() - 0.5) * 0.010;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerPlankSpan, L.topThick, plankD, 0.011 * S, 2, L.smooth));
        const plankMesh = markNamedPart(makeMesh(`table_plank_${i}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark));
        plankMesh.position.set(0, topCenterY + microY, zPos);
        plankMesh.rotation.x = microRoll;
        tabletopGroup.add(plankMesh);
    }

    const breadboardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.breadboardW, L.topThick + 0.002 * S, L.tableD + 0.004 * S, 0.012 * S, 2, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bb = markNamedPart(makeMesh(`table_breadboard_${tag}`, breadboardGeo, matWoodDark));
        bb.position.set(sgn * (L.tableW * 0.5 - L.breadboardW * 0.5), topCenterY, 0);
        tabletopGroup.add(bb);
    }
    breadboardGeo.dispose();

    const underTopY = L.tableH - L.topThick;
    const trestleX = L.tableW * 0.5 - L.trestleInsetX;

    // Central spine beam under the planks
    const spineMesh = markNamedPart(makeMesh(
        'table_spine_beam',
        makeRoundedBox(trestleX * 2 + L.bearerW * 0.6, L.spineH, L.spineD, 0.009 * S, 2, L.smooth),
        matWoodDark
    ));
    spineMesh.position.set(0, underTopY - L.spineH * 0.5 + 0.008 * S, 0);
    animGroup.add(spineMesh);

    // Corner forged iron brackets + brass bolts
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.042 * S, 0.005 * S, 1, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.010 * S, 0.008 * S], [0.006 * S, 0.012 * S], [0, 0.012 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.tableW * 0.5 - 0.068 * S);
            const bz = sz * (L.tableD * 0.5 - 0.036 * S);
            const bracket = makeMesh(`corner_bracket_${tag}`, bracketGeo, matIron);
            bracket.position.set(bx, underTopY - 0.006 * S, bz);
            const bolt = makeMesh(`corner_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(bx, underTopY - 0.017 * S, bz);
            bolt.rotation.x = Math.PI;
            animGroup.add(bracket, bolt);
        }
    }
    bracketGeo.dispose();
    boltGeo.dispose();

    // 2. Twin sculpted A-frame trestle legs (left +X, right -X)
    const halfSled = L.footSledD * 0.5;
    const sledProfile = [
        [-halfSled, 0],
        [-halfSled + 0.14 * S, 0],
        [-halfSled + 0.17 * S, 0.024 * S],
        [halfSled - 0.17 * S, 0.024 * S],
        [halfSled - 0.14 * S, 0],
        [halfSled, 0],
        [halfSled - 0.035 * S, L.footSledH * 0.72],
        [halfSled - 0.12 * S, L.footSledH],
        [-halfSled + 0.12 * S, L.footSledH],
        [-halfSled + 0.035 * S, L.footSledH * 0.72]
    ];
    const footSledGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sledProfile, L.footSledW, 0.009 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const bearerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bearerW, L.bearerH, L.bearerD, 0.010 * S, 2, L.smooth));
    const cleatGeo = makeRoundedBox(L.cleatW, L.cleatH, L.tableD - 0.12 * S, 0.008 * S, 1, 2.5);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footSledW + 0.026 * S, L.stretcherH + 0.026 * S, L.stretcherD + 0.028 * S, 0.007 * S, 1, 2.5));

    const bearerCenterY = underTopY - L.cleatH - L.bearerH * 0.5 + 0.014 * S;
    const postBotY = L.footSledH - 0.018 * S;
    const postTopY = bearerCenterY + 0.014 * S;
    const postDy = postTopY - postBotY;
    const postBotZ = L.footSledD * 0.25;
    const postTopZ = L.bearerD * 0.14;
    const postDz = postBotZ - postTopZ;
    const postLen = Math.hypot(postDy, postDz) + 0.024 * S;
    const postTilt = Math.atan2(postDz, postDy);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postLen, L.postD, 0.010 * S, 2, L.smooth));

    const trestleGroups = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * trestleX;
        const tGroup = makeGroup(`trestle_assembly_${tag}`);
        animGroup.add(tGroup);
        trestleGroups[tag] = tGroup;

        const sled = markNamedPart(makeMesh(`trestle_foot_${tag}`, footSledGeo, matWoodDark));
        sled.position.set(tx, 0, 0);
        const bearer = markNamedPart(makeMesh(`trestle_bearer_${tag}`, bearerGeo, matWood));
        bearer.position.set(tx, bearerCenterY, 0);
        const cleat = makeMesh(`table_cleat_${tag}`, cleatGeo, matWoodDark);
        cleat.position.set(tx, underTopY - L.cleatH * 0.5 + 0.008 * S, 0);
        tGroup.add(sled, bearer, cleat);

        for (const sz of [-1, 1]) {
            const pTag = sz > 0 ? 'f' : 'b';
            const post = markNamedPart(makeMesh(`trestle_post_${tag}_${pTag}`, postGeo, matWood));
            post.position.set(tx, (postBotY + postTopY) * 0.5, sz * (postBotZ + postTopZ) * 0.5);
            post.rotation.x = -sz * postTilt;
            tGroup.add(post);
        }

        // Cross rail tying front/back splayed posts at stretcher height
        const crossTie = makeMesh(`trestle_cross_tie_${tag}`, makeRoundedBox(L.postW - 0.010 * S, L.stretcherH + 0.018 * S, postBotZ * 1.9, 0.008 * S, 1, 2.5), matWoodDark);
        crossTie.position.set(tx, L.stretcherY, 0);
        const collar = makeMesh(`trestle_collar_${tag}`, collarGeo, matIron);
        collar.position.set(tx, L.stretcherY, 0);
        tGroup.add(crossTie, collar);
    }
    footSledGeo.dispose();
    bearerGeo.dispose();
    cleatGeo.dispose();
    collarGeo.dispose();
    postGeo.dispose();

    // 3. Through-tenon longitudinal stretcher, tusk wedges, diagonal braces & front/back hardware
    const stretcherLen = (trestleX + L.footSledW * 0.5 + L.tenonOverhang) * 2;
    const stretcherBeam = markNamedPart(makeMesh(
        'trestle_stretcher_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, L.stretcherH, L.stretcherD, 0.009 * S, 2, L.smooth)),
        matWoodDark
    ));
    stretcherBeam.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcherBeam);

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.145 * S, 0.026 * S, 0.005 * S, 1, 2.4, 0.58));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wedge = markNamedPart(makeMesh(`trestle_wedge_${tag}`, wedgeGeo, matWood));
        wedge.position.set(sgn * (trestleX + L.footSledW * 0.5 + L.tenonOverhang * 0.52), L.stretcherY + 0.008 * S, 0);
        wedge.rotation.z = -sgn * 0.14;
        animGroup.add(wedge);

        makeStrutBetween(
            `trestle_knee_brace_${tag}`,
            [sgn * (trestleX - 0.06 * S), L.stretcherY + 0.02 * S, 0],
            [sgn * Math.max(0.14 * S, trestleX - 0.42 * S), underTopY - L.spineH * 0.5, 0],
            [0.024 * S, 0.024 * S],
            matWood,
            { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
        );
    }
    wedgeGeo.dispose();

    // Front brass maker's plaque + canvas decal; rear forged iron reinforcement strap + rivets
    const makerPlaque = markNamedPart(makeMesh(
        'table_maker_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.056 * S, 0.012 * S, 0.003 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(makerPlaque, stretcherBeam, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('table_maker_plaque_decal', makerPlaque, plaqueDecalMat, [0.114 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    const rearStrap = makeMesh(
        'stretcher_rear_iron_strap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.044 * S, 0.012 * S, 0.003 * S, 1, 2.5)),
        matIron
    );
    mountOnBounds(rearStrap, stretcherBeam, '-z', 0.002 * S, [0, 0, 0], animGroup);
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const rivet = makeMesh(`stretcher_rear_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rivet.position.set(sgn * 0.085 * S, L.stretcherY, -L.stretcherD * 0.5 - 0.011 * S);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // 4. Optional Structure: Draped Woven Table Runner
    if (hasTableRunner) {
        const runnerTop = markNamedPart(makeMesh(
            'runner_top_strip',
            makeRoundedBox(L.runnerW, 0.007 * S, L.tableD + 0.014 * S, 0.003 * S, 1, 2.6),
            matCloth
        ));
        runnerTop.position.set(0, L.tableH + 0.0045 * S, 0);
        animGroup.add(runnerTop);

        const runnerCenterStripe = makeMesh(
            'runner_trim_center',
            makeRoundedBox(L.runnerW * 0.16, 0.003 * S, L.tableD + 0.015 * S, 0.0015 * S, 1, 2.6),
            matClothTrim
        );
        runnerCenterStripe.position.set(0, L.tableH + 0.0082 * S, 0);
        animGroup.add(runnerCenterStripe);

        const dropGeo = makeSubdividedSheet(L.runnerW, L.runnerDrop, 0.006 * S, {
            segX: 8, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
            curveZ: 0.012 * S, pleatAmp: 0.004 * S, pleatCount: 3, centered: false
        });
        const tasselGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0.008 * S], [0.009 * S, 0.032 * S], [0.004 * S, 0.042 * S], [0, 0.044 * S]
        ], 8);
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const drop = markNamedPart(makeMesh(`runner_drop_${tag}`, dropGeo, matCloth));
            drop.position.set(0, L.tableH + 0.004 * S, sz * (L.tableD * 0.5 + 0.009 * S));
            if (sz < 0) drop.rotation.y = Math.PI;

            const hemBand = makeMesh(`runner_hem_${tag}`, makeRoundedBox(L.runnerW * 0.90, 0.018 * S, 0.009 * S, 0.003 * S, 1, 2.5), matClothTrim);
            hemBand.position.set(0, L.tableH - L.runnerDrop + 0.022 * S, sz * (L.tableD * 0.5 + 0.020 * S));

            const tassel = makeMesh(`runner_tassel_${tag}`, tasselGeo, matBrass);
            tassel.position.set(0, L.tableH - L.runnerDrop - 0.036 * S, sz * (L.tableD * 0.5 + 0.021 * S));
            animGroup.add(drop, hemBand, tassel);
        }
        dropGeo.dispose();
        tasselGeo.dispose();
    }

    // 5. Optional Structure: Tabletop Brass Candle Lantern & Artisan Ceramic Mug
    if (hasLanternProp) {
        const lanX = -L.tableW * 0.26;
        const lanZ = -L.tableD * 0.14;
        const lanternGroup = makeGroup('tabletop_lantern_group');
        lanternGroup.position.set(lanX, L.tableH, lanZ);
        lanternGroup.rotation.y = 0.28 + (rand() - 0.5) * 0.12;
        animGroup.add(lanternGroup);

        const lanBase = markNamedPart(makeMesh('lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.026 * S, 0.145 * S, 0.008 * S, 2, 2.5)), matIron));
        lanBase.position.set(0, 0.013 * S, 0);
        const lanRingBase = makeMesh('lantern_brass_plinth', makeRoundedBox(0.122 * S, 0.014 * S, 0.122 * S, 0.005 * S, 1, 2.5), matBrass);
        lanRingBase.position.set(0, 0.029 * S, 0);

        const lanTopY = 0.215 * S;
        const lanCrown = makeMesh('lantern_crown', bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, 0.020 * S, 0.142 * S, 0.006 * S, 2, 2.5)), matIron);
        lanCrown.position.set(0, lanTopY, 0);

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.056 * S, 0.034 * S], [0.028 * S, 0.064 * S], [0.018 * S, 0.078 * S], [0, 0.082 * S]
        ], 12);
        const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(0, lanTopY + 0.008 * S, 0);
        lanCapGeo.dispose();

        const lanGlass = makeMesh('lantern_glass_housing', makeRoundedBox(0.106 * S, 0.174 * S, 0.106 * S, 0.008 * S, 1, 2.5), matGlass, false);
        lanGlass.position.set(0, 0.120 * S, 0);

        const candleGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.023 * S, 0.078 * S], [0.018 * S, 0.084 * S], [0, 0.082 * S]
        ], 10);
        const candle = makeMesh('lantern_candle', candleGeo, matCeramic);
        candle.position.set(0, 0.034 * S, 0);
        candleGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0.009 * S], [0.011 * S, 0.022 * S], [0.005 * S, 0.038 * S], [0, 0.046 * S]
        ], 10);
        const flame = markNamedPart(makeMesh('lantern_flame', flameGeo, matGlow, false));
        flame.position.set(0, 0.114 * S, 0);
        flameGeo.dispose();

        lanternGroup.add(lanBase, lanRingBase, lanCrown, lanCap, lanGlass, candle, flame);

        const postOff = 0.058 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `lantern_cage_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * postOff, 0.024 * S, sz * postOff],
                    [sx * postOff, lanTopY, sz * postOff],
                    0.006 * S,
                    matIron,
                    { parent: lanternGroup, embed: 0.008 * S, radialSeg: 6 }
                );
            }
        }

        // Cozy stoneware mug & coaster next to the lantern
        const mugX = lanX + 0.19 * S;
        const mugZ = lanZ + 0.17 * S;
        const coasterGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.054 * S, 0.010 * S], [0, 0.010 * S]], 12);
        const coaster = makeMesh('table_mug_coaster', coasterGeo, matWoodDark);
        coaster.position.set(mugX, L.tableH, mugZ);
        coasterGeo.dispose();

        const mugGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.040 * S, 0.038 * S], [0.037 * S, 0.088 * S],
            [0.031 * S, 0.090 * S], [0.029 * S, 0.022 * S], [0, 0.020 * S]
        ], 12);
        const mug = markNamedPart(makeMesh('table_artisan_mug', mugGeo, matCeramic));
        mug.position.set(mugX, L.tableH + 0.009 * S, mugZ);
        mugGeo.dispose();

        const mugHandle = makeMesh('table_mug_handle', makeRoundedBox(0.026 * S, 0.048 * S, 0.012 * S, 0.005 * S, 1, 2.5), matCeramic);
        mugHandle.position.set(mugX + 0.042 * S, L.tableH + 0.054 * S, mugZ);
        animGroup.add(coaster, mug, mugHandle);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.30, L.tableH, L.tableD * 0.20], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.30, L.tableH, L.tableD * 0.20], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(tabletopGroup, { name: 'col_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(trestleGroups.l, { name: 'col_trestle_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(trestleGroups.r, { name: 'col_trestle_r', type: 'box', parentNode: animGroup, layer: 'prop' });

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