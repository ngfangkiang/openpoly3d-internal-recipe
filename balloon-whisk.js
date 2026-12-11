// Asset: balloon_whisk | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial kitchenware showcase: ergonomic handle, ferrule rivets, interleaved balloon wire loops, optional weighted countertop stand.
export const meta = {
    id: 'balloon_whisk',
    name: 'Artisan Balloon Whisk',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_tool'],
    sceneTags: ['kitchen', 'baking', 'utensil', 'whisk', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artisan_walnut', options: ['artisan_walnut', 'chef_stainless', 'pastel_mint', 'copper_patisserie'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wireCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        balloonFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Walnut Hero', values: { colorway: 'artisan_walnut', accentColor: '', wireCount: 8, balloonFullness: 1.0, hasStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Mint French Whisk', values: { colorway: 'pastel_mint', accentColor: '', wireCount: 6, balloonFullness: 0.78, hasStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Copper Patisserie', values: { colorway: 'copper_patisserie', accentColor: '', wireCount: 12, balloonFullness: 1.28, hasStand: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Chef Stainless Night Display', values: { colorway: 'chef_stainless', accentColor: '#00E5FF', wireCount: 8, balloonFullness: 1.05, hasStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standalone 10-Wire Whisk', values: { colorway: 'artisan_walnut', accentColor: '#FF9E2C', wireCount: 10, balloonFullness: 1.15, hasStand: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ceramic_mixing_bowl', 'digital_kitchen_scale', 'silicone_pastry_spatula', 'rolling_pin_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artisan_walnut', 'chef_stainless', 'pastel_mint', 'copper_patisserie'], 'artisan_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wireCount = clampInt(options.wireCount, 6, 12, 8);
    const balloonFullness = clamp(options.balloonFullness, 0.75, 1.30, 1.0);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wireCount, balloonFullness, hasStand, nightMode, scale: S });

    const PALETTES = {
        artisan_walnut: { handle: '#8B5A32', grip: '#2D3138', metal: '#C6D0DA', wire: '#D6DFE8', trim: '#D4A24C', plinth: '#262A32', glow: '#FF9E2C', handleRough: 0.72, handleMetal: 0.04, handleMicro: 'wood' },
        chef_stainless: { handle: '#A9B6C4', grip: '#22262E', metal: '#C4CED8', wire: '#DCE4EC', trim: '#525964', plinth: '#1E232B', glow: '#00E5FF', handleRough: 0.30, handleMetal: 0.54, handleMicro: 'metal' },
        pastel_mint: { handle: '#76C7B7', grip: '#F2EFE9', metal: '#C8D2DC', wire: '#DCE4EC', trim: '#E5B869', plinth: '#2E363E', glow: '#5CE1E6', handleRough: 0.44, handleMetal: 0.04, handleMicro: 'rubber' },
        copper_patisserie: { handle: '#6E4726', grip: '#2C2623', metal: '#C87D55', wire: '#D6DFE8', trim: '#D4A24C', plinth: '#2B2420', glow: '#FFB347', handleRough: 0.74, handleMetal: 0.04, handleMicro: 'wood' }
    };
    const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        wireCount,
        hasStand,
        plinthH: hasStand ? 0.115 * S : 0,
        rPlinthBot: 0.215 * S,
        rPlinthTop: 0.185 * S,
        cradleH: 0.105 * S,
        whiskBaseY: hasStand ? 0.125 * S : 0,
        pommelH: 0.042 * S,
        handleH: 0.44 * S,
        rPommel: 0.046 * S,
        rHandleMid: 0.060 * S,
        rHandleNeck: 0.040 * S,
        bolsterH: 0.068 * S,
        ferruleH: 0.072 * S,
        rFerrule: 0.042 * S,
        cageH: 0.54 * S,
        rBalloon: 0.185 * balloonFullness * S,
        rWire: 0.0076 * S,
        rRivet: 0.0085 * S,
        rBadge: 0.028 * S
    });

    const matHandle = makeMat('mat_whisk_handle', pal.handleMicro === 'wood' ? 'wood_natural' : 'primary_surface', {
        color: pal.handle, roughness: pal.handleRough, metalness: pal.handleMetal,
        hdrMetalness: pal.handleMetal > 0.3 ? 0.88 : 0.04,
        microTexture: true, microKind: pal.handleMicro, aoMode: 'warm'
    });
    const matGrip = makeMat('mat_whisk_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_whisk_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matWire = makeMat('mat_whisk_wire', 'metal_hardware', {
        color: pal.wire, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.94
    });
    const matTrim = makeMat('mat_whisk_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_whisk_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_whisk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_whisk_handle) {
            matByName.mat_whisk_handle.color.set(p.handle);
            setBasePbr(matByName.mat_whisk_handle, { roughness: p.handleRough, metalness: p.handleMetal });
        }
        if (matByName.mat_whisk_grip) matByName.mat_whisk_grip.color.set(p.grip);
        if (matByName.mat_whisk_metal) matByName.mat_whisk_metal.color.set(p.metal);
        if (matByName.mat_whisk_wire) matByName.mat_whisk_wire.color.set(p.wire);
        if (matByName.mat_whisk_trim) matByName.mat_whisk_trim.color.set(p.trim);
        if (matByName.mat_whisk_plinth) matByName.mat_whisk_plinth.color.set(p.plinth);
        if (matByName.mat_whisk_glow) {
            matByName.mat_whisk_glow.color.set(g);
            setDayEmissive(matByName.mat_whisk_glow, g, 0.30);
            setNightEmissive(matByName.mat_whisk_glow, g, 1.45);
        }
    });

    const segLathe = lodSeg(24, 14);
    const standNodes = [];

    if (L.hasStand) {
        const plinthGeo = makeLatheProfile([
            [0, 0],
            [L.rPlinthBot * 0.96, 0],
            [L.rPlinthBot, 0.012 * S],
            [L.rPlinthBot * 0.98, L.plinthH * 0.62],
            [L.rPlinthTop, L.plinthH * 0.88],
            [L.rPlinthTop * 0.94, L.plinthH],
            [0, L.plinthH]
        ], segLathe);
        const plinth = markNamedPart(makeMesh('whisk_stand_plinth', plinthGeo, matPlinth));
        animGroup.add(plinth);
        standNodes.push(plinth);

        const footGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.056 * S, 0.007 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const rFoot = L.rPlinthBot * 0.78;
            const foot = makeMesh(`whisk_stand_foot_${i}`, footGeo, matTrim);
            foot.position.set(Math.cos(ang) * rFoot, 0.009 * S, Math.sin(ang) * rFoot);
            foot.rotation.y = -ang;
            animGroup.add(foot);
        }
        footGeo.dispose();

        const glowRingGeo = new THREE.TorusGeometry(L.rPlinthTop * 0.96, 0.0075 * S, 8, segLathe);
        const glowRing = markNamedPart(makeMesh('whisk_stand_glow_ring', glowRingGeo, matGlow, false));
        glowRing.rotation.x = Math.PI * 0.5;
        glowRing.position.set(0, L.plinthH * 0.86, 0);
        animGroup.add(glowRing);
        glowRingGeo.dispose();

        const cradleGeo = makeLatheProfile([
            [0, 0],
            [0.095 * S, 0],
            [0.088 * S, 0.022 * S],
            [0.068 * S, 0.048 * S],
            [0.072 * S, L.cradleH],
            [0.062 * S, L.cradleH],
            [0.054 * S, 0.028 * S],
            [0, 0.028 * S]
        ], segLathe);
        const cradle = markNamedPart(makeMesh('whisk_stand_cradle', cradleGeo, matMetal));
        cradle.position.set(0, L.plinthH - 0.010 * S, 0);
        animGroup.add(cradle);
        standNodes.push(cradle);

        const cradleRimGeo = new THREE.TorusGeometry(0.068 * S, 0.007 * S, 8, segLathe);
        const cradleRim = makeMesh('whisk_stand_cradle_rim', cradleRimGeo, matTrim);
        cradleRim.rotation.x = Math.PI * 0.5;
        cradleRim.position.set(0, L.plinthH + L.cradleH - 0.012 * S, 0);
        animGroup.add(cradleRim);
        cradleRimGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('whisk_plaque_bezel', makeRoundedBox(0.18 * S, 0.062 * S, 0.028 * S, 0.008 * S, 2, 2.5), matTrim));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.012 * S, [0, -0.004 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_whisk_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F4F7FA';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BALLOON WHISK', w * 0.5, h * 0.38, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText(`PRO SERIES · ${L.wireCount}-WIRE`, w * 0.5, h * 0.72, w - 64);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('whisk_plaque_face', plaqueBezel, matPlaque, [0.156 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearPlate = makeMesh('whisk_stand_rear_plate', makeRoundedBox(0.11 * S, 0.042 * S, 0.022 * S, 0.006 * S, 2, 2.4), matMetal);
        mountOnBounds(rearPlate, plinth, '-z', 0.010 * S, [0, -0.004 * S, 0], animGroup);
    }

    const y0 = L.whiskBaseY;
    const pommelGeo = makeLatheProfile([
        [0, 0],
        [L.rPommel * 0.88, 0],
        [L.rPommel * 1.02, 0.008 * S],
        [L.rPommel * 1.04, L.pommelH * 0.65],
        [L.rPommel * 0.96, L.pommelH],
        [0, L.pommelH]
    ], segLathe);
    const pommelCap = markNamedPart(makeMesh('whisk_pommel_cap', pommelGeo, matMetal));
    pommelCap.position.set(0, y0, 0);
    animGroup.add(pommelCap);

    const pommelRingGeo = new THREE.TorusGeometry(L.rPommel * 1.03, 0.0065 * S, 8, segLathe);
    const pommelRing = makeMesh('whisk_pommel_ring', pommelRingGeo, matTrim);
    pommelRing.rotation.x = Math.PI * 0.5;
    pommelRing.position.set(0, y0 + L.pommelH * 0.92, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const bailAnchorY = y0 + L.pommelH * 0.55;
    const bailPts = [
        [-L.rPommel * 0.55, bailAnchorY, -L.rPommel * 0.72],
        [-L.rPommel * 0.68, bailAnchorY + 0.012 * S, -L.rPommel * 1.38],
        [0, bailAnchorY + 0.022 * S, -L.rPommel * 1.72],
        [L.rPommel * 0.68, bailAnchorY + 0.012 * S, -L.rPommel * 1.38],
        [L.rPommel * 0.55, bailAnchorY, -L.rPommel * 0.72]
    ];
    const hangBail = markNamedPart(makeMesh('whisk_hang_loop', makeTaperedTube(bailPts, 0.0065 * S, 16, 7, { profile: 'round' }), matWire));
    animGroup.add(hangBail);

    const yHandleBot = y0 + L.pommelH - 0.006 * S;
    const handleGeo = makeLatheProfile([
        [0, 0],
        [L.rPommel * 0.94, 0],
        [L.rHandleMid * 0.88, L.handleH * 0.16],
        [L.rHandleMid, L.handleH * 0.44],
        [L.rHandleMid * 0.96, L.handleH * 0.68],
        [L.rHandleNeck * 1.08, L.handleH * 0.88],
        [L.rHandleNeck, L.handleH],
        [0, L.handleH]
    ], segLathe);
    const handleBody = markNamedPart(makeMesh('whisk_handle_body', handleGeo, matHandle));
    handleBody.position.set(0, yHandleBot, 0);
    animGroup.add(handleBody);

    const gripBotY = yHandleBot + L.handleH * 0.36;
    const gripH = L.handleH * 0.36;
    const gripGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleMid * 1.06, 0],
        [L.rHandleMid * 1.11, gripH * 0.25],
        [L.rHandleMid * 1.10, gripH * 0.75],
        [L.rHandleMid * 1.02, gripH],
        [0, gripH]
    ], segLathe);
    const gripBand = markNamedPart(makeMesh('whisk_grip_band', gripGeo, matGrip));
    gripBand.position.set(0, gripBotY, 0);
    animGroup.add(gripBand);

    const gripRingBotGeo = new THREE.TorusGeometry(L.rHandleMid * 1.07, 0.0065 * S, 8, segLathe);
    const gripRingBot = makeMesh('whisk_handle_ring_bot', gripRingBotGeo, matTrim);
    gripRingBot.rotation.x = Math.PI * 0.5;
    gripRingBot.position.set(0, gripBotY + 0.004 * S, 0);
    const gripRingTopGeo = new THREE.TorusGeometry(L.rHandleMid * 1.03, 0.0065 * S, 8, segLathe);
    const gripRingTop = makeMesh('whisk_handle_ring_top', gripRingTopGeo, matTrim);
    gripRingTop.rotation.x = Math.PI * 0.5;
    gripRingTop.position.set(0, gripBotY + gripH - 0.004 * S, 0);
    animGroup.add(gripRingBot, gripRingTop);
    gripRingBotGeo.dispose();
    gripRingTopGeo.dispose();

    const thumbPad = makeMesh('whisk_thumb_pad', makeRoundedBox(0.044 * S, 0.078 * S, 0.018 * S, 0.008 * S, 2, 2.5), matTrim);
    thumbPad.position.set(0, gripBotY + gripH * 0.56, L.rHandleMid * 1.07);
    animGroup.add(thumbPad);

    const rearRibGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(`whisk_rear_grip_rib_${r}`, rearRibGeo, matMetal);
        rib.position.set(0, gripBotY + gripH * (0.28 + r * 0.22), -L.rHandleMid * 1.07);
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const badgeHousingGeo = makeLatheProfile([
        [0, 0],
        [L.rBadge, 0],
        [L.rBadge * 1.04, 0.008 * S],
        [L.rBadge * 0.92, 0.016 * S],
        [0, 0.016 * S]
    ], 18);
    const brandBadge = markNamedPart(makeMesh('whisk_brand_badge', badgeHousingGeo, matTrim));
    brandBadge.rotation.x = Math.PI * 0.5;
    brandBadge.position.set(0, yHandleBot + L.handleH * 0.82, L.rHandleNeck * 1.02);
    animGroup.add(brandBadge);

    const matBrandDecal = makeCanvasDecal('mat_whisk_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F7F9FC';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP', w * 0.5, h * 0.52, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('whisk_brand_decal', brandBadge, matBrandDecal, [L.rBadge * 1.65, L.rBadge * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const yBolsterBot = yHandleBot + L.handleH - 0.008 * S;
    const bolsterGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleNeck * 1.02, 0],
        [L.rHandleNeck * 1.18, L.bolsterH * 0.35],
        [L.rFerrule * 1.14, L.bolsterH * 0.72],
        [L.rFerrule, L.bolsterH],
        [0, L.bolsterH]
    ], segLathe);
    const bolster = markNamedPart(makeMesh('whisk_bolster', bolsterGeo, matTrim));
    bolster.position.set(0, yBolsterBot, 0);
    animGroup.add(bolster);

    const yFerruleBot = yBolsterBot + L.bolsterH - 0.006 * S;
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rFerrule * 1.02, 0],
        [L.rFerrule * 1.06, L.ferruleH * 0.45],
        [L.rFerrule * 1.08, L.ferruleH * 0.88],
        [L.rFerrule * 0.96, L.ferruleH],
        [0, L.ferruleH]
    ], segLathe);
    const ferrule = markNamedPart(makeMesh('whisk_ferrule_collar', ferruleGeo, matMetal));
    ferrule.position.set(0, yFerruleBot, 0);
    animGroup.add(ferrule);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let k = 0; k < 4; k++) {
        const ang = k * Math.PI * 0.5 + Math.PI * 0.25;
        const rivet = makeMesh(`whisk_ferrule_rivet_${k}`, rivetGeo, matTrim);
        rivet.position.set(Math.cos(ang) * L.rFerrule * 1.04, yFerruleBot + L.ferruleH * 0.52, Math.sin(ang) * L.rFerrule * 1.04);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const yHeadOrigin = yFerruleBot + L.ferruleH - 0.004 * S;
    const headPivot = markNamedPart(mountPivotAtLocal('whisk_head_pivot', animGroup, [0, yHeadOrigin, 0], {
        role: 'rotary_head', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const sealGeo = makeLatheProfile([
        [0, 0],
        [L.rFerrule * 0.92, 0],
        [L.rFerrule * 0.86, 0.014 * S],
        [0, 0.018 * S]
    ], segLathe);
    headPivot.add(makeMesh('whisk_ferrule_seal', sealGeo, matGrip));

    const finialGeo = makeLatheProfile([
        [0, 0],
        [L.rFerrule * 0.44, 0],
        [L.rFerrule * 0.30, 0.036 * S],
        [0.006 * S, 0.064 * S],
        [0, 0.068 * S]
    ], 14);
    const finial = makeMesh('whisk_ferrule_finial', finialGeo, matTrim);
    finial.position.set(0, 0.012 * S, 0);
    headPivot.add(finial);

    const anchorRingGeo = new THREE.TorusGeometry(L.rFerrule * 0.72, 0.006 * S, 8, segLathe);
    const anchorRing = makeMesh('whisk_wire_collar_ring', anchorRingGeo, matTrim);
    anchorRing.rotation.x = Math.PI * 0.5;
    anchorRing.position.set(0, 0.022 * S, 0);
    headPivot.add(anchorRing);
    anchorRingGeo.dispose();

    const wireTubularSeg = lodSeg(22, 14);
    const wireRadialSeg = lodSeg(7, 6);
    const rAnchor = L.rFerrule * 0.66;

    for (let i = 0; i < L.wireCount; i++) {
        const theta = (i / L.wireCount) * Math.PI;
        const cT = Math.cos(theta);
        const sT = Math.sin(theta);
        const tierRatio = i / Math.max(1, L.wireCount - 1);
        const rLoopBelly = L.rBalloon * (1.0 - tierRatio * 0.14);
        const yApex = L.cageH - i * (L.rWire * 1.15);

        const pts = [
            [cT * rAnchor, -0.014 * S, sT * rAnchor],
            [cT * (rAnchor * 1.18), yApex * 0.14, sT * (rAnchor * 1.18)],
            [cT * (rLoopBelly * 0.72), yApex * 0.36, sT * (rLoopBelly * 0.72)],
            [cT * rLoopBelly, yApex * 0.62, sT * rLoopBelly],
            [cT * (rLoopBelly * 0.86), yApex * 0.84, sT * (rLoopBelly * 0.86)],
            [cT * (rLoopBelly * 0.42), yApex * 0.97, sT * (rLoopBelly * 0.42)],
            [0, yApex, 0],
            [-cT * (rLoopBelly * 0.42), yApex * 0.97, -sT * (rLoopBelly * 0.42)],
            [-cT * (rLoopBelly * 0.86), yApex * 0.84, -sT * (rLoopBelly * 0.86)],
            [-cT * rLoopBelly, yApex * 0.62, -sT * rLoopBelly],
            [-cT * (rLoopBelly * 0.72), yApex * 0.36, -sT * (rLoopBelly * 0.72)],
            [-cT * (rAnchor * 1.18), yApex * 0.14, -sT * (rAnchor * 1.18)],
            [-cT * rAnchor, -0.014 * S, -sT * rAnchor]
        ];
        const loopGeo = makeTaperedTube(pts, L.rWire, wireTubularSeg, wireRadialSeg, { profile: 'round' });
        headPivot.add(makeMesh(`whisk_wire_loop_${i}`, loopGeo, matWire));
    }

    const totalTopY = yHeadOrigin + L.cageH;
    addSocket('label_anchor', animGroup, [0, totalTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, yHandleBot + L.handleH * 0.50, 0], [0, 0, 0], { provides: 'tool' });

    addAutoCollider([pommelCap, handleBody, bolster, ferrule, headPivot], { name: 'col_whisk_main', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });
    if (L.hasStand && standNodes.length > 0) {
        addAutoCollider(standNodes, { name: 'col_whisk_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}