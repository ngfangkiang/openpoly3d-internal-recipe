// Asset: farm_chicken_coop | Pack: farm | OpenPoly3D V1.0 Recipe
// 2x2m Grid-Locked Vinyl Chibi Farm Chicken Coop with Stilted Henhouse, Nesting Box & Optional Run

export const meta = {
    id: 'farm_chicken_coop',
    name: 'Farm Chicken Coop',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'farm_tile'],
    sceneTags: ['farm', 'chicken_coop', 'coop', 'building', 'barn', 'poultry', 'rural', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'barn_red', options: ['barn_red', 'sunlit_oak', 'cottage_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coopWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.84, max: 1.08, step: 0.06 },
        coopHeight: { type: 'number', group: 'proportion', default: 1.18, min: 1.02, max: 1.36, step: 0.08 },
        hasRunAndLantern: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'gabled_shingle', options: ['gabled_shingle', 'gambrel_barn'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Red Coop',
            values: { colorway: 'barn_red', accentColor: '', coopWidth: 0.96, coopHeight: 1.18, hasRunAndLantern: true, roofStyle: 'gabled_shingle', nightMode: false }
        },
        compact_min: {
            label: 'Compact Starter Coop',
            values: { colorway: 'sunlit_oak', accentColor: '', coopWidth: 0.84, coopHeight: 1.02, hasRunAndLantern: false, roofStyle: 'gabled_shingle', nightMode: false }
        },
        grand_max: {
            label: 'Grand Gambrel Henhouse',
            values: { colorway: 'barn_red', accentColor: '#FF9E2C', coopWidth: 1.08, coopHeight: 1.36, hasRunAndLantern: true, roofStyle: 'gambrel_barn', nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Evening Coop',
            values: { colorway: 'cottage_blue', accentColor: '#FF9E2C', coopWidth: 0.96, coopHeight: 1.26, hasRunAndLantern: true, roofStyle: 'gabled_shingle', nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Gambrel Roost',
            values: { colorway: 'sunlit_oak', accentColor: '#FFBE42', coopWidth: 1.02, coopHeight: 1.18, hasRunAndLantern: false, roofStyle: 'gambrel_barn', nightMode: false }
        }
    },
    relatedAssets: ['farm_wooden_barn', 'farm_windmill_silo', 'farm_vegetable_patch', 'farm_water_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['barn_red', 'sunlit_oak', 'cottage_blue'], 'barn_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coopWidth = clamp(options.coopWidth, 0.84, 1.08, 0.96);
    const coopHeight = clamp(options.coopHeight, 1.02, 1.36, 1.18);
    const hasRunAndLantern = options.hasRunAndLantern !== undefined ? Boolean(options.hasRunAndLantern) : true;
    const roofStyle = pick(options.roofStyle, ['gabled_shingle', 'gambrel_barn'], 'gabled_shingle');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, coopWidth, coopHeight, hasRunAndLantern, roofStyle, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        barn_red: { siding: '#B6423D', trim: '#F6EBD8', roof: '#5A4A42', timber: '#9C6B3F', darkWood: '#6E4726', glow: '#FF9E2C', fount: '#C93B4B' },
        sunlit_oak: { siding: '#C98A4B', trim: '#EFE7D4', roof: '#4A5D52', timber: '#8D5E34', darkWood: '#5E3C20', glow: '#FFBE42', fount: '#3B8C5A' },
        cottage_blue: { siding: '#4D7396', trim: '#F7EFE0', roof: '#8E4B3B', timber: '#9A6C42', darkWood: '#634124', glow: '#FF9E2C', fount: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.barn_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = Math.min(0.95, Math.max(0.91, roleProfile.wallTaper || 0.94));
    const L = strictLayout({
        tileW: 2.0,
        tileH: 0.14,
        tileD: 2.0,
        yardY: 0.156,
        stiltH: 0.28,
        floorH: 0.068,
        coopW: coopWidth,
        coopD: 0.84,
        coopX: hasRunAndLantern ? -0.22 : 0.0,
        coopZ: -0.12,
        wallH: coopHeight - 0.56,
        pitchH: roofStyle === 'gambrel_barn' ? 0.50 : 0.44,
        roofW: coopWidth + 0.22,
        roofD: 1.04,
        roofThick: 0.075,
        roofSag: 0.045,
        wallTaper,
        hasRunAndLantern
    });

    const floorY = L.yardY + L.stiltH;
    const wallBaseY = floorY + L.floorH - 0.014;
    const roofBaseY = wallBaseY + L.wallH - 0.03;

    const matSiding = makeMat('mat_coop_siding', 'wood_natural', { color: pal.siding, roughness: 0.72, metalness: 0.03 });
    const matTrim = makeMat('mat_coop_trim', 'secondary_trim', { color: pal.trim, roughness: 0.66, metalness: 0.03 });
    const matRoof = makeMat('mat_coop_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matTimber = makeMat('mat_coop_timber', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.02 });
    const matDarkWood = makeMat('mat_coop_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02 });
    const matGrass = makeMat('mat_coop_grass', 'primary_surface', { color: '#56A846', roughness: 0.88, metalness: 0.02 });
    const matDirt = makeMat('mat_coop_dirt', 'stone_mineral', { color: '#8C6B4B', roughness: 0.90, metalness: 0.02 });
    const matStone = makeMat('mat_coop_stone', 'stone_mineral', { color: '#7A828E', roughness: 0.86, metalness: 0.02 });
    const matStraw = makeMat('mat_coop_straw', 'cloth_accent', { color: '#E2BA5B', roughness: 0.85, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_coop_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_coop_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matEgg = makeMat('mat_coop_egg', 'organic_skin', { color: '#FFF6E5', roughness: 0.22, metalness: 0.04 });
    const matFount = makeMat('mat_coop_fount', 'primary_surface', { color: pal.fount, roughness: 0.38, metalness: 0.08 });
    const matGlow = makeMat('mat_coop_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_coop_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#5A3A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6C27A';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.24, h * 0.50, 44, 56, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.24, h * 0.34, 18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FRESH', w * 0.64, h * 0.38, w * 0.56);
        ctx2d.fillStyle = '#F2C96B';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.fillText('EGGS', w * 0.64, h * 0.68, w * 0.56);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.barn_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coop_siding) matByName.mat_coop_siding.color.set(p.siding);
        if (matByName.mat_coop_trim) matByName.mat_coop_trim.color.set(p.trim);
        if (matByName.mat_coop_roof) matByName.mat_coop_roof.color.set(p.roof);
        if (matByName.mat_coop_timber) matByName.mat_coop_timber.color.set(p.timber);
        if (matByName.mat_coop_dark_wood) matByName.mat_coop_dark_wood.color.set(p.darkWood);
        if (matByName.mat_coop_fount) matByName.mat_coop_fount.color.set(p.fount);
        if (matByName.mat_coop_glow) {
            matByName.mat_coop_glow.color.set(g);
            setDayEmissive(matByName.mat_coop_glow, g, 0.18);
            setNightEmissive(matByName.mat_coop_glow, g, 1.45);
        }
    });

    // 1. Exact 2.000 x 2.000 m Grid-Locked Farm Tile Plinth & Dirt Yard
    const groundTile = markNamedPart(makeMesh(
        'farm_ground_tile',
        makeRoundedBox(L.tileW, L.tileH, L.tileD, 0.025, { segments: 2, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matGrass
    ));
    groundTile.position.set(0, L.tileH * 0.5, 0);
    animGroup.add(groundTile);

    const dirtYard = markNamedPart(makeMesh(
        'farm_dirt_yard',
        makeRoundedBox(1.74, 0.028, 1.72, 0.02, 2, 2.5),
        matDirt
    ));
    dirtYard.position.set(0, L.tileH + 0.002, 0.02);
    animGroup.add(dirtYard);

    // 2. Elevated Timber Stilts, Braces & Floor Deck
    const stiltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.stiltH + 0.04, 0.088, 0.016, 2, 2.5));
    const stiltOffX = L.coopW * 0.44;
    const stiltOffZ = L.coopD * 0.43;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const stilt = makeMesh(`coop_stilt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stiltGeo, matDarkWood);
            stilt.position.set(L.coopX + sx * stiltOffX, L.yardY + L.stiltH * 0.5, L.coopZ + sz * stiltOffZ);
            animGroup.add(stilt);
        }
    }
    stiltGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `coop_side_brace_${sx > 0 ? 'l' : 'r'}`,
            [L.coopX + sx * stiltOffX, L.yardY + 0.08, L.coopZ - stiltOffZ],
            [L.coopX + sx * stiltOffX, L.yardY + 0.08, L.coopZ + stiltOffZ],
            0.024, matTimber, { parent: animGroup, embed: 0.02 }
        );
    }
    makeStrutBetween(
        'coop_rear_brace',
        [L.coopX - stiltOffX, L.yardY + 0.095, L.coopZ - stiltOffZ],
        [L.coopX + stiltOffX, L.yardY + 0.095, L.coopZ - stiltOffZ],
        0.024, matTimber, { parent: animGroup, embed: 0.02 }
    );

    const floorDeck = markNamedPart(makeMesh(
        'coop_floor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.coopW + 0.09, L.floorH, L.coopD + 0.09, 0.02, 2, 2.5)),
        matTimber
    ));
    floorDeck.position.set(L.coopX, floorY + L.floorH * 0.5, L.coopZ);
    animGroup.add(floorDeck);

    // 3. Tapered Henhouse Body, Corner Posts & Clapboard Trim
    const wallMesh = markNamedPart(makeMesh(
        'coop_walls',
        makeRoundedBox(L.coopW, L.wallH, L.coopD, 0.032, 2, 2.45, L.wallTaper),
        matSiding
    ));
    wallMesh.position.set(L.coopX, wallBaseY + L.wallH * 0.5, L.coopZ);
    animGroup.add(wallMesh);

    const trimPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, L.wallH + 0.02, 0.072, 0.014, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tp = makeMesh(`coop_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trimPostGeo, matTrim);
            tp.position.set(L.coopX + sx * (L.coopW * 0.48), wallBaseY + L.wallH * 0.5, L.coopZ + sz * (L.coopD * 0.48));
            animGroup.add(tp);
        }
    }
    trimPostGeo.dispose();

    const baseBand = makeMesh(
        'coop_base_molding',
        makeRoundedBox(L.coopW + 0.045, 0.055, L.coopD + 0.045, 0.012, 1, 2.6),
        matTrim
    );
    baseBand.position.set(L.coopX, wallBaseY + 0.035, L.coopZ);
    animGroup.add(baseBand);

    // 4. Roof Assembly (Gabled Shingle vs Gambrel Barn)
    let roofTopY = roofBaseY + L.pitchH;
    if (roofStyle === 'gabled_shingle') {
        const roofMesh = markNamedPart(makeMesh(
            'coop_flared_roof',
            makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
            matRoof
        ));
        roofMesh.position.set(L.coopX, roofBaseY, L.coopZ);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh(
            'coop_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.06, 0.075, 0.085, 0.016, 2, 2.5)),
            matTrim
        );
        ridgeBeam.position.set(L.coopX, roofBaseY + L.pitchH + 0.025, L.coopZ);
        animGroup.add(ridgeBeam);
        roofTopY = roofBaseY + L.pitchH + 0.065;

        const gHalfD = L.coopD * 0.46;
        const gablePts = [[-gHalfD, -0.02]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.coopW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.024;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.065, 0.012, { axis: 'x', cornerRadius: 0.012 });
        for (const sgn of [-1, 1]) {
            const gb = makeMesh(`coop_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matSiding);
            gb.position.set(L.coopX + sgn * (L.coopW * 0.445), roofBaseY, L.coopZ);
            animGroup.add(gb);
        }
        gableGeo.dispose();
    } else {
        const halfRD = L.roofD * 0.5;
        const kneeZ = halfRD * 0.62;
        const kneeY = L.pitchH * 0.64;
        const t = L.roofThick;
        const gambrelShellPts = [
            [-halfRD, -0.02], [-kneeZ, kneeY], [0, L.pitchH], [kneeZ, kneeY], [halfRD, -0.02],
            [halfRD - t * 0.85, -0.02 - t * 0.35], [kneeZ - t * 0.55, kneeY - t * 0.72],
            [0, L.pitchH - t * 0.85], [-kneeZ + t * 0.55, kneeY - t * 0.72], [-halfRD + t * 0.85, -0.02 - t * 0.35]
        ];
        const gambrelRoof = markNamedPart(makeMesh(
            'coop_gambrel_roof',
            makeBeveledExtrude(gambrelShellPts, L.roofW, 0.016, { axis: 'x', cornerRadius: 0.014 }),
            matRoof
        ));
        gambrelRoof.position.set(L.coopX, roofBaseY, L.coopZ);
        animGroup.add(gambrelRoof);

        const gHalfD = L.coopD * 0.46;
        const gKneeZ = gHalfD * 0.64;
        const gambrelWallPts = [[-gHalfD, -0.02], [-gKneeZ, kneeY - 0.01], [0, L.pitchH - 0.01], [gKneeZ, kneeY - 0.01], [gHalfD, -0.02]];
        const gWallGeo = makeBeveledExtrude(gambrelWallPts, 0.068, 0.012, { axis: 'x', cornerRadius: 0.01 });
        for (const sgn of [-1, 1]) {
            const gw = makeMesh(`coop_gambrel_gable_${sgn > 0 ? 'l' : 'r'}`, gWallGeo, matSiding);
            gw.position.set(L.coopX + sgn * (L.coopW * 0.445), roofBaseY, L.coopZ);
            animGroup.add(gw);
        }
        gWallGeo.dispose();

        const ridgeCap = makeMesh(
            'coop_gambrel_ridge',
            bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.05, 0.072, 0.09, 0.016, 2, 2.5)),
            matTrim
        );
        ridgeCap.position.set(L.coopX, roofBaseY + L.pitchH + 0.02, L.coopZ);
        animGroup.add(ridgeCap);

        // Wrought-Iron Rooster Weathervane on Gambrel Ridge
        const vaneBaseY = roofBaseY + L.pitchH + 0.04;
        makeStrutBetween('vane_mast', [L.coopX, vaneBaseY, L.coopZ], [L.coopX, vaneBaseY + 0.24, L.coopZ], 0.011, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('vane_arrow', [L.coopX - 0.12, vaneBaseY + 0.16, L.coopZ], [L.coopX + 0.12, vaneBaseY + 0.16, L.coopZ], 0.008, matBrass, { parent: animGroup, embed: 0.01 });
        const roosterPts = [[-0.07, 0.0], [-0.09, 0.06], [-0.04, 0.07], [-0.01, 0.04], [0.03, 0.09], [0.07, 0.10], [0.08, 0.06], [0.05, 0.02], [0.01, -0.01], [-0.04, -0.01]];
        const roosterVane = markNamedPart(makeMesh(
            'coop_rooster_vane',
            makeBeveledExtrude(roosterPts, 0.016, 0.004, { axis: 'z', cornerRadius: 0.005 }),
            matIron
        ));
        roosterVane.position.set(L.coopX, vaneBaseY + 0.18, L.coopZ);
        animGroup.add(roosterVane);
        roofTopY = vaneBaseY + 0.28;
    }

    // 5. Front Facade (+Z): Pop-Hole Door, Slatted Ramp, Window & Painted Farm Sign
    const frontWallZ = L.coopZ + L.coopD * 0.5;
    const doorX = L.coopX - L.coopW * 0.16;
    const doorH = Math.min(0.36, L.wallH * 0.60);
    const doorW = 0.28;
    const doorY = wallBaseY + doorH * 0.5 + 0.02;

    const popFrame = markNamedPart(makeMesh(
        'coop_pop_door_frame',
        makeRecessedPanel(doorW, doorH, 0.09, 0.036, 0.058, 0.008),
        matTrim
    ));
    popFrame.position.set(doorX, doorY, frontWallZ + 0.024);
    animGroup.add(popFrame);

    const popInterior = makeMesh('coop_pop_interior', makeRoundedBox(doorW - 0.08, doorH - 0.08, 0.02, 0.005, 1, 2.5), matDarkWood);
    popInterior.position.set(doorX, doorY, frontWallZ + 0.020);
    animGroup.add(popInterior);

    const slidingHatch = makeMesh('coop_sliding_hatch', makeRoundedBox(doorW - 0.07, doorH * 0.58, 0.024, 0.006, 1, 2.5), matTimber);
    slidingHatch.position.set(doorX, doorY + doorH * 0.30, frontWallZ + 0.068);
    animGroup.add(slidingHatch);

    // Slatted Timber Chicken Ramp descending from Pop-Hole to Yard
    const rampTop = [doorX, floorY + L.floorH - 0.01, frontWallZ + 0.02];
    const rampBot = [doorX, L.yardY + 0.012, frontWallZ + 0.44];
    const rampDx = rampBot[2] - rampTop[2];
    const rampDy = rampTop[1] - rampBot[1];
    const rampLen = Math.hypot(rampDx, rampDy);
    const rampPitch = Math.atan2(rampDy, rampDx);

    const rampBoard = markNamedPart(makeMesh(
        'coop_chicken_ramp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.036, rampLen + 0.04, 0.008, 2, 2.5)),
        matTimber
    ));
    rampBoard.position.set(doorX, (rampTop[1] + rampBot[1]) * 0.5, (rampTop[2] + rampBot[2]) * 0.5);
    rampBoard.rotation.x = rampPitch;
    animGroup.add(rampBoard);

    const cleatGeo = makeRoundedBox(0.21, 0.022, 0.024, 0.005, 1, 2.5);
    for (let ci = 0; ci < 5; ci++) {
        const u = 0.16 + (ci / 4) * 0.68;
        const cleat = makeMesh(`coop_ramp_cleat_${ci + 1}`, cleatGeo, matDarkWood);
        const cy = rampTop[1] + (rampBot[1] - rampTop[1]) * u + Math.cos(rampPitch) * 0.022;
        const cz = rampTop[2] + (rampBot[2] - rampTop[2]) * u + Math.sin(rampPitch) * 0.022;
        cleat.position.set(doorX, cy, cz);
        cleat.rotation.x = rampPitch;
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    // Front & Left Recessed Windows with Warm Night Glow
    const winW = 0.28, winH = 0.28;
    const winY = wallBaseY + L.wallH * 0.58;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const winFrameGeo = makeRecessedPanel(winW, winH, 0.08, 0.032, 0.046, 0.008);
    const winGlassGeo = makeRoundedBox(winW - 0.072, winH - 0.072, 0.018, 0.004, 1, 2.6);
    const winSillGeo = makeRoundedBox(winW + 0.06, 0.036, 0.095, 0.008, 1, 2.5);
    const mullionVGeo = makeRoundedBox(0.020, winH - 0.07, 0.018, 0.004, 1, 2.5);
    const mullionHGeo = makeRoundedBox(winW - 0.07, 0.020, 0.016, 0.004, 1, 2.5);

    const winPlacements = [
        { tag: 'front', x: L.coopX + L.coopW * 0.22, z: L.coopZ + L.coopD * 0.5 * taperWin + 0.024, ry: 0 },
        { tag: 'left', x: L.coopX - L.coopW * 0.5 * taperWin - 0.024, z: L.coopZ + 0.04, ry: -Math.PI * 0.5 }
    ];
    for (const wp of winPlacements) {
        const nx = Math.sin(wp.ry), nz = Math.cos(wp.ry);
        const wf = makeMesh(`coop_win_frame_${wp.tag}`, winFrameGeo, matTrim);
        wf.position.set(wp.x, winY, wp.z);
        wf.rotation.y = wp.ry;
        const wg = makeMesh(`coop_win_glass_${wp.tag}`, winGlassGeo, matGlow, false);
        wg.position.set(wp.x + nx * 0.012, winY, wp.z + nz * 0.012);
        wg.rotation.y = wp.ry;
        const mv = makeMesh(`coop_win_mullion_v_${wp.tag}`, mullionVGeo, matTrim);
        mv.position.set(wp.x + nx * 0.026, winY, wp.z + nz * 0.026);
        mv.rotation.y = wp.ry;
        const mh = makeMesh(`coop_win_mullion_h_${wp.tag}`, mullionHGeo, matTrim);
        mh.position.set(wp.x + nx * 0.034, winY, wp.z + nz * 0.034);
        mh.rotation.y = wp.ry;
        const ws = makeMesh(`coop_win_sill_${wp.tag}`, winSillGeo, matTimber);
        ws.position.set(wp.x + nx * 0.024, winY - winH * 0.5 - 0.012, wp.z + nz * 0.024);
        ws.rotation.y = wp.ry;
        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose();

    // Mini Planter Box under Left Window (Hero Asymmetric Detail)
    const planterX = L.coopX - L.coopW * 0.5 - 0.065;
    const planterBox = makeMesh('coop_left_planter', makeRoundedBox(0.11, 0.095, 0.34, 0.014, 2, 2.5), matTimber);
    planterBox.position.set(planterX, winY - winH * 0.5 - 0.075, L.coopZ + 0.04);
    animGroup.add(planterBox);
    const shrubGeo = makeSmoothBlob(0.055, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.9, scaleY: 1.0, scaleZ: 1.2 });
    for (const [si, dz] of [[1, -0.07], [2, 0.07]]) {
        const sh = makeMesh(`coop_planter_shrub_${si}`, shrubGeo, matGrass);
        sh.position.set(planterX, winY - winH * 0.5 - 0.015, L.coopZ + 0.04 + dz);
        animGroup.add(sh);
    }
    shrubGeo.dispose();

    // Front Painted Farm Sign Plaque + 512px Canvas Decal
    const signPlaque = markNamedPart(makeMesh(
        'coop_front_sign_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.19, 0.036, 0.008, 2, 2.5)),
        matDarkWood
    ));
    signPlaque.position.set(L.coopX + L.coopW * 0.22, wallBaseY + L.wallH - 0.03, frontWallZ + 0.028);
    animGroup.add(signPlaque);
    mountSurfaceDecal('coop_fresh_eggs_decal', signPlaque, signDecalMat, [0.34, 0.165], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Back Facade (-Z): External Egg Nesting Box, Braces, Hinges, Straw & Vinyl Eggs
    const nestW = Math.min(0.56, L.coopW * 0.64);
    const nestH = 0.28;
    const nestD = 0.24;
    const nestZ = L.coopZ - L.coopD * 0.5 - nestD * 0.5 + 0.03;
    const nestY = wallBaseY + nestH * 0.5 + 0.04;

    const nestBox = markNamedPart(makeMesh(
        'coop_nest_box',
        makeRoundedBox(nestW, nestH, nestD, 0.022, 2, 2.5),
        matSiding
    ));
    nestBox.position.set(L.coopX, nestY, nestZ);
    animGroup.add(nestBox);

    const nestLid = markNamedPart(makeMesh(
        'coop_nest_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(nestW + 0.06, 0.042, nestD + 0.06, 0.012, 2, 2.5)),
        matRoof
    ));
    nestLid.position.set(L.coopX, nestY + nestH * 0.5 + 0.016, nestZ - 0.01);
    nestLid.rotation.x = -0.22;
    animGroup.add(nestLid);

    for (const sgn of [-1, 1]) {
        const bx = L.coopX + sgn * (nestW * 0.36);
        makeStrutBetween(
            `nest_knee_brace_${sgn > 0 ? 'l' : 'r'}`,
            [bx, L.yardY + 0.16, L.coopZ - L.coopD * 0.45],
            [bx, nestY - nestH * 0.46, nestZ - nestD * 0.22],
            0.022, matDarkWood, { parent: animGroup, embed: 0.025 }
        );
        const hinge = makeMesh(`nest_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036, 0.018, 0.075, 0.004, 1, 2.6), matIron);
        hinge.position.set(bx, nestY + nestH * 0.5 + 0.044, nestZ + nestD * 0.25);
        hinge.rotation.x = -0.22;
        animGroup.add(hinge);
    }

    const nestLatch = makeMesh('nest_brass_latch', makeRoundedBox(0.048, 0.065, 0.028, 0.006, 1, 2.6), matBrass);
    nestLatch.position.set(L.coopX, nestY + nestH * 0.34, nestZ - nestD * 0.5 - 0.008);
    animGroup.add(nestLatch);

    // Side Egg Cubby Tray on Nesting Box (+X side) with Straw & 3 Vinyl Eggs
    const cubbyX = L.coopX + nestW * 0.5 + 0.04;
    const strawNest = makeMesh('coop_straw_nest', makeSmoothBlob(0.075, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.15 }), matStraw);
    strawNest.position.set(cubbyX, nestY - 0.02, nestZ);
    animGroup.add(strawNest);

    const rEgg = 0.024;
    const eggGeo = makeSmoothBlob(rEgg, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.88, scaleY: 1.24, scaleZ: 0.88 });
    for (const [ei, ex, ez, rz] of [[1, 0.0, -0.022, 0.18], [2, 0.022, 0.018, -0.24], [3, -0.018, 0.024, 0.12]]) {
        const egg = makeMesh(`coop_vinyl_egg_${ei}`, eggGeo, matEgg);
        egg.position.set(cubbyX + ex, nestY + 0.022, nestZ + ez);
        egg.rotation.z = rz;
        animGroup.add(egg);
    }
    eggGeo.dispose();

    // Rear Upper Louver Vent (Back-3/4 Polish)
    const rearVent = makeMesh('coop_rear_vent', makeRecessedPanel(0.32, 0.14, 0.065, 0.026, 0.036, 0.006), matTrim);
    rearVent.position.set(L.coopX, wallBaseY + L.wallH * 0.78, L.coopZ - L.coopD * 0.5 - 0.016);
    rearVent.rotation.y = Math.PI;
    animGroup.add(rearVent);

    // 7. Optional Chicken Run Enclosure, Feeder, Waterer, Hay Bale & Barn Lantern
    if (hasRunAndLantern) {
        const runMinX = L.coopX + L.coopW * 0.5 - 0.02;
        const runMaxX = 0.84;
        const runMinZ = L.coopZ - L.coopD * 0.42;
        const runMaxZ = 0.78;
        const fenceH = 0.56;

        const postCoords = [
            [runMaxX, runMinZ],
            [runMaxX, (runMinZ + runMaxZ) * 0.5],
            [runMaxX, runMaxZ],
            [(runMinX + runMaxX) * 0.5, runMaxZ],
            [runMinX, runMaxZ]
        ];
        const fPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, fenceH + 0.04, 0.064, 0.012, 1, 2.6));
        for (const [pi, [px, pz]] of postCoords.entries()) {
            const fp = makeMesh(`run_fence_post_${pi + 1}`, fPostGeo, matTimber);
            fp.position.set(px, L.yardY + fenceH * 0.5 - 0.01, pz);
            animGroup.add(fp);
        }
        fPostGeo.dispose();

        const runSegments = [
            [[runMinX, runMinZ], [runMaxX, runMinZ]],
            [[runMaxX, runMinZ], [runMaxX, runMaxZ]],
            [[runMaxX, runMaxZ], [runMinX, runMaxZ]],
            [[runMinX, runMaxZ], [runMinX, frontWallZ - 0.02]]
        ];
        for (const [si, [pA, pB]] of runSegments.entries()) {
            const topRailY = L.yardY + fenceH - 0.05;
            const botRailY = L.yardY + 0.09;
            makeStrutBetween(`run_rail_top_${si + 1}`, [pA[0], topRailY, pA[1]], [pB[0], topRailY, pB[1]], 0.022, matTimber, { parent: animGroup, embed: 0.018 });
            makeStrutBetween(`run_rail_bot_${si + 1}`, [pA[0], botRailY, pA[1]], [pB[0], botRailY, pB[1]], 0.020, matTimber, { parent: animGroup, embed: 0.018 });
            const segLen = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]);
            const bars = Math.max(2, Math.floor(segLen / 0.22));
            for (let bi = 1; bi <= bars; bi++) {
                const u = bi / (bars + 1);
                const bx = pA[0] + (pB[0] - pA[0]) * u;
                const bz = pA[1] + (pB[1] - pA[1]) * u;
                makeStrutBetween(`run_wire_${si + 1}_${bi}`, [bx, botRailY, bz], [bx, topRailY, bz], 0.008, matIron, { parent: animGroup, embed: 0.012 });
            }
        }

        // Wooden Feed Trough with Grain Mound
        const troughX = (runMinX + runMaxX) * 0.5 + 0.04;
        const troughZ = 0.36;
        const trough = markNamedPart(makeMesh(
            'run_feed_trough',
            makeRecessedPanel(0.18, 0.11, 0.38, 0.024, 0.068, 0.008, { upAxis: '+y' }),
            matTimber
        ));
        trough.position.set(troughX, L.yardY + 0.052, troughZ);
        animGroup.add(trough);
        const grainMound = makeMesh('run_feed_grain', makeSmoothBlob(0.068, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.9, scaleY: 0.45, scaleZ: 2.1 }), matStraw);
        grainMound.position.set(troughX, L.yardY + 0.082, troughZ);
        animGroup.add(grainMound);

        // Poultry Waterer Fount (Watertight Lathe Profile)
        const fountPairs = [
            [0, 0], [0.095, 0], [0.10, 0.022], [0.088, 0.036], [0.068, 0.036],
            [0.068, 0.155], [0.052, 0.188], [0.020, 0.205], [0, 0.212]
        ];
        const fountBase = markNamedPart(makeMesh('run_water_fount', makeLatheProfile(fountPairs, 16), matFount));
        fountBase.position.set(troughX + 0.02, L.yardY - 0.004, -0.14);
        animGroup.add(fountBase);
        const fountRing = makeMesh('run_water_cap', makeRoundedBox(0.044, 0.028, 0.044, 0.008, 1, 2.5), matBrass);
        fountRing.position.set(troughX + 0.02, L.yardY + 0.214, -0.14);
        animGroup.add(fountRing);

        // Golden Straw Hay Bale with Twin Twine Straps
        const baleX = -0.62;
        const baleZ = 0.54;
        const hayBale = markNamedPart(makeMesh('farm_hay_bale', makeRoundedBox(0.36, 0.22, 0.26, 0.035, 2, 2.4), matStraw));
        hayBale.position.set(baleX, L.yardY + 0.106, baleZ);
        hayBale.rotation.y = 0.24 + (rand() - 0.5) * 0.08;
        animGroup.add(hayBale);
        for (const dx of [-0.09, 0.09]) {
            const twine = makeMesh(`hay_twine_${dx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018, 0.232, 0.272, 0.006, 1, 2.5), matDarkWood);
            twine.position.set(baleX + Math.cos(hayBale.rotation.y) * dx, L.yardY + 0.106, baleZ - Math.sin(hayBale.rotation.y) * dx);
            twine.rotation.y = hayBale.rotation.y;
            animGroup.add(twine);
        }

        // Hero Asymmetric Barn Lantern Post at Front-Right Run Corner
        const postX = runMaxX;
        const postZ = runMaxZ;
        const lanternTopY = L.yardY + 1.18;
        makeStrutBetween('lantern_post_shaft', [postX, L.yardY + fenceH - 0.04, postZ], [postX, lanternTopY, postZ], 0.028, matDarkWood, { parent: animGroup, embed: 0.03 });
        makeStrutBetween('lantern_bracket_arm', [postX, lanternTopY - 0.04, postZ], [postX - 0.18, lanternTopY - 0.04, postZ], 0.014, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_hook_drop', [postX - 0.18, lanternTopY - 0.04, postZ], [postX - 0.18, lanternTopY - 0.14, postZ], 0.009, matIron, { parent: animGroup, embed: 0.012 });

        const lanternX = postX - 0.18;
        const lanternY = lanternTopY - 0.22;
        const lanternCap = makeMesh('barn_lantern_cap', makeLatheProfile([[0, 0], [0.075, 0], [0.055, 0.035], [0.02, 0.06], [0, 0.068]], 10), matIron);
        lanternCap.position.set(lanternX, lanternY + 0.048, postZ);
        const lanternCore = markNamedPart(makeMesh('barn_lantern_glow', makeRoundedBox(0.082, 0.105, 0.082, 0.022, 2, 2.4), matGlow, false));
        lanternCore.position.set(lanternX, lanternY, postZ);
        const lanternBase = makeMesh('barn_lantern_base', makeRoundedBox(0.11, 0.028, 0.11, 0.008, 1, 2.5), matIron);
        lanternBase.position.set(lanternX, lanternY - 0.062, postZ);
        animGroup.add(lanternCap, lanternCore, lanternBase);
    }

    // 8. Ground Scatter: Stepping Stones & Plump Vinyl Grass Tufts (Strictly Clamped <= +-0.88m)
    const stepGeo = makeRoundedBox(0.24, 0.036, 0.18, 0.016, 2, 2.3);
    for (const [si, sx, sz, ry] of [[1, doorX, 0.78, 0.08], [2, doorX - 0.12, 0.56, -0.14]]) {
        const st = makeMesh(`farm_stepping_stone_${si}`, stepGeo, matStone);
        st.position.set(sx, L.yardY + 0.008, sz);
        st.rotation.y = ry;
        animGroup.add(st);
    }
    stepGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.095, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.1 });
    const tuftCoords = [
        [-0.80, -0.78],
        [-0.82, 0.76],
        [0.80, -0.78]
    ];
    for (const [ti, [tx, tz]] of tuftCoords.entries()) {
        const tf = makeMesh(`farm_grass_tuft_${ti + 1}`, tuftGeo, matGrass);
        tf.position.set(tx, L.tileH + 0.045, tz);
        tf.rotation.y = (rand() - 0.5) * 1.2;
        animGroup.add(tf);
    }
    tuftGeo.dispose();

    // 9. Mandatory Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, L.yardY, 0.84], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.coopX, roofTopY + 0.02, L.coopZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.coopX + L.coopW * 0.22, wallBaseY + L.wallH * 0.58, frontWallZ + 0.08], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_farm_tile_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.tileH * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.tileH * 0.5, L.tileD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_coop_house',
        type: 'box',
        parentNode: animGroup,
        center: [L.coopX, L.yardY + (roofTopY - L.yardY) * 0.5, L.coopZ],
        halfExtents: [L.roofW * 0.5, (roofTopY - L.yardY) * 0.5, L.roofD * 0.5],
        layer: 'architecture'
    });
    if (hasRunAndLantern) {
        addCollider({
            name: 'col_chicken_run',
            type: 'box',
            parentNode: animGroup,
            center: [0.56, L.yardY + 0.28, 0.16],
            halfExtents: [0.30, 0.28, 0.64],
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
        alignMode: 'locked',
        rigMetrics: {}
    });
}