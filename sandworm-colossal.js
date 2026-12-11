// Asset: sandworm_colossal | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Colossal desert sandworm kaiju with tri-lobed toothed maw, ringed chitin armor, skinned undulating tail, and optional nomad maker hooks.

export const meta = {
    id: 'sandworm_colossal',
    name: 'Colossal Sandworm',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ground', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['colossal_kaiju', 'burrowing_serpent', 'maw_attack'],
    sceneTags: ['sandworm', 'kaiju', 'desert', 'colossal', 'serpent', 'creature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dune_ochre', options: ['dune_ochre', 'obsidian_ash', 'canyon_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.30, min: 1.85, max: 2.85, step: 0.10 },
        hasDorsalSpines: { type: 'boolean', group: 'structure', default: true },
        hasRiderHooks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dune Sovereign', values: { colorway: 'dune_ochre', accentColor: '', bodyLength: 2.30, hasDorsalSpines: true, hasRiderHooks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Burrower', values: { colorway: 'canyon_rust', accentColor: '', bodyLength: 1.85, hasDorsalSpines: false, hasRiderHooks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Colossal Wyrm', values: { colorway: 'obsidian_ash', accentColor: '', bodyLength: 2.85, hasDorsalSpines: true, hasRiderHooks: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Spice-Fury Awakening', values: { colorway: 'obsidian_ash', accentColor: '#FF9E2C', bodyLength: 2.40, hasDorsalSpines: true, hasRiderHooks: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Nomad-Ridden Leviathan', values: { colorway: 'canyon_rust', accentColor: '#00E5FF', bodyLength: 2.55, hasDorsalSpines: false, hasRiderHooks: true, nightMode: false, scale: 1.10 } }
    },
    relatedAssets: ['desert_thumper_beacon', 'dune_harvester_crawler', 'fremen_sand_rider', 'sandstorm_vortex_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureFin, buildCreatureTail,
        makeTaperedTube, makeLatheProfile, makeRoundedBox, makeCurvedPatch,
        makeSubdividedSheet, makeFaceted, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dune_ochre', 'obsidian_ash', 'canyon_rust'], 'dune_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.85, 2.85, 2.30);
    const hasDorsalSpines = options.hasDorsalSpines !== undefined ? Boolean(options.hasDorsalSpines) : true;
    const hasRiderHooks = options.hasRiderHooks !== undefined ? Boolean(options.hasRiderHooks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasDorsalSpines, hasRiderHooks, nightMode, scale: S });

    const PALETTES = {
        dune_ochre: { hide: '#B5895A', plate: '#7A5636', belly: '#DFC49B', tooth: '#F4ECDC', gum: '#5C222A', metal: '#C69546', cloth: '#2F6FD6', glow: '#FF9E2C' },
        obsidian_ash: { hide: '#4A4E59', plate: '#2F333D', belly: '#878B94', tooth: '#E5EBF2', gum: '#4D1E2E', metal: '#B8C4D0', cloth: '#C93B4B', glow: '#FF5E2B' },
        canyon_rust: { hide: '#A95C42', plate: '#6E3524', belly: '#E2B48E', tooth: '#F7EFE0', gum: '#521B22', metal: '#D4A24C', cloth: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.dune_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.44 * S,
        chestRy: 0.44 * S,
        bodyCenterY: 0.46 * S,
        headLen: 0.62 * S,
        rMaw: 0.46 * S,
        tailLen: 1.45 * S,
        finSpan: 0.34 * S,
        hasDorsalSpines,
        hasRiderHooks
    });

    const matHide = makeMat('mat_worm_hide', 'organic_skin', { color: pal.hide, roughness: 0.72, metalness: 0.04, microKind: 'scales' });
    const matPlate = makeMat('mat_worm_plate', 'secondary_trim', { color: pal.plate, roughness: 0.56, metalness: 0.08, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_worm_belly', 'organic_skin', { color: pal.belly, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matTooth = makeMat('mat_worm_tooth', 'stone_mineral', { color: pal.tooth, roughness: 0.24, metalness: 0.14, microKind: 'horn_bone' });
    const matGum = makeMat('mat_worm_gum', 'organic_skin', { color: pal.gum, roughness: 0.36, metalness: 0.04 });
    const matMetal = makeMat('mat_worm_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.84 });
    const matCloth = makeMat('mat_worm_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_worm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dune_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_worm_hide) matByName.mat_worm_hide.color.set(p.hide);
        if (matByName.mat_worm_plate) matByName.mat_worm_plate.color.set(p.plate);
        if (matByName.mat_worm_belly) matByName.mat_worm_belly.color.set(p.belly);
        if (matByName.mat_worm_tooth) matByName.mat_worm_tooth.color.set(p.tooth);
        if (matByName.mat_worm_gum) matByName.mat_worm_gum.color.set(p.gum);
        if (matByName.mat_worm_metal) matByName.mat_worm_metal.color.set(p.metal);
        if (matByName.mat_worm_cloth) matByName.mat_worm_cloth.color.set(p.cloth);
        if (matByName.mat_worm_glow) {
            matByName.mat_worm_glow.color.set(g);
            setDayEmissive(matByName.mat_worm_glow, g, 0.35);
            setNightEmissive(matByName.mat_worm_glow, g, 1.75);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.bodyCenterY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-20, 20] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.92, 0.78, 0.08 * S, {
        dorsalRidge: 0.12, sternalKeel: 0.06, bellyFlat: 0.22
    });
    const torsoMesh = markNamedPart(makeMesh('sandworm_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 24, radialSeg: 18 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.72);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.74);

    // Segmented chitinous armor rings hugging torso cross-sections
    const ringCount = 7;
    for (let i = 0; i < ringCount; i++) {
        const u = i / (ringCount - 1);
        const zPos = L.halfL * (0.68 - u * 1.38);
        const ringPts = [];
        const samples = 16;
        for (let k = 0; k < samples; k++) {
            const ang = (k / samples) * Math.PI * 2;
            const pt = torsoSpec.evalSurfaceAt(zPos, ang, 0.012 * S);
            ringPts.push(pt);
        }
        const rTube = (0.042 - u * 0.008) * S;
        const ringGeo = makeTaperedTube(ringPts, rTube, 18, 8, { closed: true, profile: 'd_trim', normalHint: [0, 0, 1] });
        const ringMesh = makeMesh(`worm_armor_ring_${i}`, ringGeo, matPlate);
        bodyPivot.add(ringMesh);
        ringGeo.dispose();
    }

    // Ventral sliding belly scutes
    const scuteCount = 6;
    for (let i = 0; i < scuteCount; i++) {
        const u = i / (scuteCount - 1);
        const zPos = L.halfL * (0.58 - u * 1.18);
        const sl = torsoSpec.evalAtZ(zPos);
        const scuteGeo = makeRoundedBox(sl.rx * 1.18, 0.048 * S, (L.len / scuteCount) * 0.68, 0.016 * S, 2, 2.3);
        const scuteMesh = makeMesh(`worm_belly_scute_${i}`, scuteGeo, matBelly);
        scuteMesh.position.set(0, sl.botY + 0.012 * S, zPos);
        scuteMesh.rotation.x = 0.08;
        bodyPivot.add(scuteMesh);
        scuteGeo.dispose();
    }

    // Lateral sensory gill-vents + localized bioluminescent spice embers
    for (let i = 0; i < 3; i++) {
        const zVent = L.halfL * (0.48 - i * 0.36);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const vPt = torsoSpec.evalSurfaceAt(zVent, sgn * (92 * Math.PI / 180), 0.006 * S);
            const ventGeo = makeTaperedTube(
                [[0, 0.095 * S, 0.03 * S], [sgn * 0.016 * S, 0, 0], [0, -0.095 * S, 0.03 * S]],
                [0.014 * S, 0.022 * S, 0.014 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const ventMesh = makeMesh(`worm_vent_${i}_${tag}`, ventGeo, matPlate);
            ventMesh.position.set(vPt[0], vPt[1], vPt[2]);
            bodyPivot.add(ventMesh);
            ventGeo.dispose();

            const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
            const emberMesh = makeMesh(`worm_vent_ember_${i}_${tag}`, emberGeo, matGlow, false);
            emberMesh.position.set(vPt[0] + sgn * 0.012 * S, vPt[1], vPt[2] + 0.012 * S);
            bodyPivot.add(emberMesh);
            emberGeo.dispose();
        }
    }

    // Articulated lateral sand-plow stabilizer fins
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (112 * Math.PI / 180), -0.024 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, fPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-24, 24], z: [-18, 18] }
        }));
        buildCreatureFin(`worm_plow_fin_${side}`, null, matPlate, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.16 * S, zEnd: -0.18 * S, finSpan: L.finSpan, sweepBack: 0.22 * S,
            thickness: 0.036 * S, rayCount: 3, rayMat: matTooth, parent: finPivot
        });
    }

    // Optional dorsal armored ridge spines
    if (L.hasDorsalSpines) {
        const spineCount = 7;
        for (let i = 0; i < spineCount; i++) {
            const u = i / (spineCount - 1);
            const zSp = L.halfL * (0.60 - u * 1.24);
            const sl = torsoSpec.evalAtZ(zSp);
            const spH = (0.20 - u * 0.06) * S;
            const spineGeo = makeTaperedTube(
                [[0, -0.035 * S, 0.02 * S], [0, spH * 0.52, -0.04 * S], [0, spH, -0.14 * S]],
                [0.052 * S, 0.036 * S, 0.010 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
            );
            const spineMesh = makeMesh(`worm_dorsal_spine_${i}`, spineGeo, i % 2 === 0 ? matPlate : matTooth);
            spineMesh.position.set(0, sl.topY, zSp);
            spineMesh.rotation.z = (rand() - 0.5) * 0.05;
            bodyPivot.add(spineMesh);
            spineGeo.dispose();
        }
    }

    // Optional asymmetric nomad maker hooks, grapple rope & sunburst medallion on left flank (+X)
    if (L.hasRiderHooks) {
        const hookGroup = markNamedPart(K.makeGroup('nomad_maker_harness'));
        bodyPivot.add(hookGroup);

        for (let h = 0; h < 2; h++) {
            const zH = L.halfL * (0.34 - h * 0.24);
            const pBase = torsoSpec.evalSurfaceAt(zH, 58 * Math.PI / 180, -0.025 * S);
            const pHook = makeTaperedTube(
                [
                    [pBase[0], pBase[1], pBase[2]],
                    [pBase[0] + 0.09 * S, pBase[1] + 0.14 * S, pBase[2] - 0.04 * S],
                    [pBase[0] + 0.16 * S, pBase[1] + 0.22 * S, pBase[2] - 0.16 * S]
                ],
                [0.024 * S, 0.020 * S, 0.014 * S], 10, 8
            );
            hookGroup.add(makeMesh(`nomad_maker_hook_${h}`, pHook, matMetal));
            pHook.dispose();

            const collarGeo = makeRoundedBox(0.07 * S, 0.07 * S, 0.07 * S, 0.018 * S, 2, 2.2);
            const collar = makeMesh(`nomad_hook_clamp_${h}`, collarGeo, matMetal);
            collar.position.set(pBase[0] + 0.02 * S, pBase[1] + 0.03 * S, pBase[2]);
            hookGroup.add(collar);
            collarGeo.dispose();
        }

        const pA = torsoSpec.evalSurfaceAt(L.halfL * 0.34, 58 * Math.PI / 180, 0.06 * S);
        const pB = torsoSpec.evalSurfaceAt(L.halfL * 0.10, 58 * Math.PI / 180, 0.06 * S);
        const pC = torsoSpec.evalSurfaceAt(-L.halfL * 0.18, 72 * Math.PI / 180, 0.05 * S);
        const ropeGeo = makeTaperedTube(
            [
                [pA[0] + 0.08 * S, pA[1] + 0.13 * S, pA[2] - 0.04 * S],
                [pB[0] + 0.11 * S, pB[1] + 0.15 * S, pB[2] - 0.05 * S],
                [pC[0] + 0.06 * S, pC[1] + 0.04 * S, pC[2]]
            ],
            [0.016 * S, 0.014 * S, 0.012 * S], 12, 6
        );
        hookGroup.add(makeMesh('nomad_grapple_rope', ropeGeo, matCloth));
        ropeGeo.dispose();

        const pShield = torsoSpec.evalSurfaceAt(L.halfL * 0.22, 68 * Math.PI / 180, 0.018 * S);
        const shieldGeo = makeRoundedBox(0.042 * S, 0.19 * S, 0.19 * S, 0.014 * S, 2, 2.3);
        const shieldMesh = makeMesh('nomad_crest_medallion', shieldGeo, matMetal);
        shieldMesh.position.set(pShield[0] + 0.02 * S, pShield[1] + 0.02 * S, pShield[2]);
        hookGroup.add(shieldMesh);
        shieldGeo.dispose();

        const decalMat = makeCanvasDecal('decal_nomad_sunburst', (ctx, w, h) => {
            drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
                bgColor: pal.plate, primaryColor: pal.metal, accentColor: glowHex
            });
        }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });
        mountSurfaceDecal('nomad_sunburst_decal', shieldMesh, decalMat, [0.15 * S, 0.15 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: hookGroup
        });

        const bannerGeo = makeSubdividedSheet(0.14 * S, 0.34 * S, 0.012 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.42,
            curveZ: -0.05 * S, pleatAmp: 0.014 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = makeMesh('nomad_wind_pennant', bannerGeo, matCloth);
        bannerMesh.position.set(pA[0] + 0.14 * S, pA[1] + 0.20 * S, pA[2] - 0.14 * S);
        bannerMesh.rotation.set(0.35, 0.45, -0.25);
        hookGroup.add(bannerMesh);
        bannerGeo.dispose();
    }

    // Colossal Head Bell & Deep Gullet Cavity
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy + 0.04 * S, L.halfL - 0.08 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const bellProfile = [
        [0, -0.10 * S],
        [L.rMaw * 0.84, -0.08 * S],
        [L.rMaw * 0.96, L.headLen * 0.18],
        [L.rMaw * 1.04, L.headLen * 0.44],
        [L.rMaw * 0.94, L.headLen * 0.54],
        [L.rMaw * 0.78, L.headLen * 0.48],
        [L.rMaw * 0.54, L.headLen * 0.22],
        [L.rMaw * 0.26, L.headLen * 0.02],
        [0, -0.02 * S]
    ];
    const bellGeo = makeLatheProfile(bellProfile, 22);
    const headBell = markNamedPart(makeMesh('sandworm_head_bell', bellGeo, matHide));
    headBell.rotation.x = Math.PI * 0.5;
    headPivot.add(headBell);
    bellGeo.dispose();

    const gulletRingGeo = makeLatheProfile([
        [0, L.headLen * 0.00],
        [L.rMaw * 0.48, L.headLen * 0.08],
        [L.rMaw * 0.74, L.headLen * 0.36],
        [L.rMaw * 0.66, L.headLen * 0.42],
        [L.rMaw * 0.38, L.headLen * 0.16],
        [0, L.headLen * 0.04]
    ], 18);
    const gulletMesh = makeMesh('sandworm_gullet_lining', gulletRingGeo, matGum);
    gulletMesh.rotation.x = Math.PI * 0.5;
    headPivot.add(gulletMesh);
    gulletRingGeo.dispose();

    const rCore = L.rMaw * 0.24;
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(rCore, 1));
    const gulletCore = makeMesh('sandworm_gullet_core', coreGeo, matGlow, false);
    gulletCore.position.set(0, 0, L.headLen * 0.14);
    headPivot.add(gulletCore);
    coreGeo.dispose();

    // Inner ring of 12 inward-curving crysknife throat fangs
    const innerFangCount = 12;
    for (let i = 0; i < innerFangCount; i++) {
        const ang = (i / innerFangCount) * Math.PI * 2;
        const rBaseRing = L.rMaw * 0.74;
        const bx = Math.cos(ang) * rBaseRing;
        const by = Math.sin(ang) * rBaseRing;
        const tx = Math.cos(ang) * (rBaseRing * 0.52);
        const ty = Math.sin(ang) * (rBaseRing * 0.52);
        const fangGeo = makeTaperedTube(
            [[bx, by, L.headLen * 0.34], [(bx + tx) * 0.52, (by + ty) * 0.52, L.headLen * 0.48], [tx, ty, L.headLen * 0.44]],
            [0.032 * S, 0.020 * S, 0.005 * S], 6, 5
        );
        headPivot.add(makeMesh(`worm_inner_fang_${i}`, fangGeo, matTooth));
        fangGeo.dispose();
    }

    // 3 Outer Armored Collar Shields around head bell
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
        const shieldPatch = makeCurvedPatch(L.rMaw * 0.92, L.headLen * 0.44, 0.042 * S, 1 / (L.rMaw * 1.1), 0.35, { oval: 0.78 });
        const shMesh = makeMesh(`worm_head_shield_${i}`, shieldPatch, matPlate);
        shMesh.position.set(Math.cos(ang) * L.rMaw * 0.90, Math.sin(ang) * L.rMaw * 0.90, L.headLen * 0.16);
        shMesh.rotation.set(Math.PI * 0.5, 0, ang - Math.PI * 0.5);
        headPivot.add(shMesh);
        shieldPatch.dispose();
    }

    // Helper to build each articulated tri-lobed maw petal + row of 5 outer fangs
    const buildMawPetal = (pivotName, localPos, jointSpec, offsetRot, petalTag) => {
        const jPivot = markNamedPart(mountPivotAtLocal(pivotName, headPivot, localPos, jointSpec));
        const jOffset = makeOffsetGroup(jPivot, `${petalTag}_offset`, { rot: offsetRot });
        const petalGeo = makeCurvedPatch(L.rMaw * 1.02, L.headLen * 0.58, 0.056 * S, 1.35 / L.rMaw, 0.45, { oval: 0.82 });
        const petalMesh = makeMesh(`worm_maw_petal_${petalTag}`, petalGeo, matPlate);
        petalMesh.rotation.x = Math.PI * 0.5;
        petalMesh.position.set(0, -0.02 * S, L.headLen * 0.24);
        jOffset.add(petalMesh);
        petalGeo.dispose();

        const gumLipGeo = makeRoundedBox(L.rMaw * 0.76, 0.042 * S, L.headLen * 0.36, 0.016 * S, 2, 2.3);
        const gumLip = makeMesh(`worm_maw_lip_${petalTag}`, gumLipGeo, matGum);
        gumLip.position.set(0, 0.028 * S, L.headLen * 0.22);
        jOffset.add(gumLip);
        gumLipGeo.dispose();

        for (let f = -2; f <= 2; f++) {
            const fx = f * L.rMaw * 0.19;
            const fLen = (0.19 - Math.abs(f) * 0.024) * S;
            const fangGeo = makeTaperedTube(
                [[fx, 0.02 * S, L.headLen * 0.30], [fx * 0.86, fLen * 0.62, L.headLen * 0.40], [fx * 0.68, fLen, L.headLen * 0.32]],
                [0.032 * S, 0.020 * S, 0.005 * S], 6, 5
            );
            jOffset.add(makeMesh(`worm_petal_fang_${petalTag}_${f + 2}`, fangGeo, matTooth));
            fangGeo.dispose();
        }
        return jPivot;
    };

    const jawPivot = buildMawPetal(
        'jaw_pivot',
        [0, -L.rMaw * 0.74, L.headLen * 0.36],
        { role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 42] } },
        [0.24, 0, 0],
        'bottom'
    );
    buildMawPetal(
        'jaw_l_pivot',
        [L.rMaw * 0.64, L.rMaw * 0.38, L.headLen * 0.36],
        { role: 'jaw_petal_l', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-36, 12], z: [-18, 28] } },
        [0.24, 0, -Math.PI * 2 / 3],
        'left'
    );
    buildMawPetal(
        'jaw_r_pivot',
        [-L.rMaw * 0.64, L.rMaw * 0.38, L.headLen * 0.36],
        { role: 'jaw_petal_r', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-36, 12], z: [-28, 18] } },
        [0.24, 0, Math.PI * 2 / 3],
        'right'
    );

    // Skinned undulating colossal tail + armored bone rings + tail spade
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'sandworm_tail',
        length: L.tailLen, rMid: L.chestRx * 0.56, rTip: 0.095 * S,
        boneCount: 4, bonePrefix: 'tail', tubularSeg: 20, radialSeg: 14
    });
    markNamedPart(tailRes.tailPivot);
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, { role: 'tail_slither', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'x'], limitsDeg: { y: [-35, 35], x: [-15, 15] } });
        const rTailRing = (L.chestRx * 0.66 - i * 0.068 * S);
        const tRingPts = [];
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            tRingPts.push([Math.cos(ang) * rTailRing, Math.sin(ang) * rTailRing, 0]);
        }
        const tRingGeo = makeTaperedTube(tRingPts, (0.032 - i * 0.004) * S, 14, 6, { closed: true, profile: 'd_trim', normalHint: [0, 0, 1] });
        const tRingMesh = makeMesh(`worm_tail_ring_${i}`, tRingGeo, matPlate);
        b.add(tRingMesh);
        tRingGeo.dispose();
    }

    const rSpade = 0.14 * S;
    const spadeGeo = makeLatheProfile([
        [0, -0.06 * S],
        [rSpade * 0.72, 0.02 * S],
        [rSpade, 0.14 * S],
        [rSpade * 0.56, 0.28 * S],
        [0, 0.36 * S]
    ], 12, [1.15, 1.0, 0.65]);
    const tailSpade = markNamedPart(makeMesh('sandworm_tail_spade', spadeGeo, matTooth));
    tailSpade.rotation.x = -Math.PI * 0.5;
    tailSpade.position.set(0, 0, 0.03 * S);
    tailRes.tipBone.add(tailSpade);
    spadeGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.rMaw * 0.98, L.headLen * 0.18], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, L.rMaw * 0.55, L.headLen * 0.34], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_mount', bodyPivot, [0, sMid.topY + 0.04 * S, L.halfL * 0.22], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(torsoMesh, { name: 'col_sandworm_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headBell, { name: 'col_sandworm_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailRes.mesh, { name: 'col_sandworm_tail', type: 'capsule', axis: 'z', parentNode: tailRes.tailPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}