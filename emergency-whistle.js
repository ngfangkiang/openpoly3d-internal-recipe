// Asset: emergency_whistle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'emergency_whistle',
    name: 'Emergency Survival Whistle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.32,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'survival_signaler', 'customizable_colorway'],
    sceneTags: ['whistle', 'emergency', 'survival', 'rescue', 'camping', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    socketDescriptions: {
        pickup_center: 'Center grip anchor for handheld pickup and inventory attachment',
        vfx_emitter: 'Top acoustic fipple vent for sound-wave pulse or rescue signal VFX'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'rescue_orange',
            options: ['rescue_orange', 'tactical_olive', 'brass_maritime']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        whistleLength: {
            type: 'number',
            group: 'proportion',
            default: 0.42,
            min: 0.32,
            max: 0.54,
            step: 0.02
        },
        chamberStyle: {
            type: 'select',
            group: 'structure',
            default: 'pea_drum',
            options: ['pea_drum', 'dual_tube']
        },
        hasLanyardClip: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.8,
            max: 1.25,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Rescue Orange Drum',
            values: { colorway: 'rescue_orange', accentColor: '', whistleLength: 0.42, chamberStyle: 'pea_drum', hasLanyardClip: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tactical Pocket',
            values: { colorway: 'tactical_olive', accentColor: '', whistleLength: 0.32, chamberStyle: 'pea_drum', hasLanyardClip: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Maritime Twin-Chamber',
            values: { colorway: 'brass_maritime', accentColor: '', whistleLength: 0.54, chamberStyle: 'dual_tube', hasLanyardClip: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Night Beacon Whistle',
            values: { colorway: 'rescue_orange', accentColor: '#00E5FF', whistleLength: 0.44, chamberStyle: 'pea_drum', hasLanyardClip: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Pealess Dual-Tube Bare',
            values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', whistleLength: 0.46, chamberStyle: 'dual_tube', hasLanyardClip: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'pocket_field_compass',
        'emergency_flare_tube',
        'survival_first_aid_kit',
        'rescue_signal_lantern'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'tactical_olive', 'brass_maritime'], 'rescue_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const whistleLength = clamp(options.whistleLength, 0.32, 0.54, 0.42);
    const chamberStyle = pick(options.chamberStyle, ['pea_drum', 'dual_tube'], 'pea_drum');
    const hasLanyardClip = options.hasLanyardClip !== undefined ? Boolean(options.hasLanyardClip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({
        colorway, accentColor, whistleLength, chamberStyle, hasLanyardClip, nightMode, scale: S
    });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: colorway === 'brass_maritime' ? 'epic' : 'rare'
    });

    const PALETTES = {
        rescue_orange:  { body: '#F26419', rubber: '#2E343D', metal: '#C4CFD9', cord: '#D94826', cork: '#B88450', glow: '#A8FF3E', isMetalBody: false },
        tactical_olive: { body: '#4B5D47', rubber: '#25292E', metal: '#5B6470', cord: '#8C7A5B', cork: '#9C6B3F', glow: '#FF9E2C', isMetalBody: false },
        brass_maritime: { body: '#D4A24C', rubber: '#3A2A1E', metal: '#E6C26E', cord: '#2C4E78', cork: '#A67242', glow: '#00E5FF', isMetalBody: true }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = whistleLength * S;
    const rDrum = 0.088 * S;
    const drumW = 0.104 * S;
    const drumCy = rDrum;
    const drumZ = -len * 0.14;
    const mouthLen = len * 0.46;
    const mouthW = 0.088 * S;
    const mouthH = 0.064 * S;
    const mouthY = rDrum * 1.18;
    const mouthZ = drumZ + rDrum * 0.72 + mouthLen * 0.5;
    const ventZ = drumZ + rDrum * 0.66;
    const ventY = drumCy + rDrum * 0.88;
    const rTube = 0.046 * S;
    const tubeSpanX = 0.052 * S;
    const tubeLen = len * 0.56;
    const lugZ = chamberStyle === 'pea_drum' ? (drumZ - rDrum - 0.022 * S) : (drumZ - tubeLen * 0.5 - 0.018 * S);
    const lugY = chamberStyle === 'pea_drum' ? drumCy : rTube * 1.05;
    const rRing = 0.036 * S;
    const rMed = rDrum * 0.64;
    const rCord = 0.011 * S;
    const rPea = 0.024 * S;
    const rRivet = 0.008 * S;

    const L = strictLayout({
        S, len, rDrum, drumW, drumCy, drumZ,
        mouthLen, mouthW, mouthH, mouthY, mouthZ,
        ventZ, ventY, rTube, tubeSpanX, tubeLen,
        lugZ, lugY, rRing, rMed, rCord, rPea, rRivet
    });

    const matBody = makeMat('mat_whistle_body', 'primary_surface', {
        color: pal.body,
        roughness: pal.isMetalBody ? 0.28 : 0.38,
        metalness: pal.isMetalBody ? 0.54 : 0.08,
        hdrMetalness: pal.isMetalBody ? 0.88 : 0.12,
        weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_whistle_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_whistle_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCord = makeMat('mat_whistle_cord', 'cloth_accent', {
        color: pal.cord,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matCork = makeMat('mat_whistle_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cork'
    });
    const matCavity = makeMat('mat_whistle_cavity', 'secondary_trim', {
        color: '#1A1F26',
        roughness: 0.90,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_whistle_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_whistle_body) {
            matByName.mat_whistle_body.color.set(p.body);
            setBasePbr(matByName.mat_whistle_body, {
                roughness: p.isMetalBody ? 0.28 : 0.38,
                metalness: p.isMetalBody ? 0.54 : 0.08,
                hdrMetalness: p.isMetalBody ? 0.88 : 0.12
            });
        }
        if (matByName.mat_whistle_rubber) matByName.mat_whistle_rubber.color.set(p.rubber);
        if (matByName.mat_whistle_metal) matByName.mat_whistle_metal.color.set(p.metal);
        if (matByName.mat_whistle_cord) matByName.mat_whistle_cord.color.set(p.cord);
        if (matByName.mat_whistle_cork) matByName.mat_whistle_cork.color.set(p.cork);
        if (matByName.mat_whistle_glow) {
            matByName.mat_whistle_glow.color.set(gHex);
            setDayEmissive(matByName.mat_whistle_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_whistle_glow, gHex, 1.45);
        }
    });

    const matRoundBadge = makeCanvasDecal('mat_whistle_round_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222831';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2B83B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F26419';
        ctx2d.fillRect(w * 0.14, h * 0.38, w * 0.72, h * 0.24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SOS', w * 0.5, h * 0.51, w * 0.64);
        ctx2d.fillStyle = '#F2B83B';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('120 dB', w * 0.5, h * 0.76, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });

    const matTopPlate = makeCanvasDecal('mat_whistle_top_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SOS 120dB', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.20 });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    if (chamberStyle === 'pea_drum') {
        const drumPts = [];
        const segs = 20;
        for (let i = 0; i < segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            const u = Math.cos(ang) * L.rDrum;
            const v = Math.max(0.0, L.drumCy + Math.sin(ang) * L.rDrum);
            drumPts.push([u, v]);
        }
        const drumGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(drumPts, L.drumW, 0.012 * S, {
            axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
        }));
        const drumMesh = markNamedPart(makeMesh('whistle_drum_body', drumGeo, matBody));
        drumMesh.position.set(0, 0, L.drumZ);
        animGroup.add(drumMesh);
        drumGeo.dispose();

        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rMed, 0], [L.rMed, 0.012 * S], [L.rMed * 0.88, 0.018 * S], [0, 0.018 * S]
        ], 18));
        for (const [side, sx, rotZ, faceName] of [['l', 1, -Math.PI * 0.5, '+x'], ['r', -1, Math.PI * 0.5, '-x']]) {
            const med = markNamedPart(makeMesh(`whistle_medallion_${side}`, medGeo, matMetal));
            med.rotation.z = rotZ;
            med.position.set(sx * (L.drumW * 0.5 + 0.006 * S), L.drumCy, L.drumZ);
            animGroup.add(med);

            mountSurfaceDecal(`whistle_badge_${side}`, med, matRoundBadge, [L.rMed * 1.54, L.rMed * 1.54], {
                face: faceName,
                shape: 'circle',
                surfaceOffset: 0.0045 * S,
                conformToSurface: 'auto',
                parent: animGroup
            });

            for (let ri = 0; ri < 4; ri++) {
                const a = (ri * 0.5 + 0.25) * Math.PI;
                const rv = makeMesh(`whistle_drum_rivet_${side}_${ri + 1}`, rivetGeo, matMetal);
                rv.position.set(
                    sx * (L.drumW * 0.5 + 0.011 * S),
                    L.drumCy + Math.sin(a) * L.rDrum * 0.78,
                    L.drumZ + Math.cos(a) * L.rDrum * 0.78
                );
                animGroup.add(rv);
            }
        }
        medGeo.dispose();

        const fippleGeo = makeRecessedPanel(L.mouthW * 0.88, 0.032 * S, 0.068 * S, 0.014 * S, 0.022 * S, 0.005 * S, { upAxis: '+y' });
        const fippleMesh = markNamedPart(makeMesh('whistle_fipple_window', fippleGeo, matBody));
        fippleMesh.position.set(0, L.ventY - 0.008 * S, L.ventZ);
        animGroup.add(fippleMesh);
        fippleGeo.dispose();

        const slotBacking = makeMesh('whistle_fipple_cavity', makeRoundedBox(L.mouthW * 0.62, 0.012 * S, 0.044 * S, 0.003 * S, 1, 2.6), matCavity);
        slotBacking.position.set(0, L.ventY - 0.010 * S, L.ventZ);
        animGroup.add(slotBacking);

        const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 0.76, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.8));
        const lipMesh = makeMesh('whistle_fipple_lip', lipGeo, matMetal);
        lipMesh.position.set(0, L.ventY + 0.004 * S, L.ventZ - 0.024 * S);
        animGroup.add(lipMesh);
        lipGeo.dispose();

        const peaGeo = makeSmoothBlob(L.rPea, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.4, seed: 19 });
        const peaMesh = markNamedPart(makeMesh('whistle_cork_pea', peaGeo, matCork));
        peaMesh.position.set(0.005 * S, L.ventY - 0.006 * S, L.ventZ + 0.002 * S);
        animGroup.add(peaMesh);
        peaGeo.dispose();

        const stripGeo = makeRoundedBox(0.010 * S, 0.018 * S, L.rDrum * 0.84, 0.004 * S, 1, 2.6);
        for (const [side, sx] of [['l', 1], ['r', -1]]) {
            const strip = makeMesh(`whistle_glow_strip_${side}`, stripGeo, matGlow, false);
            strip.position.set(sx * (L.drumW * 0.5 + 0.009 * S), L.drumCy + L.rDrum * 0.54, L.drumZ + L.rDrum * 0.20);
            animGroup.add(strip);
        }
        stripGeo.dispose();
    } else {
        const tubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 2, L.rTube * 2, L.tubeLen, L.rTube * 0.88, 2, 2.3));
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rTube * 0.84, 0], [L.rTube * 0.84, 0.014 * S], [L.rTube * 0.64, 0.024 * S], [0, 0.024 * S]
        ], 14));
        const ventGeo = makeRecessedPanel(L.rTube * 1.15, 0.024 * S, 0.056 * S, 0.010 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' });
        const ventCavGeo = makeRoundedBox(L.rTube * 0.78, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.5);
        const ventLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 0.96, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6));

        for (const [side, sx, zOff] of [['l', 1, 0.010 * S], ['r', -1, -0.014 * S]]) {
            const tube = markNamedPart(makeMesh(`whistle_tube_${side}`, tubeGeo, matBody));
            tube.position.set(sx * L.tubeSpanX, L.rTube, L.drumZ);
            animGroup.add(tube);

            const cap = makeMesh(`whistle_tube_cap_${side}`, capGeo, matMetal);
            cap.rotation.x = -Math.PI * 0.5;
            cap.position.set(sx * L.tubeSpanX, L.rTube, L.drumZ - L.tubeLen * 0.5 + 0.004 * S);
            animGroup.add(cap);

            const vent = makeMesh(`whistle_vent_${side}`, ventGeo, matRubber);
            vent.position.set(sx * L.tubeSpanX, L.rTube * 1.92, L.drumZ + L.tubeLen * 0.16 + zOff);
            animGroup.add(vent);

            const vCav = makeMesh(`whistle_vent_cavity_${side}`, ventCavGeo, matCavity);
            vCav.position.set(sx * L.tubeSpanX, L.rTube * 1.93, L.drumZ + L.tubeLen * 0.16 + zOff);
            animGroup.add(vCav);

            const vLip = makeMesh(`whistle_vent_lip_${side}`, ventLipGeo, matMetal);
            vLip.position.set(sx * L.tubeSpanX, L.rTube * 2.02, L.drumZ + L.tubeLen * 0.16 + zOff - 0.020 * S);
            animGroup.add(vLip);

            const glowBar = makeMesh(`whistle_glow_strip_${side}`, makeRoundedBox(0.010 * S, 0.018 * S, L.tubeLen * 0.56, 0.004 * S, 1, 2.6), matGlow, false);
            glowBar.position.set(sx * (L.tubeSpanX + L.rTube + 0.003 * S), L.rTube * 1.05, L.drumZ - 0.01 * S);
            animGroup.add(glowBar);

            const rv = makeMesh(`whistle_tube_rivet_${side}`, rivetGeo, matMetal);
            rv.position.set(sx * (L.tubeSpanX + L.rTube * 0.92), L.rTube * 1.05, L.drumZ - L.tubeLen * 0.36);
            animGroup.add(rv);
        }
        tubeGeo.dispose(); capGeo.dispose(); ventGeo.dispose(); ventCavGeo.dispose(); ventLipGeo.dispose();

        const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubeSpanX * 1.75, L.rTube * 1.58, L.tubeLen * 0.88, 0.010 * S, 1, 2.6));
        const bridgeMesh = markNamedPart(makeMesh('whistle_center_bridge', bridgeGeo, matRubber));
        bridgeMesh.position.set(0, L.rTube * 1.04, L.drumZ);
        animGroup.add(bridgeMesh);
        bridgeGeo.dispose();

        const plaqueHost = makeMesh('whistle_top_plaque', makeRoundedBox(L.tubeSpanX * 1.25, 0.014 * S, L.tubeLen * 0.44, 0.004 * S, 1, 2.8), matMetal);
        plaqueHost.position.set(0, L.rTube * 1.84, L.drumZ - L.tubeLen * 0.14);
        animGroup.add(plaqueHost);

        mountSurfaceDecal('whistle_sos_plate', plaqueHost, matTopPlate, [L.tubeSpanX * 1.08, L.tubeLen * 0.36], {
            face: '+y',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }

    const mouthBaseY = chamberStyle === 'pea_drum' ? L.mouthY : L.rTube * 1.08;
    const mouthBaseZ = chamberStyle === 'pea_drum' ? L.mouthZ : (L.drumZ + L.tubeLen * 0.5 + L.mouthLen * 0.36);

    const mouthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW, L.mouthH, L.mouthLen, 0.014 * S, 2, 2.35, 0.90));
    const mouthMesh = markNamedPart(makeMesh('whistle_mouthpiece', mouthGeo, matBody));
    mouthMesh.position.set(0, mouthBaseY, mouthBaseZ);
    animGroup.add(mouthMesh);
    mouthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW + 0.018 * S, L.mouthH + 0.018 * S, 0.036 * S, 0.008 * S, 1, 2.6));
    const collarMesh = markNamedPart(makeMesh('whistle_bumper_collar', collarGeo, matRubber));
    collarMesh.position.set(0, mouthBaseY, mouthBaseZ - L.mouthLen * 0.42);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const biteGeo = makeRoundedBox(L.mouthW + 0.010 * S, L.mouthH + 0.010 * S, L.mouthLen * 0.46, 0.010 * S, 2, 2.4);
    const biteMesh = markNamedPart(makeMesh('whistle_bite_guard', biteGeo, matRubber));
    biteMesh.position.set(0, mouthBaseY, mouthBaseZ + L.mouthLen * 0.24);
    animGroup.add(biteMesh);
    biteGeo.dispose();

    const ribGeo = makeRoundedBox(L.mouthW + 0.016 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.5);
    for (let gi = 0; gi < 3; gi++) {
        const rib = makeMesh(`whistle_grip_rib_${gi + 1}`, ribGeo, matMetal);
        rib.position.set(0, mouthBaseY + L.mouthH * 0.5 + 0.004 * S, mouthBaseZ + L.mouthLen * (0.10 + gi * 0.12));
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const airwayGeo = makeRecessedPanel(L.mouthW * 0.72, L.mouthH * 0.54, 0.022 * S, 0.009 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
    const airwayMesh = markNamedPart(makeMesh('whistle_airway_recess', airwayGeo, matRubber));
    airwayMesh.position.set(0, mouthBaseY, mouthBaseZ + L.mouthLen * 0.5 + 0.002 * S);
    animGroup.add(airwayMesh);
    airwayGeo.dispose();

    const airwayBack = makeMesh('whistle_airway_dark', makeRoundedBox(L.mouthW * 0.52, L.mouthH * 0.34, 0.008 * S, 0.002 * S, 1, 2.4), matCavity);
    airwayBack.position.set(0, mouthBaseY, mouthBaseZ + L.mouthLen * 0.5 + 0.003 * S);
    animGroup.add(airwayBack);

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.028 * S, -0.022 * S], [0.026 * S, -0.028 * S], [0.026 * S, 0.028 * S], [-0.028 * S, 0.022 * S]
    ], 0.032 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const lugMesh = markNamedPart(makeMesh('whistle_rear_lug', lugGeo, matMetal));
    lugMesh.position.set(0, L.lugY, L.lugZ);
    animGroup.add(lugMesh);
    lugGeo.dispose();

    const lugPin = makeMesh('whistle_lug_pin', rivetGeo, matRubber);
    lugPin.position.set(0, L.lugY, L.lugZ - 0.012 * S);
    animGroup.add(lugPin);

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0065 * S, 8, 18);
    const keyRing = markNamedPart(makeMesh('whistle_keyring', ringGeo, matMetal));
    keyRing.rotation.x = Math.PI * 0.42;
    keyRing.position.set(0, L.lugY - 0.006 * S, L.lugZ - L.rRing * 1.12);
    animGroup.add(keyRing);
    ringGeo.dispose();

    if (hasLanyardClip) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.038 * S, 0.006 * S, 1, 2.6));
        const claspMesh = makeMesh('whistle_lanyard_clasp', claspGeo, matRubber);
        claspMesh.position.set(0, L.lugY - 0.012 * S, L.lugZ - L.rRing * 1.98);
        animGroup.add(claspMesh);
        claspGeo.dispose();

        const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, [0, L.lugY - 0.012 * S, L.lugZ - L.rRing * 2.18], {
            role: 'cloth_chain',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-18, 24], y: [-35, 35], z: [-22, 22] }
        }));

        const floorLocalY = -(L.lugY - 0.012 * S) + L.rCord * 1.05;
        const cordPts = [
            [0, 0, 0],
            [0.018 * S, floorLocalY * 0.48, -0.055 * S],
            [0.068 * S, floorLocalY, -0.105 * S],
            [0.125 * S, floorLocalY, -0.088 * S],
            [0.145 * S, floorLocalY, -0.028 * S]
        ];
        const cordRig = makeSkinnedTube('whistle_paracord_lanyard', cordPts, [L.rCord, L.rCord, L.rCord * 0.96, L.rCord * 0.96, L.rCord * 0.92], matCord, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            tubularSeg: 18,
            radialSeg: 8
        });

        const toggleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S], [0.020 * S, -0.016 * S], [0.024 * S, 0], [0.020 * S, 0.016 * S], [0, 0.018 * S]
        ], 12));
        const toggleMesh = markNamedPart(makeMesh('whistle_cord_toggle', toggleGeo, matRubber));
        toggleMesh.position.set(0, 0, 0);
        toggleMesh.rotation.x = Math.PI * 0.5;
        cordRig.bones[1].add(toggleMesh);
        toggleGeo.dispose();

        const toggleBtn = makeMesh('whistle_toggle_button', makeRoundedBox(0.016 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
        toggleBtn.position.set(0, 0.014 * S, 0);
        cordRig.bones[1].add(toggleBtn);

        const agletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCord * 1.45, 0], [L.rCord * 1.35, 0.032 * S], [0, 0.036 * S]
        ], 10));
        const agletMesh = makeMesh('whistle_cord_aglet', agletGeo, matMetal);
        agletMesh.position.set(...cordRig.tipLocalPos);
        agletMesh.rotation.x = Math.PI * 0.5;
        cordRig.tipBone.add(agletMesh);
        agletGeo.dispose();
    }

    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.drumCy, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_emitter', animGroup, [0, chamberStyle === 'pea_drum' ? (L.ventY + 0.012 * S) : (L.rTube * 2.06), L.ventZ], [-Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail']
    });
    addAutoCollider(animGroup, { name: 'col_whistle_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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