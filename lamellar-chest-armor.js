// Asset: lamellar_chest_armor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Conformed torso gambeson + multi-tier overlapping lamellar lames & lacing cords
// Rig: Articulated hinged lamellar pauldrons (pauldron_l/r_pivot), hip tassets (tasset_l/r_pivot), & gorget rune core_pivot

export const meta = {
    id: 'lamellar_chest_armor',
    name: 'Lamellar Chest Armor',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_torso', 'articulated_pauldrons', 'articulated_tassets'],
    sceneTags: ['armor', 'lamellar', 'chestplate', 'wearable', 'medieval', 'warrior'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'imperial_crimson',
            options: ['imperial_crimson', 'jade_iron', 'azure_gilded']
        },
        pauldronsTier: {
            type: 'number',
            group: 'proportion',
            default: 2,
            min: 1,
            max: 3,
            step: 1
        },
        lamellarRows: {
            type: 'number',
            group: 'structure',
            default: 4,
            min: 3,
            max: 5,
            step: 1
        },
        hasTassets: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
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
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Imperial Vanguard',
            values: {
                colorway: 'imperial_crimson',
                pauldronsTier: 2,
                lamellarRows: 4,
                hasTassets: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Scout Brigandine',
            values: {
                colorway: 'jade_iron',
                pauldronsTier: 1,
                lamellarRows: 3,
                hasTassets: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Cataphract',
            values: {
                colorway: 'azure_gilded',
                pauldronsTier: 3,
                lamellarRows: 5,
                hasTassets: true,
                openAmount: 0.2,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Guard Flex',
            values: {
                colorway: 'azure_gilded',
                pauldronsTier: 3,
                lamellarRows: 4,
                hasTassets: true,
                openAmount: 0.6,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Heavy Corslet',
            values: {
                colorway: 'imperial_crimson',
                pauldronsTier: 3,
                lamellarRows: 3,
                hasTassets: false,
                openAmount: 0.4,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'lamellar_war_helm',
        'lamellar_vambraces',
        'heraldic_war_cape',
        'iron_kite_shield'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch, makeFaceted,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        inferEquipmentRoleProfile, evalWearableClearance,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_crimson', 'jade_iron', 'azure_gilded'], 'imperial_crimson');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const lamellarRows = clampInt(options.lamellarRows, 3, 5, 4);
    const hasTassets = options.hasTassets !== undefined ? Boolean(options.hasTassets) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, lamellarRows, hasTassets, openAmount, nightMode, scale: S });

    const PALETTES = {
        imperial_crimson: {
            plate: '#4B5460',
            trim: '#D4A24C',
            leather: '#5A3A22',
            cord: '#C93B4B',
            core: '#FF9E2C',
            crestBg: '#7A202B'
        },
        jade_iron: {
            plate: '#3A414A',
            trim: '#C49A45',
            leather: '#4B321E',
            cord: '#3B8C5A',
            core: '#56E39F',
            crestBg: '#244E36'
        },
        azure_gilded: {
            plate: '#B8C4D0',
            trim: '#D8A94E',
            leather: '#4A382B',
            cord: '#2F6FD6',
            core: '#00E5FF',
            crestBg: '#1D3E78'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_crimson;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.02
    });

    const L = strictLayout({
        S,
        pauldronsTier,
        lamellarRows,
        hasTassets: hasTassets ? 1 : 0,
        buildWidth: roleProfile.hostBuildWidth,
        torsoH: 0.50 * S,
        chestRx: Math.max(0.185 * S, (clr.collarHalfW || 0.19) * 0.94 * S),
        chestRz: 0.135 * S,
        waistRx: 0.165 * S,
        waistRz: 0.118 * S,
        baseClearance: 0.014 * S,
        plateThick: 0.013 * S,
        rBoss: 0.056 * S,
        rRivet: 0.0075 * S,
        rCord: 0.0055 * S,
        shoulderLiftY: (clr.shoulderArchLiftY || 0.032) * S,
        pauldronSpan: (0.115 + pauldronsTier * 0.022) * S,
        tassetLen: 0.165 * S
    });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: L.buildWidth,
        chestRx: L.chestRx,
        chestRz: L.chestRz,
        waistTuck: 0.88,
        hipFlare: 1.05
    });

    const matPlate = makeMat('mat_lamellar_plate', 'primary_surface', {
        color: pal.plate,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_leather_liner', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matCord = makeMat('mat_lacing_cord', 'cloth_accent', {
        color: pal.cord,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_rune_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.14,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_lamellar_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.trim,
            accentColor: pal.cord,
            transparentBg: false
        });
    }, {
        size: 256,
        roughness: 0.36,
        metalness: 0.22,
        clipCircle: true,
        transparent: true,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.0,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.35
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
        if (matByName.mat_lamellar_plate) matByName.mat_lamellar_plate.color.set(p.plate);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
        if (matByName.mat_leather_liner) matByName.mat_leather_liner.color.set(p.leather);
        if (matByName.mat_lacing_cord) matByName.mat_lacing_cord.color.set(p.cord);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(p.core);
            setDayEmissive(matByName.mat_rune_core, p.core, 0.22);
            setNightEmissive(matByName.mat_rune_core, p.core, 1.45);
        }
        if (matByName.mat_lamellar_crest) {
            setDayEmissive(matByName.mat_lamellar_crest, p.core, 0.0);
            setNightEmissive(matByName.mat_lamellar_crest, p.core, 0.35);
        }
    });

    // 1. Primary Conformed Under-Gambeson & Upper Cuirass Yoke
    const gambesonGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.96, {
        clearance: L.baseClearance,
        thickness: 0.016 * S,
        segY: 10,
        segA: 24
    });
    const gambesonMesh = markNamedPart(makeMesh('gambeson_liner', gambesonGeo, matLeather));
    animGroup.add(gambesonMesh);

    const yokeGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.75, L.torsoH * 0.97, {
        clearance: L.baseClearance + 0.018 * S,
        thickness: 0.014 * S,
        isArmorPlate: true,
        segY: 6,
        segA: 24
    });
    const yokeMesh = markNamedPart(makeMesh('cuirass_yoke', yokeGeo, matPlate));
    animGroup.add(yokeMesh);

    // 2. Overlapping Lamellar Plate Tiers + Lacing Cords (Full 360-degree Front & Back)
    const lamellarGroup = markNamedPart(makeGroup('lamellar_tiers_group'));
    animGroup.add(lamellarGroup);

    const tierBotY = 0.068 * S;
    const tierTopY = L.torsoH * 0.77;
    const tierSpan = tierTopY - tierBotY;
    const rowStep = tierSpan / L.lamellarRows;
    const lamesPerRow = 14;

    for (let row = 0; row < L.lamellarRows; row++) {
        const y0 = tierBotY + row * rowStep;
        const y1 = y0 + rowStep * 1.16;
        const yMid = (y0 + y1) * 0.5;
        const rowClear = L.baseClearance + 0.020 * S + row * 0.0022 * S;

        const bandGeo = makeConformedGarmentShell(torsoSpec, y0, y1, {
            clearance: rowClear,
            thickness: 0.010 * S,
            hemFlare: 0.008 * S,
            isTrimBand: true,
            registerLayer: false,
            segY: 3,
            segA: 24
        });
        lamellarGroup.add(makeMesh(`lamellar_band_${row + 1}`, bandGeo, matLeather));

        const slice = torsoSpec.evalAtY(yMid);
        const approxPerim = Math.PI * (3 * (slice.rx + slice.rz) - Math.sqrt((3 * slice.rx + slice.rz) * (slice.rx + 3 * slice.rz)));
        const lameW = (approxPerim / lamesPerRow) * 0.92;
        const lameH = rowStep * 1.12;
        const lameD = L.plateThick;

        const cordPts = [];
        const cordSamples = 28;
        for (let k = 0; k < cordSamples; k++) {
            const ang = (k / cordSamples) * Math.PI * 2;
            cordPts.push(torsoSpec.evalSurfaceAt(yMid, ang, rowClear + lameD + 0.005 * S));
        }
        lamellarGroup.add(makeMesh(
            `lamellar_cord_${row + 1}`,
            makeTaperedTube(cordPts, L.rCord, 28, 6, { closed: true, profile: 'strap', aspect: 0.65 }),
            matCord
        ));

        for (let i = 0; i < lamesPerRow; i++) {
            const ang = (i / lamesPerRow) * Math.PI * 2 + (row % 2) * (Math.PI / lamesPerRow);
            const surfPt = torsoSpec.evalSurfaceAt(yMid, ang, rowClear + lameD * 0.48);
            const lameMesh = makeMesh(
                `lame_r${row + 1}_${i + 1}`,
                makeRoundedBox(lameW, lameH, lameD, 0.005 * S, 1, 2.35),
                matPlate
            );
            lameMesh.position.set(surfPt[0], surfPt[1], surfPt[2]);
            lameMesh.rotation.set(0.08, ang, (rand() - 0.5) * 0.025);
            lamellarGroup.add(lameMesh);
        }
    }

    // 3. Sculpted Gorget Collar & Back Spine Harness (Top-Down & Back-3/4 Polish)
    const gorgetY = L.torsoH * 0.955;
    const gorgetPtsFront = [];
    const gorgetPtsBack = [];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const angF = -Math.PI * 0.44 + t * Math.PI * 0.88;
        const angB = Math.PI * 0.56 + t * Math.PI * 0.88;
        const pF = torsoSpec.evalSurfaceAt(gorgetY, angF, L.baseClearance + 0.026 * S);
        const pB = torsoSpec.evalSurfaceAt(gorgetY + 0.012 * S, angB, L.baseClearance + 0.026 * S);
        gorgetPtsFront.push([pF[0], pF[1] + Math.sin(t * Math.PI) * 0.014 * S, pF[2]]);
        gorgetPtsBack.push([pB[0], pB[1] + Math.sin(t * Math.PI) * 0.022 * S, pB[2]]);
    }
    const gorgetFront = markNamedPart(makeMesh(
        'gorget_collar_front',
        makeTaperedTube(gorgetPtsFront, [0.016 * S, 0.022 * S, 0.016 * S], 16, 8, { profile: 'd_trim', aspect: 1.25 }),
        matTrim
    ));
    const gorgetBack = markNamedPart(makeMesh(
        'gorget_collar_back',
        makeTaperedTube(gorgetPtsBack, [0.016 * S, 0.024 * S, 0.016 * S], 16, 8, { profile: 'd_trim', aspect: 1.3 }),
        matTrim
    ));
    animGroup.add(gorgetFront, gorgetBack);

    const backMidPt = torsoSpec.evalSurfaceAt(L.torsoH * 0.52, Math.PI, L.baseClearance + 0.036 * S);
    const backSpinePlate = markNamedPart(makeMesh(
        'back_spine_plate',
        makeRoundedBox(0.088 * S, L.torsoH * 0.56, 0.024 * S, 0.008 * S, 2, 2.4),
        matTrim
    ));
    backSpinePlate.position.set(backMidPt[0], backMidPt[1], backMidPt[2]);
    animGroup.add(backSpinePlate);

    for (const [bIdx, yFrac] of [0.34, 0.52, 0.70].entries()) {
        const bp = torsoSpec.evalSurfaceAt(L.torsoH * yFrac, Math.PI, L.baseClearance + 0.048 * S);
        const bRiv = makeMesh(`back_spine_rivet_${bIdx + 1}`, new THREE.CylinderGeometry(L.rRivet * 1.25, L.rRivet * 1.25, 0.012 * S, 6), matPlate);
        bRiv.rotation.x = Math.PI * 0.5;
        bRiv.position.set(bp[0], bp[1], bp[2]);
        animGroup.add(bRiv);
    }

    // 4. Over-Shoulder Harness Straps & Asymmetric Baldric
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const startA = torsoSpec.evalSurfaceAt(L.torsoH * 0.76, sgn * 0.42, L.baseClearance + 0.032 * S);
        const endA = torsoSpec.evalSurfaceAt(L.torsoH * 0.72, Math.PI - sgn * 0.42, L.baseClearance + 0.032 * S);
        const strapGeo = makeTorsoConformedStrap(torsoSpec, startA, endA, {
            mode: 'over_shoulder',
            clearance: L.baseClearance + 0.026 * S,
            strapWidth: 0.040 * S,
            strapThick: 0.012 * S,
            inBackMountSpace: false
        });
        animGroup.add(markNamedPart(makeMesh(`shoulder_strap_${side}`, strapGeo, matLeather)));

        const buckleMesh = makeMesh(`shoulder_buckle_${side}`, makeRoundedBox(0.048 * S, 0.034 * S, 0.016 * S, 0.005 * S, 2, 2.4), matTrim);
        buckleMesh.position.set(startA[0], startA[1] - 0.010 * S, startA[2] + 0.008 * S);
        buckleMesh.rotation.y = sgn * 0.35;
        animGroup.add(buckleMesh);
    }

    const baldricStart = torsoSpec.evalSurfaceAt(L.torsoH * 0.82, -0.52, L.baseClearance + 0.036 * S);
    const baldricEnd = torsoSpec.evalSurfaceAt(0.08 * S, 0.92, L.baseClearance + 0.036 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
        mode: 'cross_chest',
        clearance: L.baseClearance + 0.036 * S,
        strapWidth: 0.034 * S,
        strapThick: 0.011 * S,
        inBackMountSpace: false
    });
    animGroup.add(markNamedPart(makeMesh('asymmetric_baldric_strap', baldricGeo, matCord)));

    // 5. Pectoral Heraldic Boss + Decal & Gorget Energy Rune Core
    const bossPt = torsoSpec.evalSurfaceAt(L.torsoH * 0.62, 0, L.baseClearance + 0.044 * S);
    const bossPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        bossPts.push([Math.cos(a) * L.rBoss, Math.sin(a) * L.rBoss]);
    }
    const pectoralBoss = markNamedPart(makeMesh(
        'pectoral_heraldic_boss',
        makeBeveledExtrude(bossPts, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }),
        matTrim
    ));
    pectoralBoss.position.set(bossPt[0], bossPt[1], bossPt[2]);
    animGroup.add(pectoralBoss);

    mountSurfaceDecal('pectoral_crest_decal', pectoralBoss, matCrestDecal, [L.rBoss * 1.72, L.rBoss * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const coreAnchor = torsoSpec.evalSurfaceAt(L.torsoH * 0.88, 0, L.baseClearance + 0.044 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [coreAnchor[0], coreAnchor[1], coreAnchor[2]], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezel = makeMesh('gorget_core_bezel', makeRoundedBox(0.052 * S, 0.052 * S, 0.018 * S, 0.012 * S, 2, 2.5), matTrim);
    const coreGem = makeMesh('gorget_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matCore, false);
    coreGem.position.set(0, 0, 0.012 * S);
    corePivot.add(coreBezel, coreGem);

    // 6. Cinched Waist Belt, Central Buckle & Asymmetric Left-Hip Utility Pouch
    const beltGeo = makeConformedGarmentShell(torsoSpec, -0.015 * S, 0.072 * S, {
        overOuterGarment: true,
        clearance: 0.016 * S,
        thickness: 0.018 * S,
        segY: 4,
        segA: 24
    });
    animGroup.add(markNamedPart(makeMesh('waist_cinch_belt', beltGeo, matLeather)));

    const bucklePt = torsoSpec.evalOuterSurfaceAt(0.028 * S, 0, 0.012 * S);
    const beltBuckleFrame = markNamedPart(makeMesh('belt_buckle_frame', makeRoundedBox(0.082 * S, 0.068 * S, 0.022 * S, 0.008 * S, 2, 2.4), matTrim));
    beltBuckleFrame.position.set(bucklePt[0], bucklePt[1], bucklePt[2]);
    const beltBuckleProng = makeMesh('belt_buckle_prong', makeRoundedBox(0.044 * S, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.2), matPlate);
    beltBuckleProng.position.set(bucklePt[0], bucklePt[1], bucklePt[2] + 0.012 * S);
    animGroup.add(beltBuckleFrame, beltBuckleProng);

    const pouchPt = torsoSpec.evalOuterSurfaceAt(0.022 * S, 1.32, 0.024 * S);
    const hipPouchGroup = markNamedPart(makeGroup('hip_utility_pouch_l'));
    hipPouchGroup.position.set(pouchPt[0], pouchPt[1], pouchPt[2]);
    hipPouchGroup.rotation.set(0, 1.32, -0.08);
    const pouchBody = makeMesh('hip_pouch_body_l', makeRoundedBox(0.078 * S, 0.088 * S, 0.044 * S, 0.012 * S, 2, 2.4), matLeather);
    const pouchFlap = makeMesh('hip_pouch_flap_l', makeRoundedBox(0.082 * S, 0.042 * S, 0.048 * S, 0.010 * S, 2, 2.4), matCord);
    pouchFlap.position.set(0, 0.026 * S, 0.004 * S);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', makeRoundedBox(0.020 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.3), matTrim);
    pouchClasp.position.set(0, 0.004 * S, 0.026 * S);
    hipPouchGroup.add(pouchBody, pouchFlap, pouchClasp);
    animGroup.add(hipPouchGroup);

    // 7. Articulated Hinged Lamellar Pauldrons (Zeroed Pivots + Offset Sink)
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const shAnchor = torsoSpec.evalSurfaceAt(L.torsoH * 0.90, sgn * Math.PI * 0.5, L.baseClearance + 0.018 * S);
        const pauldronPivot = markNamedPart(mountPivotAtLocal(`pauldron_${side}_pivot`, animGroup, [shAnchor[0], shAnchor[1] + L.shoulderLiftY * 0.45, shAnchor[2]], {
            role: 'pauldron_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: side === 'l' ? [-10, 45] : [-45, 10] },
            defaultOpenRatio: openAmount
        }));

        const openRad = sgn * openAmount * 0.55;
        const pauldronOffset = makeOffsetGroup(pauldronPivot, `pauldron_${side}_offset`, { rot: [0, 0, openRad] });

        const capGeo = makeCurvedPatch(0.165 * S, 0.135 * S, 0.016 * S, 3.2 / S, 2.2 / S, { segX: 10, segY: 8, oval: 0.72 });
        const capMesh = makeMesh(`pauldron_cap_${side}`, capGeo, matTrim);
        capMesh.rotation.set(-Math.PI * 0.42, sgn * Math.PI * 0.5, 0);
        capMesh.position.set(sgn * 0.055 * S, 0.024 * S, 0);
        pauldronOffset.add(capMesh);

        for (let t = 0; t < L.pauldronsTier; t++) {
            const lameW = (0.148 + t * 0.012) * S;
            const lameH = 0.048 * S;
            const pLameGeo = makeCurvedPatch(lameW, lameH, 0.014 * S, 2.8 / S, 0.6 / S, { segX: 8, segY: 4, oval: 0.25 });
            const pLame = makeMesh(`pauldron_lame_${side}_${t + 1}`, pLameGeo, matPlate);
            pLame.rotation.set(0, sgn * Math.PI * 0.5, -sgn * (0.28 + t * 0.06));
            pLame.position.set(sgn * (0.095 + t * 0.018) * S, -0.022 * S - t * 0.042 * S, 0);
            pauldronOffset.add(pLame);

            const pCord = makeMesh(`pauldron_cord_${side}_${t + 1}`, makeRoundedBox(0.016 * S, 0.012 * S, lameW * 0.86, 0.004 * S, 1, 2.2), matCord);
            pCord.position.set(sgn * (0.106 + t * 0.018) * S, -0.022 * S - t * 0.042 * S, 0);
            pauldronOffset.add(pCord);
        }

        addCollider({
            name: `col_pauldron_${side}`,
            type: 'box',
            parentNode: pauldronPivot,
            center: [sgn * 0.08 * S, -0.03 * S, 0],
            halfExtents: [L.pauldronSpan * 0.55, (0.06 + L.pauldronsTier * 0.024) * S, 0.09 * S],
            layer: 'equipment'
        });
    }

    // 8. Optional Articulated Lamellar Hip Tassets & Center Fauld Apron
    if (hasTassets) {
        const fauldPt = torsoSpec.evalOuterSurfaceAt(-0.005 * S, 0, 0.006 * S);
        const fauldPivot = markNamedPart(mountPivotAtLocal('fauld_front_pivot', animGroup, [fauldPt[0], fauldPt[1], fauldPt[2]], {
            role: 'tasset_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-48, 8] },
            defaultOpenRatio: openAmount
        }));
        const fauldOffset = makeOffsetGroup(fauldPivot, 'fauld_front_offset', { rot: [-openAmount * 0.42, 0, 0] });
        for (let f = 0; f < 3; f++) {
            const fPlate = makeMesh(
                `fauld_plate_${f + 1}`,
                makeRoundedBox((0.125 - f * 0.014) * S, 0.046 * S, 0.014 * S, 0.005 * S, 1, 2.3),
                f === 2 ? matTrim : matPlate
            );
            fPlate.position.set(0, -0.030 * S - f * 0.044 * S, 0.004 * S + f * 0.003 * S);
            fauldOffset.add(fPlate);
        }

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const tasAnchor = torsoSpec.evalOuterSurfaceAt(-0.005 * S, sgn * 1.15, 0.008 * S);
            const tassetPivot = markNamedPart(mountPivotAtLocal(`tasset_${side}_pivot`, animGroup, [tasAnchor[0], tasAnchor[1], tasAnchor[2]], {
                role: 'tasset_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z', 'x'],
                limitsDeg: {
                    z: side === 'l' ? [-8, 45] : [-45, 8],
                    x: [-35, 20]
                },
                defaultOpenRatio: openAmount
            }));
            const tasOffset = makeOffsetGroup(tassetPivot, `tasset_${side}_offset`, { rot: [0, 0, sgn * openAmount * 0.46] });

            const tasStrap = makeMesh(`tasset_strap_${side}`, makeRoundedBox(0.016 * S, 0.042 * S, 0.056 * S, 0.005 * S, 1, 2.2), matLeather);
            tasStrap.position.set(sgn * 0.006 * S, -0.014 * S, 0);
            tasOffset.add(tasStrap);

            for (let r = 0; r < 3; r++) {
                const tGeo = makeCurvedPatch(0.142 * S, 0.048 * S, 0.013 * S, 2.2 / S, 0.3 / S, { segX: 6, segY: 3, oval: 0.15 });
                const tPlate = makeMesh(`tasset_plate_${side}_${r + 1}`, tGeo, r === 2 ? matTrim : matPlate);
                tPlate.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.10);
                tPlate.position.set(sgn * (0.014 + r * 0.006) * S, -0.036 * S - r * 0.045 * S, 0);
                tasOffset.add(tPlate);

                const tCord = makeMesh(`tasset_cord_${side}_${r + 1}`, makeRoundedBox(0.014 * S, 0.010 * S, 0.128 * S, 0.003 * S, 1, 2.2), matCord);
                tCord.position.set(sgn * (0.022 + r * 0.006) * S, -0.036 * S - r * 0.045 * S, 0);
                tasOffset.add(tCord);
            }

            addCollider({
                name: `col_tasset_${side}`,
                type: 'box',
                parentNode: tassetPivot,
                center: [sgn * 0.022 * S, -L.tassetLen * 0.5, 0],
                halfExtents: [0.030 * S, L.tassetLen * 0.52, 0.078 * S],
                layer: 'equipment'
            });
        }
    }

    // 9. Sockets & Primary Torso Collider
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('back_mount', animGroup, [0, L.torsoH * 0.66, -L.chestRz - L.baseClearance - 0.036 * S], [0, Math.PI, 0], {
        accepts: ['cape_gear', 'backpack', 'ammo_quiver', 'wings']
    });
    addSocket('belt_pouch_l', animGroup, [L.waistRx + L.baseClearance + 0.048 * S, 0.028 * S, 0.028 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_lamellar_torso',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.torsoH * 0.48, 0],
        halfExtents: [L.chestRx + 0.055 * S, L.torsoH * 0.52, L.chestRz + 0.055 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}