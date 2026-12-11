// Asset: arcane_wizard_robe | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Arcane Wizard Mantle & Flowing Skinned Robe Cloak (Back-Mount Cape Gear · Rigid-Soft Decoupled)

export const meta = {
    id: 'arcane_wizard_robe',
    name: 'Arcane Wizard Robe',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'flowing_robe', 'arcane_mantle'],
    sceneTags: ['robe', 'cape', 'wizard', 'arcane', 'mage', 'wearable', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_indigo', options: ['astral_indigo', 'crimson_archmage', 'emerald_sage'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        robeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        drapeAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Archmage', values: { colorway: 'astral_indigo', pauldronsTier: 1, robeLength: 1.0, drapeAmount: 0.15, hasRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Mantle', values: { colorway: 'emerald_sage', pauldronsTier: 1, robeLength: 0.75, drapeAmount: 0.0, hasRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson Robe', values: { colorway: 'crimson_archmage', pauldronsTier: 3, robeLength: 1.25, drapeAmount: 0.35, hasRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Starweaver', values: { colorway: 'astral_indigo', pauldronsTier: 2, robeLength: 1.05, drapeAmount: 0.45, hasRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Verdant Battle Sage', values: { colorway: 'emerald_sage', pauldronsTier: 2, robeLength: 0.90, drapeAmount: 0.25, hasRibbon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'arcane_wizard_hat', 'astral_mage_staff', 'mana_potion_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, registerJoint,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeLoftSurface, makeSubdividedSheet, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'crimson_archmage', 'emerald_sage'], 'astral_indigo');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const robeLength = clamp(options.robeLength, 0.75, 1.25, 1.0);
    const drapeAmount = clamp(options.drapeAmount, 0.0, 1.0, 0.15);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, robeLength, drapeAmount, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        astral_indigo: { robe: '#263266', lining: '#452E6B', brass: '#D4A24C', leather: '#4F3524', core: '#00E5FF', decalBg: '#1C244D' },
        crimson_archmage: { robe: '#8C2536', lining: '#3D1B30', brass: '#DFB054', leather: '#4A2C20', core: '#FF9E2C', decalBg: '#5C1826' },
        emerald_sage: { robe: '#255E44', lining: '#1A3B2E', brass: '#C6934B', leather: '#5E3C24', core: '#38F2B2', decalBg: '#194030' }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_indigo;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'mage_chibi' });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        collarHalfW: Math.max(0.21 * S, (clr.collarHalfW || 0.22) * S),
        archLiftY: Math.max(0.11 * S, (clr.shoulderArchLiftY || 0.12) * S),
        backClearZ: Math.max(0.058 * S, (clr.backClearZ || 0.065) * S),
        collarY: 0.08 * S,
        collarH: 0.17 * S,
        capeTopW: Math.max(0.42 * S, (clr.collarHalfW || 0.22) * 1.92 * S),
        capeLen: 0.96 * S * robeLength,
        hemHalfW: Math.max(0.28 * S, (clr.collarHalfW || 0.22) * 1.38 * S),
        rCrest: 0.072 * S,
        rGem: 0.036 * S,
        rBrooch: 0.044 * S,
        rScroll: 0.024 * S
    });

    const matRobe = makeMat('mat_robe_primary', 'primary_surface', {
        color: pal.robe, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matLining = makeMat('mat_robe_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matBrass = makeMat('mat_robe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_robe_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matCore = makeMat('mat_arcane_core', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_arcane_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.decalBg, primaryColor: pal.brass, accentColor: pal.core, transparentBg: false
        });
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.core;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(Math.cos(a) * w * 0.34, Math.sin(a) * w * 0.34, 5, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.32,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        if (matByName.mat_robe_primary) matByName.mat_robe_primary.color.set(p.robe);
        if (matByName.mat_robe_lining) matByName.mat_robe_lining.color.set(p.lining);
        if (matByName.mat_robe_brass) matByName.mat_robe_brass.color.set(p.brass);
        if (matByName.mat_robe_leather) matByName.mat_robe_leather.color.set(p.leather);
        if (matByName.mat_arcane_core) {
            matByName.mat_arcane_core.color.set(p.core);
            setDayEmissive(matByName.mat_arcane_core, p.core, 0.28);
            setNightEmissive(matByName.mat_arcane_core, p.core, 1.45);
        }
    });

    // ---- 1. Rigid Collar & Arcane Mantle Hierarchy ----
    const collarPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.collarY, 0], {
        role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    const mountPad = markNamedPart(makeMesh('mantle_mount_pad', makeRoundedBox(0.20 * S, 0.16 * S, 0.036 * S, 0.012 * S, 2, 2.4), matLeather));
    mountPad.position.set(0, -0.02 * S, 0.018 * S);
    collarPivot.add(mountPad);

    // Shoulder mantle yoke arch clearing pauldronsTier
    const yokePts = [
        [-L.collarHalfW * 1.04, -0.04 * S, -0.015 * S],
        [-L.collarHalfW * 0.78, L.archLiftY * 0.65, L.backClearZ * 0.45],
        [-L.collarHalfW * 0.36, L.archLiftY * 0.85, L.backClearZ * 0.88],
        [0, L.archLiftY * 0.78, L.backClearZ * 0.98],
        [L.collarHalfW * 0.36, L.archLiftY * 0.85, L.backClearZ * 0.88],
        [L.collarHalfW * 0.78, L.archLiftY * 0.65, L.backClearZ * 0.45],
        [L.collarHalfW * 1.04, -0.04 * S, -0.015 * S]
    ];
    const yokeArch = markNamedPart(makeMesh('mantle_yoke_arch', makeTaperedTube(yokePts, [0.036 * S, 0.052 * S, 0.058 * S, 0.062 * S, 0.058 * S, 0.052 * S, 0.036 * S], 18, 10, {
        profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
    }), matRobe));
    collarPivot.add(yokeArch);

    const yokeTrimPts = yokePts.map(([x, y, z]) => [x * 1.03, y - 0.022 * S, z + 0.018 * S]);
    const yokeTrim = markNamedPart(makeMesh('mantle_yoke_trim', makeTaperedTube(yokeTrimPts, 0.014 * S, 18, 8, {
        profile: 'round', normalHint: [0, 1, 0]
    }), matBrass));
    collarPivot.add(yokeTrim);

    // High standing arcane wizard collar (outer + stepped inner velvet lining + gilded crown rim)
    const collarArcPts = [
        [-L.collarHalfW * 0.68, L.archLiftY * 0.68, L.backClearZ * 0.35],
        [-L.collarHalfW * 0.46, L.archLiftY * 0.92 + L.collarH * 0.45, L.backClearZ * 0.78],
        [0, L.archLiftY * 0.95 + L.collarH * 0.75, L.backClearZ * 1.08],
        [L.collarHalfW * 0.46, L.archLiftY * 0.92 + L.collarH * 0.45, L.backClearZ * 0.78],
        [L.collarHalfW * 0.68, L.archLiftY * 0.68, L.backClearZ * 0.35]
    ];
    const collarStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.018 * S, scaleY: 0.055 * S },
        { t: 0.25, profile: 'rect', scaleX: 0.022 * S, scaleY: 0.115 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.024 * S, scaleY: 0.145 * S },
        { t: 0.75, profile: 'rect', scaleX: 0.022 * S, scaleY: 0.115 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.018 * S, scaleY: 0.055 * S }
    ];
    const wizardCollarOuter = markNamedPart(makeMesh('wizard_collar_outer', makeLoftSurface(collarArcPts, collarStations, {
        tubularSeg: 16, radialSeg: 8, normalHint: [0, 0, 1], binormalHint: [0, 1, 0]
    }), matRobe));
    collarPivot.add(wizardCollarOuter);

    const collarInnerPts = collarArcPts.map(([x, y, z]) => [x * 0.95, y - 0.006 * S, z - 0.014 * S]);
    const collarInnerStations = collarStations.map((st) => ({ t: st.t, profile: 'rect', scaleX: st.scaleX * 0.58, scaleY: st.scaleY * 0.86 }));
    const wizardCollarInner = markNamedPart(makeMesh('wizard_collar_inner', makeLoftSurface(collarInnerPts, collarInnerStations, {
        tubularSeg: 14, radialSeg: 8, normalHint: [0, 0, 1], binormalHint: [0, 1, 0]
    }), matLining));
    collarPivot.add(wizardCollarInner);

    const collarRimPts = [
        [-L.collarHalfW * 0.68, L.archLiftY * 0.68 + 0.032 * S, L.backClearZ * 0.35 + 0.006 * S],
        [-L.collarHalfW * 0.46, L.archLiftY * 0.92 + L.collarH * 0.45 + 0.062 * S, L.backClearZ * 0.78 + 0.008 * S],
        [0, L.archLiftY * 0.95 + L.collarH * 0.75 + 0.078 * S, L.backClearZ * 1.08 + 0.010 * S],
        [L.collarHalfW * 0.46, L.archLiftY * 0.92 + L.collarH * 0.45 + 0.062 * S, L.backClearZ * 0.78 + 0.008 * S],
        [L.collarHalfW * 0.68, L.archLiftY * 0.68 + 0.032 * S, L.backClearZ * 0.35 + 0.006 * S]
    ];
    const wizardCollarRim = markNamedPart(makeMesh('wizard_collar_gold_rim', makeTaperedTube(collarRimPts, [0.009 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.009 * S], 16, 8), matBrass));
    collarPivot.add(wizardCollarRim);

    // Shoulder mantle flaps & brass clasps (anatomical Left = -X, Right = +X in socket_back_mount space)
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const flap = markNamedPart(makeMesh(`mantle_flap_${side}`, makeRoundedBox(0.11 * S, 0.14 * S, 0.042 * S, 0.014 * S, 2, 2.4, 0.85), matLining));
        flap.position.set(sgn * L.collarHalfW * 0.84, L.archLiftY * 0.25, L.backClearZ * 0.62);
        flap.rotation.set(0.14, sgn * -0.35, sgn * -0.26);
        collarPivot.add(flap);

        const clasp = makeMesh(`mantle_clasp_${side}`, makeRoundedBox(0.056 * S, 0.044 * S, 0.024 * S, 0.009 * S, 2, 2.5), matBrass);
        clasp.position.set(sgn * L.collarHalfW * 0.76, L.archLiftY * 0.44, L.backClearZ * 0.84);
        clasp.rotation.set(0.10, sgn * -0.28, sgn * -0.18);
        collarPivot.add(clasp);

        const rivet = makeMesh(`mantle_rivet_${side}`, makeLatheProfile([
            [0, -0.006 * S], [0.013 * S, -0.004 * S], [0.013 * S, 0.004 * S], [0.008 * S, 0.010 * S], [0, 0.012 * S]
        ], 10), matBrass);
        rivet.position.set(sgn * L.collarHalfW * 0.76, L.archLiftY * 0.44, L.backClearZ * 0.84 + 0.014 * S);
        rivet.rotation.x = Math.PI * 0.5;
        collarPivot.add(rivet);
    }

    // Dorsal arcane crest medallion + rotating core_pivot + circular canvas decal
    const crestPlate = markNamedPart(makeMesh('dorsal_crest_frame', makeLatheProfile([
        [0, -0.018 * S], [L.rCrest, -0.018 * S], [L.rCrest * 1.06, 0], [L.rCrest * 0.94, 0.016 * S], [0, 0.016 * S]
    ], 18), matBrass));
    crestPlate.position.set(0, L.archLiftY * 0.60, L.backClearZ + 0.022 * S);
    crestPlate.rotation.x = Math.PI * 0.5;
    collarPivot.add(crestPlate);

    const crestHalo = makeMesh('dorsal_crest_halo', new THREE.TorusGeometry(L.rCrest * 1.12, 0.011 * S, 8, 20), matBrass);
    crestHalo.position.set(0, L.archLiftY * 0.60, L.backClearZ + 0.026 * S);
    collarPivot.add(crestHalo);

    mountSurfaceDecal('decal_arcane_crest', crestPlate, decalCrestMat, [L.rCrest * 1.65, L.rCrest * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: crestPlate
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarPivot, [0, L.archLiftY * 0.60, L.backClearZ + 0.052 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = markNamedPart(makeMesh('arcane_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false));
    coreGem.scale.set(0.82, 1.18, 0.65);
    corePivot.add(coreGem);

    // Hero Asymmetry 1: Left (-X) Sunburst Brooch + Filigree Chain
    const broochX = -L.collarHalfW * 0.58;
    const broochY = L.archLiftY * 0.72;
    const broochZ = L.backClearZ + 0.018 * S;
    const broochBase = markNamedPart(makeMesh('brooch_base_l', makeLatheProfile([
        [0, -0.010 * S], [L.rBrooch, -0.010 * S], [L.rBrooch * 0.92, 0.012 * S], [0, 0.012 * S]
    ], 14), matBrass));
    broochBase.position.set(broochX, broochY, broochZ);
    broochBase.rotation.set(Math.PI * 0.5, 0, 0.25);
    collarPivot.add(broochBase);

    const broochGem = makeMesh('brooch_gem_l', makeFaceted(new THREE.OctahedronGeometry(L.rBrooch * 0.52, 0)), matCore, false);
    broochGem.position.set(broochX, broochY, broochZ + 0.016 * S);
    collarPivot.add(broochGem);

    for (let c = 0; c < 3; c++) {
        const t = (c + 1) / 4;
        const cx = broochX * (1 - t);
        const cy = broochY * (1 - t) + (L.archLiftY * 0.60) * t - Math.sin(t * Math.PI) * 0.026 * S;
        const cz = broochZ + 0.014 * S;
        const link = makeMesh(`mantle_chain_${c + 1}`, new THREE.TorusGeometry(0.013 * S, 0.004 * S, 6, 12), matBrass);
        link.position.set(cx, cy, cz);
        link.rotation.set(0.2, c % 2 === 0 ? 0.35 : -0.35, 0.15);
        collarPivot.add(link);
    }

    // Hero Asymmetry 2: Right (+X) Tucked Arcane Scroll Tube
    const scrollGroupPos = [L.collarHalfW * 0.62, L.archLiftY * 0.16, L.backClearZ + 0.024 * S];
    const scrollTube = markNamedPart(makeMesh('scroll_case_r', makeLatheProfile([
        [0, -0.085 * S], [L.rScroll, -0.085 * S], [L.rScroll, 0.085 * S], [0, 0.085 * S]
    ], 12), matLeather));
    scrollTube.position.set(scrollGroupPos[0], scrollGroupPos[1], scrollGroupPos[2]);
    scrollTube.rotation.set(0.08, -0.18, -0.42);
    collarPivot.add(scrollTube);

    for (const [capTag, capY] of [['top', 0.082 * S], ['bot', -0.082 * S]]) {
        const cap = makeMesh(`scroll_cap_${capTag}_r`, makeLatheProfile([
            [0, -0.016 * S], [L.rScroll * 1.18, -0.016 * S], [L.rScroll * 1.18, 0.016 * S], [0, 0.016 * S]
        ], 12), matBrass);
        cap.position.set(0, capY, 0);
        scrollTube.add(cap);
    }
    const scrollStrap = makeMesh('scroll_strap_r', new THREE.TorusGeometry(L.rScroll * 1.08, 0.005 * S, 6, 14), matBrass);
    scrollStrap.rotation.x = Math.PI * 0.5;
    scrollTube.add(scrollStrap);

    // ---- 2. Soft Skinned Flowing Arcane Robe Cloak ----
    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarPivot, [0, -0.018 * S, L.backClearZ], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));

    const capeOffset = makeOffsetGroup(capePivot, 'cape_drape_offset', { rot: [-drapeAmount * 0.36, 0, 0] });

    const capeGeo = makeSubdividedSheet(L.capeTopW, L.capeLen, 0.014 * S, {
        segX: 12, segY: 16, topWidthRatio: 1.0, bottomWidthRatio: 1.58,
        curveZ: 0.075 * S, slopeZ: 0.055 * S, wrapCurvX: 0.52 / S,
        pleatAmp: 0.015 * S, pleatCount: 5, centered: false
    });
    const capeRig = bindAutoSkinByAxis('robe_cape_main', capeGeo, matRobe, {
        boneCount: 3, bonePrefix: 'cape_', axis: 'y', invert: true, pinRoot: true, parent: capeOffset
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (const bone of capeRig.bones) {
        markNamedPart(bone);
        registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Dorsal embroidered center stole & mid-back arcane sigil plate on cape_2_bone
    const midBone = capeRig.bones[1];
    const stoleBand = markNamedPart(makeMesh('robe_back_stole_band', makeRoundedBox(0.082 * S, L.capeLen * 0.44, 0.016 * S, 0.005 * S, 2, 2.2), matLining));
    stoleBand.position.set(0, -L.capeLen * 0.14, 0.044 * S);
    midBone.add(stoleBand);

    const sigilPlate = makeMesh('robe_back_sigil_plate', makeRoundedBox(0.098 * S, 0.098 * S, 0.018 * S, 0.008 * S, 2, 2.4), matBrass);
    sigilPlate.position.set(0, -L.capeLen * 0.18, 0.054 * S);
    sigilPlate.rotation.z = Math.PI * 0.25;
    midBone.add(sigilPlate);

    const sigilGem = makeMesh('robe_back_sigil_gem', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matCore, false);
    sigilGem.position.set(0, -L.capeLen * 0.18, 0.068 * S);
    midBone.add(sigilGem);

    // Bifurcated hem corner bones (anatomical Left = -X, Right = +X)
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const hemBone = markNamedPart(makeBonePivot(`cape_hem_${side}_bone`, midBone, [sgn * L.hemHalfW * 0.88, -L.capeLen * 0.48, 0.068 * S], {
            role: 'cloth_hem', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 60], z: [-25, 25] }
        }));
        const hemMedallion = makeMesh(`hem_medallion_${side}`, makeLatheProfile([
            [0, -0.008 * S], [0.028 * S, -0.008 * S], [0.028 * S, 0.008 * S], [0, 0.008 * S]
        ], 12), matBrass);
        hemMedallion.rotation.x = Math.PI * 0.5;
        hemBone.add(hemMedallion);

        const hemTassel = makeMesh(`hem_tassel_${side}`, makeLatheProfile([
            [0, -0.075 * S], [0.018 * S, -0.065 * S], [0.012 * S, -0.015 * S], [0.016 * S, 0], [0, 0]
        ], 10), matLining);
        hemTassel.position.set(0, -0.018 * S, 0);
        hemBone.add(hemTassel);
    }

    // ---- 3. Optional Asymmetric Left Flowing Arcane Ribbon (Structure Knob) ----
    if (hasRibbon) {
        const ribbonPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarPivot, [-L.collarHalfW * 0.66, L.archLiftY * 0.28, L.backClearZ + 0.028 * S], {
            role: 'ribbon_chain', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-30, 30] }
        }));
        const ribLen = L.capeLen * 0.72;
        const ribbonPts = [
            [0, 0, 0],
            [-0.035 * S, -ribLen * 0.34, 0.038 * S],
            [-0.068 * S, -ribLen * 0.68, 0.064 * S],
            [-0.092 * S, -ribLen, 0.088 * S]
        ];
        const ribbonRig = makeSkinnedTube('arcane_ribbon_l', ribbonPts, [0.028 * S, 0.032 * S, 0.036 * S, 0.022 * S], matLining, {
            boneCount: 3, bonePrefix: 'ribbon_l_', parent: ribbonPivot, pinRoot: true,
            profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1]
        });
        ribbonRig.mesh.receiveShadow = false;
        markNamedPart(ribbonRig.mesh);

        const charmCap = makeMesh('ribbon_charm_cap_l', makeLatheProfile([
            [0, -0.032 * S], [0.016 * S, -0.026 * S], [0.018 * S, 0.008 * S], [0, 0.012 * S]
        ], 10), matBrass);
        charmCap.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
        ribbonRig.tipBone.add(charmCap);

        const charmGem = makeMesh('ribbon_charm_gem_l', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matCore, false);
        charmGem.position.set(0, -0.038 * S, 0);
        charmCap.add(charmGem);
    }

    // ---- 4. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('familiar_perch', collarPivot, [-L.collarHalfW * 0.68, L.archLiftY + 0.04 * S, L.backClearZ * 0.45], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_mantle_collar', type: 'box', parentNode: collarPivot,
        center: [0, L.archLiftY * 0.65, L.backClearZ * 0.65],
        halfExtents: [L.collarHalfW * 1.05, L.archLiftY * 0.85, 0.095 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_robe_upper', type: 'box', parentNode: capeRig.bones[0],
        center: [0, -L.capeLen * 0.22, 0.055 * S],
        halfExtents: [L.capeTopW * 0.56, L.capeLen * 0.26, 0.075 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_robe_lower', type: 'box', parentNode: capeRig.bones[2],
        center: [0, -L.capeLen * 0.16, 0.045 * S],
        halfExtents: [L.hemHalfW * 1.08, L.capeLen * 0.22, 0.075 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}