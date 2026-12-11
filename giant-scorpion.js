// Asset: giant_scorpion | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-hero Giant Scorpion with 8 articulated mechanical arachnid legs,
// snapping asymmetric pedipalp pincers, and a 4-bone skinned over-arching venomous metasoma tail.

export const meta = {
    id: 'giant_scorpion',
    name: 'Giant Scorpion',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'combat_creature'],
    sceneTags: ['scorpion', 'arachnid', 'arthropod', 'desert', 'monster', 'boss', 'insects_micro', 'creature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_obsidian', options: ['desert_obsidian', 'amber_emperor', 'venom_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.70, step: 0.05 },
        tailCurl: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        carapaceTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Desert Obsidian Scorpion',
            values: { colorway: 'desert_obsidian', accentColor: '', bodyLength: 1.45, tailCurl: 1.0, carapaceTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Dune Stalker',
            values: { colorway: 'amber_emperor', accentColor: '', bodyLength: 1.20, tailCurl: 0.80, carapaceTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Titan Emperor Broodlord',
            values: { colorway: 'desert_obsidian', accentColor: '#FF9E2C', bodyLength: 1.70, tailCurl: 1.20, carapaceTier: 3, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Bioluminescent Venom Stalker',
            values: { colorway: 'venom_jade', accentColor: '#00E5FF', bodyLength: 1.50, tailCurl: 1.10, carapaceTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored Sand Striker',
            values: { colorway: 'amber_emperor', accentColor: '#FF3B6B', bodyLength: 1.35, tailCurl: 1.25, carapaceTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['giant_tarantula', 'desert_sand_worm', 'arid_sandstone_obelisk', 'scorpion_venom_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        makeConformedHeadArmor, makeConformedSaddlePad, buildCreatureTail,
        buildMechanicalLeg, makeRoundedBox, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeCurvedPatch,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_obsidian', 'amber_emperor', 'venom_jade'], 'desert_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.20, 1.70, 1.45);
    const tailCurl = clamp(options.tailCurl, 0.75, 1.25, 1.0);
    const carapaceTier = clampInt(options.carapaceTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tailCurl, carapaceTier, nightMode, scale: S });

    const PALETTES = {
        desert_obsidian: {
            chitin: '#2E2936', chitinDark: '#1E1A24', underbelly: '#8B6542',
            membrane: '#4C3629', spike: '#D4A24C', leather: '#5A3A22', venom: '#FF9E2C'
        },
        amber_emperor: {
            chitin: '#8F481E', chitinDark: '#592912', underbelly: '#D9A75C',
            membrane: '#633822', spike: '#E8C574', leather: '#4D2F1B', venom: '#FF3B6B'
        },
        venom_jade: {
            chitin: '#1F5246', chitinDark: '#13332C', underbelly: '#7CB393',
            membrane: '#274038', spike: '#B8D0C2', leather: '#33453E', venom: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_obsidian;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.36 * S,
        chestRy: 0.23 * S,
        hipY: 0.44 * S,
        headLen: 0.34 * S,
        headW: 0.32 * S,
        headH: 0.21 * S,
        saddleZ: 0.04 * S,
        legSpreadX: 0.54 * S,
        legArchY: 0.20 * S,
        tailCurl,
        carapaceTier,
        rEye: 0.022 * S,
        rSideEye: 0.013 * S,
        rJoint: 0.052 * S,
        rStinger: 0.068 * S
    });

    const matChitin = makeMat('mat_scorpion_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'scales', weathering: 'subtle'
    });
    const matChitinDark = makeMat('mat_scorpion_chitin_dark', 'secondary_trim', {
        color: pal.chitinDark, roughness: 0.44, metalness: 0.12, microKind: 'scales'
    });
    const matUnderbelly = makeMat('mat_scorpion_underbelly', 'organic_skin', {
        color: pal.underbelly, roughness: 0.64, metalness: 0.04, microKind: 'horn_bone'
    });
    const matMembrane = makeMat('mat_scorpion_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matSpike = makeMat('mat_scorpion_spike', 'metal_hardware', {
        color: pal.spike, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_scorpion_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matEye = makeMat('mat_scorpion_eye', 'glass_clear', {
        color: '#121018', roughness: 0.10, metalness: 0.25,
        emissive: venomHex, emissiveIntensity: nightMode ? 0.95 : 0.08,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.08,
        nightEmissive: venomHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matVenom = makeMat('mat_scorpion_venom', 'emissive_core', {
        color: venomHex, roughness: 0.14, metalness: 0.10,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.28,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCarapaceDecal = makeCanvasDecal('mat_scorpion_carapace_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.spike;
        ctx.fillStyle = venomHex;
        ctx.lineWidth = Math.max(4, w * 0.026);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.14);
        ctx.lineTo(w * 0.74, h * 0.44);
        ctx.lineTo(w * 0.50, h * 0.84);
        ctx.lineTo(w * 0.26, h * 0.44);
        ctx.closePath();
        ctx.stroke();
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(w * (0.50 + sgn * 0.10), h * 0.34);
            ctx.lineTo(w * (0.50 + sgn * 0.34), h * 0.24);
            ctx.moveTo(w * (0.50 + sgn * 0.12), h * 0.56);
            ctx.lineTo(w * (0.50 + sgn * 0.32), h * 0.68);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.46, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, roughness: 0.32, metalness: 0.25,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.08,
        nightEmissive: venomHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_obsidian;
        const vHex = rHex(applied.accentColor, p.venom);
        if (matByName.mat_scorpion_chitin) matByName.mat_scorpion_chitin.color.set(p.chitin);
        if (matByName.mat_scorpion_chitin_dark) matByName.mat_scorpion_chitin_dark.color.set(p.chitinDark);
        if (matByName.mat_scorpion_underbelly) matByName.mat_scorpion_underbelly.color.set(p.underbelly);
        if (matByName.mat_scorpion_membrane) matByName.mat_scorpion_membrane.color.set(p.membrane);
        if (matByName.mat_scorpion_spike) matByName.mat_scorpion_spike.color.set(p.spike);
        if (matByName.mat_scorpion_leather) matByName.mat_scorpion_leather.color.set(p.leather);
        if (matByName.mat_scorpion_eye) {
            setDayEmissive(matByName.mat_scorpion_eye, vHex, 0.08);
            setNightEmissive(matByName.mat_scorpion_eye, vHex, 0.95);
        }
        if (matByName.mat_scorpion_venom) {
            matByName.mat_scorpion_venom.color.set(vHex);
            setDayEmissive(matByName.mat_scorpion_venom, vHex, 0.28);
            setNightEmissive(matByName.mat_scorpion_venom, vHex, 1.45);
        }
        if (matByName.mat_scorpion_carapace_decal) {
            setDayEmissive(matByName.mat_scorpion_carapace_decal, vHex, 0.08);
            setNightEmissive(matByName.mat_scorpion_carapace_decal, vHex, 0.75);
        }
    });

    // ---- 1. Root Body Pivot & Segmented Chitin Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.92, 0.74, 0.03 * S, {
        dorsalRidge: 0.07, sternalKeel: 0.05, bellyFlat: 0.48,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.10, flankTuck: 0.06, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('scorpion_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matChitin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.56);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.72);

    // Ventral sternum scute & pectine comb organs
    for (let i = 0; i < 4; i++) {
        const zP = -L.halfL * 0.52 + i * (L.halfL * 0.34);
        const sl = torsoSpec.evalAtZ(zP);
        const sternGeo = makeCurvedPatch(sl.rx * 1.42, 0.18 * S, 0.020 * S, 0.72, 0.12, { segX: 6, segY: 3, oval: 0.65 });
        const sternMesh = makeMesh(`scorpion_sternum_${i + 1}`, sternGeo, matUnderbelly);
        sternMesh.position.set(0, sl.botY + 0.012 * S, zP);
        sternMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(sternMesh);
        sternGeo.dispose();
    }

    // 6 overlapping shingled dorsal chitin tergite plates
    const tergiteCount = 6;
    for (let i = 0; i < tergiteCount; i++) {
        const t = i / (tergiteCount - 1);
        const zStart = -L.halfL * 0.74 + t * (L.halfL * 1.18);
        const zEnd = Math.min(L.halfL * 0.64, zStart + 0.22 * S);
        const clearStep = (0.008 + (i % 2) * 0.006) * S;
        const tergGeo = makeConformedSaddlePad(torsoSpec, zStart, zEnd, {
            segZ: 4, segA: 10, spanAngleDeg: 118 - t * 14, thickness: 0.022 * S, clearance: clearStep
        });
        const tergMesh = makeMesh(`carapace_tergite_${i + 1}`, tergGeo, i % 2 === 0 ? matChitinDark : matChitin);
        bodyPivot.add(tergMesh);
        tergGeo.dispose();

        // Dorsal lateral carapace ridge nodes (strictly respecting riderSeatZ clearance)
        const zCenter = (zStart + zEnd) * 0.5;
        if (carapaceTier >= 1 && Math.abs(zCenter - L.saddleZ) > 0.14 * S) {
            const topPt = torsoSpec.evalSurfaceAt(zCenter, 0, clearStep + 0.016 * S);
            const keelGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.11 * S, 0.012 * S, 1, 2.3, 0.72);
            const keel = makeMesh(`tergite_keel_${i + 1}`, keelGeo, matSpike);
            keel.position.set(topPt[0], topPt[1] + 0.006 * S, topPt[2]);
            keel.rotation.x = -0.18;
            bodyPivot.add(keel);
            keelGeo.dispose();
        }
        if (carapaceTier >= 2) {
            for (const sgn of [-1, 1]) {
                const ang = sgn * (46 * Math.PI / 180);
                const fr = torsoSpec.evalSurfaceFrameAt(zCenter, ang, clearStep + 0.006 * S);
                const barbGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.01 * S], [0.014 * S, 0.055 * S], [0, 0.088 * S]], 6);
                const barb = makeMesh(`flank_spike_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, barbGeo, matSpike);
                barb.position.set(...fr.pos);
                barb.rotation.set(-0.28, 0, -sgn * 0.92 + (rand() - 0.5) * 0.08);
                bodyPivot.add(barb);
                barbGeo.dispose();
            }
        }
    }

    // Hero Asymmetric Accent: battle-cracked left flank venom crystal shard + broken desert spear stub
    if (carapaceTier >= 1) {
        const scarFr = torsoSpec.evalSurfaceFrameAt(-0.14 * S, 0.68, 0.014 * S);
        const shardGeo = makeLatheProfile([[0, 0], [0.032 * S, 0.02 * S], [0.022 * S, 0.095 * S], [0, 0.145 * S]], 6);
        const shard = markNamedPart(makeMesh('battle_venom_shard_l', shardGeo, matVenom));
        shard.position.set(...scarFr.pos);
        shard.rotation.set(-0.35, 0.22, -0.78);
        bodyPivot.add(shard);
        shardGeo.dispose();
    }

    // Tier 3 Boss War-Saddle / Chitin Harness Plate (clear of rider seat)
    if (carapaceTier >= 3) {
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.18 * S, L.saddleZ + 0.16 * S, {
            segZ: 5, segA: 12, spanAngleDeg: 108, thickness: 0.024 * S, clearance: 0.024 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('boss_war_saddle', padGeo, matLeather)));
        padGeo.dispose();
        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.18 * S, 0, 0.044 * S);
        const cantleGeo = makeRoundedBox(0.24 * S, 0.065 * S, 0.052 * S, 0.014 * S, 1, 2.3);
        const cantle = makeMesh('boss_saddle_cantle', cantleGeo, matSpike);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.018 * S, cantlePt[2]);
        cantle.rotation.x = -0.32;
        bodyPivot.add(cantle);
        cantleGeo.dispose();
    }

    // ---- 2. Head / Prosoma, Ocelli Eyes & Articulated Chelicerae ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy + 0.02 * S, L.halfL * 0.72], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-28, 28], z: [-14, 14] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.66,
        snoutH: L.headH * 0.56,
        snoutDrop: 0.018 * S,
        browRidge: 0.12
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('scorpion_prosoma', headGeo, matChitinDark));
    headPivot.add(headMesh);
    headGeo.dispose();

    // Conformed prosoma brow crest armor & dorsal sigil decal
    if (carapaceTier >= 2) {
        const crestGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.08, tEnd: 0.76, segZ: 5, segA: 8, spanAngleDeg: 74,
            thickness: 0.018 * S, clearance: 0.012 * S, crestHeight: 0.022 * S
        });
        headPivot.add(markNamedPart(makeMesh('prosoma_brow_plate', crestGeo, matChitin)));
        crestGeo.dispose();
    }
    mountSurfaceDecal('prosoma_sigil_decal', headMesh, matCarapaceDecal, [0.16 * S, 0.15 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S]
    });

    // Median dorsal ocelli (2 primary eyes in armored sockets) + 4 lateral ocelli
    for (const sgn of [-1, 1]) {
        const mPos = evalCreatureHeadPoint(headSpec, 0.42, sgn * 18, 0.004 * S);
        const browGeo = makeSmoothBlob(L.rEye * 1.48, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.35, amp: 0.04 });
        const brow = makeMesh(`ocellus_hood_${sgn > 0 ? 'l' : 'r'}`, browGeo, matChitinDark);
        brow.position.set(mPos[0], mPos[1] + 0.008 * S, mPos[2] - 0.004 * S);
        headPivot.add(brow);
        browGeo.dispose();

        const eyeGeo = makeSmoothBlob(L.rEye, { wSeg: 10, hSeg: 8, amp: 0 });
        const eye = makeMesh(`ocellus_main_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matEye);
        eye.position.set(mPos[0], mPos[1] + 0.002 * S, mPos[2] + 0.005 * S);
        headPivot.add(eye);
        eyeGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const lPos = evalCreatureHeadPoint(headSpec, 0.62 + k * 0.12, sgn * (54 + k * 6), 0.002 * S);
            const sEyeGeo = makeSmoothBlob(L.rSideEye, { wSeg: 8, hSeg: 6, amp: 0 });
            const sEye = makeMesh(`ocellus_lat_${sgn > 0 ? 'l' : 'r'}_${k + 1}`, sEyeGeo, matEye);
            sEye.position.set(...lPos);
            headPivot.add(sEye);
            sEyeGeo.dispose();
        }
    }

    // Tier 3 Prosoma Crown Horns
    if (carapaceTier >= 3) {
        for (const sgn of [-1, 1]) {
            const hPos = evalCreatureHeadPoint(headSpec, 0.24, sgn * 42, -0.006 * S);
            const hornGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.055 * S, 0.065 * S, -0.02 * S], [sgn * 0.095 * S, 0.12 * S, -0.08 * S]],
                [0.028 * S, 0.018 * S, 0.005 * S], 6, 6
            );
            const horn = makeMesh(`prosoma_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matSpike);
            horn.position.set(...hPos);
            headPivot.add(horn);
            hornGeo.dispose();
        }
    }

    // Articulated Chelicerae (mouth pincers) on jaw_pivot
    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.032 * S, L.headLen * 0.62], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 34] }
    }));
    for (const sgn of [-1, 1]) {
        const chelGeo = makeTaperedTube(
            [[sgn * 0.042 * S, 0, -0.02 * S], [sgn * 0.056 * S, -0.006 * S, 0.065 * S], [sgn * 0.022 * S, -0.016 * S, 0.135 * S]],
            [0.026 * S, 0.022 * S, 0.006 * S], 6, 6
        );
        jawPivot.add(makeMesh(`chelicera_${sgn > 0 ? 'l' : 'r'}`, chelGeo, matSpike));
        chelGeo.dispose();
        if (carapaceTier >= 1) {
            const fangGeo = makeTaperedTube(
                [[sgn * 0.036 * S, -0.01 * S, 0.05 * S], [sgn * 0.012 * S, -0.024 * S, 0.105 * S]],
                [0.013 * S, 0.004 * S], 4, 6
            );
            jawPivot.add(makeMesh(`chelicera_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matChitinDark));
            fangGeo.dispose();
        }
    }

    // ---- 3. Twin Giant Articulated Pedipalps & Asymmetric Crusher/Cutter Pincers ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Hero asymmetry: right claw is slightly heavier crusher, left claw slightly sleeker cutter
        const clawBulk = side === 'r' ? 1.12 : 0.96;
        const armOrigin = [sgn * (L.chestRx * 0.78), sFront.cy - 0.01 * S, L.halfL * 0.62];

        const pediPivot = markNamedPart(mountPivotAtLocal(`pedipalp_${side}_pivot`, bodyPivot, armOrigin, {
            role: 'pedipalp_swing', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-32, 32], z: [-18, 18] }
        }));
        const pediOffset = makeOffsetGroup(pediPivot, `pedipalp_${side}_offset`, [0, 0, 0]);

        // Trochanter ball joint embedded into prosoma flank
        const trochGeo = makeSmoothBlob(L.rJoint * 1.18, { wSeg: 8, hSeg: 6, amp: 0.03 });
        pediOffset.add(makeMesh(`pedipalp_trochanter_${side}`, trochGeo, matMembrane));
        trochGeo.dispose();

        // Femur -> Patella curving outward and forward
        const elbowPos = [sgn * 0.30 * S, 0.03 * S, 0.24 * S];
        const wristPos = [sgn * 0.36 * S, 0.01 * S, 0.56 * S];
        const femurGeo = makeTaperedTube(
            [[-sgn * 0.03 * S, 0, -0.02 * S], [sgn * 0.16 * S, 0.04 * S, 0.10 * S], elbowPos],
            [0.068 * S, 0.076 * S * clawBulk, 0.064 * S * clawBulk], 8, 8
        );
        pediOffset.add(makeMesh(`pedipalp_femur_${side}`, femurGeo, matChitin));
        femurGeo.dispose();

        const patellaGeo = makeTaperedTube(
            [elbowPos, [sgn * 0.36 * S, 0.03 * S, 0.40 * S], wristPos],
            [0.066 * S * clawBulk, 0.086 * S * clawBulk, 0.072 * S * clawBulk], 8, 8
        );
        pediOffset.add(makeMesh(`pedipalp_patella_${side}`, patellaGeo, matChitinDark));
        patellaGeo.dispose();

        // Elbow armor cap
        const elbowCapGeo = makeRoundedBox(0.11 * S * clawBulk, 0.095 * S, 0.13 * S, 0.028 * S, 1, 2.3);
        const elbowCap = makeMesh(`pedipalp_elbow_cap_${side}`, elbowCapGeo, matChitinDark);
        elbowCap.position.set(elbowPos[0] + sgn * 0.02 * S, elbowPos[1] + 0.015 * S, elbowPos[2]);
        pediOffset.add(elbowCap);
        elbowCapGeo.dispose();

        // Articulated Chela (Giant Claw Palm)
        const chelaPivot = markNamedPart(mountPivotAtLocal(`chela_${side}_pivot`, pediOffset, wristPos, {
            role: 'claw_aim', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-28, 28], y: [-35, 35], z: [-25, 25] }
        }));
        const chelaOffset = makeOffsetGroup(chelaPivot, `chela_${side}_offset`, [0.06, -sgn * 0.24, 0]);

        const manusGeo = makeSmoothBlob(0.145 * S * clawBulk, {
            wSeg: 12, hSeg: 10, scaleX: 0.92, scaleY: 0.72, scaleZ: 1.55, amp: 0.04, seed: side === 'l' ? 11 : 23
        });
        const manus = markNamedPart(makeMesh(`chela_manus_${side}`, manusGeo, matChitin));
        manus.position.set(0, 0, 0.15 * S);
        chelaOffset.add(manus);
        manusGeo.dispose();

        // Dorsal manus keel & glowing venom seam
        const keelGeo = makeTaperedTube(
            [[0, 0.078 * S * clawBulk, 0.02 * S], [sgn * 0.025 * S, 0.092 * S * clawBulk, 0.16 * S], [sgn * 0.015 * S, 0.056 * S * clawBulk, 0.30 * S]],
            [0.026 * S, 0.032 * S, 0.016 * S], 6, 6
        );
        chelaOffset.add(makeMesh(`chela_keel_${side}`, keelGeo, matChitinDark));
        keelGeo.dispose();

        const seamGeo = makeTaperedTube(
            [[sgn * 0.092 * S * clawBulk, 0.022 * S, 0.06 * S], [sgn * 0.112 * S * clawBulk, 0.016 * S, 0.18 * S], [sgn * 0.078 * S * clawBulk, 0.008 * S, 0.29 * S]],
            [0.010 * S, 0.014 * S, 0.008 * S], 6, 6
        );
        chelaOffset.add(makeMesh(`chela_venom_vein_${side}`, seamGeo, matVenom));
        seamGeo.dispose();

        // Fixed outer claw finger curving inward
        const outerFingerGeo = makeTaperedTube(
            [
                [sgn * 0.055 * S * clawBulk, -0.005 * S, 0.26 * S],
                [sgn * 0.072 * S * clawBulk, -0.010 * S, 0.44 * S],
                [-sgn * 0.015 * S, -0.016 * S, 0.60 * S],
                [-sgn * 0.095 * S, -0.020 * S, 0.66 * S]
            ],
            [0.056 * S * clawBulk, 0.044 * S * clawBulk, 0.028 * S, 0.008 * S], 10, 7
        );
        chelaOffset.add(makeMesh(`chela_outer_finger_${side}`, outerFingerGeo, matChitinDark));
        outerFingerGeo.dispose();

        // Articulated movable inner finger (snapping jaw)
        const pincerPivot = markNamedPart(mountPivotAtLocal(`pincer_${side}_pivot`, chelaOffset, [-sgn * 0.052 * S * clawBulk, -0.008 * S, 0.28 * S], {
            role: 'pincer_snap', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-32, 12] : [-12, 32] }
        }));
        const pincerOffset = makeOffsetGroup(pincerPivot, `pincer_${side}_offset`, [0, sgn * 0.14, 0]);
        const innerFingerGeo = makeTaperedTube(
            [
                [0, 0, -0.01 * S],
                [-sgn * 0.038 * S, -0.004 * S, 0.14 * S],
                [sgn * 0.012 * S, -0.010 * S, 0.28 * S],
                [sgn * 0.058 * S, -0.014 * S, 0.35 * S]
            ],
            [0.044 * S * clawBulk, 0.034 * S * clawBulk, 0.022 * S, 0.007 * S], 8, 7
        );
        pincerOffset.add(makeMesh(`chela_inner_finger_${side}`, innerFingerGeo, matChitin));
        innerFingerGeo.dispose();

        // Serrated claw teeth & outer knuckle spikes (carapaceTier >= 1 / >= 2)
        if (carapaceTier >= 1) {
            for (let tIdx = 0; tIdx < 3; tIdx++) {
                const toothGeo = makeLatheProfile([[0, 0], [0.015 * S, 0.008 * S], [0, 0.034 * S]], 5);
                const tooth = makeMesh(`pincer_tooth_${side}_${tIdx + 1}`, toothGeo, matSpike);
                tooth.position.set(sgn * (0.042 - tIdx * 0.028) * S, -0.012 * S, (0.36 + tIdx * 0.085) * S);
                tooth.rotation.set(0, 0, sgn * 1.45);
                chelaOffset.add(tooth);
                toothGeo.dispose();
            }
        }
        if (carapaceTier >= 2) {
            for (let sIdx = 0; sIdx < 2; sIdx++) {
                const spGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.01 * S], [0, 0.072 * S]], 6);
                const sp = makeMesh(`chela_ridge_spike_${side}_${sIdx + 1}`, spGeo, matSpike);
                sp.position.set(sgn * 0.11 * S * clawBulk, 0.035 * S, (0.10 + sIdx * 0.12) * S);
                sp.rotation.set(0.18, 0, -sgn * 1.05);
                chelaOffset.add(sp);
                spGeo.dispose();
            }
        }
    }

    // ---- 4. Eight Articulated Arachnid Walking Legs (4 Pairs via buildMechanicalLeg) ----
    const legSpecs = [
        { idx: 1, zFrac: 0.42, spreadMul: 0.94, zSweep: 0.28 * S, archMul: 1.05 },
        { idx: 2, zFrac: 0.14, spreadMul: 1.06, zSweep: 0.08 * S, archMul: 1.12 },
        { idx: 3, zFrac: -0.16, spreadMul: 1.08, zSweep: -0.12 * S, archMul: 1.10 },
        { idx: 4, zFrac: -0.46, spreadMul: 0.98, zSweep: -0.34 * S, archMul: 1.02 }
    ];
    let frontLegLen = 0;
    let rearLegLen = 0;
    const frontLegZ = L.halfL * legSpecs[0].zFrac;
    const rearLegZ = L.halfL * legSpecs[3].zFrac;

    for (const ls of legSpecs) {
        const zLeg = L.halfL * ls.zFrac;
        const sl = torsoSpec.evalAtZ(zLeg);
        const coxaY = sl.cy - sl.ry * 0.20;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPos = [sgn * (sl.rx * 0.80), coxaY, zLeg];
            const kneePos = [sgn * (sl.rx + L.legSpreadX * 0.56 * ls.spreadMul), coxaY + L.legArchY * ls.archMul, zLeg + ls.zSweep * 0.45];
            const footPos = [sgn * (sl.rx + L.legSpreadX * ls.spreadMul), -L.hipY + 0.022 * S, zLeg + ls.zSweep];

            const leg = buildMechanicalLeg(`leg_${side}${ls.idx}`, bodyPivot, {
                coxaPos, kneePos, footPos,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaAxes: ['y', 'z'],
                coxaRole: 'arachnid_coxa',
                femurRole: 'arachnid_femur',
                kneeRole: 'arachnid_knee',
                coxaLimitsDeg: { y: [-24, 24], z: [-18, 22] },
                femurLimitsDeg: { x: [-28, 32] },
                kneeLimitsDeg: { x: [-38, 28] }
            });
            if (side === 'l' && ls.idx === 1) frontLegLen = leg.legLength;
            if (side === 'l' && ls.idx === 4) rearLegLen = leg.legLength;

            // Coxa socket ball embedded into torso side
            const coxaBallGeo = makeSmoothBlob(L.rJoint * 0.96, { wSeg: 8, hSeg: 6, amp: 0.03 });
            leg.coxaPivot.add(makeMesh(`leg_${side}${ls.idx}_coxa_ball`, coxaBallGeo, matMembrane));
            coxaBallGeo.dispose();

            // Sculpted Femur strut & dorsal chitin guard
            makeStrutBetween(`leg_${side}${ls.idx}_femur_mesh`, [0, 0, 0], leg.femurEndLocal, [0.044 * S, 0.036 * S], matChitin, {
                embed: 0.024 * S, radialSeg: 7, parent: leg.femurHost
            });
            const fMid = [leg.femurEndLocal[0] * 0.5, leg.femurEndLocal[1] * 0.5 + 0.018 * S, leg.femurEndLocal[2] * 0.5];
            const fGuardGeo = makeRoundedBox(0.052 * S, 0.036 * S, leg.femurLength * 0.62, 0.014 * S, 1, 2.2);
            const fGuard = makeMesh(`leg_${side}${ls.idx}_femur_guard`, fGuardGeo, matChitinDark);
            fGuard.position.set(...fMid);
            leg.femurHost.add(fGuard);
            fGuardGeo.dispose();

            // Knee ball joint
            const kneeBallGeo = makeSmoothBlob(L.rJoint * 0.82, { wSeg: 8, hSeg: 6, amp: 0.02 });
            leg.kneePivot.add(makeMesh(`leg_${side}${ls.idx}_knee_ball`, kneeBallGeo, matMembrane));
            kneeBallGeo.dispose();

            // Tapered Tibia + Tarsus + curved claw tip
            const tibMid = [leg.footEndLocal[0] * 0.52, leg.footEndLocal[1] * 0.52 + 0.025 * S, leg.footEndLocal[2] * 0.52];
            const tibGeo = makeTaperedTube(
                [[0, 0, 0], tibMid, leg.footEndLocal],
                [0.038 * S, 0.028 * S, 0.012 * S], 6, 7
            );
            leg.kneePivot.add(makeMesh(`leg_${side}${ls.idx}_tibia_mesh`, tibGeo, matChitinDark));
            tibGeo.dispose();

            const clawTipGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.010 * S], [0, 0.048 * S]], 6);
            const clawTip = makeMesh(`leg_${side}${ls.idx}_tarsus_claw`, clawTipGeo, matSpike);
            clawTip.position.set(leg.footEndLocal[0], leg.footEndLocal[1] + 0.014 * S, leg.footEndLocal[2]);
            clawTip.rotation.x = Math.PI;
            leg.kneePivot.add(clawTip);
            clawTipGeo.dispose();
        }
    }

    // ---- 5. Over-Arching 4-Bone Skinned Metasoma Tail & Venomous Telson Stinger ----
    const tailPts = [
        [0, 0, 0],
        [0, 0.24 * S * L.tailCurl, -0.34 * S],
        [0, 0.66 * S * L.tailCurl, -0.32 * S],
        [0, 1.00 * S * L.tailCurl, -0.02 * S],
        [0, 1.04 * S * L.tailCurl, 0.34 * S]
    ];
    const tailRadii = [0.115 * S, 0.094 * S, 0.080 * S, 0.068 * S, 0.056 * S];

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitinDark, {
        scale: S,
        style: 'terrestrial',
        name: 'scorpion_metasoma_tail',
        zAttach: -L.halfL * 0.78,
        embed: 0.05 * S,
        points: tailPts,
        radii: tailRadii,
        boneCount: 4,
        bonePrefix: 'tail',
        pivotName: 'tail_pivot',
        tubularSeg: 18,
        radialSeg: 8,
        limitsDeg: { x: [-35, 35], y: [-28, 28], z: [-18, 18] }
    });

    for (let bIdx = 0; bIdx < tailRes.bones.length; bIdx++) {
        const bone = tailRes.bones[bIdx];
        registerJoint(bone, {
            role: 'tail_strike', kind: 'skinned_bone', order: 'YXZ',
            axes: ['x', 'y'], limitsDeg: { x: [-34, 34], y: [-24, 24] }
        });

        // Segmented armored chitin ring & dorsal venom barb on each metasoma segment
        const ringScale = 1.0 - bIdx * 0.13;
        const ringGeo = makeRoundedBox(0.185 * S * ringScale, 0.155 * S * ringScale, 0.175 * S * ringScale, 0.042 * S * ringScale, 1, 2.3);
        const ring = makeMesh(`tail_segment_armor_${bIdx + 1}`, ringGeo, bIdx % 2 === 0 ? matChitin : matChitinDark);
        ring.position.set(0, 0.04 * S, 0);
        bone.add(ring);
        ringGeo.dispose();

        if (carapaceTier >= 2) {
            const barbGeo = makeLatheProfile([[0, 0], [0.024 * S * ringScale, 0.01 * S], [0, 0.082 * S * ringScale]], 6);
            const barb = makeMesh(`tail_dorsal_barb_${bIdx + 1}`, barbGeo, matSpike);
            barb.position.set(0, 0.075 * S * ringScale, -0.02 * S);
            barb.rotation.x = -0.55;
            bone.add(barb);
            barbGeo.dispose();
        }
    }

    // Bulbous Venom Vesicle (Telson) & Curved Aculeus Stinger at tailRes.tipBone
    const telsonAnchor = tailRes.caudalAnchorLocal || [0, 0, 0];
    const telsonGroup = makeOffsetGroup(tailRes.tipBone, 'telson_assembly_offset', [0.18, 0, 0], telsonAnchor);

    const bulbGeo = makeSmoothBlob(L.rStinger * 1.42, { wSeg: 12, hSeg: 10, scaleX: 0.92, scaleY: 0.96, scaleZ: 1.38, amp: 0.04, seed: 77 });
    const bulb = markNamedPart(makeMesh('telson_venom_bulb', bulbGeo, matChitin));
    bulb.position.set(0, 0.01 * S, 0.08 * S);
    telsonGroup.add(bulb);
    bulbGeo.dispose();

    // Twin glowing venom glands embedded in the telson vesicle
    for (const sgn of [-1, 1]) {
        const sacGeo = makeSmoothBlob(L.rStinger * (carapaceTier >= 3 ? 0.88 : 0.72), { wSeg: 10, hSeg: 8, scaleX: 0.78, scaleY: 0.82, scaleZ: 1.32, amp: 0.02 });
        const sac = makeMesh(`telson_venom_sac_${sgn > 0 ? 'l' : 'r'}`, sacGeo, matVenom);
        sac.position.set(sgn * 0.048 * S, 0.016 * S, 0.095 * S);
        telsonGroup.add(sac);
        sacGeo.dispose();
    }

    // Razor-curved Aculeus Stinger
    const stingerGeo = makeTaperedTube(
        [
            [0, 0.015 * S, 0.14 * S],
            [0, -0.005 * S, 0.28 * S],
            [0, -0.072 * S, 0.40 * S],
            [0, -0.165 * S, 0.45 * S]
        ],
        [0.042 * S, 0.028 * S, 0.016 * S, 0.004 * S], 10, 8
    );
    telsonGroup.add(markNamedPart(makeMesh('telson_aculeus_stinger', stingerGeo, matSpike)));
    stingerGeo.dispose();

    // Venom droplet glow at stinger tip
    const dropGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, scaleY: 1.35, amp: 0 });
    const drop = makeMesh('telson_venom_droplet', dropGeo, matVenom);
    drop.position.set(0, -0.165 * S, 0.45 * S);
    telsonGroup.add(drop);
    dropGeo.dispose();

    // ---- 6. Standard Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (carapaceTier >= 3 ? 0.048 : 0.030) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.headH * 0.62, L.headLen * 0.25], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.012 * S, 0.12 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('custom_stinger_fx', telsonGroup, [0, -0.168 * S, 0.455 * S], [0.45, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(torsoMesh, { name: 'col_scorpion_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.04 * S });
    addCollider({
        name: 'col_scorpion_pincers', type: 'box', parentNode: bodyPivot,
        center: [0, sFront.cy, L.halfL + 0.46 * S],
        halfExtents: [0.52 * S, 0.16 * S, 0.36 * S], layer: 'creature'
    });
    addCollider({
        name: 'col_scorpion_tail', type: 'capsule', parentNode: bodyPivot,
        center: [0, 0.68 * S * L.tailCurl, -L.halfL * 0.45],
        rot: [0.35, 0, 0], radius: 0.14 * S, height: 0.96 * S * L.tailCurl, axis: 'y', layer: 'creature'
    });

    const avgLegLen = (frontLegLen + rearLegLen) * 0.5;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((frontLegZ - rearLegZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            stridePhaseCount: 4,
            tailLength: Number((1.48 * S * L.tailCurl).toFixed(4))
        }
    });
}