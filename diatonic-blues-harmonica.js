// Asset: diatonic_blues_harmonica | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: 10-hole diatonic blues harmonica with sculpted hollow cover plates, graduated brass reeds, pearwood comb & optional velvet showcase cradle.
export const meta = {
    id: 'diatonic_blues_harmonica',
    name: 'Diatonic Blues Harmonica',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument'],
    sceneTags: ['harmonica', 'blues', 'music', 'instrument', 'artisan', 'wood', 'brass', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_pearwood', options: ['vintage_pearwood', 'midnight_ebony', 'golden_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        combThickness: { type: 'number', group: 'proportion', default: 0.088, min: 0.072, max: 0.112, step: 0.008 },
        coverStyle: { type: 'select', group: 'structure', default: 'vented_classic', options: ['vented_classic', 'open_blues', 'full_shell'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vintage Pearwood Classic', values: { colorway: 'vintage_pearwood', accentColor: '', combThickness: 0.088, coverStyle: 'vented_classic', hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Ebony Pocket', values: { colorway: 'midnight_ebony', accentColor: '', combThickness: 0.072, coverStyle: 'full_shell', hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Golden Blues', values: { colorway: 'golden_brass', accentColor: '', combThickness: 0.112, coverStyle: 'open_blues', hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Stage Showcase', values: { colorway: 'midnight_ebony', accentColor: '#FF9E2C', combThickness: 0.096, coverStyle: 'vented_classic', hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Back Studio Blues', values: { colorway: 'vintage_pearwood', accentColor: '#FFB84D', combThickness: 0.088, coverStyle: 'open_blues', hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['vintage_bullet_microphone', 'leather_harmonica_case', 'blues_tube_amp_mini', 'brass_guitar_slide'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_pearwood', 'midnight_ebony', 'golden_brass'], 'vintage_pearwood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const combThickness = clamp(options.combThickness, 0.072, 0.112, 0.088);
    const coverStyle = pick(options.coverStyle, ['vented_classic', 'open_blues', 'full_shell'], 'vented_classic');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, combThickness, coverStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        vintage_pearwood: { cover: '#C8D2DC', reed: '#D4A24C', comb: '#9C5A34', plinth: '#5A3924', velvet: '#6E232E', glow: '#FF9E2C', ink: '#1E242D' },
        midnight_ebony: { cover: '#6E7886', reed: '#DFB256', comb: '#2A2F38', plinth: '#232832', velvet: '#244A82', glow: '#00E5FF', ink: '#E6EEF8' },
        golden_brass: { cover: '#D8A84E', reed: '#B8C4D0', comb: '#B8814A', plinth: '#4A2A1E', velvet: '#255942', glow: '#FFB84D', ink: '#2B1F12' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_pearwood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const combH = combThickness * S;
    const reedThick = 0.016 * S;
    const coverH = 0.072 * S;
    const totalHarmH = combH + 2 * reedThick + 2 * coverH;
    const plinthH = 0.115 * S;
    const tierH = 0.034 * S;
    const riserH = 0.115 * S;
    const harmCenterY = hasPedestal ? (plinthH + tierH + riserH + totalHarmH * 0.42) : (totalHarmH * 0.5);

    const L = strictLayout({
        S,
        harmW: 1.12 * S,
        harmD: 0.34 * S,
        combH,
        reedThick,
        coverH,
        totalHarmH,
        plinthW: 1.24 * S,
        plinthH,
        plinthD: 0.54 * S,
        tierH,
        riserH,
        harmCenterY,
        tiltX: hasPedestal ? -0.24 : 0
    });

    const matCover = makeMat('mat_harmonica_cover', 'metal_hardware', {
        color: pal.cover, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.45, microKind: 'metal'
    });
    const matReed = makeMat('mat_harmonica_reed', 'secondary_trim', {
        color: pal.reed, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matComb = makeMat('mat_harmonica_comb', 'wood_natural', {
        color: pal.comb, roughness: 0.52, metalness: 0.04, hdrClearcoat: 0.30, microKind: 'wood'
    });
    const matCavity = makeMat('mat_harmonica_cavity', 'primary_surface', {
        color: '#181A1F', roughness: 0.88, metalness: 0.02
    });
    const matPlinth = makeMat('mat_pedestal_wood', 'wood_natural', {
        color: pal.plinth, roughness: 0.78, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_cradle_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_accent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_pearwood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_harmonica_cover) matByName.mat_harmonica_cover.color.set(p.cover);
        if (matByName.mat_harmonica_reed) matByName.mat_harmonica_reed.color.set(p.reed);
        if (matByName.mat_harmonica_comb) matByName.mat_harmonica_comb.color.set(p.comb);
        if (matByName.mat_pedestal_wood) matByName.mat_pedestal_wood.color.set(p.plinth);
        if (matByName.mat_cradle_velvet) matByName.mat_cradle_velvet.color.set(p.velvet);
        if (matByName.mat_accent_glow) {
            matByName.mat_accent_glow.color.set(g);
            setDayEmissive(matByName.mat_accent_glow, g, 0.18);
            setNightEmissive(matByName.mat_accent_glow, g, 1.45);
        }
    });

    const harmonicaPivot = markNamedPart(mountPivotAtLocal('harmonica_pivot', animGroup, [0, L.harmCenterY, 0], {
        role: 'showcase_hero', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 25], y: [-35, 35] }
    }));
    const harmonicaOffset = makeOffsetGroup(harmonicaPivot, 'harmonica_offset', { rot: [L.tiltX, 0, 0], pos: [0, 0, 0] });

    // --- Layer 1: Sculpted 10-Hole Wooden Comb ---
    const combRearSpine = markNamedPart(makeMesh(
        'comb_rear_spine',
        makeRoundedBox(L.harmW, L.combH, L.harmD * 0.56, 0.014 * S, 2, roleProfile.smoothness),
        matComb
    ));
    combRearSpine.position.set(0, 0, -L.harmD * 0.20);
    harmonicaOffset.add(combRearSpine);

    const chamberBack = makeMesh(
        'comb_chamber_back',
        makeRoundedBox(L.harmW * 0.84, L.combH * 0.78, 0.036 * S, 0.008 * S, 2, 2.2),
        matCavity
    );
    chamberBack.position.set(0, 0, L.harmD * 0.10);
    harmonicaOffset.add(chamberBack);

    const tineSpan = L.harmW * 0.84;
    const holePitch = tineSpan / 10;
    const tineW = holePitch * 0.34;
    const tineGeo = makeRoundedBox(tineW, L.combH * 0.94, L.harmD * 0.44, 0.007 * S, 2, 2.3);
    for (let i = 0; i <= 10; i++) {
        const tx = -tineSpan * 0.5 + i * holePitch;
        const tine = makeMesh(`comb_tine_${i}`, tineGeo, matComb);
        tine.position.set(tx, 0, L.harmD * 0.27);
        harmonicaOffset.add(tine);
    }
    tineGeo.dispose();

    const cheekW = (L.harmW - tineSpan) * 0.5;
    const cheekGeo = makeRoundedBox(cheekW, L.combH * 0.96, L.harmD * 0.45, 0.012 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`comb_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matComb);
        cheek.position.set(sx * (L.harmW * 0.5 - cheekW * 0.5), 0, L.harmD * 0.265);
        harmonicaOffset.add(cheek);
    }
    cheekGeo.dispose();

    // --- Layer 2: Upper & Lower Brass Reed Plates + 10 Graduated Brass Reeds ---
    const reedPlateGeo = makeRoundedBox(L.harmW * 0.985, L.reedThick, L.harmD * 0.96, 0.005 * S, 2, 2.4);
    const reedPlateY = L.combH * 0.5 + L.reedThick * 0.5 - 0.002 * S;
    const reedTop = markNamedPart(makeMesh('reed_plate_top', reedPlateGeo, matReed));
    reedTop.position.set(0, reedPlateY, -0.004 * S);
    const reedBot = markNamedPart(makeMesh('reed_plate_bot', reedPlateGeo, matReed));
    reedBot.position.set(0, -reedPlateY, -0.004 * S);
    harmonicaOffset.add(reedTop, reedBot);
    reedPlateGeo.dispose();

    for (let i = 0; i < 10; i++) {
        const rx = -tineSpan * 0.5 + (i + 0.5) * holePitch;
        const reedLen = (0.145 - i * 0.0075) * S;
        const reedGeo = makeRoundedBox(holePitch * 0.44, 0.006 * S, reedLen, 0.002 * S, 1, 2.2);
        const reedBlade = makeMesh(`brass_reed_${i + 1}`, reedGeo, matReed);
        reedBlade.position.set(rx, reedPlateY + L.reedThick * 0.5 + 0.002 * S, -L.harmD * 0.08 - (0.145 * S - reedLen) * 0.28);
        harmonicaOffset.add(reedBlade);
        reedGeo.dispose();
    }

    // --- Layer 3: Sculpted Hollow Arched Metal Cover Plates (Top & Bottom) ---
    const dFront = L.harmD * 0.45;
    const dRear = L.harmD * 0.49;
    const wallT = 0.013 * S;
    const rearLipFrac = coverStyle === 'open_blues' ? 0.64 : (coverStyle === 'full_shell' ? 0.14 : 0.46);
    const rearLipY = L.coverH * rearLipFrac;
    const coverLenX = coverStyle === 'full_shell' ? L.harmW * 0.99 : L.harmW * 0.95;

    const topCoverPts = [
        [dFront, 0],
        [dFront * 0.78, L.coverH * 0.66],
        [dFront * 0.44, L.coverH],
        [-dRear * 0.62, L.coverH],
        [-dRear, rearLipY],
        [-dRear, Math.max(0.002 * S, rearLipY - wallT)],
        [-dRear * 0.58, L.coverH - wallT],
        [dFront * 0.42, L.coverH - wallT],
        [dFront * 0.71, L.coverH * 0.60 - wallT],
        [dFront - wallT * 1.15, 0]
    ];
    const botCoverPts = topCoverPts.slice().reverse().map(([u, v]) => [u, -v]);

    const coverBaseY = L.combH * 0.5 + L.reedThick - 0.004 * S;
    const topCoverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topCoverPts, coverLenX, 0.007 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2, smoothBevel: true
    }), 0.12);
    const coverTop = markNamedPart(makeMesh('cover_plate_top', topCoverGeo, matCover));
    coverTop.position.set(0, coverBaseY, 0);
    harmonicaOffset.add(coverTop);

    const botCoverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(botCoverPts, coverLenX, 0.007 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2, smoothBevel: true
    }), 0.12);
    const coverBot = markNamedPart(makeMesh('cover_plate_bot', botCoverGeo, matCover));
    coverBot.position.set(0, -coverBaseY, 0);
    harmonicaOffset.add(coverBot);

    // --- Layer 4: Cover Mounting Ears, Slotted Brass Bolts & Style-Driven Acoustic Hardware ---
    const rBolt = 0.022 * S;
    const boltGeo = makeLatheProfile([
        [0, 0],
        [rBolt * 0.72, 0],
        [rBolt, 0.006 * S],
        [rBolt * 0.96, 0.015 * S],
        [rBolt * 0.60, 0.020 * S],
        [0, 0.021 * S]
    ], 12);
    const earGeo = makeRoundedBox(0.068 * S, L.combH + L.reedThick * 2 + 0.028 * S, 0.092 * S, 0.012 * S, 2, 2.4);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const earX = sx * (L.harmW * 0.445);
        const ear = makeMesh(`cover_clamp_ear_${sideTag}`, earGeo, matCover);
        ear.position.set(earX, 0, L.harmD * 0.02);
        harmonicaOffset.add(ear);

        const boltTop = makeMesh(`cover_bolt_top_${sideTag}`, boltGeo, matReed);
        boltTop.position.set(earX, coverBaseY + L.coverH - 0.008 * S, L.harmD * 0.02);
        const boltBot = makeMesh(`cover_bolt_bot_${sideTag}`, boltGeo, matReed);
        boltBot.rotation.x = Math.PI;
        boltBot.position.set(earX, -(coverBaseY + L.coverH - 0.008 * S), L.harmD * 0.02);
        harmonicaOffset.add(boltTop, boltBot);
    }
    boltGeo.dispose();
    earGeo.dispose();

    if (coverStyle === 'vented_classic') {
        const ventGeo = makeRecessedPanel(0.024 * S, L.coverH * 0.56, L.harmD * 0.34, 0.008 * S, 0.012 * S, 0.004 * S, { upAxis: '+x' });
        const rPost = 0.012 * S;
        const postH = (coverBaseY + rearLipY) * 2 - 0.006 * S;
        const postGeo = makeLatheProfile([
            [0, -postH * 0.5],
            [rPost * 1.15, -postH * 0.5],
            [rPost, -postH * 0.38],
            [rPost, postH * 0.38],
            [rPost * 1.15, postH * 0.5],
            [0, postH * 0.5]
        ], 10);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const vent = makeMesh(`cover_side_vent_${sideTag}`, ventGeo, matCavity);
            vent.position.set(sx * (coverLenX * 0.5 - 0.004 * S), coverBaseY + L.coverH * 0.44, -L.harmD * 0.08);
            if (sx < 0) vent.rotation.y = Math.PI;
            const post = makeMesh(`rear_support_post_${sideTag}`, postGeo, matReed);
            post.position.set(sx * (coverLenX * 0.44), 0, -dRear + 0.026 * S);
            harmonicaOffset.add(vent, post);
        }
        ventGeo.dispose();
        postGeo.dispose();
    } else if (coverStyle === 'open_blues') {
        const rPillar = 0.016 * S;
        const pillarH = (coverBaseY + rearLipY) * 2 - 0.006 * S;
        const pillarGeo = makeLatheProfile([
            [0, -pillarH * 0.5],
            [rPillar * 1.35, -pillarH * 0.5],
            [rPillar * 0.85, -pillarH * 0.25],
            [rPillar * 0.85, pillarH * 0.25],
            [rPillar * 1.35, pillarH * 0.5],
            [0, pillarH * 0.5]
        ], 12);
        const bolsterGeo = makeRoundedBox(0.052 * S, L.coverH * 0.72, L.harmD * 0.64, 0.012 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const pillar = makeMesh(`blues_resonance_pillar_${sideTag}`, pillarGeo, matReed);
            pillar.position.set(sx * (coverLenX * 0.43), 0, -dRear + 0.024 * S);
            const bolster = makeMesh(`blues_side_bolster_${sideTag}`, bolsterGeo, matReed);
            bolster.position.set(sx * (coverLenX * 0.5 - 0.012 * S), coverBaseY + L.coverH * 0.36, -L.harmD * 0.04);
            harmonicaOffset.add(pillar, bolster);
        }
        pillarGeo.dispose();
        bolsterGeo.dispose();

        const keyGem = makeMesh('blues_key_jewel', makeRoundedBox(0.056 * S, 0.016 * S, 0.056 * S, 0.006 * S, 2, 2.5), matGlow, false);
        keyGem.position.set(coverLenX * 0.36, coverBaseY + L.coverH + 0.002 * S, -L.harmD * 0.04);
        harmonicaOffset.add(keyGem);
    } else {
        const capGeo = makeRoundedBox(0.036 * S, L.totalHarmH * 0.86, L.harmD * 0.84, 0.014 * S, 2, 2.5);
        const ribGeo = makeRoundedBox(coverLenX * 0.84, 0.014 * S, 0.026 * S, 0.005 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const cap = makeMesh(`shell_end_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matReed);
            cap.position.set(sx * (coverLenX * 0.5 + 0.004 * S), 0, -L.harmD * 0.02);
            harmonicaOffset.add(cap);
        }
        const ribTop = makeMesh('shell_trim_rib_top', ribGeo, matReed);
        ribTop.position.set(0, coverBaseY + L.coverH + 0.002 * S, -L.harmD * 0.24);
        const ribBot = makeMesh('shell_trim_rib_bot', ribGeo, matReed);
        ribBot.position.set(0, -(coverBaseY + L.coverH + 0.002 * S), -L.harmD * 0.24);
        harmonicaOffset.add(ribTop, ribBot);
        capGeo.dispose();
        ribGeo.dispose();
    }

    // --- Layer 5: 512px Engraved Top Cover Decal (Title + Hole Numbers 1..10) ---
    const matTopEngraving = makeCanvasDecal('mat_harmonica_engraving', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(18, 16, w - 36, h - 32);
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(28, 24, w - 56, h - 48);

        ctx2d.fillStyle = pal.ink;
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DELTA BLUES · HARMONICA', w * 0.5, h * 0.34, w - 120);

        ctx2d.font = 'bold 16px sans-serif';
        ctx2d.fillText('10-HOLE DIATONIC · KEY OF C', w * 0.5, h * 0.54, w - 140);

        ctx2d.font = 'bold 22px monospace';
        const spanW = w * 0.82;
        const startX = (w - spanW) * 0.5;
        for (let i = 0; i < 10; i++) {
            const nx = startX + (i + 0.5) * (spanW / 10);
            ctx2d.fillText(String(i + 1), nx, h * 0.80, 32);
        }
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.35, alphaTest: 0.25 });

    mountSurfaceDecal('harmonica_top_engraving', coverTop, matTopEngraving, [L.harmW * 0.78, L.harmD * 0.46], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.025 * S], parent: harmonicaOffset
    });

    // --- Layer 6: Optional Stepped Wooden Showcase Pedestal, Velvet Cradle & Brass Spec Plaque ---
    let plinth = null;
    if (hasPedestal) {
        plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, 2.5),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
        animGroup.add(plinth);

        const plinthTier = markNamedPart(makeMesh(
            'showcase_plinth_tier',
            makeRoundedBox(L.plinthW - 0.08 * S, L.tierH, L.plinthD - 0.08 * S, 0.012 * S, 2, 2.4),
            matPlinth
        ));
        plinthTier.position.set(0, L.plinthH + 0.018 * S + L.tierH * 0.5 - 0.004 * S, 0);
        animGroup.add(plinthTier);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matReed);
                foot.position.set(sx * (L.plinthW * 0.42), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const glowBar = makeMesh(
            'plinth_ambient_bar',
            makeRoundedBox(L.plinthW * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4),
            matGlow, false
        );
        glowBar.position.set(0, L.plinthH + 0.022 * S, (L.plinthD - 0.08 * S) * 0.5 + 0.005 * S);
        animGroup.add(glowBar);

        const rearBadge = makeMesh(
            'plinth_rear_serial_bar',
            makeRoundedBox(0.36 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.4),
            matReed
        );
        mountOnBounds(rearBadge, plinth, '-z', 0.006 * S, [0, 0, 0], animGroup);

        const riserBaseY = L.plinthH + 0.014 * S + L.tierH;
        const riserGeo = makeRoundedBox(0.086 * S, L.riserH + 0.03 * S, 0.22 * S, 0.016 * S, 2, 2.4);
        const padGeo = makeRoundedBox(0.098 * S, 0.032 * S, 0.25 * S, 0.012 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const rx = sx * (L.harmW * 0.28);
            const riser = markNamedPart(makeMesh(`cradle_riser_${sideTag}`, riserGeo, matPlinth));
            riser.position.set(rx, riserBaseY + L.riserH * 0.5 - 0.008 * S, 0);
            const pad = makeMesh(`cradle_velvet_pad_${sideTag}`, padGeo, matVelvet);
            pad.position.set(rx, riserBaseY + L.riserH + 0.006 * S, 0);
            pad.rotation.x = L.tiltX;
            animGroup.add(riser, pad);
        }
        riserGeo.dispose();
        padGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.42 * S, 0.078 * S, 0.034 * S, 0.010 * S, 2, 2.5),
            matReed
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_harmonica_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#14171D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 30px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('DELTA BLUES HARMONICA', w * 0.5, h * 0.38, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 18px monospace';
            ctx2d.fillText('10-HOLE DIATONIC · 20 BRASS REEDS', w * 0.5, h * 0.72, w - 48);
        }, {
            width: 512, height: 128, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.37 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    addSocket('label_anchor', animGroup, [0, L.harmCenterY + L.totalHarmH * 0.5 + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', harmonicaOffset, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });

    addAutoCollider(harmonicaOffset, { name: 'col_harmonica_body', type: 'box', parentNode: harmonicaOffset, layer: 'prop' });
    if (plinth) {
        addAutoCollider(plinth, { name: 'col_showcase_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}