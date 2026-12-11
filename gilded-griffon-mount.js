// Asset: gilded_griffon_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B winged quadruped mount) | Rig: quadruped_creature
// Blueprint: Gilded Griffon Royal Sky-Mount with articulated avian plumage wings, eagle fore-talons, lion hindquarters, royal saddle tack & gilded barding.

export const meta = {
    id: 'gilded_griffon_mount',
    name: 'Gilded Griffon Royal Sky-Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.55,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rideable_mount', 'flying_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'griffon', 'sky_mount', 'royal', 'fantasy', 'winged', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'imperial_ivory', 'midnight_sovereign'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.44, min: 1.30, max: 1.62, step: 0.04 },
        wingFold: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 0.85, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Sky-Mount',
            values: { colorway: 'royal_gold', accentColor: '', bodyLength: 1.44, wingFold: 0.15, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Roosting Griffon',
            values: { colorway: 'royal_gold', accentColor: '', bodyLength: 1.30, wingFold: 0.78, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Sovereign Griffon',
            values: { colorway: 'imperial_ivory', accentColor: '', bodyLength: 1.62, wingFold: 0.05, armorTier: 3, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Sentinel',
            values: { colorway: 'midnight_sovereign', accentColor: '#00E5FF', bodyLength: 1.46, wingFold: 0.12, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Saddled Courier Griffon',
            values: { colorway: 'imperial_ivory', accentColor: '#FF9E2C', bodyLength: 1.50, wingFold: 0.45, armorTier: 1, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['royal_sky_knight', 'gilded_griffon_lance', 'sky_citadel_roost_tower', 'royal_aerie_banner'],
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
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSmoothBlob, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_gold', 'imperial_ivory', 'midnight_sovereign'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.30, 1.62, 1.44);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.15);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingFold, armorTier, nightMode, scale: S });

    const PALETTES = {
        royal_gold: {
            plumage: '#EAE1CE',
            lionCoat: '#B8864B',
            ventral: '#F6EFE0',
            beakClaw: '#E6A832',
            goldArmor: '#D9A74A',
            leather: '#5C3422',
            cloth: '#A8283B',
            wingTip: '#4A3322',
            gem: '#2F81F7'
        },
        imperial_ivory: {
            plumage: '#F5F2EB',
            lionCoat: '#D6C7B0',
            ventral: '#FFFDF8',
            beakClaw: '#D4A24C',
            goldArmor: '#E8BE5C',
            leather: '#6B4426',
            cloth: '#244F9E',
            wingTip: '#6E6358',
            gem: '#FF9E2C'
        },
        midnight_sovereign: {
            plumage: '#333B4A',
            lionCoat: '#252A36',
            ventral: '#525C70',
            beakClaw: '#C8A04A',
            goldArmor: '#D4A24C',
            leather: '#2B1F1C',
            cloth: '#5D245A',
            wingTip: '#161922',
            gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.35 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.33 * S,
        rearZ: -bodyLength * 0.33 * S,
        wingZ: bodyLength * 0.19 * S,
        saddleZ: -0.06 * S,
        headLen: 0.44 * S,
        neckH: 0.50 * S,
        neckFwd: 0.34 * S,
        humerusLen: 0.44 * S,
        radiusLen: 0.52 * S,
        manusLen: 0.42 * S
    });

    const matPlumage = makeMat('mat_griffon_plumage', 'organic_skin', {
        color: pal.plumage, roughness: 0.54, metalness: 0.02, aoMode: 'warm', microKind: 'cloth_fold'
    });
    const matCoat = makeMat('mat_griffon_coat', 'organic_skin', {
        color: pal.lionCoat, roughness: 0.58, metalness: 0.02, aoMode: 'warm', microKind: 'hide_wrinkle'
    });
    const matVentral = makeMat('mat_griffon_ventral', 'primary_surface', {
        color: pal.ventral, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matBeak = makeMat('mat_griffon_beak', 'secondary_trim', {
        color: pal.beakClaw, roughness: 0.38, metalness: 0.08, microKind: 'horn_bone'
    });
    const matWingTip = makeMat('mat_griffon_wing_tip', 'secondary_trim', {
        color: pal.wingTip, roughness: 0.62, metalness: 0.02
    });
    const matArmor = makeMat('mat_griffon_armor', 'metal_hardware', {
        color: pal.goldArmor, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matLeather = makeMat('mat_griffon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_griffon_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_griffon_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_griffon_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth,
            primaryColor: pal.goldArmor,
            accentColor: gemHex,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_griffon_plumage) matByName.mat_griffon_plumage.color.set(p.plumage);
        if (matByName.mat_griffon_coat) matByName.mat_griffon_coat.color.set(p.lionCoat);
        if (matByName.mat_griffon_ventral) matByName.mat_griffon_ventral.color.set(p.ventral);
        if (matByName.mat_griffon_beak) matByName.mat_griffon_beak.color.set(p.beakClaw);
        if (matByName.mat_griffon_wing_tip) matByName.mat_griffon_wing_tip.color.set(p.wingTip);
        if (matByName.mat_griffon_armor) matByName.mat_griffon_armor.color.set(p.goldArmor);
        if (matByName.mat_griffon_leather) matByName.mat_griffon_leather.color.set(p.leather);
        if (matByName.mat_griffon_cloth) matByName.mat_griffon_cloth.color.set(p.cloth);
        if (matByName.mat_griffon_gem) {
            matByName.mat_griffon_gem.color.set(g);
            setDayEmissive(matByName.mat_griffon_gem, g, 0.22);
            setNightEmissive(matByName.mat_griffon_gem, g, 1.4);
        }
    });

    // 1. Primary Torso & Anatomical Countershading
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.92, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.04,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.06, flankTuck: 0.14, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('griffon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 24, radialSeg: 18 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingZ);

    // Warm cream ventral belly patch strictly within torso span
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.62, 0.018 * S, 1.85 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.72 });
    const bellyMesh = makeMesh('griffon_ventral_belly', bellyGeo, matVentral);
    bellyMesh.position.set(0, sMid.botY + 0.014 * S, 0.02 * S);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Feathered eagle fore-chest mantle bridging plumage into lion flanks
    const mantleGeo = makeConformedSaddlePad(torsoSpec, L.wingZ - 0.02 * S, L.halfL * 0.78, {
        segZ: 8, segA: 14, spanAngleDeg: 148, thickness: 0.018 * S, clearance: 0.005 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('griffon_eagle_mantle', mantleGeo, matPlumage)));

    // Pectoral feathered breast ruff
    const ruffGeo = makeSmoothBlob(sFront.rx * 0.86, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.2, scaleX: 1.02, scaleY: 0.92, scaleZ: 0.68, seed: 17 });
    const ruffMesh = makeMesh('griffon_chest_ruff', ruffGeo, matPlumage);
    ruffMesh.position.set(0, sFront.cy - 0.02 * S, L.halfL * 0.74);
    bodyPivot.add(ruffMesh);
    ruffGeo.dispose();

    // Static muscular haunch masses on bodyPivot
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const haunchGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.5, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.18, seed: side === 'l' ? 21 : 22 });
        const haunch = makeMesh(`griffon_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.66), sRear.cy - 0.02 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        haunchGeo.dispose();
    }

    // 2. Skinned Neck, Hackles, Eagle Head, Hooked Beak, Ear-Tufts & Gilded Chamfron
    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: 0.21 * S,
        craniumH: 0.22 * S,
        snoutW: 0.095 * S,
        snoutH: 0.115 * S,
        snoutDrop: 0.045 * S,
        browRidge: 0.026 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matPlumage, {
        scale: S,
        name: 'griffon_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.175 * S,
        rMid: 0.138 * S,
        rTip: 0.102 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Dorsal neck hackle plumes via evalNeckAt (auto-targets bones[0..boneCount-2])
    const hackleSpecs = [
        { u: 0.22, len: 0.16 * S, w: 0.068 * S },
        { u: 0.48, len: 0.15 * S, w: 0.062 * S },
        { u: 0.72, len: 0.13 * S, w: 0.056 * S }
    ];
    for (let i = 0; i < hackleSpecs.length; i++) {
        const hs = hackleSpecs[i];
        const nInfo = neckRes.evalNeckAt(hs.u, -0.010 * S);
        const hGeo = makeFeatherGeo(hs.len, hs.w, 0.014 * S, { segL: 4, ringPts: 6, droop: 0.12, style: 'avian_organic' });
        const hMesh = makeMesh(`griffon_neck_hackle_${i}`, hGeo, i % 2 === 0 ? matPlumage : matVentral);
        hMesh.position.set(...nInfo.localPos);
        hMesh.rotation.set(-0.68, Math.PI, 0);
        nInfo.bone.add(hMesh);
        hGeo.dispose();
    }

    // Ventral throat plumage tufts via evalNeckSurfaceAt(u, Math.PI, ...)
    for (let i = 0; i < 2; i++) {
        const u = 0.28 + i * 0.30;
        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.008 * S);
        const vGeo = makeFeatherGeo(0.14 * S, 0.072 * S, 0.014 * S, { segL: 4, ringPts: 6, droop: 0.15, style: 'avian_organic' });
        const vMesh = makeMesh(`griffon_throat_plume_${i}`, vGeo, matVentral);
        vMesh.position.set(...vInfo.localPos);
        vMesh.rotation.set(vInfo.rotX + 0.55, 0, 0);
        vInfo.bone.add(vMesh);
        vGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('griffon_head', makeCreatureHeadLoft(headSpec), matPlumage));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matPlumage,
        primary: matPlumage,
        trim: matBeak,
        horn: matBeak,
        trimDark: matWingTip
    }, {
        faceHost: headOffset,
        archetypeRole: 'avian_raptor',
        irisColor: gemHex,
        pupilShape: 'round',
        hasArticulatedJaw: true,
        jawOpenRatio: 0.04
    });

    // Sculpted hooked golden eagle beak seamlessly embedded into upper snout
    const beakPts = [
        [0, 0.012 * S, L.headLen * 0.42],
        [0, 0.010 * S, L.headLen * 0.66],
        [0, -0.018 * S, L.headLen * 0.84],
        [0, -0.068 * S, L.headLen * 0.90]
    ];
    const beakGeo = makeTaperedTube(beakPts, [0.056 * S, 0.044 * S, 0.026 * S, 0.008 * S], 10, 8, {
        profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0]
    });
    headOffset.add(markNamedPart(makeMesh('griffon_hooked_beak', beakGeo, matBeak)));

    // Lower beak mandible tucked cleanly beneath upper maxilla
    const lowerBeakHost = faceRes && faceRes.jawHost ? faceRes.jawHost : headOffset;
    const lowerBeakGeo = makeTaperedTube(
        [[0, -0.022 * S, L.headLen * 0.36], [0, -0.032 * S, L.headLen * 0.68]],
        [0.036 * S, 0.016 * S], 6, 8, { profile: 'd_trim', aspect: 0.82, normalHint: [0, -1, 0] }
    );
    lowerBeakHost.add(makeMesh('griffon_lower_beak', lowerBeakGeo, matBeak));

    // Articulated feathered griffon ear-tufts
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.26, sgn * 56, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earBase, {
            role: 'ear_emote', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 25], z: [-25, 25] }
        });
        const earGeo = makeFeatherGeo(0.20 * S, 0.058 * S, 0.016 * S, { segL: 5, ringPts: 6, droop: 0.08, side, style: 'plume_phoenix' });
        const earMesh = makeMesh(`griffon_ear_tuft_${side}`, earGeo, matPlumage);
        earMesh.rotation.set(0.42, Math.PI + sgn * 0.28, sgn * 0.18);
        earPivot.add(earMesh);
        earGeo.dispose();
    }

    // Gilded royal chamfron & brow gem (armorTier >= 2)
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.66, clearance: 0.012 * S, spanAngleDeg: 72, thickness: 0.014 * S, crestHeight: 0.016 * S
        });
        headOffset.add(markNamedPart(makeMesh('griffon_chamfron', chamfronGeo, matArmor)));

        const gemPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.048 * S);
        const browGemGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.25 });
        const browGem = makeMesh('griffon_brow_gem', browGemGeo, matGem);
        browGem.position.set(...gemPt);
        headOffset.add(browGem);
        browGemGeo.dispose();

        if (armorTier >= 3) {
            for (let k = -1; k <= 1; k++) {
                const crownPt = evalCreatureHeadPoint(headSpec, 0.24, k * 24, 0.030 * S);
                const spikeH = (k === 0 ? 0.11 : 0.08) * S;
                const spikeGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.012 * S], [0.008 * S, spikeH * 0.75], [0, spikeH]], 6);
                const spike = makeMesh(`griffon_crown_spike_${k + 1}`, spikeGeo, matArmor);
                spike.position.set(...crownPt);
                spike.rotation.set(-0.32, 0, -k * 0.26);
                headOffset.add(spike);
                spikeGeo.dispose();
            }
        }
    }

    // 3. Articulated Feathered Avian Wings (makeBackMountWingChain + buildAvianWingPlumage)
    let wingSpanEst = 0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingChain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.82), sWing.cy + sWing.ry * 0.52, L.wingZ],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });

        buildAvianWingPlumage(wingChain, {
            primary: matPlumage,
            covert: matVentral,
            tip: matWingTip,
            frame: matCoat
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 6,
            featherThickness: 0.012 * S,
            chordScale: 1.08
        });

        if (armorTier >= 3) {
            const wpGeo = makeCurvedPatch(0.18 * S, 0.15 * S, 0.016 * S, 2.2 / S, 1.4 / S, { segX: 6, segY: 4, oval: 0.65 });
            const wpMesh = makeMesh(`griffon_wing_pauldron_${side}`, wpGeo, matArmor);
            wpMesh.position.set(sgn * 0.08 * S, 0.045 * S, 0.02 * S);
            wpMesh.rotation.set(-Math.PI * 0.36, sgn * 0.18, sgn * -0.22);
            wingChain.shoulderHost.add(wpMesh);
            wpGeo.dispose();
        }

        if (side === 'l') {
            const tipPt = wingChain.jointPositionsInHub[3];
            wingSpanEst = Math.abs(tipPt[0]) * 2 + L.manusLen * 0.45 * (1 - wingFold * 0.6);
        }
    }

    // 4. Quadruped Digitigrade Legs (Eagle Fore-Talons + Lion Hind-Paws)
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -19;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? -5 : -21;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.065 * S) / Math.max(0.6, cosSum);

        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, isFront ? matPlumage : matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.112 : 0.118) * S,
                rJoint: 0.072 * S,
                rEnd: 0.052 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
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

            const pawKind = isFront ? 'reptile_talon' : 'feline_paw';
            const pawMats = isFront
                ? { primary: matBeak, claw: matWingTip, pad: matLeather }
                : { primary: matCoat, claw: matBeak, pad: matLeather };
            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, pawKind, pawMats, { scale: S * 1.05 });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.78,
                    clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                const greave = makeMesh(`griffon_greave_${prefix}${side}`, greaveGeo, matArmor);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    // 5. Lion Tail with Plumed Tuft & Gilded Band
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'griffon_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, -0.14 * S, -0.22 * S],
            [0, -0.32 * S, -0.44 * S],
            [0, -0.26 * S, -0.62 * S]
        ],
        radii: [0.052 * S, 0.036 * S, 0.026 * S, 0.018 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-38, 38] }
        });
    }

    const tailRingGeo = makeLatheProfile([
        [0.016 * S, -0.015 * S], [0.028 * S, -0.015 * S], [0.030 * S, 0], [0.028 * S, 0.015 * S], [0.016 * S, 0.015 * S]
    ], 10);
    const tailRing = makeMesh('griffon_tail_ring', tailRingGeo, matArmor);
    tailRing.rotation.x = Math.PI * 0.5;
    tailRes.tipBone.add(tailRing);
    tailRingGeo.dispose();

    // 3 staggered tail tuft plumes (vertical offset prevents root Z-fighting)
    for (let i = -1; i <= 1; i++) {
        const tGeo = makeFeatherGeo(0.22 * S, 0.064 * S, 0.015 * S, { segL: 4, ringPts: 6, droop: 0.10, style: 'plume_phoenix' });
        const tMesh = makeMesh(`griffon_tail_tuft_${i + 1}`, tGeo, i === 0 ? matWingTip : matCoat);
        tMesh.position.set(0, i * 0.008 * S, 0);
        tMesh.rotation.set(0.12, Math.PI + i * 0.22, 0);
        tailRes.tipBone.add(tMesh);
        tGeo.dispose();
    }

    // 6. Royal Saddle, Caparison, Gilded Peytral & Hero Asymmetric Accents
    if (armorTier >= 1) {
        const caparisonGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.18 * S, {
            segZ: 10, segA: 14, spanAngleDeg: 118, thickness: 0.014 * S, clearance: 0.006 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('griffon_caparison', caparisonGeo, matCloth)));

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.19 * S, L.saddleZ + 0.15 * S, {
            segZ: 8, segA: 12, spanAngleDeg: 84, thickness: 0.022 * S, clearance: 0.022 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('griffon_saddle', saddleGeo, matLeather)));

        // High royal cantle & sculpted front pommel (keeps |z - saddleZ| <= 0.14*S clear for rider seat)
        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.155 * S, 0, 0.044 * S);
        const pommelGeo = makeRoundedBox(0.24 * S, 0.085 * S, 0.055 * S, 0.018 * S, 2, 2.4);
        const pommel = makeMesh('griffon_saddle_pommel', pommelGeo, matArmor);
        pommel.position.set(...pommelPt);
        pommel.rotation.x = 0.25;
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.185 * S, 0, 0.052 * S);
        const cantleGeo = makeRoundedBox(0.28 * S, 0.11 * S, 0.055 * S, 0.020 * S, 2, 2.4);
        const cantle = makeMesh('griffon_saddle_cantle', cantleGeo, matArmor);
        cantle.position.set(...cantlePt);
        cantle.rotation.x = -0.32;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        // Hero Asymmetric Accent #1: Right-flank royal rolled bedroll via buildSaddleBedroll
        buildSaddleBedroll('griffon_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matArmor
        }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetric Accent #2: Left-flank royal heraldic courier satchel + circular crest decal
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.14 * S, Math.PI * 0.48, 0.036 * S);
        const bagGeo = makeRoundedBox(0.085 * S, 0.18 * S, 0.22 * S, 0.022 * S, 2, 2.3);
        const bagMesh = markNamedPart(makeMesh('griffon_courier_satchel_l', bagGeo, matLeather));
        bagMesh.position.set(...bagFrame.pos);
        bagMesh.rotation.set(0, 0, -0.22);
        bodyPivot.add(bagMesh);
        bagGeo.dispose();

        const claspGeo = makeRoundedBox(0.022 * S, 0.038 * S, 0.044 * S, 0.006 * S, 1, 2.2);
        const clasp = makeMesh('griffon_satchel_clasp', claspGeo, matArmor);
        clasp.position.set(0.042 * S, -0.02 * S, 0);
        bagMesh.add(clasp);
        claspGeo.dispose();

        mountSurfaceDecal('griffon_satchel_crest', bagMesh, matCrestDecal, [0.11 * S, 0.11 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, parent: bagMesh
        });
    }

    // Gilded chest peytral breastplate & royal sapphire medallion (armorTier >= 2)
    if (armorTier >= 2) {
        const peytralGeo = makeCurvedPatch(sFront.rx * 1.65, 0.28 * S, 0.020 * S, 2.1 / S, 0.8 / S, { segX: 8, segY: 4, oval: 0.68 });
        const peytral = markNamedPart(makeMesh('griffon_chest_peytral', peytralGeo, matArmor));
        peytral.position.set(0, sFront.cy - 0.05 * S, L.halfL * 0.85);
        peytral.rotation.x = 0.34;
        bodyPivot.add(peytral);
        peytralGeo.dispose();

        const bezelGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.066 * S, 0.016 * S], [0.050 * S, 0.022 * S], [0, 0.022 * S]], 12);
        const bezel = makeMesh('griffon_chest_bezel', bezelGeo, matArmor);
        bezel.position.set(0, sFront.cy - 0.06 * S, L.halfL * 0.89);
        bezel.rotation.x = Math.PI * 0.5 + 0.34;
        bodyPivot.add(bezel);
        bezelGeo.dispose();

        const chestGemGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0 });
        const chestGem = makeMesh('griffon_chest_gem', chestGemGeo, matGem);
        chestGem.position.set(0, 0.018 * S, 0);
        bezel.add(chestGem);
        chestGemGeo.dispose();
    }

    // 7. Mandatory Mount Sockets, Swinging Stirrups & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.048 : 0.014) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.026 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });

        const strapGeo = makeRoundedBox(0.022 * S, 0.30 * S, 0.042 * S, 0.006 * S, 1, 2.2);
        const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
        strap.position.set(0, -0.15 * S, 0);
        stPivot.add(strap);
        strapGeo.dispose();

        const ironGeo = makeRoundedBox(0.032 * S, 0.075 * S, 0.095 * S, 0.010 * S, 1, 2.4);
        const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matArmor);
        iron.position.set(0, -0.32 * S, 0);
        stPivot.add(iron);
        ironGeo.dispose();

        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.068 * S, -0.022 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.04 * S), sMid.cy + 0.02 * S, L.saddleZ - 0.16 * S], [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.13 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', lowerBeakHost, [0, -0.03 * S, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_griffon_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_griffon_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.36 * S).toFixed(4)),
            wingSpan: Number(wingSpanEst.toFixed(4))
        }
    });
}