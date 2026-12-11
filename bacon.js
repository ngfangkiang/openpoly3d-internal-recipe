// Asset: bacon | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center
export const meta = {
    id: 'bacon',
    name: 'Sizzling Bacon Strips',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['bacon', 'breakfast', 'food', 'meat', 'skillet', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        cookStyle: { type: 'select', group: 'style', default: 'classic_crispy', options: ['classic_crispy', 'maple_glazed', 'smoky_pepper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        platterType: { type: 'select', group: 'structure', default: 'ceramic_plate', options: ['ceramic_plate', 'cast_iron_skillet', 'wood_board'] },
        stripCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Diner Bacon', values: { cookStyle: 'classic_crispy', accentColor: '', platterType: 'ceramic_plate', stripCount: 3, hasGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snack Board Duo', values: { cookStyle: 'classic_crispy', accentColor: '', platterType: 'wood_board', stripCount: 2, hasGarnish: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Maple Skillet', values: { cookStyle: 'maple_glazed', accentColor: '#D4A24C', platterType: 'cast_iron_skillet', stripCount: 4, hasGarnish: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Sizzling Hearth Skillet', values: { cookStyle: 'smoky_pepper', accentColor: '#FF9E2C', platterType: 'cast_iron_skillet', stripCount: 3, hasGarnish: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Artisan Carving Board', values: { cookStyle: 'maple_glazed', accentColor: '#3B8C5A', platterType: 'wood_board', stripCount: 4, hasGarnish: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sunny_side_egg_skillet', 'buttermilk_pancake_stack', 'artisan_sourdough_toast', 'diner_coffee_mug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const cookStyle = pick(options.cookStyle, ['classic_crispy', 'maple_glazed', 'smoky_pepper'], 'classic_crispy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const platterType = pick(options.platterType, ['ceramic_plate', 'cast_iron_skillet', 'wood_board'], 'ceramic_plate');
    const stripCount = clampInt(options.stripCount, 2, 4, 3);
    const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ cookStyle, accentColor, platterType, stripCount, hasGarnish, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_crispy: { meat: '#A13A2A', fat: '#F7DBC0', char: '#4E1F16', trim: '#C93B4B', glow: '#FF9E2C', meatRough: 0.24 },
        maple_glazed: { meat: '#B84426', fat: '#FBE4C2', char: '#5B2512', trim: '#D4A24C', glow: '#FFB74D', meatRough: 0.14 },
        smoky_pepper: { meat: '#7E281C', fat: '#EED0B0', char: '#32140F', trim: '#D4A24C', glow: '#FF7043', meatRough: 0.30 }
    };
    const pal = PALETTES[cookStyle] || PALETTES.classic_crispy;
    const trimHex = resolveHex(accentColor, pal.trim);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlatter: 0.21 * S,
        plateH: 0.036 * S,
        dishFloorY: 0.014 * S,
        skilletWallH: 0.046 * S,
        handleLen: 0.14 * S,
        boardW: 0.42 * S,
        boardD: 0.30 * S,
        boardH: 0.024 * S,
        footH: 0.010 * S,
        stripLen: 0.245 * S,
        stripW: 0.054 * S,
        stripThick: 0.016 * S,
        waveAmp: 0.014 * S,
        rEgg: 0.058 * S,
        rYolk: 0.024 * S
    });

    const matMeat = makeMat('mat_bacon_meat', 'organic_skin', {
        color: pal.meat, roughness: pal.meatRough, metalness: 0.04,
        aoMode: 'warm', microKind: 'leather', normalScale: 0.35,
        clearcoat: cookStyle === 'maple_glazed' ? 0.55 : 0.20, clearcoatRoughness: 0.18
    });
    const matFat = makeMat('mat_bacon_fat', 'organic_skin', {
        color: pal.fat, roughness: 0.30, metalness: 0.02, aoMode: 'warm'
    });
    const matChar = makeMat('mat_bacon_char', 'secondary_trim', {
        color: pal.char, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
    });
    const matCeramic = makeMat('mat_platter_ceramic', 'primary_surface', {
        color: '#FFF6E8', roughness: 0.16, metalness: 0.04,
        clearcoat: 0.45, clearcoatRoughness: 0.14
    });
    const matIron = makeMat('mat_platter_iron', 'metal_hardware', {
        color: '#363C45', roughness: 0.78, metalness: 0.44, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matWood = makeMat('mat_platter_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_platter_wood_dark', 'wood_natural', {
        color: '#6E4726', roughness: 0.82, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_platter_rim', 'secondary_trim', {
        color: trimHex, roughness: 0.26, metalness: 0.18
    });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEggWhite = makeMat('mat_egg_white', 'organic_skin', {
        color: '#FFFDF6', roughness: 0.36, metalness: 0.01, aoMode: 'warm'
    });
    const matEggYolk = makeMat('mat_egg_yolk', 'organic_skin', {
        color: '#FFA726', roughness: 0.10, metalness: 0.04,
        clearcoat: 0.65, clearcoatRoughness: 0.08, aoMode: 'warm'
    });
    const matButter = makeMat('mat_butter_pat', 'organic_skin', {
        color: '#FFE082', roughness: 0.22, metalness: 0.02, aoMode: 'warm'
    });
    const matHerb = makeMat('mat_herb_green', 'cloth_accent', {
        color: '#4CA64C', roughness: 0.68, metalness: 0.0, aoMode: 'warm'
    });
    const matPepper = makeMat('mat_pepper_flake', 'stone_mineral', {
        color: '#2B2420', roughness: 0.88, metalness: 0.0
    });
    const matSizzle = makeMat('mat_sizzle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matStampDecal = makeCanvasDecal('mat_diner_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3A2318';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BE68';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.032;
        for (let k = -1; k <= 1; k++) {
            const by = cy - h * 0.06 + k * h * 0.075;
            ctx.beginPath();
            ctx.moveTo(cx - w * 0.20, by);
            ctx.quadraticCurveTo(cx - w * 0.07, by - h * 0.04, cx, by);
            ctx.quadraticCurveTo(cx + w * 0.07, by + h * 0.04, cx + w * 0.20, by);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRIME', cx, cy + h * 0.22, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.cookStyle] || PALETTES.classic_crispy;
        const tHex = rHex(applied.accentColor, p.trim);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bacon_meat) {
            matByName.mat_bacon_meat.color.set(p.meat);
            setBasePbr(matByName.mat_bacon_meat, { roughness: p.meatRough });
        }
        if (matByName.mat_bacon_fat) matByName.mat_bacon_fat.color.set(p.fat);
        if (matByName.mat_bacon_char) matByName.mat_bacon_char.color.set(p.char);
        if (matByName.mat_platter_rim) matByName.mat_platter_rim.color.set(tHex);
        if (matByName.mat_sizzle_glow) {
            matByName.mat_sizzle_glow.color.set(gHex);
            setDayEmissive(matByName.mat_sizzle_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_sizzle_glow, gHex, 1.35);
        }
    });

    let dishBaseY = L.dishFloorY;
    let badgeHost = null;

    if (platterType === 'ceramic_plate') {
        const plateGeo = makeLatheProfile([
            [0, 0],
            [L.rPlatter * 0.56, 0],
            [L.rPlatter * 0.62, 0.009 * S],
            [L.rPlatter * 0.96, L.plateH * 0.72],
            [L.rPlatter, L.plateH * 0.92],
            [L.rPlatter * 0.96, L.plateH],
            [L.rPlatter * 0.86, L.plateH],
            [L.rPlatter * 0.64, L.dishFloorY],
            [0, L.dishFloorY]
        ], 28);
        animGroup.add(markNamedPart(makeMesh('platter_ceramic_dish', plateGeo, matCeramic)));
        plateGeo.dispose();

        const rimBandGeo = makeLatheProfile([
            [L.rPlatter * 0.87, L.plateH - 0.002 * S],
            [L.rPlatter * 0.95, L.plateH - 0.002 * S],
            [L.rPlatter * 0.95, L.plateH + 0.0045 * S],
            [L.rPlatter * 0.87, L.plateH + 0.0045 * S]
        ], 28);
        animGroup.add(makeMesh('platter_rim_stripe', rimBandGeo, matTrim));
        rimBandGeo.dispose();

        const footAccentGeo = makeLatheProfile([
            [L.rPlatter * 0.52, 0.001 * S],
            [L.rPlatter * 0.59, 0.001 * S],
            [L.rPlatter * 0.60, 0.006 * S],
            [L.rPlatter * 0.52, 0.006 * S]
        ], 24);
        animGroup.add(makeMesh('platter_foot_ring', footAccentGeo, matTrim));
        footAccentGeo.dispose();

        const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.022 * S, 0.008 * S], [0.019 * S, 0.0095 * S], [0, 0.0095 * S]
        ], 16));
        badgeHost = makeMesh('platter_rim_badge', badgeGeo, matBrass);
        badgeHost.position.set(0, L.plateH - 0.002 * S, L.rPlatter * 0.91);
        animGroup.add(badgeHost);
        badgeGeo.dispose();
        dishBaseY = L.dishFloorY;
    } else if (platterType === 'cast_iron_skillet') {
        const skilletGeo = makeLatheProfile([
            [0, 0],
            [L.rPlatter * 0.80, 0],
            [L.rPlatter * 0.86, 0.010 * S],
            [L.rPlatter * 0.96, L.skilletWallH],
            [L.rPlatter * 0.88, L.skilletWallH],
            [L.rPlatter * 0.78, L.dishFloorY],
            [0, L.dishFloorY]
        ], 28);
        animGroup.add(markNamedPart(makeMesh('platter_iron_skillet', skilletGeo, matIron)));
        skilletGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleLen, 0.016 * S, 0.044 * S, 0.006 * S, 2, 2.4));
        const handleMesh = markNamedPart(makeMesh('skillet_main_handle', handleGeo, matIron));
        handleMesh.position.set(-(L.rPlatter * 0.88 + L.handleLen * 0.42), L.skilletWallH * 0.86, 0);
        handleMesh.rotation.z = -0.14;
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.056 * S, 0.005 * S, 2, 2.3));
        const collarMesh = makeMesh('skillet_handle_collar', collarGeo, matBrass);
        collarMesh.position.set(-L.rPlatter * 0.90, L.skilletWallH * 0.78, 0);
        animGroup.add(collarMesh);
        collarGeo.dispose();

        const helperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.014 * S, 0.064 * S, 0.005 * S, 2, 2.4));
        const helperMesh = makeMesh('skillet_helper_tab', helperGeo, matIron);
        helperMesh.position.set(L.rPlatter * 0.96, L.skilletWallH * 0.80, 0);
        animGroup.add(helperMesh);
        helperGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
        const ringMesh = makeMesh('skillet_hang_ring', ringGeo, matBrass);
        ringMesh.position.set(-(L.rPlatter * 0.88 + L.handleLen * 0.90), L.skilletWallH * 0.94, 0);
        ringMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(ringMesh);
        ringGeo.dispose();

        for (const sgn of [-1, 1]) {
            const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.3));
            const spout = makeMesh(`skillet_pour_spout_${sgn > 0 ? 'f' : 'b'}`, spoutGeo, matIron);
            spout.position.set(0, L.skilletWallH * 0.86, sgn * L.rPlatter * 0.93);
            animGroup.add(spout);
            spoutGeo.dispose();
        }

        const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.007 * S], [0.015 * S, 0.0085 * S], [0, 0.0085 * S]
        ], 16));
        badgeHost = makeMesh('skillet_handle_badge', badgeGeo, matBrass);
        badgeHost.position.set(-(L.rPlatter * 0.88 + L.handleLen * 0.44), L.skilletWallH * 0.95, 0);
        animGroup.add(badgeHost);
        badgeGeo.dispose();
        dishBaseY = L.dishFloorY;
    } else {
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.footH + 0.004 * S, L.boardD * 0.82, 0.004 * S, 1, 2.2));
        for (const [tag, fx] of [['l', -L.boardW * 0.34], ['r', L.boardW * 0.34]]) {
            const foot = makeMesh(`platter_board_foot_${tag}`, footGeo, matWoodDark);
            foot.position.set(fx, (L.footH + 0.004 * S) * 0.5, 0);
            animGroup.add(foot);
        }
        footGeo.dispose();

        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, 2, 2.35));
        const boardMesh = markNamedPart(makeMesh('platter_wood_board', boardGeo, matWood));
        boardMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        const grooveGeo = makeRecessedPanel(L.boardW * 0.90, 0.009 * S, L.boardD * 0.86, 0.018 * S, 0.0045 * S, 0.002 * S, { upAxis: '+y' });
        const grooveMesh = makeMesh('platter_board_rim_frame', grooveGeo, matWoodDark);
        grooveMesh.position.set(0, L.footH + L.boardH + 0.0005 * S, 0);
        animGroup.add(grooveMesh);
        grooveGeo.dispose();

        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.boardH * 0.78, 0.072 * S, 0.008 * S, 2, 2.4));
        const tabMesh = markNamedPart(makeMesh('platter_board_handle', tabGeo, matWood));
        tabMesh.position.set(-(L.boardW * 0.5 + 0.032 * S), L.footH + L.boardH * 0.5, 0);
        animGroup.add(tabMesh);
        tabGeo.dispose();

        const eyeletGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 14);
        const eyelet = makeMesh('platter_board_eyelet', eyeletGeo, matBrass);
        eyelet.position.set(-(L.boardW * 0.5 + 0.068 * S), L.footH + L.boardH * 0.5, 0);
        eyelet.rotation.x = Math.PI * 0.5;
        animGroup.add(eyelet);
        eyeletGeo.dispose();

        const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.019 * S, 0], [0.019 * S, 0.007 * S], [0.016 * S, 0.0085 * S], [0, 0.0085 * S]
        ], 16));
        badgeHost = makeMesh('platter_board_badge', badgeGeo, matBrass);
        badgeHost.position.set(-(L.boardW * 0.5 + 0.030 * S), L.footH + L.boardH * 0.86, 0);
        animGroup.add(badgeHost);
        badgeGeo.dispose();
        dishBaseY = L.footH + L.boardH;
    }

    if (badgeHost) {
        const decSize = (platterType === 'ceramic_plate' ? 0.032 : 0.027) * S;
        mountSurfaceDecal('platter_diner_stamp_decal', badgeHost, matStampDecal, [decSize, decSize], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    const meatProfile = [];
    const rSeg = 12;
    for (let k = 0; k < rSeg; k++) {
        const a = (k / rSeg) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * 0.5;
        const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 0.78) * 0.5;
        meatProfile.push([sx, sy]);
    }

    const stripSpreadX = hasGarnish ? -0.034 * S : 0.0;
    const spacingX = (stripCount === 2 ? 0.068 : stripCount === 3 ? 0.056 : 0.048) * S;

    for (let i = 0; i < stripCount; i++) {
        const idxNorm = stripCount > 1 ? (i / (stripCount - 1)) - 0.5 : 0;
        const baseX = stripSpreadX + idxNorm * spacingX * (stripCount - 1);
        const stackLift = (i === stripCount - 1 && stripCount >= 3) ? 0.013 * S : (i % 2) * 0.005 * S;
        const stripBaseY = dishBaseY + L.stripThick * 0.34 + stackLift;
        const phase = i * 1.35 + (rand() - 0.5) * 0.35;
        const yaw = idxNorm * 0.24 + (rand() - 0.5) * 0.08;
        const lenScale = 0.94 + (i % 2) * 0.08;
        const curLen = L.stripLen * lenScale;
        const zShift = (i % 2 === 0 ? -0.008 : 0.010) * S;

        const stripGroup = new THREE.Group();
        stripGroup.name = `bacon_strip_group_${i + 1}`;
        stripGroup.position.set(baseX, 0, zShift);
        stripGroup.rotation.y = yaw;
        animGroup.add(stripGroup);

        const meatPts = [];
        const fatPtsA = [];
        const fatPtsB = [];
        const crustPtsL = [];
        const crustPtsR = [];
        const samples = 15;

        for (let s = 0; s < samples; s++) {
            const t = s / (samples - 1);
            const z = (t - 0.5) * curLen;
            const waveY = L.waveAmp * (0.5 + 0.5 * Math.sin(t * Math.PI * 3.0 + phase));
            const waveX = 0.009 * S * Math.sin(t * Math.PI * 2.0 + phase * 0.65);
            const y = stripBaseY + waveY;
            const endTaper = 0.78 + 0.22 * Math.sin(t * Math.PI);

            meatPts.push([waveX, y, z]);
            const fatOffA = (-0.20 + 0.05 * Math.sin(t * Math.PI * 4.0)) * L.stripW * endTaper;
            const fatOffB = (0.18 + 0.05 * Math.cos(t * Math.PI * 3.5)) * L.stripW * endTaper;
            const fatY = y + L.stripThick * 0.52;
            fatPtsA.push([waveX + fatOffA, fatY, z]);
            fatPtsB.push([waveX + fatOffB, fatY, z]);

            const edgeOff = L.stripW * 0.46 * endTaper;
            crustPtsL.push([waveX - edgeOff, y + 0.001 * S, z]);
            crustPtsR.push([waveX + edgeOff, y + 0.001 * S, z]);
        }

        const stations = [
            { t: 0.0, profile: meatProfile, scaleX: L.stripW * 0.76, scaleY: L.stripThick * 0.84 },
            { t: 0.14, profile: meatProfile, scaleX: L.stripW * 0.96, scaleY: L.stripThick },
            { t: 0.50, profile: meatProfile, scaleX: L.stripW * 1.02, scaleY: L.stripThick * 1.04 },
            { t: 0.86, profile: meatProfile, scaleX: L.stripW * 0.94, scaleY: L.stripThick },
            { t: 1.0, profile: meatProfile, scaleX: L.stripW * 0.74, scaleY: L.stripThick * 0.82 }
        ];
        const meatGeo = makeLoftSurface(meatPts, stations, {
            tubularSeg: 18, radialSeg: rSeg,
            normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        stripGroup.add(markNamedPart(makeMesh(`bacon_strip_${i + 1}_meat`, meatGeo, matMeat)));
        meatGeo.dispose();

        const fatGeoA = makeTaperedTube(fatPtsA, [0.0045 * S, 0.0072 * S, 0.0068 * S, 0.0042 * S], 16, 6, {
            profile: 'strap', aspect: 0.58, normalHint: [0, 1, 0]
        });
        stripGroup.add(makeMesh(`bacon_strip_${i + 1}_fat_1`, fatGeoA, matFat));
        fatGeoA.dispose();

        const fatGeoB = makeTaperedTube(fatPtsB, [0.0040 * S, 0.0065 * S, 0.0070 * S, 0.0040 * S], 16, 6, {
            profile: 'strap', aspect: 0.58, normalHint: [0, 1, 0]
        });
        stripGroup.add(makeMesh(`bacon_strip_${i + 1}_fat_2`, fatGeoB, matFat));
        fatGeoB.dispose();

        const crustGeoL = makeTaperedTube(crustPtsL, [0.0038 * S, 0.0056 * S, 0.0054 * S, 0.0036 * S], 14, 5, {
            profile: 'round'
        });
        stripGroup.add(makeMesh(`bacon_strip_${i + 1}_crust_l`, crustGeoL, matChar));
        crustGeoL.dispose();

        const crustGeoR = makeTaperedTube(crustPtsR, [0.0038 * S, 0.0056 * S, 0.0054 * S, 0.0036 * S], 14, 5, {
            profile: 'round'
        });
        stripGroup.add(makeMesh(`bacon_strip_${i + 1}_crust_r`, crustGeoR, matChar));
        crustGeoR.dispose();
    }

    if (hasGarnish) {
        const eggX = 0.078 * S;
        const eggZ = 0.022 * S;
        const eggWhiteGeo = makeSmoothBlob(L.rEgg, {
            wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.6,
            scaleX: 1.05, scaleY: 0.19, scaleZ: 1.18, seed: 42
        });
        const eggWhite = markNamedPart(makeMesh('garnish_egg_white', eggWhiteGeo, matEggWhite));
        eggWhite.position.set(eggX, dishBaseY + 0.006 * S, eggZ);
        eggWhite.rotation.y = 0.32;
        animGroup.add(eggWhite);
        eggWhiteGeo.dispose();

        const yolkGeo = makeSmoothBlob(L.rYolk, {
            wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0,
            scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 7
        });
        const yolk = markNamedPart(makeMesh('garnish_egg_yolk', yolkGeo, matEggYolk));
        yolk.position.set(eggX + 0.006 * S, dishBaseY + 0.019 * S, eggZ - 0.006 * S);
        animGroup.add(yolk);
        yolkGeo.dispose();

        const butterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, 0.032 * S, 0.004 * S, 2, 2.4));
        const butter = markNamedPart(makeMesh('garnish_butter_pat', butterGeo, matButter));
        butter.position.set(0.072 * S, dishBaseY + 0.004 * S, -0.068 * S);
        butter.rotation.set(0.04, 0.42, -0.03);
        animGroup.add(butter);
        butterGeo.dispose();

        const leafGeo = makeSmoothBlob(0.018 * S, {
            wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.4,
            scaleX: 0.72, scaleY: 0.24, scaleZ: 1.38, seed: 19
        });
        for (const [li, lx, ly, lz, ry] of [
            [1, 0.048, 0.013, 0.068, 0.55],
            [2, 0.066, 0.013, 0.078, -0.42],
            [3, -0.018, 0.036, 0.016, 1.15]
        ]) {
            const leaf = makeMesh(`garnish_herb_leaf_${li}`, leafGeo, matHerb);
            leaf.position.set(lx * S, dishBaseY + ly * S, lz * S);
            leaf.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const pepGeo = makeFaceted(new THREE.IcosahedronGeometry(0.0045 * S, 0));
        for (const [pi, px, py, pz] of [
            [1, 0.076, 0.035, 0.012],
            [2, 0.088, 0.034, 0.022],
            [3, 0.056, 0.017, 0.038],
            [4, 0.070, 0.011, -0.064]
        ]) {
            const pep = makeMesh(`garnish_pepper_flake_${pi}`, pepGeo, matPepper);
            pep.position.set(px * S, dishBaseY + py * S, pz * S);
            pep.rotation.set(rand() * 3.1, rand() * 3.1, 0);
            animGroup.add(pep);
        }
        pepGeo.dispose();

        const dropGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (const [di, dx, dy, dz, ds] of [
            [1, -0.052, 0.028, 0.042, 0.95],
            [2, -0.010, 0.034, -0.036, 0.85],
            [3, 0.026, 0.026, -0.012, 0.80]
        ]) {
            const drop = makeMesh(`bacon_sizzle_droplet_${di}`, dropGeo, matSizzle, false);
            drop.position.set(dx * S, dishBaseY + dy * S, dz * S);
            drop.scale.set(ds, ds * 0.58, ds);
            animGroup.add(drop);
        }
        dropGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, dishBaseY + 0.042 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bacon_platter', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}