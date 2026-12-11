// Asset: wafer_block_tower | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Layered crispy wafer block tower with piped frosting mortar, recessed biscuit portal,
// waffle-cone spire or frosted battlements, and asymmetric caramel watch-balcony.

export const meta = {
    id: 'wafer_block_tower',
    name: 'Wafer Block Tower',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tower', 'wafer', 'candy', 'fairytale', 'dessert', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanilla_caramel', options: ['vanilla_caramel', 'strawberry_cream', 'matcha_choco'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tiers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'waffle_cone', options: ['waffle_cone', 'frosted_battlement'] },
        hasSideBalconyAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Vanilla Caramel Spire', values: { colorway: 'vanilla_caramel', accentColor: '', tiers: 3, footprintWidth: 2.6, roofStyle: 'waffle_cone', hasSideBalconyAndBanner: true, nightMode: false } },
        compact_min: { label: 'Biscuit Watchpost', values: { colorway: 'vanilla_caramel', accentColor: '', tiers: 2, footprintWidth: 2.2, roofStyle: 'frosted_battlement', hasSideBalconyAndBanner: false, nightMode: false } },
        grand_max: { label: 'Grand Berry Keep', values: { colorway: 'strawberry_cream', accentColor: '', tiers: 4, footprintWidth: 3.0, roofStyle: 'waffle_cone', hasSideBalconyAndBanner: true, nightMode: false } },
        night_or_state: { label: 'Lantern Matcha Tower', values: { colorway: 'matcha_choco', accentColor: '#FF9E2C', tiers: 3, footprintWidth: 2.8, roofStyle: 'waffle_cone', hasSideBalconyAndBanner: true, nightMode: true } },
        alt_silhouette: { label: 'Frosted Citadels', values: { colorway: 'strawberry_cream', accentColor: '#FF5C8A', tiers: 3, footprintWidth: 2.6, roofStyle: 'frosted_battlement', hasSideBalconyAndBanner: false, nightMode: false } }
    },
    relatedAssets: ['gingerbread_guard_house', 'peppermint_lamp_post', 'macaron_garden_arch', 'sugar_crystal_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeBonePivot, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanilla_caramel', 'strawberry_cream', 'matcha_choco'], 'vanilla_caramel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tiers = clampInt(options.tiers, 2, 4, 3);
    const footprintWidth = clamp(options.footprintWidth, 2.2, 3.0, 2.6);
    const roofStyle = pick(options.roofStyle, ['waffle_cone', 'frosted_battlement'], 'waffle_cone');
    const hasSideBalconyAndBanner = options.hasSideBalconyAndBanner !== undefined ? Boolean(options.hasSideBalconyAndBanner) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tiers, footprintWidth, roofStyle, hasSideBalconyAndBanner, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanilla_caramel: {
            wafer: '#E4B77A', waferDark: '#7C4B2A', cream: '#FFF6E5',
            plinth: '#C89258', glaze: '#D97B34', cherry: '#D6384B',
            gumdropA: '#FF6B8B', gumdropB: '#5BC8AF', glow: '#FF9E2C'
        },
        strawberry_cream: {
            wafer: '#E8B89A', waferDark: '#7A3E3E', cream: '#FFF0F3',
            plinth: '#C98A7A', glaze: '#E85D75', cherry: '#C92A47',
            gumdropA: '#FFB347', gumdropB: '#FF7EA5', glow: '#FFAE42'
        },
        matcha_choco: {
            wafer: '#B8C97E', waferDark: '#4D3324', cream: '#F5F7E8',
            plinth: '#7C624A', glaze: '#5A8F52', cherry: '#E04F5F',
            gumdropA: '#F4C95D', gumdropB: '#7AD1A6', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vanilla_caramel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 1.24;
    const mortarH = 0.14;
    const plinthH = 0.28;
    const icingCapH = 0.10;
    const baseTopY = plinthH + icingCapH - 0.02;
    const towerTotalH = tiers * (tierH + mortarH);
    const crownY = baseTopY + towerTotalH;
    const topTierW = footprintWidth * Math.pow(0.91, tiers - 1);

    const L = strictLayout({
        tiers,
        plinthW: footprintWidth + 1.16,
        plinthD: footprintWidth + 1.16,
        plinthH,
        icingCapW: footprintWidth + 0.94,
        icingCapD: footprintWidth + 0.94,
        icingCapH,
        baseTopY,
        baseW: footprintWidth,
        baseD: footprintWidth,
        tierH,
        mortarH,
        towerTotalH,
        crownY,
        topTierW,
        parapetW: topTierW + 0.34,
        parapetH: 0.24,
        coneH: 1.85,
        rConeBase: topTierW * 0.56,
        rCherry: 0.22
    });

    const matWafer = makeMat('mat_wafer_biscuit', 'primary_surface', {
        color: pal.wafer, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket', weathering: roleProfile.weatheringPreset
    });
    const matChoco = makeMat('mat_wafer_choco', 'wood_natural', {
        color: pal.waferDark, roughness: 0.66, metalness: 0.04, microKind: 'cork'
    });
    const matCream = makeMat('mat_frosting_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.42, metalness: 0.02
    });
    const matPlinth = makeMat('mat_plinth_cookie', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02
    });
    const matGlaze = makeMat('mat_caramel_glaze', 'cloth_accent', {
        color: pal.glaze, roughness: 0.34, metalness: 0.06, clearcoat: 0.42, clearcoatRoughness: 0.25
    });
    const matCherry = makeMat('mat_candy_cherry', 'secondary_trim', {
        color: pal.cherry, roughness: 0.14, metalness: 0.08, clearcoat: 0.72, clearcoatRoughness: 0.12
    });
    const matGumA = makeMat('mat_gumdrop_a', 'organic_skin', {
        color: pal.gumdropA, roughness: 0.36, metalness: 0.04
    });
    const matGumB = makeMat('mat_gumdrop_b', 'organic_skin', {
        color: pal.gumdropB, roughness: 0.36, metalness: 0.04
    });
    const matBrass = makeMat('mat_sugar_brass', 'metal_hardware', {
        color: '#D8A84E', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_sugar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanilla_caramel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wafer_biscuit) matByName.mat_wafer_biscuit.color.set(p.wafer);
        if (matByName.mat_wafer_choco) matByName.mat_wafer_choco.color.set(p.waferDark);
        if (matByName.mat_frosting_cream) matByName.mat_frosting_cream.color.set(p.cream);
        if (matByName.mat_plinth_cookie) matByName.mat_plinth_cookie.color.set(p.plinth);
        if (matByName.mat_caramel_glaze) matByName.mat_caramel_glaze.color.set(p.glaze);
        if (matByName.mat_candy_cherry) matByName.mat_candy_cherry.color.set(p.cherry);
        if (matByName.mat_gumdrop_a) matByName.mat_gumdrop_a.color.set(p.gumdropA);
        if (matByName.mat_gumdrop_b) matByName.mat_gumdrop_b.color.set(p.gumdropB);
        if (matByName.mat_sugar_glow) {
            matByName.mat_sugar_glow.color.set(g);
            setDayEmissive(matByName.mat_sugar_glow, g, 0.24);
            setNightEmissive(matByName.mat_sugar_glow, g, 1.50);
        }
    });

    // 1. Stepped Biscuit & Frosting Miniature Plinth
    const plinthSlab = markNamedPart(makeMesh(
        'wafer_plinth_cookie',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10, 2, 2.45),
        matPlinth
    ));
    plinthSlab.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthSlab);

    const frostingCap = markNamedPart(makeMesh(
        'wafer_plinth_frosting',
        makeRoundedBox(L.icingCapW, L.icingCapH, L.icingCapD, 0.04, 2, 2.50),
        matCream
    ));
    frostingCap.position.set(0, L.plinthH + L.icingCapH * 0.5 - 0.015, 0);
    animGroup.add(frostingCap);

    // Front stepping wafer & clamped gumdrop bushes
    const stepD = 0.42;
    const maxPropZ = L.plinthD * 0.5 - stepD * 0.5 - 0.08;
    const frontStepZ = Math.min(L.baseD * 0.5 + 0.26, maxPropZ);
    const frontStep = makeMesh('wafer_front_step', bakeConvexEdgeHighlight(makeRoundedBox(1.04, 0.11, stepD, 0.03, 1, 2.5)), matWafer);
    frontStep.position.set(0, L.plinthH + L.icingCapH + 0.025, frontStepZ);
    animGroup.add(frontStep);

    const gumGeo = makeSmoothBlob(0.22, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.15, scaleY: 0.86, scaleZ: 1.15 });
    const clampBoundX = L.plinthW * 0.5 - 0.30;
    const clampBoundZ = L.plinthD * 0.5 - 0.30;
    const gumSpots = [
        [1, clampBoundX * 0.88, clampBoundZ * 0.84, matGumA, 1.05],
        [2, -clampBoundX * 0.88, clampBoundZ * 0.82, matGumB, 0.96],
        [3, -clampBoundX * 0.86, -clampBoundZ * 0.86, matGumA, 1.02],
        [4, clampBoundX * 0.85, -clampBoundZ * 0.84, matGumB, 0.92]
    ];
    for (const [gi, gx, gz, gMat, gSc] of gumSpots) {
        const gd = makeMesh(`plinth_gumdrop_${gi}`, gumGeo, gMat);
        gd.scale.setScalar(gSc);
        gd.position.set(gx, L.plinthH + L.icingCapH + 0.10 * gSc, gz);
        gd.rotation.y = rand() * Math.PI * 2;
        animGroup.add(gd);
    }
    gumGeo.dispose();

    // 2. Layered Wafer Block Tower Tiers (Alternating Criss-Cross Wafer Courses + Piped Cream Mortar)
    const tierInfo = [];
    for (let t = 0; t < L.tiers; t++) {
        const w = L.baseW * Math.pow(0.91, t);
        const d = L.baseD * Math.pow(0.91, t);
        const yBot = L.baseTopY + t * (L.tierH + L.mortarH);
        const yMid = yBot + L.tierH * 0.5;
        tierInfo.push({ t, w, d, yBot, yMid });

        // Core tapered wafer shaft
        const shaft = markNamedPart(makeMesh(
            `wafer_tier_shaft_${t + 1}`,
            makeRoundedBox(w, L.tierH, d, 0.07, 2, 2.45, 0.95),
            matWafer
        ));
        shaft.position.set(0, yMid, 0);
        animGroup.add(shaft);

        // 4 interlocking chunky wafer block courses protruding slightly on corners (alternating X/Z per tier)
        const blockLong = w * 0.44;
        const blockThick = 0.24;
        const blockH = L.tierH * 0.36;
        const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(blockLong, blockH, blockThick, 0.035, 1, 2.55));
        const rotAlt = (t % 2 === 1) ? Math.PI * 0.5 : 0;
        const cornerOff = w * 0.5 - blockThick * 0.32;
        const spanOff = w * 0.27;
        for (const [qi, sx, sz, rowY] of [
            [1, 1, 1, yBot + L.tierH * 0.24],
            [2, -1, 1, yBot + L.tierH * 0.72],
            [3, 1, -1, yBot + L.tierH * 0.72],
            [4, -1, -1, yBot + L.tierH * 0.24]
        ]) {
            const qb = makeMesh(`wafer_block_t${t + 1}_${qi}`, quoinGeo, (qi + t) % 2 === 0 ? matChoco : matWafer);
            if (rotAlt === 0) {
                qb.position.set(sx * spanOff, rowY, sz * cornerOff);
            } else {
                qb.position.set(sx * cornerOff, rowY, sz * spanOff);
                qb.rotation.y = rotAlt;
            }
            qb.rotation.z = (rand() - 0.5) * 0.035;
            animGroup.add(qb);
        }
        quoinGeo.dispose();

        // Thick piped cream filling mortar band between tiers
        const mortarW = w + 0.14;
        const mortarD = d + 0.14;
        const mortar = makeMesh(
            `wafer_cream_mortar_${t + 1}`,
            makeRoundedBox(mortarW, L.mortarH + 0.03, mortarD, 0.055, 2, 2.55),
            matCream
        );
        mortar.position.set(0, yBot + L.tierH + L.mortarH * 0.5 - 0.01, 0);
        animGroup.add(mortar);
    }

    // 3. Recessed Biscuit Portal Doorway (+Z Front) + Candy Awning + 512px Waffle Crest Decal
    const t0 = tierInfo[0];
    const doorW = 0.96;
    const doorH = 1.14;
    const doorD = 0.24;
    const doorBotY = t0.yBot + 0.01;
    const wallAtDoorZ = t0.d * 0.5 * (1 - 0.05 * (0.01 / L.tierH));

    const doorFrame = markNamedPart(makeMesh(
        'wafer_portal_frame',
        makeRecessedPanel(doorW, doorH, doorD, 0.11, 0.18, 0.022),
        matChoco
    ));
    doorFrame.position.set(0, doorBotY + doorH * 0.5, wallAtDoorZ + doorD * 0.5 - 0.03);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('wafer_portal_leaf', makeRoundedBox(doorW - 0.24, doorH - 0.22, 0.05, 0.015, 1, 2.5), matGlaze);
    doorLeaf.position.set(0, doorBotY + doorH * 0.5, wallAtDoorZ + 0.015);
    animGroup.add(doorLeaf);

    const rKnob = 0.045;
    const doorKnob = makeMesh('wafer_portal_knob', makeSmoothBlob(rKnob, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(0.24, doorBotY + doorH * 0.46, wallAtDoorZ + 0.06);
    animGroup.add(doorKnob);

    const awningY = doorBotY + doorH + 0.14;
    const awning = markNamedPart(makeMesh('wafer_portal_awning', makeRoundedBox(1.36, 0.11, 0.56, 0.035, 2, 2.45), matGlaze));
    awning.position.set(0, awningY, wallAtDoorZ + 0.34);
    awning.rotation.x = 0.26;
    animGroup.add(awning);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `awning_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.52, doorBotY + doorH * 0.72, wallAtDoorZ - 0.02],
            [sgn * 0.52, awningY - 0.06, wallAtDoorZ + 0.54],
            0.036, matCream, { parent: animGroup, embed: 0.025 }
        );
    }

    // 512px Waffle-Crest Canvas Decal on Front Portal Lintel
    const crestMat = makeCanvasDecal('mat_wafer_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fillStyle = pal.waferDark;
        ctx2d.fill();
        ctx2d.lineWidth = 18;
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.stroke();
        // Waffle grid inside crest
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r - 22, 0, Math.PI * 2);
        ctx2d.clip();
        ctx2d.fillStyle = pal.wafer;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.glaze;
        ctx2d.lineWidth = 12;
        for (let i = -4; i <= 4; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx + i * 56, cy - r);
            ctx2d.lineTo(cx + i * 56, cy + r);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(cx - r, cy + i * 56);
            ctx2d.lineTo(cx + r, cy + i * 56);
            ctx2d.stroke();
        }
        ctx2d.restore();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('W', cx, cy + 4, w * 0.45);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.16 });

    const crestPlaque = makeMesh('wafer_crest_plaque', makeRoundedBox(0.50, 0.50, 0.10, 0.04, 1, 2.5), matChoco);
    crestPlaque.position.set(0, awningY + 0.32, wallAtDoorZ + 0.02);
    animGroup.add(crestPlaque);
    mountSurfaceDecal('wafer_crest_emblem', crestPlaque, crestMat, [0.42, 0.42], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Recessed Sugar-Lantern Windows on Upper Tier (All 4 Faces for 360° & Back-3/4 Polish)
    const winTier = tierInfo[L.tiers - 1];
    const winFrameGeo = makeRecessedPanel(0.62, 0.68, 0.16, 0.075, 0.10, 0.015);
    const winGlassGeo = makeRoundedBox(0.44, 0.50, 0.035, 0.01, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.74, 0.08, 0.22, 0.02, 1, 2.5);
    const winY = winTier.yMid + 0.04;
    const taperWin = 1 - 0.05 * ((winY - winTier.yBot) / L.tierH);
    const winOff = winTier.w * 0.5 * taperWin + 0.04;
    const slopeTilt = -Math.atan2(winTier.w * 0.5 * 0.05, L.tierH);

    for (const [wi, wx, wz, ry] of [
        [1, 0, winOff, 0],
        [2, 0, -winOff, Math.PI],
        [3, winOff, 0, Math.PI * 0.5],
        [4, -winOff, 0, -Math.PI * 0.5]
    ]) {
        const wf = makeMesh(`wafer_win_frame_${wi}`, winFrameGeo, matChoco);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(slopeTilt);
        const wg = makeMesh(`wafer_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.025, winY, wz + Math.cos(ry) * 0.025);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(slopeTilt);
        const ws = makeMesh(`wafer_win_sill_${wi}`, winSillGeo, matCream);
        ws.position.set(wx + Math.sin(ry) * 0.05, winY - 0.35, wz + Math.cos(ry) * 0.05);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    // Rear ground-level stacked chocolate crate for back-3/4 storytelling (clamped to plinth)
    const rearCrate = makeMesh('rear_choco_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.42, 0.44, 0.03, 1, 2.5)), matChoco);
    rearCrate.position.set(0.32, L.plinthH + L.icingCapH + 0.19, -Math.min(L.baseD * 0.5 + 0.25, L.plinthD * 0.5 - 0.30));
    rearCrate.rotation.y = 0.12;
    animGroup.add(rearCrate);

    // 5. Crowning Parapet Cornice + Roof Style ('waffle_cone' | 'frosted_battlement')
    const parapetDeck = markNamedPart(makeMesh(
        'wafer_parapet_cornice',
        makeRoundedBox(L.parapetW, L.parapetH, L.parapetW, 0.06, 2, 2.5),
        matCream
    ));
    parapetDeck.position.set(0, L.crownY + L.parapetH * 0.5 - 0.02, 0);
    animGroup.add(parapetDeck);

    const roofStartY = L.crownY + L.parapetH - 0.03;
    let roofPeakY = roofStartY;

    if (roofStyle === 'waffle_cone') {
        const conePts = [
            [0, 0],
            [L.rConeBase * 1.04, 0],
            [L.rConeBase * 0.96, L.coneH * 0.16],
            [L.rConeBase * 0.72, L.coneH * 0.48],
            [L.rConeBase * 0.40, L.coneH * 0.78],
            [L.rConeBase * 0.14, L.coneH * 0.96],
            [0, L.coneH]
        ];
        const coneGeo = makeLatheProfile(conePts, 12, null, 28);
        const coneMesh = markNamedPart(makeMesh('wafer_cone_spire', coneGeo, matWafer));
        coneMesh.position.set(0, roofStartY, 0);
        animGroup.add(coneMesh);

        // Caramel glaze drip collar around cone base
        const dripPts = [
            [0, 0],
            [L.rConeBase * 1.10, 0],
            [L.rConeBase * 1.06, 0.14],
            [L.rConeBase * 0.94, 0.26],
            [0, 0.26]
        ];
        const dripCollar = makeMesh('cone_caramel_collar', makeLatheProfile(dripPts, 12, null, 35), matGlaze);
        dripCollar.position.set(0, roofStartY - 0.02, 0);
        animGroup.add(dripCollar);

        // 4 corner whipped-cream rosettes on parapet corners
        const rosGeo = makeSmoothBlob(0.18, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 0.9, scaleZ: 1.0 });
        const rosOff = L.parapetW * 0.42;
        for (const [ri, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const ros = makeMesh(`parapet_rosette_${ri}`, rosGeo, matCream);
            ros.position.set(sx * rosOff, roofStartY + 0.11, sz * rosOff);
            animGroup.add(ros);
        }
        rosGeo.dispose();

        // Maraschino cherry finial + golden stem
        const cherry = markNamedPart(makeMesh('spire_cherry_finial', makeSmoothBlob(L.rCherry, { wSeg: 10, hSeg: 8, amp: 0.04 }), matCherry));
        cherry.position.set(0, roofStartY + L.coneH + L.rCherry * 0.65, 0);
        animGroup.add(cherry);

        makeStrutBetween(
            'cherry_gold_stem',
            [0, roofStartY + L.coneH + L.rCherry * 1.2, 0],
            [0.09, roofStartY + L.coneH + L.rCherry * 2.35, 0.05],
            0.024, matBrass, { parent: animGroup, embed: 0.025 }
        );
        roofPeakY = roofStartY + L.coneH + L.rCherry * 2.35;
    } else {
        // Frosted Battlements: 8 chunky wafer merlons + central sugar-lantern cupola
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.42, 0.24, 0.035, 1, 2.5));
        const mEdge = L.parapetW * 0.5 - 0.14;
        const mSpan = L.parapetW * 0.28;
        const merlonCoords = [
            [1, -mSpan, mEdge, 0], [2, mSpan, mEdge, 0],
            [3, -mSpan, -mEdge, 0], [4, mSpan, -mEdge, 0],
            [5, mEdge, -mSpan, Math.PI * 0.5], [6, mEdge, mSpan, Math.PI * 0.5],
            [7, -mEdge, -mSpan, Math.PI * 0.5], [8, -mEdge, mSpan, Math.PI * 0.5]
        ];
        for (const [mi, mx, mz, ry] of merlonCoords) {
            const merl = makeMesh(`wafer_merlon_${mi}`, merlonGeo, mi % 2 === 0 ? matChoco : matWafer);
            merl.position.set(mx, roofStartY + 0.19, mz);
            merl.rotation.y = ry;
            animGroup.add(merl);
        }
        merlonGeo.dispose();

        const cupolaBase = makeMesh('cupola_base', makeRoundedBox(0.92, 0.22, 0.92, 0.04, 2, 2.5), matChoco);
        cupolaBase.position.set(0, roofStartY + 0.09, 0);
        animGroup.add(cupolaBase);

        const cupolaGlow = markNamedPart(makeMesh('cupola_lantern_core', makeRoundedBox(0.60, 0.58, 0.60, 0.05, 2, 2.5), matGlow, false));
        cupolaGlow.position.set(0, roofStartY + 0.46, 0);
        animGroup.add(cupolaGlow);

        const cupolaCap = markNamedPart(makeMesh('cupola_glaze_cap', makeRoundedBox(0.98, 0.22, 0.98, 0.05, 2, 2.45, 0.72), matGlaze));
        cupolaCap.position.set(0, roofStartY + 0.82, 0);
        animGroup.add(cupolaCap);

        const cupolaCherry = makeMesh('cupola_cherry_orb', makeSmoothBlob(0.18, { wSeg: 10, hSeg: 8, amp: 0.03 }), matCherry);
        cupolaCherry.position.set(0, roofStartY + 1.04, 0);
        animGroup.add(cupolaCherry);
        roofPeakY = roofStartY + 1.22;
    }

    // 6. Hero Asymmetric Accents (Side Watch-Balcony + Hanging Sugar Lantern + Skinned Caramel Banner + Caramel Chimney)
    if (hasSideBalconyAndBanner) {
        const midTier = tierInfo[Math.min(1, L.tiers - 1)];
        const balcY = midTier.yBot + 0.06;
        const balcX = midTier.w * 0.5 + 0.34;
        const balcW = 0.74;
        const balcD = 1.08;

        const balcDeck = markNamedPart(makeMesh('side_wafer_balcony', makeRoundedBox(balcW, 0.12, balcD, 0.03, 2, 2.5), matChoco));
        balcDeck.position.set(balcX, balcY, 0);
        animGroup.add(balcDeck);

        // Twin diagonal struts supporting balcony
        for (const sz of [-0.36, 0.36]) {
            makeStrutBetween(
                `balcony_brace_${sz > 0 ? 'f' : 'b'}`,
                [midTier.w * 0.5 - 0.04, balcY - 0.56, sz],
                [balcX + balcW * 0.34, balcY - 0.04, sz],
                0.042, matChoco, { parent: animGroup, embed: 0.03 }
            );
        }

        // Balcony railing + vertical balusters (zero floating rails)
        const railH = 0.38;
        const railOuterX = balcX + balcW * 0.5 - 0.06;
        const topRailF = makeMesh('balcony_rail_front', makeRoundedBox(0.06, 0.06, balcD - 0.08, 0.015, 1, 2.5), matCream);
        topRailF.position.set(railOuterX, balcY + railH, 0);
        animGroup.add(topRailF);

        for (const bz of [-0.42, -0.14, 0.14, 0.42]) {
            makeStrutBetween(
                `balcony_baluster_${bz > 0 ? 'p' : 'n'}${Math.round(Math.abs(bz) * 100)}`,
                [railOuterX, balcY + 0.03, bz],
                [railOuterX, balcY + railH, bz],
                0.026, matCream, { parent: animGroup, embed: 0.02 }
            );
        }

        // Hanging Sugar Lantern bridged to bracket by twin brass chains
        const brkY = balcY + 0.96;
        const lanX = balcX + 0.24;
        const lanZ = balcD * 0.36;
        makeStrutBetween('lantern_bracket_arm', [midTier.w * 0.5 - 0.03, brkY, lanZ], [lanX + 0.10, brkY, lanZ], 0.026, matBrass, { parent: animGroup, embed: 0.025 });
        for (const dx of [-0.045, 0.045]) {
            makeStrutBetween(`lantern_chain_${dx > 0 ? 'o' : 'i'}`, [lanX + dx, brkY, lanZ], [lanX + dx, brkY - 0.22, lanZ], 0.010, matBrass, { parent: animGroup, embed: 0.015 });
        }
        const lanternBody = markNamedPart(makeMesh('hanging_sugar_lantern', makeRoundedBox(0.18, 0.24, 0.18, 0.03, 1, 2.5), matGlow, false));
        lanternBody.position.set(lanX, brkY - 0.34, lanZ);
        const lanternCap = makeMesh('hanging_lantern_cap', makeRoundedBox(0.24, 0.07, 0.24, 0.02, 1, 2.5), matBrass);
        lanternCap.position.set(lanX, brkY - 0.21, lanZ);
        animGroup.add(lanternBody, lanternCap);

        // Opposite side (-X) Caramel Chimney + Whipped Cream Steam Puff
        const chimX = -(L.topTierW * 0.5 + 0.18);
        const chimZ = -L.topTierW * 0.22;
        const chimH = L.towerTotalH * 0.68;
        const chimBotY = L.baseTopY + L.towerTotalH * 0.34;
        const chimney = markNamedPart(makeMesh('caramel_side_chimney', makeRoundedBox(0.36, chimH, 0.36, 0.04, 1, 2.5, 0.88), matChoco));
        chimney.position.set(chimX, chimBotY + chimH * 0.5, chimZ);
        const chimRim = makeMesh('caramel_chimney_rim', makeRoundedBox(0.46, 0.12, 0.46, 0.03, 1, 2.5), matCream);
        chimRim.position.set(chimX, chimBotY + chimH + 0.04, chimZ);
        const steamPuff = makeMesh('chimney_cream_puff', makeSmoothBlob(0.20, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.0 }), matCream);
        steamPuff.position.set(chimX - 0.04, chimBotY + chimH + 0.22, chimZ);
        animGroup.add(chimney, chimRim, steamPuff);

        // Skinned Caramel Banner on -X Upper Parapet Pole
        const poleX = -(L.parapetW * 0.5 + 0.04);
        const poleY = L.crownY + 0.22;
        const poleZ = L.parapetW * 0.24;
        makeStrutBetween('banner_candy_pole', [poleX + 0.20, poleY - 0.20, poleZ], [poleX - 0.58, poleY + 0.16, poleZ], 0.028, matBrass, { parent: animGroup, embed: 0.03 });

        const flagPivot = makeBonePivot('flag_pivot', animGroup, [poleX - 0.28, poleY + 0.04, poleZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 15], y: [-30, 30], z: [-15, 15] }
        });
        const bannerGeo = makeSubdividedSheet(0.46, 0.78, 0.025, {
            segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.42, curveZ: 0.06, pleatAmp: 0.016, pleatCount: 2, centered: false
        });
        bannerGeo.translate(0, -0.78, 0);
        const bannerRig = bindAutoSkinByAxis('wafer_caramel_banner', bannerGeo, matGlaze, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
        });
        markNamedPart(bannerRig.mesh);
    }

    // 7. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.icingCapH, frontStepZ + 0.24], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofPeakY + 0.04, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [0, winY - 0.30, winOff + 0.12], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthSlab, { name: 'col_wafer_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_wafer_tower_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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