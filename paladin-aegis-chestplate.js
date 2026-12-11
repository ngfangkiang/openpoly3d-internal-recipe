// Asset: paladin_aegis_chestplate | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: #5 wearable_accessory | Rig: handheld_showcase (articulated pauldrons & tassets)
// Blueprint: Conformed double-walled cuirass, gorget, articulated pauldrons, dorsal spine lames, asymmetric baldric & heraldic sternum core.

export const meta = {
    id: 'paladin_aegis_chestplate',
    name: 'Paladin Aegis Chestplate',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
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
    affordances: ['equippable_torso', 'articulated_pauldrons'],
    sceneTags: ['chestplate', 'armor', 'cuirass', 'paladin', 'wearable', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'obsidian_knight', 'gilded_sun'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasTassets: { type: 'boolean', group: 'structure', default: true },
        hasCoreCrystal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Steel Hero',
            values: { colorway: 'royal_steel', pauldronsTier: 2, openAmount: 0.0, hasTassets: true, hasCoreCrystal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Cuirass',
            values: { colorway: 'royal_steel', pauldronsTier: 1, openAmount: 0.0, hasTassets: false, hasCoreCrystal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Gilded Paladin',
            values: { colorway: 'gilded_sun', pauldronsTier: 3, openAmount: 0.2, hasTassets: true, hasCoreCrystal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Obsidian Night Watch',
            values: { colorway: 'obsidian_knight', pauldronsTier: 2, openAmount: 0.4, hasTassets: true, hasCoreCrystal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Heavy Vanguard',
            values: { colorway: 'obsidian_knight', pauldronsTier: 3, openAmount: 0.6, hasTassets: false, hasCoreCrystal: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_aegis_wings', 'paladin_helm', 'aegis_kite_shield', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeFaceted,
        createHumanoidTorsoSpec, makeConformedGarmentShell,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'obsidian_knight', 'gilded_sun'], 'royal_steel');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasTassets = options.hasTassets !== undefined ? Boolean(options.hasTassets) : true;
    const hasCoreCrystal = options.hasCoreCrystal !== undefined ? Boolean(options.hasCoreCrystal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, openAmount, hasTassets, hasCoreCrystal, nightMode, scale: S });

    const PALETTES = {
        royal_steel: {
            plate: '#B8C4D0',
            trim: '#D4A24C',
            hardware: '#3A414A',
            leather: '#5A3A22',
            cloth: '#2F6FD6',
            core: '#00E5FF'
        },
        obsidian_knight: {
            plate: '#3A414A',
            trim: '#C93B4B',
            hardware: '#262B32',
            leather: '#3E2718',
            cloth: '#4A1E28',
            core: '#FF3B6B'
        },
        gilded_sun: {
            plate: '#D8B464',
            trim: '#FFF6E5',
            hardware: '#6E4726',
            leather: '#6A4224',
            cloth: '#C93B4B',
            core: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        torsoH: 0.56 * S,
        torsoOriginY: -0.29 * S,
        chestRx: Math.max(0.185 * S, (clr.torsoHalfW || 0.18) * 0.96 * S),
        chestRz: Math.max(0.135 * S, (clr.torsoDepth || 0.25) * 0.52 * S),
        hipRx: Math.max(0.165 * S, (clr.torsoHalfW || 0.18) * 0.88 * S),
        shoulderHingeX: Math.max(0.205 * S, (clr.collarHalfW || 0.19) * 1.02 * S),
        shoulderHingeY: 0.175 * S,
        pauldronScale: (0.86 + pauldronsTier * 0.14) * S,
        rMedallion: 0.056 * S,
        rRivet: 0.009 * S,
        rGem: 0.030 * S
    });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: roleProfile.hostBuildWidth,
        chestRx: L.chestRx,
        chestRz: L.chestRz,
        waistTuck: 0.80,
        hipFlare: 1.06
    });

    const matPlate = makeMat('mat_plate_primary', 'primary_surface', {
        color: pal.plate, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_trim_brass', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHardware = makeMat('mat_hardware_dark', 'metal_hardware', {
        color: pal.hardware, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_cloth_lining', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_core_gem', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_chest_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth,
            primaryColor: pal.trim,
            accentColor: pal.core,
            transparentBg: false
        });
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.38,
        metalness: 0.25
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        if (matByName.mat_plate_primary) matByName.mat_plate_primary.color.set(p.plate);
        if (matByName.mat_trim_brass) matByName.mat_trim_brass.color.set(p.trim);
        if (matByName.mat_hardware_dark) matByName.mat_hardware_dark.color.set(p.hardware);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_cloth_lining) matByName.mat_cloth_lining.color.set(p.cloth);
        if (matByName.mat_core_gem) {
            matByName.mat_core_gem.color.set(p.core);
            setDayEmissive(matByName.mat_core_gem, p.core, 0.25);
            setNightEmissive(matByName.mat_core_gem, p.core, 1.35);
        }
    });

    // Primary cuirass container shifted so attach-point [0, 0, 0] sits at torso/sternum center
    const cuirassGroup = makeGroup('cuirass_body_group');
    cuirassGroup.position.set(0, L.torsoOriginY, 0);
    animGroup.add(cuirassGroup);

    // 1. Inner quilted gambeson liner
    const linerMesh = markNamedPart(makeMesh(
        'cuirass_gambeson_liner',
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.08, L.torsoH * 0.90, {
            clearance: 0.008 * S, thickness: 0.012 * S, segY: 12, segA: 24
        }),
        matCloth
    ));
    cuirassGroup.add(linerMesh);

    // 2. Main sculpted steel cuirass shell
    const mainCuirass = markNamedPart(makeMesh(
        'cuirass_main_shell',
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.22, L.torsoH * 0.87, {
            isArmorPlate: true, clearance: 0.016 * S, thickness: 0.022 * S, hemFlare: 0.012 * S, segY: 14, segA: 28
        }),
        matPlate
    ));
    cuirassGroup.add(mainCuirass);

    // 3. Sculpted pectoral front breastplate relief & central sternum keel ridge
    const chestSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.64, 0.002 * S);
    const pectoralPlate = markNamedPart(makeMesh(
        'chest_pectoral_plate',
        makeCurvedPatch(chestSlice.rx * 1.62, L.torsoH * 0.34, 0.018 * S, 1.55 / S, 0.55 / S, { segX: 12, segY: 8, oval: 0.35 }),
        matPlate
    ));
    pectoralPlate.position.set(0, L.torsoH * 0.64, chestSlice.cz + chestSlice.rz + 0.006 * S);
    cuirassGroup.add(pectoralPlate);

    const keelPts = [
        [0, 0.14 * S],
        [0.016 * S, 0.08 * S],
        [0.022 * S, -0.02 * S],
        [0.014 * S, -0.14 * S],
        [0, -0.17 * S],
        [-0.014 * S, -0.14 * S],
        [-0.022 * S, -0.02 * S],
        [-0.016 * S, 0.08 * S]
    ];
    const sternumKeel = makeMesh(
        'chest_sternum_keel',
        makeBeveledExtrude(keelPts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }),
        matTrim
    );
    sternumKeel.position.set(0, L.torsoH * 0.55, chestSlice.cz + chestSlice.rz + 0.010 * S);
    cuirassGroup.add(sternumKeel);

    // 4. High-collar gorget (top-down & neckline polish)
    const neckSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.89, 0.006 * S);
    const gorgetPts = [];
    for (let i = 0; i <= 20; i++) {
        const ang = (i / 20) * Math.PI * 2;
        gorgetPts.push([
            Math.sin(ang) * (neckSlice.rx * 0.78),
            L.torsoH * 0.90 + Math.cos(ang) * 0.012 * S,
            neckSlice.cz + Math.cos(ang) * (neckSlice.rz * 0.84)
        ]);
    }
    const gorgetRing = markNamedPart(makeMesh(
        'gorget_collar_ring',
        makeTaperedTube(gorgetPts, 0.020 * S, 24, 10, { profile: 'd_trim', closed: true }),
        matTrim
    ));
    const gorgetFrontBevel = makeMesh(
        'gorget_front_bevel',
        makeCurvedPatch(neckSlice.rx * 1.15, 0.068 * S, 0.016 * S, 2.2 / S, 0.4 / S, { segX: 10, segY: 6, oval: 0.25 }),
        matPlate
    );
    gorgetFrontBevel.position.set(0, L.torsoH * 0.88, neckSlice.cz + neckSlice.rz * 0.84 + 0.014 * S);
    gorgetFrontBevel.rotation.x = -0.18;
    cuirassGroup.add(gorgetRing, gorgetFrontBevel);

    // 5. Backplate spine ridge, articulated vertebral lames & back-mount lugs (back-3/4 polish)
    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.62, 0.002 * S);
    const backSpineRidge = markNamedPart(makeMesh(
        'back_spine_ridge',
        makeRoundedBox(0.044 * S, L.torsoH * 0.56, 0.028 * S, 0.010 * S, 2, 2.4, 1.15),
        matTrim
    ));
    backSpineRidge.position.set(0, L.torsoH * 0.58, backSlice.cz - backSlice.rz - 0.008 * S);
    cuirassGroup.add(backSpineRidge);

    for (let i = 0; i < 3; i++) {
        const yFrac = 0.74 - i * 0.14;
        const bSlice = torsoSpec.evalOuterAtY(L.torsoH * yFrac, 0.004 * S);
        const lameW = bSlice.rx * (1.42 - i * 0.14);
        const backLame = makeMesh(
            `back_lame_${i + 1}`,
            makeCurvedPatch(lameW, 0.072 * S, 0.015 * S, 1.6 / S, 0.35 / S, { segX: 10, segY: 5, oval: 0.20 }),
            i === 1 ? matHardware : matPlate
        );
        backLame.position.set(0, L.torsoH * yFrac, bSlice.cz - bSlice.rz - (0.010 + i * 0.003) * S);
        backLame.rotation.y = Math.PI;
        cuirassGroup.add(backLame);
    }

    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const lug = makeMesh(
            `back_mount_lug_${side}`,
            makeRoundedBox(0.036 * S, 0.046 * S, 0.032 * S, 0.009 * S, 2, 2.4),
            matTrim
        );
        lug.position.set(sgn * 0.085 * S, L.torsoH * 0.68, backSlice.cz - backSlice.rz - 0.012 * S);
        cuirassGroup.add(lug);
    }

    // 6. Waist belt, buckle & cinch hardware
    const beltMesh = markNamedPart(makeMesh(
        'waist_leather_belt',
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.14, L.torsoH * 0.25, {
            isTrimBand: true, overOuterGarment: true, clearance: 0.008 * S, thickness: 0.018 * S, segY: 6, segA: 24
        }),
        matLeather
    ));
    cuirassGroup.add(beltMesh);

    const waistSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.195, 0.004 * S);
    const buckleFrame = markNamedPart(makeMesh(
        'waist_buckle_frame',
        makeRecessedPanel(0.086 * S, 0.068 * S, 0.026 * S, 0.014 * S, 0.012 * S, 0.004 * S, { face: '+z' }),
        matTrim
    ));
    buckleFrame.position.set(0, L.torsoH * 0.195, waistSlice.cz + waistSlice.rz + 0.012 * S);

    const buckleTongue = makeMesh(
        'waist_buckle_tongue',
        makeRoundedBox(0.014 * S, 0.044 * S, 0.016 * S, 0.004 * S, 2, 2.4),
        matHardware
    );
    buckleTongue.position.set(0, L.torsoH * 0.195, waistSlice.cz + waistSlice.rz + 0.018 * S);
    cuirassGroup.add(buckleFrame, buckleTongue);

    // 7. Torso-conformed shoulder straps & asymmetric cross-chest baldric
    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const strapStart = [sgn * L.chestRx * 0.56, L.torsoH * 0.76, chestSlice.cz + chestSlice.rz * 0.86];
        const strapEnd = [sgn * L.chestRx * 0.56, L.torsoH * 0.74, backSlice.cz - backSlice.rz * 0.86];
        const shStrap = makeMesh(
            `shoulder_strap_${side}`,
            makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
                mode: 'over_shoulder', inBackMountSpace: false, clearance: 0.014 * S, strapWidth: 0.040 * S, strapThick: 0.012 * S
            }),
            matLeather
        );
        cuirassGroup.add(shStrap);
    }

    // Asymmetric focal accent: cross-chest leather baldric (left shoulder +X to right hip -X) + brass clasp
    const baldricStart = [L.chestRx * 0.68, L.torsoH * 0.80, chestSlice.cz + chestSlice.rz * 0.62];
    const baldricEnd = [-waistSlice.rx * 0.88, L.torsoH * 0.21, waistSlice.cz + waistSlice.rz * 0.35];
    const baldricMesh = markNamedPart(makeMesh(
        'baldric_cross_strap',
        makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
            mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S
        }),
        matLeather
    ));
    const baldricClasp = makeMesh(
        'baldric_brass_clasp',
        makeRoundedBox(0.042 * S, 0.042 * S, 0.022 * S, 0.008 * S, 2, 2.4),
        matTrim
    );
    baldricClasp.position.set(L.chestRx * 0.44, L.torsoH * 0.68, chestSlice.cz + chestSlice.rz + 0.020 * S);
    baldricClasp.rotation.z = -0.52;
    cuirassGroup.add(baldricMesh, baldricClasp);

    // 8. Front sternum circular heraldic medallion + 512px decal + optional energy core
    const bezelPairs = [
        [0, -0.012 * S],
        [L.rMedallion * 1.12, -0.012 * S],
        [L.rMedallion * 1.08, 0.006 * S],
        [L.rMedallion * 0.92, 0.016 * S],
        [0, 0.016 * S]
    ];
    const medallionBezel = markNamedPart(makeMesh(
        'chest_medallion_bezel',
        makeLatheProfile(bezelPairs, 20),
        matTrim
    ));
    medallionBezel.rotation.x = Math.PI * 0.5;
    medallionBezel.position.set(0, L.torsoH * 0.62, chestSlice.cz + chestSlice.rz + 0.018 * S);
    cuirassGroup.add(medallionBezel);

    mountSurfaceDecal('chest_heraldry_decal', medallionBezel, matHeraldry, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: medallionBezel
    });

    if (hasCoreCrystal) {
        const corePivot = markNamedPart(mountPivotAtLocal(
            'core_pivot',
            animGroup,
            [0, L.torsoOriginY + L.torsoH * 0.62, chestSlice.cz + chestSlice.rz + 0.042 * S],
            {
                role: 'energy_core',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: [-360, 360] },
                idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
            }
        ));
        const coreGem = makeMesh('chest_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
        coreGem.scale.set(0.85, 1.18, 0.68);
        corePivot.add(coreGem);

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const prong = makeMesh(
                `core_prong_${i + 1}`,
                makeRoundedBox(0.012 * S, 0.028 * S, 0.020 * S, 0.004 * S, 2, 2.4),
                matTrim
            );
            prong.position.set(Math.cos(ang) * L.rGem * 0.92, Math.sin(ang) * L.rGem * 0.92, -0.006 * S);
            prong.rotation.z = ang + Math.PI * 0.5;
            corePivot.add(prong);
        }
    }

    // Chunky brass rivets on pectoral corners
    const rivetOffsets = [
        [0.115 * S, 0.74, 0.92],
        [-0.115 * S, 0.74, 0.92],
        [0.095 * S, 0.44, 0.94],
        [-0.095 * S, 0.44, 0.94]
    ];
    for (let i = 0; i < rivetOffsets.length; i++) {
        const [rxPos, yFrac, zMul] = rivetOffsets[i];
        const rSlice = torsoSpec.evalOuterAtY(L.torsoH * yFrac, 0.004 * S);
        const rivet = makeMesh(
            `rivet_chest_${i + 1}`,
            makeRoundedBox(L.rRivet * 1.9, L.rRivet * 1.9, L.rRivet * 1.4, L.rRivet * 0.5, 2, 2.4),
            matTrim
        );
        rivet.position.set(rxPos, L.torsoH * yFrac, rSlice.cz + rSlice.rz * zMul + 0.008 * S);
        cuirassGroup.add(rivet);
    }

    // 9. Articulated Pauldrons (Zeroed Rest Pose, openAmount sunk into makeOffsetGroup)
    const pauldronPivots = {};
    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(
            `pauldron_${side}_pivot`,
            animGroup,
            [sgn * L.shoulderHingeX, L.shoulderHingeY, 0],
            {
                role: 'shoulder_armor',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-10, 45] : [-45, 10] }
            }
        ));
        pauldronPivots[side] = pPivot;

        const pHost = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, {
            rot: [0, 0, sgn * openAmount * 0.42]
        });

        // Bridge hinge strap embedding into torso shoulder
        const bridge = makeMesh(
            `pauldron_hinge_${side}`,
            makeRoundedBox(0.056 * S, 0.026 * S, 0.058 * S, 0.008 * S, 2, 2.4),
            matHardware
        );
        bridge.position.set(-sgn * 0.014 * S, -0.006 * S, 0);
        pHost.add(bridge);

        // Main outer pauldron dome
        const domeW = 0.195 * L.pauldronScale;
        const domeH = 0.165 * L.pauldronScale;
        const pDome = markNamedPart(makeMesh(
            `pauldron_dome_${side}`,
            makeCurvedPatch(domeW, domeH, 0.022 * S, 2.6 / S, 1.8 / S, { segX: 12, segY: 8, oval: 0.40 }),
            matPlate
        ));
        pDome.position.set(sgn * 0.068 * L.pauldronScale, -0.010 * S, 0);
        pDome.rotation.y = sgn * Math.PI * 0.5;
        pDome.rotation.z = -sgn * 0.34;
        pHost.add(pDome);

        // Brass rim crest over pauldron dome
        const pTrim = makeMesh(
            `pauldron_trim_${side}`,
            makeCurvedPatch(domeW * 1.04, 0.036 * S, 0.016 * S, 2.5 / S, 0.6 / S, { segX: 10, segY: 4, oval: 0.15 }),
            matTrim
        );
        pTrim.position.set(sgn * (0.068 * L.pauldronScale + 0.010 * S), 0.044 * L.pauldronScale, 0);
        pTrim.rotation.y = sgn * Math.PI * 0.5;
        pTrim.rotation.z = -sgn * 0.20;
        pHost.add(pTrim);

        // Overlapping lower lames scaled by pauldronsTier
        const lameCount = pauldronsTier;
        for (let k = 0; k < lameCount; k++) {
            const lame = makeMesh(
                `pauldron_lame_${k + 1}_${side}`,
                makeCurvedPatch(domeW * (0.94 - k * 0.08), 0.056 * S, 0.016 * S, 2.8 / S, 0.7 / S, { segX: 10, segY: 4, oval: 0.22 }),
                k % 2 === 0 ? matPlate : matHardware
            );
            lame.position.set(
                sgn * (0.082 + k * 0.014) * L.pauldronScale,
                (-0.064 - k * 0.036) * L.pauldronScale,
                0
            );
            lame.rotation.y = sgn * Math.PI * 0.5;
            lame.rotation.z = -sgn * (0.18 - k * 0.05);
            pHost.add(lame);
        }

        // Tier 3 haute-piece neck guard flange
        if (pauldronsTier >= 3) {
            const hautePiece = makeMesh(
                `pauldron_hautepiece_${side}`,
                makeCurvedPatch(0.115 * S, 0.072 * S, 0.016 * S, 1.9 / S, 0.4 / S, { segX: 8, segY: 4, oval: 0.28 }),
                matTrim
            );
            hautePiece.position.set(sgn * 0.014 * S, 0.068 * S, 0);
            hautePiece.rotation.y = sgn * Math.PI * 0.5;
            hautePiece.rotation.z = sgn * 0.22;
            pHost.add(hautePiece);
        }

        addCollider({
            name: `col_pauldron_${side}`,
            type: 'box',
            parentNode: pPivot,
            center: [sgn * 0.07 * L.pauldronScale, -0.04 * L.pauldronScale, 0],
            halfExtents: [0.085 * L.pauldronScale, 0.11 * L.pauldronScale, 0.105 * L.pauldronScale],
            layer: 'equipment'
        });
    }

    // 10. Optional Articulated Hip Tassets (structure knob)
    if (hasTassets) {
        const fauldRim = makeMesh(
            'waist_fauld_rim',
            makeConformedGarmentShell(torsoSpec, L.torsoH * 0.06, L.torsoH * 0.15, {
                isArmorPlate: true, clearance: 0.018 * S, thickness: 0.016 * S, hemFlare: 0.016 * S, segY: 6, segA: 24
            }),
            matPlate
        );
        cuirassGroup.add(fauldRim);

        for (const [idx, sgn] of [1, -1].entries()) {
            const side = idx === 0 ? 'l' : 'r';
            const tPivot = markNamedPart(mountPivotAtLocal(
                `tasset_${side}_pivot`,
                animGroup,
                [sgn * (L.hipRx + 0.018 * S), L.torsoOriginY + L.torsoH * 0.16, 0.025 * S],
                {
                    role: 'hip_tasset',
                    kind: 'rigid_pivot',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: { z: sgn > 0 ? [-5, 35] : [-35, 5] }
                }
            ));
            const tHost = makeOffsetGroup(tPivot, `tasset_${side}_offset`, {
                rot: [0, 0, sgn * openAmount * 0.30]
            });

            const tStrap = makeMesh(
                `tasset_strap_${side}`,
                makeRoundedBox(0.018 * S, 0.048 * S, 0.042 * S, 0.005 * S, 2, 2.4),
                matLeather
            );
            tStrap.position.set(0, -0.012 * S, 0);
            tHost.add(tStrap);

            for (let k = 0; k < 2; k++) {
                const tLame = makeMesh(
                    `tasset_lame_${k + 1}_${side}`,
                    makeCurvedPatch((0.155 - k * 0.022) * S, 0.078 * S, 0.016 * S, 2.0 / S, 0.4 / S, { segX: 8, segY: 4, oval: 0.25 }),
                    k === 0 ? matPlate : matTrim
                );
                tLame.position.set(sgn * (0.018 + k * 0.010) * S, (-0.056 - k * 0.058) * S, 0.014 * S);
                tLame.rotation.y = sgn * (Math.PI * 0.38);
                tLame.rotation.z = sgn * 0.12;
                tHost.add(tLame);
            }
        }
    }

    // Sockets & Primary Collider
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
    addSocket('back_mount', animGroup, [0, L.torsoOriginY + L.torsoH * 0.66, backSlice.cz - backSlice.rz - 0.028 * S], [0, Math.PI, 0], {
        accepts: ['cape_gear', 'wings', 'backpack', 'ammo_quiver']
    });
    addSocket('belt_pouch_l', animGroup, [L.hipRx + 0.036 * S, L.torsoOriginY + L.torsoH * 0.19, 0.020 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_cuirass_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0, 0],
        halfExtents: [L.chestRx + 0.04 * S, L.torsoH * 0.52, L.chestRz + 0.045 * S],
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