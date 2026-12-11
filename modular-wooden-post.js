// Asset: modular_wooden_post | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular wooden fence post & rail section with stone plinth, iron collars, finial cap, and optional lantern.
// Grid-locked 2.000m width (flatAxes: ['x'] on rails) with seamless vertical AO continuity.

export const meta = {
    id: 'modular_wooden_post',
    name: 'Modular Wooden Post',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'post', 'wooden', 'modular', 'boundary', 'village', 'ranch'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'weathered_pine', 'dark_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        postHeight: { type: 'number', group: 'proportion', default: 1.5, min: 1.2, max: 1.8, step: 0.1 },
        railRows: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'pyramid_cap', options: ['pyramid_cap', 'ball_finial', 'iron_crown'] },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Oak Lantern Post', values: { colorway: 'warm_oak', accentColor: '', postHeight: 1.5, railRows: 2, topTrimStyle: 'pyramid_cap', hasLantern: true, nightMode: false } },
        compact_min: { label: 'Low Bare Ranch Post', values: { colorway: 'warm_oak', accentColor: '', postHeight: 1.2, railRows: 2, topTrimStyle: 'pyramid_cap', hasLantern: false, nightMode: false } },
        grand_max: { label: 'Tall Crowned Estate Post', values: { colorway: 'dark_cedar', accentColor: '', postHeight: 1.8, railRows: 3, topTrimStyle: 'iron_crown', hasLantern: true, nightMode: false } },
        night_or_state: { label: 'Lit Village Night Post', values: { colorway: 'warm_oak', accentColor: '#FF9E2C', postHeight: 1.5, railRows: 3, topTrimStyle: 'ball_finial', hasLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Weathered Pine Finial Post', values: { colorway: 'weathered_pine', accentColor: '#56A846', postHeight: 1.6, railRows: 2, topTrimStyle: 'ball_finial', hasLantern: false, nightMode: false } }
    },
    relatedAssets: ['modular_wooden_fence_gate', 'modular_wooden_corner_post', 'modular_stone_wall_low', 'village_trail_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'weathered_pine', 'dark_cedar'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const postHeight = clamp(options.postHeight, 1.2, 1.8, 1.5);
    const railRows = clampInt(options.railRows, 2, 3, 2);
    const topTrimStyle = pick(options.topTrimStyle, ['pyramid_cap', 'ball_finial', 'iron_crown'], 'pyramid_cap');
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, postHeight, railRows, topTrimStyle, hasLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6E4726', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', plaqueBg: '#5A3A22' },
        weathered_pine: { wood: '#8B7D6B', woodDark: '#5E5346', stone: '#737B78', iron: '#363C42', brass: '#C29B52', glow: '#FFB74D', plaqueBg: '#4A433B' },
        dark_cedar: { wood: '#6B4228', woodDark: '#472B1A', stone: '#5E6570', iron: '#2E343D', brass: '#D9A74A', glow: '#FF9E2C', plaqueBg: '#3A2315' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const capExtraH = topTrimStyle === 'ball_finial' ? 0.19 : (topTrimStyle === 'iron_crown' ? 0.16 : 0.14);
    const L = strictLayout({
        spanW: 2.0,
        postH: postHeight,
        postW: 0.25,
        postD: 0.25,
        plinthH: 0.16,
        plinthW: 0.40,
        collarH: 0.075,
        collarW: 0.33,
        shoeH: 0.14,
        shoeW: 0.286,
        railH: 0.105,
        railD: 0.082,
        capMoldH: 0.062,
        capMoldW: 0.315,
        topCapY: postHeight + 0.052 + capExtraH
    });

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
    const matWood = makeMat('mat_post_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.topCapY]
    });
    const matWoodDark = makeMat('mat_post_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.04,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.topCapY]
    });
    const matStone = makeMat('mat_post_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.topCapY]
    });
    const matIron = makeMat('mat_post_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_post_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLanternGlow = makeMat('mat_post_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matMarkerDecal = makeCanvasDecal('mat_post_marker_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.round(w * 0.06);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.56);
        ctx.lineTo(w * 0.50, h * 0.28);
        ctx.lineTo(w * 0.74, h * 0.56);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POST 01', w * 0.50, h * 0.75, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.58, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
        if (matByName.mat_post_wood_dark) matByName.mat_post_wood_dark.color.set(p.woodDark);
        if (matByName.mat_post_stone) matByName.mat_post_stone.color.set(p.stone);
        if (matByName.mat_post_iron) matByName.mat_post_iron.color.set(p.iron);
        if (matByName.mat_post_brass) matByName.mat_post_brass.color.set(p.brass);
        if (matByName.mat_post_lantern_glow) {
            matByName.mat_post_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_post_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_post_lantern_glow, g, 1.65);
        }
    });

    // Primary: Stone Footing Plinth & Iron Anchor Shoe
    const plinthBase = markNamedPart(makeMesh(
        'post_stone_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022, 2, smooth, 0.94)),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCollar = markNamedPart(makeMesh(
        'post_stone_plinth_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.016, 2, smooth, 0.92)),
        matStone
    ));
    plinthCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.012, 0);
    animGroup.add(plinthCollar);

    const shoeY = L.plinthH + L.collarH - 0.022 + L.shoeH * 0.5;
    const ironShoe = markNamedPart(makeMesh(
        'post_iron_shoe',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shoeW, L.shoeH, L.shoeW, 0.014, 2, 2.6)),
        matIron
    ));
    ironShoe.position.set(0, shoeY, 0);
    animGroup.add(ironShoe);

    const rBolt = 0.016;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.024, 6);
    for (const [bi, bx, bz, rotX, rotZ] of [
        [1, 0, L.shoeW * 0.5 + 0.004, Math.PI * 0.5, 0],
        [2, 0, -L.shoeW * 0.5 - 0.004, Math.PI * 0.5, 0],
        [3, L.shoeW * 0.5 + 0.004, 0, 0, Math.PI * 0.5],
        [4, -L.shoeW * 0.5 - 0.004, 0, 0, Math.PI * 0.5]
    ]) {
        const bolt = makeMesh(`post_shoe_bolt_${bi}`, boltGeo, matBrass);
        bolt.position.set(bx, shoeY, bz);
        bolt.rotation.set(rotX, 0, rotZ);
        animGroup.add(bolt);
    }

    // Primary: Main Timber Post Shaft & Stepped Wood Collars
    const shaftStartY = L.plinthH + L.collarH - 0.01;
    const shaftH = L.postH - shaftStartY;
    const postCore = markNamedPart(makeMesh(
        'post_timber_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postW, shaftH, L.postD, 0.024, 2, smooth, 0.96)),
        matWood
    ));
    postCore.position.set(0, shaftStartY + shaftH * 0.5, 0);
    animGroup.add(postCore);

    const lowerCollarY = shaftStartY + L.shoeH + 0.02;
    const upperCollarY = L.postH - 0.08;
    const woodCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.056, L.postD + 0.028, 0.012, 2, smooth));
    const lowerWoodCollar = makeMesh('post_wood_collar_lower', woodCollarGeo, matWoodDark);
    lowerWoodCollar.position.set(0, lowerCollarY, 0);
    const upperWoodCollar = makeMesh('post_wood_collar_upper', woodCollarGeo, matWoodDark);
    upperWoodCollar.position.set(0, upperCollarY, 0);
    animGroup.add(lowerWoodCollar, upperWoodCollar);
    woodCollarGeo.dispose();

    // Secondary: Forged Iron Strapping Bands & Oversized Rivets
    const bandLowerY = L.postH * 0.44;
    const bandUpperY = L.postH * 0.78;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.052, L.postD + 0.024, 0.008, 1, 2.7));
    const bandLower = markNamedPart(makeMesh('post_iron_band_lower', bandGeo, matIron));
    bandLower.position.set(0, bandLowerY, 0);
    const bandUpper = markNamedPart(makeMesh('post_iron_band_upper', bandGeo, matIron));
    bandUpper.position.set(0, bandUpperY, 0);
    animGroup.add(bandLower, bandUpper);
    bandGeo.dispose();

    const rivetOffsetX = L.postW * 0.30;
    const rivetZ = (L.postD + 0.024) * 0.5 + 0.004;
    for (const [ri, rx, ry, rz] of [
        [1, -rivetOffsetX, bandLowerY, rivetZ],
        [2, rivetOffsetX, bandLowerY, rivetZ],
        [3, -rivetOffsetX, bandUpperY, -rivetZ],
        [4, rivetOffsetX, bandUpperY, -rivetZ]
    ]) {
        const rivet = makeMesh(`post_band_rivet_${ri}`, boltGeo, matBrass);
        rivet.position.set(rx, ry, rz);
        rivet.rotation.x = Math.PI * 0.5;
        animGroup.add(rivet);
    }
    boltGeo.dispose();

    // Secondary: Modular 2.000m Horizontal Rails (Flat Mating Ends at x = ±1.000m)
    const railMinY = Math.max(0.46, L.postH * 0.32);
    const railMaxY = L.postH - 0.24;
    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const mortiseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.railH + 0.032, L.railD + 0.028, 0.008, 1, 2.7));
    const railHeights = [];
    for (let i = 0; i < railRows; i++) {
        const t = railRows === 1 ? 0.5 : i / (railRows - 1);
        const ry = railMinY + t * (railMaxY - railMinY);
        railHeights.push(ry);
        const rail = markNamedPart(makeMesh(`fence_rail_${i + 1}`, railGeo, matWoodDark));
        rail.position.set(0, ry, 0);
        rail.rotation.x = (rand() - 0.5) * 0.022;
        animGroup.add(rail);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mortise = makeMesh(`rail_mortise_${i + 1}_${tag}`, mortiseGeo, matIron);
            mortise.position.set(sgn * (L.postW * 0.5 + 0.02), ry, 0);
            animGroup.add(mortise);
        }
    }
    railGeo.dispose();
    mortiseGeo.dispose();

    // Secondary: Angled Timber Knee-Braces & Bolts
    const lowestRailY = railHeights[0];
    const braceStartY = Math.max(shoeY + 0.02, lowestRailY - 0.24);
    const braceEndX = 0.42;
    const braceBoltGeo = new THREE.CylinderGeometry(0.018, 0.018, L.railD + 0.026, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strut = makeStrutBetween(
            `post_knee_brace_${tag}`,
            [sgn * (L.postW * 0.42), braceStartY, 0],
            [sgn * braceEndX, lowestRailY - 0.01, 0],
            [0.034, 0.030],
            matWood,
            { embed: 0.022, radialSeg: 6, parent: animGroup }
        );
        markNamedPart(strut);

        const bBolt = makeMesh(`brace_anchor_bolt_${tag}`, braceBoltGeo, matIron);
        bBolt.position.set(sgn * braceEndX, lowestRailY, 0);
        bBolt.rotation.x = Math.PI * 0.5;
        animGroup.add(bBolt);
    }
    braceBoltGeo.dispose();

    // Primary/Secondary: Sculpted Post Cap Molding & Top Finial Style
    const capMoldY = L.postH + L.capMoldH * 0.5 - 0.010;
    const capMolding = markNamedPart(makeMesh(
        'post_cap_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capMoldW, L.capMoldH, L.capMoldW, 0.014, 2, smooth, 0.90)),
        matWoodDark
    ));
    capMolding.position.set(0, capMoldY, 0);
    animGroup.add(capMolding);

    const capTopY = capMoldY + L.capMoldH * 0.5 - 0.008;
    if (topTrimStyle === 'pyramid_cap') {
        const pyrGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.165, 0], [0.165, 0.022], [0.045, 0.125], [0, 0.135]
        ], 4));
        const pyrMesh = markNamedPart(makeMesh('post_cap_pyramid', pyrGeo, matWood));
        pyrMesh.position.set(0, capTopY, 0);
        pyrMesh.rotation.y = Math.PI * 0.25;
        animGroup.add(pyrMesh);
        pyrGeo.dispose();

        const tipStud = makeMesh('post_cap_tip_stud', new THREE.SphereGeometry(0.024, 8, 6), matBrass);
        tipStud.position.set(0, capTopY + 0.132, 0);
        animGroup.add(tipStud);
    } else if (topTrimStyle === 'ball_finial') {
        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.105, 0], [0.092, 0.028], [0.052, 0.056],
            [0.088, 0.105], [0.094, 0.138], [0.068, 0.175], [0.024, 0.194], [0, 0.198]
        ], 12));
        const finialMesh = markNamedPart(makeMesh('post_cap_ball_finial', finialGeo, matWood));
        finialMesh.position.set(0, capTopY, 0);
        animGroup.add(finialMesh);
        finialGeo.dispose();

        const neckRing = makeMesh('post_finial_brass_ring', new THREE.TorusGeometry(0.056, 0.010, 6, 12), matBrass);
        neckRing.position.set(0, capTopY + 0.055, 0);
        neckRing.rotation.x = Math.PI * 0.5;
        animGroup.add(neckRing);
    } else {
        const crownBase = markNamedPart(makeMesh(
            'post_cap_iron_crown',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.065, 0.24, 0.010, 1, 2.7)),
            matIron
        ));
        crownBase.position.set(0, capTopY + 0.032, 0);
        animGroup.add(crownBase);

        const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.028, 0], [0.020, 0.062], [0.008, 0.095], [0, 0.102]
        ], 6));
        for (const [si, sx, sz] of [
            [1, -0.088, 0.088], [2, 0.088, 0.088], [3, -0.088, -0.088], [4, 0.088, -0.088]
        ]) {
            const spike = makeMesh(`post_crown_spike_${si}`, spikeGeo, matIron);
            spike.position.set(sx, capTopY + 0.056, sz);
            animGroup.add(spike);
        }
        spikeGeo.dispose();

        const centerOrb = makeMesh('post_crown_brass_orb', new THREE.SphereGeometry(0.036, 10, 8), matBrass);
        centerOrb.position.set(0, capTopY + 0.086, 0);
        animGroup.add(centerOrb);
    }

    // Tertiary: Front Marker Plaque + Decal (Front 3/4 Polish)
    const plaqueY = Math.min(bandUpperY - 0.16, (bandLowerY + bandUpperY) * 0.52);
    const plaquePts = [[-0.082, 0.088], [0.082, 0.088], [0.082, -0.048], [0, -0.092], [-0.082, -0.048]];
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.022, 0.006, { axis: 'z', cornerRadius: 0.010 }));
    const plaqueMesh = markNamedPart(makeMesh('post_marker_plaque', plaqueGeo, matWoodDark));
    plaqueMesh.position.set(0, plaqueY, L.postD * 0.5 + 0.008);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('post_marker_decal', plaqueMesh, matMarkerDecal, [0.125, 0.125], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.012],
        conformToSurface: 'auto'
    });

    // Tertiary: Rear Hitching Cleat & Tie-Ring (Back 3/4 Polish)
    const backCleatY = L.postH * 0.58;
    const backCleat = markNamedPart(makeMesh(
        'post_back_cleat',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.115, 0.024, 0.008, 1, 2.7)),
        matIron
    ));
    backCleat.position.set(0, backCleatY, -L.postD * 0.5 - 0.008);
    animGroup.add(backCleat);

    const rRing = 0.046;
    const tieRing = makeMesh('post_back_tie_ring', new THREE.TorusGeometry(rRing, 0.010, 6, 12), matIron);
    tieRing.position.set(0, backCleatY - 0.042, -L.postD * 0.5 - 0.024);
    tieRing.rotation.x = 0.22;
    animGroup.add(tieRing);

    // Optional Asymmetric Focal Accent: Side Hanging Lantern (<= 10% Emissive)
    if (hasLantern) {
        const armY = L.postH - 0.16;
        const armLen = 0.34;
        const armMesh = markNamedPart(makeMesh(
            'lantern_arm_bracket',
            bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.036, 0.036, 0.008, 1, 2.7)),
            matIron
        ));
        armMesh.position.set(L.postW * 0.5 + armLen * 0.5 - 0.025, armY, 0);
        animGroup.add(armMesh);

        makeStrutBetween(
            'lantern_arm_brace',
            [L.postW * 0.45, armY - 0.22, 0],
            [L.postW * 0.5 + armLen * 0.65, armY - 0.01, 0],
            [0.014, 0.014],
            matIron,
            { embed: 0.018, radialSeg: 6, parent: animGroup }
        );

        const lanternX = L.postW * 0.5 + armLen - 0.06;
        const chainMesh = makeMesh('lantern_chain_link', new THREE.CylinderGeometry(0.008, 0.008, 0.08, 6), matIron);
        chainMesh.position.set(lanternX, armY - 0.052, 0);
        animGroup.add(chainMesh);

        const lanternHoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.092, 0], [0.072, 0.044], [0.026, 0.078], [0, 0.084]
        ], 8));
        const lanternHood = markNamedPart(makeMesh('lantern_hood_cap', lanternHoodGeo, matIron));
        lanternHood.position.set(lanternX, armY - 0.165, 0);
        animGroup.add(lanternHood);
        lanternHoodGeo.dispose();

        const lanternGlass = markNamedPart(makeMesh(
            'lantern_glass_core',
            new THREE.CylinderGeometry(0.052, 0.044, 0.125, 8),
            matLanternGlow,
            false
        ));
        lanternGlass.position.set(lanternX, armY - 0.225, 0);
        animGroup.add(lanternGlass);

        const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.038, 0], [0.072, 0.026], [0.078, 0.040], [0, 0.040]
        ], 8));
        const lanternBase = makeMesh('lantern_base_cup', lanternBaseGeo, matIron);
        lanternBase.position.set(lanternX, armY - 0.318, 0);
        animGroup.add(lanternBase);
        lanternBaseGeo.dispose();

        const cageBarGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.145, 6);
        for (const [ci, cz] of [[1, 0.058], [2, -0.058]]) {
            const bar = makeMesh(`lantern_cage_bar_${ci}`, cageBarGeo, matBrass);
            bar.position.set(lanternX, armY - 0.225, cz);
            animGroup.add(bar);
        }
        cageBarGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.topCapY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_wooden_post_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}