// Asset: heraldic_tournament_pavilion | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi striped medieval tournament pavilion with swept bell roof, heraldic porch, skinned spire pennant & asymmetric jousting props.
export const meta = {
    id: 'heraldic_tournament_pavilion',
    name: 'Heraldic Tournament Pavilion',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'heraldic_banners'],
    sceneTags: ['pavilion', 'tent', 'tournament', 'heraldic', 'medieval', 'royal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'royal_azure', 'emerald_lion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pavilionWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        roofStyle: { type: 'select', group: 'structure', default: 'tiered_spire', options: ['tiered_spire', 'peaked_crown'] },
        hasWeaponsAndBanners: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Royal Pavilion', values: { colorway: 'crimson_gold', accentColor: '', pavilionWidth: 4.4, roofStyle: 'tiered_spire', hasWeaponsAndBanners: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Field Tent', values: { colorway: 'royal_azure', accentColor: '', pavilionWidth: 3.6, roofStyle: 'peaked_crown', hasWeaponsAndBanners: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Champion Pavilion', values: { colorway: 'crimson_gold', accentColor: '#FF9E2C', pavilionWidth: 5.2, roofStyle: 'tiered_spire', hasWeaponsAndBanners: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Tourney Camp', values: { colorway: 'emerald_lion', accentColor: '#FF9E2C', pavilionWidth: 4.4, roofStyle: 'peaked_crown', hasWeaponsAndBanners: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Azure Ceremonial Tent', values: { colorway: 'royal_azure', accentColor: '#FFBE42', pavilionWidth: 4.8, roofStyle: 'tiered_spire', hasWeaponsAndBanners: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_jousting_tilt_barrier', 'heraldic_knight_banner_stand', 'tournament_weapon_rack', 'royal_viewing_tribune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gold', 'royal_azure', 'emerald_lion'], 'crimson_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pavilionWidth = clamp(options.pavilionWidth, 3.6, 5.2, 4.4);
    const roofStyle = pick(options.roofStyle, ['tiered_spire', 'peaked_crown'], 'tiered_spire');
    const hasWeaponsAndBanners = options.hasWeaponsAndBanners !== undefined ? Boolean(options.hasWeaponsAndBanners) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pavilionWidth, roofStyle, hasWeaponsAndBanners, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_gold: { primary: '#B8303E', canvas: '#F5EBD8', trim: '#D8A644', timber: '#6E4726', stone: '#7A828E', glow: '#FF9E2C' },
        royal_azure: { primary: '#2B62C4', canvas: '#F3EEE3', trim: '#E0B44E', timber: '#5F3E22', stone: '#747D8A', glow: '#FFAE38' },
        emerald_lion: { primary: '#2D7D4E', canvas: '#F4ECD9', trim: '#DDA940', timber: '#664123', stone: '#707B76', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDrumBot = pavilionWidth * 0.42 * S;
    const rDrumTop = rDrumBot * (roleProfile.wallTaper || 0.94);
    const rRoofEave = rDrumBot + 0.36 * S;
    const wallH = 2.25 * S;
    const roofH = (roofStyle === 'tiered_spire' ? 2.15 : 2.35) * S;
    const plinthH = 0.22 * S;
    const turfH = 0.08 * S;
    const floorY = plinthH + turfH - 0.015 * S;

    const L = strictLayout({
        S,
        plinthW: (pavilionWidth + 1.55) * S,
        plinthH,
        plinthD: (pavilionWidth + 1.75) * S,
        turfH,
        floorY,
        rDrumBot,
        rDrumTop,
        wallH,
        rRoofEave,
        roofBaseY: floorY + wallH - 0.06 * S,
        roofH,
        rPoleRing: rDrumBot * 0.97,
        rStakeRing: rDrumBot + 0.56 * S,
        rPole: 0.068 * S,
        rSpirePole: 0.042 * S,
        entryW: 1.24 * S,
        entryH: 1.78 * S,
        porchD: 0.84 * S
    });

    const matPrimary = makeMat('mat_pav_primary', 'primary_surface', { color: pal.primary, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matCanvas = makeMat('mat_pav_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBanner = makeMat('mat_pav_banner', 'cloth_accent', { color: pal.primary, roughness: 0.76, metalness: 0.02, side: THREE.DoubleSide, microKind: 'cloth_fold' });
    const matTimber = makeMat('mat_pav_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matStone = makeMat('mat_pav_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matGrass = makeMat('mat_pav_grass', 'primary_surface', { color: '#56A846', roughness: 0.85, metalness: 0.02 });
    const matRope = makeMat('mat_pav_rope', 'secondary_trim', { color: '#C8A978', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_pav_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_pav_brass', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matInterior = makeMat('mat_pav_interior', 'secondary_trim', { color: '#3B251A', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_pav_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const heraldryMat = makeCanvasDecal('mat_pav_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.primary, primaryColor: pal.trim, accentColor: pal.canvas
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pav_primary) matByName.mat_pav_primary.color.set(p.primary);
        if (matByName.mat_pav_canvas) matByName.mat_pav_canvas.color.set(p.canvas);
        if (matByName.mat_pav_banner) matByName.mat_pav_banner.color.set(p.primary);
        if (matByName.mat_pav_timber) matByName.mat_pav_timber.color.set(p.timber);
        if (matByName.mat_pav_brass) matByName.mat_pav_brass.color.set(p.trim);
        if (matByName.mat_pav_glow) {
            matByName.mat_pav_glow.color.set(g);
            setDayEmissive(matByName.mat_pav_glow, g, 0.24);
            setNightEmissive(matByName.mat_pav_glow, g, 1.55);
        }
    });

    const plinthMesh = markNamedPart(makeMesh('pavilion_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const turfMesh = markNamedPart(makeMesh('pavilion_grass_turf', makeRoundedBox(L.plinthW - 0.22 * S, L.turfH, L.plinthD - 0.22 * S, 0.04 * S, 2, 2.5), matGrass));
    turfMesh.position.set(0, L.plinthH + L.turfH * 0.5 - 0.015 * S, 0);
    animGroup.add(turfMesh);

    const threshMesh = makeMesh('pavilion_entry_threshold', bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.11 * S, 0.92 * S, 0.03 * S, 2, 2.5)), matStone);
    threshMesh.position.set(0, L.floorY + 0.035 * S, L.rDrumBot + 0.34 * S);
    animGroup.add(threshMesh);

    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rDrumBot * 1.03, 0],
        [L.rDrumBot * 1.01, 0.16 * S],
        [L.rDrumBot, 0.34 * S],
        [L.rDrumTop, L.wallH - 0.08 * S],
        [L.rDrumTop * 0.98, L.wallH],
        [0, L.wallH]
    ], 16);
    const drumMesh = markNamedPart(makeMesh('pavilion_canvas_drum', drumGeo, matCanvas));
    drumMesh.position.set(0, L.floorY - 0.02 * S, 0);
    animGroup.add(drumMesh);

    const wallTilt = Math.atan2(L.rDrumBot - L.rDrumTop, L.wallH);
    const panelW = 2 * L.rDrumBot * Math.sin(Math.PI / 8) * 0.62;
    const stripeGeo = makeRoundedBox(panelW, L.wallH * 0.90, 0.06 * S, 0.02 * S, 1, 2.5);
    const rPanelMid = (L.rDrumBot + L.rDrumTop) * 0.5 + 0.014 * S;
    for (let i = 1; i < 8; i++) {
        const ang = i * (Math.PI / 4);
        const pMat = (i % 2 === 1) ? matPrimary : matCanvas;
        const panel = makeMesh(`pavilion_stripe_panel_${i}`, stripeGeo, pMat);
        panel.position.set(Math.sin(ang) * rPanelMid, L.floorY + L.wallH * 0.48, Math.cos(ang) * rPanelMid);
        panel.rotation.set(0, ang, 0);
        panel.rotateX(-wallTilt);
        animGroup.add(panel);
    }
    stripeGeo.dispose();

    const poleGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.15, 0], [L.rPole, 0.14 * S],
        [L.rPole * 0.92, L.wallH + 0.08 * S], [0, L.wallH + 0.08 * S]
    ], 8);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.48, 0], [L.rPole * 1.54, 0.06 * S],
        [L.rPole * 1.48, 0.12 * S], [0, 0.12 * S]
    ], 8);
    const finialCapGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.095 * S, 0.08 * S], [0.065 * S, 0.16 * S], [0.015 * S, 0.25 * S], [0, 0.26 * S]
    ], 8);

    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        const px = Math.sin(ang) * L.rPoleRing;
        const pz = Math.cos(ang) * L.rPoleRing;
        const pole = makeMesh(`pavilion_corner_pole_${i}`, poleGeo, matTimber);
        pole.position.set(px, L.floorY - 0.03 * S, pz);
        const collar = makeMesh(`pavilion_pole_collar_${i}`, collarGeo, matBrass);
        collar.position.set(px, L.floorY + L.wallH - 0.18 * S, pz);
        const eaveFinial = makeMesh(`pavilion_eave_finial_${i}`, finialCapGeo, matBrass);
        eaveFinial.position.set(Math.sin(ang) * (L.rRoofEave - 0.04 * S), L.roofBaseY + 0.08 * S, Math.cos(ang) * (L.rRoofEave - 0.04 * S));
        animGroup.add(pole, collar, eaveFinial);
    }
    poleGeo.dispose(); collarGeo.dispose(); finialCapGeo.dispose();

    const eaveRingGeo = makeLatheProfile([
        [0, 0], [L.rRoofEave * 0.96, 0], [L.rRoofEave + 0.03 * S, 0.07 * S],
        [L.rRoofEave * 0.98, 0.15 * S], [0, 0.15 * S]
    ], 16);
    const eaveRing = markNamedPart(makeMesh('pavilion_eave_ring', eaveRingGeo, matBrass));
    eaveRing.position.set(0, L.roofBaseY - 0.06 * S, 0);
    animGroup.add(eaveRing);

    const valW = 2 * L.rRoofEave * Math.sin(Math.PI / 8) * 0.88;
    const valPts = [
        [-valW * 0.5, 0.16 * S],
        [valW * 0.5, 0.16 * S],
        [valW * 0.46, -0.10 * S],
        [valW * 0.24, -0.22 * S],
        [0, -0.10 * S],
        [-valW * 0.24, -0.22 * S],
        [-valW * 0.46, -0.10 * S]
    ];
    const valanceGeo = makeBeveledExtrude(valPts, 0.055 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.025 * S });
    const rValance = L.rRoofEave * 0.92;
    for (let i = 0; i < 8; i++) {
        const ang = i * (Math.PI / 4);
        const vMat = (i % 2 === 0) ? matPrimary : matCanvas;
        const val = makeMesh(`pavilion_valance_${i}`, valanceGeo, vMat);
        val.position.set(Math.sin(ang) * rValance, L.roofBaseY - 0.12 * S, Math.cos(ang) * rValance);
        val.rotation.y = ang;
        animGroup.add(val);
    }
    valanceGeo.dispose();

    const entryZ = L.rDrumBot * 0.92;
    const alcoveMesh = markNamedPart(makeMesh('pavilion_entry_alcove', makeRecessedPanel(L.entryW, L.entryH, 0.36 * S, 0.11 * S, 0.26 * S, 0.022 * S), matTimber));
    alcoveMesh.position.set(0, L.floorY + L.entryH * 0.5 + 0.02 * S, entryZ + 0.08 * S);
    animGroup.add(alcoveMesh);

    const entryBackGlow = makeMesh('pavilion_entry_back', makeRoundedBox(L.entryW - 0.26 * S, L.entryH - 0.24 * S, 0.05 * S, 0.015 * S, 1, 2.5), matInterior);
    entryBackGlow.position.set(0, L.floorY + L.entryH * 0.5 + 0.02 * S, entryZ + 0.04 * S);
    animGroup.add(entryBackGlow);

    const curtainGeo = makeSubdividedSheet(0.42 * S, L.entryH * 0.88, 0.045 * S, { segX: 4, segY: 6, topWidthRatio: 1.05, bottomWidthRatio: 0.72, pleatAmp: 0.028 * S, pleatCount: 2, centered: true });
    const tieGeo = makeRoundedBox(0.24 * S, 0.09 * S, 0.12 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cur = makeMesh(`pavilion_entry_curtain_${sgn > 0 ? 'l' : 'r'}`, curtainGeo, matPrimary);
        cur.position.set(sgn * (L.entryW * 0.36), L.floorY + L.entryH * 0.48, entryZ + 0.25 * S);
        cur.rotation.z = sgn * 0.14;
        const tie = makeMesh(`pavilion_curtain_tie_${sgn > 0 ? 'l' : 'r'}`, tieGeo, matBrass);
        tie.position.set(sgn * (L.entryW * 0.42), L.floorY + L.entryH * 0.38, entryZ + 0.28 * S);
        animGroup.add(cur, tie);
    }
    curtainGeo.dispose(); tieGeo.dispose();

    const porchTopY = L.floorY + L.entryH + 0.22 * S;
    const porchCanopy = markNamedPart(makeMesh('pavilion_porch_canopy', makeRoundedBox(L.entryW + 0.52 * S, 0.13 * S, L.porchD + 0.18 * S, 0.035 * S, 2, 2.4), matPrimary));
    porchCanopy.position.set(0, porchTopY, entryZ + L.porchD * 0.5 + 0.12 * S);
    porchCanopy.rotation.x = 0.22;
    animGroup.add(porchCanopy);

    const porchTrim = makeMesh('pavilion_porch_trim', makeRoundedBox(L.entryW + 0.58 * S, 0.06 * S, 0.09 * S, 0.02 * S, 1, 2.5), matBrass);
    porchTrim.position.set(0, porchTopY - 0.10 * S, entryZ + L.porchD + 0.18 * S);
    animGroup.add(porchTrim);

    const porchPostZ = entryZ + L.porchD + 0.08 * S;
    const porchPostGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.062 * S, 0.12 * S], [0.056 * S, porchTopY - L.floorY - 0.04 * S], [0, porchTopY - L.floorY - 0.04 * S]
    ], 8);
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.entryW * 0.5 + 0.14 * S);
        const pp = makeMesh(`pavilion_porch_post_${sgn > 0 ? 'l' : 'r'}`, porchPostGeo, matTimber);
        pp.position.set(px, L.floorY + 0.04 * S, porchPostZ);
        animGroup.add(pp);
        makeStrutBetween(`pavilion_porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [px, porchTopY - 0.48 * S, porchPostZ],
            [px - sgn * 0.22 * S, porchTopY - 0.08 * S, porchPostZ - 0.18 * S],
            0.036 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
    }
    porchPostGeo.dispose();

    const shieldPts = [
        [-0.28 * S, 0.30 * S], [0.28 * S, 0.30 * S],
        [0.26 * S, -0.02 * S], [0.16 * S, -0.22 * S],
        [0, -0.34 * S], [-0.16 * S, -0.22 * S], [-0.26 * S, -0.02 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.075 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.03 * S }));
    const crestShield = markNamedPart(makeMesh('pavilion_crest_shield', shieldGeo, matBrass));
    crestShield.position.set(0, porchTopY + 0.18 * S, porchPostZ + 0.08 * S);
    animGroup.add(crestShield);
    mountSurfaceDecal('pavilion_crest_decal', crestShield, heraldryMat, [0.40 * S, 0.44 * S], {
        face: '+z', surfaceOffset: 0.008 * S, offsetUV: [0, 0.01 * S], parent: animGroup
    });

    const evalRoofR = (t) => L.rRoofEave * Math.pow(Math.max(0, 1 - t), 1.38);
    const roofProfile = [[0, 0], [L.rRoofEave, 0]];
    const roofSegs = 12;
    for (let k = 1; k <= roofSegs; k++) {
        const t = k / roofSegs;
        roofProfile.push([Math.max(0.02 * S, evalRoofR(t)), t * L.roofH]);
    }
    roofProfile.push([0, L.roofH]);
    const roofMesh = markNamedPart(makeMesh('pavilion_roof_cone', makeLatheProfile(roofProfile, 16), matCanvas));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ribSteps = 9;
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        const pts = [];
        const rads = [];
        for (let k = 0; k <= ribSteps; k++) {
            const t = k / ribSteps;
            const r = evalRoofR(t) + 0.024 * S;
            pts.push([Math.sin(ang) * r, L.roofBaseY + t * L.roofH, Math.cos(ang) * r]);
            rads.push((0.068 - 0.036 * t) * S);
        }
        const ribMat = (i % 2 === 0) ? matPrimary : matBrass;
        const rib = makeMesh(`pavilion_roof_rib_${i}`, makeTaperedTube(pts, rads, 10, 6, { capEnds: true }), ribMat);
        animGroup.add(rib);
    }

    let spireBaseY = L.roofBaseY + L.roofH - 0.05 * S;
    if (roofStyle === 'tiered_spire') {
        const lanternH = 0.54 * S;
        const lanternR = L.rRoofEave * 0.24;
        const tierBaseY = L.roofBaseY + L.roofH * 0.72;
        const lanternDrum = markNamedPart(makeMesh('pavilion_upper_lantern', makeLatheProfile([
            [0, 0], [lanternR * 1.12, 0], [lanternR, 0.08 * S], [lanternR * 0.94, lanternH], [0, lanternH]
        ], 12), matPrimary));
        lanternDrum.position.set(0, tierBaseY, 0);

        const capH = 0.72 * S;
        const upperCap = markNamedPart(makeMesh('pavilion_upper_cap', makeLatheProfile([
            [0, 0], [lanternR * 1.38, 0], [lanternR * 0.78, capH * 0.42], [lanternR * 0.22, capH * 0.85], [0, capH]
        ], 12), matCanvas));
        upperCap.position.set(0, tierBaseY + lanternH - 0.04 * S, 0);

        const crownBand = makeMesh('pavilion_upper_crown_band', makeLatheProfile([
            [0, 0], [lanternR * 1.18, 0], [lanternR * 1.24, 0.06 * S], [lanternR * 1.16, 0.12 * S], [0, 0.12 * S]
        ], 12), matBrass);
        crownBand.position.set(0, tierBaseY + lanternH - 0.09 * S, 0);
        animGroup.add(lanternDrum, upperCap, crownBand);
        spireBaseY = tierBaseY + lanternH + capH - 0.08 * S;
    } else {
        const crownCollar = markNamedPart(makeMesh('pavilion_crown_collar', makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.38 * S, 0.12 * S], [0.28 * S, 0.26 * S], [0, 0.26 * S]
        ], 12), matBrass));
        crownCollar.position.set(0, spireBaseY - 0.12 * S, 0);
        animGroup.add(crownCollar);
    }

    const spireLen = (roofStyle === 'tiered_spire' ? 1.18 : 0.94) * S;
    const spirePole = markNamedPart(makeMesh('pavilion_spire_pole', makeLatheProfile([
        [0, 0], [L.rSpirePole * 1.4, 0], [L.rSpirePole, 0.16 * S], [L.rSpirePole * 0.65, spireLen], [0, spireLen]
    ], 8), matBrass));
    spirePole.position.set(0, spireBaseY - 0.06 * S, 0);

    const spireOrb = makeMesh('pavilion_spire_orb', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matBrass);
    spireOrb.position.set(0, spireBaseY + spireLen - 0.04 * S, 0);
    animGroup.add(spirePole, spireOrb);

    const pennantLen = 1.08 * S;
    const pennantH = 0.36 * S;
    const pennantGeo = makeSubdividedSheet(pennantLen, pennantH, 0.016 * S, {
        segX: 8, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 0.32, curveZ: 0.12 * S, pleatAmp: 0.03 * S, pleatCount: 2, centered: true
    });
    pennantGeo.translate(pennantLen * 0.5 + L.rSpirePole * 0.6, 0, 0);
    const pennantRig = bindAutoSkinByAxis('pavilion_top_pennant', pennantGeo, matBanner, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup
    });
    pennantRig.group.position.set(0, spireBaseY + spireLen - 0.30 * S, 0);
    pennantRig.mesh.receiveShadow = false;
    for (const b of pennantRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 15], y: [-28, 28], z: [-18, 18] } });
    }

    const stakeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.048 * S, 0.32 * S], [0.062 * S, 0.36 * S], [0, 0.38 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI / 2);
        const sx = clamp(Math.sin(ang) * L.rStakeRing, -(L.plinthW * 0.5 - 0.24 * S), L.plinthW * 0.5 - 0.24 * S, 0);
        const sz = clamp(Math.cos(ang) * L.rStakeRing, -(L.plinthD * 0.5 - 0.24 * S), L.plinthD * 0.5 - 0.24 * S, 0);
        const stake = makeMesh(`pavilion_guy_stake_${i}`, stakeGeo, matTimber);
        stake.position.set(sx, L.floorY - 0.04 * S, sz);
        stake.rotation.set(-Math.cos(ang) * 0.24, 0, Math.sin(ang) * 0.24);
        animGroup.add(stake);

        const eaveX = Math.sin(ang) * (L.rRoofEave - 0.08 * S);
        const eaveZ = Math.cos(ang) * (L.rRoofEave - 0.08 * S);
        makeStrutBetween(`pavilion_guy_rope_${i}`,
            [eaveX, L.roofBaseY - 0.04 * S, eaveZ],
            [sx, L.floorY + 0.24 * S, sz],
            0.016 * S, matRope, { parent: animGroup, embed: 0.02 * S });
    }
    stakeGeo.dispose();

    const brazierX = clamp(-(L.rDrumBot * 0.72), -(L.plinthW * 0.5 - 0.34 * S), L.plinthW * 0.5 - 0.34 * S, -1.2 * S);
    const brazierZ = clamp(L.rDrumBot + 0.40 * S, -(L.plinthD * 0.5 - 0.34 * S), L.plinthD * 0.5 - 0.34 * S, 1.8 * S);
    const brazierBase = markNamedPart(makeMesh('pavilion_brazier_base', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.16 * S, 0.14 * S], [0.09 * S, 0.62 * S], [0.18 * S, 0.76 * S], [0, 0.76 * S]
    ], 10), matIron));
    brazierBase.position.set(brazierX, L.floorY - 0.02 * S, brazierZ);

    const brazierBowl = makeMesh('pavilion_brazier_bowl', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.26 * S, 0.18 * S], [0.22 * S, 0.24 * S], [0, 0.20 * S]
    ], 10), matIron);
    brazierBowl.position.set(brazierX, L.floorY + 0.72 * S, brazierZ);

    const brazierEmbers = makeMesh('pavilion_brazier_embers', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.15 }), matGlow, false);
    brazierEmbers.position.set(brazierX, L.floorY + 0.92 * S, brazierZ);
    animGroup.add(brazierBase, brazierBowl, brazierEmbers);

    const lanX = L.entryW * 0.5 + 0.14 * S;
    const lanY = porchTopY - 0.28 * S;
    makeStrutBetween('pavilion_porch_lantern_arm',
        [lanX, lanY + 0.14 * S, porchPostZ],
        [lanX + 0.24 * S, lanY + 0.14 * S, porchPostZ + 0.12 * S],
        0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanHousing = makeMesh('pavilion_porch_lantern_housing', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.5), matIron);
    lanHousing.position.set(lanX + 0.22 * S, lanY - 0.02 * S, porchPostZ + 0.11 * S);
    const lanCore = makeMesh('pavilion_porch_lantern_glow', makeRoundedBox(0.13 * S, 0.15 * S, 0.13 * S, 0.02 * S, 1, 2.5), matGlow, false);
    lanCore.position.set(lanX + 0.22 * S, lanY - 0.02 * S, porchPostZ + 0.11 * S);
    animGroup.add(lanHousing, lanCore);

    const rearChestZ = -(L.rDrumBot + 0.34 * S);
    const rearChest = markNamedPart(makeMesh('pavilion_rear_chest', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.54 * S, 0.54 * S, 0.05 * S, 2, 2.5)), matTimber));
    rearChest.position.set(-0.36 * S, L.floorY + 0.26 * S, clamp(rearChestZ, -(L.plinthD * 0.5 - 0.34 * S), 0, rearChestZ));
    const rearBand = makeMesh('pavilion_rear_chest_trim', makeRoundedBox(0.96 * S, 0.10 * S, 0.58 * S, 0.02 * S, 1, 2.5), matBrass);
    rearBand.position.set(-0.36 * S, L.floorY + 0.36 * S, rearChest.position.z);

    const rearShield = makeMesh('pavilion_rear_crest_shield', shieldGeo, matBrass);
    rearShield.position.set(0, L.floorY + L.wallH * 0.58, -(L.rDrumBot * 0.96 + 0.03 * S));
    rearShield.rotation.y = Math.PI;
    animGroup.add(rearChest, rearBand, rearShield);
    mountSurfaceDecal('pavilion_rear_crest_decal', rearShield, heraldryMat, [0.38 * S, 0.42 * S], {
        face: '-z', surfaceOffset: 0.008 * S, offsetUV: [0, 0.01 * S], parent: animGroup
    });

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.12 });
    const bushSpots = [
        [L.rDrumBot * 0.95, -(L.rDrumBot * 0.82)],
        [-(L.rDrumBot * 0.98), -(L.rDrumBot * 0.68)],
        [-(L.rDrumBot * 1.02), L.rDrumBot * 0.52]
    ];
    for (const [bi, [bxRaw, bzRaw]] of bushSpots.entries()) {
        const bx = clamp(bxRaw, -(L.plinthW * 0.5 - 0.38 * S), L.plinthW * 0.5 - 0.38 * S, 0);
        const bz = clamp(bzRaw, -(L.plinthD * 0.5 - 0.38 * S), L.plinthD * 0.5 - 0.38 * S, 0);
        const bush = makeMesh(`pavilion_bush_${bi + 1}`, bushGeo, matGrass);
        bush.position.set(bx, L.floorY + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (hasWeaponsAndBanners) {
        const rackX = clamp(L.rDrumBot * 0.74, -(L.plinthW * 0.5 - 0.44 * S), L.plinthW * 0.5 - 0.44 * S, 1.3 * S);
        const rackZ = clamp(L.rDrumBot + 0.36 * S, -(L.plinthD * 0.5 - 0.38 * S), L.plinthD * 0.5 - 0.38 * S, 1.8 * S);

        const rackBase = markNamedPart(makeMesh('pavilion_lance_rack_base', makeRoundedBox(0.76 * S, 0.12 * S, 0.34 * S, 0.03 * S, 1, 2.5), matTimber));
        rackBase.position.set(rackX, L.floorY + 0.05 * S, rackZ);
        const rackBar = makeMesh('pavilion_lance_rack_bar', makeRoundedBox(0.74 * S, 0.10 * S, 0.12 * S, 0.025 * S, 1, 2.5), matTimber);
        rackBar.position.set(rackX, L.floorY + 0.88 * S, rackZ - 0.04 * S);
        animGroup.add(rackBase, rackBar);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`pavilion_rack_post_${sgn > 0 ? 'l' : 'r'}`,
                [rackX + sgn * 0.32 * S, L.floorY + 0.04 * S, rackZ],
                [rackX + sgn * 0.28 * S, L.floorY + 0.92 * S, rackZ - 0.04 * S],
                0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }

        const lanceGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.058 * S, 0.28 * S], [0.045 * S, 0.56 * S],
            [0.032 * S, 1.68 * S], [0.008 * S, 2.15 * S], [0, 2.18 * S]
        ], 8);
        const vamplateGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.11 * S, 0.10 * S], [0.055 * S, 0.20 * S], [0, 0.20 * S]
        ], 8);
        for (const [li, dx] of [-0.14 * S, 0.14 * S].entries()) {
            const lx = rackX + dx;
            const lance = makeMesh(`pavilion_joust_lance_${li + 1}`, lanceGeo, li === 0 ? matPrimary : matCanvas);
            lance.position.set(lx, L.floorY + 0.08 * S, rackZ + 0.02 * S);
            lance.rotation.x = -0.10;
            const vamp = makeMesh(`pavilion_lance_vamplate_${li + 1}`, vamplateGeo, matBrass);
            vamp.position.set(lx, L.floorY + 0.54 * S, rackZ - 0.02 * S);
            vamp.rotation.x = -0.10;
            animGroup.add(lance, vamp);
        }
        lanceGeo.dispose(); vamplateGeo.dispose();

        const rackShield = makeMesh('pavilion_rack_shield', shieldGeo, matBrass);
        rackShield.position.set(rackX + 0.28 * S, L.floorY + 0.38 * S, rackZ + 0.18 * S);
        rackShield.rotation.set(-0.22, -0.34, 0);
        rackShield.scale.setScalar(0.82);
        animGroup.add(rackShield);

        const stdPoleGeo = makeLatheProfile([
            [0, 0], [0.062 * S, 0], [0.044 * S, 0.14 * S], [0.036 * S, 2.75 * S], [0.068 * S, 2.86 * S], [0, 3.04 * S]
        ], 8);
        const bannerGeo = makeSubdividedSheet(0.46 * S, 1.18 * S, 0.018 * S, {
            segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.06 * S, pleatAmp: 0.02 * S, pleatCount: 2, centered: true
        });
        for (const sgn of [-1, 1]) {
            const sx = clamp(sgn * (L.rDrumBot + 0.46 * S), -(L.plinthW * 0.5 - 0.32 * S), L.plinthW * 0.5 - 0.32 * S, 0);
            const sz = clamp(L.rDrumBot * 0.36, -(L.plinthD * 0.5 - 0.32 * S), L.plinthD * 0.5 - 0.32 * S, 0);
            const stdPole = markNamedPart(makeMesh(`pavilion_standard_pole_${sgn > 0 ? 'l' : 'r'}`, stdPoleGeo, matTimber));
            stdPole.position.set(sx, L.floorY - 0.02 * S, sz);
            const stdBar = makeMesh(`pavilion_standard_crossbar_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.56 * S, 0.055 * S, 0.055 * S, 0.015 * S, 1, 2.5), matBrass);
            stdBar.position.set(sx, L.floorY + 2.58 * S, sz + 0.04 * S);
            const stdFlag = makeMesh(`pavilion_standard_banner_${sgn > 0 ? 'l' : 'r'}`, bannerGeo, matBanner);
            stdFlag.position.set(sx, L.floorY + 1.96 * S, sz + 0.05 * S);
            stdFlag.receiveShadow = false;
            animGroup.add(stdPole, stdBar, stdFlag);
        }
        stdPoleGeo.dispose(); bannerGeo.dispose();
    }
    shieldGeo.dispose();

    addSocket('front_entry', animGroup, [0, L.floorY, porchPostZ + 0.38 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, spireBaseY + spireLen + 0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, porchTopY + 0.18 * S, porchPostZ + 0.14 * S], [0, 0, 0], { accepts: ['shield', 'prop_small'] });

    addAutoCollider(plinthMesh, { name: 'col_pavilion_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([drumMesh, roofMesh], { name: 'col_pavilion_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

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