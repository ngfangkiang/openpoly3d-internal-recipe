// Asset: plumage_crest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Regal ceremonial plumage crest headpiece with elliptical brass circlet, dorsal comb, fanning winglet plumes, and skinned cascade.
// Archetype: wearable_accessory (hat) | Rig: handheld_showcase | Pivot: attach-point (locked)

export const meta = {
    id: 'plumage_crest',
    name: 'Plumage Crest',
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
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'ceremonial_crest', 'fanning_plumes'],
    sceneTags: ['hat', 'crest', 'plume', 'feathers', 'wearable', 'ceremonial', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_crimson', options: ['imperial_crimson', 'cerulean_valkyrie', 'emerald_peacock'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        featherPairs: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Crimson Crest',
            values: { colorway: 'imperial_crimson', fitClearance: 1.0, featherPairs: 4, hasRibbon: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Circlet',
            values: { colorway: 'imperial_crimson', fitClearance: 0.9, featherPairs: 2, hasRibbon: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Valkyrie Fan',
            values: { colorway: 'cerulean_valkyrie', fitClearance: 1.15, featherPairs: 6, hasRibbon: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Peacock Radiance',
            values: { colorway: 'emerald_peacock', fitClearance: 1.05, featherPairs: 5, hasRibbon: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Flared Cerulean Plume',
            values: { colorway: 'cerulean_valkyrie', fitClearance: 1.0, featherPairs: 3, hasRibbon: false, openAmount: 1.0, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['paladin_helm', 'golden_aegis_wings', 'heraldic_mantle_cape', 'sunburst_diadem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLoftSurface, makeFaceted, makeFeatherGeo,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_crimson', 'cerulean_valkyrie', 'emerald_peacock'], 'imperial_crimson');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const featherPairs = clampInt(options.featherPairs, 2, 6, 4);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, featherPairs, hasRibbon, openAmount, nightMode, scale: S });

    const PALETTES = {
        imperial_crimson: {
            plumePrimary: '#C93B4B',
            plumeCovert: '#FFF6E5',
            metalPrimary: '#D4A24C',
            metalDark: '#5A4426',
            velvet: '#4B1D28',
            leather: '#5A3A22',
            core: '#FF9E2C'
        },
        cerulean_valkyrie: {
            plumePrimary: '#2F6FD6',
            plumeCovert: '#EEF5FB',
            metalPrimary: '#B8C4D0',
            metalDark: '#3A414A',
            velvet: '#1F365C',
            leather: '#433834',
            core: '#00E5FF'
        },
        emerald_peacock: {
            plumePrimary: '#2E6F40',
            plumeCovert: '#E2C285',
            metalPrimary: '#D4A24C',
            metalDark: '#354A3E',
            velvet: '#1E3D2F',
            leather: '#543A24',
            core: '#38F2B0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_crimson;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const innerRx = Math.max(0.205, clr.innerRx || 0.205) * S;
    const innerRz = Math.max(0.215, clr.innerRz || 0.215) * S;
    const crownClearY = Math.max(0.095, clr.crownClearY || 0.095) * S;
    const bangClearY = Math.max(0.032, (clr.bangClearY || 0.04) * 0.5) * S;
    const bandThick = 0.022 * S;

    const L = strictLayout({
        S,
        innerRx,
        innerRz,
        bandRx: innerRx + bandThick * 0.65,
        bandRz: innerRz + bandThick * 0.65,
        bandThick,
        bandH: 0.044 * S,
        crownY: crownClearY + 0.025 * S,
        bangY: bangClearY,
        combH: 0.072 * S,
        combSpanZ: innerRz * 1.92,
        rGem: 0.032 * S,
        rBoss: 0.028 * S,
        rStud: 0.011 * S,
        featherPairs,
        hasRibbon,
        openAmount
    });

    const matPlumePrimary = makeMat('mat_plume_primary', 'cloth_accent', {
        color: pal.plumePrimary, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlumeCovert = makeMat('mat_plume_covert', 'secondary_trim', {
        color: pal.plumeCovert, roughness: 0.66, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matVelvet = makeMat('mat_liner_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_nape_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_crest_brass', 'metal_hardware', {
        color: pal.metalPrimary, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_crest_dark_metal', 'secondary_trim', {
        color: pal.metalDark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matCore = makeMat('mat_crest_core', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.16,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalEmblemMat = makeCanvasDecal('decal_crest_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B1B18';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F0C76E';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3C4';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.moveTo(0, -w * 0.34);
            ctx.lineTo(w * 0.05, -w * 0.12);
            ctx.lineTo(-w * 0.05, -w * 0.12);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
        if (matByName.mat_plume_primary) matByName.mat_plume_primary.color.set(p.plumePrimary);
        if (matByName.mat_plume_covert) matByName.mat_plume_covert.color.set(p.plumeCovert);
        if (matByName.mat_liner_velvet) matByName.mat_liner_velvet.color.set(p.velvet);
        if (matByName.mat_nape_leather) matByName.mat_nape_leather.color.set(p.leather);
        if (matByName.mat_crest_brass) matByName.mat_crest_brass.color.set(p.metalPrimary);
        if (matByName.mat_crest_dark_metal) matByName.mat_crest_dark_metal.color.set(p.metalDark);
        if (matByName.mat_crest_core) {
            matByName.mat_crest_core.color.set(p.core);
            setDayEmissive(matByName.mat_crest_core, p.core, 0.22);
            setNightEmissive(matByName.mat_crest_core, p.core, 1.45);
        }
    });

    // 1. Primary Elliptical Circlet Band & Stepped Trim Rails
    const ringCount = 28;
    const bandPts = [];
    const upperTrimPts = [];
    const lowerTrimPts = [];
    const linerPts = [];
    for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);
        const browPeak = Math.pow(Math.max(0, cosA), 3) * 0.028 * S;
        const napeDip = Math.pow(Math.max(0, -cosA), 2) * 0.010 * S;
        const yBase = L.bangY + browPeak - napeDip;
        bandPts.push([sinA * L.bandRx, yBase, cosA * L.bandRz]);
        upperTrimPts.push([sinA * (L.bandRx + 0.008 * S), yBase + 0.020 * S, cosA * (L.bandRz + 0.008 * S)]);
        lowerTrimPts.push([sinA * (L.bandRx + 0.008 * S), yBase - 0.020 * S, cosA * (L.bandRz + 0.008 * S)]);
        linerPts.push([sinA * (L.innerRx + 0.006 * S), yBase - 0.008 * S, cosA * (L.innerRz + 0.006 * S)]);
    }

    const circletBand = markNamedPart(makeMesh(
        'circlet_band_main',
        makeTaperedTube(bandPts, L.bandThick * 0.52, 32, 8, {
            closed: true, profile: 'strap', aspect: 2.15, normalHint: [0, 1, 0]
        }),
        matBrass
    ));
    const trimUpper = makeMesh(
        'circlet_trim_upper',
        makeTaperedTube(upperTrimPts, 0.0065 * S, 32, 6, { closed: true }),
        matDarkMetal
    );
    const trimLower = makeMesh(
        'circlet_trim_lower',
        makeTaperedTube(lowerTrimPts, 0.0065 * S, 32, 6, { closed: true }),
        matDarkMetal
    );
    const velvetLiner = makeMesh(
        'circlet_liner_velvet',
        makeTaperedTube(linerPts, 0.008 * S, 28, 6, {
            closed: true, profile: 'strap', aspect: 1.9, normalHint: [0, 1, 0]
        }),
        matVelvet
    );
    animGroup.add(circletBand, trimUpper, trimLower, velvetLiner);

    // 2. Front Brow Medallion, Sunburst Decal & Rotating Core Gem
    const browZ = L.bandRz + 0.010 * S;
    const browY = L.bangY + 0.030 * S;
    const shieldPts = [
        [0, 0.068 * S],
        [0.048 * S, 0.036 * S],
        [0.040 * S, -0.026 * S],
        [0, -0.056 * S],
        [-0.040 * S, -0.026 * S],
        [-0.048 * S, 0.036 * S]
    ];
    const browBezel = markNamedPart(makeMesh(
        'brow_medallion_bezel',
        makeBeveledExtrude(shieldPts, 0.026 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }),
        matBrass
    ));
    browBezel.position.set(0, browY, browZ - 0.004 * S);
    animGroup.add(browBezel);

    const browBacking = makeMesh(
        'brow_medallion_backing',
        makeRoundedBox(0.064 * S, 0.064 * S, 0.016 * S, 0.006 * S, 2, 2.4),
        matDarkMetal
    );
    browBacking.position.set(0, browY + 0.004 * S, browZ + 0.012 * S);
    animGroup.add(browBacking);

    mountSurfaceDecal('brow_crest_decal', browBacking, decalEmblemMat, [0.052 * S, 0.052 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, browY + 0.004 * S, browZ + 0.028 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('brow_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
    coreGem.scale.set(0.85, 1.15, 0.65);
    corePivot.add(coreGem);

    // 3. Back-3/4 Occipital Clasp Plate & Tension Straps
    const napeZ = -(L.bandRz + 0.008 * S);
    const napeY = L.bangY - 0.010 * S;
    const napePlate = markNamedPart(makeMesh(
        'nape_clasp_plate',
        makeRoundedBox(0.095 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.5),
        matBrass
    ));
    napePlate.position.set(0, napeY, napeZ);
    const napeBuckle = makeMesh(
        'nape_clasp_buckle',
        makeRoundedBox(0.048 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4),
        matDarkMetal
    );
    napeBuckle.position.set(0, napeY, napeZ - 0.014 * S);
    animGroup.add(napePlate, napeBuckle);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strapPts = [
            [sgn * 0.040 * S, napeY, napeZ - 0.002 * S],
            [sgn * 0.115 * S, napeY + 0.004 * S, -(L.bandRz * 0.86)],
            [sgn * (L.bandRx * 0.78), L.bangY, -(L.bandRz * 0.56)]
        ];
        const strap = makeMesh(
            `nape_tension_strap_${tag}`,
            makeTaperedTube(strapPts, 0.007 * S, 10, 6, { profile: 'strap', aspect: 2.0, normalHint: [0, 1, 0] }),
            matLeather
        );
        animGroup.add(strap);
    }

    // 4. Sculpted Sagittal Dorsal Crest Comb & Bridge Pedestals
    const combFrontZ = L.bandRz * 0.88;
    const combRearZ = -L.bandRz * 0.90;
    const combPath = [
        [0, browY + 0.026 * S, combFrontZ],
        [0, L.crownY + 0.018 * S, combFrontZ * 0.48],
        [0, L.crownY + 0.046 * S, 0],
        [0, L.crownY + 0.026 * S, combRearZ * 0.52],
        [0, napeY + 0.038 * S, combRearZ]
    ];
    const combStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.024 * S, scaleY: 0.026 * S },
        { t: 0.25, profile: 'd_trim', scaleX: 0.048 * S, scaleY: 0.032 * S },
        { t: 0.50, profile: 'd_trim', scaleX: 0.056 * S, scaleY: 0.036 * S },
        { t: 0.78, profile: 'd_trim', scaleX: 0.044 * S, scaleY: 0.030 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.022 * S, scaleY: 0.022 * S }
    ];
    const combArch = markNamedPart(makeMesh(
        'sagittal_comb_arch',
        makeLoftSurface(combPath, combStations, {
            tubularSeg: 20, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
        }),
        matBrass
    ));
    animGroup.add(combArch);

    const browBridge = makeMesh(
        'brow_bridge_pedestal',
        makeRoundedBox(0.046 * S, 0.052 * S, 0.044 * S, 0.010 * S, 2, 2.4),
        matDarkMetal
    );
    browBridge.position.set(0, browY + 0.018 * S, combFrontZ + 0.010 * S);
    const napeBridge = makeMesh(
        'nape_bridge_pedestal',
        makeRoundedBox(0.044 * S, 0.058 * S, 0.042 * S, 0.010 * S, 2, 2.4),
        matDarkMetal
    );
    napeBridge.position.set(0, napeY + 0.024 * S, combRearZ - 0.008 * S);
    animGroup.add(browBridge, napeBridge);

    const spinePts = combPath.map(([x, y, z], idx) => [x, y + (idx === 0 || idx === 4 ? 0.016 : 0.044) * S, z]);
    const combSpine = makeMesh(
        'comb_ridge_spine',
        makeTaperedTube(spinePts, [0.009 * S, 0.013 * S, 0.015 * S, 0.012 * S, 0.008 * S], 18, 6),
        matDarkMetal
    );
    animGroup.add(combSpine);

    // Filigree rivets along comb sides
    for (let i = 0; i < 5; i++) {
        const u = (i + 0.5) / 5;
        const zPos = combFrontZ * (1 - u) + combRearZ * u;
        const archSin = Math.sin(u * Math.PI);
        const yPos = L.bangY + 0.028 * S + archSin * (L.crownY - L.bangY + 0.018 * S);
        for (const sgn of [-1, 1]) {
            const stud = makeMesh(
                `comb_stud_${i + 1}_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(L.rStud * 1.1, L.rStud * 1.4, L.rStud * 1.4, L.rStud * 0.4, 1, 2.3),
                matBrass
            );
            stud.position.set(sgn * 0.022 * S, yPos, zPos);
            animGroup.add(stud);
        }
    }

    // 5. Hero Dorsal Plumage Fan (Parametric featherPairs = 2..6)
    const plumeFanPivot = markNamedPart(mountPivotAtLocal('plume_fan_pivot', animGroup, [0, L.crownY + 0.036 * S, 0], {
        role: 'crest_fan', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-20, 20] }
    }));
    const plumeFanOffset = makeOffsetGroup(plumeFanPivot, 'plume_fan_offset', {
        rot: [-openAmount * 0.14, 0, 0]
    });

    for (let i = 0; i < L.featherPairs; i++) {
        const frac = L.featherPairs > 1 ? i / (L.featherPairs - 1) : 0.5;
        const zLocal = (0.42 - frac * 0.88) * L.combSpanZ * 0.46;
        const archCurve = Math.sin((0.15 + frac * 0.70) * Math.PI);
        const yLocal = (archCurve - 0.82) * 0.036 * S;
        const primaryLen = (0.24 + archCurve * 0.10) * S;
        const covertLen = primaryLen * 0.68;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const microJitter = (rand() - 0.5) * 0.05;
            const splayRoll = sgn * (0.14 + openAmount * 0.28 + frac * 0.06);
            const pitchBack = -Math.PI * 0.5 - (0.16 + frac * 0.58 + openAmount * 0.12) + microJitter;

            const ferrule = makeMesh(
                `quill_ferrule_${i + 1}_${tag}`,
                makeRoundedBox(0.016 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.2),
                matBrass
            );
            ferrule.position.set(sgn * 0.012 * S, yLocal - 0.006 * S, zLocal);
            plumeFanOffset.add(ferrule);

            const fPrimary = makeMesh(
                `crest_feather_primary_${i + 1}_${tag}`,
                makeFeatherGeo(primaryLen, 0.056 * S, 0.009 * S, {
                    side: tag, style: 'plume_phoenix', droop: 0.12 + frac * 0.08, curveX: sgn * 0.04, segL: 5, ringPts: 6
                }),
                matPlumePrimary
            );
            fPrimary.position.set(sgn * 0.012 * S, yLocal, zLocal);
            fPrimary.rotation.order = 'YXZ';
            fPrimary.rotation.set(pitchBack, sgn * 0.08, -splayRoll);
            plumeFanOffset.add(fPrimary);

            const fCovert = makeMesh(
                `crest_feather_covert_${i + 1}_${tag}`,
                makeFeatherGeo(covertLen, 0.044 * S, 0.008 * S, {
                    side: tag, style: 'plume_phoenix', droop: 0.08, curveX: sgn * 0.03, segL: 5, ringPts: 6
                }),
                matPlumeCovert
            );
            fCovert.position.set(sgn * 0.020 * S, yLocal + 0.004 * S, zLocal + 0.008 * S);
            fCovert.rotation.order = 'YXZ';
            fCovert.rotation.set(pitchBack + 0.10, sgn * 0.14, -(splayRoll + sgn * 0.14));
            plumeFanOffset.add(fCovert);
        }
    }

    // 6. Articulated Temple Winglet Plumes (L/R)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bossPos = [sgn * (L.bandRx + 0.008 * S), L.bangY + 0.006 * S, 0.020 * S];
        const templeBoss = makeMesh(
            `temple_boss_${tag}`,
            makeRoundedBox(0.026 * S, L.rBoss * 1.9, L.rBoss * 2.1, 0.008 * S, 2, 2.5),
            matBrass
        );
        templeBoss.position.set(bossPos[0], bossPos[1], bossPos[2]);
        animGroup.add(templeBoss);

        const wingletPivot = markNamedPart(mountPivotAtLocal(`winglet_${tag}_pivot`, animGroup, bossPos, {
            role: 'temple_winglet', kind: 'rigid_pivot', order: 'YXZ', axes: ['z', 'y'],
            limitsDeg: sgn > 0 ? { z: [-10, 45], y: [-20, 20] } : { z: [-45, 10], y: [-20, 20] }
        }));
        const wingletOffset = makeOffsetGroup(wingletPivot, `winglet_${tag}_offset`, {
            rot: [0, -sgn * (0.12 + openAmount * 0.36), sgn * (0.08 + openAmount * 0.24)]
        });

        const bracket = makeMesh(
            `winglet_bracket_${tag}`,
            makeRoundedBox(0.022 * S, 0.056 * S, 0.068 * S, 0.008 * S, 2, 2.4),
            matDarkMetal
        );
        bracket.position.set(sgn * 0.012 * S, 0.012 * S, -0.018 * S);
        wingletOffset.add(bracket);

        const wingletSpecs = [
            { len: 0.22 * S, w: 0.052 * S, pitch: 0.42, yaw: 0.26, yOff: 0.024 * S, mat: matPlumePrimary },
            { len: 0.17 * S, w: 0.044 * S, pitch: 0.20, yaw: 0.20, yOff: 0.006 * S, mat: matPlumeCovert },
            { len: 0.12 * S, w: 0.036 * S, pitch: -0.02, yaw: 0.14, yOff: -0.012 * S, mat: matPlumePrimary }
        ];
        wingletSpecs.forEach((ws, idx) => {
            const wf = makeMesh(
                `winglet_feather_${idx + 1}_${tag}`,
                makeFeatherGeo(ws.len, ws.w, 0.008 * S, {
                    side: tag, style: 'plume_phoenix', droop: 0.09, curveX: sgn * 0.03, segL: 5, ringPts: 6
                }),
                ws.mat
            );
            wf.position.set(sgn * 0.018 * S, ws.yOff, -0.022 * S);
            wf.rotation.order = 'YXZ';
            wf.rotation.set(-ws.pitch, Math.PI - sgn * ws.yaw, sgn * 0.12);
            wingletOffset.add(wf);
        });
    }

    // 7. Skinned Trailing Central Plume Cascade (crest_plume_pivot -> plume_1..3_bone)
    const crestPlumePivot = markNamedPart(mountPivotAtLocal(
        'crest_plume_pivot',
        animGroup,
        [0, L.crownY + 0.032 * S, combRearZ * 0.68],
        {
            role: 'crest_plume_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-15, 35], z: [-25, 25] }
        }
    ));
    const plumeCap = makeMesh(
        'crest_plume_socket_cap',
        makeRoundedBox(0.036 * S, 0.032 * S, 0.038 * S, 0.010 * S, 2, 2.5),
        matBrass
    );
    crestPlumePivot.add(plumeCap);

    const plumePts = [
        [0, 0, 0.012 * S],
        [0, 0.056 * S, -0.065 * S],
        [0, 0.028 * S, -0.175 * S],
        [0, -0.078 * S, -0.245 * S],
        [0, -0.205 * S, -0.268 * S]
    ];
    const plumeRig = makeSkinnedTube('crest_plume_tail', plumePts, [0.020 * S, 0.030 * S, 0.028 * S, 0.018 * S, 0.005 * S], matPlumePrimary, {
        boneCount: 3, bonePrefix: 'plume_', parent: crestPlumePivot, pinRoot: true,
        tubularSeg: 16, radialSeg: 8, profile: 'ribbon', aspect: 1.75, normalHint: [0, 1, 0]
    });
    for (const b of plumeRig.bones) {
        registerJoint(b, {
            role: 'plume_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 42], z: [-28, 28] }
        });
    }

    // 8. Asymmetric Hero Satin Ribbon & Brass Aglet (hasRibbon structure knob)
    if (L.hasRibbon) {
        const ribbonAnchor = [L.bandRx * 0.66, napeY - 0.004 * S, -(L.bandRz * 0.78)];
        const ribbonClasp = makeMesh(
            'ribbon_clasp_l',
            makeRoundedBox(0.028 * S, 0.028 * S, 0.022 * S, 0.007 * S, 2, 2.4),
            matBrass
        );
        ribbonClasp.position.set(ribbonAnchor[0], ribbonAnchor[1], ribbonAnchor[2]);
        animGroup.add(ribbonClasp);

        const ribbonPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', animGroup, ribbonAnchor, {
            role: 'ribbon_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-15, 45], z: [-25, 25] }
        }));
        const ribbonPts = [
            [0, 0.008 * S, 0.004 * S],
            [0.022 * S, -0.075 * S, -0.024 * S],
            [0.040 * S, -0.175 * S, -0.044 * S],
            [0.032 * S, -0.275 * S, -0.056 * S]
        ];
        const ribbonRig = makeSkinnedTube('ribbon_tail_l', ribbonPts, [0.013 * S, 0.016 * S, 0.015 * S, 0.011 * S], matPlumeCovert, {
            boneCount: 3, bonePrefix: 'ribbon_', parent: ribbonPivot, pinRoot: true,
            tubularSeg: 14, radialSeg: 6, profile: 'ribbon', aspect: 2.3, normalHint: [0, 0, 1]
        });
        for (const b of ribbonRig.bones) {
            registerJoint(b, {
                role: 'ribbon_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-20, 45], z: [-25, 25] }
            });
        }
        const aglet = makeMesh(
            'ribbon_aglet_l',
            makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)),
            matCore,
            false
        );
        aglet.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
        aglet.scale.set(0.75, 1.4, 0.75);
        ribbonRig.tipBone.add(aglet);
    }

    // 9. Socket & Analytical Physics Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_crest_circlet',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bangY + 0.02 * S, 0],
        halfExtents: [L.bandRx + 0.04 * S, 0.06 * S, L.bandRz + 0.04 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_crest_plume',
        type: 'box',
        parentNode: plumeFanPivot,
        center: [0, 0.14 * S, -0.06 * S],
        halfExtents: [0.16 * S, 0.18 * S, 0.24 * S],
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