// Asset: clockwork_mechanical_horse | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi steampunk automaton steed with exposed flank gear trains,
// asymmetric wind-up key & pressure gauge, conformed saddle/barding, and quadruped rig.

export const meta = {
    id: 'clockwork_mechanical_horse',
    name: 'Clockwork Mechanical Horse',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'clockwork_mechanism'],
    sceneTags: ['mount', 'horse', 'clockwork', 'steampunk', 'mechanical', 'automaton', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_atelier', options: ['brass_atelier', 'cobalt_chronometer', 'obsidian_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.34, max: 1.66, step: 0.04 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brass Atelier Steed', values: { colorway: 'brass_atelier', accentColor: '', bodyLength: 1.50, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Clockwork Frame', values: { colorway: 'brass_atelier', accentColor: '', bodyLength: 1.34, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Steam Charger', values: { colorway: 'cobalt_chronometer', accentColor: '', bodyLength: 1.66, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Aether Night Automaton', values: { colorway: 'obsidian_foundry', accentColor: '#00E5FF', bodyLength: 1.54, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Expedition Courier', values: { colorway: 'cobalt_chronometer', accentColor: '#FF9E2C', bodyLength: 1.58, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steampunk_clockwork_rider', 'brass_aether_lance', 'victorian_clockwork_stable', 'brass_gear_toolbox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_atelier', 'cobalt_chronometer', 'obsidian_foundry'], 'brass_atelier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.34, 1.66, 1.50);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, armorTier, nightMode, scale: S });

    const PALETTES = {
        brass_atelier: {
            chassis: '#8A5A32', brass: '#D4A24C', iron: '#3A414A', copper: '#B86B43',
            leather: '#5A3A22', canvas: '#D8C7A8', core: '#FF9E2C'
        },
        cobalt_chronometer: {
            chassis: '#2F5E9E', brass: '#E2B659', iron: '#343B46', copper: '#C4774B',
            leather: '#523421', canvas: '#E5DEC9', core: '#00E5FF'
        },
        obsidian_foundry: {
            chassis: '#2E333D', brass: '#C69546', iron: '#22262E', copper: '#9F5C3B',
            leather: '#3E2A20', canvas: '#B6AA96', core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_atelier;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.305 * S,
        chestRy: 0.345 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.02 * S,
        headLen: 0.49 * S,
        headPitch: 0.84,
        neckH: 0.56 * S,
        neckFwd: 0.36 * S,
        rGear: 0.145 * S,
        rPinion: 0.072 * S,
        rDial: 0.072 * S,
        rKeyShaft: 0.024 * S
    });

    const matChassis = makeMat('mat_chassis_plate', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matIron = makeMat('mat_dark_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.52, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matCopper = makeMat('mat_copper_pipe', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matLeather = makeMat('mat_saddle_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCanvas = makeMat('mat_bedroll_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: '#9EE4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matCore = makeMat('mat_aether_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#F6EBD2';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4A1E';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();

        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.76, -0.35, 0.75);
        ctx.stroke();

        ctx.strokeStyle = '#2B2620';
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            const r0 = rad * (i % 2 === 0 ? 0.62 : 0.70);
            ctx.lineWidth = i % 2 === 0 ? w * 0.024 : w * 0.014;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
            ctx.stroke();
        }

        ctx.fillStyle = '#2B2620';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAR', cx, cy + rad * 0.42, rad * 0.9);

        ctx.strokeStyle = '#B8292F';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.14, cy + rad * 0.08);
        ctx.lineTo(cx + rad * 0.54, cy - rad * 0.34);
        ctx.stroke();

        ctx.fillStyle = '#3A3228';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.08, dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.08, nightEmissive: '#FFD080', nightEmissiveIntensity: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_atelier;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_chassis_plate) matByName.mat_chassis_plate.color.set(p.chassis);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_copper_pipe) matByName.mat_copper_pipe.color.set(p.copper);
        if (matByName.mat_saddle_leather) matByName.mat_saddle_leather.color.set(p.leather);
        if (matByName.mat_bedroll_canvas) matByName.mat_bedroll_canvas.color.set(p.canvas);
        if (matByName.mat_aether_core) {
            matByName.mat_aether_core.color.set(cHex);
            setDayEmissive(matByName.mat_aether_core, cHex, 0.25);
            setNightEmissive(matByName.mat_aether_core, cHex, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.88, 0.95, 0.04 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.14,
        muscleProfile: { pectoralBulge: 0.12, haunchFlare: 0.10 }
    });
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    bodyPivot.add(markNamedPart(makeMesh('clockwork_torso', torsoSpec.makeTorsoGeo(), matChassis)));

    const bellyPlateGeo = makeCurvedPatch(sMid.rx * 1.38, L.len * 0.56, 0.022 * S, 1.8 / S, 0.28 / S, { segX: 6, segY: 3, oval: 0.35 });
    const bellyPlate = makeMesh('boiler_belly_plate', bellyPlateGeo, matBrass);
    bellyPlate.position.set(0, sMid.botY + 0.008 * S, L.saddleZ + 0.02 * S);
    bellyPlate.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPlate);
    bellyPlateGeo.dispose();

    const chestCoreRingGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.098 * S, 0.022 * S], [0.072 * S, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const chestCoreBezel = markNamedPart(makeMesh('chest_boiler_bezel', chestCoreRingGeo, matBrass));
    chestCoreBezel.position.set(0, sFront.cy - 0.05 * S, L.halfL * 0.88);
    chestCoreBezel.rotation.set(Math.PI * 0.52, 0, 0);
    bodyPivot.add(chestCoreBezel);
    chestCoreRingGeo.dispose();

    const chestCoreOrbGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0.004 * S], [0.054 * S, 0.032 * S], [0, 0.046 * S]
    ], 14);
    const chestCoreOrb = makeMesh('chest_boiler_core', chestCoreOrbGeo, matCore);
    chestCoreOrb.position.set(0, sFront.cy - 0.052 * S, L.halfL * 0.895);
    chestCoreOrb.rotation.set(Math.PI * 0.52, 0, 0);
    bodyPivot.add(chestCoreOrb);
    chestCoreOrbGeo.dispose();

    const bigCogPts = makeCogPoints(12, L.rGear, L.rGear * 0.77, 0.46);
    const smallCogPts = makeCogPoints(8, L.rPinion, L.rPinion * 0.74, 0.44);
    const bigCogGeo = makeBeveledExtrude(bigCogPts, 0.028 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
    const smallCogGeo = makeBeveledExtrude(smallCogPts, 0.024 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 });
    const gearHubGeo = makeLatheProfile([
        [0, -0.022 * S], [0.052 * S, -0.022 * S], [0.048 * S, 0.020 * S], [0.028 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const sGear = torsoSpec.evalAtZ(L.saddleZ - 0.04 * S);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, bodyPivot, [
            sgn * (sGear.rx + 0.002 * S), sGear.cy - 0.025 * S, L.saddleZ - 0.04 * S
        ], {
            role: 'clockwork_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: side === 'l' ? 14 : -14, spinAxis: 'x' }
        }));
        gearPivot.add(makeMesh(`flank_gear_${side}`, bigCogGeo, matBrass));
        const hub = makeMesh(`flank_gear_hub_${side}`, gearHubGeo, matCopper);
        hub.rotation.z = sgn * -Math.PI * 0.5;
        gearPivot.add(hub);

        const pinX = sgn * (sGear.rx - 0.004 * S);
        const pinY = sGear.cy + 0.075 * S;
        const pinZ = L.saddleZ + 0.145 * S;
        const pinMesh = makeMesh(`flank_pinion_${side}`, smallCogGeo, matIron);
        pinMesh.position.set(pinX, pinY, pinZ);
        bodyPivot.add(pinMesh);
    }
    bigCogGeo.dispose();
    smallCogGeo.dispose();
    gearHubGeo.dispose();

    const sKey = torsoSpec.evalAtZ(L.rearZ - 0.05 * S);
    const windupPivot = markNamedPart(mountPivotAtLocal('windup_key_pivot', bodyPivot, [
        sKey.rx - 0.006 * S, sKey.cy + 0.055 * S, L.rearZ - 0.05 * S
    ], {
        role: 'windup_key', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'x' }
    }));
    const keyShaftGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rKeyShaft * 1.35, -0.045 * S], [L.rKeyShaft * 1.15, 0.02 * S],
        [L.rKeyShaft * 0.92, 0.115 * S], [L.rKeyShaft * 1.25, 0.135 * S], [0, 0.135 * S]
    ], 12);
    const keyShaft = makeMesh('windup_key_shaft', keyShaftGeo, matBrass);
    keyShaft.rotation.z = -Math.PI * 0.5;
    windupPivot.add(keyShaft);
    keyShaftGeo.dispose();

    for (const bowSgn of [-1, 1]) {
        const bowPts = [
            [0.12 * S, 0, 0],
            [0.165 * S, bowSgn * 0.068 * S, 0.048 * S],
            [0.215 * S, bowSgn * 0.092 * S, 0],
            [0.165 * S, bowSgn * 0.068 * S, -0.048 * S],
            [0.12 * S, 0, 0]
        ];
        const bowGeo = makeTaperedTube(bowPts, 0.015 * S, 14, 8, { closed: true });
        windupPivot.add(makeMesh(`windup_key_bow_${bowSgn > 0 ? 'top' : 'bot'}`, bowGeo, matBrass));
        bowGeo.dispose();
    }

    const sGauge = torsoSpec.evalAtZ(L.frontZ - 0.08 * S);
    const gaugePodPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        gaugePodPts.push([Math.cos(a) * L.rDial, Math.sin(a) * L.rDial]);
    }
    const gaugePodGeo = makeBeveledExtrude(gaugePodPts, 0.065 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });
    const gaugePod = markNamedPart(makeMesh('pressure_gauge_pod', gaugePodGeo, matCopper));
    gaugePod.position.set(-(sGauge.rx - 0.002 * S), sGauge.cy + 0.035 * S, L.frontZ - 0.08 * S);
    bodyPivot.add(gaugePod);
    gaugePodGeo.dispose();
    mountSurfaceDecal('pressure_gauge_dial', gaugePod, matGaugeDecal, [L.rDial * 1.72, L.rDial * 1.72], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045
    });

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.215 * S,
        craniumH: 0.235 * S,
        snoutW: 0.118 * S,
        snoutH: 0.122 * S,
        snoutDrop: 0.036 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matChassis, {
        scale: S, name: 'clockwork_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.165 * S, rMid: 0.132 * S, rTip: 0.098 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const maneFinGeo = makeRoundedBox(0.034 * S, 0.092 * S, 0.072 * S, 0.010 * S, 2, 2.3, 0.68);
    for (const [idx, u] of [0.16, 0.34, 0.52, 0.70, 0.86].entries()) {
        const info = neckRes.evalNeckAt(u, 0.012 * S);
        const fin = makeMesh(`mane_plate_${idx + 1}`, maneFinGeo, idx % 2 === 0 ? matCopper : matBrass);
        fin.position.set(...info.localPos);
        fin.rotation.set(-0.32, 0, 0);
        info.bone.add(fin);
    }
    maneFinGeo.dispose();

    const throatLouvreGeo = makeRoundedBox(0.115 * S, 0.028 * S, 0.056 * S, 0.008 * S, 1, 2.3);
    for (const [idx, u] of [0.22, 0.48, 0.74].entries()) {
        const tInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const louvre = makeMesh(`throat_louvre_${idx + 1}`, throatLouvreGeo, matBrass);
        louvre.position.set(...tInfo.localPos);
        louvre.rotation.set(tInfo.rotX, 0, 0);
        tInfo.bone.add(louvre);
    }
    throatLouvreGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('clockwork_head', makeCreatureHeadLoft(headSpec), matChassis));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChassis, trim: matIron, horn: matBrass, nostril: matIron
    }, {
        faceHost: headOffset, archetypeRole: 'equine_horse',
        irisColor: coreHex, pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    const earGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0.012 * S], [0.028 * S, 0.075 * S], [0.012 * S, 0.132 * S], [0, 0.145 * S]
    ], 10, [0.75, 1.0, 1.15]);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.14, sgn * 36, -0.014 * S);
        const ear = makeMesh(`clockwork_ear_${side}`, earGeo, matBrass);
        ear.position.set(...earPt);
        ear.rotation.set(-L.headPitch * 0.78, sgn * 0.18, sgn * -0.16);
        headOffset.add(ear);

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 84, 0.004 * S);
        const rosetteGeo = makeLatheProfile([
            [0, -0.012 * S], [0.034 * S, -0.012 * S], [0.032 * S, 0.012 * S], [0, 0.016 * S]
        ], 10);
        const rosette = makeMesh(`cheek_rosette_${side}`, rosetteGeo, matCopper);
        rosette.position.set(...cheekPt);
        rosette.rotation.z = sgn * -Math.PI * 0.5;
        headOffset.add(rosette);
        rosetteGeo.dispose();
    }
    earGeo.dispose();

    const chamfronClearance = 0.012 * S;
    const chamfronThick = 0.014 * S;
    const chamfronCrest = 0.016 * S;
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.84, clearance: chamfronClearance,
            spanAngleDeg: 72, thickness: chamfronThick, crestHeight: chamfronCrest
        });
        headOffset.add(markNamedPart(makeMesh('clockwork_chamfron', chamfronGeo, matBrass)));
    }

    const lampNormalOff = armorTier >= 2 ? (chamfronClearance + chamfronThick + chamfronCrest + 0.006 * S) : 0.008 * S;
    const lampPt = evalCreatureHeadPoint(headSpec, 0.34, 0, lampNormalOff);
    const lampHousingGeo = makeLatheProfile([
        [0, -0.022 * S], [0.042 * S, -0.022 * S], [0.045 * S, 0.016 * S], [0.036 * S, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const browLamp = markNamedPart(makeMesh('brow_headlamp_bezel', lampHousingGeo, matCopper));
    browLamp.position.set(...lampPt);
    browLamp.rotation.set(0.32, 0, 0);
    headOffset.add(browLamp);
    lampHousingGeo.dispose();

    const lampCoreGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0.004 * S], [0.024 * S, 0.024 * S], [0, 0.030 * S]
    ], 12);
    const lampCore = makeMesh('brow_headlamp_core', lampCoreGeo, matCore);
    lampCore.position.set(lampPt[0], lampPt[1] + 0.006 * S, lampPt[2] + 0.004 * S);
    lampCore.rotation.set(0.32, 0, 0);
    headOffset.add(lampCore);
    lampCoreGeo.dispose();

    const lampLensGeo = makeLatheProfile([
        [0, 0.018 * S], [0.033 * S, 0.018 * S], [0.028 * S, 0.036 * S], [0, 0.042 * S]
    ], 12);
    const lampLens = makeMesh('brow_headlamp_lens', lampLensGeo, matGlass);
    lampLens.position.set(...lampPt);
    lampLens.rotation.set(0.32, 0, 0);
    headOffset.add(lampLens);
    lampLensGeo.dispose();

    const deg = Math.PI / 180;
    const jointCapGeo = makeLatheProfile([
        [0, -0.048 * S], [0.052 * S, -0.048 * S], [0.054 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -10 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matChassis, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.112 * S, rJoint: 0.074 * S, rEnd: 0.056 * S,
                profile: 'anatomical_leg', isLeg: true, chubbyFlare: 0.18,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const jCap = makeMesh(`joint_bolt_${prefix}${side}`, jointCapGeo, matBrass);
            jCap.rotation.z = Math.PI * 0.5;
            leg.lowerBone.add(jCap);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.80,
                    clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`greave_${prefix}${side}`, greaveGeo, matBrass));
                greaveGeo.dispose();
            }

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matIron, claw: matBrass, trim: matCopper
            }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }
    jointCapGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCopper, {
        scale: S, style: 'terrestrial', name: 'clockwork_tail',
        points: [[0, 0, 0], [0, -0.18 * S, -0.16 * S], [0, -0.46 * S, -0.22 * S]],
        radii: [0.044 * S, 0.062 * S, 0.024 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailFinGeo = makeRoundedBox(0.036 * S, 0.125 * S, 0.056 * S, 0.012 * S, 2, 2.4, 0.58);
    const tailFin = makeMesh('tail_brass_finial', tailFinGeo, matBrass);
    tailFin.position.set(0, -0.05 * S, 0);
    tailRes.tipBone.add(tailFin);
    tailFinGeo.dispose();

    if (armorTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.22 * S, {
            thickness: 0.024 * S, clearance: 0.008 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('clockwork_saddle', saddlePadGeo, matLeather)));

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.19 * S, 0, 0.026 * S);
        const pommelGeo = makeRoundedBox(0.24 * S, 0.088 * S, 0.064 * S, 0.022 * S, 2, 2.3);
        const pommel = makeMesh('saddle_pommel', pommelGeo, matBrass);
        pommel.position.set(pommelPt[0], pommelPt[1] + 0.02 * S, pommelPt[2]);
        pommel.rotation.x = 0.22;
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.21 * S, 0, 0.028 * S);
        const cantleGeo = makeRoundedBox(0.28 * S, 0.105 * S, 0.068 * S, 0.024 * S, 2, 2.3);
        const cantle = makeMesh('saddle_cantle', cantleGeo, matBrass);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.028 * S, cantlePt[2]);
        cantle.rotation.x = -0.26;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        buildSaddleBedroll('clockwork_bedroll_r', torsoSpec, {
            cloth: matCanvas, strap: matLeather, buckle: matBrass
        }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const p0 = torsoSpec.evalSurfaceAt(L.frontZ - 0.04 * S, sgn * 1.95, 0.010 * S);
            const p1 = torsoSpec.evalSurfaceAt(L.saddleZ - 0.06 * S, sgn * 2.05, 0.024 * S);
            const p2 = torsoSpec.evalSurfaceAt(L.rearZ + 0.04 * S, sgn * 1.85, 0.032 * S);
            const pipeGeo = makeTaperedTube([p0, p1, p2], [0.026 * S, 0.028 * S, 0.032 * S], 12, 8);
            bodyPivot.add(makeMesh(`exhaust_manifold_${side}`, pipeGeo, matCopper));
            pipeGeo.dispose();
        }
    }

    if (armorTier >= 3) {
        const chestBardingGeo = makeCurvedPatch(sFront.rx * 1.65, sFront.ry * 1.15, 0.024 * S, 2.2 / S, 1.1 / S, { segX: 8, segY: 4, oval: 0.4 });
        const chestBarding = markNamedPart(makeMesh('imperial_pectoral_barding', chestBardingGeo, matBrass));
        chestBarding.position.set(0, sFront.cy + 0.04 * S, L.halfL * 0.84);
        chestBarding.rotation.set(0.28, 0, 0);
        bodyPivot.add(chestBarding);
        chestBardingGeo.dispose();

        const crupperGeo = makeCurvedPatch(sRear.rx * 0.92, sRear.ry * 0.88, 0.020 * S, 1.5 / S, 0.9 / S, { segX: 6, segY: 3, oval: 0.35 });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ + 0.02 * S, sgn * 1.15, 0.008 * S);
            const plate = makeMesh(`crupper_barding_${side}`, crupperGeo, matBrass);
            plate.position.set(...cFrame.pos);
            plate.rotation.set(0, sgn * Math.PI * 0.42, sgn * -0.25);
            bodyPivot.add(plate);
        }
        crupperGeo.dispose();

        const chimneyGeo = makeLatheProfile([
            [0, 0], [0.040 * S, 0], [0.034 * S, 0.14 * S], [0.048 * S, 0.165 * S], [0.036 * S, 0.185 * S], [0, 0.185 * S]
        ], 12);
        const ventCoreGeo = makeLatheProfile([
            [0, 0.16 * S], [0.028 * S, 0.16 * S], [0.024 * S, 0.19 * S], [0, 0.194 * S]
        ], 10);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const chPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.34 * S, sgn * 0.42, -0.015 * S);
            const chim = makeMesh(`steam_chimney_${side}`, chimneyGeo, matCopper);
            chim.position.set(...chPt);
            chim.rotation.set(-0.32, 0, sgn * -0.18);
            bodyPivot.add(chim);

            const vCore = makeMesh(`steam_chimney_glow_${side}`, ventCoreGeo, matCore);
            vCore.position.set(...chPt);
            vCore.rotation.set(-0.32, 0, sgn * -0.18);
            bodyPivot.add(vCore);
        }
        chimneyGeo.dispose();
        ventCoreGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.034 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    const strapGeo = makeRoundedBox(0.016 * S, 0.28 * S, 0.034 * S, 0.005 * S, 1, 2.4);
    const ironGeo = makeRoundedBox(0.032 * S, 0.088 * S, 0.092 * S, 0.014 * S, 2, 2.4);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.05 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
        strap.position.set(0, -0.14 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matBrass);
        iron.position.set(0, -0.31 * S, 0);
        stPivot.add(iron);

        addSocket(`stirrup_${side}`, stPivot, [0, -0.35 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.072 * S, -0.042 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
        const bagPt = torsoSpec.evalSurfaceAt(L.rearZ + 0.08 * S, sgn * 1.25, 0.025 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }
    strapGeo.dispose();
    ironGeo.dispose();

    addSocket('head_top', headOffset, [0, 0.145 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_clockwork_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_clockwork_head', type: 'box', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.08 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.08 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.08 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.36 * S).toFixed(4))
        }
    });
}