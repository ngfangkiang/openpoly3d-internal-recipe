// Asset: neon_tube_bar_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Bi-level neon bar counter with rear service doors & sliding speed drawer

export const meta = {
    id: 'neon_tube_bar_counter',
    name: 'Neon Tube Bar Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bar_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement', 'neon_lighting'],
    sceneTags: ['bar', 'counter', 'neon', 'lounge', 'retail', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_synth', options: ['cyber_synth', 'retro_diner', 'velvet_lounge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.00, min: 1.60, max: 2.40, step: 0.20 },
        hasNeonCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyber Synth Bar', values: { colorway: 'cyber_synth', accentColor: '', widthSpan: 2.00, hasNeonCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Diner Bar', values: { colorway: 'retro_diner', accentColor: '', widthSpan: 1.60, hasNeonCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Velvet Open', values: { colorway: 'velvet_lounge', accentColor: '', widthSpan: 2.40, hasNeonCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After Hours Neon', values: { colorway: 'cyber_synth', accentColor: '#FF3B6B', widthSpan: 2.00, hasNeonCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Lounge Bar', values: { colorway: 'velvet_lounge', accentColor: '#00E5FF', widthSpan: 2.20, hasNeonCanopy: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['neon_bar_stool', 'wall_bottle_display_rack', 'retro_jukebox_cabinet', 'arcade_cocktail_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_synth', 'retro_diner', 'velvet_lounge'], 'cyber_synth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.40, 2.00);
    const hasNeonCanopy = options.hasNeonCanopy !== undefined ? Boolean(options.hasNeonCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasNeonCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cyber_synth: {
            body: '#252A36', fascia: '#342C48', topWood: '#6E4528', trim: '#C6D2DE',
            darkMetal: '#2A303B', neonA: '#00E5FF', neonB: '#FF3B6B', glass: '#9CE4FA'
        },
        retro_diner: {
            body: '#2E3440', fascia: '#C43848', topWood: '#3B4250', trim: '#D6DFE8',
            darkMetal: '#22262E', neonA: '#FF9E2C', neonB: '#00E5FF', glass: '#A8E6FA'
        },
        velvet_lounge: {
            body: '#1D3E3C', fascia: '#295753', topWood: '#52331E', trim: '#D4A24C',
            darkMetal: '#252A30', neonA: '#FF9E2C', neonB: '#FF3B6B', glass: '#A2DDF2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_synth;
    const neonAHex = resolveHex(accentColor, pal.neonA);
    const neonBHex = pal.neonB;

    const L = strictLayout({
        S,
        barW: widthSpan * S,
        bodyW: (widthSpan - 0.10) * S,
        bodyD: 0.62 * S,
        plinthH: 0.10 * S,
        prepH: 0.82 * S,
        prepThick: 0.048 * S,
        barTopH: 1.05 * S,
        barTopThick: 0.056 * S,
        barTopD: 0.42 * S,
        barTopZ: 0.18 * S,
        riserH: 0.174 * S,
        footRailY: 0.18 * S,
        footRailZ: 0.46 * S,
        rFootRail: 0.020 * S,
        rNeon: 0.011 * S,
        doorBayW: (widthSpan - 0.34) * S,
        doorH: 0.46 * S,
        doorCenterY: 0.35 * S,
        drawerW: Math.min(0.68, widthSpan * 0.34) * S,
        drawerH: 0.125 * S,
        drawerD: 0.34 * S,
        drawerY: 0.685 * S,
        drawerStroke: 0.26 * S,
        signW: Math.min(0.76, widthSpan * 0.38) * S,
        signH: 0.22 * S,
        canopyH: 1.98 * S,
        rUpright: 0.024 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const matBody = makeMat('mat_bar_body', 'primary_surface', { color: pal.body, roughness: 0.56, metalness: 0.06, weathering: 'subtle' });
    const matFascia = makeMat('mat_bar_fascia', 'secondary_trim', { color: pal.fascia, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matWood = makeMat('mat_bar_top_wood', 'wood_natural', { color: pal.topWood, roughness: 0.68, metalness: 0.03 });
    const matMetal = makeMat('mat_bar_chrome', 'metal_hardware', { color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_bar_frame', 'metal_hardware', { color: pal.darkMetal, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80 });
    const matRubber = makeMat('mat_bar_rubber', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false });
    const matBottleAmber = makeMat('mat_bottle_amber', 'glass_clear', { color: '#C87424', roughness: 0.14, metalness: 0.10 });
    const matBottleGreen = makeMat('mat_bottle_green', 'glass_clear', { color: '#2F8A56', roughness: 0.14, metalness: 0.10 });
    const matBottleRuby = makeMat('mat_bottle_ruby', 'cloth_accent', { color: '#C93B4B', roughness: 0.16, metalness: 0.08 });
    const matNeonA = makeMat('mat_neon_primary', 'emissive_core', {
        color: neonAHex, roughness: 0.12, metalness: 0.05,
        emissive: neonAHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: neonAHex, dayEmissiveIntensity: 0.48, nightEmissive: neonAHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNeonB = makeMat('mat_neon_secondary', 'emissive_core', {
        color: neonBHex, roughness: 0.12, metalness: 0.05,
        emissive: neonBHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: neonBHex, dayEmissiveIntensity: 0.42, nightEmissive: neonBHex, nightEmissiveIntensity: 1.50
    });

    const matSignDecal = makeCanvasDecal('mat_bar_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141824';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonAHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = neonBHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        ctx.fillStyle = neonAHex;
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NEON BAR', w * 0.5, h * 0.43, w - 90);
        ctx.fillStyle = neonBHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('OPEN LATE // LOUNGE', w * 0.5, h * 0.74, w - 100);
    }, {
        width: 512, height: 192, roughness: 0.22, metalness: 0.06, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.10 : 0.28,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
    });

    const matPosScreen = makeCanvasDecal('mat_pos_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0E1520';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(14, 14, w - 28, 34);
        ctx.fillStyle = '#0B111A';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAB #04 // BAR POS', 24, 31, w - 48);
        const rows = ['SYNTH FIZZ   $12', 'NEON TONIC   $10', 'CRAFT DRAFT  $08', 'TOTAL        $30'];
        ctx.font = 'bold 22px monospace';
        rows.forEach((line, idx) => {
            ctx.fillStyle = idx === 3 ? '#FF9E2C' : '#D8ECFA';
            ctx.fillText(line, 24, 78 + idx * 38, w - 48);
        });
    }, {
        width: 256, height: 256, roughness: 0.16, metalness: 0.04, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_synth;
        const gA = rHex(applied.accentColor, p.neonA);
        if (matByName.mat_bar_body) matByName.mat_bar_body.color.set(p.body);
        if (matByName.mat_bar_fascia) matByName.mat_bar_fascia.color.set(p.fascia);
        if (matByName.mat_bar_top_wood) matByName.mat_bar_top_wood.color.set(p.topWood);
        if (matByName.mat_bar_chrome) matByName.mat_bar_chrome.color.set(p.trim);
        if (matByName.mat_bar_frame) matByName.mat_bar_frame.color.set(p.darkMetal);
        if (matByName.mat_neon_primary) {
            matByName.mat_neon_primary.color.set(gA);
            setDayEmissive(matByName.mat_neon_primary, gA, 0.48);
            setNightEmissive(matByName.mat_neon_primary, gA, 1.65);
        }
        if (matByName.mat_neon_secondary) {
            matByName.mat_neon_secondary.color.set(p.neonB);
            setDayEmissive(matByName.mat_neon_secondary, p.neonB, 0.42);
            setNightEmissive(matByName.mat_neon_secondary, p.neonB, 1.50);
        }
    });

    const baseGroup = markNamedPart(makeMesh(
        'bar_plinth_base',
        makeRoundedBox(L.bodyW - 0.04 * S, L.plinthH, L.bodyD - 0.04 * S, 0.012 * S, 2, smooth),
        matDarkMetal
    ));
    baseGroup.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(baseGroup);

    const lowerBodyH = L.prepH - L.prepThick - L.plinthH;
    const lowerBodyCenterY = L.plinthH + lowerBodyH * 0.5;
    const frontBayD = 0.14 * S;
    const rearBayD = 0.40 * S;
    const coreDividerD = L.bodyD - frontBayD - rearBayD;

    const coreDivider = markNamedPart(makeMesh(
        'bar_core_divider',
        makeRoundedBox(L.bodyW - 0.016 * S, lowerBodyH, coreDividerD + 0.012 * S, 0.008 * S, 1, smooth),
        matBody
    ));
    coreDivider.position.set(0, lowerBodyCenterY, L.bodyD * 0.5 - frontBayD - coreDividerD * 0.5);
    animGroup.add(coreDivider);

    const frontFascia = markNamedPart(makeMesh(
        'bar_front_fascia',
        makeRecessedPanel(L.bodyW, lowerBodyH, frontBayD, 0.055 * S, 0.068 * S, 0.010 * S, { face: '+z' }),
        matBody
    ));
    frontFascia.position.set(0, lowerBodyCenterY, L.bodyD * 0.5 - frontBayD * 0.5);
    animGroup.add(frontFascia);

    const rearCabinet = markNamedPart(makeMesh(
        'bar_rear_service_bay',
        makeRecessedPanel(L.bodyW, lowerBodyH, rearBayD, 0.055 * S, rearBayD - 0.045 * S, 0.008 * S, { face: '-z' }),
        matBody
    ));
    rearCabinet.position.set(0, lowerBodyCenterY, -L.bodyD * 0.5 + rearBayD * 0.5);
    animGroup.add(rearCabinet);

    const fasciaInnerW = L.bodyW - 0.13 * S;
    const fasciaInnerH = lowerBodyH - 0.12 * S;
    const fasciaBackZ = L.bodyD * 0.5 - 0.066 * S;
    const fasciaPanel = makeMesh(
        'bar_fascia_padded_backing',
        makeRoundedBox(fasciaInnerW, fasciaInnerH, 0.022 * S, 0.008 * S, 2, 2.3),
        matFascia
    );
    fasciaPanel.position.set(0, lowerBodyCenterY, fasciaBackZ + 0.010 * S);
    animGroup.add(fasciaPanel);

    const ribCount = Math.max(7, Math.round(widthSpan * 4.5));
    const ribSpanW = fasciaInnerW - 0.08 * S;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, fasciaInnerH - 0.03 * S, 0.024 * S, 0.009 * S, 2, 2.4));
    for (let i = 0; i < ribCount; i++) {
        const u = ribCount > 1 ? i / (ribCount - 1) - 0.5 : 0;
        const rib = makeMesh(`bar_fascia_rib_${i}`, ribGeo, matFascia);
        rib.position.set(u * ribSpanW, lowerBodyCenterY, fasciaBackZ + 0.024 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const prepTop = markNamedPart(makeMesh(
        'bar_prep_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, L.prepThick, L.bodyD + 0.024 * S, 0.014 * S, 2, smooth)),
        matDarkMetal
    ));
    prepTop.position.set(0, L.prepH - L.prepThick * 0.5, 0);
    animGroup.add(prepTop);

    const riserWall = markNamedPart(makeMesh(
        'bar_upper_riser',
        makeRoundedBox(L.bodyW - 0.02 * S, L.riserH + 0.018 * S, 0.14 * S, 0.012 * S, 2, smooth),
        matBody
    ));
    riserWall.position.set(0, L.prepH + L.riserH * 0.5 - 0.006 * S, L.bodyD * 0.5 - 0.085 * S);
    animGroup.add(riserWall);

    const barTop = markNamedPart(makeMesh(
        'bar_guest_bartop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barTopThick, L.barTopD, 0.020 * S, 2, smooth)),
        matWood
    ));
    barTop.position.set(0, L.barTopH - L.barTopThick * 0.5, L.barTopZ);
    animGroup.add(barTop);

    const barTopEdgeTrim = makeMesh(
        'bar_top_front_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.barW - 0.03 * S, 0.018 * S, 0.016 * S, 0.006 * S, 1, 2.5)),
        matMetal
    );
    barTopEdgeTrim.position.set(0, L.barTopH - L.barTopThick * 0.5, L.barTopZ + L.barTopD * 0.5 + 0.002 * S);
    animGroup.add(barTopEdgeTrim);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideTrim = makeMesh(
            `bar_side_cheek_${tag}`,
            makeRecessedPanel(0.032 * S, lowerBodyH - 0.06 * S, L.bodyD - 0.08 * S, 0.035 * S, 0.014 * S, 0.006 * S, { face: sgn > 0 ? '+x' : '-x' }),
            matBody
        );
        sideTrim.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), lowerBodyCenterY, 0);
        animGroup.add(sideTrim);

        const cornerCap = makeMesh(
            `bar_corner_bumper_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, lowerBodyH + 0.01 * S, 0.042 * S, 0.012 * S, 2, 2.5)),
            matMetal
        );
        cornerCap.position.set(sgn * (L.bodyW * 0.5 - 0.008 * S), lowerBodyCenterY, L.bodyD * 0.5 - 0.008 * S);
        animGroup.add(cornerCap);
    }

    const neonClipGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.4);
    const neonFrontZ = L.bodyD * 0.5 + 0.014 * S;
    const neonHalfW = L.bodyW * 0.5 - 0.07 * S;
    const neonTopY = L.prepH - L.prepThick - 0.055 * S;
    const neonBotY = L.plinthH + 0.065 * S;

    const frontNeonLoop = markNamedPart(makeMesh(
        'bar_neon_front_frame',
        makeTaperedTube([
            [-neonHalfW, neonBotY, neonFrontZ],
            [neonHalfW, neonBotY, neonFrontZ],
            [neonHalfW, neonTopY, neonFrontZ],
            [-neonHalfW, neonTopY, neonFrontZ],
            [-neonHalfW, neonBotY, neonFrontZ]
        ], L.rNeon, 36, 8, { closed: false, capEnds: true }),
        matNeonA,
        false
    ));
    animGroup.add(frontNeonLoop);

    const neonMidY = (neonTopY + neonBotY) * 0.5;
    const waveHalfW = neonHalfW - 0.14 * S;
    const frontNeonAccent = makeMesh(
        'bar_neon_front_accent',
        makeTaperedTube([
            [-waveHalfW, neonBotY + 0.045 * S, neonFrontZ + 0.004 * S],
            [-waveHalfW * 0.42, neonBotY + 0.045 * S, neonFrontZ + 0.004 * S],
            [0, neonMidY - 0.07 * S, neonFrontZ + 0.004 * S],
            [waveHalfW * 0.42, neonBotY + 0.045 * S, neonFrontZ + 0.004 * S],
            [waveHalfW, neonBotY + 0.045 * S, neonFrontZ + 0.004 * S]
        ], L.rNeon * 0.85, 24, 8, { capEnds: true }),
        matNeonB,
        false
    );
    animGroup.add(frontNeonAccent);

    const underLipNeon = makeMesh(
        'bar_neon_under_lip',
        makeTaperedTube([
            [-L.barW * 0.46, L.barTopH - L.barTopThick - 0.014 * S, L.barTopZ + L.barTopD * 0.5 - 0.032 * S],
            [L.barW * 0.46, L.barTopH - L.barTopThick - 0.014 * S, L.barTopZ + L.barTopD * 0.5 - 0.032 * S]
        ], L.rNeon * 0.90, 14, 8, { capEnds: true }),
        matNeonA,
        false
    );
    const toeKickNeon = makeMesh(
        'bar_neon_toekick',
        makeTaperedTube([
            [-L.bodyW * 0.45, L.plinthH - 0.016 * S, L.bodyD * 0.5 - 0.014 * S],
            [L.bodyW * 0.45, L.plinthH - 0.016 * S, L.bodyD * 0.5 - 0.014 * S]
        ], L.rNeon * 0.85, 14, 8, { capEnds: true }),
        matNeonB,
        false
    );
    animGroup.add(underLipNeon, toeKickNeon);

    for (const cx of [-neonHalfW * 0.72, 0, neonHalfW * 0.72]) {
        for (const cy of [neonBotY, neonTopY]) {
            const clip = makeMesh(`bar_neon_clip_${cx.toFixed(2)}_${cy.toFixed(2)}`, neonClipGeo, matMetal);
            clip.position.set(cx, cy, L.bodyD * 0.5 + 0.002 * S);
            animGroup.add(clip);
        }
    }
    neonClipGeo.dispose();

    const signFrame = markNamedPart(makeMesh(
        'bar_front_sign_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.036 * S, 0.010 * S, 2, 2.5)),
        matDarkMetal
    ));
    mountOnBounds(signFrame, frontFascia, '+z', -0.012 * S, [0, 0.08 * S, 0], animGroup);
    mountSurfaceDecal('bar_front_sign_decal', signFrame, matSignDecal, [L.signW * 0.90, L.signH * 0.84], {
        face: '+z', surfaceOffset: 0.0045
    });

    const railHalfW = L.bodyW * 0.5 - 0.06 * S;
    const footRail = markNamedPart(makeMesh(
        'bar_footrest_rail',
        makeTaperedTube([
            [-railHalfW, L.footRailY, L.bodyD * 0.5 - 0.04 * S],
            [-railHalfW, L.footRailY, L.footRailZ],
            [railHalfW, L.footRailY, L.footRailZ],
            [railHalfW, L.footRailY, L.bodyD * 0.5 - 0.04 * S]
        ], L.rFootRail, 28, 10, { capEnds: true }),
        matMetal
    ));
    animGroup.add(footRail);

    const footBaseGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.034 * S, 0.018 * S], [0.022 * S, 0.034 * S], [0.016 * S, L.footRailY], [0, L.footRailY]
    ], 10);
    const footSupportXs = [-railHalfW * 0.72, 0, railHalfW * 0.72];
    footSupportXs.forEach((fx, idx) => {
        const floorPost = makeMesh(`bar_footrest_post_${idx}`, footBaseGeo, matMetal);
        floorPost.position.set(fx, 0, L.footRailZ);
        animGroup.add(floorPost);
        makeStrutBetween(
            `bar_footrest_brace_${idx}`,
            [fx, L.footRailY, L.footRailZ],
            [fx, L.footRailY - 0.02 * S, L.bodyD * 0.5 - 0.04 * S],
            0.014 * S,
            matMetal,
            { parent: animGroup, embed: 0.016 * S }
        );
    });
    footBaseGeo.dispose();

    const rearShelf = makeMesh(
        'bar_interior_shelf',
        makeRoundedBox(L.bodyW - 0.13 * S, 0.024 * S, rearBayD - 0.10 * S, 0.006 * S, 1, 2.5),
        matDarkMetal
    );
    rearShelf.position.set(0, L.doorCenterY - 0.02 * S, -L.bodyD * 0.5 + rearBayD * 0.5 + 0.02 * S);
    animGroup.add(rearShelf);

    const upperDivider = makeMesh(
        'bar_interior_upper_shelf',
        makeRoundedBox(L.bodyW - 0.13 * S, 0.024 * S, rearBayD - 0.08 * S, 0.006 * S, 1, 2.5),
        matDarkMetal
    );
    upperDivider.position.set(0, L.drawerY - L.drawerH * 0.5 - 0.016 * S, -L.bodyD * 0.5 + rearBayD * 0.5 + 0.015 * S);
    animGroup.add(upperDivider);

    const bottleGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.036 * S, 0.12 * S], [0.024 * S, 0.16 * S],
        [0.013 * S, 0.19 * S], [0.014 * S, 0.235 * S], [0, 0.235 * S]
    ], 10);
    const bottleMats = [matBottleAmber, matBottleGreen, matBottleRuby, matBottleAmber, matBottleGreen];
    for (let i = 0; i < 5; i++) {
        const bx = (-0.52 + i * 0.26) * S;
        const bot = makeMesh(`bar_shelf_bottle_${i}`, bottleGeo, bottleMats[i]);
        bot.position.set(bx, L.doorCenterY - 0.008 * S, -L.bodyD * 0.5 + 0.18 * S);
        animGroup.add(bot);
    }
    bottleGeo.dispose();

    const doorW = (L.doorBayW - 0.024 * S) * 0.5;
    const doorHingeX = L.doorBayW * 0.5;
    const rearFaceZ = -L.bodyD * 0.5;
    const doorOpenRad = openAmount * (96 * Math.PI / 180);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.doorCenterY, rearFaceZ], {
        role: 'cabinet_door_left', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -doorOpenRad, 0] });
    const doorLPanel = markNamedPart(makeMesh(
        'bar_rear_door_l',
        makeRecessedPanel(doorW, L.doorH, 0.026 * S, 0.032 * S, 0.010 * S, 0.005 * S, { face: '-z' }),
        matBody
    ));
    doorLPanel.position.set(-doorW * 0.5, 0, -0.012 * S);
    const doorLHandle = makeMesh('bar_rear_door_handle_l', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.026 * S, 0.005 * S, 1, 2.5)), matMetal);
    doorLHandle.position.set(-doorW + 0.042 * S, 0.02 * S, -0.032 * S);
    doorLOff.add(doorLPanel, doorLHandle);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorHingeX, L.doorCenterY, rearFaceZ], {
        role: 'cabinet_door_right', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 110] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, doorOpenRad, 0] });
    const doorRPanel = markNamedPart(makeMesh(
        'bar_rear_door_r',
        makeRecessedPanel(doorW, L.doorH, 0.026 * S, 0.032 * S, 0.010 * S, 0.005 * S, { face: '-z' }),
        matBody
    ));
    doorRPanel.position.set(doorW * 0.5, 0, -0.012 * S);
    const doorRHandle = makeMesh('bar_rear_door_handle_r', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.026 * S, 0.005 * S, 1, 2.5)), matMetal);
    doorRHandle.position.set(doorW - 0.042 * S, 0.02 * S, -0.032 * S);
    doorROff.add(doorRPanel, doorRHandle);

    const drawerX = L.bodyW * 0.5 - L.drawerW * 0.5 - 0.10 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerX, L.drawerY, rearFaceZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'bar_speed_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matDarkMetal
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'bar_speed_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matBody
    );
    drawerFront.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh(
        'bar_speed_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5)),
        matMetal
    );
    drawerPull.position.set(0, 0, -0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const tapX = L.barW * 0.30;
    const tapZ = L.barTopZ - 0.04 * S;
    const dripTray = markNamedPart(makeMesh(
        'bar_tap_drip_tray',
        makeRecessedPanel(0.26 * S, 0.024 * S, 0.14 * S, 0.014 * S, 0.015 * S, 0.004 * S, { upAxis: '+y' }),
        matMetal
    ));
    dripTray.position.set(tapX, L.barTopH + 0.010 * S, tapZ - 0.05 * S);
    animGroup.add(dripTray);

    const towerGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.050 * S, 0.025 * S], [0.032 * S, 0.05 * S],
        [0.030 * S, 0.30 * S], [0.036 * S, 0.33 * S], [0, 0.33 * S]
    ], 12);
    const tapTower = markNamedPart(makeMesh('bar_draft_tap_tower', towerGeo, matMetal));
    tapTower.position.set(tapX, L.barTopH - 0.006 * S, tapZ + 0.04 * S);
    animGroup.add(tapTower);
    towerGeo.dispose();

    const tapHead = makeMesh('bar_draft_tap_head', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.068 * S, 0.016 * S, 2, 2.5)), matMetal);
    tapHead.position.set(tapX, L.barTopH + 0.32 * S, tapZ + 0.03 * S);
    animGroup.add(tapHead);

    const handleGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.011 * S, 0.08 * S], [0.016 * S, 0.13 * S], [0.012 * S, 0.15 * S], [0, 0.15 * S]
    ], 8);
    for (const tx of [-0.048 * S, 0.048 * S]) {
        const nozzle = makeMesh(`bar_tap_nozzle_${tx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.020 * S, 0.034 * S, 0.022 * S, 0.006 * S, 1, 2.4), matDarkMetal);
        nozzle.position.set(tapX + tx, L.barTopH + 0.29 * S, tapZ - 0.012 * S);
        const handle = makeMesh(`bar_tap_handle_${tx > 0 ? 'l' : 'r'}`, handleGeo, tx > 0 ? matNeonA : matNeonB);
        handle.position.set(tapX + tx, L.barTopH + 0.345 * S, tapZ + 0.01 * S);
        handle.rotation.x = -0.18;
        animGroup.add(nozzle, handle);
    }
    handleGeo.dispose();

    const rubberMat = makeMesh('bar_service_mat', makeRoundedBox(0.46 * S, 0.012 * S, 0.22 * S, 0.005 * S, 1, 2.5), matRubber);
    rubberMat.position.set(-L.barW * 0.04, L.barTopH + 0.005 * S, L.barTopZ);
    animGroup.add(rubberMat);

    const shakerGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.044 * S, 0.13 * S], [0.038 * S, 0.175 * S],
        [0.022 * S, 0.195 * S], [0.020 * S, 0.22 * S], [0, 0.22 * S]
    ], 12);
    const shaker = markNamedPart(makeMesh('bar_cocktail_shaker', shakerGeo, matMetal));
    shaker.position.set(-L.barW * 0.12, L.barTopH + 0.008 * S, L.barTopZ - 0.02 * S);
    animGroup.add(shaker);
    shakerGeo.dispose();

    const posX = -L.barW * 0.30;
    const posZ = -0.10 * S;
    const posBase = makeMesh('bar_pos_stand', makeRoundedBox(0.14 * S, 0.024 * S, 0.14 * S, 0.008 * S, 2, 2.5), matDarkMetal);
    posBase.position.set(posX, L.prepH + 0.010 * S, posZ);
    const posNeck = makeMesh('bar_pos_neck', makeRoundedBox(0.056 * S, 0.11 * S, 0.048 * S, 0.010 * S, 1, 2.4), matDarkMetal);
    posNeck.position.set(posX, L.prepH + 0.07 * S, posZ + 0.01 * S);
    const posBody = markNamedPart(makeMesh('bar_pos_terminal', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.17 * S, 0.032 * S, 0.010 * S, 2, 2.5)), matDarkMetal));
    posBody.position.set(posX, L.prepH + 0.16 * S, posZ);
    posBody.rotation.set(0.32, Math.PI, 0);
    animGroup.add(posBase, posNeck, posBody);
    mountSurfaceDecal('bar_pos_screen', posBody, matPosScreen, [0.205 * S, 0.14 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    let canopyColliderNodes = [];
    if (hasNeonCanopy) {
        const upX = L.barW * 0.44;
        const upZ = L.barTopZ;
        const headerY = L.canopyH;
        const flangeGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.042 * S, 0.018 * S], [0.028 * S, 0.035 * S], [0, 0.035 * S]], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const flange = makeMesh(`bar_canopy_flange_${tag}`, flangeGeo, matMetal);
            flange.position.set(sgn * upX, L.barTopH - 0.004 * S, upZ);
            animGroup.add(flange);

            const upright = markNamedPart(makeMesh(
                `bar_canopy_upright_${tag}`,
                makeTaperedTube([
                    [sgn * upX, L.barTopH - 0.018 * S, upZ],
                    [sgn * upX, headerY - 0.08 * S, upZ],
                    [sgn * (upX - 0.08 * S), headerY, upZ]
                ], L.rUpright, 16, 10, { capEnds: true }),
                matDarkMetal
            ));
            animGroup.add(upright);
            canopyColliderNodes.push(upright);
        }
        flangeGeo.dispose();

        const canopyHeader = markNamedPart(makeMesh(
            'bar_canopy_header',
            bakeConvexEdgeHighlight(makeRoundedBox(L.barW * 0.90, 0.095 * S, 0.28 * S, 0.018 * S, 2, smooth)),
            matDarkMetal
        ));
        canopyHeader.position.set(0, headerY, upZ);
        animGroup.add(canopyHeader);
        canopyColliderNodes.push(canopyHeader);

        const canopyNeonFront = markNamedPart(makeMesh(
            'bar_canopy_neon_front',
            makeTaperedTube([
                [-L.barW * 0.42, headerY, upZ + 0.152 * S],
                [L.barW * 0.42, headerY, upZ + 0.152 * S]
            ], L.rNeon * 1.10, 16, 8, { capEnds: true }),
            matNeonA,
            false
        ));
        const canopyNeonRear = makeMesh(
            'bar_canopy_neon_rear',
            makeTaperedTube([
                [-L.barW * 0.42, headerY, upZ - 0.152 * S],
                [L.barW * 0.42, headerY, upZ - 0.152 * S]
            ], L.rNeon * 0.95, 16, 8, { capEnds: true }),
            matNeonB,
            false
        );
        animGroup.add(canopyNeonFront, canopyNeonRear);

        const stemGlassGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.030 * S, 0.008 * S], [0.006 * S, 0.014 * S],
            [0.006 * S, 0.085 * S], [0.044 * S, 0.135 * S], [0.038 * S, 0.135 * S], [0, 0.092 * S]
        ], 10);
        const rackCount = Math.max(4, Math.round(widthSpan * 2.5));
        const rackSpan = L.barW * 0.68;
        for (let i = 0; i < rackCount; i++) {
            const u = rackCount > 1 ? i / (rackCount - 1) - 0.5 : 0;
            const gx = u * rackSpan;
            const rail = makeMesh(`bar_glass_rail_${i}`, makeRoundedBox(0.016 * S, 0.014 * S, 0.22 * S, 0.004 * S, 1, 2.4), matMetal);
            rail.position.set(gx, headerY - 0.056 * S, upZ);
            const glass = makeMesh(`bar_hanging_glass_${i}`, stemGlassGeo, matGlass, false);
            glass.position.set(gx, headerY - 0.064 * S, upZ);
            glass.rotation.x = Math.PI;
            animGroup.add(rail, glass);
        }
        stemGlassGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.prepH, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.barTopH, L.barTopZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.barW * 0.14, L.barTopH, L.barTopZ + 0.06 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [-L.barW * 0.26, L.barTopH, L.barTopZ + 0.06 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([baseGroup, frontFascia, rearCabinet, prepTop], { name: 'col_bar_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([riserWall, barTop], { name: 'col_bar_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (canopyColliderNodes.length > 0) {
        addAutoCollider(canopyColliderNodes, { name: 'col_bar_canopy', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}