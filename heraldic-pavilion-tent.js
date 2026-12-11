// Asset: heraldic_pavilion_tent | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl-chibi octagonal medieval tournament pavilion with scalloped valance, skinned finial pennant, recessed entry & optional jousting gear.

export const meta = {
    id: 'heraldic_pavilion_tent',
    name: 'Heraldic Pavilion Tent',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets', 'banner_sway'],
    sceneTags: ['tent', 'pavilion', 'medieval', 'heraldic', 'tournament', 'camp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'azure_lion', 'emerald_stag'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentRadius: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        canopyStyle: { type: 'select', group: 'structure', default: 'royal_awning', options: ['classic_conical', 'royal_awning', 'grand_tiered'] },
        hasTournamentGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Tournament Pavilion', values: { colorway: 'royal_crimson', accentColor: '', tentRadius: 2.1, canopyStyle: 'royal_awning', hasTournamentGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Field Tent', values: { colorway: 'emerald_stag', accentColor: '', tentRadius: 1.7, canopyStyle: 'classic_conical', hasTournamentGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Command Pavilion', values: { colorway: 'azure_lion', accentColor: '', tentRadius: 2.5, canopyStyle: 'grand_tiered', hasTournamentGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Camp Pavilion', values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', tentRadius: 2.1, canopyStyle: 'grand_tiered', hasTournamentGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Field Canopy', values: { colorway: 'azure_lion', accentColor: '#FFBE42', tentRadius: 2.3, canopyStyle: 'classic_conical', hasTournamentGear: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['jousting_tilt_barrier', 'medieval_armor_stand', 'tournament_spectator_bleacher', 'royal_heraldic_warhorse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile, makeBonePivot,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'azure_lion', 'emerald_stag'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentRadius = clamp(options.tentRadius, 1.7, 2.5, 2.1);
    const canopyStyle = pick(options.canopyStyle, ['classic_conical', 'royal_awning', 'grand_tiered'], 'royal_awning');
    const hasTournamentGear = options.hasTournamentGear !== undefined ? Boolean(options.hasTournamentGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentRadius, canopyStyle, hasTournamentGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: { primary: '#C93B4B', secondary: '#F6ECD8', trim: '#D4A24C', timber: '#7A4E2B', leather: '#5A3A22', glow: '#FF9E2C' },
        azure_lion: { primary: '#2F6FD6', secondary: '#F5EFE0', trim: '#E0B24C', timber: '#6E4726', leather: '#4D331E', glow: '#FFB84D' },
        emerald_stag: { primary: '#2F7D52', secondary: '#F3ECD8', trim: '#D6A84E', timber: '#704928', leather: '#543820', glow: '#FFAE38' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cosOct = Math.cos(Math.PI / 8);
    const sinOct = Math.sin(Math.PI / 8);
    const rWall = tentRadius * S;
    const rWallTop = rWall * 0.95;
    const wallH = 2.15 * S;
    const roofH = (canopyStyle === 'grand_tiered' ? 2.45 : 2.05) * S;
    const rRoofEaves = rWall * 1.12;
    const plinthH = 0.22 * S;
    const turfH = 0.05 * S;
    const turfTopY = plinthH + turfH * 0.5;
    const wallBaseY = turfTopY - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.04 * S;
    const finialBaseY = roofBaseY + roofH;
    const finialPoleH = 1.05 * S;

    const L = strictLayout({
        S,
        plinthW: (tentRadius * 2 + 1.65) * S,
        plinthH,
        plinthD: (tentRadius * 2 + 1.85) * S,
        turfH,
        turfTopY,
        rWall,
        rWallTop,
        apothema: rWall * cosOct,
        apothemaTop: rWallTop * cosOct,
        faceWidth: 2 * rWallTop * sinOct,
        wallBaseY,
        wallH,
        roofBaseY,
        roofH,
        rRoofEaves,
        finialBaseY,
        finialPoleH,
        finialTopY: finialBaseY + finialPoleH + 0.16 * S,
        entryFrontZ: rWall * cosOct + 0.14 * S
    });

    const matCanvasPrimary = makeMat('mat_tent_canvas_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matCanvasSecondary = makeMat('mat_tent_canvas_secondary', 'cloth_accent', {
        color: pal.secondary, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_tent_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matLeather = makeMat('mat_tent_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
    });
    const matStone = makeMat('mat_tent_stone', 'stone_mineral', {
        color: '#7A828E', roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matGrass = makeMat('mat_tent_grass', 'primary_surface', {
        color: '#56A846', roughness: 0.86, metalness: 0.02
    });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matInterior = makeMat('mat_tent_interior', 'secondary_trim', {
        color: '#2B1F1C', roughness: 0.90, metalness: 0.01
    });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas_primary) matByName.mat_tent_canvas_primary.color.set(p.primary);
        if (matByName.mat_tent_canvas_secondary) matByName.mat_tent_canvas_secondary.color.set(p.secondary);
        if (matByName.mat_tent_brass) matByName.mat_tent_brass.color.set(p.trim);
        if (matByName.mat_tent_timber) matByName.mat_tent_timber.color.set(p.timber);
        if (matByName.mat_tent_leather) matByName.mat_tent_leather.color.set(p.leather);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.20);
            setNightEmissive(matByName.mat_tent_glow, g, 1.55);
        }
    });

    const clampPlinthX = (x, margin) => clamp(x, -(L.plinthW * 0.5 - margin), L.plinthW * 0.5 - margin, 0);
    const clampPlinthZ = (z, margin) => clamp(z, -(L.plinthD * 0.5 - margin), L.plinthD * 0.5 - margin, 0);

    // 1. Miniature Diorama Plinth & Turf Top
    const plinth = markNamedPart(makeMesh('pavilion_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfTop = makeMesh('pavilion_turf_top', makeRoundedBox(L.plinthW - 0.18 * S, L.turfH, L.plinthD - 0.18 * S, 0.04 * S, 2, 2.5), matGrass);
    turfTop.position.set(0, L.plinthH + L.turfH * 0.35, 0);
    animGroup.add(turfTop);

    const entryCarpet = markNamedPart(makeMesh('pavilion_entry_carpet', makeRoundedBox(1.18 * S, 0.036 * S, 1.12 * S, 0.014 * S, 2, 2.5), matCanvasPrimary));
    entryCarpet.position.set(0, L.turfTopY + 0.012 * S, clampPlinthZ(L.apothema + 0.32 * S, 0.62 * S));
    animGroup.add(entryCarpet);

    // 2. Octagonal Pavilion Body, Base Skirt & Corner Poles
    const skirtGeo = makeLatheProfile([
        [0, 0],
        [L.rWall + 0.04 * S, 0],
        [L.rWall + 0.045 * S, 0.22 * S],
        [L.rWall + 0.01 * S, 0.28 * S],
        [0, 0.28 * S]
    ], 8);
    const baseSkirt = makeMesh('pavilion_base_skirt', skirtGeo, matLeather);
    baseSkirt.position.set(0, L.wallBaseY, 0);
    baseSkirt.rotation.y = Math.PI / 8;
    animGroup.add(baseSkirt);

    const wallGeo = makeLatheProfile([
        [0, 0],
        [L.rWall, 0],
        [L.rWall * 0.975, L.wallH * 0.5],
        [L.rWallTop, L.wallH],
        [0, L.wallH]
    ], 8);
    const wallMesh = markNamedPart(makeMesh('pavilion_wall_body', wallGeo, matCanvasSecondary));
    wallMesh.position.set(0, L.wallBaseY, 0);
    wallMesh.rotation.y = Math.PI / 8;
    animGroup.add(wallMesh);

    const poleGeo = makeLatheProfile([
        [0, 0],
        [0.062 * S, 0],
        [0.056 * S, L.wallH + 0.06 * S],
        [0, L.wallH + 0.06 * S]
    ], 8);
    const poleCapGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0.02 * S], [0.068 * S, 0.08 * S], [0, 0.10 * S]
    ], 8);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + Math.PI / 8;
        const px = Math.sin(ang) * (L.rWall * 0.985);
        const pz = Math.cos(ang) * (L.rWall * 0.985);
        const pole = makeMesh(`tent_pole_${i}`, poleGeo, matTimber);
        pole.position.set(px, L.wallBaseY, pz);
        animGroup.add(pole);

        const cap = makeMesh(`tent_pole_collar_${i}`, poleCapGeo, matBrass);
        cap.position.set(px, L.wallBaseY + L.wallH - 0.14 * S, pz);
        animGroup.add(cap);
    }
    poleGeo.dispose();
    poleCapGeo.dispose();

    // 3. Sweeping Conical Octagonal Roof, Ribs & Scalloped Heraldic Valance
    const roofPairs = [[0, 0], [L.rRoofEaves, 0]];
    for (let k = 1; k <= 6; k++) {
        const t = k / 6;
        const rAt = L.rRoofEaves * (1 - t) * (1 - 0.14 * Math.sin(t * Math.PI));
        const yAt = L.roofH * Math.pow(t, 0.92);
        roofPairs.push([Math.max(0.08 * S, rAt), yAt]);
    }
    roofPairs.push([0, L.roofH]);
    const roofGeo = makeLatheProfile(roofPairs, 8);
    const roofMesh = markNamedPart(makeMesh('pavilion_roof_main', roofGeo, matCanvasPrimary));
    roofMesh.position.set(0, L.roofBaseY, 0);
    roofMesh.rotation.y = Math.PI / 8;
    animGroup.add(roofMesh);

    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + Math.PI / 8;
        const pBot = [Math.sin(ang) * (L.rRoofEaves - 0.02 * S), L.roofBaseY + 0.02 * S, Math.cos(ang) * (L.rRoofEaves - 0.02 * S)];
        const pMid = [Math.sin(ang) * (L.rRoofEaves * 0.44), L.roofBaseY + L.roofH * 0.51, Math.cos(ang) * (L.rRoofEaves * 0.44)];
        const pTop = [Math.sin(ang) * (0.10 * S), L.roofBaseY + L.roofH - 0.03 * S, Math.cos(ang) * (0.10 * S)];
        const ribGeo = makeTaperedTube([pBot, pMid, pTop], [0.048 * S, 0.042 * S, 0.036 * S], 10, 6);
        const rib = makeMesh(`roof_rib_${i}`, ribGeo, i % 2 === 0 ? matCanvasSecondary : matBrass);
        animGroup.add(rib);
    }

    // Scalloped Valance around all 8 eaves
    const valW = L.faceWidth * 1.04;
    const valH = 0.36 * S;
    const valPts = [
        [-valW * 0.5, valH * 0.5],
        [valW * 0.5, valH * 0.5],
        [valW * 0.5, -valH * 0.15],
        [valW * 0.32, -valH * 0.5],
        [valW * 0.16, -valH * 0.12],
        [0, -valH * 0.5],
        [-valW * 0.16, -valH * 0.12],
        [-valW * 0.32, -valH * 0.5],
        [-valW * 0.5, -valH * 0.15]
    ];
    const valanceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(valPts, 0.065 * S, 0.012 * S, { cornerRadius: 0.015 * S }));
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const dist = L.rRoofEaves * cosOct - 0.03 * S;
        const val = makeMesh(`pavilion_valance_${i}`, valanceGeo, i % 2 === 0 ? matCanvasPrimary : matCanvasSecondary);
        val.position.set(Math.sin(ang) * dist, L.roofBaseY - valH * 0.32, Math.cos(ang) * dist);
        val.rotation.y = ang;
        animGroup.add(val);
    }
    valanceGeo.dispose();

    // Optional Grand Tiered Upper Crown Lantern Canopy
    if (canopyStyle === 'grand_tiered') {
        const tierY = L.roofBaseY + L.roofH * 0.56;
        const rTier = L.rRoofEaves * 0.48;
        const tierDrum = markNamedPart(makeMesh('pavilion_upper_drum', makeLatheProfile([
            [0, 0], [rTier * 0.82, 0], [rTier * 0.80, 0.42 * S], [0, 0.42 * S]
        ], 8), matCanvasSecondary));
        tierDrum.position.set(0, tierY, 0);
        tierDrum.rotation.y = Math.PI / 8;
        animGroup.add(tierDrum);

        const tierRoof = makeMesh('pavilion_upper_roof', makeLatheProfile([
            [0, 0], [rTier * 1.12, 0], [rTier * 0.48, 0.44 * S], [0, 0.78 * S]
        ], 8), matCanvasPrimary);
        tierRoof.position.set(0, tierY + 0.36 * S, 0);
        tierRoof.rotation.y = Math.PI / 8;
        animGroup.add(tierRoof);

        const tierRim = makeMesh('pavilion_upper_rim', makeLatheProfile([
            [0, 0], [rTier * 1.15, 0], [rTier * 1.15, 0.07 * S], [0, 0.07 * S]
        ], 8), matBrass);
        tierRim.position.set(0, tierY + 0.33 * S, 0);
        tierRim.rotation.y = Math.PI / 8;
        animGroup.add(tierRim);
    }

    // 4. Front Recessed Entrance Alcove, Parted Curtains & Interior Warm Glow
    const entryW = Math.min(1.24 * S, L.faceWidth * 0.78);
    const entryH = L.wallH * 0.82;
    const entryD = 0.28 * S;
    const entryFrame = markNamedPart(makeMesh('pavilion_entry_frame', makeRecessedPanel(entryW, entryH, entryD, 0.11 * S, 0.20 * S, 0.02 * S), matTimber));
    entryFrame.position.set(0, L.wallBaseY + entryH * 0.5, L.apothema + 0.09 * S);
    animGroup.add(entryFrame);

    const entryBack = makeMesh('pavilion_entry_backing', makeRoundedBox(entryW - 0.20 * S, entryH - 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.5), matInterior);
    entryBack.position.set(0, L.wallBaseY + entryH * 0.5, L.apothema + 0.04 * S);
    animGroup.add(entryBack);

    const interiorLantern = makeMesh('pavilion_interior_lantern', makeLatheProfile([
        [0, 0], [0.11 * S, 0.04 * S], [0.14 * S, 0.18 * S], [0.09 * S, 0.30 * S], [0, 0.32 * S]
    ], 8), matGlow, false);
    interiorLantern.position.set(0, L.wallBaseY + entryH - 0.48 * S, L.apothema + 0.11 * S);
    animGroup.add(interiorLantern);

    makeStrutBetween('interior_lantern_chain', [0, L.wallBaseY + entryH - 0.10 * S, L.apothema + 0.11 * S], [0, L.wallBaseY + entryH - 0.18 * S, L.apothema + 0.11 * S], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cPts = [
            [sgn * (entryW * 0.24), L.wallBaseY + entryH - 0.06 * S, L.apothema + 0.19 * S],
            [sgn * (entryW * 0.44), L.wallBaseY + entryH * 0.52, L.apothema + 0.22 * S],
            [sgn * (entryW * 0.49), L.wallBaseY + 0.06 * S, L.apothema + 0.21 * S]
        ];
        const curtain = makeMesh(`entry_curtain_${tag}`, makeTaperedTube(cPts, [0.12 * S, 0.095 * S, 0.15 * S], 12, 8, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 0, 1] }), matCanvasPrimary);
        animGroup.add(curtain);

        const tie = makeMesh(`curtain_tie_${tag}`, makeRoundedBox(0.18 * S, 0.075 * S, 0.14 * S, 0.025 * S, 2, 2.5), matBrass);
        tie.position.set(sgn * (entryW * 0.44), L.wallBaseY + entryH * 0.50, L.apothema + 0.21 * S);
        animGroup.add(tie);
    }

    // Optional Royal Front Entrance Awning
    if (canopyStyle === 'royal_awning') {
        const awnW = entryW + 0.46 * S;
        const awnD = 0.88 * S;
        const awnZ = clampPlinthZ(L.apothema + awnD * 0.52, 0.50 * S);
        const awnRoof = markNamedPart(makeMesh('pavilion_front_awning', makeRoundedBox(awnW, 0.11 * S, awnD, 0.03 * S, 2, 2.45), matCanvasPrimary));
        awnRoof.position.set(0, L.wallBaseY + entryH + 0.12 * S, awnZ);
        awnRoof.rotation.x = 0.20;
        animGroup.add(awnRoof);

        const awnTrim = makeMesh('pavilion_awning_trim', makeRoundedBox(awnW + 0.04 * S, 0.08 * S, 0.08 * S, 0.02 * S, 2, 2.5), matBrass);
        awnTrim.position.set(0, L.wallBaseY + entryH + 0.02 * S, awnZ + awnD * 0.47);
        animGroup.add(awnTrim);

        for (const sgn of [-1, 1]) {
            const pX = sgn * (awnW * 0.44);
            const pZ = clampPlinthZ(awnZ + awnD * 0.40, 0.14 * S);
            const aPole = makeMesh(`awning_pole_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([
                [0, 0], [0.055 * S, 0], [0.048 * S, entryH + 0.06 * S], [0, entryH + 0.06 * S]
            ], 8), matTimber);
            aPole.position.set(pX, L.wallBaseY, pZ);
            animGroup.add(aPole);

            const aFinial = makeMesh(`awning_finial_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([
                [0, 0], [0.068 * S, 0.05 * S], [0.045 * S, 0.13 * S], [0, 0.19 * S]
            ], 8), matBrass);
            aFinial.position.set(pX, L.wallBaseY + entryH + 0.06 * S, pZ);
            animGroup.add(aFinial);
        }
    }

    // 5. Heraldic Heater Shields on Back & Side Walls (Back-3/4 & 360° Detail)
    const shieldPts = [
        [-0.26 * S, 0.30 * S],
        [0.26 * S, 0.30 * S],
        [0.25 * S, -0.04 * S],
        [0.14 * S, -0.24 * S],
        [0, -0.34 * S],
        [-0.14 * S, -0.24 * S],
        [-0.25 * S, -0.04 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.075 * S, 0.015 * S, { cornerRadius: 0.02 * S }));
    const heraldryMat = makeCanvasDecal('mat_pavilion_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.primary, primaryColor: pal.trim, accentColor: pal.secondary });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });

    const shieldConfigs = [
        { name: 'shield_back', pos: [0, L.wallBaseY + L.wallH * 0.56, -(L.apothema + 0.025 * S)], ry: Math.PI, face: '-z' },
        { name: 'shield_l', pos: [L.apothema + 0.025 * S, L.wallBaseY + L.wallH * 0.56, 0], ry: Math.PI * 0.5, face: '+x' },
        { name: 'shield_r', pos: [-(L.apothema + 0.025 * S), L.wallBaseY + L.wallH * 0.56, 0], ry: -Math.PI * 0.5, face: '-x' }
    ];
    for (const sc of shieldConfigs) {
        const sh = makeMesh(sc.name, shieldGeo, matBrass);
        sh.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
        sh.rotation.y = sc.ry;
        animGroup.add(sh);
        mountSurfaceDecal(`${sc.name}_crest`, sh, heraldryMat, [0.38 * S, 0.44 * S], {
            face: sc.face, surfaceOffset: 0.006 * S, parent: animGroup
        });
    }
    shieldGeo.dispose();

    // 6. Peak Crown Finial & Skinned Flowing Pennant Flag
    const finialBase = makeMesh('pavilion_finial_base', makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.22 * S, 0.12 * S], [0.12 * S, 0.24 * S], [0, 0.26 * S]
    ], 10), matBrass);
    finialBase.position.set(0, L.finialBaseY - 0.06 * S, 0);
    animGroup.add(finialBase);

    const finialPole = markNamedPart(makeMesh('pavilion_finial_pole', makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.032 * S, L.finialPoleH], [0, L.finialPoleH]
    ], 8), matTimber));
    finialPole.position.set(0, L.finialBaseY + 0.14 * S, 0);
    animGroup.add(finialPole);

    const finialOrb = makeMesh('pavilion_finial_orb', makeLatheProfile([
        [0, 0], [0.095 * S, 0.07 * S], [0.085 * S, 0.14 * S], [0.03 * S, 0.22 * S], [0, 0.28 * S]
    ], 10), matBrass);
    finialOrb.position.set(0, L.finialBaseY + L.finialPoleH + 0.06 * S, 0);
    animGroup.add(finialOrb);

    const flagPivot = makeBonePivot('flag_pivot', animGroup, [0, L.finialBaseY + L.finialPoleH - 0.16 * S, 0], {
        role: 'flag_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['y', 'z'],
        limitsDeg: { y: [-35, 35], z: [-15, 15] }
    });
    const pennantLen = 1.25 * S;
    const pennantH = 0.42 * S;
    const pennantGeo = makeSubdividedSheet(pennantLen, pennantH, 0.02 * S, {
        segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72, pleatAmp: 0.035 * S, pleatCount: 2, centered: true
    });
    pennantGeo.translate(pennantLen * 0.5, 0, 0);
    pennantGeo.rotateY(Math.PI * 0.5);
    const pennantRig = bindAutoSkinByAxis('pavilion_pennant', pennantGeo, matCanvasSecondary, {
        boneCount: 3, bonePrefix: 'flag', axis: 'z', invert: true, pinRoot: true, parent: flagPivot
    });
    pennantRig.mesh.receiveShadow = false;

    // 7. Guy Ropes & Grounded Tent Pegs (Clamped Inside Plinth)
    const pegGeo = makeRoundedBox(0.08 * S, 0.28 * S, 0.08 * S, 0.018 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const eavesX = Math.sin(ang) * (L.rRoofEaves - 0.04 * S);
        const eavesZ = Math.cos(ang) * (L.rRoofEaves - 0.04 * S);
        const rPeg = L.rWall + 0.52 * S;
        const pegX = clampPlinthX(Math.sin(ang) * rPeg, 0.18 * S);
        const pegZ = clampPlinthZ(Math.cos(ang) * rPeg, 0.18 * S);
        const peg = makeMesh(`tent_peg_${i}`, pegGeo, matTimber);
        peg.position.set(pegX, L.turfTopY + 0.08 * S, pegZ);
        peg.rotation.set(Math.cos(ang) * 0.36, 0, -Math.sin(ang) * 0.36);
        animGroup.add(peg);

        makeStrutBetween(`guy_rope_${i}`, [eavesX, L.roofBaseY + 0.02 * S, eavesZ], [pegX, L.turfTopY + 0.14 * S, pegZ], 0.015 * S, matLeather, { parent: animGroup, embed: 0.02 * S });
    }
    pegGeo.dispose();

    // 8. Grounded Foliage Bushes & Accent Stone (All Views Polish)
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.12 });
    const bushPos = [
        [clampPlinthX(L.rWall * 0.88, 0.34 * S), clampPlinthZ(-L.rWall * 0.88, 0.34 * S)],
        [clampPlinthX(-L.rWall * 0.88, 0.34 * S), clampPlinthZ(-L.rWall * 0.84, 0.34 * S)]
    ];
    for (let bi = 0; bi < bushPos.length; bi++) {
        const b = makeMesh(`plinth_bush_${bi + 1}`, bushGeo, matGrass);
        b.position.set(bushPos[bi][0], L.turfTopY + 0.14 * S, bushPos[bi][1]);
        b.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(b);
    }
    bushGeo.dispose();

    const accentRock = makeMesh('plinth_rock_1', makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.0 }), matStone);
    accentRock.position.set(clampPlinthX(-L.rWall * 0.92, 0.28 * S), L.turfTopY + 0.08 * S, clampPlinthZ(-L.rWall * 0.56, 0.28 * S));
    animGroup.add(accentRock);

    // 9. Hero Asymmetric Tournament Gear (Structure Knob)
    if (hasTournamentGear) {
        // Left-Front (+X, +Z): Jousting Lance Rack & Supply Barrel
        const rackX = clampPlinthX(L.rWall * 0.82 + 0.24 * S, 0.38 * S);
        const rackZ = clampPlinthZ(L.apothema + 0.16 * S, 0.36 * S);
        const rackPostGeo = makeRoundedBox(0.08 * S, 0.92 * S, 0.08 * S, 0.018 * S, 1, 2.5);
        for (const dx of [-0.26 * S, 0.26 * S]) {
            const rp = makeMesh(`lance_rack_post_${dx > 0 ? 'l' : 'r'}`, rackPostGeo, matTimber);
            rp.position.set(rackX + dx, L.turfTopY + 0.44 * S, rackZ);
            animGroup.add(rp);
        }
        rackPostGeo.dispose();

        const rackBar = markNamedPart(makeMesh('lance_rack_bar', makeRoundedBox(0.66 * S, 0.08 * S, 0.09 * S, 0.018 * S, 1, 2.5), matTimber));
        rackBar.position.set(rackX, L.turfTopY + 0.78 * S, rackZ);
        animGroup.add(rackBar);

        const lanceGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.048 * S, 0.55 * S], [0.13 * S, 0.62 * S],
            [0.055 * S, 0.72 * S], [0.036 * S, 1.85 * S], [0, 2.25 * S]
        ], 8);
        for (let li = 0; li < 2; li++) {
            const lance = makeMesh(`jousting_lance_${li + 1}`, lanceGeo, li === 0 ? matCanvasPrimary : matBrass);
            lance.position.set(rackX + (li === 0 ? -0.10 * S : 0.12 * S), L.turfTopY - 0.01 * S, rackZ - 0.05 * S);
            lance.rotation.set(0.14, 0, li === 0 ? -0.06 : 0.07);
            animGroup.add(lance);
        }
        lanceGeo.dispose();

        const barrelX = clampPlinthX(L.rWall * 0.94, 0.34 * S);
        const barrelZ = clampPlinthZ(L.rWall * 0.32, 0.34 * S);
        const barrel = markNamedPart(makeMesh('supply_barrel', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.29 * S, 0.32 * S], [0.24 * S, 0.64 * S], [0, 0.64 * S]
        ], 10), matTimber));
        barrel.position.set(barrelX, L.turfTopY - 0.01 * S, barrelZ);
        animGroup.add(barrel);

        for (const hy of [0.16 * S, 0.48 * S]) {
            const hoop = makeMesh(`barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`, makeLatheProfile([
                [0, 0], [0.285 * S, 0], [0.285 * S, 0.045 * S], [0, 0.045 * S]
            ], 10), matIron);
            hoop.position.set(barrelX, L.turfTopY + hy, barrelZ);
            animGroup.add(hoop);
        }

        // Right-Front (-X, +Z): Wrought-Iron Lantern Post & Heraldic Banner Standard
        const postX = clampPlinthX(-(L.rWall * 0.84 + 0.20 * S), 0.34 * S);
        const postZ = clampPlinthZ(L.apothema + 0.14 * S, 0.36 * S);
        const lPost = markNamedPart(makeMesh('camp_lantern_post', makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.055 * S, 0.16 * S], [0.042 * S, 2.08 * S], [0, 2.12 * S]
        ], 8), matIron));
        lPost.position.set(postX, L.turfTopY - 0.01 * S, postZ);
        animGroup.add(lPost);

        const armTipX = clampPlinthX(postX + 0.36 * S, 0.22 * S);
        makeStrutBetween('camp_lantern_arm', [postX, L.turfTopY + 1.98 * S, postZ], [armTipX, L.turfTopY + 1.98 * S, postZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('camp_lantern_brace', [postX, L.turfTopY + 1.72 * S, postZ], [postX + 0.22 * S, L.turfTopY + 1.98 * S, postZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('camp_lantern_chain', [armTipX, L.turfTopY + 1.98 * S, postZ], [armTipX, L.turfTopY + 1.82 * S, postZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanternCap = makeMesh('camp_lantern_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.12 * S, 0.09 * S], [0, 0.14 * S]
        ], 6), matIron);
        lanternCap.position.set(armTipX, L.turfTopY + 1.72 * S, postZ);
        animGroup.add(lanternCap);

        const lanternCore = makeMesh('camp_lantern_glow', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.12 * S, 0.24 * S], [0, 0.24 * S]
        ], 6), matGlow, false);
        lanternCore.position.set(armTipX, L.turfTopY + 1.48 * S, postZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh('camp_lantern_base', makeLatheProfile([
            [0, 0], [0.06 * S, 0], [0.14 * S, 0.06 * S], [0, 0.08 * S]
        ], 6), matIron);
        lanternBase.position.set(armTipX, L.turfTopY + 1.42 * S, postZ);
        animGroup.add(lanternBase);

        // Side Heraldic Banner Standard (-X, Mid)
        const stdX = clampPlinthX(-(L.rWall * 0.96 + 0.14 * S), 0.26 * S);
        const stdZ = clampPlinthZ(L.rWall * 0.22, 0.34 * S);
        const stdPole = markNamedPart(makeMesh('banner_standard_pole', makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.036 * S, 2.35 * S], [0, 2.42 * S]
        ], 8), matTimber));
        stdPole.position.set(stdX, L.turfTopY - 0.01 * S, stdZ);
        animGroup.add(stdPole);

        const stdCross = makeMesh('banner_standard_crossbar', makeRoundedBox(0.66 * S, 0.055 * S, 0.055 * S, 0.015 * S, 1, 2.5), matBrass);
        stdCross.position.set(stdX, L.turfTopY + 2.18 * S, stdZ);
        animGroup.add(stdCross);

        const stdCloth = makeMesh('banner_standard_cloth', makeRoundedBox(0.56 * S, 0.96 * S, 0.035 * S, 0.012 * S, 2, 2.5), matCanvasPrimary);
        stdCloth.position.set(stdX, L.turfTopY + 1.66 * S, stdZ + 0.02 * S);
        animGroup.add(stdCloth);

        mountSurfaceDecal('banner_standard_crest', stdCloth, heraldryMat, [0.44 * S, 0.56 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.turfTopY, L.entryFrontZ + 0.35 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.wallBaseY + L.wallH * 0.88, L.apothema + 0.16 * S], [0, 0, 0], { accepts: ['shield', 'prop_small'] });

    addAutoCollider([plinth, wallMesh, roofMesh], { name: 'col_pavilion_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_pavilion_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}