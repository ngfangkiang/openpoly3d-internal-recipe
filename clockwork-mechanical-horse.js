// Asset: clockwork_mechanical_horse | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature | Shading: hybrid

export const meta = {
    id: 'clockwork_mechanical_horse',
    name: 'Clockwork Mechanical Horse',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'clockwork_mechanism'],
    sceneTags: ['mount', 'horse', 'clockwork', 'mechanical', 'steampunk', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'burnished_brass', options: ['burnished_brass', 'royal_copper', 'obsidian_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.34, max: 1.68, step: 0.06 },
        clockworkTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Burnished Brass Steed', values: { colorway: 'burnished_brass', accentColor: '', bodyLength: 1.50, clockworkTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Frame Pony', values: { colorway: 'royal_copper', accentColor: '', bodyLength: 1.34, clockworkTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Steam Warhorse', values: { colorway: 'burnished_brass', accentColor: '#FF9E2C', bodyLength: 1.68, clockworkTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Arcane Night Automaton', values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', bodyLength: 1.52, clockworkTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Copper Courier Steed', values: { colorway: 'royal_copper', accentColor: '#FF9E2C', bodyLength: 1.56, clockworkTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steampunk_automaton_rider', 'brass_clockwork_lance', 'clockwork_stable_forge', 'brass_gear_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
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

    const colorway = pick(options.colorway, ['burnished_brass', 'royal_copper', 'obsidian_iron'], 'burnished_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.34, 1.68, 1.50);
    const clockworkTier = clampInt(options.clockworkTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, clockworkTier, nightMode, scale: S });

    const PALETTES = {
        burnished_brass: { body: '#C69546', brass: '#E2B857', copper: '#B86A3B', iron: '#383E48', leather: '#5A3820', cloth: '#7A3238', core: '#FF9E2C' },
        royal_copper: { body: '#A85C3A', brass: '#D9A74A', copper: '#CE7E4C', iron: '#353A42', leather: '#4C2E1B', cloth: '#2D526B', core: '#FF9E2C' },
        obsidian_iron: { body: '#3B424E', brass: '#C8A458', copper: '#8E6248', iron: '#252932', leather: '#3B2820', cloth: '#3B2D4E', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.burnished_brass;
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
        windupZ: -0.35 * S,
        headLen: 0.49 * S,
        neckH: 0.57 * S,
        neckFwd: 0.36 * S,
        headPitch: 0.84,
        rGearMain: 0.115 * S,
        rGearPinion: 0.068 * S,
        rGauge: 0.064 * S,
        rLamp: 0.026 * S,
        clockworkTier
    });

    const matBody = makeMat('mat_clockwork_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_clockwork_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_clockwork_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_clockwork_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matLeather = makeMat('mat_clockwork_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_clockwork_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_clockwork_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matCore = makeMat('mat_clockwork_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.26,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_clockwork_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = Math.min(w, h) * 0.47;
        ctx.fillStyle = '#F3E7CC';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#4A351C';
        ctx.lineWidth = w * 0.035;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
            const r0 = rad * (i % 2 === 0 ? 0.68 : 0.77);
            const r1 = rad * 0.90;
            ctx.strokeStyle = i >= 8 ? '#B52B2B' : '#2C251D';
            ctx.lineWidth = w * (i % 2 === 0 ? 0.022 : 0.013);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = '#2C251D';
        ctx.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAR', cx, cy + rad * 0.44, rad * 0.9);
        const needleAng = -Math.PI * 0.22;
        ctx.strokeStyle = '#9E2222';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.moveTo(cx - Math.cos(needleAng) * rad * 0.16, cy - Math.sin(needleAng) * rad * 0.16);
        ctx.lineTo(cx + Math.cos(needleAng) * rad * 0.72, cy + Math.sin(needleAng) * rad * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#B88936';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.05,
        nightEmissive: '#FFD699', nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.burnished_brass;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_clockwork_body) matByName.mat_clockwork_body.color.set(p.body);
        if (matByName.mat_clockwork_brass) matByName.mat_clockwork_brass.color.set(p.brass);
        if (matByName.mat_clockwork_copper) matByName.mat_clockwork_copper.color.set(p.copper);
        if (matByName.mat_clockwork_iron) matByName.mat_clockwork_iron.color.set(p.iron);
        if (matByName.mat_clockwork_leather) matByName.mat_clockwork_leather.color.set(p.leather);
        if (matByName.mat_clockwork_cloth) matByName.mat_clockwork_cloth.color.set(p.cloth);
        if (matByName.mat_clockwork_core) {
            matByName.mat_clockwork_core.color.set(c);
            setDayEmissive(matByName.mat_clockwork_core, c, 0.26);
            setNightEmissive(matByName.mat_clockwork_core, c, 1.45);
        }
    });

    // ---- 1. Core Torso & Boiler Chassis ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.96, 0.045 * S, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.05, sternalKeel: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('clockwork_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sChest = torsoSpec.evalAtZ(L.halfL * 0.72);
    const sCroup = torsoSpec.evalAtZ(-L.halfL * 0.62);

    // Underside riveted boiler belly shield
    const bellyPatch = makeMesh('boiler_belly_plate', makeCurvedPatch(
        L.chestRx * 1.18, L.len * 0.58, 0.018 * S, 1.65, 0.22, { segX: 6, segY: 4, oval: 0.35 }
    ), matIron);
    bellyPatch.position.set(0, sMid.botY + 0.014 * S, L.saddleZ + 0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    // Brass girth ribs wrapping torso fore & aft of saddle
    for (const [idx, zRib] of [L.saddleZ + 0.27 * S, L.saddleZ - 0.26 * S].entries()) {
        const sRib = torsoSpec.evalAtZ(zRib);
        const ribPts = [];
        for (let k = 0; k <= 14; k++) {
            const ang = (k / 14) * Math.PI * 2;
            ribPts.push(torsoSpec.evalSurfaceAt(zRib, ang, 0.008 * S));
        }
        const ribMesh = makeMesh(`chassis_brass_rib_${idx}`, makeTaperedTube(ribPts, 0.014 * S, lodSeg(18, 12), lodSeg(8, 6), { closed: true, profile: 'd_trim' }), matBrass);
        bodyPivot.add(ribMesh);
        if (sRib.rx > 0) {
            const stud = makeMesh(`chassis_rib_clasp_${idx}`, makeRoundedBox(0.048 * S, 0.026 * S, 0.042 * S, 0.007 * S, 1, 2.3), matCopper);
            stud.position.set(0, sRib.botY + 0.004 * S, zRib);
            bodyPivot.add(stud);
        }
    }

    // ---- 2. Flank Exposed Clockwork Gearboxes (Left & Right) ----
    const gearZ = L.saddleZ + 0.04 * S;
    const gearAng = Math.PI * 0.56;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const frame = torsoSpec.evalSurfaceFrameAt(gearZ, sgn * gearAng, 0.004 * S);
        const bezel = makeMesh(`gearbox_bezel_${side}`, makeLatheProfile([
            [0, -0.024 * S], [L.rGearMain * 1.12, -0.024 * S], [L.rGearMain * 1.16, 0.008 * S],
            [L.rGearMain * 0.92, 0.016 * S], [0, 0.016 * S]
        ], lodSeg(16, 10)), matIron);
        bezel.position.set(...frame.pos);
        bezel.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bodyPivot.add(bezel);

        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_flank_${side}_pivot`, bodyPivot, [
            frame.pos[0] + sgn * 0.018 * S, frame.pos[1], frame.pos[2]
        ], {
            role: 'clockwork_gear', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'x' }
        }));
        const cogGeo = makeBeveledExtrude(makeCogPoints(12, L.rGearMain, L.rGearMain * 0.74, 0.48), 0.020 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
        gearPivot.add(makeMesh(`gear_main_${side}`, cogGeo, matBrass));

        const hubCap = makeMesh(`gear_hub_${side}`, makeLatheProfile([
            [0, -0.016 * S], [0.036 * S, -0.016 * S], [0.040 * S, 0.012 * S], [0.024 * S, 0.024 * S], [0, 0.026 * S]
        ], lodSeg(12, 8)), matCopper);
        hubCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        gearPivot.add(hubCap);

        if (L.clockworkTier >= 2) {
            const pinFrame = torsoSpec.evalSurfaceFrameAt(gearZ + 0.145 * S, sgn * (gearAng - 0.14), 0.010 * S);
            const pinCog = makeMesh(`gear_pinion_${side}`, makeBeveledExtrude(makeCogPoints(8, L.rGearPinion, L.rGearPinion * 0.70, 0.46), 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }), matCopper);
            pinCog.position.set(pinFrame.pos[0] + sgn * 0.008 * S, pinFrame.pos[1], pinFrame.pos[2]);
            bodyPivot.add(pinCog);
        }
    }

    // ---- 3. Asymmetric Hero Flank Details (Left Pressure Gauge + Right Bedroll) ----
    if (L.clockworkTier >= 1) {
        // Left flank asymmetric steam pressure gauge pod + copper steam conduit
        const gZ = L.saddleZ - 0.25 * S;
        const gFrame = torsoSpec.evalSurfaceFrameAt(gZ, Math.PI * 0.46, 0.006 * S);
        const gaugeHousing = makeMesh('flank_pressure_gauge_l', makeLatheProfile([
            [0, -0.028 * S], [L.rGauge * 1.06, -0.028 * S], [L.rGauge * 1.10, 0.018 * S],
            [L.rGauge * 0.96, 0.026 * S], [0, 0.026 * S]
        ], lodSeg(16, 10)), matBrass);
        gaugeHousing.position.set(gFrame.pos[0] + 0.012 * S, gFrame.pos[1], gFrame.pos[2]);
        gaugeHousing.rotation.z = -Math.PI * 0.5;
        bodyPivot.add(gaugeHousing);
        mountSurfaceDecal('flank_gauge_dial_l', gaugeHousing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045
        });

        const conduitPts = [
            torsoSpec.evalSurfaceAt(gZ, Math.PI * 0.46, 0.014 * S),
            torsoSpec.evalSurfaceAt(gZ + 0.14 * S, Math.PI * 0.58, 0.022 * S),
            torsoSpec.evalSurfaceAt(gearZ, Math.PI * 0.56, 0.010 * S)
        ];
        bodyPivot.add(makeMesh('flank_steam_pipe_l', makeTaperedTube(conduitPts, 0.015 * S, lodSeg(12, 8), lodSeg(8, 6)), matCopper));
    }

    // ---- 4. Dorsal Wind-Up Key (Aft of Saddle Cantle, Clear of Rider Seat) ----
    if (L.clockworkTier >= 2) {
        const keyBase = torsoSpec.evalSurfaceAt(L.windupZ, 0, -0.014 * S);
        const keyCollar = makeMesh('windup_key_collar', makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.050 * S, 0.026 * S], [0.036 * S, 0.034 * S], [0, 0.034 * S]
        ], lodSeg(12, 8)), matIron);
        keyCollar.position.set(...keyBase);
        bodyPivot.add(keyCollar);

        const windupPivot = markNamedPart(mountPivotAtLocal('windup_key_pivot', bodyPivot, [
            keyBase[0], keyBase[1] + 0.024 * S, keyBase[2]
        ], {
            role: 'clockwork_key', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 10, spinAxis: 'y' }
        }));
        const shaft = makeMesh('windup_key_shaft', makeLatheProfile([
            [0, -0.016 * S], [0.022 * S, -0.016 * S], [0.020 * S, 0.13 * S], [0.030 * S, 0.145 * S], [0, 0.155 * S]
        ], lodSeg(12, 8)), matBrass);
        windupPivot.add(shaft);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bowPts = [
                [0, 0.125 * S, 0],
                [sgn * 0.072 * S, 0.105 * S, 0],
                [sgn * 0.115 * S, 0.165 * S, 0],
                [sgn * 0.078 * S, 0.235 * S, 0],
                [0, 0.195 * S, 0]
            ];
            windupPivot.add(makeMesh(`windup_key_bow_${side}`, makeTaperedTube(bowPts, 0.016 * S, lodSeg(14, 10), lodSeg(8, 6)), matBrass));
        }
    }

    // ---- 5. Grand Steam Boiler Furnace & Twin Rear Exhaust Stacks (Tier 3) ----
    if (L.clockworkTier >= 3) {
        const chestPt = [0, sChest.cy - 0.02 * S, L.halfL * 0.86];
        const furnaceRing = makeMesh('chest_furnace_bezel', makeLatheProfile([
            [0, -0.032 * S], [0.118 * S, -0.032 * S], [0.124 * S, 0.016 * S], [0.102 * S, 0.028 * S], [0, 0.028 * S]
        ], lodSeg(16, 10)), matBrass);
        furnaceRing.position.set(...chestPt);
        furnaceRing.rotation.x = Math.PI * 0.5;
        bodyPivot.add(furnaceRing);

        const furnaceCore = makeMesh('chest_furnace_core', makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.082 * S, 0.022 * S], [0, 0.026 * S]
        ], lodSeg(14, 8)), matCore);
        furnaceCore.position.set(chestPt[0], chestPt[1], chestPt[2] + 0.014 * S);
        furnaceCore.rotation.x = Math.PI * 0.5;
        bodyPivot.add(furnaceCore);

        for (const gx of [-0.042 * S, 0, 0.042 * S]) {
            const bar = makeMesh(`chest_furnace_bar_${gx < 0 ? 'r' : gx > 0 ? 'l' : 'c'}`, makeRoundedBox(0.014 * S, 0.155 * S, 0.016 * S, 0.004 * S, 1, 2.2), matIron);
            bar.position.set(chestPt[0] + gx, chestPt[1], chestPt[2] + 0.036 * S);
            bodyPivot.add(bar);
        }

        // Twin angled copper exhaust stacks on rear croup
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const exBase = torsoSpec.evalSurfaceAt(-L.halfL * 0.58, sgn * 0.62, -0.016 * S);
            const stackPts = [
                exBase,
                [exBase[0] + sgn * 0.055 * S, exBase[1] + 0.065 * S, exBase[2] - 0.06 * S],
                [exBase[0] + sgn * 0.075 * S, exBase[1] + 0.17 * S, exBase[2] - 0.14 * S]
            ];
            bodyPivot.add(makeMesh(`croup_exhaust_pipe_${side}`, makeTaperedTube(stackPts, [0.024 * S, 0.022 * S, 0.028 * S], lodSeg(10, 8), lodSeg(8, 6)), matCopper));
            const cap = makeMesh(`croup_exhaust_cap_${side}`, makeLatheProfile([
                [0, 0], [0.034 * S, 0], [0.036 * S, 0.026 * S], [0.026 * S, 0.032 * S], [0, 0.032 * S]
            ], lodSeg(10, 8)), matBrass);
            cap.position.set(...stackPts[2]);
            cap.rotation.x = -0.55;
            cap.rotation.z = -sgn * 0.22;
            bodyPivot.add(cap);
        }
    }

    // ---- 6. Skinned Mechanical Neck, Segmented Brass Mane & Ventral Throat Ribs ----
    const headSpec = {
        headProfile: 'equine_horse', headLen: L.headLen,
        craniumW: 0.215 * S, craniumH: 0.235 * S,
        snoutW: 0.118 * S, snoutH: 0.122 * S, snoutDrop: 0.036 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matBody, {
        scale: S, name: 'clockwork_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.165 * S, rMid: 0.132 * S, rTip: 0.096 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal articulated copper/brass mane plates via evalNeckAt
    for (const [idx, u] of [0.18, 0.34, 0.50, 0.66, 0.80].entries()) {
        const info = neckRes.evalNeckAt(u, 0.012 * S);
        const finH = (0.088 - idx * 0.008) * S;
        const finD = (0.095 - idx * 0.006) * S;
        const fin = makeMesh(`clockwork_mane_plate_${idx}`, makeBeveledExtrude([
            [-finD * 0.45, -0.022 * S], [finD * 0.48, -0.014 * S],
            [finD * 0.16, finH], [-finD * 0.52, finH * 0.72]
        ], 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }), idx % 2 === 0 ? matCopper : matBrass);
        fin.position.set(...info.localPos);
        fin.rotation.x = -0.32;
        info.bone.add(fin);
    }

    // Ventral throat armor bands via evalNeckSurfaceAt(u, Math.PI, ...)
    for (const [idx, u] of [0.24, 0.48, 0.72].entries()) {
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const plate = makeMesh(`neck_throat_rib_${idx}`, makeRoundedBox(info.radius * 1.48, 0.034 * S, 0.042 * S, 0.009 * S, 1, 2.3), matBrass);
        plate.position.set(...info.localPos);
        plate.rotation.x = info.rotX;
        info.bone.add(plate);
    }

    // ---- 7. Equine Head, Chamfron, Counter-Pitched Ears & Optical Brow Lamp ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('clockwork_head', makeCreatureHeadLoft(headSpec), matBody));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, trim: matIron, nostril: matIron
    }, {
        faceHost: headOffset, archetypeRole: 'equine_horse',
        irisColor: coreHex, pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    // Counter-pitched articulated brass equine ears
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.14, sgn * 52, -0.010 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-20, 20] }
        });
        const earMesh = makeMesh(`clockwork_ear_${side}`, makeLatheProfile([
            [0, -0.014 * S], [0.032 * S, 0.012 * S], [0.026 * S, 0.072 * S], [0.012 * S, 0.125 * S], [0, 0.136 * S]
        ], lodSeg(10, 8), [0.68, 1.0, 1.0]), matBrass);
        earMesh.rotation.set(-L.headPitch * 0.78, 0, -sgn * 0.18);
        earPivot.add(earMesh);
    }

    // Conformed brass chamfron + forehead optical headlamp
    if (L.clockworkTier >= 2) {
        const chamfron = makeMesh('clockwork_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.86, clearance: 0.012 * S, thickness: 0.012 * S, crestHeight: 0.012 * S, spanAngleDeg: 74
        }), matBrass);
        headOffset.add(chamfron);
    }

    const lampOffset = (L.clockworkTier >= 2 ? 0.042 : 0.010) * S;
    const lampPt = evalCreatureHeadPoint(headSpec, 0.34, 0, lampOffset);
    const lampHousing = makeMesh('brow_optic_housing', makeLatheProfile([
        [0, -0.018 * S], [L.rLamp * 1.28, -0.018 * S], [L.rLamp * 1.32, 0.012 * S], [L.rLamp * 1.04, 0.020 * S], [0, 0.020 * S]
    ], lodSeg(12, 8)), matCopper);
    lampHousing.position.set(...lampPt);
    lampHousing.rotation.x = 0.45;
    headOffset.add(lampHousing);

    const lampCore = makeMesh('brow_optic_core', makeLatheProfile([
        [0, 0], [L.rLamp * 0.88, 0], [L.rLamp * 0.78, 0.014 * S], [0, 0.018 * S]
    ], lodSeg(10, 8)), matCore);
    lampCore.position.set(lampPt[0], lampPt[1] + 0.012 * S, lampPt[2] + 0.006 * S);
    lampCore.rotation.x = 0.45;
    headOffset.add(lampCore);

    const lampLens = makeMesh('brow_optic_lens', makeLatheProfile([
        [0, 0], [L.rLamp * 0.96, 0], [L.rLamp * 0.80, 0.018 * S], [0, 0.024 * S]
    ], lodSeg(10, 8)), matGlass);
    lampLens.position.set(lampPt[0], lampPt[1] + 0.016 * S, lampPt[2] + 0.008 * S);
    lampLens.rotation.x = 0.45;
    headOffset.add(lampLens);

    // Bridle noseband & brass cheek bit rings
    const nosePts = [];
    for (let k = 0; k <= 12; k++) {
        const th = -165 + (k / 12) * 330;
        nosePts.push(evalCreatureHeadPoint(headSpec, 0.74, th, 0.006 * S));
    }
    headOffset.add(makeMesh('bridle_noseband', makeTaperedTube(nosePts, 0.010 * S, lodSeg(14, 10), lodSeg(6, 6)), matLeather));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bitPt = evalCreatureHeadPoint(headSpec, 0.78, sgn * 88, 0.012 * S);
        const ring = makeMesh(`bridle_bit_ring_${side}`, makeLatheProfile([
            [0, -0.008 * S], [0.024 * S, -0.008 * S], [0.026 * S, 0.008 * S], [0, 0.008 * S]
        ], lodSeg(12, 8)), matBrass);
        ring.position.set(...bitPt);
        ring.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        headOffset.add(ring);
    }

    // ---- 8. Four Digitigrade Mechanical Legs (+X Sign Law + Greaves + Hooves) ----
    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -19;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -10 : -21;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const legOrigin = [sgn * (sLeg.rx * 0.72), originY, zPos];

            // Static brass shoulder/haunch armor housing on body_pivot
            const cowl = makeMesh(`hip_cowl_${prefix}${side}`, makeLatheProfile([
                [0, -0.022 * S], [0.125 * S, -0.022 * S], [0.132 * S, 0.018 * S], [0.095 * S, 0.036 * S], [0, 0.038 * S]
            ], lodSeg(14, 10)), matBrass);
            cowl.position.set(sgn * (sLeg.rx * 0.86), originY + 0.02 * S, zPos);
            cowl.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bodyPivot.add(cowl);

            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matIron, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.108 * S,
                chubbyFlare: 0.18,
                rJoint: 0.072 * S,
                rEnd: 0.056 * S,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: legOrigin,
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            // Upper thigh/shoulder armor cuff
            const upperCuff = makeMesh(`armor_thigh_${prefix}${side}`, makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.74,
                clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, radialSeg: lodSeg(12, 8)
            }), matBody);
            leg.upperAttachFrame.add(upperCuff);

            // Mechanical knee/hock brass hinge bolt
            const kneeCap = makeMesh(`knee_bolt_${prefix}${side}`, makeLatheProfile([
                [0, -0.078 * S], [0.034 * S, -0.078 * S], [0.038 * S, -0.058 * S],
                [0.038 * S, 0.058 * S], [0.034 * S, 0.078 * S], [0, 0.078 * S]
            ], lodSeg(10, 8)), matBrass);
            kneeCap.rotation.z = Math.PI * 0.5;
            leg.lowerAttachFrame.add(kneeCap);

            if (L.clockworkTier >= 2) {
                const lowerGreave = makeMesh(`armor_greave_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.82,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: lodSeg(12, 8)
                }), matBrass);
                leg.lowerAttachFrame.add(lowerGreave);
            }

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matIron, claw: matBrass
            }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    // ---- 9. Articulated Copper-Plated Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCopper, {
        scale: S, style: 'terrestrial', name: 'clockwork_tail',
        points: [[0, 0, 0], [0, -0.18 * S, -0.18 * S], [0, -0.46 * S, -0.24 * S]],
        radii: [0.044 * S, 0.062 * S, 0.022 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] }
        });
    }
    const tailFinial = makeMesh('tail_brass_finial', makeLatheProfile([
        [0, -0.018 * S], [0.026 * S, -0.014 * S], [0.036 * S, 0.016 * S], [0.016 * S, 0.068 * S], [0, 0.078 * S]
    ], lodSeg(10, 8)), matBrass);
    tailFinial.rotation.x = Math.PI;
    tailRes.tipBone.add(tailFinial);

    // ---- 10. Conformed Saddle Blanket, Leather Saddle, Bedroll & Stirrups ----
    const blanket = markNamedPart(makeMesh('clockwork_saddle_blanket', makeConformedSaddlePad(
        torsoSpec, L.saddleZ - 0.25 * S, L.saddleZ + 0.25 * S,
        { thickness: 0.014 * S, clearance: 0.008 * S, spanAngleDeg: 132 }
    ), matCloth));
    bodyPivot.add(blanket);

    if (L.clockworkTier >= 1) {
        const leatherSaddle = markNamedPart(makeMesh('clockwork_saddle', makeConformedSaddlePad(
            torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S,
            { thickness: 0.018 * S, clearance: 0.024 * S, spanAngleDeg: 106 }
        ), matLeather));
        bodyPivot.add(leatherSaddle);

        // Pommel & cantle arches strictly clear of |z - riderSeatZ| <= 0.14 * S
        for (const [tag, zArch, hArch] of [['pommel', L.saddleZ + 0.195 * S, 0.068 * S], ['cantle', L.saddleZ - 0.195 * S, 0.078 * S]]) {
            const pt = torsoSpec.evalSurfaceAt(zArch, 0, 0.026 * S);
            const arch = makeMesh(`saddle_${tag}`, makeRoundedBox(0.24 * S, hArch, 0.044 * S, 0.014 * S, 2, 2.4), matBrass);
            arch.position.set(pt[0], pt[1] + hArch * 0.36, pt[2]);
            bodyPivot.add(arch);
        }

        // Right flank conformed expedition bedroll
        buildSaddleBedroll('clockwork_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matBrass
        }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    // ---- 11. Standard Mount Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, L.clockworkTier >= 1 ? 0.046 * S : 0.026 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.06 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.016 * S, 0.24 * S, 0.032 * S, 0.005 * S, 1, 2.2), matLeather);
        strap.position.set(0, -0.12 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.032 * S, 0.11 * S, 0.092 * S, 0.012 * S, 1, 2.5), matBrass);
        iron.position.set(0, -0.29 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.072 * S, -0.042 * S, L.headLen * 0.74], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    const bagPtL = torsoSpec.evalSurfaceAt(L.saddleZ - 0.18 * S, Math.PI * 0.48, 0.028 * S);
    addSocket('saddlebag_l', bodyPivot, bagPtL, [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('head_top', headOffset, [0, 0.145 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_clockwork_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_clockwork_head', type: 'box', parentNode: headOffset, layer: 'creature' });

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