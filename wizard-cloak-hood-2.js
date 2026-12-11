// Asset: wizard_cloak_hood | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Rig: aquatic_flyer (collar_clasp_pivot -> hood_pivot + cape_pivot -> cape_1..3_bone + cape_hem_l/r_bone + ribbon_l_pivot)
// Space: socket_back_mount (+Z outward back, -Z character front, -X anatomical left, +X anatomical right)

export const meta = {
    id: 'wizard_cloak_hood',
    name: 'Wizard Cloak & Hood',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_back', 'articulated_hood', 'flowing_cape'],
    sceneTags: ['cloak', 'cape', 'hood', 'wizard', 'mage', 'fantasy', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_indigo', options: ['astral_indigo', 'crimson_pyromancer', 'emerald_druid'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        cloakLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Astral Archmage',
            values: { colorway: 'astral_indigo', pauldronsTier: 1, cloakLength: 1.0, openAmount: 0.15, hasRibbon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Druid Travel Mantle',
            values: { colorway: 'emerald_druid', pauldronsTier: 1, cloakLength: 0.75, openAmount: 0.85, hasRibbon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Pyromancer',
            values: { colorway: 'crimson_pyromancer', pauldronsTier: 3, cloakLength: 1.25, openAmount: 0.0, hasRibbon: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Ritual',
            values: { colorway: 'astral_indigo', pauldronsTier: 2, cloakLength: 1.1, openAmount: 0.25, hasRibbon: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Hood-Down Battlemage',
            values: { colorway: 'crimson_pyromancer', pauldronsTier: 2, cloakLength: 0.9, openAmount: 0.65, hasRibbon: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arcane_wizard_staff', 'starlight_spellbook', 'alchemist_potion_pack', 'mage_vinyl_apprentice'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup, registerJoint,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeSubdividedSheet,
        makeHoodShell, makeCurvedPatch, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'crimson_pyromancer', 'emerald_druid'], 'astral_indigo');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const cloakLength = clamp(options.cloakLength, 0.75, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, cloakLength, openAmount, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        astral_indigo: { cloak: '#24346B', lining: '#3B2864', leather: '#4B3224', brass: '#D4A24C', core: '#00E5FF' },
        crimson_pyromancer: { cloak: '#8F2432', lining: '#471822', leather: '#3F281E', brass: '#DFAB52', core: '#FF9E2C' },
        emerald_druid: { cloak: '#245940', lining: '#1B3A2C', leather: '#5A3A22', brass: '#C9A258', core: '#5EF2A5' }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_indigo;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const collarHalfW = (clr.collarHalfW || 0.24) * S;
    const shoulderArchY = (clr.shoulderArchLiftY || 0.055) * S;
    const backClearZ = Math.max(0.042 * S, (clr.backClearZ || 0.048) * S);
    const headH = 0.42 * S;

    const L = strictLayout({
        S,
        headH,
        collarHalfW,
        shoulderArchY,
        backClearZ,
        collarY: shoulderArchY + 0.02 * S,
        collarZ: backClearZ * 0.55,
        hoodBaseY: 0.055 * S,
        hoodBaseZ: 0.015 * S,
        capeTopY: -0.02 * S,
        capeTopZ: backClearZ * 0.55,
        capeW: Math.max(0.54 * S, collarHalfW * 2.15),
        capeLen: 0.96 * S * cloakLength,
        mantleLen: 0.30 * S,
        mantleW: Math.max(0.50 * S, collarHalfW * 2.02),
        hasRibbon,
        openAmount
    });

    const matCloak = makeMat('mat_cloak_fabric', 'cloth_accent', {
        color: pal.cloak, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matLining = makeMat('mat_mantle_lining', 'primary_surface', {
        color: pal.lining, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_arcane_gem', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_celestial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE67';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#E5BE67';
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rTip = i % 2 === 0 ? rOuter * 0.74 : rOuter * 0.50;
            const rBase = rOuter * 0.18;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rTip, cy + Math.sin(ang) * rTip);
            ctx.lineTo(cx + Math.cos(ang + 0.24) * rBase, cy + Math.sin(ang + 0.24) * rBase);
            ctx.lineTo(cx + Math.cos(ang - 0.24) * rBase, cy + Math.sin(ang - 0.24) * rBase);
            ctx.closePath();
            ctx.fill();
        }

        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.26, 0.35, Math.PI * 1.65);
        ctx.stroke();

        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.30,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.12,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        if (matByName.mat_cloak_fabric) matByName.mat_cloak_fabric.color.set(p.cloak);
        if (matByName.mat_mantle_lining) matByName.mat_mantle_lining.color.set(p.lining);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_arcane_gem) {
            matByName.mat_arcane_gem.color.set(p.core);
            setDayEmissive(matByName.mat_arcane_gem, p.core, 0.28);
            setNightEmissive(matByName.mat_arcane_gem, p.core, 1.45);
        }
        if (matByName.mat_celestial_decal) {
            setDayEmissive(matByName.mat_celestial_decal, p.core, 0.12);
            setNightEmissive(matByName.mat_celestial_decal, p.core, 0.85);
        }
    });

    // 1. Rigid Collar & Shoulder Yoke Pivot (Zeroed Rest Pose)
    const collarPivot = markNamedPart(makeBonePivot('collar_clasp_pivot', animGroup, [0, L.collarY, L.collarZ], {
        role: 'collar_clasp',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-5, 10] }
    }));

    const hw = L.collarHalfW;
    const collarPts = [
        [-hw * 0.72, -0.045 * S, -0.155 * S],
        [-hw * 1.02, 0.015 * S, -0.055 * S],
        [-hw * 0.84, 0.038 * S, 0.032 * S],
        [0, 0.046 * S, 0.052 * S],
        [hw * 0.84, 0.038 * S, 0.032 * S],
        [hw * 1.02, 0.015 * S, -0.055 * S],
        [hw * 0.72, -0.045 * S, -0.155 * S]
    ];
    const collarYoke = markNamedPart(makeMesh(
        'collar_yoke_arch',
        makeTaperedTube(collarPts, [0.034 * S, 0.048 * S, 0.056 * S, 0.060 * S, 0.056 * S, 0.048 * S, 0.034 * S], 28, 12, {
            profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
        }),
        matLining
    ));
    collarPivot.add(collarYoke);

    const collarTrimPts = collarPts.map(([x, y, z]) => [x * 1.03, y + 0.022 * S, z + 0.010 * S]);
    const collarTrim = makeMesh(
        'collar_gold_trim',
        makeTaperedTube(collarTrimPts, 0.012 * S, 28, 8, { profile: 'round', capEnds: true }),
        matBrass
    );
    collarPivot.add(collarTrim);

    const backPad = makeMesh(
        'collar_back_harness_pad',
        makeRoundedBox(hw * 1.08, 0.095 * S, 0.046 * S, 0.016 * S, 2, 2.4),
        matLeather
    );
    backPad.position.set(0, -0.010 * S, 0.012 * S);
    collarPivot.add(backPad);

    // Shoulder mantlet guards (Left = -X, Right = +X in socket_back_mount space)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const mantlet = markNamedPart(makeMesh(
            `shoulder_mantlet_${side}`,
            makeCurvedPatch(0.16 * S, 0.14 * S, 0.018 * S, 1.6 / S, 1.1 / S, { segX: 8, segY: 6, oval: 0.65 }),
            matLining
        ));
        mantlet.position.set(sgn * hw * 0.94, -0.015 * S, -0.015 * S);
        mantlet.rotation.set(0.28, sgn * 1.28, sgn * 0.34);
        collarPivot.add(mantlet);

        const claspPlate = makeMesh(
            `collar_clasp_plate_${side}`,
            makeRoundedBox(0.052 * S, 0.044 * S, 0.020 * S, 0.008 * S, 2, 2.5),
            matBrass
        );
        claspPlate.position.set(sgn * hw * 0.68, -0.046 * S, -0.158 * S);
        claspPlate.rotation.set(0.18, sgn * 0.42, 0);
        collarPivot.add(claspPlate);

        const rStud = 0.010 * S;
        const stud = makeMesh(
            `collar_stud_${side}`,
            makeFaceted(new THREE.OctahedronGeometry(rStud, 0)),
            matBrass
        );
        stud.position.set(sgn * hw * 0.88, 0.025 * S, 0.024 * S);
        collarPivot.add(stud);
    }

    // Front brass clasp chain connecting left and right front clasp plates
    const chainPts = [
        [-hw * 0.64, -0.048 * S, -0.162 * S],
        [-hw * 0.30, -0.088 * S, -0.182 * S],
        [0, -0.102 * S, -0.190 * S],
        [hw * 0.30, -0.088 * S, -0.182 * S],
        [hw * 0.64, -0.048 * S, -0.162 * S]
    ];
    const claspChain = makeMesh(
        'collar_clasp_chain',
        makeTaperedTube(chainPts, 0.0075 * S, 16, 6, { profile: 'round', capEnds: true }),
        matBrass
    );
    collarPivot.add(claspChain);

    // Asymmetric Hero Focal: Left-shoulder (-X) Crescent Arcane Brooch + Pulsing Core Crystal
    const broochGroupPos = [-hw * 0.72, -0.040 * S, -0.168 * S];
    const broochRing = markNamedPart(makeMesh(
        'brooch_crescent_frame',
        makeLatheProfile([
            [0.018 * S, -0.008 * S],
            [0.032 * S, -0.006 * S],
            [0.034 * S, 0.006 * S],
            [0.020 * S, 0.009 * S],
            [0.018 * S, -0.008 * S]
        ], 14),
        matBrass
    ));
    broochRing.position.set(broochGroupPos[0], broochGroupPos[1], broochGroupPos[2]);
    broochRing.rotation.set(Math.PI * 0.5, 0.38, 0);
    collarPivot.add(broochRing);

    const corePivot = markNamedPart(makeBonePivot('core_pivot', collarPivot, [
        broochGroupPos[0] - 0.006 * S,
        broochGroupPos[1],
        broochGroupPos[2] - 0.008 * S
    ], {
        role: 'energy_core',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const broochGem = makeMesh(
        'brooch_arcane_gem',
        makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)),
        matCore,
        false
    );
    corePivot.add(broochGem);

    // Upper Back Capelet Tier + Celestial Emblem Decal (Back-3/4 Focal Polish)
    const capeletGeo = makeSubdividedSheet(L.mantleW, L.mantleLen, 0.015 * S, {
        segX: 12,
        segY: 8,
        topWidthRatio: 0.62,
        bottomWidthRatio: 1.08,
        curveZ: 0.038 * S,
        slopeZ: 0.048 * S,
        wrapCurvX: 1.1 / S,
        pleatAmp: 0.008 * S,
        pleatCount: 4,
        centered: false
    });
    const backCapelet = markNamedPart(makeMesh('back_shoulder_capelet', capeletGeo, matLining));
    backCapelet.position.set(0, 0.022 * S, 0.048 * S);
    collarPivot.add(backCapelet);

    const capeletHemPts = [
        [-L.mantleW * 0.48, -L.mantleLen + 0.026 * S, 0.068 * S],
        [-L.mantleW * 0.24, -L.mantleLen + 0.014 * S, 0.118 * S],
        [0, -L.mantleLen + 0.008 * S, 0.136 * S],
        [L.mantleW * 0.24, -L.mantleLen + 0.014 * S, 0.118 * S],
        [L.mantleW * 0.48, -L.mantleLen + 0.026 * S, 0.068 * S]
    ];
    const capeletHemTrim = makeMesh(
        'back_capelet_hem_trim',
        makeTaperedTube(capeletHemPts, 0.0085 * S, 20, 6, { profile: 'round', capEnds: true }),
        matBrass
    );
    collarPivot.add(capeletHemTrim);

    const crestSize = 0.15 * S;
    mountSurfaceDecal('decal_celestial_crest', backCapelet, matCrestDecal, [crestSize, crestSize], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0055,
        offsetUV: [0, 0.015 * S],
        conformToSurface: 'auto',
        parent: collarPivot
    });

    // 2. Articulated Deep Wizard Hood (Zeroed Rest Pose + openAmount sunk into hood_offset)
    const hoodPivot = markNamedPart(makeBonePivot('hood_pivot', collarPivot, [0, L.hoodBaseY, L.hoodBaseZ], {
        role: 'hood_hinge',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-15, 75] }
    }));
    const hoodOffset = makeOffsetGroup(hoodPivot, 'hood_offset', {
        rot: [openAmount * 0.92, 0, 0],
        pos: [0, -openAmount * 0.032 * S, openAmount * 0.048 * S]
    });

    // Cowl neck-fold ring anchoring hood seamlessly to collar yoke
    const cowlPts = [
        [-0.145 * S, 0.006 * S, -0.055 * S],
        [-0.162 * S, 0.014 * S, 0.015 * S],
        [0, 0.022 * S, 0.058 * S],
        [0.162 * S, 0.014 * S, 0.015 * S],
        [0.145 * S, 0.006 * S, -0.055 * S]
    ];
    const hoodCowl = makeMesh(
        'hood_cowl_fold',
        makeTaperedTube(cowlPts, [0.028 * S, 0.034 * S, 0.038 * S, 0.034 * S, 0.028 * S], 18, 10, {
            profile: 'round', capEnds: true
        }),
        matCloak
    );
    hoodOffset.add(hoodCowl);

    // Conformed double-walled wizard hood rotated 180 deg Y so face opening faces -Z (host front) and pointed tail drapes +Z (back)
    const hoodGeo = makeHoodShell(L.headH, {
        style: 'mage_deep',
        expand: 1.18,
        crownExpand: 1.24,
        sideExpand: 1.18,
        backExpand: 1.22,
        wallThick: 0.016 * S,
        faceOpenHalfWDeg: 54,
        faceTopElevDeg: 38,
        faceBotElevDeg: -36,
        browPeak: 0.048 * S,
        browOverhang: 0.056 * S,
        tailLength: 0.26 * S,
        tailDroop: 0.14 * S,
        tailPinch: 0.24,
        neckDrapeDrop: 0.075 * S,
        shoulderFlare: 0.055 * S,
        foldAmp: 0.012 * S,
        foldFreq: 4.5
    });
    const hoodMesh = markNamedPart(makeMesh('wizard_hood_shell', hoodGeo, matCloak));
    hoodMesh.position.set(0, L.headH * 0.44, -0.055 * S);
    hoodMesh.rotation.y = Math.PI;
    hoodOffset.add(hoodMesh);

    // Gold embroidered brow-arch trim framing the hood opening (-Z front)
    const browPts = [
        [-0.172 * S, 0.085 * S, -0.175 * S],
        [-0.178 * S, 0.235 * S, -0.228 * S],
        [-0.095 * S, 0.375 * S, -0.268 * S],
        [0, 0.432 * S, -0.292 * S],
        [0.095 * S, 0.375 * S, -0.268 * S],
        [0.178 * S, 0.235 * S, -0.228 * S],
        [0.172 * S, 0.085 * S, -0.175 * S]
    ];
    const hoodBrowTrim = makeMesh(
        'hood_brow_gold_trim',
        makeTaperedTube(browPts, [0.008 * S, 0.011 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.008 * S], 24, 8, {
            profile: 'round', capEnds: true
        }),
        matBrass
    );
    hoodOffset.add(hoodBrowTrim);

    // Pointed hood tail brass finial + glowing arcane bead (+Z rear tip)
    const tailTipPos = [0, 0.135 * S, 0.375 * S];
    const hoodFinial = makeMesh(
        'hood_tail_finial',
        makeLatheProfile([
            [0, -0.032 * S],
            [0.018 * S, -0.022 * S],
            [0.012 * S, 0.008 * S],
            [0.016 * S, 0.022 * S],
            [0, 0.038 * S]
        ], 10),
        matBrass
    );
    hoodFinial.position.set(tailTipPos[0], tailTipPos[1], tailTipPos[2]);
    hoodFinial.rotation.x = Math.PI * 0.62;
    hoodOffset.add(hoodFinial);

    const rTipBead = 0.015 * S;
    const hoodTipBead = makeMesh(
        'hood_tail_gem_bead',
        makeFaceted(new THREE.OctahedronGeometry(rTipBead, 0)),
        matCore,
        false
    );
    hoodTipBead.position.set(tailTipPos[0], tailTipPos[1] - 0.026 * S, tailTipPos[2] + 0.024 * S);
    hoodOffset.add(hoodTipBead);

    // 3. Main Skinned Flowing Cloak (cape_pivot -> cape_1..3_bone + bifurcated cape_hem_l/r_bone)
    const capePivot = markNamedPart(makeBonePivot('cape_pivot', collarPivot, [0, L.capeTopY, L.capeTopZ], {
        role: 'cape_root',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));

    const capeGeo = makeSubdividedSheet(L.capeW, L.capeLen, 0.016 * S, {
        segX: 16,
        segY: 16,
        topWidthRatio: 0.56,
        bottomWidthRatio: 1.22,
        curveZ: 0.068 * S,
        slopeZ: 0.058 * S,
        wrapCurvX: 1.15 / S,
        pleatAmp: 0.018 * S,
        pleatCount: 5,
        centered: false
    });
    const capeRig = bindAutoSkinByAxis('cloak_drape_main', capeGeo, matCloak, {
        boneCount: 3,
        bonePrefix: 'cape',
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: capePivot,
        shadow: true
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (let i = 0; i < capeRig.bones.length; i++) {
        registerJoint(capeRig.bones[i], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Center lower-hem arcane brass weight pendant on cape_3_bone
    const tipBone = capeRig.bones[capeRig.bones.length - 1];
    const centerHemTrim = makeMesh(
        'cloak_hem_center_medallion',
        makeRoundedBox(0.068 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4),
        matBrass
    );
    centerHemTrim.position.set(0, -L.capeLen * 0.24, 0.052 * S);
    tipBone.add(centerHemTrim);

    // Bifurcated hem corner bones (Left = -X, Right = +X in socket_back_mount space)
    const midCapeBone = capeRig.bones[1] || capeRig.bones[0];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const hemBone = makeBonePivot(`cape_hem_${side}_bone`, midCapeBone, [
            sgn * L.capeW * 0.44,
            -L.capeLen * 0.34,
            0.032 * S
        ], {
            role: 'cloth_hem_corner',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: side === 'l'
                ? { x: [-12, 60], z: [-25, 15] }
                : { x: [-12, 60], z: [-15, 25] }
        });

        const cornerPlate = makeMesh(
            `cape_hem_trim_${side}`,
            makeRoundedBox(0.088 * S, 0.026 * S, 0.020 * S, 0.007 * S, 2, 2.5),
            matBrass
        );
        cornerPlate.position.set(sgn * 0.015 * S, -0.024 * S, 0.010 * S);
        cornerPlate.rotation.z = sgn * 0.22;
        hemBone.add(cornerPlate);

        const cornerTassel = makeMesh(
            `cape_hem_tassel_${side}`,
            makeLatheProfile([
                [0, -0.062 * S],
                [0.016 * S, -0.052 * S],
                [0.011 * S, -0.018 * S],
                [0.014 * S, -0.006 * S],
                [0, 0.004 * S]
            ], 10),
            matBrass
        );
        cornerTassel.position.set(sgn * 0.042 * S, -0.042 * S, 0.012 * S);
        hemBone.add(cornerTassel);
    }

    // 4. Optional Asymmetric Skinned Arcane Rune Ribbon & Scroll Pouch (structure knob: hasRibbon)
    if (hasRibbon) {
        const ribbonPivot = markNamedPart(makeBonePivot('ribbon_l_pivot', collarPivot, [
            -hw * 0.84,
            -0.022 * S,
            0.026 * S
        ], {
            role: 'ribbon_root',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-15, 65], z: [-25, 20] }
        }));

        const ribbonPts = [
            [0, 0, 0],
            [-0.042 * S, -0.14 * S, 0.042 * S],
            [-0.072 * S, -0.32 * S, 0.078 * S],
            [-0.056 * S, -0.50 * S, 0.112 * S]
        ];
        const ribbonRig = makeSkinnedTube('arcane_rune_ribbon_l', ribbonPts, [0.024 * S, 0.028 * S, 0.032 * S, 0.018 * S], matLining, {
            boneCount: 3,
            bonePrefix: 'ribbon_l',
            parent: ribbonPivot,
            pinRoot: true,
            tubularSeg: 18,
            radialSeg: 8,
            profile: 'ribbon',
            aspect: 0.28,
            normalHint: [0, 0, 1],
            shadow: true
        });
        ribbonRig.mesh.receiveShadow = false;

        for (let i = 0; i < ribbonRig.bones.length; i++) {
            registerJoint(ribbonRig.bones[i], {
                role: 'cloth_ribbon',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-20, 60], z: [-25, 25] }
            });
        }

        const rCharm = 0.018 * S;
        const ribbonCharmCap = makeMesh(
            'ribbon_charm_cap_l',
            makeLatheProfile([
                [0, -0.020 * S],
                [0.016 * S, -0.014 * S],
                [0.018 * S, 0.004 * S],
                [0, 0.016 * S]
            ], 10),
            matBrass
        );
        ribbonCharmCap.position.set(0, -0.010 * S, 0.008 * S);
        ribbonRig.tipBone.add(ribbonCharmCap);

        const ribbonCharmGem = makeMesh(
            'ribbon_charm_gem_l',
            makeFaceted(new THREE.OctahedronGeometry(rCharm, 0)),
            matCore,
            false
        );
        ribbonCharmGem.position.set(0, -0.038 * S, 0.008 * S);
        ribbonRig.tipBone.add(ribbonCharmGem);

        // Asymmetric rolled spell-scroll tucked under right back shoulder (+X)
        const scrollTube = markNamedPart(makeMesh(
            'mantle_scroll_tube_r',
            makeLatheProfile([
                [0, -0.092 * S],
                [0.022 * S, -0.092 * S],
                [0.024 * S, -0.076 * S],
                [0.020 * S, 0.076 * S],
                [0.024 * S, 0.092 * S],
                [0, 0.092 * S]
            ], 12),
            matLeather
        ));
        scrollTube.position.set(hw * 0.56, -0.10 * S, 0.082 * S);
        scrollTube.rotation.set(0.16, 0.22, -0.78);
        collarPivot.add(scrollTube);

        for (const sEnd of [-1, 1]) {
            const scrollCap = makeMesh(
                `mantle_scroll_cap_${sEnd < 0 ? 'a' : 'b'}`,
                makeLatheProfile([
                    [0, -0.014 * S],
                    [0.025 * S, -0.014 * S],
                    [0.025 * S, 0.014 * S],
                    [0, 0.014 * S]
                ], 12),
                matBrass
            );
            scrollCap.position.set(0, sEnd * 0.088 * S, 0);
            scrollTube.add(scrollCap);
        }
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'cape_gear',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_collar_yoke',
        type: 'box',
        parentNode: collarPivot,
        center: [0, 0, -0.02 * S],
        halfExtents: [L.collarHalfW * 1.05, 0.09 * S, 0.14 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_wizard_hood',
        type: 'sphere',
        parentNode: hoodPivot,
        center: [0, L.headH * 0.46, 0.02 * S],
        radius: L.headH * 0.58,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cloak_drape',
        type: 'box',
        parentNode: midCapeBone,
        center: [0, -L.capeLen * 0.12, 0.03 * S],
        halfExtents: [L.capeW * 0.46, L.capeLen * 0.42, 0.07 * S],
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