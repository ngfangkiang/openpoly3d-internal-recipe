// Asset: desert_emperor_scorpion | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount | Rig: quadruped_creature (8-leg multiped + articulated claws & overarching stinger tail)
// Visual Direction: Stylized vinyl-chibi armored desert emperor scorpion with localized bioluminescent venom accents

export const meta = {
    id: 'desert_emperor_scorpion',
    name: 'Desert Emperor Scorpion',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'combat_creature'],
    sceneTags: ['scorpion', 'arachnid', 'desert', 'insect', 'monster', 'venom'],
    region: ['arid_desert', 'dungeon'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_emperor', options: ['obsidian_emperor', 'desert_gold', 'crimson_venom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.24, step: 0.04 },
        clawScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Emperor',
            values: { colorway: 'obsidian_emperor', accentColor: '', bodyLength: 1.04, clawScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dune Stalker',
            values: { colorway: 'desert_gold', accentColor: '', bodyLength: 0.90, clawScale: 0.85, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Warlord',
            values: { colorway: 'crimson_venom', accentColor: '', bodyLength: 1.24, clawScale: 1.25, armorTier: 3, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Bioluminescent Hunter',
            values: { colorway: 'obsidian_emperor', accentColor: '#00E5FF', bodyLength: 1.08, clawScale: 1.05, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Golden Goliath',
            values: { colorway: 'desert_gold', accentColor: '#FF9E2C', bodyLength: 1.12, clawScale: 1.15, armorTier: 1, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['giant_scarab_beetle', 'desert_sand_spider', 'ancient_oasis_obelisk', 'venom_fang_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureTail, makeConformedSaddlePad, buildMechanicalLeg,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_emperor', 'desert_gold', 'crimson_venom'], 'obsidian_emperor');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.90, 1.24, 1.04);
    const clawScale = clamp(options.clawScale, 0.80, 1.25, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, clawScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_emperor: {
            chitin: '#282E3A', plate: '#414B5C', belly: '#7C6C5A',
            horn: '#C9B99B', brass: '#D4A24C', venom: '#00E5FF', decal: '#D4A24C'
        },
        desert_gold: {
            chitin: '#B97B35', plate: '#8C5420', belly: '#E2C285',
            horn: '#5A3A22', brass: '#E6B84C', venom: '#FF9E2C', decal: '#5A3A22'
        },
        crimson_venom: {
            chitin: '#7A232D', plate: '#471A24', belly: '#B8846E',
            horn: '#DFD2BD', brass: '#D4A24C', venom: '#FF3B6B', decal: '#E6B84C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_emperor;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.28 * S,
        chestRy: 0.16 * S,
        hipY: 0.30 * S,
        headLen: 0.25 * S,
        headW: 0.27 * S,
        headH: 0.17 * S,
        headY: 0.015 * S,
        headZ: bodyLength * 0.40 * S,
        clawScale,
        clawRootX: 0.20 * S,
        clawRootY: 0.01 * S,
        clawRootZ: bodyLength * 0.36 * S,
        saddleZ: -0.02 * S,
        legFrontZ: bodyLength * 0.22 * S,
        legRearZ: -bodyLength * 0.26 * S,
        rEyeMain: 0.024 * S,
        rEyeSide: 0.013 * S,
        rTailBase: 0.095 * S,
        rTelson: 0.078 * S * (0.94 + clawScale * 0.08)
    });

    const matChitin = makeMat('mat_scorpion_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.36, metalness: 0.14,
        clearcoat: 0.35, clearcoatRoughness: 0.26,
        microTexture: true, microKind: 'scales', weathering: 'subtle'
    });
    const matPlate = makeMat('mat_scorpion_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.48, metalness: 0.10,
        microTexture: true, microKind: 'horn_bone', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_scorpion_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.68, metalness: 0.02,
        microTexture: true, microKind: 'hide_wrinkle'
    });
    const matHorn = makeMat('mat_scorpion_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.72, metalness: 0.04,
        microTexture: true, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_scorpion_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEye = makeMat('mat_scorpion_eye', 'glass_clear', {
        color: '#11151E', roughness: 0.08, metalness: 0.18,
        clearcoat: 0.9, clearcoatRoughness: 0.06
    });
    const matVenom = makeMat('mat_scorpion_venom', 'emissive_core', {
        color: venomHex, roughness: 0.16, metalness: 0.08,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.32,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCarapaceDecal = makeCanvasDecal('mat_scorpion_marking', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decal;
        ctx.fillStyle = pal.decal;
        ctx.lineWidth = w * 0.038;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 0; i < 3; i++) {
            const y = h * (0.24 + i * 0.24);
            ctx.beginPath();
            ctx.moveTo(w * 0.18, y + h * 0.09);
            ctx.lineTo(w * 0.50, y - h * 0.05);
            ctx.lineTo(w * 0.82, y + h * 0.09);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.50, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, roughness: 0.42, metalness: 0.22,
        transparent: true, alphaTest: 0.15, polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_emperor;
        const vHex = rHex(applied.accentColor, p.venom);
        if (matByName.mat_scorpion_chitin) matByName.mat_scorpion_chitin.color.set(p.chitin);
        if (matByName.mat_scorpion_plate) matByName.mat_scorpion_plate.color.set(p.plate);
        if (matByName.mat_scorpion_belly) matByName.mat_scorpion_belly.color.set(p.belly);
        if (matByName.mat_scorpion_horn) matByName.mat_scorpion_horn.color.set(p.horn);
        if (matByName.mat_scorpion_brass) matByName.mat_scorpion_brass.color.set(p.brass);
        if (matByName.mat_scorpion_venom) {
            matByName.mat_scorpion_venom.color.set(vHex);
            setDayEmissive(matByName.mat_scorpion_venom, vHex, 0.32);
            setNightEmissive(matByName.mat_scorpion_venom, vHex, 1.55);
        }
    });

    // ---- 1. Primary Trunk & Layered Mesosoma Carapace ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.78, 0.025 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.04, bellyFlat: 0.22
    });
    const torsoMesh = markNamedPart(makeMesh('scorpion_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 14 }), matChitin));
    bodyPivot.add(torsoMesh);

    // Ventral sternum patch for 3-zone countershading
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const bellyPatch = makeMesh(
        'scorpion_sternum_patch',
        makeCurvedPatch(sMid.rx * 1.45, L.len * 0.68, 0.014 * S, 1 / (sMid.rx * 1.35), 0.12, { segX: 6, segY: 4, oval: 0.85 }),
        matBelly
    );
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, -0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    // Pectines (underside sensory combs)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pectine = makeMesh(
            `scorpion_pectine_${side}`,
            makeRoundedBox(0.11 * S, 0.016 * S, 0.045 * S, 0.005 * S, 1, 2.4),
            matHorn
        );
        pectine.position.set(sgn * 0.095 * S, sMid.botY + 0.008 * S, L.halfL * 0.22);
        pectine.rotation.set(0.12, sgn * -0.45, sgn * 0.16);
        bodyPivot.add(pectine);
    }

    // 6 Overlapping Segmented Chitin Tergites (stepped clearance -> zero Z-fighting)
    const tergiteCount = 6;
    const zMinTerg = -L.halfL * 0.74;
    const zMaxTerg = L.halfL * 0.56;
    const zStepTerg = (zMaxTerg - zMinTerg) / tergiteCount;
    for (let i = 0; i < tergiteCount; i++) {
        const z0 = zMinTerg + i * zStepTerg;
        const z1 = z0 + zStepTerg * 1.12;
        const zCtr = (z0 + z1) * 0.5;
        const clearance = (0.007 + (i % 2) * 0.0045) * S;
        const tergMat = i % 2 === 0 ? matPlate : matChitin;
        const tergMesh = makeMesh(
            `scorpion_tergite_${i + 1}`,
            makeConformedSaddlePad(torsoSpec, z0, z1, {
                segZ: 3, segA: 10, spanAngleDeg: 132 - i * 3, thickness: 0.016 * S, clearance
            }),
            tergMat
        );
        bodyPivot.add(tergMesh);

        // Keep rider_seat zone (|z - L.saddleZ| <= 0.14 * S) clear of dorsal spikes
        if (armorTier >= 1 && Math.abs(zCtr - L.saddleZ) > 0.145 * S) {
            const dorsalPt = torsoSpec.evalSurfaceAt(zCtr, 0, clearance + 0.014 * S);
            const ridgeKnob = makeMesh(
                `tergite_ridge_${i + 1}`,
                makeLatheProfile([[0, 0], [0.024 * S, 0.005 * S], [0.016 * S, 0.028 * S], [0, 0.044 * S]], 7),
                armorTier >= 3 ? matBrass : matHorn
            );
            ridgeKnob.position.set(dorsalPt[0], dorsalPt[1] - 0.010 * S, dorsalPt[2]);
            ridgeKnob.rotation.x = -0.35;
            bodyPivot.add(ridgeKnob);
        }

        // Lateral chitin flange plates
        if (armorTier >= 1 && i >= 1 && i <= 4) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const frame = torsoSpec.evalSurfaceFrameAt(zCtr, sgn * Math.PI * 0.42, 0.004 * S);
                const flankPlate = makeMesh(
                    `flank_scute_${i}_${side}`,
                    makeRoundedBox(0.032 * S, 0.026 * S, zStepTerg * 0.86, 0.008 * S, 1, 2.3),
                    matPlate
                );
                flankPlate.position.set(...frame.pos);
                flankPlate.rotation.set(0, sgn * 0.18, sgn * -0.45);
                bodyPivot.add(flankPlate);
            }
        }
    }

    // Conformed dorsal carapace tribal chevron decal (unobstructed mid-back)
    mountSurfaceDecal('scorpion_dorsal_decal', torsoMesh, matCarapaceDecal, [0.24 * S, 0.28 * S], {
        face: '+y', surfaceOffset: 0.024 * S, offsetUV: [0, 0.02 * S], conformToSurface: 'auto'
    });

    // Hero Asymmetry: Left carapace battle-scarred gold clamp + glowing venom vein
    const scarFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.16, Math.PI * 0.28, 0.014 * S);
    const scarVein = makeMesh(
        'carapace_venom_scar_l',
        makeRoundedBox(0.022 * S, 0.014 * S, 0.13 * S, 0.006 * S, 1, 2.4),
        matVenom
    );
    scarVein.position.set(...scarFrame.pos);
    scarVein.rotation.set(0.10, 0.34, -0.52);
    bodyPivot.add(scarVein);

    const scarClamp = makeMesh(
        'carapace_brass_clasp_l',
        makeRoundedBox(0.044 * S, 0.018 * S, 0.034 * S, 0.006 * S, 1, 2.4),
        matBrass
    );
    scarClamp.position.set(scarFrame.pos[0], scarFrame.pos[1] + 0.006 * S, scarFrame.pos[2] + 0.01 * S);
    scarClamp.rotation.set(0.10, 0.34, -0.52);
    bodyPivot.add(scarClamp);

    // Optional Tier 3 Heavy Shoulder Pauldron Carapace Plates
    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.44, sgn * Math.PI * 0.32, 0.012 * S);
            const pauldron = makeMesh(
                `carapace_pauldron_${side}`,
                makeCurvedPatch(0.14 * S, 0.13 * S, 0.022 * S, 2.4, 1.8, { segX: 6, segY: 5, oval: 0.9 }),
                matBrass
            );
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(-0.35, sgn * 0.55, sgn * -0.42);
            bodyPivot.add(pauldron);
        }
    }

    // ---- 2. Prosoma Head, Ocelli Eyes & Articulated Chelicerae ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, L.headY, L.headZ], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 18], y: [-25, 25], z: [-12, 12] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.56,
        snoutH: L.headH * 0.52,
        snoutDrop: 0.015 * S,
        browRidge: 0.022 * S
    };
    const headMesh = markNamedPart(makeMesh('scorpion_prosoma_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);

    // Median dorsal eye pair + twin lateral eye clusters snapped cleanly onto headSpec
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mainPos = evalCreatureHeadPoint(headSpec, 0.46, sgn * 24, -L.rEyeMain * 0.24);
        const eyeMain = makeMesh(`eye_median_${side}`, makeSmoothBlob(L.rEyeMain, { wSeg: 10, hSeg: 8, scaleZ: 0.78 }), matEye);
        eyeMain.position.set(...mainPos);
        eyeMain.userData.aoOccluder = false;
        eyeMain.userData.aoReceiver = false;
        headPivot.add(eyeMain);

        const browHood = makeMesh(
            `eye_brow_${side}`,
            makeRoundedBox(L.rEyeMain * 2.1, L.rEyeMain * 0.65, L.rEyeMain * 1.9, L.rEyeMain * 0.24, 1, 2.4),
            matPlate
        );
        browHood.position.set(mainPos[0], mainPos[1] + L.rEyeMain * 0.62, mainPos[2] - L.rEyeMain * 0.12);
        browHood.rotation.set(0.18, sgn * 0.26, sgn * -0.22);
        headPivot.add(browHood);

        for (let k = 0; k < 2; k++) {
            const sidePos = evalCreatureHeadPoint(headSpec, 0.68 + k * 0.08, sgn * (48 + k * 10), -L.rEyeSide * 0.22);
            const eyeSide = makeMesh(`eye_lat_${k + 1}_${side}`, makeSmoothBlob(L.rEyeSide, { wSeg: 8, hSeg: 6 }), matEye);
            eyeSide.position.set(...sidePos);
            eyeSide.userData.aoOccluder = false;
            eyeSide.userData.aoReceiver = false;
            headPivot.add(eyeSide);
        }
    }

    // Tier 3 Crown Crest on Prosoma
    if (armorTier >= 3) {
        const crownPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.006 * S);
        const crownCrest = makeMesh(
            'prosoma_crown_crest',
            makeLatheProfile([[0, 0], [0.034 * S, 0.008 * S], [0.022 * S, 0.042 * S], [0, 0.068 * S]], 7),
            matBrass
        );
        crownCrest.position.set(crownPt[0], crownPt[1] - 0.010 * S, crownPt[2]);
        crownCrest.rotation.x = -0.28;
        headPivot.add(crownCrest);
    }

    // Articulated Chelicerae (Jaw Pivot)
    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -L.headH * 0.16, L.headLen * 0.56], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 32] }
    }));
    const mouthGland = makeMesh('mouth_venom_gland', makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, scaleX: 1.3, scaleY: 0.75 }), matVenom);
    mouthGland.position.set(0, -0.006 * S, 0.015 * S);
    jawPivot.add(mouthGland);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fangGeo = makeTaperedTube(
            [[sgn * 0.026 * S, 0, -0.018 * S], [sgn * 0.044 * S, -0.006 * S, 0.042 * S], [sgn * 0.016 * S, -0.022 * S, 0.088 * S]],
            [0.020 * S, 0.015 * S, 0.004 * S],
            8, 7
        );
        jawPivot.add(makeMesh(`chelicera_${side}`, fangGeo, matHorn));
    }

    // ---- 3. Oversized Articulated Pedipalps / Claws ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cS = L.clawScale * S;
        const clawPivot = markNamedPart(makeBonePivot(`claw_${side}_pivot`, bodyPivot, [sgn * L.clawRootX, L.clawRootY, L.clawRootZ], {
            role: 'pedipalp_arm', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 30], y: [-35, 35], z: [-20, 20] }
        }));
        const clawOff = makeOffsetGroup(clawPivot, `claw_${side}_offset`, { rot: [0.06, sgn * 0.24, sgn * -0.08], pos: [0, 0, 0] });

        // Coxa ball socket + sculpted femur/patella arm
        const coxaBall = makeMesh(`claw_coxa_${side}`, makeSmoothBlob(0.058 * cS, { wSeg: 8, hSeg: 6 }), matPlate);
        coxaBall.position.set(0, 0, -0.012 * cS);
        clawOff.add(coxaBall);

        const armEnd = [sgn * 0.25 * cS, 0.03 * cS, 0.28 * cS];
        const armGeo = makeTaperedTube(
            [[0, 0, -0.015 * cS], [sgn * 0.16 * cS, 0.02 * cS, 0.08 * cS], [sgn * 0.24 * cS, 0.035 * cS, 0.19 * cS], armEnd],
            [0.046 * cS, 0.052 * cS, 0.058 * cS, 0.050 * cS],
            12, 9
        );
        clawOff.add(makeMesh(`claw_arm_${side}`, armGeo, matChitin));

        // Elbow armor cuff
        if (armorTier >= 2) {
            const elbowCuff = makeMesh(
                `claw_elbow_armor_${side}`,
                makeRoundedBox(0.095 * cS, 0.078 * cS, 0.115 * cS, 0.022 * cS, 1, 2.4),
                matBrass
            );
            elbowCuff.position.set(sgn * 0.19 * cS, 0.034 * cS, 0.135 * cS);
            elbowCuff.rotation.set(0.08, sgn * -0.45, sgn * -0.15);
            clawOff.add(elbowCuff);
        }

        // Articulated Chela (Pincer) Pivot
        const pincerPivot = markNamedPart(makeBonePivot(`pincer_${side}_pivot`, clawOff, armEnd, {
            role: 'pincer_wrist', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 26], y: [-32, 32] }
        }));
        const pincerOff = makeOffsetGroup(pincerPivot, `pincer_${side}_offset`, { rot: [0.05, sgn * -0.52, sgn * 0.12], pos: [0, 0, 0] });

        // Bulbous vinyl-chunky chela palm
        const palmMesh = makeMesh(
            `pincer_palm_${side}`,
            makeSmoothBlob(0.115 * cS, { wSeg: 12, hSeg: 9, scaleX: 0.92, scaleY: 0.72, scaleZ: 1.38 }),
            matChitin
        );
        palmMesh.position.set(0, 0, 0.095 * cS);
        pincerOff.add(palmMesh);

        // Dorsal chela ridge keel + glowing venom boss at armorTier >= 2
        const palmKeel = makeMesh(
            `pincer_keel_${side}`,
            makeRoundedBox(0.058 * cS, 0.034 * cS, 0.19 * cS, 0.012 * cS, 1, 2.4),
            matPlate
        );
        palmKeel.position.set(sgn * 0.022 * cS, 0.068 * cS, 0.092 * cS);
        palmKeel.rotation.set(-0.08, sgn * -0.12, sgn * -0.25);
        pincerOff.add(palmKeel);

        if (armorTier >= 2) {
            const venomBoss = makeMesh(
                `pincer_venom_boss_${side}`,
                makeSmoothBlob(0.028 * cS, { wSeg: 8, hSeg: 6, scaleY: 0.55, scaleZ: 1.45 }),
                matVenom
            );
            venomBoss.position.set(sgn * 0.038 * cS, 0.082 * cS, 0.095 * cS);
            pincerOff.add(venomBoss);
        }

        // Fixed outer finger curving inward
        const fixedFinger = makeMesh(
            `pincer_finger_fixed_${side}`,
            makeTaperedTube(
                [[sgn * 0.042 * cS, 0.008 * cS, 0.18 * cS], [sgn * 0.055 * cS, 0.006 * cS, 0.30 * cS], [sgn * 0.005 * cS, 0.002 * cS, 0.40 * cS]],
                [0.042 * cS, 0.028 * cS, 0.007 * cS],
                10, 8
            ),
            matPlate
        );
        pincerOff.add(fixedFinger);

        // Articulated inner movable jaw finger
        const jawFingerPivot = makeBonePivot(`pincer_jaw_${side}_pivot`, pincerOff, [sgn * -0.042 * cS, -0.004 * cS, 0.185 * cS], {
            role: 'pincer_snap', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-32, 8] : [-8, 32] }
        });
        const movFinger = makeMesh(
            `pincer_finger_mov_${side}`,
            makeTaperedTube(
                [[0, 0, -0.015 * cS], [sgn * -0.038 * cS, -0.002 * cS, 0.10 * cS], [sgn * 0.025 * cS, 0.002 * cS, 0.195 * cS]],
                [0.034 * cS, 0.024 * cS, 0.006 * cS],
                9, 7
            ),
            matHorn
        );
        jawFingerPivot.add(movFinger);

        // Hero Asymmetry: Battle-trophy brass band on right pincer palm
        if (side === 'r') {
            const trophyRing = makeMesh(
                'pincer_trophy_band_r',
                makeLatheProfile([
                    [0.082 * cS, -0.018 * cS], [0.108 * cS, -0.016 * cS],
                    [0.108 * cS, 0.016 * cS], [0.082 * cS, 0.018 * cS], [0.082 * cS, -0.018 * cS]
                ], 12),
                matBrass
            );
            trophyRing.position.set(0, 0, 0.045 * cS);
            trophyRing.rotation.x = Math.PI * 0.5;
            pincerOff.add(trophyRing);
        }
    }

    // ---- 4. Eight Articulated Arachnid Legs (leg_l1..4, leg_r1..4) ----
    const legConfigs = [
        { idx: 1, zFrac: 0.44, yawDeg: 34, reachX: 0.46, reachZ: 0.24, kneeLift: 0.16, rBase: 0.034 },
        { idx: 2, zFrac: 0.14, yawDeg: 10, reachX: 0.52, reachZ: 0.08, kneeLift: 0.18, rBase: 0.036 },
        { idx: 3, zFrac: -0.18, yawDeg: -14, reachX: 0.54, reachZ: -0.10, kneeLift: 0.19, rBase: 0.038 },
        { idx: 4, zFrac: -0.50, yawDeg: -38, reachX: 0.50, reachZ: -0.32, kneeLift: 0.18, rBase: 0.036 }
    ];

    let sumFrontLeg = 0;
    let sumRearLeg = 0;
    for (const cfg of legConfigs) {
        const zRoot = L.halfL * cfg.zFrac;
        const sLeg = torsoSpec.evalAtZ(zRoot);
        const coxaY = sLeg.cy - sLeg.ry * 0.26;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPos = [sgn * (sLeg.rx * 0.84), coxaY, zRoot];
            const kneePos = [
                coxaPos[0] + sgn * cfg.reachX * 0.52 * S,
                coxaY + cfg.kneeLift * S,
                zRoot + cfg.reachZ * 0.48 * S
            ];
            const footPos = [
                coxaPos[0] + sgn * cfg.reachX * S,
                -L.hipY,
                zRoot + cfg.reachZ * S
            ];
            const legRig = buildMechanicalLeg(`leg_${side}${cfg.idx}`, bodyPivot, {
                coxaPos,
                kneePos,
                footPos,
                yawDeg: sgn * cfg.yawDeg,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaAxes: ['y'],
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { z: sgn > 0 ? [-28, 35] : [-35, 28] },
                kneeLimitsDeg: { z: sgn > 0 ? [-40, 25] : [-25, 40] }
            });
            if (side === 'l') {
                if (cfg.idx <= 2) sumFrontLeg += legRig.legLength;
                else sumRearLeg += legRig.legLength;
            }

            // Coxa socket embedded cleanly into torso
            const coxaMesh = makeMesh(`leg_${side}${cfg.idx}_coxa`, makeSmoothBlob(cfg.rBase * 1.18 * S, { wSeg: 8, hSeg: 6 }), matPlate);
            coxaMesh.position.set(sgn * -0.015 * S, 0, 0);
            legRig.coxaPivot.add(coxaMesh);

            // Sculpted curved femur
            const fEnd = legRig.femurEndLocal;
            const fMid = [fEnd[0] * 0.5, fEnd[1] * 0.5 + 0.024 * S, fEnd[2] * 0.5];
            const femurGeo = makeTaperedTube(
                [[sgn * -0.015 * S, 0, 0], fMid, fEnd],
                [cfg.rBase * 1.05 * S, cfg.rBase * 0.92 * S, cfg.rBase * 0.82 * S],
                8, 7
            );
            legRig.femurHost.add(makeMesh(`leg_${side}${cfg.idx}_femur`, femurGeo, matChitin));

            // Knee cap joint
            const kneeCap = makeMesh(`leg_${side}${cfg.idx}_knee_cap`, makeSmoothBlob(cfg.rBase * 0.96 * S, { wSeg: 8, hSeg: 6 }), armorTier >= 2 ? matBrass : matPlate);
            legRig.kneePivot.add(kneeCap);

            // Sculpted tibia + pointed tarsus claw planting on y = 0
            const tEnd = legRig.footEndLocal;
            const tMid = [tEnd[0] * 0.55, tEnd[1] * 0.45, tEnd[2] * 0.55];
            const tibiaGeo = makeTaperedTube(
                [[0, 0, 0], tMid, [tEnd[0] * 0.88, tEnd[1] + 0.045 * S, tEnd[2] * 0.88], tEnd],
                [cfg.rBase * 0.84 * S, cfg.rBase * 0.68 * S, cfg.rBase * 0.42 * S, 0.010 * S],
                10, 7
            );
            legRig.kneePivot.add(makeMesh(`leg_${side}${cfg.idx}_tibia`, tibiaGeo, matPlate));

            // Tarsus ground pad / claw tip
            const clawTip = makeMesh(
                `leg_${side}${cfg.idx}_claw`,
                makeLatheProfile([[0, 0], [0.016 * S, 0.008 * S], [0.012 * S, 0.028 * S], [0, 0.042 * S]], 6),
                matHorn
            );
            clawTip.position.set(tEnd[0], tEnd[1] + 0.018 * S, tEnd[2]);
            clawTip.rotation.x = Math.PI;
            legRig.kneePivot.add(clawTip);
        }
    }

    // ---- 5. Overarching Segmented Scorpion Tail (Metasoma + Telson Stinger) ----
    const tailPoints = [
        [0, 0, 0],
        [0, 0.05 * S, -0.22 * S],
        [0, 0.28 * S, -0.35 * S],
        [0, 0.56 * S, -0.24 * S],
        [0, 0.72 * S, 0.02 * S]
    ];
    const tailRadii = [
        L.rTailBase,
        L.rTailBase * 0.86,
        L.rTailBase * 0.74,
        L.rTailBase * 0.64,
        L.rTailBase * 0.52
    ];
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitin, {
        scale: S,
        style: 'terrestrial',
        name: 'scorpion_tail',
        zAttach: -L.halfL * 0.78,
        points: tailPoints,
        radii: tailRadii,
        boneCount: 4,
        bonePrefix: 'tail',
        tubularSeg: 18,
        radialSeg: 10
    });

    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, {
            role: 'tail_strike', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-30, 35], y: [-28, 28] }
        });
        // Sculpted chitin segment armor collar on each metasoma joint
        const segR = tailRadii[Math.min(i, tailRadii.length - 1)] * 1.12;
        const collar = makeMesh(
            `tail_segment_ring_${i + 1}`,
            makeRoundedBox(segR * 2.05, segR * 1.65, segR * 1.45, segR * 0.35, 1, 2.3),
            i % 2 === 0 ? matPlate : matChitin
        );
        collar.rotation.x = (i * 0.42) + (rand() - 0.5) * 0.04;
        b.add(collar);

        if (armorTier >= 2 && i >= 1) {
            const dorsalFin = makeMesh(
                `tail_dorsal_spine_${i + 1}`,
                makeLatheProfile([[0, 0], [0.020 * S, 0.004 * S], [0.012 * S, 0.026 * S], [0, 0.042 * S]], 6),
                armorTier >= 3 ? matBrass : matHorn
            );
            dorsalFin.position.set(0, segR * 0.75, 0);
            dorsalFin.rotation.x = -0.55;
            b.add(dorsalFin);
        }
    }

    // Bulbous Telson (Venom Sac) & Curved Razor Stinger (Aculeus) mounted at tail tip
    const telsonAnchor = tailRes.caudalAnchorLocal || [0, 0, 0];
    const telsonGroup = makeOffsetGroup(tailRes.tipBone, 'telson_stinger_offset', { rot: [0.22, 0, 0], pos: telsonAnchor });

    const telsonBulb = makeMesh(
        'scorpion_telson_bulb',
        makeSmoothBlob(L.rTelson, { wSeg: 12, hSeg: 9, scaleX: 0.92, scaleY: 0.96, scaleZ: 1.32 }),
        matPlate
    );
    telsonBulb.position.set(0, 0.012 * S, 0.055 * S);
    telsonGroup.add(telsonBulb);

    // Localized glowing venom sac inlays on telson sides
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const venomSac = makeMesh(
            `telson_venom_sac_${side}`,
            makeSmoothBlob(L.rTelson * 0.44, { wSeg: 8, hSeg: 6, scaleX: 0.55, scaleY: 0.80, scaleZ: 1.35 }),
            matVenom
        );
        venomSac.position.set(sgn * L.rTelson * 0.70, 0.016 * S, 0.058 * S);
        telsonGroup.add(venomSac);
    }

    // Collar ring between telson and stinger barb
    const barbCollar = makeMesh(
        'telson_barb_collar',
        makeLatheProfile([
            [0, -0.012 * S], [L.rTelson * 0.52, -0.012 * S],
            [L.rTelson * 0.56, 0.010 * S], [0, 0.012 * S]
        ], 10),
        armorTier >= 2 ? matBrass : matChitin
    );
    barbCollar.position.set(0, 0.008 * S, 0.135 * S);
    barbCollar.rotation.x = Math.PI * 0.5;
    telsonGroup.add(barbCollar);

    // Curved Venom Stinger (Aculeus)
    const stingerGeo = makeTaperedTube(
        [
            [0, 0.006 * S, 0.125 * S],
            [0, -0.018 * S, 0.215 * S],
            [0, -0.072 * S, 0.275 * S],
            [0, -0.145 * S, 0.265 * S]
        ],
        [0.032 * S, 0.022 * S, 0.012 * S, 0.003 * S],
        12, 8
    );
    telsonGroup.add(markNamedPart(makeMesh('scorpion_stinger_aculeus', stingerGeo, matHorn)));

    // Glowing venom drop at stinger tip
    const stingerTipGlow = makeMesh(
        'stinger_venom_drop',
        makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, scaleY: 1.35 }),
        matVenom
    );
    stingerTipGlow.position.set(0, -0.142 * S, 0.265 * S);
    telsonGroup.add(stingerTipGlow);

    // ---- 6. Standard Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.headH * 0.56, L.headLen * 0.22], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.012 * S, 0.085 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_scorpion_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.04 * S });
    addCollider({
        name: 'col_scorpion_claws',
        type: 'box',
        parentNode: bodyPivot,
        center: [0, 0.02 * S, L.halfL * 0.92],
        halfExtents: [0.42 * S * L.clawScale, 0.14 * S, 0.28 * S * L.clawScale],
        layer: 'creature'
    });
    addCollider({
        name: 'col_scorpion_tail',
        type: 'capsule',
        parentNode: tailRes.bones[2],
        center: [0, 0.12 * S, 0.04 * S],
        radius: 0.11 * S,
        height: 0.42 * S,
        axis: 'y',
        layer: 'creature'
    });

    const frontLegLen = sumFrontLeg * 0.5;
    const rearLegLen = sumRearLeg * 0.5;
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
            axleSpan: Number((L.legFrontZ - L.legRearZ).toFixed(4)),
            stridePhaseCount: 4
        }
    });
}