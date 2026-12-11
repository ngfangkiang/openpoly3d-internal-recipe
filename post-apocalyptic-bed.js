// Asset: post_apocalyptic_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'post_apocalyptic_bed',
    name: 'Post-Apocalyptic Scrap Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rest_bed', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bed', 'post_apocalyptic', 'survival', 'wasteland', 'bunker', 'furniture', 'scrap_metal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_bunker', options: ['rust_bunker', 'olive_militia', 'ash_nomad'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.40, step: 0.05 },
        hasCanopyFrame: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.05, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rust Bunker Bed', values: { colorway: 'rust_bunker', accentColor: '', widthSpan: 1.15, hasCanopyFrame: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nomad Cot', values: { colorway: 'ash_nomad', accentColor: '', widthSpan: 0.95, hasCanopyFrame: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Militia Bunk', values: { colorway: 'olive_militia', accentColor: '', widthSpan: 1.40, hasCanopyFrame: true, openAmount: 0.8, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Bunker Night Watch', values: { colorway: 'rust_bunker', accentColor: '#FF9E2C', widthSpan: 1.20, hasCanopyFrame: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Frame Cot', values: { colorway: 'olive_militia', accentColor: '#00E5FF', widthSpan: 1.15, hasCanopyFrame: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wasteland_scrap_locker', 'bunker_workbench_desk', 'salvaged_oil_drum_stove', 'nomad_supply_footlocker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_bunker', 'olive_militia', 'ash_nomad'], 'rust_bunker');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.40, 1.15);
    const hasCanopyFrame = options.hasCanopyFrame !== undefined ? Boolean(options.hasCanopyFrame) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.05, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCanopyFrame, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_bunker: {
            frame: '#4B3A33', trim: '#C89248', wood: '#7D5839',
            mattress: '#8B8172', blanket: '#6E4638', patch: '#4A5B52',
            pillow: '#A69A86', leather: '#5A3A22', crate: '#3E4742', glow: '#FF9E2C'
        },
        olive_militia: {
            frame: '#3A423C', trim: '#B8A25A', wood: '#6E5136',
            mattress: '#8E8878', blanket: '#445842', patch: '#7A543E',
            pillow: '#9C9482', leather: '#4E3524', crate: '#36443B', glow: '#FFB84D'
        },
        ash_nomad: {
            frame: '#3F444C', trim: '#AEB9C4', wood: '#736252',
            mattress: '#84868A', blanket: '#4C5563', patch: '#7E5A46',
            pillow: '#9E9FA3', leather: '#4A382C', crate: '#353A42', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_bunker;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: widthSpan * S,
        bedL: 1.98 * S,
        frameY: 0.33 * S,
        railH: 0.068 * S,
        railThick: 0.044 * S,
        headPostH: 1.02 * S,
        footPostH: 0.64 * S,
        canopyH: 1.62 * S,
        rPost: 0.028 * S,
        rPipe: 0.015 * S,
        mattW: (widthSpan - 0.10) * S,
        mattH: 0.145 * S,
        mattD: 1.84 * S,
        mattTopY: (0.33 + 0.015 + 0.145) * S,
        drawerW: Math.min(widthSpan - 0.24, 0.72) * S,
        drawerH: 0.19 * S,
        drawerD: 0.76 * S,
        drawerY: 0.135 * S,
        drawerStroke: 0.48 * S,
        hasCanopyFrame: hasCanopyFrame ? 1 : 0
    });

    const matFrame = makeMat('mat_bed_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bed_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_bed_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matMattress = makeMat('mat_bed_mattress', 'primary_surface', {
        color: pal.mattress, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matBlanket = makeMat('mat_bed_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matPatch = makeMat('mat_bed_patch', 'secondary_trim', {
        color: pal.patch, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matPillow = makeMat('mat_bed_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.87, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_bed_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matCrate = makeMat('mat_bed_crate', 'metal_hardware', {
        color: pal.crate, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78, weathering: 'subtle'
    });
    const matGlass = makeMat('mat_bed_lamp_glass', 'glass_clear', {
        color: '#CFE8F2', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bed_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalBunker = makeCanvasDecal('decal_bunker_tag', (ctx, w, h) => {
        ctx.fillStyle = '#383C3A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C89248';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E6D6B8';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BUNK-07', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = '#D48A3B';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('SECTOR 4B // SHELTER', w * 0.5, h * 0.76, w - 48);
    }, { width: 512, height: 256, roughness: 0.65, metalness: 0.18, transparent: false });

    const matDecalHazard = makeCanvasDecal('decal_hazard_strip', (ctx, w, h) => {
        ctx.fillStyle = '#2B2D30';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D99B2B';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 32, 0);
            ctx.lineTo(i - h + 32, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(40,34,28,0.32)';
        ctx.fillRect(0, 0, w, h);
    }, { width: 512, height: 128, roughness: 0.72, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_bunker;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_frame) matByName.mat_bed_frame.color.set(p.frame);
        if (matByName.mat_bed_trim) matByName.mat_bed_trim.color.set(p.trim);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_mattress) matByName.mat_bed_mattress.color.set(p.mattress);
        if (matByName.mat_bed_blanket) matByName.mat_bed_blanket.color.set(p.blanket);
        if (matByName.mat_bed_patch) matByName.mat_bed_patch.color.set(p.patch);
        if (matByName.mat_bed_pillow) matByName.mat_bed_pillow.color.set(p.pillow);
        if (matByName.mat_bed_leather) matByName.mat_bed_leather.color.set(p.leather);
        if (matByName.mat_bed_crate) matByName.mat_bed_crate.color.set(p.crate);
        if (matByName.mat_bed_lamp_glow) {
            matByName.mat_bed_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_lamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_bed_lamp_glow, g, 1.55);
        }
    });

    const halfW = L.bedW * 0.5;
    const halfL = L.bedL * 0.5;
    const postX = halfW - L.rPost * 1.1;
    const postZHead = -halfL + L.rPost * 1.1;
    const postZFoot = halfL - L.rPost * 1.1;
    const smooth = roleProfile.smoothness || 2.45;

    const buildPostGeo = (h) => makeLatheProfile([
        [0, 0],
        [L.rPost * 1.75, 0],
        [L.rPost * 1.75, 0.022 * S],
        [L.rPost * 1.18, 0.045 * S],
        [L.rPost, 0.06 * S],
        [L.rPost, L.frameY - 0.05 * S],
        [L.rPost * 1.32, L.frameY - 0.035 * S],
        [L.rPost * 1.32, L.frameY + 0.035 * S],
        [L.rPost, L.frameY + 0.05 * S],
        [L.rPost, h - 0.04 * S],
        [L.rPost * 1.24, h - 0.02 * S],
        [L.rPost * 0.92, h],
        [0, h]
    ], 12);

    const headPostGeo = buildPostGeo(hasCanopyFrame ? L.canopyH : L.headPostH);
    const footPostGeo = buildPostGeo(hasCanopyFrame ? L.canopyH : L.footPostH);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hp = markNamedPart(makeMesh(`bed_post_head_${tag}`, headPostGeo, matFrame));
        hp.position.set(sx * postX, 0, postZHead);
        const fp = markNamedPart(makeMesh(`bed_post_foot_${tag}`, footPostGeo, matFrame));
        fp.position.set(sx * postX, 0, postZFoot);
        animGroup.add(hp, fp);

        const sideRail = markNamedPart(makeMesh(`bed_rail_side_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, L.bedL - 0.06 * S, 0.010 * S, 2, smooth)), matFrame));
        sideRail.position.set(sx * postX, L.frameY, 0);
        animGroup.add(sideRail);

        makeStrutBetween(`bed_stretcher_side_${tag}`,
            [sx * postX, 0.11 * S, postZHead],
            [sx * postX, 0.11 * S, postZFoot],
            L.rPipe, matFrame, { parent: animGroup, embed: 0.02 * S });

        const gussetH = makeMesh(`bed_gusset_head_${tag}`,
            makeRoundedBox(0.058 * S, 0.095 * S, 0.075 * S, 0.008 * S, 1, 2.5), matTrim);
        gussetH.position.set(sx * (postX - 0.012 * S), L.frameY, postZHead + 0.024 * S);
        const gussetF = makeMesh(`bed_gusset_foot_${tag}`,
            makeRoundedBox(0.058 * S, 0.095 * S, 0.075 * S, 0.008 * S, 1, 2.5), matTrim);
        gussetF.position.set(sx * (postX - 0.012 * S), L.frameY, postZFoot - 0.024 * S);
        animGroup.add(gussetH, gussetF);
    }
    headPostGeo.dispose();
    footPostGeo.dispose();

    const headRail = makeMesh('bed_rail_head',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.06 * S, L.railH, L.railThick, 0.010 * S, 2, smooth)), matFrame);
    headRail.position.set(0, L.frameY, postZHead);
    const footRail = makeMesh('bed_rail_foot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.06 * S, L.railH, L.railThick, 0.010 * S, 2, smooth)), matFrame);
    footRail.position.set(0, L.frameY, postZFoot);
    animGroup.add(headRail, footRail);

    makeStrutBetween('bed_stretcher_head', [-postX, 0.11 * S, postZHead], [postX, 0.11 * S, postZHead], L.rPipe, matFrame, { parent: animGroup, embed: 0.02 * S });

    for (let i = 0; i < 6; i++) {
        const zSlat = -halfL + 0.24 * S + (i / 5) * (L.bedL - 0.48 * S);
        const slat = makeMesh(`bed_slat_${i}`,
            makeRoundedBox(L.bedW - 0.10 * S, 0.020 * S, 0.075 * S, 0.005 * S, 1, 2.5), i % 2 === 0 ? matWood : matFrame);
        slat.position.set(0, L.frameY + 0.014 * S, zSlat);
        animGroup.add(slat);
    }

    const headPanelW = L.bedW - 0.11 * S;
    const headPanelH = 0.54 * S;
    const headPanelY = L.frameY + 0.34 * S;
    const headPanel = markNamedPart(makeMesh('bed_headboard_panel',
        makeRecessedPanel(headPanelW, headPanelH, 0.044 * S, 0.036 * S, 0.020 * S, 0.007 * S, { upAxis: '+z' }), matFrame));
    headPanel.position.set(0, headPanelY, postZHead);
    animGroup.add(headPanel);

    const headPlank = makeMesh('bed_headboard_plank',
        bakeConvexEdgeHighlight(makeRoundedBox(headPanelW - 0.06 * S, 0.15 * S, 0.024 * S, 0.007 * S, 2, 2.4)), matWood);
    headPlank.position.set(0.01 * S, headPanelY + 0.10 * S, postZHead + 0.026 * S);
    headPlank.rotation.z = (rand() - 0.5) * 0.035;
    animGroup.add(headPlank);

    const headPlaque = makeMesh('bed_headboard_plaque',
        makeRoundedBox(0.32 * S, 0.13 * S, 0.014 * S, 0.004 * S, 1, 2.5), matCrate);
    mountOnBounds(headPlaque, headPlank, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bed_headboard_decal', headPlaque, matDecalBunker, [0.28 * S, 0.11 * S], { face: '+z', surfaceOffset: 0.0045 });

    makeStrutBetween('bed_head_rear_brace_a',
        [-postX + 0.03 * S, headPanelY - headPanelH * 0.42, postZHead - 0.024 * S],
        [postX - 0.03 * S, headPanelY + headPanelH * 0.42, postZHead - 0.024 * S],
        0.011 * S, matTrim, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('bed_head_rear_brace_b',
        [postX - 0.03 * S, headPanelY - headPanelH * 0.42, postZHead - 0.024 * S],
        [-postX + 0.03 * S, headPanelY + headPanelH * 0.42, postZHead - 0.024 * S],
        0.011 * S, matTrim, { parent: animGroup, embed: 0.012 * S });

    const rearPlate = makeMesh('bed_head_rear_patch',
        makeRoundedBox(headPanelW * 0.46, 0.18 * S, 0.016 * S, 0.005 * S, 1, 2.5), matCrate);
    rearPlate.position.set(-0.04 * S, headPanelY - 0.02 * S, postZHead - 0.028 * S);
    rearPlate.rotation.z = -0.028;
    animGroup.add(rearPlate);
    mountSurfaceDecal('bed_head_rear_decal', rearPlate, matDecalBunker, [headPanelW * 0.38, 0.14 * S], { face: '-z', surfaceOffset: 0.0045 });

    const footPanelH = 0.24 * S;
    const footPanelY = L.frameY + 0.155 * S;
    const footPanel = markNamedPart(makeMesh('bed_footboard_panel',
        makeRecessedPanel(headPanelW, footPanelH, 0.038 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matFrame));
    footPanel.position.set(0, footPanelY, postZFoot);
    animGroup.add(footPanel);
    mountSurfaceDecal('bed_footboard_hazard', footPanel, matDecalHazard, [headPanelW * 0.72, 0.075 * S], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.016 * S
    });

    makeStrutBetween('bed_footboard_top_bar',
        [-postX, L.footPostH - 0.04 * S, postZFoot],
        [postX, L.footPostH - 0.04 * S, postZFoot],
        L.rPipe * 1.05, matTrim, { parent: animGroup, embed: 0.02 * S });

    const mattress = markNamedPart(makeMesh('bed_mattress_main',
        makeRoundedBox(L.mattW, L.mattH, L.mattD, 0.052 * S, 3, 2.25), matMattress));
    mattress.position.set(0, L.frameY + 0.015 * S + L.mattH * 0.5, 0);
    animGroup.add(mattress);

    const patchA = makeMesh('bed_mattress_patch_a',
        makeRoundedBox(0.26 * S, 0.016 * S, 0.22 * S, 0.006 * S, 2, 2.3), matPatch);
    patchA.position.set(-L.mattW * 0.24, L.mattTopY + 0.004 * S, -0.26 * S);
    patchA.rotation.y = 0.08;
    const patchB = makeMesh('bed_mattress_patch_b',
        makeRoundedBox(0.18 * S, 0.016 * S, 0.20 * S, 0.006 * S, 2, 2.3), matBlanket);
    patchB.position.set(L.mattW * 0.26, L.mattTopY + 0.004 * S, -0.05 * S);
    patchB.rotation.y = -0.11;
    animGroup.add(patchA, patchB);

    const blanketD = L.mattD * 0.56;
    const blanket = markNamedPart(makeMesh('bed_blanket_main',
        makeRoundedBox(L.mattW + 0.036 * S, 0.048 * S, blanketD, 0.022 * S, 3, 2.2), matBlanket));
    blanket.position.set(0, L.mattTopY + 0.012 * S, halfL - blanketD * 0.5 - 0.06 * S);
    animGroup.add(blanket);

    for (const sx of [-1, 1]) {
        const drape = makeMesh(`bed_blanket_drape_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.032 * S, 0.16 * S, blanketD - 0.04 * S, 0.014 * S, 2, 2.3), matBlanket);
        drape.position.set(sx * (L.mattW * 0.5 + 0.014 * S), L.mattTopY - 0.055 * S, halfL - blanketD * 0.5 - 0.06 * S);
        drape.rotation.z = sx * 0.06;
        animGroup.add(drape);
    }

    const foldZ = halfL - blanketD - 0.06 * S;
    const cuffPts = [
        [-L.mattW * 0.48, L.mattTopY + 0.036 * S, foldZ],
        [-L.mattW * 0.18, L.mattTopY + 0.042 * S, foldZ + 0.02 * S],
        [L.mattW * 0.18, L.mattTopY + 0.040 * S, foldZ - 0.015 * S],
        [L.mattW * 0.48, L.mattTopY + 0.035 * S, foldZ + 0.01 * S]
    ];
    const blanketCuff = makeMesh('bed_blanket_fold_cuff',
        makeTaperedTube(cuffPts, [0.026 * S, 0.034 * S, 0.032 * S, 0.025 * S], 12, 8), matPatch);
    animGroup.add(blanketCuff);

    const pillowW = Math.min(L.mattW * 0.62, 0.62 * S);
    const pillow = markNamedPart(makeMesh('bed_pillow_main',
        makeRoundedBox(pillowW, 0.115 * S, 0.34 * S, 0.052 * S, 3, 2.15), matPillow));
    pillow.position.set(-0.03 * S, L.mattTopY + 0.048 * S, -halfL + 0.28 * S);
    pillow.rotation.set(0.10, 0.07, -0.02);
    animGroup.add(pillow);

    const rollZ = postZFoot + 0.048 * S;
    const rollY = L.footPostH - 0.05 * S;
    const rollPts = [
        [-L.mattW * 0.34, rollY, rollZ],
        [0, rollY - 0.006 * S, rollZ + 0.008 * S],
        [L.mattW * 0.34, rollY, rollZ]
    ];
    const bedroll = makeMesh('bed_foot_bedroll',
        makeTaperedTube(rollPts, [0.054 * S, 0.058 * S, 0.054 * S], 10, 10), matPatch);
    animGroup.add(bedroll);

    for (const sx of [-1, 1]) {
        const strap = makeMesh(`bed_roll_strap_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.028 * S, 0.13 * S, 0.135 * S, 0.008 * S, 1, 2.5), matLeather);
        strap.position.set(sx * L.mattW * 0.22, rollY, rollZ - 0.015 * S);
        const buckle = makeMesh(`bed_roll_buckle_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.036 * S, 0.032 * S, 0.020 * S, 0.005 * S, 1, 2.6), matTrim);
        buckle.position.set(sx * L.mattW * 0.22, rollY + 0.01 * S, rollZ + 0.055 * S);
        animGroup.add(strap, buckle);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_stash_pivot', animGroup, [0, L.drawerY, postZFoot - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_stash_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('bed_stash_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.78, 0.007 * S, { upAxis: '+y' }), matCrate));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('bed_stash_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matCrate);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerHandle = makeMesh('bed_stash_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.032 * S, 0.007 * S, 1, 2.6)), matTrim);
    drawerHandle.position.set(0, 0.015 * S, 0.030 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle);

    const rTin = 0.044 * S;
    const tinGeo = makeLatheProfile([[0, 0], [rTin, 0], [rTin, 0.095 * S], [rTin * 0.92, 0.102 * S], [0, 0.102 * S]], 10);
    const tinA = makeMesh('bed_stash_ration_a', tinGeo, matTrim);
    tinA.position.set(-L.drawerW * 0.26, -L.drawerH * 0.28, -L.drawerD * 0.34);
    const tinB = makeMesh('bed_stash_ration_b', tinGeo, matFrame);
    tinB.position.set(-L.drawerW * 0.10, -L.drawerH * 0.28, -L.drawerD * 0.26);
    const medkit = makeMesh('bed_stash_medkit',
        makeRoundedBox(0.22 * S, 0.082 * S, 0.16 * S, 0.014 * S, 2, 2.4), matPatch);
    medkit.position.set(L.drawerW * 0.18, -L.drawerH * 0.22, -L.drawerD * 0.42);
    medkit.rotation.y = 0.16;
    drawerOff.add(tinA, tinB, medkit);
    tinGeo.dispose();

    const lampX = postX;
    const lampY = L.headPostH - 0.08 * S;
    const lampZ = postZHead;
    const lampClamp = makeMesh('bed_lamp_clamp',
        makeRoundedBox(0.085 * S, 0.075 * S, 0.085 * S, 0.012 * S, 2, 2.5), matTrim);
    lampClamp.position.set(lampX, lampY, lampZ);
    animGroup.add(lampClamp);

    makeStrutBetween('bed_lamp_arm_a', [lampX, lampY + 0.02 * S, lampZ], [lampX - 0.06 * S, lampY + 0.16 * S, lampZ + 0.10 * S], 0.010 * S, matFrame, { parent: animGroup });
    makeStrutBetween('bed_lamp_arm_b', [lampX - 0.06 * S, lampY + 0.16 * S, lampZ + 0.10 * S], [lampX - 0.14 * S, lampY + 0.14 * S, lampZ + 0.22 * S], 0.009 * S, matTrim, { parent: animGroup });

    const lampHeadPos = [lampX - 0.14 * S, lampY + 0.11 * S, lampZ + 0.22 * S];
    const lampHoodGeo = makeLatheProfile([[0, 0.065 * S], [0.032 * S, 0.065 * S], [0.068 * S, 0], [0.058 * S, 0], [0.024 * S, 0.055 * S], [0, 0.055 * S]], 12);
    const lampHood = markNamedPart(makeMesh('bed_lamp_hood', lampHoodGeo, matFrame));
    lampHood.position.set(lampHeadPos[0], lampHeadPos[1], lampHeadPos[2]);
    lampHood.rotation.set(0.22, 0, 0.18);
    const rBulb = 0.026 * S;
    const lampCore = makeMesh('bed_lamp_core', new THREE.SphereGeometry(rBulb, 8, 6), matGlow, false);
    lampCore.position.set(lampHeadPos[0] - 0.005 * S, lampHeadPos[1] - 0.012 * S, lampHeadPos[2] + 0.006 * S);
    const lampGlass = makeMesh('bed_lamp_glass', new THREE.SphereGeometry(rBulb * 1.48, 10, 8), matGlass, false);
    lampGlass.position.set(lampHeadPos[0] - 0.005 * S, lampHeadPos[1] - 0.014 * S, lampHeadPos[2] + 0.006 * S);
    animGroup.add(lampHood, lampCore, lampGlass);
    lampHoodGeo.dispose();

    if (hasCanopyFrame) {
        const topY = L.canopyH - 0.03 * S;
        makeStrutBetween('bed_canopy_rail_l', [postX, topY, postZHead], [postX, topY, postZFoot], L.rPipe, matFrame, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('bed_canopy_rail_r', [-postX, topY, postZHead], [-postX, topY, postZFoot], L.rPipe, matFrame, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('bed_canopy_rail_head', [-postX, topY, postZHead], [postX, topY, postZHead], L.rPipe, matFrame, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('bed_canopy_rail_foot', [-postX, topY, postZFoot], [postX, topY, postZFoot], L.rPipe, matFrame, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('bed_canopy_cross_mid', [-postX, topY, -0.10 * S], [postX, topY, -0.10 * S], L.rPipe * 0.85, matTrim, { parent: animGroup, embed: 0.018 * S });

        const tarpGeo = makeSubdividedSheet(L.bedW - 0.02 * S, L.bedL * 0.68, 0.016 * S, {
            segX: 10, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.98,
            curveZ: 0.065 * S, pleatAmp: 0.014 * S, pleatCount: 4, centered: true
        });
        const tarp = markNamedPart(makeMesh('bed_canopy_tarp', tarpGeo, matBlanket));
        tarp.rotation.x = Math.PI * 0.5;
        tarp.position.set(0, topY + 0.026 * S, -0.18 * S);
        animGroup.add(tarp);

        const tarpPatch = makeMesh('bed_canopy_tarp_patch',
            makeRoundedBox(0.30 * S, 0.014 * S, 0.24 * S, 0.005 * S, 1, 2.4), matPatch);
        tarpPatch.position.set(L.bedW * 0.16, topY + 0.036 * S, -0.24 * S);
        tarpPatch.rotation.y = -0.14;
        animGroup.add(tarpPatch);
    }

    addSocket('seat_point', animGroup, [0, L.mattTopY, 0.05 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [-L.bedW * 0.22, L.mattTopY, -0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hasCanopyFrame ? L.canopyH + 0.03 * S : L.headPostH, postZHead], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bed_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_bed_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}