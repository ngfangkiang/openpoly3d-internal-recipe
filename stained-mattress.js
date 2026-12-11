// Asset: stained_mattress | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'stained_mattress',
    name: 'Stained Mattress',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resting_surface', 'environmental_storytelling', 'surface_placement'],
    sceneTags: ['mattress', 'bed', 'stained', 'weathered', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'motel_cream', options: ['motel_cream', 'hospital_sage', 'grunge_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.50, step: 0.05 },
        hasExposedSprings: { type: 'boolean', group: 'structure', default: true },
        hasPillowAndBlanket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Motel Stained Full',
            values: { colorway: 'motel_cream', accentColor: '', widthSpan: 1.20, hasExposedSprings: true, hasPillowAndBlanket: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Ward Twin',
            values: { colorway: 'hospital_sage', accentColor: '', widthSpan: 0.95, hasExposedSprings: false, hasPillowAndBlanket: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Abandoned Queen',
            values: { colorway: 'grunge_ochre', accentColor: '', widthSpan: 1.50, hasExposedSprings: true, hasPillowAndBlanket: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Inspection',
            values: { colorway: 'motel_cream', accentColor: '#FF9E2C', widthSpan: 1.20, hasExposedSprings: true, hasPillowAndBlanket: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Intact Ward Bedding',
            values: { colorway: 'hospital_sage', accentColor: '#00E5FF', widthSpan: 1.35, hasExposedSprings: false, hasPillowAndBlanket: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rusted_metal_bedframe', 'creaky_wooden_nightstand', 'flickering_motel_lamp', 'stained_carpet_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeCurvedPatch, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['motel_cream', 'hospital_sage', 'grunge_ochre'], 'motel_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.50, 1.20);
    const hasExposedSprings = options.hasExposedSprings !== undefined ? Boolean(options.hasExposedSprings) : true;
    const hasPillowAndBlanket = options.hasPillowAndBlanket !== undefined ? Boolean(options.hasPillowAndBlanket) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasExposedSprings, hasPillowAndBlanket, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        motel_cream: {
            fabric: '#D8CEB8', piping: '#9B8E76', blanket: '#5D7078', pillow: '#CFC5AE',
            stainMain: '#7E5E3B', stainEdge: '#5B4024', stripe: '#9AA8B5',
            brass: '#C99A49', rust: '#7C4B32', glow: '#FF9E2C'
        },
        hospital_sage: {
            fabric: '#C4CEBF', piping: '#7D8E7A', blanket: '#4C646B', pillow: '#BDC8B8',
            stainMain: '#736544', stainEdge: '#4F442C', stripe: '#7E968E',
            brass: '#B8C4D0', rust: '#6F4938', glow: '#00E5FF'
        },
        grunge_ochre: {
            fabric: '#CBB896', piping: '#846E4E', blanket: '#6D4540', pillow: '#C2AD88',
            stainMain: '#6A4728', stainEdge: '#482D18', stripe: '#8C7A62',
            brass: '#B5893D', rust: '#7A3E26', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.motel_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        matW: widthSpan * S,
        matH: 0.24 * S,
        matD: 1.92 * S,
        topCapH: 0.052 * S,
        baseGussetH: 0.040 * S,
        rPipe: 0.011 * S,
        rTuft: 0.018 * S,
        rGrommet: 0.016 * S,
        rCoil: 0.0065 * S,
        rFlash: 0.022 * S,
        topY: 0.24 * S + 0.014 * S,
        tearX: -widthSpan * 0.27 * S,
        tearZ: 0.58 * S,
        pillowW: widthSpan * 0.52 * S,
        pillowH: 0.125 * S,
        pillowD: 0.36 * S
    });

    const matFabric = makeMat('mat_mattress_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', weathering: 'subtle', aoMode: 'warm'
    });
    const matPiping = makeMat('mat_mattress_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.82, metalness: 0.02,
        microKind: 'cloth', weathering: 'subtle', aoMode: 'warm'
    });
    const matPillow = makeMat('mat_mattress_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.87, metalness: 0.02,
        microKind: 'cloth_fold', weathering: 'subtle', aoMode: 'warm'
    });
    const matBlanket = makeMat('mat_mattress_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', weathering: 'subtle', aoMode: 'warm'
    });
    const matBatting = makeMat('mat_mattress_batting', 'cloth_accent', {
        color: '#E5DEC8', roughness: 0.92, metalness: 0.0, microKind: 'cloth'
    });
    const matTearDark = makeMat('mat_mattress_cavity', 'secondary_trim', {
        color: '#342A22', roughness: 0.91, metalness: 0.02, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_mattress_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matRust = makeMat('mat_mattress_rust', 'metal_hardware', {
        color: pal.rust, roughness: 0.48, metalness: 0.54, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matRubber = makeMat('mat_flashlight_rubber', 'secondary_trim', {
        color: '#2C313A', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_flashlight_lens', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const drawWaterRing = (ctx, cx, cy, rx, ry, rot, fillCol, edgeCol, alpha) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.scale(1, ry / rx);
        const grad = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx);
        grad.addColorStop(0.0, fillCol);
        grad.addColorStop(0.72, fillCol);
        grad.addColorStop(0.92, edgeCol);
        grad.addColorStop(1.0, 'rgba(0,0,0,0)');
        ctx.globalAlpha = alpha;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = alpha * 0.65;
        ctx.strokeStyle = edgeCol;
        ctx.lineWidth = Math.max(2, rx * 0.045);
        ctx.beginPath();
        ctx.arc(0, 0, rx * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    };

    const decalTopMat = makeCanvasDecal('decal_mattress_top_stains', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.globalAlpha = 0.24;
        ctx.lineWidth = 3;
        for (let x = 24; x < w; x += 32) {
            ctx.beginPath();
            ctx.moveTo(x, 12);
            ctx.lineTo(x, h - 12);
            ctx.stroke();
        }
        ctx.strokeStyle = '#6B5E4C';
        ctx.globalAlpha = 0.16;
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        for (let d = -h; d < w + h; d += 84) {
            ctx.beginPath();
            ctx.moveTo(d, 0);
            ctx.lineTo(d + h, h);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(d, h);
            ctx.lineTo(d + h, 0);
            ctx.stroke();
        }
        ctx.setLineDash([]);
        drawWaterRing(ctx, w * 0.56, h * 0.44, w * 0.24, h * 0.20, 0.28, pal.stainMain, pal.stainEdge, 0.58);
        drawWaterRing(ctx, w * 0.48, h * 0.52, w * 0.15, h * 0.13, -0.40, pal.stainEdge, '#3F2A16', 0.48);
        drawWaterRing(ctx, w * 0.30, h * 0.28, w * 0.14, h * 0.11, 0.65, pal.stainMain, pal.stainEdge, 0.44);
        drawWaterRing(ctx, w * 0.72, h * 0.74, w * 0.16, h * 0.12, -0.22, pal.stainMain, pal.stainEdge, 0.46);
        drawWaterRing(ctx, w * 0.24, h * 0.78, w * 0.10, h * 0.08, 0.15, '#6B4829', '#3E2714', 0.52);
    }, { size: 512, roughness: 0.90, metalness: 0.01, alphaTest: 0.02, transparent: true });

    const decalSideMat = makeCanvasDecal('decal_mattress_side_stains', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 3;
        for (let x = 16; x < w; x += 28) {
            ctx.beginPath();
            ctx.moveTo(x, 6);
            ctx.lineTo(x, h - 6);
            ctx.stroke();
        }
        drawWaterRing(ctx, w * 0.36, h * 0.62, w * 0.16, h * 0.34, 0.1, pal.stainMain, pal.stainEdge, 0.50);
        drawWaterRing(ctx, w * 0.68, h * 0.48, w * 0.12, h * 0.28, -0.15, pal.stainEdge, '#3E2815', 0.42);
    }, { width: 512, height: 128, roughness: 0.90, metalness: 0.01, alphaTest: 0.02, transparent: true });

    const decalBrandMat = makeCanvasDecal('decal_mattress_label', (ctx, w, h) => {
        ctx.fillStyle = '#EFE7D2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E5A3E';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#5B452B';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESTWELL CO.', w * 0.5, h * 0.40, w - 36);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#876C4A';
        ctx.fillText('DELUXE COIL · 1978', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.84, metalness: 0.02, transparent: false });

    const decalLawTagMat = makeCanvasDecal('decal_law_tag', (ctx, w, h) => {
        ctx.fillStyle = '#EAE2CC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#4A3F32';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DO NOT REMOVE', w * 0.5, 42, w - 20);
        ctx.fillStyle = '#756857';
        for (let y = 74; y < h - 24; y += 22) {
            ctx.fillRect(26, y, w - 52, 8);
        }
    }, { width: 192, height: 256, roughness: 0.86, metalness: 0.01, transparent: false });

    const decalPillowMat = makeCanvasDecal('decal_pillow_stain', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        drawWaterRing(ctx, w * 0.52, h * 0.52, w * 0.30, h * 0.26, 0.22, pal.stainMain, pal.stainEdge, 0.45);
        drawWaterRing(ctx, w * 0.40, h * 0.44, w * 0.16, h * 0.14, -0.30, pal.stainEdge, '#442D18', 0.35);
    }, { size: 256, roughness: 0.90, metalness: 0.01, alphaTest: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.motel_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mattress_fabric) matByName.mat_mattress_fabric.color.set(p.fabric);
        if (matByName.mat_mattress_piping) matByName.mat_mattress_piping.color.set(p.piping);
        if (matByName.mat_mattress_pillow) matByName.mat_mattress_pillow.color.set(p.pillow);
        if (matByName.mat_mattress_blanket) matByName.mat_mattress_blanket.color.set(p.blanket);
        if (matByName.mat_mattress_brass) matByName.mat_mattress_brass.color.set(p.brass);
        if (matByName.mat_mattress_rust) matByName.mat_mattress_rust.color.set(p.rust);
        if (matByName.mat_flashlight_lens) {
            matByName.mat_flashlight_lens.color.set(g);
            setDayEmissive(matByName.mat_flashlight_lens, g, 0.15);
            setNightEmissive(matByName.mat_flashlight_lens, g, 1.50);
        }
    });

    const smoothness = roleProfile.smoothness || 2.25;
    const coreMesh = markNamedPart(makeMesh('mattress_core', makeRoundedBox(L.matW, L.matH, L.matD, 0.052 * S, 3, smoothness), matFabric));
    coreMesh.position.set(0, L.matH * 0.5, 0);
    animGroup.add(coreMesh);

    const pillowTop = markNamedPart(makeMesh('mattress_pillow_top', makeRoundedBox(L.matW - 0.044 * S, L.topCapH, L.matD - 0.044 * S, 0.022 * S, 3, 2.2), matFabric));
    pillowTop.position.set(0, L.matH - L.topCapH * 0.5 + 0.014 * S, 0);
    animGroup.add(pillowTop);

    const baseGusset = markNamedPart(makeMesh('mattress_base_gusset', makeRoundedBox(L.matW - 0.032 * S, L.baseGussetH, L.matD - 0.032 * S, 0.014 * S, 2, 2.4), matPiping));
    baseGusset.position.set(0, L.baseGussetH * 0.5, 0);
    animGroup.add(baseGusset);

    const makePerimeterLoop = (halfW, halfD, yPos, cornerInset) => {
        const pts = [];
        const wx = halfW - cornerInset;
        const wz = halfD - cornerInset;
        const corners = [
            [wx, wz, 0, Math.PI * 0.5],
            [-wx, wz, Math.PI * 0.5, Math.PI],
            [-wx, -wz, Math.PI, Math.PI * 1.5],
            [wx, -wz, Math.PI * 1.5, Math.PI * 2]
        ];
        for (const [cx, cz, a0, a1] of corners) {
            for (let i = 0; i <= 3; i++) {
                const a = a0 + (a1 - a0) * (i / 3);
                pts.push([cx + Math.cos(a) * cornerInset, yPos, cz + Math.sin(a) * cornerInset]);
            }
        }
        return pts;
    };

    const topLoopPts = makePerimeterLoop(L.matW * 0.5 - 0.014 * S, L.matD * 0.5 - 0.014 * S, L.matH - 0.016 * S, 0.055 * S);
    const botLoopPts = makePerimeterLoop(L.matW * 0.5 - 0.014 * S, L.matD * 0.5 - 0.014 * S, 0.036 * S, 0.055 * S);
    const pipingTop = markNamedPart(makeMesh('mattress_piping_top', makeTaperedTube(topLoopPts, L.rPipe, 36, 6, { closed: true }), matPiping));
    const pipingBot = markNamedPart(makeMesh('mattress_piping_bot', makeTaperedTube(botLoopPts, L.rPipe, 36, 6, { closed: true }), matPiping));
    animGroup.add(pipingTop, pipingBot);

    const tuftGeo = makeLatheProfile([
        [0, 0], [L.rTuft, 0.002 * S], [L.rTuft * 0.92, 0.009 * S], [L.rTuft * 0.45, 0.013 * S], [0, 0.014 * S]
    ], 8);
    const tuftCols = [-0.28, 0, 0.28];
    const tuftRows = [-0.30, 0, 0.30];
    let tuftIdx = 0;
    for (const cx of tuftCols) {
        for (const cz of tuftRows) {
            const tx = cx * L.matW;
            const tz = cz * L.matD;
            if (hasExposedSprings && Math.hypot(tx - L.tearX, tz - L.tearZ) < 0.24 * S) continue;
            tuftIdx++;
            const tuft = makeMesh(`mattress_tuft_${tuftIdx}`, tuftGeo, matPiping);
            tuft.position.set(tx, L.topY - 0.004 * S, tz);
            animGroup.add(tuft);
        }
    }
    tuftGeo.dispose();

    const grommetGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rGrommet * 0.55, -0.008 * S], [L.rGrommet * 0.55, 0.006 * S],
        [L.rGrommet, 0.006 * S], [L.rGrommet, 0.012 * S], [L.rGrommet * 0.52, 0.012 * S],
        [L.rGrommet * 0.52, 0.003 * S], [0, 0.003 * S]
    ], 10);

    const handleTabGeo = makeRoundedBox(0.014 * S, 0.044 * S, 0.036 * S, 0.005 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.matW * 0.5 - 0.004 * S);
        for (const [hIdx, zOff] of [-0.46 * S, 0.46 * S].entries()) {
            const strapPts = [
                [sx - sgn * 0.015 * S, L.matH * 0.5, zOff - 0.085 * S],
                [sx + sgn * 0.018 * S, L.matH * 0.5, zOff - 0.045 * S],
                [sx + sgn * 0.022 * S, L.matH * 0.5, zOff],
                [sx + sgn * 0.018 * S, L.matH * 0.5, zOff + 0.045 * S],
                [sx - sgn * 0.015 * S, L.matH * 0.5, zOff + 0.085 * S]
            ];
            const strap = markNamedPart(makeMesh(`mattress_handle_${sideTag}_${hIdx + 1}`, makeTaperedTube(strapPts, 0.013 * S, 12, 6, { profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0] }), matPiping));
            animGroup.add(strap);
            for (const [tIdx, dz] of [-0.082 * S, 0.082 * S].entries()) {
                const tab = makeMesh(`mattress_handle_tab_${sideTag}_${hIdx + 1}_${tIdx + 1}`, handleTabGeo, matPiping);
                tab.position.set(sx, L.matH * 0.5, zOff + dz);
                animGroup.add(tab);
            }
        }
        for (const [gIdx, gz] of [-0.16 * S, 0.16 * S].entries()) {
            const grom = makeMesh(`mattress_vent_${sideTag}_${gIdx + 1}`, grommetGeo, matBrass);
            grom.position.set(sgn * (L.matW * 0.5 - 0.002 * S), L.matH * 0.5, gz);
            grom.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(grom);
        }
    }
    handleTabGeo.dispose();

    for (const [bIdx, bx] of [-L.matW * 0.24, L.matW * 0.24].entries()) {
        const backGrom = makeMesh(`mattress_vent_back_${bIdx + 1}`, grommetGeo, matBrass);
        backGrom.position.set(bx, L.matH * 0.5, -L.matD * 0.5 + 0.002 * S);
        backGrom.rotation.x = -Math.PI * 0.5;
        animGroup.add(backGrom);
    }
    grommetGeo.dispose();

    const brandPatch = markNamedPart(makeMesh('mattress_brand_patch', makeRoundedBox(0.18 * S, 0.085 * S, 0.014 * S, 0.004 * S, 1, 2.5), matPiping));
    brandPatch.position.set(L.matW * 0.18, L.matH * 0.52, L.matD * 0.5 - 0.002 * S);
    animGroup.add(brandPatch);
    mountSurfaceDecal('mattress_brand_decal', brandPatch, decalBrandMat, [0.16 * S, 0.072 * S], { face: '+z', surfaceOffset: 0.003 * S });

    const lawTag = markNamedPart(makeMesh('mattress_law_tag', makeRoundedBox(0.085 * S, 0.105 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBatting));
    lawTag.position.set(-L.matW * 0.18, L.matH * 0.34, -L.matD * 0.5 - 0.010 * S);
    lawTag.rotation.set(0.24, 0.08, -0.06);
    animGroup.add(lawTag);
    mountSurfaceDecal('mattress_law_tag_decal', lawTag, decalLawTagMat, [0.074 * S, 0.092 * S], { face: '-z', surfaceOffset: 0.003 * S });

    mountSurfaceDecal('mattress_top_stain_decal', pillowTop, decalTopMat, [L.matW - 0.14 * S, L.matD - 0.14 * S], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });
    mountSurfaceDecal('mattress_side_stain_l', coreMesh, decalSideMat, [L.matD - 0.24 * S, L.matH * 0.64], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });
    mountSurfaceDecal('mattress_side_stain_r', coreMesh, decalSideMat, [L.matD - 0.24 * S, L.matH * 0.64], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    if (hasExposedSprings) {
        const tearCavity = markNamedPart(makeMesh('mattress_tear_cavity', makeSmoothBlob(0.14 * S, { wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.18, scaleY: 0.16, scaleZ: 1.05, seed: 19 }), matTearDark));
        tearCavity.position.set(L.tearX, L.topY - 0.008 * S, L.tearZ);
        animGroup.add(tearCavity);

        const tearFlap = markNamedPart(makeMesh('mattress_tear_flap', makeCurvedPatch(0.16 * S, 0.14 * S, 0.012 * S, 0.22, 0.35, { segX: 6, segY: 6, oval: 0.35 }), matFabric));
        tearFlap.position.set(L.tearX - 0.10 * S, L.topY + 0.022 * S, L.tearZ - 0.06 * S);
        tearFlap.rotation.set(-0.95, 0.42, 0.28);
        animGroup.add(tearFlap);

        const battingOffsets = [
            [-0.075 * S, 0.018 * S, -0.045 * S, 0.052 * S, 11],
            [0.085 * S, 0.016 * S, 0.035 * S, 0.048 * S, 23],
            [-0.020 * S, 0.015 * S, 0.082 * S, 0.042 * S, 37]
        ];
        for (const [idx, [bx, by, bz, rB, sd]] of battingOffsets.entries()) {
            const tuft = makeMesh(`mattress_batting_${idx + 1}`, makeSmoothBlob(rB, { wSeg: 10, hSeg: 7, amp: 0.24, freq: 3.6, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.05, seed: sd }), matBatting);
            tuft.position.set(L.tearX + bx, L.topY + by, L.tearZ + bz);
            animGroup.add(tuft);
        }

        const springSpecs = [
            { dx: -0.035 * S, dz: -0.020 * S, h: 0.115 * S, r: 0.036 * S, rx: 0.18, rz: -0.22 },
            { dx: 0.048 * S, dz: 0.018 * S, h: 0.095 * S, r: 0.032 * S, rx: -0.14, rz: 0.25 },
            { dx: -0.008 * S, dz: 0.052 * S, h: 0.082 * S, r: 0.030 * S, rx: 0.22, rz: 0.12 }
        ];
        for (const [sIdx, sp] of springSpecs.entries()) {
            const coilPts = [];
            const steps = 26;
            const turns = 2.6;
            for (let i = 0; i <= steps; i++) {
                const t = i / steps;
                const ang = t * Math.PI * 2 * turns;
                const hourglass = 1.0 - 0.26 * Math.sin(t * Math.PI);
                const rad = sp.r * hourglass;
                coilPts.push([Math.cos(ang) * rad, -0.018 * S + t * sp.h, Math.sin(ang) * rad]);
            }
            const coil = markNamedPart(makeMesh(`mattress_spring_coil_${sIdx + 1}`, makeTaperedTube(coilPts, L.rCoil, 28, 6), matRust));
            coil.position.set(L.tearX + sp.dx, L.topY - 0.004 * S, L.tearZ + sp.dz);
            coil.rotation.set(sp.rx + (rand() - 0.5) * 0.08, rand() * Math.PI, sp.rz + (rand() - 0.5) * 0.08);
            animGroup.add(coil);
        }
    }

    if (hasPillowAndBlanket) {
        const px = -L.matW * 0.10;
        const pz = -L.matD * 0.34;
        const pillow = markNamedPart(makeMesh('mattress_pillow_body', makeRoundedBox(L.pillowW, L.pillowH, L.pillowD, 0.052 * S, 3, 2.15), matPillow));
        pillow.position.set(px, L.topY + L.pillowH * 0.42, pz);
        pillow.rotation.set(0.02, 0.14, -0.02);
        animGroup.add(pillow);
        mountSurfaceDecal('mattress_pillow_stain_decal', pillow, decalPillowMat, [L.pillowW * 0.62, L.pillowD * 0.62], {
            face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });

        const blankW = L.matW * 0.58;
        const blankD = L.matD * 0.34;
        const bx = L.matW * 0.22;
        const bz = L.matD * 0.26;
        const blanketTop = markNamedPart(makeMesh('mattress_blanket_top', makeRoundedBox(blankW, 0.036 * S, blankD, 0.016 * S, 3, 2.2), matBlanket));
        blanketTop.position.set(bx, L.topY + 0.008 * S, bz);
        blanketTop.rotation.set(0, -0.06, 0);
        animGroup.add(blanketTop);

        const blanketCuff = makeMesh('mattress_blanket_cuff', makeRoundedBox(blankW - 0.02 * S, 0.024 * S, 0.085 * S, 0.010 * S, 2, 2.25), matBlanket);
        blanketCuff.position.set(bx - 0.005 * S, L.topY + 0.024 * S, bz - blankD * 0.36);
        blanketCuff.rotation.set(0.05, -0.06, 0);
        animGroup.add(blanketCuff);

        const blanketDrape = markNamedPart(makeMesh('mattress_blanket_drape', makeRoundedBox(0.032 * S, L.matH * 0.86, blankD - 0.03 * S, 0.014 * S, 2, 2.25), matBlanket));
        blanketDrape.position.set(L.matW * 0.5 + 0.006 * S, L.matH * 0.52, bz + 0.012 * S);
        blanketDrape.rotation.set(0, -0.03, 0.08);
        animGroup.add(blanketDrape);
    }

    const fx = L.matW * 0.32;
    const fz = -L.matD * 0.34;
    const flashBodyGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rFlash * 0.82, -0.095 * S], [L.rFlash * 0.86, -0.085 * S],
        [L.rFlash * 0.82, 0.035 * S], [L.rFlash * 1.18, 0.062 * S], [L.rFlash * 1.18, 0.092 * S],
        [L.rFlash * 0.96, 0.092 * S], [L.rFlash * 0.96, 0.078 * S], [0, 0.078 * S]
    ], 12);
    const flashBody = markNamedPart(makeMesh('mattress_flashlight_body', bakeConvexEdgeHighlight(flashBodyGeo), matBrass));
    flashBody.position.set(fx, L.topY + L.rFlash * 0.85, fz);
    flashBody.rotation.set(Math.PI * 0.5, 0, 0.58);
    animGroup.add(flashBody);
    flashBodyGeo.dispose();

    const flashGripGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rFlash * 0.92, -0.055 * S], [L.rFlash * 0.92, 0.015 * S], [0, 0.015 * S]
    ], 10);
    const flashGrip = makeMesh('mattress_flashlight_grip', flashGripGeo, matRubber);
    flashGrip.position.copy(flashBody.position);
    flashGrip.rotation.copy(flashBody.rotation);
    animGroup.add(flashGrip);
    flashGripGeo.dispose();

    const flashLensGeo = makeLatheProfile([
        [0, 0.078 * S], [L.rFlash * 0.92, 0.078 * S], [L.rFlash * 0.88, 0.089 * S], [0, 0.091 * S]
    ], 10);
    const flashLens = markNamedPart(makeMesh('mattress_flashlight_lens', flashLensGeo, matGlow, false));
    flashLens.position.copy(flashBody.position);
    flashLens.rotation.copy(flashBody.rotation);
    animGroup.add(flashLens);
    flashLensGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.topY, 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(coreMesh, { name: 'col_mattress_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}