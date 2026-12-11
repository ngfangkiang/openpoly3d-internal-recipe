// Asset: japanese_torii_gate | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Myojin/Ryobu Shinto Torii Gate with curved kasagi/shimaki lintels,
// inscribed hengaku plaque, optional braided shimenawa rope, shide, and twin stone toro lanterns.

export const meta = {
    id: 'japanese_torii_gate',
    name: 'Japanese Torii Gate',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shrine_gate', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['torii', 'gate', 'shrine', 'feudal_japan', 'east_asian', 'building', 'vinyl_chibi'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_lacquer', options: ['vermilion_lacquer', 'cypress_shrine', 'mossy_granite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateSpan: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.35 },
        toriiStyle: { type: 'select', group: 'structure', default: 'myojin', options: ['myojin', 'ryobu'] },
        hasLanternsAndRope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vermilion Myojin Gate', values: { colorway: 'vermilion_lacquer', accentColor: '', gateSpan: 3.4, toriiStyle: 'myojin', hasLanternsAndRope: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cypress Trail Torii', values: { colorway: 'cypress_shrine', accentColor: '', gateSpan: 2.8, toriiStyle: 'myojin', hasLanternsAndRope: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ryobu Shrine', values: { colorway: 'vermilion_lacquer', accentColor: '', gateSpan: 4.2, toriiStyle: 'ryobu', hasLanternsAndRope: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Ryobu', values: { colorway: 'vermilion_lacquer', accentColor: '#FF9E2C', gateSpan: 3.4, toriiStyle: 'ryobu', hasLanternsAndRope: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ancient Granite Gate', values: { colorway: 'mossy_granite', accentColor: '#7BE382', gateSpan: 3.75, toriiStyle: 'myojin', hasLanternsAndRope: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['japanese_stone_lantern', 'shrine_offering_box', 'sakura_blossom_tree', 'feudal_shrine_pavilion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFlaredRoof, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_lacquer', 'cypress_shrine', 'mossy_granite'], 'vermilion_lacquer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateSpan = clamp(options.gateSpan, 2.8, 4.2, 3.4);
    const toriiStyle = pick(options.toriiStyle, ['myojin', 'ryobu'], 'myojin');
    const hasLanternsAndRope = options.hasLanternsAndRope !== undefined ? Boolean(options.hasLanternsAndRope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateSpan, toriiStyle, hasLanternsAndRope, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vermilion_lacquer: { primary: '#C93B3B', cap: '#2C313A', nemaki: '#282C34', stone: '#7C838C', brass: '#D4A24C', moss: '#4E9A44', glow: '#FF9E2C' },
        cypress_shrine: { primary: '#B6814E', cap: '#4B3322', nemaki: '#3B2B1E', stone: '#86898E', brass: '#D8AC56', moss: '#56A44B', glow: '#FFAE3B' },
        mossy_granite: { primary: '#7D848D', cap: '#4B525C', nemaki: '#424852', stone: '#6C737C', brass: '#B79A5A', moss: '#488A40', glow: '#7BE382' }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_lacquer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (gateSpan + 2.35) * S,
        plinthH: 0.24 * S,
        plinthD: (toriiStyle === 'ryobu' ? 3.25 : 2.65) * S,
        halfSpanBot: gateSpan * 0.5 * S,
        pillarCantX: 0.13 * S,
        pillarH: 4.15 * S,
        rPillarBot: 0.24 * S,
        rPillarTop: 0.195 * S,
        nemakiH: 0.78 * S,
        nukiY: 3.18 * S,
        nukiW: (gateSpan + 1.48) * S,
        nukiH: 0.25 * S,
        nukiD: 0.20 * S,
        shimakiW: (gateSpan + 1.95) * S,
        kasagiW: (gateSpan + 2.28) * S,
        kasagiLift: 0.34 * S,
        chigoOffsetZ: 0.72 * S,
        chigoH: 1.92 * S,
        rChigo: 0.135 * S
    });

    const isStoneGate = colorway === 'mossy_granite';
    const matPrimary = makeMat('mat_torii_primary', isStoneGate ? 'stone_mineral' : 'primary_surface', {
        color: pal.primary,
        roughness: isStoneGate ? 0.84 : 0.44,
        metalness: isStoneGate ? 0.02 : 0.06
    });
    const matCap = makeMat('mat_torii_cap', 'secondary_trim', {
        color: pal.cap,
        roughness: 0.56,
        metalness: 0.08,
        microKind: 'roof_tiles'
    });
    const matNemaki = makeMat('mat_torii_nemaki', 'secondary_trim', {
        color: pal.nemaki,
        roughness: 0.48,
        metalness: 0.08
    });
    const matStone = makeMat('mat_torii_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02
    });
    const matBrass = makeMat('mat_torii_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_torii_wood', 'wood_natural', {
        color: '#6E4726',
        roughness: 0.74,
        metalness: 0.02
    });
    const matRope = makeMat('mat_torii_rope', 'wood_natural', {
        color: '#C8A96E',
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'woven_basket'
    });
    const matPaper = makeMat('mat_torii_paper', 'cloth_accent', {
        color: '#FAF5E8',
        roughness: 0.72,
        metalness: 0.01
    });
    const matMoss = makeMat('mat_torii_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.82,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_torii_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_lacquer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_torii_primary) matByName.mat_torii_primary.color.set(p.primary);
        if (matByName.mat_torii_cap) matByName.mat_torii_cap.color.set(p.cap);
        if (matByName.mat_torii_nemaki) matByName.mat_torii_nemaki.color.set(p.nemaki);
        if (matByName.mat_torii_stone) matByName.mat_torii_stone.color.set(p.stone);
        if (matByName.mat_torii_brass) matByName.mat_torii_brass.color.set(p.brass);
        if (matByName.mat_torii_moss) matByName.mat_torii_moss.color.set(p.moss);
        if (matByName.mat_torii_lantern_glow) {
            matByName.mat_torii_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_torii_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_torii_lantern_glow, g, 1.55);
        }
    });

    const baseY = L.plinthH;
    const xPillarAtY = (yRel) => L.halfSpanBot - L.pillarCantX * (yRel / L.pillarH);

    // 1. Stepped diorama plinth, cobblestone walkway, and flanking moss pads
    const plinth = markNamedPart(makeMesh('torii_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pathW = (gateSpan - 0.85) * S;
    const pathSlab = makeMesh('torii_path_slab', makeRoundedBox(pathW, 0.05 * S, L.plinthD - 0.16 * S, 0.02 * S, 1, 2.5), matStone);
    pathSlab.position.set(0, baseY + 0.01 * S, 0);
    animGroup.add(pathSlab);

    const stepStoneGeo = makeRoundedBox(0.68 * S, 0.045 * S, 0.42 * S, 0.02 * S, 1, 2.35);
    const stepZs = [-0.88 * S, -0.30 * S, 0.30 * S, 0.88 * S];
    for (const [si, sz] of stepZs.entries()) {
        const st = makeMesh(`torii_step_stone_${si + 1}`, stepStoneGeo, matStone);
        st.position.set((si % 2 === 0 ? -0.14 : 0.14) * S, baseY + 0.032 * S, sz);
        st.rotation.y = (rand() - 0.5) * 0.09;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    const turfW = (L.plinthW - pathW) * 0.44;
    const turfGeo = makeRoundedBox(turfW, 0.055 * S, L.plinthD - 0.28 * S, 0.025 * S, 2, 2.35);
    for (const sgn of [-1, 1]) {
        const turf = makeMesh(`torii_moss_turf_${sgn > 0 ? 'l' : 'r'}`, turfGeo, matMoss);
        turf.position.set(sgn * (pathW * 0.5 + turfW * 0.5 + 0.04 * S), baseY + 0.015 * S, 0);
        animGroup.add(turf);
    }
    turfGeo.dispose();

    // 2. Twin kamebara stone footings, nemaki lacquered bases, brass collars, and canted hashira pillars
    const kamebaraGeo = makeLatheProfile([
        [0, 0],
        [0.42 * S, 0],
        [0.40 * S, 0.14 * S],
        [0.33 * S, 0.24 * S],
        [0, 0.24 * S]
    ], 12);
    const nemakiGeo = makeLatheProfile([
        [0, 0],
        [0.32 * S, 0],
        [0.30 * S, L.nemakiH * 0.55],
        [0.275 * S, L.nemakiH],
        [0, L.nemakiH]
    ], 14);
    const nemakiBandGeo = makeLatheProfile([
        [0, 0],
        [0.29 * S, 0],
        [0.29 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 14);
    const daiwaGeo = makeLatheProfile([
        [0, 0],
        [0.245 * S, 0],
        [0.255 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 14);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const xBot = sgn * L.halfSpanBot;
        const xTop = sgn * xPillarAtY(L.pillarH);

        const kame = makeMesh(`torii_kamebara_${side}`, kamebaraGeo, matStone);
        kame.position.set(xBot, baseY - 0.015 * S, 0);
        animGroup.add(kame);

        const nema = markNamedPart(makeMesh(`torii_nemaki_${side}`, nemakiGeo, matNemaki));
        nema.position.set(xBot, baseY + 0.18 * S, 0);
        animGroup.add(nema);

        const nBand = makeMesh(`torii_nemaki_band_${side}`, nemakiBandGeo, matBrass);
        nBand.position.set(xBot, baseY + 0.18 * S + L.nemakiH - 0.06 * S, 0);
        animGroup.add(nBand);

        const pillarPts = [
            [xBot, baseY + 0.20 * S, 0],
            [sgn * xPillarAtY(L.pillarH * 0.5), baseY + L.pillarH * 0.5, 0],
            [xTop, baseY + L.pillarH + 0.06 * S, 0]
        ];
        const pillarGeo = makeTaperedTube(pillarPts, [L.rPillarBot, (L.rPillarBot + L.rPillarTop) * 0.5, L.rPillarTop], 10, 14, { capEnds: true });
        const pillar = markNamedPart(makeMesh(`torii_hashira_${side}`, pillarGeo, matPrimary));
        animGroup.add(pillar);

        const daiwa = makeMesh(`torii_daiwa_${side}`, daiwaGeo, matNemaki);
        daiwa.position.set(xTop, baseY + L.pillarH - 0.14 * S, 0);
        animGroup.add(daiwa);
    }
    kamebaraGeo.dispose();
    nemakiGeo.dispose();
    nemakiBandGeo.dispose();
    daiwaGeo.dispose();

    // 3. Nuki lower tie beam, brass end caps, kusabi wedges, gakuzuka strut, and dual-face hengaku plaque
    const nukiWorldY = baseY + L.nukiY;
    const nukiBeam = markNamedPart(makeMesh('torii_nuki', bakeConvexEdgeHighlight(makeRoundedBox(L.nukiW, L.nukiH, L.nukiD, 0.03 * S, 2, 2.5)), matPrimary));
    nukiBeam.position.set(0, nukiWorldY, 0);
    animGroup.add(nukiBeam);

    const nukiCapGeo = makeRoundedBox(0.11 * S, L.nukiH + 0.025 * S, L.nukiD + 0.025 * S, 0.02 * S, 1, 2.5);
    const kusabiGeo = makeRoundedBox(0.18 * S, L.nukiH + 0.12 * S, L.nukiD + 0.07 * S, 0.025 * S, 1, 2.5);
    const xAtNuki = xPillarAtY(L.nukiY);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`torii_nuki_cap_${side}`, nukiCapGeo, matBrass);
        cap.position.set(sgn * (L.nukiW * 0.5 + 0.02 * S), nukiWorldY, 0);
        animGroup.add(cap);

        const kusabi = makeMesh(`torii_kusabi_${side}`, kusabiGeo, matNemaki);
        kusabi.position.set(sgn * xAtNuki, nukiWorldY + 0.01 * S, 0);
        animGroup.add(kusabi);
    }
    nukiCapGeo.dispose();
    kusabiGeo.dispose();

    const shimakiCenterY = baseY + L.pillarH + 0.12 * S;
    const gakuH = (shimakiCenterY - nukiWorldY) + 0.08 * S;
    const gakuzuka = makeMesh('torii_gakuzuka', makeRoundedBox(0.28 * S, gakuH, 0.22 * S, 0.03 * S, 2, 2.5), matPrimary);
    gakuzuka.position.set(0, (nukiWorldY + shimakiCenterY) * 0.5, 0);
    animGroup.add(gakuzuka);

    const hengakuW = 0.56 * S;
    const hengakuH = Math.min(0.76 * S, gakuH - 0.10 * S);
    const hengakuDecalMat = makeCanvasDecal('mat_torii_hengaku_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: 'rgba(0,0,0,0)', primaryColor: '#E8BC58', accentColor: '#C93B3B', transparentBg: true });
        ctx2d.fillStyle = '#F7D774';
        ctx2d.font = 'bold 130px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('神', w * 0.5, h * 0.34, w * 0.72);
        ctx2d.fillText('社', w * 0.5, h * 0.68, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.28, transparent: false });

    const hengakuGeo = makeRecessedPanel(hengakuW, hengakuH, 0.10 * S, 0.065 * S, 0.045 * S, 0.015 * S);
    const claspGeo = makeRoundedBox(0.08 * S, 0.08 * S, 0.03 * S, 0.012 * S, 1, 2.5);
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const frame = markNamedPart(makeMesh(`torii_hengaku_${tag}`, hengakuGeo, matNemaki));
        frame.position.set(0, (nukiWorldY + shimakiCenterY) * 0.5 + 0.01 * S, sz * (0.14 * S));
        if (sz < 0) frame.rotation.y = Math.PI;
        animGroup.add(frame);

        mountSurfaceDecal(`torii_hengaku_plate_${tag}`, frame, hengakuDecalMat, [hengakuW - 0.14 * S, hengakuH - 0.14 * S], {
            face: '+z',
            insideRecess: true,
            surfaceOffset: 0.006 * S,
            parent: frame
        });

        for (const cx of [-1, 1]) {
            for (const cy of [-1, 1]) {
                const clasp = makeMesh(`torii_hengaku_clasp_${tag}_${cx > 0 ? 'l' : 'r'}_${cy > 0 ? 't' : 'b'}`, claspGeo, matBrass);
                clasp.position.set(cx * (hengakuW * 0.5 - 0.04 * S), (nukiWorldY + shimakiCenterY) * 0.5 + 0.01 * S + cy * (hengakuH * 0.5 - 0.04 * S), sz * (0.195 * S));
                animGroup.add(clasp);
            }
        }
    }
    hengakuGeo.dispose();
    claspGeo.dispose();

    // 4. Sweeping curved shimaki (lower vermilion lintel), kasagi (upper dark cap), ridge, finials, and medallions
    const evalCurveY = (uNorm, lift) => lift * Math.pow(Math.abs(uNorm), 2.35);
    const segCurve = 12;
    const shimakiPath = [];
    const kasagiPath = [];
    const ridgePath = [];
    for (let i = 0; i <= segCurve; i++) {
        const t = i / segCurve;
        const u = t * 2 - 1;
        const sx = u * L.shimakiW * 0.5;
        const sy = shimakiCenterY + evalCurveY(u, L.kasagiLift * 0.85);
        shimakiPath.push([sx, sy, 0]);

        const kx = u * L.kasagiW * 0.5;
        const ky = shimakiCenterY + 0.19 * S + evalCurveY(u, L.kasagiLift);
        kasagiPath.push([kx, ky, 0]);

        const rx = u * (L.kasagiW - 0.18 * S) * 0.5;
        const ry = shimakiCenterY + 0.34 * S + evalCurveY(u, L.kasagiLift * 1.02);
        ridgePath.push([rx, ry, 0]);
    }

    const shimakiGeo = makeLoftSurface(shimakiPath, [
        { t: 0, profile: 'rect', scaleX: 0.22 * S, scaleY: 0.34 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.20 * S, scaleY: 0.32 * S },
        { t: 1, profile: 'rect', scaleX: 0.22 * S, scaleY: 0.34 * S }
    ], { tubularSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: false });
    const shimaki = markNamedPart(makeMesh('torii_shimaki', bakeConvexEdgeHighlight(shimakiGeo), matPrimary));
    animGroup.add(shimaki);

    const kasagiGeo = makeLoftSurface(kasagiPath, [
        { t: 0, profile: 'rect', scaleX: 0.24 * S, scaleY: 0.58 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.22 * S, scaleY: 0.52 * S },
        { t: 1, profile: 'rect', scaleX: 0.24 * S, scaleY: 0.58 * S }
    ], { tubularSeg: 20, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: false });
    const kasagi = markNamedPart(makeMesh('torii_kasagi', bakeConvexEdgeHighlight(kasagiGeo), matCap));
    animGroup.add(kasagi);

    const ridgeGeo = makeLoftSurface(ridgePath, [
        { t: 0, profile: 'rect', scaleX: 0.10 * S, scaleY: 0.20 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.11 * S, scaleY: 0.22 * S },
        { t: 1, profile: 'rect', scaleX: 0.10 * S, scaleY: 0.20 * S }
    ], { tubularSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: false });
    const ridge = makeMesh('torii_kasagi_ridge', bakeConvexEdgeHighlight(ridgeGeo), matBrass);
    animGroup.add(ridge);

    const wadangMat = makeCanvasDecal('mat_torii_wadang_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: '#2A2F38', primaryColor: '#E5B852', accentColor: pal.primary });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.32, clipCircle: true });

    const finialGeo = makeRoundedBox(0.14 * S, 0.29 * S, 0.62 * S, 0.03 * S, 2, 2.5);
    const endTilt = Math.atan2(L.kasagiLift * 2.35, L.kasagiW * 0.5);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const fin = makeMesh(`torii_kasagi_finial_${side}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.kasagiW * 0.5 + 0.02 * S), shimakiCenterY + 0.20 * S + L.kasagiLift, 0);
        fin.rotation.z = sgn * endTilt * 0.85;
        animGroup.add(fin);

        mountSurfaceDecal(`torii_wadang_${side}`, fin, wadangMat, [0.22 * S, 0.22 * S], {
            face: sgn > 0 ? '+x' : '-x',
            shape: 'circle',
            surfaceOffset: 0.006 * S,
            parent: fin
        });
    }
    finialGeo.dispose();

    // 5. Optional Ryobu four-legged buttress pillars (chigo-bashira) + miniature flared roofs
    if (toriiStyle === 'ryobu') {
        const chigoFootGeo = makeLatheProfile([
            [0, 0],
            [0.24 * S, 0],
            [0.22 * S, 0.12 * S],
            [0.18 * S, 0.19 * S],
            [0, 0.19 * S]
        ], 10);
        const chigoNukiGeo = makeRoundedBox(0.16 * S, 0.18 * S, L.chigoOffsetZ * 2 + 0.52 * S, 0.025 * S, 2, 2.5);
        const chigoRoofGeo = makeFlaredRoof(0.86 * S, 0.34 * S, L.chigoOffsetZ * 2 + 0.72 * S, 0.09 * S, 0.05 * S, { ridgeAxis: 'z' });

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const cx = sgn * L.halfSpanBot;

            for (const sz of [-1, 1]) {
                const fb = sz > 0 ? 'f' : 'b';
                const cz = sz * L.chigoOffsetZ;
                const cf = makeMesh(`torii_chigo_foot_${side}_${fb}`, chigoFootGeo, matStone);
                cf.position.set(cx, baseY - 0.015 * S, cz);
                animGroup.add(cf);

                const cpGeo = makeTaperedTube([
                    [cx, baseY + 0.14 * S, cz],
                    [cx, baseY + L.chigoH + 0.04 * S, cz]
                ], [L.rChigo, L.rChigo * 0.88], 6, 10, { capEnds: true });
                const cp = markNamedPart(makeMesh(`torii_chigo_pillar_${side}_${fb}`, cpGeo, matPrimary));
                animGroup.add(cp);
            }

            const cn = makeMesh(`torii_chigo_nuki_${side}`, chigoNukiGeo, matPrimary);
            cn.position.set(cx, baseY + L.chigoH - 0.34 * S, 0);
            animGroup.add(cn);

            const cr = markNamedPart(makeMesh(`torii_chigo_roof_${side}`, chigoRoofGeo, matCap));
            cr.position.set(cx, baseY + L.chigoH - 0.04 * S, 0);
            animGroup.add(cr);
        }
        chigoFootGeo.dispose();
        chigoNukiGeo.dispose();
        chigoRoofGeo.dispose();
    }

    // 6. Optional braided shimenawa rope, shide paper zigzags, twin stone toro lanterns, and asymmetric ema board
    if (hasLanternsAndRope) {
        const ropeAttachY = nukiWorldY - 0.22 * S;
        const ropeSpanX = xAtNuki - L.rPillarTop * 0.65;
        const ropePts = [];
        const ropeRadii = [];
        const ropeSegs = 12;
        for (let i = 0; i <= ropeSegs; i++) {
            const t = i / ropeSegs;
            const u = t * 2 - 1;
            const rx = u * ropeSpanX;
            const sag = 0.26 * S * (1 - u * u);
            const rThick = (0.048 + 0.088 * Math.pow(Math.sin(t * Math.PI), 0.75)) * S;
            ropePts.push([rx, ropeAttachY - sag, 0.16 * S]);
            ropeRadii.push(rThick);
        }
        const ropeGeo = makeTaperedTube(ropePts, ropeRadii, 18, 10, { capEnds: true });
        const ropeMesh = markNamedPart(makeMesh('torii_shimenawa', ropeGeo, matRope));
        animGroup.add(ropeMesh);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `torii_rope_tie_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * ropeSpanX, ropeAttachY, 0.16 * S],
                [sgn * xAtNuki, ropeAttachY + 0.04 * S, 0],
                0.036 * S,
                matRope,
                { parent: animGroup, embed: 0.025 * S }
            );
        }

        const shidePts = [
            [-0.04 * S, 0], [0.04 * S, 0], [0.07 * S, -0.14 * S], [0.01 * S, -0.15 * S],
            [0.06 * S, -0.30 * S], [-0.01 * S, -0.31 * S], [0.04 * S, -0.44 * S],
            [-0.04 * S, -0.44 * S], [-0.07 * S, -0.30 * S], [-0.01 * S, -0.29 * S],
            [-0.06 * S, -0.14 * S]
        ];
        const shideGeo = makeBeveledExtrude(shidePts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S });
        for (let si = 0; si < 5; si++) {
            const u = -0.64 + si * 0.32;
            const sx = u * ropeSpanX;
            const sag = 0.26 * S * (1 - u * u);
            const sy = ropeAttachY - sag - 0.07 * S;
            const shide = makeMesh(`torii_shide_${si + 1}`, shideGeo, matPaper);
            shide.position.set(sx, sy, 0.165 * S);
            shide.rotation.z = (rand() - 0.5) * 0.12;
            animGroup.add(shide);
        }
        shideGeo.dispose();

        // Twin carved stone toro lanterns strictly clamped inside plinth footprint
        const lanternX = Math.min(L.halfSpanBot + 0.58 * S, L.plinthW * 0.5 - 0.42 * S);
        const lanternZ = Math.min(0.88 * S, L.plinthD * 0.5 - 0.42 * S);
        const lBaseGeo = makeLatheProfile([
            [0, 0], [0.30 * S, 0], [0.28 * S, 0.14 * S], [0.16 * S, 0.24 * S],
            [0.13 * S, 0.72 * S], [0.24 * S, 0.80 * S], [0.25 * S, 0.90 * S], [0, 0.90 * S]
        ], 8);
        const lCoreGeo = makeRoundedBox(0.26 * S, 0.34 * S, 0.26 * S, 0.02 * S, 1, 2.4);
        const lRoofGeo = makeLatheProfile([
            [0, 0], [0.40 * S, 0], [0.36 * S, 0.07 * S], [0.16 * S, 0.22 * S],
            [0.08 * S, 0.28 * S], [0.11 * S, 0.34 * S], [0.02 * S, 0.44 * S], [0, 0.45 * S]
        ], 8);
        const lPostGeo = makeRoundedBox(0.055 * S, 0.38 * S, 0.055 * S, 0.01 * S, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const lx = sgn * lanternX;
            const lz = lanternZ;
            const lb = markNamedPart(makeMesh(`torii_lantern_base_${side}`, lBaseGeo, matStone));
            lb.position.set(lx, baseY - 0.01 * S, lz);
            animGroup.add(lb);

            const lCore = makeMesh(`torii_lantern_core_${side}`, lCoreGeo, matGlow, false);
            lCore.position.set(lx, baseY + 1.05 * S, lz);
            animGroup.add(lCore);

            for (const px of [-1, 1]) {
                for (const pz of [-1, 1]) {
                    const lp = makeMesh(`torii_lantern_post_${side}_${px > 0 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'b'}`, lPostGeo, matStone);
                    lp.position.set(lx + px * 0.145 * S, baseY + 1.05 * S, lz + pz * 0.145 * S);
                    animGroup.add(lp);
                }
            }

            const lRoof = markNamedPart(makeMesh(`torii_lantern_roof_${side}`, lRoofGeo, matStone));
            lRoof.position.set(lx, baseY + 1.22 * S, lz);
            animGroup.add(lRoof);
        }
        lBaseGeo.dispose();
        lCoreGeo.dispose();
        lRoofGeo.dispose();
        lPostGeo.dispose();

        // Hero asymmetric shrine notice / ema charm board on +X rear-flank inside plinth
        const emaX = Math.min(L.halfSpanBot + 0.56 * S, L.plinthW * 0.5 - 0.46 * S);
        const emaZ = -Math.min(0.76 * S, L.plinthD * 0.5 - 0.40 * S);
        const emaBoard = markNamedPart(makeMesh('torii_ema_board', makeRoundedBox(0.66 * S, 0.48 * S, 0.08 * S, 0.02 * S, 2, 2.5), matWood));
        emaBoard.position.set(emaX, baseY + 0.92 * S, emaZ);
        emaBoard.rotation.y = -0.22;
        animGroup.add(emaBoard);

        const emaRoof = makeMesh('torii_ema_roof', makeRoundedBox(0.78 * S, 0.09 * S, 0.24 * S, 0.02 * S, 2, 2.4), matCap);
        emaRoof.position.set(emaX, baseY + 1.20 * S, emaZ);
        emaRoof.rotation.y = -0.22;
        animGroup.add(emaRoof);

        for (const sgn of [-1, 1]) {
            const dx = sgn * 0.24 * S;
            const rx = Math.cos(-0.22) * dx;
            const rz = -Math.sin(-0.22) * dx;
            makeStrutBetween(
                `torii_ema_post_${sgn > 0 ? 'l' : 'r'}`,
                [emaX + rx, baseY - 0.015 * S, emaZ + rz],
                [emaX + rx, baseY + 1.16 * S, emaZ + rz],
                0.036 * S,
                matWood,
                { parent: animGroup, embed: 0.02 * S }
            );
        }

        const emaDecalMat = makeCanvasDecal('mat_torii_ema_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E8D5B2';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = '#C93B3B';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.24, h * 0.5, 58, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#2B2622';
            ctx2d.font = 'bold 72px serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('奉納', w * 0.64, h * 0.42, w * 0.54);
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('SHRINE', w * 0.64, h * 0.72, w * 0.54);
        }, { width: 512, height: 384, roughness: 0.58, metalness: 0.02, transparent: false });
        mountSurfaceDecal('torii_ema_face', emaBoard, emaDecalMat, [0.56 * S, 0.38 * S], {
            face: '+z',
            surfaceOffset: 0.006 * S,
            parent: emaBoard
        });
    }

    // 7. Grounded diorama boulders & vinyl cloud-puff shrubs (always present for asymmetric silhouette balance)
    const rockGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.08, seed: 17 });
    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.22, scaleY: 0.85, scaleZ: 1.15, seed: 31 });
    const cornerX = Math.min(L.halfSpanBot + 0.56 * S, L.plinthW * 0.5 - 0.44 * S);
    const cornerZ = Math.min(0.78 * S, L.plinthD * 0.5 - 0.44 * S);

    const rockL = makeMesh('torii_garden_rock_1', rockGeo, matStone);
    rockL.position.set(cornerX, baseY + 0.14 * S, -cornerZ * 0.22);
    rockL.rotation.y = 0.45;
    animGroup.add(rockL);

    const rockR = makeMesh('torii_garden_rock_2', rockGeo, matStone);
    rockR.position.set(-cornerX, baseY + 0.12 * S, -cornerZ * 0.72);
    rockR.scale.set(0.84, 0.88, 0.90);
    rockR.rotation.y = -0.62;
    animGroup.add(rockR);

    const bushR1 = makeMesh('torii_garden_bush_1', bushGeo, matMoss);
    bushR1.position.set(-cornerX + 0.08 * S, baseY + 0.20 * S, -cornerZ * 0.40);
    animGroup.add(bushR1);

    const bushL1 = makeMesh('torii_garden_bush_2', bushGeo, matMoss);
    bushL1.position.set(cornerX - 0.10 * S, baseY + 0.18 * S, cornerZ * 0.28);
    bushL1.scale.set(0.82, 0.78, 0.85);
    animGroup.add(bushL1);
    rockGeo.dispose();
    bushGeo.dispose();

    // 8. Hardware Interface Sockets & Walkthrough-Safe Analytical Colliders
    addSocket('front_entry', animGroup, [0, baseY + 0.04 * S, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, shimakiCenterY + 0.40 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, nukiWorldY - 0.14 * S, 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_torii_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    const pillarColHalfD = (toriiStyle === 'ryobu' ? L.chigoOffsetZ + 0.22 * S : 0.34 * S);
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_torii_pillar_${sgn > 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * (L.halfSpanBot - L.pillarCantX * 0.5), baseY + L.pillarH * 0.5, 0],
            halfExtents: [0.34 * S, L.pillarH * 0.5, pillarColHalfD],
            layer: 'architecture'
        });
    }
    addCollider({
        name: 'col_torii_lintel',
        type: 'box',
        parentNode: animGroup,
        center: [0, shimakiCenterY + 0.16 * S, 0],
        halfExtents: [L.kasagiW * 0.5, 0.42 * S, 0.34 * S],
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