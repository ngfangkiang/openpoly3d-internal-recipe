// Asset: alto_saxophone | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted Alto Saxophone with conical J-bow, flared hollow bell, pearl keywork, gooseneck mouthpiece, optional stage tripod stand & clip-on mic.
// Rig: static_diorama (with articulated neck_pivot) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'alto_saxophone',
    name: 'Alto Saxophone',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'jazz_showcase'],
    sceneTags: ['saxophone', 'music', 'jazz', 'brass', 'instrument', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_gold', options: ['vintage_gold', 'black_nickel', 'silver_jazz', 'copper_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        hasClipMic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vintage Gold Stage Sax', values: { colorway: 'vintage_gold', accentColor: '', bellFlare: 1.0, hasStageStand: true, hasClipMic: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Cradle', values: { colorway: 'silver_jazz', accentColor: '', bellFlare: 0.85, hasStageStand: false, hasClipMic: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Concert Brass', values: { colorway: 'copper_rose', accentColor: '', bellFlare: 1.20, hasStageStand: true, hasClipMic: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Midnight Jazz Club', values: { colorway: 'black_nickel', accentColor: '#FF9E2C', bellFlare: 1.05, hasStageStand: true, hasClipMic: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pure Acoustic Horn', values: { colorway: 'vintage_gold', accentColor: '#00E5FF', bellFlare: 1.10, hasStageStand: true, hasClipMic: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stage_microphone_stand', 'vintage_jazz_amplifier', 'acoustic_grand_piano', 'sheet_music_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_gold', 'black_nickel', 'silver_jazz', 'copper_rose'], 'vintage_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellFlare = clamp(options.bellFlare, 0.85, 1.20, 1.0);
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const hasClipMic = options.hasClipMic !== undefined ? Boolean(options.hasClipMic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bellFlare, hasStageStand, hasClipMic, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vintage_gold: { brass: '#D9A641', keywork: '#ECC76E', ebonite: '#23262C', pearl: '#FAF3E3', pad: '#7D3228', stand: '#2C313A', wood: '#6E4726', glow: '#FF9E2C' },
        black_nickel: { brass: '#313742', keywork: '#D8A648', ebonite: '#191C22', pearl: '#F6EFE2', pad: '#8E2F3A', stand: '#23272F', wood: '#4A3120', glow: '#FF9E2C' },
        silver_jazz: { brass: '#C4CED8', keywork: '#DCE4EC', ebonite: '#22262D', pearl: '#FFF9EE', pad: '#385A7C', stand: '#323842', wood: '#7C5330', glow: '#00E5FF' },
        copper_rose: { brass: '#C97B56', keywork: '#E6B87A', ebonite: '#262326', pearl: '#FFF4E6', pad: '#6E2E35', stand: '#2B2E36', wood: '#5E3A22', glow: '#FF7A45' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseLift = (hasStageStand ? 0.165 : 0.044) * S;
    const L = strictLayout({
        S,
        baseLift,
        bodyBotY: baseLift + 0.135 * S,
        bodyTopY: baseLift + 0.545 * S,
        bodyZ: -0.060 * S,
        rBodyBot: 0.036 * S,
        rBodyTop: 0.018 * S,
        bowBotY: baseLift + 0.042 * S,
        bellBaseY: baseLift + 0.155 * S,
        bellBaseZ: 0.100 * S,
        bellTiltX: 0.10,
        bellH: 0.255 * S,
        rBellThroat: 0.048 * S,
        rBellRim: 0.094 * bellFlare * S,
        braceY: baseLift + 0.275 * S,
        standColZ: -0.004 * S,
        rStandFootSpan: 0.175 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matBrass = makeMat('mat_sax_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matKeywork = makeMat('mat_sax_keywork', 'metal_hardware', {
        color: pal.keywork, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matEbonite = makeMat('mat_sax_ebonite', 'secondary_trim', {
        color: pal.ebonite, roughness: 0.42, metalness: 0.06
    });
    const matPearl = makeMat('mat_sax_pearl', 'glass_clear', {
        color: pal.pearl, roughness: 0.12, metalness: 0.10, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
    });
    const matCork = makeMat('mat_sax_cork', 'wood_natural', {
        color: '#C79B63', roughness: 0.86, metalness: 0.02, microKind: 'cork'
    });
    const matReed = makeMat('mat_sax_reed', 'wood_natural', {
        color: '#E0C078', roughness: 0.74, metalness: 0.02
    });
    const matLeather = makeMat('mat_sax_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matStandMetal = makeMat('mat_sax_stand_metal', 'metal_hardware', {
        color: pal.stand, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_sax_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWoodBase = makeMat('mat_sax_wood_base', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matGlow = makeMat('mat_sax_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBellDecal = makeCanvasDecal('mat_sax_bell_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.strokeStyle = '#FFF3C4';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#F7D47A';
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.91, cy + Math.sin(a) * r * 0.91, w * 0.018, 0, Math.PI * 2);
            ctx.fillStyle = '#FFF6D6';
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6D6';
        ctx.font = `bold ${Math.round(w * 0.22)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Eb', cx, cy - h * 0.08, w * 0.62);
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('ALTO SAX', cx, cy + h * 0.16, w * 0.66);
    }, {
        size: 512, clipCircle: true, transparent: true, roughness: 0.24, metalness: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sax_brass) matByName.mat_sax_brass.color.set(p.brass);
        if (matByName.mat_sax_keywork) matByName.mat_sax_keywork.color.set(p.keywork);
        if (matByName.mat_sax_ebonite) matByName.mat_sax_ebonite.color.set(p.ebonite);
        if (matByName.mat_sax_pearl) matByName.mat_sax_pearl.color.set(p.pearl);
        if (matByName.mat_sax_pad) matByName.mat_sax_pad.color.set(p.pad);
        if (matByName.mat_sax_stand_metal) matByName.mat_sax_stand_metal.color.set(p.stand);
        if (matByName.mat_sax_wood_base) matByName.mat_sax_wood_base.color.set(p.wood);
        if (matByName.mat_sax_glow) {
            matByName.mat_sax_glow.color.set(g);
            setDayEmissive(matByName.mat_sax_glow, g, 0.18);
            setNightEmissive(matByName.mat_sax_glow, g, 1.55);
        }
    });

    const saxGroup = makeGroup('sax_instrument_group');
    animGroup.add(saxGroup);

    // 1. Primary Massing: Main Conical Body Tube, Bottom U-Bow & Flared Hollow Bell
    const bodyPts = [
        [0, L.bodyBotY, -0.058 * S],
        [0, L.baseLift + 0.245 * S, -0.060 * S],
        [0, L.baseLift + 0.395 * S, -0.063 * S],
        [0, L.bodyTopY, -0.066 * S]
    ];
    const bodyRadii = [L.rBodyBot, 0.030 * S, 0.0235 * S, L.rBodyTop];
    const bodyGeo = makeTaperedTube(bodyPts, bodyRadii, lodSeg(16, 10), lodSeg(16, 10), { capEnds: true });
    const bodyMesh = markNamedPart(makeMesh('sax_body_tube', bodyGeo, matBrass));
    saxGroup.add(bodyMesh);

    const bowPts = [
        [0, L.baseLift + 0.155 * S, -0.058 * S],
        [0, L.baseLift + 0.072 * S, -0.048 * S],
        [0, L.bowBotY, 0.020 * S],
        [0, L.baseLift + 0.078 * S, 0.090 * S],
        [0, L.baseLift + 0.165 * S, L.bellBaseZ]
    ];
    const bowRadii = [L.rBodyBot, 0.039 * S, 0.042 * S, 0.046 * S, L.rBellThroat];
    const bowGeo = makeTaperedTube(bowPts, bowRadii, lodSeg(20, 12), lodSeg(16, 10), { capEnds: true });
    const bowMesh = markNamedPart(makeMesh('sax_bottom_bow', bowGeo, matBrass));
    saxGroup.add(bowMesh);

    // Protective bow guard strip along outer bottom U-curve
    const guardPts = [
        [0, L.baseLift + 0.068 * S, -0.058 * S],
        [0, L.bowBotY - 0.036 * S, -0.012 * S],
        [0, L.bowBotY - 0.042 * S, 0.026 * S],
        [0, L.baseLift + 0.066 * S, 0.118 * S]
    ];
    const bowGuardMesh = markNamedPart(makeMesh(
        'sax_bow_guard',
        makeTaperedTube(guardPts, 0.011 * S, lodSeg(12, 8), lodSeg(8, 6), { profile: 'd_trim', aspect: 1.5, capEnds: true }),
        matKeywork
    ));
    saxGroup.add(bowGuardMesh);

    // Decorative ferrule rings at body-bow & bow-bell joints
    const rearCollarGeo = makeLatheProfile([
        [0, 0], [L.rBodyBot + 0.0045 * S, 0], [L.rBodyBot + 0.006 * S, 0.008 * S],
        [L.rBodyBot + 0.0045 * S, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(16, 10));
    const rearCollar = makeMesh('sax_bow_collar_rear', rearCollarGeo, matKeywork);
    rearCollar.position.set(0, L.baseLift + 0.145 * S, -0.058 * S);
    const frontCollarGeo = makeLatheProfile([
        [0, 0], [L.rBellThroat + 0.0045 * S, 0], [L.rBellThroat + 0.0065 * S, 0.010 * S],
        [L.rBellThroat + 0.0045 * S, 0.024 * S], [0, 0.024 * S]
    ], lodSeg(16, 10));
    const frontCollar = makeMesh('sax_bow_collar_front', frontCollarGeo, matKeywork);
    frontCollar.position.set(0, L.bellBaseY, L.bellBaseZ);
    frontCollar.rotation.x = L.bellTiltX;
    saxGroup.add(rearCollar, frontCollar);

    // Watertight flared hollow bell
    const bellPairs = [[0, 0]];
    const bellSteps = 10;
    for (let i = 0; i <= bellSteps; i++) {
        const t = i / bellSteps;
        const y = t * L.bellH;
        const r = L.rBellThroat + (L.rBellRim - L.rBellThroat) * Math.pow(t, 2.15);
        bellPairs.push([r, y]);
    }
    bellPairs.push([L.rBellRim + 0.004 * S, L.bellH + 0.004 * S]);
    bellPairs.push([L.rBellRim - 0.004 * S, L.bellH + 0.008 * S]);
    bellPairs.push([L.rBellRim - 0.012 * S, L.bellH - 0.006 * S]);
    bellPairs.push([L.rBellThroat * 0.78, L.bellH * 0.45]);
    bellPairs.push([L.rBellThroat * 0.48, L.bellH * 0.16]);
    bellPairs.push([0, L.bellH * 0.12]);

    const bellMesh = markNamedPart(makeMesh('sax_bell_flare', makeLatheProfile(bellPairs, lodSeg(22, 12)), matBrass));
    bellMesh.position.set(0, L.bellBaseY, L.bellBaseZ);
    bellMesh.rotation.x = L.bellTiltX;
    saxGroup.add(bellMesh);

    // Bell-to-body structural brace ring & twin struts
    const braceRingGeo = makeLatheProfile([
        [0, -0.008 * S], [0.024 * S, -0.008 * S], [0.026 * S, 0], [0.024 * S, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(14, 8));
    const braceRing = markNamedPart(makeMesh('sax_bell_brace_ring', braceRingGeo, matKeywork));
    braceRing.position.set(0, L.braceY, 0.026 * S);
    braceRing.rotation.z = Math.PI * 0.5;
    saxGroup.add(braceRing);
    makeStrutBetween('sax_bell_brace_strut_a', [0, L.braceY + 0.008 * S, -0.060 * S], [0, L.braceY + 0.004 * S, 0.108 * S], 0.0065 * S, matKeywork, { parent: saxGroup, embed: 0.014 * S });
    makeStrutBetween('sax_bell_brace_strut_b', [0, L.braceY - 0.010 * S, -0.060 * S], [0, L.braceY - 0.006 * S, 0.106 * S], 0.0060 * S, matKeywork, { parent: saxGroup, embed: 0.014 * S });

    // Front bell engraved emblem plate + 512px floral "Eb ALTO SAX" medallion decal
    const emblemGeo = makeLatheProfile([
        [0, -0.005 * S], [0.032 * S, -0.005 * S], [0.034 * S, 0.002 * S], [0.030 * S, 0.005 * S], [0, 0.005 * S]
    ], lodSeg(16, 10));
    const bellEmblem = markNamedPart(makeMesh('sax_bell_emblem', emblemGeo, matKeywork));
    bellEmblem.position.set(0, L.bellBaseY + 0.135 * S, L.bellBaseZ + 0.072 * S);
    bellEmblem.rotation.x = Math.PI * 0.5 + L.bellTiltX - 0.24;
    saxGroup.add(bellEmblem);
    mountSurfaceDecal('sax_bell_decal', bellEmblem, matBellDecal, [0.056 * S, 0.056 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    // 2. Articulated Gooseneck, Octave Pip, Cork Tenon, Ebonite Mouthpiece, Ligature & Reed
    const neckCollar = makeMesh('sax_neck_collar', makeLatheProfile([
        [0, 0], [L.rBodyTop + 0.005 * S, 0], [L.rBodyTop + 0.006 * S, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(14, 8)), matKeywork);
    neckCollar.position.set(0, L.bodyTopY - 0.012 * S, -0.066 * S);
    const neckScrew = makeMesh('sax_neck_screw', makeLatheProfile([
        [0, 0], [0.0035 * S, 0], [0.0035 * S, 0.016 * S], [0.0085 * S, 0.018 * S], [0.0085 * S, 0.023 * S], [0, 0.023 * S]
    ], 10), matKeywork);
    neckScrew.position.set(L.rBodyTop + 0.003 * S, L.bodyTopY, -0.066 * S);
    neckScrew.rotation.z = -Math.PI * 0.5;
    saxGroup.add(neckCollar, neckScrew);

    const neckPivot = markNamedPart(mountPivotAtLocal('neck_pivot', saxGroup, [0, L.bodyTopY, -0.066 * S], {
        role: 'neck_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-35, 35] }
    }));
    const neckOff = makeOffsetGroup(neckPivot, 'neck_pose_offset', { rot: [0, 0, 0] });

    const neckPts = [
        [0, -0.010 * S, 0],
        [0, 0.058 * S, -0.008 * S],
        [0, 0.108 * S, 0.036 * S],
        [0, 0.104 * S, 0.095 * S],
        [0, 0.092 * S, 0.140 * S]
    ];
    const neckRadii = [0.0165 * S, 0.0155 * S, 0.0142 * S, 0.0124 * S, 0.0108 * S];
    const neckTube = markNamedPart(makeMesh('sax_neck_tube', makeTaperedTube(neckPts, neckRadii, lodSeg(16, 10), lodSeg(12, 8), { capEnds: true }), matBrass));
    neckOff.add(neckTube);

    // Neck octave key bridge along top of gooseneck
    const octBridgePts = [
        [0, 0.015 * S, 0.014 * S],
        [0, 0.078 * S, 0.008 * S],
        [0, 0.124 * S, 0.045 * S],
        [0, 0.118 * S, 0.088 * S]
    ];
    const octBridge = markNamedPart(makeMesh('sax_octave_bridge', makeTaperedTube(octBridgePts, 0.0042 * S, 10, 8, { capEnds: true }), matKeywork));
    neckOff.add(octBridge);
    makeStrutBetween('sax_octave_pip', [0, 0.106 * S, 0.082 * S], [0, 0.120 * S, 0.084 * S], 0.0048 * S, matKeywork, { parent: neckOff, embed: 0.006 * S });

    // Cork tenon, ebonite mouthpiece, brass ligature & golden cane reed
    const mpGroup = makeGroup('sax_mouthpiece_assembly');
    mpGroup.position.set(0, 0.092 * S, 0.136 * S);
    mpGroup.rotation.x = 0.24;
    neckOff.add(mpGroup);

    const corkMesh = markNamedPart(makeMesh('sax_neck_cork', makeLatheProfile([
        [0, 0], [0.0124 * S, 0], [0.0120 * S, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(12, 8)), matCork));
    corkMesh.rotation.x = Math.PI * 0.5;
    mpGroup.add(corkMesh);

    const mpMesh = markNamedPart(makeMesh('sax_mouthpiece', makeLatheProfile([
        [0, 0.022 * S], [0.0142 * S, 0.022 * S], [0.0138 * S, 0.056 * S],
        [0.0105 * S, 0.080 * S], [0.0055 * S, 0.098 * S], [0, 0.100 * S]
    ], lodSeg(14, 8), [1.0, 1.0, 0.86]), matEbonite));
    mpMesh.rotation.x = Math.PI * 0.5;
    mpGroup.add(mpMesh);

    const ligMesh = markNamedPart(makeMesh('sax_ligature', makeLatheProfile([
        [0, 0.032 * S], [0.0156 * S, 0.032 * S], [0.0160 * S, 0.054 * S], [0, 0.054 * S]
    ], lodSeg(12, 8)), matKeywork));
    ligMesh.rotation.x = Math.PI * 0.5;
    mpGroup.add(ligMesh);

    const reedMesh = markNamedPart(makeMesh('sax_cane_reed', bakeConvexEdgeHighlight(makeRoundedBox(0.0135 * S, 0.0032 * S, 0.062 * S, 0.0012 * S, 1, 2.5)), matReed));
    reedMesh.position.set(0, -0.0125 * S, 0.068 * S);
    reedMesh.rotation.x = -0.09;
    mpGroup.add(reedMesh);

    // 3. Secondary & Tertiary Detail: Keywork Rods, Pearl Key Stacks, Palm Keys, Pinky Table, Bell Keys & Rear Thumb Hook
    const evalBodyR = (t) => L.rBodyBot + (L.rBodyTop - L.rBodyBot) * t;
    const evalBodyY = (t) => L.bodyBotY + (L.bodyTopY - L.bodyBotY) * t;
    const evalBodyZ = (t) => -0.058 * S - 0.008 * S * t;

    // 3 longitudinal key rods along left (+X), right (-X), and front-right
    makeStrutBetween('sax_rod_left', [0.036 * S, L.bodyBotY + 0.04 * S, -0.056 * S], [0.026 * S, L.bodyTopY - 0.04 * S, -0.062 * S], 0.0038 * S, matKeywork, { parent: saxGroup, embed: 0.006 * S });
    makeStrutBetween('sax_rod_right', [-0.036 * S, L.bodyBotY + 0.04 * S, -0.056 * S], [-0.026 * S, L.bodyTopY - 0.04 * S, -0.062 * S], 0.0038 * S, matKeywork, { parent: saxGroup, embed: 0.006 * S });
    makeStrutBetween('sax_rod_front', [0.014 * S, L.bodyBotY + 0.06 * S, -0.024 * S], [0.012 * S, L.bodyTopY - 0.06 * S, -0.040 * S], 0.0034 * S, matKeywork, { parent: saxGroup, embed: 0.006 * S });

    // Key post brackets anchoring rods into body tube
    for (let i = 0; i < 4; i++) {
        const t = 0.14 + i * 0.24;
        const ky = evalBodyY(t), kz = evalBodyZ(t), kr = evalBodyR(t);
        makeStrutBetween(`sax_post_l_${i}`, [kr * 0.85, ky, kz], [kr + 0.012 * S, ky, kz + 0.004 * S], 0.0032 * S, matKeywork, { parent: saxGroup, embed: 0.008 * S });
        makeStrutBetween(`sax_post_r_${i}`, [-kr * 0.85, ky, kz], [-(kr + 0.012 * S), ky, kz + 0.004 * S], 0.0032 * S, matKeywork, { parent: saxGroup, embed: 0.008 * S });
    }

    // 6 main mother-of-pearl key cups (3 upper stack + 3 lower stack)
    const keyCupGeo = makeLatheProfile([
        [0, 0], [0.0125 * S, 0], [0.0135 * S, 0.0055 * S], [0.0110 * S, 0.0075 * S], [0, 0.0075 * S]
    ], lodSeg(12, 8));
    const pearlGeo = makeLatheProfile([
        [0, 0.006 * S], [0.0096 * S, 0.006 * S], [0.0088 * S, 0.0105 * S], [0, 0.0122 * S]
    ], lodSeg(12, 8));

    const stackTs = [0.22, 0.32, 0.42, 0.58, 0.68, 0.78];
    for (let i = 0; i < stackTs.length; i++) {
        const t = stackTs[i];
        const ky = evalBodyY(t), kz = evalBodyZ(t), kr = evalBodyR(t);
        const keyCup = makeMesh(`sax_key_cup_${i + 1}`, keyCupGeo, matKeywork);
        keyCup.position.set(0, ky, kz + kr + 0.004 * S);
        keyCup.rotation.x = Math.PI * 0.5;
        const pearl = makeMesh(`sax_key_pearl_${i + 1}`, pearlGeo, matPearl);
        pearl.position.set(0, ky, kz + kr + 0.004 * S);
        pearl.rotation.x = Math.PI * 0.5;
        makeStrutBetween(`sax_key_stem_${i + 1}`, [0, ky, kz + kr * 0.65], [0, ky, kz + kr + 0.006 * S], 0.0045 * S, matKeywork, { parent: saxGroup, embed: 0.006 * S });
        saxGroup.add(keyCup, pearl);
    }

    // 3 upper-left palm keys + lower-left pinky spatula table
    const palmGeo = makeRoundedBox(0.010 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const t = 0.72 + i * 0.085;
        const ky = evalBodyY(t), kz = evalBodyZ(t), kr = evalBodyR(t);
        const palm = makeMesh(`sax_palm_key_${i + 1}`, palmGeo, matKeywork);
        palm.position.set(kr + 0.014 * S, ky, kz + 0.006 * S);
        palm.rotation.z = -0.22;
        makeStrutBetween(`sax_palm_arm_${i + 1}`, [kr * 0.85, ky - 0.008 * S, kz], [kr + 0.012 * S, ky, kz + 0.006 * S], 0.0032 * S, matKeywork, { parent: saxGroup, embed: 0.007 * S });
        saxGroup.add(palm);
    }

    const pinkyGeo = makeRoundedBox(0.008 * S, 0.018 * S, 0.022 * S, 0.003 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const py = L.baseLift + (0.245 + i * 0.024) * S;
        const pinky = makeMesh(`sax_pinky_spatula_${i + 1}`, pinkyGeo, matKeywork);
        pinky.position.set(0.044 * S, py, -0.056 * S + (i === 1 ? 0.008 * S : 0));
        pinky.rotation.y = 0.18;
        makeStrutBetween(`sax_pinky_arm_${i + 1}`, [0.026 * S, py, -0.058 * S], [0.042 * S, py, -0.056 * S], 0.003 * S, matKeywork, { parent: saxGroup, embed: 0.007 * S });
        saxGroup.add(pinky);
    }

    // Low-note bell key cups with leather pads & protective brass key guards
    const bigCupGeo = makeLatheProfile([
        [0, 0], [0.021 * S, 0], [0.022 * S, 0.007 * S], [0.018 * S, 0.011 * S], [0, 0.011 * S]
    ], lodSeg(14, 8));
    const bigPadGeo = makeLatheProfile([
        [0, -0.004 * S], [0.019 * S, -0.004 * S], [0.019 * S, 0.001 * S], [0, 0.001 * S]
    ], lodSeg(12, 8));

    for (const [idx, ky, kz] of [[1, L.bellBaseY + 0.068 * S, L.bellBaseZ + 0.004 * S], [2, L.bellBaseY + 0.125 * S, L.bellBaseZ + 0.012 * S]]) {
        const bx = 0.054 * S + (idx - 1) * 0.005 * S;
        const cup = markNamedPart(makeMesh(`sax_bell_key_${idx}`, bigCupGeo, matKeywork));
        cup.position.set(bx, ky, kz);
        cup.rotation.z = -Math.PI * 0.5;
        const pad = makeMesh(`sax_bell_pad_${idx}`, bigPadGeo, matLeather);
        pad.position.set(bx, ky, kz);
        pad.rotation.z = -Math.PI * 0.5;
        makeStrutBetween(`sax_bell_key_arm_${idx}`, [bx - 0.014 * S, ky, kz], [bx + 0.002 * S, ky, kz], 0.0042 * S, matKeywork, { parent: saxGroup, embed: 0.008 * S });
        saxGroup.add(cup, pad);
    }

    // Protective wire key guard arching over the bell low-note keys
    const bellGuardPts = [
        [0.044 * S, L.bellBaseY + 0.032 * S, L.bellBaseZ + 0.002 * S],
        [0.074 * S, L.bellBaseY + 0.068 * S, L.bellBaseZ + 0.006 * S],
        [0.078 * S, L.bellBaseY + 0.125 * S, L.bellBaseZ + 0.014 * S],
        [0.050 * S, L.bellBaseY + 0.162 * S, L.bellBaseZ + 0.016 * S]
    ];
    const bellGuard = markNamedPart(makeMesh('sax_key_guard_bell', makeTaperedTube(bellGuardPts, 0.0046 * S, 12, 8, { capEnds: true }), matKeywork));
    saxGroup.add(bellGuard);

    // Back 3/4 detail (-Z spine): right-hand thumb hook, left-hand thumb rest, neck-strap ring & octave lever
    const thumbHookPts = [
        [0, L.baseLift + 0.255 * S, -0.090 * S],
        [0, L.baseLift + 0.255 * S, -0.114 * S],
        [0, L.baseLift + 0.236 * S, -0.118 * S],
        [0, L.baseLift + 0.228 * S, -0.104 * S]
    ];
    const thumbHook = markNamedPart(makeMesh('sax_thumb_hook', makeTaperedTube(thumbHookPts, 0.0055 * S, 10, 8, { profile: 'd_trim', aspect: 1.4, capEnds: true }), matKeywork));
    const thumbRest = markNamedPart(makeMesh('sax_thumb_rest', makeLatheProfile([
        [0, 0], [0.0125 * S, 0], [0.0120 * S, 0.008 * S], [0, 0.009 * S]
    ], 12), matEbonite));
    thumbRest.position.set(0, L.baseLift + 0.435 * S, -0.086 * S);
    thumbRest.rotation.x = -Math.PI * 0.5;
    const strapRing = markNamedPart(makeMesh('sax_strap_ring', new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 8, 14), matKeywork));
    strapRing.position.set(0, L.baseLift + 0.352 * S, -0.094 * S);
    strapRing.rotation.y = Math.PI * 0.5;
    const octLever = makeMesh('sax_octave_lever', makeRoundedBox(0.014 * S, 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.5), matKeywork);
    octLever.position.set(0.006 * S, L.baseLift + 0.458 * S, -0.092 * S);
    octLever.rotation.x = 0.20;
    makeStrutBetween('sax_octave_lever_rod', [0, L.baseLift + 0.455 * S, -0.088 * S], [0, L.bodyTopY - 0.01 * S, -0.080 * S], 0.0032 * S, matKeywork, { parent: saxGroup, embed: 0.008 * S });
    saxGroup.add(thumbHook, thumbRest, strapRing, octLever);

    // 4. Optional Stage Tripod Stand (hasStageStand: true) vs Compact Velvet Display Cradle (false)
    if (hasStageStand) {
        const standGroup = makeGroup('sax_stage_stand');
        animGroup.add(standGroup);

        const colMesh = markNamedPart(makeMesh('sax_stand_column', makeLatheProfile([
            [0, 0.050 * S], [0.014 * S, 0.050 * S], [0.013 * S, L.baseLift + 0.265 * S], [0, L.baseLift + 0.265 * S]
        ], lodSeg(14, 8)), matStandMetal));
        colMesh.position.set(0, 0, L.standColZ);
        standGroup.add(colMesh);

        const hubMesh = markNamedPart(makeMesh('sax_stand_hub', makeLatheProfile([
            [0, 0.064 * S], [0.026 * S, 0.064 * S], [0.028 * S, 0.085 * S],
            [0.024 * S, 0.106 * S], [0, 0.106 * S]
        ], lodSeg(14, 8)), matStandMetal));
        hubMesh.position.set(0, 0, L.standColZ);
        standGroup.add(hubMesh);

        const ledRing = markNamedPart(makeMesh('sax_stand_led_ring', new THREE.TorusGeometry(0.026 * S, 0.0032 * S, 8, 16), matGlow, false));
        ledRing.position.set(0, 0.085 * S, L.standColZ);
        ledRing.rotation.x = Math.PI * 0.5;
        standGroup.add(ledRing);

        const footGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.016 * S, 0.014 * S], [0.011 * S, 0.026 * S], [0, 0.026 * S]
        ], 10);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.166;
            const fx = Math.cos(ang) * L.rStandFootSpan;
            const fz = L.standColZ + Math.sin(ang) * L.rStandFootSpan;
            makeStrutBetween(`sax_stand_leg_${i + 1}`, [0, 0.086 * S, L.standColZ], [fx, 0.018 * S, fz], 0.0085 * S, matStandMetal, { parent: standGroup, embed: 0.012 * S });
            const foot = makeMesh(`sax_stand_foot_${i + 1}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            standGroup.add(foot);
        }
        footGeo.dispose();

        // Lower padded U-cradle embracing the bottom bow
        makeStrutBetween('sax_stand_cradle_arm', [0, L.baseLift - 0.014 * S, L.standColZ], [0, L.baseLift - 0.014 * S, 0.024 * S], 0.008 * S, matStandMetal, { parent: standGroup, embed: 0.010 * S });
        const lowPad = markNamedPart(makeMesh('sax_stand_bow_cradle', makeRoundedBox(0.098 * S, 0.020 * S, 0.072 * S, 0.008 * S, 2, 2.3), matRubber));
        lowPad.position.set(0, L.baseLift - 0.008 * S, 0.020 * S);
        standGroup.add(lowPad);

        // Upper velvet-padded bell-rest Y-yoke
        const yokeY = L.baseLift + 0.258 * S;
        const yokeCollar = makeMesh('sax_stand_yoke_collar', makeLatheProfile([
            [0, -0.012 * S], [0.020 * S, -0.012 * S], [0.020 * S, 0.012 * S], [0, 0.012 * S]
        ], 12), matStandMetal);
        yokeCollar.position.set(0, yokeY, L.standColZ);
        standGroup.add(yokeCollar);

        const padGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.044 * S, 0.007 * S, 1, 2.3);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`sax_stand_yoke_arm_${tag}`, [0, yokeY, L.standColZ], [sgn * 0.056 * S, yokeY, 0.078 * S], 0.0065 * S, matStandMetal, { parent: standGroup, embed: 0.010 * S });
            const pad = makeMesh(`sax_stand_yoke_pad_${tag}`, padGeo, matLeather);
            pad.position.set(sgn * 0.056 * S, yokeY, 0.082 * S);
            pad.rotation.y = sgn * -0.25;
            standGroup.add(pad);
        }
        padGeo.dispose();
    } else {
        // Compact wooden & velvet studio display cradle
        const plinth = markNamedPart(makeMesh('sax_compact_plinth', makeRoundedBox(0.22 * S, 0.040 * S, 0.24 * S, 0.012 * S, 2, L.smoothness), matWoodBase));
        plinth.position.set(0, 0.020 * S, 0.020 * S);
        const velvetBed = makeMesh('sax_compact_velvet', makeRoundedBox(0.17 * S, 0.014 * S, 0.19 * S, 0.006 * S, 1, 2.4), matLeather);
        velvetBed.position.set(0, 0.042 * S, 0.020 * S);
        animGroup.add(plinth, velvetBed);

        const bolsterGeo = makeRoundedBox(0.024 * S, 0.056 * S, 0.11 * S, 0.010 * S, 2, 2.3);
        for (const sgn of [-1, 1]) {
            const bolster = makeMesh(`sax_cradle_bolster_${sgn > 0 ? 'l' : 'r'}`, bolsterGeo, matLeather);
            bolster.position.set(sgn * 0.052 * S, 0.068 * S, 0.020 * S);
            bolster.rotation.z = sgn * 0.20;
            animGroup.add(bolster);
        }
        bolsterGeo.dispose();
    }

    // 5. Optional Clip-On Stage Condenser Mic (hasClipMic: true)
    const bellTopY = L.bellBaseY + L.bellH * Math.cos(L.bellTiltX);
    const bellTopZ = L.bellBaseZ + L.bellH * Math.sin(L.bellTiltX);
    if (hasClipMic) {
        const micClamp = markNamedPart(makeMesh('sax_mic_clamp', makeRoundedBox(0.028 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.4), matEbonite));
        micClamp.position.set(-L.rBellRim - 0.004 * S, bellTopY - 0.014 * S, bellTopZ);
        saxGroup.add(micClamp);

        const goosePts = [
            [-L.rBellRim - 0.004 * S, bellTopY - 0.002 * S, bellTopZ],
            [-L.rBellRim - 0.018 * S, bellTopY + 0.052 * S, bellTopZ + 0.016 * S],
            [-L.rBellRim * 0.45, bellTopY + 0.072 * S, bellTopZ + 0.036 * S],
            [-0.012 * S, bellTopY + 0.044 * S, bellTopZ + 0.022 * S]
        ];
        const micGoose = markNamedPart(makeMesh('sax_mic_gooseneck', makeTaperedTube(goosePts, 0.0042 * S, 12, 8, { capEnds: true }), matStandMetal));
        const micBody = markNamedPart(makeMesh('sax_mic_capsule', makeLatheProfile([
            [0, 0], [0.0085 * S, 0], [0.0095 * S, 0.022 * S], [0.0105 * S, 0.034 * S], [0, 0.036 * S]
        ], 12), matEbonite));
        micBody.position.set(-0.012 * S, bellTopY + 0.046 * S, bellTopZ + 0.024 * S);
        micBody.rotation.set(Math.PI + 0.42, 0, -0.25);

        const micLed = makeMesh('sax_mic_led', new THREE.TorusGeometry(0.0092 * S, 0.0022 * S, 6, 12), matGlow, false);
        micLed.position.set(-0.011 * S, bellTopY + 0.038 * S, bellTopZ + 0.021 * S);
        micLed.rotation.set(Math.PI * 0.5 + 0.42, 0, -0.25);
        saxGroup.add(micGoose, micBody, micLed);
    }

    keyCupGeo.dispose(); pearlGeo.dispose(); palmGeo.dispose(); pinkyGeo.dispose();
    bigCupGeo.dispose(); bigPadGeo.dispose();

    // Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, L.baseLift + 0.34 * S, -0.062 * S], [0, 0, 0], { provides: 'prop_small', accepts: ['prop_small'] });
    addSocket('bell_fx', animGroup, [0, bellTopY + 0.01 * S, bellTopZ + 0.01 * S], [-L.bellTiltX, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });
    addSocket('mouthpiece_fx', neckOff, [0, 0.072 * S, 0.232 * S], [0.24, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_alto_sax_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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