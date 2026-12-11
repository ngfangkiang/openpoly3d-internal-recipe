// Asset: stacked_metal_bunks | Pack: interior | OpenPoly3D V1.0 Recipe
// Stacked tubular steel bunk bed with sliding under-bunk footlocker drawer,
// front access ladder, safety rails, clip-on reading lamps, and rear X-bracing.

export const meta = {
    id: 'stacked_metal_bunks',
    name: 'Stacked Metal Bunks',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bunk_bed', 'seating_edge', 'openable_drawer', 'sleep_station'],
    sceneTags: ['bunk_bed', 'bed', 'metal', 'dorm', 'barracks', 'industrial', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'barracks_steel', options: ['barracks_steel', 'dorm_navy', 'shelter_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.98, min: 1.78, max: 2.18, step: 0.10 },
        tierCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Barracks Twin Bunks', values: { colorway: 'barracks_steel', accentColor: '', widthSpan: 1.98, tierCount: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dorm Bunk', values: { colorway: 'dorm_navy', accentColor: '', widthSpan: 1.78, tierCount: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Triple-Stack Grand Bunk', values: { colorway: 'shelter_industrial', accentColor: '', widthSpan: 2.18, tierCount: 3, openAmount: 0.8, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Lights-Out Reading Shift', values: { colorway: 'barracks_steel', accentColor: '#FF9E2C', widthSpan: 1.98, tierCount: 3, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Campus Navy Bunk', values: { colorway: 'dorm_navy', accentColor: '#00E5FF', widthSpan: 2.08, tierCount: 2, openAmount: 0.6, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['steel_barracks_footlocker', 'dorm_study_desk', 'industrial_wall_locker', 'metal_canteen_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['barracks_steel', 'dorm_navy', 'shelter_industrial'], 'barracks_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.78, 2.18, 1.98);
    const tierCount = clampInt(options.tierCount, 2, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, tierCount, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        barracks_steel: {
            frame: '#4D5B52', hardware: '#B8C4D0', rubber: '#2B3036',
            mattress: '#D9D3C5', blanket: '#5A6B4E', stripe: '#C9A45C',
            pillow: '#EFEAE0', glow: '#FF9E2C', plaqueBg: '#2E3631', plaqueInk: '#E9DFC8'
        },
        dorm_navy: {
            frame: '#334663', hardware: '#C4CFD9', rubber: '#262B33',
            mattress: '#E7E4DC', blanket: '#C93B4B', stripe: '#F2E5C6',
            pillow: '#F7F4EC', glow: '#FFE394', plaqueBg: '#223147', plaqueInk: '#F2E5C6'
        },
        shelter_industrial: {
            frame: '#434A54', hardware: '#D4A24C', rubber: '#25282E',
            mattress: '#CFCBC2', blanket: '#2F6FD6', stripe: '#E8A838',
            pillow: '#EAE6DD', glow: '#FF9E2C', plaqueBg: '#2C3138', plaqueInk: '#E8A838'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.barracks_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isTriple = tierCount >= 3;
    const tier0Y = (isTriple ? 0.34 : 0.36) * S;
    const tierStep = (isTriple ? 0.78 : 0.94) * S;
    const mattH = (isTriple ? 0.115 : 0.13) * S;
    const railH = 0.068 * S;
    const railThick = 0.036 * S;
    const guardH = 0.30 * S;
    const topTierY = tier0Y + (tierCount - 1) * tierStep;
    const totalH = topTierY + guardH + 0.16 * S;

    const L = strictLayout({
        S, tierCount,
        bunkW: widthSpan * S,
        bunkD: 0.98 * S,
        totalH,
        rPost: 0.028 * S,
        postFootH: 0.045 * S,
        tier0Y, tierStep, topTierY,
        railH, railThick, mattH, guardH,
        lowerMattTopY: tier0Y + railH * 0.35 + mattH,
        upperMattTopY: tier0Y + tierStep + railH * 0.35 + mattH,
        drawerW: Math.min(0.86 * S, widthSpan * 0.44 * S),
        drawerH: 0.21 * S,
        drawerD: 0.74 * S,
        drawerStroke: 0.44 * S,
        ladderW: 0.38 * S,
        rLadderRail: 0.017 * S,
        rBrace: 0.011 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matFrame = makeMat('mat_bunk_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_bunk_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_bunk_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMattress = makeMat('mat_bunk_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_bunk_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStripe = makeMat('mat_bunk_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_bunk_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_bunk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bunk_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = Math.max(4, w * 0.02);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.plaqueInk;
        ctx.font = `bold ${Math.round(h * 0.34)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tierCount === 3 ? 'UNIT 03-B' : 'BUNK 01-A', w * 0.5, h * 0.42, w - 36);
        ctx.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
        ctx.fillText('MAX LOAD 150 KG', w * 0.5, h * 0.74, w - 36);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.22, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.barracks_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunk_frame) matByName.mat_bunk_frame.color.set(p.frame);
        if (matByName.mat_bunk_hardware) matByName.mat_bunk_hardware.color.set(p.hardware);
        if (matByName.mat_bunk_mattress) matByName.mat_bunk_mattress.color.set(p.mattress);
        if (matByName.mat_bunk_blanket) matByName.mat_bunk_blanket.color.set(p.blanket);
        if (matByName.mat_bunk_stripe) matByName.mat_bunk_stripe.color.set(p.stripe);
        if (matByName.mat_bunk_pillow) matByName.mat_bunk_pillow.color.set(p.pillow);
        if (matByName.mat_bunk_glow) {
            matByName.mat_bunk_glow.color.set(g);
            setDayEmissive(matByName.mat_bunk_glow, g, 0.20);
            setNightEmissive(matByName.mat_bunk_glow, g, 1.55);
        }
    });

    const postX = L.bunkW * 0.5 - L.rPost;
    const postZ = L.bunkD * 0.5 - L.rPost;

    const postGeo = makeLatheProfile([
        [0, L.postFootH - 0.008 * S],
        [L.rPost * 1.12, L.postFootH - 0.008 * S],
        [L.rPost * 1.12, L.postFootH + 0.025 * S],
        [L.rPost, L.postFootH + 0.032 * S],
        [L.rPost, L.totalH - 0.028 * S],
        [L.rPost * 0.85, L.totalH - 0.015 * S],
        [0, L.totalH - 0.015 * S]
    ], 12);
    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.38, 0],
        [L.rPost * 1.32, L.postFootH * 0.65],
        [L.rPost * 1.16, L.postFootH],
        [0, L.postFootH]
    ], 12);
    const capGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.14, 0],
        [L.rPost * 1.14, 0.018 * S],
        [L.rPost * 0.86, 0.034 * S],
        [0, 0.038 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * postX;
            const pz = sz * postZ;
            const post = markNamedPart(makeMesh(`bunk_post_${tag}`, postGeo, matFrame));
            post.position.set(px, 0, pz);
            const foot = makeMesh(`bunk_foot_${tag}`, footGeo, matRubber);
            foot.position.set(px, 0, pz);
            const cap = makeMesh(`bunk_cap_${tag}`, capGeo, matRubber);
            cap.position.set(px, L.totalH - 0.022 * S, pz);
            animGroup.add(post, foot, cap);
        }
    }
    postGeo.dispose();
    footGeo.dispose();
    capGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.048 * S, 0.008 * S, 1, L.smooth));
    const slatGeo = makeRoundedBox(0.045 * S, 0.024 * S, L.bunkD - L.railThick * 1.6, 0.006 * S, 1, L.smooth);
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bunkW - L.rPost * 1.4, L.railH, L.railThick, 0.009 * S, 2, L.smooth));
    const endRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick * 0.86, L.railH * 0.84, L.bunkD - L.rPost * 1.4, 0.008 * S, 2, L.smooth));

    const mattW = L.bunkW - L.rPost * 2.4 - 0.04 * S;
    const mattD = L.bunkD - L.railThick * 2.2 - 0.02 * S;
    const mattGeo = makeRoundedBox(mattW, L.mattH, mattD, 0.042 * S, 2, 2.18);
    const blanketW = mattW * 0.62;
    const blanketGeo = makeRoundedBox(blanketW, L.mattH * 0.34, mattD + 0.024 * S, 0.022 * S, 2, 2.15);
    const stripeGeo = makeRoundedBox(0.11 * S, L.mattH * 0.38, mattD + 0.032 * S, 0.016 * S, 2, 2.15);
    const pillowGeo = makeRoundedBox(0.34 * S, 0.105 * S, mattD * 0.68, 0.044 * S, 2, 2.12);

    const lampShadeGeo = makeLatheProfile([
        [0, 0.075 * S],
        [0.024 * S, 0.075 * S],
        [0.056 * S, 0.012 * S],
        [0.052 * S, 0],
        [0.042 * S, 0],
        [0.018 * S, 0.062 * S],
        [0, 0.062 * S]
    ], 12);
    const bulbGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);

    const ladderCenterX = postX - L.ladderW * 0.5 - 0.14 * S;
    const ladderLeftX = ladderCenterX - L.ladderW * 0.5;
    const ladderRightX = ladderCenterX + L.ladderW * 0.5;
    const ladderZ = L.bunkD * 0.5 + 0.052 * S;

    let frontUpperRailMesh = null;

    for (let t = 0; t < tierCount; t++) {
        const ty = L.tier0Y + t * L.tierStep;
        const tierGroup = makeGroup(`bunk_tier_${t + 1}`);
        animGroup.add(tierGroup);

        for (const sz of [-1, 1]) {
            const rMesh = markNamedPart(makeMesh(`bunk_rail_${t + 1}_${sz > 0 ? 'f' : 'b'}`, sideRailGeo, matFrame));
            rMesh.position.set(0, ty, sz * postZ);
            tierGroup.add(rMesh);
            if (t === 1 && sz > 0) frontUpperRailMesh = rMesh;

            for (const sx of [-1, 1]) {
                const gx = sx * (postX - 0.022 * S);
                const gusset = makeMesh(`bunk_gusset_${t + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matHardware);
                gusset.position.set(gx, ty, sz * postZ);
                tierGroup.add(gusset);
                const riv = makeMesh(`bunk_rivet_${t + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
                riv.position.set(gx, ty + 0.024 * S, sz * (postZ + 0.024 * S));
                tierGroup.add(riv);
            }
        }

        for (const sx of [-1, 1]) {
            const eMesh = makeMesh(`bunk_end_rail_${t + 1}_${sx > 0 ? 'l' : 'r'}`, endRailGeo, matFrame);
            eMesh.position.set(sx * postX, ty, 0);
            tierGroup.add(eMesh);

            const panelFace = sx > 0 ? '+x' : '-x';
            const endPanel = makeMesh(
                `bunk_headboard_${t + 1}_${sx > 0 ? 'l' : 'r'}`,
                makeRecessedPanel(0.032 * S, 0.24 * S, L.bunkD - L.rPost * 2.4, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: panelFace }),
                matFrame
            );
            endPanel.position.set(sx * postX, ty + 0.18 * S, 0);
            tierGroup.add(endPanel);

            const topBar = makeMesh(`bunk_end_topbar_${t + 1}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.028 * S, L.bunkD - L.rPost * 1.6, 0.007 * S, 1, L.smooth), matHardware);
            topBar.position.set(sx * postX, ty + 0.315 * S, 0);
            tierGroup.add(topBar);
        }

        const slatCount = 5;
        for (let i = 0; i < slatCount; i++) {
            const u = -0.38 + (i / (slatCount - 1)) * 0.76;
            const slat = makeMesh(`bunk_slat_${t + 1}_${i + 1}`, slatGeo, matHardware);
            slat.position.set(u * L.bunkW, ty - 0.012 * S, 0);
            tierGroup.add(slat);
        }

        const mattCenterY = ty + L.railH * 0.35 + L.mattH * 0.5;
        const matt = markNamedPart(makeMesh(`bunk_mattress_${t + 1}`, mattGeo, matMattress));
        matt.position.set(0, mattCenterY, 0);
        tierGroup.add(matt);

        const jitterYaw = (rand() - 0.5) * 0.035;
        const blanket = markNamedPart(makeMesh(`bunk_blanket_${t + 1}`, blanketGeo, matBlanket));
        blanket.position.set(mattW * 0.18, mattCenterY + L.mattH * 0.36, 0);
        blanket.rotation.y = jitterYaw;
        tierGroup.add(blanket);

        const stripe = makeMesh(`bunk_blanket_cuff_${t + 1}`, stripeGeo, matStripe);
        stripe.position.set(mattW * 0.18 - blanketW * 0.44, mattCenterY + L.mattH * 0.37, 0);
        stripe.rotation.y = jitterYaw;
        tierGroup.add(stripe);

        const pillow = markNamedPart(makeMesh(`bunk_pillow_${t + 1}`, pillowGeo, matPillow));
        pillow.position.set(-mattW * 0.34, mattCenterY + L.mattH * 0.62, (rand() - 0.5) * 0.04 * S);
        pillow.rotation.set(0, (rand() - 0.5) * 0.08, -0.22);
        tierGroup.add(pillow);

        if (t >= 1) {
            const railTopY = ty + L.guardH;
            const railMidY = ty + L.guardH * 0.54;

            const backTop = makeMesh(`bunk_guard_back_top_${t + 1}`, makeRoundedBox(L.bunkW - L.rPost * 1.4, 0.026 * S, 0.026 * S, 0.007 * S, 1, L.smooth), matFrame);
            backTop.position.set(0, railTopY, -postZ);
            const backMid = makeMesh(`bunk_guard_back_mid_${t + 1}`, makeRoundedBox(L.bunkW - L.rPost * 1.4, 0.020 * S, 0.020 * S, 0.006 * S, 1, L.smooth), matHardware);
            backMid.position.set(0, railMidY, -postZ);
            tierGroup.add(backTop, backMid);

            for (const bx of [-0.30, 0.0, 0.30]) {
                makeStrutBetween(
                    `bunk_guard_back_stanchion_${t + 1}_${bx < 0 ? 'l' : bx > 0 ? 'r' : 'c'}`,
                    [bx * L.bunkW, ty + 0.01 * S, -postZ],
                    [bx * L.bunkW, railTopY, -postZ],
                    0.011 * S, matFrame, { parent: tierGroup, embed: 0.012 * S }
                );
            }

            const frontGuardEnd = ladderLeftX - 0.05 * S;
            const frontGuardStart = -postX;
            const frontGuardW = Math.max(0.45 * S, frontGuardEnd - frontGuardStart);
            const frontGuardCenterX = (frontGuardStart + frontGuardEnd) * 0.5;

            const frontTop = markNamedPart(makeMesh(`bunk_guard_front_top_${t + 1}`, makeRoundedBox(frontGuardW, 0.028 * S, 0.028 * S, 0.008 * S, 1, L.smooth), matFrame));
            frontTop.position.set(frontGuardCenterX, railTopY, postZ);
            const frontMid = makeMesh(`bunk_guard_front_mid_${t + 1}`, makeRoundedBox(frontGuardW, 0.020 * S, 0.020 * S, 0.006 * S, 1, L.smooth), matHardware);
            frontMid.position.set(frontGuardCenterX, railMidY, postZ);
            tierGroup.add(frontTop, frontMid);

            for (const frac of [0.35, 0.70, 0.96]) {
                const sxPos = frontGuardStart + frontGuardW * frac;
                makeStrutBetween(
                    `bunk_guard_front_stanchion_${t + 1}_${Math.round(frac * 100)}`,
                    [sxPos, ty + 0.01 * S, postZ],
                    [sxPos, railTopY, postZ],
                    0.011 * S, matFrame, { parent: tierGroup, embed: 0.012 * S }
                );
            }
        }

        const lampClampY = ty + 0.34 * S;
        const lampClamp = makeMesh(`bunk_lamp_clamp_${t + 1}`, makeRoundedBox(0.068 * S, 0.052 * S, 0.068 * S, 0.008 * S, 1, L.smooth), matHardware);
        lampClamp.position.set(-postX, lampClampY, postZ);
        tierGroup.add(lampClamp);

        const armEndX = -postX + 0.14 * S;
        const armEndY = lampClampY + 0.09 * S;
        const armEndZ = postZ - 0.11 * S;
        makeStrutBetween(
            `bunk_lamp_arm_${t + 1}`,
            [-postX + 0.01 * S, lampClampY + 0.01 * S, postZ - 0.01 * S],
            [armEndX, armEndY, armEndZ],
            0.008 * S, matHardware, { parent: tierGroup, embed: 0.012 * S }
        );

        const shade = markNamedPart(makeMesh(`bunk_lamp_shade_${t + 1}`, lampShadeGeo, matFrame));
        shade.position.set(armEndX, armEndY - 0.045 * S, armEndZ);
        shade.rotation.set(-0.28, 0, 0.36);
        const bulb = makeMesh(`bunk_lamp_bulb_${t + 1}`, bulbGeo, matGlow, false);
        bulb.position.set(armEndX + 0.012 * S, armEndY - 0.040 * S, armEndZ - 0.010 * S);
        tierGroup.add(shade, bulb);
    }

    rivetGeo.dispose();
    gussetGeo.dispose();
    slatGeo.dispose();
    sideRailGeo.dispose();
    endRailGeo.dispose();
    mattGeo.dispose();
    blanketGeo.dispose();
    stripeGeo.dispose();
    pillowGeo.dispose();
    lampShadeGeo.dispose();
    bulbGeo.dispose();

    const caddy = makeMesh('bunk_bedside_caddy', makeRecessedPanel(0.095 * S, 0.11 * S, 0.28 * S, 0.014 * S, 0.088 * S, 0.005 * S, { upAxis: '+y' }), matHardware);
    caddy.position.set(-postX - 0.055 * S, L.tier0Y + 0.05 * S, postZ - 0.24 * S);
    animGroup.add(caddy);
    const book = makeMesh('bunk_caddy_book', makeRoundedBox(0.042 * S, 0.13 * S, 0.16 * S, 0.006 * S, 1, L.smooth), matStripe);
    book.position.set(-postX - 0.055 * S, L.tier0Y + 0.095 * S, postZ - 0.24 * S);
    book.rotation.z = 0.09;
    animGroup.add(book);

    const ladderGroup = markNamedPart(makeGroup('bunk_access_ladder'));
    animGroup.add(ladderGroup);
    const ladderTopY = L.topTierY + 0.09 * S;
    const ladderFootGeo = makeLatheProfile([[0, 0], [0.025 * S, 0], [0.022 * S, 0.032 * S], [0, 0.032 * S]], 10);

    for (const [idx, lx] of [ladderLeftX, ladderRightX].entries()) {
        const sideTag = idx === 0 ? 'l' : 'r';
        makeStrutBetween(
            `bunk_ladder_rail_${sideTag}`,
            [lx, 0.02 * S, ladderZ],
            [lx, ladderTopY, ladderZ],
            L.rLadderRail, matHardware, { parent: ladderGroup, embed: 0.012 * S }
        );
        const lFoot = makeMesh(`bunk_ladder_foot_${sideTag}`, ladderFootGeo, matRubber);
        lFoot.position.set(lx, 0, ladderZ);
        ladderGroup.add(lFoot);

        for (let t = 0; t < tierCount; t++) {
            const tieY = L.tier0Y + t * L.tierStep;
            makeStrutBetween(
                `bunk_ladder_bracket_${t + 1}_${sideTag}`,
                [lx, tieY, postZ],
                [lx, tieY, ladderZ],
                0.014 * S, matFrame, { parent: ladderGroup, embed: 0.014 * S }
            );
        }
        const hookCap = makeMesh(`bunk_ladder_hook_${sideTag}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.088 * S, 0.008 * S, 1, L.smooth), matFrame);
        hookCap.position.set(lx, ladderTopY, (postZ + ladderZ) * 0.5);
        ladderGroup.add(hookCap);
    }
    ladderFootGeo.dispose();

    const rungCount = tierCount === 3 ? 7 : 5;
    const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ladderW - 0.01 * S, 0.024 * S, 0.044 * S, 0.007 * S, 1, L.smooth));
    const treadGeo = makeRoundedBox(L.ladderW - 0.06 * S, 0.006 * S, 0.030 * S, 0.003 * S, 1, L.smooth);
    for (let r = 0; r < rungCount; r++) {
        const ry = 0.25 * S + r * ((ladderTopY - 0.38 * S) / Math.max(1, rungCount - 1));
        const rung = makeMesh(`bunk_ladder_rung_${r + 1}`, rungGeo, matHardware);
        rung.position.set(ladderCenterX, ry, ladderZ);
        const tread = makeMesh(`bunk_ladder_tread_${r + 1}`, treadGeo, matRubber);
        tread.position.set(ladderCenterX, ry + 0.014 * S, ladderZ);
        ladderGroup.add(rung, tread);
    }
    rungGeo.dispose();
    treadGeo.dispose();

    makeStrutBetween(
        'bunk_rear_xbrace_a',
        [-postX, L.tier0Y, -postZ - 0.006 * S],
        [postX, L.topTierY, -postZ - 0.006 * S],
        L.rBrace, matHardware, { parent: animGroup, embed: 0.015 * S }
    );
    makeStrutBetween(
        'bunk_rear_xbrace_b',
        [postX, L.tier0Y, -postZ - 0.022 * S],
        [-postX, L.topTierY, -postZ - 0.022 * S],
        L.rBrace, matHardware, { parent: animGroup, embed: 0.015 * S }
    );
    const braceHub = makeMesh('bunk_rear_brace_hub', makeRoundedBox(0.088 * S, 0.088 * S, 0.034 * S, 0.010 * S, 1, L.smooth), matFrame);
    braceHub.position.set(0, (L.tier0Y + L.topTierY) * 0.5, -postZ - 0.014 * S);
    animGroup.add(braceHub);

    makeStrutBetween(
        'bunk_rear_conduit',
        [-postX + 0.048 * S, L.tier0Y, -postZ - 0.014 * S],
        [-postX + 0.048 * S, L.topTierY + 0.34 * S, -postZ - 0.014 * S],
        0.009 * S, matRubber, { parent: animGroup, embed: 0.012 * S }
    );

    const drawerX = -L.bunkW * 0.16;
    const drawerCenterY = L.drawerH * 0.5 + 0.055 * S;
    for (const sx of [-1, 1]) {
        const railX = drawerX + sx * (L.drawerW * 0.5 + 0.016 * S);
        const guideRail = makeMesh(`bunk_drawer_guide_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.032 * S, L.bunkD - 0.12 * S, 0.006 * S, 1, L.smooth), matHardware);
        guideRail.position.set(railX, L.tier0Y - L.railH * 0.5 - 0.016 * S, 0);
        animGroup.add(guideRail);
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `bunk_drawer_hanger_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [railX, L.tier0Y - 0.01 * S, sz * (L.bunkD * 0.34)],
                [railX, drawerCenterY + L.drawerH * 0.48, sz * (L.bunkD * 0.34)],
                0.010 * S, matFrame, { parent: animGroup, embed: 0.012 * S }
            );
        }
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerX, drawerCenterY, postZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'bunk_footlocker_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'bunk_footlocker_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.009 * S, 2, L.smooth)),
        matFrame
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'bunk_footlocker_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.032 * S, 0.007 * S, 1, L.smooth)),
        matHardware
    );
    drawerPull.position.set(0, 0.018 * S, 0.028 * S);

    const spareBlanket = makeMesh(
        'bunk_drawer_spare_kit',
        makeRoundedBox(L.drawerW * 0.56, L.drawerH * 0.46, L.drawerD * 0.52, 0.018 * S, 2, 2.2),
        matStripe
    );
    spareBlanket.position.set(-0.04 * S, -L.drawerH * 0.14, -L.drawerD * 0.46);
    spareBlanket.rotation.y = 0.06;

    const casterGeo = makeLatheProfile([[0, -0.012 * S], [0.022 * S, -0.012 * S], [0.022 * S, 0.012 * S], [0, 0.012 * S]], 10);
    casterGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [0.16, 0.84]) {
            const wheel = makeMesh(`bunk_drawer_caster_${sx > 0 ? 'l' : 'r'}_${Math.round(sz * 100)}`, casterGeo, matRubber);
            wheel.position.set(sx * (L.drawerW * 0.40), -L.drawerH * 0.5 - 0.018 * S, -L.drawerD * sz);
            drawerOff.add(wheel);
        }
    }
    casterGeo.dispose();
    drawerOff.add(drawerBox, drawerFront, drawerPull, spareBlanket);

    if (frontUpperRailMesh) {
        const plaqueFrame = makeMesh('bunk_id_plaque', makeRoundedBox(0.24 * S, 0.11 * S, 0.014 * S, 0.005 * S, 1, L.smooth), matHardware);
        mountOnBounds(plaqueFrame, frontUpperRailMesh, '+z', 0.002 * S, [-L.bunkW * 0.28, 0, 0], animGroup);
        mountSurfaceDecal('bunk_id_decal', plaqueFrame, matPlaqueDecal, [0.21 * S, 0.092 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    addSocket('seat_point', animGroup, [-0.10 * S, L.lowerMattTopY, L.bunkD * 0.28], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [-0.14 * S, L.lowerMattTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-0.10 * S, L.upperMattTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_bunk_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_bunk_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}