// Asset: music_stage_truss_arch | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Dual 4-chord box-truss towers + cambered overhead arch span + PAR/moving-head rig + optional line-array PA & 512px LED marquee
// Rig: static_diorama with zeroed spotlight tilt pivots + open center portal colliders

export const meta = {
    id: 'music_stage_truss_arch',
    name: 'Music Stage Truss Arch',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stage_truss', 'lighting_rig', 'concert_arch'],
    sceneTags: ['music', 'stage', 'truss', 'arch', 'concert', 'lighting', 'rig', 'festival', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'festival_chrome', options: ['festival_chrome', 'matte_black_tour', 'neon_cyber_stage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanWidth: { type: 'number', group: 'proportion', default: 4.6, min: 3.6, max: 5.8, step: 0.2 },
        hasLineArray: { type: 'boolean', group: 'structure', default: true },
        hasCenterBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Festival Main Stage',
            values: { colorway: 'festival_chrome', accentColor: '', spanWidth: 4.6, hasLineArray: true, hasCenterBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Club Arch',
            values: { colorway: 'matte_black_tour', accentColor: '', spanWidth: 3.6, hasLineArray: false, hasCenterBanner: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Arena Headliner Rig',
            values: { colorway: 'festival_chrome', accentColor: '#00E5FF', spanWidth: 5.8, hasLineArray: true, hasCenterBanner: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Encore Show',
            values: { colorway: 'neon_cyber_stage', accentColor: '#FF3B6B', spanWidth: 4.8, hasLineArray: true, hasCenterBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Touring PA Rig',
            values: { colorway: 'matte_black_tour', accentColor: '#FF9E2C', spanWidth: 5.0, hasLineArray: true, hasCenterBanner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['concert_dj_booth', 'stage_monitor_wedge', 'concert_line_array_tower', 'backstage_dmx_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['festival_chrome', 'matte_black_tour', 'neon_cyber_stage'], 'festival_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanWidth = clamp(options.spanWidth, 3.6, 5.8, 4.6);
    const hasLineArray = options.hasLineArray !== undefined ? Boolean(options.hasLineArray) : true;
    const hasCenterBanner = options.hasCenterBanner !== undefined ? Boolean(options.hasCenterBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spanWidth, hasLineArray, hasCenterBanner, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        festival_chrome: {
            truss: '#C2CDD8', frame: '#2E343E', cab: '#23272F', cloth: '#1D2944',
            trim: '#D4A24C', glowA: '#00E5FF', glowB: '#FF9E2C'
        },
        matte_black_tour: {
            truss: '#3D4450', frame: '#22262E', cab: '#1B1E24', cloth: '#2D2434',
            trim: '#B8C4D0', glowA: '#FF9E2C', glowB: '#FF3B6B'
        },
        neon_cyber_stage: {
            truss: '#6E7C92', frame: '#1F2333', cab: '#181B28', cloth: '#21183D',
            trim: '#00E5FF', glowA: '#FF3B6B', glowB: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.festival_chrome;
    const glowHexA = resolveHex(accentColor, pal.glowA);
    const glowHexB = pal.glowB;

    const spanBays = Math.max(6, Math.round(spanWidth / 0.72));
    const L = strictLayout({
        S,
        spanW: spanWidth * S,
        halfSpan: spanWidth * 0.5 * S,
        archH: 3.45 * S,
        crownRise: 0.42 * S,
        trussW: 0.34 * S,
        halfTruss: 0.17 * S,
        baseW: 0.86 * S,
        baseD: 1.06 * S,
        baseH: 0.075 * S,
        rChord: 0.024 * S,
        rBrace: 0.011 * S,
        rCable: 0.016 * S,
        rPar: 0.078 * S,
        towerBays: 5,
        spanBays,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matTruss = makeMat('mat_truss_metal', 'metal_hardware', {
        color: pal.truss, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_stage_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.40, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matCab = makeMat('mat_speaker_cab', 'secondary_trim', {
        color: pal.cab, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matCloth = makeMat('mat_scrim_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_hardware_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: '#AEE6FF', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlowA = makeMat('mat_stage_glow_a', 'emissive_core', {
        color: glowHexA, roughness: 0.12, metalness: 0.05,
        emissive: glowHexA, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHexA, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHexA, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlowB = makeMat('mat_stage_glow_b', 'emissive_core', {
        color: glowHexB, roughness: 0.12, metalness: 0.05,
        emissive: glowHexB, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHexB, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHexB, nightEmissiveIntensity: 1.50
    });

    const marqueeDecalMat = makeCanvasDecal('decal_stage_marquee', (ctx, w, h) => {
        ctx.fillStyle = '#111622';
        ctx.fillRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, '#00E5FF');
        grad.addColorStop(0.5, '#FF3B6B');
        grad.addColorStop(1, '#FF9E2C');
        ctx.fillStyle = grad;
        ctx.fillRect(14, 14, w - 28, 10);
        ctx.fillRect(14, h - 24, w - 28, 10);
        const barCount = 24;
        const barW = (w - 64) / barCount;
        for (let i = 0; i < barCount; i++) {
            const amp = 0.25 + 0.65 * Math.abs(Math.sin(i * 0.55 + 0.6));
            const bh = (h * 0.26) * amp;
            ctx.fillStyle = i % 2 === 0 ? 'rgba(0,229,255,0.28)' : 'rgba(255,59,107,0.28)';
            ctx.fillRect(32 + i * barW, h - 34 - bh, barW - 4, bh);
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIVE STAGE', w * 0.5, h * 0.44, w - 64);
        ctx.fillStyle = '#FFD166';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('SOUNDWAVE FESTIVAL', w * 0.5, h * 0.72, w - 72);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.14,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const scrimDecalMat = makeCanvasDecal('decal_tower_scrim', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(18, 24, 40, 0.94)';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#FF3B6B' : '#FF9E2C';
            ctx.beginPath();
            ctx.moveTo(36, 80 + i * 64);
            ctx.lineTo(w * 0.5, 44 + i * 64);
            ctx.lineTo(w - 36, 80 + i * 64);
            ctx.lineTo(w - 36, 100 + i * 64);
            ctx.lineTo(w * 0.5, 64 + i * 64);
            ctx.lineTo(36, 100 + i * 64);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STAGE A', w * 0.5, h - 42, w - 40);
    }, {
        width: 256, height: 512, roughness: 0.74, metalness: 0.02,
        emissive: '#99D8FF', emissiveIntensity: nightMode ? 0.35 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#99D8FF', nightEmissiveIntensity: 0.35
    });

    const dmxDecalMat = makeCanvasDecal('decal_dmx_patchbay', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A5464';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('DMX-512 DISTRO', 22, 38, w - 44);
        for (let row = 0; row < 3; row++) {
            const ry = 66 + row * 56;
            for (let col = 0; col < 6; col++) {
                const cx = 36 + col * 38;
                ctx.fillStyle = '#2E3440';
                ctx.beginPath();
                ctx.arc(cx, ry, 11, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = (row === 0 && col < 4) ? '#00E5FF' : (row === 1 && col === 0 ? '#FF3B6B' : '#56A846');
                ctx.beginPath();
                ctx.arc(cx, ry + 18, 4, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.32, metalness: 0.12,
        emissive: '#66E0FF', emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: '#66E0FF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#66E0FF', nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.festival_chrome;
        const gA = rHex(applied.accentColor, p.glowA);
        if (matByName.mat_truss_metal) matByName.mat_truss_metal.color.set(p.truss);
        if (matByName.mat_stage_frame) matByName.mat_stage_frame.color.set(p.frame);
        if (matByName.mat_speaker_cab) matByName.mat_speaker_cab.color.set(p.cab);
        if (matByName.mat_scrim_cloth) matByName.mat_scrim_cloth.color.set(p.cloth);
        if (matByName.mat_hardware_trim) matByName.mat_hardware_trim.color.set(p.trim);
        if (matByName.mat_stage_glow_a) {
            matByName.mat_stage_glow_a.color.set(gA);
            setDayEmissive(matByName.mat_stage_glow_a, gA, 0.30);
            setNightEmissive(matByName.mat_stage_glow_a, gA, 1.65);
        }
        if (matByName.mat_stage_glow_b) {
            matByName.mat_stage_glow_b.color.set(p.glowB);
            setDayEmissive(matByName.mat_stage_glow_b, p.glowB, 0.24);
            setNightEmissive(matByName.mat_stage_glow_b, p.glowB, 1.50);
        }
    });

    // Helper: evaluate arch top chord Y along X in [-halfSpan, +halfSpan]
    const evalArchTopY = (x) => {
        const u = Math.min(1, Math.abs(x) / Math.max(0.001, L.halfSpan));
        return L.archH + L.halfTruss + L.crownRise * (1 - u * u);
    };
    const botChordY = L.archH - L.halfTruss;

    // 1. Dual Heavy Baseplates, Outriggers, Leveling Jacks, Ballast & Vertical 4-Chord Box-Truss Towers
    const jackPadGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.022 * S],
        [0.022 * S, 0.032 * S], [0.022 * S, 0.088 * S], [0, 0.088 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.halfSpan;

        const basePlate = markNamedPart(makeMesh(
            `truss_baseplate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, 2, L.smoothness)),
            matFrame
        ));
        basePlate.position.set(tx, L.baseH * 0.5 + 0.02 * S, 0);
        animGroup.add(basePlate);

        const collarPlinth = makeMesh(
            `truss_collar_plinth_${tag}`,
            makeRoundedBox(L.trussW + 0.14 * S, 0.06 * S, L.trussW + 0.14 * S, 0.012 * S, 2, L.smoothness),
            matTruss
        );
        collarPlinth.position.set(tx, L.baseH + 0.045 * S, 0);
        animGroup.add(collarPlinth);

        for (const fx of [-1, 1]) {
            for (const fz of [-1, 1]) {
                const jack = makeMesh(`truss_jack_${tag}_${fx > 0 ? 'a' : 'b'}_${fz > 0 ? 'f' : 'r'}`, jackPadGeo, matCab);
                jack.position.set(tx + fx * (L.baseW * 0.39), 0, fz * (L.baseD * 0.41));
                animGroup.add(jack);
            }
        }

        // Rear steel ballast block for back-3/4 authenticity
        const ballast = makeMesh(
            `truss_ballast_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.68, 0.16 * S, 0.24 * S, 0.016 * S, 2, L.smoothness)),
            matCab
        );
        ballast.position.set(tx, L.baseH + 0.09 * S, -L.baseD * 0.34);
        animGroup.add(ballast);

        // 4 Vertical Chords
        const yBot = L.baseH + 0.05 * S;
        const yTop = L.archH - L.halfTruss;
        const corners = [
            [tx - L.halfTruss, -L.halfTruss],
            [tx + L.halfTruss, -L.halfTruss],
            [tx + L.halfTruss, L.halfTruss],
            [tx - L.halfTruss, L.halfTruss]
        ];
        for (let c = 0; c < 4; c++) {
            const [cx, cz] = corners[c];
            makeStrutBetween(
                `tower_${tag}_chord_${c}`,
                [cx, yBot, cz], [cx, yTop, cz],
                L.rChord, matTruss, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
            );
        }

        // Horizontal Battens + Alternating Zig-Zag Diagonal Lacing on all 4 faces
        const bayH = (yTop - yBot) / L.towerBays;
        for (let b = 0; b < L.towerBays; b++) {
            const y0 = yBot + b * bayH;
            const y1 = yBot + (b + 1) * bayH;
            for (let f = 0; f < 4; f++) {
                const [ax, az] = corners[f];
                const [bx, bz] = corners[(f + 1) % 4];
                if (b > 0) {
                    makeStrutBetween(
                        `tower_${tag}_batten_${b}_${f}`,
                        [ax, y0, az], [bx, y0, bz],
                        L.rBrace, matTruss, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
                    );
                }
                const flip = (b + f) % 2 === 0;
                const pA = flip ? [ax, y0 + 0.014 * S, az] : [bx, y0 + 0.014 * S, bz];
                const pB = flip ? [bx, y1 - 0.014 * S, bz] : [ax, y1 - 0.014 * S, az];
                makeStrutBetween(
                    `tower_${tag}_diag_${b}_${f}`,
                    pA, pB,
                    L.rBrace, matTruss, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
                );
            }
        }

        // Top 6-Way Truss Corner Junction Cube
        const cornerCube = markNamedPart(makeMesh(
            `truss_corner_cube_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trussW + 0.06 * S, L.trussW + 0.06 * S, L.trussW + 0.06 * S, 0.022 * S, 2, L.smoothness)),
            matFrame
        ));
        cornerCube.position.set(tx, L.archH, 0);
        animGroup.add(cornerCube);

        const cubeTrim = makeMesh(
            `truss_corner_cap_${tag}`,
            makeRoundedBox(L.trussW + 0.09 * S, 0.045 * S, L.trussW + 0.09 * S, 0.010 * S, 2, L.smoothness),
            matTrim
        );
        cubeTrim.position.set(tx, L.archH + L.halfTruss + 0.032 * S, 0);
        animGroup.add(cubeTrim);

        // 45-deg Structural Knee Braces
        const kneeY = L.archH - 0.72 * S;
        const kneeX = tx - sgn * 0.74 * S;
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `knee_brace_${tag}_${sz > 0 ? 'f' : 'r'}`,
                [tx - sgn * L.halfTruss, kneeY, sz * L.halfTruss],
                [kneeX, botChordY, sz * L.halfTruss],
                L.rChord * 0.82, matTruss, { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
            );
        }
    }
    jackPadGeo.dispose();

    // 2. Cambered Overhead Arch Truss Span
    const spanStartX = -L.halfSpan + L.halfTruss;
    const spanEndX = L.halfSpan - L.halfTruss;
    const stepX = (spanEndX - spanStartX) / L.spanBays;

    for (let i = 0; i < L.spanBays; i++) {
        const x0 = spanStartX + i * stepX;
        const x1 = spanStartX + (i + 1) * stepX;
        const ty0 = evalArchTopY(x0);
        const ty1 = evalArchTopY(x1);

        for (const sz of [-1, 1]) {
            const zc = sz * L.halfTruss;
            const zTag = sz > 0 ? 'f' : 'r';
            // Bottom horizontal rigging chord + top cambered arch chord
            makeStrutBetween(`arch_bot_${i}_${zTag}`, [x0, botChordY, zc], [x1, botChordY, zc], L.rChord, matTruss, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
            makeStrutBetween(`arch_top_${i}_${zTag}`, [x0, ty0, zc], [x1, ty1, zc], L.rChord, matTruss, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
            // Vertical web post + alternating diagonal lacing
            if (i > 0) {
                makeStrutBetween(`arch_post_${i}_${zTag}`, [x0, botChordY, zc], [x0, ty0, zc], L.rBrace, matTruss, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
            }
            const pA = i % 2 === 0 ? [x0 + 0.012 * S, botChordY, zc] : [x0 + 0.012 * S, ty0, zc];
            const pB = i % 2 === 0 ? [x1 - 0.012 * S, ty1, zc] : [x1 - 0.012 * S, botChordY, zc];
            makeStrutBetween(`arch_diag_${i}_${zTag}`, pA, pB, L.rBrace, matTruss, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
        }
        // Top & bottom cross-battens linking front and rear chords
        if (i > 0) {
            makeStrutBetween(`arch_xbat_bot_${i}`, [x0, botChordY, -L.halfTruss], [x0, botChordY, L.halfTruss], L.rBrace, matTruss, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });
            makeStrutBetween(`arch_xbat_top_${i}`, [x0, ty0, -L.halfTruss], [x0, ty0, L.halfTruss], L.rBrace, matTruss, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });
        }
    }

    // Center Peak Chain-Motor Rigging Crown
    const peakY = evalArchTopY(0);
    const motorHousing = markNamedPart(makeMesh(
        'arch_center_chain_motor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.34 * S, 0.024 * S, 2, L.smoothness)),
        matFrame
    ));
    motorHousing.position.set(0, peakY + 0.11 * S, 0);
    animGroup.add(motorHousing);

    const motorCap = makeMesh(
        'arch_motor_cap',
        makeRoundedBox(0.24 * S, 0.05 * S, 0.24 * S, 0.010 * S, 2, L.smoothness),
        matTrim
    );
    motorCap.position.set(0, peakY + 0.24 * S, 0);
    animGroup.add(motorCap);

    // 3. Concert Lighting Rig: 6 Suspended PAR Wash Cans + 2 Articulated Moving-Head Spotlights + Rear Strobe Bar
    const parBodyGeo = makeLatheProfile([
        [0, 0], [L.rPar * 0.72, 0], [L.rPar * 0.96, 0.05 * S],
        [L.rPar, 0.18 * S], [L.rPar * 0.88, 0.19 * S], [0, 0.18 * S]
    ], 12);
    const parLensGeo = makeLatheProfile([[0, 0], [L.rPar * 0.78, 0], [L.rPar * 0.78, 0.016 * S], [0, 0.016 * S]], 12);

    const parCount = 6;
    for (let i = 0; i < parCount; i++) {
        const frac = (i + 0.5) / parCount;
        const px = -L.halfSpan * 0.74 + frac * (L.halfSpan * 1.48);
        const py = botChordY - 0.14 * S;
        const pz = L.halfTruss + 0.04 * S;

        makeStrutBetween(
            `par_clamp_${i}`,
            [px, botChordY + 0.01 * S, L.halfTruss],
            [px, py + 0.05 * S, pz],
            0.012 * S, matTrim, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
        );

        const parCan = makeMesh(`par_can_${i}`, parBodyGeo, matFrame);
        parCan.position.set(px, py, pz);
        parCan.rotation.set(Math.PI * 0.5 + 0.36, 0, 0);
        animGroup.add(parCan);

        const parLens = makeMesh(`par_lens_${i}`, parLensGeo, i % 2 === 0 ? matGlowA : matGlowB, false);
        parLens.position.set(px, py - 0.058 * S, pz + 0.165 * S);
        parLens.rotation.set(Math.PI * 0.5 + 0.36, 0, 0);
        animGroup.add(parLens);
    }
    parBodyGeo.dispose();
    parLensGeo.dispose();

    // 2 Articulated Moving-Head Beam Spotlights on Left/Right Shoulder Brackets
    const spotHeadGeo = makeLatheProfile([
        [0, -0.10 * S], [0.072 * S, -0.10 * S], [0.095 * S, -0.05 * S],
        [0.105 * S, 0.10 * S], [0.092 * S, 0.13 * S], [0, 0.12 * S]
    ], 12);
    const spotLensGeo = makeLatheProfile([[0, 0], [0.076 * S, 0], [0.076 * S, 0.02 * S], [0, 0.02 * S]], 12);

    const spotHosts = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.halfSpan - 0.42 * S);
        const sy = botChordY - 0.24 * S;
        const sz = L.halfTruss + 0.02 * S;

        const yokeBase = makeMesh(
            `spot_yoke_base_${tag}`,
            makeRoundedBox(0.22 * S, 0.05 * S, 0.16 * S, 0.012 * S, 2, L.smoothness),
            matFrame
        );
        yokeBase.position.set(sx, botChordY - 0.04 * S, sz);
        animGroup.add(yokeBase);

        for (const armSgn of [-1, 1]) {
            makeStrutBetween(
                `spot_yoke_arm_${tag}_${armSgn > 0 ? 'a' : 'b'}`,
                [sx + armSgn * 0.10 * S, botChordY - 0.04 * S, sz],
                [sx + armSgn * 0.115 * S, sy, sz],
                0.016 * S, matTrim, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
            );
        }

        const spotPivot = markNamedPart(mountPivotAtLocal(`spot_${tag}_pivot`, animGroup, [sx, sy, sz], {
            role: 'spotlight_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 45] }
        }));
        const spotOff = makeOffsetGroup(spotPivot, `spot_${tag}_offset`, { rot: [0.42, -sgn * 0.18, 0] });
        spotHosts[tag] = spotOff;

        const headMesh = makeMesh(`spot_head_${tag}`, spotHeadGeo, matFrame);
        headMesh.rotation.x = Math.PI * 0.5;
        const coreGlow = makeMesh(`spot_core_${tag}`, spotLensGeo, sgn > 0 ? matGlowA : matGlowB, false);
        coreGlow.rotation.x = Math.PI * 0.5;
        coreGlow.position.set(0, 0, 0.115 * S);
        const outerGlass = makeMesh(`spot_glass_${tag}`, spotLensGeo, matGlass, false);
        outerGlass.rotation.x = Math.PI * 0.5;
        outerGlass.position.set(0, 0, 0.128 * S);
        spotOff.add(headMesh, coreGlow, outerGlass);
    }
    spotHeadGeo.dispose();
    spotLensGeo.dispose();

    // Rear Strobe Bar & Rear DMX Cable Loom (Back-3/4 Polish)
    const rearBar = markNamedPart(makeMesh(
        'arch_rear_strobe_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW * 0.56, 0.085 * S, 0.095 * S, 0.014 * S, 2, L.smoothness)),
        matFrame
    ));
    rearBar.position.set(0, botChordY - 0.07 * S, -L.halfTruss - 0.045 * S);
    animGroup.add(rearBar);

    const rearStrobeStrip = makeMesh(
        'arch_rear_strobe_led',
        makeRoundedBox(L.spanW * 0.48, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.5),
        matGlowB, false
    );
    rearStrobeStrip.position.set(0, botChordY - 0.07 * S, -L.halfTruss - 0.095 * S);
    animGroup.add(rearStrobeStrip);

    // 4. Hero Asymmetry: Right-Tower DMX Power/Dimmer Flight-Case Rack + Coiled Power Snake + Left-Tower Cable Ramp
    const rackX = -L.halfSpan - L.baseW * 0.5 - 0.24 * S;
    const rackH = 0.72 * S;
    const dmxRack = markNamedPart(makeMesh(
        'dmx_flight_rack',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, rackH, 0.52 * S, 0.035 * S, 0.035 * S, 0.012 * S)),
        matFrame
    ));
    dmxRack.position.set(rackX, rackH * 0.5 + 0.03 * S, -0.06 * S);
    animGroup.add(dmxRack);

    const dmxLid = makeMesh(
        'dmx_rack_top_trim',
        makeRoundedBox(0.48 * S, 0.036 * S, 0.54 * S, 0.008 * S, 2, L.smoothness),
        matTrim
    );
    dmxLid.position.set(rackX, rackH + 0.042 * S, -0.06 * S);
    animGroup.add(dmxLid);

    mountSurfaceDecal('dmx_patch_decal', dmxRack, dmxDecalMat, [0.36 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.006 * S, insideRecess: true, recessDepth: 0.032 * S
    });

    const powerSnakeGeo = makeTaperedTube([
        [rackX + 0.16 * S, rackH * 0.65, -0.24 * S],
        [rackX + 0.36 * S, rackH * 0.42, -0.30 * S],
        [-L.halfSpan - L.halfTruss, 0.48 * S, -L.halfTruss - 0.02 * S],
        [-L.halfSpan - L.halfTruss, L.archH - 0.22 * S, -L.halfTruss - 0.02 * S],
        [-L.halfSpan * 0.35, botChordY - 0.03 * S, -L.halfTruss - 0.02 * S]
    ], L.rCable, 18, 7);
    const powerSnake = makeMesh('dmx_power_cable_snake', powerSnakeGeo, matCab);
    animGroup.add(powerSnake);

    // Left-Tower Heavy Cable Crossover Ramp (Asymmetric Counterweight Prop)
    const rampPts = [
        [-0.30 * S, 0], [0.30 * S, 0], [0.16 * S, 0.075 * S], [-0.16 * S, 0.075 * S]
    ];
    const cableRamp = markNamedPart(makeMesh(
        'stage_cable_ramp_l',
        makeBeveledExtrude(rampPts, 0.64 * S, 0.010 * S, { axis: 'z', bevelSegments: 2 }),
        matCab
    ));
    cableRamp.position.set(L.halfSpan + L.baseW * 0.5 + 0.22 * S, 0, -0.04 * S);
    animGroup.add(cableRamp);

    const rampLid = makeMesh(
        'stage_cable_ramp_stripe',
        makeRoundedBox(0.24 * S, 0.016 * S, 0.60 * S, 0.005 * S, 1, 2.5),
        matTrim
    );
    rampLid.position.set(L.halfSpan + L.baseW * 0.5 + 0.22 * S, 0.078 * S, -0.04 * S);
    animGroup.add(rampLid);

    // 5. Optional Structure #1: Hanging PA Line-Array Speaker Stacks + Ground Dual-18" Subwoofers
    if (hasLineArray) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const arrayX = sgn * (L.halfSpan + 0.54 * S);
            const flyBarY = L.archH - 0.14 * S;

            // Cantilever Outrigger Boom from Top Corner Cube
            makeStrutBetween(
                `pa_outrigger_${tag}`,
                [sgn * L.halfSpan, L.archH, 0],
                [arrayX + sgn * 0.16 * S, L.archH, 0],
                L.rChord * 0.95, matTruss, { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
            );
            makeStrutBetween(
                `pa_outrigger_brace_${tag}`,
                [sgn * (L.halfSpan + L.halfTruss), L.archH - 0.52 * S, 0],
                [arrayX, L.archH, 0],
                L.rBrace * 1.25, matTruss, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );

            // Fly-Bar Frame + Dual Rigging Chains
            const flyBar = makeMesh(
                `pa_flybar_${tag}`,
                makeRoundedBox(0.56 * S, 0.055 * S, 0.40 * S, 0.010 * S, 2, L.smoothness),
                matFrame
            );
            flyBar.position.set(arrayX, flyBarY, 0.04 * S);
            animGroup.add(flyBar);

            for (const cz of [-0.12 * S, 0.12 * S]) {
                makeStrutBetween(
                    `pa_chain_${tag}_${cz > 0 ? 'f' : 'r'}`,
                    [arrayX, L.archH, cz * 0.5],
                    [arrayX, flyBarY, 0.04 * S + cz],
                    0.010 * S, matTrim, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
                );
            }

            // 3 Curving Line-Array Speaker Cabinets
            for (let k = 0; k < 3; k++) {
                const cabY = flyBarY - 0.18 * S - k * 0.265 * S;
                const cabZ = 0.04 * S + k * 0.025 * S;
                const cabTilt = 0.06 + k * 0.10;
                const speakerCab = markNamedPart(makeMesh(
                    `pa_array_cab_${tag}_${k}`,
                    bakeConvexEdgeHighlight(makeRecessedPanel(0.58 * S, 0.23 * S, 0.36 * S, 0.026 * S, 0.024 * S, 0.010 * S)),
                    matCab
                ));
                speakerCab.position.set(arrayX, cabY, cabZ);
                speakerCab.rotation.x = cabTilt;
                animGroup.add(speakerCab);

                const sideLink = makeMesh(
                    `pa_link_plate_${tag}_${k}`,
                    makeRoundedBox(0.61 * S, 0.045 * S, 0.09 * S, 0.008 * S, 1, 2.5),
                    matTrim
                );
                sideLink.position.set(arrayX, cabY, cabZ);
                sideLink.rotation.x = cabTilt;
                animGroup.add(sideLink);
            }

            // Ground-Stacked Concert Subwoofer inside each tower wing
            const subX = sgn * (L.halfSpan - 0.72 * S);
            const subH = 0.62 * S;
            const subBox = markNamedPart(makeMesh(
                `stage_subwoofer_${tag}`,
                bakeConvexEdgeHighlight(makeRecessedPanel(0.64 * S, subH, 0.58 * S, 0.042 * S, 0.036 * S, 0.016 * S)),
                matCab
            ));
            subBox.position.set(subX, subH * 0.5 + 0.01 * S, -0.08 * S);
            animGroup.add(subBox);

            const subTrim = makeMesh(
                `stage_sub_badge_${tag}`,
                makeRoundedBox(0.18 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.5),
                matTrim
            );
            subTrim.position.set(subX, subH * 0.86, 0.215 * S);
            animGroup.add(subTrim);
        }
    }

    // 6. Optional Structure #2: Overhead 512px Festival LED Marquee + Twin Side Scrim Banners
    if (hasCenterBanner) {
        const marqueeW = Math.min(L.spanW * 0.62, 2.75 * S);
        const marqueeH = 0.68 * S;
        const marqueeY = L.archH + L.crownRise * 0.52;
        const marqueeZ = L.halfTruss + 0.095 * S;

        const marqueeFrame = markNamedPart(makeMesh(
            'stage_led_marquee',
            bakeConvexEdgeHighlight(makeRecessedPanel(marqueeW, marqueeH, 0.11 * S, 0.045 * S, 0.026 * S, 0.014 * S)),
            matFrame
        ));
        marqueeFrame.position.set(0, marqueeY, marqueeZ);
        animGroup.add(marqueeFrame);

        mountSurfaceDecal('stage_marquee_screen', marqueeFrame, marqueeDecalMat, [marqueeW - 0.11 * S, marqueeH - 0.11 * S], {
            face: '+z', surfaceOffset: 0.006 * S, insideRecess: true, recessDepth: 0.022 * S
        });

        // Structural mounting struts connecting marquee back cleanly to overhead truss chords
        for (const sx of [-1, 1]) {
            const bx = sx * (marqueeW * 0.36);
            makeStrutBetween(
                `marquee_mount_${sx > 0 ? 'l' : 'r'}`,
                [bx, marqueeY, marqueeZ - 0.04 * S],
                [bx, botChordY + 0.20 * S, L.halfTruss],
                0.018 * S, matTrim, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }

        // Twin Vertical Tower Scrim Banners
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const scrimH = 1.62 * S;
            const scrimW = 0.44 * S;
            const scrimY = L.archH * 0.52;
            const scrimZ = L.halfTruss + 0.055 * S;

            const scrimPanel = markNamedPart(makeMesh(
                `tower_scrim_banner_${tag}`,
                makeRoundedBox(scrimW, scrimH, 0.032 * S, 0.008 * S, 2, L.smoothness),
                matCloth
            ));
            scrimPanel.position.set(sgn * L.halfSpan, scrimY, scrimZ);
            animGroup.add(scrimPanel);

            mountSurfaceDecal(`tower_scrim_art_${tag}`, scrimPanel, scrimDecalMat, [scrimW * 0.90, scrimH * 0.92], {
                face: '+z', surfaceOffset: 0.005 * S
            });

            for (const py of [scrimY - scrimH * 0.44, scrimY + scrimH * 0.44]) {
                makeStrutBetween(
                    `scrim_clip_${tag}_${py > scrimY ? 't' : 'b'}`,
                    [sgn * L.halfSpan, py, scrimZ - 0.01 * S],
                    [sgn * L.halfSpan, py, L.halfTruss],
                    0.012 * S, matTrim, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
                );
            }
        }
    }

    // 7. Standard Sockets & Open-Portal Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'character_rider'] });
    addSocket('tabletop_center', animGroup, [0, peakY + 0.26 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter_l', spotHosts.l, [0, 0, 0.14 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });
    addSocket('vfx_emitter_r', spotHosts.r, [0, 0, 0.14 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    // 3 analytical box colliders keep the center stage arch portal unobstructed
    addCollider({
        name: 'col_tower_l', type: 'box', parentNode: animGroup,
        center: [L.halfSpan, L.archH * 0.5, 0],
        halfExtents: [L.baseW * 0.52, L.archH * 0.52, L.baseD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_r', type: 'box', parentNode: animGroup,
        center: [-L.halfSpan, L.archH * 0.5, 0],
        halfExtents: [L.baseW * 0.52, L.archH * 0.52, L.baseD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_span', type: 'box', parentNode: animGroup,
        center: [0, L.archH + L.crownRise * 0.35, 0],
        halfExtents: [L.halfSpan + L.trussW * 0.5, (L.trussW + L.crownRise) * 0.55, L.trussW * 0.85],
        layer: 'architecture'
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