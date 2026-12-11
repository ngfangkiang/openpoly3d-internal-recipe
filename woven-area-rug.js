// Asset: woven_area_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Plush hand-loomed area rug with 512px woven tapestry decal, raised weft bands, braided fringe tassels, and brass corner anchors.
export const meta = {
    id: 'woven_area_rug',
    name: 'Woven Area Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_decor', 'surface_placement', 'cozy_textile'],
    sceneTags: ['rug', 'carpet', 'woven', 'textile', 'interior', 'living_room', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_kilim', options: ['terracotta_kilim', 'nordic_cream', 'indigo_moroccan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.60, max: 2.70, step: 0.10 },
        hasFringe: { type: 'boolean', group: 'structure', default: true },
        hasCornerAnchors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Kilim Rug', values: { colorway: 'terracotta_kilim', accentColor: '', widthSpan: 2.20, hasFringe: true, hasCornerAnchors: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Mat', values: { colorway: 'nordic_cream', accentColor: '', widthSpan: 1.60, hasFringe: false, hasCornerAnchors: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Moroccan Tapestry', values: { colorway: 'indigo_moroccan', accentColor: '', widthSpan: 2.70, hasFringe: true, hasCornerAnchors: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Warm Hearth Evening', values: { colorway: 'terracotta_kilim', accentColor: '#FF9E2C', widthSpan: 2.30, hasFringe: true, hasCornerAnchors: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fringed Nordic Runner', values: { colorway: 'nordic_cream', accentColor: '#00E5FF', widthSpan: 2.00, hasFringe: true, hasCornerAnchors: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['cozy_accent_armchair', 'walnut_coffee_table', 'woven_floor_pouf', 'ceramic_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_kilim', 'nordic_cream', 'indigo_moroccan'], 'terracotta_kilim');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.70, 2.20);
    const hasFringe = options.hasFringe !== undefined ? Boolean(options.hasFringe) : true;
    const hasCornerAnchors = options.hasCornerAnchors !== undefined ? Boolean(options.hasCornerAnchors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasFringe, hasCornerAnchors, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_kilim: {
            base: '#C45C3E', border: '#6E3526', tuft: '#E8CFA8', fringe: '#F2E6D0',
            patch: '#5A3A22', pad: '#2B2D33', brass: '#D4A24C',
            patternBg: '#B84F34', patternMid: '#E6C79C', patternDark: '#4D231A', patternAccent: '#2F6F6B',
            glow: '#FF9E2C'
        },
        nordic_cream: {
            base: '#E9DFCE', border: '#9E8D78', tuft: '#C9B79C', fringe: '#F7F1E5',
            patch: '#7C6046', pad: '#32363E', brass: '#C7A46B',
            patternBg: '#E6DBC8', patternMid: '#8C7A65', patternDark: '#4B443E', patternAccent: '#5C7F8E',
            glow: '#FFF2A6'
        },
        indigo_moroccan: {
            base: '#2E4A73', border: '#1B2E4B', tuft: '#E4D8C3', fringe: '#EFE7D8',
            patch: '#4E3828', pad: '#22262E', brass: '#D8B05C',
            patternBg: '#274066', patternMid: '#E6D8BE', patternDark: '#16243B', patternAccent: '#C95B45',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_kilim;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rugW = widthSpan * S;
    const rugD = clamp(widthSpan * 0.68, 1.10, 1.85, 1.50) * S;
    const padH = 0.008 * S;
    const rugH = 0.026 * S;
    const topY = padH + rugH - 0.002 * S;
    const borderW = 0.085 * S;
    const borderInset = 0.016 * S;
    const decalW = rugW - borderW * 2 - 0.30 * S;
    const decalD = rugD - borderW * 2 - 0.08 * S;

    const L = strictLayout({
        S, rugW, rugD, padH, rugH, topY,
        borderW, borderInset, borderH: 0.012 * S,
        decalW, decalD,
        rPiping: 0.009 * S,
        patchSize: 0.092 * S, patchH: 0.016 * S,
        anchorSize: 0.062 * S, anchorH: 0.014 * S,
        rStud: 0.010 * S, rRivet: 0.007 * S,
        fringeLen: 0.132 * S, fringeCount: 7,
        hasFringe: hasFringe ? 1 : 0,
        hasCornerAnchors: hasCornerAnchors ? 1 : 0
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const matPad = makeMat('mat_rug_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.90, metalness: 0.0, microKind: 'rubber'
    });
    const matWeave = makeMat('mat_rug_weave', 'primary_surface', {
        color: pal.base, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matBorder = makeMat('mat_rug_border', 'cloth_accent', {
        color: pal.border, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTuft = makeMat('mat_rug_tuft', 'cloth_accent', {
        color: pal.tuft, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matFringe = makeMat('mat_rug_fringe', 'cloth_accent', {
        color: pal.fringe, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPatch = makeMat('mat_rug_patch', 'secondary_trim', {
        color: pal.patch, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_rug_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_rug_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPatternDecal = makeCanvasDecal('mat_rug_tapestry_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.patternBg;
        ctx.fillRect(0, 0, w, h);

        // Subtle horizontal & vertical woven warp/weft thread grain
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        for (let y = 0; y < h; y += 6) ctx.fillRect(0, y, w, 2);
        ctx.fillStyle = 'rgba(0,0,0,0.07)';
        for (let x = 0; x < w; x += 8) ctx.fillRect(x, 0, 2, h);

        // Outer stitched inner-border frame
        const m = 22;
        ctx.strokeStyle = pal.patternMid;
        ctx.lineWidth = 10;
        ctx.strokeRect(m, m, w - m * 2, h - m * 2);

        ctx.strokeStyle = pal.patternDark;
        ctx.lineWidth = 4;
        ctx.strokeRect(m + 14, m + 14, w - (m + 14) * 2, h - (m + 14) * 2);

        // Geometric chevron zig-zag bands near left & right edges
        const drawZigZag = (xBase, amp) => {
            ctx.beginPath();
            const steps = 16;
            const yTop = m + 20;
            const yBot = h - m - 20;
            for (let i = 0; i <= steps; i++) {
                const py = yTop + ((yBot - yTop) * i) / steps;
                const px = xBase + (i % 2 === 0 ? -amp : amp);
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.strokeStyle = pal.patternMid;
            ctx.lineWidth = 8;
            ctx.lineJoin = 'miter';
            ctx.stroke();
        };
        drawZigZag(m + 44, 14);
        drawZigZag(w - m - 44, 14);

        // Central nested kilim diamond medallion
        const cx = w * 0.5;
        const cy = h * 0.5;
        const drawDiamond = (rx, ry, fill, stroke, lw) => {
            ctx.beginPath();
            ctx.moveTo(cx, cy - ry);
            ctx.lineTo(cx + rx, cy);
            ctx.lineTo(cx, cy + ry);
            ctx.lineTo(cx - rx, cy);
            ctx.closePath();
            if (fill) { ctx.fillStyle = fill; ctx.fill(); }
            if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
        };
        drawDiamond(w * 0.27, h * 0.34, pal.patternDark, pal.patternMid, 8);
        drawDiamond(w * 0.21, h * 0.26, pal.patternAccent, pal.patternMid, 6);
        drawDiamond(w * 0.13, h * 0.16, pal.patternMid, pal.patternDark, 5);
        drawDiamond(w * 0.06, h * 0.08, pal.patternBg, null, 0);

        // Flanking twin geometric lozenges
        for (const sgn of [-1, 1]) {
            const lx = cx + sgn * w * 0.27;
            ctx.beginPath();
            ctx.moveTo(lx, cy - h * 0.14);
            ctx.lineTo(lx + w * 0.065, cy);
            ctx.lineTo(lx, cy + h * 0.14);
            ctx.lineTo(lx - w * 0.065, cy);
            ctx.closePath();
            ctx.fillStyle = pal.patternMid;
            ctx.fill();
            ctx.strokeStyle = pal.patternDark;
            ctx.lineWidth = 4;
            ctx.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_kilim;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rug_weave) matByName.mat_rug_weave.color.set(p.base);
        if (matByName.mat_rug_border) matByName.mat_rug_border.color.set(p.border);
        if (matByName.mat_rug_tuft) matByName.mat_rug_tuft.color.set(p.tuft);
        if (matByName.mat_rug_fringe) matByName.mat_rug_fringe.color.set(p.fringe);
        if (matByName.mat_rug_patch) matByName.mat_rug_patch.color.set(p.patch);
        if (matByName.mat_rug_hardware) matByName.mat_rug_hardware.color.set(p.brass);
        if (matByName.mat_rug_glow) {
            matByName.mat_rug_glow.color.set(g);
            setDayEmissive(matByName.mat_rug_glow, g, 0.15);
            setNightEmissive(matByName.mat_rug_glow, g, 1.45);
        }
    });

    // Primary: Anti-slip underlay pad + plush woven body + 512px woven tapestry decal
    const padMesh = markNamedPart(makeMesh('rug_underlay_pad', makeRoundedBox(L.rugW - 0.06 * S, L.padH, L.rugD - 0.06 * S, 0.004 * S, 1, 2.5), matPad));
    padMesh.position.set(0, L.padH * 0.5, 0);
    animGroup.add(padMesh);

    const bodyMesh = markNamedPart(makeMesh('rug_main_body', makeRoundedBox(L.rugW, L.rugH, L.rugD, 0.012 * S, 2, smoothVal), matWeave));
    bodyMesh.position.set(0, L.padH + L.rugH * 0.5 - 0.002 * S, 0);
    animGroup.add(bodyMesh);

    mountSurfaceDecal('rug_pattern_decal', bodyMesh, matPatternDecal, [L.decalW, L.decalD], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Secondary: 4 raised stitched perimeter borders (non-overlapping butt joints)
    const borderY = L.topY + L.borderH * 0.5 - 0.004 * S;
    const borderSpanX = L.rugW - L.borderInset * 2;
    const borderSideSpanZ = L.rugD - L.borderInset * 2 - L.borderW * 2 - 0.004 * S;

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const bMesh = markNamedPart(makeMesh(`rug_border_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(borderSpanX, L.borderH, L.borderW, 0.005 * S, 1, 2.5)), matBorder));
        bMesh.position.set(0, borderY, sz * (L.rugD * 0.5 - L.borderInset - L.borderW * 0.5));
        animGroup.add(bMesh);
    }
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'left' : 'right';
        const bMesh = markNamedPart(makeMesh(`rug_border_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.borderW, L.borderH, borderSideSpanZ, 0.005 * S, 1, 2.5)), matBorder));
        bMesh.position.set(sx * (L.rugW * 0.5 - L.borderInset - L.borderW * 0.5), borderY, 0);
        animGroup.add(bMesh);
    }

    // Secondary: 4 braided perimeter piping cords
    const pipeY = L.topY - 0.002 * S;
    const pipeHalfX = L.rugW * 0.5 - 0.045 * S;
    const pipeHalfZ = L.rugD * 0.5 - 0.045 * S;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const pz = sz * (L.rugD * 0.5 - 0.006 * S);
        const geo = makeTaperedTube([[-pipeHalfX, pipeY, pz], [0, pipeY, pz], [pipeHalfX, pipeY, pz]], L.rPiping, 12, 8);
        animGroup.add(makeMesh(`rug_piping_${tag}`, geo, matTuft));
        geo.dispose();
    }
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'left' : 'right';
        const px = sx * (L.rugW * 0.5 - 0.006 * S);
        const geo = makeTaperedTube([[px, pipeY, -pipeHalfZ], [px, pipeY, 0], [px, pipeY, pipeHalfZ]], L.rPiping, 12, 8);
        animGroup.add(makeMesh(`rug_piping_${tag}`, geo, matTuft));
        geo.dispose();
    }

    // Secondary: 4 raised hand-loomed soumak weft ridges + 4 woven stitch accents inside end-band zones
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.011 * S, L.decalD - 0.04 * S, 0.005 * S, 2, 2.3));
    const stitchGeo = makeRoundedBox(0.046 * S, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.4);
    const bandInnerX = L.decalW * 0.5 + 0.042 * S;
    const bandOuterX = L.decalW * 0.5 + 0.098 * S;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const r1 = markNamedPart(makeMesh(`rug_tuft_ridge_${sideTag}1`, ridgeGeo, matTuft));
        r1.position.set(sx * bandInnerX, L.topY + 0.003 * S, 0);
        const r2 = makeMesh(`rug_tuft_ridge_${sideTag}2`, ridgeGeo, matBorder);
        r2.position.set(sx * bandOuterX, L.topY + 0.003 * S, 0);
        animGroup.add(r1, r2);

        for (const sz of [-1, 1]) {
            const st = makeMesh(`rug_stitch_accent_${sideTag}_${sz > 0 ? 'f' : 'b'}`, stitchGeo, matFringe);
            st.position.set(sx * ((bandInnerX + bandOuterX) * 0.5), L.topY + 0.005 * S, sz * (L.decalD * 0.30));
            animGroup.add(st);
        }
    }
    ridgeGeo.dispose();
    stitchGeo.dispose();

    // Tertiary: 4 stitched leather corner binding patches
    const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.patchSize, L.patchH, L.patchSize, 0.006 * S, 1, 2.4));
    const cornerOffX = L.rugW * 0.5 - L.patchSize * 0.5 - 0.008 * S;
    const cornerOffZ = L.rugD * 0.5 - L.patchSize * 0.5 - 0.008 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cTag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const patch = markNamedPart(makeMesh(`rug_corner_patch_${cTag}`, patchGeo, matPatch));
            patch.position.set(sx * cornerOffX, L.topY + 0.006 * S, sz * cornerOffZ);
            animGroup.add(patch);
        }
    }
    patchGeo.dispose();

    // Tertiary Asymmetry: Stitched leather artisan maker tag + brass rivet on front-right edge
    const tagMesh = markNamedPart(makeMesh('rug_maker_tag', makeRoundedBox(0.11 * S, 0.009 * S, 0.044 * S, 0.004 * S, 1, 2.5), matPatch));
    tagMesh.position.set(-L.rugW * 0.28, L.topY + 0.008 * S, L.rugD * 0.5 - L.borderInset - L.borderW * 0.5);
    tagMesh.rotation.y = 0.04;
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.008 * S, 8);
    const rivetMesh = makeMesh('rug_maker_rivet', rivetGeo, matBrass);
    rivetMesh.position.set(-L.rugW * 0.28 + 0.036 * S, L.topY + 0.011 * S, L.rugD * 0.5 - L.borderInset - L.borderW * 0.5);
    animGroup.add(tagMesh, rivetMesh);
    rivetGeo.dispose();

    // Structure Knob 1: Braided yarn tassel fringe along +X and -X ends
    if (hasFringe) {
        const fringeGeo = makeLatheProfile([
            [0, 0],
            [0.013 * S, 0.016 * S],
            [0.007 * S, 0.032 * S],
            [0.016 * S, 0.095 * S],
            [0.011 * S, 0.125 * S],
            [0, L.fringeLen]
        ], 10);
        const spanZ = L.rugD * 0.82;
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            for (let i = 0; i < L.fringeCount; i++) {
                const t = L.fringeCount > 1 ? i / (L.fringeCount - 1) : 0.5;
                const fz = (t - 0.5) * spanZ;
                const tassel = makeMesh(`rug_fringe_${sideTag}_${i}`, fringeGeo, matFringe);
                tassel.position.set(sx * (L.rugW * 0.5 - 0.018 * S), 0.015 * S, fz);
                tassel.rotation.set(0, (rand() - 0.5) * 0.16, sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
                animGroup.add(tassel);
            }
        }
        fringeGeo.dispose();
    }

    // Structure Knob 2: Sculpted antique brass corner weight clasps + inlaid luminous evening studs
    if (hasCornerAnchors) {
        const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.anchorSize, L.anchorH, L.anchorSize, 0.006 * S, 2, 2.5));
        const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cTag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
                const ax = sx * cornerOffX;
                const az = sz * cornerOffZ;
                const anchor = markNamedPart(makeMesh(`rug_anchor_${cTag}`, anchorGeo, matBrass));
                anchor.position.set(ax, L.topY + 0.015 * S, az);
                const stud = makeMesh(`rug_anchor_glow_${cTag}`, studGeo, matGlow, false);
                stud.position.set(ax, L.topY + 0.021 * S, az);
                animGroup.add(anchor, stud);
            }
        }
        anchorGeo.dispose();
        studGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.topY + 0.005 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_rug_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}