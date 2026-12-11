// Asset: poolside_lounge_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: hinge_mechanism
// Reclining teak resort sun lounger with slide-out drink tray, bolster pillow & sun shade

export const meta = {
    id: 'poolside_lounge_chair',
    name: 'Poolside Lounge Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'reclining_backrest', 'slide_drink_tray'],
    sceneTags: ['poolside', 'lounge', 'chair', 'resort', 'furniture', 'teak', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'teak_riviera', options: ['teak_riviera', 'coral_cabana', 'midnight_spa'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.78, min: 0.68, max: 0.90, step: 0.06 },
        hasSunShade: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Riviera Teak Lounger', values: { colorway: 'teak_riviera', accentColor: '', widthSpan: 0.78, hasSunShade: true, openAmount: 0.45, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Flat Sunbathing Deck', values: { colorway: 'coral_cabana', accentColor: '', widthSpan: 0.68, hasSunShade: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cabana Upright', values: { colorway: 'teak_riviera', accentColor: '#FF9E2C', widthSpan: 0.90, hasSunShade: true, openAmount: 0.90, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Midnight Poolside Spa', values: { colorway: 'midnight_spa', accentColor: '#00E5FF', widthSpan: 0.80, hasSunShade: true, openAmount: 0.60, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Coral Sunbed', values: { colorway: 'coral_cabana', accentColor: '#FF8A80', widthSpan: 0.84, hasSunShade: false, openAmount: 0.30, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['resort_pool_umbrella', 'teak_poolside_side_table', 'cabana_towel_rack', 'tropical_tiki_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['teak_riviera', 'coral_cabana', 'midnight_spa'], 'teak_riviera');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.68, 0.90, 0.78);
    const hasSunShade = options.hasSunShade !== undefined ? Boolean(options.hasSunShade) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSunShade, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        teak_riviera: {
            wood: '#9C6B3F', woodDark: '#6E4726', cushion: '#FFF6E5', towel: '#2F6FD6',
            metal: '#D4A24C', rubber: '#3A414A', juice: '#FF9E2C', glow: '#FF9E2C'
        },
        coral_cabana: {
            wood: '#C8A47A', woodDark: '#8F6B43', cushion: '#FFF4EC', towel: '#E05A52',
            metal: '#C2CDD8', rubber: '#444B56', juice: '#FF6B7A', glow: '#FFD166'
        },
        midnight_spa: {
            wood: '#4B3A2E', woodDark: '#2E231C', cushion: '#DCE3EC', towel: '#2B5B6C',
            metal: '#B8C4D0', rubber: '#262B33', juice: '#00C8D7', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.teak_riviera;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = roleProfile && roleProfile.smoothness ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.35) : 2.35;

    const L = strictLayout({
        S,
        chairW: widthSpan * S,
        halfW: widthSpan * 0.5 * S,
        chairL: 1.92 * S,
        halfL: 0.96 * S,
        frameTopY: 0.34 * S,
        railW: 0.056 * S,
        railH: 0.072 * S,
        cushionH: 0.090 * S,
        seatTopY: 0.43 * S,
        hingeZ: -0.14 * S,
        backLen: 0.78 * S,
        seatLen: 1.06 * S,
        rWheel: 0.075 * S,
        legFrontZ: 0.76 * S,
        legRearZ: -0.76 * S,
        stretcherY: 0.14 * S,
        trayW: 0.32 * S,
        trayH: 0.042 * S,
        trayD: 0.28 * S,
        trayStroke: 0.26 * S,
        reclineMinRad: 0.28,
        reclineMaxRad: 1.08,
        reclineRad: 0.28 + openAmount * (1.08 - 0.28)
    });

    const matWood = makeMat('mat_lounge_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_lounge_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matCushion = makeMat('mat_lounge_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matTowel = makeMat('mat_lounge_towel', 'secondary_trim', {
        color: pal.towel, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_lounge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_lounge_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matJuice = makeMat('mat_lounge_juice', 'organic_skin', {
        color: pal.juice, roughness: 0.16, metalness: 0.04
    });
    const matGlass = makeMat('mat_lounge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_lounge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matStripeDecal = makeCanvasDecal('mat_resort_stripe_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.towel;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        const stripeH = Math.floor(h * 0.11);
        ctx.fillRect(0, Math.floor(h * 0.12), w, stripeH);
        ctx.fillRect(0, Math.floor(h * 0.77), w, stripeH);
        ctx.fillStyle = pal.metal;
        ctx.fillRect(0, Math.floor(h * 0.25), w, Math.floor(h * 0.03));
        ctx.fillRect(0, Math.floor(h * 0.72), w, Math.floor(h * 0.03));
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = Math.max(4, Math.floor(w * 0.015));
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.floor(h * 0.08)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESORT', w * 0.5, h * 0.5, w * 0.65);
    }, { width: 512, height: 256, roughness: 0.85, metalness: 0.01, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.teak_riviera;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lounge_wood) matByName.mat_lounge_wood.color.set(p.wood);
        if (matByName.mat_lounge_wood_dark) matByName.mat_lounge_wood_dark.color.set(p.woodDark);
        if (matByName.mat_lounge_cushion) matByName.mat_lounge_cushion.color.set(p.cushion);
        if (matByName.mat_lounge_towel) matByName.mat_lounge_towel.color.set(p.towel);
        if (matByName.mat_lounge_metal) matByName.mat_lounge_metal.color.set(p.metal);
        if (matByName.mat_lounge_rubber) matByName.mat_lounge_rubber.color.set(p.rubber);
        if (matByName.mat_lounge_juice) matByName.mat_lounge_juice.color.set(p.juice);
        if (matByName.mat_lounge_glow) {
            matByName.mat_lounge_glow.color.set(g);
            setDayEmissive(matByName.mat_lounge_glow, g, 0.20);
            setNightEmissive(matByName.mat_lounge_glow, g, 1.45);
        }
    });

    // ---- 1. Primary Teak Frame, Slats, Legs & Rear Wheels ----
    const railY = L.frameTopY - L.railH * 0.5;
    const railX = L.halfW - L.railW * 0.5;
    const innerSpan = L.chairW - L.railW * 2;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(
            `lounge_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.chairL, 0.014 * S, 2, smooth)),
            matWood
        ));
        rail.position.set(sgn * railX, railY, 0);
        animGroup.add(rail);

        const ratchetBar = makeMesh(
            `lounge_ratchet_${tag}`,
            makeRoundedBox(0.022 * S, 0.026 * S, 0.44 * S, 0.006 * S, 1, 2.5),
            matWoodDark
        );
        ratchetBar.position.set(sgn * (railX - L.railW * 0.5 - 0.008 * S), railY + 0.008 * S, -0.50 * S);
        animGroup.add(ratchetBar);

        const stripGlow = makeMesh(
            `lounge_led_strip_${tag}`,
            makeRoundedBox(0.012 * S, 0.010 * S, 0.55 * S, 0.004 * S, 1, 2.4),
            matGlow, false
        );
        stripGlow.position.set(sgn * (railX - 0.004 * S), railY - L.railH * 0.5 - 0.003 * S, 0.08 * S);
        animGroup.add(stripGlow);
    }

    const crossZPositions = [L.halfL - 0.06 * S, 0.36 * S, L.hingeZ + 0.04 * S, -L.halfL + 0.06 * S];
    crossZPositions.forEach((cz, idx) => {
        const beam = makeMesh(
            `lounge_crossbeam_${idx + 1}`,
            makeRoundedBox(innerSpan + 0.024 * S, L.railH * 0.82, 0.052 * S, 0.010 * S, 1, 2.5),
            matWoodDark
        );
        beam.position.set(0, railY, cz);
        animGroup.add(beam);
    });

    const slatCount = 6;
    const slatStartZ = L.hingeZ + 0.14 * S;
    const slatEndZ = L.halfL - 0.12 * S;
    for (let i = 0; i < slatCount; i++) {
        const u = slatCount > 1 ? i / (slatCount - 1) : 0.5;
        const sz = slatStartZ + u * (slatEndZ - slatStartZ);
        const slat = makeMesh(
            `lounge_deck_slat_${i + 1}`,
            makeRoundedBox(innerSpan + 0.016 * S, 0.022 * S, 0.085 * S, 0.006 * S, 1, 2.4),
            matWood
        );
        slat.position.set(0, L.frameTopY - 0.016 * S, sz);
        animGroup.add(slat);
    }

    // Front Turned Legs + Brass Ferrules & Rear Legs + Transport Wheels
    const legTopY = railY + 0.010 * S;
    const frontLegGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.045 * S],
        [0.032 * S, legTopY * 0.65], [0.036 * S, legTopY], [0, legTopY]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.050 * S], [0, 0.050 * S]
    ], 12);
    const rearLegH = legTopY - L.rWheel;
    const rearLegGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, rearLegH * 0.5],
        [0.036 * S, rearLegH], [0, rearLegH]
    ], 12);
    const wheelRimGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rWheel * 0.72, -0.022 * S], [L.rWheel, -0.016 * S],
        [L.rWheel, 0.016 * S], [L.rWheel * 0.72, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const wheelHubGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rWheel * 0.44, -0.026 * S], [L.rWheel * 0.44, 0.026 * S], [0, 0.026 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * railX;

        const legF = markNamedPart(makeMesh(`lounge_leg_f_${tag}`, frontLegGeo, matWoodDark));
        legF.position.set(lx, 0, L.legFrontZ);
        const ferF = makeMesh(`lounge_ferrule_f_${tag}`, ferruleGeo, matMetal);
        ferF.position.set(lx, 0, L.legFrontZ);
        animGroup.add(legF, ferF);

        const legB = markNamedPart(makeMesh(`lounge_leg_b_${tag}`, rearLegGeo, matWoodDark));
        legB.position.set(lx, L.rWheel, L.legRearZ);
        animGroup.add(legB);

        const wheelX = sgn * (railX + 0.038 * S);
        const wheelRim = markNamedPart(makeMesh(`lounge_wheel_${tag}`, wheelRimGeo, matRubber));
        wheelRim.rotation.z = Math.PI * 0.5;
        wheelRim.position.set(wheelX, L.rWheel, L.legRearZ);
        const wheelHub = makeMesh(`lounge_wheel_hub_${tag}`, wheelHubGeo, matMetal);
        wheelHub.rotation.z = Math.PI * 0.5;
        wheelHub.position.set(wheelX, L.rWheel, L.legRearZ);
        animGroup.add(wheelRim, wheelHub);

        makeStrutBetween(
            `lounge_stretcher_${tag}`,
            [lx, L.stretcherY, L.legRearZ],
            [lx, L.stretcherY, L.legFrontZ],
            0.016 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
        );
    }

    makeStrutBetween(
        'lounge_rear_axle',
        [-(railX + 0.048 * S), L.rWheel, L.legRearZ],
        [railX + 0.048 * S, L.rWheel, L.legRearZ],
        0.014 * S, matMetal, { parent: animGroup, embed: 0.010 * S }
    );
    makeStrutBetween(
        'lounge_front_stretcher',
        [-railX, L.stretcherY, L.legFrontZ],
        [railX, L.stretcherY, L.legFrontZ],
        0.015 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
    );

    frontLegGeo.dispose();
    ferruleGeo.dispose();
    rearLegGeo.dispose();
    wheelRimGeo.dispose();
    wheelHubGeo.dispose();

    // Sculpted Curved Teak Armrests
    const armY = L.frameTopY + 0.21 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.halfW + 0.018 * S);
        const armCurvePts = [
            [ax, armY - 0.02 * S, -0.26 * S],
            [ax, armY + 0.012 * S, -0.02 * S],
            [ax, armY + 0.008 * S, 0.26 * S],
            [ax, armY - 0.016 * S, 0.44 * S]
        ];
        const armBar = markNamedPart(makeMesh(
            `lounge_armrest_${tag}`,
            makeTaperedTube(armCurvePts, 0.024 * S, 14, 10, { profile: 'rect', aspect: 0.58, normalHint: [0, 1, 0], capEnds: true }),
            matWood
        ));
        animGroup.add(armBar);

        makeStrutBetween(
            `lounge_arm_post_f_${tag}`,
            [sgn * railX, L.frameTopY - 0.012 * S, 0.36 * S],
            [ax, armY - 0.004 * S, 0.36 * S],
            0.016 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S }
        );
        makeStrutBetween(
            `lounge_arm_post_b_${tag}`,
            [sgn * railX, L.frameTopY - 0.012 * S, -0.18 * S],
            [ax, armY - 0.012 * S, -0.20 * S],
            0.016 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S }
        );
    }

    // ---- 2. Plump Seat Cushion, Quilted Tufts & Folded Resort Towel ----
    const seatCushionW = L.chairW - 0.06 * S;
    const seatCushionCenterZ = L.hingeZ + 0.03 * S + L.seatLen * 0.5;
    const seatCushion = markNamedPart(makeMesh(
        'lounge_seat_cushion',
        makeRoundedBox(seatCushionW, L.cushionH, L.seatLen, 0.036 * S, 3, 2.2),
        matCushion
    ));
    seatCushion.position.set(0, L.frameTopY + L.cushionH * 0.5 - 0.004 * S, seatCushionCenterZ);
    animGroup.add(seatCushion);

    const tuftGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const tz of [0.18 * S, 0.58 * S]) {
            const tuft = makeMesh(`seat_tuft_${sx > 0 ? 'l' : 'r'}_${tz > 0.3 * S ? 'f' : 'm'}`, tuftGeo, matTowel);
            tuft.scale.set(1.0, 0.45, 1.0);
            tuft.position.set(sx * seatCushionW * 0.24, L.seatTopY - 0.003 * S, tz);
            animGroup.add(tuft);
        }
    }
    tuftGeo.dispose();

    const towelW = seatCushionW * 0.92;
    const towelD = 0.34 * S;
    const towelMesh = markNamedPart(makeMesh(
        'lounge_folded_towel',
        makeRoundedBox(towelW, 0.026 * S, towelD, 0.012 * S, 2, 2.2),
        matTowel
    ));
    towelMesh.position.set(0.012 * S, L.seatTopY + 0.009 * S, 0.64 * S);
    towelMesh.rotation.y = 0.04;
    animGroup.add(towelMesh);

    mountSurfaceDecal('towel_resort_stripe_decal', towelMesh, matStripeDecal, [towelW * 0.86, towelD * 0.78], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 3. Reclining Backrest Assembly (lid_pivot -> backrest_recline_offset) ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.frameTopY, L.hingeZ], {
        role: 'recline_backrest', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 68] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [L.reclineRad, 0, 0] });

    const hingeKnuckleGeo = makeLatheProfile([
        [0, -0.024 * S], [0.018 * S, -0.024 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knuckle = makeMesh(`backrest_hinge_${tag}`, hingeKnuckleGeo, matMetal);
        knuckle.rotation.z = Math.PI * 0.5;
        knuckle.position.set(sgn * (railX - L.railW * 0.5), L.frameTopY, L.hingeZ);
        animGroup.add(knuckle);

        const stile = markNamedPart(makeMesh(
            `backrest_stile_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, L.backLen, 0.010 * S, 2, smooth)),
            matWood
        ));
        stile.position.set(sgn * (L.halfW - 0.072 * S), 0.016 * S, -L.backLen * 0.5);
        backrestOff.add(stile);
    }
    hingeKnuckleGeo.dispose();

    const backInnerW = L.chairW - 0.14 * S;
    const backTopRail = markNamedPart(makeMesh(
        'backrest_top_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(backInnerW + 0.04 * S, 0.046 * S, 0.056 * S, 0.012 * S, 2, smooth)),
        matWood
    ));
    backTopRail.position.set(0, 0.016 * S, -L.backLen + 0.028 * S);
    backrestOff.add(backTopRail);

    for (let i = 0; i < 4; i++) {
        const bz = -0.14 * S - i * 0.16 * S;
        const bSlat = makeMesh(
            `backrest_slat_${i + 1}`,
            makeRoundedBox(backInnerW + 0.01 * S, 0.018 * S, 0.080 * S, 0.006 * S, 1, 2.4),
            matWoodDark
        );
        bSlat.position.set(0, 0.010 * S, bz);
        backrestOff.add(bSlat);
    }

    // Rear Mechanical Support Prop Bar (connects backrest rear to ratchet rack for Back 3/4 craft)
    const propAttachLocalZ = -L.backLen * 0.56;
    const propWorldY = L.frameTopY + (-propAttachLocalZ) * Math.sin(L.reclineRad);
    const propWorldZ = L.hingeZ + propAttachLocalZ * Math.cos(L.reclineRad);
    const rackSeatZ = clamp(propWorldZ - 0.14 * S, -0.70 * S, -0.30 * S, -0.52 * S);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (railX - L.railW * 0.5 - 0.008 * S);
        makeStrutBetween(
            `backrest_prop_strut_${tag}`,
            [px, propWorldY - 0.01 * S, propWorldZ],
            [px, railY + 0.018 * S, rackSeatZ],
            0.011 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
        );
    }
    makeStrutBetween(
        'backrest_prop_crossbar',
        [-(railX - L.railW * 0.5 - 0.008 * S), railY + 0.018 * S, rackSeatZ],
        [railX - L.railW * 0.5 - 0.008 * S, railY + 0.018 * S, rackSeatZ],
        0.011 * S, matMetal, { parent: animGroup, embed: 0.010 * S }
    );

    const backCushion = markNamedPart(makeMesh(
        'backrest_cushion',
        makeRoundedBox(seatCushionW, L.cushionH * 0.94, L.backLen - 0.04 * S, 0.036 * S, 3, 2.2),
        matCushion
    ));
    backCushion.position.set(0, 0.016 * S + L.cushionH * 0.5, -L.backLen * 0.5 - 0.01 * S);
    backrestOff.add(backCushion);

    const rBolster = 0.056 * S;
    const bolsterLen = seatCushionW * 0.68;
    const bolsterGeo = makeLatheProfile([
        [0, -bolsterLen * 0.5], [rBolster * 0.72, -bolsterLen * 0.48],
        [rBolster, -bolsterLen * 0.34], [rBolster * 1.04, 0],
        [rBolster, bolsterLen * 0.34], [rBolster * 0.72, bolsterLen * 0.48], [0, bolsterLen * 0.5]
    ], 14);
    const bolsterMesh = markNamedPart(makeMesh('headrest_bolster_pillow', bolsterGeo, matTowel));
    bolsterMesh.rotation.z = Math.PI * 0.5;
    bolsterMesh.position.set(0, 0.016 * S + L.cushionH + rBolster * 0.68, -L.backLen + 0.14 * S);
    backrestOff.add(bolsterMesh);
    bolsterGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strap = makeMesh(
            `headrest_strap_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.026 * S, 0.068 * S, 0.14 * S, 0.006 * S, 1, 2.4),
            matTowel
        );
        strap.position.set(sgn * bolsterLen * 0.34, 0.016 * S + L.cushionH * 0.62, -L.backLen + 0.08 * S);
        backrestOff.add(strap);
    }

    // ---- 4. Optional Overhead Sun Shade Canopy (Structure Knob) ----
    if (hasSunShade) {
        const shadeGroup = makeOffsetGroup(backrestOff, 'sun_shade_assembly', {
            pos: [0, 0.04 * S, -L.backLen + 0.10 * S],
            rot: [-L.reclineRad * 0.52, 0, 0]
        });
        const hoopHalfW = L.halfW - 0.036 * S;
        const shadeH = 0.44 * S;
        const shadeDepth = 0.52 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bracket = makeMesh(
                `shade_bracket_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.4)),
                matMetal
            );
            bracket.position.set(sgn * hoopHalfW, 0, 0);
            shadeGroup.add(bracket);
        }

        const frontHoopPts = [
            [-hoopHalfW, 0, 0],
            [-hoopHalfW, shadeH * 0.72, shadeDepth * 0.55],
            [-hoopHalfW * 0.72, shadeH, shadeDepth],
            [0, shadeH + 0.03 * S, shadeDepth],
            [hoopHalfW * 0.72, shadeH, shadeDepth],
            [hoopHalfW, shadeH * 0.72, shadeDepth * 0.55],
            [hoopHalfW, 0, 0]
        ];
        const rearHoopPts = [
            [-hoopHalfW, 0, 0],
            [-hoopHalfW, shadeH * 0.85, 0.02 * S],
            [-hoopHalfW * 0.72, shadeH + 0.02 * S, 0.06 * S],
            [0, shadeH + 0.05 * S, 0.06 * S],
            [hoopHalfW * 0.72, shadeH + 0.02 * S, 0.06 * S],
            [hoopHalfW, shadeH * 0.85, 0.02 * S],
            [hoopHalfW, 0, 0]
        ];
        const frontHoop = markNamedPart(makeMesh(
            'shade_hoop_front',
            makeTaperedTube(frontHoopPts, 0.011 * S, 20, 8, { capEnds: true }),
            matMetal
        ));
        const rearHoop = makeMesh(
            'shade_hoop_rear',
            makeTaperedTube(rearHoopPts, 0.011 * S, 20, 8, { capEnds: true }),
            matMetal
        );
        shadeGroup.add(frontHoop, rearHoop);

        const canopyMesh = markNamedPart(makeMesh(
            'shade_fabric_canopy',
            makeCurvedPatch(hoopHalfW * 2.02, shadeDepth * 1.06, 0.014 * S, 0.14 * S, 0.06 * S, { segX: 12, segY: 8 }),
            matTowel
        ));
        canopyMesh.rotation.x = Math.PI * 0.5;
        canopyMesh.position.set(0, shadeH + 0.036 * S, shadeDepth * 0.52);
        shadeGroup.add(canopyMesh);

        const valenceMesh = makeMesh(
            'shade_front_valence',
            makeRoundedBox(hoopHalfW * 1.98, 0.068 * S, 0.014 * S, 0.005 * S, 1, 2.4),
            matCushion
        );
        valenceMesh.position.set(0, shadeH - 0.012 * S, shadeDepth + 0.008 * S);
        shadeGroup.add(valenceMesh);
    }

    // ---- 5. Pull-Out Side Drink Tray (prismatic_slide) + Tropical Glass & Resort Lantern ----
    const trayY = railY - L.railH * 0.5 - L.trayH * 0.5 - 0.008 * S;
    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [L.halfW - 0.04 * S, trayY, 0.16 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [openAmount * L.trayStroke, 0, 0] });

    const trayBody = markNamedPart(makeMesh(
        'lounge_drink_tray',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.58, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    trayBody.position.set(-L.trayW * 0.5 + 0.02 * S, 0, 0);
    const trayPull = makeMesh(
        'lounge_tray_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.095 * S, 0.005 * S, 1, 2.5)),
        matMetal
    );
    trayPull.position.set(0.026 * S, 0, 0);
    trayOff.add(trayBody, trayPull);

    // Chilled Tropical Drink Glass on Tray
    const trayFloorY = L.trayH * 0.5 - L.trayH * 0.58;
    const cupX = -0.055 * S;
    const cupZ = 0.055 * S;
    const glassGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.036 * S, 0.105 * S], [0.033 * S, 0.105 * S],
        [0.025 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const juiceGeo = makeLatheProfile([
        [0, 0.014 * S], [0.024 * S, 0.014 * S], [0.031 * S, 0.084 * S], [0, 0.084 * S]
    ], 12);
    const drinkGlass = makeMesh('tray_drink_glass', glassGeo, matGlass, false);
    drinkGlass.position.set(cupX, trayFloorY, cupZ);
    const drinkJuice = makeMesh('tray_drink_juice', juiceGeo, matJuice);
    drinkJuice.position.set(cupX, trayFloorY, cupZ);
    trayOff.add(drinkJuice, drinkGlass);
    makeStrutBetween(
        'tray_drink_straw',
        [cupX - 0.008 * S, trayFloorY + 0.03 * S, cupZ],
        [cupX + 0.018 * S, trayFloorY + 0.135 * S, cupZ + 0.010 * S],
        0.004 * S, matTowel, { parent: trayOff, embed: 0.005 * S }
    );
    glassGeo.dispose();
    juiceGeo.dispose();

    // Resort Mini Lantern on Tray (Localized Night Mode Accent)
    const lanX = -0.060 * S;
    const lanZ = -0.062 * S;
    const lanBaseGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.030 * S, 0.018 * S], [0, 0.018 * S]], 12);
    const lanBase = makeMesh('tray_lantern_base', lanBaseGeo, matMetal);
    lanBase.position.set(lanX, trayFloorY, lanZ);
    const lanCap = makeMesh('tray_lantern_cap', lanBaseGeo, matMetal);
    lanCap.position.set(lanX, trayFloorY + 0.072 * S, lanZ);
    const lanShadeGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.058 * S], [0, 0.058 * S]], 12);
    const lanShade = makeMesh('tray_lantern_shade', lanShadeGeo, matGlass, false);
    lanShade.position.set(lanX, trayFloorY + 0.016 * S, lanZ);
    const lanBulb = makeMesh('tray_lantern_bulb', new THREE.SphereGeometry(0.016 * S, 8, 6), matGlow, false);
    lanBulb.position.set(lanX, trayFloorY + 0.044 * S, lanZ);
    trayOff.add(lanBase, lanCap, lanBulb, lanShade);
    lanBaseGeo.dispose();
    lanShadeGeo.dispose();

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.12 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', backrestOff, [0, 0.016 * S + L.cushionH, -L.backLen * 0.52], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cup_slot', trayOff, [cupX, trayFloorY, cupZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('interior_socket', animGroup, [0, L.frameTopY - 0.16 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_lounge_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_lounge_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}