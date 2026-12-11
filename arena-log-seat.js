// Asset: arena_log_seat | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'arena_log_seat',
    name: 'Arena Log Seat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'arena_spectator', 'surface_placement'],
    sceneTags: ['arena', 'log', 'seat', 'bench', 'timber', 'rustic', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'cedar_brass', 'charred_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.20, max: 2.00, step: 0.10 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasArenaLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak & Iron Arena Bench', values: { colorway: 'oak_iron', accentColor: '', widthSpan: 1.60, hasBackrest: true, hasArenaLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Timber Log', values: { colorway: 'cedar_brass', accentColor: '', widthSpan: 1.20, hasBackrest: false, hasArenaLantern: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Champion Bench', values: { colorway: 'charred_bronze', accentColor: '', widthSpan: 2.00, hasBackrest: true, hasArenaLantern: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Torchlit Arena', values: { colorway: 'oak_iron', accentColor: '#FF9E2C', widthSpan: 1.70, hasBackrest: true, hasArenaLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Lantern Log', values: { colorway: 'cedar_brass', accentColor: '#00E5FF', widthSpan: 1.50, hasBackrest: false, hasArenaLantern: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_weapon_rack', 'arena_torch_brazier', 'arena_wooden_barricade', 'arena_champion_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'cedar_brass', 'charred_bronze'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 2.00, 1.60);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasArenaLantern = options.hasArenaLantern !== undefined ? Boolean(options.hasArenaLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, hasArenaLantern, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_iron: { bark: '#6E4726', heart: '#9C6B3F', ring: '#C99B66', leather: '#8E3538', iron: '#3A414A', brass: '#D4A24C', rope: '#C6A97A', glow: '#FF9E2C' },
        cedar_brass: { bark: '#7C482B', heart: '#B57444', ring: '#DEB07A', leather: '#2E5D46', iron: '#4A433D', brass: '#E0B45A', rope: '#D1B88E', glow: '#FFAE42' },
        charred_bronze: { bark: '#3E3631', heart: '#6B594A', ring: '#9A826B', leather: '#3B4D6B', iron: '#2A2E34', brass: '#B88A52', rope: '#AE9878', glow: '#FF7B29' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        logW: widthSpan * S,
        seatH: 0.45 * S,
        padH: 0.036 * S,
        rLog: 0.175 * S,
        logTopY: (0.45 - 0.032) * S,
        logCenterY: (0.45 - 0.032 - 0.118) * S,
        legX: widthSpan * 0.34 * S,
        rLegBot: 0.115 * S,
        rLegMid: 0.088 * S,
        rLegTop: 0.108 * S,
        legH: (0.45 - 0.032 - 0.175) * S,
        stretcherY: 0.135 * S,
        backY: 0.80 * S,
        backZ: -0.25 * S,
        rBackLog: 0.072 * S,
        rRivet: 0.011 * S,
        rLantern: 0.068 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const buildHalfLogProfile = (rad, flatRatio) => {
        const pts = [];
        const topY = rad * flatRatio;
        const halfTopZ = Math.sqrt(Math.max(0.0001, rad * rad - topY * topY));
        const flatSegs = 4;
        for (let i = 0; i <= flatSegs; i++) {
            const t = i / flatSegs;
            pts.push([topY, -halfTopZ + t * 2 * halfTopZ]);
        }
        const arcSegs = 12;
        const startAng = Math.atan2(topY, halfTopZ);
        const endAng = Math.PI - startAng;
        for (let i = 1; i < arcSegs; i++) {
            const t = i / arcSegs;
            const ang = startAng - t * (Math.PI * 2 - (endAng - startAng));
            const ripple = 1 + 0.025 * Math.sin(ang * 5);
            pts.push([Math.sin(ang) * rad * ripple, Math.cos(ang) * rad * ripple]);
        }
        return pts;
    };

    const sLogMain = buildHalfLogProfile(L.rLog, 0.67);
    const sBackLog = buildHalfLogProfile(L.rBackLog, 0.86);

    const matBark = makeMat('mat_log_bark', 'wood_natural', { color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark', weathering: 'subtle' });
    const matHeart = makeMat('mat_log_heartwood', 'wood_natural', { color: pal.heart, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matLeather = makeMat('mat_seat_leather', 'cloth_accent', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather', weathering: 'subtle' });
    const matIron = makeMat('mat_iron_forged', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle' });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_rope_hemp', 'secondary_trim', { color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF0C8', roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matEndGrain = makeCanvasDecal('mat_log_endgrain', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
        ctx.fillStyle = pal.ring;
        ctx.fillRect(0, 0, w, h);
        for (let i = 7; i >= 1; i--) {
            ctx.beginPath();
            ctx.arc(cx, cy, (rMax * i) / 7.5, 0, Math.PI * 2);
            ctx.strokeStyle = i % 2 === 0 ? pal.bark : pal.heart;
            ctx.lineWidth = 4;
            ctx.stroke();
        }
        ctx.strokeStyle = pal.bark;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rMax * 0.72, cy + rMax * 0.36);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - rMax * 0.58, cy - rMax * 0.42);
        ctx.stroke();
    }, { size: 256, roughness: 0.76, metalness: 0.02, clipCircle: true });

    const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252930';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA IV', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_log_bark) matByName.mat_log_bark.color.set(p.bark);
        if (matByName.mat_log_heartwood) matByName.mat_log_heartwood.color.set(p.heart);
        if (matByName.mat_seat_leather) matByName.mat_seat_leather.color.set(p.leather);
        if (matByName.mat_iron_forged) matByName.mat_iron_forged.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.30);
            setNightEmissive(matByName.mat_lantern_core, g, 1.65);
        }
    });

    const baseGroup = makeGroup('arena_bench_base_grp');
    animGroup.add(baseGroup);

    const logGeo = makeLoftSurface(
        [
            [-L.logW * 0.5, L.logCenterY, 0],
            [-L.logW * 0.2, L.logCenterY + 0.004 * S, 0.003 * S],
            [L.logW * 0.2, L.logCenterY - 0.003 * S, -0.003 * S],
            [L.logW * 0.5, L.logCenterY, 0]
        ],
        [
            { t: 0.0, profile: sLogMain, scaleX: 1.03, scaleY: 1.03 },
            { t: 0.33, profile: sLogMain, scaleX: 0.99, scaleY: 1.01 },
            { t: 0.67, profile: sLogMain, scaleX: 1.01, scaleY: 0.98 },
            { t: 1.0, profile: sLogMain, scaleX: 1.03, scaleY: 1.03 }
        ],
        { tubularSeg: 14, radialSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
    );
    const mainLog = markNamedPart(makeMesh('log_seat_main', logGeo, matBark));
    baseGroup.add(mainLog);

    const plankTop = markNamedPart(makeMesh(
        'log_seat_planed_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.logW - 0.03 * S, 0.018 * S, L.rLog * 1.44, 0.008 * S, 2, L.smooth)),
        matHeart
    ));
    plankTop.position.set(0, L.logTopY - 0.004 * S, 0);
    baseGroup.add(plankTop);

    const endCapGeo = makeLatheProfile([
        [0, 0], [L.rLog * 0.72, 0], [L.rLog * 0.74, 0.016 * S], [0, 0.016 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`log_end_cap_${tag}`, endCapGeo, matHeart);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sgn * (L.logW * 0.5 - 0.006 * S), L.logCenterY - 0.01 * S, 0);
        baseGroup.add(cap);
        mountSurfaceDecal(`log_endgrain_decal_${tag}`, cap, matEndGrain, [L.rLog * 1.24, L.rLog * 1.24], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: baseGroup
        });
    }
    endCapGeo.dispose();

    const padW = L.logW * 0.68;
    const padD = L.rLog * 1.30;
    const seatPad = markNamedPart(makeMesh(
        'seat_runner_pad',
        makeRoundedBox(padW, L.padH, padD, 0.015 * S, 2, 2.2),
        matLeather
    ));
    seatPad.position.set(0, L.seatH - L.padH * 0.5, 0.006 * S);
    baseGroup.add(seatPad);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (padW * 0.34);
        const strap = makeMesh(
            `cushion_strap_${tag}`,
            makeRoundedBox(0.036 * S, L.padH + 0.012 * S, padD + 0.018 * S, 0.006 * S, 1, 2.5),
            matBark
        );
        strap.position.set(sx, L.seatH - L.padH * 0.5, 0.006 * S);
        const buckle = makeMesh(
            `cushion_buckle_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        buckle.position.set(sx, L.seatH - L.padH * 0.52, padD * 0.5 + 0.014 * S);
        baseGroup.add(strap, buckle);
    }

    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot, 0],
        [L.rLegBot * 0.96, 0.05 * S],
        [L.rLegMid, L.legH * 0.52],
        [L.rLegTop, L.legH + 0.04 * S],
        [0, L.legH + 0.04 * S]
    ], 12);
    const footRingGeo = makeLatheProfile([
        [0, 0], [L.rLegBot + 0.008 * S, 0], [L.rLegBot + 0.005 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legX;
        const leg = markNamedPart(makeMesh(`log_leg_${tag}`, legGeo, matBark));
        leg.position.set(lx, 0, 0);
        leg.rotation.y = (rand() - 0.5) * 0.14;
        const footRing = makeMesh(`log_leg_ferrule_${tag}`, footRingGeo, matIron);
        footRing.position.set(lx, 0, 0);
        baseGroup.add(leg, footRing);

        const band = markNamedPart(makeMesh(
            `iron_band_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.rLog * 1.46, L.rLog * 2.04, 0.012 * S, 2, 2.5)),
            matIron
        ));
        band.position.set(lx, L.logCenterY - 0.022 * S, 0);
        baseGroup.add(band);

        for (const sz of [-1, 1]) {
            for (const oy of [-0.055 * S, 0.045 * S]) {
                const riv = makeMesh(`band_rivet_${tag}_${sz > 0 ? 'f' : 'b'}_${oy > 0 ? 'u' : 'd'}`, rivetGeo, matBrass);
                riv.position.set(lx, L.logCenterY - 0.02 * S + oy, sz * (L.rLog * 1.02 + 0.004 * S));
                baseGroup.add(riv);
            }
        }

        const rearCleat = makeMesh(
            `rear_cleat_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.12 * S, 0.028 * S, 0.006 * S, 1, 2.5)),
            matIron
        );
        rearCleat.position.set(lx, L.logCenterY - 0.08 * S, -L.rLog * 0.96);
        baseGroup.add(rearCleat);
    }
    legGeo.dispose();
    footRingGeo.dispose();

    const stretcherLen = L.legX * 2 + 0.24 * S;
    const stretcher = markNamedPart(makeMesh(
        'log_stretcher_main',
        makeRoundedBox(stretcherLen, 0.072 * S, 0.088 * S, 0.014 * S, 2, L.smooth),
        matHeart
    ));
    stretcher.position.set(0, L.stretcherY, 0);
    baseGroup.add(stretcher);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wedge = makeMesh(
            `stretcher_wedge_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.115 * S, 0.036 * S, 0.006 * S, 1, 2.5)),
            matIron
        );
        wedge.position.set(sgn * (L.legX + 0.095 * S), L.stretcherY + 0.006 * S, 0);
        wedge.rotation.z = sgn * 0.12;
        baseGroup.add(wedge);
    }

    const plaqueFrame = markNamedPart(makeMesh(
        'arena_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.082 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
        matIron
    ));
    mountOnBounds(plaqueFrame, stretcher, '+z', 0.004 * S, [0, 0, 0], baseGroup);
    mountSurfaceDecal('arena_plaque_decal', plaqueFrame, matPlaqueDecal, [0.21 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.004 * S, parent: baseGroup
    });

    if (hasBackrest) {
        const backGroup = makeGroup('arena_backrest_grp');
        animGroup.add(backGroup);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.legX;
            const stanchionGeo = makeTaperedTube(
                [
                    [bx, L.logCenterY - 0.07 * S, -L.rLog * 0.85],
                    [bx, L.logTopY + 0.04 * S, -L.rLog * 1.05],
                    [bx, L.backY + 0.02 * S, L.backZ - 0.02 * S]
                ],
                [0.026 * S, 0.024 * S, 0.022 * S],
                10, 8, { profile: 'rect', aspect: 0.65, normalHint: [0, 0, 1] }
            );
            const stanchion = markNamedPart(makeMesh(`back_stanchion_${tag}`, stanchionGeo, matIron));
            backGroup.add(stanchion);

            makeStrutBetween(
                `back_rear_brace_${tag}`,
                [bx, L.stretcherY + 0.02 * S, -0.04 * S],
                [bx, L.logTopY + 0.14 * S, L.backZ + 0.02 * S],
                [0.015 * S, 0.014 * S],
                matIron,
                { parent: backGroup, embed: 0.02 * S }
            );

            const backClamp = makeMesh(
                `back_iron_clamp_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.rBackLog * 2.15, L.rBackLog * 2.18, 0.010 * S, 2, 2.5)),
                matIron
            );
            backClamp.position.set(bx, L.backY, L.backZ);
            backGroup.add(backClamp);

            for (const oy of [-0.036 * S, 0.036 * S]) {
                const briv = makeMesh(`back_rivet_${tag}_${oy > 0 ? 'u' : 'd'}`, rivetGeo, matBrass);
                briv.position.set(bx, L.backY + oy, L.backZ - L.rBackLog * 1.12);
                backGroup.add(briv);
            }
        }

        const backLogW = L.logW * 0.92;
        const backLogGeo = makeLoftSurface(
            [
                [-backLogW * 0.5, L.backY, L.backZ],
                [0, L.backY + 0.008 * S, L.backZ - 0.006 * S],
                [backLogW * 0.5, L.backY, L.backZ]
            ],
            [
                { t: 0.0, profile: sBackLog, scaleX: 1.02, scaleY: 1.02 },
                { t: 0.5, profile: sBackLog, scaleX: 1.0, scaleY: 1.0 },
                { t: 1.0, profile: sBackLog, scaleX: 1.02, scaleY: 1.02 }
            ],
            { tubularSeg: 10, radialSeg: 14, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: false }
        );
        const backLog = markNamedPart(makeMesh('backrest_log', backLogGeo, matBark));
        backGroup.add(backLog);

        const backCapGeo = makeLatheProfile([[0, 0], [L.rBackLog * 0.85, 0], [L.rBackLog * 0.88, 0.014 * S], [0, 0.014 * S]], 10);
        for (const sgn of [-1, 1]) {
            const bcap = makeMesh(`backrest_cap_${sgn > 0 ? 'l' : 'r'}`, backCapGeo, matHeart);
            bcap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bcap.position.set(sgn * (backLogW * 0.5 - 0.005 * S), L.backY, L.backZ);
            backGroup.add(bcap);
        }
        backCapGeo.dispose();

        const crestBack = markNamedPart(makeMesh(
            'back_arena_crest',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.026 * S, 0.014 * S, 2, 2.2)),
            matBrass
        ));
        crestBack.position.set(0, L.backY, L.backZ - L.rBackLog - 0.010 * S);
        backGroup.add(crestBack);

        addAutoCollider(backGroup, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    if (hasArenaLantern) {
        const lanX = -L.logW * 0.5 + 0.04 * S;
        const lanBaseY = L.logCenterY - 0.02 * S;
        const postTopY = L.seatH + 0.62 * S;
        const hookX = lanX - 0.19 * S;

        const postGeo = makeTaperedTube(
            [
                [lanX + 0.06 * S, lanBaseY, -0.02 * S],
                [lanX - 0.02 * S, lanBaseY + 0.06 * S, -0.02 * S],
                [lanX - 0.03 * S, postTopY - 0.06 * S, -0.02 * S],
                [lanX - 0.09 * S, postTopY + 0.05 * S, -0.02 * S],
                [hookX, postTopY + 0.01 * S, -0.02 * S]
            ],
            [0.022 * S, 0.019 * S, 0.016 * S, 0.014 * S, 0.012 * S],
            16, 8, { profile: 'round' }
        );
        const postMesh = markNamedPart(makeMesh('arena_lantern_post', postGeo, matIron));
        animGroup.add(postMesh);

        const collar = makeMesh(
            'arena_lantern_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.075 * S, 0.075 * S, 0.010 * S, 1, 2.5)),
            matBrass
        );
        collar.position.set(lanX + 0.02 * S, lanBaseY, -0.02 * S);
        animGroup.add(collar);

        const lanCenterY = postTopY - 0.135 * S;
        const lanCapGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.032 * S], [L.rLantern * 0.36, 0.068 * S], [0, 0.076 * S]
        ], 8);
        const lanCap = markNamedPart(makeMesh('arena_lantern_cap', lanCapGeo, matIron));
        lanCap.position.set(hookX, lanCenterY + 0.065 * S, -0.02 * S);
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.85, 0], [L.rLantern * 1.05, 0.036 * S], [0, 0.036 * S]
        ], 8);
        const lanBase = makeMesh('arena_lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(hookX, lanCenterY - 0.095 * S, -0.02 * S);
        const lanGlassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.80, 0], [L.rLantern * 0.88, 0.065 * S], [L.rLantern * 0.78, 0.125 * S], [0, 0.125 * S]
        ], 8);
        const lanGlass = makeMesh('arena_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(hookX, lanCenterY - 0.060 * S, -0.02 * S);
        const lanCore = markNamedPart(makeMesh('arena_lantern_core', new THREE.SphereGeometry(L.rLantern * 0.44, 10, 8), matGlow, false));
        lanCore.scale.set(0.85, 1.35, 0.85);
        lanCore.position.set(hookX, lanCenterY, -0.02 * S);
        animGroup.add(lanCap, lanBase, lanGlass, lanCore);
        lanCapGeo.dispose(); lanBaseGeo.dispose(); lanGlassGeo.dispose();

        makeStrutBetween('arena_lantern_hanger', [hookX, postTopY + 0.01 * S, -0.02 * S], [hookX, lanCenterY + 0.135 * S, -0.02 * S], 0.008 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const cx = hookX + Math.cos(ang) * L.rLantern * 0.94;
            const cz = -0.02 * S + Math.sin(ang) * L.rLantern * 0.94;
            makeStrutBetween(`arena_lantern_bar_${i}`, [cx, lanCenterY - 0.065 * S, cz], [cx, lanCenterY + 0.072 * S, cz], 0.006 * S, matIron, { parent: animGroup, embed: 0.008 * S });
        }

        const ropeX = L.legX + 0.13 * S;
        const ropeZ = 0.04 * S;
        for (let k = 0; k < 3; k++) {
            const rLoop = (0.078 - k * 0.008) * S;
            const pts = [];
            for (let j = 0; j < 10; j++) {
                const a = (j / 10) * Math.PI * 2;
                pts.push([ropeX + Math.cos(a) * rLoop, (0.018 + k * 0.028) * S, ropeZ + Math.sin(a) * rLoop]);
            }
            const coilGeo = makeTaperedTube(pts, 0.016 * S, 14, 6, { closed: true });
            const coil = makeMesh(`arena_rope_coil_${k}`, coilGeo, matRope);
            animGroup.add(coil);
        }
    }

    rivetGeo.dispose();

    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [L.logW * 0.24, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [-L.logW * 0.24, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addAutoCollider(baseGroup, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}