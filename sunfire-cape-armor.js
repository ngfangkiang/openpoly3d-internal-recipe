// Asset: sunfire_cape_armor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (cape_gear) | Rig: aquatic_flyer | Pivot: attach-point (locked)
// Sunfire armored collar mantle with sunburst hearth core, pauldrons, and rigid-soft skinned cape.

export const meta = {
    id: 'sunfire_cape_armor',
    name: 'Sunfire Cape Armor',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'flowing_cape', 'armored_mantle'],
    sceneTags: ['cape', 'armor', 'sunfire', 'paladin', 'wearable', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_gold', options: ['solar_gold', 'ember_obsidian', 'celestial_ivory'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSunburstMantle: { type: 'boolean', group: 'structure', default: true },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Solar Paladin',
            values: { colorway: 'solar_gold', pauldronsTier: 2, scale: 1.0, hasSunburstMantle: true, hasRibbon: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Scout Cloak',
            values: { colorway: 'solar_gold', pauldronsTier: 1, scale: 0.85, hasSunburstMantle: false, hasRibbon: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Celestial Sovereign',
            values: { colorway: 'celestial_ivory', pauldronsTier: 3, scale: 1.15, hasSunburstMantle: true, hasRibbon: true, openAmount: 0.4, nightMode: false }
        },
        night_or_state: {
            label: 'Ember Blaze Night',
            values: { colorway: 'ember_obsidian', pauldronsTier: 2, scale: 1.05, hasSunburstMantle: true, hasRibbon: false, openAmount: 0.6, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ashen Banner',
            values: { colorway: 'ember_obsidian', pauldronsTier: 1, scale: 0.95, hasSunburstMantle: false, hasRibbon: true, openAmount: 0.2, nightMode: false }
        }
    },
    relatedAssets: ['sunfire_greatshield', 'solar_paladin_helm', 'ember_greatsword', 'phoenix_crest_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeSubdividedSheet, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_gold', 'ember_obsidian', 'celestial_ivory'], 'solar_gold');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasSunburstMantle = options.hasSunburstMantle !== undefined ? Boolean(options.hasSunburstMantle) : true;
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, pauldronsTier, scale: S, hasSunburstMantle, hasRibbon, openAmount, nightMode });

    const PALETTES = {
        solar_gold: {
            armor: '#D4A24C',
            trim: '#6E4726',
            cloth: '#B82E3A',
            ribbon: '#E07A2F',
            leather: '#5A3A22',
            core: '#FF9E2C',
            sigilBg: '#7A1F28',
            sigilFg: '#FFD166'
        },
        ember_obsidian: {
            armor: '#3A414A',
            trim: '#9C5A2B',
            cloth: '#332930',
            ribbon: '#C93B4B',
            leather: '#2E2623',
            core: '#FF5A1F',
            sigilBg: '#231D22',
            sigilFg: '#FF8A3D'
        },
        celestial_ivory: {
            armor: '#E5D9C3',
            trim: '#D4A24C',
            cloth: '#2F6FD6',
            ribbon: '#FFF6E5',
            leather: '#6B5644',
            core: '#FFCC4D',
            sigilBg: '#1E4C9A',
            sigilFg: '#FFF3C4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_gold;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        collarHalfW: Math.max(0.22 * S, (clr.collarHalfW || 0.24) * S),
        archLiftY: Math.max(0.055 * S, (clr.shoulderArchLiftY || 0.065) * S),
        collarY: (clr.pauldronClearY || 0.04) * S,
        backClearZ: Math.max(0.05 * S, (clr.backClearZ || 0.055) * S),
        mantleW: Math.max(0.36 * S, (clr.collarHalfW || 0.24) * 1.65 * S),
        mantleH: 0.22 * S,
        capeTopW: Math.max(0.42 * S, (clr.collarHalfW || 0.24) * 1.9 * S),
        capeH: 0.96 * S,
        rMedallion: 0.088 * S,
        rCore: 0.042 * S,
        rRivet: 0.011 * S
    });

    const matArmor = makeMat('mat_sunfire_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_sunfire_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.80, weathering: 'subtle'
    });
    const matCloth = makeMat('mat_sunfire_cape', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matRibbon = makeMat('mat_sunfire_ribbon', 'primary_surface', {
        color: pal.ribbon, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matLeather = makeMat('mat_sunfire_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matCore = makeMat('mat_sunfire_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSigil = makeCanvasDecal('mat_sunfire_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.sigilBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.sigilFg;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.sigilFg;
        const rays = 12;
        for (let i = 0; i < rays; i++) {
            const a = (i / rays) * Math.PI * 2;
            const rOut = i % 2 === 0 ? r * 0.76 : r * 0.58;
            const rIn = r * 0.28;
            const da = Math.PI / rays * 0.55;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
            ctx.lineTo(cx + Math.cos(a + da) * rIn, cy + Math.sin(a + da) * rIn);
            ctx.lineTo(cx + Math.cos(a - da) * rIn, cy + Math.sin(a - da) * rIn);
            ctx.closePath();
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_gold;
        if (matByName.mat_sunfire_armor) matByName.mat_sunfire_armor.color.set(p.armor);
        if (matByName.mat_sunfire_trim) matByName.mat_sunfire_trim.color.set(p.trim);
        if (matByName.mat_sunfire_cape) matByName.mat_sunfire_cape.color.set(p.cloth);
        if (matByName.mat_sunfire_ribbon) matByName.mat_sunfire_ribbon.color.set(p.ribbon);
        if (matByName.mat_sunfire_leather) matByName.mat_sunfire_leather.color.set(p.leather);
        if (matByName.mat_sunfire_core) {
            matByName.mat_sunfire_core.color.set(p.core);
            setDayEmissive(matByName.mat_sunfire_core, p.core, 0.32);
            setNightEmissive(matByName.mat_sunfire_core, p.core, 1.55);
        }
        if (matByName.mat_sunfire_sigil) {
            setDayEmissive(matByName.mat_sunfire_sigil, p.core, 0.08);
            setNightEmissive(matByName.mat_sunfire_sigil, p.core, 0.55);
        }
    });

    const mountPad = markNamedPart(makeMesh(
        'mount_back_pad',
        makeRoundedBox(0.20 * S, 0.16 * S, 0.036 * S, 0.012 * S, 2, 2.4),
        matLeather
    ));
    mountPad.position.set(0, L.collarY - 0.03 * S, 0.018 * S);
    animGroup.add(mountPad);

    const collarPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.collarY, L.backClearZ], {
        role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));
    const collarOffset = makeOffsetGroup(collarPivot, 'collar_open_offset', { rot: [openAmount * 0.12, 0, 0] });

    const archPts = [
        [-L.collarHalfW * 0.96, -0.02 * S, -0.055 * S],
        [-L.collarHalfW * 0.72, L.archLiftY * 0.82, -0.015 * S],
        [-L.collarHalfW * 0.32, L.archLiftY * 1.02, 0.018 * S],
        [0, L.archLiftY * 0.88, 0.028 * S],
        [L.collarHalfW * 0.32, L.archLiftY * 1.02, 0.018 * S],
        [L.collarHalfW * 0.72, L.archLiftY * 0.82, -0.015 * S],
        [L.collarHalfW * 0.96, -0.02 * S, -0.055 * S]
    ];
    const archRadii = [0.024 * S, 0.034 * S, 0.038 * S, 0.040 * S, 0.038 * S, 0.034 * S, 0.024 * S];
    const collarArch = markNamedPart(makeMesh(
        'collar_arch_main',
        makeTaperedTube(archPts, archRadii, 20, 10, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] }),
        matArmor
    ));
    collarOffset.add(collarArch);

    const napePts = [
        [-0.14 * S, 0.0],
        [-0.17 * S, 0.055 * S],
        [-0.08 * S, 0.095 * S],
        [0, 0.135 * S],
        [0.08 * S, 0.095 * S],
        [0.17 * S, 0.055 * S],
        [0.14 * S, 0.0]
    ];
    const napeCrest = markNamedPart(makeMesh(
        'collar_nape_crest',
        makeBeveledExtrude(napePts, 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }),
        matArmor
    ));
    napeCrest.position.set(0, L.archLiftY * 0.62, 0.016 * S);
    napeCrest.rotation.x = -0.18;
    collarOffset.add(napeCrest);

    const mantlePlate = markNamedPart(makeMesh(
        'mantle_back_plate',
        makeCurvedPatch(L.mantleW, L.mantleH, 0.024 * S, 0.28, 0.12, { segX: 12, segY: 8, oval: 0.35 }),
        matArmor
    ));
    mantlePlate.position.set(0, -0.025 * S, 0.034 * S);
    collarOffset.add(mantlePlate);

    const mantleLiner = makeMesh(
        'mantle_inner_liner',
        makeCurvedPatch(L.mantleW * 0.90, L.mantleH * 0.88, 0.016 * S, 0.26, 0.10, { segX: 10, segY: 6, oval: 0.35 }),
        matLeather
    );
    mantleLiner.position.set(0, -0.028 * S, 0.014 * S);
    collarOffset.add(mantleLiner);

    const capeTrimBar = makeMesh(
        'cape_top_trim_bar',
        makeRoundedBox(L.mantleW * 0.86, 0.028 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matTrim
    );
    capeTrimBar.position.set(0, -L.mantleH * 0.44, 0.042 * S);
    collarOffset.add(capeTrimBar);

    const bezelProfile = [
        [0, -0.014 * S],
        [L.rMedallion * 0.86, -0.014 * S],
        [L.rMedallion * 0.98, 0.0],
        [L.rMedallion * 0.90, 0.018 * S],
        [L.rMedallion * 0.68, 0.022 * S],
        [0, 0.022 * S]
    ];
    const sunburstBezel = markNamedPart(makeMesh(
        'sunburst_bezel',
        makeLatheProfile(bezelProfile, 24),
        matTrim
    ));
    sunburstBezel.rotation.x = Math.PI * 0.5;
    sunburstBezel.position.set(0, -0.018 * S, 0.046 * S);
    collarOffset.add(sunburstBezel);

    const sunCogPts = makeCogPoints(12, L.rMedallion * 1.38, L.rMedallion * 0.92, 0.42);
    const sunburstRays = markNamedPart(makeMesh(
        'sunburst_cog_rays',
        makeBeveledExtrude(sunCogPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }),
        matArmor
    ));
    sunburstRays.position.set(0, -0.018 * S, 0.048 * S);
    collarOffset.add(sunburstRays);

    const sigilPlate = makeMesh(
        'sunburst_sigil_plate',
        makeRoundedBox(L.rMedallion * 1.36, L.rMedallion * 1.36, 0.014 * S, 0.004 * S, 2, 2.4),
        matTrim
    );
    sigilPlate.position.set(0, -0.018 * S, 0.062 * S);
    collarOffset.add(sigilPlate);

    mountSurfaceDecal('sunburst_sigil_decal', sigilPlate, matSigil, [L.rMedallion * 1.24, L.rMedallion * 1.24], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: collarOffset
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarOffset, [0, -0.018 * S, 0.078 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = markNamedPart(makeMesh(
        'sunfire_core_gem',
        makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)),
        matCore,
        false
    ));
    coreGem.scale.set(1.0, 1.18, 0.62);
    corePivot.add(coreGem);

    const rivetCoords = [
        [-L.mantleW * 0.38, 0.032 * S, 0.040 * S],
        [L.mantleW * 0.38, 0.032 * S, 0.040 * S],
        [-L.mantleW * 0.34, -0.078 * S, 0.042 * S],
        [L.mantleW * 0.34, -0.078 * S, 0.042 * S]
    ];
    for (const [idx, rc] of rivetCoords.entries()) {
        const rv = makeMesh(
            `mantle_rivet_${idx + 1}`,
            new THREE.SphereGeometry(L.rRivet, 8, 6),
            matTrim
        );
        rv.position.set(rc[0], rc[1], rc[2]);
        collarOffset.add(rv);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const strapPts = [
            [sgn * L.collarHalfW * 0.78, L.archLiftY * 0.56, 0.005 * S],
            [sgn * L.collarHalfW * 0.88, L.archLiftY * 0.16, -0.055 * S],
            [sgn * L.collarHalfW * 0.76, -0.055 * S, -0.105 * S]
        ];
        const strap = makeMesh(
            `collar_strap_${side}`,
            makeTaperedTube(strapPts, [0.022 * S, 0.020 * S, 0.018 * S], 10, 8, { profile: 'strap', aspect: 2.1, normalHint: [0, 0, 1] }),
            matLeather
        );
        collarOffset.add(strap);

        const stud = makeMesh(
            `ember_stud_${side}`,
            makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)),
            matCore,
            false
        );
        stud.position.set(sgn * L.collarHalfW * 0.56, L.archLiftY * 0.78, 0.032 * S);
        collarOffset.add(stud);
    }

    const broochProfile = [
        [0, -0.010 * S],
        [0.040 * S, -0.010 * S],
        [0.045 * S, 0.004 * S],
        [0.034 * S, 0.016 * S],
        [0, 0.016 * S]
    ];
    const sealBroochL = markNamedPart(makeMesh('seal_brooch_l', makeLatheProfile(broochProfile, 16), matArmor));
    sealBroochL.rotation.x = Math.PI * 0.5;
    sealBroochL.position.set(-L.collarHalfW * 0.74, 0.012 * S, 0.018 * S);
    collarOffset.add(sealBroochL);

    const claspBuckleR = markNamedPart(makeMesh(
        'clasp_buckle_r',
        makeRoundedBox(0.068 * S, 0.052 * S, 0.028 * S, 0.009 * S, 2, 2.4),
        matTrim
    ));
    claspBuckleR.position.set(L.collarHalfW * 0.74, 0.012 * S, 0.014 * S);
    collarOffset.add(claspBuckleR);

    if (hasSunburstMantle) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const pScale = 0.88 + pauldronsTier * 0.12;
            const pHost = makeOffsetGroup(collarOffset, `pauldron_mount_${side}`, {
                pos: [sgn * (L.collarHalfW * 0.94), L.archLiftY * 0.42, -0.008 * S],
                rot: [0.06, sgn * 0.24, -sgn * 0.34]
            });

            const pUpper = markNamedPart(makeMesh(
                `pauldron_upper_${side}`,
                makeCurvedPatch(0.18 * S * pScale, 0.16 * S * pScale, 0.022 * S, 0.55, 0.42, { segX: 10, segY: 8, oval: 0.45 }),
                matArmor
            ));
            pUpper.rotation.x = -Math.PI * 0.34;
            pHost.add(pUpper);

            const pLower = makeMesh(
                `pauldron_lower_${side}`,
                makeCurvedPatch(0.16 * S * pScale, 0.12 * S * pScale, 0.018 * S, 0.50, 0.36, { segX: 8, segY: 6, oval: 0.4 }),
                matTrim
            );
            pLower.position.set(sgn * 0.028 * S * pScale, -0.052 * S * pScale, 0.008 * S);
            pLower.rotation.x = -Math.PI * 0.26;
            pHost.add(pLower);

            const finPts = [
                [0, 0],
                [sgn * 0.095 * S * pScale, 0.045 * S * pScale],
                [sgn * 0.125 * S * pScale, 0.125 * S * pScale],
                [sgn * 0.048 * S * pScale, 0.098 * S * pScale],
                [0, 0.068 * S * pScale]
            ];
            const pFin = markNamedPart(makeMesh(
                `pauldron_fin_${side}`,
                makeBeveledExtrude(finPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }),
                matArmor
            ));
            pFin.position.set(sgn * 0.012 * S, 0.032 * S, 0.012 * S);
            pHost.add(pFin);

            const pGem = makeMesh(
                `pauldron_ember_${side}`,
                makeFaceted(new THREE.OctahedronGeometry(0.018 * S * pScale, 0)),
                matCore,
                false
            );
            pGem.position.set(sgn * 0.026 * S * pScale, 0.018 * S, 0.042 * S);
            pHost.add(pGem);
        }
    }

    if (hasRibbon) {
        const ribbonPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarOffset, [-L.collarHalfW * 0.74, -0.012 * S, 0.026 * S], {
            role: 'cloth_ribbon', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-25, 25] }
        }));
        const ribbonOffset = makeOffsetGroup(ribbonPivot, 'ribbon_billow_offset', { rot: [openAmount * 0.34, 0, -openAmount * 0.10] });
        const ribPts = [
            [0, 0, 0],
            [-0.035 * S, -0.18 * S, 0.035 * S],
            [-0.068 * S, -0.38 * S, 0.072 * S],
            [-0.088 * S, -0.58 * S, 0.105 * S],
            [-0.096 * S, -0.74 * S, 0.128 * S]
        ];
        const ribRadii = [0.028 * S, 0.034 * S, 0.038 * S, 0.032 * S, 0.012 * S];
        const ribbonRig = makeSkinnedTube('sunfire_ribbon_l', ribPts, ribRadii, matRibbon, {
            boneCount: 3, bonePrefix: 'ribbon_l', parent: ribbonOffset, pinRoot: true,
            profile: 'ribbon', aspect: 2.3, normalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 8
        });
        ribbonRig.mesh.receiveShadow = false;
        for (const bone of ribbonRig.bones) {
            registerJoint(bone, { role: 'cloth_ribbon', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-25, 25] } });
        }
        const ribWeight = makeMesh('ribbon_tip_drop', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matArmor);
        ribWeight.scale.set(0.85, 1.45, 0.55);
        ribWeight.position.set(...ribbonRig.tipLocalPos);
        ribbonRig.tipBone.add(ribWeight);
    }

    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarOffset, [0, -0.024 * S, 0.028 * S], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));
    const capeOffset = makeOffsetGroup(capePivot, 'cape_billow_offset', { rot: [openAmount * 0.42, 0, 0] });

    const capeGeo = makeSubdividedSheet(L.capeTopW, L.capeH, 0.010 * S, {
        segX: 12,
        segY: 16,
        topWidthRatio: 0.78,
        bottomWidthRatio: 1.32,
        curveZ: 0.085 * S,
        slopeZ: 0.065 * S,
        wrapCurvX: 0.85,
        pleatAmp: 0.018 * S,
        pleatCount: 5,
        centered: false
    });
    const capeRig = bindAutoSkinByAxis('sunfire_cape_cloth', capeGeo, matCloth, {
        boneCount: 3, bonePrefix: 'cape', axis: 'y', invert: true, pinRoot: true, parent: capeOffset
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (const bone of capeRig.bones) {
        registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    const midCapeBone = capeRig.bones[1] || capeRig.bones[0];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const hemBone = markNamedPart(makeBonePivot(`cape_hem_${side}_bone`, midCapeBone, [sgn * L.capeTopW * 0.44, -L.capeH * 0.34, 0.048 * S], {
            role: 'cloth_hem', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 48], z: [-25, 25] }
        }));
        const hemTipPts = [
            [0, 0.045 * S],
            [sgn * 0.038 * S, 0.012 * S],
            [sgn * 0.016 * S, -0.058 * S],
            [-sgn * 0.026 * S, -0.020 * S]
        ];
        const hemMedallion = makeMesh(
            `hem_medallion_${side}`,
            makeBeveledExtrude(hemTipPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }),
            matArmor
        );
        hemMedallion.position.set(0, 0, 0.012 * S);
        hemBone.add(hemMedallion);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_collar_mantle', type: 'box', parentNode: collarPivot,
        center: [0, L.archLiftY * 0.25, 0.03 * S],
        halfExtents: [L.collarHalfW * (hasSunburstMantle ? 1.18 : 0.98), 0.14 * S, 0.09 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cape_drape', type: 'box', parentNode: capePivot,
        center: [0, -L.capeH * 0.48, 0.09 * S],
        halfExtents: [L.capeTopW * 0.62, L.capeH * 0.50, 0.07 * S],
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