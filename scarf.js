// Asset: scarf | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Rig: aquatic_flyer (cape_gear) | Vinyl Chibi Knit Adventurer Scarf with Skinned Tails & Clasp

export const meta = {
    id: 'scarf',
    name: 'Adventurer Knit Scarf',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'cloth_physics', 'winter_wear'],
    sceneTags: ['scarf', 'wearable', 'cloth', 'winter', 'ranger', 'cape_gear', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_ranger', options: ['crimson_ranger', 'frost_nordic', 'emerald_hearth'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        tailLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Ranger', values: { colorway: 'crimson_ranger', pauldronsTier: 1, tailLength: 1.0, foldAmount: 0.0, hasRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Compact', values: { colorway: 'frost_nordic', pauldronsTier: 1, tailLength: 0.75, foldAmount: 0.6, hasRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Paladin Wrap', values: { colorway: 'crimson_ranger', pauldronsTier: 3, tailLength: 1.35, foldAmount: 0.2, hasRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hearth Night Glow', values: { colorway: 'emerald_hearth', pauldronsTier: 2, tailLength: 1.1, foldAmount: 0.4, hasRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Windswept Nordic', values: { colorway: 'frost_nordic', pauldronsTier: 2, tailLength: 1.25, foldAmount: 0.8, hasRibbon: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['winter_knit_beanie', 'ranger_leather_satchel', 'nordic_fur_cloak', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, registerJoint,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeSubdividedSheet, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_ranger', 'frost_nordic', 'emerald_hearth'], 'crimson_ranger');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const tailLength = clamp(options.tailLength, 0.75, 1.35, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, tailLength, foldAmount, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        crimson_ranger: { primary: '#C93B4B', secondary: '#FFF6E5', leather: '#5A3A22', metal: '#D4A24C', core: '#FF9E2C' },
        frost_nordic: { primary: '#2F6FD6', secondary: '#EEF5FB', leather: '#3A414A', metal: '#B8C4D0', core: '#00E5FF' },
        emerald_hearth: { primary: '#3B8C5A', secondary: '#E2C285', leather: '#6E4726', metal: '#D4A24C', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_ranger;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        collarHalfW: Math.max(0.20, clr.collarHalfW || 0.22) * S,
        shoulderLiftY: Math.max(0.06, clr.shoulderArchLiftY || 0.08) * S,
        backClearZ: Math.max(0.05, clr.backClearZ || 0.055) * S,
        rCowlLower: 0.052 * S,
        rCowlUpper: 0.044 * S,
        rPiping: 0.014 * S,
        tailW: 0.21 * S,
        tailH: 0.56 * S * tailLength,
        tailThick: 0.018 * S,
        ribbonLen: 0.44 * S * tailLength,
        rClasp: 0.044 * S,
        rRivet: 0.011 * S,
        rGem: 0.022 * S,
        windPitchRad: (0.12 + foldAmount * 0.62),
        hasRibbon: hasRibbon ? 1 : 0
    });

    const matPrimary = makeMat('mat_scarf_primary', 'cloth_accent', {
        color: pal.primary, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matSecondary = makeMat('mat_scarf_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_scarf_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_scarf_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_scarf_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_scarf_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = pal.leather;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.secondary;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI / 2;
            const r = i % 2 === 0 ? rad * 0.66 : rad * 0.28;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.primary;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.20, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.40, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_ranger;
        if (matByName.mat_scarf_primary) matByName.mat_scarf_primary.color.set(p.primary);
        if (matByName.mat_scarf_secondary) matByName.mat_scarf_secondary.color.set(p.secondary);
        if (matByName.mat_scarf_leather) matByName.mat_scarf_leather.color.set(p.leather);
        if (matByName.mat_scarf_metal) matByName.mat_scarf_metal.color.set(p.metal);
        if (matByName.mat_scarf_core) {
            matByName.mat_scarf_core.color.set(p.core);
            setDayEmissive(matByName.mat_scarf_core, p.core, 0.25);
            setNightEmissive(matByName.mat_scarf_core, p.core, 1.45);
        }
    });

    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.shoulderLiftY, 0], {
        role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    const backPad = makeMesh('scarf_back_mount_pad', makeRoundedBox(0.18 * S, 0.11 * S, 0.032 * S, 0.012 * S, 2, 2.5), matLeather);
    backPad.position.set(0, -0.015 * S, L.backClearZ * 0.42);
    collarClaspPivot.add(backPad);

    const cowlLowerPts = [
        [-L.collarHalfW * 0.96, -0.018 * S, -0.045 * S],
        [-L.collarHalfW * 0.90, 0.008 * S, L.backClearZ * 0.65],
        [-L.collarHalfW * 0.46, 0.012 * S, L.backClearZ + 0.036 * S],
        [0, 0.004 * S, L.backClearZ + 0.048 * S],
        [L.collarHalfW * 0.46, 0.012 * S, L.backClearZ + 0.036 * S],
        [L.collarHalfW * 0.90, 0.008 * S, L.backClearZ * 0.65],
        [L.collarHalfW * 0.96, -0.018 * S, -0.045 * S]
    ];
    const cowlLower = markNamedPart(makeMesh('scarf_cowl_lower', makeTaperedTube(
        cowlLowerPts,
        [L.rCowlLower * 0.72, L.rCowlLower * 0.94, L.rCowlLower * 1.06, L.rCowlLower * 1.12, L.rCowlLower * 1.06, L.rCowlLower * 0.94, L.rCowlLower * 0.72],
        24, 12, { capEnds: true }
    ), matPrimary));
    collarClaspPivot.add(cowlLower);

    const cowlUpperPts = [
        [-L.collarHalfW * 0.90, 0.036 * S, -0.030 * S],
        [-L.collarHalfW * 0.80, 0.064 * S, L.backClearZ * 0.58],
        [-L.collarHalfW * 0.40, 0.072 * S, L.backClearZ + 0.022 * S],
        [0, 0.068 * S, L.backClearZ + 0.032 * S],
        [L.collarHalfW * 0.40, 0.072 * S, L.backClearZ + 0.022 * S],
        [L.collarHalfW * 0.80, 0.064 * S, L.backClearZ * 0.58],
        [L.collarHalfW * 0.90, 0.036 * S, -0.030 * S]
    ];
    const cowlUpper = markNamedPart(makeMesh('scarf_cowl_upper', makeTaperedTube(
        cowlUpperPts,
        [L.rCowlUpper * 0.70, L.rCowlUpper * 0.95, L.rCowlUpper * 1.05, L.rCowlUpper * 1.08, L.rCowlUpper * 1.05, L.rCowlUpper * 0.95, L.rCowlUpper * 0.70],
        24, 12, { capEnds: true }
    ), matPrimary));
    collarClaspPivot.add(cowlUpper);

    const pipingPts = cowlUpperPts.map(([x, y, z]) => [x * 0.98, y + 0.034 * S, z + 0.012 * S]);
    const cowlPiping = makeMesh('scarf_cowl_trim_piping', makeTaperedTube(pipingPts, L.rPiping, 22, 8, { capEnds: true }), matSecondary);
    collarClaspPivot.add(cowlPiping);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const drapePts = [
            [sgn * L.collarHalfW * 0.82, 0.042 * S, L.backClearZ * 0.35],
            [sgn * L.collarHalfW * 0.98, -0.008 * S, -0.018 * S],
            [sgn * L.collarHalfW * 0.94, -0.072 * S, -0.056 * S],
            [sgn * L.collarHalfW * 0.84, -0.135 * S, -0.064 * S]
        ];
        const shoulderDrape = makeMesh(`scarf_shoulder_drape_${side}`, makeTaperedTube(
            drapePts,
            [0.038 * S, 0.044 * S, 0.038 * S, 0.022 * S],
            14, 10, { profile: 'ribbon', aspect: 0.55, capEnds: true }
        ), matSecondary);
        collarClaspPivot.add(shoulderDrape);

        const keeper = makeMesh(`scarf_leather_keeper_${side}`, makeRoundedBox(0.036 * S, 0.088 * S, 0.062 * S, 0.009 * S, 2, 2.4), matLeather);
        keeper.position.set(sgn * L.collarHalfW * 0.74, 0.022 * S, L.backClearZ * 0.64);
        keeper.rotation.set(0.08, sgn * 0.36, sgn * 0.14);
        collarClaspPivot.add(keeper);

        const rivetGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet, 0.007 * S], [L.rRivet * 0.55, 0.013 * S], [0, 0.014 * S]], 10);
        const rivet = makeMesh(`scarf_rivet_${side}`, rivetGeo, matMetal);
        rivet.position.set(sgn * L.collarHalfW * 0.74, 0.024 * S, L.backClearZ * 0.64 + 0.028 * S);
        rivet.rotation.set(Math.PI * 0.5, 0, sgn * -0.36);
        collarClaspPivot.add(rivet);
    }

    const knotX = -0.052 * S;
    const knotY = -0.022 * S;
    const knotZ = L.backClearZ + 0.056 * S;
    const knotBolster = markNamedPart(makeMesh('scarf_knot_bolster', makeRoundedBox(0.155 * S, 0.118 * S, 0.088 * S, 0.032 * S, 2, 2.5), matPrimary));
    knotBolster.position.set(knotX, knotY, knotZ);
    knotBolster.rotation.set(0.06, -0.14, 0.08);
    collarClaspPivot.add(knotBolster);

    const cinchBandPts = [
        [knotX - 0.058 * S, knotY + 0.048 * S, knotZ - 0.015 * S],
        [knotX - 0.018 * S, knotY + 0.054 * S, knotZ + 0.042 * S],
        [knotX + 0.032 * S, knotY + 0.012 * S, knotZ + 0.048 * S],
        [knotX + 0.048 * S, knotY - 0.042 * S, knotZ + 0.028 * S],
        [knotX + 0.015 * S, knotY - 0.056 * S, knotZ - 0.016 * S]
    ];
    const knotCinch = makeMesh('scarf_knot_cinch_band', makeTaperedTube(cinchBandPts, 0.019 * S, 16, 8, { profile: 'strap', aspect: 0.42, capEnds: true }), matSecondary);
    collarClaspPivot.add(knotCinch);

    const claspX = 0.072 * S;
    const claspY = 0.010 * S;
    const claspZ = L.backClearZ + 0.064 * S;
    const claspPlateGeo = makeLatheProfile([
        [0, 0], [L.rClasp, 0], [L.rClasp * 1.04, 0.008 * S], [L.rClasp * 0.94, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const claspPlate = markNamedPart(makeMesh('scarf_clasp_plate', claspPlateGeo, matMetal));
    claspPlate.position.set(claspX, claspY, claspZ);
    claspPlate.rotation.set(Math.PI * 0.5, 0, -0.22);
    collarClaspPivot.add(claspPlate);

    const bezelRingGeo = makeLatheProfile([
        [0, 0], [L.rClasp * 1.12, 0], [L.rClasp * 1.12, 0.012 * S], [L.rClasp * 0.96, 0.016 * S], [0, 0.006 * S]
    ], 16);
    const claspBezel = makeMesh('scarf_clasp_bezel', bezelRingGeo, matLeather);
    claspBezel.position.set(claspX, claspY, claspZ - 0.008 * S);
    claspBezel.rotation.set(Math.PI * 0.5, 0, -0.22);
    collarClaspPivot.add(claspBezel);

    mountSurfaceDecal('scarf_clasp_decal', claspPlate, matCrestDecal, [L.rClasp * 1.62, L.rClasp * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: claspPlate
    });

    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarClaspPivot, [0.018 * S, -0.025 * S, L.backClearZ + 0.024 * S], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));
    const capeWindOffset = makeOffsetGroup(capePivot, 'cape_wind_offset', [L.windPitchRad, 0, 0], [0, 0, 0]);

    const mainTailGeo = makeSubdividedSheet(L.tailW, L.tailH, L.tailThick, {
        segX: 8, segY: 14, topWidthRatio: 0.78, bottomWidthRatio: 1.18,
        curveZ: 0.068 * S, slopeZ: 0.045 * S, wrapCurvX: 0.75,
        pleatAmp: 0.012 * S, pleatCount: 3, centered: false
    });
    const mainTailRig = bindAutoSkinByAxis('scarf_tail_main', mainTailGeo, matPrimary, {
        boneCount: 3, bonePrefix: 'cape', axis: 'y', invert: true, pinRoot: true, parent: capeWindOffset
    });
    mainTailRig.group.position.set(0, 0.024 * S, 0);
    mainTailRig.bones.forEach((b) => {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] } });
    });

    const mainTip = mainTailRig.tipLocalPos;
    const hemBarMain = makeMesh('scarf_hem_bar_main', makeRoundedBox(L.tailW * 1.18, 0.048 * S, L.tailThick * 1.48, 0.008 * S, 2, 2.4), matSecondary);
    hemBarMain.position.set(mainTip[0], mainTip[1] + 0.026 * S, mainTip[2] + 0.003 * S);
    mainTailRig.tipBone.add(hemBarMain);

    for (let i = 0; i < 5; i++) {
        const u = (i / 4) - 0.5;
        const fx = u * L.tailW * 1.02;
        const tilt = (rand() - 0.5) * 0.016 * S;
        const fLen = (0.088 + (i % 2) * 0.012) * S;
        const fringeGeo = makeTaperedTube(
            [[0, 0.012 * S, 0], [tilt, -fLen * 0.55, 0.008 * S], [tilt * 1.4, -fLen, 0.014 * S]],
            [0.012 * S, 0.009 * S, 0.006 * S], 8, 6, { capEnds: true }
        );
        const fringe = makeMesh(`scarf_fringe_main_${i + 1}`, fringeGeo, i % 2 === 0 ? matSecondary : matPrimary);
        fringe.position.set(mainTip[0] + fx, mainTip[1] + 0.004 * S, mainTip[2] + 0.002 * S);
        mainTailRig.tipBone.add(fringe);
    }

    if (hasRibbon) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarClaspPivot, [knotX, knotY + 0.004 * S, knotZ + 0.048 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemMesh = makeMesh('scarf_brooch_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
        corePivot.add(gemMesh);

        const togglePin = makeMesh('scarf_toggle_pin', makeTaperedTube(
            [[-0.068 * S, 0.022 * S, 0], [0.068 * S, -0.022 * S, 0]],
            [0.007 * S, 0.009 * S, 0.007 * S], 10, 8, { capEnds: true }
        ), matMetal);
        togglePin.position.set(knotX, knotY + 0.004 * S, knotZ + 0.044 * S);
        collarClaspPivot.add(togglePin);

        const ribbonLPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarClaspPivot, [knotX - 0.024 * S, knotY - 0.028 * S, knotZ - 0.006 * S], {
            role: 'cloth_ribbon', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-10, 65], z: [-25, 25] }
        }));
        const ribbonLOffset = makeOffsetGroup(ribbonLPivot, 'ribbon_l_wind_offset', [L.windPitchRad * 1.18, 0, -L.windPitchRad * 0.28], [0, 0, 0]);

        const ribbonPts = [
            [0, 0.020 * S, 0],
            [-0.022 * S, -L.ribbonLen * 0.30, 0.032 * S],
            [-0.056 * S, -L.ribbonLen * 0.65, 0.064 * S],
            [-0.082 * S, -L.ribbonLen, 0.095 * S]
        ];
        const ribbonRadii = [0.042 * S, 0.048 * S, 0.054 * S, 0.058 * S];
        const ribbonRig = makeSkinnedTube('scarf_ribbon_l', ribbonPts, ribbonRadii, matSecondary, {
            boneCount: 3, bonePrefix: 'ribbon_l', parent: ribbonLOffset, pinRoot: true,
            tubularSeg: 18, radialSeg: 8, profile: 'ribbon', aspect: 0.26, normalHint: [0, 0, 1]
        });
        ribbonRig.bones.forEach((b) => {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-10, 65], z: [-25, 25] } });
        });

        const rTip = ribbonRig.tipLocalPos;
        const ribbonCuff = makeMesh('scarf_ribbon_l_cuff', makeRoundedBox(0.118 * S, 0.036 * S, 0.026 * S, 0.007 * S, 2, 2.4), matPrimary);
        ribbonCuff.position.set(rTip[0], rTip[1] + 0.018 * S, rTip[2]);
        ribbonRig.tipBone.add(ribbonCuff);

        for (let i = 0; i < 3; i++) {
            const u = (i / 2) - 0.5;
            const fx = u * 0.082 * S;
            const fLen = 0.075 * S;
            const fGeo = makeTaperedTube([[0, 0.010 * S, 0], [0, -fLen * 0.5, 0.006 * S], [0, -fLen, 0.012 * S]], [0.010 * S, 0.007 * S, 0.005 * S], 8, 6, { capEnds: true });
            const fMesh = makeMesh(`scarf_fringe_ribbon_${i + 1}`, fGeo, matPrimary);
            fMesh.position.set(rTip[0] + fx, rTip[1] + 0.002 * S, rTip[2]);
            ribbonRig.tipBone.add(fMesh);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_scarf_collar', type: 'box', parentNode: collarClaspPivot,
        center: [0, 0.02 * S, L.backClearZ * 0.6],
        halfExtents: [L.collarHalfW * 1.04, 0.095 * S, 0.095 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_scarf_tail', type: 'box', parentNode: capePivot,
        center: [0, -L.tailH * 0.48, 0.05 * S],
        halfExtents: [L.tailW * 0.65, L.tailH * 0.54, 0.065 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}