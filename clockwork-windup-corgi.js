// Asset: clockwork_windup_corgi | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl chibi Pembroke Corgi clockwork automaton with dorsal wind-up key, flank escapement gears, tension gauge, and synced facial morphs.

export const meta = {
    id: 'clockwork_windup_corgi',
    name: 'Clockwork Wind-Up Corgi Companion',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs', 'windup_key'],
    sceneTags: ['pet', 'corgi', 'clockwork', 'steampunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pembroke_brass', options: ['pembroke_brass', 'tricolor_copper', 'porcelain_clockwork'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.32, step: 0.02 },
        gearKit: { type: 'select', group: 'structure', default: 'full_escapement', options: ['classic_key', 'full_escapement', 'goggled_automaton'] },
        hasCollarMedallion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clockwork Corgi',
            values: { colorway: 'pembroke_brass', accentColor: '', bodyLength: 0.28, gearKit: 'full_escapement', hasCollarMedallion: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Wind-Up',
            values: { colorway: 'pembroke_brass', accentColor: '', bodyLength: 0.24, gearKit: 'classic_key', hasCollarMedallion: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master Automaton',
            values: { colorway: 'tricolor_copper', accentColor: '', bodyLength: 0.32, gearKit: 'goggled_automaton', hasCollarMedallion: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Aether Nightwatch',
            values: { colorway: 'porcelain_clockwork', accentColor: '#00E5FF', bodyLength: 0.28, gearKit: 'goggled_automaton', hasCollarMedallion: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Porcelain Classic',
            values: { colorway: 'porcelain_clockwork', accentColor: '#FF9E2C', bodyLength: 0.30, gearKit: 'classic_key', hasCollarMedallion: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['steampunk_pet_bed', 'brass_kibble_dispenser', 'clockwork_mouse_toy', 'victorian_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pembroke_brass', 'tricolor_copper', 'porcelain_clockwork'], 'pembroke_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.32, 0.28);
    const gearKit = pick(options.gearKit, ['classic_key', 'full_escapement', 'goggled_automaton'], 'full_escapement');
    const hasCollarMedallion = options.hasCollarMedallion !== undefined ? Boolean(options.hasCollarMedallion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, gearKit, hasCollarMedallion, nightMode, scale: S });

    const PALETTES = {
        pembroke_brass: {
            coat: '#D98643', saddle: '#B8662E', belly: '#FFF6E5', earInner: '#F4B6A8',
            collar: '#8B2E36', strap: '#5A3A22', brass: '#D4A24C', copper: '#B86E48',
            iron: '#3A414A', glow: '#FF9E2C'
        },
        tricolor_copper: {
            coat: '#3B3F4A', saddle: '#C8763C', belly: '#F7EFE2', earInner: '#E4A096',
            collar: '#2F5FA8', strap: '#4E311E', brass: '#D89E4A', copper: '#C76D45',
            iron: '#2E333B', glow: '#FF9E2C'
        },
        porcelain_clockwork: {
            coat: '#EEF3F7', saddle: '#B8C4D0', belly: '#FFFFFF', earInner: '#F4C2C2',
            collar: '#2F6FD6', strap: '#4A3828', brass: '#DFB256', copper: '#C27A54',
            iron: '#444C58', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pembroke_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.21 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.096 * S,
        chestRy: 0.092 * S,
        legLen: 0.098 * S,
        hipY: 0.138 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        pawH: 0.030 * S,
        hasEscapement: gearKit === 'full_escapement' || gearKit === 'goggled_automaton',
        hasGoggles: gearKit === 'goggled_automaton'
    });

    const matCoat = makeMat('mat_corgi_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matSaddle = makeMat('mat_corgi_saddle', 'organic_skin', {
        color: pal.saddle, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_corgi_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEarInner = makeMat('mat_corgi_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.52, metalness: 0.0
    });
    const matBlush = makeMat('mat_corgi_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTongue = makeMat('mat_corgi_tongue', 'organic_skin', {
        color: '#F27D84', roughness: 0.36, metalness: 0.02
    });
    const matCollar = makeMat('mat_corgi_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matStrap = makeMat('mat_corgi_strap', 'wood_natural', {
        color: pal.strap, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_corgi_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCopper = makeMat('mat_corgi_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.29, metalness: 0.54, hdrMetalness: 0.84
    });
    const matIron = makeMat('mat_corgi_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.78
    });
    const matEye = makeMat('mat_corgi_eye', 'glass_clear', {
        color: '#1A1D24', roughness: 0.07, metalness: 0.10
    });
    const matGlass = makeMat('mat_corgi_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matCatchlight = makeMat('mat_corgi_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matAether = makeMat('mat_corgi_aether', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('decal_corgi_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F7EFE0';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = w * 0.035;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r0 = rad * (i % 3 === 0 ? 0.68 : 0.78);
            const r1 = rad * 0.90;
            ctx.strokeStyle = i >= 9 ? '#C93B4B' : '#2E333B';
            ctx.lineWidth = i % 3 === 0 ? w * 0.03 : w * 0.016;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.56, cy - rad * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4A3623';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('WIND', cx, cy + rad * 0.52, w * 0.52);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_corgi_serial', (ctx, w, h) => {
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = h * 0.09;
        ctx.strokeRect(h * 0.08, h * 0.08, w - h * 0.16, h - h * 0.16);
        ctx.fillStyle = '#2A211A';
        ctx.font = `bold ${Math.round(h * 0.36)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO.04', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pembroke_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_corgi_coat) matByName.mat_corgi_coat.color.set(p.coat);
        if (matByName.mat_corgi_saddle) matByName.mat_corgi_saddle.color.set(p.saddle);
        if (matByName.mat_corgi_belly) matByName.mat_corgi_belly.color.set(p.belly);
        if (matByName.mat_corgi_ear_inner) matByName.mat_corgi_ear_inner.color.set(p.earInner);
        if (matByName.mat_corgi_collar) matByName.mat_corgi_collar.color.set(p.collar);
        if (matByName.mat_corgi_strap) matByName.mat_corgi_strap.color.set(p.strap);
        if (matByName.mat_corgi_brass) matByName.mat_corgi_brass.color.set(p.brass);
        if (matByName.mat_corgi_copper) matByName.mat_corgi_copper.color.set(p.copper);
        if (matByName.mat_corgi_iron) matByName.mat_corgi_iron.color.set(p.iron);
        if (matByName.mat_corgi_aether) {
            matByName.mat_corgi_aether.color.set(g);
            setDayEmissive(matByName.mat_corgi_aether, g, 0.20);
            setNightEmissive(matByName.mat_corgi_aether, g, 1.45);
        }
        if (matByName.decal_corgi_gauge) {
            setNightEmissive(matByName.decal_corgi_gauge, g, 0.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.013 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('corgi_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.68, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('corgi_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestRuffGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.18, scaleY: 0.96, scaleZ: 0.72 });
    const chestRuff = makeMesh('corgi_chest_ruff', chestRuffGeo, matBelly);
    chestRuff.position.set(0, sFront.cy - 0.008 * S, L.halfL * 0.74);
    bodyPivot.add(chestRuff);
    chestRuffGeo.dispose();

    const saddlePatchGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.58, L.halfL * 0.42, {
        segZ: 10, segA: 12, spanAngleDeg: 118, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('corgi_dorsal_marking', saddlePatchGeo, matSaddle));
    saddlePatchGeo.dispose();

    const spinePts = [];
    for (let i = 0; i <= 6; i++) {
        const z = -L.halfL * 0.56 + (i / 6) * (L.halfL * 0.98);
        const sl = torsoSpec.evalAtZ(z);
        spinePts.push([0, sl.topY + 0.002 * S, z]);
    }
    const spineTrimGeo = makeTaperedTube(spinePts, 0.0055 * S, 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    bodyPivot.add(makeMesh('brass_spine_seam', spineTrimGeo, matBrass));
    spineTrimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 6, 6);
    for (let i = 0; i < 4; i++) {
        const z = -L.halfL * 0.44 + (i / 3) * (L.halfL * 0.76);
        const sl = torsoSpec.evalAtZ(z);
        const rv = makeMesh(`brass_spine_rivet_${i}`, rivetGeo, matCopper, false);
        rv.position.set(0, sl.topY + 0.005 * S, z);
        bodyPivot.add(rv);
    }

    const plaqueGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.008 * S, 0.003 * S, 2, 2.2);
    const rumpPlaque = makeMesh('corgi_rump_plaque', plaqueGeo, matBrass);
    rumpPlaque.position.set(0, sRear.cy - 0.022 * S, -L.halfL * 0.92);
    bodyPivot.add(rumpPlaque);
    plaqueGeo.dispose();
    mountSurfaceDecal('corgi_rump_serial', rumpPlaque, matPlaqueDecal, [0.036 * S, 0.017 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const windupPivot = markNamedPart(makeBonePivot('windup_key_pivot', bodyPivot, [0, sMid.topY - 0.004 * S, -0.02 * S], {
        role: 'windup_key', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 18, spinAxis: 'y' }
    }));

    const socketGeo = makeLatheProfile([
        [0, -0.014 * S], [0.026 * S, -0.014 * S], [0.028 * S, 0.004 * S],
        [0.020 * S, 0.010 * S], [0.014 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const socketBase = makeMesh('windup_socket_flange', socketGeo, matCopper);
    socketBase.position.set(0, sMid.topY - 0.004 * S, -0.02 * S);
    bodyPivot.add(socketBase);
    socketGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, -0.008 * S], [0.009 * S, -0.008 * S], [0.009 * S, 0.046 * S],
        [0.013 * S, 0.050 * S], [0.011 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    windupPivot.add(makeMesh('windup_key_shaft', shaftGeo, matBrass));
    shaftGeo.dispose();

    const keyOuter = [
        [-0.010 * S, 0.050 * S], [-0.044 * S, 0.054 * S], [-0.062 * S, 0.072 * S],
        [-0.060 * S, 0.104 * S], [-0.036 * S, 0.118 * S], [-0.010 * S, 0.106 * S],
        [0, 0.096 * S], [0.010 * S, 0.106 * S], [0.036 * S, 0.118 * S],
        [0.060 * S, 0.104 * S], [0.062 * S, 0.072 * S], [0.044 * S, 0.054 * S],
        [0.010 * S, 0.050 * S]
    ];
    const holeL = [];
    const holeR = [];
    const rKeyHole = 0.014 * S;
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        holeL.push([-0.034 * S + Math.cos(a) * rKeyHole, 0.084 * S + Math.sin(a) * rKeyHole]);
        holeR.push([0.034 * S + Math.cos(a) * rKeyHole, 0.084 * S + Math.sin(a) * rKeyHole]);
    }
    const keyBowGeo = makeBeveledExtrude(keyOuter, 0.011 * S, 0.003 * S, {
        axis: 'z', cornerRadius: 0.006 * S, holes: [holeL, holeR]
    });
    windupPivot.add(markNamedPart(makeMesh('windup_key_bow', keyBowGeo, matBrass)));
    keyBowGeo.dispose();

    const keyCapGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const keyHub = makeMesh('windup_key_hub', keyCapGeo, matCopper);
    keyHub.position.set(0, 0.076 * S, 0);
    windupPivot.add(keyHub);
    keyCapGeo.dispose();

    if (L.hasEscapement) {
        const rPorthole = 0.044 * S;
        const bezelGeo = makeLatheProfile([
            [0, -0.014 * S], [rPorthole, -0.014 * S], [rPorthole, 0.006 * S],
            [rPorthole * 0.82, 0.009 * S], [rPorthole * 0.78, 0.001 * S], [0, 0.001 * S]
        ], 18);
        const portFrame = makeMesh('flank_escapement_bezel', bezelGeo, matBrass);
        portFrame.rotation.z = -Math.PI * 0.5;
        portFrame.position.set(sMid.rx - 0.002 * S, sMid.cy + 0.004 * S, -0.008 * S);
        bodyPivot.add(portFrame);

        const backPlateGeo = makeLatheProfile([
            [0, 0], [rPorthole * 0.76, 0], [rPorthole * 0.76, 0.004 * S], [0, 0.004 * S]
        ], 14);
        const backPlate = makeMesh('flank_escapement_back', backPlateGeo, matIron);
        backPlate.rotation.z = -Math.PI * 0.5;
        backPlate.position.set(sMid.rx - 0.001 * S, sMid.cy + 0.004 * S, -0.008 * S);
        bodyPivot.add(backPlate);
        backPlateGeo.dispose();

        const cogAGeo = makeBeveledExtrude(makeCogPoints(10, 0.022 * S, 0.016 * S, 0.48), 0.005 * S, 0.0012 * S, { axis: 'x' });
        const cogA = makeMesh('flank_cog_primary', cogAGeo, matBrass);
        cogA.position.set(sMid.rx + 0.004 * S, sMid.cy + 0.010 * S, -0.016 * S);
        bodyPivot.add(cogA);
        cogAGeo.dispose();

        const cogBGeo = makeBeveledExtrude(makeCogPoints(8, 0.016 * S, 0.011 * S, 0.48), 0.005 * S, 0.0012 * S, { axis: 'x' });
        const cogB = makeMesh('flank_cog_secondary', cogBGeo, matCopper);
        cogB.position.set(sMid.rx + 0.005 * S, sMid.cy - 0.006 * S, 0.010 * S);
        bodyPivot.add(cogB);
        cogBGeo.dispose();

        const jewelGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        const jewel = makeMesh('flank_cog_jewel', jewelGeo, matAether, false);
        jewel.position.set(sMid.rx + 0.008 * S, sMid.cy + 0.010 * S, -0.016 * S);
        bodyPivot.add(jewel);
        jewelGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(rPorthole * 0.78, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
        const lens = makeMesh('flank_escapement_glass', lensGeo, matGlass, false);
        lens.rotation.z = -Math.PI * 0.5;
        lens.position.set(sMid.rx + 0.002 * S, sMid.cy + 0.004 * S, -0.008 * S);
        bodyPivot.add(lens);
        lensGeo.dispose();

        const rGauge = 0.036 * S;
        const gaugeGeo = makeLatheProfile([
            [0, -0.012 * S], [rGauge, -0.012 * S], [rGauge, 0.008 * S],
            [rGauge * 0.88, 0.010 * S], [0, 0.010 * S]
        ], 16);
        const gaugeBody = makeMesh('flank_tension_gauge', gaugeGeo, matBrass);
        gaugeBody.rotation.z = Math.PI * 0.5;
        gaugeBody.position.set(-sMid.rx + 0.002 * S, sMid.cy + 0.006 * S, -0.010 * S);
        bodyPivot.add(gaugeBody);
        gaugeGeo.dispose();
        bezelGeo.dispose();

        mountSurfaceDecal('flank_gauge_dial', gaugeBody, matGaugeDecal, [rGauge * 1.56, rGauge * 1.56], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const cinchPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const pt = torsoSpec.evalSurfaceAt(0.016 * S, a, 0.005 * S);
            cinchPts.push(pt);
        }
        const cinchGeo = makeTaperedTube(cinchPts, 0.012 * S, 20, 8, { closed: true, profile: 'strap', aspect: 0.45 });
        bodyPivot.add(makeMesh('harness_cinch_strap', cinchGeo, matStrap));
        cinchGeo.dispose();

        const buckleGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.022 * S, 0.003 * S, 2, 2.2);
        const topBuckle = makeMesh('harness_top_buckle', buckleGeo, matBrass);
        topBuckle.position.set(0, sMid.topY + 0.007 * S, 0.016 * S);
        bodyPivot.add(topBuckle);
        buckleGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.030 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.11, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('corgi_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`corgi_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`corgi_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`corgi_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.45 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const br = makeMesh(`corgi_brow_${side}`, browGeo, matBelly, false);
        br.userData.aoOccluder = false;
        snapToSurface(br, headMesh, { parent: headPivot, azimuthDeg: sgn * 23, elevationDeg: 14, normalOffset: -0.002 * S });
        browMeshes[side] = br;
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.78 });
    const noseMesh = makeMesh('corgi_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.88, scaleZ: 0.80 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`corgi_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`corgi_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.36], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 30] }
    });
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.95, scaleY: 0.48, scaleZ: 1.25 });
    const tongueMesh = makeMesh('corgi_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.004 * S, 0.014 * S);
    tongueMesh.rotation.x = 0.25;
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' }
        ]
    });

    const earOuterGeo = makeBeveledExtrude(
        [[-0.042 * S, 0], [0.042 * S, 0], [0.022 * S, 0.095 * S], [0, 0.112 * S], [-0.022 * S, 0.095 * S]],
        0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.024 * S, 0.014 * S], [0.024 * S, 0.014 * S], [0, 0.084 * S]],
        0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.008 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.068 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-28, 28] }
        });
        const tiltZ = side === 'l' ? 0.42 : -0.24;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`corgi_ear_${side}`, earOuterGeo, matCoat);
        earMesh.position.set(0, -0.016 * S, 0);
        const earIn = makeMesh(`corgi_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earIn.position.set(0, -0.012 * S, 0.011 * S);
        earOff.add(earMesh, earIn);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (L.hasGoggles) {
        const strapPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            strapPts.push([
                Math.sin(a) * (L.craniumW * 0.505),
                0.044 * S - Math.cos(a) * 0.008 * S,
                Math.cos(a) * (L.headLen * 0.485)
            ]);
        }
        const gogStrapGeo = makeTaperedTube(strapPts, 0.010 * S, 20, 6, { closed: true, profile: 'strap', aspect: 0.45 });
        headPivot.add(makeMesh('goggles_head_strap', gogStrapGeo, matStrap));
        gogStrapGeo.dispose();

        const rGog = 0.028 * S;
        const barrelGeo = makeLatheProfile([
            [0, -0.012 * S], [rGog, -0.012 * S], [rGog * 1.06, 0.010 * S],
            [rGog * 0.86, 0.014 * S], [rGog * 0.82, 0.002 * S], [0, 0.002 * S]
        ], 14);
        const gogLensGeo = new THREE.SphereGeometry(rGog * 0.82, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bMesh = makeMesh(`goggle_barrel_${side}`, barrelGeo, matBrass);
            bMesh.rotation.set(Math.PI * 0.42, sgn * 0.24, 0);
            bMesh.position.set(sgn * 0.036 * S, 0.052 * S, L.headLen * 0.45);
            headPivot.add(bMesh);

            const lMesh = makeMesh(`goggle_lens_${side}`, gogLensGeo, matAether, false);
            lMesh.rotation.set(Math.PI * 0.42, sgn * 0.24, 0);
            lMesh.position.set(sgn * 0.036 * S, 0.052 * S, L.headLen * 0.45 + 0.006 * S);
            headPivot.add(lMesh);
        }
        barrelGeo.dispose();
        gogLensGeo.dispose();

        const bridgeGeo = makeRoundedBox(0.022 * S, 0.008 * S, 0.010 * S, 0.003 * S, 2, 2.2);
        const bridge = makeMesh('goggle_nose_bridge', bridgeGeo, matCopper);
        bridge.position.set(0, 0.052 * S, L.headLen * 0.47);
        headPivot.add(bridge);
        bridgeGeo.dispose();
    }

    if (hasCollarMedallion) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.084 * S,
                0.038 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.65 + Math.cos(a) * 0.074 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap', aspect: 0.55 });
        bodyPivot.add(makeMesh('corgi_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const medFrameGeo = makeLatheProfile([
            [0, -0.006 * S], [0.021 * S, -0.006 * S], [0.023 * S, 0.004 * S],
            [0.016 * S, 0.007 * S], [0, 0.007 * S]
        ], 14);
        const medFrame = makeMesh('corgi_medallion_frame', medFrameGeo, matBrass);
        medFrame.rotation.x = Math.PI * 0.5;
        medFrame.position.set(0.015 * S, 0.004 * S, L.halfL * 0.65 + 0.080 * S);
        bodyPivot.add(medFrame);
        medFrameGeo.dispose();

        const medCoreGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
        medCoreGeo.scale(1, 1, 0.55);
        const medCore = makeMesh('corgi_medallion_core', medCoreGeo, matAether, false);
        medCore.position.set(0.015 * S, 0.004 * S, L.halfL * 0.65 + 0.086 * S);
        bodyPivot.add(medCore);
        medCoreGeo.dispose();

        const clBuckleGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.009 * S, 0.003 * S, 2, 2.2);
        const clBuckle = makeMesh('corgi_collar_buckle', clBuckleGeo, matCopper);
        clBuckle.position.set(-0.072 * S, 0.026 * S, L.halfL * 0.65 + 0.044 * S);
        clBuckle.rotation.y = -0.85;
        bodyPivot.add(clBuckle);
        clBuckleGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, L.pawH, 0.064 * S, 0.013 * S, 2, 2.25);
    const cuffGeo = makeLatheProfile([
        [0, -0.006 * S], [0.029 * S, -0.006 * S], [0.030 * S, 0.006 * S], [0, 0.006 * S]
    ], 12);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - (L.pawH * 0.78));
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.034 * S, rJoint: 0.028 * S, rEnd: 0.025 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const cuff = makeMesh(`corgi_ankle_band_${prefix}${side}`, cuffGeo, matBrass);
            cuff.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.012 * S, leg.endLocalPos[2]);
            leg.lowerBone.add(cuff);

            const paw = makeMesh(`corgi_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();
    cuffGeo.dispose();
    rivetGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.026 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'corgi_tail',
        [[0, 0, 0.015 * S], [0, 0.024 * S, -0.026 * S], [0, 0.044 * S, -0.046 * S]],
        [0.028 * S, 0.034 * S, 0.022 * S],
        matBelly,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-40, 40] }
        });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.026 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_corgi_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}