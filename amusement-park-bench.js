// Asset: amusement_park_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Sculpted carnival cast-iron & cedar amusement park bench with optional marquee crest & Victorian lantern post.
// Archetype: ergonomic_furniture | Rig: static_diorama | Alignment: bottom-only

export const meta = {
    id: 'amusement_park_bench',
    name: 'Amusement Park Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'park_fixture', 'night_lantern'],
    sceneTags: ['bench', 'amusement_park', 'carnival', 'seating', 'furniture', 'park', 'outdoor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_crimson', options: ['carnival_crimson', 'boardwalk_teal', 'starlight_royal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchWidth: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 2.05, step: 0.10 },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        hasMarqueeCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carnival Classic', values: { colorway: 'carnival_crimson', accentColor: '', benchWidth: 1.65, hasLanternPost: true, hasMarqueeCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Plaza Bench', values: { colorway: 'boardwalk_teal', accentColor: '', benchWidth: 1.35, hasLanternPost: false, hasMarqueeCrest: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Promenade Bench', values: { colorway: 'starlight_royal', accentColor: '', benchWidth: 2.05, hasLanternPost: true, hasMarqueeCrest: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Starlight Night Glow', values: { colorway: 'carnival_crimson', accentColor: '#FF9E2C', benchWidth: 1.75, hasLanternPost: true, hasMarqueeCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Boardwalk Crest Bench', values: { colorway: 'boardwalk_teal', accentColor: '#00E5FF', benchWidth: 1.55, hasLanternPost: false, hasMarqueeCrest: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carnival_ticket_booth', 'amusement_park_trash_bin', 'vintage_park_lamp_post', 'carnival_popcorn_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_crimson', 'boardwalk_teal', 'starlight_royal'], 'carnival_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchWidth = clamp(options.benchWidth, 1.35, 2.05, 1.65);
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const hasMarqueeCrest = options.hasMarqueeCrest !== undefined ? Boolean(options.hasMarqueeCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchWidth, hasLanternPost, hasMarqueeCrest, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carnival_crimson: {
            wood: '#A96B3D', paint: '#C93B4B', cream: '#FFF6E5',
            iron: '#2D343E', brass: '#D4A24C', glass: '#B8E4FA', glow: '#FF9E2C'
        },
        boardwalk_teal: {
            wood: '#C2935E', paint: '#2B8A8E', cream: '#FFF5E1',
            iron: '#343F4B', brass: '#D6AA56', glass: '#AEE8F8', glow: '#00E5FF'
        },
        starlight_royal: {
            wood: '#78482B', paint: '#2F6FD6', cream: '#F9F3E3',
            iron: '#262C38', brass: '#E2B454', glass: '#C2DCFA', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: benchWidth * S,
        frameHalfX: (benchWidth * 0.5 - 0.11) * S,
        seatY: 0.45 * S,
        seatD: 0.48 * S,
        backTopY: 0.94 * S,
        armY: 0.65 * S,
        slatThick: 0.032 * S,
        slatDepth: 0.082 * S,
        slatBevel: 0.010 * S,
        rFrameTube: 0.022 * S,
        rScrollTube: 0.013 * S,
        rBolt: 0.011 * S,
        rFootPad: 0.044 * S,
        footPadH: 0.028 * S,
        stretcherY: 0.17 * S,
        frontZ: 0.24 * S,
        rearZ: -0.22 * S,
        backTopZ: -0.34 * S,
        crestW: Math.min(0.64, benchWidth * 0.36) * S,
        crestH: 0.20 * S,
        lanternPostH: 1.78 * S,
        rLanternPost: 0.028 * S,
        rLanternGlobe: 0.092 * S,
        hasLanternPost,
        hasMarqueeCrest
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matPaint = makeMat('mat_bench_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.44, metalness: 0.05, microKind: 'wood', weathering: 'subtle'
    });
    const matCream = makeMat('mat_bench_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.48, metalness: 0.04, weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalPlaque = makeCanvasDecal('decal_park_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 14;
        ctx.fillStyle = pal.cream;
        ctx.beginPath();
        ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 26);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = pal.paint;
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.strokeStyle = pal.brass;
        ctx.beginPath();
        ctx.roundRect(pad + 12, pad + 12, w - (pad + 12) * 2, h - (pad + 12) * 2, 18);
        ctx.stroke();

        // Carnival starburst rays
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.fillStyle = 'rgba(212, 162, 76, 0.18)';
        for (let i = 0; i < 12; i++) {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            const a0 = (i / 12) * Math.PI * 2;
            const a1 = a0 + Math.PI / 24;
            ctx.arc(0, 0, w * 0.42, a0, a1);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        // Twin brass stars
        const drawStar = (cx, cy, rOut, rIn) => {
            ctx.beginPath();
            for (let i = 0; i < 10; i++) {
                const r = i % 2 === 0 ? rOut : rIn;
                const a = (i * Math.PI) / 5 - Math.PI * 0.5;
                if (i === 0) ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
                else ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
            }
            ctx.closePath();
            ctx.fillStyle = pal.brass;
            ctx.fill();
        };
        drawStar(w * 0.17, h * 0.5, 22, 10);
        drawStar(w * 0.83, h * 0.5, 22, 10);

        ctx.fillStyle = pal.paint;
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WONDER PARK', w * 0.5, h * 0.41, w * 0.58);

        ctx.fillStyle = pal.iron;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('GRAND PROMENADE · EST. 1928', w * 0.5, h * 0.69, w * 0.58);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_paint) matByName.mat_bench_paint.color.set(p.paint);
        if (matByName.mat_bench_cream) matByName.mat_bench_cream.color.set(p.cream);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_glass) matByName.mat_bench_glass.color.set(p.glass);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.22);
            setNightEmissive(matByName.mat_bench_glow, g, 1.65);
        }
    });

    const seatGroup = makeGroup('bench_seat_group');
    const backGroup = makeGroup('bench_back_group');
    animGroup.add(seatGroup, backGroup);

    // 1. Cast-Iron Scrolled Side Frames, Foot Pads, Armrests & Filigree
    const footPadGeo = makeLatheProfile([
        [0, 0],
        [L.rFootPad, 0],
        [L.rFootPad * 0.94, L.footPadH * 0.45],
        [L.rFootPad * 0.62, L.footPadH],
        [0, L.footPadH]
    ], lodSeg(12, 8));
    const boltGeo = makeLatheProfile([
        [0, 0],
        [L.rBolt, 0],
        [L.rBolt * 0.92, L.rBolt * 0.48],
        [L.rBolt * 0.45, L.rBolt * 0.80],
        [0, L.rBolt * 0.90]
    ], lodSeg(8, 6));
    const medallionGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.046 * S, 0.012 * S],
        [0.032 * S, 0.022 * S],
        [0, 0.024 * S]
    ], lodSeg(12, 8));

    const sideTubSeg = lodSeg(14, 8);
    const sideRadSeg = lodSeg(8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfX;

        // Grounded cast-iron foot pads
        const footF = markNamedPart(makeMesh(`bench_foot_front_${tag}`, footPadGeo, matIron));
        footF.position.set(fx, 0, L.frontZ);
        const footB = markNamedPart(makeMesh(`bench_foot_rear_${tag}`, footPadGeo, matIron));
        footB.position.set(fx, 0, L.rearZ - 0.04 * S);
        seatGroup.add(footF, footB);

        // Front sweeping leg curving up into armrest & looping into seat rail
        const frontLegPts = [
            [fx, 0.015 * S, L.frontZ],
            [fx, 0.16 * S, L.frontZ + 0.025 * S],
            [fx, 0.34 * S, L.frontZ - 0.01 * S],
            [fx, L.seatY - 0.02 * S, L.frontZ - 0.03 * S],
            [fx, L.armY - 0.03 * S, L.frontZ - 0.01 * S],
            [fx, L.armY, L.frontZ - 0.08 * S],
            [fx, L.armY - 0.01 * S, -0.06 * S],
            [fx, L.armY - 0.04 * S, L.rearZ - 0.01 * S]
        ];
        const frontLeg = markNamedPart(makeMesh(`bench_frame_arm_${tag}`, bakeConvexEdgeHighlight(
            makeTaperedTube(frontLegPts, L.rFrameTube, sideTubSeg, sideRadSeg, { capEnds: true })
        ), matIron));
        seatGroup.add(frontLeg);

        // Rear sweeping leg rising seamlessly into reclined backrest stanchion
        const rearLegPts = [
            [fx, 0.015 * S, L.rearZ - 0.04 * S],
            [fx, 0.18 * S, L.rearZ - 0.02 * S],
            [fx, L.seatY - 0.03 * S, L.rearZ + 0.02 * S],
            [fx, 0.62 * S, L.rearZ - 0.02 * S],
            [fx, 0.78 * S, L.rearZ - 0.07 * S],
            [fx, L.backTopY, L.backTopZ]
        ];
        const rearLeg = markNamedPart(makeMesh(`bench_frame_back_${tag}`, bakeConvexEdgeHighlight(
            makeTaperedTube(rearLegPts, L.rFrameTube, sideTubSeg, sideRadSeg, { capEnds: true })
        ), matIron));
        seatGroup.add(rearLeg);

        // Contoured under-seat iron cradle beam connecting front & rear legs
        const cradlePts = [
            [fx, L.seatY - 0.032 * S, L.frontZ + 0.01 * S],
            [fx, L.seatY - 0.024 * S, 0.10 * S],
            [fx, L.seatY - 0.036 * S, -0.06 * S],
            [fx, L.seatY - 0.028 * S, L.rearZ + 0.01 * S]
        ];
        const cradle = makeMesh(`bench_seat_cradle_${tag}`, makeTaperedTube(cradlePts, L.rFrameTube * 0.92, lodSeg(10, 6), sideRadSeg, { capEnds: true }), matIron);
        seatGroup.add(cradle);

        // Decorative carnival S-scroll iron filigree inside each side frame
        const scrollPts = [
            [fx, L.stretcherY + 0.02 * S, L.frontZ - 0.02 * S],
            [fx, 0.28 * S, 0.08 * S],
            [fx, 0.36 * S, 0.02 * S],
            [fx, 0.25 * S, -0.06 * S],
            [fx, L.stretcherY + 0.03 * S, L.rearZ + 0.02 * S]
        ];
        const scroll = makeMesh(`bench_scroll_lower_${tag}`, makeTaperedTube(scrollPts, L.rScrollTube, lodSeg(12, 8), lodSeg(6, 5), { capEnds: true }), matIron);

        const armScrollPts = [
            [fx, L.seatY, 0.12 * S],
            [fx, 0.56 * S, 0.08 * S],
            [fx, 0.53 * S, -0.04 * S],
            [fx, L.armY - 0.03 * S, -0.12 * S]
        ];
        const armScroll = makeMesh(`bench_scroll_arm_${tag}`, makeTaperedTube(armScrollPts, L.rScrollTube * 0.9, lodSeg(10, 6), lodSeg(6, 5), { capEnds: true }), matIron);
        seatGroup.add(scroll, armScroll);

        // Rounded armrest wood pad & brass scroll cap
        const armPad = makeMesh(`bench_arm_pad_${tag}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.062 * S, 0.026 * S, 0.34 * S, 0.010 * S, 2, smoothVal)
        ), matPaint);
        armPad.position.set(fx, L.armY + 0.016 * S, 0.01 * S);
        seatGroup.add(armPad);

        // Outer brass carnival medallion embossed proud of side scroll
        const medal = makeMesh(`bench_side_medallion_${tag}`, medallionGeo, matBrass);
        medal.position.set(fx + sgn * 0.014 * S, 0.30 * S, 0.01 * S);
        medal.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        seatGroup.add(medal);
    }

    // 2. Continuous Stretcher Bar, Center Support Rib & Rear X-Bracing (Zero Floating / Rich Back View)
    makeStrutBetween('bench_stretcher_main', [-L.frameHalfX, L.stretcherY, 0.0], [L.frameHalfX, L.stretcherY, 0.0], 0.017 * S, matIron, { parent: seatGroup, embed: 0.015 * S });
    makeStrutBetween('bench_under_brace_l', [-L.frameHalfX, L.stretcherY, 0.0], [0, L.seatY - 0.035 * S, 0.02 * S], 0.013 * S, matIron, { parent: seatGroup, embed: 0.015 * S });
    makeStrutBetween('bench_under_brace_r', [L.frameHalfX, L.stretcherY, 0.0], [0, L.seatY - 0.035 * S, 0.02 * S], 0.013 * S, matIron, { parent: seatGroup, embed: 0.015 * S });

    // Central iron support rib anchored onto the under-seat braces (no orphaned floor leg)
    const centerRibPts = [
        [0, L.seatY - 0.032 * S, L.frontZ - 0.01 * S],
        [0, L.seatY - 0.026 * S, 0.06 * S],
        [0, L.seatY - 0.035 * S, -0.10 * S],
        [0, L.seatY - 0.020 * S, L.rearZ + 0.01 * S],
        [0, 0.68 * S, L.rearZ - 0.045 * S],
        [0, L.backTopY - 0.01 * S, L.backTopZ + 0.005 * S]
    ];
    const centerRib = markNamedPart(makeMesh('bench_center_rib', makeTaperedTube(centerRibPts, 0.016 * S, lodSeg(12, 8), lodSeg(6, 5), { capEnds: true }), matIron));
    seatGroup.add(centerRib);

    // Rear diagonal tension X-struts for back_34 visual depth
    makeStrutBetween('bench_rear_x_a', [-L.frameHalfX, L.seatY + 0.02 * S, L.rearZ], [L.frameHalfX, L.backTopY - 0.08 * S, L.backTopZ + 0.015 * S], 0.011 * S, matIron, { parent: backGroup, embed: 0.015 * S });
    makeStrutBetween('bench_rear_x_b', [L.frameHalfX, L.seatY + 0.02 * S, L.rearZ], [-L.frameHalfX, L.backTopY - 0.08 * S, L.backTopZ + 0.015 * S], 0.011 * S, matIron, { parent: backGroup, embed: 0.015 * S });

    // 3. Ergonomic Contoured Seat Slats (5 slats with bullnose front & brass carriage bolts)
    const seatSlatSpecs = [
        { z: 0.215 * S, y: L.seatY - 0.012 * S, rotX: 0.22, mat: matPaint },
        { z: 0.118 * S, y: L.seatY + 0.004 * S, rotX: 0.04, mat: matWood },
        { z: 0.020 * S, y: L.seatY + 0.002 * S, rotX: -0.02, mat: matWood },
        { z: -0.078 * S, y: L.seatY - 0.006 * S, rotX: -0.05, mat: matWood },
        { z: -0.174 * S, y: L.seatY - 0.002 * S, rotX: -0.12, mat: matPaint }
    ];
    const seatSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatDepth, L.slatBevel, 2, smoothVal));
    for (let i = 0; i < seatSlatSpecs.length; i++) {
        const sp = seatSlatSpecs[i];
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${i}`, seatSlatGeo, sp.mat));
        slat.position.set(0, sp.y, sp.z);
        slat.rotation.x = sp.rotX;
        seatGroup.add(slat);

        // Chunky 1.5x brass carriage bolts over left, center, and right ribs
        for (const bx of [-L.frameHalfX, 0, L.frameHalfX]) {
            const bolt = makeMesh(`bench_seat_bolt_${i}_${bx === 0 ? 'c' : bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
            bolt.position.set(bx, sp.y + L.slatThick * 0.46, sp.z);
            bolt.rotation.x = sp.rotX;
            seatGroup.add(bolt);
        }
    }
    seatSlatGeo.dispose();

    // 4. Reclined Contoured Backrest Slats (4 slats + rear heritage serial plate)
    const backSlatSpecs = [
        { y: 0.56 * S, z: L.rearZ - 0.008 * S, rotX: -0.22, mat: matWood },
        { y: 0.675 * S, z: L.rearZ - 0.036 * S, rotX: -0.24, mat: matWood },
        { y: 0.79 * S, z: L.rearZ - 0.068 * S, rotX: -0.26, mat: matWood },
        { y: 0.905 * S, z: L.rearZ - 0.102 * S, rotX: -0.26, mat: matPaint }
    ];
    const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatDepth * 1.05, L.slatThick, L.slatBevel, 2, smoothVal));
    for (let i = 0; i < backSlatSpecs.length; i++) {
        const sp = backSlatSpecs[i];
        const slat = markNamedPart(makeMesh(`bench_back_slat_${i}`, backSlatGeo, sp.mat));
        slat.position.set(0, sp.y, sp.z);
        slat.rotation.x = sp.rotX;
        backGroup.add(slat);

        for (const bx of [-L.frameHalfX, 0, L.frameHalfX]) {
            const boltF = makeMesh(`bench_back_bolt_${i}_${bx === 0 ? 'c' : bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
            boltF.position.set(bx, sp.y, sp.z + L.slatThick * 0.45);
            boltF.rotation.x = Math.PI * 0.5 + sp.rotX;
            backGroup.add(boltF);
        }
    }
    backSlatGeo.dispose();

    // Rear brass builder plaque on the back of the top slat (rewards back_34 inspection)
    const rearPlaque = makeMesh('bench_rear_builder_plate', makeRoundedBox(0.22 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
    rearPlaque.position.set(0, 0.79 * S, L.rearZ - 0.088 * S);
    rearPlaque.rotation.x = -0.26;
    backGroup.add(rearPlaque);

    // 5. Optional Carnival Marquee Crest Arch & 512px Wonder Park Plaque
    if (L.hasMarqueeCrest) {
        const crestGroup = makeGroup('bench_marquee_crest');
        backGroup.add(crestGroup);

        const crestBaseY = L.backTopY - 0.02 * S;
        const crestBaseZ = L.backTopZ;
        const halfCW = L.crestW * 0.5;

        // Sweeping iron carnival arch framing the plaque
        const archPts = [
            [-halfCW - 0.06 * S, crestBaseY - 0.04 * S, crestBaseZ + 0.01 * S],
            [-halfCW * 0.85, crestBaseY + L.crestH * 0.75, crestBaseZ - 0.018 * S],
            [0, crestBaseY + L.crestH * 1.18, crestBaseZ - 0.032 * S],
            [halfCW * 0.85, crestBaseY + L.crestH * 0.75, crestBaseZ - 0.018 * S],
            [halfCW + 0.06 * S, crestBaseY - 0.04 * S, crestBaseZ + 0.01 * S]
        ];
        const crestArch = markNamedPart(makeMesh('bench_crest_arch', bakeConvexEdgeHighlight(
            makeTaperedTube(archPts, 0.016 * S, lodSeg(16, 10), lodSeg(8, 6), { capEnds: true })
        ), matIron));
        crestGroup.add(crestArch);

        // Recessed plaque bezel + clean front decal face
        const plaqueHost = markNamedPart(makeMesh('bench_crest_plaque_frame', bakeConvexEdgeHighlight(
            makeRoundedBox(L.crestW, L.crestH, 0.034 * S, 0.014 * S, 2, smoothVal)
        ), matBrass));
        plaqueHost.position.set(0, crestBaseY + L.crestH * 0.44, crestBaseZ - 0.012 * S);
        plaqueHost.rotation.x = -0.18;
        crestGroup.add(plaqueHost);

        mountSurfaceDecal('bench_crest_plaque_decal', plaqueHost, decalPlaque, [L.crestW * 0.90, L.crestH * 0.86], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: crestGroup
        });

        // Twin brass carnival finials flanking the crest + top star orb
        const finialGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.028 * S, 0.025 * S],
            [0.014 * S, 0.052 * S],
            [0.024 * S, 0.082 * S],
            [0.006 * S, 0.115 * S],
            [0, 0.125 * S]
        ], lodSeg(10, 6));
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`bench_crest_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sgn * (halfCW + 0.055 * S), crestBaseY + 0.01 * S, crestBaseZ);
            crestGroup.add(fin);
        }
        const crownFin = makeMesh('bench_crest_finial_top', finialGeo, matBrass);
        crownFin.position.set(0, crestBaseY + L.crestH * 1.15, crestBaseZ - 0.032 * S);
        crownFin.scale.setScalar(0.88);
        crestGroup.add(crownFin);
        finialGeo.dispose();

        // Subtle marquee accent bulbs under the arch (localized <= 10% emissive budget)
        const bulbGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const mBulb = makeMesh(`bench_crest_bulb_${sgn > 0 ? 'l' : 'r'}`, bulbGeo, matGlow, false);
            mBulb.position.set(sgn * (halfCW * 0.72), crestBaseY + L.crestH * 0.92, crestBaseZ - 0.010 * S);
            crestGroup.add(mBulb);
        }
        bulbGeo.dispose();
    }

    // 6. Optional Hero Asymmetric Victorian Carnival Lantern Post (Left / +X side)
    let lanternGroup = null;
    if (L.hasLanternPost) {
        lanternGroup = makeGroup('bench_lantern_assembly');
        animGroup.add(lanternGroup);

        const px = L.frameHalfX + 0.095 * S;
        const pz = L.rearZ - 0.04 * S;

        // Grounded fluted cast-iron post plinth + shaft
        const postGeo = makeLatheProfile([
            [0, 0],
            [0.085 * S, 0],
            [0.082 * S, 0.05 * S],
            [0.062 * S, 0.14 * S],
            [0.052 * S, 0.28 * S],
            [0.036 * S, 0.36 * S],
            [0.032 * S, 0.92 * S],
            [0.044 * S, 0.96 * S],
            [0.028 * S, 1.00 * S],
            [L.rLanternPost, L.lanternPostH],
            [0, L.lanternPostH]
        ], lodSeg(12, 8));
        const postMesh = markNamedPart(makeMesh('bench_lantern_post', postGeo, matIron));
        postMesh.position.set(px, 0, pz);
        lanternGroup.add(postMesh);
        postGeo.dispose();

        // Solid cast-iron mounting collars bridging the lantern post directly to the left bench frame
        makeStrutBetween('bench_lantern_clamp_low', [L.frameHalfX, L.stretcherY, pz + 0.01 * S], [px, L.stretcherY, pz], 0.016 * S, matIron, { parent: lanternGroup, embed: 0.015 * S });
        makeStrutBetween('bench_lantern_clamp_mid', [L.frameHalfX, L.seatY, L.rearZ + 0.01 * S], [px, L.seatY, pz], 0.016 * S, matIron, { parent: lanternGroup, embed: 0.015 * S });
        makeStrutBetween('bench_lantern_clamp_top', [L.frameHalfX, L.backTopY - 0.04 * S, L.backTopZ + 0.01 * S], [px, L.backTopY - 0.04 * S, pz], 0.015 * S, matBrass, { parent: lanternGroup, embed: 0.015 * S });

        // Sweeping Victorian gooseneck arm arching forward over the bench
        const armEndX = px + 0.04 * S;
        const armEndY = L.lanternPostH - 0.06 * S;
        const armEndZ = pz + 0.30 * S;
        const neckPts = [
            [px, L.lanternPostH - 0.06 * S, pz],
            [px + 0.01 * S, L.lanternPostH + 0.14 * S, pz + 0.08 * S],
            [px + 0.03 * S, L.lanternPostH + 0.16 * S, pz + 0.22 * S],
            [armEndX, armEndY + 0.04 * S, armEndZ]
        ];
        const neckArm = markNamedPart(makeMesh('bench_lantern_arm', makeTaperedTube(neckPts, 0.017 * S, lodSeg(14, 8), lodSeg(8, 6), { capEnds: true }), matIron));
        lanternGroup.add(neckArm);

        // Decorative brass scroll bracket under the gooseneck
        const scrollBrkPts = [
            [px, L.lanternPostH - 0.24 * S, pz],
            [px + 0.015 * S, L.lanternPostH - 0.12 * S, pz + 0.11 * S],
            [px + 0.025 * S, L.lanternPostH + 0.08 * S, pz + 0.16 * S]
        ];
        const scrollBrk = makeMesh('bench_lantern_scroll', makeTaperedTube(scrollBrkPts, 0.011 * S, lodSeg(10, 6), lodSeg(6, 5), { capEnds: true }), matBrass);
        lanternGroup.add(scrollBrk);

        // Lantern hood, brass finial, closed FrontSide glass globe & warm glowing Edison core
        const hoodGeo = makeLatheProfile([
            [0, -0.02 * S],
            [0.095 * S, -0.02 * S],
            [0.118 * S, 0.0],
            [0.072 * S, 0.055 * S],
            [0.026 * S, 0.095 * S],
            [0.012 * S, 0.14 * S],
            [0, 0.155 * S]
        ], lodSeg(12, 8));
        const hoodMesh = markNamedPart(makeMesh('bench_lantern_hood', hoodGeo, matPaint));
        hoodMesh.position.set(armEndX, armEndY - 0.02 * S, armEndZ);
        lanternGroup.add(hoodMesh);
        hoodGeo.dispose();

        const globeGeo = makeLatheProfile([
            [0, -0.17 * S],
            [0.048 * S, -0.165 * S],
            [L.rLanternGlobe, -0.08 * S],
            [L.rLanternGlobe * 0.92, 0.0],
            [0, 0.0]
        ], lodSeg(12, 8));
        const globeMesh = markNamedPart(makeMesh('bench_lantern_globe', globeGeo, matGlass, false));
        globeMesh.position.set(armEndX, armEndY - 0.03 * S, armEndZ);
        lanternGroup.add(globeMesh);
        globeGeo.dispose();

        const capBotGeo = makeLatheProfile([
            [0, -0.045 * S],
            [0.016 * S, -0.032 * S],
            [0.054 * S, 0.0],
            [0, 0.0]
        ], lodSeg(10, 6));
        const capBot = makeMesh('bench_lantern_cap_bot', capBotGeo, matBrass);
        capBot.position.set(armEndX, armEndY - 0.195 * S, armEndZ);
        lanternGroup.add(capBot);
        capBotGeo.dispose();

        const coreGeo = makeLatheProfile([
            [0, -0.075 * S],
            [0.028 * S, -0.055 * S],
            [0.034 * S, -0.015 * S],
            [0.016 * S, 0.020 * S],
            [0, 0.025 * S]
        ], lodSeg(10, 6));
        const coreMesh = markNamedPart(makeMesh('bench_lantern_core', coreGeo, matGlow, false));
        coreMesh.position.set(armEndX, armEndY - 0.085 * S, armEndZ);
        lanternGroup.add(coreMesh);
        coreGeo.dispose();

        // Subtle ornamental cage ribs around the lantern globe
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rCage = L.rLanternGlobe + 0.008 * S;
            const ribPts = [
                [armEndX + Math.cos(ang) * 0.052 * S, armEndY - 0.195 * S, armEndZ + Math.sin(ang) * 0.052 * S],
                [armEndX + Math.cos(ang) * rCage, armEndY - 0.11 * S, armEndZ + Math.sin(ang) * rCage],
                [armEndX + Math.cos(ang) * 0.090 * S, armEndY - 0.035 * S, armEndZ + Math.sin(ang) * 0.090 * S]
            ];
            const cageRib = makeMesh(`bench_lantern_rib_${i}`, makeTaperedTube(ribPts, 0.006 * S, lodSeg(6, 5), 5, { capEnds: true }), matBrass);
            lanternGroup.add(cageRib);
        }
    }

    footPadGeo.dispose();
    boltGeo.dispose();
    medallionGeo.dispose();

    // 7. Ergonomic Seating Sockets (y = 0.45 * S) & Analytical Colliders
    const seatSpreadX = L.benchW * 0.27;
    addSocket('seat_point', animGroup, [0, L.seatY, 0.03 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('seat_point_1', animGroup, [seatSpreadX, L.seatY, 0.03 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [-seatSpreadX, L.seatY, 0.03 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider(seatGroup, { name: 'col_bench_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backGroup, { name: 'col_bench_back', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (lanternGroup) {
        addAutoCollider(lanternGroup, { name: 'col_bench_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}