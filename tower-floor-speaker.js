// Asset: tower_floor_speaker | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted Audiophile Hi-Fi Tower Floor Speaker with outrigger spike plinth, multi-way drivers, optional top bullet tweeter pod & magnetic grille.

export const meta = {
    id: 'tower_floor_speaker',
    name: 'Tower Floor Speaker',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['audio_playback', 'surface_placement', 'living_room_fixture'],
    sceneTags: ['speaker', 'audio', 'hifi', 'tower', 'furniture', 'interior', 'music_stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'piano_obsidian', 'nordic_oak', 'studio_ivory'] },
        towerHeight: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.32, step: 0.06 },
        wooferCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasTweeterPod: { type: 'boolean', group: 'structure', default: true },
        hasGrille: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Reference Tower', values: { colorway: 'walnut_brass', towerHeight: 1.12, wooferCount: 2, hasTweeterPod: true, hasGrille: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Monitor', values: { colorway: 'nordic_oak', towerHeight: 0.96, wooferCount: 2, hasTweeterPod: false, hasGrille: true, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Obsidian Triple-Woofer Flagship', values: { colorway: 'piano_obsidian', towerHeight: 1.30, wooferCount: 3, hasTweeterPod: true, hasGrille: false, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Listening Lounge', values: { colorway: 'piano_obsidian', towerHeight: 1.18, wooferCount: 3, hasTweeterPod: true, hasGrille: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Studio Ivory Acoustic Grille', values: { colorway: 'studio_ivory', towerHeight: 1.12, wooferCount: 2, hasTweeterPod: true, hasGrille: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vinyl_turntable_console', 'studio_bookshelf_speaker', 'hi_fi_tube_amplifier', 'acoustic_record_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'piano_obsidian', 'nordic_oak', 'studio_ivory'], 'walnut_brass');
    const towerHeight = clamp(options.towerHeight, 0.96, 1.32, 1.12);
    const wooferCount = clampInt(options.wooferCount, 2, 3, 2);
    const hasTweeterPod = options.hasTweeterPod !== undefined ? Boolean(options.hasTweeterPod) : true;
    const hasGrille = options.hasGrille !== undefined ? Boolean(options.hasGrille) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, towerHeight, wooferCount, hasTweeterPod, hasGrille, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            cabinet: '#7B4E2D', cabinetRough: 0.70, baffle: '#282B31', grille: '#3B3734',
            cone: '#353A42', midCone: '#C69745', metal: '#D4A24C', darkMetal: '#323842',
            plinth: '#262A30', glow: '#FF9E2C'
        },
        piano_obsidian: {
            cabinet: '#23272F', cabinetRough: 0.36, baffle: '#1B1E24', grille: '#2C313A',
            cone: '#2E343E', midCone: '#B8C4D0', metal: '#C4CED8', darkMetal: '#2A3039',
            plinth: '#1A1D23', glow: '#00E5FF'
        },
        nordic_oak: {
            cabinet: '#C9A274', cabinetRough: 0.74, baffle: '#363A42', grille: '#CFC9BE',
            cone: '#454C56', midCone: '#D8B98E', metal: '#B8C4D0', darkMetal: '#48505C',
            plinth: '#3A3E46', glow: '#FFF2A6'
        },
        studio_ivory: {
            cabinet: '#EDE7DC', cabinetRough: 0.42, baffle: '#323740', grille: '#B9B2A6',
            cone: '#3A404A', midCone: '#D4A24C', metal: '#D4A24C', darkMetal: '#3A414A',
            plinth: '#2D323A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const smooth = roleProfile ? clamp(roleProfile.smoothness, 2.25, 2.60, 2.40) : 2.40;

    const cabW = 0.30 * S;
    const cabD = 0.36 * S;
    const puckH = 0.010 * S;
    const spikeH = 0.036 * S;
    const plinthY0 = puckH + spikeH - 0.004 * S;
    const plinthH = 0.042 * S;
    const cabBaseY = plinthY0 + plinthH - 0.004 * S;
    const cabH = Math.max(0.76 * S, (towerHeight - 0.14) * S);
    const cabTopY = cabBaseY + cabH;
    const baffleW = 0.252 * S;
    const baffleBotY = cabBaseY + 0.042 * S;
    const baffleTopY = cabTopY - 0.032 * S;
    const baffleH = baffleTopY - baffleBotY;
    const baffleThick = 0.032 * S;
    const baffleRecess = 0.010 * S;
    const baffleCenterZ = cabD * 0.5 + 0.004 * S;
    const baffleFrontZ = baffleCenterZ + baffleThick * 0.5;
    const baffleRecessZ = baffleFrontZ - baffleRecess;

    const L = strictLayout({
        S, cabW, cabD, puckH, spikeH, plinthY0, plinthH,
        plinthW: cabW + 0.072 * S, plinthD: cabD + 0.068 * S,
        cabBaseY, cabH, cabTopY,
        baffleW, baffleBotY, baffleTopY, baffleH,
        baffleThick, baffleRecess, baffleCenterZ, baffleFrontZ, baffleRecessZ,
        rPort: 0.026 * S,
        portY: baffleBotY + 0.056 * S,
        rTweetFlush: 0.036 * S,
        rMid: hasTweeterPod ? 0.062 * S : 0.054 * S,
        rearPlateW: 0.156 * S,
        rearPlateH: 0.190 * S,
        rearPlateY: cabBaseY + 0.165 * S,
        rearPlateZ: -cabD * 0.5 - 0.004 * S
    });

    const matCabinet = makeMat('mat_speaker_cabinet', 'wood_natural', {
        color: pal.cabinet, roughness: pal.cabinetRough, metalness: 0.03,
        weathering: 'none', aoMode: 'warm'
    });
    const matBaffle = makeMat('mat_speaker_baffle', 'secondary_trim', {
        color: pal.baffle, roughness: 0.86, metalness: 0.02, microKind: 'leather'
    });
    const matPlinth = makeMat('mat_speaker_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.52, metalness: 0.14
    });
    const matGrille = makeMat('mat_speaker_grille', 'cloth_accent', {
        color: pal.grille, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_speaker_rubber', 'secondary_trim', {
        color: '#1E2126', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCone = makeMat('mat_speaker_cone', 'primary_surface', {
        color: pal.cone, roughness: 0.48, metalness: 0.16, microKind: 'carbon_weave'
    });
    const matMidCone = makeMat('mat_speaker_mid_cone', 'primary_surface', {
        color: pal.midCone, roughness: 0.44, metalness: 0.18, microKind: 'woven_basket'
    });
    const matMetal = makeMat('mat_speaker_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_speaker_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
    });
    const matRedTerm = makeMat('mat_speaker_term_red', 'secondary_trim', {
        color: '#C93B4B', roughness: 0.38, metalness: 0.06
    });
    const matGlow = makeMat('mat_speaker_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const frontBadgeDecal = makeCanvasDecal('mat_speaker_front_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2E5C6';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPENAUDIO S-800', w * 0.5, h * 0.52, w - 36);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.45, transparent: false });

    const rearSpecDecal = makeCanvasDecal('mat_speaker_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#181B20';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9EA8B4';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('REFERENCE TOWER S-800', w * 0.5, 58, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('250W RMS · 8 OHM · 32Hz-28kHz', w * 0.5, 108, w - 44);
        ctx.fillStyle = '#A8B2BE';
        ctx.font = '20px sans-serif';
        ctx.fillText('BI-WIRE / BI-AMP ACOUSTIC ENCLOSURE', w * 0.5, 152, w - 44);
        ctx.fillText('DESIGNED FOR STUDIO & HOME HI-FI', w * 0.5, 186, w - 44);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(48, 214);
        ctx.lineTo(w - 48, 214);
        ctx.stroke();
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('HF (+)   HF (-)   |   LF (+)   LF (-)', w * 0.5, 244, w - 44);
    }, { width: 512, height: 280, roughness: 0.34, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        if (matByName.mat_speaker_cabinet) {
            matByName.mat_speaker_cabinet.color.set(p.cabinet);
            setBasePbr(matByName.mat_speaker_cabinet, { roughness: p.cabinetRough, metalness: 0.03 });
        }
        if (matByName.mat_speaker_baffle) matByName.mat_speaker_baffle.color.set(p.baffle);
        if (matByName.mat_speaker_grille) matByName.mat_speaker_grille.color.set(p.grille);
        if (matByName.mat_speaker_cone) matByName.mat_speaker_cone.color.set(p.cone);
        if (matByName.mat_speaker_mid_cone) matByName.mat_speaker_mid_cone.color.set(p.midCone);
        if (matByName.mat_speaker_metal) matByName.mat_speaker_metal.color.set(p.metal);
        if (matByName.mat_speaker_dark_metal) matByName.mat_speaker_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_speaker_plinth) matByName.mat_speaker_plinth.color.set(p.plinth);
        if (matByName.mat_speaker_glow) {
            matByName.mat_speaker_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_speaker_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_speaker_glow, p.glow, 1.55);
        }
    });

    // 1. Outrigger Plinth, Isolation Spikes & Ambient Underglow
    const plinthMesh = markNamedPart(makeMesh(
        'speaker_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, 2.5, 0.96)),
        matPlinth
    ));
    plinthMesh.position.set(0, L.plinthY0 + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const plinthTrim = makeMesh(
        'speaker_plinth_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.020 * S, 0.010 * S, L.plinthD - 0.020 * S, 0.004 * S, 1, 2.6)),
        matMetal
    );
    plinthTrim.position.set(0, L.plinthY0 + L.plinthH + 0.002 * S, 0);
    animGroup.add(plinthTrim);

    const underglow = makeMesh(
        'speaker_plinth_underglow',
        makeRoundedBox(L.cabW * 0.82, 0.007 * S, 0.014 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    );
    underglow.position.set(0, L.plinthY0 - 0.001 * S, L.plinthD * 0.5 - 0.024 * S);
    animGroup.add(underglow);

    const rPuck = 0.022 * S;
    const puckGeo = makeLatheProfile([
        [0, 0], [rPuck, 0], [rPuck, L.puckH * 0.72], [rPuck * 0.82, L.puckH], [0, L.puckH]
    ], lodSeg(12, 8));
    const spikeGeo = makeLatheProfile([
        [0, 0], [0.005 * S, 0.004 * S], [0.014 * S, L.spikeH * 0.72],
        [0.018 * S, L.spikeH * 0.78], [0.018 * S, L.spikeH + 0.010 * S], [0, L.spikeH + 0.010 * S]
    ], lodSeg(12, 8));
    const footBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.052 * S, 0.008 * S, 2, 2.5));

    const footOffX = L.plinthW * 0.5 + 0.012 * S;
    const footOffZ = L.plinthD * 0.5 - 0.044 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * footOffX;
            const fz = sz * footOffZ;
            const outrigger = makeMesh(`speaker_outrigger_${tag}`, footBarGeo, matDarkMetal);
            outrigger.position.set(sx * (L.plinthW * 0.5 - 0.004 * S), L.plinthY0 + 0.014 * S, fz);
            const puck = makeMesh(`speaker_floor_puck_${tag}`, puckGeo, matMetal);
            puck.position.set(fx, 0, fz);
            const spike = markNamedPart(makeMesh(`speaker_spike_${tag}`, spikeGeo, matMetal));
            spike.position.set(fx, L.puckH - 0.002 * S, fz);
            animGroup.add(outrigger, puck, spike);
        }
    }
    puckGeo.dispose();
    spikeGeo.dispose();
    footBarGeo.dispose();

    // 2. Primary Sculpted Tower Cabinet & Crown Cap
    const cabinetMesh = markNamedPart(makeMesh(
        'speaker_cabinet_body',
        makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.026 * S, 2, smooth, 0.96),
        matCabinet
    ));
    cabinetMesh.position.set(0, L.cabBaseY + L.cabH * 0.5, 0);
    animGroup.add(cabinetMesh);

    const topCap = markNamedPart(makeMesh(
        'speaker_top_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.86, 0.016 * S, L.cabD * 0.86, 0.008 * S, 2, 2.5)),
        matPlinth
    ));
    topCap.position.set(0, L.cabTopY + 0.004 * S, 0);
    animGroup.add(topCap);

    // Side acoustic bevel trim bands for rich 3/4 silhouette
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideRib = makeMesh(
            `speaker_side_accent_${tag}`,
            makeRoundedBox(0.010 * S, L.cabH * 0.84, 0.020 * S, 0.004 * S, 1, 2.5),
            matDarkMetal
        );
        sideRib.position.set(sx * (L.cabW * 0.488), L.cabBaseY + L.cabH * 0.5, L.cabD * 0.24);
        animGroup.add(sideRib);
    }

    // 3. Recessed Front Acoustic Baffle (+Z)
    const baffleMesh = markNamedPart(makeMesh(
        'speaker_front_baffle',
        makeRecessedPanel(L.baffleW, L.baffleH, L.baffleThick, 0.018 * S, L.baffleRecess, 0.006 * S, { upAxis: '+z' }),
        matBaffle
    ));
    baffleMesh.position.set(0, L.baffleBotY + L.baffleH * 0.5, L.baffleCenterZ);
    animGroup.add(baffleMesh);

    // Front lower brand badge plaque + decal
    const badgePlaque = makeMesh(
        'speaker_front_badge_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
        matMetal
    );
    mountOnBounds(badgePlaque, plinthMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('speaker_front_badge_decal', badgePlaque, frontBadgeDecal, [0.106 * S, 0.022 * S], {
        face: '+z', surfaceOffset: 0.0042, conformToSurface: 'auto', parent: animGroup
    });

    // Helper to build a sculpted acoustic driver (bezel + rubber surround + concave cone + phase plug + bolts)
    const buildDriver = (namePrefix, yPos, rOuter, coneMat, isMid) => {
        const seg = lodSeg(18, 12);
        const rInnerBezel = rOuter * 0.84;
        const rConeEdge = rOuter * 0.72;
        const rPlug = rOuter * (isMid ? 0.24 : 0.28);

        const bezelGeo = makeLatheProfile([
            [0, -0.006 * S], [rOuter, -0.006 * S], [rOuter, 0.008 * S],
            [rOuter * 0.94, 0.012 * S], [rInnerBezel, 0.010 * S],
            [rInnerBezel, -0.004 * S], [0, -0.004 * S]
        ], seg);
        const bezel = markNamedPart(makeMesh(`${namePrefix}_bezel`, bezelGeo, matMetal));
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(0, yPos, L.baffleRecessZ);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const surGeo = makeLatheProfile([
            [0, -0.004 * S], [rInnerBezel * 1.01, -0.004 * S],
            [rInnerBezel * 1.01, 0.007 * S], [(rInnerBezel + rConeEdge) * 0.5, 0.013 * S],
            [rConeEdge, 0.006 * S], [rConeEdge, -0.004 * S], [0, -0.004 * S]
        ], seg);
        const surround = makeMesh(`${namePrefix}_surround`, surGeo, matRubber);
        surround.rotation.x = Math.PI * 0.5;
        surround.position.set(0, yPos, L.baffleRecessZ);
        animGroup.add(surround);
        surGeo.dispose();

        const coneGeo = makeLatheProfile([
            [0, -0.006 * S], [rConeEdge * 1.02, -0.006 * S], [rConeEdge * 1.02, 0.006 * S],
            [rConeEdge * 0.62, -0.003 * S], [rPlug * 0.95, -0.008 * S], [0, -0.008 * S]
        ], seg);
        const cone = makeMesh(`${namePrefix}_cone`, coneGeo, coneMat);
        cone.rotation.x = Math.PI * 0.5;
        cone.position.set(0, yPos, L.baffleRecessZ);
        animGroup.add(cone);
        coneGeo.dispose();

        const plugGeo = makeLatheProfile([
            [0, -0.008 * S], [rPlug, -0.008 * S], [rPlug, 0.004 * S],
            [rPlug * 0.72, 0.014 * S], [rPlug * 0.25, 0.019 * S], [0, 0.020 * S]
        ], lodSeg(12, 8));
        const plug = makeMesh(`${namePrefix}_phase_plug`, plugGeo, isMid ? matMetal : matDarkMetal);
        plug.rotation.x = Math.PI * 0.5;
        plug.position.set(0, yPos, L.baffleRecessZ);
        animGroup.add(plug);
        plugGeo.dispose();

        const rBolt = 0.0055 * S;
        const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.006 * S, 6);
        const boltRingR = rOuter * 0.92;
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
            const bolt = makeMesh(`${namePrefix}_bolt_${b}`, boltGeo, matDarkMetal, false);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(Math.cos(ang) * boltRingR, yPos + Math.sin(ang) * boltRingR, L.baffleRecessZ + 0.010 * S);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    };

    // 4. Multi-Way Driver Layout (Non-Overlapping Analytic Spacing)
    let midY = L.baffleTopY - 0.092 * S;
    if (!hasTweeterPod) {
        const tweetY = L.baffleTopY - 0.064 * S;
        buildDriver('speaker_flush_tweeter', tweetY, L.rTweetFlush, matDarkMetal, true);
        midY = tweetY - L.rTweetFlush - 0.018 * S - L.rMid;
    }
    buildDriver('speaker_midrange', midY, L.rMid, matMidCone, true);

    const portTopY = L.portY + L.rPort + 0.020 * S;
    const midBotY = midY - L.rMid - 0.020 * S;
    const wooSpan = Math.max(0.24 * S, midBotY - portTopY);
    const rWoofer = Math.min(0.086 * S, (wooSpan / wooferCount) * 0.43);

    for (let i = 0; i < wooferCount; i++) {
        const wy = portTopY + ((i + 0.5) / wooferCount) * wooSpan;
        buildDriver(`speaker_woofer_${i + 1}`, wy, rWoofer, matCone, false);
    }

    // Front Flared Bass-Reflex Port
    const portFlangeGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rPort * 1.32, -0.008 * S], [L.rPort * 1.32, 0.008 * S],
        [L.rPort * 1.05, 0.008 * S], [L.rPort * 0.85, -0.002 * S], [0, -0.002 * S]
    ], lodSeg(14, 10));
    const portFlange = markNamedPart(makeMesh('speaker_front_bass_port', portFlangeGeo, matDarkMetal));
    portFlange.rotation.x = Math.PI * 0.5;
    portFlange.position.set(0, L.portY, L.baffleRecessZ);
    animGroup.add(portFlange);
    portFlangeGeo.dispose();

    const portThroat = makeMesh('speaker_front_port_throat', new THREE.CylinderGeometry(L.rPort * 0.82, L.rPort * 0.82, 0.006 * S, 12), matRubber, false);
    portThroat.rotation.x = Math.PI * 0.5;
    portThroat.position.set(0, L.portY, L.baffleRecessZ + 0.001 * S);
    animGroup.add(portThroat);

    // 5. Optional Top-Mounted Sculpted Bullet Tweeter Pod
    if (hasTweeterPod) {
        const podY = L.cabTopY + 0.056 * S;
        const cradle = markNamedPart(makeMesh(
            'speaker_tweeter_cradle',
            bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.125 * S, 0.008 * S, 2, 2.5)),
            matMetal
        ));
        cradle.position.set(0, L.cabTopY + 0.018 * S, 0.024 * S);
        animGroup.add(cradle);

        makeStrutBetween('speaker_tweeter_stem', [0, L.cabTopY + 0.016 * S, 0.024 * S], [0, podY - 0.016 * S, 0.024 * S], [0.018 * S, 0.014 * S], matDarkMetal, { parent: animGroup, embed: 0.008 * S });

        const podGeo = makeLatheProfile([
            [0, -0.115 * S], [0.010 * S, -0.105 * S], [0.028 * S, -0.062 * S],
            [0.044 * S, -0.005 * S], [0.048 * S, 0.042 * S], [0.044 * S, 0.068 * S],
            [0.036 * S, 0.074 * S], [0, 0.074 * S]
        ], lodSeg(16, 10));
        const podBody = markNamedPart(makeMesh('speaker_tweeter_pod_body', podGeo, matDarkMetal));
        podBody.rotation.x = Math.PI * 0.5;
        podBody.position.set(0, podY, 0.028 * S);
        animGroup.add(podBody);
        podGeo.dispose();

        const podRingGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.046 * S, 0.012 * S], [0.034 * S, 0.015 * S], [0, 0.015 * S]
        ], lodSeg(16, 10));
        const podRing = makeMesh('speaker_tweeter_pod_ring', podRingGeo, matMetal);
        podRing.rotation.x = Math.PI * 0.5;
        podRing.position.set(0, podY, 0.028 * S + 0.068 * S);
        animGroup.add(podRing);
        podRingGeo.dispose();

        const podDome = makeMesh('speaker_tweeter_pod_dome', new THREE.SphereGeometry(0.028 * S, 12, 8), matMetal);
        podDome.scale.set(1, 1, 0.55);
        podDome.position.set(0, podY, 0.028 * S + 0.080 * S);
        animGroup.add(podDome);

        const statusLed = makeMesh('speaker_tweeter_status_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matGlow, false);
        statusLed.position.set(0, L.cabTopY + 0.020 * S, 0.086 * S);
        animGroup.add(statusLed);
    }

    // 6. Optional Magnetic Acoustic Cloth Grille (+Z)
    if (hasGrille) {
        const grilleBotY = portTopY - 0.008 * S;
        const grilleTopY = L.baffleTopY - 0.014 * S;
        const grilleH = grilleTopY - grilleBotY;
        const grilleW = L.baffleW - 0.018 * S;
        const grilleZ = L.baffleRecessZ + 0.026 * S;

        const grilleFrame = markNamedPart(makeMesh(
            'speaker_grille_frame',
            makeRecessedPanel(grilleW, grilleH, 0.014 * S, 0.014 * S, 0.005 * S, 0.004 * S, { upAxis: '+z' }),
            matDarkMetal
        ));
        grilleFrame.position.set(0, grilleBotY + grilleH * 0.5, grilleZ);
        animGroup.add(grilleFrame);

        const grilleCloth = makeMesh(
            'speaker_grille_cloth',
            makeRoundedBox(grilleW - 0.022 * S, grilleH - 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.4),
            matGrille
        );
        grilleCloth.position.set(0, grilleBotY + grilleH * 0.5, grilleZ + 0.003 * S);
        animGroup.add(grilleCloth);

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const px = sx * (grilleW * 0.5 - 0.010 * S);
                const py = grilleBotY + grilleH * 0.5 + sy * (grilleH * 0.5 - 0.018 * S);
                makeStrutBetween(`speaker_grille_pin_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, [px, py, L.baffleFrontZ - 0.008 * S], [px, py, grilleZ], 0.005 * S, matMetal, { parent: animGroup, embed: 0.004 * S });
            }
        }
    }

    // 7. Rich Rear Panel Detail (-Z: Spine Rib, Upper Reflex Port, Bi-Wire Terminal Bay, Spec Plaque)
    const rearSpine = markNamedPart(makeMesh(
        'speaker_rear_spine_rib',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.cabH * 0.62, 0.024 * S, 0.006 * S, 2, 2.5)),
        matDarkMetal
    ));
    rearSpine.position.set(0, L.cabTopY - L.cabH * 0.34, -L.cabD * 0.5 + 0.002 * S);
    animGroup.add(rearSpine);

    const rearPortGeo = makeLatheProfile([
        [0, -0.008 * S], [0.036 * S, -0.008 * S], [0.036 * S, 0.010 * S],
        [0.026 * S, 0.010 * S], [0.020 * S, -0.002 * S], [0, -0.002 * S]
    ], lodSeg(14, 10));
    const rearPort = markNamedPart(makeMesh('speaker_rear_bass_port', rearPortGeo, matPlinth));
    rearPort.rotation.x = -Math.PI * 0.5;
    rearPort.position.set(0, L.cabTopY - 0.16 * S, -L.cabD * 0.5 - 0.002 * S);
    animGroup.add(rearPort);
    rearPortGeo.dispose();

    const rearTerminalPlate = markNamedPart(makeMesh(
        'speaker_rear_terminal_plate',
        makeRecessedPanel(L.rearPlateW, L.rearPlateH, 0.028 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matDarkMetal
    ));
    rearTerminalPlate.position.set(0, L.rearPlateY, L.rearPlateZ);
    animGroup.add(rearTerminalPlate);

    const rearRecessZ = L.rearPlateZ - 0.014 * S + 0.010 * S;
    const specPlaque = makeMesh(
        'speaker_rear_spec_plaque',
        makeRoundedBox(L.rearPlateW - 0.032 * S, 0.068 * S, 0.008 * S, 0.002 * S, 1, 2.5),
        matPlinth
    );
    specPlaque.position.set(0, L.rearPlateY + 0.044 * S, rearRecessZ - 0.002 * S);
    animGroup.add(specPlaque);
    mountSurfaceDecal('speaker_rear_spec_decal', specPlaque, rearSpecDecal, [L.rearPlateW - 0.038 * S, 0.062 * S], {
        face: '-z', surfaceOffset: 0.0042, conformToSurface: 'auto', parent: animGroup
    });

    // 4 Bi-Wire Binding Posts + Jumper Bars
    const postGeo = makeLatheProfile([
        [0, -0.006 * S], [0.009 * S, -0.006 * S], [0.009 * S, 0.018 * S],
        [0.011 * S, 0.022 * S], [0.010 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const collarGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 10);
    const postXs = [-0.040 * S, -0.014 * S, 0.014 * S, 0.040 * S];
    for (let i = 0; i < 4; i++) {
        const px = postXs[i];
        const py = L.rearPlateY - 0.024 * S;
        const post = makeMesh(`speaker_binding_post_${i + 1}`, postGeo, matMetal);
        post.rotation.x = -Math.PI * 0.5;
        post.position.set(px, py, rearRecessZ);
        const collar = makeMesh(`speaker_post_collar_${i + 1}`, collarGeo, (i === 0 || i === 2) ? matRedTerm : matRubber, false);
        collar.rotation.x = -Math.PI * 0.5;
        collar.position.set(px, py, rearRecessZ - 0.010 * S);
        animGroup.add(post, collar);
    }
    postGeo.dispose();
    collarGeo.dispose();

    for (const bx of [-0.027 * S, 0.027 * S]) {
        const jumper = makeMesh(`speaker_biwire_jumper_${bx < 0 ? 'l' : 'r'}`, makeRoundedBox(0.030 * S, 0.008 * S, 0.004 * S, 0.0015 * S, 1, 2.5), matMetal, false);
        jumper.position.set(bx, L.rearPlateY - 0.024 * S, rearRecessZ - 0.005 * S);
        animGroup.add(jumper);
    }

    const rearPowerLed = makeMesh('speaker_rear_power_led', new THREE.SphereGeometry(0.005 * S, 8, 6), matGlow, false);
    rearPowerLed.position.set(0.046 * S, L.rearPlateY - 0.062 * S, rearRecessZ - 0.004 * S);
    const rearPowerSwitch = makeMesh('speaker_rear_power_switch', makeRoundedBox(0.022 * S, 0.014 * S, 0.012 * S, 0.002 * S, 1, 2.5), matPlinth, false);
    rearPowerSwitch.position.set(-0.032 * S, L.rearPlateY - 0.062 * S, rearRecessZ - 0.005 * S);
    animGroup.add(rearPowerLed, rearPowerSwitch);

    // 8. Sockets & Analytical Physics Collider
    addSocket('top_stack', animGroup, [0, L.cabTopY + 0.012 * S, hasTweeterPod ? -0.095 * S : 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_tower_speaker_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}