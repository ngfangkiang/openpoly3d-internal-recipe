// Asset: leather_brigandine_coat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Rigid-soft decoupled medieval leather brigandine coat with riveted dorsal yoke, layered lamellar plates,
// waist cinch belt, asymmetric pouch & braided seal lanyard, and host-envelope-aware pauldron clearance.

export const meta = {
    id: 'leather_brigandine_coat',
    name: 'Leather Brigandine Coat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'armored_coat', 'cloth_physics'],
    sceneTags: ['wearable', 'cape_gear', 'brigandine', 'leather', 'medieval', 'armor', 'coat'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_brigand', options: ['crimson_brigand', 'ranger_bark', 'obsidian_warden'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        coatLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        flareAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasShoulderMantle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Brigand', values: { colorway: 'crimson_brigand', pauldronsTier: 2, coatLength: 1.0, flareAmount: 0.0, hasShoulderMantle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Half-Coat', values: { colorway: 'ranger_bark', pauldronsTier: 1, coatLength: 0.8, flareAmount: 0.0, hasShoulderMantle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Warden', values: { colorway: 'obsidian_warden', pauldronsTier: 3, coatLength: 1.25, flareAmount: 0.2, hasShoulderMantle: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch', values: { colorway: 'obsidian_warden', pauldronsTier: 2, coatLength: 1.1, flareAmount: 0.4, hasShoulderMantle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wind-Swept Ranger', values: { colorway: 'ranger_bark', pauldronsTier: 1, coatLength: 1.15, flareAmount: 0.6, hasShoulderMantle: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['brigandine_shoulder_pauldrons', 'medieval_leather_buckler', 'warden_ranger_hood', 'riveted_belt_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, registerJoint,
        makeRoundedBox, makeTaperedTube, makeCurvedPatch, makeSubdividedSheet, makeLatheProfile, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_brigand', 'ranger_bark', 'obsidian_warden'], 'crimson_brigand');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const coatLength = clamp(options.coatLength, 0.8, 1.25, 1.0);
    const flareAmount = clamp(options.flareAmount, 0.0, 1.0, 0.0);
    const hasShoulderMantle = options.hasShoulderMantle !== undefined ? Boolean(options.hasShoulderMantle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, coatLength, flareAmount, hasShoulderMantle, nightMode, scale: S });

    const PALETTES = {
        crimson_brigand: {
            leather: '#7D2B32', trim: '#4A2E1B', lining: '#3B2824',
            brass: '#D4A24C', iron: '#4B525C', ribbon: '#9C2F3A', core: '#FF9E2C'
        },
        ranger_bark: {
            leather: '#7B5030', trim: '#4D321E', lining: '#2E5A3C',
            brass: '#C89B4B', iron: '#474F54', ribbon: '#3B8C5A', core: '#46E8A8'
        },
        obsidian_warden: {
            leather: '#343942', trim: '#23272E', lining: '#452838',
            brass: '#B8C4D0', iron: '#3A414A', ribbon: '#2F6FD6', core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_brigand;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const collarHalfWBase = (clr.collarHalfW || (0.20 + pauldronsTier * 0.028)) * S;
    const shoulderArchLift = (clr.shoulderArchLiftY || (0.045 + pauldronsTier * 0.015)) * S;
    const backClear = Math.max(0.052 * S, (clr.backClearZ || 0.055) * S);

    const L = strictLayout({
        S,
        collarHalfW: collarHalfWBase,
        collarArchY: shoulderArchLift,
        collarY: (clr.pauldronClearY || 0.02) * S,
        mountZ: 0.018 * S,
        backClearZ: backClear,
        coatW: Math.max(0.42 * S, collarHalfWBase * 1.92),
        coatH: 0.86 * S * coatLength,
        coatThick: 0.020 * S,
        yokeW: Math.max(0.32 * S, collarHalfWBase * 1.48),
        yokeH: 0.21 * S,
        yokeD: 0.036 * S,
        rCollar: 0.030 * S,
        rRivet: 0.011 * S,
        rGem: 0.026 * S,
        hasShoulderMantle
    });

    const matLeather = makeMat('mat_brigandine_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_brigandine_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matLining = makeMat('mat_brigandine_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matRibbon = makeMat('mat_brigandine_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brigandine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_brigandine_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_brigandine_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_brigandine_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.leather,
            accentColor: pal.brass,
            transparentBg: false
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.52, metalness: 0.22, clipCircle: true, transparent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_brigand;
        if (matByName.mat_brigandine_leather) matByName.mat_brigandine_leather.color.set(p.leather);
        if (matByName.mat_brigandine_trim) matByName.mat_brigandine_trim.color.set(p.trim);
        if (matByName.mat_brigandine_lining) matByName.mat_brigandine_lining.color.set(p.lining);
        if (matByName.mat_brigandine_ribbon) matByName.mat_brigandine_ribbon.color.set(p.ribbon);
        if (matByName.mat_brigandine_brass) matByName.mat_brigandine_brass.color.set(p.brass);
        if (matByName.mat_brigandine_iron) matByName.mat_brigandine_iron.color.set(p.iron);
        if (matByName.mat_brigandine_core) {
            matByName.mat_brigandine_core.color.set(p.core);
            setDayEmissive(matByName.mat_brigandine_core, p.core, 0.22);
            setNightEmissive(matByName.mat_brigandine_core, p.core, 1.35);
        }
    });

    const rivetGeo = makeLatheProfile([
        [0, 0],
        [L.rRivet * 1.15, 0],
        [L.rRivet * 1.05, L.rRivet * 0.45],
        [L.rRivet * 0.65, L.rRivet * 0.82],
        [0, L.rRivet * 0.95]
    ], 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.collarY, L.mountZ], {
        role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));
    const collarOffset = makeOffsetGroup(collarClaspPivot, 'collar_flare_offset', { rot: [flareAmount * 0.08, 0, 0] });

    const mountPad = makeMesh('collar_mount_pad', makeRoundedBox(0.18 * S, 0.14 * S, 0.026 * S, 0.008 * S, 2, 2.4), matTrim);
    mountPad.position.set(0, -0.02 * S, -0.006 * S);
    collarOffset.add(mountPad);

    const archPts = [
        [-L.collarHalfW, -0.03 * S, -0.06 * S],
        [-L.collarHalfW * 0.72, L.collarArchY * 0.92, -0.01 * S],
        [-L.collarHalfW * 0.30, L.collarArchY * 0.65, L.backClearZ * 0.78],
        [0, L.collarArchY * 0.52, L.backClearZ * 0.96],
        [L.collarHalfW * 0.30, L.collarArchY * 0.65, L.backClearZ * 0.78],
        [L.collarHalfW * 0.72, L.collarArchY * 0.92, -0.01 * S],
        [L.collarHalfW, -0.03 * S, -0.06 * S]
    ];
    const collarArch = markNamedPart(makeMesh('collar_arch_outer', makeTaperedTube(archPts, [L.rCollar * 0.85, L.rCollar * 1.15, L.rCollar * 1.1, L.rCollar * 1.15, L.rCollar * 1.1, L.rCollar * 1.15, L.rCollar * 0.85], 22, 10, { profile: 'd_trim', aspect: 0.75 }), matTrim));
    collarOffset.add(collarArch);

    const liningPts = archPts.map(([x, y, z]) => [x * 0.94, y + 0.018 * S, z - 0.014 * S]);
    const collarLining = makeMesh('collar_lining_roll', makeTaperedTube(liningPts, L.rCollar * 0.72, 18, 8), matLining);
    collarOffset.add(collarLining);

    const yokePlate = markNamedPart(makeMesh('dorsal_yoke_plate', makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.014 * S, 2, 2.5, 0.88), matLeather));
    yokePlate.position.set(0, -0.055 * S, L.backClearZ * 0.90);
    collarOffset.add(yokePlate);

    const yokeTrimTop = makeMesh('dorsal_yoke_welt', makeRoundedBox(L.yokeW * 1.04, 0.028 * S, L.yokeD * 1.16, 0.009 * S, 2, 2.4), matTrim);
    yokeTrimTop.position.set(0, 0.045 * S, L.backClearZ * 0.94);
    collarOffset.add(yokeTrimTop);

    const crestBezel = makeMesh('dorsal_crest_bezel', makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.068 * S, 0.014 * S],
        [0.056 * S, 0.020 * S],
        [0, 0.020 * S]
    ], 16), matBrass);
    crestBezel.rotation.x = Math.PI * 0.5;
    crestBezel.position.set(0, -0.062 * S, L.backClearZ * 0.90 + L.yokeD * 0.5 - 0.003 * S);
    collarOffset.add(crestBezel);

    mountSurfaceDecal('dorsal_crest_decal', yokePlate, matCrestDecal, [0.105 * S, 0.105 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.018 * S, conformToSurface: 'auto', parent: collarOffset
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarOffset, [0, 0.036 * S, L.backClearZ * 0.94 + L.yokeD * 0.62], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const claspHousing = makeMesh('clasp_housing', makeRoundedBox(0.068 * S, 0.052 * S, 0.024 * S, 0.010 * S, 2, 2.4), matBrass);
    const claspGem = makeMesh('clasp_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
    claspGem.position.set(0, 0, 0.014 * S);
    corePivot.add(claspHousing, claspGem);

    for (let i = 0; i < 6; i++) {
        const sgn = i < 3 ? -1 : 1;
        const row = i % 3;
        const rx = sgn * (L.yokeW * 0.34 - row * 0.016 * S);
        const ry = -0.008 * S - row * 0.048 * S;
        const rv = makeMesh(`yoke_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(rx, ry, L.backClearZ * 0.90 + L.yokeD * 0.48);
        collarOffset.add(rv);
    }

    if (L.hasShoulderMantle) {
        for (const [idx, side] of ['l', 'r'].entries()) {
            const sgn = idx === 0 ? -1 : 1;
            const mantlePlate = markNamedPart(makeMesh(`mantle_plate_${side}`, makeCurvedPatch(0.18 * S, 0.15 * S, 0.018 * S, 1.8, 0.9, { segX: 8, segY: 8, oval: 0.35 }), matLeather));
            mantlePlate.position.set(sgn * (L.collarHalfW * 0.78), L.collarArchY * 0.36, L.backClearZ * 0.52);
            mantlePlate.rotation.set(-0.22, sgn * 0.42, sgn * -0.26);
            collarOffset.add(mantlePlate);

            const mantleTrim = makeMesh(`mantle_trim_${side}`, makeCurvedPatch(0.19 * S, 0.036 * S, 0.022 * S, 1.8, 0.4, { segX: 8, segY: 4 }), matTrim);
            mantleTrim.position.set(sgn * (L.collarHalfW * 0.80), L.collarArchY * 0.36 - 0.058 * S, L.backClearZ * 0.56);
            mantleTrim.rotation.set(-0.22, sgn * 0.42, sgn * -0.26);
            collarOffset.add(mantleTrim);

            const mantleStrap = makeMesh(`mantle_strap_${side}`, makeRoundedBox(0.085 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.3), matTrim);
            mantleStrap.position.set(sgn * (L.collarHalfW * 0.48), L.collarArchY * 0.48, L.backClearZ * 0.88);
            mantleStrap.rotation.set(0, sgn * 0.16, sgn * -0.14);
            collarOffset.add(mantleStrap);

            const mantleClasp = makeMesh(`mantle_clasp_${side}`, makeRoundedBox(0.032 * S, 0.034 * S, 0.022 * S, 0.007 * S, 2, 2.4), matBrass);
            mantleClasp.position.set(sgn * (L.collarHalfW * 0.46), L.collarArchY * 0.48, L.backClearZ * 0.95);
            collarOffset.add(mantleClasp);

            for (let r = 0; r < 3; r++) {
                const mRv = makeMesh(`mantle_rivet_${r + 1}_${side}`, rivetGeo, matBrass);
                mRv.position.set(
                    sgn * (L.collarHalfW * 0.72 + r * 0.034 * S),
                    L.collarArchY * 0.36 - 0.014 * S - r * 0.018 * S,
                    L.backClearZ * 0.62 - r * 0.012 * S
                );
                mRv.rotation.y = sgn * 0.42;
                collarOffset.add(mRv);
            }
        }
    }

    const ribbonLPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarOffset, [-L.collarHalfW * 0.52, L.collarArchY * 0.25, L.backClearZ * 0.92], {
        role: 'ribbon_lanyard', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 45], z: [-25, 25] }
    }));
    const ribbonPts = [
        [0, 0.01 * S, 0],
        [-0.045 * S, -0.11 * S, 0.032 * S],
        [-0.075 * S, -0.24 * S, 0.052 * S],
        [-0.062 * S, -0.37 * S, 0.065 * S]
    ];
    const ribbonRig = makeSkinnedTube('brigandine_ribbon_l', ribbonPts, [0.022 * S, 0.026 * S, 0.028 * S, 0.022 * S], matRibbon, {
        boneCount: 3, bonePrefix: 'ribbon_l', parent: ribbonLPivot, pinRoot: true, tubularSeg: 14, radialSeg: 8, profile: 'ribbon', aspect: 0.35
    });
    for (const rb of ribbonRig.bones) {
        registerJoint(rb, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 45], z: [-25, 25] } });
    }
    const sealHousing = makeMesh('ribbon_seal_housing_l', makeRoundedBox(0.046 * S, 0.046 * S, 0.020 * S, 0.010 * S, 2, 2.4), matBrass);
    sealHousing.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
    const sealGem = makeMesh('ribbon_seal_gem_l', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matCore, false);
    sealGem.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2] + 0.011 * S);
    ribbonRig.tipBone.add(sealHousing, sealGem);

    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarOffset, [0, -0.075 * S, L.backClearZ], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));
    const capeOffset = makeOffsetGroup(capePivot, 'cape_flare_offset', { rot: [flareAmount * 0.32, 0, 0] });

    const coatGeo = makeSubdividedSheet(L.coatW, L.coatH, L.coatThick, {
        segX: 14, segY: 16,
        topWidthRatio: 0.80, bottomWidthRatio: 1.24,
        curveZ: 0.068 * S, slopeZ: 0.042 * S,
        wrapCurvX: 1.10, pleatAmp: 0.011 * S, pleatCount: 4,
        centered: false
    });
    const coatRig = bindAutoSkinByAxis('brigandine_coat_body', coatGeo, matLeather, {
        boneCount: 3, bonePrefix: 'cape', axis: 'y', invert: true, pinRoot: true, parent: capeOffset
    });
    markNamedPart(coatRig.mesh);

    for (const cb of coatRig.bones) {
        registerJoint(cb, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    const capeBone1 = coatRig.bones[0];
    const capeBone2 = coatRig.bones[1] || coatRig.bones[0];
    const segStepY = L.coatH / 3;

    const lameSpecs = [
        { name: 'coat_lame_upper', host: capeBone1, y: -segStepY * 0.38, z: 0.032 * S, w: L.coatW * 0.76, h: 0.11 * S },
        { name: 'coat_lame_mid', host: capeBone1, y: -segStepY * 0.78, z: 0.044 * S, w: L.coatW * 0.82, h: 0.115 * S },
        { name: 'coat_lame_lower', host: capeBone2, y: -segStepY * 0.22, z: 0.056 * S, w: L.coatW * 0.88, h: 0.12 * S }
    ];
    for (let li = 0; li < lameSpecs.length; li++) {
        const sp = lameSpecs[li];
        const lame = markNamedPart(makeMesh(sp.name, makeCurvedPatch(sp.w, sp.h, 0.014 * S, 1.15, 0.25, { segX: 10, segY: 4 }), matIron));
        lame.position.set(0, sp.y, sp.z);
        sp.host.add(lame);

        for (const sgn of [-1, 1]) {
            const lRv = makeMesh(`lame_rivet_${li + 1}_${sgn < 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            lRv.position.set(sgn * sp.w * 0.34, sp.y, sp.z + 0.008 * S);
            sp.host.add(lRv);
        }
    }

    const beltY = -segStepY * 0.56;
    const beltZ = 0.064 * S;
    const beltHalfW = L.coatW * 0.46;
    const beltPts = [
        [-beltHalfW, beltY, beltZ - 0.042 * S],
        [-beltHalfW * 0.5, beltY, beltZ + 0.004 * S],
        [0, beltY, beltZ + 0.016 * S],
        [beltHalfW * 0.5, beltY, beltZ + 0.004 * S],
        [beltHalfW, beltY, beltZ - 0.042 * S]
    ];
    const waistBelt = markNamedPart(makeMesh('waist_cinch_belt', makeTaperedTube(beltPts, 0.024 * S, 16, 8, { profile: 'strap', aspect: 0.45 }), matTrim));
    capeBone2.add(waistBelt);

    const buckleFrame = makeMesh('waist_buckle_frame', makeRecessedPanel(0.072 * S, 0.056 * S, 0.022 * S, 0.012 * S, 0.012 * S, 0.004 * S, { face: '+z' }), matBrass);
    buckleFrame.position.set(0, beltY, beltZ + 0.022 * S);
    const bucklePin = makeMesh('waist_buckle_pin', makeRoundedBox(0.010 * S, 0.042 * S, 0.014 * S, 0.003 * S, 2, 2.2), matIron);
    bucklePin.position.set(0, beltY, beltZ + 0.028 * S);
    capeBone2.add(buckleFrame, bucklePin);

    for (const [kIdx, sgn] of [-1, 1].entries()) {
        const keeper = makeMesh(`waist_keeper_${kIdx === 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.054 * S, 0.024 * S, 0.006 * S, 2, 2.4), matBrass);
        keeper.position.set(sgn * 0.088 * S, beltY, beltZ + 0.014 * S);
        keeper.rotation.y = sgn * -0.18;
        capeBone2.add(keeper);
    }

    const pouchBody = markNamedPart(makeMesh('belt_pouch_body_r', makeRoundedBox(0.095 * S, 0.115 * S, 0.058 * S, 0.016 * S, 2, 2.5), matTrim));
    pouchBody.position.set(beltHalfW * 0.58, beltY - 0.068 * S, beltZ + 0.016 * S);
    pouchBody.rotation.set(0.08, -0.28, -0.06);
    const pouchFlap = makeMesh('belt_pouch_flap_r', makeRoundedBox(0.102 * S, 0.052 * S, 0.064 * S, 0.014 * S, 2, 2.5), matLeather);
    pouchFlap.position.set(beltHalfW * 0.58, beltY - 0.032 * S, beltZ + 0.022 * S);
    pouchFlap.rotation.set(0.08, -0.28, -0.06);
    const pouchClasp = makeMesh('belt_pouch_clasp_r', makeRoundedBox(0.024 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass);
    pouchClasp.position.set(beltHalfW * 0.58 + 0.008 * S, beltY - 0.056 * S, beltZ + 0.054 * S);
    pouchClasp.rotation.set(0.08, -0.28, -0.06);
    capeBone2.add(pouchBody, pouchFlap, pouchClasp);

    for (const [hIdx, side] of ['l', 'r'].entries()) {
        const sgn = hIdx === 0 ? -1 : 1;
        const hemBone = markNamedPart(makeBonePivot(`cape_hem_${side}_bone`, capeBone2, [sgn * L.coatW * 0.42, -segStepY * 0.92, 0.058 * S], {
            role: 'cloth_hem', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 55], z: [-25, 25] }
        }));
        const gusset = makeMesh(`hem_gusset_${side}`, makeRoundedBox(0.115 * S, 0.145 * S, 0.022 * S, 0.008 * S, 2, 2.4, 1.12), matTrim);
        gusset.position.set(sgn * 0.022 * S, -0.048 * S, 0.008 * S);
        gusset.rotation.set(0.06, sgn * -0.28, sgn * 0.12);
        const finial = makeMesh(`hem_finial_${side}`, makeRoundedBox(0.044 * S, 0.038 * S, 0.026 * S, 0.009 * S, 2, 2.5), matBrass);
        finial.position.set(sgn * 0.035 * S, -0.105 * S, 0.014 * S);
        finial.rotation.y = sgn * -0.28;
        hemBone.add(gusset, finial);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_coat_collar', type: 'box', parentNode: collarClaspPivot,
        center: [0, 0.01 * S, L.backClearZ * 0.72],
        halfExtents: [L.collarHalfW * 1.05, 0.12 * S, 0.08 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_coat_body', type: 'box', parentNode: capePivot,
        center: [0, -L.coatH * 0.5, 0.05 * S],
        halfExtents: [L.coatW * 0.56, L.coatH * 0.52, 0.08 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            coatLength: Number(L.coatH.toFixed(4)),
            collarSpan: Number((L.collarHalfW * 2).toFixed(4))
        }
    });
}