// Asset: wizard_cloak_hood | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Rig: aquatic_flyer | Slot: cape_gear | Articulated Deep Mage Hood + Skinned Flowing Cloak

export const meta = {
    id: 'wizard_cloak_hood',
    name: 'Wizard Cloak Hood',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.58,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_back', 'articulated_hood', 'flowing_cape'],
    sceneTags: ['cloak', 'hood', 'wizard', 'mage', 'cape', 'wearable', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_indigo', options: ['astral_indigo', 'crimson_archmage', 'emerald_druid'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Astral Mage Raised',
            values: { colorway: 'astral_indigo', pauldronsTier: 1, spanRatio: 1.0, foldAmount: 0.0, hasRibbon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Hood Down',
            values: { colorway: 'astral_indigo', pauldronsTier: 1, spanRatio: 0.85, foldAmount: 1.0, hasRibbon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Archmage Grand Mantle',
            values: { colorway: 'crimson_archmage', pauldronsTier: 3, spanRatio: 1.25, foldAmount: 0.0, hasRibbon: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Night Glow',
            values: { colorway: 'astral_indigo', pauldronsTier: 2, spanRatio: 1.05, foldAmount: 0.25, hasRibbon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Druid Draped Cowl',
            values: { colorway: 'emerald_druid', pauldronsTier: 2, spanRatio: 1.15, foldAmount: 0.75, hasRibbon: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arcane_wizard_hat', 'starlight_spell_staff', 'alchemist_satchel_pack', 'rune_grimoire_tome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeBonePivot, registerJoint,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeHoodShell, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'crimson_archmage', 'emerald_druid'], 'astral_indigo');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const spanRatio = clamp(options.spanRatio, 0.85, 1.25, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        astral_indigo: { primary: '#25346B', lining: '#4358A6', leather: '#4B3224', metal: '#D4A24C', core: '#00E5FF', crestBg: '#1C2854' },
        crimson_archmage: { primary: '#7E2432', lining: '#B83B4C', leather: '#4A2B20', metal: '#E0B054', core: '#FF9E2C', crestBg: '#5C1824' },
        emerald_druid: { primary: '#265943', lining: '#3B8C5A', leather: '#5A3A22', metal: '#CFA158', core: '#7CFFB2', crestBg: '#1B4231' }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_indigo;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.02 });

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        collarHalfW: Math.max(0.24 * S, (clr.collarHalfW || 0.24) * S * (0.94 + spanRatio * 0.08)),
        archLiftY: Math.max(0.035 * S, (clr.shoulderArchLiftY || 0.04) * S),
        collarY: (clr.pauldronClearY || 0.02) * S,
        backClearZ: Math.max(0.058 * S, (clr.backClearZ || 0.058) * S),
        capeW: 0.64 * S * spanRatio,
        capeLen: 0.96 * S,
        capeletW: 0.56 * S * spanRatio,
        capeletLen: 0.26 * S,
        hoodHingeY: Math.max(0.035 * S, (clr.shoulderArchLiftY || 0.04) * S) + 0.035 * S,
        hoodHingeZ: Math.max(0.058 * S, (clr.backClearZ || 0.058) * S) + 0.008 * S,
        hoodFoldRad: foldAmount * 1.08,
        rClasp: 0.036 * S,
        rEscutcheon: 0.068 * S,
        rGem: 0.028 * S,
        rTassel: 0.018 * S
    });

    const matPrimary = makeMat('mat_cloak_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm', side: THREE.DoubleSide
    });
    const matLining = makeMat('mat_cloak_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.56, metalness: 0.06,
        microKind: 'cloth_fold', aoMode: 'warm', side: THREE.DoubleSide
    });
    const matLeather = makeMat('mat_cloak_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_cloak_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_cloak_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.14,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_arcane_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.45;
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.015;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        // 8-point astral star
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
            const ang = (i * Math.PI) / 8 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rad * 0.54 : rad * 0.19;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        // Crescent moon accent
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.arc(cx, cy + rad * 0.34, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx + rad * 0.06, cy + rad * 0.30, rad * 0.13, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.40, metalness: 0.18,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.15 : 0.15,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        if (matByName.mat_cloak_primary) matByName.mat_cloak_primary.color.set(p.primary);
        if (matByName.mat_cloak_lining) matByName.mat_cloak_lining.color.set(p.lining);
        if (matByName.mat_cloak_leather) matByName.mat_cloak_leather.color.set(p.leather);
        if (matByName.mat_cloak_brass) matByName.mat_cloak_brass.color.set(p.metal);
        if (matByName.mat_cloak_core) {
            matByName.mat_cloak_core.color.set(p.core);
            setDayEmissive(matByName.mat_cloak_core, p.core, 0.25);
            setNightEmissive(matByName.mat_cloak_core, p.core, 1.5);
        }
        if (matByName.decal_arcane_crest) {
            setDayEmissive(matByName.decal_arcane_crest, p.core, 0.15);
            setNightEmissive(matByName.decal_arcane_crest, p.core, 1.15);
        }
    });

    // ---- 1. Rigid Shoulder Mantle & Collar Clasp Root ----
    const collarPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.collarY, 0], {
        role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    const mountPad = makeMesh('collar_mount_pad', makeRoundedBox(0.18 * S, 0.14 * S, 0.04 * S, 0.012 * S, 2, 2.4), matLeather);
    mountPad.position.set(0, -0.01 * S, 0.020 * S);
    collarPivot.add(mountPad);

    const yokeCore = markNamedPart(makeMesh('collar_yoke_main', makeRoundedBox(L.collarHalfW * 1.45, 0.11 * S, L.backClearZ + 0.045 * S, 0.028 * S, 2, 2.5), matPrimary));
    yokeCore.position.set(0, L.archLiftY * 0.42, (L.backClearZ + 0.015 * S) * 0.52);
    collarPivot.add(yokeCore);

    const mantlePts = [
        [-L.collarHalfW, -0.025 * S, -0.012 * S],
        [-L.collarHalfW * 0.68, L.archLiftY * 0.95, L.backClearZ * 0.58],
        [0, L.archLiftY * 0.72, L.backClearZ + 0.018 * S],
        [L.collarHalfW * 0.68, L.archLiftY * 0.95, L.backClearZ * 0.58],
        [L.collarHalfW, -0.025 * S, -0.012 * S]
    ];
    const mantleArc = markNamedPart(makeMesh('collar_mantle_arc', makeTaperedTube(
        mantlePts, [0.042 * S, 0.056 * S, 0.062 * S, 0.056 * S, 0.042 * S], 18, 10,
        { profile: 'ribbon', aspect: 0.52, normalHint: [0, 1, 0] }
    ), matPrimary));
    collarPivot.add(mantleArc);

    const pipingPts = mantlePts.map(([x, y, z]) => [x * 0.98, y + 0.026 * S, z + 0.022 * S]);
    const collarPiping = makeMesh('collar_gold_piping', makeTaperedTube(pipingPts, 0.010 * S, 18, 8), matBrass);
    collarPivot.add(collarPiping);

    const leatherPts = mantlePts.map(([x, y, z]) => [x * 0.88, y + 0.014 * S, z - 0.010 * S]);
    const collarLeather = makeMesh('collar_leather_band', makeTaperedTube(leatherPts, 0.018 * S, 14, 8), matLeather);
    collarPivot.add(collarLeather);

    // Layered Upper Capelet Over-Drape (Secondary Silhouette)
    const capeletGeo = makeSubdividedSheet(L.capeletW, L.capeletLen, 0.012 * S, {
        segX: 12, segY: 6, topWidthRatio: 0.66, bottomWidthRatio: 1.12,
        curveZ: 0.045 * S, slopeZ: 0.055 * S, wrapCurvX: 0.55, pleatAmp: 0.012 * S, pleatCount: 6, centered: false
    });
    const capeletMesh = markNamedPart(makeMesh('capelet_over_drape', capeletGeo, matLining));
    capeletMesh.position.set(0, L.archLiftY * 0.45, L.backClearZ + 0.016 * S);
    collarPivot.add(capeletMesh);

    // Upper-Back Heraldic Escutcheon + 512px Arcane Constellation Decal
    const escutcheonGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rEscutcheon, -0.014 * S], [L.rEscutcheon * 1.04, 0],
        [L.rEscutcheon * 0.94, 0.016 * S], [0, 0.018 * S]
    ], 18);
    escutcheonGeo.rotateX(Math.PI * 0.5);
    const escutcheon = markNamedPart(makeMesh('cape_back_escutcheon', escutcheonGeo, matBrass));
    escutcheon.position.set(0, L.archLiftY * 0.15 - 0.075 * S, L.backClearZ + 0.068 * S);
    escutcheon.rotation.x = -0.14;
    collarPivot.add(escutcheon);

    const decalD = L.rEscutcheon * 1.62;
    mountSurfaceDecal('decal_arcane_crest', escutcheon, matCrestDecal, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: escutcheon
    });

    // Twin Shoulder Clasps + Draped Brass Chain + Energy Core Gem
    const claspGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rClasp, -0.010 * S], [L.rClasp * 1.08, 0.002 * S],
        [L.rClasp * 0.82, 0.014 * S], [0, 0.016 * S]
    ], 14);
    claspGeo.rotateX(Math.PI * 0.5);

    const claspX = L.collarHalfW * 0.58;
    const claspY = L.archLiftY * 0.62;
    const claspZ = L.backClearZ + 0.038 * S;
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const clasp = markNamedPart(makeMesh(`clasp_medallion_${side}`, claspGeo.clone(), matBrass));
        clasp.position.set(sgn * claspX, claspY, claspZ);
        clasp.rotation.y = sgn * 0.28;
        collarPivot.add(clasp);

        const stud = makeMesh(`clasp_stud_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matCore, false);
        stud.position.set(sgn * claspX, claspY, claspZ + 0.015 * S);
        collarPivot.add(stud);
    }

    const chainPts = [
        [-claspX, claspY, claspZ + 0.008 * S],
        [-claspX * 0.48, claspY - 0.032 * S, claspZ + 0.024 * S],
        [0, claspY - 0.048 * S, claspZ + 0.032 * S],
        [claspX * 0.48, claspY - 0.032 * S, claspZ + 0.024 * S],
        [claspX, claspY, claspZ + 0.008 * S]
    ];
    collarPivot.add(makeMesh('clasp_chain_drape', makeTaperedTube(chainPts, 0.0075 * S, 16, 6), matBrass));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarPivot, [0, claspY - 0.048 * S, claspZ + 0.036 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezel = makeMesh('clasp_core_bezel', makeRoundedBox(0.052 * S, 0.052 * S, 0.020 * S, 0.012 * S, 2, 2.5), matBrass);
    coreBezel.position.set(0, 0, -0.006 * S);
    const coreGem = makeMesh('clasp_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
    coreGem.scale.set(0.82, 1.15, 0.65);
    coreGem.position.set(0, 0, 0.006 * S);
    corePivot.add(coreBezel, coreGem);

    // ---- 2. Articulated Deep Mage Hood (foldAmount sunk in hood_offset) ----
    const hoodPivot = markNamedPart(mountPivotAtLocal('hood_pivot', collarPivot, [0, L.hoodHingeY, L.hoodHingeZ], {
        role: 'hood_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 85] }
    }));
    const hoodOffset = makeOffsetGroup(hoodPivot, 'hood_offset', { rot: [L.hoodFoldRad, 0, 0], pos: [0, 0, 0] });

    // Orient makeHoodShell 180 deg around Y so face aperture faces -Z (character front) & pointed tail drapes +Z (back)
    const hoodOrient = makeGroup('hood_orient');
    hoodOrient.position.set(0, L.headH * 0.42, -L.hoodHingeZ - 0.022 * S);
    hoodOrient.rotation.y = Math.PI;
    hoodOffset.add(hoodOrient);

    const hoodGeo = makeHoodShell(L.headH, {
        style: 'mage_deep',
        expand: 1.14,
        crownExpand: 1.18,
        sideExpand: 1.14,
        backExpand: 1.22,
        wallThick: 0.018 * S,
        faceOpenHalfWDeg: 54,
        browPeak: 0.042 * S,
        browOverhang: 0.040 * S,
        tailLength: 0.25 * S,
        tailDroop: 0.14 * S,
        tailPinch: 0.72,
        neckDrapeDrop: 0.085 * S,
        shoulderFlare: 0.055 * S,
        foldAmp: 0.012 * S,
        foldFreq: 5
    });
    const hoodShellMesh = markNamedPart(makeMesh('hood_shell_main', hoodGeo, matPrimary));
    hoodOrient.add(hoodShellMesh);

    // Gold Brow Piping framing the wizard hood face opening
    const browPts = [
        [-L.headH * 0.42, -L.headH * 0.28, L.headH * 0.28],
        [-L.headH * 0.45, L.headH * 0.16, L.headH * 0.36],
        [0, L.headH * 0.56, L.headH * 0.44],
        [L.headH * 0.45, L.headH * 0.16, L.headH * 0.36],
        [L.headH * 0.42, -L.headH * 0.28, L.headH * 0.28]
    ];
    hoodOrient.add(makeMesh('hood_brow_piping', makeTaperedTube(browPts, 0.010 * S, 16, 8), matBrass));

    // Pointed Hood Tail Brass Cap, Star Bead & Silk Tassel (at -Z tip of hoodOrient -> +Z back of cloak)
    const tailTipPos = [0, L.headH * 0.28 - 0.12 * S, -L.headH * 0.56 - 0.22 * S];
    const tailCapGeo = makeLatheProfile([
        [0, 0.022 * S], [0.024 * S, 0.020 * S], [0.018 * S, 0], [0.010 * S, -0.026 * S], [0, -0.028 * S]
    ], 12);
    const tailCap = makeMesh('hood_tail_cap', tailCapGeo, matBrass);
    tailCap.position.set(tailTipPos[0], tailTipPos[1], tailTipPos[2]);
    tailCap.rotation.x = 0.55;
    hoodOrient.add(tailCap);

    const tailBead = makeMesh('hood_tail_bead', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matCore, false);
    tailBead.position.set(tailTipPos[0], tailTipPos[1] - 0.036 * S, tailTipPos[2] - 0.014 * S);
    hoodOrient.add(tailBead);

    const tasselGeo = makeLatheProfile([
        [0, 0], [0.010 * S, -0.008 * S], [L.rTassel, -0.045 * S], [L.rTassel * 1.15, -0.095 * S], [0, -0.105 * S]
    ], 12);
    const tailTassel = makeMesh('hood_tail_tassel', tasselGeo, matLining);
    tailTassel.position.set(tailTipPos[0], tailTipPos[1] - 0.046 * S, tailTipPos[2] - 0.016 * S);
    hoodOrient.add(tailTassel);

    // Asymmetric Arcane Moon Brooch on anatomical Left side of hood (+X in hoodOrient -> -X back-mount)
    const hoodBrooch = makeMesh('hood_side_brooch', makeRoundedBox(0.016 * S, 0.048 * S, 0.048 * S, 0.007 * S, 2, 2.5), matBrass);
    hoodBrooch.position.set(L.headH * 0.53, L.headH * 0.14, L.headH * 0.10);
    hoodBrooch.rotation.z = -0.18;
    hoodOrient.add(hoodBrooch);

    // ---- 3. Skinned Flowing Wizard Cape (cape_pivot -> cape_1..3_bone + bifurcated hem bones) ----
    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarPivot, [0, L.archLiftY * 0.25, L.backClearZ], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));

    const capeGeo = makeSubdividedSheet(L.capeW, L.capeLen, 0.014 * S, {
        segX: 14, segY: 16,
        topWidthRatio: 0.56, bottomWidthRatio: 1.22,
        curveZ: 0.072 * S, slopeZ: 0.095 * S, wrapCurvX: 0.42,
        pleatAmp: 0.018 * S, pleatCount: 5, centered: false
    });
    const capeRig = bindAutoSkinByAxis('cape_body', capeGeo, matPrimary, {
        boneCount: 3, bonePrefix: 'cape_', axis: 'y', invert: true, pinRoot: true, parent: capePivot
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (let i = 0; i < capeRig.bones.length; i++) {
        registerJoint(capeRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Back-view lower-mid ornate rune stud trim on cape_2_bone
    const midBone = capeRig.bones[1] || capeRig.bones[0];
    const runeBar = makeMesh('cape_mid_rune_bar', makeRoundedBox(L.capeW * 0.34, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4), matBrass);
    runeBar.position.set(0, -L.capeLen * 0.14, 0.088 * S);
    midBone.add(runeBar);

    // Bifurcated Hem Corner Bones (Back-Mount Handedness: _l_ on -X, _r_ on +X)
    const hemBoneX = L.capeW * 0.42;
    const hemBoneY = -L.capeLen * 0.30;
    const hemBoneZ = 0.095 * S;
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const hemBone = markNamedPart(makeBonePivot(`cape_hem_${side}_bone`, midBone, [sgn * hemBoneX, hemBoneY, hemBoneZ], {
            role: 'cloth_hem', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-15, 55], z: [-25, 25] }
        }));
        const hemMedallion = makeMesh(`cape_hem_medallion_${side}`, makeRoundedBox(0.044 * S, 0.044 * S, 0.018 * S, 0.010 * S, 2, 2.5), matBrass);
        hemMedallion.rotation.z = Math.PI * 0.25;
        const hemTassel = makeMesh(`cape_hem_tassel_${side}`, tasselGeo.clone(), matLining);
        hemTassel.position.set(0, -0.026 * S, 0);
        hemBone.add(hemMedallion, hemTassel);
    }

    // ---- 4. Optional Asymmetric Silk Ribbon & Scroll Charm (hasRibbon structure knob) ----
    if (hasRibbon) {
        // Anatomical Left (-X) Skinned Arcane Ribbon
        const ribbonPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarPivot, [-claspX * 0.96, claspY - 0.012 * S, claspZ + 0.014 * S], {
            role: 'ribbon_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 60], z: [-25, 25] }
        }));
        const ribbonRing = makeMesh('ribbon_l_clasp_ring', makeRoundedBox(0.032 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4), matBrass);
        ribbonPivot.add(ribbonRing);

        const ribbonPts = [
            [0, 0, 0],
            [-0.035 * S, -0.18 * S, 0.038 * S],
            [-0.055 * S, -0.38 * S, 0.068 * S],
            [-0.032 * S, -0.58 * S, 0.088 * S]
        ];
        const ribbonRig = makeSkinnedTube('ribbon_l_mesh', ribbonPts, [0.024 * S, 0.028 * S, 0.032 * S, 0.020 * S], matLining, {
            boneCount: 3, bonePrefix: 'ribbon_l_', parent: ribbonPivot, pinRoot: true,
            profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1]
        });
        ribbonRig.mesh.receiveShadow = false;
        for (const rb of ribbonRig.bones) {
            registerJoint(rb, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 55], z: [-25, 25] } });
        }
        const ribTassel = makeMesh('ribbon_l_tassel', tasselGeo.clone(), matBrass);
        ribTassel.scale.set(0.85, 0.85, 0.85);
        ribTassel.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
        ribbonRig.tipBone.add(ribTassel);

        // Anatomical Right (+X) Rolled Arcane Scroll Charm tucked on shoulder mantle
        const scrollCase = makeMesh('scroll_charm_tube', makeRoundedBox(0.11 * S, 0.032 * S, 0.032 * S, 0.012 * S, 2, 2.5), matLeather);
        scrollCase.position.set(claspX * 0.92, claspY - 0.045 * S, claspZ + 0.008 * S);
        scrollCase.rotation.set(0.12, -0.22, -0.35);
        collarPivot.add(scrollCase);

        for (const [capTag, cSgn] of [['a', -1], ['b', 1]]) {
            const cap = makeMesh(`scroll_charm_cap_${capTag}`, makeRoundedBox(0.018 * S, 0.036 * S, 0.036 * S, 0.008 * S, 2, 2.4), matBrass);
            cap.position.set(cSgn * 0.052 * S, 0, 0);
            scrollCase.add(cap);
        }
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'cape_gear',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_cloak_collar', type: 'box', parentNode: collarPivot,
        center: [0, L.archLiftY * 0.35, L.backClearZ * 0.65],
        halfExtents: [L.collarHalfW * 0.96, 0.10 * S, 0.09 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_cloak_hood', type: 'sphere', parentNode: hoodOffset,
        center: [0, L.headH * 0.42, -0.02 * S],
        radius: L.headH * 0.56, layer: 'equipment'
    });
    addCollider({
        name: 'col_cloak_drape', type: 'box', parentNode: midBone,
        center: [0, -L.capeLen * 0.12, 0.06 * S],
        halfExtents: [L.capeW * 0.48, L.capeLen * 0.44, 0.08 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            capeLength: Number(L.capeLen.toFixed(4)),
            collarSpan: Number((L.collarHalfW * 2).toFixed(4)),
            hoodHeight: Number(L.headH.toFixed(4))
        }
    });
}