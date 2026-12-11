// Asset: gourd_lute | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted artisan calabash gourd lute with fretted neck, carved rosette, pegbox, silk tassel, and wooden stage stand.

export const meta = {
    id: 'gourd_lute',
    name: 'Artisan Gourd Lute',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'collectible_prop'],
    sceneTags: ['lute', 'gourd', 'instrument', 'music', 'stage', 'folk', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_calabash', options: ['autumn_calabash', 'jade_lotus', 'ebony_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gourdFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        hasCarvedScroll: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Calabash Lute', values: { colorway: 'autumn_calabash', accentColor: '', gourdFullness: 1.0, hasSilkTassel: true, hasCarvedScroll: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Gourd Lute', values: { colorway: 'jade_lotus', accentColor: '', gourdFullness: 0.85, hasSilkTassel: false, hasCarvedScroll: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Concert Calabash Lute', values: { colorway: 'ebony_gilded', accentColor: '', gourdFullness: 1.18, hasSilkTassel: true, hasCarvedScroll: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Moonlit Stage Lute', values: { colorway: 'autumn_calabash', accentColor: '#FF9E2C', gourdFullness: 1.05, hasSilkTassel: true, hasCarvedScroll: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Jade Lute', values: { colorway: 'jade_lotus', accentColor: '#00E5FF', gourdFullness: 0.92, hasSilkTassel: false, hasCarvedScroll: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['folk_bamboo_flute', 'wooden_stage_stool', 'artisan_music_stand', 'carved_frame_drum'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeBonePivot, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_calabash', 'jade_lotus', 'ebony_gilded'], 'autumn_calabash');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gourdFullness = clamp(options.gourdFullness, 0.85, 1.18, 1.0);
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const hasCarvedScroll = options.hasCarvedScroll !== undefined ? Boolean(options.hasCarvedScroll) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gourdFullness, hasSilkTassel, hasCarvedScroll, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        autumn_calabash: {
            gourd: '#C87D32', soundboard: '#E6C28B', darkWood: '#5A361E',
            brass: '#D4A24C', silk: '#B8323E', ivory: '#F5EAD6', glow: '#FF9E2C'
        },
        jade_lotus: {
            gourd: '#5C8A62', soundboard: '#E8D5B0', darkWood: '#3D2B22',
            brass: '#D8B25C', silk: '#2F6FD6', ivory: '#F7F0E2', glow: '#66F0C8'
        },
        ebony_gilded: {
            gourd: '#47362D', soundboard: '#D8AE76', darkWood: '#261E1B',
            brass: '#E0B24C', silk: '#8C2D4A', ivory: '#EFE4CE', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_calabash;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gourdFullness,
        bowlRx: 0.165 * gourdFullness * S,
        bowlRz: 0.145 * gourdFullness * S,
        bowlH: 0.42 * S,
        boardThick: 0.020 * S,
        boardZ: 0.056 * gourdFullness * S,
        neckLen: 0.44 * S,
        neckWBase: 0.054 * S,
        neckWTop: 0.038 * S,
        neckDepth: 0.032 * S,
        pegboxLen: 0.155 * S,
        pegboxW: 0.044 * S,
        pegboxD: 0.038 * S,
        pegboxTilt: -0.36,
        rosetteR: 0.056 * gourdFullness * S,
        luteBaseY: 0.125 * S,
        luteLeanX: -0.11,
        standFootW: 0.24 * S,
        standRearZ: -0.25 * S,
        standFrontZ: 0.13 * S,
        standHubY: 0.27 * S
    });

    const matGourd = makeMat('mat_gourd_shell', 'wood_natural', {
        color: pal.gourd, roughness: 0.46, metalness: 0.03,
        microKind: 'wood', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matSoundboard = makeMat('mat_soundboard', 'wood_natural', {
        color: pal.soundboard, roughness: 0.68, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm'
    });
    const matDarkWood = makeMat('mat_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_lute_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSilk = makeMat('mat_lute_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIvory = makeMat('mat_lute_ivory', 'organic_skin', {
        color: pal.ivory, roughness: 0.40, metalness: 0.02, microKind: 'horn_bone'
    });
    const matCavity = makeMat('mat_lute_cavity', 'secondary_trim', {
        color: '#1E140E', roughness: 0.90, metalness: 0.0
    });
    const matGlow = makeMat('mat_lute_inlay', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matRosetteDecal = makeCanvasDecal('mat_rosette_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#23160E';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6C28B';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.020;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.62, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const px = cx + Math.cos(a) * rad * 0.50;
            const py = cy + Math.sin(a) * rad * 0.50;
            ctx.strokeStyle = '#E8C88A';
            ctx.lineWidth = w * 0.024;
            ctx.beginPath();
            ctx.arc(px, py, rad * 0.24, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.15, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.62, metalness: 0.12 });

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#4A3118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B862';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DFAA';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CALABASH LUTE', w * 0.5, h * 0.52, w - 44);
    }, { width: 384, height: 128, transparent: false, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_calabash;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gourd_shell) matByName.mat_gourd_shell.color.set(p.gourd);
        if (matByName.mat_soundboard) matByName.mat_soundboard.color.set(p.soundboard);
        if (matByName.mat_dark_wood) matByName.mat_dark_wood.color.set(p.darkWood);
        if (matByName.mat_lute_brass) matByName.mat_lute_brass.color.set(p.brass);
        if (matByName.mat_lute_silk) matByName.mat_lute_silk.color.set(p.silk);
        if (matByName.mat_lute_ivory) matByName.mat_lute_ivory.color.set(p.ivory);
        if (matByName.mat_lute_inlay) {
            matByName.mat_lute_inlay.color.set(g);
            setDayEmissive(matByName.mat_lute_inlay, g, 0.18);
            setNightEmissive(matByName.mat_lute_inlay, g, 1.35);
        }
    });

    // ---- 1. Carved Hardwood A-Frame Stage Stand (Grounded at y = 0) ----
    const standGroup = markNamedPart(makeGroup('lute_stage_stand'));
    animGroup.add(standGroup);

    const footPadGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.010 * S], [0.016 * S, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(12, 8));

    const hubPos = [0, L.standHubY, -0.075 * S];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.standFootW * 0.5;
        const footPos = [fx, 0.012 * S, L.standFrontZ];
        const legTop = [sgn * 0.048 * S, L.standHubY, -0.055 * S];
        makeStrutBetween(`stand_front_leg_${tag}`, footPos, legTop, [0.016 * S, 0.014 * S], matDarkWood, {
            parent: standGroup, embed: 0.010 * S, radialSeg: lodSeg(10, 6)
        });
        const pad = makeMesh(`stand_front_foot_${tag}`, footPadGeo, matBrass);
        pad.position.set(fx, 0, L.standFrontZ);
        standGroup.add(pad);

        // Curved felt-padded cradle arm hugging lower gourd cheek
        const armPts = [
            [sgn * (L.standFootW * 0.42), 0.078 * S, L.standFrontZ * 0.65],
            [sgn * (L.bowlRx * 0.72), 0.115 * S, L.standFrontZ * 0.52],
            [sgn * (L.bowlRx * 0.56), 0.155 * S, 0.045 * S]
        ];
        const armGeo = makeTaperedTube(armPts, [0.015 * S, 0.014 * S, 0.013 * S], lodSeg(12, 8), lodSeg(10, 6));
        const armMesh = makeMesh(`stand_cradle_arm_${tag}`, armGeo, matDarkWood);
        standGroup.add(armMesh);
        armGeo.dispose();

        const padSleevePts = [
            [sgn * (L.bowlRx * 0.68), 0.122 * S, L.standFrontZ * 0.42],
            [sgn * (L.bowlRx * 0.56), 0.155 * S, 0.045 * S]
        ];
        const sleeveGeo = makeTaperedTube(padSleevePts, [0.018 * S, 0.017 * S], lodSeg(8, 6), lodSeg(10, 6));
        const sleeveMesh = makeMesh(`stand_cradle_felt_${tag}`, sleeveGeo, matSilk);
        standGroup.add(sleeveMesh);
        sleeveGeo.dispose();
    }

    // Rear kickstand leg & foot
    makeStrutBetween('stand_rear_leg', [0, 0.012 * S, L.standRearZ], hubPos, [0.017 * S, 0.015 * S], matDarkWood, {
        parent: standGroup, embed: 0.012 * S, radialSeg: lodSeg(10, 6)
    });
    const rearPad = makeMesh('stand_rear_foot', footPadGeo, matBrass);
    rearPad.position.set(0, 0, L.standRearZ);
    standGroup.add(rearPad);
    footPadGeo.dispose();

    // Central A-frame crossbar, brass hinge cap & front nameplate
    const crossbar = makeMesh('stand_crossbar', makeRoundedBox(L.standFootW * 0.86, 0.036 * S, 0.026 * S, 0.008 * S, 2, 2.4), matDarkWood);
    crossbar.position.set(0, 0.072 * S, L.standFrontZ * 0.68);
    standGroup.add(crossbar);

    const plaqueFrame = makeMesh('stand_nameplate', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.034 * S, 0.010 * S, 0.003 * S, 1, 2.6)), matBrass);
    plaqueFrame.position.set(0, 0.072 * S, L.standFrontZ * 0.68 + 0.016 * S);
    standGroup.add(plaqueFrame);
    mountSurfaceDecal('stand_nameplate_decal', plaqueFrame, matPlaqueDecal, [0.102 * S, 0.028 * S], {
        face: '+z', surfaceOffset: 0.002 * S, parent: standGroup
    });

    const hubBlock = makeMesh('stand_hub_block', makeRoundedBox(0.115 * S, 0.044 * S, 0.048 * S, 0.010 * S, 2, 2.4), matDarkWood);
    hubBlock.position.set(0, L.standHubY, -0.068 * S);
    const hubCap = makeMesh('stand_hub_pin', makeLatheProfile([
        [0, -0.062 * S], [0.012 * S, -0.062 * S], [0.012 * S, 0.062 * S], [0, 0.062 * S]
    ], lodSeg(10, 6)), matBrass);
    hubCap.rotation.z = Math.PI * 0.5;
    hubCap.position.set(0, L.standHubY, -0.068 * S);
    standGroup.add(hubBlock, hubCap);

    // Upper neck-rest spine rising from stand hub to cradle neck back
    const neckRestTopY = L.luteBaseY + L.bowlH + 0.14 * S;
    const neckRestZ = -0.062 * S;
    makeStrutBetween('stand_neck_post', [0, L.standHubY, -0.075 * S], [0, neckRestTopY, neckRestZ - 0.015 * S], [0.014 * S, 0.012 * S], matDarkWood, {
        parent: standGroup, embed: 0.012 * S, radialSeg: lodSeg(10, 6)
    });
    const yokePts = [
        [-0.036 * S, neckRestTopY, neckRestZ + 0.022 * S],
        [0, neckRestTopY, neckRestZ - 0.018 * S],
        [0.036 * S, neckRestTopY, neckRestZ + 0.022 * S]
    ];
    const yokeGeo = makeTaperedTube(yokePts, [0.011 * S, 0.013 * S, 0.011 * S], lodSeg(12, 8), lodSeg(8, 6));
    const yokeMesh = makeMesh('stand_neck_yoke', yokeGeo, matSilk);
    standGroup.add(yokeMesh);
    yokeGeo.dispose();

    // ---- 2. Gourd Lute Body Assembly (Leaning gently in the stand) ----
    const lutePivot = markNamedPart(makeBonePivot('lute_body_pivot', animGroup, [0, L.luteBaseY, 0.018 * S], null));
    const luteHost = makeOffsetGroup(lutePivot, 'lute_display_offset', { rot: [L.luteLeanX, 0, 0] });

    // 2A. Sculpted Calabash Gourd Resonator Bowl (Closed Watertight Lathe)
    const evalBowlRadius = (u) => {
        if (u <= 0.0) return 0.0;
        if (u >= 1.0) return 0.0;
        // Plump lower calabash belly peaking around u=0.34, gentle hourglass pinch around u=0.72, upper neck shoulder
        const lowerBell = Math.sin(Math.pow(u, 0.72) * Math.PI);
        const waistPinch = 1.0 - 0.18 * Math.exp(-Math.pow((u - 0.74) / 0.14, 2));
        const upperTaper = 1.0 - 0.34 * Math.pow(u, 2.1);
        return L.bowlRx * Math.max(0.14, lowerBell * waistPinch * upperTaper);
    };

    const bowlPairs = [[0, 0]];
    const bowlSteps = 18;
    for (let i = 1; i < bowlSteps; i++) {
        const u = i / bowlSteps;
        bowlPairs.push([evalBowlRadius(u), u * L.bowlH]);
    }
    bowlPairs.push([0, L.bowlH]);
    const bowlGeo = makeLatheProfile(bowlPairs, lodSeg(24, 16), [1.0, 1.0, L.bowlRz / L.bowlRx]);
    const bowlMesh = markNamedPart(makeMesh('gourd_resonator_bowl', bowlGeo, matGourd));
    bowlMesh.position.set(0, 0, -L.bowlRz * 0.42);
    luteHost.add(bowlMesh);
    bowlGeo.dispose();

    // Sculpted Organic Calabash Stave Ribs along -Z back & flanks (Back 3/4 craft detail)
    const ribAngles = [-1.95, -1.42, -Math.PI * 0.5, -0.72, -0.18];
    const ribAzimuths = [-2.35, -1.90, Math.PI, 1.90, 2.35];
    for (let rIdx = 0; rIdx < ribAzimuths.length; rIdx++) {
        const az = ribAzimuths[rIdx];
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 8; k++) {
            const u = 0.08 + (k / 8) * 0.84;
            const rad = evalBowlRadius(u);
            const rx = Math.sin(az) * rad * 0.99;
            const rz = Math.cos(az) * rad * (L.bowlRz / L.bowlRx) * 0.99 - L.bowlRz * 0.42;
            pts.push([rx, u * L.bowlH, rz]);
            rads.push((0.006 + 0.005 * Math.sin((k / 8) * Math.PI)) * S);
        }
        const ribGeo = makeTaperedTube(pts, rads, lodSeg(12, 8), lodSeg(6, 5));
        const ribMesh = makeMesh(`gourd_calabash_rib_${rIdx + 1}`, ribGeo, matDarkWood);
        luteHost.add(ribMesh);
        ribGeo.dispose();
    }
    void ribAngles;

    // Turned Rosewood & Brass Bottom Endpin
    const endpinGeo = makeLatheProfile([
        [0, -0.030 * S], [0.011 * S, -0.026 * S], [0.015 * S, -0.016 * S],
        [0.010 * S, -0.006 * S], [0.018 * S, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(12, 8));
    const endpinMesh = markNamedPart(makeMesh('gourd_tail_endpin', endpinGeo, matBrass));
    endpinMesh.position.set(0, 0.004 * S, -0.005 * S);
    luteHost.add(endpinMesh);
    endpinGeo.dispose();

    // 2B. Pear-Shaped Wooden Soundboard (Belly) + Contrasting Purfling Rim
    const bellyPts2D = [];
    const bellyCount = 24;
    for (let i = 0; i < bellyCount; i++) {
        const a = (i / bellyCount) * Math.PI * 2;
        const ny = (Math.sin(a) + 1) * 0.5;
        const u = 0.04 + ny * 0.90;
        const halfW = evalBowlRadius(u) * 0.92;
        const x = Math.cos(a) * halfW;
        const y = u * L.bowlH;
        bellyPts2D.push([x, y]);
    }
    const boardGeo = makeBeveledExtrude(bellyPts2D, L.boardThick, 0.005 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    const boardMesh = markNamedPart(makeMesh('lute_soundboard', boardGeo, matSoundboard));
    boardMesh.position.set(0, 0, L.boardZ - L.boardThick * 0.5);
    luteHost.add(boardMesh);
    boardGeo.dispose();

    const boardFrontZ = L.boardZ + L.boardThick * 0.5;
    const purflingPts = bellyPts2D.map(([px, py]) => [px * 1.015, py, L.boardZ]);
    const purflingGeo = makeTaperedTube(purflingPts, 0.0075 * S, lodSeg(28, 18), lodSeg(8, 6), { closed: true });
    const purflingMesh = makeMesh('lute_purfling_rim', purflingGeo, matDarkWood);
    luteHost.add(purflingMesh);
    purflingGeo.dispose();

    // Optional Carved Brass Gourd Waist-Band & Twin Shoulder Medallions
    if (hasCarvedScroll) {
        const waistU = 0.73;
        const rWaist = evalBowlRadius(waistU);
        const bandPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            const bx = Math.sin(a) * (rWaist + 0.004 * S);
            const bz = Math.cos(a) * (rWaist * (L.bowlRz / L.bowlRx) + 0.004 * S) - L.bowlRz * 0.42;
            bandPts.push([bx, waistU * L.bowlH, Math.min(bz, L.boardZ - 0.006 * S)]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.0065 * S, lodSeg(22, 14), lodSeg(6, 5), { closed: true, profile: 'strap', aspect: 1.5 });
        const bandMesh = markNamedPart(makeMesh('gourd_waist_brass_band', bandGeo, matBrass));
        luteHost.add(bandMesh);
        bandGeo.dispose();

        const bossGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.014 * S, 0.007 * S], [0.006 * S, 0.011 * S], [0, 0.012 * S]
        ], lodSeg(12, 8));
        for (const sgn of [-1, 1]) {
            const boss = makeMesh(`gourd_shoulder_boss_${sgn > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
            boss.rotation.x = Math.PI * 0.5;
            boss.position.set(sgn * rWaist * 0.68, waistU * L.bowlH, boardFrontZ - 0.001 * S);
            luteHost.add(boss);
        }
        bossGeo.dispose();
    }

    // 2C. Recessed Soundhole, Brass Rosette Bezel, Glow Inlay Ring & 512px Rosette Decal
    const rosetteY = L.bowlH * 0.56;
    const rosetteRimGeo = makeLatheProfile([
        [L.rosetteR * 0.88, 0], [L.rosetteR * 1.12, 0], [L.rosetteR * 1.12, 0.007 * S],
        [L.rosetteR * 0.94, 0.009 * S], [L.rosetteR * 0.88, 0.006 * S], [L.rosetteR * 0.88, 0]
    ], lodSeg(22, 14));
    const rosetteRim = markNamedPart(makeMesh('lute_rosette_bezel', rosetteRimGeo, matBrass));
    rosetteRim.rotation.x = Math.PI * 0.5;
    rosetteRim.position.set(0, rosetteY, boardFrontZ - 0.001 * S);
    luteHost.add(rosetteRim);
    rosetteRimGeo.dispose();

    // Subtle localized night-luminous mother-of-pearl inlay ring around rosette
    const inlayRingGeo = makeLatheProfile([
        [L.rosetteR * 1.14, 0], [L.rosetteR * 1.24, 0], [L.rosetteR * 1.24, 0.004 * S],
        [L.rosetteR * 1.14, 0.004 * S], [L.rosetteR * 1.14, 0]
    ], lodSeg(22, 14));
    const inlayRing = makeMesh('lute_rosette_inlay_ring', inlayRingGeo, matGlow, false);
    inlayRing.rotation.x = Math.PI * 0.5;
    inlayRing.position.set(0, rosetteY, boardFrontZ - 0.0005 * S);
    luteHost.add(inlayRing);
    inlayRingGeo.dispose();

    const rosetteCapGeo = makeLatheProfile([
        [0, 0], [L.rosetteR * 0.90, 0], [L.rosetteR * 0.90, 0.004 * S], [0, 0.004 * S]
    ], lodSeg(18, 12));
    const rosetteCap = makeMesh('lute_soundhole_backing', rosetteCapGeo, matCavity);
    rosetteCap.rotation.x = Math.PI * 0.5;
    rosetteCap.position.set(0, rosetteY, boardFrontZ - 0.001 * S);
    luteHost.add(rosetteCap);
    rosetteCapGeo.dispose();

    const rosetteDecalDiam = L.rosetteR * 1.72;
    mountSurfaceDecal('lute_rosette_lattice', rosetteCap, matRosetteDecal, [rosetteDecalDiam, rosetteDecalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: luteHost
    });

    // 2D. Carved Bridge, Bone Saddle & Tailpiece
    const bridgeY = L.bowlH * 0.27;
    const bridgePts = [
        [-0.058 * S, -0.011 * S], [0.058 * S, -0.011 * S],
        [0.044 * S, 0.011 * S], [-0.044 * S, 0.011 * S]
    ];
    const bridgeGeo = makeBeveledExtrude(bridgePts, 0.018 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S });
    const bridgeMesh = markNamedPart(makeMesh('lute_bridge', bridgeGeo, matDarkWood));
    bridgeMesh.position.set(0, bridgeY, boardFrontZ + 0.006 * S);
    luteHost.add(bridgeMesh);
    bridgeGeo.dispose();

    const saddleMesh = makeMesh('lute_bridge_saddle', makeRoundedBox(0.072 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5), matIvory);
    saddleMesh.position.set(0, bridgeY, boardFrontZ + 0.017 * S);
    luteHost.add(saddleMesh);

    const tailPts = [
        [-0.014 * S, 0], [0.014 * S, 0], [0.030 * S, 0.068 * S], [-0.030 * S, 0.068 * S]
    ];
    const tailGeo = makeBeveledExtrude(tailPts, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S });
    const tailMesh = markNamedPart(makeMesh('lute_tailpiece', tailGeo, matDarkWood));
    tailMesh.position.set(0, L.bowlH * 0.07, boardFrontZ + 0.004 * S);
    luteHost.add(tailMesh);
    tailGeo.dispose();

    // ---- 3. Neck Collar, Tapered Neck, Fretted Fingerboard & Nut ----
    const neckStartY = L.bowlH - 0.018 * S;
    const neckTopY = neckStartY + L.neckLen;
    const neckCenterZ = boardFrontZ - 0.018 * S;

    const collarGeo = makeLatheProfile([
        [0, -0.012 * S], [0.046 * S, -0.012 * S], [0.048 * S, 0.010 * S],
        [0.036 * S, 0.032 * S], [0.032 * S, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(14, 10));
    const collarMesh = markNamedPart(makeMesh('lute_neck_collar', collarGeo, matBrass));
    collarMesh.position.set(0, neckStartY, neckCenterZ);
    luteHost.add(collarMesh);
    collarGeo.dispose();

    // D-shaped Tapered Hardwood Neck via makeLoftSurface
    const neckProfile = [];
    for (let i = 0; i <= 10; i++) {
        const a = -Math.PI * 0.5 + (i / 10) * Math.PI;
        neckProfile.push([Math.sin(a) * 0.5, -Math.cos(a) * 0.5]);
    }
    const neckLoftGeo = makeLoftSurface(
        [[0, neckStartY, neckCenterZ], [0, neckStartY + L.neckLen * 0.5, neckCenterZ], [0, neckTopY + 0.012 * S, neckCenterZ]],
        [
            { t: 0, profile: neckProfile, scaleX: L.neckWBase, scaleY: L.neckDepth },
            { t: 0.5, profile: neckProfile, scaleX: (L.neckWBase + L.neckWTop) * 0.5, scaleY: L.neckDepth * 0.90 },
            { t: 1.0, profile: neckProfile, scaleX: L.neckWTop, scaleY: L.neckDepth * 0.82 }
        ],
        { tubularSeg: lodSeg(12, 8), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const neckMesh = markNamedPart(makeMesh('lute_neck_shaft', neckLoftGeo, matDarkWood));
    luteHost.add(neckMesh);
    neckLoftGeo.dispose();

    // Tapered Ebony Fingerboard extending cleanly onto the upper soundboard
    const fbBotY = neckStartY - 0.045 * S;
    const fbH = neckTopY - fbBotY;
    const fbZ = boardFrontZ + 0.005 * S;
    const fbGeo = makeRoundedBox(L.neckWBase * 0.94, fbH, 0.012 * S, 0.003 * S, {
        segments: 1, smoothness: 2.5, taper: L.neckWTop / L.neckWBase, taperAnchor: 'bottom'
    });
    const fbMesh = markNamedPart(makeMesh('lute_fingerboard', fbGeo, matDarkWood));
    fbMesh.position.set(0, fbBotY + fbH * 0.5, fbZ);
    luteHost.add(fbMesh);

    const fbFrontZ = fbZ + 0.006 * S;
    const fretCount = 9;
    for (let f = 0; f < fretCount; f++) {
        const u = (f + 0.6) / (fretCount + 0.8);
        const fy = fbBotY + u * fbH;
        const fw = (L.neckWBase * (1 - u) + L.neckWTop * u) * 0.92;
        const fretMesh = makeMesh(`lute_fret_${f + 1}`, makeRoundedBox(fw, 0.004 * S, 0.0045 * S, 0.0012 * S, 1, 2.5), matBrass);
        fretMesh.position.set(0, fy, fbFrontZ + 0.0015 * S);
        luteHost.add(fretMesh);
    }

    // Luminous Mother-of-Pearl Fret Inlay Markers
    const inlayIndices = [2, 4, 6];
    const inlayGeo = makeRoundedBox(0.009 * S, 0.009 * S, 0.003 * S, 0.002 * S, 1, 2.4);
    for (let k = 0; k < inlayIndices.length; k++) {
        const u = (inlayIndices[k] + 0.1) / (fretCount + 0.8);
        const iy = fbBotY + u * fbH;
        const marker = makeMesh(`lute_fret_inlay_${k + 1}`, inlayGeo, matGlow, false);
        marker.rotation.z = Math.PI * 0.25;
        marker.position.set(0, iy, fbFrontZ + 0.001 * S);
        luteHost.add(marker);
    }
    inlayGeo.dispose();

    // Ivory String Nut
    const nutMesh = markNamedPart(makeMesh('lute_string_nut', makeRoundedBox(L.neckWTop * 0.98, 0.010 * S, 0.010 * S, 0.0025 * S, 1, 2.5), matIvory));
    nutMesh.position.set(0, neckTopY, fbFrontZ + 0.0025 * S);
    luteHost.add(nutMesh);

    // 4 Tensioned Metallic Strings (Tailpiece -> Bridge Saddle -> Nut)
    const rString = 0.0018 * S;
    const tailAnchorY = L.bowlH * 0.07 + 0.056 * S;
    const bridgeStringZ = boardFrontZ + 0.021 * S;
    const nutStringZ = fbFrontZ + 0.008 * S;
    for (let s = 0; s < 4; s++) {
        const frac = (s - 1.5) / 1.5;
        const xTail = frac * 0.017 * S;
        const xBridge = frac * 0.022 * S;
        const xNut = frac * 0.013 * S;
        makeStrutBetween(`lute_string_low_${s + 1}`,
            [xTail, tailAnchorY, boardFrontZ + 0.011 * S],
            [xBridge, bridgeY, bridgeStringZ],
            rString, matBrass, { parent: luteHost, embed: 0.002 * S, radialSeg: 5, shadow: false }
        );
        makeStrutBetween(`lute_string_main_${s + 1}`,
            [xBridge, bridgeY, bridgeStringZ],
            [xNut, neckTopY, nutStringZ],
            rString, matBrass, { parent: luteHost, embed: 0.002 * S, radialSeg: 5, shadow: false }
        );
    }

    // ---- 4. Angled Pegbox, 4 Turned Tuning Pegs & Carved Scroll Finial ----
    const pegboxGroup = markNamedPart(makeGroup('lute_pegbox_group'));
    pegboxGroup.position.set(0, neckTopY, neckCenterZ + 0.004 * S);
    pegboxGroup.rotation.x = L.pegboxTilt;
    luteHost.add(pegboxGroup);

    const pegboxBody = markNamedPart(makeMesh('lute_pegbox', makeRecessedPanel(
        L.pegboxW, L.pegboxLen, L.pegboxD, 0.009 * S, L.pegboxD * 0.65, 0.004 * S, { upAxis: '+z' }
    ), matDarkWood));
    pegboxBody.position.set(0, L.pegboxLen * 0.5 - 0.008 * S, 0);
    pegboxGroup.add(pegboxBody);

    // 4 Chunky Turned Tuning Pegs (2 Left, 2 Right)
    const pegGeo = makeLatheProfile([
        [0, -0.022 * S], [0.0055 * S, -0.022 * S], [0.007 * S, 0.016 * S],
        [0.012 * S, 0.026 * S], [0.016 * S, 0.044 * S], [0.013 * S, 0.056 * S], [0, 0.058 * S]
    ], lodSeg(12, 8));
    const pegCapGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.007 * S, 0.006 * S], [0, 0.008 * S]
    ], lodSeg(10, 6));

    const pegRows = [0.042 * S, 0.098 * S];
    for (let r = 0; r < pegRows.length; r++) {
        for (const sgn of [-1, 1]) {
            const tag = `${sgn > 0 ? 'l' : 'r'}_${r + 1}`;
            const py = pegRows[r] + (sgn > 0 ? 0.008 * S : -0.008 * S);
            const peg = markNamedPart(makeMesh(`lute_tuning_peg_${tag}`, pegGeo, matDarkWood));
            peg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            peg.position.set(sgn * (L.pegboxW * 0.44), py, 0);
            pegboxGroup.add(peg);

            const cap = makeMesh(`lute_peg_cap_${tag}`, pegCapGeo, matBrass);
            cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            cap.position.set(sgn * (L.pegboxW * 0.44 + 0.055 * S), py, 0);
            pegboxGroup.add(cap);
        }
    }
    pegGeo.dispose();
    pegCapGeo.dispose();

    // Optional Ornate Carved Folk Scroll Finial at Pegbox Crown
    const pegTopY = L.pegboxLen - 0.012 * S;
    if (hasCarvedScroll) {
        const scrollPts = [
            [0, pegTopY - 0.008 * S, 0],
            [0, pegTopY + 0.032 * S, -0.008 * S],
            [0, pegTopY + 0.064 * S, -0.032 * S],
            [0, pegTopY + 0.056 * S, -0.062 * S],
            [0, pegTopY + 0.026 * S, -0.054 * S],
            [0, pegTopY + 0.034 * S, -0.032 * S]
        ];
        const scrollGeo = makeTaperedTube(scrollPts, [0.020 * S, 0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], lodSeg(18, 12), lodSeg(10, 6));
        const scrollMesh = markNamedPart(makeMesh('lute_carved_scroll', scrollGeo, matGourd));
        pegboxGroup.add(scrollMesh);
        scrollGeo.dispose();

        const scrollCore = makeMesh('lute_scroll_medallion', makeLatheProfile([
            [0, -0.016 * S], [0.014 * S, -0.016 * S], [0.015 * S, 0.016 * S], [0, 0.016 * S]
        ], lodSeg(12, 8)), matBrass);
        scrollCore.rotation.z = Math.PI * 0.5;
        scrollCore.position.set(0, pegTopY + 0.038 * S, -0.044 * S);
        pegboxGroup.add(scrollCore);
    } else {
        const capMesh = makeMesh('lute_pegbox_cap', makeRoundedBox(L.pegboxW * 1.06, 0.022 * S, L.pegboxD * 1.04, 0.007 * S, 2, 2.5), matBrass);
        capMesh.position.set(0, pegTopY + 0.006 * S, 0);
        pegboxGroup.add(capMesh);
    }

    // ---- 5. Optional Asymmetric Skinned Silk Tassel & Jade Bead (Zeroed Rest Pose) ----
    if (hasSilkTassel) {
        const tasselAnchorX = -L.pegboxW * 0.58;
        const tasselAnchorY = pegTopY - 0.018 * S;
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', pegboxGroup, [tasselAnchorX, tasselAnchorY, 0], {
            role: 'cloth_tassel', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-28, 28] }
        }));
        const knotBead = makeMesh('lute_tassel_bead', makeLatheProfile([
            [0, -0.012 * S], [0.011 * S, -0.008 * S], [0.014 * S, 0], [0.011 * S, 0.008 * S], [0, 0.012 * S]
        ], lodSeg(10, 6)), matBrass);
        knotBead.position.set(0, -0.012 * S, 0);
        tasselPivot.add(knotBead);

        const tasselPts = [
            [0, -0.016 * S, 0],
            [-0.008 * S, -0.056 * S, 0.014 * S],
            [-0.012 * S, -0.102 * S, 0.030 * S],
            [-0.010 * S, -0.145 * S, 0.042 * S]
        ];
        const tasselRig = makeSkinnedTube('lute_silk_tassel', tasselPts, [0.007 * S, 0.014 * S, 0.018 * S, 0.013 * S], matSilk, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
            profile: 'ribbon', aspect: 0.72, tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(8, 6)
        });
        if (tasselRig && tasselRig.mesh) tasselRig.mesh.receiveShadow = false;
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('pickup_center', luteHost, [0, neckStartY + L.neckLen * 0.38, neckCenterZ], [0, 0, 0], {
        provides: 'pickup'
    });
    addSocket('tabletop_center', standGroup, [0, 0.090 * S, L.standFrontZ * 0.68], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(luteHost, { name: 'col_gourd_lute', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(standGroup, { name: 'col_lute_stand', type: 'box', parentNode: animGroup, layer: 'prop' });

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