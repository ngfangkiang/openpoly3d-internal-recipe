// Asset: wafer_plank_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m confectionary wafer plank bridge with cream-sandwich slats, chocolate arch ribs, and sugar-lamp railings.
// Rig: static_diorama | Pivot: bottom-center | Align: locked (6.000m Z-span)

export const meta = {
    id: 'wafer_plank_bridge',
    name: 'Wafer Plank Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'walkable_span', 'tiling_surface'],
    sceneTags: ['bridge', 'wafer', 'candy', 'plank', 'sweet', 'modular', 'fairytale'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanilla_choco', options: ['vanilla_choco', 'strawberry_cream', 'matcha_caramel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.18, max: 0.56, step: 0.02 },
        plankCount: { type: 'number', group: 'structure', default: 10, min: 8, max: 14, step: 1 },
        hasRailing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Vanilla Choco Span', values: { colorway: 'vanilla_choco', accentColor: '', archHeight: 0.36, plankCount: 10, hasRailing: true, nightMode: false } },
        compact_min: { label: 'Low Bare Wafer Crossing', values: { colorway: 'vanilla_choco', accentColor: '', archHeight: 0.18, plankCount: 8, hasRailing: false, nightMode: false } },
        grand_max: { label: 'Grand Strawberry Arch', values: { colorway: 'strawberry_cream', accentColor: '', archHeight: 0.56, plankCount: 14, hasRailing: true, nightMode: false } },
        night_or_state: { label: 'Matcha Lantern Night', values: { colorway: 'matcha_caramel', accentColor: '#FF9E2C', archHeight: 0.36, plankCount: 12, hasRailing: true, nightMode: true } },
        alt_silhouette: { label: 'Open Berry Footbridge', values: { colorway: 'strawberry_cream', accentColor: '#FF3B6B', archHeight: 0.44, plankCount: 9, hasRailing: false, nightMode: false } }
    },
    relatedAssets: ['candy_cane_arch_gate', 'gingerbread_guard_tower', 'caramel_river_channel', 'macaron_stepping_stones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanilla_choco', 'strawberry_cream', 'matcha_caramel'], 'vanilla_choco');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.18, 0.56, 0.36);
    const plankCount = clampInt(options.plankCount, 8, 14, 10);
    const hasRailing = options.hasRailing !== undefined ? Boolean(options.hasRailing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasRailing, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'road_track_bridge',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanilla_choco: {
            wafer: '#DCA35E', crust: '#A86B35', cream: '#FFF4DF', choco: '#4B2819',
            candy: '#E55B6A', metal: '#D4A24C', glass: '#FFE8B8', glow: '#FF9E2C'
        },
        strawberry_cream: {
            wafer: '#E6B284', crust: '#B87250', cream: '#FFD4DF', choco: '#6B2D3E',
            candy: '#FF5C8A', metal: '#E0B56C', glass: '#FFDDF0', glow: '#FF5C8A'
        },
        matcha_caramel: {
            wafer: '#C9A86A', crust: '#8A6736', cream: '#A6C87A', choco: '#3E4F2C',
            candy: '#E69A3A', metal: '#C8A352', glass: '#E6F5C4', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vanilla_choco;
    const glowHex = resolveHex(accentColor, pal.glow);

    const basePierH = 0.28 + archHeight;
    const girderH = 0.16;
    const plankThick = 0.12;
    const deckTopY = basePierH + girderH + plankThick;

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        bridgeW: 3.60,
        walkW: 2.76,
        curbW: 0.42,
        abutmentD: 0.64,
        abutmentH: basePierH,
        girderW: 0.24,
        girderH,
        girderX: 1.06,
        plankW: 2.72,
        plankThick,
        plankSpanZ: 5.76,
        thresholdD: 0.12,
        deckBaseY: basePierH + girderH,
        deckTopY,
        curbH: 0.22,
        railH: 0.86,
        archClearY: 0.08 + archHeight * 0.72,
        archX: 1.38,
        rPost: 0.072,
        rFinial: 0.082,
        rRivet: 0.024,
        rLantern: 0.095,
        plankCount,
        hasRailing
    });

    const smooth = roleProfile.smoothness || 2.5;
    const weather = roleProfile.weatheringPreset || 'subtle';

    const matWafer = makeMat('mat_wafer_biscuit', 'wood_natural', {
        color: pal.wafer, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', aoMode: 'warm', weathering: weather
    });
    const matCrust = makeMat('mat_wafer_crust', 'wood_natural', {
        color: pal.crust, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'cork', aoMode: 'warm', weathering: weather
    });
    const matCream = makeMat('mat_cream_filling', 'primary_surface', {
        color: pal.cream, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matChoco = makeMat('mat_choco_glaze', 'secondary_trim', {
        color: pal.choco, roughness: 0.34, metalness: 0.06,
        clearcoat: 0.35, clearcoatRoughness: 0.26, aoMode: 'warm'
    });
    const matCandy = makeMat('mat_candy_accent', 'cloth_accent', {
        color: pal.candy, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matMetal = makeMat('mat_brass_foil', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_sugar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.52, depthWrite: false, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalWaferGrid = makeCanvasDecal('decal_wafer_grid', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(130, 74, 28, 0.30)';
        const step = 32;
        for (let x = 8; x < w; x += step) ctx.fillRect(x, 6, 5, h - 12);
        for (let y = 8; y < h; y += step) ctx.fillRect(6, y, w - 12, 5);
        ctx.strokeStyle = 'rgba(255, 240, 210, 0.45)';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = 'rgba(75, 40, 25, 0.55)';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.5, w * 0.18, h * 0.24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF4DF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WAFER', w * 0.5, h * 0.5, w * 0.30);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02, polygonOffset: true });

    const decalCrest = makeCanvasDecal('decal_wafer_crest', (ctx, w, h) => {
        ctx.fillStyle = '#4B2819';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#DCA35E';
        ctx.lineWidth = 6;
        for (let i = -2; i <= 2; i++) {
            ctx.beginPath();
            ctx.moveTo(w * 0.22, h * 0.5 + i * 24);
            ctx.lineTo(w * 0.78, h * 0.5 + i * 24);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + i * 24, h * 0.22);
            ctx.lineTo(w * 0.5 + i * 24, h * 0.78);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF4DF';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.28, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanilla_choco;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wafer_biscuit) matByName.mat_wafer_biscuit.color.set(p.wafer);
        if (matByName.mat_wafer_crust) matByName.mat_wafer_crust.color.set(p.crust);
        if (matByName.mat_cream_filling) matByName.mat_cream_filling.color.set(p.cream);
        if (matByName.mat_choco_glaze) matByName.mat_choco_glaze.color.set(p.choco);
        if (matByName.mat_candy_accent) matByName.mat_candy_accent.color.set(p.candy);
        if (matByName.mat_brass_foil) matByName.mat_brass_foil.color.set(p.metal);
        if (matByName.mat_sugar_glass) matByName.mat_sugar_glass.color.set(p.glass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    const deckGroup = makeGroup('bridge_deck_group');
    animGroup.add(deckGroup);

    // 1. Grounded Biscuit-Stone Abutments at Z = +/- (3.0 - abutmentD/2)
    const plinthH = 0.14;
    const abutBodyH = L.abutmentH - plinthH + 0.02;
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.08, plinthH, L.abutmentD, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const abutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW - 0.06, abutBodyH, L.abutmentD - 0.06, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const abutTrimGeo = makeRoundedBox(L.bridgeW - 0.02, 0.048, L.abutmentD - 0.04, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['z'] });
    const abutAlcoveGeo = makeRecessedPanel(0.05, Math.min(0.26, abutBodyH * 0.65), 0.34, 0.035, 0.032, 0.006, { upAxis: '+x' });
    const abutAlcoveGeoNeg = makeRecessedPanel(0.05, Math.min(0.26, abutBodyH * 0.65), 0.34, 0.035, 0.032, 0.006, { upAxis: '-x' });

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'rear';
        const az = zSgn * (L.halfSnap - L.abutmentD * 0.5);
        const plinth = markNamedPart(makeMesh(`abutment_plinth_${zTag}`, plinthGeo, matChoco));
        plinth.position.set(0, plinthH * 0.5, az);
        deckGroup.add(plinth);

        const body = markNamedPart(makeMesh(`abutment_pier_${zTag}`, abutGeo, matCrust));
        body.position.set(0, plinthH + abutBodyH * 0.5 - 0.01, az - zSgn * 0.03);
        deckGroup.add(body);

        const cap = makeMesh(`abutment_cream_band_${zTag}`, abutTrimGeo, matCream);
        cap.position.set(0, L.abutmentH - 0.024, az - zSgn * 0.02);
        deckGroup.add(cap);

        const alcPos = makeMesh(`abutment_alcove_${zTag}_l`, abutAlcoveGeo, matChoco);
        alcPos.position.set((L.bridgeW - 0.06) * 0.5 + 0.015, plinthH + abutBodyH * 0.48, az - zSgn * 0.03);
        deckGroup.add(alcPos);

        const alcNeg = makeMesh(`abutment_alcove_${zTag}_r`, abutAlcoveGeoNeg, matChoco);
        alcNeg.position.set(-(L.bridgeW - 0.06) * 0.5 - 0.015, plinthH + abutBodyH * 0.48, az - zSgn * 0.03);
        deckGroup.add(alcNeg);
    }
    plinthGeo.dispose(); abutGeo.dispose(); abutTrimGeo.dispose(); abutAlcoveGeo.dispose(); abutAlcoveGeoNeg.dispose();

    // 2. Sculpted Chocolate Arch Ribs & Diagonal Wafer Struts
    const archPts = [];
    const halfArchZ = L.halfSnap - L.abutmentD * 0.72;
    const segArch = 12;
    for (let i = 0; i <= segArch; i++) {
        const t = i / segArch;
        const u = -halfArchZ + t * (halfArchZ * 2);
        const archSin = Math.sin(t * Math.PI);
        const yBot = 0.08 + archSin * L.archClearY;
        archPts.push([u, yBot]);
    }
    for (let i = segArch; i >= 0; i--) {
        const t = i / segArch;
        const u = -halfArchZ + t * (halfArchZ * 2);
        archPts.push([u, L.deckBaseY + 0.015]);
    }
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.18, 0.014, { axis: 'x', bevelSegments: 2 }));
    const keystoneGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.025], [0.13, -0.025], [0.145, 0.0], [0.135, 0.025], [0, 0.025]
    ], 16));
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.girderW, L.girderH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const archMesh = markNamedPart(makeMesh(`choco_arch_rib_${tag}`, archGeo, matChoco));
        archMesh.position.set(sgn * L.archX, 0, 0);
        deckGroup.add(archMesh);

        const keyY = Math.min(L.deckBaseY - 0.06, 0.08 + L.archClearY + 0.09);
        const ks = markNamedPart(makeMesh(`arch_keystone_${tag}`, keystoneGeo, matMetal));
        ks.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        ks.position.set(sgn * (L.archX + 0.095), keyY, 0);
        deckGroup.add(ks);
        mountSurfaceDecal(`decal_arch_crest_${tag}`, ks, decalCrest, [0.22, 0.22], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const girder = markNamedPart(makeMesh(`wafer_stringer_${tag}`, girderGeo, matCrust));
        girder.position.set(sgn * L.girderX, L.abutmentH + L.girderH * 0.5 - 0.005, 0);
        deckGroup.add(girder);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            makeStrutBetween(`arch_brace_${tag}_${zTag}`,
                [sgn * L.girderX, 0.16, zSgn * (L.halfSnap - L.abutmentD + 0.04)],
                [sgn * L.girderX, L.abutmentH + 0.04, zSgn * 1.15],
                [0.055, 0.048], matChoco, { embed: 0.025, radialSeg: 8, parent: deckGroup }
            );
        }
    }
    archGeo.dispose(); keystoneGeo.dispose(); girderGeo.dispose();

    // 3. Flush Modular Threshold Plates (z = +/- 3.000m) + Raised Solid Brass Expansion Strips
    const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.walkW + 0.04, L.plankThick, L.thresholdD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const expStripGeo = makeRoundedBox(L.walkW - 0.08, 0.016, 0.042, 0.004, { segments: 1, smoothness: 2.6 });
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'exit' : 'entry';
        const tz = zSgn * (L.halfSnap - L.thresholdD * 0.5);
        const thresh = markNamedPart(makeMesh(`threshold_wafer_${zTag}`, threshGeo, matCrust));
        thresh.position.set(0, L.deckBaseY + L.plankThick * 0.5, tz);
        deckGroup.add(thresh);

        const strip = makeMesh(`expansion_joint_${zTag}`, expStripGeo, matMetal);
        strip.position.set(0, L.deckTopY + 0.007, zSgn * (L.halfSnap - L.thresholdD + 0.028));
        deckGroup.add(strip);
    }
    threshGeo.dispose(); expStripGeo.dispose();

    // 4. Cream-Sandwich Wafer Planks (3-layer cross-section with gentle artisanal tilt)
    const plankPitch = L.plankSpanZ / L.plankCount;
    const plankD = Math.max(0.24, plankPitch * 0.84);
    const botLayerH = L.plankThick * 0.34;
    const creamLayerH = L.plankThick * 0.30;
    const topLayerH = L.plankThick * 0.36;

    const pBotGeo = makeRoundedBox(L.plankW, botLayerH, plankD, 0.008, { segments: 1, smoothness: 2.4 });
    const pCreamGeo = makeRoundedBox(L.plankW - 0.024, creamLayerH, plankD - 0.022, 0.007, { segments: 1, smoothness: 2.6 });
    const pTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plankW, topLayerH, plankD, 0.010, { segments: 1, smoothness: 2.4 }));
    const heroIdx = Math.floor(L.plankCount * 0.5);

    for (let i = 0; i < L.plankCount; i++) {
        const pz = -L.plankSpanZ * 0.5 + (i + 0.5) * plankPitch;
        const plankGrp = makeGroup(`wafer_plank_${i + 1}`);
        const tiltZ = i === heroIdx ? 0 : (rand() - 0.5) * 0.022;
        const tiltX = i === heroIdx ? 0 : (rand() - 0.5) * 0.018;
        const jitterY = i === heroIdx ? 0 : (rand() - 0.5) * 0.006;
        plankGrp.position.set(0, L.deckBaseY + jitterY, pz);
        plankGrp.rotation.set(tiltX, 0, tiltZ);
        deckGroup.add(plankGrp);

        const botM = makeMesh(`plank_bot_${i + 1}`, pBotGeo, matCrust);
        botM.position.set(0, botLayerH * 0.5, 0);
        plankGrp.add(botM);

        const creamM = makeMesh(`plank_cream_${i + 1}`, pCreamGeo, matCream);
        creamM.position.set(0, botLayerH + creamLayerH * 0.5, 0);
        plankGrp.add(creamM);

        const topM = makeMesh(`plank_top_${i + 1}`, pTopGeo, matWafer);
        topM.position.set(0, botLayerH + creamLayerH + topLayerH * 0.5, 0);
        plankGrp.add(topM);

        if (i === heroIdx) {
            markNamedPart(topM);
            mountSurfaceDecal('decal_hero_wafer_stamp', topM, decalWaferGrid, [L.plankW * 0.72, plankD * 0.80], {
                face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
    }
    pBotGeo.dispose(); pCreamGeo.dispose(); pTopGeo.dispose();

    // 5. Chocolate-Dipped Side Curbs, Recessed Scuppers, Brass Rivets & Sugar Cat-Eyes
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.snap, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const curbCreamGeo = makeRoundedBox(L.curbW - 0.06, 0.036, L.snap, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] });
    const scupperGeo = makeRecessedPanel(0.20, 0.044, 0.36, 0.032, 0.028, 0.005, { upAxis: '+y' });
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.022, 8);
    const pipGeo = makeRoundedBox(0.068, 0.026, 0.082, 0.007, { segments: 1, smoothness: 2.6 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * (L.walkW * 0.5 + L.curbW * 0.5);
        const curbTopY = L.deckBaseY + L.curbH;

        const curb = markNamedPart(makeMesh(`wafer_curb_${tag}`, curbGeo, matChoco));
        curb.position.set(cx, L.deckBaseY + L.curbH * 0.5, 0);
        deckGroup.add(curb);

        const curbStripe = makeMesh(`curb_cream_piping_${tag}`, curbCreamGeo, matCream);
        curbStripe.position.set(cx, curbTopY + 0.014, 0);
        deckGroup.add(curbStripe);

        for (const sz of [-1.45, 1.45]) {
            const sc = markNamedPart(makeMesh(`curb_scupper_${tag}_${sz > 0 ? 'f' : 'b'}`, scupperGeo, matMetal));
            sc.position.set(sgn * (L.walkW * 0.5 - 0.02), L.deckTopY - 0.012, sz);
            deckGroup.add(sc);
        }

        for (const rz of [-2.4, -1.2, 0, 1.2, 2.4]) {
            const rv = makeMesh(`curb_rivet_${tag}_${rz}`, rivetGeo, matMetal);
            rv.rotation.z = -sgn * Math.PI * 0.5;
            rv.position.set(sgn * (L.bridgeW * 0.5 + 0.004), L.deckBaseY + L.curbH * 0.55, rz);
            deckGroup.add(rv);
        }

        for (const pz of [-1.8, 0, 1.8]) {
            const pip = makeMesh(`sugar_cateye_${tag}_${pz}`, pipGeo, matGlow, false);
            pip.position.set(sgn * (L.walkW * 0.5 + 0.04), curbTopY + 0.028, pz);
            deckGroup.add(pip);
        }
    }
    curbGeo.dispose(); curbCreamGeo.dispose(); scupperGeo.dispose(); rivetGeo.dispose(); pipGeo.dispose();

    // 6. Optional Wafer-Roll Railings, Cross-Balusters & Corner Sugar-Lamp Lanterns
    if (L.hasRailing) {
        const curbTopY = L.deckBaseY + L.curbH + 0.024;
        const postProfile = [
            [0, -0.03], [L.rPost * 1.32, -0.03], [L.rPost * 1.32, 0.06],
            [L.rPost * 1.05, 0.10], [L.rPost * 0.92, L.railH * 0.52],
            [L.rPost * 1.08, L.railH - 0.06], [L.rPost * 1.25, L.railH], [0, L.railH]
        ];
        const postGeo = bakeConvexEdgeHighlight(makeLatheProfile(postProfile, 12));
        const finialGeo = makeLatheProfile([
            [0, 0], [L.rFinial * 0.85, 0.02], [L.rFinial, 0.075], [L.rFinial * 0.55, 0.13], [0, 0.155]
        ], 12);
        const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.095, L.snap, 0.020, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
        const midRailGeo = makeRoundedBox(0.072, 0.064, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] });
        const lanBaseGeo = makeLatheProfile([[0, -0.015], [L.rLantern * 1.08, -0.015], [L.rLantern * 1.15, 0.04], [0, 0.04]], 10);
        const lanGlassGeo = makeLatheProfile([
            [0, 0.03], [L.rLantern * 0.82, 0.03], [L.rLantern * 0.96, 0.14], [L.rLantern * 0.86, 0.24], [0, 0.24]
        ], 10);
        const lanCoreGeo = makeRoundedBox(0.068, 0.12, 0.068, 0.018, { segments: 1, smoothness: 2.5 });
        const lanCapGeo = makeLatheProfile([
            [0, 0.22], [L.rLantern * 1.28, 0.23], [L.rLantern * 0.72, 0.30], [0.022, 0.35], [0, 0.36]
        ], 10);

        const postZs = [-2.4, -0.8, 0.8, 2.4];

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.walkW * 0.5 + L.curbW * 0.52);

            const topRail = markNamedPart(makeMesh(`wafer_handrail_top_${tag}`, topRailGeo, matWafer));
            topRail.position.set(rx, curbTopY + L.railH - 0.07, 0);
            animGroup.add(topRail);

            const midRail = makeMesh(`wafer_handrail_mid_${tag}`, midRailGeo, matCream);
            midRail.position.set(rx, curbTopY + L.railH * 0.38, 0);
            animGroup.add(midRail);

            for (let pi = 0; pi < postZs.length; pi++) {
                const pz = postZs[pi];
                const isCorner = pi === 0 || pi === postZs.length - 1;
                const post = makeMesh(`wafer_stanchion_${tag}_${pi + 1}`, postGeo, matCrust);
                post.position.set(rx, curbTopY, pz);
                animGroup.add(post);

                if (isCorner) {
                    const lanGrp = makeGroup(`sugar_lantern_${tag}_${pi === 0 ? 'rear' : 'front'}`);
                    lanGrp.position.set(rx, curbTopY + L.railH - 0.01, pz);
                    animGroup.add(lanGrp);
                    lanGrp.add(makeMesh(`lantern_base_${tag}_${pi}`, lanBaseGeo, matMetal));
                    lanGrp.add(makeMesh(`lantern_glass_${tag}_${pi}`, lanGlassGeo, matGlass, false));
                    const core = makeMesh(`lantern_core_${tag}_${pi}`, lanCoreGeo, matGlow, false);
                    core.position.set(0, 0.135, 0);
                    lanGrp.add(core);
                    lanGrp.add(markNamedPart(makeMesh(`lantern_cap_${tag}_${pi}`, lanCapGeo, matChoco)));
                } else {
                    const fin = makeMesh(`post_candy_finial_${tag}_${pi}`, finialGeo, matCandy);
                    fin.position.set(rx, curbTopY + L.railH - 0.01, pz);
                    animGroup.add(fin);
                }
            }

            // Diagonal wafer cross-balusters between stanchion bays
            for (let b = 0; b < postZs.length - 1; b++) {
                const z0 = postZs[b] + 0.06;
                const z1 = postZs[b + 1] - 0.06;
                const yLo = curbTopY + 0.06;
                const yHi = curbTopY + L.railH - 0.12;
                makeStrutBetween(`baluster_x1_${tag}_${b + 1}`, [rx, yLo, z0], [rx, yHi, z1], 0.026, matChoco, { embed: 0.02, radialSeg: 6, parent: animGroup });
                makeStrutBetween(`baluster_x2_${tag}_${b + 1}`, [rx + sgn * 0.014, yHi, z0], [rx + sgn * 0.014, yLo, z1], 0.024, matCandy, { embed: 0.02, radialSeg: 6, parent: animGroup });
            }
        }

        // Asymmetric brass bridge plaque on +X center bay for hero focal interest
        const plaque = markNamedPart(makeMesh('bridge_milepost_plaque', makeRoundedBox(0.036, 0.18, 0.34, 0.008, { segments: 1, smoothness: 2.6 }), matMetal));
        plaque.position.set(L.walkW * 0.5 + L.curbW * 0.52 + 0.068, curbTopY + L.railH * 0.66, 0);
        animGroup.add(plaque);

        postGeo.dispose(); finialGeo.dispose(); topRailGeo.dispose(); midRailGeo.dispose();
        lanBaseGeo.dispose(); lanGlassGeo.dispose(); lanCoreGeo.dispose(); lanCapGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(deckGroup, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}