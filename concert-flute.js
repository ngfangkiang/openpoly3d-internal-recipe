// Asset: concert_flute | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Western Boehm Concert Flute on sculpted walnut & velvet showcase plinth with keywork, embouchure lip plate, and optional brass spec plaque + cleaning rod.

export const meta = {
    id: 'concert_flute',
    name: 'Concert Flute Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument', 'collectible_display'],
    sceneTags: ['flute', 'music', 'instrument', 'concert', 'showcase', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_concert', options: ['silver_concert', 'gilded_maestro', 'ebony_atelier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.32, step: 0.08 },
        keyCount: { type: 'integer', group: 'structure', default: 10, min: 6, max: 12, step: 2 },
        hasPlaqueAndRod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sterling Concert Flute', values: { colorway: 'silver_concert', accentColor: '', bodyLength: 1.12, keyCount: 10, hasPlaqueAndRod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ebony Piccolo Study', values: { colorway: 'ebony_atelier', accentColor: '', bodyLength: 0.92, keyCount: 6, hasPlaqueAndRod: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Maestro 18K Gold Edition', values: { colorway: 'gilded_maestro', accentColor: '', bodyLength: 1.32, keyCount: 12, hasPlaqueAndRod: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Recital Stage Glow', values: { colorway: 'silver_concert', accentColor: '#00E5FF', bodyLength: 1.20, keyCount: 12, hasPlaqueAndRod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Gold Display', values: { colorway: 'gilded_maestro', accentColor: '#FF9E2C', bodyLength: 1.04, keyCount: 8, hasPlaqueAndRod: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classical_violin_showcase', 'orchestra_music_stand', 'brass_concert_trumpet', 'velvet_instrument_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_concert', 'gilded_maestro', 'ebony_atelier'], 'silver_concert');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.92, 1.32, 1.12);
    const keyCount = clampInt(options.keyCount, 6, 12, 10);
    const hasPlaqueAndRod = options.hasPlaqueAndRod !== undefined ? Boolean(options.hasPlaqueAndRod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, keyCount, hasPlaqueAndRod, nightMode, scale: S });

    const PALETTES = {
        silver_concert: { body: '#DCE4EC', keys: '#EEF3F8', hardware: '#D4A24C', wood: '#5A3A24', velvet: '#8E2434', inlay: '#FFF8EA', glow: '#FF9E2C', isWoodBody: false },
        gilded_maestro: { body: '#E0B454', keys: '#ECC872', hardware: '#D2DCE6', wood: '#4E261A', velvet: '#243B6B', inlay: '#F7FBFF', glow: '#FFD166', isWoodBody: false },
        ebony_atelier: { body: '#3B2B24', keys: '#D4A24C', hardware: '#C89B48', wood: '#9C6B3F', velvet: '#2B6E4F', inlay: '#F4F1E8', glow: '#00E5FF', isWoodBody: true }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_concert;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const fluteLen = bodyLength * S;
    const plinthW = fluteLen * 0.84;
    const plinthH = 0.088 * S;
    const plinthD = 0.34 * S;
    const footH = 0.024 * S;
    const plinthTopY = footH + plinthH;
    const rTube = 0.026 * S;
    const fluteY = plinthTopY + 0.145 * S;

    const L = strictLayout({
        S, fluteLen, plinthW, plinthH, plinthD, footH, plinthTopY,
        rTube, fluteY,
        headLen: fluteLen * 0.32,
        bodyLen: fluteLen * 0.48,
        footLen: fluteLen * 0.20,
        cradleSpan: fluteLen * 0.50,
        rKeyCup: 0.017 * S,
        rRod: 0.0042 * S,
        rPost: 0.0055 * S,
        rCrown: 0.031 * S,
        keyCount, hasPlaqueAndRod
    });

    const matBody = makeMat('mat_flute_body', 'primary_surface', {
        color: pal.body,
        roughness: pal.isWoodBody ? 0.42 : 0.22,
        metalness: pal.isWoodBody ? 0.06 : 0.56,
        hdrMetalness: pal.isWoodBody ? 0.10 : 0.92,
        hdrClearcoat: 0.65,
        hdrClearcoatRoughness: 0.14,
        aoAxis: 'radial_y'
    });
    const matKeys = makeMat('mat_flute_keys', 'metal_hardware', {
        color: pal.keys, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.50
    });
    const matHardware = makeMat('mat_flute_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_flute_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matVelvet = makeMat('mat_flute_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matInlay = makeMat('mat_flute_inlay', 'secondary_trim', {
        color: pal.inlay, roughness: 0.10, metalness: 0.12, hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.08
    });
    const matBore = makeMat('mat_flute_bore', 'secondary_trim', {
        color: '#1A1C22', roughness: 0.90, metalness: 0.02
    });
    const matGlow = makeMat('mat_flute_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_concert;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flute_body) {
            matByName.mat_flute_body.color.set(p.body);
            setBasePbr(matByName.mat_flute_body, {
                roughness: p.isWoodBody ? 0.42 : 0.22,
                metalness: p.isWoodBody ? 0.06 : 0.56,
                hdrMetalness: p.isWoodBody ? 0.10 : 0.92
            });
        }
        if (matByName.mat_flute_keys) matByName.mat_flute_keys.color.set(p.keys);
        if (matByName.mat_flute_hardware) matByName.mat_flute_hardware.color.set(p.hardware);
        if (matByName.mat_flute_wood) matByName.mat_flute_wood.color.set(p.wood);
        if (matByName.mat_flute_velvet) matByName.mat_flute_velvet.color.set(p.velvet);
        if (matByName.mat_flute_inlay) matByName.mat_flute_inlay.color.set(p.inlay);
        if (matByName.mat_flute_glow) {
            matByName.mat_flute_glow.color.set(g);
            setDayEmissive(matByName.mat_flute_glow, g, 0.22);
            setNightEmissive(matByName.mat_flute_glow, g, 1.45);
        }
    });

    const segRadial = lodSeg(16, 10);
    const segSmall = lodSeg(12, 8);

    // 1. Artisan Walnut Plinth, Brass Feet, Velvet Recess & Rear Detail
    const plinth = markNamedPart(makeMesh(
        'flute_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.020 * S, 3, roleProfile.smoothness),
        matWood
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S],
        [0.018 * S, 0.018 * S], [0.022 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], segSmall);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`flute_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
            foot.position.set(sx * (L.plinthW * 0.42), 0, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const velvetBed = markNamedPart(makeMesh(
        'flute_velvet_bed',
        makeRecessedPanel(L.plinthW * 0.90, 0.024 * S, L.plinthD * 0.78, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }),
        matVelvet
    ));
    velvetBed.position.set(0, L.plinthTopY + 0.004 * S, 0);
    animGroup.add(velvetBed);

    const glowStrip = makeMesh(
        'flute_stage_glow_strip',
        makeRoundedBox(L.plinthW * 0.66, 0.009 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    glowStrip.position.set(0, L.plinthTopY + 0.009 * S, -L.plinthD * 0.28);
    animGroup.add(glowStrip);

    const rearPlate = makeMesh(
        'flute_plinth_rear_plate',
        makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.58, 0.018 * S, 0.014 * S, 0.009 * S, 0.004 * S),
        matHardware
    );
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearPlate);

    const rearBracketGeo = makeRoundedBox(0.036 * S, L.plinthH * 0.62, 0.022 * S, 0.006 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const brk = makeMesh(`flute_rear_bracket_${sx > 0 ? 'l' : 'r'}`, rearBracketGeo, matHardware);
        brk.position.set(sx * (L.plinthW * 0.38), L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.003 * S);
        animGroup.add(brk);
    }
    rearBracketGeo.dispose();

    // 2. Twin Sculpted Yoke Cradles with Velvet Saddle Liners
    const cradleH = L.fluteY - L.plinthTopY;
    const rNotch = L.rTube + 0.006 * S;
    const yokePts = [
        [-0.068 * S, -0.014 * S],
        [0.068 * S, -0.014 * S],
        [0.056 * S, cradleH * 0.48],
        [0.048 * S, cradleH + 0.016 * S],
        [rNotch, cradleH + 0.016 * S],
        [rNotch * 0.72, cradleH - rNotch * 0.68],
        [0, cradleH - rNotch],
        [-rNotch * 0.72, cradleH - rNotch * 0.68],
        [-rNotch, cradleH + 0.016 * S],
        [-0.048 * S, cradleH + 0.016 * S],
        [-0.056 * S, cradleH * 0.48]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.030 * S, 0.006 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.005 * S }));
    const collarGeo = makeRoundedBox(0.046 * S, 0.020 * S, 0.152 * S, 0.006 * S, 2, 2.5);
    const padCurvePts = [];
    for (let i = 0; i <= 8; i++) {
        const ang = -Math.PI * 0.92 + (i / 8) * Math.PI * 0.84;
        padCurvePts.push([0, Math.sin(ang) * (L.rTube + 0.003 * S), Math.cos(ang) * (L.rTube + 0.003 * S)]);
    }
    const saddlePadGeo = makeTaperedTube(padCurvePts, 0.008 * S, 12, 8, { profile: 'strap', aspect: 2.2, widthHint: [1, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'head' : 'foot';
        const cx = sgn * L.cradleSpan * 0.5;
        const yoke = markNamedPart(makeMesh(`flute_cradle_${tag}`, yokeGeo, matWood));
        yoke.position.set(cx, L.plinthTopY, -0.018 * S);
        const collar = makeMesh(`flute_cradle_collar_${tag}`, collarGeo, matHardware);
        collar.position.set(cx, L.plinthTopY + 0.012 * S, -0.018 * S);
        const pad = makeMesh(`flute_cradle_velvet_${tag}`, saddlePadGeo, matVelvet);
        pad.position.set(cx, L.fluteY, -0.018 * S);
        animGroup.add(yoke, collar, pad);
    }
    yokeGeo.dispose();
    collarGeo.dispose();
    saddlePadGeo.dispose();

    // 3. Concert Flute Three-Piece Tube Assembly (Aligned along X, centered at z = -0.018 * S)
    const fluteZ = -0.018 * S;
    const xStart = -L.fluteLen * 0.5;
    const xHeadEnd = xStart + L.headLen;
    const xBodyEnd = xHeadEnd + L.bodyLen;
    const xEnd = xStart + L.fluteLen;

    // Headjoint Crown Cap (-X end)
    const crownLen = 0.044 * S;
    const crownGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0.002 * S], [0.014 * S, 0.009 * S],
        [L.rCrown * 0.86, 0.014 * S], [L.rCrown, 0.022 * S],
        [L.rCrown * 0.94, 0.032 * S], [L.rTube * 1.04, crownLen], [0, crownLen]
    ], segRadial);
    const crownMesh = markNamedPart(makeMesh('flute_crown_cap', crownGeo, matHardware));
    crownMesh.rotation.z = -Math.PI * 0.5;
    crownMesh.position.set(xStart - crownLen + 0.006 * S, L.fluteY, fluteZ);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    // Headjoint Tube
    const headGeo = makeLatheProfile([
        [0, 0], [L.rTube * 0.92, 0], [L.rTube * 0.95, L.headLen * 0.35],
        [L.rTube, L.headLen * 0.78], [L.rTube, L.headLen], [0, L.headLen]
    ], segRadial);
    const headMesh = markNamedPart(makeMesh('flute_headjoint_tube', headGeo, matBody));
    headMesh.rotation.z = -Math.PI * 0.5;
    headMesh.position.set(xStart, L.fluteY, fluteZ);
    animGroup.add(headMesh);
    headGeo.dispose();

    // Embouchure Riser, Lip Plate & Blow Hole
    const embX = xStart + L.headLen * 0.34;
    const riserGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.0125 * S, 0.018 * S], [0, 0.018 * S]
    ], segSmall, [1.22, 1.0, 0.95]);
    const riserMesh = makeMesh('flute_embouchure_riser', riserGeo, matKeys);
    riserMesh.position.set(embX, L.fluteY + L.rTube * 0.68, fluteZ);
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const lipPlateGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0.002 * S], [0.030 * S, 0.007 * S],
        [0.026 * S, 0.012 * S], [0.016 * S, 0.013 * S], [0, 0.013 * S]
    ], segRadial, [1.45, 1.0, 0.96]);
    const lipPlate = markNamedPart(makeMesh('flute_lip_plate', lipPlateGeo, matKeys));
    lipPlate.position.set(embX, L.fluteY + L.rTube + 0.005 * S, fluteZ + 0.002 * S);
    lipPlate.rotation.x = 0.14;
    animGroup.add(lipPlate);
    lipPlateGeo.dispose();

    const blowHoleGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.005 * S], [0, 0.005 * S]
    ], segSmall, [1.25, 1.0, 0.85]);
    const blowHole = makeMesh('flute_embouchure_hole', blowHoleGeo, matBore, false);
    blowHole.position.set(embX, L.fluteY + L.rTube + 0.0155 * S, fluteZ + 0.003 * S);
    blowHole.rotation.x = 0.14;
    animGroup.add(blowHole);
    blowHoleGeo.dispose();

    // Body Joint & Footjoint Tubes
    const bodyGeo = makeLatheProfile([
        [0, 0], [L.rTube, 0], [L.rTube, L.bodyLen], [0, L.bodyLen]
    ], segRadial);
    const bodyMesh = markNamedPart(makeMesh('flute_body_tube', bodyGeo, matBody));
    bodyMesh.rotation.z = -Math.PI * 0.5;
    bodyMesh.position.set(xHeadEnd, L.fluteY, fluteZ);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const footTubeGeo = makeLatheProfile([
        [0, 0], [L.rTube, 0], [L.rTube, L.footLen - 0.016 * S],
        [L.rTube * 1.12, L.footLen - 0.006 * S], [L.rTube * 1.08, L.footLen], [0, L.footLen]
    ], segRadial);
    const footTube = markNamedPart(makeMesh('flute_footjoint_tube', footTubeGeo, matBody));
    footTube.rotation.z = -Math.PI * 0.5;
    footTube.position.set(xBodyEnd, L.fluteY, fluteZ);
    animGroup.add(footTube);
    footTubeGeo.dispose();

    // Dark Inner Bore Recess at +X End
    const boreGeo = makeLatheProfile([[0, 0], [L.rTube * 0.78, 0], [L.rTube * 0.78, 0.008 * S], [0, 0.008 * S]], segSmall);
    const boreMesh = makeMesh('flute_end_bore', boreGeo, matBore, false);
    boreMesh.rotation.z = -Math.PI * 0.5;
    boreMesh.position.set(xEnd - 0.004 * S, L.fluteY, fluteZ);
    animGroup.add(boreMesh);
    boreGeo.dispose();

    // Sculpted Tenon Ferrule Rings (Head-Body & Body-Foot)
    const tenonGeo = makeLatheProfile([
        [0, 0], [L.rTube * 1.12, 0], [L.rTube * 1.22, 0.007 * S],
        [L.rTube * 1.22, 0.025 * S], [L.rTube * 1.12, 0.032 * S], [0, 0.032 * S]
    ], segRadial);
    const tenonHead = markNamedPart(makeMesh('flute_tenon_ring_head', tenonGeo, matHardware));
    tenonHead.rotation.z = -Math.PI * 0.5;
    tenonHead.position.set(xHeadEnd - 0.016 * S, L.fluteY, fluteZ);
    const tenonFoot = markNamedPart(makeMesh('flute_tenon_ring_foot', tenonGeo, matHardware));
    tenonFoot.rotation.z = -Math.PI * 0.5;
    tenonFoot.position.set(xBodyEnd - 0.016 * S, L.fluteY, fluteZ);
    animGroup.add(tenonHead, tenonFoot);
    tenonGeo.dispose();

    // 4. Boehm Keywork Mechanism: Rear Rib, Hinge Rods, Posts, Tone Chimneys & Key Cups
    const rodY = L.fluteY + L.rTube * 0.58;
    const rodZ = fluteZ - L.rTube - 0.015 * S;
    const bodyKeyX0 = xHeadEnd + 0.045 * S;
    const bodyKeyX1 = xBodyEnd - 0.038 * S;
    const footKeyX0 = xBodyEnd + 0.032 * S;
    const footKeyX1 = xEnd - 0.034 * S;

    const mainRib = markNamedPart(makeMesh(
        'flute_key_rib_main',
        makeRoundedBox(L.bodyLen * 0.84, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.5),
        matHardware
    ));
    mainRib.position.set((bodyKeyX0 + bodyKeyX1) * 0.5, L.fluteY + L.rTube * 0.42, fluteZ - L.rTube * 0.82);
    animGroup.add(mainRib);

    makeStrutBetween('flute_key_rod_body', [bodyKeyX0 - 0.012 * S, rodY, rodZ], [bodyKeyX1 + 0.012 * S, rodY, rodZ], L.rRod, matKeys, { parent: animGroup, embed: 0.005 * S });
    makeStrutBetween('flute_key_rod_foot', [footKeyX0 - 0.008 * S, rodY, rodZ], [footKeyX1 + 0.008 * S, rodY, rodZ], L.rRod, matKeys, { parent: animGroup, embed: 0.005 * S });

    const postBallGeo = new THREE.SphereGeometry(L.rPost * 1.25, 8, 6);
    const bodyPostFracs = [0.0, 0.34, 0.68, 1.0];
    for (let i = 0; i < bodyPostFracs.length; i++) {
        const px = bodyKeyX0 + bodyPostFracs[i] * (bodyKeyX1 - bodyKeyX0);
        makeStrutBetween(`flute_post_stem_b_${i}`, [px, L.fluteY + L.rTube * 0.32, fluteZ - L.rTube * 0.68], [px, rodY, rodZ], L.rPost * 0.72, matHardware, { parent: animGroup, embed: 0.006 * S });
        const ball = makeMesh(`flute_post_head_b_${i}`, postBallGeo, matHardware);
        ball.position.set(px, rodY, rodZ);
        animGroup.add(ball);
    }
    for (const [idx, px] of [footKeyX0, footKeyX1].entries()) {
        makeStrutBetween(`flute_post_stem_f_${idx}`, [px, L.fluteY + L.rTube * 0.32, fluteZ - L.rTube * 0.68], [px, rodY, rodZ], L.rPost * 0.72, matHardware, { parent: animGroup, embed: 0.006 * S });
        const ball = makeMesh(`flute_post_head_f_${idx}`, postBallGeo, matHardware);
        ball.position.set(px, rodY, rodZ);
        animGroup.add(ball);
    }
    postBallGeo.dispose();

    const chimneyGeo = makeLatheProfile([[0, 0], [L.rKeyCup * 0.84, 0], [L.rKeyCup * 0.84, 0.011 * S], [0, 0.011 * S]], segSmall);
    const padFeltGeo = makeLatheProfile([[0, 0], [L.rKeyCup * 0.90, 0], [L.rKeyCup * 0.90, 0.0045 * S], [0, 0.0045 * S]], segSmall);
    const cupGeo = makeLatheProfile([
        [0, 0], [L.rKeyCup, 0], [L.rKeyCup * 1.05, 0.005 * S],
        [L.rKeyCup * 0.88, 0.010 * S], [0, 0.0115 * S]
    ], segSmall);
    const inlayGeo = makeLatheProfile([[0, 0], [L.rKeyCup * 0.54, 0], [L.rKeyCup * 0.48, 0.003 * S], [0, 0.0035 * S]], segSmall);

    const bodyKeys = Math.max(4, keyCount - 2);
    const footKeys = Math.max(2, keyCount - bodyKeys);
    for (let i = 0; i < bodyKeys; i++) {
        const u = bodyKeys > 1 ? i / (bodyKeys - 1) : 0.5;
        const kx = bodyKeyX0 + u * (bodyKeyX1 - bodyKeyX0);
        const isOffsetG = (i === Math.floor(bodyKeys * 0.45));
        const kz = fluteZ + (isOffsetG ? 0.006 * S : 0);
        const kyBase = L.fluteY + L.rTube * 0.84;

        const chim = makeMesh(`flute_chimney_b_${i}`, chimneyGeo, matHardware);
        chim.position.set(kx, kyBase - 0.002 * S, kz);
        const felt = makeMesh(`flute_pad_b_${i}`, padFeltGeo, matVelvet);
        felt.position.set(kx, kyBase + 0.0085 * S, kz);
        const cup = makeMesh(`flute_key_cup_b_${i}`, cupGeo, matKeys);
        cup.position.set(kx, kyBase + 0.0125 * S, kz);
        animGroup.add(chim, felt, cup);

        if (i % 2 === 0 || i === bodyKeys - 1) {
            const inlay = makeMesh(`flute_key_inlay_b_${i}`, inlayGeo, matInlay);
            inlay.position.set(kx, kyBase + 0.023 * S, kz);
            animGroup.add(inlay);
        }
        makeStrutBetween(`flute_key_arm_b_${i}`, [kx, kyBase + 0.016 * S, kz], [kx, rodY, rodZ], 0.0034 * S, matKeys, { parent: animGroup, embed: 0.004 * S });
    }

    for (let i = 0; i < footKeys; i++) {
        const u = footKeys > 1 ? i / (footKeys - 1) : 0.5;
        const kx = footKeyX0 + u * (footKeyX1 - footKeyX0);
        const kyBase = L.fluteY + L.rTube * 0.84;
        const chim = makeMesh(`flute_chimney_f_${i}`, chimneyGeo, matHardware);
        chim.position.set(kx, kyBase - 0.002 * S, fluteZ);
        const cup = makeMesh(`flute_key_cup_f_${i}`, cupGeo, matKeys);
        cup.position.set(kx, kyBase + 0.009 * S, fluteZ);
        animGroup.add(chim, cup);
        makeStrutBetween(`flute_key_arm_f_${i}`, [kx, kyBase + 0.013 * S, fluteZ], [kx, rodY, rodZ], 0.0034 * S, matKeys, { parent: animGroup, embed: 0.004 * S });
    }
    chimneyGeo.dispose();
    padFeltGeo.dispose();
    cupGeo.dispose();
    inlayGeo.dispose();

    // Sculpted G# Spatula Lever, Front Trill Keys, Footjoint Rollers & Rear Thumb Key
    const gSharpX = bodyKeyX0 + (bodyKeyX1 - bodyKeyX0) * 0.42;
    const gSharpPts = [[0, -0.008 * S], [0.036 * S, -0.013 * S], [0.044 * S, 0], [0.036 * S, 0.013 * S], [0, 0.008 * S]];
    const gSharpLever = markNamedPart(makeMesh(
        'flute_gsharp_lever',
        bakeConvexEdgeHighlight(makeBeveledExtrude(gSharpPts, 0.006 * S, 0.002 * S, { axis: 'y', bevelSegments: 2 })),
        matKeys
    ));
    gSharpLever.rotation.y = -Math.PI * 0.5;
    gSharpLever.position.set(gSharpX, L.fluteY + L.rTube * 0.72, fluteZ + L.rTube * 0.58);
    animGroup.add(gSharpLever);
    makeStrutBetween('flute_gsharp_arm', [gSharpX, L.fluteY + L.rTube * 0.72, fluteZ + L.rTube * 0.75], [gSharpX, rodY, rodZ], 0.0032 * S, matKeys, { parent: animGroup, embed: 0.004 * S });

    const trillGeo = makeRoundedBox(0.028 * S, 0.007 * S, 0.014 * S, 0.003 * S, 2, 2.5);
    for (const [idx, frac] of [0.64, 0.80].entries()) {
        const tx = bodyKeyX0 + (bodyKeyX1 - bodyKeyX0) * frac;
        const trill = makeMesh(`flute_trill_key_${idx}`, trillGeo, matKeys);
        trill.position.set(tx, L.fluteY + L.rTube * 0.52, fluteZ + L.rTube + 0.012 * S);
        trill.rotation.x = 0.28;
        animGroup.add(trill);
        makeStrutBetween(`flute_trill_arm_${idx}`, [tx, L.fluteY + L.rTube * 0.50, fluteZ + L.rTube + 0.006 * S], [tx, L.fluteY + L.rTube * 0.30, fluteZ + L.rTube * 0.55], 0.003 * S, matHardware, { parent: animGroup, embed: 0.004 * S });
    }
    trillGeo.dispose();

    const rollerGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.024 * S], [0, 0.024 * S]], segSmall);
    for (const [idx, dz] of [0.012 * S, 0.026 * S].entries()) {
        const rx = footKeyX0 + 0.012 * S;
        const roller = makeMesh(`flute_foot_roller_${idx}`, rollerGeo, matHardware);
        roller.rotation.z = -Math.PI * 0.5;
        roller.position.set(rx - 0.012 * S, L.fluteY + L.rTube * 0.24 - idx * 0.008 * S, fluteZ + L.rTube + dz);
        animGroup.add(roller);
        makeStrutBetween(`flute_roller_arm_${idx}`, [rx, L.fluteY + L.rTube * 0.24 - idx * 0.008 * S, fluteZ + L.rTube + dz], [rx, L.fluteY + L.rTube * 0.15, fluteZ + L.rTube * 0.55], 0.003 * S, matKeys, { parent: animGroup, embed: 0.004 * S });
    }
    rollerGeo.dispose();

    const thumbX = bodyKeyX0 + (bodyKeyX1 - bodyKeyX0) * 0.26;
    const thumbKey = makeMesh('flute_thumb_bflat_key', makeRoundedBox(0.036 * S, 0.008 * S, 0.022 * S, 0.003 * S, 2, 2.5), matKeys);
    thumbKey.position.set(thumbX, L.fluteY - L.rTube * 0.55, fluteZ - L.rTube - 0.010 * S);
    thumbKey.rotation.x = -0.35;
    animGroup.add(thumbKey);
    makeStrutBetween('flute_thumb_arm', [thumbX, L.fluteY - L.rTube * 0.55, fluteZ - L.rTube - 0.006 * S], [thumbX, rodY, rodZ], 0.0032 * S, matKeys, { parent: animGroup, embed: 0.004 * S });

    // 5. Optional Front Spec Plaque & Turned Cleaning Rod
    if (hasPlaqueAndRod) {
        const plaqueBezel = markNamedPart(makeMesh(
            'flute_spec_plaque_bezel',
            makeRoundedBox(0.30 * S, 0.062 * S, 0.022 * S, 0.007 * S, 2, 2.6),
            matHardware
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.008 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_flute_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181412';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.hardware;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F7EFE2';
            ctx2d.font = 'bold 34px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('CONCERT FLUTE', w * 0.5, h * 0.48, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 20px sans-serif';
            ctx2d.fillText('BOEHM SYSTEM · KEY OF C', w * 0.5, h * 0.78, w - 64);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
            nightUseAccent: true
        });
        mountSurfaceDecal('flute_spec_plaque_face', plaqueBezel, matPlaque, [0.265 * S, 0.044 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rodLen = L.plinthW * 0.58;
        const rodYPos = L.plinthTopY + 0.024 * S;
        const rodZPos = L.plinthD * 0.24;
        const cleanRodGeo = makeLatheProfile([
            [0, 0], [0.005 * S, 0], [0.007 * S, 0.015 * S],
            [0.006 * S, rodLen - 0.035 * S], [0.009 * S, rodLen - 0.012 * S],
            [0.005 * S, rodLen], [0, rodLen]
        ], segSmall);
        const cleanRod = markNamedPart(makeMesh('flute_cleaning_rod', cleanRodGeo, matWood));
        cleanRod.rotation.z = -Math.PI * 0.5;
        cleanRod.position.set(-rodLen * 0.5, rodYPos, rodZPos);
        animGroup.add(cleanRod);
        cleanRodGeo.dispose();

        const rodCapGeo = makeLatheProfile([[0, 0], [0.0095 * S, 0], [0.0095 * S, 0.020 * S], [0, 0.020 * S]], segSmall);
        const rodCap = makeMesh('flute_cleaning_rod_ferrule', rodCapGeo, matHardware);
        rodCap.rotation.z = -Math.PI * 0.5;
        rodCap.position.set(rodLen * 0.5 - 0.030 * S, rodYPos, rodZPos);
        animGroup.add(rodCap);
        rodCapGeo.dispose();

        const restGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.026 * S, 0.004 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const rest = makeMesh(`flute_rod_rest_${sx > 0 ? 'l' : 'r'}`, restGeo, matHardware);
            rest.position.set(sx * (rodLen * 0.34), L.plinthTopY + 0.012 * S, rodZPos);
            animGroup.add(rest);
        }
        restGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.fluteY + L.rTube + 0.14 * S, fluteZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_concert_flute', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}