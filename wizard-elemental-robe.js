// Asset: wizard_elemental_robe | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (cape_gear) | Rig: aquatic_flyer (collar_clasp_pivot -> cape_pivot -> cape_1..3_bone)
// Vinyl-Chibi Elemental Wizard Mantle & Flowing Skinned Robe-Cloak with Host-Envelope Clearance

export const meta = {
    id: 'wizard_elemental_robe',
    name: 'Wizard Elemental Robe',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.56,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'flowing_robe_cloak', 'elemental_attunement'],
    sceneTags: ['robe', 'cape', 'wizard', 'elemental', 'mage', 'fantasy', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_frost', options: ['arcane_frost', 'pyro_ember', 'storm_tempest'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        robeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        drapeSpread: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Frost Mantle',
            values: { colorway: 'arcane_frost', pauldronsTier: 1, robeLength: 1.0, drapeSpread: 0.2, hasRibbon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Half-Mantle',
            values: { colorway: 'arcane_frost', pauldronsTier: 1, robeLength: 0.85, drapeSpread: 0.0, hasRibbon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Archmage Grand Robe',
            values: { colorway: 'pyro_ember', pauldronsTier: 3, robeLength: 1.25, drapeSpread: 0.4, hasRibbon: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Tempest Night Ritual',
            values: { colorway: 'storm_tempest', pauldronsTier: 2, robeLength: 1.1, drapeSpread: 0.6, hasRibbon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Battlemage Cowl Cloak',
            values: { colorway: 'pyro_ember', pauldronsTier: 2, robeLength: 0.95, drapeSpread: 0.8, hasRibbon: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arcane_pointed_hat', 'elemental_crystal_staff', 'spellbook_belt_tome', 'astral_rune_halo_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_frost', 'pyro_ember', 'storm_tempest'], 'arcane_frost');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const robeLength = clamp(options.robeLength, 0.85, 1.25, 1.0);
    const drapeSpread = clamp(options.drapeSpread, 0.0, 1.0, 0.2);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, robeLength, drapeSpread, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        arcane_frost: {
            robe: '#244A9A',
            lining: '#1A2648',
            silk: '#52A8E8',
            metal: '#D4A24C',
            leather: '#5A3A22',
            parchment: '#F3E5C8',
            core: '#00E5FF'
        },
        pyro_ember: {
            robe: '#8C2332',
            lining: '#3B1520',
            silk: '#E26D3B',
            metal: '#D9A74A',
            leather: '#4E2E1D',
            parchment: '#F5E4C3',
            core: '#FF9E2C'
        },
        storm_tempest: {
            robe: '#3C2A6E',
            lining: '#1F183B',
            silk: '#8A5CF6',
            metal: '#B8C4D0',
            leather: '#3E3248',
            parchment: '#E9E2F5',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_frost;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'mage_chibi'
    });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const baseCollarHalfW = Math.max(0.24, clr.collarHalfW || 0.24);
    const baseArchLiftY = Math.max(0.055, clr.shoulderArchLiftY || 0.065);
    const baseBackClearZ = Math.max(0.052, clr.backClearZ || 0.058);

    const L = strictLayout({
        S,
        collarHalfW: baseCollarHalfW * S,
        archLiftY: baseArchLiftY * S,
        backClearZ: baseBackClearZ * S,
        collarY: (0.04 + baseArchLiftY * 0.42) * S,
        yokeW: baseCollarHalfW * 2.08 * S,
        yokeH: 0.20 * S,
        yokeD: 0.052 * S,
        capeTopY: -0.025 * S,
        capeZ: (baseBackClearZ * 0.72 + 0.018) * S,
        capeW: baseCollarHalfW * 2.25 * S,
        capeH: 0.96 * S * robeLength,
        drapeAngleRad: drapeSpread * 0.34,
        rCollarTube: 0.036 * S,
        rCore: 0.044 * S,
        rClasp: 0.028 * S,
        rScroll: 0.022 * S,
        rTassel: 0.018 * S,
        hemCornerX: baseCollarHalfW * 1.04 * S,
        hemCornerDropY: 0.28 * S * robeLength,
        hemCornerZ: 0.042 * S
    });

    const matRobe = makeMat('mat_robe_cloth', 'primary_surface', {
        color: pal.robe,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matLining = makeMat('mat_robe_lining', 'secondary_trim', {
        color: pal.lining,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matSilk = makeMat('mat_silk_accent', 'cloth_accent', {
        color: pal.silk,
        roughness: 0.62,
        metalness: 0.05,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matMetal = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matParchment = makeMat('mat_scroll_parchment', 'secondary_trim', {
        color: pal.parchment,
        roughness: 0.86,
        metalness: 0.02
    });
    const matCore = makeMat('mat_elemental_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.14,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_elemental_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.lining;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.68, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rPt = i % 2 === 0 ? rad * 0.62 : rad * 0.26;
            const px = cx + Math.cos(a) * rPt;
            const py = cy + Math.sin(a) * rPt;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = pal.metal;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rad * 0.79, cy + Math.sin(a) * rad * 0.79, w * 0.022, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.32,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 0.85 : 0.16,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.16,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_frost;
        if (matByName.mat_robe_cloth) matByName.mat_robe_cloth.color.set(p.robe);
        if (matByName.mat_robe_lining) matByName.mat_robe_lining.color.set(p.lining);
        if (matByName.mat_silk_accent) matByName.mat_silk_accent.color.set(p.silk);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_scroll_parchment) matByName.mat_scroll_parchment.color.set(p.parchment);
        if (matByName.mat_elemental_core) {
            matByName.mat_elemental_core.color.set(p.core);
            setDayEmissive(matByName.mat_elemental_core, p.core, 0.28);
            setNightEmissive(matByName.mat_elemental_core, p.core, 1.45);
        }
        if (matByName.mat_elemental_sigil) {
            setDayEmissive(matByName.mat_elemental_sigil, p.core, 0.16);
            setNightEmissive(matByName.mat_elemental_sigil, p.core, 0.85);
        }
    });

    // ---- 1. Rigid Collar & Mantle Root (collar_clasp_pivot) ----
    const collarClaspPivot = markNamedPart(makeBonePivot('collar_clasp_pivot', animGroup, [0, L.collarY, L.backClearZ * 0.36], {
        role: 'collar_clasp',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-5, 10] }
    }));

    const mountPad = makeMesh('mantle_mount_pad', makeRoundedBox(0.18 * S, 0.15 * S, 0.032 * S, 0.010 * S, 2, 2.4), matLeather);
    mountPad.position.set(0, -0.02 * S, -L.backClearZ * 0.26);
    collarClaspPivot.add(mountPad);

    const yokeCore = markNamedPart(makeMesh('mantle_yoke_core', makeRoundedBox(L.yokeW * 0.86, L.yokeH, L.yokeD, 0.018 * S, 2, 2.45, 0.92), matRobe));
    yokeCore.position.set(0, -0.015 * S, 0.018 * S);
    collarClaspPivot.add(yokeCore);

    const collarPts = [];
    const collarTrimPts = [];
    const collarLiningPts = [];
    const segArc = 10;
    for (let i = 0; i <= segArc; i++) {
        const u = i / segArc;
        const ang = (u - 0.5) * Math.PI * 1.12;
        const sx = Math.sin(ang) * L.collarHalfW * 1.04;
        const sz = Math.cos(ang) * (L.backClearZ * 0.72 + 0.042 * S) - 0.025 * S;
        const sy = Math.cos(ang * 0.9) * L.archLiftY * 1.18 + 0.045 * S;
        collarPts.push([sx, sy, sz]);
        collarTrimPts.push([sx * 1.03, sy + 0.026 * S, sz + 0.014 * S]);
        collarLiningPts.push([sx * 0.94, sy - 0.008 * S, sz - 0.014 * S]);
    }

    const collarArch = markNamedPart(makeMesh('mantle_collar_arch', makeTaperedTube(collarPts, [L.rCollarTube * 0.72, L.rCollarTube * 1.25, L.rCollarTube * 0.72], 16, 10, {
        profile: 'd_trim', aspect: 1.55, normalHint: [0, 1, 0]
    }), matRobe));
    const collarTrim = makeMesh('mantle_collar_trim', makeTaperedTube(collarTrimPts, [0.011 * S, 0.016 * S, 0.011 * S], 16, 8), matMetal);
    const collarLining = makeMesh('mantle_collar_lining', makeTaperedTube(collarLiningPts, [L.rCollarTube * 0.55, L.rCollarTube * 0.95, L.rCollarTube * 0.55], 14, 8, {
        profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0]
    }), matLining);
    collarClaspPivot.add(collarArch, collarTrim, collarLining);

    // Sculpted layered shoulder mantle flaps (-X = Left, +X = Right in socket_back_mount space)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const flap = makeMesh(`mantle_shoulder_flap_${side}`, makeCurvedPatch(L.collarHalfW * 0.92, 0.19 * S, 0.022 * S, 0.032 * S, 0.024 * S, { segX: 6, segY: 6, oval: 0.45 }), matRobe);
        flap.position.set(sgn * L.collarHalfW * 0.62, -0.022 * S, 0.022 * S);
        flap.rotation.set(0.18, sgn * 0.42, sgn * -0.26);
        collarClaspPivot.add(flap);

        const flapTrim = makeMesh(`mantle_shoulder_trim_${side}`, makeRoundedBox(L.collarHalfW * 0.72, 0.022 * S, 0.026 * S, 0.007 * S, 2, 2.4), matMetal);
        flapTrim.position.set(sgn * L.collarHalfW * 0.66, -0.095 * S, 0.032 * S);
        flapTrim.rotation.set(0.16, sgn * 0.42, sgn * -0.24);
        collarClaspPivot.add(flapTrim);

        // Twin front-shoulder rune clasps
        const claspBase = makeMesh(`collar_clasp_${side}`, makeLatheProfile([
            [0, -0.010 * S],
            [L.rClasp, -0.008 * S],
            [L.rClasp * 1.08, 0.004 * S],
            [L.rClasp * 0.78, 0.014 * S],
            [0, 0.015 * S]
        ], 12), matMetal);
        claspBase.rotation.set(Math.PI * 0.5, 0, 0);
        claspBase.position.set(sgn * L.collarHalfW * 0.92, 0.042 * S, -0.018 * S);
        collarClaspPivot.add(claspBase);

        const claspGem = makeMesh(`collar_clasp_gem_${side}`, makeFaceted(new THREE.OctahedronGeometry(L.rClasp * 0.52, 0)), matCore, false);
        claspGem.position.set(sgn * L.collarHalfW * 0.92, 0.042 * S, -0.004 * S);
        collarClaspPivot.add(claspGem);
    }

    // Back heraldry medallion + 512px elemental sigil decal
    const heraldryPlate = makeMesh('mantle_heraldry_plate', makeLatheProfile([
        [0, -0.012 * S],
        [0.092 * S, -0.010 * S],
        [0.096 * S, 0.006 * S],
        [0.084 * S, 0.014 * S],
        [0, 0.015 * S]
    ], 18), matMetal);
    heraldryPlate.rotation.set(Math.PI * 0.5, 0, 0);
    heraldryPlate.position.set(0, -0.028 * S, 0.056 * S);
    collarClaspPivot.add(heraldryPlate);

    mountSurfaceDecal('mantle_heraldry_decal', heraldryPlate, matHeraldryDecal, [0.155 * S, 0.155 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: collarClaspPivot
    });

    // Central rotating elemental crystal core (core_pivot)
    const corePivot = markNamedPart(makeBonePivot('core_pivot', collarClaspPivot, [0, 0.088 * S, 0.072 * S], {
        role: 'energy_core',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreBezel = makeMesh('core_bezel_ring', makeLatheProfile([
        [0.048 * S, -0.014 * S],
        [0.064 * S, -0.012 * S],
        [0.068 * S, 0.002 * S],
        [0.058 * S, 0.014 * S],
        [0.048 * S, 0.010 * S],
        [0.048 * S, -0.014 * S]
    ], 16), matMetal);
    coreBezel.rotation.set(Math.PI * 0.5, 0, 0);
    collarClaspPivot.add(coreBezel);
    coreBezel.position.set(0, 0.088 * S, 0.066 * S);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI * 0.25;
        const prong = makeMesh(`core_prong_${i + 1}`, makeRoundedBox(0.016 * S, 0.030 * S, 0.020 * S, 0.005 * S, 2, 2.4), matMetal);
        prong.position.set(Math.cos(ang) * 0.052 * S, 0.088 * S + Math.sin(ang) * 0.052 * S, 0.070 * S);
        prong.rotation.set(0, 0, ang - Math.PI * 0.5);
        collarClaspPivot.add(prong);
    }

    const coreCrystal = makeMesh('core_crystal_gem', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false);
    coreCrystal.scale.set(0.82, 1.24, 0.72);
    corePivot.add(coreCrystal);

    // ---- Hero Asymmetry: Left (-X) Spell Scroll Holster & Right (+X) Rune Finial Crest ----
    const scrollTube = makeMesh('scroll_tube_l', makeLatheProfile([
        [0, -0.095 * S],
        [L.rScroll, -0.092 * S],
        [L.rScroll * 0.96, 0.0],
        [L.rScroll, 0.092 * S],
        [0, 0.095 * S]
    ], 12), matParchment);
    scrollTube.position.set(-L.collarHalfW * 0.74, -0.072 * S, 0.058 * S);
    scrollTube.rotation.set(0.12, 0.18, 0.56);
    collarClaspPivot.add(scrollTube);

    const scrollStrap = makeMesh('scroll_strap_l', makeRoundedBox(0.052 * S, 0.044 * S, 0.054 * S, 0.012 * S, 2, 2.4), matLeather);
    scrollStrap.position.set(-L.collarHalfW * 0.74, -0.072 * S, 0.054 * S);
    scrollStrap.rotation.set(0.12, 0.18, 0.56);
    collarClaspPivot.add(scrollStrap);

    for (const [idx, endSign] of [-1, 1].entries()) {
        const cap = makeMesh(`scroll_cap_${idx + 1}_l`, makeLatheProfile([
            [0, -0.014 * S],
            [L.rScroll * 1.18, -0.012 * S],
            [L.rScroll * 1.24, 0.008 * S],
            [0, 0.016 * S]
        ], 10), matMetal);
        const dirX = -Math.sin(0.56) * endSign * 0.092 * S;
        const dirY = Math.cos(0.56) * endSign * 0.092 * S;
        cap.position.set(-L.collarHalfW * 0.74 + dirX, -0.072 * S + dirY, 0.058 * S);
        cap.rotation.set(0.12, 0.18, 0.56);
        collarClaspPivot.add(cap);
    }

    const crestShape = [
        [0, -0.042 * S],
        [0.036 * S, -0.016 * S],
        [0.048 * S, 0.046 * S],
        [0.016 * S, 0.088 * S],
        [-0.018 * S, 0.052 * S],
        [-0.032 * S, -0.012 * S]
    ];
    const shoulderCrestR = makeMesh('shoulder_crest_r', makeBeveledExtrude(crestShape, 0.018 * S, 0.005 * S, { bevelSegments: 2 }), matMetal);
    shoulderCrestR.position.set(L.collarHalfW * 0.76, 0.046 * S, 0.046 * S);
    shoulderCrestR.rotation.set(-0.18, 0.34, -0.22);
    collarClaspPivot.add(shoulderCrestR);

    // ---- 2. Flowing Skinned Elemental Robe-Cloak (cape_pivot -> cape_1..3_bone) ----
    const capePivot = markNamedPart(makeBonePivot('cape_pivot', collarClaspPivot, [0, L.capeTopY, L.capeZ], {
        role: 'cape_root',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));

    const capeHost = makeBoneOffset(capePivot, 'cape_spread_offset', [L.drapeAngleRad, 0, 0], [0, 0, 0], { isPreview: true });

    const cloakGeo = makeSubdividedSheet(L.capeW, L.capeH, 0.016 * S, {
        segX: 12,
        segY: 16,
        topWidthRatio: 0.64,
        bottomWidthRatio: 1.24,
        curveZ: 0.068 * S,
        slopeZ: 0.052 * S,
        wrapCurvX: 1.05 / S,
        pleatAmp: 0.014 * S,
        pleatCount: 5,
        centered: false
    });

    const capeRig = bindAutoSkinByAxis('wizard_robe_cloak', cloakGeo, matRobe, {
        boneCount: 3,
        bonePrefix: 'cape',
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: capeHost
    });
    if (capeRig.mesh) {
        capeRig.mesh.receiveShadow = false;
        markNamedPart(capeRig.mesh);
    }

    for (let i = 0; i < capeRig.bones.length; i++) {
        registerJoint(capeRig.bones[i], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    const midCapeBone = capeRig.bones[1] || capeRig.bones[0];
    const lowCapeBone = capeRig.bones[2] || midCapeBone;

    const midEmbroideryBar = makeMesh('cape_mid_embroidery_bar', makeCurvedPatch(L.capeW * 0.88, 0.048 * S, 0.014 * S, 0.026 * S, 0.006 * S, { segX: 8, segY: 2 }), matSilk);
    midEmbroideryBar.position.set(0, -0.02 * S, 0.046 * S);
    midCapeBone.add(midEmbroideryBar);

    const hemCenterTrim = makeMesh('cape_hem_center_trim', makeCurvedPatch(L.capeW * 0.72, 0.056 * S, 0.016 * S, 0.028 * S, 0.008 * S, { segX: 8, segY: 2 }), matMetal);
    hemCenterTrim.position.set(0, -L.capeH * 0.24, 0.068 * S);
    lowCapeBone.add(hemCenterTrim);

    // Bifurcated Hem Corners (cape_hem_l_bone on -X, cape_hem_r_bone on +X under cape_2_bone)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const hemBone = markNamedPart(makeBonePivot(`cape_hem_${side}_bone`, midCapeBone, [sgn * L.hemCornerX, -L.hemCornerDropY, L.hemCornerZ], {
            role: 'cloth_hem',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-10, 55], z: [-25, 25] }
        }));

        const hemPlate = makeMesh(`cape_hem_trim_${side}`, makeBeveledExtrude([
            [0, 0.055 * S],
            [sgn * 0.068 * S, 0.020 * S],
            [sgn * 0.054 * S, -0.062 * S],
            [0, -0.095 * S],
            [sgn * -0.036 * S, -0.042 * S]
        ], 0.016 * S, 0.005 * S, { bevelSegments: 2 }), matMetal);
        hemPlate.position.set(0, -0.02 * S, 0.008 * S);
        hemBone.add(hemPlate);

        const tassel = makeMesh(`cape_hem_tassel_${side}`, makeLatheProfile([
            [0, -0.072 * S],
            [L.rTassel * 1.15, -0.064 * S],
            [L.rTassel * 0.78, -0.018 * S],
            [L.rTassel * 0.92, 0.006 * S],
            [0, 0.014 * S]
        ], 10), matSilk);
        tassel.position.set(sgn * 0.012 * S, -0.095 * S, 0.010 * S);
        hemBone.add(tassel);

        const hemGem = makeMesh(`cape_hem_gem_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matCore, false);
        hemGem.position.set(sgn * 0.016 * S, -0.028 * S, 0.022 * S);
        hemBone.add(hemGem);
    }

    // ---- 3. Optional Asymmetric Skinned Silk Ribbon (hasRibbon) ----
    if (hasRibbon) {
        const ribbonLPivot = markNamedPart(makeBonePivot('ribbon_l_pivot', collarClaspPivot, [-L.collarHalfW * 0.84, -0.045 * S, 0.048 * S], {
            role: 'cloth_ribbon',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-15, 65], z: [-30, 30] }
        }));
        const ribbonHost = makeBoneOffset(ribbonLPivot, 'ribbon_l_offset', [L.drapeAngleRad * 0.6, 0, -0.08], [0, 0, 0], { isPreview: true });
        const ribbonLen = L.capeH * 0.76;
        const ribbonPts = [
            [0, 0.015 * S, 0],
            [-0.032 * S, -ribbonLen * 0.34, 0.036 * S],
            [-0.052 * S, -ribbonLen * 0.70, 0.074 * S],
            [-0.038 * S, -ribbonLen, 0.098 * S]
        ];
        const ribbonRig = makeSkinnedTube('elemental_ribbon_l', ribbonPts, [0.022 * S, 0.028 * S, 0.032 * S, 0.024 * S], matSilk, {
            boneCount: 3,
            bonePrefix: 'ribbon_l',
            parent: ribbonHost,
            pinRoot: true,
            profile: 'ribbon',
            aspect: 2.5,
            normalHint: [0, 0, 1]
        });
        if (ribbonRig.mesh) {
            ribbonRig.mesh.receiveShadow = false;
        }
        const ferrule = makeMesh('ribbon_ferrule_l', makeLatheProfile([
            [0, -0.028 * S],
            [0.016 * S, -0.022 * S],
            [0.020 * S, 0.012 * S],
            [0, 0.018 * S]
        ], 10), matMetal);
        ferrule.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
        ribbonRig.tipBone.add(ferrule);

        const charmGem = makeMesh('ribbon_charm_gem_l', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matCore, false);
        charmGem.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1] - 0.034 * S, ribbonRig.tipLocalPos[2]);
        ribbonRig.tipBone.add(charmGem);
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_mantle_collar',
        type: 'box',
        parentNode: collarClaspPivot,
        center: [0, 0.02 * S, 0.025 * S],
        halfExtents: [L.collarHalfW * 1.05, 0.13 * S, 0.075 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_robe_upper',
        type: 'box',
        parentNode: midCapeBone,
        center: [0, -L.capeH * 0.14, 0.045 * S],
        halfExtents: [L.capeW * 0.48, L.capeH * 0.26, 0.065 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_robe_lower',
        type: 'box',
        parentNode: lowCapeBone,
        center: [0, -L.capeH * 0.16, 0.055 * S],
        halfExtents: [L.capeW * 0.56, L.capeH * 0.24, 0.075 * S],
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
        rigMetrics: {
            robeLength: Number(L.capeH.toFixed(4)),
            collarSpan: Number((L.collarHalfW * 2).toFixed(4))
        }
    });
}