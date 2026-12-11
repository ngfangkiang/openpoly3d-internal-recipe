// Asset: leviathan | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: Hydrodynamic torso, osteoderm carapace, angler/coral/armored crests, 4-bone propulsion tail, asymmetric harpoon trophy.

export const meta = {
    id: 'leviathan',
    name: 'Abyssal Sea Leviathan',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_lure', 'boss_aquatic'],
    sceneTags: ['aquatic', 'leviathan', 'sea_serpent', 'underwater', 'abyssal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_teal', options: ['abyssal_teal', 'coral_emperor', 'void_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.75, step: 0.15 },
        finSpan: { type: 'number', group: 'proportion', default: 0.54, min: 0.40, max: 0.70, step: 0.06 },
        crestStyle: { type: 'select', group: 'structure', default: 'angler_crown', options: ['angler_crown', 'coral_horns', 'armored_ridge'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Leviathan', values: { colorway: 'abyssal_teal', accentColor: '', bodyLength: 1.45, finSpan: 0.54, crestStyle: 'angler_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Reef Hatchling', values: { colorway: 'coral_emperor', accentColor: '', bodyLength: 1.20, finSpan: 0.40, crestStyle: 'coral_horns', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dreadnought Wyrm', values: { colorway: 'void_obsidian', accentColor: '', bodyLength: 1.75, finSpan: 0.70, crestStyle: 'armored_ridge', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Hunt', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', bodyLength: 1.50, finSpan: 0.58, crestStyle: 'angler_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Sovereign', values: { colorway: 'coral_emperor', accentColor: '#FF9E2C', bodyLength: 1.60, finSpan: 0.64, crestStyle: 'coral_horns', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_angler_sentinel', 'sunken_coral_altar', 'deep_sea_manta_mount', 'barnacle_anchor_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        makeConformedHeadArmor, buildCreatureFacialFeatures, buildCreatureFin, buildCreatureTail,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_teal', 'coral_emperor', 'void_obsidian'], 'abyssal_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.20, 1.75, 1.45);
    const finSpan = clamp(options.finSpan, 0.40, 0.70, 0.54);
    const crestStyle = pick(options.crestStyle, ['angler_crown', 'coral_horns', 'armored_ridge'], 'angler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        abyssal_teal: { body: '#1A4B5C', belly: '#87B5C2', carapace: '#12313D', fin: '#2A7B8C', bone: '#DCE3DE', brass: '#D4A24C', glow: '#00E5FF' },
        coral_emperor: { body: '#C94E3E', belly: '#F7D7B8', carapace: '#7A2E2A', fin: '#E69B3A', bone: '#F2E5CF', brass: '#D4A24C', glow: '#FF9E2C' },
        void_obsidian: { body: '#272247', belly: '#756C99', carapace: '#17142B', fin: '#4F3B82', bone: '#C9C4D6', brass: '#B89352', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.26 * S,
        chestRy: 0.30 * S,
        headLen: 0.50 * S,
        craniumW: 0.34 * S,
        craniumH: 0.28 * S,
        snoutW: 0.24 * S,
        snoutH: 0.17 * S,
        finSpan: finSpan * S,
        tailLen: 0.82 * S
    });

    const matBody = makeMat('mat_leviathan_body', 'organic_skin', {
        color: pal.body, roughness: 0.40, metalness: 0.06, microKind: 'scales'
    });
    const matBelly = makeMat('mat_leviathan_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matCarapace = makeMat('mat_leviathan_carapace', 'stone_mineral', {
        color: pal.carapace, roughness: 0.78, metalness: 0.04, microKind: 'horn_bone'
    });
    const matFin = makeMat('mat_leviathan_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.46, metalness: 0.05
    });
    const matBone = makeMat('mat_leviathan_bone', 'secondary_trim', {
        color: pal.bone, roughness: 0.70, metalness: 0.03, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_leviathan_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_leviathan_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_leviathan_body) matByName.mat_leviathan_body.color.set(p.body);
        if (matByName.mat_leviathan_belly) matByName.mat_leviathan_belly.color.set(p.belly);
        if (matByName.mat_leviathan_carapace) matByName.mat_leviathan_carapace.color.set(p.carapace);
        if (matByName.mat_leviathan_fin) matByName.mat_leviathan_fin.color.set(p.fin);
        if (matByName.mat_leviathan_bone) matByName.mat_leviathan_bone.color.set(p.bone);
        if (matByName.mat_leviathan_brass) matByName.mat_leviathan_brass.color.set(p.brass);
        if (matByName.mat_leviathan_glow) {
            matByName.mat_leviathan_glow.color.set(g);
            setDayEmissive(matByName.mat_leviathan_glow, g, 0.42);
            setNightEmissive(matByName.mat_leviathan_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.58, 0.035 * S, {
        dorsalRidge: 0.12, sternalKeel: 0.15, bellyFlat: 0.08
    });
    bodyPivot.add(markNamedPart(makeMesh('leviathan_torso', torsoSpec.makeTorsoGeo(), matBody)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.26, L.len * 0.58, 0.012 * S, 1 / (sMid.rx * 1.04), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('leviathan_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.004 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const ventralZs = [0.36, 0.18, 0.0, -0.18, -0.34];
    for (const [idx, zFrac] of ventralZs.entries()) {
        const zPos = zFrac * L.halfL;
        const sl = torsoSpec.evalAtZ(zPos);
        const scuteGeo = makeRoundedBox(sl.rx * 0.92, 0.018 * S, 0.11 * S, 0.007 * S, 2, 2.3);
        const scute = makeMesh(`leviathan_ventral_scute_${idx + 1}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.002 * S, zPos);
        scute.rotation.x = 0.08;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    const dorsalZs = [0.56, 0.30, 0.04, -0.22, -0.46];
    for (const [idx, zFrac] of dorsalZs.entries()) {
        const zPos = zFrac * L.halfL;
        const frame = torsoSpec.evalSurfaceFrameAt(zPos, 0, -0.008 * S);
        const sl = torsoSpec.evalAtZ(zPos);
        const plateW = sl.rx * (1.18 - idx * 0.07);
        const plateD = 0.15 * S * (1.0 - idx * 0.05);
        const plateGeo = makeRoundedBox(plateW, 0.032 * S, plateD, 0.012 * S, 2, 2.25, 0.84);
        const plate = makeMesh(`leviathan_dorsal_plate_${idx + 1}`, plateGeo, matCarapace);
        plate.position.set(frame.pos[0], frame.pos[1] + 0.006 * S, frame.pos[2]);
        plate.rotation.set(frame.rotLongitudinal[0] - 0.10, 0, 0);
        bodyPivot.add(plate);
        plateGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (const [gIdx, zOff] of [0.56, 0.45, 0.34].entries()) {
            const gPt = torsoSpec.evalSurfaceAt(L.halfL * zOff, sgn * (96 * Math.PI / 180), 0.003 * S);
            const gH = (0.088 - gIdx * 0.010) * S;
            const gillGeo = makeTaperedTube(
                [[0, gH, 0.022 * S], [sgn * 0.014 * S, 0, 0], [0, -gH, 0.022 * S]],
                [0.009 * S, 0.015 * S, 0.009 * S],
                8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const gill = makeMesh(`leviathan_gill_${sideTag}_${gIdx + 1}`, gillGeo, matCarapace);
            gill.position.set(gPt[0], gPt[1], gPt[2]);
            bodyPivot.add(gill);
            gillGeo.dispose();
        }

        const photoZs = [0.22, 0.04, -0.14, -0.32, -0.50];
        for (const [pIdx, zFrac] of photoZs.entries()) {
            const pPt = torsoSpec.evalSurfaceAt(L.halfL * zFrac, sgn * (82 * Math.PI / 180), -0.002 * S);
            const rNode = (0.018 - pIdx * 0.0015) * S;
            const node = makeMesh(`leviathan_photophore_${sideTag}_${pIdx + 1}`, makeFaceted(new THREE.OctahedronGeometry(rNode, 0)), matGlow, false);
            node.position.set(pPt[0], pPt[1], pPt[2]);
            node.scale.set(0.65, 0.9, 1.35);
            bodyPivot.add(node);
        }
    }

    const trophyPt = torsoSpec.evalSurfaceAt(L.halfL * 0.14, 52 * Math.PI / 180, -0.006 * S);
    const harpoonCollarGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.024 * S], [0, 0.024 * S]], 8);
    const harpoonCollar = makeMesh('leviathan_harpoon_scar_base', harpoonCollarGeo, matBrass);
    harpoonCollar.position.set(trophyPt[0], trophyPt[1], trophyPt[2]);
    harpoonCollar.rotation.set(0.25, 0.18, -0.78);
    bodyPivot.add(harpoonCollar);
    harpoonCollarGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.034 * S, 0.0085 * S, 7, 14);
    const shackle = makeMesh('leviathan_harpoon_ring', shackleGeo, matBrass);
    shackle.position.set(trophyPt[0] + 0.024 * S, trophyPt[1] + 0.024 * S, trophyPt[2] - 0.006 * S);
    shackle.rotation.set(0.52, 0.40, 0.35);
    bodyPivot.add(shackle);
    shackleGeo.dispose();

    for (const [bIdx, bCfg] of [[0.06, 42, 0.022], [-0.04, 58, 0.017], [0.10, 66, 0.015]].entries()) {
        const bPt = torsoSpec.evalSurfaceAt(L.halfL * bCfg[0], bCfg[1] * Math.PI / 180, -0.005 * S);
        const rBarn = bCfg[2] * S;
        const barnGeo = makeLatheProfile([[0, 0], [rBarn, 0], [rBarn * 0.72, rBarn * 1.15], [rBarn * 0.42, rBarn * 1.25], [0, rBarn * 0.85]], 7);
        const barn = makeMesh(`leviathan_barnacle_${bIdx + 1}`, barnGeo, matBone);
        barn.position.set(bPt[0], bPt[1], bPt[2]);
        barn.rotation.set((rand() - 0.5) * 0.18, rand() * 0.6, -0.68 + (rand() - 0.5) * 0.14);
        bodyPivot.add(barn);
        barnGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.035 * S,
        browRidge: 0.024 * S,
        cheekboneFlare: 0.028 * S
    };
    const headMesh = markNamedPart(makeMesh('leviathan_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const browArmorGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.08, tEnd: 0.66, spanAngleDeg: 112, thickness: 0.018 * S, clearance: 0.005 * S, crestHeight: 0.018 * S
    });
    headPivot.add(makeMesh('leviathan_brow_carapace', browArmorGeo, matCarapace));
    browArmorGeo.dispose();

    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matBody, trim: matCarapace, horn: matBone },
        { archetypeRole: 'abyssal_predator', irisColor: glowHex, pupilShape: 'slit', fangPairs: 3, jawOpenRatio: 0.20 }
    );

    const barbelHost = face?.jawHost || headPivot;
    for (const sgn of [-1, 1]) {
        const barbGeo = makeTaperedTube(
            [
                [sgn * 0.065 * S, -0.022 * S, 0.16 * S],
                [sgn * 0.155 * S, -0.065 * S, 0.08 * S],
                [sgn * 0.220 * S, -0.095 * S, -0.06 * S],
                [sgn * 0.190 * S, -0.080 * S, -0.18 * S]
            ],
            [0.015 * S, 0.012 * S, 0.008 * S, 0.004 * S],
            12, 6
        );
        barbelHost.add(makeMesh(`leviathan_chin_barbel_${sgn > 0 ? 'l' : 'r'}`, barbGeo, matBone));
        barbGeo.dispose();
    }

    if (crestStyle === 'angler_crown') {
        const lureOrigin = evalCreatureHeadPoint(headSpec, 0.34, 0, -0.012 * S);
        const lureGeo = makeTaperedTube(
            [
                lureOrigin,
                [0, L.craniumH * 0.65 + 0.15 * S, 0.24 * S],
                [0, L.craniumH * 0.60 + 0.14 * S, 0.48 * S],
                [0, L.craniumH * 0.48 + 0.06 * S, 0.58 * S]
            ],
            [0.015 * S, 0.011 * S, 0.008 * S, 0.005 * S],
            14, 6
        );
        headPivot.add(makeMesh('leviathan_lure_stalk', lureGeo, matCarapace));
        lureGeo.dispose();

        const lureCapGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.012 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 8);
        const lureCap = makeMesh('leviathan_lure_socket', lureCapGeo, matBrass);
        lureCap.position.set(0, L.craniumH * 0.48 + 0.048 * S, 0.58 * S);
        headPivot.add(lureCap);
        lureCapGeo.dispose();

        const bulb = makeMesh('leviathan_lure_bulb', makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)), matGlow, false);
        bulb.position.set(0, L.craniumH * 0.48 + 0.018 * S, 0.58 * S);
        bulb.scale.set(0.88, 1.25, 0.88);
        headPivot.add(bulb);

        for (const [cIdx, angDeg] of [-36, 0, 36].entries()) {
            const cPt = evalCreatureHeadPoint(headSpec, 0.20, angDeg, -0.010 * S);
            const sgnX = angDeg === 0 ? 0 : Math.sign(angDeg);
            const spineGeo = makeTaperedTube(
                [cPt, [cPt[0] + sgnX * 0.06 * S, cPt[1] + 0.08 * S, cPt[2] - 0.12 * S], [cPt[0] + sgnX * 0.09 * S, cPt[1] + 0.11 * S, cPt[2] - 0.24 * S]],
                [0.016 * S, 0.010 * S, 0.004 * S],
                8, 6
            );
            headPivot.add(makeMesh(`leviathan_crown_spine_${cIdx + 1}`, spineGeo, cIdx === 1 ? matGlow : matFin));
            spineGeo.dispose();
        }
    } else if (crestStyle === 'coral_horns') {
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const hPt = evalCreatureHeadPoint(headSpec, 0.26, sgn * 44, -0.012 * S);
            const mainHornGeo = makeTaperedTube(
                [
                    hPt,
                    [hPt[0] + sgn * 0.09 * S, hPt[1] + 0.08 * S, hPt[2] - 0.10 * S],
                    [hPt[0] + sgn * 0.16 * S, hPt[1] + 0.18 * S, hPt[2] - 0.24 * S],
                    [hPt[0] + sgn * 0.14 * S, hPt[1] + 0.26 * S, hPt[2] - 0.34 * S]
                ],
                [0.026 * S, 0.020 * S, 0.013 * S, 0.005 * S],
                12, 7
            );
            headPivot.add(makeMesh(`leviathan_coral_horn_${sideTag}`, mainHornGeo, matBone));
            mainHornGeo.dispose();

            const tineGeo = makeTaperedTube(
                [
                    [hPt[0] + sgn * 0.11 * S, hPt[1] + 0.11 * S, hPt[2] - 0.14 * S],
                    [hPt[0] + sgn * 0.20 * S, hPt[1] + 0.14 * S, hPt[2] - 0.12 * S],
                    [hPt[0] + sgn * 0.25 * S, hPt[1] + 0.21 * S, hPt[2] - 0.14 * S]
                ],
                [0.014 * S, 0.010 * S, 0.004 * S],
                8, 6
            );
            headPivot.add(makeMesh(`leviathan_coral_tine_${sideTag}`, tineGeo, matGlow));
            tineGeo.dispose();
        }
        const nasalPt = evalCreatureHeadPoint(headSpec, 0.72, 0, -0.008 * S);
        const nasalGeo = makeTaperedTube(
            [nasalPt, [0, nasalPt[1] + 0.05 * S, nasalPt[2] + 0.03 * S], [0, nasalPt[1] + 0.09 * S, nasalPt[2] - 0.02 * S]],
            [0.018 * S, 0.011 * S, 0.004 * S],
            8, 6
        );
        headPivot.add(makeMesh('leviathan_nasal_horn', nasalGeo, matBone));
        nasalGeo.dispose();
    } else {
        const keelGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.32 * S, 0.018 * S, 2, 2.2, 0.72);
        const keel = makeMesh('leviathan_armored_keel', keelGeo, matCarapace);
        keel.position.set(0, L.craniumH * 0.56, 0.12 * S);
        keel.rotation.x = -0.18;
        headPivot.add(keel);
        keelGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const cheekPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 72, -0.006 * S);
            const cheekPlateGeo = makeRoundedBox(0.034 * S, 0.095 * S, 0.19 * S, 0.010 * S, 2, 2.25);
            const cheekPlate = makeMesh(`leviathan_cheek_guard_${sideTag}`, cheekPlateGeo, matCarapace);
            cheekPlate.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
            cheekPlate.rotation.set(0, sgn * 0.22, sgn * -0.18);
            headPivot.add(cheekPlate);
            cheekPlateGeo.dispose();

            const browPt = evalCreatureHeadPoint(headSpec, 0.18, sgn * 32, -0.008 * S);
            const spikeGeo = makeTaperedTube(
                [browPt, [browPt[0] + sgn * 0.05 * S, browPt[1] + 0.07 * S, browPt[2] - 0.16 * S]],
                [0.022 * S, 0.006 * S],
                8, 6
            );
            headPivot.add(makeMesh(`leviathan_occipital_spike_${sideTag}`, spikeGeo, matBone));
            spikeGeo.dispose();
        }
    }

    buildCreatureFin('leviathan_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: 0.34 * S, zEnd: -0.36 * S,
        finSpan: L.finSpan * 0.72, sweepBack: 0.26 * S, rayMat: matGlow, parent: bodyPivot
    });

    const finPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (108 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));
        finPivots[side] = finPivot;

        const shoulderCapGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.15 * S, 0.020 * S, 2, 2.35);
        const shoulderCap = makeMesh(`leviathan_pectoral_collar_${side}`, shoulderCapGeo, matCarapace);
        shoulderCap.position.set(sgn * 0.022 * S, 0.006 * S, 0);
        finPivot.add(shoulderCap);
        shoulderCapGeo.dispose();

        buildCreatureFin(`leviathan_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.15 * S, zEnd: -0.15 * S,
            finSpan: L.finSpan, sweepBack: 0.22 * S, rayMat: matCarapace, parent: finPivot
        });

        const pelvPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.38, sgn * (118 * Math.PI / 180), -0.016 * S);
        const pelvGroup = makeMesh(
            `leviathan_pelvic_fin_${side}`,
            makeTaperedTube(
                [[0, 0, 0.03 * S], [sgn * 0.12 * S, -0.05 * S, -0.05 * S], [sgn * 0.20 * S, -0.08 * S, -0.15 * S]],
                [0.022 * S, 0.015 * S, 0.005 * S],
                8, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }
            ),
            matFin
        );
        pelvGroup.position.set(pelvPt[0], pelvPt[1], pelvPt[2]);
        bodyPivot.add(pelvGroup);
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'leviathan_tail',
        length: L.tailLen, rMid: 0.088 * S, rTip: 0.034 * S, boneCount: 4, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }

    for (const [fIdx, boneIdx] of [1, 2].entries()) {
        const tBone = tailRes.bones[boneIdx];
        if (!tBone) continue;
        const finletGeo = makeRoundedBox(0.016 * S, (0.095 - fIdx * 0.020) * S, (0.14 - fIdx * 0.02) * S, 0.006 * S, 2, 2.2, 0.68);
        const finlet = makeMesh(`leviathan_tail_crest_${fIdx + 1}`, finletGeo, matCarapace);
        finlet.position.set(0, (0.075 - fIdx * 0.014) * S, -0.02 * S);
        finlet.rotation.x = -0.26;
        tBone.add(finlet);
        finletGeo.dispose();
    }

    buildCreatureFin('leviathan_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.14 * S, zEnd: -0.14 * S,
        finSpan: L.finSpan * 0.78, sweepBack: 0.28 * S, embed: 0.028 * S, rayMat: matGlow, parent: tailRes.tipBone
    });

    addSocket('head_top', headPivot, [0, L.craniumH * 0.58, 0.12 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.75], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_leviathan_torso', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_leviathan_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(finPivots.l, { name: 'col_leviathan_fin_l', type: 'box', parentNode: finPivots.l, layer: 'creature' });
    addAutoCollider(finPivots.r, { name: 'col_leviathan_fin_r', type: 'box', parentNode: finPivots.r, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}