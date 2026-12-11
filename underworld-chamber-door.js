// Asset: underworld_chamber_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.000m underworld chamber double-door archway with hinged leaves, recessed vestibule,
// and optional soul-flame wall braziers for seamless dungeon_module tiling.

export const meta = {
    id: 'underworld_chamber_door',
    name: 'Underworld Chamber Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'double_door'],
    sceneTags: ['underworld', 'dungeon', 'chamber', 'door', 'modular', 'obsidian', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crypt', options: ['obsidian_crypt', 'stygian_bronze', 'ashen_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'horned_crest', options: ['horned_crest', 'stepped_cornice', 'flat_lintel'] },
        hasSoulBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Horned Gate',
            values: { colorway: 'obsidian_crypt', accentColor: '', wallHeight: 3.0, topTrimStyle: 'horned_crest', hasSoulBraziers: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Catacomb',
            values: { colorway: 'ashen_catacomb', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_lintel', hasSoulBraziers: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Stygian Sanctum',
            values: { colorway: 'stygian_bronze', accentColor: '', wallHeight: 3.4, topTrimStyle: 'horned_crest', hasSoulBraziers: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Soulfire Night Vigil',
            values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', wallHeight: 3.0, topTrimStyle: 'stepped_cornice', hasSoulBraziers: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Stepped Ashen Vault',
            values: { colorway: 'ashen_catacomb', accentColor: '#FF3B6B', wallHeight: 3.2, topTrimStyle: 'stepped_cornice', hasSoulBraziers: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['underworld_obsidian_wall', 'underworld_soul_brazier', 'underworld_crypt_altar', 'underworld_iron_portcullis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crypt', 'stygian_bronze', 'ashen_catacomb'], 'obsidian_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['horned_crest', 'stepped_cornice', 'flat_lintel'], 'horned_crest');
    const hasSoulBraziers = options.hasSoulBraziers !== undefined ? Boolean(options.hasSoulBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasSoulBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crypt: { stone: '#424754', trim: '#2E323D', door: '#362B2B', bronze: '#B88944', iron: '#2A2F38', flame: '#00E5FF' },
        stygian_bronze: { stone: '#4B4845', trim: '#35312E', door: '#4A3124', bronze: '#D4A24C', iron: '#30343C', flame: '#FF9E2C' },
        ashen_catacomb: { stone: '#666B75', trim: '#4A4E58', door: '#453A36', bronze: '#9E8562', iron: '#323842', flame: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
    const flameHex = resolveHex(accentColor, pal.flame);

    const doorW = 1.16;
    const doorH = 2.04;
    const corniceH = 0.22;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.46,
        corniceH,
        doorW,
        doorH,
        sidePierW: (2.0 - doorW) * 0.5,
        headerH: wallHeight - corniceH - doorH,
        leafW: (doorW - 0.08) * 0.5,
        leafH: doorH - 0.04,
        leafD: 0.072,
        vestibuleD: 0.24,
        recessDepth: 0.20,
        rMedallion: 0.135,
        rRing: 0.056,
        rRivet: 0.015,
        rHinge: 0.022
    });

    const matStone = makeMat('mat_uw_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_uw_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.06,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_uw_door', 'wood_natural', {
        color: pal.door, roughness: 0.72, metalness: 0.06,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_uw_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matIron = makeMat('mat_uw_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
        microTexture: true, microKind: 'metal'
    });
    const matFlame = makeMat('mat_uw_emissive', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.06,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_uw_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1E2129';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.06, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = flameHex;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a0 = (i * Math.PI) / 4 - Math.PI * 0.5;
            const a1 = ((i + 3) * Math.PI) / 4 - Math.PI * 0.5;
            ctx.moveTo(cx + Math.cos(a0) * r * 0.68, cy + Math.sin(a0) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a1) * r * 0.68, cy + Math.sin(a1) * r * 0.68);
        }
        ctx.stroke();

        ctx.fillStyle = flameHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.30);
        ctx.lineTo(cx + r * 0.18, cy);
        ctx.lineTo(cx, cy + r * 0.30);
        ctx.lineTo(cx - r * 0.18, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_uw_stone) matByName.mat_uw_stone.color.set(p.stone);
        if (matByName.mat_uw_trim) matByName.mat_uw_trim.color.set(p.trim);
        if (matByName.mat_uw_door) matByName.mat_uw_door.color.set(p.door);
        if (matByName.mat_uw_bronze) matByName.mat_uw_bronze.color.set(p.bronze);
        if (matByName.mat_uw_iron) matByName.mat_uw_iron.color.set(p.iron);
        if (matByName.mat_uw_emissive) {
            matByName.mat_uw_emissive.color.set(f);
            setDayEmissive(matByName.mat_uw_emissive, f, 0.35);
            setNightEmissive(matByName.mat_uw_emissive, f, 1.65);
        }
        if (matByName.mat_uw_rune_decal) {
            setDayEmissive(matByName.mat_uw_rune_decal, f, 0.22);
            setNightEmissive(matByName.mat_uw_rune_decal, f, 1.15);
        }
    });

    const smooth = roleProfile.smoothness;
    const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.corniceH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.014, 1, smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.doorH + 0.08, L.wallD + 0.06, 0.014, 1, smooth));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.08, L.wallD + 0.084, 0.012, 1, smooth));
    const nicheGeo = makeRecessedPanel(0.18, 0.56, 0.06, 0.032, 0.042, 0.008);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterX = sgn * (L.doorW * 0.5 + 0.072);
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);

        const pilasterCap = makeMesh(`wall_pilaster_cap_${tag}`, pilasterCapGeo, matBronze);
        pilasterCap.position.set(pilasterX, L.doorH + 0.12, 0);
        animGroup.add(pilasterCap);

        const niche = makeMesh(`wall_niche_${tag}`, nicheGeo, matTrim);
        niche.position.set(sgn * 0.81, 1.04, L.wallD * 0.5 + 0.014);
        animGroup.add(niche);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();
    nicheGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBeam = markNamedPart(makeMesh(
        'wall_arch_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.30, 0.15, L.wallD + 0.072, 0.014, 1, smooth)),
        matTrim
    ));
    lintelBeam.position.set(0, L.doorH + 0.075, 0);
    animGroup.add(lintelBeam);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.17], [0.14, 0.17], [0.095, -0.15], [-0.095, -0.15]],
        L.wallD + 0.092, 0.014, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.12, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024], [L.rMedallion, -0.024], [L.rMedallion, 0.016], [L.rMedallion * 0.88, 0.028], [0, 0.028]
    ], 16));
    medallionGeo.rotateX(Math.PI * 0.5);
    const archMedallion = markNamedPart(makeMesh('arch_sigil_medallion', medallionGeo, matBronze));
    archMedallion.position.set(0, L.doorH + 0.13, L.wallD * 0.5 + 0.056);
    animGroup.add(archMedallion);
    medallionGeo.dispose();

    mountSurfaceDecal('arch_rune_decal', archMedallion, matRuneDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingGeo = makeRoundedBox(0.84, 0.048, L.wallD + 0.032, 0.010, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const coping = makeMesh(`wall_coping_${tag}`, copingGeo, matStone);
        coping.position.set(sgn * 0.52, L.wallH + 0.024, 0);
        animGroup.add(coping);
    }
    copingGeo.dispose();

    if (topTrimStyle === 'horned_crest') {
        const crestPlinth = markNamedPart(makeMesh(
            'crest_center_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.14, L.wallD + 0.016, 0.012, 1, smooth)),
            matTrim
        ));
        crestPlinth.position.set(0, L.wallH + 0.07, 0);
        animGroup.add(crestPlinth);

        const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0.0, 0.0], [0.16, 0.0], [0.28, 0.24], [0.18, 0.34], [0.09, 0.16], [0.0, 0.12]],
            0.09, 0.012, { axis: 'z', cornerRadius: 0.010 }
        ));
        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.0], [0.075, 0.0], [0.068, 0.06], [0.048, 0.18], [0.014, 0.26], [0, 0.28]
        ], 8));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const horn = makeMesh(`crest_horn_${tag}`, hornGeo, matBronze);
            horn.position.set(sgn * 0.12, L.wallH + 0.12, 0);
            if (sgn < 0) horn.rotation.y = Math.PI;
            animGroup.add(horn);

            const finial = makeMesh(`crest_finial_${tag}`, finialGeo, matTrim);
            finial.position.set(sgn * 0.78, L.wallH + 0.04, 0);
            animGroup.add(finial);
        }
        const crestGem = makeMesh('crest_soul_gem', makeFaceted(new THREE.OctahedronGeometry(0.062, 0)), matFlame, false);
        crestGem.position.set(0, L.wallH + 0.19, 0);
        animGroup.add(crestGem);
        hornGeo.dispose();
        finialGeo.dispose();
    } else if (topTrimStyle === 'stepped_cornice') {
        const friezeTier = markNamedPart(makeMesh(
            'cornice_step_tier',
            bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.11, L.wallD + 0.024, 0.012, 1, smooth)),
            matTrim
        ));
        friezeTier.position.set(0, L.wallH + 0.055, 0);
        animGroup.add(friezeTier);

        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.065, L.wallD + 0.096, 0.008, 1, smooth));
        for (let i = 0; i < 5; i++) {
            const dx = -0.72 + i * 0.36;
            const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matBronze);
            dentil.position.set(dx, L.wallH - L.corniceH - 0.032, 0);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();
    } else {
        const capRail = markNamedPart(makeMesh(
            'lintel_cap_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(1.84, 0.064, L.wallD - 0.04, 0.010, 1, smooth)),
            matBronze
        ));
        capRail.position.set(0, L.wallH + 0.032, 0);
        animGroup.add(capRail);
    }

    const ashlarSpecs = [
        [-0.80, 1.54, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [0.79, 2.26, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [-0.78, 2.18, -(L.wallD * 0.5 + 0.008), 0.24, 0.14],
        [0.80, 1.24, -(L.wallD * 0.5 + 0.008), 0.22, 0.13],
        [-0.79, 0.88, -(L.wallD * 0.5 + 0.008), 0.20, 0.12],
        [0.78, 1.82, -(L.wallD * 0.5 + 0.008), 0.22, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const ashlar = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.008, 1, 2.4), matTrim);
        ashlar.position.set(ax, ay, az);
        animGroup.add(ashlar);
    }

    const backArchBand = makeMesh(
        'back_arch_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.18, 0.11, 0.044, 0.010, 1, smooth)),
        matBronze
    );
    backArchBand.position.set(0, L.doorH + 0.24, -(L.wallD * 0.5 + 0.02));
    animGroup.add(backArchBand);

    const vestibule = markNamedPart(makeMesh(
        'chamber_vestibule',
        makeRecessedPanel(L.doorW - 0.01, L.doorH, L.vestibuleD, 0.065, L.recessDepth, 0.010),
        matTrim
    ));
    vestibule.position.set(0, L.doorH * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const threshold = markNamedPart(makeMesh(
        'chamber_threshold',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.06, 0.065, L.wallD + 0.09, 0.012, 1, smooth)),
        matTrim
    ));
    threshold.position.set(0, 0.0325, 0);
    animGroup.add(threshold);

    const leafGeo = makeRoundedBox(L.leafW - 0.004, L.leafH, L.leafD, 0.012, 2, 2.5);
    const panelInsetGeo = makeRecessedPanel(L.leafW - 0.12, L.leafH * 0.36, 0.028, 0.034, 0.018, 0.006);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.04, 0.072, L.leafD + 0.022, 0.008, 1, 2.7));
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, L.leafD + 0.034, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.13, 8);
    const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0.09], [0.065, 0.03], [0.048, -0.075], [0, -0.095], [-0.048, -0.075], [-0.065, 0.03]],
        0.024, 0.006, { axis: 'z', cornerRadius: 0.008 }
    ));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012, 6, 14);
    const barBracketGeo = makeRoundedBox(L.leafW * 0.72, 0.064, 0.036, 0.008, 1, 2.5);

    const doorLeaves = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const limitsY = sgn < 0 ? [-95, 0] : [0, 95];
        const openAngleY = sgn < 0 ? -openAmount * 1.48 : openAmount * 1.48;
        const hingeX = sgn * (L.doorW * 0.5 - 0.036);

        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, 0, L.wallD * 0.5 - 0.036], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openAngleY, 0] });

        const dirX = -sgn;
        const leafCenterX = dirX * (L.leafW * 0.5);
        const leaf = markNamedPart(makeMesh(`chamber_door_leaf_${tag}`, leafGeo, matDoor));
        leaf.position.set(leafCenterX, L.leafH * 0.5 + 0.04, 0);
        doorOff.add(leaf);
        doorLeaves[tag] = { leaf, host: doorOff };

        for (const [pi, py] of [[1, 0.58], [2, 1.44]]) {
            const panel = makeMesh(`door_panel_${tag}_${pi}`, panelInsetGeo, matIron);
            panel.position.set(leafCenterX, py, L.leafD * 0.5 + 0.004);
            doorOff.add(panel);
        }

        for (const [si, sy] of [[1, 0.24], [2, 1.02], [3, 1.82]]) {
            const strap = makeMesh(`door_strap_${tag}_${si}`, strapGeo, matBronze);
            strap.position.set(leafCenterX, sy, 0);
            doorOff.add(strap);

            const rivet = makeMesh(`door_rivet_${tag}_${si}`, rivetGeo, matBronze);
            rivet.position.set(dirX * (L.leafW * 0.78), sy, 0);
            doorOff.add(rivet);
        }

        for (const [hi, hy] of [[1, 0.42], [2, 1.62]]) {
            const hinge = makeMesh(`door_hinge_${tag}_${hi}`, hingeGeo, matIron);
            hinge.position.set(0, hy, L.leafD * 0.5 + 0.008);
            doorOff.add(hinge);
        }

        const handleX = dirX * (L.leafW * 0.76);
        const escutcheon = makeMesh(`door_escutcheon_${tag}`, escutcheonGeo, matBronze);
        escutcheon.position.set(handleX, 1.02, L.leafD * 0.5 + 0.018);
        doorOff.add(escutcheon);

        const ring = makeMesh(`door_knocker_ring_${tag}`, ringGeo, matBronze);
        ring.position.set(handleX, 0.96, L.leafD * 0.5 + 0.044);
        doorOff.add(ring);

        const backBar = makeMesh(`door_back_bar_${tag}`, barBracketGeo, matIron);
        backBar.position.set(leafCenterX, 1.02, -(L.leafD * 0.5 + 0.016));
        doorOff.add(backBar);
    }
    leafGeo.dispose();
    panelInsetGeo.dispose();
    strapGeo.dispose();
    rivetGeo.dispose();
    hingeGeo.dispose();
    escutcheonGeo.dispose();
    ringGeo.dispose();
    barBracketGeo.dispose();

    if (hasSoulBraziers) {
        const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0.0], [0.055, 0.0], [0.055, 0.16], [0.13, 0.20], [0.13, 0.24], [0, 0.24]],
            0.052, 0.008, { axis: 'x', cornerRadius: 0.008 }
        ));
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.0], [0.032, 0.0], [0.042, 0.025], [0.088, 0.068],
            [0.096, 0.098], [0.082, 0.104], [0.072, 0.080], [0.044, 0.056], [0, 0.052]
        ], 12));
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.80;
            const by = 1.62;
            const bz = L.wallD * 0.5;

            const bracket = markNamedPart(makeMesh(`brazier_bracket_${tag}`, bracketGeo, matIron));
            bracket.position.set(bx, by, bz - 0.01);
            animGroup.add(bracket);

            const bowl = makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze);
            bowl.position.set(bx, by + 0.22, bz + 0.105);
            animGroup.add(bowl);

            const flame = makeMesh(`brazier_soulfire_${tag}`, flameGeo, matFlame, false);
            flame.position.set(bx, by + 0.34, bz + 0.105);
            flame.scale.set(0.88, 1.38, 0.88);
            animGroup.add(flame);
        }
        bracketGeo.dispose();
        bowlGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0.07, -0.02], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_header', type: 'box', parentNode: animGroup,
        center: [0, L.doorH + (L.wallH - L.doorH) * 0.5, 0],
        halfExtents: [L.doorW * 0.5, (L.wallH - L.doorH) * 0.5, L.wallD * 0.5 + 0.03],
        layer: 'architecture'
    });
    addAutoCollider(doorLeaves.l.leaf, { name: 'col_door_l', type: 'box', parentNode: doorLeaves.l.host, layer: 'architecture' });
    addAutoCollider(doorLeaves.r.leaf, { name: 'col_door_r', type: 'box', parentNode: doorLeaves.r.host, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}