// Asset: log_bench | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi split-log camp bench with notched stump legs, iron saddle straps, optional reclined half-log backrest, plaid blanket, and brass camp lantern.

export const meta = {
    id: 'log_bench',
    name: 'Rustic Log Bench',
    pack: 'camping_outdoor',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'surface_placement', 'camp_lantern_light'],
    sceneTags: ['bench', 'log', 'camping', 'outdoor', 'wood', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_camp', options: ['cedar_camp', 'birch_meadow', 'charred_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.15, max: 1.90, step: 0.15 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasCampGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Campfire Cedar Bench', values: { colorway: 'cedar_camp', accentColor: '', benchLength: 1.50, hasBackrest: true, hasCampGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trailhead Split Log', values: { colorway: 'birch_meadow', accentColor: '', benchLength: 1.15, hasBackrest: false, hasCampGear: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Lodge Long Bench', values: { colorway: 'cedar_camp', accentColor: '', benchLength: 1.90, hasBackrest: true, hasCampGear: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Lantern Glow Camp', values: { colorway: 'charred_pine', accentColor: '#FF9E2C', benchLength: 1.65, hasBackrest: true, hasCampGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Camp Bench', values: { colorway: 'birch_meadow', accentColor: '#FF7043', benchLength: 1.65, hasBackrest: false, hasCampGear: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['campfire_stone_ring', 'canvas_camp_tent', 'camp_lantern_post', 'wood_chopping_stump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_camp', 'birch_meadow', 'charred_pine'], 'cedar_camp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchLength = clamp(options.benchLength, 1.15, 1.90, 1.50);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchLength, hasBackrest, hasCampGear, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_camp: {
            bark: '#6A4428', heart: '#BA8552', core: '#9C6B3F',
            iron: '#3A414A', brass: '#D4A24C', blanket: '#C93B4B',
            blanketStripe: '#FFF6E5', moss: '#4E9A43', cap: '#D94E4E', glow: '#FF9E2C'
        },
        birch_meadow: {
            bark: '#D8CFC2', heart: '#E4C494', core: '#C8A06C',
            iron: '#454D58', brass: '#CFA049', blanket: '#2F6FD6',
            blanketStripe: '#FFF6E5', moss: '#56A846', cap: '#E8853A', glow: '#FFB84D'
        },
        charred_pine: {
            bark: '#3F332B', heart: '#8C623D', core: '#6E4726',
            iron: '#2B3038', brass: '#D9A74E', blanket: '#3B8C5A',
            blanketStripe: '#E2C285', moss: '#3F7D3E', cap: '#C93B4B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_camp;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = benchLength * S;
    const rLog = 0.19 * S;
    const seatTopY = 0.45 * S;
    const L = strictLayout({
        S,
        len,
        rLog,
        seatTopY,
        plankThick: 0.032 * S,
        legX: len * 0.34,
        stumpH: seatTopY - 0.055 * S,
        rStumpBot: 0.165 * S,
        rStumpMid: 0.122 * S,
        rStumpTop: 0.142 * S,
        stretcherY: 0.135 * S,
        backTiltRad: 0.24,
        backPostH: 0.44 * S,
        backRailY: seatTopY + 0.33 * S,
        backRailZ: -rLog * 0.92 - 0.055 * S,
        rBackLog: 0.115 * S,
        rEndCap: 0.115 * S,
        lanternX: len * 0.35,
        blanketX: -len * 0.26,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
    });

    const matBark = makeMat('mat_log_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'bark', normalScale: 0.55,
        weathering: 'subtle', aoMode: 'warm'
    });
    const matHeart = makeMat('mat_log_heartwood', 'wood_natural', {
        color: pal.heart, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood', normalScale: 0.32,
        weathering: 'subtle', aoMode: 'warm'
    });
    const matPeg = makeMat('mat_log_pegs', 'wood_natural', {
        color: pal.core, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoMode: 'warm'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', normalScale: 0.25
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal', normalScale: 0.20
    });
    const matBlanket = makeMat('mat_camp_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.42, aoMode: 'warm'
    });
    const matMoss = makeMat('mat_forest_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'cloth', normalScale: 0.40, aoMode: 'warm'
    });
    const matShroomCap = makeMat('mat_shroom_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matShroomStem = makeMat('mat_shroom_stem', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.78, metalness: 0.0, aoMode: 'warm'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matRingsDecal = makeCanvasDecal('mat_endgrain_rings', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
        ctx.fillStyle = pal.heart;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 7; i >= 1; i--) {
            const frac = i / 8;
            ctx.strokeStyle = i % 2 === 0 ? 'rgba(92,54,26,0.55)' : 'rgba(138,88,46,0.40)';
            ctx.lineWidth = Math.max(2, w * 0.018);
            ctx.beginPath();
            ctx.ellipse(cx + (i % 2 ? 3 : -2), cy + 2, rMax * frac, rMax * frac * 0.94, 0.15, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(72,40,18,0.65)';
        ctx.lineWidth = Math.max(2, w * 0.015);
        for (const ang of [0.4, 2.3, 4.1]) {
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang) * rMax * 0.72, cy + Math.sin(ang) * rMax * 0.72);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(78,44,20,0.75)';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.76, metalness: 0.02 });

    const matPlaidDecal = makeCanvasDecal('mat_blanket_plaid', (ctx, w, h) => {
        ctx.fillStyle = pal.blanket;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255,246,229,0.45)';
        for (let x = 24; x < w; x += 64) ctx.fillRect(x, 0, 12, h);
        for (let y = 24; y < h; y += 64) ctx.fillRect(0, y, w, 12);
        ctx.fillStyle = 'rgba(34,38,44,0.35)';
        for (let x = 52; x < w; x += 64) ctx.fillRect(x, 0, 8, h);
        for (let y = 52; y < h; y += 64) ctx.fillRect(0, y, w, 8);
    }, { size: 256, roughness: 0.86, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_camp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_log_bark) matByName.mat_log_bark.color.set(p.bark);
        if (matByName.mat_log_heartwood) matByName.mat_log_heartwood.color.set(p.heart);
        if (matByName.mat_log_pegs) matByName.mat_log_pegs.color.set(p.core);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_camp_blanket) matByName.mat_camp_blanket.color.set(p.blanket);
        if (matByName.mat_forest_moss) matByName.mat_forest_moss.color.set(p.moss);
        if (matByName.mat_shroom_cap) matByName.mat_shroom_cap.color.set(p.cap);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // ---- 1. Primary Massing: Split-Log Seat & Planed Heartwood Top ----
    const halfLogPts = [];
    const arcSegs = lodSeg(14, 10);
    for (let i = 0; i <= arcSegs; i++) {
        const a = Math.PI + (i / arcSegs) * Math.PI;
        const ridge = 1.0 + 0.032 * Math.sin(i * 2.1);
        halfLogPts.push([Math.cos(a) * L.rLog * ridge, Math.sin(a) * L.rLog * ridge]);
    }
    const logBarkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(halfLogPts, L.len, 0.016 * S, {
        axis: 'x', bevelSegments: 2, smoothBevel: true, cornerRadius: 0.012 * S
    }));
    const logSeatBark = markNamedPart(makeMesh('log_seat_bark', logBarkGeo, matBark));
    logSeatBark.position.set(0, L.seatTopY - L.plankThick * 0.45, 0);
    animGroup.add(logSeatBark);

    const logPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.len - 0.028 * S, L.plankThick, L.rLog * 1.84, 0.012 * S, 2, L.smoothness
    ));
    const logSeatPlank = markNamedPart(makeMesh('log_seat_plank', logPlankGeo, matHeart));
    logSeatPlank.position.set(0, L.seatTopY - L.plankThick * 0.5, 0);
    animGroup.add(logSeatPlank);

    // Sculpted end-grain medallions + circular growth-ring decals on both cut log ends
    const capGeo = makeLatheProfile([
        [0, 0], [L.rEndCap, 0], [L.rEndCap, 0.024 * S], [L.rEndCap * 0.92, 0.030 * S], [0, 0.030 * S]
    ], lodSeg(16, 12));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = markNamedPart(makeMesh(`log_end_grain_${tag}`, capGeo, matHeart));
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sgn * (L.len * 0.5 - 0.008 * S), L.seatTopY - L.rLog * 0.52, 0);
        animGroup.add(cap);
        mountSurfaceDecal(`log_rings_decal_${tag}`, cap, matRingsDecal, [L.rEndCap * 1.72, L.rEndCap * 1.72], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S
        });
    }
    capGeo.dispose();

    // ---- 2. Notched Stump Legs, Root Flares & Lower Branch Stretcher ----
    const stumpGeo = makeLatheProfile([
        [0, 0], [L.rStumpBot, 0], [L.rStumpBot * 0.96, 0.035 * S],
        [L.rStumpMid, L.stumpH * 0.42], [L.rStumpMid * 1.04, L.stumpH * 0.72],
        [L.rStumpTop, L.stumpH], [0, L.stumpH]
    ], lodSeg(14, 10));
    const rootRingGeo = makeLatheProfile([
        [0, 0], [L.rStumpBot * 1.12, 0], [L.rStumpBot * 1.06, 0.028 * S],
        [L.rStumpBot * 0.90, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(12, 8));
    const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const pegGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.016 * S, 0.075 * S], [0.012 * S, 0.085 * S], [0, 0.085 * S]
    ], 8);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legX;
        const stump = markNamedPart(makeMesh(`bench_stump_leg_${tag}`, stumpGeo, matBark));
        stump.position.set(lx, 0, 0);
        stump.rotation.y = sgn * 0.35 + (rand() - 0.5) * 0.12;
        const rootRing = makeMesh(`bench_root_flare_${tag}`, rootRingGeo, matBark);
        rootRing.position.set(lx, 0, 0);
        animGroup.add(stump, rootRing);

        // Rear mortise dowel peg for back_34 woodcraft detail
        const rearPeg = makeMesh(`bench_stump_peg_${tag}`, pegGeo, matPeg);
        rearPeg.rotation.x = -Math.PI * 0.5;
        rearPeg.position.set(lx, L.stretcherY, -L.rStumpMid * 0.75);
        animGroup.add(rearPeg);

        // Forged-iron saddle strap wrapping the underside of the main log at each stump
        const strapPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI + (i / 10) * Math.PI;
            strapPts.push([lx, L.seatTopY - L.plankThick * 0.45 + Math.sin(a) * (L.rLog + 0.010 * S), Math.cos(a) * (L.rLog + 0.010 * S)]);
        }
        const strapGeo = bakeConvexEdgeHighlight(makeTaperedTube(strapPts, 0.014 * S, 16, 6, {
            profile: 'strap', aspect: 1.8, normalHint: [1, 0, 0]
        }));
        const strapMesh = markNamedPart(makeMesh(`bench_iron_strap_${tag}`, strapGeo, matIron));
        animGroup.add(strapMesh);

        // Chunky 1.5x iron bolts on front (+Z) and back (-Z) strap ends
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const bolt = makeMesh(`bench_strap_bolt_${tag}_${zTag}`, boltGeo, matBrass);
            bolt.position.set(lx, L.seatTopY - 0.055 * S, zSgn * (L.rLog + 0.008 * S));
            animGroup.add(bolt);

            const collarBolt = makeMesh(`bench_stump_bolt_${tag}_${zTag}`, boltGeo, matIron);
            collarBolt.position.set(lx, L.stumpH - 0.085 * S, zSgn * (L.rStumpTop * 0.94));
            animGroup.add(collarBolt);
        }
    }
    stumpGeo.dispose(); rootRingGeo.dispose(); pegGeo.dispose();

    // Organic branch stretcher bridging left & right stumps
    const stretcherPts = [
        [-L.legX, L.stretcherY, 0],
        [-L.legX * 0.45, L.stretcherY + 0.012 * S, 0.008 * S],
        [L.legX * 0.45, L.stretcherY - 0.008 * S, -0.006 * S],
        [L.legX, L.stretcherY, 0]
    ];
    const stretcherMesh = markNamedPart(makeMesh(
        'bench_branch_stretcher',
        makeTaperedTube(stretcherPts, [0.036 * S, 0.032 * S, 0.034 * S, 0.036 * S], 14, 10),
        matBark
    ));
    animGroup.add(stretcherMesh);

    // Organic bark branch stubs on front and rear bark faces
    const stubGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.026 * S, 0.055 * S], [0.022 * S, 0.068 * S], [0, 0.068 * S]
    ], 9);
    const frontStub = makeMesh('log_bark_stub_front', stubGeo, matBark);
    frontStub.position.set(L.len * 0.14, L.seatTopY - L.rLog * 0.66, L.rLog * 0.72);
    frontStub.rotation.set(1.18, 0.15, -0.22);
    const rearStub = makeMesh('log_bark_stub_rear', stubGeo, matBark);
    rearStub.position.set(-L.len * 0.16, L.seatTopY - L.rLog * 0.58, -L.rLog * 0.74);
    rearStub.rotation.set(-1.12, -0.18, 0.20);
    animGroup.add(frontStub, rearStub);
    stubGeo.dispose();

    // ---- 3. Optional Reclined Half-Log Backrest (Structure Knob) ----
    if (hasBackrest) {
        const backPts = [];
        const bSegs = lodSeg(12, 8);
        for (let i = 0; i <= bSegs; i++) {
            const a = -Math.PI * 0.5 + (i / bSegs) * Math.PI;
            backPts.push([-Math.cos(a) * L.rBackLog, Math.sin(a) * L.rBackLog]);
        }
        const backRailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backPts, L.len * 0.94, 0.014 * S, {
            axis: 'x', bevelSegments: 2, smoothBevel: true, cornerRadius: 0.010 * S
        }));
        const backRail = markNamedPart(makeMesh('bench_backrest_log', backRailGeo, matBark));
        backRail.position.set(0, L.backRailY, L.backRailZ);
        backRail.rotation.x = -L.backTiltRad;
        animGroup.add(backRail);

        const backPlank = makeMesh(
            'bench_backrest_plank',
            bakeConvexEdgeHighlight(makeRoundedBox(L.len * 0.90, L.rBackLog * 1.72, 0.024 * S, 0.008 * S, 2, L.smoothness)),
            matHeart
        );
        backPlank.position.set(0, L.backRailY - 0.002 * S, L.backRailZ + 0.008 * S);
        backPlank.rotation.x = -L.backTiltRad;
        animGroup.add(backPlank);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.legX;
            const pBot = [px, L.stumpH - 0.06 * S, -L.rStumpTop * 0.55];
            const pTop = [px, L.backRailY + 0.07 * S, L.backRailZ - L.rBackLog * 0.62];
            makeStrutBetween(`bench_back_post_${tag}`, pBot, pTop, [0.038 * S, 0.032 * S], matBark, {
                parent: animGroup, embed: 0.03 * S, radialSeg: 10
            });
            const pBraceA = [px, L.stretcherY + 0.02 * S, -L.rStumpMid * 0.82];
            const pBraceB = [px, L.backRailY - 0.08 * S, L.backRailZ - L.rBackLog * 0.45];
            makeStrutBetween(`bench_back_brace_${tag}`, pBraceA, pBraceB, 0.014 * S, matIron, {
                parent: animGroup, embed: 0.02 * S, radialSeg: 8
            });
            const backCap = makeMesh(`bench_back_bracket_${tag}`, makeRoundedBox(0.052 * S, 0.085 * S, 0.024 * S, 0.007 * S, 1, 2.4), matIron);
            backCap.position.set(px, L.backRailY, L.backRailZ - L.rBackLog * 0.92);
            backCap.rotation.x = -L.backTiltRad;
            const backBolt = makeMesh(`bench_back_bolt_${tag}`, boltGeo, matBrass);
            backBolt.position.set(px, L.backRailY, L.backRailZ - L.rBackLog * 0.92 - 0.014 * S);
            animGroup.add(backCap, backBolt);
        }
    }

    // ---- 4. Optional Cozy Camp Gear: Plaid Blanket, Brass Lantern & Mossy Mushrooms ----
    if (hasCampGear) {
        // Folded plaid camp blanket resting on left seat with front hanging drape
        const bW = 0.34 * S, bD = L.rLog * 1.62, bH = 0.036 * S;
        const blanketTop = markNamedPart(makeMesh(
            'camp_blanket_fold',
            makeRoundedBox(bW, bH, bD, 0.014 * S, 2, 2.2),
            matBlanket
        ));
        blanketTop.position.set(L.blanketX, L.seatTopY + bH * 0.45, 0.012 * S);
        blanketTop.rotation.y = 0.045;
        animGroup.add(blanketTop);
        mountSurfaceDecal('camp_blanket_plaid_decal', blanketTop, matPlaidDecal, [bW * 0.86, bD * 0.86], {
            face: '+y', surfaceOffset: 0.004 * S
        });

        const drapeGeo = makeSubdividedSheet(bW * 0.94, 0.16 * S, 0.016 * S, {
            segX: 8, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.06,
            curveZ: 0.018 * S, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
        });
        const blanketDrape = makeMesh('camp_blanket_drape', drapeGeo, matBlanket);
        blanketDrape.position.set(L.blanketX, L.seatTopY + 0.016 * S, L.rLog * 0.86);
        blanketDrape.rotation.set(-0.08, 0.045, 0);
        animGroup.add(blanketDrape);

        // Brass Camp Lantern perched on right side of the seat
        const lx = L.lanternX, ly = L.seatTopY - 0.004 * S, lz = 0.02 * S;
        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.072 * S, 0.018 * S],
            [0.056 * S, 0.045 * S], [0.050 * S, 0.052 * S], [0, 0.052 * S]
        ], lodSeg(14, 10));
        const lanternBase = markNamedPart(makeMesh('camp_lantern_base', lanternBaseGeo, matBrass));
        lanternBase.position.set(lx, ly, lz);

        const lanternGlobeGeo = makeLatheProfile([
            [0, 0.048 * S], [0.044 * S, 0.048 * S], [0.056 * S, 0.105 * S],
            [0.046 * S, 0.162 * S], [0, 0.162 * S]
        ], lodSeg(14, 10));
        const lanternGlobe = markNamedPart(makeMesh('camp_lantern_glass', lanternGlobeGeo, matGlass, false));
        lanternGlobe.position.set(lx, ly, lz);

        const lanternCoreGeo = makeLatheProfile([
            [0, 0.064 * S], [0.016 * S, 0.078 * S], [0.022 * S, 0.108 * S],
            [0.012 * S, 0.136 * S], [0, 0.146 * S]
        ], 10);
        const lanternCore = markNamedPart(makeMesh('camp_lantern_core', lanternCoreGeo, matGlow, false));
        lanternCore.position.set(lx, ly, lz);

        const lanternCapGeo = makeLatheProfile([
            [0, 0.156 * S], [0.066 * S, 0.156 * S], [0.060 * S, 0.172 * S],
            [0.036 * S, 0.194 * S], [0.020 * S, 0.212 * S], [0, 0.216 * S]
        ], lodSeg(14, 10));
        const lanternCap = markNamedPart(makeMesh('camp_lantern_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(lx, ly, lz);
        animGroup.add(lanternBase, lanternGlobe, lanternCore, lanternCap);
        lanternBaseGeo.dispose(); lanternGlobeGeo.dispose(); lanternCoreGeo.dispose(); lanternCapGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.4;
            const gx = lx + Math.cos(ang) * 0.056 * S;
            const gz = lz + Math.sin(ang) * 0.056 * S;
            makeStrutBetween(`camp_lantern_guard_${i}`, [gx, ly + 0.042 * S, gz], [gx, ly + 0.162 * S, gz], 0.005 * S, matIron, {
                parent: animGroup, embed: 0.008 * S, radialSeg: 6
            });
        }

        const handlePts = [];
        for (let i = 0; i <= 8; i++) {
            const a = (i / 8) * Math.PI;
            handlePts.push([lx + Math.cos(a) * 0.062 * S, ly + 0.185 * S + Math.sin(a) * 0.072 * S, lz - Math.sin(a) * 0.028 * S]);
        }
        const lanternHandle = makeMesh('camp_lantern_handle', makeTaperedTube(handlePts, 0.006 * S, 12, 6), matIron);
        animGroup.add(lanternHandle);

        // Forest moss tuft & chubby toadstool mushrooms nestled at right stump base
        const mossGeo = makeSmoothBlob(0.082 * S, { scaleX: 1.35, scaleY: 0.42, scaleZ: 1.15, amp: 0.14, freq: 3.0, seed: 17 });
        const mossPatch = markNamedPart(makeMesh('camp_moss_tuft', mossGeo, matMoss));
        mossPatch.position.set(L.legX + L.rStumpBot * 0.68, 0.028 * S, L.rStumpBot * 0.52);
        animGroup.add(mossPatch);

        const stemGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.009 * S, 0.042 * S], [0, 0.042 * S]], 8);
        const capMushGeo = makeLatheProfile([[0, 0.034 * S], [0.032 * S, 0.036 * S], [0.026 * S, 0.058 * S], [0, 0.066 * S]], 10);
        for (const [idx, ox, oz, sc, tilt] of [[1, 0.02 * S, 0.015 * S, 1.0, 0.12], [2, -0.028 * S, 0.032 * S, 0.72, -0.18]]) {
            const mx = L.legX + L.rStumpBot * 0.72 + ox;
            const mz = L.rStumpBot * 0.56 + oz;
            const stem = makeMesh(`camp_shroom_stem_${idx}`, stemGeo, matShroomStem);
            const capM = makeMesh(`camp_shroom_cap_${idx}`, capMushGeo, matShroomCap);
            stem.position.set(mx, 0.022 * S, mz);
            capM.position.set(mx, 0.022 * S, mz);
            stem.scale.setScalar(sc); capM.scale.setScalar(sc);
            stem.rotation.z = tilt; capM.rotation.z = tilt;
            animGroup.add(stem, capM);
        }
        stemGeo.dispose(); capMushGeo.dispose();
    }

    boltGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point_1', animGroup, [-L.len * 0.18, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.len * 0.18, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.seatTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_bench_seat',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatTopY * 0.5, 0],
        halfExtents: [L.len * 0.5, L.seatTopY * 0.5, L.rLog * 1.02],
        layer: 'prop'
    });
    if (hasBackrest) {
        addCollider({
            name: 'col_bench_backrest',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.backRailY, L.backRailZ],
            rot: [-L.backTiltRad, 0, 0],
            halfExtents: [L.len * 0.48, L.rBackLog * 1.05, L.rBackLog * 0.72],
            layer: 'prop'
        });
    } else {
        addAutoCollider(animGroup, { name: 'col_bench_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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