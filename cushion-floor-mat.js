// Asset: cushion_floor_mat | Pack: interior | OpenPoly3D V1.0 Recipe
// Plush quilted vinyl-chibi cushion floor mat with tufted cells, corner tassels, rear carry handle, bolster pillow & ambient pebble lamp.

export const meta = {
    id: 'cushion_floor_mat',
    name: 'Cushion Floor Mat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_seating', 'lounging_mat', 'surface_placement'],
    sceneTags: ['cushion', 'floor_mat', 'mat', 'rug', 'furniture', 'interior', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_oatmeal', options: ['sage_oatmeal', 'terracotta_cream', 'nordic_sky'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        matSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.15, max: 1.85, step: 0.15 },
        quiltGrid: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBolsterAndProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage Quilted Lounge Mat', values: { colorway: 'sage_oatmeal', accentColor: '', matSpan: 1.50, quiltGrid: 3, hasBolsterAndProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Play Mat', values: { colorway: 'nordic_sky', accentColor: '', matSpan: 1.15, quiltGrid: 2, hasBolsterAndProps: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Terracotta Floor Pad', values: { colorway: 'terracotta_cream', accentColor: '', matSpan: 1.85, quiltGrid: 4, hasBolsterAndProps: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Night Glow Mat', values: { colorway: 'sage_oatmeal', accentColor: '#FF9E2C', matSpan: 1.50, quiltGrid: 3, hasBolsterAndProps: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Flat Quilt Mat', values: { colorway: 'terracotta_cream', accentColor: '#00E5FF', matSpan: 1.65, quiltGrid: 3, hasBolsterAndProps: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['low_wooden_tea_table', 'woven_floor_pouf', 'linen_throw_pillow_set', 'ceramic_floor_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_oatmeal', 'terracotta_cream', 'nordic_sky'], 'sage_oatmeal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const matSpan = clamp(options.matSpan, 1.15, 1.85, 1.50);
    const quiltGrid = clampInt(options.quiltGrid, 2, 4, 3);
    const hasBolsterAndProps = options.hasBolsterAndProps !== undefined ? Boolean(options.hasBolsterAndProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, matSpan, quiltGrid, hasBolsterAndProps, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_oatmeal: {
            primary: '#7D9B84', alt: '#E8DFCE', piping: '#556B5B',
            leather: '#7A4F2B', wood: '#9C6B3F', brass: '#D4A24C',
            rubber: '#343A40', ceramic: '#F2ECE1', glow: '#FF9E2C'
        },
        terracotta_cream: {
            primary: '#C86D51', alt: '#F3E8D6', piping: '#8F4834',
            leather: '#5A3A22', wood: '#8B5A2B', brass: '#D4A24C',
            rubber: '#363230', ceramic: '#FAF3E8', glow: '#FFB85C'
        },
        nordic_sky: {
            primary: '#6B8EAD', alt: '#ECEFF4', piping: '#435C73',
            leather: '#6B4C35', wood: '#C9A97C', brass: '#C2CDD8',
            rubber: '#2E3440', ceramic: '#E5ECF2', glow: '#8FD3F4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_oatmeal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const matW = matSpan * S;
    const matD = matSpan * 0.86 * S;
    const baseH = 0.018 * S;
    const frameH = 0.072 * S;
    const cellH = 0.056 * S;
    const insetPad = 0.055 * S;
    const cellGap = 0.014 * S;
    const innerW = matW - insetPad * 2;
    const innerD = matD - insetPad * 2;
    const cellW = (innerW - cellGap * (quiltGrid - 1)) / quiltGrid;
    const cellD = (innerD - cellGap * (quiltGrid - 1)) / quiltGrid;

    const L = strictLayout({
        S, matW, matD, baseH, frameH, cellH, insetPad, cellGap,
        innerW, innerD, cellW, cellD,
        frameY: baseH + frameH * 0.5 - 0.004 * S,
        cellY: baseH + frameH - 0.014 * S + cellH * 0.5,
        topY: baseH + frameH - 0.014 * S + cellH,
        rPipe: 0.014 * S,
        rBtn: Math.min(cellW, cellD) * 0.095,
        rPom: 0.036 * S,
        rBolster: 0.098 * S,
        bolsterLen: matW * 0.44,
        rLamp: 0.072 * S,
        smooth: roleProfile.smoothness || 2.25
    });

    const matRubber = makeMat('mat_cushion_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matPrimary = makeMat('mat_cushion_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matAlt = makeMat('mat_cushion_alt', 'cloth_accent', {
        color: pal.alt, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matPiping = makeMat('mat_cushion_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matLeather = makeMat('mat_cushion_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_cushion_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.66, metalness: 0.03
    });
    const matBrass = makeMat('mat_cushion_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_cushion_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.34, metalness: 0.04
    });
    const matGlow = makeMat('mat_cushion_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalBrand = makeCanvasDecal('decal_mat_brand', (ctx, w, h) => {
        ctx.fillStyle = pal.leather;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8DFCE';
        ctx.lineWidth = 6;
        ctx.setLineDash([12, 8]);
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.setLineDash([]);
        ctx.fillStyle = '#F7EFE2';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('COZY MAT', w * 0.5, h * 0.44, w - 48);
        ctx.font = '600 22px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('CRAFT QUILT', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 128, roughness: 0.66, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_oatmeal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cushion_primary) matByName.mat_cushion_primary.color.set(p.primary);
        if (matByName.mat_cushion_alt) matByName.mat_cushion_alt.color.set(p.alt);
        if (matByName.mat_cushion_piping) matByName.mat_cushion_piping.color.set(p.piping);
        if (matByName.mat_cushion_leather) matByName.mat_cushion_leather.color.set(p.leather);
        if (matByName.mat_cushion_wood) matByName.mat_cushion_wood.color.set(p.wood);
        if (matByName.mat_cushion_brass) matByName.mat_cushion_brass.color.set(p.brass);
        if (matByName.mat_cushion_rubber) matByName.mat_cushion_rubber.color.set(p.rubber);
        if (matByName.mat_cushion_ceramic) matByName.mat_cushion_ceramic.color.set(p.ceramic);
        if (matByName.mat_cushion_glow) {
            matByName.mat_cushion_glow.color.set(g);
            setDayEmissive(matByName.mat_cushion_glow, g, 0.18);
            setNightEmissive(matByName.mat_cushion_glow, g, 1.45);
        }
    });

    // 1. Primary: Anti-slip rubber base & plush perimeter cushion deck
    const baseGrip = markNamedPart(makeMesh(
        'mat_base_grip',
        makeRoundedBox(L.matW - 0.024 * S, L.baseH, L.matD - 0.024 * S, 0.012 * S, 2, 2.5),
        matRubber
    ));
    baseGrip.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseGrip);

    const outerDeck = markNamedPart(makeMesh(
        'mat_outer_cushion',
        makeRoundedBox(L.matW, L.frameH, L.matD, 0.036 * S, 3, 2.25),
        matPrimary
    ));
    outerDeck.position.set(0, L.frameY, 0);
    animGroup.add(outerDeck);

    // 2. Quilted Cushion Grid Cells + Turned Tuft Buttons
    const rCell = Math.min(L.cellW, L.cellD, L.cellH) * 0.36;
    const cellGeo = makeRoundedBox(L.cellW, L.cellH, L.cellD, rCell, 2, 2.2);
    const btnGeo = makeLatheProfile([
        [0, 0],
        [L.rBtn * 0.65, 0],
        [L.rBtn, L.rBtn * 0.28],
        [L.rBtn * 0.88, L.rBtn * 0.52],
        [0, L.rBtn * 0.56]
    ], 10);

    for (let ix = 0; ix < quiltGrid; ix++) {
        for (let iz = 0; iz < quiltGrid; iz++) {
            const cx = -L.innerW * 0.5 + L.cellW * 0.5 + ix * (L.cellW + L.cellGap);
            const cz = -L.innerD * 0.5 + L.cellD * 0.5 + iz * (L.cellD + L.cellGap);
            const isAlt = (ix + iz) % 2 === 1;
            const cell = makeMesh(`quilt_cell_${ix}_${iz}`, cellGeo, isAlt ? matAlt : matPrimary);
            cell.position.set(cx, L.cellY, cz);
            cell.rotation.set((rand() - 0.5) * 0.022, (rand() - 0.5) * 0.018, (rand() - 0.5) * 0.022);
            animGroup.add(cell);

            const btn = makeMesh(`tuft_button_${ix}_${iz}`, btnGeo, isAlt ? matWood : matPiping);
            btn.position.set(cx, L.topY - 0.008 * S, cz);
            animGroup.add(btn);
        }
    }
    cellGeo.dispose();
    btnGeo.dispose();

    // 3. Secondary: Contrast Perimeter Piping Rails
    const pipeY = L.baseH + L.frameH - 0.012 * S;
    const halfPipeW = L.matW * 0.5 - 0.012 * S;
    const halfPipeD = L.matD * 0.5 - 0.012 * S;
    const pipeNSGeo = makeRoundedBox(L.matW - 0.016 * S, L.rPipe * 1.45, L.rPipe * 1.55, L.rPipe * 0.65, 2, 2.3);
    const pipeEWGeo = makeRoundedBox(L.rPipe * 1.55, L.rPipe * 1.45, L.matD - 0.016 * S, L.rPipe * 0.65, 2, 2.3);
    const pipeN = markNamedPart(makeMesh('mat_piping_front', pipeNSGeo, matPiping));
    pipeN.position.set(0, pipeY, halfPipeD);
    const pipeS = markNamedPart(makeMesh('mat_piping_rear', pipeNSGeo, matPiping));
    pipeS.position.set(0, pipeY, -halfPipeD);
    const pipeE = makeMesh('mat_piping_left', pipeEWGeo, matPiping);
    pipeE.position.set(halfPipeW, pipeY + 0.003 * S, 0);
    const pipeW = makeMesh('mat_piping_right', pipeEWGeo, matPiping);
    pipeW.position.set(-halfPipeW, pipeY + 0.003 * S, 0);
    animGroup.add(pipeN, pipeS, pipeE, pipeW);
    pipeNSGeo.dispose();
    pipeEWGeo.dispose();

    // 4. Tertiary: 4 Sculpted Corner Yarn Tassels (all-angle silhouette richness)
    const tasselCapGeo = makeLatheProfile([
        [0, 0],
        [0.014 * S, 0.004 * S],
        [0.018 * S, 0.018 * S],
        [0.010 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 10);
    const pomGeo = makeSmoothBlob(L.rPom, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.05, seed: 17 });
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cornerX = sx * (L.matW * 0.5 - 0.022 * S);
            const cornerZ = sz * (L.matD * 0.5 - 0.022 * S);
            const outX = sx * (L.matW * 0.5 + 0.036 * S);
            const outZ = sz * (L.matD * 0.5 + 0.036 * S);
            makeStrutBetween(
                `corner_cord_${tag}`,
                [cornerX, pipeY - 0.010 * S, cornerZ],
                [outX, L.rPom * 0.78, outZ],
                0.007 * S,
                matLeather,
                { parent: animGroup, embed: 0.014 * S, radialSeg: 6 }
            );
            const cap = makeMesh(`corner_tassel_cap_${tag}`, tasselCapGeo, matBrass);
            cap.position.set(outX - sx * 0.014 * S, L.rPom * 0.82, outZ - sz * 0.014 * S);
            cap.rotation.set(sz * 0.75, 0, -sx * 0.75);
            const pom = makeMesh(`corner_tassel_pom_${tag}`, pomGeo, matAlt);
            pom.position.set(outX, L.rPom * 0.76, outZ);
            animGroup.add(cap, pom);
        }
    }
    tasselCapGeo.dispose();
    pomGeo.dispose();

    // 5. Rear (-Z) Woven Leather Carry Handle & Brass Rivets (Back 3/4 polish)
    const handleHalfW = 0.14 * S;
    const handleZ = -L.matD * 0.5;
    const handleY = L.frameY + 0.004 * S;
    const handleLoop = markNamedPart(makeMesh(
        'rear_carry_handle',
        makeTaperedTube([
            [-handleHalfW, handleY, handleZ + 0.014 * S],
            [-handleHalfW * 0.72, handleY, handleZ - 0.042 * S],
            [0, handleY, handleZ - 0.056 * S],
            [handleHalfW * 0.72, handleY, handleZ - 0.042 * S],
            [handleHalfW, handleY, handleZ + 0.014 * S]
        ], 0.012 * S, 16, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }),
        matLeather
    ));
    animGroup.add(handleLoop);

    const rivetGeo = makeLatheProfile([
        [0, 0],
        [0.010 * S, 0],
        [0.010 * S, 0.005 * S],
        [0.006 * S, 0.009 * S],
        [0, 0.009 * S]
    ], 8);
    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.018 * S, 0.005 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const tab = makeMesh(`rear_handle_tab_${tag}`, tabGeo, matLeather);
        tab.position.set(sx * handleHalfW, handleY, handleZ - 0.004 * S);
        const riv = makeMesh(`rear_handle_rivet_${tag}`, rivetGeo, matBrass);
        riv.rotation.x = -Math.PI * 0.5;
        riv.position.set(sx * handleHalfW, handleY, handleZ - 0.010 * S);
        animGroup.add(tab, riv);
    }
    tabGeo.dispose();
    rivetGeo.dispose();

    // 6. Front-Right Embossed Brand Patch + Subtle Night Indicator Bead
    const patchW = 0.14 * S;
    const patchD = 0.072 * S;
    const patchH = 0.014 * S;
    const brandPatch = markNamedPart(makeMesh(
        'front_brand_patch',
        bakeConvexEdgeHighlight(makeRoundedBox(patchW, patchH, patchD, 0.004 * S, 2, 2.5)),
        matLeather
    ));
    brandPatch.position.set(-L.matW * 0.5 + 0.14 * S, L.topY - 0.002 * S, L.matD * 0.5 - 0.095 * S);
    animGroup.add(brandPatch);
    mountSurfaceDecal('front_brand_decal', brandPatch, decalBrand, [patchW * 0.88, patchD * 0.82], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Structure Knob: Bolster Pillow, Tilted Throw Cushion & Ceramic Night-Glow Pebble Lamp
    if (hasBolsterAndProps) {
        const bX = L.matW * 0.16;
        const bZ = -L.matD * 0.28;
        const bY = L.topY + L.rBolster * 0.86;
        const halfB = L.bolsterLen * 0.5;

        const bolsterGeo = makeLatheProfile([
            [0, -halfB],
            [L.rBolster * 0.55, -halfB + 0.014 * S],
            [L.rBolster * 0.94, -halfB + 0.048 * S],
            [L.rBolster, 0],
            [L.rBolster * 0.94, halfB - 0.048 * S],
            [L.rBolster * 0.55, halfB - 0.014 * S],
            [0, halfB]
        ], 16);
        const bolster = markNamedPart(makeMesh('lounge_bolster_pillow', bolsterGeo, matAlt));
        bolster.rotation.set(0, -0.06, -Math.PI * 0.5);
        bolster.position.set(bX, bY, bZ);
        animGroup.add(bolster);
        bolsterGeo.dispose();

        const bStrapGeo = makeLatheProfile([
            [L.rBolster * 0.96, -0.018 * S],
            [L.rBolster * 1.045, -0.016 * S],
            [L.rBolster * 1.045, 0.016 * S],
            [L.rBolster * 0.96, 0.018 * S]
        ], 16);
        const bEndBtnGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.026 * S, 0.010 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strap = makeMesh(`bolster_strap_${tag}`, bStrapGeo, matLeather);
            strap.rotation.set(0, -0.06, -Math.PI * 0.5);
            strap.position.set(bX + sgn * halfB * 0.62, bY, bZ + sgn * halfB * 0.62 * 0.06);
            const endBtn = makeMesh(`bolster_end_btn_${tag}`, bEndBtnGeo, matWood);
            endBtn.rotation.set(0, -0.06, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
            endBtn.position.set(bX + sgn * (halfB - 0.004 * S), bY, bZ + sgn * halfB * 0.06);
            animGroup.add(strap, endBtn);
        }
        bStrapGeo.dispose();
        bEndBtnGeo.dispose();

        // Cozy tilted square throw pillow leaning against the bolster
        const throwW = 0.28 * S;
        const throwH = 0.26 * S;
        const throwD = 0.11 * S;
        const throwPillow = markNamedPart(makeMesh(
            'accent_throw_pillow',
            makeRoundedBox(throwW, throwH, throwD, 0.044 * S, 3, 2.15),
            matPiping
        ));
        throwPillow.position.set(bX - 0.16 * S, L.topY + throwH * 0.42, bZ + L.rBolster * 0.96);
        throwPillow.rotation.set(-0.34, 0.26, 0.08);
        const throwBtn = makeMesh(
            'accent_throw_button',
            makeLatheProfile([[0, 0], [0.018 * S, 0], [0.020 * S, 0.008 * S], [0, 0.010 * S]], 10),
            matBrass
        );
        throwBtn.position.set(0, 0, throwD * 0.48);
        throwBtn.rotation.x = Math.PI * 0.5;
        throwPillow.add(throwBtn);
        animGroup.add(throwPillow);

        // Ceramic Pebble Night-Glow Lamp on rear-right corner (localized <= 5% emissive accent)
        const lampX = -L.matW * 0.30;
        const lampZ = -L.matD * 0.26;
        const saucerGeo = makeLatheProfile([
            [0, 0],
            [L.rLamp * 1.15, 0],
            [L.rLamp * 1.24, 0.016 * S],
            [L.rLamp * 1.05, 0.028 * S],
            [0, 0.028 * S]
        ], 14);
        const lampSaucer = markNamedPart(makeMesh('pebble_lamp_saucer', saucerGeo, matCeramic));
        lampSaucer.position.set(lampX, L.topY - 0.006 * S, lampZ);

        const domeGeo = makeLatheProfile([
            [0, 0],
            [L.rLamp * 0.88, 0],
            [L.rLamp * 0.96, 0.032 * S],
            [L.rLamp * 0.78, 0.072 * S],
            [L.rLamp * 0.42, 0.094 * S],
            [0, 0.102 * S]
        ], 14);
        const lampDome = markNamedPart(makeMesh('pebble_lamp_dome', domeGeo, matGlow, false));
        lampDome.position.set(lampX, L.topY + 0.018 * S, lampZ);

        const collarGeo = makeLatheProfile([
            [0, 0], [L.rLamp * 0.92, 0], [L.rLamp * 0.94, 0.012 * S], [L.rLamp * 0.86, 0.016 * S], [0, 0.016 * S]
        ], 14);
        const lampCollar = makeMesh('pebble_lamp_collar', collarGeo, matBrass);
        lampCollar.position.set(lampX, L.topY + 0.012 * S, lampZ);

        const dialGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.013 * S, 0.012 * S], [0, 0.013 * S]], 8);
        const lampDial = makeMesh('pebble_lamp_dial', dialGeo, matBrass);
        lampDial.position.set(lampX + L.rLamp * 0.98, L.topY + 0.016 * S, lampZ + L.rLamp * 0.42);

        animGroup.add(lampSaucer, lampDome, lampCollar, lampDial);
        saucerGeo.dispose();
        domeGeo.dispose();
        collarGeo.dispose();
        dialGeo.dispose();
    } else {
        // Subtle brass-ringed corner night-glow stud on the brand patch when props are hidden
        const studGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0, 0.010 * S]], 8);
        const nightStud = makeMesh('brand_patch_glow_stud', studGeo, matGlow, false);
        nightStud.position.set(-L.matW * 0.5 + 0.23 * S, L.topY + 0.002 * S, L.matD * 0.5 - 0.095 * S);
        animGroup.add(nightStud);
        studGeo.dispose();
    }

    // 8. Standard Sockets & Physics Collider
    addSocket('seat_point', animGroup, [0, L.topY, 0.08 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [L.matW * 0.22, L.topY, L.matD * 0.20], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tome']
    });
    addAutoCollider(animGroup, { name: 'col_cushion_floor_mat', type: 'box', parentNode: animGroup, layer: 'prop' });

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