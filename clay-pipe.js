// Asset: clay_pipe | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'clay_pipe',
    name: 'Artisan Clay Pipe',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'detective_clue', 'tabletop_prop'],
    sceneTags: ['clay', 'pipe', 'detective', 'mystery', 'victorian', 'tavern', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kaolin_ivory', options: ['kaolin_ivory', 'terracotta_red', 'smoked_umber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.32, step: 0.06 },
        hasStandAndCap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Kaolin Detective Pipe', values: { colorway: 'kaolin_ivory', accentColor: '', stemLength: 1.0, hasStandAndCap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tavern Cutty Pipe', values: { colorway: 'terracotta_red', accentColor: '', stemLength: 0.78, hasStandAndCap: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Churchwarden', values: { colorway: 'kaolin_ivory', accentColor: '', stemLength: 1.32, hasStandAndCap: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glowing Hearth Ember', values: { colorway: 'smoked_umber', accentColor: '#FF7A1A', stemLength: 1.06, hasStandAndCap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Terracotta Stem', values: { colorway: 'terracotta_red', accentColor: '', stemLength: 1.20, hasStandAndCap: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['brass_magnifying_glass', 'detective_evidence_tray', 'wax_sealed_dossier', 'vintage_pocket_watch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kaolin_ivory', 'terracotta_red', 'smoked_umber'], 'kaolin_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemLength = clamp(options.stemLength, 0.78, 1.32, 1.0);
    const hasStandAndCap = options.hasStandAndCap !== undefined ? Boolean(options.hasStandAndCap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stemLength, hasStandAndCap, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        kaolin_ivory: { clay: '#EDE4D3', clayShade: '#D7CBB6', wood: '#8B5A32', felt: '#2E5947', brass: '#D4A24C', bit: '#2B2624', ember: '#FF7A1A', ash: '#4A3F3B' },
        terracotta_red: { clay: '#C46342', clayShade: '#A94F32', wood: '#5C3A21', felt: '#6E2B33', brass: '#C9884A', bit: '#E5D8C0', ember: '#FF6B1A', ash: '#483935' },
        smoked_umber: { clay: '#8E6A4E', clayShade: '#73533B', wood: '#423024', felt: '#2B3E59', brass: '#B5C0CC', bit: '#2E2825', ember: '#FF9E2C', ash: '#3E3633' }
    };
    const pal = PALETTES[colorway] || PALETTES.kaolin_ivory;
    const emberHex = resolveHex(accentColor, pal.ember);

    const plinthH = hasStandAndCap ? 0.032 * S : 0;
    const footH = hasStandAndCap ? 0.012 * S : 0;
    const cradleLift = hasStandAndCap ? 0.022 * S : 0;
    const baseY = footH + plinthH + cradleLift;
    const spanX = 0.34 * S * stemLength;

    const L = strictLayout({
        S,
        stemLength,
        hasStandAndCap,
        footH,
        plinthH,
        plinthTopY: footH + plinthH,
        cradleLift,
        baseY,
        spanX,
        bowlX: spanX * 0.35,
        bowlBotY: baseY + 0.018 * S,
        bowlH: 0.112 * S,
        bowlTiltZ: -0.14,
        rBowlBase: 0.025 * S,
        rBowlBelly: 0.044 * S,
        rBowlRim: 0.039 * S,
        rBowlInner: 0.030 * S,
        emberY: 0.088 * S,
        rShank: 0.017 * S,
        rBit: 0.0095 * S,
        stemTipX: -spanX * 0.65,
        plinthW: Math.max(0.28 * S, spanX * 0.84),
        plinthD: 0.148 * S,
        rTamper: 0.011 * S
    });

    const matClay = makeMat('mat_clay_body', 'stone_mineral', {
        color: pal.clay, roughness: 0.82, metalness: 0.0, microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matClayAccent = makeMat('mat_clay_relief', 'primary_surface', {
        color: pal.clayShade, roughness: 0.76, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_pipe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBit = makeMat('mat_mouthpiece_bit', 'secondary_trim', {
        color: pal.bit, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matFelt = makeMat('mat_stand_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matAsh = makeMat('mat_tobacco_ash', 'stone_mineral', {
        color: pal.ash, roughness: 0.90, metalness: 0.0, microKind: 'stone'
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: emberHex, roughness: 0.30, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBowlDecal = makeCanvasDecal('decal_clay_cartouche', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = 'rgba(130, 96, 66, 0.22)';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6B4C35';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#8C6849';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.70, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#5B3E2A';
        ctx.font = `bold ${Math.round(w * 0.24)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('221', cx, cy - h * 0.03, w * 0.56);
        ctx.font = `bold ${Math.round(w * 0.11)}px Georgia, serif`;
        ctx.fillText('CLAY', cx, cy + h * 0.19, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.02 });

    const matPlaqueDecal = makeCanvasDecal('decal_stand_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#C9963E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4C1B';
        ctx.lineWidth = Math.max(4, h * 0.07);
        ctx.strokeRect(w * 0.04, h * 0.10, w * 0.92, h * 0.80);
        ctx.fillStyle = '#3B260C';
        ctx.font = `bold ${Math.round(h * 0.40)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 221 · CLAY', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 512, height: 128, transparent: false, roughness: 0.28, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kaolin_ivory;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_clay_body) matByName.mat_clay_body.color.set(p.clay);
        if (matByName.mat_clay_relief) matByName.mat_clay_relief.color.set(p.clayShade);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_felt) matByName.mat_stand_felt.color.set(p.felt);
        if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
        if (matByName.mat_mouthpiece_bit) matByName.mat_mouthpiece_bit.color.set(p.bit);
        if (matByName.mat_tobacco_ash) matByName.mat_tobacco_ash.color.set(p.ash);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(eHex);
            setDayEmissive(matByName.mat_ember_core, eHex, 0.32);
            setNightEmissive(matByName.mat_ember_core, eHex, 1.55);
        }
    });

    // ---- Primary: Sculpted Hollow Clay Bowl Assembly ----
    const bowlGroup = makeGroup('clay_bowl_group');
    bowlGroup.position.set(L.bowlX, L.bowlBotY, 0);
    bowlGroup.rotation.z = L.bowlTiltZ;
    animGroup.add(bowlGroup);

    const bowlProfile = [
        [0, 0],
        [L.rBowlBase * 0.85, 0.002 * S],
        [L.rBowlBase * 1.12, L.bowlH * 0.14],
        [L.rBowlBelly * 0.96, L.bowlH * 0.38],
        [L.rBowlBelly, L.bowlH * 0.62],
        [L.rBowlRim * 1.04, L.bowlH * 0.86],
        [L.rBowlRim * 1.07, L.bowlH * 0.96],
        [L.rBowlRim * 0.96, L.bowlH],
        [L.rBowlInner, L.bowlH],
        [L.rBowlInner * 0.95, L.bowlH * 0.72],
        [L.rBowlInner * 0.78, L.bowlH * 0.45],
        [0, L.bowlH * 0.42]
    ];
    const bowlGeo = makeLatheProfile(bowlProfile, 22);
    const bowlMesh = markNamedPart(makeMesh('clay_pipe_bowl', bowlGeo, matClay));
    bowlGroup.add(bowlMesh);
    bowlGeo.dispose();

    const spurGeo = makeLatheProfile([
        [0, -0.018 * S],
        [0.0085 * S, -0.018 * S],
        [0.011 * S, -0.009 * S],
        [0.016 * S, 0.006 * S],
        [0, 0.008 * S]
    ], 12);
    const spurMesh = markNamedPart(makeMesh('clay_bowl_spur', spurGeo, matClayAccent));
    spurMesh.position.set(-0.003 * S, 0, 0);
    bowlGroup.add(spurMesh);
    spurGeo.dispose();

    const rimBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBowlRim * 0.98, L.bowlH * 0.86],
        [L.rBowlRim * 1.11, L.bowlH * 0.89],
        [L.rBowlRim * 1.11, L.bowlH * 0.95],
        [L.rBowlRim * 0.98, L.bowlH * 0.98]
    ], 20));
    bowlGroup.add(makeMesh('clay_bowl_rim_bead', rimBeadGeo, matClayAccent));
    rimBeadGeo.dispose();

    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBowlBase * 0.95, L.bowlH * 0.17],
        [L.rBowlBelly * 0.86, L.bowlH * 0.20],
        [L.rBowlBelly * 0.88, L.bowlH * 0.26],
        [L.rBowlBase * 1.05, L.bowlH * 0.29]
    ], 18));
    bowlGroup.add(makeMesh('clay_bowl_waist_band', waistBandGeo, matClayAccent));
    waistBandGeo.dispose();

    const fluteAngles = [0.22 * Math.PI, 0.78 * Math.PI, 1.22 * Math.PI, 1.78 * Math.PI];
    for (let i = 0; i < fluteAngles.length; i++) {
        const a = fluteAngles[i];
        const ca = Math.cos(a), sa = Math.sin(a);
        const fPts = [
            [ca * L.rBowlBelly * 0.82, L.bowlH * 0.27, sa * L.rBowlBelly * 0.82],
            [ca * L.rBowlBelly * 0.99, L.bowlH * 0.54, sa * L.rBowlBelly * 0.99],
            [ca * L.rBowlRim * 1.02, L.bowlH * 0.84, sa * L.rBowlRim * 1.02]
        ];
        const fluteGeo = makeTaperedTube(fPts, [0.004 * S, 0.0055 * S, 0.0038 * S], 8, 6);
        bowlGroup.add(makeMesh(`clay_bowl_flute_${i + 1}`, fluteGeo, matClayAccent));
        fluteGeo.dispose();
    }

    mountSurfaceDecal('pipe_bowl_cartouche', bowlMesh, matBowlDecal, [0.036 * S, 0.036 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: bowlGroup
    });

    // ---- Inner Tobacco Bed & Glowing Ember Core (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', bowlGroup, [0, L.emberY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });
    markNamedPart(corePivot);

    const bedGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rBowlInner * 0.96, -0.022 * S],
        [L.rBowlInner * 0.96, -0.004 * S],
        [L.rBowlInner * 0.66, 0.005 * S],
        [0, 0.008 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('pipe_tobacco_bed', bedGeo, matAsh)));
    bedGeo.dispose();

    const coalOffsets = [
        [0.0, 0.006, 0.0, 0.011],
        [0.012, 0.003, 0.009, 0.0085],
        [-0.011, 0.004, 0.010, 0.008],
        [0.009, 0.003, -0.012, 0.009],
        [-0.012, 0.002, -0.009, 0.0075]
    ];
    for (let i = 0; i < coalOffsets.length; i++) {
        const [cx, cy, cz, cr] = coalOffsets[i];
        const rawCoal = new THREE.IcosahedronGeometry(cr * S, 0);
        const coalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoal, true));
        const coal = makeMesh(`pipe_ember_coal_${i + 1}`, coalGeo, matEmber, false);
        coal.position.set(cx * S, cy * S, cz * S);
        coal.rotation.set(rand() * 1.6, rand() * 3.1, rand() * 1.6);
        corePivot.add(coal);
        coalGeo.dispose();
    }

    // ---- Curved Clay Stem, Shank Collar, Brass Ferrule & Mouthpiece Bit ----
    const stemPts = [
        [L.bowlX - 0.008 * S, L.bowlBotY + 0.024 * S, 0],
        [L.bowlX - L.spanX * 0.22, L.baseY + 0.015 * S, 0],
        [L.bowlX - L.spanX * 0.46, L.baseY + 0.010 * S, 0],
        [L.bowlX - L.spanX * 0.72, L.baseY + 0.024 * S, 0],
        [L.stemTipX + 0.036 * S, L.baseY + 0.044 * S, 0]
    ];
    const stemRadii = [L.rShank, L.rShank * 0.80, L.rShank * 0.66, L.rShank * 0.58, L.rBit * 1.02];
    const stemGeo = makeTaperedTube(stemPts, stemRadii, 22, 12);
    animGroup.add(markNamedPart(makeMesh('clay_pipe_stem', stemGeo, matClay)));
    stemGeo.dispose();

    const shankCollarGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rShank * 1.24, -0.012 * S],
        [L.rShank * 1.28, 0.0],
        [L.rShank * 1.10, 0.018 * S],
        [0, 0.018 * S]
    ], 14);
    const shankCollar = makeMesh('clay_shank_collar', shankCollarGeo, matClayAccent);
    shankCollar.position.set(L.bowlX - 0.026 * S, L.bowlBotY + 0.019 * S, 0);
    shankCollar.rotation.z = Math.PI * 0.5 + 0.24;
    animGroup.add(shankCollar);
    shankCollarGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShank * 0.66, -0.016 * S],
        [L.rShank * 0.94, -0.015 * S],
        [L.rShank * 0.98, -0.008 * S],
        [L.rShank * 0.90, 0.0],
        [L.rShank * 0.98, 0.008 * S],
        [L.rShank * 0.94, 0.015 * S],
        [L.rShank * 0.66, 0.016 * S]
    ], 16));
    const ferruleX = L.bowlX - L.spanX * 0.36;
    const ferruleY = L.baseY + 0.011 * S;
    const ferruleMesh = markNamedPart(makeMesh('pipe_brass_ferrule', ferruleGeo, matBrass));
    ferruleMesh.position.set(ferruleX, ferruleY, 0);
    ferruleMesh.rotation.z = Math.PI * 0.5 + 0.04;
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`pipe_ferrule_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(ferruleX, ferruleY + Math.cos(a) * L.rShank * 0.94, Math.sin(a) * L.rShank * 0.94);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const bitPts = [
        [L.stemTipX + 0.044 * S, L.baseY + 0.041 * S, 0],
        [L.stemTipX + 0.018 * S, L.baseY + 0.050 * S, 0],
        [L.stemTipX, L.baseY + 0.054 * S, 0]
    ];
    const bitGeo = makeTaperedTube(bitPts, [L.rBit * 1.12, L.rBit * 0.92, L.rBit * 1.18], 10, 10, {
        profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('pipe_mouthpiece_bit', bitGeo, matBit)));
    bitGeo.dispose();

    // ---- Optional Structure: Oak & Brass Pipe Stand, Hinged Wind-Cap & Tobacco Tamper ----
    if (hasStandAndCap) {
        const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.008 * S, {
            segments: 2, smoothness: 2.35, taper: 0.94, taperAnchor: 'bottom'
        });
        const plinthMesh = markNamedPart(makeMesh('stand_oak_plinth', plinthGeo, matWood));
        plinthMesh.position.set(-0.02 * S * stemLength, L.footH + L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const feltGeo = makeRoundedBox(L.plinthW * 0.84, 0.006 * S, L.plinthD * 0.74, 0.003 * S, 1, 2.2);
        const feltMesh = makeMesh('stand_felt_inlay', feltGeo, matFelt);
        feltMesh.position.set(-0.02 * S * stemLength, L.plinthTopY + 0.002 * S, 0);
        animGroup.add(feltMesh);
        feltGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.012 * S, 0],
            [0.016 * S, L.footH * 0.55],
            [0.013 * S, L.footH + 0.006 * S],
            [0, L.footH + 0.006 * S]
        ], 10));
        const footOffX = L.plinthW * 0.39;
        const footOffZ = L.plinthD * 0.36;
        const footCoords = [
            [-footOffX, -footOffZ], [footOffX, -footOffZ],
            [-footOffX, footOffZ], [footOffX, footOffZ]
        ];
        for (let i = 0; i < footCoords.length; i++) {
            const [fx, fz] = footCoords[i];
            const ft = makeMesh(`stand_foot_${i + 1}`, footGeo, matBrass);
            ft.position.set(-0.02 * S * stemLength + fx, 0, fz);
            animGroup.add(ft);
        }
        footGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (let i = 0; i < footCoords.length; i++) {
            const [rx, rz] = footCoords[i];
            const riv = makeMesh(`stand_corner_rivet_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(-0.02 * S * stemLength + rx * 0.96, L.plinthTopY + 0.002 * S, rz * 0.92);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.020 * S, 0.008 * S, 0.002 * S, 1, 2.6));
        const plaqueMesh = markNamedPart(makeMesh('stand_nameplate', plaqueGeo, matBrass));
        plaqueMesh.position.set(-0.02 * S * stemLength, L.footH + L.plinthH * 0.48, L.plinthD * 0.50);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('stand_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.088 * S, 0.016 * S], {
            face: '+z',
            surfaceOffset: 0.0045,
            parent: animGroup
        });

        // Front bowl cradle supporting clay bowl heel
        const bowlPostGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.plinthTopY - 0.006 * S],
            [0.018 * S, L.plinthTopY - 0.006 * S],
            [0.015 * S, L.plinthTopY + 0.006 * S],
            [0.010 * S, L.baseY + 0.002 * S],
            [0, L.baseY + 0.002 * S]
        ], 12));
        const bowlPost = makeMesh('stand_bowl_cradle_post', bowlPostGeo, matBrass);
        bowlPost.position.set(L.bowlX, 0, 0);
        animGroup.add(bowlPost);
        bowlPostGeo.dispose();

        const bowlCradlePts = [
            [L.bowlX, L.baseY + 0.020 * S, -0.026 * S],
            [L.bowlX, L.baseY + 0.004 * S, -0.014 * S],
            [L.bowlX, L.baseY - 0.001 * S, 0],
            [L.bowlX, L.baseY + 0.004 * S, 0.014 * S],
            [L.bowlX, L.baseY + 0.020 * S, 0.026 * S]
        ];
        const bowlCradleGeo = makeTaperedTube(bowlCradlePts, 0.0048 * S, 12, 8);
        animGroup.add(makeMesh('stand_bowl_cradle_u', bowlCradleGeo, matBrass));
        bowlCradleGeo.dispose();

        // Rear stem cradle supporting curved stem
        const stemSupportX = L.bowlX - L.spanX * 0.56;
        const stemSupportY = L.baseY + 0.011 * S;
        const stemPostGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.plinthTopY - 0.006 * S],
            [0.014 * S, L.plinthTopY - 0.006 * S],
            [0.010 * S, L.plinthTopY + 0.005 * S],
            [0.007 * S, stemSupportY - 0.004 * S],
            [0, stemSupportY - 0.004 * S]
        ], 12));
        const stemPost = makeMesh('stand_stem_yoke_post', stemPostGeo, matBrass);
        stemPost.position.set(stemSupportX, 0, 0);
        animGroup.add(stemPost);
        stemPostGeo.dispose();

        const yokePts = [
            [stemSupportX, stemSupportY + 0.014 * S, -0.017 * S],
            [stemSupportX, stemSupportY - 0.001 * S, -0.010 * S],
            [stemSupportX, stemSupportY - 0.006 * S, 0],
            [stemSupportX, stemSupportY - 0.001 * S, 0.010 * S],
            [stemSupportX, stemSupportY + 0.014 * S, 0.017 * S]
        ];
        const yokeGeo = makeTaperedTube(yokePts, 0.0042 * S, 10, 8);
        animGroup.add(makeMesh('stand_stem_yoke_u', yokeGeo, matBrass));
        yokeGeo.dispose();

        // Hinged Brass Wind-Cap on bowl rim (Zeroed Rest Pose + makeOffsetGroup preview angle)
        const capPivot = mountPivotAtLocal('cap_pivot', bowlGroup, [-L.rBowlRim * 1.03, L.bowlH, 0], {
            role: 'wind_cap_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [0, 115] }
        });
        markNamedPart(capPivot);

        const hingeGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.018 * S, 8);
        const hingeMesh = makeMesh('pipe_wind_cap_hinge', hingeGeo, matBrass);
        hingeMesh.rotation.x = Math.PI * 0.5;
        capPivot.add(hingeMesh);
        hingeGeo.dispose();

        const capOffset = makeOffsetGroup(capPivot, 'cap_offset', { rot: [0, 0, 0.44] });
        const capCenterX = L.rBowlRim * 1.03;

        const capCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBowlRim * 0.84, 0],
            [L.rBowlRim * 1.08, 0],
            [L.rBowlRim * 1.08, 0.008 * S],
            [L.rBowlRim * 0.84, 0.008 * S]
        ], 18));
        const capCollar = makeMesh('pipe_wind_cap_collar', capCollarGeo, matBrass);
        capCollar.position.set(capCenterX, 0, 0);
        capOffset.add(capCollar);
        capCollarGeo.dispose();

        const capDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.006 * S],
            [L.rBowlRim * 0.96, 0.006 * S],
            [L.rBowlRim * 0.88, 0.018 * S],
            [L.rBowlRim * 0.54, 0.029 * S],
            [0, 0.032 * S]
        ], 16));
        const capDome = markNamedPart(makeMesh('pipe_wind_cap_dome', capDomeGeo, matBrass));
        capDome.position.set(capCenterX, 0, 0);
        capOffset.add(capDome);
        capDomeGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.030 * S],
            [0.0045 * S, 0.030 * S],
            [0.0075 * S, 0.039 * S],
            [0.004 * S, 0.046 * S],
            [0, 0.048 * S]
        ], 10));
        const capFinial = makeMesh('pipe_wind_cap_finial', finialGeo, matBrass);
        capFinial.position.set(capCenterX, 0, 0);
        capOffset.add(capFinial);
        finialGeo.dispose();

        const latchGeo = makeRoundedBox(0.008 * S, 0.014 * S, 0.012 * S, 0.002 * S, 1, 2.4);
        const capLatch = makeMesh('pipe_wind_cap_latch', latchGeo, matBrass);
        capLatch.position.set(capCenterX + L.rBowlRim * 1.06, -0.002 * S, 0);
        capOffset.add(capLatch);
        latchGeo.dispose();

        // Resting Brass Tobacco Tamper on front plinth ledge
        const tamperGroup = makeGroup('pipe_tamper_group');
        tamperGroup.position.set(-0.04 * S * stemLength, L.plinthTopY + L.rTamper * 0.85, L.plinthD * 0.28);
        tamperGroup.rotation.y = 0.08;
        animGroup.add(tamperGroup);

        const tamperFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.048 * S],
            [L.rTamper, -0.048 * S],
            [L.rTamper * 0.92, -0.040 * S],
            [L.rTamper * 0.42, -0.036 * S],
            [0, -0.036 * S]
        ], 12));
        const tamperFoot = markNamedPart(makeMesh('pipe_tamper_foot', tamperFootGeo, matBrass));
        tamperFoot.rotation.z = -Math.PI * 0.5;
        tamperGroup.add(tamperFoot);
        tamperFootGeo.dispose();

        const tamperShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.038 * S],
            [L.rTamper * 0.42, -0.038 * S],
            [L.rTamper * 0.54, 0.004 * S],
            [L.rTamper * 0.36, 0.042 * S],
            [0, 0.044 * S]
        ], 10));
        const tamperShaft = makeMesh('pipe_tamper_shaft', tamperShaftGeo, matBrass);
        tamperShaft.rotation.z = -Math.PI * 0.5;
        tamperGroup.add(tamperShaft);
        tamperShaftGeo.dispose();

        const tamperRingGeo = new THREE.TorusGeometry(0.0085 * S, 0.0026 * S, 6, 12);
        const tamperRing = makeMesh('pipe_tamper_ring', tamperRingGeo, matBrass);
        tamperRing.position.set(0.050 * S, 0, 0);
        tamperRing.rotation.x = Math.PI * 0.5;
        tamperGroup.add(tamperRing);
        tamperRingGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bowlBotY + L.bowlH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_clay_pipe_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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