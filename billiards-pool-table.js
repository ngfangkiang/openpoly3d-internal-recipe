// Asset: billiards_pool_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Regulation-proportioned vinyl_chibi billiards table with 6 pockets, leather drop-nets,
// sliding ball-return drawer (prismatic_slide), brass diamond sights, score abacus, and optional racked balls & cues.

export const meta = {
    id: 'billiards_pool_table',
    name: 'Billiards Pool Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['recreation_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['pool_table', 'billiards', 'lounge', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_mahogany', options: ['emerald_mahogany', 'tournament_blue', 'burgundy_walnut', 'midnight_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 2.24, min: 1.90, max: 2.54, step: 0.16 },
        hasRackAndCues: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Mahogany Lounge', values: { colorway: 'emerald_mahogany', accentColor: '', tableLength: 2.24, hasRackAndCues: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 7ft Parlor Table', values: { colorway: 'burgundy_walnut', accentColor: '', tableLength: 1.90, hasRackAndCues: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 9ft Tournament Open', values: { colorway: 'tournament_blue', accentColor: '', tableLength: 2.54, hasRackAndCues: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Lounge Glow', values: { colorway: 'midnight_slate', accentColor: '#FF9E2C', tableLength: 2.24, hasRackAndCues: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Tournament Slate', values: { colorway: 'tournament_blue', accentColor: '#00E5FF', tableLength: 2.38, hasRackAndCues: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lounge_bar_stool', 'wall_cue_rack', 'billiards_pendant_lamp', 'vintage_jukebox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_mahogany', 'tournament_blue', 'burgundy_walnut', 'midnight_slate'], 'emerald_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.90, 2.54, 2.24);
    const hasRackAndCues = options.hasRackAndCues !== undefined ? Boolean(options.hasRackAndCues) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasRackAndCues, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_mahogany: { wood: '#6E3A24', woodDark: '#4D2616', felt: '#1E7A4C', cushion: '#196640', brass: '#D4A24C', iron: '#3A414A', leather: '#5A3620', glow: '#FF9E2C' },
        tournament_blue: { wood: '#5A3E2B', woodDark: '#3E2A1C', felt: '#1D62A8', cushion: '#164E88', brass: '#C8D2DC', iron: '#2F3640', leather: '#3D2B22', glow: '#00E5FF' },
        burgundy_walnut: { wood: '#7A4F2B', woodDark: '#52341C', felt: '#8C2736', cushion: '#6E1E2A', brass: '#D8A950', iron: '#3A3A40', leather: '#4B2E1E', glow: '#FF9E2C' },
        midnight_slate: { wood: '#343A46', woodDark: '#232830', felt: '#2B6E68', cushion: '#205752', brass: '#D4A24C', iron: '#22262E', leather: '#2A2524', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: tableLength * S,
        tableD: tableLength * 0.56 * S,
        feltY: 0.765 * S,
        railH: 0.044 * S,
        railTopY: 0.809 * S,
        railW: 0.115 * S,
        cushionW: 0.036 * S,
        cushionH: 0.032 * S,
        apronH: 0.22 * S,
        apronBotY: 0.545 * S,
        legH: 0.57 * S,
        legInsetX: 0.16 * S,
        legInsetZ: 0.14 * S,
        rPocket: 0.056 * S,
        drawerW: 0.48 * S,
        drawerH: 0.125 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        rBall: 0.0285 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const playW = L.tableW - L.railW * 2;
    const playD = L.tableD - L.railW * 2;
    const apronW = L.tableW - 0.10 * S;
    const apronD = L.tableD - 0.10 * S;
    const apronCenterY = L.apronBotY + L.apronH * 0.5;
    const halfW = L.tableW * 0.5;
    const halfD = L.tableD * 0.5;
    const halfPlayW = playW * 0.5;
    const halfPlayD = playD * 0.5;

    const matWood = makeMat('mat_pool_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.03 });
    const matWoodDark = makeMat('mat_pool_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.74, metalness: 0.03 });
    const matFelt = makeMat('mat_pool_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matCushion = makeMat('mat_pool_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_pool_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_pool_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matLeather = makeMat('mat_pool_leather', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket' });
    const matPocketVoid = makeMat('mat_pool_void', 'secondary_trim', { color: '#14171C', roughness: 0.92, metalness: 0.02 });
    const matCueMaple = makeMat('mat_cue_maple', 'wood_natural', { color: '#E0C294', roughness: 0.44, metalness: 0.02 });
    const matChalkBlue = makeMat('mat_chalk_blue', 'stone_mineral', { color: '#2F6FD6', roughness: 0.90, metalness: 0.01 });

    const matBallWhite = makeMat('mat_ball_white', 'primary_surface', { color: '#F6F3EB', roughness: 0.10, metalness: 0.05, clearcoat: 0.85, clearcoatRoughness: 0.08 });
    const matBallBlack = makeMat('mat_ball_black', 'primary_surface', { color: '#1C2026', roughness: 0.10, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.08 });
    const matBallRed = makeMat('mat_ball_red', 'primary_surface', { color: '#C93B4B', roughness: 0.10, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.08 });
    const matBallBlue = makeMat('mat_ball_blue', 'primary_surface', { color: '#2F6FD6', roughness: 0.10, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.08 });
    const matBallGold = makeMat('mat_ball_gold', 'primary_surface', { color: '#E8A838', roughness: 0.10, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.08 });
    const matBallGreen = makeMat('mat_ball_green', 'primary_surface', { color: '#2E8B57', roughness: 0.10, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.08 });

    const matGlow = makeMat('mat_pool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFeltDecal = makeCanvasDecal('decal_felt_lines', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 250, 235, 0.55)';
        ctx.lineWidth = 4;
        const headX = w * 0.25;
        ctx.beginPath();
        ctx.moveTo(headX, h * 0.06);
        ctx.lineTo(headX, h * 0.94);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(headX, h * 0.5, h * 0.16, Math.PI * 0.5, Math.PI * 1.5);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 250, 235, 0.80)';
        for (const sx of [w * 0.25, w * 0.50, w * 0.75]) {
            ctx.beginPath();
            ctx.arc(sx, h * 0.5, 6, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 256, roughness: 0.88, metalness: 0.01 });

    const matPlaqueDecal = makeCanvasDecal('decal_pool_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2D28B';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL BILLIARDS', w * 0.5, h * 0.42, w - 48);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. 1924 · TOURNAMENT', w * 0.5, h * 0.74, w - 48);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pool_wood) matByName.mat_pool_wood.color.set(p.wood);
        if (matByName.mat_pool_wood_dark) matByName.mat_pool_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pool_felt) matByName.mat_pool_felt.color.set(p.felt);
        if (matByName.mat_pool_cushion) matByName.mat_pool_cushion.color.set(p.cushion);
        if (matByName.mat_pool_brass) matByName.mat_pool_brass.color.set(p.brass);
        if (matByName.mat_pool_iron) matByName.mat_pool_iron.color.set(p.iron);
        if (matByName.mat_pool_leather) matByName.mat_pool_leather.color.set(p.leather);
        if (matByName.mat_pool_glow) {
            matByName.mat_pool_glow.color.set(g);
            setDayEmissive(matByName.mat_pool_glow, g, 0.15);
            setNightEmissive(matByName.mat_pool_glow, g, 1.45);
        }
    });

    // --- 1. Main Apron Core & Wainscoted Side/Rear Panels ---
    const apronCore = markNamedPart(makeMesh(
        'pool_apron_core',
        makeRoundedBox(apronW - 0.04 * S, L.apronH - 0.01 * S, apronD - 0.06 * S, 0.018 * S, 2, L.smooth),
        matWoodDark
    ));
    apronCore.position.set(0, apronCenterY, 0);
    animGroup.add(apronCore);

    const frontSideBayW = (apronW - L.drawerW - 0.14 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bayX = sgn * (L.drawerW * 0.5 + frontSideBayW * 0.5 + 0.03 * S);
        const frontBay = makeMesh(
            `apron_front_bay_${tag}`,
            makeRecessedPanel(frontSideBayW, L.apronH - 0.03 * S, 0.045 * S, 0.028 * S, 0.018 * S, 0.006 * S),
            matWood
        );
        frontBay.position.set(bayX, apronCenterY, apronD * 0.5 - 0.016 * S);
        animGroup.add(frontBay);

        const rearBay = makeMesh(
            `apron_rear_bay_${tag}`,
            makeRecessedPanel(apronW * 0.44, L.apronH - 0.03 * S, 0.045 * S, 0.028 * S, 0.018 * S, 0.006 * S),
            matWood
        );
        rearBay.rotation.y = Math.PI;
        rearBay.position.set(sgn * (apronW * 0.24), apronCenterY, -apronD * 0.5 + 0.016 * S);
        animGroup.add(rearBay);

        const endBay = makeMesh(
            `apron_end_bay_${tag}`,
            makeRecessedPanel(0.045 * S, L.apronH - 0.03 * S, apronD - 0.12 * S, 0.028 * S, 0.018 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        endBay.position.set(sgn * (apronW * 0.5 - 0.016 * S), apronCenterY, 0);
        animGroup.add(endBay);
    }

    // Rear service louver panel on -Z center for 360-degree back_34 polish
    const rearServicePanel = markNamedPart(makeMesh(
        'pool_rear_service_panel',
        makeRecessedPanel(0.32 * S, L.apronH * 0.68, 0.036 * S, 0.020 * S, 0.015 * S, 0.005 * S),
        matIron
    ));
    rearServicePanel.rotation.y = Math.PI;
    rearServicePanel.position.set(0, apronCenterY, -apronD * 0.5 + 0.008 * S);
    animGroup.add(rearServicePanel);

    // Front recessed drawer alcove bay (prevents blind sealed drawer clipping)
    const drawerAlcove = makeMesh(
        'pool_drawer_alcove',
        makeRecessedPanel(L.drawerW + 0.035 * S, L.drawerH + 0.03 * S, 0.08 * S, 0.016 * S, 0.062 * S, 0.005 * S),
        matWoodDark
    );
    drawerAlcove.position.set(0, apronCenterY - 0.015 * S, apronD * 0.5 - 0.025 * S);
    animGroup.add(drawerAlcove);

    // Lower apron trim skirt
    const skirtTrim = makeMesh(
        'pool_apron_skirt',
        makeRoundedBox(apronW + 0.01 * S, 0.028 * S, apronD + 0.01 * S, 0.009 * S, 2, L.smooth),
        matWood
    );
    skirtTrim.position.set(0, L.apronBotY + 0.014 * S, 0);
    animGroup.add(skirtTrim);

    // --- 2. Turned Hardwood Legs, Brass Claw Ferrules & H-Stretcher Frame ---
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.056 * S, 0.05 * S],
        [0.040 * S, 0.11 * S],
        [0.062 * S, 0.24 * S],
        [0.046 * S, 0.38 * S],
        [0.068 * S, 0.49 * S],
        [0.062 * S, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.048 * S, 0],
        [0.060 * S, 0.042 * S],
        [0.046 * S, 0.072 * S],
        [0, 0.072 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.074 * S, 0.022 * S],
        [0.068 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 12);

    const legX = halfW - L.legInsetX;
    const legZ = halfD - L.legInsetZ;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legX;
            const lz = sz * legZ;
            const leg = markNamedPart(makeMesh(`pool_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`pool_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            const col = makeMesh(`pool_collar_${tag}`, collarGeo, matBrass);
            col.position.set(lx, L.apronBotY - 0.042 * S, lz);
            animGroup.add(leg, fer, col);
        }
        makeStrutBetween(
            `pool_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, 0.17 * S, -legZ],
            [sx * legX, 0.17 * S, legZ],
            0.024 * S,
            matWoodDark,
            { parent: animGroup, embed: 0.025 * S }
        );
    }
    makeStrutBetween(
        'pool_stretcher_center',
        [-legX, 0.17 * S, 0],
        [legX, 0.17 * S, 0],
        0.022 * S,
        matWoodDark,
        { parent: animGroup, embed: 0.025 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();
    collarGeo.dispose();

    // --- 3. Slate Playfield Felt Bed + Baulk Line Decal ---
    const feltMesh = markNamedPart(makeMesh(
        'pool_felt_bed',
        makeRoundedBox(playW + 0.04 * S, 0.036 * S, playD + 0.04 * S, 0.008 * S, 1, 2.5),
        matFelt
    ));
    feltMesh.position.set(0, L.feltY - 0.018 * S, 0);
    animGroup.add(feltMesh);

    mountSurfaceDecal('pool_felt_lines_decal', feltMesh, matFeltDecal, [playW * 0.94, playD * 0.94], {
        face: '+y', surfaceOffset: 0.004 * S, conformToSurface: 'auto'
    });

    // --- 4. Perimeter Wood Rails, Cushions, 18 Brass Diamond Sights & Under-Rail LEDs ---
    const railMidY = L.feltY + L.railH * 0.5;
    const cushionMidY = L.feltY + L.cushionH * 0.5;
    const longSegLen = halfPlayW - L.rPocket * 2.15;
    const shortSegLen = playD - L.rPocket * 2.25;
    const diamondGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.6));

    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'front' : 'back';
        const railZ = sz * (halfPlayD + L.railW * 0.5);
        const cushZ = sz * (halfPlayD + L.cushionW * 0.35);

        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const segX = sx * (L.rPocket * 1.08 + longSegLen * 0.5);

            const rail = markNamedPart(makeMesh(
                `pool_rail_${zTag}_${xTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(longSegLen, L.railH, L.railW, 0.014 * S, 2, L.smooth)),
                matWood
            ));
            rail.position.set(segX, railMidY, railZ);
            animGroup.add(rail);

            const cushion = makeMesh(
                `pool_cushion_${zTag}_${xTag}`,
                makeRoundedBox(longSegLen - 0.02 * S, L.cushionH, L.cushionW, 0.009 * S, 2, 2.5),
                matCushion
            );
            cushion.position.set(segX, cushionMidY, cushZ);
            animGroup.add(cushion);

            // 3 Brass diamond sights per half-long-rail
            for (let dIdx = -1; dIdx <= 1; dIdx++) {
                const dia = makeMesh(`pool_diamond_${zTag}_${xTag}_${dIdx + 2}`, diamondGeo, matBrass);
                dia.position.set(segX + dIdx * (longSegLen * 0.28), L.railTopY + 0.001 * S, railZ + sz * 0.008 * S);
                dia.rotation.y = Math.PI * 0.25;
                animGroup.add(dia);
            }
        }

        // Subtle localized under-rail night accent LED strip
        const ledStrip = makeMesh(
            `pool_rail_led_${zTag}`,
            makeRoundedBox(apronW * 0.72, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.5),
            matGlow,
            false
        );
        ledStrip.position.set(0, L.feltY - 0.016 * S, sz * (apronD * 0.5 + 0.008 * S));
        animGroup.add(ledStrip);
    }

    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        const railX = sx * (halfPlayW + L.railW * 0.5);
        const cushX = sx * (halfPlayW + L.cushionW * 0.35);

        const endRail = markNamedPart(makeMesh(
            `pool_rail_end_${xTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, shortSegLen, 0.014 * S, 2, L.smooth)),
            matWood
        ));
        endRail.position.set(railX, railMidY, 0);
        animGroup.add(endRail);

        const endCushion = makeMesh(
            `pool_cushion_end_${xTag}`,
            makeRoundedBox(L.cushionW, L.cushionH, shortSegLen - 0.02 * S, 0.009 * S, 2, 2.5),
            matCushion
        );
        endCushion.position.set(cushX, cushionMidY, 0);
        animGroup.add(endCushion);

        for (let dIdx = -1; dIdx <= 1; dIdx++) {
            const dia = makeMesh(`pool_diamond_end_${xTag}_${dIdx + 2}`, diamondGeo, matBrass);
            dia.position.set(railX + sx * 0.008 * S, L.railTopY + 0.001 * S, dIdx * (shortSegLen * 0.27));
            dia.rotation.y = Math.PI * 0.25;
            animGroup.add(dia);
        }
    }
    diamondGeo.dispose();

    // --- 5. Six Brass Pocket Castings, Deep Wells & Woven Leather Drop-Nets ---
    const pocketWellGeo = makeLatheProfile([
        [0, 0],
        [L.rPocket * 0.88, 0],
        [L.rPocket * 0.94, 0.048 * S],
        [0, 0.048 * S]
    ], 12);
    const pocketNetGeo = makeLatheProfile([
        [0, 0],
        [L.rPocket * 0.65, 0.01 * S],
        [L.rPocket * 0.92, 0.07 * S],
        [L.rPocket * 1.05, 0.145 * S],
        [L.rPocket * 1.15, 0.175 * S],
        [0, 0.175 * S]
    ], 12);

    const pocketSpecs = [
        { tag: 'fl', x: halfPlayW + 0.01 * S, z: halfPlayD + 0.01 * S, cx: halfW - 0.055 * S, cz: halfD - 0.055 * S, corner: true },
        { tag: 'fr', x: -halfPlayW - 0.01 * S, z: halfPlayD + 0.01 * S, cx: -halfW + 0.055 * S, cz: halfD - 0.055 * S, corner: true },
        { tag: 'bl', x: halfPlayW + 0.01 * S, z: -halfPlayD - 0.01 * S, cx: halfW - 0.055 * S, cz: -halfD + 0.055 * S, corner: true },
        { tag: 'br', x: -halfPlayW - 0.01 * S, z: -halfPlayD - 0.01 * S, cx: -halfW + 0.055 * S, cz: -halfD + 0.055 * S, corner: true },
        { tag: 'mf', x: 0, z: halfPlayD + 0.025 * S, cx: 0, cz: halfD - 0.048 * S, corner: false },
        { tag: 'mb', x: 0, z: -halfPlayD - 0.025 * S, cx: 0, cz: -halfD + 0.048 * S, corner: false }
    ];

    for (const pk of pocketSpecs) {
        const well = makeMesh(`pool_pocket_well_${pk.tag}`, pocketWellGeo, matPocketVoid);
        well.position.set(pk.x, L.feltY - 0.042 * S, pk.z);
        animGroup.add(well);

        const castingW = pk.corner ? 0.145 * S : 0.165 * S;
        const castingD = pk.corner ? 0.145 * S : 0.118 * S;
        const casting = markNamedPart(makeMesh(
            `pool_pocket_casting_${pk.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(castingW, L.railH + 0.008 * S, castingD, 0.018 * S, 2, 2.3)),
            matBrass
        ));
        casting.position.set(pk.cx, railMidY + 0.002 * S, pk.cz);
        animGroup.add(casting);

        const net = makeMesh(`pool_pocket_net_${pk.tag}`, pocketNetGeo, matLeather);
        net.position.set(pk.cx, L.feltY - 0.17 * S, pk.cz);
        animGroup.add(net);
    }
    pocketWellGeo.dispose();
    pocketNetGeo.dispose();

    // --- 6. Sliding Front Ball-Return & Accessory Drawer (prismatic_slide) ---
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_ball_pivot',
        animGroup,
        [0, apronCenterY - 0.015 * S, apronD * 0.5 - 0.01 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'pool_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'pool_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, L.smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.01 * S);

    const drawerPull = makeMesh(
        'pool_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.028 * S, 0.007 * S, 2, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, -0.008 * S, 0.03 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 3 spare/returned billiard balls resting inside the sliding drawer
    const ballGeo = new THREE.SphereGeometry(L.rBall, 10, 8);
    const drawerBallMats = [matBallRed, matBallGold, matBallBlue];
    for (let i = 0; i < 3; i++) {
        const dBall = makeMesh(`pool_drawer_ball_${i + 1}`, ballGeo, drawerBallMats[i]);
        dBall.position.set((i - 1) * (L.rBall * 2.35), -L.drawerH * 0.16, -L.drawerD * 0.34);
        drawerOff.add(dBall);
    }

    // --- 7. Brass Brand Plaque & Side Brass Score Abacus Bar ---
    const plaqueFrame = markNamedPart(makeMesh(
        'pool_brand_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.068 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, skirtTrim, '+z', 0.002 * S, [0, L.apronH * 0.80, 0], animGroup);
    mountSurfaceDecal('pool_brand_decal', plaqueFrame, matPlaqueDecal, [0.22 * S, 0.054 * S], {
        face: '+z', surfaceOffset: 0.004 * S, conformToSurface: 'auto'
    });

    // Brass abacus score bar mounted cleanly under the right end rail (-X)
    const abacusX = -apronW * 0.5 - 0.022 * S;
    const abacusY = L.feltY - 0.045 * S;
    const abacusHalfZ = 0.24 * S;
    makeStrutBetween('pool_score_rod', [abacusX, abacusY, -abacusHalfZ], [abacusX, abacusY, abacusHalfZ], 0.007 * S, matBrass, { parent: animGroup });
    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `pool_score_bracket_${sz > 0 ? 'f' : 'b'}`,
            [abacusX + 0.032 * S, abacusY, sz * abacusHalfZ],
            [abacusX, abacusY, sz * abacusHalfZ],
            0.009 * S,
            matBrass,
            { parent: animGroup }
        );
    }
    const beadGeo = makeLatheProfile([[0, -0.012 * S], [0.016 * S, -0.010 * S], [0.018 * S, 0], [0.016 * S, 0.010 * S], [0, 0.012 * S]], 10);
    for (let b = 0; b < 6; b++) {
        const bz = (b < 3 ? -0.18 + b * 0.045 : 0.08 + (b - 3) * 0.045) * S;
        const bead = makeMesh(`pool_score_bead_${b + 1}`, beadGeo, b % 2 === 0 ? matWood : matBrass);
        bead.rotation.x = Math.PI * 0.5;
        bead.position.set(abacusX, abacusY, bz);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    // --- 8. Optional Racked 15 Billiard Balls, Wooden Triangle, 2 Cue Sticks & Chalk Cubes ---
    if (hasRackAndCues) {
        const footSpotX = halfPlayW * 0.44;
        const ballY = L.feltY + L.rBall;
        const dx = L.rBall * 1.76;
        const dz = L.rBall * 2.04;
        const rackPalette = [
            matBallGold,
            matBallBlue, matBallRed,
            matBallGreen, matBallBlack, matBallGold,
            matBallRed, matBallBlue, matBallGreen, matBallRed,
            matBallBlue, matBallGold, matBallRed, matBallGreen, matBallBlue
        ];

        let ballIdx = 0;
        for (let row = 0; row < 5; row++) {
            for (let col = 0; col <= row; col++) {
                const bx = footSpotX + row * dx;
                const bz = (col - row * 0.5) * dz;
                const bMesh = makeMesh(`pool_ball_${ballIdx + 1}`, ballGeo, rackPalette[ballIdx % rackPalette.length]);
                bMesh.position.set(bx, ballY, bz);
                animGroup.add(bMesh);
                ballIdx++;
            }
        }

        // White cue ball near the head string (-X)
        const cueBall = markNamedPart(makeMesh('pool_cue_ball', ballGeo, matBallWhite));
        cueBall.position.set(-halfPlayW * 0.52, ballY, 0.04 * S);
        animGroup.add(cueBall);

        // Wooden triangle rack framing the 15-ball pyramid
        const triY = L.feltY + 0.017 * S;
        const apexX = footSpotX - L.rBall * 2.15;
        const baseX = footSpotX + 4 * dx + L.rBall * 1.45;
        const baseHalfZ = 2.65 * dz;
        makeStrutBetween('pool_rack_side_1', [apexX, triY, 0], [baseX, triY, baseHalfZ], 0.012 * S, matWood, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('pool_rack_side_2', [apexX, triY, 0], [baseX, triY, -baseHalfZ], 0.012 * S, matWood, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('pool_rack_base', [baseX, triY, -baseHalfZ], [baseX, triY, baseHalfZ], 0.012 * S, matWood, { parent: animGroup, embed: 0.008 * S });

        // 2 Tapered Billiard Cue Sticks resting across the rails
        const cueLen = 1.42 * S;
        const cueGeo = makeLatheProfile([
            [0, 0],
            [0.0155 * S, 0],
            [0.0160 * S, 0.04 * S],
            [0.0145 * S, 0.42 * S],
            [0.0115 * S, 0.90 * S],
            [0.0070 * S, cueLen - 0.02 * S],
            [0.0062 * S, cueLen],
            [0, cueLen]
        ], 10);

        const cue1 = markNamedPart(makeMesh('pool_cue_stick_1', cueGeo, matCueMaple));
        cue1.position.set(-halfPlayW * 0.72, L.railTopY + 0.009 * S, -halfD * 0.90);
        cue1.rotation.set(Math.PI * 0.5, 0, -0.14);
        animGroup.add(cue1);

        const cue2 = makeMesh('pool_cue_stick_2', cueGeo, matWood);
        cue2.position.set(-0.62 * S, L.railTopY + 0.011 * S, -halfPlayD - L.railW * 0.52);
        cue2.rotation.set(0, 0.04, -Math.PI * 0.5);
        animGroup.add(cue2);
        cueGeo.dispose();

        // 2 Blue Billiard Chalk Cubes resting on corner brass castings with subtle micro-tilt
        for (let c = 0; c < 2; c++) {
            const sx = c === 0 ? -1 : 1;
            const chalk = makeMesh(`pool_chalk_cube_${c + 1}`, makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.004 * S, 1, 2.5), matChalkBlue);
            chalk.position.set(sx * (halfW - 0.058 * S), L.railTopY + 0.016 * S, halfD - 0.056 * S);
            chalk.rotation.y = (rand() - 0.5) * 0.35;
            animGroup.add(chalk);
        }
    }
    ballGeo.dispose();

    // --- 9. Sockets & Analytical Collider ---
    addSocket('tabletop_center', animGroup, [0, L.feltY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-halfPlayW * 0.65, L.railTopY, 0], [0, 0, 0], { accepts: ['tool', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_pool_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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