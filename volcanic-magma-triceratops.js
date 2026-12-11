// Asset: volcanic_magma_triceratops | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature
// Features: 3-horn scalloped frill, basalt-magma armor tiers, asymmetric scarred horn, localized molten vents

export const meta = {
    id: 'volcanic_magma_triceratops',
    name: 'Volcanic Magma-Plated Triceratops',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['dinosaur', 'triceratops', 'volcanic', 'magma', 'quadruped', 'creature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'obsidian_magma',
            options: ['obsidian_magma', 'basalt_ember', 'ashen_sulfur']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.35, min: 2.05, max: 2.75, step: 0.1 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Magma Bull',
            values: {
                colorway: 'obsidian_magma',
                accentColor: '',
                bodyLength: 2.35,
                hornOrCrestScale: 1.0,
                armorTier: 2,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Juvenile Basalt Hatchling',
            values: {
                colorway: 'basalt_ember',
                accentColor: '',
                bodyLength: 2.05,
                hornOrCrestScale: 0.75,
                armorTier: 0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Caldera Titan Siegebreaker',
            values: {
                colorway: 'obsidian_magma',
                accentColor: '#FF4D00',
                bodyLength: 2.75,
                hornOrCrestScale: 1.35,
                armorTier: 3,
                nightMode: false,
                scale: 1.2
            }
        },
        night_or_state: {
            label: 'Eruption Night Glow',
            values: {
                colorway: 'obsidian_magma',
                accentColor: '#FF5E00',
                bodyLength: 2.45,
                hornOrCrestScale: 1.1,
                armorTier: 2,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Sulfur Crest Charger',
            values: {
                colorway: 'ashen_sulfur',
                accentColor: '#FFD000',
                bodyLength: 2.25,
                hornOrCrestScale: 1.25,
                armorTier: 1,
                nightMode: false,
                scale: 0.95
            }
        }
    },
    relatedAssets: ['volcanic_lava_raptor', 'obsidian_ankylosaur', 'basalt_caldera_arch', 'magma_core_egg'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        evalCreatureHeadPoint, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, blendSeamNormals,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'basalt_ember', 'ashen_sulfur'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 2.05, 2.75, 2.35);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_magma: {
            hide: '#2B292E',
            belly: '#5E534C',
            plate: '#1C1B20',
            horn: '#D9C5A3',
            magma: '#FF5E00',
            metal: '#5A4A42',
            scar: '#8F7B6C'
        },
        basalt_ember: {
            hide: '#3E3835',
            belly: '#7A685B',
            plate: '#282321',
            horn: '#E4D3B5',
            magma: '#FF841A',
            metal: '#6E5A49',
            scar: '#A5907E'
        },
        ashen_sulfur: {
            hide: '#4B4E54',
            belly: '#8B8778',
            plate: '#303238',
            horn: '#E8DFC2',
            magma: '#FFB800',
            metal: '#635C4F',
            scar: '#B0A892'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.48 * S,
        chestRy: 0.52 * S,
        hipY: 0.96 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.04 * S,
        neckH: 0.12 * S,
        neckFwd: 0.36 * S,
        headLen: 0.72 * S,
        craniumW: 0.38 * S,
        craniumH: 0.34 * S,
        snoutW: 0.22 * S,
        snoutH: 0.22 * S,
        frillScale: hornOrCrestScale,
        hornScale: hornOrCrestScale,
        tailLen: 1.28 * S
    });

    const matHide = makeMat('mat_trike_hide', 'organic_skin', {
        color: pal.hide,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_trike_belly', 'organic_skin', {
        color: pal.belly,
        roughness: 0.64,
        metalness: 0.02,
        microKind: 'scales'
    });
    const matPlate = makeMat('mat_trike_plate', 'stone_mineral', {
        color: pal.plate,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matHorn = makeMat('mat_trike_horn', 'secondary_trim', {
        color: pal.horn,
        roughness: 0.44,
        metalness: 0.04,
        microKind: 'horn_bone'
    });
    const matMetal = makeMat('mat_trike_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matScar = makeMat('mat_trike_scar', 'secondary_trim', {
        color: pal.scar,
        roughness: 0.78,
        metalness: 0.02
    });
    const matMagma = makeMat('mat_trike_magma', 'emissive_core', {
        color: magmaHex,
        roughness: 0.16,
        metalness: 0.08,
        emissive: magmaHex,
        emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: magmaHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: magmaHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matFrillDecal = makeCanvasDecal('mat_trike_frill_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = magmaHex;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFD27A';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.26);
        ctx.lineTo(cx + w * 0.14, cy + h * 0.16);
        ctx.lineTo(cx - w * 0.14, cy + h * 0.16);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.22, cy - h * 0.04);
        ctx.lineTo(cx, cy + h * 0.22);
        ctx.lineTo(cx + w * 0.22, cy - h * 0.04);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.26,
        metalness: 0.08,
        emissive: magmaHex,
        emissiveIntensity: nightMode ? 1.2 : 0.25,
        dayEmissive: magmaHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: magmaHex,
        nightEmissiveIntensity: 1.2,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_trike_hide) matByName.mat_trike_hide.color.set(p.hide);
        if (matByName.mat_trike_belly) matByName.mat_trike_belly.color.set(p.belly);
        if (matByName.mat_trike_plate) matByName.mat_trike_plate.color.set(p.plate);
        if (matByName.mat_trike_horn) matByName.mat_trike_horn.color.set(p.horn);
        if (matByName.mat_trike_metal) matByName.mat_trike_metal.color.set(p.metal);
        if (matByName.mat_trike_scar) matByName.mat_trike_scar.color.set(p.scar);
        if (matByName.mat_trike_magma) {
            matByName.mat_trike_magma.color.set(mHex);
            setDayEmissive(matByName.mat_trike_magma, mHex, 0.38);
            setNightEmissive(matByName.mat_trike_magma, mHex, 1.45);
        }
        if (matByName.mat_trike_frill_rune) {
            setDayEmissive(matByName.mat_trike_frill_rune, mHex, 0.25);
            setNightEmissive(matByName.mat_trike_frill_rune, mHex, 1.2);
        }
    });

    // 1. Root & Anatomical Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.88, 0.07 * S, {
        dorsalRidge: 0.09,
        sternalKeel: 0.14,
        bellyFlat: 0.18,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.08, flankTuck: 0.06, haunchFlare: 0.15 }
    });
    const torsoMesh = markNamedPart(makeMesh('trike_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Countershaded Ventral Belly Scutes (strictly inside [-0.85*halfL, +0.85*halfL])
    const bellyZList = [-0.60, -0.30, 0.0, 0.30, 0.58];
    for (let i = 0; i < bellyZList.length; i++) {
        const zVal = bellyZList[i] * L.halfL;
        const sl = torsoSpec.evalAtZ(zVal);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.18, L.halfL * 0.28, 0.022 * S, 1.05 / S, 0.18 / S, {
            segX: 6,
            segY: 3,
            oval: 0.85
        });
        const scuteMesh = makeMesh(`trike_belly_scute_${i}`, scuteGeo, matBelly);
        scuteMesh.position.set(0, sl.botY + 0.012 * S, zVal);
        scuteMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(scuteMesh);
    }

    // Static Muscular Scapula & Haunch Blobs (seam-blended to torso)
    bodyPivot.updateMatrixWorld(true);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.24 * S, {
            wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2,
            scaleX: 0.72, scaleY: 1.05, scaleZ: 1.18, seed: side === 'l' ? 11 : 17
        });
        const scapMesh = makeMesh(`trike_scapula_${side}`, scapGeo, matHide);
        scapMesh.position.set(sgn * sFront.rx * 0.76, sFront.cy - 0.04 * S, L.frontZ - 0.03 * S);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrixWorld(true);
        blendSeamNormals(scapMesh, scapMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.14 * S);

        const haunchGeo = makeSmoothBlob(0.26 * S, {
            wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.0,
            scaleX: 0.76, scaleY: 1.08, scaleZ: 1.24, seed: side === 'l' ? 23 : 29
        });
        const haunchMesh = makeMesh(`trike_haunch_${side}`, haunchGeo, matHide);
        haunchMesh.position.set(sgn * sRear.rx * 0.74, sRear.cy - 0.02 * S, L.rearZ + 0.04 * S);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrixWorld(true);
        blendSeamNormals(haunchMesh, haunchMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.16 * S);
    }

    // Volcanic Dorsal Osteoderms & Magma Plating (keeping |z - L.saddleZ| <= 0.14*S clear)
    const dorsalStops = [
        { z: L.halfL * 0.56, w: 0.30 * S, h: 0.075 * S, d: 0.24 * S, tier: 0 },
        { z: L.halfL * 0.34, w: 0.34 * S, h: 0.085 * S, d: 0.22 * S, tier: 1 },
        { z: -L.halfL * 0.24, w: 0.36 * S, h: 0.090 * S, d: 0.26 * S, tier: 0 },
        { z: -L.halfL * 0.48, w: 0.30 * S, h: 0.082 * S, d: 0.24 * S, tier: 0 },
        { z: -L.halfL * 0.70, w: 0.22 * S, h: 0.068 * S, d: 0.20 * S, tier: 1 }
    ];
    for (let i = 0; i < dorsalStops.length; i++) {
        const st = dorsalStops[i];
        if (armorTier < st.tier) continue;
        const fr = torsoSpec.evalSurfaceFrameAt(st.z, 0, st.h * 0.28 - 0.014 * S);
        const plateGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeRoundedBox(st.w, st.h, st.d, 0.018 * S, 1, 2.2, 0.84)),
            0.16,
            0.35
        );
        const plateMesh = markNamedPart(makeMesh(`trike_dorsal_plate_${i}`, plateGeo, matPlate));
        plateMesh.position.set(...fr.pos);
        plateMesh.rotation.set(fr.rotLongitudinal[0] + (rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.04);
        bodyPivot.add(plateMesh);

        // Localized glowing magma seam beneath each basalt plate
        const veinGeo = makeRoundedBox(st.w * 0.62, st.h * 0.46, st.d * 0.58, 0.010 * S, 1, 2.3);
        const veinMesh = makeMesh(`trike_dorsal_magma_${i}`, veinGeo, matMagma);
        const frVein = torsoSpec.evalSurfaceFrameAt(st.z, 0, st.h * 0.06 - 0.008 * S);
        veinMesh.position.set(...frVein.pos);
        veinMesh.rotation.set(...frVein.rotLongitudinal);
        bodyPivot.add(veinMesh);
    }

    // Flank Basalt Armor Plates & Molten Fissures (armorTier >= 1)
    if (armorTier >= 1) {
        const flankZones = [
            { z: L.halfL * 0.38, ang: 0.92, w: 0.26 * S, h: 0.062 * S, d: 0.34 * S, minTier: 1 },
            { z: -L.halfL * 0.02, ang: 1.05, w: 0.28 * S, h: 0.065 * S, d: 0.38 * S, minTier: 1 },
            { z: -L.halfL * 0.42, ang: 0.96, w: 0.24 * S, h: 0.058 * S, d: 0.32 * S, minTier: 2 }
        ];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (let j = 0; j < flankZones.length; j++) {
                const fz = flankZones[j];
                if (armorTier < fz.minTier) continue;
                const fr = torsoSpec.evalSurfaceFrameAt(fz.z, sgn * fz.ang, fz.h * 0.25 - 0.016 * S);
                const fGeo = bakeConvexEdgeHighlight(
                    makeFaceted(makeRoundedBox(fz.w, fz.h, fz.d, 0.016 * S, 1, 2.2, 0.86)),
                    0.15,
                    0.35
                );
                const fMesh = makeMesh(`trike_flank_plate_${side}_${j}`, fGeo, matPlate);
                fMesh.position.set(...fr.pos);
                fMesh.rotation.set(...fr.rotLongitudinal);
                bodyPivot.add(fMesh);

                if (armorTier >= 2) {
                    const ribGeo = makeRoundedBox(fz.w * 0.44, fz.h * 0.42, fz.d * 0.72, 0.008 * S, 1, 2.3);
                    const ribMesh = makeMesh(`trike_flank_magma_${side}_${j}`, ribGeo, matMagma);
                    const frRib = torsoSpec.evalSurfaceFrameAt(fz.z, sgn * fz.ang, fz.h * 0.48 - 0.006 * S);
                    ribMesh.position.set(...frRib.pos);
                    ribMesh.rotation.set(...frRib.rotLongitudinal);
                    bodyPivot.add(ribMesh);

                    const studGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.4);
                    const studMesh = makeMesh(`trike_flank_stud_${side}_${j}`, studGeo, matMetal);
                    const frStud = torsoSpec.evalSurfaceFrameAt(fz.z + fz.d * 0.28, sgn * fz.ang, fz.h * 0.56);
                    studMesh.position.set(...frStud.pos);
                    studMesh.rotation.set(...frStud.rotLongitudinal);
                    bodyPivot.add(studMesh);
                }
            }
        }
    }

    // Hero Asymmetry #1: Left Flank Molten Crystal Cluster
    const asymFr = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.16, 0.74, 0.012 * S);
    const clusterGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeRoundedBox(0.11 * S, 0.16 * S, 0.14 * S, 0.016 * S, 1, 2.0, 0.62)),
        0.2,
        0.3
    );
    const clusterMesh = markNamedPart(makeMesh('trike_asym_magma_cluster_l', clusterGeo, matMagma));
    clusterMesh.position.set(...asymFr.pos);
    clusterMesh.rotation.set(asymFr.rotLongitudinal[0] + 0.18, asymFr.rotLongitudinal[1], asymFr.rotLongitudinal[2] - 0.28);
    bodyPivot.add(clusterMesh);

    // Tier 3 Volcanic Shoulder Steam Vents (clear of rider seat)
    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const vFr = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.44, sgn * 0.52, 0.04 * S);
            const chimneyGeo = bakeConvexEdgeHighlight(
                makeFaceted(makeRoundedBox(0.13 * S, 0.18 * S, 0.15 * S, 0.020 * S, 1, 2.1, 0.76)),
                0.18,
                0.35
            );
            const chimneyMesh = markNamedPart(makeMesh(`trike_volcanic_vent_${side}`, chimneyGeo, matPlate));
            chimneyMesh.position.set(...vFr.pos);
            chimneyMesh.rotation.set(vFr.rotLongitudinal[0] - 0.22, 0, -sgn * 0.24);
            bodyPivot.add(chimneyMesh);

            const coreGeo = makeRoundedBox(0.072 * S, 0.055 * S, 0.078 * S, 0.012 * S, 1, 2.3);
            const coreMesh = makeMesh(`trike_vent_core_${side}`, coreGeo, matMagma);
            coreMesh.position.set(0, 0.082 * S, 0);
            chimneyMesh.add(coreMesh);
        }
    }

    // 2. Muscular Neck & Throat Scutes
    const headSpec = {
        headProfile: 'theropod',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.045 * S,
        browRidge: 0.18,
        cheekboneFlare: 0.16
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'trike_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.26 * S,
        rMid: 0.23 * S,
        rTip: 0.20 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (const [idx, uVal] of [0.28, 0.58].entries()) {
        const nTop = neckRes.evalNeckAt(uVal, 0.014 * S);
        const nPlateGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeRoundedBox(0.18 * S, 0.062 * S, 0.14 * S, 0.014 * S, 1, 2.2, 0.80)),
            0.14,
            0.35
        );
        const nPlate = makeMesh(`trike_neck_plate_${idx}`, nPlateGeo, matPlate);
        nPlate.position.set(...nTop.localPos);
        nTop.bone.add(nPlate);

        const nBot = neckRes.evalNeckSurfaceAt(uVal, Math.PI, 0.008 * S);
        const tScuteGeo = makeRoundedBox(0.16 * S, 0.036 * S, 0.12 * S, 0.010 * S, 1, 2.4);
        const tScute = makeMesh(`trike_throat_scute_${idx}`, tScuteGeo, matBelly);
        tScute.position.set(...nBot.localPos);
        tScute.rotation.set(nBot.rotX, 0, 0);
        nBot.bone.add(tScute);
    }

    // 3. Head, Facial Features, Rostral Beak, Iconic Frill & Three Horns
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 28], y: [-38, 38], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('trike_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        { skin: matHide, trim: matHorn, horn: matHorn, nostril: matPlate, gum: matBelly, teeth: matHorn },
        {
            faceHost: headOffset,
            archetypeRole: 'theropod',
            irisColor: magmaHex,
            pupilShape: 'slit',
            hasArticulatedJaw: true,
            fangPairs: 0,
            browFierceness: 0.85
        }
    );

    // Conformed Basalt Brow Armor (armorTier >= 2)
    if (armorTier >= 2) {
        const browArmorGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.20,
            tEnd: 0.68,
            clearance: 0.014 * S,
            spanAngleDeg: 70,
            thickness: 0.024 * S,
            crestHeight: 0.016 * S
        });
        headOffset.add(markNamedPart(makeMesh('trike_brow_armor', browArmorGeo, matPlate)));
    }

    // Curved Keratin Rostral Beak
    const beakPt = evalCreatureHeadPoint(headSpec, 0.92, 0, -0.012 * S);
    const beakGeo = makeTaperedTube(
        [
            [0, 0.02 * S, -0.04 * S],
            [0, -0.01 * S, 0.08 * S],
            [0, -0.095 * S, 0.13 * S]
        ],
        [0.095 * S, 0.068 * S, 0.018 * S],
        10,
        8,
        { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] }
    );
    const beakMesh = markNamedPart(makeMesh('trike_rostral_beak', beakGeo, matHorn));
    beakMesh.position.set(0, beakPt[1] - 0.03 * S, beakPt[2] - 0.02 * S);
    headOffset.add(beakMesh);

    // Iconic Scalloped Bony Frill Shield
    const fW = 0.58 * S * L.frillScale;
    const fH = 0.62 * S * L.frillScale;
    const frillOutline = [
        [-fW * 0.42, -fH * 0.28],
        [-fW * 0.78, -fH * 0.06],
        [-fW * 0.96, fH * 0.28],
        [-fW * 0.82, fH * 0.68],
        [-fW * 0.42, fH * 0.92],
        [0, fH * 0.98],
        [fW * 0.42, fH * 0.92],
        [fW * 0.82, fH * 0.68],
        [fW * 0.96, fH * 0.28],
        [fW * 0.78, -fH * 0.06],
        [fW * 0.42, -fH * 0.28]
    ];
    const frillGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(frillOutline, 0.085 * S, 0.024 * S, {
            axis: 'z',
            cornerRadius: 0.045 * S,
            cornerSegments: 2,
            bevelSegments: 2
        }),
        0.16,
        0.35
    );
    const frillMesh = markNamedPart(makeMesh('trike_frill_shield', frillGeo, matPlate));
    frillMesh.position.set(0, 0.10 * S, -0.03 * S);
    frillMesh.rotation.set(-0.54, 0, 0);
    headOffset.add(frillMesh);

    // Frill Volcanic Rune Emblem Decal
    mountSurfaceDecal('trike_frill_emblem', frillMesh, matFrillDecal, [fW * 0.56, fW * 0.56], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005,
        offsetUV: [0, 0.14 * S * L.frillScale],
        conformToSurface: 'auto',
        parent: frillMesh
    });

    // Twin Molten Fenestra Veins on Frill (front + rear back_34 detail)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fMagmaGeo = makeRoundedBox(fW * 0.26, fH * 0.34, 0.024 * S, 0.012 * S, 1, 2.3, 0.82);
        const fMagma = makeMesh(`trike_frill_magma_${side}`, fMagmaGeo, matMagma);
        fMagma.position.set(sgn * fW * 0.44, fH * 0.42, 0.042 * S);
        fMagma.rotation.set(0, 0, -sgn * 0.26);
        frillMesh.add(fMagma);

        const rearRibGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeRoundedBox(fW * 0.20, fH * 0.46, 0.044 * S, 0.012 * S, 1, 2.2)),
            0.14,
            0.35
        );
        const rearRib = makeMesh(`trike_frill_buttress_${side}`, rearRibGeo, matHide);
        rearRib.position.set(sgn * fW * 0.36, fH * 0.34, -0.048 * S);
        rearRib.rotation.set(0, 0, -sgn * 0.22);
        frillMesh.add(rearRib);
    }

    // Frill Rim Epoccipital Spikes (7 spikes; right-outer spike chipped for asymmetry)
    const epoccAngles = [-1.18, -0.78, -0.38, 0, 0.38, 0.78, 1.18];
    for (let i = 0; i < epoccAngles.length; i++) {
        const a = epoccAngles[i];
        const isChipped = i === 1;
        const spikeLen = (isChipped ? 0.075 : 0.145) * S * L.frillScale;
        const spikeGeo = makeTaperedTube(
            [[0, -0.02 * S, 0], [0, spikeLen * 0.55, 0.012 * S], [0, spikeLen, 0.024 * S]],
            [0.044 * S, 0.030 * S, isChipped ? 0.022 * S : 0.008 * S],
            8,
            6
        );
        const spikeMesh = makeMesh(`trike_frill_spike_${i}`, spikeGeo, isChipped ? matScar : matHorn);
        const rx = Math.sin(a) * fW * 0.88;
        const ry = Math.cos(a) * fH * 0.64 + fH * 0.30;
        spikeMesh.position.set(rx, ry, 0.005 * S);
        spikeMesh.rotation.set(0.18, 0, -a);
        frillMesh.add(spikeMesh);
    }

    // Twin Supraorbital Brow Horns + Hero Asymmetry #2 (Forged Iron Repair Band on Right Horn)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isRightScarred = side === 'r';
        const hLen = (isRightScarred ? 0.62 : 0.74) * S * L.hornScale;
        const browBase = evalCreatureHeadPoint(headSpec, 0.34, sgn * 40, -0.018 * S);
        const hornPts = [
            [0, 0, -0.03 * S],
            [sgn * 0.07 * S, 0.08 * S, hLen * 0.35],
            [sgn * 0.09 * S, 0.14 * S, hLen * 0.72],
            [sgn * 0.06 * S, 0.22 * S, hLen]
        ];
        const hornRadii = [
            0.076 * S * L.hornScale,
            0.056 * S * L.hornScale,
            0.034 * S * L.hornScale,
            (isRightScarred ? 0.018 : 0.009) * S * L.hornScale
        ];
        const hornGeo = makeTaperedTube(hornPts, hornRadii, 12, 8);
        const hornMesh = markNamedPart(makeMesh(`trike_brow_horn_${side}`, hornGeo, matHorn));
        hornMesh.position.set(...browBase);
        headOffset.add(hornMesh);

        // Glowing molten collar at horn root
        const collarGeo = makeRoundedBox(0.145 * S, 0.135 * S, 0.055 * S, 0.022 * S, 1, 2.3);
        const collarMesh = makeMesh(`trike_horn_collar_${side}`, collarGeo, matMagma);
        collarMesh.position.set(browBase[0], browBase[1] + 0.01 * S, browBase[2] + 0.03 * S);
        collarMesh.rotation.set(-0.22, sgn * 0.14, 0);
        headOffset.add(collarMesh);

        if (isRightScarred) {
            const bandGeo = makeRoundedBox(0.105 * S, 0.105 * S, 0.062 * S, 0.016 * S, 1, 2.3);
            const bandMesh = markNamedPart(makeMesh('trike_horn_scar_band_r', bandGeo, matMetal));
            bandMesh.position.set(sgn * 0.08 * S, 0.11 * S, hLen * 0.52);
            bandMesh.rotation.set(-0.18, sgn * 0.08, 0);
            hornMesh.add(bandMesh);
        }
    }

    // Nasal Horn
    const nasalBase = evalCreatureHeadPoint(headSpec, 0.78, 0, -0.016 * S);
    const nLen = 0.28 * S * L.hornScale;
    const nasalGeo = makeTaperedTube(
        [[0, -0.02 * S, 0], [0, nLen * 0.52, 0.04 * S], [0, nLen, 0.01 * S]],
        [0.058 * S * L.hornScale, 0.036 * S * L.hornScale, 0.010 * S * L.hornScale],
        10,
        8
    );
    const nasalMesh = markNamedPart(makeMesh('trike_nasal_horn', nasalGeo, matHorn));
    nasalMesh.position.set(...nasalBase);
    nasalMesh.rotation.set(0.32, 0, 0);
    headOffset.add(nasalMesh);

    // 4. Four Heavy Digitigrade Quadruped Legs (+X Sign Law, exact ground plant)
    const deg = Math.PI / 180;
    let frontDropLen = 0.88 * S;
    let rearDropLen = 0.88 * S;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 36;
        const ankleX = isFront ? 4 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const footClearY = 0.072 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        if (isFront) frontDropLen = totalDrop;
        else rearDropLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.165 : 0.185) * S,
                rJoint: (isFront ? 0.118 : 0.128) * S,
                rEnd: 0.095 * S,
                chubbyFlare: 0.20,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.78), originY, zPos],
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

            const foot = makeSculptedPawOrHoof(
                `foot_${prefix}${side}`,
                'dino_three_toe',
                { primary: matHide, claw: matHorn, pad: matPlate },
                { scale: S * 1.15 }
            );
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower',
                    yStartFrac: 0.16,
                    yEndFrac: 0.84,
                    clearance: 0.016 * S,
                    flareTop: 0.018 * S,
                    flareBot: 0.010 * S,
                    radialSeg: 10
                });
                const greaveMesh = makeMesh(`trike_greave_${prefix}${side}`, greaveGeo, matPlate);
                leg.lowerAttachFrame.add(greaveMesh);
            }
        }
    }

    // 5. Heavy Armored Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'trike_tail',
        zAttach: -L.halfL * 0.80,
        length: L.tailLen,
        droopY: -0.20 * S,
        rBase: 0.22 * S,
        rMid: 0.13 * S,
        rTip: 0.045 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y'],
            limitsDeg: { x: [-20, 24], y: [-35, 35] }
        });
    }

    for (let i = 0; i < 2; i++) {
        const tBone = tailRes.bones[i];
        if (!tBone) continue;
        const sc = 1 - i * 0.25;
        const tPlateGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeRoundedBox(0.18 * S * sc, 0.068 * S * sc, 0.20 * S * sc, 0.014 * S, 1, 2.1, 0.78)),
            0.14,
            0.35
        );
        const tPlate = makeMesh(`trike_tail_plate_${i}`, tPlateGeo, matPlate);
        tPlate.position.set(0, (0.14 - i * 0.04) * S, -0.06 * S);
        tBone.add(tPlate);
    }

    if (armorTier >= 2 && tailRes.tipBone) {
        const clubGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeRoundedBox(0.14 * S, 0.12 * S, 0.18 * S, 0.022 * S, 1, 2.0)),
            0.18,
            0.35
        );
        const clubMesh = markNamedPart(makeMesh('trike_tail_magma_club', clubGeo, matPlate));
        clubMesh.position.set(0, 0, -0.04 * S);
        tailRes.tipBone.add(clubMesh);

        const clubCoreGeo = makeRoundedBox(0.08 * S, 0.065 * S, 0.09 * S, 0.014 * S, 1, 2.3);
        const clubCore = makeMesh('trike_tail_club_core', clubCoreGeo, matMagma);
        clubCore.position.set(0, 0.045 * S, -0.04 * S);
        tailRes.tipBone.add(clubCore);
    }

    // 6. Standard Quadruped Sockets & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.62, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket(
        'mouth_fx',
        faceRes && faceRes.jawPivot ? faceRes.jawPivot : headOffset,
        [0, -0.04 * S, L.headLen * 0.68],
        [0, 0, 0],
        { accepts: ['vfx_breath'] }
    );

    addAutoCollider(animGroup, {
        name: 'col_trike_body',
        type: 'capsule',
        parentNode: animGroup,
        layer: 'creature',
        axis: 'z'
    });
    addCollider({
        name: 'col_trike_head',
        type: 'sphere',
        parentNode: headPivot,
        center: [0, 0.08 * S, L.headLen * 0.24],
        radius: 0.44 * S * L.frillScale,
        layer: 'creature'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontDropLen + rearDropLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontDropLen.toFixed(4)),
            rearLegLength: Number(rearDropLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}