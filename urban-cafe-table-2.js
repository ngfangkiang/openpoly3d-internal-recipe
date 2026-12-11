// Asset: urban_cafe_table | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Parisian-style urban bistro cafe table with cast-iron pedestal, sliding under-table menu/condiment drawer, and optional tabletop cafe vignette.

export const meta = {
    id: 'urban_cafe_table',
    name: 'Urban Cafe Table',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cafe_table', 'openable_drawer', 'surface_placement', 'dining_prop'],
    sceneTags: ['cafe', 'table', 'bistro', 'urban', 'furniture', 'retail', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'paris_bistro', options: ['paris_bistro', 'espresso_walnut', 'metro_terrazzo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableSpan: { type: 'number', group: 'proportion', default: 0.86, min: 0.74, max: 1.02, step: 0.04 },
        tableStyle: { type: 'select', group: 'structure', default: 'bistro_round', options: ['bistro_round', 'sidewalk_square', 'bistro_minimal'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Parisian Bistro Round',
            values: { colorway: 'paris_bistro', accentColor: '', tableSpan: 0.86, tableStyle: 'bistro_round', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Minimal Cafe',
            values: { colorway: 'metro_terrazzo', accentColor: '', tableSpan: 0.74, tableStyle: 'bistro_minimal', openAmount: 0.0, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Wide Sidewalk Square',
            values: { colorway: 'espresso_walnut', accentColor: '', tableSpan: 1.02, tableStyle: 'sidewalk_square', openAmount: 0.8, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Evening Lantern Terrace',
            values: { colorway: 'paris_bistro', accentColor: '#FF9E2C', tableSpan: 0.90, tableStyle: 'bistro_round', openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Espresso Square Table',
            values: { colorway: 'espresso_walnut', accentColor: '#00E5FF', tableSpan: 0.94, tableStyle: 'sidewalk_square', openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['urban_bistro_chair', 'sidewalk_menu_easel', 'cafe_espresso_bar', 'terrace_planter_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paris_bistro', 'espresso_walnut', 'metro_terrazzo'], 'paris_bistro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableSpan = clamp(options.tableSpan, 0.74, 1.02, 0.86);
    const tableStyle = pick(options.tableStyle, ['bistro_round', 'sidewalk_square', 'bistro_minimal'], 'bistro_round');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, tableSpan, tableStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const isSquare = tableStyle === 'sidewalk_square';
    const hasCafeSet = tableStyle !== 'bistro_minimal';

    const PALETTES = {
        paris_bistro: {
            top: '#F2ECE1', topRough: 0.42, topMicro: 'stone',
            wood: '#855630', iron: '#2B3038', brass: '#D4A24C',
            ceramic: '#FFF6E5', napkin: '#C93B4B', glow: '#FF9E2C', menuBg: '#232830'
        },
        espresso_walnut: {
            top: '#784C2A', topRough: 0.72, topMicro: 'wood',
            wood: '#5E3A1E', iron: '#252930', brass: '#CFA04A',
            ceramic: '#E9DFCE', napkin: '#3B8C5A', glow: '#FFB44C', menuBg: '#1F242B'
        },
        metro_terrazzo: {
            top: '#DDD7CC', topRough: 0.56, topMicro: 'stone',
            wood: '#9C6B3F', iron: '#363E49', brass: '#C4CCD6',
            ceramic: '#2F6FD6', napkin: '#E8DFD1', glow: '#FFE28A', menuBg: '#262C36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.paris_bistro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanVal = tableSpan * S;
    const rTopVal = spanVal * 0.5;
    const tableHVal = 0.75 * S;
    const topThickVal = 0.046 * S;
    const topBotYVal = tableHVal - topThickVal;
    const apronWVal = Math.min(0.40 * S, spanVal * 0.52);
    const apronHVal = 0.104 * S;
    const apronDVal = Math.min(0.38 * S, spanVal * 0.50);
    const apronCenterYVal = topBotYVal - apronHVal * 0.5 + 0.008 * S;
    const apronBotYVal = apronCenterYVal - apronHVal * 0.5;
    const footSpanVal = Math.min(0.32 * S, rTopVal * 0.74);

    const L = strictLayout({
        S,
        span: spanVal,
        rTop: rTopVal,
        tableH: tableHVal,
        topThick: topThickVal,
        topBotY: topBotYVal,
        apronW: apronWVal,
        apronH: apronHVal,
        apronD: apronDVal,
        apronCenterY: apronCenterYVal,
        apronBotY: apronBotYVal,
        drawerW: apronWVal - 0.056 * S,
        drawerH: apronHVal - 0.036 * S,
        drawerD: apronDVal - 0.054 * S,
        drawerStroke: 0.22 * S,
        pedestalTopY: apronBotYVal + 0.015 * S,
        footSpan: footSpanVal,
        shelfY: 0.26 * S,
        rShelf: footSpanVal * 0.62,
        rColBase: 0.058 * S,
        rColWaist: 0.036 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matTop = makeMat('mat_cafe_top', 'primary_surface', {
        color: pal.top, roughness: pal.topRough, metalness: 0.02,
        microKind: pal.topMicro, clearcoat: pal.topMicro === 'stone' ? 0.18 : 0.08,
        hdrClearcoat: pal.topMicro === 'stone' ? 0.35 : 0.15, weathering: 'subtle'
    });
    const matWood = makeMat('mat_cafe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_cafe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_cafe_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.04, clearcoat: 0.25
    });
    const matCoffee = makeMat('mat_cafe_coffee', 'secondary_trim', {
        color: '#3D2314', roughness: 0.14, metalness: 0.02
    });
    const matNapkin = makeMat('mat_cafe_napkin', 'cloth_accent', {
        color: pal.napkin, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_cafe_lantern_glass', 'glass_clear', {
        color: '#CBE8FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cafe_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matMenuDecal = makeCanvasDecal('mat_cafe_menu_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.menuBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);

        ctx.fillStyle = pal.brass;
        ctx.textAlign = 'center';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('CAFE DU COIN', w * 0.5, 96, w - 80);

        ctx.strokeStyle = 'rgba(212,162,76,0.65)';
        ctx.beginPath();
        ctx.moveTo(64, 118);
        ctx.lineTo(w - 64, 118);
        ctx.stroke();

        ctx.fillStyle = '#F7F1E3';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('DAILY SPECIALS', w * 0.5, 162, w - 88);

        ctx.textAlign = 'left';
        ctx.font = '26px sans-serif';
        const items = [
            ['Espresso', '$3.50'],
            ['Flat White', '$4.80'],
            ['Croissant', '$3.90'],
            ['Iced Matcha', '$5.20']
        ];
        items.forEach(([label, price], idx) => {
            const yPos = 220 + idx * 58;
            ctx.fillStyle = '#EFE7D8';
            ctx.fillText(label, 58, yPos, w * 0.54);
            ctx.fillStyle = pal.brass;
            ctx.textAlign = 'right';
            ctx.fillText(price, w - 58, yPos, w * 0.28);
            ctx.textAlign = 'left';
        });

        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(247,241,227,0.75)';
        ctx.font = 'italic 22px Georgia, serif';
        ctx.fillText('Freshly Roasted Daily', w * 0.5, h - 54, w - 88);
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paris_bistro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cafe_top) {
            matByName.mat_cafe_top.color.set(p.top);
            matByName.mat_cafe_top.roughness = p.topRough;
        }
        if (matByName.mat_cafe_wood) matByName.mat_cafe_wood.color.set(p.wood);
        if (matByName.mat_cafe_iron) matByName.mat_cafe_iron.color.set(p.iron);
        if (matByName.mat_cafe_brass) matByName.mat_cafe_brass.color.set(p.brass);
        if (matByName.mat_cafe_ceramic) matByName.mat_cafe_ceramic.color.set(p.ceramic);
        if (matByName.mat_cafe_napkin) matByName.mat_cafe_napkin.color.set(p.napkin);
        if (matByName.mat_cafe_lantern_glow) {
            matByName.mat_cafe_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_cafe_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_cafe_lantern_glow, g, 1.85);
        }
    });

    // 1. Cast-iron central pedestal column & base hub (watertight lathe)
    const colGeo = makeLatheProfile([
        [0, 0.055 * S],
        [L.rColBase * 1.18, 0.055 * S],
        [L.rColBase * 1.24, 0.095 * S],
        [L.rColBase * 0.86, 0.145 * S],
        [L.rColBase * 1.04, 0.215 * S],
        [L.rColWaist * 1.15, 0.265 * S],
        [L.rColWaist, 0.36 * S],
        [L.rColWaist * 1.06, 0.46 * S],
        [L.rColBase * 0.96, L.pedestalTopY - 0.08 * S],
        [L.rColBase * 1.38, L.pedestalTopY - 0.032 * S],
        [L.rColBase * 1.44, L.pedestalTopY],
        [0, L.pedestalTopY]
    ], 16);
    const colMesh = markNamedPart(makeMesh('cafe_pedestal_column', colGeo, matIron));
    animGroup.add(colMesh);
    colGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, 0.028 * S],
        [L.rColBase * 1.32, 0.028 * S],
        [L.rColBase * 1.45, 0.068 * S],
        [L.rColBase * 1.22, 0.125 * S],
        [0, 0.125 * S]
    ], 14);
    const hubMesh = markNamedPart(makeMesh('cafe_base_hub', hubGeo, matIron));
    animGroup.add(hubMesh);
    hubGeo.dispose();

    // 2. Four ornate splayed cast-iron bistro feet + brass leveling collars + scroll braces
    const footPadGeo = makeLatheProfile([
        [0, 0],
        [0.030 * S, 0],
        [0.032 * S, 0.014 * S],
        [0.024 * S, 0.028 * S],
        [0, 0.028 * S]
    ], 12);
    const footCollarGeo = makeLatheProfile([
        [0, 0.024 * S],
        [0.026 * S, 0.024 * S],
        [0.028 * S, 0.036 * S],
        [0.022 * S, 0.046 * S],
        [0, 0.046 * S]
    ], 12);

    const diagAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const footTags = ['lf', 'rf', 'rb', 'lb'];
    diagAngles.forEach((ang, idx) => {
        const tag = footTags[idx];
        const dx = Math.cos(ang), dz = Math.sin(ang);
        const fx = dx * L.footSpan, fz = dz * L.footSpan;

        const footLegGeo = makeTaperedTube([
            [dx * 0.032 * S, 0.108 * S, dz * 0.032 * S],
            [dx * L.footSpan * 0.36, 0.118 * S, dz * L.footSpan * 0.36],
            [dx * L.footSpan * 0.72, 0.082 * S, dz * L.footSpan * 0.72],
            [fx, 0.034 * S, fz]
        ], [0.025 * S, 0.022 * S, 0.019 * S, 0.016 * S], 12, 8, {
            profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0]
        });
        const footLeg = markNamedPart(makeMesh(`cafe_foot_leg_${tag}`, footLegGeo, matIron));
        footLegGeo.dispose();

        const pad = makeMesh(`cafe_foot_pad_${tag}`, footPadGeo, matIron);
        pad.position.set(fx, 0, fz);
        const collar = makeMesh(`cafe_foot_brass_${tag}`, footCollarGeo, matBrass);
        collar.position.set(fx, 0, fz);

        const scrollGeo = makeTaperedTube([
            [dx * L.footSpan * 0.56, 0.092 * S, dz * L.footSpan * 0.56],
            [dx * L.footSpan * 0.42, 0.155 * S, dz * L.footSpan * 0.42],
            [dx * L.rColBase * 0.85, 0.205 * S, dz * L.rColBase * 0.85]
        ], [0.011 * S, 0.010 * S, 0.012 * S], 10, 6, { profile: 'round' });
        const scrollBrace = makeMesh(`cafe_foot_scroll_${tag}`, scrollGeo, matIron);
        scrollGeo.dispose();

        animGroup.add(footLeg, pad, collar, scrollBrace);

        // Upper structural spider struts supporting tabletop overhang
        const sxOut = dx * Math.min(L.rTop * 0.68, L.rTop - 0.08 * S);
        const szOut = dz * Math.min(L.rTop * 0.68, L.rTop - 0.08 * S);
        makeStrutBetween(
            `cafe_spider_strut_${tag}`,
            [dx * L.rColBase * 0.75, L.pedestalTopY - 0.085 * S, dz * L.rColBase * 0.75],
            [sxOut, L.topBotY + 0.006 * S, szOut],
            [0.013 * S, 0.011 * S],
            matIron,
            { parent: animGroup, embed: 0.012 * S }
        );
    });
    footPadGeo.dispose();
    footCollarGeo.dispose();

    // 3. Lower under-table bag/magazine rack shelf
    const shelfCollarGeo = makeLatheProfile([
        [0, L.shelfY - 0.024 * S],
        [L.rColWaist * 1.48, L.shelfY - 0.024 * S],
        [L.rColWaist * 1.56, L.shelfY],
        [L.rColWaist * 1.38, L.shelfY + 0.022 * S],
        [0, L.shelfY + 0.022 * S]
    ], 14);
    const shelfCollar = markNamedPart(makeMesh('cafe_shelf_collar', shelfCollarGeo, matBrass));
    animGroup.add(shelfCollar);
    shelfCollarGeo.dispose();

    if (isSquare) {
        const rackW = L.rShelf * 1.72;
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`cafe_rack_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.020 * S, rackW, 0.005 * S, 1, 2.5), matIron);
            rail.position.set(sgn * (rackW * 0.44), L.shelfY - 0.006 * S, 0);
            animGroup.add(rail);
            makeStrutBetween(
                `cafe_rack_arm_${sgn > 0 ? 'l' : 'r'}`,
                [0, L.shelfY - 0.008 * S, 0],
                [sgn * (rackW * 0.44), L.shelfY - 0.006 * S, 0],
                0.010 * S,
                matIron,
                { parent: animGroup, embed: 0.012 * S }
            );
        }
        const slatCount = 4;
        for (let i = 0; i < slatCount; i++) {
            const t = (i / (slatCount - 1)) - 0.5;
            const slat = makeMesh(`cafe_rack_slat_${i}`, makeRoundedBox(rackW * 0.94, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.5), matWood);
            slat.position.set(0, L.shelfY + 0.008 * S, t * (rackW * 0.72));
            animGroup.add(slat);
        }
    } else {
        const diskGeo = makeLatheProfile([
            [0, L.shelfY - 0.008 * S],
            [L.rShelf, L.shelfY - 0.008 * S],
            [L.rShelf + 0.004 * S, L.shelfY + 0.008 * S],
            [L.rShelf - 0.012 * S, L.shelfY + 0.014 * S],
            [L.rShelf - 0.018 * S, L.shelfY + 0.006 * S],
            [0, L.shelfY + 0.006 * S]
        ], 20);
        const shelfDisk = markNamedPart(makeMesh('cafe_lower_shelf_disk', diskGeo, matWood));
        animGroup.add(shelfDisk);
        diskGeo.dispose();

        const galleryPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            galleryPts.push([Math.cos(a) * (L.rShelf - 0.006 * S), L.shelfY + 0.032 * S, Math.sin(a) * (L.rShelf - 0.006 * S)]);
        }
        const galleryGeo = makeTaperedTube(galleryPts, 0.006 * S, 24, 6, { closed: true });
        const galleryRail = makeMesh('cafe_shelf_gallery_rail', galleryGeo, matBrass);
        animGroup.add(galleryRail);
        galleryGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = diagAngles[i];
            const px = Math.cos(a) * (L.rShelf - 0.006 * S);
            const pz = Math.sin(a) * (L.rShelf - 0.006 * S);
            makeStrutBetween(
                `cafe_shelf_post_${i}`,
                [px, L.shelfY + 0.004 * S, pz],
                [px, L.shelfY + 0.032 * S, pz],
                0.005 * S,
                matBrass,
                { parent: animGroup, embed: 0.006 * S }
            );
        }
    }

    // 4. Under-table recessed apron box + rear service panel + side bag hooks
    const apronBox = markNamedPart(makeMesh(
        'cafe_apron_housing',
        makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.022 * S, L.apronD - 0.030 * S, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    apronBox.position.set(0, L.apronCenterY, 0);
    animGroup.add(apronBox);

    const rearPlate = markNamedPart(makeMesh(
        'cafe_apron_rear_plate',
        makeRecessedPanel(L.apronW * 0.72, L.apronH * 0.62, 0.014 * S, 0.012 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' }),
        matBrass
    ));
    rearPlate.position.set(0, L.apronCenterY, -L.apronD * 0.5 - 0.004 * S);
    animGroup.add(rearPlate);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.apronW * 0.5 - 0.004 * S);
        const hookGeo = makeTaperedTube([
            [hx, L.apronCenterY + 0.010 * S, 0],
            [hx + sgn * 0.026 * S, L.apronCenterY - 0.002 * S, 0],
            [hx + sgn * 0.034 * S, L.apronCenterY - 0.026 * S, 0],
            [hx + sgn * 0.044 * S, L.apronCenterY - 0.016 * S, 0]
        ], [0.006 * S, 0.0055 * S, 0.005 * S, 0.0045 * S], 10, 6);
        const hook = makeMesh(`cafe_bag_hook_${tag}`, hookGeo, matBrass);
        animGroup.add(hook);
        hookGeo.dispose();
    }

    // 5. Sliding condiment / menu tray drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_menu_pivot', animGroup, [0, L.apronCenterY, L.apronD * 0.5], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_menu_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'cafe_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);

    const drawerFront = makeMesh(
        'cafe_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.020 * S, 0.006 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);

    const drawerPull = makeMesh(
        'cafe_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.022 * S);

    const napkinStack = makeMesh(
        'cafe_drawer_napkins',
        makeRoundedBox(L.drawerW * 0.44, 0.020 * S, L.drawerD * 0.48, 0.005 * S, 1, 2.4),
        matNapkin
    );
    napkinStack.position.set(-L.drawerW * 0.16, -L.drawerH * 0.18, -L.drawerD * 0.46);
    napkinStack.rotation.y = (rand() - 0.5) * 0.08;

    const spoonGeo = makeTaperedTube([
        [L.drawerW * 0.18, -L.drawerH * 0.24, -L.drawerD * 0.22],
        [L.drawerW * 0.20, -L.drawerH * 0.24, -L.drawerD * 0.62]
    ], [0.009 * S, 0.004 * S], 6, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
    const spoon = makeMesh('cafe_drawer_spoon', spoonGeo, matBrass);
    spoonGeo.dispose();

    drawerOff.add(drawerBox, drawerFront, drawerPull, napkinStack, spoon);

    // 6. Primary tabletop silhouette (round Parisian marble/brass vs square sidewalk cafe)
    let topMesh;
    if (isSquare) {
        topMesh = markNamedPart(makeMesh(
            'cafe_tabletop_square',
            bakeConvexEdgeHighlight(makeRoundedBox(L.span, L.topThick, L.span, 0.020 * S, 2, L.smoothness)),
            matTop
        ));
        topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
        animGroup.add(topMesh);

        // Four brass corner protector brackets stepped proud to avoid coplanar overlap
        const cornerW = 0.085 * S;
        const cornerOff = L.rTop - cornerW * 0.42;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const bracket = makeMesh(
                    `cafe_corner_brass_${tag}`,
                    makeRoundedBox(cornerW, L.topThick + 0.006 * S, cornerW, 0.014 * S, 2, 2.5),
                    matBrass
                );
                bracket.position.set(sx * cornerOff, L.tableH - L.topThick * 0.5, sz * cornerOff);
                animGroup.add(bracket);
            }
        }
    } else {
        const roundTopGeo = makeLatheProfile([
            [0, 0],
            [L.rTop - 0.012 * S, 0],
            [L.rTop - 0.002 * S, 0.008 * S],
            [L.rTop - 0.002 * S, L.topThick - 0.008 * S],
            [L.rTop - 0.012 * S, L.topThick],
            [0, L.topThick]
        ], 28);
        topMesh = markNamedPart(makeMesh('cafe_tabletop_round', roundTopGeo, matTop));
        topMesh.position.set(0, L.topBotY, 0);
        animGroup.add(topMesh);
        roundTopGeo.dispose();

        // Parisian rolled brass edge band around circular top
        const rimGeo = makeLatheProfile([
            [L.rTop - 0.006 * S, 0.005 * S],
            [L.rTop + 0.007 * S, 0.008 * S],
            [L.rTop + 0.008 * S, L.topThick - 0.010 * S],
            [L.rTop + 0.010 * S, L.topThick - 0.004 * S],
            [L.rTop + 0.002 * S, L.topThick + 0.002 * S],
            [L.rTop - 0.008 * S, L.topThick - 0.003 * S],
            [L.rTop - 0.006 * S, 0.005 * S]
        ], 28);
        const rimMesh = markNamedPart(makeMesh('cafe_tabletop_brass_rim', rimGeo, matBrass));
        rimMesh.position.set(0, L.topBotY, 0);
        animGroup.add(rimMesh);
        rimGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 6, 6);
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const rv = makeMesh(`cafe_rim_rivet_${i}`, rivetGeo, matBrass);
            rv.position.set(Math.cos(a) * (L.rTop + 0.007 * S), L.topBotY + L.topThick * 0.5, Math.sin(a) * (L.rTop + 0.007 * S));
            animGroup.add(rv);
        }
        rivetGeo.dispose();
    }

    // 7. Optional tabletop cafe vignette (lantern, menu stand + decal, espresso cup & saucer, sugar bowl)
    if (hasCafeSet) {
        // 7a. Brass cafe hurricane table lantern (warm nightMode focal point)
        const lanX = -L.rTop * 0.34;
        const lanZ = -L.rTop * 0.22;
        const lanBaseGeo = makeLatheProfile([
            [0, -0.002 * S],
            [0.056 * S, -0.002 * S],
            [0.058 * S, 0.014 * S],
            [0.048 * S, 0.026 * S],
            [0, 0.026 * S]
        ], 14);
        const lanBase = markNamedPart(makeMesh('cafe_lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(lanX, L.tableH, lanZ);
        lanBaseGeo.dispose();

        const candleGeo = makeLatheProfile([
            [0, 0.022 * S],
            [0.018 * S, 0.022 * S],
            [0.016 * S, 0.095 * S],
            [0.008 * S, 0.118 * S],
            [0, 0.124 * S]
        ], 10);
        const lanCore = markNamedPart(makeMesh('cafe_lantern_flame_core', candleGeo, matGlow, false));
        lanCore.position.set(lanX, L.tableH, lanZ);
        candleGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0.024 * S],
            [0.042 * S, 0.024 * S],
            [0.046 * S, 0.092 * S],
            [0.040 * S, 0.152 * S],
            [0, 0.152 * S]
        ], 14);
        const lanGlass = makeMesh('cafe_lantern_glass', glassGeo, matGlass, false);
        lanGlass.position.set(lanX, L.tableH, lanZ);
        glassGeo.dispose();

        const lanCapGeo = makeLatheProfile([
            [0, 0.146 * S],
            [0.052 * S, 0.146 * S],
            [0.046 * S, 0.162 * S],
            [0.022 * S, 0.184 * S],
            [0.014 * S, 0.196 * S],
            [0, 0.196 * S]
        ], 14);
        const lanCap = makeMesh('cafe_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanX, L.tableH, lanZ);
        lanCapGeo.dispose();

        const ringPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            ringPts.push([lanX + Math.cos(a) * 0.016 * S, L.tableH + 0.210 * S + Math.sin(a) * 0.016 * S, lanZ]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0035 * S, 12, 6, { closed: true });
        const lanRing = makeMesh('cafe_lantern_ring', ringGeo, matBrass);
        ringGeo.dispose();

        animGroup.add(lanBase, lanCore, lanGlass, lanCap, lanRing);

        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + 0.35;
            const rx = Math.cos(a) * 0.049 * S;
            const rz = Math.sin(a) * 0.049 * S;
            makeStrutBetween(
                `cafe_lantern_rib_${i}`,
                [lanX + rx, L.tableH + 0.018 * S, lanZ + rz],
                [lanX + rx * 0.96, L.tableH + 0.154 * S, lanZ + rz * 0.96],
                0.004 * S,
                matIron,
                { parent: animGroup, embed: 0.006 * S }
            );
        }

        // 7b. Angled wooden menu stand with 512px Canvas Decal
        const menuX = L.rTop * 0.32;
        const menuZ = -L.rTop * 0.20;
        const menuYaw = -0.28 + (rand() - 0.5) * 0.06;

        const menuBase = makeMesh('cafe_menu_base', makeRoundedBox(0.138 * S, 0.022 * S, 0.056 * S, 0.006 * S, 1, 2.5), matWood);
        menuBase.position.set(menuX, L.tableH + 0.009 * S, menuZ);
        menuBase.rotation.y = menuYaw;
        animGroup.add(menuBase);

        const menuBoard = markNamedPart(makeMesh('cafe_menu_board', makeRoundedBox(0.128 * S, 0.168 * S, 0.014 * S, 0.004 * S, 1, 2.6), matWood));
        menuBoard.position.set(menuX, L.tableH + 0.094 * S, menuZ - 0.004 * S);
        menuBoard.rotation.set(-0.18, menuYaw, 0);
        animGroup.add(menuBoard);

        mountSurfaceDecal('cafe_menu_decal', menuBoard, matMenuDecal, [0.112 * S, 0.150 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        makeStrutBetween(
            'cafe_menu_kickstand',
            [menuX - Math.sin(menuYaw) * 0.012 * S, L.tableH + 0.088 * S, menuZ - Math.cos(menuYaw) * 0.018 * S],
            [menuX - Math.sin(menuYaw) * 0.036 * S, L.tableH + 0.012 * S, menuZ - Math.cos(menuYaw) * 0.044 * S],
            0.004 * S,
            matBrass,
            { parent: animGroup, embed: 0.005 * S }
        );

        // 7c. Ceramic espresso cup, saucer & sugar canister
        const cupX = L.rTop * 0.20;
        const cupZ = L.rTop * 0.26;
        const cupYaw = 0.42 + (rand() - 0.5) * 0.12;

        const saucerGeo = makeLatheProfile([
            [0, -0.001 * S],
            [0.044 * S, -0.001 * S],
            [0.068 * S, 0.014 * S],
            [0.064 * S, 0.017 * S],
            [0.036 * S, 0.006 * S],
            [0, 0.006 * S]
        ], 16);
        const saucer = makeMesh('cafe_espresso_saucer', saucerGeo, matCeramic);
        saucer.position.set(cupX, L.tableH, cupZ);
        saucerGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, 0.005 * S],
            [0.026 * S, 0.005 * S],
            [0.038 * S, 0.028 * S],
            [0.040 * S, 0.064 * S],
            [0.035 * S, 0.064 * S],
            [0.032 * S, 0.016 * S],
            [0, 0.016 * S]
        ], 16);
        const cup = markNamedPart(makeMesh('cafe_espresso_cup', cupGeo, matCeramic));
        cup.position.set(cupX, L.tableH, cupZ);
        cupGeo.dispose();

        const handleGeo = makeTaperedTube([
            [0.036 * S, 0.052 * S, 0],
            [0.058 * S, 0.050 * S, 0],
            [0.056 * S, 0.026 * S, 0],
            [0.034 * S, 0.024 * S, 0]
        ], 0.005 * S, 10, 6);
        const cupHandle = makeMesh('cafe_espresso_handle', handleGeo, matCeramic);
        cupHandle.position.set(cupX, L.tableH, cupZ);
        cupHandle.rotation.y = cupYaw;
        handleGeo.dispose();

        const coffeeGeo = makeLatheProfile([
            [0, 0.048 * S],
            [0.033 * S, 0.048 * S],
            [0.033 * S, 0.054 * S],
            [0, 0.054 * S]
        ], 14);
        const coffeeFill = makeMesh('cafe_espresso_fill', coffeeGeo, matCoffee);
        coffeeFill.position.set(cupX, L.tableH, cupZ);
        coffeeGeo.dispose();

        const sugX = -L.rTop * 0.16;
        const sugZ = L.rTop * 0.28;
        const sugarGeo = makeLatheProfile([
            [0, -0.001 * S],
            [0.030 * S, -0.001 * S],
            [0.038 * S, 0.028 * S],
            [0.034 * S, 0.064 * S],
            [0.028 * S, 0.070 * S],
            [0, 0.070 * S]
        ], 14);
        const sugarJar = makeMesh('cafe_sugar_jar', sugarGeo, matCeramic);
        sugarJar.position.set(sugX, L.tableH, sugZ);
        sugarGeo.dispose();

        const sugarLidGeo = makeLatheProfile([
            [0, 0.068 * S],
            [0.031 * S, 0.068 * S],
            [0.026 * S, 0.080 * S],
            [0.008 * S, 0.088 * S],
            [0.011 * S, 0.095 * S],
            [0, 0.098 * S]
        ], 12);
        const sugarLid = makeMesh('cafe_sugar_lid', sugarLidGeo, matBrass);
        sugarLid.position.set(sugX, L.tableH, sugZ);
        sugarLidGeo.dispose();

        animGroup.add(saucer, cup, cupHandle, coffeeFill, sugarJar, sugarLid);
    }

    // 8. Standard Gameplay Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [-L.rTop * 0.24, L.tableH, L.rTop * 0.18], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(topMesh, { name: 'col_cafe_tabletop', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_cafe_pedestal',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.topBotY * 0.5, 0],
        halfExtents: [L.footSpan * 0.92, L.topBotY * 0.5, L.footSpan * 0.92],
        layer: 'prop'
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